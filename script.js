const TAX_RATE = 0.0925;

const menuCategories = [
  ["Featured", "Featured"],
  ["Combo", "Combos"],
  ["Appetizer", "Appetizers"],
  ["Nigiri", "Nigiri"],
  ["Deep Fried Sushi Rolls", "Deep Fried Rolls"],
  ["Maki Roll", "Maki Rolls"],
  ["Veggie Rolls", "Veggie Rolls"],
  ["Poke Bowls", "Poke Bowls"],
  ["Noodles", "Noodles"],
  ["Fried Rice", "Fried Rice"],
  ["Dessert", "Dessert"],
  ["Drinks", "Drinks"],
  ["add on", "Add ons"]
];

const categoryImages = {
  "Featured": "images/hero-sushi.webp",
  "BUY ONE GET ONE": "images/hero-sushi.webp",
  "SPECIAL SUSHI PIZZA *****": "images/crispy-roll.webp",
  "Combo": "images/pickup-box.webp",
  "Appetizer": "images/miso-soup.webp",
  "Nigiri": "images/hero-sushi.webp",
  "Deep Fried Sushi Rolls": "images/crispy-roll.webp",
  "Maki Roll": "images/real-rolls.webp",
  "Veggie Rolls": "images/real-rolls.webp",
  "Poke Bowls": "images/shrimp-rice.webp",
  "Noodles": "images/shrimp-rice.webp",
  "Fried Rice": "images/shrimp-rice.webp",
  "Dessert": "images/pickup-box.webp",
  "Drinks": "images/pickup-box.webp",
  "add on": "images/pickup-box.webp"
};

