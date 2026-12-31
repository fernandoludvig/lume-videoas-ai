/**
 * LUME VÍDEOS IA: GLOBO 3D DE VÍDEOS (WebGL2, sem bibliotecas)
 *
 * Cada card é um pedaço curvo da esfera. Parte dos cards mostra o clipe rodando
 * e parte mostra cenas paradas do mesmo vídeo, para o globo não ficar repetitivo.
 *
 * Uso: window.createLumeGlobe(box, items, { onOpen(item, done) })
 * Chame `done()` quando o vídeo aberto for fechado. Retorna false sem WebGL2.
 */

(function () {
  "use strict";

  const DEG = Math.PI / 180;
  const TAU = Math.PI * 2;
  const CAMERA = 2.7; // distância da câmera, em raios da esfera
  const GAP = 2.2 * DEG;
  const MAX_TILT = 65 * DEG;
  const SPIN = 0.1; // giro automático, em radianos por segundo

  const clamp = (v, min, max) => Math.max(min, Math.min(max, v));

  // ==========================================================================
  // 1. DISTRIBUIÇÃO DOS CARDS EM FAIXAS DE LATITUDE
  // ==========================================================================
  function buildTiles(items, cardHeight) {
    const tall = items.filter((i) => !i.horizontal);
    const wide = items.filter((i) => i.horizontal);
    const widthOf = (item) => cardHeight * (item.horizontal ? 16 / 9 : 9 / 16);
    const uses = new Map();
    const tiles = [];

    // Prefere o vídeo que não repete os vizinhos do lado, depois os da faixa
    // de baixo ou de cima e, no empate, o menos usado
    const next = (pool, beside, stacked) => {
      const cost = (item) =>
        (beside.includes(item) ? 1000 : 0) +
        (stacked.includes(item) ? 100 : 0) +
        (uses.get(item) || 0);
      const pick = pool.reduce((a, b) => (cost(b) < cost(a) ? b : a));
      const count = uses.get(pick) || 0;
      uses.set(pick, count + 1);
      return { item: pick, scene: count % (1 + pick.globe.stills.length) };
    };

    const step = cardHeight + GAP;
    const rows = [0];
    for (let r = 1; r * step + cardHeight / 2 < 86 * DEG; r++) {
      rows.push(r * step, -r * step);
    }

    rows.forEach((lat, rowIndex) => {
      // Mede a faixa perto da borda do polo, onde os cards mais se apertam
      const room = TAU * Math.cos(Math.abs(lat) + cardHeight * 0.38);
      const tallW = cardHeight * (9 / 16) + GAP;
      const wideW = cardHeight * (16 / 9) + GAP;
      let nWide = wide.length ? Math.round((room * 0.38) / wideW) : 0;
      if (!tall.length) nWide = Math.max(1, Math.floor(room / wideW));
      const nTall = tall.length ? Math.floor((room - nWide * wideW) / tallW) : 0;
      const total = nWide + nTall;
      if (total < 3) return;

      const slack = (room - nWide * wideW - nTall * tallW) / total;
      // Faixa vizinha já preenchida, do lado do equador
      const inner = tiles.filter((t) => Math.abs(t.lat - (lat - Math.sign(lat) * step)) < 1e-6);
      const phase = (rowIndex * 2) % total; // desalinha as faixas entre si
      const row = [];
      let x = rowIndex * 1.3;
      for (let i = 0; i < total; i++) {
        const k = i + phase;
        const isWide =
          Math.floor(((k + 1) * nWide) / total) > Math.floor((k * nWide) / total);
        const pool = isWide ? wide : tall;
        const w = widthOf(pool[0]);
        const lon = ((x + (w + GAP + slack) / 2) * TAU) / room;
        const stacked = inner
          .filter((t) => {
            const apart = Math.abs(((lon - t.lon + Math.PI * 9) % TAU) - Math.PI);
            return apart < (w / Math.cos(lat) + t.w / Math.cos(t.lat)) / 2;
          })
          .map((t) => t.item);
        const beside = [i && row[i - 1].item, i === total - 1 && row[0] && row[0].item];
        const { item, scene } = next(pool, beside, stacked);
        row.push({ item, scene, lat, lon, w, h: cardHeight, lift: 0, shown: 0, world: null });
        x += w + GAP + slack;
      }
      tiles.push(...row);
    });
    return tiles;
  }

  // ==========================================================================
  // 2. MATRIZES 3x3 (linha a linha)
  // ==========================================================================
  const multiply = (a, b) => {
    const out = [];
    for (let r = 0; r < 9; r += 3) {
      for (let c = 0; c < 3; c++) {
        out.push(a[r] * b[c] + a[r + 1] * b[c + 3] + a[r + 2] * b[c + 6]);
      }
    }
    return out;
  };
  const rotateX = (t) => {
    const c = Math.cos(t);
    const s = Math.sin(t);
    return [1, 0, 0, 0, c, -s, 0, s, c];
  };
  const rotateY = (t) => {
    const c = Math.cos(t);
    const s = Math.sin(t);
    return [c, 0, s, 0, 1, 0, -s, 0, c];
  };
  // Multiplica pela transposta, que em rotações é a inversa
  const unrotate = (m, [x, y, z]) => [
    m[0] * x + m[3] * y + m[6] * z,
    m[1] * x + m[4] * y + m[7] * z,
    m[2] * x + m[5] * y + m[8] * z,
  ];

  // ==========================================================================
  // 3. SHADERS
  // ==========================================================================
  const VERTEX = `#version 300 es
    in vec2 aUv;
    uniform vec2 uSize;
    uniform mat3 uWorld;
    uniform vec3 uCamera;
    uniform float uRadius;
    out vec2 vUv;
    out float vDepth;
    void main() {
      vUv = aUv;
      vec2 ang = (aUv - 0.5) * uSize;
      vec3 p = uWorld * (uRadius * vec3(sin(ang.x) * cos(ang.y), sin(ang.y), cos(ang.x) * cos(ang.y)));
      vDepth = p.z;
      gl_Position = vec4(p.xy * uCamera.xy, 0.0, uCamera.z - p.z);
    }`;

  const FRAGMENT = `#version 300 es
    precision highp float;
    in vec2 vUv;
    in float vDepth;
    uniform sampler2D uImage;
    uniform vec2 uSize;
    uniform float uShown;
    uniform float uLift;
    out vec4 color;
    void main() {
      // Distância até a borda do retângulo de cantos arredondados
      float radius = 0.085 * uSize.y;
      vec2 d = abs((vUv - 0.5) * uSize) - uSize * 0.5 + radius;
      float edge = length(max(d, 0.0)) + min(max(d.x, d.y), 0.0) - radius;
      float mask = 1.0 - smoothstep(-fwidth(edge) - 1e-5, 0.0, edge);

      vec3 rgb = texture(uImage, vec2(vUv.x, 1.0 - vUv.y)).rgb;
      rgb *= mix(0.3, 1.0, smoothstep(-0.2, 0.75, vDepth));
      // Contorno amarelo da marca no card em destaque
      rgb = mix(rgb, vec3(0.941, 0.722, 0.235), uLift * smoothstep(-0.032 * uSize.y, -0.02 * uSize.y, edge));

      // O verso do globo aparece translúcido por trás
      float alpha = mask * uShown * mix(0.34, 1.0, smoothstep(-0.12, 0.5, vDepth));
      color = vec4(rgb * alpha, alpha);
    }`;

  function createRenderer(gl) {
    const compile = (type, source) => {
      const shader = gl.createShader(type);
      gl.shaderSource(shader, source);
      gl.compileShader(shader);
      return shader;
    };
    const program = gl.createProgram();
    gl.attachShader(program, compile(gl.VERTEX_SHADER, VERTEX));
    gl.attachShader(program, compile(gl.FRAGMENT_SHADER, FRAGMENT));
    gl.bindAttribLocation(program, 0, "aUv");
    gl.linkProgram(program);
    if (!gl.getProgramParameter(program, gl.LINK_STATUS) && !gl.isContextLost()) {
      throw new Error(gl.getProgramInfoLog(program) || "Falha no shader do globo");
    }
    gl.useProgram(program);

    const uniforms = {};
    ["uSize", "uWorld", "uCamera", "uRadius", "uShown", "uLift"].forEach((name) => {
      uniforms[name] = gl.getUniformLocation(program, name);
    });

    // Malha única, dobrada sobre a esfera no vertex shader
    const N = 12;
    const uv = [];
    const index = [];
    for (let y = 0; y <= N; y++) for (let x = 0; x <= N; x++) uv.push(x / N, y / N);
    for (let y = 0; y < N; y++) {
      for (let x = 0; x < N; x++) {
        const a = y * (N + 1) + x;
        const b = a + N + 1;
        index.push(a, a + 1, b, a + 1, b + 1, b);
      }
    }
    gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array(uv), gl.STATIC_DRAW);
    gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, gl.createBuffer());
    gl.bufferData(gl.ELEMENT_ARRAY_BUFFER, new Uint16Array(index), gl.STATIC_DRAW);
    gl.enableVertexAttribArray(0);
    gl.vertexAttribPointer(0, 2, gl.FLOAT, false, 0, 0);
    gl.enable(gl.BLEND);
    gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA);
    gl.clearColor(0, 0, 0, 0);

    return { uniforms, count: index.length };
  }

  // ==========================================================================
  // 4. GLOBO
  // ==========================================================================
  window.createLumeGlobe = function (box, items, { onOpen }) {
    const canvas = box.querySelector("canvas");
    const tip = box.querySelector(".globe-tip");
    const hint = box.querySelector(".globe-hint");
    const fullBtn = box.querySelector("[data-globe-full]");
    const gl = canvas.getContext("webgl2", { alpha: true, antialias: true });
    if (!gl || !items.length) return false;

    let renderer;
    try {
      renderer = createRenderer(gl);
    } catch (error) {
      console.error(error);
      return false;
    }

    const calm = window.matchMedia("(prefers-reduced-motion: reduce)");
    // No celular os cards são maiores, para dar para enxergar e tocar
    const tiles = buildTiles(items, (window.innerWidth < 760 ? 28 : 22) * DEG);
    tiles.forEach((t) => (t.local = multiply(rotateY(t.lon), rotateX(-t.lat))));

    // ---------- Imagens e clipes ----------
    // scenes[0] é o clipe rodando; as demais são cenas paradas
    const media = new Map(
      items.map((item) => [item, { scenes: [], video: null, lastTime: -1 }])
    );

    function upload(m, scene, source) {
      if (!m.scenes[scene]) {
        m.scenes[scene] = gl.createTexture();
        gl.bindTexture(gl.TEXTURE_2D, m.scenes[scene]);
        gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR_MIPMAP_LINEAR);
        gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
        gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
      }
      gl.bindTexture(gl.TEXTURE_2D, m.scenes[scene]);
      gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, source);
      gl.generateMipmap(gl.TEXTURE_2D);
    }

    let loaded = false;
    function loadStills() {
      loaded = true;
      items.forEach((item) => {
        item.globe.stills.forEach((src, i) => {
          const img = new Image();
          img.onload = () => {
            upload(media.get(item), i + 1, img);
            wake();
          };
          img.src = src;
        });
      });
    }

    function playClips() {
      if (calm.matches) return;
      items.forEach((item) => {
        const m = media.get(item);
        if (!m.video) {
          m.video = document.createElement("video");
          m.video.className = "globe-clip";
          m.video.muted = true;
          m.video.loop = true;
          m.video.playsInline = true;
          m.video.setAttribute("aria-hidden", "true");
          m.video.tabIndex = -1;
          m.video.src = item.globe.clip;
          box.appendChild(m.video);
        }
        m.video.play().catch(() => {}); // sem autoplay, ficam as cenas paradas
      });
    }

    function pauseClips() {
      media.forEach((m) => m.video && m.video.pause());
    }

    function refreshClips() {
      media.forEach((m) => {
        const v = m.video;
        if (!v || v.readyState < 2 || v.currentTime === m.lastTime) return;
        m.lastTime = v.currentTime;
        upload(m, 0, v);
      });
    }

    // Enquanto o clipe não chega, usa a primeira cena parada disponível
    function textureOf(tile) {
      const { scenes } = media.get(tile.item);
      return scenes[tile === hover ? 0 : tile.scene] || scenes[tile.scene] || scenes[1] || scenes[2];
    }

    // ---------- Câmera e movimento ----------
    let width = 1;
    let height = 1;
    let scaleX = 1;
    let scaleY = 1;
    let yaw = 0;
    let pitch = 0.12;
    let speedYaw = 0;
    let speedPitch = 0;
    let zoom = 1;
    let zoomTarget = 1;
    let world = rotateY(0);
    let hover = null;
    let drag = null;
    let flight = null;
    let restUntil = 0;
    let visible = false;
    let opened = false;
    let raf = 0;
    let last = 0;

    const isFull = () => box.classList.contains("is-full");
    const rest = (ms) => (restUntil = performance.now() + ms);

    function resize() {
      const ratio = Math.min(window.devicePixelRatio || 1, 2);
      width = box.clientWidth;
      height = box.clientHeight;
      canvas.width = Math.round(width * ratio);
      canvas.height = Math.round(height * ratio);
      gl.viewport(0, 0, canvas.width, canvas.height);
      if (visible) {
        render();
        wake();
      }
    }

    function render() {
      const { uniforms, count } = renderer;
      const radius = Math.min(height * 0.44, width * 0.48) * zoom;
      const focal = radius * Math.sqrt(CAMERA * CAMERA - 1);
      scaleX = focal / (width / 2);
      scaleY = focal / (height / 2);
      world = multiply(rotateX(pitch), rotateY(yaw));

      gl.clear(gl.COLOR_BUFFER_BIT);
      gl.uniform3f(uniforms.uCamera, scaleX, scaleY, CAMERA);
      tiles.forEach((t) => (t.world = multiply(world, t.local)));
      // Do fundo para a frente, por causa da transparência
      tiles
        .slice()
        .sort((a, b) => a.world[8] + a.lift * 2 - (b.world[8] + b.lift * 2))
        .forEach((t) => {
          const texture = textureOf(t);
          if (!texture || !t.shown) return;
          const grow = 1 + t.lift * 0.1;
          gl.uniformMatrix3fv(uniforms.uWorld, true, t.world);
          gl.uniform2f(uniforms.uSize, t.w * grow, t.h * grow);
          gl.uniform1f(uniforms.uRadius, 1 + t.lift * 0.07);
          gl.uniform1f(uniforms.uShown, t.shown);
          gl.uniform1f(uniforms.uLift, t.lift);
          gl.bindTexture(gl.TEXTURE_2D, texture);
          gl.drawElements(gl.TRIANGLES, count, gl.UNSIGNED_SHORT, 0);
        });
    }

    function frame(now) {
      raf = 0;
      const dt = clamp((now - last) / 1000, 0, 0.05);
      last = now;

      if (flight) {
        const t = clamp((now - flight.start) / flight.ms, 0, 1);
        const eased = 1 - Math.pow(1 - t, 3);
        yaw = flight.yaw + flight.turn * eased;
        pitch = flight.pitch + flight.tilt * eased;
        if (t === 1) {
          const { done } = flight;
          flight = null;
          if (done) done();
        }
      } else if (!drag) {
        yaw += speedYaw * dt;
        pitch = clamp(pitch + speedPitch * dt, -MAX_TILT, MAX_TILT);
        const friction = Math.exp(-2.6 * dt);
        speedYaw *= friction;
        speedPitch *= friction;
        if (!calm.matches && !hover && now > restUntil) {
          yaw -= SPIN * dt * Math.min(1, (now - restUntil) / 1200);
        }
      }

      zoom += (zoomTarget - zoom) * Math.min(1, dt * 9);
      tiles.forEach((t) => {
        t.lift += ((t === hover ? 1 : 0) - t.lift) * Math.min(1, dt * 11);
        if (textureOf(t)) t.shown = calm.matches ? 1 : Math.min(1, t.shown + dt * 2);
      });

      refreshClips();
      render();
      wake();
    }

    function wake() {
      if (!raf && visible && !opened && !document.hidden) raf = requestAnimationFrame(frame);
    }

    function setRunning() {
      last = performance.now();
      if (visible && !opened && !document.hidden) {
        playClips();
        wake();
      } else {
        cancelAnimationFrame(raf);
        raf = 0;
        pauseClips();
      }
    }

    // ---------- Escolha do card ----------
    // Traça um raio do ponto da tela até a frente da esfera
    function pick([px, py]) {
      const dx = ((px / width) * 2 - 1) / scaleX;
      const dy = (1 - (py / height) * 2) / scaleY;
      const a = dx * dx + dy * dy + 1;
      const disc = CAMERA * CAMERA - a * (CAMERA * CAMERA - 1);
      if (disc < 0) return null;
      const s = (CAMERA - Math.sqrt(disc)) / a;
      const point = unrotate(world, [dx * s, dy * s, CAMERA - s]);
      const slack = GAP * 0.5; // o vão entre os cards também conta
      return (
        tiles.find((t) => {
          const [x, y, z] = unrotate(t.local, point);
          return (
            z > 0 &&
            Math.abs(Math.atan2(x, z)) < t.w / 2 + slack &&
            Math.abs(Math.asin(clamp(y, -1, 1))) < t.h / 2 + slack
          );
        }) || null
      );
    }

    const centerTile = () =>
      tiles.reduce((a, b) => ((b.world ? b.world[8] : -2) > (a.world ? a.world[8] : -2) ? b : a));

    function flyBy(turn, targetPitch, ms, done) {
      speedYaw = speedPitch = 0;
      flight = {
        start: performance.now(),
        ms: calm.matches ? 1 : ms,
        yaw,
        turn,
        pitch,
        tilt: clamp(targetPitch, -MAX_TILT, MAX_TILT) - pitch,
        done,
      };
      wake();
    }

    function open(tile) {
      setHover(null);
      hint.hidden = true;
      const delta = -tile.lon - yaw;
      const turn = delta - Math.round(delta / TAU) * TAU; // pelo caminho mais curto
      flyBy(turn, tile.lat, 380, () => {
        opened = true;
        setRunning();
        onOpen(tile.item, () => {
          opened = false;
          rest(2500);
          setRunning();
          canvas.focus({ preventScroll: true });
        });
      });
    }

    function setHover(tile, point) {
      hover = tile;
      canvas.classList.toggle("is-over", Boolean(tile));
      tip.hidden = !tile;
      if (!tile) return;
      tip.textContent = tile.item.title;
      const x = clamp(point[0] + 16, 8, width - tip.offsetWidth - 8);
      const y = clamp(point[1] + 18, 8, height - tip.offsetHeight - 8);
      tip.style.transform = `translate(${x}px, ${y}px)`;
    }

    // ---------- Mouse, toque e teclado ----------
    const pointers = new Map();
    let pinchBase = 0;
    let multiTouch = false;

    const pointOf = (e) => {
      const r = canvas.getBoundingClientRect();
      return [e.clientX - r.left, e.clientY - r.top];
    };
    const spread = () => {
      const [a, b] = [...pointers.values()];
      return Math.hypot(a[0] - b[0], a[1] - b[1]) || 1;
    };

    function setZoom(value) {
      zoomTarget = clamp(value, 0.8, 2.8);
      rest(2500);
      wake();
    }

    canvas.addEventListener("pointerdown", (e) => {
      if (e.button || opened) return;
      canvas.setPointerCapture(e.pointerId);
      const point = pointOf(e);
      pointers.set(e.pointerId, point);
      if (pointers.size === 1) {
        multiTouch = false;
        flight = null;
        speedYaw = speedPitch = 0;
        drag = { point, time: performance.now(), moved: 0 };
      } else if (pointers.size === 2) {
        multiTouch = true;
        pinchBase = spread() / zoomTarget;
      }
    });

    canvas.addEventListener("pointermove", (e) => {
      const point = pointOf(e);
      if (!pointers.has(e.pointerId)) {
        if (e.pointerType === "mouse" && !flight && !opened) setHover(pick(point), point);
        return;
      }
      pointers.set(e.pointerId, point);
      if (pointers.size === 2) {
        setZoom(spread() / pinchBase);
        return;
      }
      if (!drag || multiTouch) return;

      const dx = point[0] - drag.point[0];
      const dy = point[1] - drag.point[1];
      const now = performance.now();
      const dt = Math.max(0.008, (now - drag.time) / 1000);
      drag.moved += Math.abs(dx) + Math.abs(dy);
      drag.point = point;
      drag.time = now;
      if (drag.moved < 6) return; // tremida de clique, não é arrasto

      if (hover) setHover(null);
      canvas.classList.add("is-dragging");
      hint.hidden = true;
      const perPixel = 1 / (Math.min(height, width) * 0.42 * zoom);
      yaw += dx * perPixel;
      pitch = clamp(pitch + dy * perPixel, -MAX_TILT, MAX_TILT);
      speedYaw = speedYaw * 0.6 + ((dx * perPixel) / dt) * 0.4;
      speedPitch = speedPitch * 0.6 + ((dy * perPixel) / dt) * 0.4;
    });

    function release(e) {
      if (!pointers.delete(e.pointerId) || pointers.size) return;
      canvas.classList.remove("is-dragging");
      const ended = drag;
      drag = null;
      rest(2500);
      if (!ended) return;
      if (performance.now() - ended.time > 90) speedYaw = speedPitch = 0;
      if (e.type === "pointerup" && !multiTouch && ended.moved < 6) {
        const tile = pick(pointOf(e));
        if (tile) open(tile);
      }
    }
    canvas.addEventListener("pointerup", release);
    canvas.addEventListener("pointercancel", release);
    canvas.addEventListener("pointerleave", () => {
      if (!drag) setHover(null);
    });

    // Na página a roda do mouse continua rolando o site; o zoom vale em tela cheia ou com Ctrl
    canvas.addEventListener(
      "wheel",
      (e) => {
        if (!isFull() && !e.ctrlKey) return;
        e.preventDefault();
        setZoom(zoomTarget * Math.exp(-e.deltaY * 0.0015));
      },
      { passive: false }
    );

    const ARROWS = {
      ArrowLeft: [0.35, 0],
      ArrowRight: [-0.35, 0],
      ArrowUp: [0, 0.3],
      ArrowDown: [0, -0.3],
    };
    canvas.addEventListener("keydown", (e) => {
      if (opened) return;
      const arrow = ARROWS[e.key];
      if (arrow) {
        e.preventDefault();
        rest(4000);
        flyBy(arrow[0], pitch + arrow[1], 300);
      } else if ((e.key === "Enter" || e.key === " ") && !e.repeat) {
        e.preventDefault();
        open(centerTile());
      }
    });

    // ---------- Botões e tela cheia ----------
    function setFull(on) {
      box.classList.toggle("is-full", on);
      document.documentElement.classList.toggle("globe-lock", on);
      fullBtn.setAttribute("aria-label", on ? "Sair da tela cheia" : "Tela cheia");
      fullBtn.setAttribute("aria-pressed", String(on));
      if (!on) zoomTarget = 1;
      resize();
    }
    fullBtn.addEventListener("click", () => setFull(!isFull()));
    box.querySelector("[data-globe-in]").addEventListener("click", () => setZoom(zoomTarget * 1.3));
    box.querySelector("[data-globe-out]").addEventListener("click", () => setZoom(zoomTarget / 1.3));
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && isFull() && !opened) setFull(false);
    });

    // ---------- Ciclo de vida ----------
    canvas.addEventListener("webglcontextlost", (e) => {
      e.preventDefault();
      media.forEach((m) => {
        m.scenes = [];
        m.lastTime = -1;
      });
    });
    canvas.addEventListener("webglcontextrestored", () => {
      renderer = createRenderer(gl);
      resize();
      if (loaded) loadStills();
    });

    document.addEventListener("visibilitychange", setRunning);
    new ResizeObserver(resize).observe(box);
    new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !loaded) loadStills();
      },
      { rootMargin: "600px 0px" }
    ).observe(box);
    new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      setRunning();
    }).observe(box);
    return true;
  };
})();
