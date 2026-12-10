(function () {
  const root = document.querySelector("[data-rooms]");
  if (!root) return;
  const tabs = Array.prototype.slice.call(root.querySelectorAll("[role='tab']"));
  const panels = Array.prototype.slice.call(root.querySelectorAll("[role='tabpanel']"));
  if (!tabs.length) return;

  function select(id) {
    tabs.forEach(function (tab) {
      const on = tab.getAttribute("aria-controls") === id;
      tab.setAttribute("aria-selected", on ? "true" : "false");
      tab.tabIndex = on ? 0 : -1;
    });
    panels.forEach(function (panel) {
      panel.hidden = panel.id !== id;
    });
  }

  tabs.forEach(function (tab, i) {
    tab.addEventListener("click", function () {
      select(tab.getAttribute("aria-controls"));
    });
    tab.addEventListener("keydown", function (e) {
      const keys = ["ArrowDown", "ArrowUp", "ArrowRight", "ArrowLeft", "Home", "End"];
      if (keys.indexOf(e.key) === -1) return;
      e.preventDefault();
      let n = i;
      if (e.key === "ArrowDown" || e.key === "ArrowRight") n = (i + 1) % tabs.length;
      if (e.key === "ArrowUp" || e.key === "ArrowLeft") n = (i - 1 + tabs.length) % tabs.length;
      if (e.key === "Home") n = 0;
      if (e.key === "End") n = tabs.length - 1;
      tabs[n].focus();
      select(tabs[n].getAttribute("aria-controls"));
    });
  });
})();
