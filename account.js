const accountNameStorageKey = "simpleAmazonName";
const accountNameLabels = document.querySelectorAll(".account-name");
const loginForm = document.querySelector("#login-form");
const loginNameInput = document.querySelector("#login-name");
const loginPasswordInput = document.querySelector("#login-password");
const loginMessage = document.querySelector("#login-message");
const signOutButtons = document.querySelectorAll("[data-sign-out]");
const settingsAccountStatus = document.querySelector("#settings-account-status");

function updateAccountPage() {
  const savedName = localStorage.getItem(accountNameStorageKey);

  accountNameLabels.forEach(function (label) {
    label.textContent = savedName || "sign in";
  });

  if (loginForm) {
    loginForm.hidden = Boolean(savedName);
    if (loginMessage) {
      loginMessage.textContent = savedName ? "You are signed in as " + savedName + "." : "";
    }
  }

  signOutButtons.forEach(function (button) {
    button.hidden = !savedName;
  });

  if (settingsAccountStatus) {
    settingsAccountStatus.textContent = savedName
      ? "Signed in as " + savedName + "."
      : "You are not signed in.";
  }
}

function signOut() {
  localStorage.removeItem(accountNameStorageKey);
  if (loginForm) {
    loginForm.reset();
  }
  updateAccountPage();
  if (loginMessage) {
    loginMessage.textContent = "You have signed out.";
  }
  window.dispatchEvent(new Event("accountupdated"));
}

if (loginForm) {
  loginForm.addEventListener("submit", function (event) {
    event.preventDefault();

    const name = loginNameInput.value.trim();
    const password = loginPasswordInput.value;

    if (!name || !password) {
      loginMessage.textContent = "Enter both your name and password.";
      return;
    }

    localStorage.setItem(accountNameStorageKey, name);
    loginPasswordInput.value = "";
    updateAccountPage();
    window.dispatchEvent(new Event("accountupdated"));
  });
}

signOutButtons.forEach(function (button) {
  button.addEventListener("click", signOut);
});

window.addEventListener("storage", updateAccountPage);
window.addEventListener("accountupdated", updateAccountPage);
updateAccountPage();
