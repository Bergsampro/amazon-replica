const categories = {
  "amazon-pay": {
    title: "Amazon Pay",
    description: "Pay bills, shop online and explore convenient payment offers.",
    products: [
      { name: "Pay bills", emoji: "🧾", description: "Mobile, electricity and other bill payments", price: "Quick and easy" },
      { name: "Cashback offers", emoji: "💸", description: "Explore offers on eligible purchases", price: "Offers available" },
      { name: "Gift cards", emoji: "🎁", description: "Send a gift for every occasion", price: "From ₹100" }
    ]
  },
  mobiles: {
    title: "Mobiles",
    description: "Browse smartphones, useful accessories and current mobile deals.",
    products: [
      { name: "Smartphones", emoji: "📱", description: "Popular phones for work and play", price: "From ₹6,999" },
      { name: "Phone cases", emoji: "📲", description: "Cases and covers for everyday protection", price: "From ₹199" },
      { name: "Mobile accessories", emoji: "🔌", description: "Chargers, cables and more", price: "From ₹149" },
      { name: "Galaxy M17 5G smartphone", emoji: "📱", description: "A sample 5G phone listing for browsing and everyday use", price: "₹17,999" }
    ]
  },
  "todays-deals": {
    title: "Today's Deals",
    description: "Find popular picks and limited-time offers across the store.",
    products: [
      { name: "Deals under ₹499", emoji: "🏷️", description: "Small prices on everyday favourites", price: "Under ₹499" },
      { name: "Electronics offers", emoji: "🎧", description: "Deals on gadgets and accessories", price: "Explore offers" },
      { name: "Home finds", emoji: "🏠", description: "Useful picks for every room", price: "Explore offers" }
    ]
  },
  coupons: {
    title: "Coupons",
    description: "Browse sample coupons and savings across popular categories.",
    products: [
      { name: "Fashion coupons", emoji: "👗", description: "Offers on clothing and accessories", price: "See offers" },
      { name: "Home coupons", emoji: "🪴", description: "Save on home and kitchen finds", price: "See offers" },
      { name: "Electronics coupons", emoji: "🎮", description: "Savings on selected gadgets", price: "See offers" }
    ]
  },
  flights: {
    title: "Flights",
    description: "Explore travel planning in this simple demo page.",
    products: [
      { name: "Search flights", emoji: "✈️", description: "Compare destinations and travel dates", price: "Plan a trip" },
      { name: "Travel essentials", emoji: "🧳", description: "Bags and accessories for your journey", price: "Browse travel" }
    ]
  },
  "customer-service": {
    title: "Customer Service",
    description: "Find quick help with shopping, delivery and your account.",
    products: [
      { name: "Your orders", emoji: "📦", description: "Review order and delivery information", price: "Order help" },
      { name: "Returns", emoji: "↩️", description: "Learn about returns and replacements", price: "Return help" },
      { name: "Account support", emoji: "👤", description: "Get help with account settings", price: "Account help" }
    ]
  },
  bestsellers: {
    title: "Bestsellers",
    description: "Popular products customers are browsing right now.",
    products: [
      { name: "Popular electronics", emoji: "🎧", description: "Frequently chosen gadgets", price: "Browse picks" },
      { name: "Fashion favourites", emoji: "👟", description: "Trending styles and accessories", price: "Browse picks" },
      { name: "Home essentials", emoji: "☕", description: "Everyday items for your home", price: "Browse picks" }
    ]
  },
  audible: {
    title: "Audible",
    description: "Explore audiobooks and listening ideas.",
    products: [
      { name: "Fiction", emoji: "📖", description: "Stories to enjoy wherever you are", price: "Listen and explore" },
      { name: "Learning", emoji: "🎙️", description: "Ideas and knowledge in audio", price: "Listen and explore" }
    ]
  },
  "echo-alexa": {
    title: "Echo & Alexa",
    description: "Explore smart speakers and voice-controlled home devices.",
    products: [
      { name: "Echo speakers", emoji: "🔊", description: "Music, timers and helpful voice controls", price: "Browse devices" },
      { name: "Smart home", emoji: "💡", description: "Simple connected-home accessories", price: "Browse devices" }
    ]
  },
  "fire-tv": {
    title: "Fire TV",
    description: "Browse streaming devices and accessories for your TV.",
    products: [
      { name: "Streaming devices", emoji: "📺", description: "Bring shows and apps to your screen", price: "Browse devices" },
      { name: "TV accessories", emoji: "🎮", description: "Useful add-ons for movie nights", price: "Browse accessories" }
    ]
  },
  kindle: {
    title: "Kindle E-Readers & eBooks",
    description: "Find e-readers and books to enjoy on the go.",
    products: [
      { name: "Kindle readers", emoji: "📖", description: "A library you can carry with you", price: "Browse readers" },
      { name: "eBooks", emoji: "📚", description: "Explore stories and non-fiction", price: "Browse eBooks" }
    ]
  },
  "prime-video": {
    title: "Amazon Prime Video",
    description: "Explore entertainment picks in this simple demo.",
    products: [
      { name: "Movies", emoji: "🎬", description: "Browse movie-night inspiration", price: "Explore titles" },
      { name: "TV shows", emoji: "📺", description: "Find something new to watch", price: "Explore titles" }
    ]
  },
  "amazon-music": {
    title: "Amazon Music",
    description: "Explore music, audio and listening accessories.",
    products: [
      { name: "Music", emoji: "🎵", description: "Browse playlists and listening ideas", price: "Explore music" },
      { name: "Audio accessories", emoji: "🎧", description: "Headphones and speakers for listening", price: "Browse audio" }
    ]
  },
  "new-releases": {
    title: "New Releases",
    description: "Discover new arrivals and fresh picks in popular categories.",
    products: [
      { name: "New gadgets", emoji: "⌚", description: "Recent electronics and accessories", price: "See new arrivals" },
      { name: "New styles", emoji: "🧥", description: "Fresh fashion finds", price: "See new arrivals" }
    ]
  },
  fashion: {
    title: "Fashion",
    description: "Browse clothing, footwear and accessories for every day.",
    products: [
      { name: "Everyday style", emoji: "👚", description: "Everyday styles for your wardrobe", price: "From ₹299" },
      { name: "Shoes", emoji: "👟", description: "Comfortable shoes for every occasion", price: "From ₹499" },
      { name: "Bags", emoji: "👜", description: "Carry your essentials in style", price: "From ₹399" },
      { name: "Festive outfits", emoji: "👗", description: "Colourful styles for special occasions", price: "From ₹499" },
      { name: "Fashion finds", emoji: "👚", description: "New looks and everyday accessories", price: "From ₹699" }
    ]
  },
  electronics: {
    title: "Electronics",
    description: "Explore gadgets, audio accessories and electronics offers.",
    products: [
      { name: "Headphones", emoji: "🎧", description: "Audio for music, calls and travel", price: "From ₹599" },
      { name: "Smart watches", emoji: "⌚", description: "Helpful features for your day", price: "From ₹1,499" },
      { name: "Cameras", emoji: "📷", description: "Capture moments and memories", price: "From ₹9,999" }
    ]
  },
  computers: {
    title: "Computers",
    description: "Find computers, accessories and work-from-home essentials.",
    products: [
      { name: "Laptops", emoji: "💻", description: "Computers for study, work and home", price: "From ₹29,999" },
      { name: "Keyboards", emoji: "⌨️", description: "Accessories for your desk setup", price: "From ₹499" },
      { name: "Computer accessories", emoji: "🖱️", description: "Mice, hubs and everyday add-ons", price: "From ₹199" },
      { name: "Student laptop", emoji: "💻", description: "A lightweight laptop for study and browsing", price: "From ₹34,999" },
      { name: "Gaming laptop", emoji: "🎮", description: "A high-performance laptop for games and creative work", price: "From ₹69,999" }
    ]
  },
  books: {
    title: "Books",
    description: "Find your next read across popular topics and genres.",
    products: [
      { name: "Fiction", emoji: "📚", description: "Stories and novels to get lost in", price: "From ₹149" },
      { name: "Learning and study", emoji: "📘", description: "Books for skills, school and work", price: "Browse books" },
      { name: "Children's books", emoji: "🧸", description: "Colourful reads for young readers", price: "Browse books" }
    ]
  },
  cars: {
    title: "Car & Motorbike",
    description: "Browse accessories and useful essentials for the road.",
    products: [
      { name: "Car accessories", emoji: "🚘", description: "Useful additions for your car", price: "Browse accessories" },
      { name: "Motorbike accessories", emoji: "🏍️", description: "Gear and accessories for your ride", price: "Browse accessories" }
    ]
  },
  "gift-cards": {
    title: "Gift Cards",
    description: "Choose a thoughtful gift for birthdays and special occasions.",
    products: [
      { name: "Birthday gifts", emoji: "🎂", description: "Send a little celebration", price: "From ₹100" },
      { name: "Thank-you gifts", emoji: "💐", description: "Share a thoughtful surprise", price: "From ₹100" }
    ]
  },
  deals: {
    title: "Deals under ₹499",
    description: "Affordable fashion, home essentials and everyday finds.",
    products: [
      { name: "Everyday style", emoji: "👚", description: "Easy picks for your wardrobe", price: "Under ₹499" },
      { name: "Home essentials", emoji: "🪴", description: "Small updates for your home", price: "Under ₹499" }
    ]
  },
  home: {
    title: "Home & Kitchen",
    description: "Explore simple finds for your home and kitchen.",
    products: [
      { name: "Kitchen essentials", emoji: "🍳", description: "Tools and useful everyday items", price: "From ₹199" },
      { name: "Home decor", emoji: "🪴", description: "Add a little comfort to your space", price: "From ₹149" },
      { name: "Damage-free light strips", emoji: "💡", description: "Decorative lighting that attaches without nails", price: "From ₹99" },
      { name: "Home & kitchen", emoji: "🍳", description: "Simple, useful pieces for your home", price: "From ₹699" },
      { name: "Daily essentials", emoji: "☕", description: "Everyday items for a comfortable home", price: "From ₹199" }
    ]
  },
  beauty: {
    title: "Beauty & Personal Care",
    description: "Browse skincare, cosmetics and everyday personal-care picks.",
    products: [
      { name: "Skincare set", emoji: "🧴", description: "A gentle cleanser and moisturiser routine", price: "From ₹599" },
      { name: "Makeup essentials", emoji: "💄", description: "Everyday colour and makeup basics", price: "From ₹799" },
      { name: "Sunscreen", emoji: "☀️", description: "Daily sun protection for your skincare routine", price: "From ₹349" },
      { name: "Makeup brushes", emoji: "🖌️", description: "Brushes for a simple everyday makeup look", price: "From ₹499" }
    ]
  },
  sports: {
    title: "Sports & Outdoors",
    description: "Explore bicycles and outdoor gear for the whole family.",
    products: [
      { name: "Bicycle", emoji: "🚲", description: "A versatile bicycle for rides around town", price: "From ₹5,999" },
      { name: "Kids' bicycle", emoji: "🚴", description: "A colourful cycle for young riders", price: "From ₹3,999" },
      { name: "Cycling helmet", emoji: "⛑️", description: "Protective headgear for everyday cycling", price: "From ₹899" }
    ]
  },
  cashback: {
    title: "Cashback Offers",
    description: "Browse demo offers and payment savings.",
    products: [
      { name: "Shopping offers", emoji: "💳", description: "Check eligible payment offers", price: "Offer details" },
      { name: "Fashion offers", emoji: "👗", description: "Savings on selected styles", price: "Offer details" }
    ]
  },
  delivery: {
    title: "Delivery Location",
    description: "The demo homepage is currently set to Chennai 600119.",
    products: [
      { name: "Current location", emoji: "📍", description: "Delivering to Chennai 600119", price: "Location details" }
    ]
  },
  language: {
    title: "Language & Region",
    description: "Choose your preferred display language and shopping country here.",
    products: [
      { name: "English", emoji: "🌐", description: "Current display language", price: "Selected" },
      { name: "India", emoji: "🇮🇳", description: "Current shopping region", price: "Selected" }
    ]
  },
  account: {
    title: "Your Account",
    description: "This shopping demo does not connect to a real account.",
    products: [
      { name: "Account settings", emoji: "👤", description: "Account features are shown as a demo", price: "Demo page" }
    ]
  },
  settings: {
    title: "Settings",
    description: "Manage the appearance, demo account and local privacy settings for this page.",
    products: []
  },
  orders: {
    title: "Your Orders",
    description: "Your order history will appear here in a connected store.",
    products: [
      { name: "Order history", emoji: "📦", description: "There are no real orders in this demo", price: "Demo page" }
    ]
  },
  cart: {
    title: "Shopping Cart",
    description: "Your cart is empty in this simple shopping demo.",
    products: [
      { name: "Start shopping", emoji: "🛒", description: "Browse products and featured deals", price: "Ready when you are" }
    ]
  }
};

