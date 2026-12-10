// إخفاء شاشة الترحيب بسلاسة
function closeSplash() {
  const splash = document.getElementById("welcomeSplash");
  if (splash) splash.classList.add("hide");
}

const RESTAURANT_WHATSAPP = "967778363810";
const DEVELOPER_WHATSAPP = "967778363810";
const MIN_CHIPS_PRICE = 500;

// قائمة الأصناف بنفس الأسماء والأسعار الأصلية
const products = [
  { id: 1, name: "تشكن فرايز", price: 2200, category: "وجبات", emoji: "🍗", desc: "وجبة بطعم مميز" },
  { id: 2, name: "فلافل ملكي", price: 1000, category: "فلافل", emoji: "🧆", desc: "فلافل شهية ومقرمشة" },
  { id: 3, name: "فلافل عادي", price: 500, category: "فلافل", emoji: "🥙", desc: "وجبة فلافل لذيذة" },
  { id: 4, name: "زنجر دبل", price: 1700, category: "وجبات", emoji: "🍔", desc: "زنجر دبل بطعم غني" },
  { id: 5, name: "زنجر", price: 1300, category: "وجبات", emoji: "🍔", desc: "وجبة زنجر لذيذة" },
  { id: 6, name: "شاورما صاروخ", price: 1000, category: "شاورما", emoji: "🌯", desc: "شاورما بحجم صاروخ" },
  { id: 7, name: "شاورما كبير صاروخ", price: 1500, category: "شاورما", emoji: "🌯", desc: "شاورما حجم كبير ومميز" },
  { id: 8, name: "شاورما عادي", price: 500, category: "شاورما", emoji: "🌮", desc: "شاورما شهية" },
  { id: 17, name: "شاورما صحن", price: 2300, category: "شاورما", emoji: "🍽️", desc: "صحن شاورما متكامل وشهي" },
  { id: 18, name: "شاورما نص صحن", price: 1200, category: "شاورما", emoji: "🥙", desc: "نص صحن شاورما لذيذ" },
  { id: 9, name: "طعمية", price: 300, category: "فلافل", emoji: "🧆", desc: "طعمية طازجة" },
  { id: 10, name: "عصير مشكل", price: 1000, category: "عصائر", emoji: "🍹", desc: "مزيج منعش من الفواكه" },
  { id: 11, name: "توت عصير", price: 800, category: "عصائر", emoji: "🧃", desc: "عصير توت منعش ولذيذ" },
  { id: 12, name: "سانكويك", price: 500, category: "عصائر", emoji: "🥤", desc: "مشروب بارد" },
  { id: 13, name: "مانجو طبيعي", price: 500, category: "عصائر", emoji: "🥭", desc: "نكهة مانجو منعشة" },
  { id: 14, name: "عصير ليمون", price: 500, category: "عصائر", emoji: "🍋", desc: "عصير ليمون منعش" },
  { id: 15, name: "فينتو", price: 500, category: "عصائر", emoji: "🥤", desc: "مشروب بارد" },
  { id: 16, name: "شبس حسب الطلب", price: null, customPrice: true, minPrice: MIN_CHIPS_PRICE, category: "أخرى", emoji: "🍟", desc: "أقل سعر 500 ريال — اكتب السعر المطلوب وأضفه للسلة" }
];

// علب المكونات والصوصات الست بمقياس: بدون / طرح شوي / طرح جَم
const sauceIngredients = [
  {
    id: "hot_sauce",
    name: "الشطة",
    sub: "شطة حارة",
    emoji: "🌶️",
    color: "#ff453a",
    topColor: "#ff8078",
    glow: "rgba(255, 69, 58, 0.28)"
  },
  {
    id: "mayo",
    name: "المايونيز",
    sub: "مايونيز كريمي",
    emoji: "🥣",
    color: "#f5ebd0",
    topColor: "#fffdf5",
    glow: "rgba(245, 235, 208, 0.25)"
  },
  {
    id: "ketchup",
    name: "الكاتشب",
    sub: "كاتشب طماطم",
    emoji: "🍅",
    color: "#e02424",
    topColor: "#ff6666",
    glow: "rgba(224, 36, 36, 0.28)"
  },
  {
    id: "yellow_mix",
    name: "الخليط الأصفر",
    sub: "خلطة ذهبية مميزة",
    emoji: "💛",
    color: "#ffc247",
    topColor: "#ffe296",
    glow: "rgba(255, 194, 71, 0.32)"
  },
  {
    id: "green_mix",
    name: "الخليط الأخضر",
    sub: "خلطة خضراء طازجة",
    emoji: "🌿",
    color: "#22c55e",
    topColor: "#6ee79c",
    glow: "rgba(34, 197, 94, 0.30)"
  },
  {
    id: "red_pepper",
    name: "الأحمر (بسباس أحمر)",
    sub: "المكون الأحمر الخاص",
    emoji: "🔥",
    color: "#b91c1c",
    topColor: "#ef4444",
    glow: "rgba(185, 28, 28, 0.32)"
  }
];