const menuItems = [
  ["G1 Spicy Crab", "Featured", 15.99, "Spicy crab and cucumber inside, topped with spicy mayo."],
  ["OMG for 2", "Featured", 21.99, "Shrimp, tuna, crab, cream cheese, avocado, L&K yum yum sauce, eel sauce, masago, and green onion."],
  ["Dragon Fang", "Featured", 15.99, "Spicy tuna, cream cheese, jalapeno, tempura deep fried, eel sauce, and sesame seed."],
  ["Fried Rice L&K", "Featured", 13.99, "Vegetarian fried rice with egg, carrot, sweet peas, scallions, cucumber, and sesame seed."],
  ["Red Dragon", "Featured", 17.99, "Spicy tuna and tempura flakes inside, topped with red tuna, avocado, spicy mayo, sriracha, and masago."],
  ["Shrimp Tempura Roll", "Featured", 13.99, "Tempura shrimp and cucumber topped with masago, eel sauce, and tempura flakes."],
  ["Hamachi Bomb Roll", "Featured", 18.99, "Spicy tuna, cucumber, and cilantro inside, topped with fresh hamachi and jalapeno."],
  ["Nigiri Special", "Featured", 29.99, "Salmon, tuna, ebi, red snapper, and kanikama nigiri."],
  ["Spicy Salmon Rolls", "Featured", 15.99, "Cucumber and spicy salmon rolls topped with togarashi and spicy mayo."],
  ["The Gold Cobra", "Featured", 17.99, "Rice paper maki with spicy tuna and cream cheese, topped with spicy mayo, eel sauce, sriracha, and masago."],

  ["Mini Combo", "Combo", 18.99, "Spicy tuna, chicken egg rolls, and Coke."],
  ["House Combo L&K", "Combo", 99.99, "Red Dragon, OMG for 1, Nashville, California, Sunset Roll, Fried Rice L&K, gyoza, mango sticky rice, and avocado cucumber roll."],
  ["Combo", "Combo", 32.99, "Poke bowl salmon, OMG for 1, gyoza, and miso soup."],
  ["Dinner L&K", "Combo", 32.99, "OMG for 2, chicken egg roll, mango sticky rice, and Coke."],

  ["Miso Soup", "Appetizer", 4.50, "Dashi stock, silk tofu, seaweed bits, and green onions."],
  ["Sesame Seaweed Salad", "Appetizer", 7.99, "Tender seaweed tossed in a light sesame dressing with sesame seeds and a touch of spice."],
  ["Takoyaki", "Appetizer", 8.99, "Grilled wheat cakes with octopus, Japanese mayo, eel sauce, hot sauce, roasted seaweed, bonito flake, and sesame seed."],
  ["Spicy Edamame", "Appetizer", 7.99, "Edamame with garlic and chili paste."],
  ["Edamame", "Appetizer", 6.50, "Steamed edamame with sea salt."],
  ["Kyoto Shumai", "Appetizer", 9.99, "Steamed shrimp shumai topped with crispy garlic, served with savory soy dipping sauce."],
  ["Crispy Asian Bites Combo", "Appetizer", 12.99, "Gyoza, crispy calamari, Tod Mun Thai, and egg rolls served with house sauce."],
  ["Gyoza", "Appetizer", 8.99, "Pork dumplings with house ponzu sauce."],
  ["Sakura Cucumber Salad", "Appetizer", 6.50, "Crisp cucumber with Japanese seaweed, sesame, and soy dressing."],
  ["Thai Fresh Rolls", "Appetizer", 7.99, "Carrot, cucumber, lettuce, celery, basil, and vermicelli noodles rolled in rice paper with peanut sauce."],
  ["L&K Skewer Set", "Appetizer", 7.99, "Fried pork ball and fish cake with sweet spicy sauce."],
  ["Chicken Egg Rolls", "Appetizer", 4.50, "Carrot, onion, cabbage, sweet potato, thread noodles, and chicken with sweet plum sauce."],
  ["Vegetable Egg Rolls", "Appetizer", 4.00, "Onion, cabbage, carrot, sweet potato, bean thread noodles, and sweet sour plum sauce."],
  ["Tod Mun Thai", "Appetizer", 8.99, "Fried fish cake served with cucumber sauce."],
  ["Crispy Chicken", "Appetizer", 8.99, "Crispy chicken with yum yum sauce."],
  ["Crispy Spicy Chicken Wings", "Appetizer", 12.99, "Crispy spicy chicken wings with sauce."],

  ["Nigiri Special", "Nigiri", 29.99, "Salmon, tuna, ebi, red snapper, and kanikama nigiri."],
  ["Hamachi Nigiri", "Nigiri", 13.99, "Three pieces of hamachi nigiri."],
  ["Tuna Nigiri", "Nigiri", 11.99, "Three pieces of tuna nigiri."],
  ["Salmon Nigiri", "Nigiri", 11.99, "Three pieces of salmon nigiri."],

  ["Dragon Fang", "Deep Fried Sushi Rolls", 15.99, "Spicy tuna, cream cheese, jalapeno, tempura deep fried, eel sauce, and sesame seed."],
  ["L&K Roll", "Deep Fried Sushi Rolls", 16.99, "Rice paper maki with spicy crab and avocado, topped with L&K yum yum sauce and eel sauce."],
  ["The Gold Cobra", "Deep Fried Sushi Rolls", 17.99, "Rice paper maki with spicy tuna and cream cheese, topped with spicy mayo, eel sauce, sriracha, and masago."],
  ["OMG for 1", "Deep Fried Sushi Rolls", 15.99, "Shrimp, tuna, crab, cream cheese, and avocado topped with L&K yum yum sauce, eel sauce, masago, and green onion."],
  ["Crazy Spicy", "Deep Fried Sushi Rolls", 15.99, "Spicy salmon, cream cheese, spicy mayo, eel sauce, green onion, and sriracha."],

  ["Playboy Pink Bunny", "Maki Roll", 24.99, "Flower-shaped sushi roll wrapped in pink soy paper with salmon, tuna, white fish, avocado, masago, green onions, and sesame seeds."],
  ["Hamachi Bomb Roll", "Maki Roll", 18.99, "Spicy tuna, cucumber, and cilantro inside, topped with fresh hamachi and jalapeno."],
  ["Volcano Lobster Roll", "Maki Roll", 20.99, "Avocado, crab stick, and cucumber inside, topped with baked lobster in spicy sauce."],
  ["Ninja Spider Roll", "Maki Roll", 17.99, "Crispy soft-shell crab, tempura asparagus, Japanese pickles, and tobiko mayo inside, topped with eel sauce."],
  ["Hurricane Roll", "Maki Roll", 17.99, "Cucumber, avocado, and crab stick inside, topped with spicy crab mix, baked scallops, spicy mayo, eel sauce, and tempura flakes."],
  ["Red Dragon", "Maki Roll", 17.99, "Spicy tuna and tempura flakes inside, topped with red tuna, avocado, spicy mayo, sriracha, and masago."],
  ["Rainbow Roll", "Maki Roll", 17.99, "Salmon, tuna, shrimp, red snapper, crab stick, sushi rice, avocado, and masago."],
  ["Tsunami Rolls", "Maki Roll", 17.99, "Shrimp tempura and cucumber topped with spicy tuna, avocado, tempura flakes, eel sauce, and spicy mayo."],
  ["Rock on The Rock", "Maki Roll", 17.99, "Spicy crab and cucumber topped with tuna, salmon, spicy mayo, eel sauce, and sriracha."],
  ["California", "Maki Roll", 11.99, "Crab, cucumber, and avocado inside, topped with masago roe."],
  ["Alaska", "Maki Roll", 12.99, "Salmon, avocado, and cucumber inside, topped with masago roe."],
  ["Nashville", "Maki Roll", 15.99, "Smoked salmon, cream cheese, and bacon inside, topped with sesame seed and green onion."],
  ["Caterpillar", "Maki Roll", 13.99, "Smoked eel and cucumber inside, topped with avocado, eel sauce, and sesame seed."],
  ["Florida", "Maki Roll", 15.99, "Spicy crab and tempura flakes inside, topped with avocado and spicy mayo."],
  ["Spicy Tuna", "Maki Roll", 15.99, "Spicy tuna and tempura flakes inside, topped with spicy mayo and sriracha."],
  ["Hawaiian Roll", "Maki Roll", 15.00, "Shrimp tempura, cream cheese, spicy crab, mango sauce, eel sauce, and sriracha."],
  ["Sunset Rolls", "Maki Roll", 18.99, "Shrimp tempura and avocado inside, topped with salmon and spicy mayo."],
  ["Enter the Dragon", "Maki Roll", 16.99, "Crab, avocado, and cucumber inside, topped with smoked eel, avocado, eel sauce, and sesame seed."],

  ["The Garden", "Veggie Rolls", 11.99, "Cucumber, avocado, yellow daikon, yamagobo, kanpyo, and nori."],
  ["Green Dragon", "Veggie Rolls", 12.99, "Cucumber, yellow daikon, yamagobo, and kanpyo topped with avocado, eel sauce, wasabi mayo, and sesame seed."],
  ["Cucumber Roll", "Veggie Rolls", 7.50, "Sushi rice, cucumber, roasted seaweed, and L&K yum yum sauce."],
  ["Avocado Roll", "Veggie Rolls", 8.50, "Sushi rice, avocado, roasted seaweed, and L&K yum yum sauce."],
  ["Avocado Cucumber Roll", "Veggie Rolls", 12.99, "Two sets of avocado and cucumber rolls with L&K yum yum sauce."],

  ["Tuna Salmon Mixed Poke Bowl", "Poke Bowls", 18.99, "Sushi rice, avocado, carrot, cucumber, seaweed salad, roasted seaweed, pickled ginger, shallot, edamame, and poke sauce."],
  ["Red Tuna Poke", "Poke Bowls", 17.99, "Sushi rice, avocado, carrot, cucumber, seaweed salad, roasted seaweed, pickled ginger, shallot, edamame, and poke sauce."],
  ["Ocean Salmon Poke", "Poke Bowls", 17.99, "Sushi rice, avocado, carrot, cucumber, seaweed salad, roasted seaweed, pickled ginger, shallot, edamame, and poke sauce."],
  ["Unagi Eel", "Poke Bowls", 17.99, "Baked smoked eel, wasabi, sushi rice, pickled ginger, toasted seaweed, eel sauce, furikake, and sesame seed."],
  ["Lava Lobster", "Poke Bowls", 24.99, "Sushi rice, avocado, carrot, cucumber, seaweed salad, roasted seaweed, pickled ginger, edamame, eel sauce, and spicy crab."],
  ["Kickin Chicken Bowl", "Poke Bowls", 16.99, "Crispy chicken, sushi rice, seaweed salad, carrot, shallot, sesame, spicy mayo, and scallions."],
  ["Firecracker Shrimp", "Poke Bowls", 17.99, "Shrimp tempura, seaweed salad, carrot, edamame, sushi rice, spicy mayo, sriracha, eel sauce, and togarashi."],

  ["Miso Tom Yum Noodle", "Noodles", 17.99, "Miso base broth, bamboo, fried garlic, pork belly, fish cake, egg, seaweed, furikake, scallions, and spicy sour sauce."],
  ["Spicy Tom Yum Noodle", "Noodles", 17.99, "Soy sauce base broth, bamboo, pork belly, fish cake, egg, seaweed, furikake, scallions, and spicy sour sauce."],

  ["Fried Rice L&K", "Fried Rice", 13.99, "Vegetarian fried rice with egg, carrot, sweet peas, scallions, cucumber, and sesame seed."],
  ["Shrimp Fried Rice L&K", "Fried Rice", 17.99, "Vegetarian fried rice served with shrimp BBQ and yum yum sauce."],
  ["Crunchy Chicken Fried Rice Bowl", "Fried Rice", 17.99, "Golden crispy fried chicken over flavorful fried rice with fresh vegetables and house seasoning."],

  ["L&K Donut", "Dessert", 7.99, "Fresh fried donuts glazed with condensed milk."],
  ["Mango Sticky Rice", "Dessert", 10.99, "Ripe mango on sticky rice with coconut drizzle and sesame seed."],
  ["Mango Sticky Rice Rolls", "Dessert", 9.99, "Fried spring rolls with sweet sticky rice and ripe mango, topped with honey and sesame seed."],
  ["Green Tea Cheesecake", "Dessert", 8.99, "Green tea cheesecake topped with honey and whipped cream."],
  ["Mango Cherry Cheesecake", "Dessert", 9.99, "Classic creamy cheesecake topped with mango, cherry, and whipped cream."],
  ["Red Velvet Cake", "Dessert", 8.99, "Red velvet cake with whipped topping cream and cherry."],

  ["Green Tea Boba", "Drinks", 5.50, "Milk green tea with boba."],
  ["Thai Tea Boba", "Drinks", 5.50, "Milk Thai tea with boba."],
  ["Strawberry Boba", "Drinks", 5.50, "Strawberry drink with tapioca pearls."],
  ["Coffee Boba", "Drinks", 5.50, "Classic coffee with milk and boba."],
  ["Red Bull", "Drinks", 3.99, "Energy drink."],
  ["Coca Cola", "Drinks", 2.99, "Sweet crisp carbonated drink."],
  ["Sprite", "Drinks", 2.99, "Lime carbonated drink."],
  ["Diet Coke", "Drinks", 2.99, "No sugar carbonated drink."],

  ["Avocado", "add on", 2.99, "Creamy avocado add on."],
  ["Boiled Egg", "add on", 2.99, "Hard boiled egg."],
  ["Ebi Shrimp", "add on", 6.99, "Five pieces of steamed shrimp."],
  ["Eel Sauce", "add on", 1.99, "Extra sauce cup."],
  ["Yum Yum Sauce", "add on", 1.99, "Extra sauce cup."],
  ["Spicy Mayo", "add on", 1.99, "Extra sauce cup."],
  ["Sushi Rice", "add on", 5.99, "Steamed sushi rice mixed with rice vinegar."]
].map(([name, category, price, description], index) => ({
  id: `${category}-${name}`.toLowerCase().replace(/&/g, "and").replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "") + `-${index}`,
  name,
  category,
  price,
  description,
  image: categoryImages[category] || "images/hero-sushi.webp"
}));