const categoryImageIds = {
  "amazon-pay": ["photo-1511707171634-5f897ff02aa9", "photo-1596462502278-27bfdc403348"],
  mobiles: ["photo-1511707171634-5f897ff02aa9", "photo-1511707171634-5f897ff02aa9", "photo-1505740420928-5e560c06d30e"],
  "todays-deals": ["photo-1596462502278-27bfdc403348", "photo-1505740420928-5e560c06d30e", "photo-1507473885765-e6ed057f782c"],
  coupons: ["photo-1529139574466-a303027c1d8b", "photo-1507473885765-e6ed057f782c", "photo-1505740420928-5e560c06d30e"],
  flights: ["photo-1496181133206-80ce9b88a853", "photo-1529139574466-a303027c1d8b"],
  "customer-service": ["photo-1496181133206-80ce9b88a853", "photo-1511707171634-5f897ff02aa9"],
  bestsellers: ["photo-1505740420928-5e560c06d30e", "photo-1529139574466-a303027c1d8b", "photo-1507473885765-e6ed057f782c"],
  audible: ["photo-1496181133206-80ce9b88a853"],
  "echo-alexa": ["photo-1507473885765-e6ed057f782c"],
  "fire-tv": ["photo-1505740420928-5e560c06d30e"],
  kindle: ["photo-1496181133206-80ce9b88a853"],
  "prime-video": ["photo-1505740420928-5e560c06d30e"],
  "amazon-music": ["photo-1505740420928-5e560c06d30e"],
  "new-releases": ["photo-1511707171634-5f897ff02aa9", "photo-1529139574466-a303027c1d8b"],
  fashion: ["photo-1529139574466-a303027c1d8b", "photo-1542291026-7eec264c27ff", "photo-1596462502278-27bfdc403348"],
  electronics: ["photo-1505740420928-5e560c06d30e", "photo-1523275335684-37898b6baf30", "photo-1511707171634-5f897ff02aa9"],
  computers: ["photo-1496181133206-80ce9b88a853", "photo-1496181133206-80ce9b88a853", "photo-1505740420928-5e560c06d30e"],
  books: ["photo-1496181133206-80ce9b88a853"],
  cars: ["photo-1485965120184-e220f721d03e"],
  "gift-cards": ["photo-1596462502278-27bfdc403348"],
  deals: ["photo-1529139574466-a303027c1d8b", "photo-1507473885765-e6ed057f782c"],
  home: ["photo-1507473885765-e6ed057f782c", "photo-1596462502278-27bfdc403348", "photo-1507473885765-e6ed057f782c"],
  beauty: ["photo-1556229010-6c3f2c9ca5f8", "photo-1596462502278-27bfdc403348"],
  sports: ["photo-1485965120184-e220f721d03e"],
  cashback: ["photo-1505740420928-5e560c06d30e"],
  delivery: ["photo-1496181133206-80ce9b88a853"],
  language: ["photo-1511707171634-5f897ff02aa9"],
  account: ["photo-1496181133206-80ce9b88a853"],
  orders: ["photo-1496181133206-80ce9b88a853"],
  cart: ["photo-1507473885765-e6ed057f782c"]
};