const SAUCE_LEVEL_LABELS = {
  none: "بدون",
  light: "طرح شوي",
  plenty: "طرح جَم"
};

let sauceLevels = {
  hot_sauce: "none",
  mayo: "none",
  ketchup: "none",
  yellow_mix: "none",
  green_mix: "none",
  red_pepper: "none"
};

let cart = [];
let currentCategory = "فلافل";
let orderType = "delivery";

function setOrderType(type) {
  orderType = type;
  const btnDelivery = document.getElementById("btnDelivery");
  const btnPickup = document.getElementById("btnPickup");
  const areaGroup = document.getElementById("areaGroup");
  const addressGroup = document.getElementById("addressGroup");
  const deliveryFeeText = document.getElementById("deliveryFeeText");

  if (type === "delivery") {
    btnDelivery.classList.add("active");
    btnPickup.classList.remove("active");
    areaGroup.style.display = "block";
    addressGroup.style.display = "block";
    document.getElementById("address").required = true;
    deliveryFeeText.textContent = "تُحدد عبر واتساب";
  } else {
    btnPickup.classList.add("active");
    btnDelivery.classList.remove("active");
    areaGroup.style.display = "none";
    addressGroup.style.display = "none";
    document.getElementById("address").required = false;
    deliveryFeeText.textContent = "استلام من المحل (0 ريال)";
  }
  updateTotals();
}

function money(amount) {
  return Number(amount).toLocaleString("en-US") + " ريال";
}

function showToast(message) {
  const toast = document.getElementById("toast");
  toast.textContent = message;
  toast.classList.add("show");
  clearTimeout(showToast.timer);
  showToast.timer = setTimeout(() => {
    toast.classList.remove("show");
  }, 2800);
}

function bumpCartButton() {
  const btn = document.getElementById("cartTopBtn");
  if (!btn) return;
  btn.classList.remove("bump");
  void btn.offsetWidth;
  btn.classList.add("bump");
}

// تحويل الأرقام العربية/الفارسية إلى إنجليزية وتنظيف أي رموز غير رقمية
function normalizeDigits(value) {
  const arabicNums = "٠١٢٣٤٥٦٧٨٩";
  const persianNums = "۰۱۲۳۴۵۶۷۸۹";
  return String(value)
    .replace(/[٠-٩]/g, d => arabicNums.indexOf(d))
    .replace(/[۰-۹]/g, d => persianNums.indexOf(d))
    .replace(/[^0-9]/g, "");
}

function handleCustomPriceInput(input) {
  input.value = normalizeDigits(input.value);
}

