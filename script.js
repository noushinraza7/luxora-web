// ==========================================
// LUXORA LIVING - VANILLA JAVASCRIPT
// ==========================================

// Apna business WhatsApp number yahan enter karo.
// Example format: 919876543210
const WHATSAPP_NUMBER = "91XXXXXXXXXX";

const STORAGE_KEYS = {
  cart: "luxora_cart",
  wishlist: "luxora_wishlist"
};

// ==========================================
// PRODUCT DATA
// ==========================================

const products = [
  {
    id: 1,
    name: "Oslo Luxury Sofa",
    category: "Living Room",
    price: 34999,
    oldPrice: 42999,
    badge: "Bestseller",
    rating: 4.8,
    image: "https://images.unsplash.com/photo-1555041469-a586c61ea9bc?auto=format&fit=crop&w=800&q=85",
    description: "A beautifully designed contemporary sofa with soft upholstery and a welcoming silhouette."
  },
  {
    id: 2,
    name: "Nordic Lounge Chair",
    category: "Living Room",
    price: 12499,
    oldPrice: 15999,
    badge: "Popular",
    rating: 4.7,
    image: "https://images.unsplash.com/photo-1567538096630-e0c55bd6374c?auto=format&fit=crop&w=800&q=85",
    description: "A timeless accent chair designed to bring comfort and understated elegance to your living space."
  },
  {
    id: 3,
    name: "Walnut Coffee Table",
    category: "Living Room",
    price: 8999,
    oldPrice: 10999,
    badge: "New",
    rating: 4.6,
    image: "https://images.unsplash.com/photo-1533090481720-856c6e3c1fdc?auto=format&fit=crop&w=800&q=85",
    description: "A minimal coffee table with a warm wood-inspired aesthetic for modern interiors."
  },
  {
    id: 4,
    name: "Royal King Bed",
    category: "Bedroom",
    price: 42999,
    oldPrice: 49999,
    badge: "Signature",
    rating: 4.9,
    image: "https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?auto=format&fit=crop&w=800&q=85",
    description: "Create a relaxing retreat with this elegant king-bed-inspired bedroom centrepiece."
  },
  {
    id: 5,
    name: "Minimal Dining Table",
    category: "Dining",
    price: 24999,
    oldPrice: 29999,
    badge: "Bestseller",
    rating: 4.8,
    image: "https://images.unsplash.com/photo-1617806118233-18e1de247200?auto=format&fit=crop&w=800&q=85",
    description: "A refined dining table designed for everyday meals, conversations, and memorable gatherings."
  },
  {
    id: 6,
    name: "Velvet Accent Chair",
    category: "Living Room",
    price: 9499,
    oldPrice: 11999,
    badge: "Popular",
    rating: 4.5,
    image: "https://images.unsplash.com/photo-1598300053653-0a7e6c7f7d14?auto=format&fit=crop&w=800&q=85",
    description: "An expressive accent chair that adds character and a sophisticated touch to any room."
  },
  {
    id: 7,
    name: "Modern Wardrobe",
    category: "Bedroom",
    price: 29999,
    oldPrice: 35999,
    badge: "Essential",
    rating: 4.7,
    image: "https://images.unsplash.com/photo-1595428774223-ef52624120d2?auto=format&fit=crop&w=800&q=85",
    description: "A contemporary storage solution inspired by clean lines and practical organisation."
  },
  {
    id: 8,
    name: "Premium Office Desk",
    category: "Office",
    price: 11999,
    oldPrice: 14999,
    badge: "New",
    rating: 4.6,
    image: "https://images.unsplash.com/photo-1497366754035-f200968a6e72?auto=format&fit=crop&w=800&q=85",
    description: "A clean, modern workspace desk designed to complement a productive home office."
  },
  {
    id: 9,
    name: "Cloud Comfort Sofa",
    category: "Living Room",
    price: 39999,
    oldPrice: 46999,
    badge: "Signature",
    rating: 4.9,
    image: "https://images.unsplash.com/photo-1550254478-ead40cc54513?auto=format&fit=crop&w=800&q=85",
    description: "A spacious, soft-looking sofa with a relaxed contemporary design."
  },
  {
    id: 10,
    name: "Oak Bookshelf",
    category: "Office",
    price: 7999,
    oldPrice: 9999,
    badge: "Essential",
    rating: 4.5,
    image: "https://images.unsplash.com/photo-1594620302200-9a762244a156?auto=format&fit=crop&w=800&q=85",
    description: "A versatile bookshelf for displaying books, personal treasures, and decorative objects."
  },
  {
    id: 11,
    name: "Designer Side Table",
    category: "Living Room",
    price: 4499,
    oldPrice: 5999,
    badge: "New",
    rating: 4.4,
    image: "https://images.unsplash.com/photo-1499933374294-4584851497cc?auto=format&fit=crop&w=800&q=85",
    description: "A compact side table that makes a stylish addition beside your sofa or favourite chair."
  },
  {
    id: 12,
    name: "Luxury Floor Lamp",
    category: "Living Room",
    price: 3999,
    oldPrice: 4999,
    badge: "Popular",
    rating: 4.6,
    image: "https://images.unsplash.com/photo-1507473885765-e6ed057f782c?auto=format&fit=crop&w=800&q=85",
    description: "A decorative floor lamp designed to create a warm and inviting atmosphere."
  }
];