const cart = new Map();

const qs = (selector) => document.querySelector(selector);
const qsa = (selector) => Array.from(document.querySelectorAll(selector));

const menuGrid = qs("[data-menu-grid]");
const categoryNav = qs("[data-category-nav]");
const menuSummary = qs("[data-menu-summary]");
const cartDrawer = qs("[data-cart-drawer]");
const cartOverlay = qs("[data-cart-overlay]");
const cartItems = qs("[data-cart-items]");
const emptyCart = qs("[data-empty-cart]");
const checkoutForm = qs("[data-checkout-form]");
const pickupTime = qs("[data-pickup-time]");
const formStatus = qs("[data-form-status]");
const receiptModal = qs("[data-receipt-modal]");
const receiptLines = qs("[data-receipt-lines]");
const toast = qs("[data-toast]");
const heroShell = qs(".hero-shell");
const heroVideo = qs(".hero-video");
const playVideoButton = qs("[data-play-video]");
const videoOverlay = qs("[data-video-overlay]");
const closeVideoButton = qs("[data-close-video]");
const testimonialCarousel = qs("[data-testimonial-carousel]");
const testimonialPrev = qs("[data-testimonial-prev]");
const testimonialNext = qs("[data-testimonial-next]");

let activeCategory = "Featured";

if (heroVideo) {
  heroVideo.playbackRate = 0.48;
}