function renderProducts() {
  const container = document.getElementById("products");
  const existingCustomInput = document.getElementById("customPrice-16");
  const preservedCustomVal = existingCustomInput ? existingCustomInput.value : "";

  const visible = products.filter(product => product.category === currentCategory);

  container.innerHTML = visible.map(product => {
    if (product.customPrice) {
      return `
        <article class="product">
          <div class="art">
            <div class="art-orb-3d"><span>${product.emoji}</span></div>
            <span class="tag">من 500 ريال</span>
          </div>
          <div class="info">
            <h3>${product.name}</h3>
            <p>${product.desc}</p>
            <div class="custom-price-row">
              <div class="custom-price-input-wrap">
                <input
                  type="tel"
                  inputmode="numeric"
                  pattern="[0-9]*"
                  min="${MIN_CHIPS_PRICE}"
                  id="customPrice-${product.id}"
                  class="custom-price-input"
                  placeholder="500+"
                  value="${preservedCustomVal}"
                  oninput="handleCustomPriceInput(this)"
                  aria-label="أدخل السعر المطلوب للشبس (أقل سعر 500 ريال)"
                >
                <span class="currency-suffix">ريال</span>
              </div>
              <button class="add-btn" type="button" onclick="addCustomPriceToCart(${product.id})">+ أضف</button>
            </div>
          </div>
        </article>
      `;
    }

    const cartKey = "prod_" + product.id;
    const inCartItem = cart.find(item => item.cartKey === cartKey);
    const qty = inCartItem ? inCartItem.quantity : 0;

    return `
      <article class="product ${qty > 0 ? "in-cart" : ""}">
        <div class="art">
          <div class="art-orb-3d"><span>${product.emoji}</span></div>
          ${product.id === 2 ? '<span class="tag">الأكثر طلبًا</span>' : ""}
          ${qty > 0 ? `<span class="in-cart-badge">في السلة: ${qty}</span>` : ""}
        </div>
        <div class="info">
          <h3>${product.name}</h3>
          <p>${product.desc}</p>
          <div class="product-bottom">
            <span class="price">${money(product.price)}</span>
            ${qty > 0 ? `
              <div class="inline-qty-bar" aria-label="تعديل كمية ${product.name}">
                <button class="inline-qty-btn minus" type="button" onclick="changeQuantity('${cartKey}', -1)" aria-label="إنقاص">−</button>
                <span class="inline-qty-val">${qty}</span>
                <button class="inline-qty-btn" type="button" onclick="changeQuantity('${cartKey}', 1)" aria-label="زيادة">+</button>
              </div>
            ` : `
              <button class="add-btn" type="button" onclick="addToCart(${product.id})">+ أضف</button>
            `}
          </div>
        </div>
      </article>
    `;
  }).join("");

  attach3DTiltToCards();
}

function filterProducts(category, button) {
  currentCategory = category;
  document.querySelectorAll(".category-btn").forEach(btn => {
    btn.classList.remove("active");
  });
  button.classList.add("active");
  renderProducts();
}

function addToCart(id) {
  const product = products.find(item => item.id === id);
  if (!product || product.price === null) return;

  const existing = cart.find(item => item.cartKey === "prod_" + id);
  if (existing) {
    existing.quantity++;
  } else {
    cart.push({
      ...product,
      cartKey: "prod_" + id,
      quantity: 1
    });
  }

  renderCart();
  renderProducts();
  bumpCartButton();
  showToast("تمت إضافة " + product.name + " إلى السلة");
}

function addCustomPriceToCart(id) {
  const product = products.find(item => item.id === id);
  if (!product) return;

  const input = document.getElementById("customPrice-" + id);
  const cleanValue = normalizeDigits(input ? input.value : "");
  const enteredPrice = parseInt(cleanValue, 10);

  if (!enteredPrice || enteredPrice < MIN_CHIPS_PRICE) {
    showToast(`أقل سعر للشبس ${MIN_CHIPS_PRICE} ريال. يرجى كتابة سعر يبدأ من 500 ريال.`);
    if (input) input.focus();
    return;
  }

  const cartKey = `custom_${id}_${enteredPrice}`;
  const existing = cart.find(item => item.cartKey === cartKey);

  if (existing) {
    existing.quantity++;
  } else {
    cart.push({
      id: product.id,
      cartKey: cartKey,
      name: `شبس (بقيمة ${Number(enteredPrice).toLocaleString("en-US")} ريال)`,
      price: enteredPrice,
      emoji: product.emoji,
      quantity: 1
    });
  }

  input.value = "";
  renderCart();
  renderProducts();
  bumpCartButton();
  showToast(`تمت إضافة شبس بقيمة ${money(enteredPrice)} إلى السلة`);
}

function changeQuantity(cartKey, change) {
  const item = cart.find(product => product.cartKey === cartKey);
  if (!item) return;

  item.quantity += change;
  if (item.quantity <= 0) {
    cart = cart.filter(product => product.cartKey !== cartKey);
  }
  renderCart();
  renderProducts();
}

function removeFromCart(cartKey) {
  cart = cart.filter(product => product.cartKey !== cartKey);
  renderCart();
  renderProducts();
}

