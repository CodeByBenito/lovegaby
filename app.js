(function () {
  "use strict";

  const config = window.LOVE_CONFIG;
  if (!config) {
    return;
  }

  const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  // ===========================================================================
  // UTILITÁRIOS DE DOM
  // ===========================================================================
  function setText(id, value) {
    const el = document.getElementById(id);
    if (el && typeof value === "string") {
      el.textContent = value;
    }
  }

  function parseSpotifyEmbedUrl(rawUrl) {
    if (!rawUrl || typeof rawUrl !== "string") {
      return null;
    }
    const trimmed = rawUrl.trim();
    // Aceita links como:
    // https://open.spotify.com/track/ID
    // https://open.spotify.com/intl-pt/track/ID?si=...
    // https://open.spotify.com/embed/track/ID
    // https://open.spotify.com/playlist/ID ou /album/ID
    const match = trimmed.match(
      /open\.spotify\.com\/(?:intl-[a-z-]+\/)?(?:embed\/)?(track|album|playlist|episode)\/([a-zA-Z0-9]+)/i
    );
    if (!match) {
      return null;
    }
    const type = match[1].toLowerCase();
    const id = match[2];
    return `https://open.spotify.com/embed/${type}/${id}?utm_source=generator&theme=0`;
  }

  // ===========================================================================
  // 1. HIDRATAÇÃO DO CONTEÚDO A PARTIR DO config.js
  // ===========================================================================
  function hydrateContent() {
    const destinataria = config.destinataria || "Gaby";
    document.title = `Para ${destinataria}`;

    // Envelope
    if (config.envelope) {
      setText("env-etiqueta", config.envelope.etiqueta);
      setText("env-para", config.envelope.para);
      setText("env-preview-para", config.envelope.para);
      setText("env-instrucao", config.envelope.instrucao);
      setText("env-assinatura-frente", config.envelope.assinaturaFrente);
    }

    // Cabeçalho
    if (config.cabecalho) {
      setText("hero-etiqueta", config.cabecalho.etiqueta);
      setText("hero-titulo", config.cabecalho.titulo);
      setText("hero-subtitulo", config.cabecalho.subtitulo);
    }

    // Música do Spotify
    if (config.musica) {
      setText("music-etiqueta", config.musica.etiqueta);
      setText("spotify-heading", config.musica.tituloCard);
      setText("music-descricao", config.musica.descricao);
      setText("music-btn-text", config.musica.textoBotao || "Abrir no Spotify");

      const spotifyLink = document.getElementById("spotify-open-link");
      if (spotifyLink && config.musica.spotifyUrl) {
        spotifyLink.href = config.musica.spotifyUrl;
      }

      const embedContainer = document.getElementById("spotify-embed-container");
      if (embedContainer) {
        const embedUrl = parseSpotifyEmbedUrl(config.musica.spotifyUrl);
        if (embedUrl) {
          const iframe = document.createElement("iframe");
          iframe.src = embedUrl;
          iframe.title = "Player da música no Spotify";
          iframe.allow =
            "autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture";
          iframe.loading = "lazy";
          embedContainer.appendChild(iframe);
        } else {
          const fallback = document.createElement("div");
          fallback.className = "spotify-fallback";
          fallback.textContent =
            "Clique no botão abaixo para ouvir a música diretamente no Spotify.";
          embedContainer.appendChild(fallback);
        }
      }
    }

    // Carta principal
    if (config.carta) {
      setText("letter-date", config.carta.data);
      setText("letter-greeting", config.carta.saudacao);
      setText("letter-closing", config.carta.despedida);
      setText("letter-signature", config.carta.assinatura || config.remetente || "");
      setText("letter-ps", config.carta.ps || "");

      const letterBody = document.getElementById("letter-body");
      if (letterBody && Array.isArray(config.carta.paragrafos)) {
        letterBody.innerHTML = "";
        config.carta.paragrafos.forEach((paragraphText) => {
          const p = document.createElement("p");
          p.textContent = paragraphText;
          letterBody.appendChild(p);
        });
      }
    }

    // Galeria de Polaroids
    if (config.galeria) {
      setText("gallery-etiqueta", config.galeria.etiqueta);
      setText("gallery-heading", config.galeria.titulo);
      setText("gallery-subtitulo", config.galeria.subtitulo);
      renderPolaroids(config.galeria.fotos || []);
    }

    // Rodapé
    if (config.rodape) {
      setText("closing-title", config.rodape.titulo);
      setText("closing-text", config.rodape.texto);
      setText("closing-btn-text", config.rodape.botaoTexto);
    }
    setText("footer-destinataria", destinataria);
  }

  // ===========================================================================
  // 2. RENDERIZAÇÃO DO MURAL POLAROID + LIGHTBOX
  // ===========================================================================
  let currentPhotos = [];
  let activePhotoIndex = 0;
  let lastFocusedTrigger = null;

  const TILT_ANGLES = [-2.2, 1.9, -1.5, 2.3, -1.8, 1.6];
  const TAPE_STYLES = ["rosa", "salvia", "dourada"];

  function renderPolaroids(photos) {
    currentPhotos = photos;
    const grid = document.getElementById("polaroid-grid");
    if (!grid) {
      return;
    }
    grid.innerHTML = "";

    photos.forEach((photo, index) => {
      const figure = document.createElement("figure");
      figure.className = "polaroid-card";
      const tilt =
        typeof photo.rotacao === "number"
          ? photo.rotacao
          : TILT_ANGLES[index % TILT_ANGLES.length];
      figure.style.setProperty("--tilt", `${tilt}deg`);

      // Fita washi no topo da Polaroid
      const tapeStyle = TAPE_STYLES.includes(photo.fita)
        ? photo.fita
        : TAPE_STYLES[index % TAPE_STYLES.length];
      const tape = document.createElement("span");
      tape.className = `washi-tape washi-top-center washi-${tapeStyle}`;
      tape.setAttribute("aria-hidden", "true");
      figure.appendChild(tape);

      const trigger = document.createElement("button");
      trigger.type = "button";
      trigger.className = "polaroid-trigger";
      trigger.setAttribute(
        "aria-label",
        `Abrir foto ${index + 1}: ${photo.legenda || "Lembrança"}`
      );
      trigger.addEventListener("click", () => openLightbox(index, trigger));

      const frame = document.createElement("div");
      frame.className =
        photo.formato === "horizontal"
          ? "polaroid-frame polaroid-frame-wide"
          : "polaroid-frame";

      const img = document.createElement("img");
      img.src = photo.arquivo;
      img.alt = photo.legenda || `Foto ${index + 1}`;
      img.loading = "lazy";
      img.decoding = "async";
      if (photo.enquadramento) {
        img.style.objectPosition = photo.enquadramento;
      }
      img.addEventListener("error", () => {
        img.src =
          "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 600 680'%3E%3Crect width='600' height='680' fill='%23f3e6e1'/%3E%3Ctext x='300' y='330' text-anchor='middle' font-family='Georgia,serif' font-style='italic' font-size='26' fill='%238b525d'%3EFoto n%C3%A3o encontrada%3C/text%3E%3Ctext x='300' y='370' text-anchor='middle' font-family='Georgia,serif' font-size='18' fill='%239c737c'%3EVerifique o caminho no config.js%3C/text%3E%3C/svg%3E";
      });

      frame.appendChild(img);
      trigger.appendChild(frame);

      const captionWrap = document.createElement("figcaption");
      captionWrap.className = "polaroid-caption-wrap";

      const caption = document.createElement("p");
      caption.className = "polaroid-caption";
      caption.textContent = photo.legenda || "";
      captionWrap.appendChild(caption);

      if (photo.data) {
        const dateEl = document.createElement("span");
        dateEl.className = "polaroid-date";
        dateEl.textContent = photo.data;
        captionWrap.appendChild(dateEl);
      }

      trigger.appendChild(captionWrap);
      figure.appendChild(trigger);
      grid.appendChild(figure);
    });
  }

  function setupLightbox() {
    const lightbox = document.getElementById("lightbox");
    const backdrop = document.getElementById("lightbox-backdrop");
    const closeBtn = document.getElementById("lightbox-close");
    const prevBtn = document.getElementById("lightbox-prev");
    const nextBtn = document.getElementById("lightbox-next");
    const polaroidEl = lightbox ? lightbox.querySelector(".lightbox-polaroid") : null;

    if (!lightbox) {
      return;
    }

    function closeLightbox() {
      lightbox.classList.remove("is-open");
      lightbox.setAttribute("aria-hidden", "true");
      document.body.style.overflow = "";
      if (lastFocusedTrigger) {
        lastFocusedTrigger.focus();
      }
    }

    function stepPhoto(delta) {
      if (!currentPhotos.length) {
        return;
      }
      activePhotoIndex = (activePhotoIndex + delta + currentPhotos.length) % currentPhotos.length;
      updateLightboxView();
    }

    backdrop.addEventListener("click", closeLightbox);
    closeBtn.addEventListener("click", closeLightbox);
    prevBtn.addEventListener("click", () => stepPhoto(-1));
    nextBtn.addEventListener("click", () => stepPhoto(1));

    document.addEventListener("keydown", (event) => {
      if (!lightbox.classList.contains("is-open")) {
        return;
      }
      if (event.key === "Escape") {
        closeLightbox();
      } else if (event.key === "ArrowLeft") {
        stepPhoto(-1);
      } else if (event.key === "ArrowRight") {
        stepPhoto(1);
      }
    });

    // Swipe horizontal no celular dentro do Lightbox
    if (polaroidEl) {
      let touchStartX = 0;
      polaroidEl.addEventListener(
        "touchstart",
        (e) => {
          if (e.touches.length === 1) {
            touchStartX = e.touches[0].clientX;
          }
        },
        { passive: true }
      );
      polaroidEl.addEventListener(
        "touchend",
        (e) => {
          if (e.changedTouches.length === 1) {
            const diffX = e.changedTouches[0].clientX - touchStartX;
            if (Math.abs(diffX) > 45) {
              stepPhoto(diffX > 0 ? -1 : 1);
            }
          }
        },
        { passive: true }
      );
    }
  }

  function updateLightboxView() {
    const photo = currentPhotos[activePhotoIndex];
    if (!photo) {
      return;
    }
    const img = document.getElementById("lightbox-img");
    const caption = document.getElementById("lightbox-caption");
    const dateEl = document.getElementById("lightbox-date");
    const counter = document.getElementById("lightbox-counter");

    if (img) {
      img.src = photo.arquivo;
      img.alt = photo.legenda || `Foto ${activePhotoIndex + 1}`;
    }
    if (caption) {
      caption.textContent = photo.legenda || "";
    }
    if (dateEl) {
      dateEl.textContent = photo.data || "";
    }
    if (counter) {
      counter.textContent = `${activePhotoIndex + 1} / ${currentPhotos.length}`;
    }
  }

  function openLightbox(index, triggerEl) {
    const lightbox = document.getElementById("lightbox");
    const closeBtn = document.getElementById("lightbox-close");
    if (!lightbox || !currentPhotos.length) {
      return;
    }
    activePhotoIndex = index;
    lastFocusedTrigger = triggerEl || null;
    updateLightboxView();
    lightbox.classList.add("is-open");
    lightbox.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";
    if (closeBtn) {
      closeBtn.focus();
    }
  }

  // ===========================================================================
  // 3. SISTEMA DE PÉTALAS DE ROSA CAINDO SUAVEMENTE (CANVAS)
  // ===========================================================================
  const petalsEngine = (function createPetalsEngine() {
    const canvas = document.getElementById("petals-canvas");
    if (!canvas || prefersReducedMotion) {
      return {
        start: function () {},
        burst: function () {}
      };
    }

    const ctx = canvas.getContext("2d");
    let width = window.innerWidth;
    let height = window.innerHeight;
    let dpr = Math.min(window.devicePixelRatio || 1, 2);
    let ambientPetals = [];
    let burstPetals = [];
    let rafId = null;
    let isRunning = false;

    const COLORS = [
      { fill: "rgba(196, 98, 114, 0.72)", edge: "rgba(148, 52, 68, 0.45)" },
      { fill: "rgba(218, 138, 150, 0.68)", edge: "rgba(176, 86, 102, 0.4)" },
      { fill: "rgba(232, 174, 182, 0.74)", edge: "rgba(198, 118, 132, 0.36)" },
      { fill: "rgba(166, 61, 79, 0.62)", edge: "rgba(122, 36, 52, 0.42)" }
    ];

    function resize() {
      width = window.innerWidth;
      height = window.innerHeight;
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    }

    function createAmbientPetal(randomY) {
      const palette = COLORS[Math.floor(Math.random() * COLORS.length)];
      return {
        x: Math.random() * width,
        y: randomY ? Math.random() * height : -20 - Math.random() * 80,
        size: 7 + Math.random() * 8,
        speedY: 0.42 + Math.random() * 0.62,
        driftAmp: 0.35 + Math.random() * 0.65,
        driftFreq: 0.008 + Math.random() * 0.012,
        phase: Math.random() * Math.PI * 2,
        rotation: Math.random() * Math.PI * 2,
        rotSpeed: (Math.random() - 0.5) * 0.022,
        flip: Math.random() * Math.PI * 2,
        flipSpeed: 0.014 + Math.random() * 0.02,
        palette
      };
    }

    function drawPetal(p, alphaMultiplier) {
      ctx.save();
      ctx.translate(p.x, p.y);
      ctx.rotate(p.rotation);
      const scaleY = 0.45 + 0.55 * Math.abs(Math.cos(p.flip));
      ctx.scale(1, scaleY);
      ctx.globalAlpha = alphaMultiplier;

      const s = p.size;
      ctx.beginPath();
      // Forma orgânica de pétala de rosa (gota suavemente chanfrada)
      ctx.moveTo(0, -s);
      ctx.bezierCurveTo(s * 0.95, -s * 0.75, s * 0.9, s * 0.55, 0, s * 0.95);
      ctx.bezierCurveTo(-s * 0.9, s * 0.55, -s * 0.95, -s * 0.75, 0, -s);
      ctx.closePath();

      ctx.fillStyle = p.palette.fill;
      ctx.fill();
      ctx.lineWidth = 0.7;
      ctx.strokeStyle = p.palette.edge;
      ctx.stroke();

      ctx.restore();
    }

    function initAmbient() {
      const targetCount = width < 640 ? 15 : 23;
      ambientPetals = [];
      for (let i = 0; i < targetCount; i += 1) {
        ambientPetals.push(createAmbientPetal(true));
      }
    }

    function burst(originX, originY, count) {
      const total = count || 18;
      for (let i = 0; i < total; i += 1) {
        const angle = -Math.PI / 2 + (Math.random() - 0.5) * 2.2;
        const speed = 2.4 + Math.random() * 4.4;
        const palette = COLORS[Math.floor(Math.random() * COLORS.length)];
        burstPetals.push({
          x: originX + (Math.random() - 0.5) * 34,
          y: originY + (Math.random() - 0.5) * 20,
          vx: Math.cos(angle) * speed,
          vy: Math.sin(angle) * speed - 0.8,
          gravity: 0.055 + Math.random() * 0.03,
          drag: 0.985,
          size: 7 + Math.random() * 7.5,
          rotation: Math.random() * Math.PI * 2,
          rotSpeed: (Math.random() - 0.5) * 0.08,
          flip: Math.random() * Math.PI * 2,
          flipSpeed: 0.05 + Math.random() * 0.04,
          life: 1,
          decay: 0.009 + Math.random() * 0.007,
          palette
        });
      }
    }

    function tick() {
      if (!isRunning) {
        return;
      }
      ctx.clearRect(0, 0, width, height);

      // Pétalas suaves de fundo
      for (let i = 0; i < ambientPetals.length; i += 1) {
        const p = ambientPetals[i];
        p.phase += p.driftFreq;
        p.x += Math.sin(p.phase) * p.driftAmp;
        p.y += p.speedY;
        p.rotation += p.rotSpeed;
        p.flip += p.flipSpeed;

        if (p.y > height + 30) {
          ambientPetals[i] = createAmbientPetal(false);
        } else if (p.x < -30) {
          p.x = width + 20;
        } else if (p.x > width + 30) {
          p.x = -20;
        }

        drawPetal(p, 0.82);
      }

      // Pétalas de explosão suave (abertura do envelope / botão final)
      for (let i = burstPetals.length - 1; i >= 0; i -= 1) {
        const bp = burstPetals[i];
        bp.vx *= bp.drag;
        bp.vy = bp.vy * bp.drag + bp.gravity;
        bp.x += bp.vx;
        bp.y += bp.vy;
        bp.rotation += bp.rotSpeed;
        bp.flip += bp.flipSpeed;
        bp.life -= bp.decay;

        if (bp.life <= 0) {
          burstPetals.splice(i, 1);
          continue;
        }
        drawPetal(bp, Math.min(1, bp.life * 1.4));
      }

      rafId = window.requestAnimationFrame(tick);
    }

    function start() {
      if (isRunning) {
        return;
      }
      resize();
      initAmbient();
      isRunning = true;
      tick();
    }

    window.addEventListener("resize", () => {
      resize();
      if (ambientPetals.length) {
        initAmbient();
      }
    });

    document.addEventListener("visibilitychange", () => {
      if (document.hidden) {
        isRunning = false;
        if (rafId) {
          window.cancelAnimationFrame(rafId);
        }
      } else if (!isRunning) {
        isRunning = true;
        tick();
      }
    });

    return { start, burst };
  })();

  // ===========================================================================
  // 4. CORAÇÕES DELICADOS AO TOCAR NA TELA
  // ===========================================================================
  const HEART_COLORS = ["#a63d4f", "#c96676", "#d88a97", "#8b2e3d", "#c49f66"];
  const touchLayer = document.getElementById("touch-hearts-layer");

  function spawnHeartsAt(x, y, amount) {
    if (!touchLayer || prefersReducedMotion) {
      return;
    }
    const count = amount || 2;
    for (let i = 0; i < count; i += 1) {
      const heart = document.createElement("span");
      heart.className = "touch-heart";
      const size = 14 + Math.random() * 12;
      const color = HEART_COLORS[Math.floor(Math.random() * HEART_COLORS.length)];
      const dx = (Math.random() - 0.5) * 68;
      const dy = 56 + Math.random() * 64;
      const rotStart = (Math.random() - 0.5) * 26;
      const rotEnd = rotStart + (Math.random() - 0.5) * 40;
      const dur = 1.15 + Math.random() * 0.55;

      heart.style.setProperty("--x", `${x + (Math.random() - 0.5) * 18}px`);
      heart.style.setProperty("--y", `${y + (Math.random() - 0.5) * 12}px`);
      heart.style.setProperty("--dx", `${dx}px`);
      heart.style.setProperty("--dy", `${dy}px`);
      heart.style.setProperty("--rot-start", `${rotStart}deg`);
      heart.style.setProperty("--rot-end", `${rotEnd}deg`);
      heart.style.setProperty("--dur", `${dur}s`);
      heart.style.width = `${size}px`;
      heart.style.height = `${size}px`;
      heart.style.color = color;

      heart.innerHTML =
        '<svg viewBox="0 0 24 24" width="100%" height="100%" aria-hidden="true"><path fill="currentColor" d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z"/></svg>';

      touchLayer.appendChild(heart);
      window.setTimeout(() => {
        heart.remove();
      }, dur * 1000 + 80);
    }
  }

  function setupTouchHearts() {
    let lastSpawn = 0;
    document.addEventListener("pointerdown", (event) => {
      if (event.button && event.button !== 0) {
        return;
      }
      // Não dispara quando toca em botões, links ou controles do lightbox
      if (
        event.target.closest(
          "button, a, iframe, .envelope, .lightbox-close, .lightbox-nav"
        )
      ) {
        return;
      }
      const now = Date.now();
      if (now - lastSpawn < 180) {
        return;
      }
      lastSpawn = now;
      spawnHeartsAt(event.clientX, event.clientY, 2 + Math.floor(Math.random() * 2));
    });
  }

  // ===========================================================================
  // 5. ABERTURA DO ENVELOPE LACRADO
  // ===========================================================================
  function setupEnvelope() {
    const screen = document.getElementById("envelope-screen");
    const wrapper = document.getElementById("envelope-wrapper");
    const envelope = document.getElementById("envelope");
    const sealBtn = document.getElementById("open-envelope-btn");
    const hintBtn = document.getElementById("open-envelope-hint");
    const main = document.getElementById("main-content");

    if (!screen || !wrapper || !main) {
      return;
    }

    let opened = false;

    function openEnvelope() {
      if (opened) {
        return;
      }
      opened = true;

      wrapper.classList.add("is-opening");

      // Explosão suave de pétalas e corações saindo do envelope
      const rect = wrapper.getBoundingClientRect();
      const centerX = rect.left + rect.width / 2;
      const centerY = rect.top + rect.height * 0.45;
      petalsEngine.burst(centerX, centerY, 26);
      spawnHeartsAt(centerX, centerY, 8);

      const transitionDelay = prefersReducedMotion ? 150 : 980;
      window.setTimeout(() => {
        screen.classList.add("is-dismissed");
        document.body.classList.remove("is-locked");
        main.classList.add("is-visible");
        main.setAttribute("aria-hidden", "false");
        window.scrollTo({ top: 0, behavior: "instant" });

        // Inicia observadores após revelar a página
        setupScrollObservers();
      }, transitionDelay);
    }

    if (sealBtn) {
      sealBtn.addEventListener("click", (e) => {
        e.stopPropagation();
        openEnvelope();
      });
    }
    if (envelope) {
      envelope.addEventListener("click", openEnvelope);
    }
    if (hintBtn) {
      hintBtn.addEventListener("click", openEnvelope);
    }
  }

  // ===========================================================================
  // 6. OBSERVADORES DE SCROLL (REVELAÇÃO E ROSAS DESABROCHANDO)
  // ===========================================================================
  function setupScrollObservers() {
    const revealEls = document.querySelectorAll(".reveal-on-scroll");
    const bloomEls = document.querySelectorAll("[data-bloom]");

    if (prefersReducedMotion || !("IntersectionObserver" in window)) {
      revealEls.forEach((el) => el.classList.add("is-revealed"));
      bloomEls.forEach((el) => el.classList.add("is-bloomed"));
      return;
    }

    const revealObserver = new IntersectionObserver(
      (entries, observer) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-revealed");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -36px 0px" }
    );

    const bloomObserver = new IntersectionObserver(
      (entries, observer) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-bloomed");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.25 }
    );

    revealEls.forEach((el) => revealObserver.observe(el));
    bloomEls.forEach((el) => bloomObserver.observe(el));
  }

  // ===========================================================================
  // 7. BOTÃO INTERATIVO DO RODAPÉ (CHUVA DE FLORES E FRASES DOCES)
  // ===========================================================================
  function setupClosingInteraction() {
    const btn = document.getElementById("shower-love-btn");
    const whisper = document.getElementById("whisper-note");
    if (!btn) {
      return;
    }

    const messages =
      (config.rodape && Array.isArray(config.rodape.mensagensDoces) && config.rodape.mensagensDoces) || [
        "Você é muito especial."
      ];
    let msgIndex = 0;

    btn.addEventListener("click", () => {
      const rect = btn.getBoundingClientRect();
      const cx = rect.left + rect.width / 2;
      const cy = rect.top + rect.height / 2;

      petalsEngine.burst(cx, cy, 24);
      spawnHeartsAt(cx, cy, 7);

      if (whisper && messages.length) {
        whisper.classList.add("is-updating");
        window.setTimeout(() => {
          whisper.textContent = messages[msgIndex % messages.length];
          msgIndex += 1;
          whisper.classList.remove("is-updating");
        }, 180);
      }
    });
  }

  // ===========================================================================
  // INICIALIZAÇÃO
  // ===========================================================================
  hydrateContent();
  setupLightbox();
  setupEnvelope();
  setupTouchHearts();
  setupClosingInteraction();
  petalsEngine.start();
})();