function money(amount) {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD"
  }).format(amount);
}

function itemById(id) {
  return menuItems.find((item) => item.id === id);
}

function labelForCategory(category) {
  const found = menuCategories.find(([key]) => key === category);
  return found ? found[1] : category;
}

function categoryCount(category) {
  return menuItems.filter((item) => item.category === category).length;
}

function renderCategoryNav() {
  categoryNav.innerHTML = menuCategories
    .filter(([key]) => categoryCount(key))
    .map(([key, label]) => `
      <button class="category-button${key === activeCategory ? " active" : ""}" type="button" data-category="${key}">
        <span>${label}</span>
        <strong>${categoryCount(key)}</strong>
      </button>
    `)
    .join("");
}

function renderMenu(category = activeCategory) {
  activeCategory = category;
  const items = menuItems.filter((item) => item.category === category);
  const label = labelForCategory(category);

  menuSummary.innerHTML = `
    <div>
      <span>${label}</span>
      <strong>${items.length} items</strong>
    </div>
    <p>Menu content is based on the public MidtownFoods listing for L&K Sushi.</p>
  `;

  menuGrid.innerHTML = items
    .map((item) => `
      <article class="menu-card">
        <img src="${item.image}" alt="${item.name}" loading="lazy" />
        <div class="menu-body">
          <div class="menu-top">
            <h3>${item.name}</h3>
            <span class="price">${money(item.price)}</span>
          </div>
          <p>${item.description || "Prepared fresh for pickup."}</p>
          <div class="menu-actions">
            <span class="badge">${label}</span>
            <button class="button button-primary add-item" type="button" data-add="${item.id}">
              Add
            </button>
          </div>
        </div>
      </article>
    `)
    .join("");

  renderCategoryNav();
}