function getSubtotal() {
  return cart.reduce((sum, item) => sum + item.price * item.quantity, 0);
}

// --- بناء وتحديث علب المكونات الست ثلاثية الأبعاد ---
function buildCupSvg(sauce) {
  const clipId = `cupClip-${sauce.id}`;
  const gradId = `cupGrad-${sauce.id}`;
  const glassId = `cupGlass-${sauce.id}`;
  return `
    <svg class="cup-svg" viewBox="0 0 120 130" aria-hidden="true">
      <defs>
        <clipPath id="${clipId}">
          <path d="M27 36 L93 36 L83 112 C82.4 116 79 118 75 118 L45 118 C41 118 37.6 116 37 112 Z" />
        </clipPath>
        <linearGradient id="${gradId}" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stop-color="${sauce.topColor}" />
          <stop offset="55%" stop-color="${sauce.color}" />
          <stop offset="100%" stop-color="${sauce.color}" stop-opacity="0.88" />
        </linearGradient>
        <linearGradient id="${glassId}" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stop-color="#ffffff" stop-opacity="0.24" />
          <stop offset="28%" stop-color="#ffffff" stop-opacity="0.06" />
          <stop offset="72%" stop-color="#ffffff" stop-opacity="0.03" />
          <stop offset="100%" stop-color="#ffffff" stop-opacity="0.18" />
        </linearGradient>
      </defs>

      <!-- جسم العلبة الخلفي -->
      <path d="M26 35 L94 35 L83.5 112.5 C82.8 117 79 119 75 119 L45 119 C41 119 37.2 117 36.5 112.5 Z"
            fill="#131712" fill-opacity="0.85" stroke="rgba(255,255,255,0.22)" stroke-width="1.6" />

      <!-- سائل الصوص المتحرك داخل العلبة حسب الكمية -->
      <g clip-path="url(#${clipId})">
        <g class="cup-liquid-group">
          <rect x="20" y="34" width="80" height="88" fill="url(#${gradId})" />
          <ellipse cx="60" cy="34" rx="35" ry="6.5" fill="${sauce.topColor}" opacity="0.95" />
          <ellipse cx="52" cy="33" rx="16" ry="2.6" fill="#ffffff" opacity="0.32" />
        </g>
      </g>

      <!-- طبقة لمعان الزجاج ثلاثية الأبعاد وعلامات القياس -->
      <path d="M27 36 L93 36 L83 112 C82.4 116 79 118 75 118 L45 118 C41 118 37.6 116 37 112 Z"
            fill="url(#${glassId})" />
      <path d="M35 44 L42 108" stroke="#ffffff" stroke-opacity="0.35" stroke-width="2.5" stroke-linecap="round" />
      <line x1="76" y1="77" x2="84" y2="77" stroke="#ffffff" stroke-opacity="0.35" stroke-width="1.4" stroke-linecap="round" />
      <line x1="78" y1="53" x2="86" y2="53" stroke="#ffc247" stroke-opacity="0.55" stroke-width="1.4" stroke-linecap="round" />

      <!-- حافة العلبة العلوية -->
      <ellipse cx="60" cy="35.5" rx="35" ry="5.5" fill="none" stroke="rgba(255,255,255,0.34)" stroke-width="1.5" />

      <!-- غطاء العلبة الاحترافي المتحرك -->
      <g class="cup-lid-group">
        <ellipse cx="60" cy="27.5" rx="37" ry="6" fill="#232920" stroke="#ffc247" stroke-opacity="0.55" stroke-width="1.5" />
        <ellipse cx="60" cy="24.5" rx="33" ry="4.6" fill="#2e362a" stroke="rgba(255,255,255,0.22)" stroke-width="1.2" />
        <ellipse cx="60" cy="23.5" rx="14" ry="2" fill="${sauce.color}" opacity="0.9" />
      </g>
    </svg>
  `;
}