function getImageUrl(photoId, width) {
  return "https://images.unsplash.com/" + photoId +
    "?auto=format&fit=crop&w=" + (width || 800) + "&q=80";
}

const productCatalog = {};
Object.keys(categories).forEach(function (categoryId) {
  const categoryData = categories[categoryId];
  categoryData.products.forEach(function (product, index) {
    const priceMatch = product.price.match(/\d[\d,]*/);
    const photoIds = categoryImageIds[categoryId] || categoryImageIds.deals;
    const photoId = photoIds[index % photoIds.length];
    const productId = categoryId + "-" + index;

    productCatalog[productId] = {
      id: productId,
      categoryId: categoryId,
      categoryTitle: categoryData.title,
      name: product.name,
      description: product.description,
      emoji: product.emoji,
      price: priceMatch ? Number(priceMatch[0].replace(/,/g, "")) : 299,
      pricePrefix: priceMatch ? product.price.slice(0, priceMatch.index).replace(/[₹$£]/g, "") : "Demo price ",
      image: getImageUrl(photoId, 900),
      rating: (4.2 + (index % 4) * 0.2).toFixed(1)
    };
  });
});

const section = new URLSearchParams(window.location.search).get("section") || "todays-deals";
const category = categories[section] || categories["todays-deals"];
const productGrid = document.querySelector("#category-products");
const categoryCount = document.querySelector("#category-count");
const cartTotal = document.querySelector("#cart-total");
const categoryResults = document.querySelector("#category-results");
const accountPanel = document.querySelector("#account-panel");
const settingsPanel = document.querySelector("#settings-panel");
const languagePanel = document.querySelector("#language-panel");
const deliveryPanel = document.querySelector("#delivery-panel");
const productDetailPanel = document.querySelector("#product-detail-panel");
const productNotFound = document.querySelector("#product-not-found");
const nonProductSections = [
  "amazon-pay",
  "coupons",
  "flights",
  "customer-service",
  "prime-video",
  "amazon-music",
  "delivery",
  "language",
  "account",
  "settings",
  "orders"
];

