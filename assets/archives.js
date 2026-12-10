(() => {
  const input = document.querySelector("#src-q");
  const items = [...document.querySelectorAll(".src")];
  const count = document.querySelector("#src-count");
  if (!input || !items.length) return;

  const apply = () => {
    const needle = input.value.trim().toLowerCase();
    let n = 0;
    for (const el of items) {
      const hit = !needle || el.textContent.toLowerCase().includes(needle);
      el.classList.toggle("is-hidden", !hit);
      if (hit) n += 1;
    }
    if (count) {
      count.textContent = n + (n > 1 ? " sources affichées" : " source affichée");
    }
  };

  input.addEventListener("input", apply);
  apply();
})();
