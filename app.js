/**
 * LUME VÍDEOS IA: INTERAÇÕES E RENDERIZAÇÃO VIA config.js
 */

(function () {
  "use strict";

  const cfg = window.LUME_CONFIG;
  if (!cfg) return;

  const prefersReducedMotion = window.matchMedia(
    "(prefers-reduced-motion: reduce)"
  ).matches;

  // Helper: cria link oficial do WhatsApp
  function buildWhatsAppUrl(message) {
    const cleanNumber = String(cfg.contact.whatsappNumber || "").replace(
      /\D/g,
      ""
    );
    const text = encodeURIComponent(
      message || cfg.contact.whatsappDefaultMessage || ""
    );
    return `https://wa.me/${cleanNumber}?text=${text}`;
  }

  // ==========================================================================
  // 1. MENU E LINKS DO WHATSAPP
  // ==========================================================================
  function initHeader() {
    const menuToggle = document.getElementById("menu-toggle");
    const drawer = document.getElementById("mobile-drawer");

    document.querySelectorAll("[data-whatsapp]").forEach((el) => {
      el.href = buildWhatsAppUrl();
    });

    const setOpen = (open) => {
      menuToggle.setAttribute("aria-expanded", String(open));
      drawer.hidden = !open;
    };
    menuToggle.addEventListener("click", () => setOpen(drawer.hidden));
    drawer.addEventListener("click", (e) => {
      if (e.target.closest("a")) setOpen(false);
    });
  }

  // ==========================================================================
  // 2. TELA INICIAL
  // ==========================================================================
  function initHero() {
    const { hero } = cfg;
    document.getElementById("hero-title").textContent = hero.title;
    document.getElementById("hero-subtitle").textContent = hero.subtitle;
    document.getElementById("hero-cta-primary").textContent = hero.ctaPrimary;
    document.getElementById("hero-cta-secondary").textContent = hero.ctaSecondary;
    document.getElementById("hero-photo").src = hero.sourcePhoto;

    const video = document.getElementById("hero-video");
    video.poster = hero.poster;
    if (hero.video && !prefersReducedMotion) {
      video.src = hero.video;
      video.play().catch(() => {});
    }
  }

  // ==========================================================================
  // 3. EXEMPLOS (LAZY LOAD + AUTOPLAY MUDO + VÍDEO COMPLETO COM SOM)
  // ==========================================================================
  let lazyObserver = null;
  let viewportPlayObserver = null;

  const PLAY_ICON =
    '<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M8 5.14v14l11-7-11-7Z"/></svg>';

  function renderGallery() {
    const shown = cfg.videos.filter((item) => item.videoUrl && !item.onlyGlobe);
    renderCards("video-grid", shown.filter((item) => !item.fromScratch));

    document.getElementById("scratch-heading").textContent = cfg.scratch.title;
    document.getElementById("scratch-subtitle").textContent = cfg.scratch.subtitle;
    renderCards("scratch-grid", shown.filter((item) => item.fromScratch));

    const section = document.getElementById("videos");
    setupVideoInteractions(section);
    setupSourceLightbox(section);
  }

  function renderCards(gridId, items) {
    document.getElementById(gridId).innerHTML = items
      .map((item) => {
        const photos = item.sourceImages || [];
        const details = [item.niche, item.duration].filter(Boolean).join(", ");
        return `
          <article class="video-card ${photos.length ? "" : "no-photos"} ${item.horizontal ? "is-wide" : ""}" data-video-id="${item.id}">
            ${
              photos.length
                ? `<div class="video-sources">
                    ${photos
                      .map(
                        (img) => `
                      <button
                        type="button"
                        class="source-thumb-btn"
                        data-lightbox-src="${img.src}"
                        data-lightbox-caption="${img.label}"
                        aria-label="Ampliar: ${img.label}"
                      >
                        <img src="${img.src}" alt="" loading="lazy" decoding="async" />
                      </button>`
                      )
                      .join("")}
                  </div>`
                : ""
            }
            <div
              class="video-frame"
              role="button"
              tabindex="0"
              aria-label="Assistir com som: ${item.title}"
              data-has-src="true"
            >
              <img class="video-poster" src="${item.posterUrl}" alt="" loading="lazy" decoding="async" />
              <video
                class="video-el"
                muted
                loop
                playsinline
                preload="none"
                data-src="${item.fromScratch && item.globe ? item.globe.clip : item.videoUrl}"
              ></video>
              <span class="video-play-btn" aria-hidden="true">${PLAY_ICON} Ver com som</span>
            </div>
            <div class="video-meta">
              <h3>${item.title}</h3>
              <p>${details}</p>
            </div>
          </article>`;
      })
      .join("");
  }

  let lightboxEl = null;

  function ensureLightbox() {
    if (lightboxEl) return lightboxEl;
    lightboxEl = document.createElement("div");
    lightboxEl.className = "photo-lightbox";
    lightboxEl.hidden = true;
    lightboxEl.setAttribute("role", "dialog");
    lightboxEl.setAttribute("aria-modal", "true");
    lightboxEl.setAttribute("aria-label", "Foto original usada como base");
    lightboxEl.innerHTML = `
      <div class="photo-lightbox-dialog">
        <img class="photo-lightbox-img" src="" alt="" />
        <div class="photo-lightbox-bar">
          <span class="photo-lightbox-caption"></span>
          <button type="button" class="photo-lightbox-close">Fechar</button>
        </div>
      </div>
    `;

    const close = () => {
      lightboxEl.hidden = true;
      document.body.style.overflow = "";
    };

    lightboxEl.addEventListener("click", (e) => {
      if (e.target === lightboxEl || e.target.closest(".photo-lightbox-close")) {
        close();
      }
    });

    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && !lightboxEl.hidden) close();
    });

    document.body.appendChild(lightboxEl);
    return lightboxEl;
  }

  function setupSourceLightbox(grid) {
    grid.querySelectorAll(".source-thumb-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        const lb = ensureLightbox();
        const img = lb.querySelector(".photo-lightbox-img");
        const caption = lb.querySelector(".photo-lightbox-caption");
        img.src = btn.dataset.lightboxSrc;
        img.alt = btn.dataset.lightboxCaption || "Foto original";
        caption.textContent = btn.dataset.lightboxCaption || "Foto original";
        lb.hidden = false;
        document.body.style.overflow = "hidden";
      });
    });
  }

  function setupVideoInteractions(grid) {
    const frames = grid.querySelectorAll('.video-frame[data-has-src="true"]');

    // Lazy load: só atribui src quando o card se aproxima da tela
    lazyObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          const frame = entry.target;
          const video = frame.querySelector("video");
          if (video && video.dataset.src && !video.src) {
            video.src = video.dataset.src;
            video.addEventListener(
              "loadeddata",
              () => {
                frame.classList.add("has-loaded-video");
              },
              { once: true }
            );
            video.addEventListener(
              "error",
              () => {
                // Em caso de falha de rede/bloqueio, mantém o poster limpo sem quebrar o card
                frame.dataset.videoBroken = "true";
                const btn = frame.querySelector(".video-play-btn");
                if (btn) btn.remove();
              },
              { once: true }
            );
          }
          lazyObserver.unobserve(frame);
        });
      },
      { rootMargin: "220px 0px" }
    );

    // Autoplay mudo ao entrar na tela (respeitando reduced-motion)
    viewportPlayObserver = new IntersectionObserver(
      (entries) => {
        if (prefersReducedMotion) return;
        entries.forEach((entry) => {
          const frame = entry.target;
          const video = frame.querySelector("video");
          if (!video || frame.dataset.videoBroken === "true") return;

          if (entry.isIntersecting) {
            playCardVideo(frame, video);
          } else if (!entry.isIntersecting) {
            pauseCardVideo(frame, video);
          }
        });
      },
      { threshold: 0.6 }
    );

    frames.forEach((frame) => {
      const video = frame.querySelector("video");
      if (!video) return;

      lazyObserver.observe(frame);
      viewportPlayObserver.observe(frame);

      // Hover no desktop
      frame.addEventListener("mouseenter", () => {
        if (prefersReducedMotion || frame.dataset.videoBroken === "true") return;
        playCardVideo(frame, video);
      });

      // Clique ou Enter/Espaço abre o vídeo completo com opção de som
      const openFull = () => {
        if (frame.dataset.videoBroken === "true") return;
        const card = frame.closest(".video-card");
        const videoId = card ? card.dataset.videoId : null;
        const item = cfg.videos.find((v) => v.id === videoId);
        if (!item || !item.videoUrl) return;
        openVideoModal(item, video);
      };

      frame.addEventListener("click", openFull);
      frame.addEventListener("keydown", (e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          openFull();
        }
      });
    });
  }

  let videoModalEl = null;
  let activeSourceVideo = null;
  let onModalClose = null;

  const SOUND_ON_ICON =
    '<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M3 9v6h4l5 5V4L7 9H3Zm13.5 3A4.5 4.5 0 0 0 14 7.97v8.05c1.48-.73 2.5-2.25 2.5-4.02ZM14 3.23v2.06c2.89.86 5 3.54 5 6.71s-2.11 5.85-5 6.71v2.06c4.01-.91 7-4.49 7-8.77s-2.99-7.86-7-8.77Z"/></svg>';
  const SOUND_OFF_ICON =
    '<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M16.5 12A4.5 4.5 0 0 0 14 7.97v2.21l2.45 2.45c.03-.2.05-.41.05-.63Zm2.5 0c0 .94-.2 1.82-.54 2.64l1.51 1.51A8.796 8.796 0 0 0 21 12c0-4.28-2.99-7.86-7-8.77v2.06c2.89.86 5 3.54 5 6.71ZM4.27 3 3 4.27 7.73 9H3v6h4l5 5v-6.73l4.25 4.25c-.67.52-1.42.93-2.25 1.18v2.06a8.99 8.99 0 0 0 3.69-1.81L19.73 21 21 19.73l-9-9L4.27 3ZM12 4 9.91 6.09 12 8.18V4Z"/></svg>';

  function ensureVideoModal() {
    if (videoModalEl) return videoModalEl;
    videoModalEl = document.createElement("div");
    videoModalEl.className = "video-lightbox";
    videoModalEl.hidden = true;
    videoModalEl.setAttribute("role", "dialog");
    videoModalEl.setAttribute("aria-modal", "true");
    videoModalEl.setAttribute("aria-label", "Visualizador de vídeo completo");
    videoModalEl.innerHTML = `
      <div class="video-lightbox-dialog">
        <div class="video-lightbox-header">
          <div class="video-lightbox-meta">
            <h3 class="video-lightbox-title"></h3>
            <p class="video-lightbox-niche"></p>
          </div>
          <div class="video-lightbox-actions">
            <button type="button" class="video-lightbox-btn" data-sound-toggle aria-label="Alternar som"></button>
            <button type="button" class="video-lightbox-btn" data-close-modal>Fechar</button>
          </div>
        </div>
        <div class="video-lightbox-stage">
          <video class="video-lightbox-player" controls playsinline loop></video>
        </div>
      </div>
    `;

    const player = videoModalEl.querySelector(".video-lightbox-player");
    const soundBtn = videoModalEl.querySelector("[data-sound-toggle]");

    const syncSoundBtn = () => {
      const muted = player.muted;
      soundBtn.classList.toggle("is-active", !muted);
      soundBtn.innerHTML = muted
        ? `${SOUND_OFF_ICON}<span>Sem som</span>`
        : `${SOUND_ON_ICON}<span>Som</span>`;
    };

    soundBtn.addEventListener("click", () => {
      player.muted = !player.muted;
      syncSoundBtn();
    });

    player.addEventListener("volumechange", syncSoundBtn);

    const close = () => {
      player.pause();
      player.removeAttribute("src");
      player.load();
      videoModalEl.hidden = true;
      document.body.style.overflow = "";
      if (activeSourceVideo && !prefersReducedMotion) {
        activeSourceVideo.play().catch(() => {});
      }
      activeSourceVideo = null;
      const afterClose = onModalClose;
      onModalClose = null;
      if (afterClose) afterClose();
    };

    videoModalEl.addEventListener("click", (e) => {
      if (e.target === videoModalEl || e.target.closest("[data-close-modal]")) {
        close();
      }
    });

    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && !videoModalEl.hidden) close();
    });

    videoModalEl._syncSoundBtn = syncSoundBtn;
    document.body.appendChild(videoModalEl);
    return videoModalEl;
  }

  function openVideoModal(item, sourceVideo, afterClose) {
    const modal = ensureVideoModal();
    onModalClose = afterClose || null;
    const player = modal.querySelector(".video-lightbox-player");
    const titleEl = modal.querySelector(".video-lightbox-title");
    const nicheEl = modal.querySelector(".video-lightbox-niche");

    if (sourceVideo) {
      activeSourceVideo = sourceVideo;
      sourceVideo.pause();
    }

    modal.classList.toggle("is-wide", Boolean(item.horizontal));
    titleEl.textContent = item.title || "";
    nicheEl.textContent = item.niche || "";
    player.poster = item.posterUrl || "";
    player.src = item.videoUrl;
    player.currentTime = 0;
    // Inicia com som ligado porque foi aberto por clique direto do usuário
    player.muted = false;
    modal._syncSoundBtn();

    modal.hidden = false;
    document.body.style.overflow = "hidden";

    const playPromise = player.play();
    if (playPromise && typeof playPromise.catch === "function") {
      playPromise.catch(() => {
        // Fallback caso o navegador bloqueie áudio automático
        player.muted = true;
        modal._syncSoundBtn();
        player.play().catch(() => {});
      });
    }
  }

  function playCardVideo(frame, video) {
    if (video.dataset.src && !video.src) {
      video.src = video.dataset.src;
    }
    const playPromise = video.play();
    if (playPromise && typeof playPromise.then === "function") {
      playPromise
        .then(() => {
          frame.classList.add("is-playing");
        })
        .catch(() => {});
    }
  }

  function pauseCardVideo(frame, video) {
    video.pause();
    frame.classList.remove("is-playing");
  }

  // ==========================================================================
  // 4. GLOBO 3D COM TODOS OS VÍDEOS (desenho e interação em globe.js)
  // ==========================================================================
  function initGlobe() {
    const items = cfg.videos.filter((item) => item.videoUrl && item.globe);
    const box = document.getElementById("globe-box");
    document.getElementById("globe-heading").textContent = cfg.globe.title;
    document.getElementById("globe-subtitle").textContent = cfg.globe.subtitle;

    const open = (item, afterClose) => {
      openVideoModal(item, null, afterClose);
      videoModalEl.querySelector("[data-close-modal]").focus();
    };
    if (window.createLumeGlobe(box, items, { onOpen: open })) return;

    // Navegador sem WebGL: os mesmos vídeos em uma grade simples
    box.className = "container globe-fallback";
    box.innerHTML = items
      .map(
        (item, i) => `
        <button type="button" data-index="${i}">
          <img src="${item.posterUrl}" alt="" loading="lazy" />
          <span>${item.title}</span>
        </button>`
      )
      .join("");
    box.addEventListener("click", (e) => {
      const btn = e.target.closest("button");
      if (btn) open(items[btn.dataset.index], () => btn.focus());
    });
  }

  // ==========================================================================
  // 5. COMO FUNCIONA, PREÇOS, DÚVIDAS E RODAPÉ
  // ==========================================================================
  function initSteps() {
    document.getElementById("steps-list").innerHTML = cfg.steps
      .map((step) => `<li><h3>${step.title}</h3><p>${step.description}</p></li>`)
      .join("");
  }

  function initPricing() {
    document.getElementById("pricing-list").innerHTML = cfg.pricing
      .map(
        (plan) => `
        <li>
          <div class="menu-item">
            <h3>${plan.name}</h3>
            <p>${plan.description}</p>
          </div>
          <p class="menu-price">
            <strong>${plan.price}</strong>
            ${plan.unitNote ? `<span>${plan.unitNote}</span>` : ""}
          </p>
          <a
            href="${buildWhatsAppUrl(plan.whatsappMessage)}"
            target="_blank"
            rel="noopener noreferrer"
            class="btn btn-dark"
          >${plan.ctaText}</a>
        </li>`
      )
      .join("");
  }

  function initFaq() {
    document.getElementById("faq-list").innerHTML = cfg.faq
      .map(
        (item, i) => `
        <details name="faq" ${i === 0 ? "open" : ""}>
          <summary>${item.question}</summary>
          <p>${item.answer}</p>
        </details>`
      )
      .join("");
  }

  function initFooter() {
    const c = cfg.contact;
    const links = [
      ["WhatsApp", buildWhatsAppUrl()],
      ["Instagram", c.instagramUrl],
      ["TikTok", c.tiktokUrl],
      [c.email, `mailto:${c.email}`],
    ];
    document.getElementById("footer-tagline").textContent = cfg.brand.tagline;
    document.getElementById("footer-year").textContent = new Date().getFullYear();
    document.getElementById("footer-links").innerHTML = links
      .map(([label, url]) => {
        const external = url.startsWith("mailto:")
          ? ""
          : ' target="_blank" rel="noopener noreferrer"';
        return `<li><a href="${url}"${external}>${label}</a></li>`;
      })
      .join("");
  }

  initHeader();
  initHero();
  renderGallery();
  initGlobe();
  initSteps();
  initPricing();
  initFaq();
  initFooter();
})();