window.shopLocale.setDocumentTitle(category.title + " - Amazon.in");
if (section === "delivery") {
  const location = window.shopLocale.getDeliveryLocation();
  category.description = "The demo delivery location is " + location + ".";
  category.products[0].description = "Selected delivery destination: " + location;
}
document.querySelector("#category-title").textContent = category.title;
document.querySelector("#category-description").textContent = category.description;
document.querySelector("#category-breadcrumb").textContent = category.title;
document.querySelector(".category-results h2").textContent = section === "cart" ? "Your items" : "Popular picks";

function addProductCard(product, index) {
  const card = document.createElement("article");
  card.className = "category-card";

  const productId = section + "-" + index;
  const catalogProduct = productCatalog[productId];
  const productLink = document.createElement("a");
  productLink.className = "category-product-link";
  productLink.href = "category.html?section=product&id=" + encodeURIComponent(productId);

  const image = document.createElement("img");
  image.className = "category-product-image";
  image.src = catalogProduct.image;
  image.alt = product.name;
  image.loading = "lazy";

  const name = document.createElement("h3");
  name.textContent = product.name;

  const description = document.createElement("p");
  description.textContent = product.description;

  const price = document.createElement("strong");
  price.dataset.priceInr = catalogProduct.price;
  price.dataset.pricePrefix = catalogProduct.pricePrefix;
  price.textContent = window.shopLocale.formatPrice(catalogProduct.price, catalogProduct.pricePrefix);

  productLink.append(image, name, description, price);
  card.append(productLink);

  if (!nonProductSections.includes(section)) {
    const addButton = document.createElement("button");
    addButton.className = "add-to-cart-button";
    addButton.type = "button";
    addButton.dataset.cartAction = "add";
    addButton.dataset.productId = productId;
    addButton.dataset.productName = product.name;
    addButton.dataset.productPrice = catalogProduct.price;
    addButton.dataset.productEmoji = product.emoji;
    addButton.textContent = "Add to cart";
    card.append(addButton);
  }

  productGrid.append(card);
}

