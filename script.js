const scrollButton = document.querySelector("[data-scroll-target]");
const filterButtons = document.querySelectorAll(".filter-button");
const problemPoints = document.querySelectorAll(".problem-point");
const tooltip = document.querySelector("#map-tooltip");

scrollButton?.addEventListener("click", () => {
  const target = document.querySelector(scrollButton.dataset.scrollTarget);
  target?.scrollIntoView({ behavior: "smooth", block: "start" });
});

filterButtons.forEach((button) => {
  button.addEventListener("click", () => {
    const selectedFilter = button.dataset.filter;

    filterButtons.forEach((item) => item.classList.remove("active"));
    button.classList.add("active");

    problemPoints.forEach((point) => {
      const shouldHighlight = selectedFilter === "all" || point.dataset.filter === selectedFilter;
      point.classList.toggle("dimmed", !shouldHighlight);
    });
  });
});

problemPoints.forEach((point) => {
  point.addEventListener("mouseenter", () => showTooltip(point));
  point.addEventListener("focus", () => showTooltip(point));
  point.addEventListener("mousemove", (event) => moveTooltip(event.clientX, event.clientY));
  point.addEventListener("mouseleave", hideTooltip);
  point.addEventListener("blur", hideTooltip);
});

function showTooltip(point) {
  tooltip.textContent = point.dataset.tooltip;
  tooltip.classList.add("visible");

  const rect = point.getBoundingClientRect();
  moveTooltip(rect.left + rect.width / 2, rect.top);
}

function moveTooltip(x, y) {
  const offset = 16;
  const tooltipWidth = tooltip.offsetWidth || 240;
  const left = Math.min(window.innerWidth - tooltipWidth - offset, Math.max(offset, x + offset));
  const top = Math.max(offset, y - 48);

  tooltip.style.left = `${left}px`;
  tooltip.style.top = `${top}px`;
}

function hideTooltip() {
  tooltip.classList.remove("visible");
}
