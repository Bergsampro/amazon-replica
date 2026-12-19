const cartStorageKey = "simpleAmazonCart";

function getCartItems() {
  return JSON.parse(localStorage.getItem(cartStorageKey) || "[]");
}

function saveCartItems(items) {
  localStorage.setItem(cartStorageKey, JSON.stringify(items));
  updateCartCount();
  window.dispatchEvent(new Event("cartupdated"));
}

function updateCartCount() {
  const itemCount = getCartItems().reduce(function (total, item) {
    return total + item.quantity;
  }, 0);

  document.querySelectorAll(".cart-count").forEach(function (count) {
    count.textContent = itemCount;
  });
}

function addItemToCart(product) {
  const items = getCartItems();
  const existingItem = items.find(function (item) {
    return item.id === product.id;
  });

  if (existingItem) {
    existingItem.quantity += 1;
  } else {
    items.push({ ...product, quantity: 1 });
  }

  saveCartItems(items);
}

function changeItemQuantity(productId, amount) {
  const items = getCartItems();
  const item = items.find(function (cartItem) {
    return cartItem.id === productId;
  });

  if (!item) {
    return;
  }

  item.quantity += amount;
  saveCartItems(items.filter(function (cartItem) {
    return cartItem.quantity > 0;
  }));
}

function removeItemFromCart(productId) {
  const items = getCartItems().filter(function (item) {
    return item.id !== productId;
  });

  saveCartItems(items);
}

function showCartMessage(message) {
  const feedback = document.querySelector("#cart-feedback");
  if (!feedback) {
    return;
  }

  feedback.textContent = message;
  window.clearTimeout(showCartMessage.timeoutId);
  showCartMessage.timeoutId = window.setTimeout(function () {
    feedback.textContent = "";
  }, 1800);
}

window.cartStore = {
  getItems: getCartItems,
  addItem: addItemToCart,
  changeQuantity: changeItemQuantity,
  removeItem: removeItemFromCart
};

document.addEventListener("click", function (event) {
  const button = event.target.closest("[data-cart-action]");
  if (!button) {
    return;
  }

  const productId = button.dataset.productId;

  if (button.dataset.cartAction === "add") {
    const price = Number(button.dataset.productPrice);
    if (!Number.isFinite(price) || price < 0) {
      showCartMessage("Could not add this item because its price is invalid.");
      return;
    }

    addItemToCart({
      id: productId,
      name: button.dataset.productName,
      price: price,
      emoji: button.dataset.productEmoji
    });
    showCartMessage(button.dataset.productName + " added to your cart.");
  } else if (button.dataset.cartAction === "increase") {
    changeItemQuantity(productId, 1);
  } else if (button.dataset.cartAction === "decrease") {
    changeItemQuantity(productId, -1);
  } else if (button.dataset.cartAction === "remove") {
    removeItemFromCart(productId);
    showCartMessage("Item removed from your cart.");
  }
});

window.addEventListener("storage", updateCartCount);
window.addEventListener("cartupdated", updateCartCount);
updateCartCount();