function renderCart() {
  const items = window.cartStore.getItems();
  const itemCount = items.reduce(function (total, item) {
    return total + item.quantity;
  }, 0);

  productGrid.replaceChildren();
  categoryCount.textContent = itemCount + (itemCount === 1 ? " item" : " items");
  cartTotal.hidden = items.length === 0;
  document.querySelector("#category-description").textContent = items.length
    ? "Review your items and update quantities below."
    : "Your cart is empty. Add products from any category to see them here.";

  const subtotal = items.reduce(function (total, item) {
    return total + item.price * item.quantity;
  }, 0);
  cartTotal.textContent =
    "Subtotal (" + itemCount + (itemCount === 1 ? " item): " : " items): ") +
    window.shopLocale.formatCurrency(subtotal);

  items.forEach(function (item) {
    const card = document.createElement("article");
    card.className = "category-card cart-item-card";

    const emoji = document.createElement("div");
    emoji.className = "category-product-emoji";
    emoji.textContent = item.emoji;

    const name = document.createElement("h3");
    name.textContent = item.name;

    const price = document.createElement("strong");
    price.textContent = window.shopLocale.formatCurrency(item.price) + " each";

    const quantityControls = document.createElement("div");
    quantityControls.className = "cart-quantity-controls";

    const decreaseButton = document.createElement("button");
    decreaseButton.type = "button";
    decreaseButton.dataset.cartAction = "decrease";
    decreaseButton.dataset.productId = item.id;
    decreaseButton.setAttribute("aria-label", "Decrease quantity");
    decreaseButton.textContent = "−";

    const quantity = document.createElement("span");
    quantity.textContent = item.quantity;

    const increaseButton = document.createElement("button");
    increaseButton.type = "button";
    increaseButton.dataset.cartAction = "increase";
    increaseButton.dataset.productId = item.id;
    increaseButton.setAttribute("aria-label", "Increase quantity");
    increaseButton.textContent = "+";

    const removeButton = document.createElement("button");
    removeButton.className = "remove-from-cart-button";
    removeButton.type = "button";
    removeButton.dataset.cartAction = "remove";
    removeButton.dataset.productId = item.id;
    removeButton.textContent = "Remove";

    quantityControls.append(decreaseButton, quantity, increaseButton);
    card.append(emoji, name, price, quantityControls, removeButton);
    productGrid.append(card);
  });
}