function cartSummary() {
  let subtotal = 0;
  let count = 0;

  cart.forEach((qty, id) => {
    const item = itemById(id);
    subtotal += item.price * qty;
    count += qty;
  });

  const tax = subtotal * TAX_RATE;
  const total = subtotal + tax;

  return { subtotal, tax, total, count };
}

function updateCartCounts(count) {
  qsa("[data-cart-count]").forEach((node) => {
    node.textContent = String(count);
  });
}

function renderCart() {
  const { subtotal, tax, total, count } = cartSummary();

  updateCartCounts(count);
  emptyCart.style.display = count ? "none" : "grid";

  cartItems.innerHTML = Array.from(cart.entries())
    .map(([id, qty]) => {
      const item = itemById(id);
      return `
        <article class="cart-line">
          <div class="cart-line-main">
            <div>
              <h3>${item.name}</h3>
              <p>${money(item.price)} each</p>
            </div>
            <strong>${money(item.price * qty)}</strong>
          </div>
          <div class="cart-line-controls">
            <div class="qty-control" aria-label="Quantity controls for ${item.name}">
              <button class="qty-button" type="button" data-decrease="${id}" aria-label="Decrease ${item.name}">-</button>
              <strong>${qty}</strong>
              <button class="qty-button" type="button" data-increase="${id}" aria-label="Increase ${item.name}">+</button>
            </div>
            <button class="remove-button" type="button" data-remove="${id}">
              Remove
            </button>
          </div>
        </article>
      `;
    })
    .join("");

  qs("[data-subtotal]").textContent = money(subtotal);
  qs("[data-tax]").textContent = money(tax);
  qs("[data-total]").textContent = money(total);
}

