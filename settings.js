const themeStorageKey = "simpleAmazonTheme";
const themeButtons = document.querySelectorAll("[data-theme-choice]");
const settingsMessage = document.querySelector("#settings-message");
const clearDataButton = document.querySelector("#clear-demo-data");

function applyTheme(theme) {
  const selectedTheme = theme === "dark" ? "dark" : "light";
  document.body.classList.toggle("dark-theme", selectedTheme === "dark");

  themeButtons.forEach(function (button) {
    button.setAttribute("aria-pressed", String(button.dataset.themeChoice === selectedTheme));
  });
}

function setTheme(theme) {
  localStorage.setItem(themeStorageKey, theme);
  applyTheme(theme);
  if (settingsMessage) {
    settingsMessage.textContent = theme === "dark" ? "Dark theme is on." : "Light theme is on.";
  }
}

themeButtons.forEach(function (button) {
  button.addEventListener("click", function () {
    setTheme(button.dataset.themeChoice);
  });
});

if (clearDataButton) {
  clearDataButton.addEventListener("click", function () {
    const shouldClear = window.confirm(
      window.shopLocale.translate("Clear your saved demo name, cart, theme, language and country from this browser?")
    );
    if (!shouldClear) {
      return;
    }

    localStorage.removeItem("simpleAmazonName");
    localStorage.removeItem("simpleAmazonCart");
    localStorage.removeItem(themeStorageKey);
    window.shopLocale.reset();
    applyTheme("light");
    window.dispatchEvent(new Event("accountupdated"));
    window.dispatchEvent(new Event("cartupdated"));

    if (settingsMessage) {
      settingsMessage.textContent = "Saved demo data has been cleared.";
    }
  });
}

window.addEventListener("storage", function (event) {
  if (event.key === themeStorageKey) {
    applyTheme(event.newValue);
  }
});

applyTheme(localStorage.getItem(themeStorageKey));
