const promotions = document.querySelector("#promotions");
const previousButton = document.querySelector("#previous-button");
const nextButton = document.querySelector("#next-button");
const searchForm = document.querySelector("#search-form");
const searchInput = document.querySelector("#search-input");
const categorySelect = document.querySelector("#search-category");
const searchMessage = document.querySelector("#search-message");
const navigation = document.querySelector("#main-navigation");
const navigationLeftButton = document.querySelector("#nav-left");
const navigationRightButton = document.querySelector("#nav-right");
const allMenuButton = document.querySelector("#all-menu-button");
const allMenu = document.querySelector("#all-menu");
const menuOverlay = document.querySelector("#menu-overlay");
const closeMenuButton = document.querySelector("#close-menu-button");

function openAllMenu() {
  allMenu.scrollTop = 0;
  allMenu.classList.add("is-open");
  menuOverlay.classList.add("is-open");
  allMenu.setAttribute("aria-hidden", "false");
  allMenuButton.setAttribute("aria-expanded", "true");
  document.body.classList.add("menu-open");
  closeMenuButton.focus();
}

function closeAllMenu() {
  allMenu.classList.remove("is-open");
  menuOverlay.classList.remove("is-open");
  allMenu.setAttribute("aria-hidden", "true");
  allMenuButton.setAttribute("aria-expanded", "false");
  document.body.classList.remove("menu-open");
  allMenuButton.focus();
}

allMenuButton.addEventListener("click", openAllMenu);
closeMenuButton.addEventListener("click", closeAllMenu);
menuOverlay.addEventListener("click", closeAllMenu);

document.addEventListener("keydown", function (event) {
  if (event.key === "Escape" && allMenu.classList.contains("is-open")) {
    closeAllMenu();
  }
});

function updateNavigationButtons() {
  navigationLeftButton.style.display = navigation.scrollLeft > 0 ? "flex" : "none";
  navigationRightButton.style.display =
    navigation.scrollLeft + navigation.clientWidth >= navigation.scrollWidth - 1
      ? "none"
      : "flex";
}

function updateCarouselButtons() {
  previousButton.style.display = promotions.scrollLeft > 0 ? "block" : "none";
  nextButton.style.display =
    promotions.scrollLeft + promotions.clientWidth >= promotions.scrollWidth - 1
      ? "none"
      : "block";
}

nextButton.addEventListener("click", function () {
  promotions.scrollBy({ left: 312, behavior: "smooth" });
});

previousButton.addEventListener("click", function () {
  promotions.scrollBy({ left: -312, behavior: "smooth" });
});

navigationRightButton.addEventListener("click", function () {
  navigation.scrollBy({ left: 260, behavior: "smooth" });
});

navigationLeftButton.addEventListener("click", function () {
  navigation.scrollBy({ left: -260, behavior: "smooth" });
});

promotions.addEventListener("scroll", updateCarouselButtons);
navigation.addEventListener("scroll", updateNavigationButtons);
window.addEventListener("resize", function () {
  updateCarouselButtons();
  updateNavigationButtons();
});

document.querySelectorAll(".save-button").forEach(function (button) {
  button.addEventListener("click", function () {
    const isSaved = button.getAttribute("aria-pressed") === "true";
    button.setAttribute("aria-pressed", String(!isSaved));
    button.textContent = isSaved ? "♡" : "♥";
    button.setAttribute("aria-label", isSaved ? "Save deal" : "Remove saved deal");
  });
});

searchForm.addEventListener("submit", function (event) {
  event.preventDefault();

  const query = searchInput.value.trim().toLowerCase();
  const category = categorySelect.value.toLowerCase();
  const searchableItems = document.querySelectorAll(".promo-card, .shop-section");
  let matches = 0;

  searchableItems.forEach(function (item) {
    const itemText = item.dataset.search.toLowerCase();
    const matchesCategory = category === "all" || itemText.includes(category);
    const matchesQuery = query === "" || itemText.includes(query);
    const isMatch = matchesCategory && matchesQuery;

    item.hidden = !isMatch;
    if (isMatch) {
      matches += 1;
    }
  });

  promotions.scrollLeft = 0;
  const searchTerm = query || (category === "all" ? "" : category);
  searchMessage.textContent = searchTerm
    ? matches + (matches === 1 ? " result for " : " results for ") + '"' + searchTerm + '"'
    : "";
  updateCarouselButtons();
  updateNavigationButtons();
});

updateCarouselButtons();
updateNavigationButtons();