function openCart() {
  cartDrawer.classList.add("open");
  cartOverlay.classList.add("open");
  cartDrawer.setAttribute("aria-hidden", "false");
  document.body.classList.add("cart-open");
}

function closeCart() {
  cartDrawer.classList.remove("open");
  cartOverlay.classList.remove("open");
  cartDrawer.setAttribute("aria-hidden", "true");
  document.body.classList.remove("cart-open");
}

function showToast(message) {
  toast.textContent = message;
  toast.classList.add("show");
  window.clearTimeout(showToast.timeout);
  showToast.timeout = window.setTimeout(() => toast.classList.remove("show"), 1500);
}

function addToCart(id) {
  const item = itemById(id);
  cart.set(id, (cart.get(id) || 0) + 1);
  formStatus.textContent = "";
  formStatus.classList.remove("error");
  renderCart();
  showToast(`${item.name} added`);
}

function decreaseItem(id) {
  const nextQty = (cart.get(id) || 0) - 1;
  if (nextQty <= 0) {
    cart.delete(id);
  } else {
    cart.set(id, nextQty);
  }
  renderCart();
}

function populatePickupTimes() {
  const times = [
    ["asap", "ASAP, about 25 to 35 min"],
    ["5:00 PM", "5:00 PM"],
    ["5:30 PM", "5:30 PM"],
    ["6:00 PM", "6:00 PM"],
    ["6:30 PM", "6:30 PM"],
    ["7:00 PM", "7:00 PM"],
    ["7:30 PM", "7:30 PM"],
    ["8:00 PM", "8:00 PM"]
  ];

  pickupTime.innerHTML = times
    .map(([value, label]) => `<option value="${value}">${label}</option>`)
    .join("");
}

function showError(message) {
  formStatus.textContent = message;
  formStatus.classList.add("error");
}

function openReceipt(formData) {
  const { subtotal, tax, total, count } = cartSummary();
  const orderNumber = `LK-${Math.floor(1000 + Math.random() * 9000)}`;
  const payment = formData.get("payment") === "card" ? "Card online demo" : "Pay at pickup";
  const pickupText = pickupTime.options[pickupTime.selectedIndex].text;

  receiptLines.innerHTML = `
    <div class="receipt-row"><span>Order number</span><strong>${orderNumber}</strong></div>
    <div class="receipt-row"><span>Name</span><strong>${formData.get("customerName")}</strong></div>
    <div class="receipt-row"><span>Pickup</span><strong>${pickupText}</strong></div>
    <div class="receipt-row"><span>Items</span><strong>${count}</strong></div>
    <div class="receipt-row"><span>Subtotal</span><strong>${money(subtotal)}</strong></div>
    <div class="receipt-row"><span>Estimated tax</span><strong>${money(tax)}</strong></div>
    <div class="receipt-row"><span>Payment</span><strong>${payment}</strong></div>
    <div class="receipt-row"><span>Total</span><strong>${money(total)}</strong></div>
    <p class="payment-note">Pickup only at 614 18th Ave N. Show this order number at the counter.</p>
  `;

  closeCart();
  receiptModal.classList.add("open");
  receiptModal.setAttribute("aria-hidden", "false");
  document.body.classList.add("receipt-open");
}

function closeReceipt() {
  receiptModal.classList.remove("open");
  receiptModal.setAttribute("aria-hidden", "true");
  document.body.classList.remove("receipt-open");
}