function addReviewCard(review, index) {
  const card = document.createElement("article");
  card.className = "review-card";

  const stars = document.createElement("p");
  stars.className = "review-stars";
  stars.textContent = "★★★★★";

  const title = document.createElement("h3");
  title.textContent = review.title;

  const reviewer = document.createElement("p");
  reviewer.textContent = "Demo shopper " + (index + 1);

  const body = document.createElement("p");
  body.textContent = review.body;

  card.append(stars, title, reviewer, body);
  document.querySelector("#product-review-list").append(card);
}

function renderRelatedProducts(product) {
  const relatedCategoryIds = {
    mobiles: ["mobiles", "electronics", "computers"],
    computers: ["computers", "mobiles", "electronics"],
    electronics: ["electronics", "mobiles", "computers"],
    beauty: ["beauty", "fashion"],
    fashion: ["fashion", "beauty"],
    sports: ["sports", "home"]
  };
  const categoryIds = relatedCategoryIds[product.categoryId] || [product.categoryId];
  const recommendations = Object.keys(productCatalog)
    .map(function (productId) {
      return productCatalog[productId];
    })
    .filter(function (candidate) {
      return candidate.id !== product.id && categoryIds.includes(candidate.categoryId);
    })
    .slice(0, 4);
  const relatedGrid = document.querySelector("#related-product-grid");

  recommendations.forEach(function (relatedProduct) {
    const link = document.createElement("a");
    link.className = "related-product-card";
    link.href = "category.html?section=product&id=" + encodeURIComponent(relatedProduct.id);

    const image = document.createElement("img");
    image.src = relatedProduct.image;
    image.alt = relatedProduct.name;
    image.loading = "lazy";

    const name = document.createElement("strong");
    name.textContent = relatedProduct.name;

    const price = document.createElement("span");
    price.textContent = window.shopLocale.formatPrice(
      relatedProduct.price,
      relatedProduct.pricePrefix
    );

    link.append(image, name, price);
    relatedGrid.append(link);
  });
}