// ==========================================
// DOM ELEMENTS
// ==========================================

const productGrid = document.getElementById("productGrid");
const emptyState = document.getElementById("emptyState");

const cartDrawer = document.getElementById("cartDrawer");
const wishlistDrawer = document.getElementById("wishlistDrawer");
const backdrop = document.getElementById("backdrop");

const cartItems = document.getElementById("cartItems");
const cartEmpty = document.getElementById("cartEmpty");
const cartFooter = document.getElementById("cartFooter");

const cartCount = document.getElementById("cartCount");
const wishlistCount = document.getElementById("wishlistCount");

const cartSubtotal = document.getElementById("cartSubtotal");
const drawerCount = document.getElementById("drawerCount");

const productModal = document.getElementById("productModal");
const orderModal = document.getElementById("orderModal");

const productModalContent =
  document.getElementById("productModalContent");

const orderSummary = document.getElementById("orderSummary");
const orderForm = document.getElementById("orderForm");

const searchPanel = document.getElementById("searchPanel");
const searchInput = document.getElementById("searchInput");
const sortSelect = document.getElementById("sortSelect");

// ==========================================
// LOCAL STORAGE
// ==========================================

function readStorage(key) {
  try {
    const value = JSON.parse(localStorage.getItem(key) || "[]");
    return Array.isArray(value) ? value : [];
  } catch (error) {
    return [];
  }
}

function saveStorage(key, value) {
  try {
    localStorage.setItem(key, JSON.stringify(value));
    return true;
  } catch (error) {
    showToast("Could not save changes in this browser.");
    return false;
  }
}

let cart = readStorage(STORAGE_KEYS.cart);
let wishlist = readStorage(STORAGE_KEYS.wishlist);

cart = cart
  .filter(item => Number.isInteger(item.id) && Number.isInteger(item.quantity) && item.quantity > 0 && products.some(p => p.id === item.id))
  .map(item => ({
    id: item.id,
    quantity: Math.min(item.quantity, 99)
  }));

wishlist = wishlist.filter(id =>
  Number.isInteger(id) && products.some(p => p.id === id)
);

function saveCart() {
  saveStorage(STORAGE_KEYS.cart, cart);
}

function saveWishlist() {
  saveStorage(STORAGE_KEYS.wishlist, wishlist);
}

// ==========================================
// HELPERS
// ==========================================

function formatPrice(price) {
  return new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0
  }).format(price);
}

function escapeHTML(value) {
  return String(value).replace(/[&<>"']/g, char => ({
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&#39;"
  })[char]);
}

function getProduct(id) {
  return products.find(product => product.id === id);
}

function showToast(message) {
  const toast = document.getElementById("toast");

  toast.textContent = message;
  toast.classList.add("active");

  clearTimeout(showToast.timer);

  showToast.timer = setTimeout(() => {
    toast.classList.remove("active");
  }, 2800);
}

