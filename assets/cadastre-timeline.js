(() => {
  const stack = document.getElementById("cadastre-stack");
  const mapEl = document.getElementById("cadastre-map");
  if (!stack || !mapEl || typeof L === "undefined") return;

  const rail = stack.querySelector(".cadastre-rail");
  const frames = stack.querySelector(".cadastre-frames");
  const selA = document.getElementById("cadastre-layer-a");
  const selB = document.getElementById("cadastre-layer-b");
  const opacity = document.getElementById("cadastre-opacity");

  const COLORS = {
    "0237": "#dc3c28",
    "0236": "#dc7828",
    "0087": "#288c50",
    "0088": "#2878a0",
    "0089": "#5050b4",
    "0090": "#643ca0",
    "0073": "#b48c28",
  };

  const wmts = (layer, style, format, maxNativeZoom = 19) =>
    L.tileLayer(
      `https://data.geopf.fr/wmts?SERVICE=WMTS&REQUEST=GetTile&VERSION=1.0.0&LAYER=${layer}&STYLE=${style}&TILEMATRIXSET=PM&TILEMATRIX={z}&TILEROW={y}&TILECOL={x}&FORMAT=${encodeURIComponent(format)}`,
      {
        attribution: "IGN / Géoplateforme",
        maxZoom: 19,
        maxNativeZoom,
        tileSize: 256,
        opacity: 1,
      }
    );

  const fetchJson = (url) =>
    fetch(url).then((r) => {
      if (!r.ok) throw new Error(url);
      return r.json();
    });

  Promise.all([
    fetchJson("assets/ign/timeline/manifest.json"),
    fetchJson("assets/ign/timeline/parcelles.geojson"),
  ])
    .then(([manifest, parcels]) => {
      buildStack(manifest);
      buildMap(manifest, parcels);
      wireLightbox();
    })
    .catch((err) => {
      console.error(err);
      frames.innerHTML =
        "<p>Impossible de charger la frise cadastrale. Vérifiez <code>assets/ign/timeline/</code>.</p>";
    });

  function buildStack(manifest) {
    rail.innerHTML = "";
    frames.innerHTML = "";
    manifest.frames.forEach((frame, i) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.setAttribute("role", "tab");
      btn.dataset.target = frame.id;
      btn.textContent = `${frame.year} · ${shortTitle(frame.title)}`;
      if (i === 0) btn.classList.add("is-active");
      btn.addEventListener("click", () => {
        document.getElementById(`frame-${frame.id}`)?.scrollIntoView({
          behavior: "smooth",
          block: "start",
        });
      });
      rail.appendChild(btn);

      const fig = document.createElement("figure");
      fig.className = "cadastre-frame";
      fig.id = `frame-${frame.id}`;
      const extent = frame.extent_m ? ` · ~${frame.extent_m} m de large` : "";
      const linkLabel = frame.link_label || "Voir la couche";
      const link = frame.link
        ? `<a class="cadastre-source" href="${escapeAttr(frame.link)}" target="_blank" rel="noopener">${escapeHtml(linkLabel)}</a>`
        : "";
      fig.innerHTML = `
        <a href="${frame.file}" data-lightbox>
          <img src="${frame.file}" alt="${escapeAttr(frame.title)}, contours AB actuels" loading="${i < 2 ? "eager" : "lazy"}" width="1200" height="1200">
        </a>
        <figcaption>
          <span class="year">${frame.year}</span><strong>${escapeHtml(frame.title)}</strong>${escapeHtml(extent)}
          — ${escapeHtml(frame.note)}
          ${link}
          <span class="tag tag-f">[F]</span>
        </figcaption>
      `;
      frames.appendChild(fig);
    });

    if ("IntersectionObserver" in window) {
      const buttons = [...rail.querySelectorAll("button")];
      const io = new IntersectionObserver(
        (entries) => {
          const visible = entries
            .filter((e) => e.isIntersecting)
            .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
          if (!visible) return;
          const id = visible.target.id.replace(/^frame-/, "");
          buttons.forEach((b) => b.classList.toggle("is-active", b.dataset.target === id));
        },
        { rootMargin: "-25% 0px -55% 0px", threshold: [0.2, 0.5, 0.8] }
      );
      frames.querySelectorAll(".cadastre-frame").forEach((f) => io.observe(f));
    }
  }

  function buildMap(manifest, parcels) {
    const center = manifest.center;
    const bbox = manifest.bbox_parcels || manifest.bbox; // west,south,east,north
    const map = L.map(mapEl, {
      center,
      zoom: 18,
      maxZoom: 19,
      scrollWheelZoom: false,
    });
    map.fitBounds(
      [
        [bbox[1], bbox[0]],
        [bbox[3], bbox[2]],
      ],
      { padding: [16, 16] }
    );

    const layerDefs = manifest.frames.map((f) => ({
      id: f.id,
      title: `${f.year} · ${f.title}`,
      layer: f.layer,
      style: f.style,
      fmt: f.fmt,
      maxNativeZoom: f.maxNativeZoom || 19,
      link: f.link || "",
    }));

    let liveLink = document.getElementById("cadastre-live-link");
    if (!liveLink) {
      liveLink = document.createElement("p");
      liveLink.className = "muted-note";
      liveLink.id = "cadastre-live-link-wrap";
      liveLink.innerHTML =
        'Source du fond : <a id="cadastre-live-link" href="#" target="_blank" rel="noopener">ouvrir</a>';
      mapEl.insertAdjacentElement("afterend", liveLink);
      liveLink = document.getElementById("cadastre-live-link");
    }
    const syncLiveLink = (id) => {
      const d = byId?.[id] || layerDefs.find((x) => x.id === id);
      if (!liveLink || !d?.link) return;
      liveLink.href = d.link;
      liveLink.textContent = `ouvrir ${d.title}`;
    };

    selA.innerHTML = "";
    selB.innerHTML = '<option value="">— aucun —</option>';
    layerDefs.forEach((d, i) => {
      const o1 = new Option(d.title, d.id, i === layerDefs.length - 2, i === layerDefs.length - 2);
      const o2 = new Option(d.title, d.id);
      selA.add(o1);
      selB.add(o2);
    });

    let tileA = null;
    let tileB = null;
    const byId = Object.fromEntries(layerDefs.map((d) => [d.id, d]));
    syncLiveLink(selA.value || layerDefs[layerDefs.length - 2]?.id);

    const parcelsLayer = L.geoJSON(parcels, {
      style: (feat) => {
        const num = String(feat.properties.numero).padStart(4, "0");
        const isOwn = feat.properties.role === "propriete";
        return {
          color: COLORS[num] || "#fff",
          weight: isOwn ? 2.4 : 1.4,
          fillColor: COLORS[num] || "#fff",
          fillOpacity: isOwn ? 0.08 : 0.03,
        };
      },
      onEachFeature: (feat, layer) => {
        const n = parseInt(feat.properties.numero, 10);
        layer.bindTooltip(`AB ${n}`, {
          permanent: true,
          direction: "center",
          className: "cadastre-label",
        });
        layer.bindPopup(`AB ${n} · ${feat.properties.contenance} m²`);
      },
    }).addTo(map);

    const setA = (id) => {
      const d = byId[id];
      if (!d) return;
      if (tileA) map.removeLayer(tileA);
      tileA = wmts(d.layer, d.style, d.fmt, d.maxNativeZoom).addTo(map);
      tileA.bringToBack();
      parcelsLayer.bringToFront();
      if (tileB) tileB.setOpacity(Number(opacity.value) / 100);
      // Early maps max out at z14–15: drop the view so tiles stay sharp
      if (d.maxNativeZoom && map.getZoom() > d.maxNativeZoom) {
        map.setZoom(d.maxNativeZoom);
      }
    };
    const setB = (id) => {
      if (tileB) {
        map.removeLayer(tileB);
        tileB = null;
      }
      if (!id) {
        opacity.value = "0";
        return;
      }
      const d = byId[id];
      tileB = wmts(d.layer, d.style, d.fmt, d.maxNativeZoom).addTo(map);
      tileB.setOpacity(Number(opacity.value) / 100);
      parcelsLayer.bringToFront();
    };

    setA(selA.value);
    syncLiveLink(selA.value);

    selA.addEventListener("change", () => {
      setA(selA.value);
      syncLiveLink(selA.value);
    });
    selB.addEventListener("change", () => {
      if (selB.value && opacity.value === "0") opacity.value = "55";
      setB(selB.value);
    });
    opacity.addEventListener("input", () => {
      if (!tileB && selB.value) setB(selB.value);
      if (tileB) tileB.setOpacity(Number(opacity.value) / 100);
    });

    map.on("layeradd", () => parcelsLayer.bringToFront());
  }

  function wireLightbox() {
    // Reuse site.js lightbox if present: it listens for figure.preuve;
    // for our frames, click opens via data-lightbox using same dialog if available.
    const box = document.querySelector(".lightbox");
    if (!box) return;
    const img = box.querySelector("img");
    const cap = box.querySelector(".lightbox-cap");
    const close = () => {
      box.classList.remove("is-open");
      box.setAttribute("aria-hidden", "true");
      img.removeAttribute("src");
    };
    stack.addEventListener("click", (e) => {
      const a = e.target.closest("a[data-lightbox]");
      if (!a) return;
      e.preventDefault();
      const figure = a.closest("figure");
      img.src = a.href;
      img.alt = a.querySelector("img")?.alt || "";
      if (cap) cap.textContent = figure?.querySelector("figcaption")?.textContent || "";
      box.classList.add("is-open");
      box.setAttribute("aria-hidden", "false");
    });
    box.querySelector(".lightbox-close")?.addEventListener("click", close);
    box.addEventListener("click", (e) => {
      if (e.target === box) close();
    });
  }

  function shortTitle(title) {
    return title.replace(/\s*·.*$/, "").replace(/\s*\(.*$/, "").trim();
  }
  function escapeHtml(s) {
    return String(s)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;");
  }
  function escapeAttr(s) {
    return escapeHtml(s).replace(/"/g, "&quot;");
  }
})();