function renderSauceCups() {
  const grid = document.getElementById("sauceCupsGrid");
  if (!grid) return;

  grid.innerHTML = sauceIngredients.map(sauce => {
    const level = sauceLevels[sauce.id] || "none";
    const levelLabel = SAUCE_LEVEL_LABELS[level];
    return `
      <article
        class="sauce-cup-card"
        id="sauceCard-${sauce.id}"
        data-level="${level}"
        style="--sauce-color: ${sauce.color}; --sauce-glow: ${sauce.glow};"
      >
        <div class="sauce-card-top">
          <span class="sauce-emoji-tag">${sauce.emoji}</span>
          <span class="sauce-level-badge" id="sauceBadge-${sauce.id}">${levelLabel}</span>
        </div>

        <div class="sauce-svg-stage">
          <div class="sauce-cup-floor-glow"></div>
          ${buildCupSvg(sauce)}
        </div>

        <h3 class="sauce-cup-title">${sauce.name}</h3>
        <p class="sauce-cup-sub">${sauce.sub}</p>

        <div class="sauce-gauge" role="group" aria-label="كمية ${sauce.name}">
          <button
            type="button"
            class="gauge-btn ${level === "none" ? "active" : ""}"
            data-choice="none"
            onclick="setSauceLevel('${sauce.id}', 'none')"
          >بدون</button>
          <button
            type="button"
            class="gauge-btn ${level === "light" ? "active" : ""}"
            data-choice="light"
            onclick="setSauceLevel('${sauce.id}', 'light')"
          >طرح شوي</button>
          <button
            type="button"
            class="gauge-btn ${level === "plenty" ? "active" : ""}"
            data-choice="plenty"
            onclick="setSauceLevel('${sauce.id}', 'plenty')"
          >طرح جَم</button>
        </div>
      </article>
    `;
  }).join("");

  updateSauceSummaries();
}

function syncSauceCardDom(sauceId) {
  const level = sauceLevels[sauceId] || "none";
  const card = document.getElementById(`sauceCard-${sauceId}`);
  const badge = document.getElementById(`sauceBadge-${sauceId}`);
  if (!card) return;

  card.setAttribute("data-level", level);
  if (badge) badge.textContent = SAUCE_LEVEL_LABELS[level];

  card.querySelectorAll(".gauge-btn").forEach(btn => {
    btn.classList.toggle("active", btn.getAttribute("data-choice") === level);
  });
}

function setSauceLevel(sauceId, level) {
  if (!SAUCE_LEVEL_LABELS[level]) return;
  sauceLevels[sauceId] = level;
  syncSauceCardDom(sauceId);
  updateSauceSummaries();
}

function applySaucePreset(preset) {
  const presets = {
    royal: { hot_sauce: "light", mayo: "light", ketchup: "light", yellow_mix: "plenty", green_mix: "plenty", red_pepper: "light" },
    spicy: { hot_sauce: "plenty", mayo: "light", ketchup: "none", yellow_mix: "light", green_mix: "plenty", red_pepper: "plenty" },
    allLight: { hot_sauce: "light", mayo: "light", ketchup: "light", yellow_mix: "light", green_mix: "light", red_pepper: "light" },
    allPlenty: { hot_sauce: "plenty", mayo: "plenty", ketchup: "plenty", yellow_mix: "plenty", green_mix: "plenty", red_pepper: "plenty" },
    none: { hot_sauce: "none", mayo: "none", ketchup: "none", yellow_mix: "none", green_mix: "none", red_pepper: "none" }
  };

  const chosen = presets[preset];
  if (!chosen) return;

  sauceLevels = { ...chosen };
  sauceIngredients.forEach(s => syncSauceCardDom(s.id));
  updateSauceSummaries();

  const messages = {
    royal: "تم ضبط الخلطة الملكية لعلب المكونات",
    spicy: "تم ضبط خلطة عشاق الحار",
    allLight: "تم ضبط جميع العلب على: طرح شوي",
    allPlenty: "تم ضبط جميع العلب على: طرح جَم",
    none: "تم تصفير جميع علب المكونات"
  };
  showToast(messages[preset]);
}

function getActiveSauces() {
  return sauceIngredients
    .filter(s => sauceLevels[s.id] && sauceLevels[s.id] !== "none")
    .map(s => ({
      ...s,
      level: sauceLevels[s.id],
      levelLabel: SAUCE_LEVEL_LABELS[sauceLevels[s.id]]
    }));
}