function repairImage(image) {
  image.addEventListener("error", () => {
    image.onerror = null;

    image.src =
      "https://placehold.co/600x700/f1ebe2/38291f?text=Luxora+Living";
  }, { once: true });
}

// ==========================================
// PRODUCT RENDERING
// ==========================================

let activeCategory = "All";
let activeSearch = "";

function renderProducts() {
  let filteredProducts = [...products];

  if (activeCategory !== "All") {
    filteredProducts = filteredProducts.filter(product =>
      product.category === activeCategory
    );
  }

  if (activeSearch) {
    filteredProducts = filteredProducts.filter(product =>
      product.name.toLowerCase().includes(activeSearch.toLowerCase()) ||
      product.category.toLowerCase().includes(activeSearch.toLowerCase())
    );
  }

  const sort = sortSelect.value;

  if (sort === "low") {
    filteredProducts.sort((a, b) => a.price - b.price);
  } else if (sort === "high") {
    filteredProducts.sort((a, b) => b.price - a.price);
  } else if (sort === "name") {
    filteredProducts.sort((a, b) => a.name.localeCompare(b.name));
  }

  emptyState.hidden = filteredProducts.length > 0;

  productGrid.innerHTML = filteredProducts.map(product => {
    const isSaved = wishlist.includes(product.id);

    return `
      <article class="product-card">

        <div class="product-image-wrap">

          <img
            class="product-image"
            src="${escapeHTML(product.image)}"
            alt="${escapeHTML(product.name)}"
            loading="lazy"
          >

          <span class="product-badge">
            ${escapeHTML(product.badge)}
          </span>

          <button
            class="wishlist-btn ${isSaved ? "active" : ""}"
            data-action="wishlist"
            data-id="${product.id}"
            aria-label="${isSaved ? "Remove from" : "Add to"} wishlist"
            aria-pressed="${isSaved}"
          >
            <i data-lucide="heart"></i>
          </button>

          <button
            class="quick-view"
            data-action="quick-view"
            data-id="${product.id}"
          >
            QUICK VIEW
          </button>

        </div>

        <div class="product-info">

          <span class="product-category">
            ${escapeHTML(product.category)}
          </span>

          <div class="product-title-row">
            <h3 class="product-title">
              ${escapeHTML(product.name)}
            </h3>

            <div class="product-price">
              <del>${formatPrice(product.oldPrice)}</del>
              ${formatPrice(product.price)}
            </div>
          </div>

          <div class="product-rating">
            ★★★★★ <span>${product.rating} / 5 · Sample rating</span>
          </div>

          <button
            class="add-cart-btn"
            data-action="add"
            data-id="${product.id}"
          >
            ADD TO BAG +
          </button>

        </div>

      </article>
    `;
  }).join("");

  productGrid.querySelectorAll(".product-image").forEach(repairImage);

  if (window.lucide) {
    lucide.createIcons();
  }
}

// ==========================================
// PRODUCT FILTERS
// ==========================================

document.querySelectorAll(".filter-btn").forEach(button => {
  button.addEventListener("click", () => {
    activeCategory = button.dataset.filter;

    document.querySelectorAll(".filter-btn").forEach(btn => {
      btn.classList.toggle("active", btn === button);
    });

    renderProducts();
  });
});

sortSelect.addEventListener("change", renderProducts);

document.getElementById("searchToggle").addEventListener("click", () => {
  searchPanel.classList.toggle("active");

  if (searchPanel.classList.contains("active")) {
    searchInput.focus();
  }
});

document.getElementById("searchButton").addEventListener("click", () => {
  activeSearch = searchInput.value.trim();
  renderProducts();

  document.getElementById("shop").scrollIntoView({
    behavior: "smooth"
  });
});

searchInput.addEventListener("input", () => {
  activeSearch = searchInput.value.trim();
  renderProducts();
});

