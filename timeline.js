const filters = document.querySelector(".filters");
const buttons = Array.from(filters.querySelectorAll("button"));
const events = Array.from(document.querySelectorAll(".event"));
const status = document.querySelector("#filter-status");

filters.hidden = false;

function showCategory(selectedType) {
  const activeButton = buttons.find((button) => button.dataset.filter === selectedType);
  buttons.forEach((candidate) => {
    candidate.setAttribute("aria-pressed", String(candidate === activeButton));
  });

  let visibleCount = 0;
  events.forEach((milestone) => {
    const visible = selectedType === "all" || milestone.dataset.type === selectedType;
    milestone.hidden = !visible;
    if (visible) visibleCount += 1;
  });
  status.textContent = `${activeButton.textContent.trim()}: ${visibleCount} milestones shown.`;
}

filters.addEventListener("click", (event) => {
  const button = event.target.closest("button[data-filter]");
  if (button) showCategory(button.dataset.filter);
});

document.querySelectorAll("[data-show-category]").forEach((link) => {
  link.addEventListener("click", () => showCategory(link.dataset.showCategory));
});

function openLinkedMilestone() {
  const target = document.getElementById(location.hash.slice(1));
  if (!target?.matches("details.event-card")) return;

  if (target.closest(".event").hidden) showCategory("all");
  target.open = true;
  target.scrollIntoView({ block: "start" });
}

window.addEventListener("hashchange", openLinkedMilestone);
openLinkedMilestone();
