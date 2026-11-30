// Blog filter: the sidebar buttons show or hide cards by their data-category tags.
const buttons = document.querySelectorAll("[data-filter]");
const cards = document.querySelectorAll(".posts-archive [data-category]");
const status = document.getElementById("filter-status");

function applyFilter(filter) {
  let shown = 0;
  cards.forEach(function (card) {
    const tags = card.dataset.category.split(" ");
    const match = filter === "all" || tags.includes(filter);
    card.hidden = !match;
    if (match) shown++;
  });

  buttons.forEach(function (button) {
    button.setAttribute("aria-pressed", button.dataset.filter === filter);
  });

  status.textContent = "Showing " + shown + (shown === 1 ? " entry" : " entries");
}

buttons.forEach(function (button) {
  button.addEventListener("click", function () {
    applyFilter(button.dataset.filter);
  });
});