document.getElementById("resetFilters").addEventListener("click", () => {
  activeCategory = "All";
  activeSearch = "";
  searchInput.value = "";
  sortSelect.value = "featured";

  document.querySelectorAll(".filter-btn").forEach(button => {
    button.classList.toggle(
      "active",
      button.dataset.filter === "All"
    );
  });

  renderProducts();
});

// Category cards
document.querySelectorAll(".category-card").forEach(card => {
  card.addEventListener("click", () => {
    const category = card.dataset.category;

    activeCategory = category;
    activeSearch = "";
    searchInput.value = "";

    document.querySelectorAll(".filter-btn").forEach(button => {
      button.classList.toggle(
        "active",
        button.dataset.filter === category
      );
    });

    renderProducts();

    document.getElementById("shop").scrollIntoView({
      behavior: "smooth"
    });
  });
});

// ==========================================
// CART
// ==========================================

function addToCart(id) {
  const product = getProduct(id);

  if (!product) return;

  const existing = cart.find(item => item.id === id);

  if (existing) {
    if (existing.quantity >= 99) {
      showToast("Maximum quantity reached.");
      return;
    }

    existing.quantity++;
  } else {
    cart.push({
      id,
      quantity: 1
    });
  }

  saveCart();
  renderCart();

  showToast(`${product.name} added to your bag.`);
}

function changeQuantity(id, amount) {
  const item = cart.find(item => item.id === id);

  if (!item) return;

  item.quantity += amount;

  if (item.quantity <= 0) {
    cart = cart.filter(cartItem => cartItem.id !== id);
  } else if (item.quantity > 99) {
    item.quantity = 99;
  }

  saveCart();
  renderCart();
}

function removeFromCart(id) {
  cart = cart.filter(item => item.id !== id);

  saveCart();
  renderCart();

  showToast("Item removed from your bag.");
}

function getCartTotal() {
  return cart.reduce((total, item) => {
    const product = getProduct(item.id);

    return total + (product ? product.price * item.quantity : 0);
  }, 0);
}

function getCartQuantity() {
  return cart.reduce((total, item) => total + item.quantity, 0);
}

function renderCart() {
  cart = cart.filter(item => getProduct(item.id));

  const quantity = getCartQuantity();
  const total = getCartTotal();

  cartCount.textContent = quantity;
  drawerCount.textContent = `(${quantity})`;
  cartSubtotal.textContent = formatPrice(total);

  cartEmpty.style.display = cart.length ? "none" : "flex";
  cartFooter.style.display = cart.length ? "block" : "none";

  cartItems.innerHTML = cart.map(item => {
    const product = getProduct(item.id);

    if (!product) return "";

    return `
      <div class="cart-item">

        <img
          src="${escapeHTML(product.image)}"
          alt="${escapeHTML(product.name)}"
          loading="lazy"
        >

        <div>
          <h3>${escapeHTML(product.name)}</h3>

          <p class="item-price">
            ${formatPrice(product.price)}
          </p>

          <div class="quantity-control">

            <button
              data-cart-action="decrease"
              data-id="${product.id}"
              aria-label="Decrease quantity"
            >−</button>

            <span>${item.quantity}</span>

            <button
              data-cart-action="increase"
              data-id="${product.id}"
              aria-label="Increase quantity"
            >+</button>

          </div>

          <button
            class="remove-item"
            data-cart-action="remove"
            data-id="${product.id}"
          >
            Remove
          </button>
        </div>

        <strong class="item-price">
          ${formatPrice(product.price * item.quantity)}
        </strong>

      </div>
    `;
  }).join("");

  cartItems.querySelectorAll("img").forEach(repairImage);
}

// ==========================================
// WISHLIST
// ==========================================

function toggleWishlist(id) {
  const product = getProduct(id);

  if (!product) return;

  if (wishlist.includes(id)) {
    wishlist = wishlist.filter(itemId => itemId !== id);
    showToast("Removed from wishlist.");
  } else {
    wishlist.push(id);
    showToast("Added to your wishlist.");
  }

  saveWishlist();
  renderProducts();
  renderWishlist();
}