function updateSauceSummaries() {
  const active = getActiveSauces();
  const liveBar = document.getElementById("sauceLiveSummary");
  const cartPills = document.getElementById("cartSaucesPills");

  if (liveBar) {
    if (active.length === 0) {
      liveBar.innerHTML = "💡 اختر كمية أي مكون من العلب أعلاه ليتم إضافته تلقائياً مع طلبك.";
    } else {
      const text = active.map(s => `<strong>${s.name}:</strong> ${s.levelLabel}`).join(" • ");
      liveBar.innerHTML = `✅ المحدد حالياً (${active.length}): ${text}`;
    }
  }

  if (cartPills) {
    if (active.length === 0) {
      cartPills.innerHTML = `<span class="cart-sauce-empty">لم يتم تحديد علب مكونات بعد (اختياري)</span>`;
    } else {
      cartPills.innerHTML = active.map(s => `
        <span class="cart-sauce-pill">
          <span class="cart-sauce-dot" style="background: ${s.color};"></span>
          <span>${s.name}: ${s.levelLabel}</span>
        </span>
      `).join("");
    }
  }
}

function renderCart() {
  const container = document.getElementById("cartItems");
  const count = cart.reduce((sum, item) => sum + item.quantity, 0);

  document.getElementById("cartCount").textContent = count;

  if (cart.length === 0) {
    container.innerHTML = `
      <div class="empty">
        🛍️<br>سلتك فارغة حاليًا<br>
        اختر وجباتك من القائمة أولًا.
      </div>`;
  } else {
    container.innerHTML = cart.map(item => `
      <div class="cart-item">
        <div>
          <div class="item-name">${item.emoji} ${item.name}</div>
          <small>${money(item.price)} للواحد</small>
          <div class="quantity">
            <button type="button" onclick="changeQuantity('${item.cartKey}', -1)">−</button>
            <strong>${item.quantity}</strong>
            <button type="button" onclick="changeQuantity('${item.cartKey}', 1)">+</button>
          </div>
          <button class="remove-btn" type="button" onclick="removeFromCart('${item.cartKey}')">حذف الصنف</button>
        </div>
        <strong class="price">
          ${money(item.price * item.quantity)}
        </strong>
      </div>
    `).join("");
  }

  updateSauceSummaries();
  updateTotals();
}

function updateTotals() {
  const subtotal = getSubtotal();
  document.getElementById("subtotal").textContent = money(subtotal);
  document.getElementById("total").textContent = money(subtotal);
}

function goToCart() {
  document.getElementById("order").scrollIntoView({ behavior: "smooth" });
}

// --- تفعيل التفاعل ثلاثي الأبعاد بالماوس على الشاشات الكبيرة ---
function attachTiltHandler(el, maxDeg) {
  if (!el || el.dataset.tiltBound === "1") return;
  el.dataset.tiltBound = "1";

  el.addEventListener("mousemove", (e) => {
    const rect = el.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width;
    const y = (e.clientY - rect.top) / rect.height;
    const ry = ((x - 0.5) * 2 * maxDeg).toFixed(2) + "deg";
    const rx = ((0.5 - y) * 2 * maxDeg).toFixed(2) + "deg";
    el.style.setProperty("--rx", rx);
    el.style.setProperty("--ry", ry);
    el.style.setProperty("--mx", (x * 100).toFixed(1) + "%");
    el.style.setProperty("--my", (y * 100).toFixed(1) + "%");
  });

  el.addEventListener("mouseleave", () => {
    el.style.setProperty("--rx", "0deg");
    el.style.setProperty("--ry", "0deg");
  });
}

function attach3DTiltToCards() {
  const canHover = window.matchMedia("(pointer: fine)").matches;
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (!canHover || reduceMotion) return;

  attachTiltHandler(document.getElementById("heroStage3d"), 4);
  document.querySelectorAll(".product").forEach(card => attachTiltHandler(card, 6));
}

