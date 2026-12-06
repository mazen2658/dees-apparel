/* ==========================================================================
   DEE'S APPAREL — CINEMATIC MOTION & INTERACTION ENGINE
   Preloader • Page Transitions • Parallax • Split Reveals • Magnetic Buttons
   ========================================================================== */

window.DEES_MOTION = (() => {
  const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* 1. Brand Preloader (Home first session visit) */
  function initPreloader() {
    const preloader = document.getElementById("preloader");
    if (!preloader) return;

    const alreadySeen = sessionStorage.getItem("dees_preloader_seen");
    if (alreadySeen || prefersReduced) {
      preloader.remove();
      return;
    }

    document.body.classList.add("no-scroll");
    const countEl = document.getElementById("preloader-count");
    const fillEl = document.getElementById("preloader-fill");
    let progress = 0;

    const tick = setInterval(() => {
      progress += Math.floor(Math.random() * 14) + 8;
      if (progress >= 100) {
        progress = 100;
        clearInterval(tick);
        if (countEl) countEl.textContent = "100%";
        if (fillEl) fillEl.style.width = "100%";

        setTimeout(() => {
          preloader.classList.add("is-done");
          document.body.classList.remove("no-scroll");
          sessionStorage.setItem("dees_preloader_seen", "1");
          setTimeout(() => preloader.remove(), 1000);
        }, 220);
      } else {
        if (countEl) countEl.textContent = `${String(progress).padStart(2, "0")}%`;
        if (fillEl) fillEl.style.width = `${progress}%`;
      }
    }, 55);
  }

  /* 2. Page Transition Curtain Across All Tabs */
  function initPageTransitions() {
    const curtain = document.getElementById("page-curtain");
    if (!curtain || prefersReduced) {
      curtain?.remove();
      return;
    }

    window.addEventListener("pageshow", (e) => {
      if (e.persisted) {
        curtain.classList.remove("is-leaving", "is-entering", "is-revealed");
      }
    });

    requestAnimationFrame(() => {
      requestAnimationFrame(() => {
        curtain.classList.add("is-revealed");
        setTimeout(() => {
          curtain.classList.remove("is-entering", "is-revealed");
        }, 720);
      });
    });

    document.addEventListener("click", (e) => {
      const link = e.target.closest("a[href]");
      if (!link) return;
      const href = link.getAttribute("href");
      if (
        !href ||
        href.startsWith("#") ||
        href.startsWith("mailto:") ||
        href.startsWith("tel:") ||
        href.startsWith("http") ||
        link.target === "_blank" ||
        e.metaKey ||
        e.ctrlKey ||
        e.shiftKey
      ) {
        return;
      }

      const url = new URL(href, window.location.href);
      if (url.pathname === window.location.pathname && url.search === window.location.search) {
        return;
      }

      e.preventDefault();
      curtain.classList.remove("is-entering", "is-revealed");
      curtain.classList.add("is-leaving");
      setTimeout(() => {
        window.location.href = href;
      }, 520);
    });
  }

  /* 3. Split-Text Kinetic Word Reveal */
  function initSplitText() {
    document.querySelectorAll("[data-split]").forEach((el) => {
      if (el.dataset.splitDone) return;
      el.dataset.splitDone = "1";
      const htmlNodes = Array.from(el.childNodes);
      const frag = document.createDocumentFragment();
      let wordIdx = 0;

      htmlNodes.forEach((node) => {
        if (node.nodeType === Node.TEXT_NODE) {
          const parts = node.textContent.split(/(\s+)/);
          parts.forEach((part) => {
            if (!part) return;
            if (/^\s+$/.test(part)) {
              frag.appendChild(document.createTextNode(part));
            } else {
              const line = document.createElement("span");
              line.className = "split-line";
              const word = document.createElement("span");
              word.className = "split-word";
              word.style.transitionDelay = `${wordIdx * 55}ms`;
              word.textContent = part;
              line.appendChild(word);
              frag.appendChild(line);
              wordIdx++;
            }
          });
        } else if (node.nodeType === Node.ELEMENT_NODE) {
          if (node.tagName === "BR") {
            frag.appendChild(node.cloneNode());
          } else {
            const line = document.createElement("span");
            line.className = "split-line";
            const clone = node.cloneNode(true);
            clone.classList.add("split-word");
            clone.style.transitionDelay = `${wordIdx * 55}ms`;
            line.appendChild(clone);
            frag.appendChild(line);
            wordIdx++;
          }
        }
      });

      el.innerHTML = "";
      el.appendChild(frag);
      if (!el.hasAttribute("data-reveal")) {
        el.setAttribute("data-reveal", "");
      }
    });
  }

  /* 4. IntersectionObserver Scroll Reveals */
  let revealObserver = null;
  function observeReveals() {
    if (prefersReduced) {
      document.querySelectorAll("[data-reveal]").forEach((el) => el.classList.add("is-visible"));
      return;
    }

    if (!revealObserver) {
      revealObserver = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              const delay = Number(entry.target.dataset.delay || 0);
              setTimeout(() => {
                entry.target.classList.add("is-visible");
              }, delay);
              revealObserver.unobserve(entry.target);
            }
          });
        },
        { threshold: 0.12, rootMargin: "0px 0px -40px 0px" }
      );
    }

    document.querySelectorAll("[data-reveal]:not(.is-visible)").forEach((el) => {
      revealObserver.observe(el);
    });
  }

  /* 5. Continuous Scroll Parallax */
  function initParallax() {
    if (prefersReduced) return;
    const els = Array.from(document.querySelectorAll("[data-parallax]"));
    if (!els.length) return;

    let ticking = false;
    const update = () => {
      const vh = window.innerHeight;
      els.forEach((el) => {
        const speed = Number(el.dataset.parallax || 0.14);
        const rect = el.getBoundingClientRect();
        const centerOffset = rect.top + rect.height / 2 - vh / 2;
        const shift = Math.max(-70, Math.min(70, -centerOffset * speed));
        el.style.transform = `translate3d(0, ${shift.toFixed(1)}px, 0)`;
      });
      ticking = false;
    };

    window.addEventListener(
      "scroll",
      () => {
        if (!ticking) {
          requestAnimationFrame(update);
          ticking = true;
        }
      },
      { passive: true }
    );
    update();
  }

  /* 6. Magnetic Buttons */
  function initMagneticButtons() {
    if (prefersReduced || window.matchMedia("(pointer: coarse)").matches) return;
    document.querySelectorAll("[data-magnetic]").forEach((btn) => {
      btn.addEventListener("mousemove", (e) => {
        const rect = btn.getBoundingClientRect();
        const x = (e.clientX - rect.left - rect.width / 2) * 0.24;
        const y = (e.clientY - rect.top - rect.height / 2) * 0.24;
        btn.style.transform = `translate3d(${x.toFixed(1)}px, ${y.toFixed(1)}px, 0)`;
      });
      btn.addEventListener("mouseleave", () => {
        btn.style.transform = "";
      });
    });
  }

  /* 7. 3D Tilt Cards */
  function initTiltCards() {
    if (prefersReduced || window.matchMedia("(pointer: coarse)").matches) return;
    document.querySelectorAll("[data-tilt]").forEach((card) => {
      card.addEventListener("mousemove", (e) => {
        const rect = card.getBoundingClientRect();
        const px = (e.clientX - rect.left) / rect.width - 0.5;
        const py = (e.clientY - rect.top) / rect.height - 0.5;
        card.style.transform = `perspective(900px) rotateY(${(px * 8).toFixed(2)}deg) rotateX(${(-py * 8).toFixed(2)}deg) translateY(-4px)`;
      });
      card.addEventListener("mouseleave", () => {
        card.style.transform = "";
      });
    });
  }

  /* 8. Animated Number Counters */
  function initCounters() {
    const counters = document.querySelectorAll("[data-count]");
    if (!counters.length) return;

    const obs = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          const el = entry.target;
          const target = Number(el.dataset.count);
          const suffix = el.dataset.suffix || "";
          const duration = 1200;
          const start = performance.now();

          const step = (now) => {
            const p = Math.min(1, (now - start) / duration);
            const eased = 1 - Math.pow(1 - p, 3);
            el.textContent = `${Math.round(target * eased)}${suffix}`;
            if (p < 1) requestAnimationFrame(step);
          };
          requestAnimationFrame(step);
          obs.unobserve(el);
        });
      },
      { threshold: 0.4 }
    );

    counters.forEach((c) => obs.observe(c));
  }

  /* 9. Scroll-Lit Manifesto Words (About page) */
  function initManifestoHighlight() {
    const box = document.querySelector("[data-manifesto]");
    if (!box) return;
    const words = box.textContent.trim().split(/\s+/);
    box.innerHTML = words.map((w) => `<span class="manifesto-word">${w} </span>`).join("");
    const spans = Array.from(box.querySelectorAll(".manifesto-word"));

    const update = () => {
      const rect = box.getBoundingClientRect();
      const vh = window.innerHeight;
      const progress = Math.max(0, Math.min(1, (vh * 0.78 - rect.top) / (rect.height + vh * 0.35)));
      const litCount = Math.floor(progress * spans.length);
      spans.forEach((s, i) => s.classList.toggle("is-lit", i <= litCount));
    };

    window.addEventListener("scroll", update, { passive: true });
    update();
  }

  function refresh() {
    initSplitText();
    observeReveals();
    initMagneticButtons();
    initTiltCards();
  }

  document.addEventListener("DOMContentLoaded", () => {
    initPreloader();
    initPageTransitions();
    initSplitText();
    observeReveals();
    initParallax();
    initMagneticButtons();
    initTiltCards();
    initCounters();
    initManifestoHighlight();
  });

  return { refresh, observeReveals };
})();