function renderWishlist() {
  wishlistCount.textContent = wishlist.length;

  const wishlistItems = document.getElementById("wishlistItems");

  if (!wishlist.length) {
    wishlistItems.innerHTML = `
      <div class="wishlist-empty">
        Your wishlist is empty.<br>
        Save your favourite furniture to find it here.
      </div>
    `;

    return;
  }

  wishlistItems.innerHTML = wishlist.map(id => {
    const product = getProduct(id);

    if (!product) return "";

    return `
      <div class="wishlist-product">

        <img
          src="${escapeHTML(product.image)}"
          alt="${escapeHTML(product.name)}"
          loading="lazy"
        >

        <div>
          <h3>${escapeHTML(product.name)}</h3>
          <p>${formatPrice(product.price)}</p>

          <button data-wishlist-action="add" data-id="${id}">
            Add to Cart
          </button>

          <button data-wishlist-action="remove" data-id="${id}">
            Remove
          </button>
        </div>

      </div>
    `;
  }).join("");

  wishlistItems.querySelectorAll("img").forEach(repairImage);
}

// ==========================================
// CART AND WISHLIST EVENTS
// ==========================================

productGrid.addEventListener("click", event => {
  const button = event.target.closest("[data-action]");

  if (!button) return;

  const id = Number(button.dataset.id);
  const action = button.dataset.action;

  if (action === "add") {
    addToCart(id);
  } else if (action === "wishlist") {
    toggleWishlist(id);
  } else if (action === "quick-view") {
    openProductModal(id);
  }
});

cartItems.addEventListener("click", event => {
  const button = event.target.closest("[data-cart-action]");

  if (!button) return;

  const id = Number(button.dataset.id);
  const action = button.dataset.cartAction;

  if (action === "increase") {
    changeQuantity(id, 1);
  } else if (action === "decrease") {
    changeQuantity(id, -1);
  } else if (action === "remove") {
    removeFromCart(id);
  }
});

document.getElementById("wishlistItems").addEventListener("click", event => {
  const button = event.target.closest("[data-wishlist-action]");

  if (!button) return;

  const id = Number(button.dataset.id);

  if (button.dataset.wishlistAction === "add") {
    addToCart(id);
  } else {
    toggleWishlist(id);
  }
});

// ==========================================
// DRAWERS
// ==========================================

function openDrawer(drawer) {
  closeModals();

  cartDrawer.classList.remove("active");
  wishlistDrawer.classList.remove("active");

  drawer.classList.add("active");
  backdrop.classList.add("active");

  document.body.classList.add("no-scroll");
}

function closeDrawers() {
  cartDrawer.classList.remove("active");
  wishlistDrawer.classList.remove("active");
  backdrop.classList.remove("active");

  if (!document.querySelector(".modal.active")) {
    document.body.classList.remove("no-scroll");
  }
}

document.getElementById("cartToggle").addEventListener("click", () => {
  openDrawer(cartDrawer);
});

document.getElementById("wishlistToggle").addEventListener("click", () => {
  openDrawer(wishlistDrawer);
});

document.getElementById("closeCart").addEventListener("click", closeDrawers);

document.getElementById("closeWishlist").addEventListener("click", closeDrawers);

document.getElementById("continueShopping").addEventListener("click", () => {
  closeDrawers();

  document.getElementById("shop").scrollIntoView({
    behavior: "smooth"
  });
});

backdrop.addEventListener("click", closeDrawers);

// ==========================================
// PRODUCT QUICK VIEW
// ==========================================

function openProductModal(id) {
  const product = getProduct(id);

  if (!product) return;

  closeDrawers();

  productModalContent.innerHTML = `
    <div class="product-modal-layout">

      <img
        src="${escapeHTML(product.image)}"
        alt="${escapeHTML(product.name)}"
      >

      <div>

        <span class="eyebrow">
          ${escapeHTML(product.category)}
        </span>

        <h2>${escapeHTML(product.name)}</h2>

        <div class="modal-price">
          ${formatPrice(product.price)}
          <del>${formatPrice(product.oldPrice)}</del>
        </div>

        <p>${escapeHTML(product.description)}</p>

        <p>★ ${product.rating} / 5 · Sample rating</p>

        <button
          class="btn btn-dark"
          data-modal-action="add"
          data-id="${product.id}"
        >
          Add to Cart
        </button>

        <button
          class="btn btn-dark"
          data-modal-action="buy"
          data-id="${product.id}"
        >
          Buy Now
        </button>

      </div>

    </div>
  `;

  const image = productModalContent.querySelector("img");

  repairImage(image);
  openModal(productModal);
}