// --- تفعيل القائمة المنسدلة المتحركة للمناطق ---
function initAreaDropdown() {
  const dropdown = document.getElementById("areaDropdown");
  const trigger = document.getElementById("areaTrigger");
  const triggerText = document.getElementById("areaTriggerText");
  const hiddenInput = document.getElementById("area");
  const searchInput = document.getElementById("areaSearchInput");
  const options = document.querySelectorAll("#areaOptionsList .custom-option");

  trigger.addEventListener("click", () => {
    const isOpen = dropdown.classList.toggle("open");
    trigger.setAttribute("aria-expanded", isOpen);
    if (isOpen && searchInput) {
      searchInput.value = "";
      options.forEach(opt => opt.style.display = "flex");
      setTimeout(() => searchInput.focus(), 100);
    }
  });

  options.forEach(option => {
    option.addEventListener("click", () => {
      const value = option.getAttribute("data-value");
      hiddenInput.value = value;
      triggerText.textContent = "📍 " + value;
      triggerText.classList.remove("placeholder");

      options.forEach(opt => opt.classList.remove("selected"));
      option.classList.add("selected");

      dropdown.classList.remove("open");
      trigger.setAttribute("aria-expanded", "false");
    });
  });

  if (searchInput) {
    searchInput.addEventListener("input", () => {
      const query = searchInput.value.trim();
      options.forEach(opt => {
        const text = opt.textContent;
        opt.style.display = text.includes(query) ? "flex" : "none";
      });
    });
  }

  document.addEventListener("click", (e) => {
    if (!dropdown.contains(e.target)) {
      dropdown.classList.remove("open");
      trigger.setAttribute("aria-expanded", "false");
    }
  });
}

// --- تفعيل بطاقات التحويل البنكي الذهبية ---
function initBankTransferCards() {
  const transferBox = document.querySelector(".bank-transfer-box");
  const toggleBtn = document.getElementById("bankToggleBtn");
  const bankCards = document.querySelectorAll(".bank-card");
  const paymentInput = document.getElementById("payment");

  toggleBtn.addEventListener("click", () => {
    const collapsed = transferBox.classList.toggle("collapsed");
    toggleBtn.setAttribute("aria-expanded", !collapsed);
  });

  bankCards.forEach(card => {
    card.addEventListener("click", () => {
      bankCards.forEach(c => c.classList.remove("selected"));
      card.classList.add("selected");
      paymentInput.value = card.getAttribute("data-bank");
    });
  });
}

// --- نسخ رقم الحساب البنكي ---
function copyAccount(event, accountNumber, bankName) {
  event.stopPropagation();
  const card = event.target.closest(".bank-card");
  if (card) {
    document.querySelectorAll(".bank-card").forEach(c => c.classList.remove("selected"));
    card.classList.add("selected");
    document.getElementById("payment").value = card.getAttribute("data-bank");
  }

  if (navigator.clipboard && navigator.clipboard.writeText) {
    navigator.clipboard.writeText(accountNumber).then(() => {
      showToast(`تم نسخ حساب ${bankName}: ${accountNumber}`);
    }).catch(() => {
      fallbackCopy(accountNumber, bankName);
    });
  } else {
    fallbackCopy(accountNumber, bankName);
  }
}

function fallbackCopy(text, bankName) {
  const temp = document.createElement("input");
  temp.value = text;
  document.body.appendChild(temp);
  temp.select();
  document.execCommand("copy");
  document.body.removeChild(temp);
  showToast(`تم نسخ حساب ${bankName}: ${text}`);
}

