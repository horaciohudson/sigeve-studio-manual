(() => {
  function setupTabsArrows() {
    const tabsRoot = document.querySelector(".md-tabs");
    if (!tabsRoot || tabsRoot.dataset.arrowsReady === "true") {
      return;
    }

    const scrollArea =
      tabsRoot.querySelector(".md-grid") ||
      tabsRoot.querySelector(".md-tabs__inner") ||
      tabsRoot.querySelector(".md-tabs__list");
    if (!scrollArea) {
      return;
    }

    const leftBtn = document.createElement("button");
    leftBtn.className = "tabs-scroll-btn tabs-scroll-btn-left";
    leftBtn.type = "button";
    leftBtn.setAttribute("aria-label", "Rolar menu para a esquerda");
    leftBtn.textContent = "◀";

    const rightBtn = document.createElement("button");
    rightBtn.className = "tabs-scroll-btn tabs-scroll-btn-right";
    rightBtn.type = "button";
    rightBtn.setAttribute("aria-label", "Rolar menu para a direita");
    rightBtn.textContent = "▶";

    const scrollStep = 240;
    leftBtn.addEventListener("click", () => {
      scrollArea.scrollBy({ left: -scrollStep, behavior: "smooth" });
    });
    rightBtn.addEventListener("click", () => {
      scrollArea.scrollBy({ left: scrollStep, behavior: "smooth" });
    });

    tabsRoot.appendChild(leftBtn);
    tabsRoot.appendChild(rightBtn);

    function updateButtonsState() {
      const maxScroll = scrollArea.scrollWidth - scrollArea.clientWidth;
      const canScroll = maxScroll > 4;
      const atStart = scrollArea.scrollLeft <= 4;
      const atEnd = scrollArea.scrollLeft >= maxScroll - 4;

      tabsRoot.classList.toggle("tabs-can-scroll", canScroll);
      leftBtn.disabled = !canScroll || atStart;
      rightBtn.disabled = !canScroll || atEnd;
    }

    scrollArea.addEventListener("scroll", updateButtonsState, { passive: true });
    window.addEventListener("resize", updateButtonsState, { passive: true });
    tabsRoot.dataset.arrowsReady = "true";
    updateButtonsState();
  }

  document.addEventListener("DOMContentLoaded", setupTabsArrows);

  if (typeof document$ !== "undefined" && typeof document$.subscribe === "function") {
    document$.subscribe(() => {
      setupTabsArrows();
    });
  }
})();