productModalContent.addEventListener("click", event => {
  const button = event.target.closest("[data-modal-action]");

  if (!button) return;

  const id = Number(button.dataset.id);
  const action = button.dataset.modalAction;

  if (action === "add") {
    addToCart(id);
    closeModals();
  } else if (action === "buy") {
    closeModals();
    openOrderModal([{ id, quantity: 1 }]);
  }
});

// ==========================================
// MODAL HELPERS
// ==========================================

function openModal(modal) {
  closeDrawers();

  modal.classList.add("active");
  document.body.classList.add("no-scroll");
}

function closeModals() {
  document.querySelectorAll(".modal.active").forEach(modal => {
    modal.classList.remove("active");
  });

  if (
    !cartDrawer.classList.contains("active") &&
    !wishlistDrawer.classList.contains("active")
  ) {
    document.body.classList.remove("no-scroll");
  }
}

document.querySelectorAll("[data-close-modal]").forEach(button => {
  button.addEventListener("click", closeModals);
});

document.querySelectorAll(".modal").forEach(modal => {
  modal.addEventListener("click", event => {
    if (event.target === modal) {
      closeModals();
    }
  });
});

document.addEventListener("keydown", event => {
  if (event.key === "Escape") {
    closeModals();
    closeDrawers();
  }
});

// ==========================================
// CHECKOUT AND ORDER FORM
// ==========================================

let pendingOrder = [];

function openOrderModal(items) {
  const validItems = items
    .map(item => ({
      id: item.id,
      quantity: item.quantity
    }))
    .filter(item => getProduct(item.id) && item.quantity > 0);

  if (!validItems.length) {
    showToast("Your order has no valid products.");
    return;
  }

  pendingOrder = validItems;

  const total = pendingOrder.reduce((sum, item) => {
    const product = getProduct(item.id);
    return sum + product.price * item.quantity;
  }, 0);

  orderSummary.innerHTML = `
    <strong>Order Summary</strong><br>

    ${pendingOrder.map(item => {
      const product = getProduct(item.id);

      return `
        ${escapeHTML(product.name)}
        × ${item.quantity}
        — ${formatPrice(product.price * item.quantity)}
      `;
    }).join("<br>")}

    <br><br>
    <strong>Subtotal: ${formatPrice(total)}</strong>
    <br>
    <small>Final delivery charges will be confirmed by the seller.</small>
  `;

  orderForm.reset();
  openModal(orderModal);
}

document.getElementById("checkoutButton").addEventListener("click", () => {
  if (!cart.length) {
    showToast("Your cart is empty.");
    return;
  }

  openOrderModal(cart);
});

// ==========================================
// WHATSAPP MESSAGE GENERATOR
// ==========================================

function openWhatsApp(message) {
  // This must be the business's real WhatsApp number,
  // including the country code and without the + sign.
  const number = WHATSAPP_NUMBER.replace(/\D/g, "");

  if (!/^\d{10,15}$/.test(number) || number === "91XXXXXXXXXX") {
    showToast("Please configure your real business WhatsApp number in script.js.");
    return false;
  }

  const url =
    `https://wa.me/${number}?text=${encodeURIComponent(message)}`;

  const newWindow = window.open(url, "_blank", "noopener,noreferrer");

  if (!newWindow) {
    showToast("WhatsApp could not open. Please allow pop-ups and try again.");
    return false;
  }

  return true;
}

// ==========================================
// SUBMIT ORDER
// ==========================================

