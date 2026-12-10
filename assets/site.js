(() => {
  const $ = (sel, root = document) => root.querySelector(sel);
  const $$ = (sel, root = document) => [...root.querySelectorAll(sel)];

  /* Progress + back-to-top */
  const bar = $(".progress > span");
  const backTop = $(".back-top");
  const onScroll = () => {
    const max = document.documentElement.scrollHeight - window.innerHeight;
    const pct = max > 0 ? (window.scrollY / max) * 100 : 0;
    if (bar) bar.style.width = `${pct}%`;
    if (backTop) backTop.classList.toggle("is-visible", window.scrollY > 700);
  };
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();
  backTop?.addEventListener("click", () => window.scrollTo({ top: 0, behavior: "smooth" }));

  /* Sticky nav height, so in-page links clear it. Tabs scroll, with the current one in view. */
  const siteNav = $(".site-nav");
  const tabNav = $(".site-tabs");
  const syncNav = () => {
    if (siteNav) {
      document.documentElement.style.setProperty("--nav-h", `${siteNav.offsetHeight}px`);
    }
    if (!tabNav) return;
    const max = tabNav.scrollWidth - tabNav.clientWidth;
    const overflows = max > 8;
    tabNav.classList.toggle("can-scroll", overflows);
    tabNav.classList.toggle("is-fit", !overflows);
    tabNav.classList.toggle("is-start", overflows && tabNav.scrollLeft <= 4);
    tabNav.classList.toggle("is-end", overflows && tabNav.scrollLeft >= max - 4);
    tabNav.classList.toggle("is-mid", overflows && tabNav.scrollLeft > 4 && tabNav.scrollLeft < max - 4);
  };
  if (tabNav) {
    const active = tabNav.querySelector(".is-active, [aria-current='page']");
    if (active) {
      const left = active.offsetLeft - (tabNav.clientWidth - active.offsetWidth) / 2;
      tabNav.scrollLeft = Math.max(0, left);
    }
    tabNav.addEventListener("scroll", syncNav, { passive: true });
  }
  syncNav();
  window.addEventListener("resize", syncNav, { passive: true });
  document.fonts?.ready.then(syncNav);

  /* TOC: collapsible on phone, always open on desktop */
  const tocBox = $(".toc-box");
  const syncTocOpen = () => {
    if (!tocBox) return;
    tocBox.open = !window.matchMedia("(max-width: 900px)").matches;
  };
  syncTocOpen();
  window.addEventListener("resize", syncTocOpen, { passive: true });

  /* TOC scroll-spy */
  const tocLinks = $$(".toc a[href^='#']");
  const sections = tocLinks
    .map((a) => document.getElementById(a.getAttribute("href").slice(1)))
    .filter(Boolean);
  if (sections.length && "IntersectionObserver" in window) {
    const map = new Map();
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => map.set(e.target.id, e.isIntersecting));
        let current = null;
        for (const s of sections) {
          if (map.get(s.id)) current = s.id;
        }
        if (!current) return;
        tocLinks.forEach((a) => {
          a.classList.toggle("is-active", a.getAttribute("href") === `#${current}`);
        });
      },
      { rootMargin: "-20% 0px -65% 0px", threshold: 0 }
    );
    sections.forEach((s) => io.observe(s));
  }
  tocLinks.forEach((a) => {
    a.addEventListener("click", () => {
      if (tocBox && window.matchMedia("(max-width: 900px)").matches) {
        tocBox.open = false;
      }
    });
  });

  /* Tag tips */
  const TIPS = {
    f: "Fait lu sur une pièce, une archive ou une donnée publique",
    s: "Source secondaire, tradition rapportée, ou calcul",
    h: "Hypothèse : raisonnable, pas encore prouvée",
    av: "Lecture incertaine, ou pièce encore à ouvrir",
  };
  $$(".tag").forEach((el) => {
    const cls = [...el.classList].find((c) => c.startsWith("tag-") && c !== "tag");
    const key = (cls || "").replace("tag-", "");
    if (TIPS[key]) el.setAttribute("data-tip", TIPS[key]);
  });

  /* Filter chips - hide titles, images, blocks without matching proof tags */
  const article = $(".article");

  const clearProofFilter = () => {
    document.body.classList.remove("is-filtering", "filter-f", "filter-s", "filter-h", "filter-av");
    $$(".is-proof-dim").forEach((el) => el.classList.remove("is-proof-dim"));
    $$(".tag.is-proof-match").forEach((el) => el.classList.remove("is-proof-match"));
    $$("[data-filter]").forEach((b) => b.classList.remove("is-on"));
  };

  const headingRank = (el) => {
    if (!el || !/^H[23]$/.test(el.tagName)) return 99;
    return Number(el.tagName[1]);
  };

  const applyProofFilter = (key) => {
    clearProofFilter();
    if (!key || !article) return;

    document.body.classList.add("is-filtering", `filter-${key}`);
    $$("[data-filter]").forEach((b) =>
      b.classList.toggle("is-on", b.dataset.filter === key)
    );

    const tagSel = `.tag-${key}`;
    $$(".tag").forEach((t) => {
      if (t.classList.contains(`tag-${key}`)) t.classList.add("is-proof-match");
    });

    const nodes = [...article.children].filter(
      (n) => !n.classList.contains("mobile-explore")
    );
    const keep = nodes.map(() => false);
    const hasTag = (el) => !!(el && el.querySelector?.(tagSel));

    for (let i = 0; i < nodes.length; i++) {
      const el = nodes[i];
      if (el.classList.contains("tag-legend")) {
        keep[i] = true;
        continue;
      }
      if (hasTag(el)) keep[i] = true;
    }

    // Media kept when its caption (next tagged block) matches
    for (let i = 0; i < nodes.length; i++) {
      const el = nodes[i];
      const isMedia =
        el.classList.contains("figure-wrap") ||
        el.classList.contains("compare") ||
        el.classList.contains("compare-caption");
      if (!isMedia) continue;
      for (let j = i + 1; j < Math.min(i + 3, nodes.length); j++) {
        if (headingRank(nodes[j]) <= 3) break;
        if (hasTag(nodes[j])) {
          keep[i] = true;
          keep[j] = true;
          break;
        }
      }
    }

    // Caption with tag → keep preceding media
    for (let i = 1; i < nodes.length; i++) {
      if (!hasTag(nodes[i])) continue;
      const prev = nodes[i - 1];
      if (
        prev.classList.contains("figure-wrap") ||
        prev.classList.contains("compare") ||
        prev.classList.contains("compare-caption")
      ) {
        keep[i - 1] = true;
      }
    }

    // Source lines travel with the previous kept statement
    for (let i = 1; i < nodes.length; i++) {
      if (nodes[i].classList.contains("source-line") && keep[i - 1]) {
        keep[i] = true;
      }
    }

    // Headings: keep only if something below (until next equal/higher heading) is kept
    for (let i = 0; i < nodes.length; i++) {
      const r = headingRank(nodes[i]);
      if (r > 3) continue;
      let any = false;
      for (let j = i + 1; j < nodes.length; j++) {
        if (headingRank(nodes[j]) <= r) break;
        if (keep[j]) {
          any = true;
          break;
        }
      }
      keep[i] = any;
    }

    // Lone <hr> between hidden blocks → hide
    for (let i = 0; i < nodes.length; i++) {
      if (nodes[i].tagName !== "HR") continue;
      const prevKept = i > 0 && keep[i - 1];
      const nextKept = i < nodes.length - 1 && keep[i + 1];
      keep[i] = prevKept && nextKept;
    }

    nodes.forEach((el, i) => {
      if (!keep[i]) el.classList.add("is-proof-dim");
    });

    tocLinks.forEach((a) => {
      const id = (a.getAttribute("href") || "").slice(1);
      const target = id ? document.getElementById(id) : null;
      a.classList.toggle(
        "is-proof-dim",
        !!(target && target.classList.contains("is-proof-dim"))
      );
    });
  };

  const setFilter = (key) => applyProofFilter(key);
  $$("[data-filter]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const key = btn.dataset.filter;
      const on = btn.classList.contains("is-on");
      setFilter(on ? null : key);
    });
  });

  /* Cross-references */
  const XREF_TARGETS = {
    deglane: "#attributions",
    salis: "#rodolphe-salis",
    "marie-louise": "#la-maison",
    audy: "#audy",
    naintre: "#vigne",
    parcelle: "#ou",
  };

  const flash = (el) => {
    if (!el) return;
    el.classList.remove("is-flash");
    void el.offsetWidth;
    el.classList.add("is-flash");
  };

  const XREF_PAGES = {
    deglane: "architecture.html",
    salis: "proprietaires.html",
    "marie-louise": "histoire.html",
    audy: "histoire.html",
    naintre: "salis.html",
    parcelle: "parcelles.html",
  };

  const goXref = (key) => {
    const sel = XREF_TARGETS[key];
    const el = sel ? $(sel) : null;
    if (!el && sel && XREF_PAGES[key]) {
      location.href = XREF_PAGES[key] + sel;
      return;
    }
    $$("[data-xref-chip]").forEach((b) => b.classList.toggle("is-on", b.dataset.xrefChip === key));
    ["salis", "deglane", "marie-louise", "audy", "naintre", "parcelle"].forEach((k) => {
      document.body.classList.toggle(`xref-${k}`, k === key);
    });
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "start" });
      flash(el);
      $$(".xref-hit").forEach((n) => n.classList.remove("xref-hit"));
      $$(`.xref[data-xref="${key}"]`).forEach((n) => {
        n.classList.add("xref-hit");
        flash(n);
      });
    }
  };

  $$("[data-xref-chip]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const key = btn.dataset.xrefChip;
      if (btn.classList.contains("is-on")) {
        btn.classList.remove("is-on");
        document.body.classList.remove(`xref-${key}`);
        return;
      }
      goXref(key);
    });
  });

  document.addEventListener("click", (e) => {
    const btn = e.target.closest(".xref");
    if (!btn) return;
    e.preventDefault();
    goXref(btn.dataset.xref);
  });

  /* Lightbox */
  const lb = $(".lightbox");
  const lbImg = $(".lightbox img");
  const lbCap = $(".lightbox-cap");
  const openLb = (src, cap) => {
    if (!lb || !lbImg) return;
    lbImg.src = src;
    if (lbCap) lbCap.textContent = cap || "";
    lb.classList.add("is-open");
    lb.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";
  };
  const closeLb = () => {
    lb?.classList.remove("is-open");
    lb?.setAttribute("aria-hidden", "true");
    document.body.style.overflow = "";
  };
  /* Lightbox — delegated so restored article HTML still works */
  const articleRoot = $(".article");
  articleRoot?.addEventListener("click", (e) => {
    const img = e.target.closest("figure.preuve img, .figure-wrap img, .article > p > img");
    if (!img || img.closest(".compare")) return;
    const link = img.closest("a");
    if (link && link.getAttribute("href")) e.preventDefault();
    const src = (link && link.getAttribute("href")) || img.currentSrc || img.src;
    const cap =
      img.closest("figure")?.querySelector("figcaption")?.innerText?.trim() ||
      img.closest(".figure-wrap")?.nextElementSibling?.textContent?.trim() ||
      img.alt ||
      "";
    openLb(src, cap);
  });
  lb?.addEventListener("click", (e) => {
    if (e.target === lb || e.target.classList.contains("lightbox-close")) closeLb();
  });
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") closeLb();
  });

  /* Compare sliders (touch + mouse) — rebindable after article restore.
     WeakSet (not data-*) so IDB/localStorage restores never skip rebinding. */
  const compareBound = new WeakSet();
  const bindCompare = (root = document) => {
    $$(".compare", root).forEach((box) => {
      box.removeAttribute("data-compare-bound");
      if (compareBound.has(box)) return;
      const top = $(".compare-top", box);
      const handle = $(".compare-handle", box);
      if (!top || !handle) return;
      compareBound.add(box);
      let dragging = false;
      let activePointer = null;
      const setPos = (clientX) => {
        const rect = box.getBoundingClientRect();
        if (!rect.width) return;
        let x = ((clientX - rect.left) / rect.width) * 100;
        x = Math.max(2, Math.min(98, x));
        const clip = `inset(0 ${100 - x}% 0 0)`;
        top.style.clipPath = clip;
        top.style.webkitClipPath = clip;
        handle.style.left = `${x}%`;
      };
      const move = (e) => {
        if (!dragging) return;
        if (activePointer != null && e.pointerId != null && e.pointerId !== activePointer) return;
        setPos(e.clientX);
      };
      const end = (e) => {
        if (activePointer != null && e?.pointerId != null && e.pointerId !== activePointer) return;
        dragging = false;
        activePointer = null;
        window.removeEventListener("pointermove", move);
        window.removeEventListener("pointerup", end);
        window.removeEventListener("pointercancel", end);
        try {
          if (e?.pointerId != null) box.releasePointerCapture?.(e.pointerId);
        } catch (_) {
          /* ignore */
        }
      };
      const start = (e) => {
        if (e.button != null && e.button !== 0) return;
        dragging = true;
        activePointer = e.pointerId ?? null;
        try {
          if (activePointer != null) box.setPointerCapture(activePointer);
        } catch (_) {
          /* ignore */
        }
        window.addEventListener("pointermove", move, { passive: true });
        window.addEventListener("pointerup", end);
        window.addEventListener("pointercancel", end);
        setPos(e.clientX);
        e.preventDefault();
      };
      box.addEventListener("pointerdown", start, { passive: false });
      // Click anywhere on the strip also jumps the divider (discoverability)
      box.addEventListener(
        "keydown",
        (e) => {
          if (e.key !== "ArrowLeft" && e.key !== "ArrowRight") return;
          const cur = parseFloat(handle.style.left) || 50;
          setPos(
            box.getBoundingClientRect().left +
              ((e.key === "ArrowLeft" ? cur - 5 : cur + 5) / 100) *
                box.getBoundingClientRect().width,
          );
          e.preventDefault();
        },
        { passive: false },
      );
      if (!box.hasAttribute("tabindex")) box.tabIndex = 0;
    });
  };
  bindCompare();
  document.addEventListener("villa:article-restored", () => bindCompare(articleRoot || document));
})();

