/**
 * LUME VÍDEOS IA — INTERAÇÕES E RENDERIZAÇÃO VIA config.js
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
  // 1. HEADER, MENU MOBILE & LINKS WHATSAPP
  // ==========================================================================
  function initHeader() {
    const header = document.getElementById("site-header");
    const menuToggle = document.getElementById("menu-toggle");
    const mobileDrawer = document.getElementById("mobile-drawer");
    const defaultWaUrl = buildWhatsAppUrl(cfg.contact.whatsappDefaultMessage);

    ["header-whatsapp-btn", "mobile-whatsapp-btn", "hero-cta-primary", "final-whatsapp-btn"].forEach(
      (id) => {
        const el = document.getElementById(id);
        if (el) el.href = defaultWaUrl;
      }
    );

    const onScroll = () => {
      if (!header) return;
      header.classList.toggle("is-scrolled", window.scrollY > 24);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });

    if (menuToggle && mobileDrawer) {
      menuToggle.addEventListener("click", () => {
        const expanded = menuToggle.getAttribute("aria-expanded") === "true";
        menuToggle.setAttribute("aria-expanded", String(!expanded));
        mobileDrawer.hidden = expanded;
      });

      mobileDrawer.querySelectorAll("a").forEach((link) => {
        link.addEventListener("click", () => {
          menuToggle.setAttribute("aria-expanded", "false");
          mobileDrawer.hidden = true;
        });
      });
    }
  }

  // ==========================================================================
  // 2. HERO (TEXTOS + VÍDEO VERTICAL EM LOOP MUDO)
  // ==========================================================================
  function initHero() {
    const titleEl = document.getElementById("hero-title");
    const subtitleEl = document.getElementById("hero-subtitle");
    const ctaPrimary = document.getElementById("hero-cta-primary");
    const ctaSecondary = document.getElementById("hero-cta-secondary");
    const specsEl = document.getElementById("hero-specs");
    const frame = document.getElementById("hero-video-frame");
    const video = document.getElementById("hero-video");
    const posterImg = document.getElementById("hero-poster-fallback");

    if (titleEl && cfg.hero) {
      titleEl.innerHTML = `${cfg.hero.titleLine1}<br /><span class="hero-title-accent">${cfg.hero.titleLine2}</span>`;
    }
    if (subtitleEl && cfg.hero.subtitle) {
      subtitleEl.textContent = cfg.hero.subtitle;
    }
    if (ctaPrimary && cfg.hero.ctaPrimary) {
      ctaPrimary.textContent = cfg.hero.ctaPrimary;
    }
    if (ctaSecondary && cfg.hero.ctaSecondary) {
      const svg = ctaSecondary.querySelector("svg");
      ctaSecondary.textContent = cfg.hero.ctaSecondary + " ";
      if (svg) ctaSecondary.appendChild(svg);
    }

    if (specsEl && Array.isArray(cfg.hero.metaSpecs)) {
      specsEl.innerHTML = cfg.hero.metaSpecs
        .map((spec) => `<li>${spec}</li>`)
        .join("");
    }

    if (posterImg && cfg.hero.backgroundPoster) {
      posterImg.src = cfg.hero.backgroundPoster;
    }

    if (video && frame && cfg.hero.backgroundVideo && !prefersReducedMotion) {
      video.poster = cfg.hero.backgroundPoster || "";
      video.src = cfg.hero.backgroundVideo;
      video.addEventListener("canplay", () => {
        frame.classList.add("has-video");
        video.play().catch(() => {});
      });
      video.addEventListener("error", () => {
        frame.classList.remove("has-video");
      });
    }
  }

  // ==========================================================================
  // 3. MARQUEE FINO DE NICHOS
  // ==========================================================================
  function initMarquee() {
    const track = document.getElementById("marquee-track");
    if (!track || !Array.isArray(cfg.niches)) return;

    const buildGroup = () => {
      const items = cfg.niches
        .map(
          (niche) =>
            `<span class="marquee-item">${niche}</span><span class="marquee-dot" aria-hidden="true">•</span>`
        )
        .join("");
      return `<div class="marquee-group">${items}${items}</div>`;
    };

    // Duplicado para loop infinito sem emenda
    track.innerHTML = buildGroup() + buildGroup();
  }

  // ==========================================================================
  // 4. GALERIA MASONRY "VÍDEOS RECENTES" (LAZY LOAD + AUTOPLAY + PLAY/PAUSE)
  // ==========================================================================
  let activeFilter = "Todos";
  let lazyObserver = null;
  let viewportPlayObserver = null;

  const PLAY_ICON =
    '<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M8 5.14v14l11-7-11-7Z"/></svg>';
  const PAUSE_ICON =
    '<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M7 5h4v14H7V5Zm6 0h4v14h-4V5Z"/></svg>';

  function initGallery() {
    const filtersEl = document.getElementById("gallery-filters");
    if (!filtersEl || !Array.isArray(cfg.videos)) return;

    const uniqueNiches = [
      "Todos",
      ...new Set(cfg.videos.map((v) => v.niche).filter(Boolean)),
    ];

    filtersEl.innerHTML = uniqueNiches
      .map(
        (niche) => `
        <button
          type="button"
          class="filter-btn ${niche === activeFilter ? "is-active" : ""}"
          role="tab"
          aria-selected="${niche === activeFilter}"
          data-filter="${niche}"
        >
          ${niche}
        </button>`
      )
      .join("");

    filtersEl.addEventListener("click", (e) => {
      const btn = e.target.closest(".filter-btn");
      if (!btn) return;
      activeFilter = btn.dataset.filter;
      filtersEl.querySelectorAll(".filter-btn").forEach((b) => {
        const isActive = b.dataset.filter === activeFilter;
        b.classList.toggle("is-active", isActive);
        b.setAttribute("aria-selected", String(isActive));
      });
      renderGallery(true);
    });

    renderGallery(false);
  }

  function renderGallery(immediateReveal = false) {
    const grid = document.getElementById("video-grid");
    if (!grid) return;

    if (lazyObserver) lazyObserver.disconnect();
    if (viewportPlayObserver) viewportPlayObserver.disconnect();

    const filtered =
      activeFilter === "Todos"
        ? cfg.videos
        : cfg.videos.filter((v) => v.niche === activeFilter);

    grid.innerHTML = filtered
      .map((item) => {
        const hasVideoSrc = Boolean(item.videoUrl && item.videoUrl.trim());
        return `
          <article class="video-card reveal ${immediateReveal ? "is-visible" : ""}" data-video-id="${item.id}">
            <div
              class="video-frame"
              role="button"
              tabindex="0"
              aria-label="${item.title} — ${item.niche}. ${
                hasVideoSrc ? "Clique para abrir o vídeo completo com som" : "Prévia visual"
              }"
              data-has-src="${hasVideoSrc}"
            >
              <div class="video-media-wrap">
                <img
                  class="video-poster"
                  src="${item.posterUrl}"
                  alt="${item.title} (${item.niche})"
                  loading="lazy"
                  decoding="async"
                />
                ${
                  hasVideoSrc
                    ? `<video
                        class="video-el"
                        muted
                        loop
                        playsinline
                        preload="none"
                        poster="${item.posterUrl}"
                        data-src="${item.videoUrl}"
                      ></video>`
                    : ""
                }
              </div>
              <div class="video-overlay" aria-hidden="true"></div>
              <div class="video-top-bar">
                <span class="video-chip ${item.featured ? "video-chip-gold" : ""}">
                  ${item.featured ? "Destaque" : item.niche}
                </span>
                <span class="video-chip">${item.duration || "0:30"}</span>
              </div>
              ${
                hasVideoSrc
                  ? `<span class="video-play-btn" aria-hidden="true">${PLAY_ICON}</span>`
                  : `<span class="video-slot-note">Slot pronto em config.js</span>`
              }
            </div>
            <div class="video-meta">
              <h3 class="video-title">${item.title}</h3>
              <p class="video-niche">${item.niche}</p>
            </div>
            ${
              Array.isArray(item.sourceImages) && item.sourceImages.length > 0
                ? `<div class="video-sources" aria-label="Fotos usadas como base para este vídeo">
                    <div class="video-sources-head">
                      <span class="video-sources-label">Baseado nestas fotos</span>
                      <span class="video-sources-arrow">↑ Vídeo pronto</span>
                    </div>
                    <div class="video-sources-thumbs">
                      ${item.sourceImages
                        .map(
                          (img) => `
                        <button
                          type="button"
                          class="source-thumb-btn"
                          data-lightbox-src="${img.src}"
                          data-lightbox-caption="${img.label || item.title}"
                          aria-label="Ampliar ${img.label || "foto original"}"
                        >
                          <img src="${img.src}" alt="${img.label || item.title}" loading="lazy" decoding="async" />
                          ${img.label ? `<span class="source-thumb-caption">${img.label}</span>` : ""}
                        </button>`
                        )
                        .join("")}
                    </div>
                  </div>`
                : ""
            }
          </article>
        `;
      })
      .join("");

    setupVideoInteractions(grid);
    setupSourceLightbox(grid);
    observeReveals(grid);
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

    // Autoplay mudo ao entrar na tela (respeitando pausa manual e reduced-motion)
    viewportPlayObserver = new IntersectionObserver(
      (entries) => {
        if (prefersReducedMotion) return;
        entries.forEach((entry) => {
          const frame = entry.target;
          const video = frame.querySelector("video");
          if (!video || frame.dataset.videoBroken === "true") return;

          if (entry.isIntersecting && frame.dataset.userPaused !== "true") {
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
        if (frame.dataset.userPaused === "true") return;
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

  function openVideoModal(item, sourceVideo) {
    const modal = ensureVideoModal();
    const player = modal.querySelector(".video-lightbox-player");
    const titleEl = modal.querySelector(".video-lightbox-title");
    const nicheEl = modal.querySelector(".video-lightbox-niche");

    if (sourceVideo) {
      activeSourceVideo = sourceVideo;
      sourceVideo.pause();
    }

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
          const btn = frame.querySelector(".video-play-btn");
          if (btn) btn.innerHTML = PAUSE_ICON;
        })
        .catch(() => {});
    }
  }

  function pauseCardVideo(frame, video) {
    video.pause();
    frame.classList.remove("is-playing");
    const btn = frame.querySelector(".video-play-btn");
    if (btn) btn.innerHTML = PLAY_ICON;
  }

  // ==========================================================================
  // 5. COMO FUNCIONA (3 PASSOS)
  // ==========================================================================
  function initSteps() {
    const grid = document.getElementById("steps-grid");
    if (!grid || !Array.isArray(cfg.steps)) return;

    grid.innerHTML = cfg.steps
      .map(
        (step) => `
        <li class="step-item reveal">
          <span class="step-number">${step.number}</span>
          <h3 class="step-title">${step.title}</h3>
          <p class="step-desc">${step.description}</p>
        </li>`
      )
      .join("");
  }

  // ==========================================================================
  // 6. PREÇOS (3 CARDS)
  // ==========================================================================
  function initPricing() {
    const grid = document.getElementById("pricing-grid");
    if (!grid || !Array.isArray(cfg.pricing)) return;

    grid.innerHTML = cfg.pricing
      .map((plan) => {
        const waUrl = buildWhatsAppUrl(plan.whatsappMessage);
        const btnClass = plan.highlighted ? "btn btn-gold btn-full" : "btn btn-outline btn-full";
        return `
          <article class="price-card reveal ${plan.highlighted ? "is-highlighted" : ""}">
            <div class="price-top">
              <h3 class="price-name">${plan.name}</h3>
              ${plan.badge ? `<span class="price-badge">${plan.badge}</span>` : ""}
            </div>
            <p class="price-qty">${plan.quantity}</p>
            <p class="price-value">${plan.price}</p>
            <p class="price-unit">${plan.unitNote}</p>
            <div class="price-divider" aria-hidden="true"></div>
            <ul class="price-features">
              ${plan.features.map((f) => `<li>${f}</li>`).join("")}
            </ul>
            <a
              href="${waUrl}"
              target="_blank"
              rel="noopener noreferrer"
              class="${btnClass}"
            >
              ${plan.ctaText}
            </a>
          </article>
        `;
      })
      .join("");
  }

  // ==========================================================================
  // 7. PROVA SOCIAL SIMPLES
  // ==========================================================================
  function initSocialProof() {
    const metricsEl = document.getElementById("proof-metrics");
    const regionsLabelEl = document.getElementById("proof-regions-label");
    const regionsListEl = document.getElementById("regions-list");
    const sp = cfg.socialProof;
    if (!sp) return;

    if (metricsEl) {
      metricsEl.innerHTML = `
        <div class="proof-metric">
          <p class="proof-value">${sp.ratingValue}<span class="proof-star" aria-hidden="true">★</span></p>
          <p class="proof-label">${sp.ratingLabel}</p>
        </div>
        <div class="proof-metric">
          <p class="proof-value">${sp.deliveryValue}</p>
          <p class="proof-label">${sp.deliveryLabel}</p>
        </div>
        <div class="proof-metric">
          <p class="proof-value">${sp.approvalValue}</p>
          <p class="proof-label">${sp.approvalLabel}</p>
        </div>
      `;
    }

    if (regionsLabelEl && sp.regionsLabel) {
      regionsLabelEl.textContent = sp.regionsLabel;
    }

    if (regionsListEl && Array.isArray(sp.regions)) {
      regionsListEl.innerHTML = sp.regions
        .map((region) => `<li>${region}</li>`)
        .join("");
    }
  }

  // ==========================================================================
  // 8. FAQ ACORDEÃO ACESSÍVEL
  // ==========================================================================
  function initFaq() {
    const list = document.getElementById("faq-list");
    if (!list || !Array.isArray(cfg.faq)) return;

    list.innerHTML = cfg.faq
      .map(
        (item, idx) => `
        <div class="faq-item reveal">
          <button
            type="button"
            class="faq-trigger"
            aria-expanded="false"
            aria-controls="faq-panel-${idx}"
            id="faq-trigger-${idx}"
          >
            <span>${item.question}</span>
            <span class="faq-icon" aria-hidden="true"></span>
          </button>
          <div
            class="faq-panel"
            id="faq-panel-${idx}"
            role="region"
            aria-labelledby="faq-trigger-${idx}"
          >
            <div class="faq-panel-inner">
              <p class="faq-answer">${item.answer}</p>
            </div>
          </div>
        </div>`
      )
      .join("");

    list.addEventListener("click", (e) => {
      const trigger = e.target.closest(".faq-trigger");
      if (!trigger) return;
      const item = trigger.closest(".faq-item");
      const isOpen = item.classList.contains("is-open");

      // Fecha os demais para manter a seção limpa
      list.querySelectorAll(".faq-item.is-open").forEach((openItem) => {
        openItem.classList.remove("is-open");
        const btn = openItem.querySelector(".faq-trigger");
        if (btn) btn.setAttribute("aria-expanded", "false");
      });

      if (!isOpen) {
        item.classList.add("is-open");
        trigger.setAttribute("aria-expanded", "true");
      }
    });
  }

  // ==========================================================================
  // 9. FOOTER
  // ==========================================================================
  function initFooter() {
    const tagline = document.getElementById("footer-tagline");
    const links = document.getElementById("footer-links");
    const year = document.getElementById("footer-year");

    if (tagline && cfg.brand.tagline) {
      tagline.textContent = cfg.brand.tagline;
    }

    if (links && cfg.contact) {
      const waUrl = buildWhatsAppUrl(cfg.contact.whatsappDefaultMessage);
      links.innerHTML = `
        <div class="footer-col">
          <span class="footer-col-label">Instagram</span>
          <a href="${cfg.contact.instagramUrl}" target="_blank" rel="noopener noreferrer">
            ${cfg.contact.instagramHandle}
          </a>
        </div>
        <div class="footer-col">
          <span class="footer-col-label">TikTok</span>
          <a href="${cfg.contact.tiktokUrl}" target="_blank" rel="noopener noreferrer">
            ${cfg.contact.tiktokHandle}
          </a>
        </div>
        <div class="footer-col">
          <span class="footer-col-label">E-mail</span>
          <a href="mailto:${cfg.contact.email}">${cfg.contact.email}</a>
        </div>
        <div class="footer-col">
          <span class="footer-col-label">WhatsApp</span>
          <a href="${waUrl}" target="_blank" rel="noopener noreferrer">
            ${cfg.contact.whatsappDisplay}
          </a>
        </div>
      `;
    }

    if (year) {
      year.textContent = String(new Date().getFullYear());
    }
  }

  // ==========================================================================
  // 10. REVEAL DISCRETO AO ROLAR
  // ==========================================================================
  function observeReveals(root = document) {
    const elements = root.querySelectorAll(".reveal:not(.is-visible)");
    if (prefersReducedMotion || !("IntersectionObserver" in window)) {
      elements.forEach((el) => el.classList.add("is-visible"));
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -30px 0px" }
    );

    elements.forEach((el) => observer.observe(el));
  }

  // Boot
  initHeader();
  initHero();
  initMarquee();
  initGallery();
  initSteps();
  initPricing();
  initSocialProof();
  initFaq();
  initFooter();
  observeReveals(document);
})();