orderForm.addEventListener("submit", event => {
  event.preventDefault();

  if (!orderForm.reportValidity()) {
    return;
  }

  const formData = new FormData(orderForm);

  const customer = {
    name: String(formData.get("name") || "").trim(),
    phone: String(formData.get("phone") || "").trim(),
    address: String(formData.get("address") || "").trim(),
    city: String(formData.get("city") || "").trim(),
    pincode: String(formData.get("pincode") || "").trim(),
    payment: String(formData.get("payment") || ""),
    color: String(formData.get("color") || "As shown"),
    notes: String(formData.get("notes") || "").trim()
  };

  if (
    !customer.name ||
    !customer.phone ||
    !customer.address ||
    !customer.city ||
    !/^\d{6}$/.test(customer.pincode)
  ) {
    showToast("Please check your customer details.");
    return;
  }

  const items = pendingOrder
    .map(item => ({
      id: item.id,
      quantity: item.quantity
    }))
    .filter(item => getProduct(item.id));

  if (!items.length) {
    showToast("No valid products in this order.");
    return;
  }

  const subtotal = items.reduce((sum, item) => {
    return sum + getProduct(item.id).price * item.quantity;
  }, 0);

  const itemLines = items.map(item => {
    const product = getProduct(item.id);

    return [
      `Product: ${product.name}`,
      `Quantity: ${item.quantity}`,
      `Unit price: ${formatPrice(product.price)}`,
      `Item total: ${formatPrice(product.price * item.quantity)}`
    ].join("\n");
  }).join("\n\n");

  const message = [
    "Hello LUXORA LIVING!",
    "",
    "I would like to place a furniture order request.",
    "",
    itemLines,
    "",
    `Subtotal: ${formatPrice(subtotal)}`,
    "Delivery charges: Please confirm",
    "",
    "CUSTOMER DETAILS",
    `Name: ${customer.name}`,
    `Phone: ${customer.phone}`,
    `Address: ${customer.address}`,
    `City: ${customer.city}`,
    `PIN Code: ${customer.pincode}`,
    `Preferred color: ${customer.color}`,
    `Payment preference: ${customer.payment}`,
    `Special instructions: ${customer.notes || "None"}`,
    "",
    "Please confirm product availability, final price, delivery charges, and payment options.",
    "",
    "Thank you!"
  ].join("\n");

  const opened = openWhatsApp(message);

  if (opened) {
    closeModals();

    showToast(
      "WhatsApp opened. Send the message there to submit your order request."
    );
  }
});

// ==========================================
// WHATSAPP CONTACT / BOOKING ENQUIRY
// ==========================================

function openGeneralEnquiry() {
  const message = [
    "Hello LUXORA LIVING!",
    "",
    "I would like to enquire about your furniture collection.",
    "",
    "Please share details about product availability, prices, and booking options.",
    "",
    "Thank you!"
  ].join("\n");

  openWhatsApp(message);
}

document.getElementById("contactWhatsApp").addEventListener(
  "click",
  openGeneralEnquiry
);

document.getElementById("floatingWhatsApp").addEventListener(
  "click",
  openGeneralEnquiry
);

// ==========================================
// MOBILE NAVIGATION
// ==========================================

const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");

menuToggle.addEventListener("click", () => {
  const isOpen = navLinks.classList.toggle("active");

  menuToggle.innerHTML = isOpen
    ? '<i data-lucide="x"></i>'
    : '<i data-lucide="menu"></i>';

  menuToggle.setAttribute("aria-expanded", String(isOpen));

  if (window.lucide) {
    lucide.createIcons();
  }
});

navLinks.querySelectorAll("a").forEach(link => {
  link.addEventListener("click", () => {
    navLinks.classList.remove("active");
    menuToggle.setAttribute("aria-expanded", "false");
    menuToggle.innerHTML = '<i data-lucide="menu"></i>';

    if (window.lucide) {
      lucide.createIcons();
    }
  });
});

// ==========================================
// INITIALIZE WEBSITE
// ==========================================

saveCart();
saveWishlist();

renderProducts();
renderCart();
renderWishlist();

if (window.lucide) {
  lucide.createIcons();
}

console.log("LUXORA LIVING website initialized successfully.");