function renderProductDetail(product) {
  const image = document.querySelector("#product-detail-image");
  image.src = product.image;
  image.alt = product.name;
  image.loading = "eager";

  document.querySelector("#product-detail-category").textContent = product.categoryTitle;
  document.querySelector("#product-detail-name").textContent = product.name;
  document.querySelector("#product-detail-stars").textContent =
    "★".repeat(Math.round(Number(product.rating))) +
    "☆".repeat(5 - Math.round(Number(product.rating)));
  document.querySelector("#product-detail-rating").textContent =
    product.rating + " out of 5 (demo rating)";
  document.querySelector("#product-review-count").textContent = "3 sample reviews";
  document.querySelector("#product-detail-description").textContent = product.description;

  const price = document.querySelector("#product-detail-price");
  price.dataset.priceInr = product.price;
  price.dataset.pricePrefix = product.pricePrefix;
  price.textContent = window.shopLocale.formatPrice(product.price, product.pricePrefix);

  const addButton = document.querySelector("#product-detail-add");
  addButton.dataset.productId = product.id;
  addButton.dataset.productName = product.name;
  addButton.dataset.productPrice = product.price;
  addButton.dataset.productEmoji = product.emoji;

  const reviewList = document.querySelector("#product-review-list");
  reviewList.replaceChildren();
  [
    { title: "Good for everyday use", body: "Sample review: This demo product looks useful for regular day-to-day needs." },
    { title: "Looks like a nice option", body: "Sample review: The example description makes the product easy to compare." },
    { title: "Worth exploring", body: "Sample review: This is placeholder feedback for demonstrating the review layout." }
  ].forEach(addReviewCard);

  document.querySelector("#related-product-grid").replaceChildren();
  renderRelatedProducts(product);
}

if (section === "cart") {
  renderCart();
  window.addEventListener("cartupdated", renderCart);
} else if (section === "product") {
  const productId = new URLSearchParams(window.location.search).get("id");
  const product = productCatalog[productId];
  categoryResults.hidden = true;
  productGrid.hidden = true;

  if (product) {
    window.shopLocale.setDocumentTitle(product.name + " - Amazon.in");
    document.querySelector("#category-title").textContent = product.name;
    document.querySelector("#category-description").textContent = product.description;
    document.querySelector("#category-breadcrumb").textContent = product.name;
    productDetailPanel.hidden = false;
    renderProductDetail(product);
  } else {
    window.shopLocale.setDocumentTitle("Product not found - Amazon.in");
    document.querySelector("#category-title").textContent = "Product not found";
    document.querySelector("#category-description").textContent =
      "This product link is not available in the demo catalog.";
    document.querySelector("#category-breadcrumb").textContent = "Product not found";
    productNotFound.hidden = false;
  }
} else if (section === "account") {
  categoryResults.hidden = true;
  productGrid.hidden = true;
  accountPanel.hidden = false;
} else if (section === "settings") {
  categoryResults.hidden = true;
  productGrid.hidden = true;
  settingsPanel.hidden = false;
} else if (section === "delivery") {
  categoryResults.hidden = true;
  productGrid.hidden = true;
  deliveryPanel.hidden = false;
} else if (section === "language") {
  categoryResults.hidden = true;
  productGrid.hidden = true;
  languagePanel.hidden = false;
} else {
  category.products.forEach(addProductCard);
}

window.shopLocale.refresh();
