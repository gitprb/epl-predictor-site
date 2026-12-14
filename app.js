// EPL Edge — interactions
(function () {
  "use strict";

  // ---- Tabs ----
  const tabs = document.querySelectorAll(".tab");
  const panels = document.querySelectorAll(".tab-panel");

  function activateTab(tabId) {
    tabs.forEach((t) => {
      const isActive = t.dataset.tab === tabId;
      t.setAttribute("aria-selected", isActive ? "true" : "false");
      t.tabIndex = isActive ? 0 : -1;
    });
    panels.forEach((p) => {
      const isActive = p.id === "panel-" + tabId;
      p.hidden = !isActive;
    });
    // Update URL hash without scrolling
    try { history.replaceState(null, "", "#" + tabId); } catch (e) {}
  }

  tabs.forEach((tab) => {
    tab.addEventListener("click", () => activateTab(tab.dataset.tab));
    tab.addEventListener("keydown", (e) => {
      if (e.key === "ArrowRight" || e.key === "ArrowLeft") {
        const idx = [...tabs].indexOf(tab);
        const next = e.key === "ArrowRight"
          ? (idx + 1) % tabs.length
          : (idx - 1 + tabs.length) % tabs.length;
        const target = [...tabs][next];
        target.focus();
        activateTab(target.dataset.tab);
      }
      if (e.key === "Home") { [...tabs][0].focus(); activateTab([...tabs][0].dataset.tab); }
      if (e.key === "End") { [...tabs][tabs.length - 1].focus(); activateTab([...tabs][tabs.length - 1].dataset.tab); }
    });
  });

  // Restore tab from URL hash
  const hash = (location.hash || "").replace("#", "");
  if (hash && document.querySelector('.tab[data-tab="' + hash + '"]')) {
    activateTab(hash);
  }

  // ---- Lineup toggles ----
  document.querySelectorAll(".lineup-toggle").forEach((btn) => {
    btn.addEventListener("click", () => {
      const id = btn.dataset.lineup;
      const body = document.getElementById(id);
      if (!body) return;
      const expanded = btn.getAttribute("aria-expanded") === "true";
      btn.setAttribute("aria-expanded", expanded ? "false" : "true");
      body.hidden = expanded;
    });
  });
})();