document.getElementById("orderForm").addEventListener("submit", function (event) {
  event.preventDefault();

  if (cart.length === 0) {
    showToast("أضف وجبة واحدة على الأقل إلى السلة أولًا.");
    goToCart();
    return;
  }

  const name = document.getElementById("customerName").value.trim();
  const phone = document.getElementById("customerPhone").value.trim();
  const area = document.getElementById("area").value;
  const address = document.getElementById("address").value.trim();
  const payment = document.getElementById("payment").value;
  const notes = document.getElementById("notes").value.trim();

  if (!name || !phone) {
    showToast("يرجى إدخال الاسم ورقم الهاتف.");
    return;
  }

  if (orderType === "delivery" && (!area || !address)) {
    showToast("يرجى اختيار منطقة التوصيل وكتابة العنوان.");
    return;
  }

  if (!payment) {
    showToast("يرجى اختيار البنك للتحويل أولاً.");
    return;
  }

  const subtotal = getSubtotal();

  let message = "🍔 *طلب جديد - ملك الفلافل*\n\n";
  message += "📍 *نوع الطلب:* " + (orderType === "delivery" ? "🛵 توصيل للبيت" : "🏪 استلام من المحل") + "\n";
  message += "👤 الاسم: " + name + "\n";
  message += "📞 هاتف العميل: " + phone + "\n";

  if (orderType === "delivery") {
    message += "📍 المنطقة: " + area + "\n";
    message += "🏠 تفاصيل الموقع: " + address + "\n";
  }

  message += "🏦 *طريقة الدفع:* تحويل بنكي عبر " + payment + "\n\n";
  message += "🛒 *تفاصيل الطلب:*\n";

  cart.forEach(item => {
    message += "• " + item.name + " × " + item.quantity + " = " + money(item.price * item.quantity) + "\n";
  });

  // إضافة علب المكونات المحددة (إذا تم اختيار أي مكون)
  const activeSauces = getActiveSauces();
  if (activeSauces.length > 0) {
    message += "\n🥫 *علب المكونات والصوصات المطلوبة:*\n";
    activeSauces.forEach(s => {
      message += `• ${s.name}: ${s.levelLabel}\n`;
    });
    const skippedSauces = sauceIngredients
      .filter(s => sauceLevels[s.id] === "none")
      .map(s => s.name);
    if (skippedSauces.length > 0) {
      message += `• بدون: ${skippedSauces.join("، ")}\n`;
    }
  }

  message += "\n💰 *إجمالي الطلبات:* " + money(subtotal) + "\n";
  if (orderType === "delivery") {
    message += "🛵 *رسوم التوصيل:* تُضاف حسب المنطقة عند التواصل\n";
  }

  if (notes) {
    message += "\n📝 ملاحظات: " + notes + "\n";
  }

  message += "\n📎 *(مرفق صورة سند الإيداع / الحوالة لتأكيد الطلب)*\n";
  message += "المطعم: ملك الفلافل - حورة";

  const url = "https://wa.me/" + RESTAURANT_WHATSAPP + "?text=" + encodeURIComponent(message);
  window.open(url, "_blank");
});

document.getElementById("whatsappFloat").addEventListener("click", function (event) {
  event.preventDefault();
  const devMessage = "السلام عليكم، أرغب في التواصل معكم بخصوص موقع ملك الفلافل.";
  const url = "https://wa.me/" + DEVELOPER_WHATSAPP + "?text=" + encodeURIComponent(devMessage);
  window.open(url, "_blank");
});

// --- تهيئة بانر إعلان خدمة حفر المجاري والبيارات ---
function initExcavationAd() {
  const mediaBox = document.getElementById("adMediaBox");
  const img = document.getElementById("adBannerImg");
  const waBtn = document.getElementById("adWhatsappBtn");
  const callBtn = document.getElementById("adCallBtn");

  if (mediaBox && img) {
    const rawSrc = (img.getAttribute("src") || "").trim();
    const isPlaceholder =
      !rawSrc ||
      rawSrc === "#" ||
      rawSrc.includes("الصق_رابط") ||
      rawSrc.includes("الصق الرابط");

    const showFallback = () => {
      mediaBox.classList.remove("has-image");
      img.style.display = "none";
    };

    const showImage = () => {
      if (img.naturalWidth > 0) {
        img.style.display = "block";
        mediaBox.classList.add("has-image");
      } else {
        showFallback();
      }
    };

    if (isPlaceholder) {
      showFallback();
    } else {
      img.addEventListener("load", showImage);
      img.addEventListener("error", showFallback);
      if (img.complete) {
        showImage();
      }
    }
  }

  const trackAdClick = (actionType) => {
    if (typeof gtag === "function") {
      gtag("event", "ad_click", {
        event_category: "excavation_ad",
        event_label: actionType
      });
    }
  };

  if (waBtn) {
    waBtn.addEventListener("click", () => trackAdClick("whatsapp"));
  }
  if (callBtn) {
    callBtn.addEventListener("click", () => trackAdClick("phone_call"));
  }
}

// تسجيل الـ Service Worker ليعمل التطبيق بدون إنترنت (Offline PWA)
if ("serviceWorker" in navigator) {
  window.addEventListener("load", () => {
    navigator.serviceWorker.register("./service-worker.js")
      .then(reg => console.log("Service Worker registered!", reg.scope))
      .catch(err => console.log("Service Worker registration failed:", err));
  });
}

initExcavationAd();
initAreaDropdown();
initBankTransferCards();
renderSauceCups();
renderProducts();
renderCart();