function openHeroVideo() {
  if (!videoOverlay || !heroVideo) return;
  videoOverlay.classList.add("open");
  videoOverlay.setAttribute("aria-hidden", "false");
  document.body.classList.add("video-open");
  playVideoButton.textContent = "Close video";
  heroVideo.playbackRate = 0.48;
  heroVideo.currentTime = Math.min(heroVideo.currentTime, 0.25);
  const playPromise = heroVideo.play();

  if (playPromise && typeof playPromise.catch === "function") {
    playPromise.catch(() => {
      heroVideo.pause();
    });
  }
}

function closeHeroVideo() {
  if (!videoOverlay || !heroVideo) return;
  heroVideo.pause();
  videoOverlay.classList.remove("open");
  videoOverlay.setAttribute("aria-hidden", "true");
  document.body.classList.remove("video-open");
  playVideoButton.textContent = "Play video";
}

function toggleHeroVideo() {
  if (videoOverlay && videoOverlay.classList.contains("open")) {
    closeHeroVideo();
    return;
  }

  openHeroVideo();
}

function scrollTestimonials(direction) {
  if (!testimonialCarousel) return;
  const distance = Math.max(300, testimonialCarousel.clientWidth * 0.82);
  testimonialCarousel.scrollBy({
    left: distance * direction,
    behavior: "smooth"
  });
}

menuGrid.addEventListener("click", (event) => {
  const addButton = event.target.closest("[data-add]");
  if (addButton) {
    addToCart(addButton.dataset.add);
  }
});

categoryNav.addEventListener("click", (event) => {
  const button = event.target.closest("[data-category]");
  if (button) {
    renderMenu(button.dataset.category);
  }
});

qsa("[data-open-cart]").forEach((button) => {
  button.addEventListener("click", openCart);
});

qsa("[data-close-cart]").forEach((button) => {
  button.addEventListener("click", closeCart);
});

cartOverlay.addEventListener("click", closeCart);

cartItems.addEventListener("click", (event) => {
  const increase = event.target.closest("[data-increase]");
  const decrease = event.target.closest("[data-decrease]");
  const remove = event.target.closest("[data-remove]");

  if (increase) addToCart(increase.dataset.increase);
  if (decrease) decreaseItem(decrease.dataset.decrease);
  if (remove) {
    cart.delete(remove.dataset.remove);
    renderCart();
  }
});

checkoutForm.addEventListener("submit", (event) => {
  event.preventDefault();

  if (!cartSummary().count) {
    showError("Add at least one item before placing a pickup order.");
    return;
  }

  if (!checkoutForm.checkValidity()) {
    checkoutForm.reportValidity();
    return;
  }

  openReceipt(new FormData(checkoutForm));
});

qsa("[data-close-receipt]").forEach((button) => {
  button.addEventListener("click", closeReceipt);
});

receiptModal.addEventListener("click", (event) => {
  if (event.target === receiptModal) closeReceipt();
});

qsa("[data-new-order]").forEach((button) => {
  button.addEventListener("click", () => {
    cart.clear();
    checkoutForm.reset();
    renderCart();
    closeReceipt();
    window.location.hash = "menu";
  });
});

if (closeVideoButton) {
  closeVideoButton.addEventListener("click", closeHeroVideo);
}

document.addEventListener("click", (event) => {
  if (event.target.closest("[data-play-video]")) {
    toggleHeroVideo();
  }
});

if (videoOverlay) {
  videoOverlay.addEventListener("click", (event) => {
    if (event.target === videoOverlay) closeHeroVideo();
  });
}

if (testimonialPrev) {
  testimonialPrev.addEventListener("click", () => scrollTestimonials(-1));
}

if (testimonialNext) {
  testimonialNext.addEventListener("click", () => scrollTestimonials(1));
}

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape") {
    closeCart();
    closeReceipt();
    closeHeroVideo();
  }
});

populatePickupTimes();
renderCategoryNav();
renderMenu(activeCategory);
renderCart();
