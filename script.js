const WHATSAPP_NUMBER = "923001234567";

const products = [
  { id: 1, name: "Court Classic",  brand: "Puma",   cat: "casual", price: 4800, old: 5800, img: "images/shoe1.jpg", rating: 4.6, reviews: 164, badge: "Sale" },
  { id: 2, name: "Runner Pro",     brand: "Nike",   cat: "sports", price: 4500, old: 5500, img: "images/shoe2.jpg", rating: 4.5, reviews: 128, badge: "Sale" },
  { id: 3, name: "Classic Oxford", brand: "Bata",   cat: "formal", price: 6000, old: 7200, img: "images/shoe3.jpg", rating: 4.8, reviews: 214, badge: "Sale" },
  { id: 4, name: "Trail Max",      brand: "Adidas", cat: "sports", price: 5200, old: 0,    img: "images/shoe4.jpg", rating: 4.6, reviews: 97,  badge: "New" },
  { id: 5, name: "Daily Comfort",  brand: "Bata",   cat: "casual", price: 2800, old: 3400, img: "images/shoe5.jpg", rating: 4.1, reviews: 60,  badge: "Sale" },
  { id: 6, name: "Royal Loafer",   brand: "Bata",   cat: "formal", price: 6800, old: 0,    img: "images/shoe6.jpg", rating: 4.7, reviews: 143, badge: "New" },
  { id: 7, name: "Speed Rocket",   brand: "Nike",   cat: "sports", price: 4900, old: 0,    img: "images/shoe7.jpg", rating: 4.4, reviews: 75,  badge: "" },
  { id: 8, name: "Cloud Slip-On",  brand: "Puma",   cat: "casual", price: 3600, old: 4200, img: "images/shoe8.jpg", rating: 4.3, reviews: 52,  badge: "Sale" }
];
products.forEach((p) => {
  p.desc = "Premium quality " + p.cat + " shoes. Mazboot silai, halka weight aur poore din ka aaram. 7 din easy return.";
});

const SIZES = [38, 39, 40, 41, 42, 43, 44, 45];

const $ = (s) => document.querySelector(s);
const $$ = (s) => document.querySelectorAll(s);
const money = (n) => "Rs. " + n.toLocaleString("en-US");
const stars = (r) => "★".repeat(Math.round(r)) + "☆".repeat(5 - Math.round(r));
const icon = (name, cls) => `<svg class="ic ${cls || ""}"><use href="#i-${name}"/></svg>`;
const imgTag = (p) => `<img src="${p.img}" alt="${p.name}" data-fb="1" loading="lazy">`;

document.addEventListener("error", (e) => {
  const el = e.target;
  if (el.tagName === "IMG" && el.dataset.fb) el.parentNode.innerHTML = icon("image", "big");
}, true);

let toastTimer;
function toast(msg, color) {
  const t = $("#toast");
  t.innerHTML = icon(color ? "x" : "check") + "<span>" + msg + "</span>";
  t.style.background = color || "";
  t.style.color = color ? "#fff" : "";
  t.classList.add("show");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => t.classList.remove("show"), 2000);
}


const wb = $("#w-big");
"Pak Shoes".split("").forEach((ch, i) => {
  const s = document.createElement("span");
  s.textContent = ch === " " ? "\u00A0" : ch;
  s.style.animationDelay = (1 + i * 0.07) + "s";
  wb.appendChild(s);
});
const hideLoader = () => { $("#loader").classList.add("hide"); document.body.classList.add("ready"); };
const t0 = Date.now();
window.addEventListener("load", () => setTimeout(hideLoader, Math.max(0, 3600 - (Date.now() - t0))));
setTimeout(hideLoader, 6000);
$("#loader").addEventListener("click", hideLoader);

// ===== PRODUCTS =====
let currentFilter = "all";
let currentBrand = "all";

function renderProducts() {
  const text = $("#search").value.toLowerCase().trim();
  const sort = $("#sort").value;
  const list = products.filter((p) =>
    (currentFilter === "all" || p.cat === currentFilter) &&
    (currentBrand === "all" || p.brand === currentBrand) &&
    p.name.toLowerCase().includes(text)
  );
  if (sort === "low") list.sort((a, b) => a.price - b.price);
  if (sort === "high") list.sort((a, b) => b.price - a.price);
  if (sort === "rating") list.sort((a, b) => b.rating - a.rating);

  $("#product-grid").innerHTML = list.map((p, i) => `
    <article class="card" data-open="${p.id}" style="animation-delay:${i * 0.08}s">
      ${p.badge ? `<span class="card-badge ${p.badge === "New" ? "new" : ""}">${p.badge}</span>` : ""}
      <div class="card-img">${imgTag(p)}</div>
      <span class="brand">${p.brand}</span>
      <h3>${p.name}</h3>
      <span class="cat">${p.cat}</span>
      <div class="rating">${stars(p.rating)} <small>(${p.reviews})</small></div>
      <p class="price">${money(p.price)} ${p.old ? `<del>${money(p.old)}</del>` : ""}</p>
      <button class="add-btn" data-id="${p.id}">Add to Cart</button>
    </article>`).join("");

  $("#no-result").style.display = list.length ? "none" : "block";
}

$("#search").addEventListener("input", renderProducts);
$("#sort").addEventListener("change", renderProducts);
$$(".filter-btn").forEach((btn) => btn.addEventListener("click", () => {
  $$(".filter-btn").forEach((b) => b.classList.remove("active"));
  btn.classList.add("active");
  currentFilter = btn.dataset.filter;
  renderProducts();
}));

// 3D tilt effect on product cards
$("#product-grid").addEventListener("mousemove", (e) => {
  const card = e.target.closest(".card");
  if (!card) return;
  const r = card.getBoundingClientRect();
  card.style.setProperty("--ry", ((e.clientX - r.left) / r.width - 0.5) * 12 + "deg");
  card.style.setProperty("--rx", -((e.clientY - r.top) / r.height - 0.5) * 12 + "deg");
});
$("#product-grid").addEventListener("mouseout", (e) => {
  const card = e.target.closest(".card");
  if (card && !card.contains(e.relatedTarget)) {
    card.style.setProperty("--rx", "0deg");
    card.style.setProperty("--ry", "0deg");
  }
});

// ===== BRANDS =====
function setBrand(b) {
  currentBrand = b;
  $("#brand-select").value = b;
  $$(".brand-card").forEach((c) => c.classList.toggle("active", c.dataset.brand === b));
  renderProducts();
}
$$(".brand-card").forEach((c) => c.addEventListener("click", () => {
  setBrand(c.dataset.brand === currentBrand ? "all" : c.dataset.brand);
  $("#products").scrollIntoView({ behavior: "smooth" });
}));
$("#brand-select").addEventListener("change", (e) => setBrand(e.target.value));

// ===== CART =====
// Har item: { id, size, qty }  (same shoe ka alag size = alag line)
let cart = [];
try { cart = JSON.parse(localStorage.getItem("pakshoes-cart")) || []; } catch (e) { cart = []; }

const sameLine = (c, id, size) => c.id === id && (c.size || null) === (size || null);

function addToCart(id, qty, size) {
  const item = cart.find((c) => sameLine(c, id, size));
  if (item) item.qty += qty; else cart.push({ id: id, size: size || null, qty: qty });
  renderCart();
  toast(products.find((p) => p.id === id).name + " cart mein add ho gaya!");
}

function renderCart() {
  const items = cart.map((c) => ({ c: c, p: products.find((p) => p.id === c.id) })).filter((i) => i.p);
  let total = 0, count = 0;

  $("#cart-items").innerHTML = items.length
    ? items.map(({ c, p }) => {
        total += p.price * c.qty;
        count += c.qty;
        const d = `data-id="${p.id}" data-size="${c.size || ""}"`;
        return `
          <div class="cart-item">
            <div class="ci-emoji">${imgTag(p)}</div>
            <div class="ci-info">
              <h4>${p.name}</h4>
              <small>${money(p.price)}${c.size ? " &nbsp;|&nbsp; Size " + c.size : ""}</small>
              <div class="qty">
                <button data-action="dec" ${d}>-</button>
                <span>${c.qty}</span>
                <button data-action="inc" ${d}>+</button>
              </div>
            </div>
            <button class="remove" data-action="remove" ${d} aria-label="Remove">${icon("trash")}</button>
          </div>`;
      }).join("")
    : `<p class="empty">${icon("cart")}<br>Cart khali hai<br>Kuch shoes add karo!</p>`;

  $("#cart-total").textContent = money(total);
  const badge = $("#cart-count");
  badge.textContent = count;
  badge.classList.remove("pop");
  void badge.offsetWidth;
  badge.classList.add("pop");
  try { localStorage.setItem("pakshoes-cart", JSON.stringify(cart)); } catch (e) {}
}

// Add button = seedha cart, baqi card = detail window
$("#product-grid").addEventListener("click", (e) => {
  const btn = e.target.closest(".add-btn");
  if (btn) { addToCart(Number(btn.dataset.id), 1, null); return; }
  const card = e.target.closest(".card");
  if (card) openModal(Number(card.dataset.open));
});

$("#cart-items").addEventListener("click", (e) => {
  const btn = e.target.closest("button");
  if (!btn) return;
  const id = Number(btn.dataset.id);
  const size = btn.dataset.size || null;
  const item = cart.find((c) => sameLine(c, id, size));
  if (!item) return;
  if (btn.dataset.action === "inc") item.qty++;
  if (btn.dataset.action === "dec") item.qty--;
  if (btn.dataset.action === "remove" || item.qty <= 0) cart = cart.filter((c) => c !== item);
  renderCart();
});

$("#clear-cart").addEventListener("click", () => { cart = []; renderCart(); });

const openCart = () => { $("#cart").classList.add("open"); $("#overlay").classList.add("show"); };
const closeCart = () => { $("#cart").classList.remove("open"); $("#overlay").classList.remove("show"); };
$("#cart-btn").addEventListener("click", openCart);
$("#cart-close").addEventListener("click", closeCart);
$("#overlay").addEventListener("click", closeCart);

$("#checkout").addEventListener("click", () => {
  const items = cart.map((c) => ({ c: c, p: products.find((p) => p.id === c.id) })).filter((i) => i.p);
  if (!items.length) { toast("Pehle cart mein shoes add karo!", "#dc2626"); return; }
  let total = 0;
  let msg = "Assalam o Alaikum! Mujhe ye shoes order karne hain:\n\n";
  items.forEach(({ c, p }) => {
    total += p.price * c.qty;
    msg += "• " + p.name + " (" + p.brand + ")" + (c.size ? " Size " + c.size : "") + " x" + c.qty + " = " + money(p.price * c.qty) + "\n";
  });
  msg += "\nTotal: " + money(total);
  window.open("https://wa.me/" + WHATSAPP_NUMBER + "?text=" + encodeURIComponent(msg), "_blank");
});

// ===== PRODUCT DETAIL MODAL =====
let mProduct = null, mSize = null, mQty = 1;

function openModal(id) {
  mProduct = products.find((p) => p.id === id);
  if (!mProduct) return;
  mSize = null; mQty = 1;
  $("#m-img").innerHTML = imgTag(mProduct);
  $("#m-brand").textContent = mProduct.brand;
  $("#m-name").textContent = mProduct.name;
  $("#m-rating").innerHTML = stars(mProduct.rating) + " <small>(" + mProduct.reviews + " reviews)</small>";
  $("#m-price").innerHTML = money(mProduct.price) + (mProduct.old ? " <del>" + money(mProduct.old) + "</del>" : "");
  $("#m-desc").textContent = mProduct.desc;
  $("#m-qty").textContent = 1;
  $("#m-sizes").innerHTML = SIZES.map((s) => `<button data-size="${s}">${s}</button>`).join("");
  $("#modal").classList.add("show");
}
const closeModal = () => $("#modal").classList.remove("show");

$("#modal-close").addEventListener("click", closeModal);
$("#modal").addEventListener("click", (e) => { if (e.target.id === "modal") closeModal(); });
document.addEventListener("keydown", (e) => { if (e.key === "Escape") { closeModal(); closeCart(); } });

$("#m-sizes").addEventListener("click", (e) => {
  const b = e.target.closest("button");
  if (!b) return;
  mSize = b.dataset.size;
  $$("#m-sizes button").forEach((x) => x.classList.toggle("active", x === b));
});
$("#m-inc").addEventListener("click", () => { mQty++; $("#m-qty").textContent = mQty; });
$("#m-dec").addEventListener("click", () => { if (mQty > 1) mQty--; $("#m-qty").textContent = mQty; });
$("#m-add").addEventListener("click", () => {
  if (!mSize) { toast("Pehle size select karo!", "#dc2626"); return; }
  addToCart(mProduct.id, mQty, mSize);
  closeModal();
});

// ===== MOBILE MENU =====
$("#menu-btn").addEventListener("click", () => $("#nav").classList.toggle("show"));
$$("#nav a").forEach((a) => a.addEventListener("click", () => $("#nav").classList.remove("show")));

// ===== COUNTDOWN (aaj raat 12 baje tak) =====
function updateCountdown() {
  const end = new Date();
  end.setHours(24, 0, 0, 0);
  const diff = Math.floor((end - new Date()) / 1000);
  const pad = (n) => String(n).padStart(2, "0");
  $("#countdown").textContent = pad(Math.floor(diff / 3600)) + ":" + pad(Math.floor((diff % 3600) / 60)) + ":" + pad(diff % 60);
}
updateCountdown();
setInterval(updateCountdown, 1000);

// ===== SCROLL REVEAL =====
const observer = new IntersectionObserver((entries) => {
  entries.forEach((en) => {
    if (en.isIntersecting) { en.target.classList.add("visible"); observer.unobserve(en.target); }
  });
}, { threshold: 0.15 });
$$(".reveal").forEach((el) => observer.observe(el));

// ===== SCROLL: PROGRESS BAR + TOP BUTTON =====
window.addEventListener("scroll", () => {
  const h = document.documentElement;
  $("#progress").style.width = (h.scrollTop / (h.scrollHeight - h.clientHeight)) * 100 + "%";
  $("#top-btn").classList.toggle("show", window.scrollY > 400);
});
$("#top-btn").addEventListener("click", () => window.scrollTo({ top: 0, behavior: "smooth" }));

// ===== HERO WALLPAPER: STARS, BUBBLES, SHOOTING STARS =====
const heroEl = $(".hero");
const fx = $(".fx") || heroEl.appendChild(Object.assign(document.createElement("div"), { className: "fx" }));

for (let i = 0; i < 45; i++) {
  const s = document.createElement("span");
  s.className = "star";
  const z = 1 + Math.random() * 2.5;
  s.style.cssText = `left:${Math.random() * 100}%;top:${Math.random() * 100}%;width:${z}px;height:${z}px;animation-duration:${2 + Math.random() * 4}s;animation-delay:${Math.random() * 4}s`;
  heroEl.appendChild(s);
}
for (let i = 0; i < 14; i++) {
  const b = document.createElement("span");
  b.className = "bubble";
  const z = 8 + Math.random() * 26;
  b.style.cssText = `left:${Math.random() * 100}%;width:${z}px;height:${z}px;animation-duration:${9 + Math.random() * 9}s;animation-delay:${Math.random() * 10}s`;
  fx.appendChild(b);
}
for (let i = 0; i < 3; i++) {
  const s = document.createElement("span");
  s.className = "shoot";
  s.style.cssText = `left:${5 + Math.random() * 45}%;top:${5 + Math.random() * 30}%;animation-delay:${i * 2.4}s;animation-duration:${7 + i}s`;
  fx.appendChild(s);
}

// Mouse parallax
heroEl.addEventListener("mousemove", (e) => {
  const r = heroEl.getBoundingClientRect();
  heroEl.style.setProperty("--mx", ((e.clientX - r.left) / r.width - 0.5) * 2);
  heroEl.style.setProperty("--my", ((e.clientY - r.top) / r.height - 0.5) * 2);
});
heroEl.addEventListener("mouseleave", () => {
  heroEl.style.setProperty("--mx", 0);
  heroEl.style.setProperty("--my", 0);
});

// Mouse ke peeche rang-birangi roshni ka trail
const trailColors = ["#6c5cff", "#2ea0ff", "#ff5fd2", "#ffb84d", "#34d6a0"];
let lastTrail = 0;
heroEl.addEventListener("mousemove", (e) => {
  const now = Date.now();
  if (now - lastTrail < 45) return;
  lastTrail = now;
  const r = heroEl.getBoundingClientRect();
  const d = document.createElement("span");
  d.className = "trail";
  d.style.left = (e.clientX - r.left) + "px";
  d.style.top = (e.clientY - r.top) + "px";
  d.style.background = trailColors[Math.floor(Math.random() * trailColors.length)];
  heroEl.appendChild(d);
  setTimeout(() => d.remove(), 900);
});

// ===== CURSOR GLOW =====
const glow = $("#glow");
window.addEventListener("mousemove", (e) => {
  glow.style.transform = "translate(" + e.clientX + "px," + e.clientY + "px)";
});

// ===== COUNT-UP NUMBERS =====
const countObs = new IntersectionObserver((entries) => {
  entries.forEach((en) => {
    if (!en.isIntersecting) return;
    const el = en.target;
    const end = parseFloat(el.dataset.count);
    const dec = Number(el.dataset.dec) || 0;
    const suf = el.dataset.suffix || "";
    const start = performance.now();
    (function tick(t) {
      const k = Math.min((t - start) / 1800, 1);
      el.textContent = (end * (1 - Math.pow(1 - k, 3))).toFixed(dec) + suf;
      if (k < 1) requestAnimationFrame(tick);
    })(start);
    countObs.unobserve(el);
  });
}, { threshold: 0.6 });
$$("[data-count]").forEach((el) => countObs.observe(el));

// ===== BUTTON RIPPLE =====
document.addEventListener("click", (e) => {
  const b = e.target.closest(".btn, .add-btn");
  if (!b) return;
  const r = b.getBoundingClientRect();
  const d = Math.max(r.width, r.height);
  const s = document.createElement("span");
  s.className = "ripple";
  s.style.cssText = `width:${d}px;height:${d}px;left:${e.clientX - r.left - d / 2}px;top:${e.clientY - r.top - d / 2}px`;
  b.appendChild(s);
  setTimeout(() => s.remove(), 600);
});

// ===== CONTACT FORM =====
$("#contact-form").addEventListener("submit", (e) => {
  e.preventDefault();
  $("#form-msg").textContent = "Shukriya " + $("#name").value + "! Aapka message mil gaya.";
  e.target.reset();
});

// ===== REVIEWS (customers khud review de sakte hain) =====
// Sirf us browser mein dikhte hain jab tak REVIEWS_URL khali ho.
// Sab customers ko dikhane ke liye Google Sheet wala link yahan paste karein.
const REVIEWS_URL = "";

const esc = (t) => String(t).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));

// Pehle se add reviews
const baseReviews = [
  { name: "Ali Raza", city: "Islamabad", rating: 5, text: "Bohat comfortable hai. Ek mahine baad bhi bilkul naye jaisa." },
  { name: "Hamza Khan", city: "Lahore", rating: 5, text: "Delivery tez thi aur packing bohat achi. Sab ne tareef ki." },
  { name: "Usman Tariq", city: "Karachi", rating: 4, text: "Qeemat ke hisaab se quality zabardast hai." }
];

let userReviews = [];
let showAllReviews = false;
let pickedRating = 5;
try { userReviews = JSON.parse(localStorage.getItem("pakshoes-reviews")) || []; } catch (e) { userReviews = []; }

const cleanReview = (r) => ({
  name: String(r.name || "").trim().slice(0, 40),
  city: String(r.city || "").trim().slice(0, 30),
  rating: Math.min(5, Math.max(1, Math.round(Number(r.rating) || 5))),
  text: String(r.text || "").trim().slice(0, 300)
});

function renderReviews() {
  const all = userReviews.map(cleanReview).filter((r) => r.name && r.text).concat(baseReviews);
  const list = showAllReviews ? all : all.slice(0, 6);
  $("#review-list").innerHTML = list.map((r) => `
    <div class="review">
      <div class="stars">${stars(r.rating)}</div>
      <p>"${esc(r.text)}"</p>
      <h5>${esc(r.name)}${r.city ? ", " + esc(r.city) : ""}</h5>
    </div>`).join("");
  const more = $("#more-reviews");
  more.style.display = all.length > 6 ? "inline-flex" : "none";
  more.textContent = showAllReviews ? "Kam reviews dikhao" : "Sab " + all.length + " reviews dekhein";
}
$("#more-reviews").addEventListener("click", () => { showAllReviews = !showAllReviews; renderReviews(); });

function paintStars() {
  $$("#starpick button").forEach((b) => b.classList.toggle("on", Number(b.dataset.v) <= pickedRating));
}
$$("#starpick button").forEach((b) => b.addEventListener("click", () => { pickedRating = Number(b.dataset.v); paintStars(); }));
paintStars();

$("#review-form").addEventListener("submit", (e) => {
  e.preventDefault();
  if ($("#rv-site").value) return; // spam bot
  let last = 0;
  try { last = Number(localStorage.getItem("pakshoes-review-time")) || 0; } catch (err) {}
  if (Date.now() - last < 60000) { toast("Thora intezar karein, phir dobara review likhein.", "#dc2626"); return; }
  const r = cleanReview({ name: $("#rv-name").value, city: $("#rv-city").value, rating: pickedRating, text: $("#rv-text").value });
  if (!r.name || r.text.length < 5) { toast("Naam aur review (kam az kam 5 harf) likhein.", "#dc2626"); return; }
  try { localStorage.setItem("pakshoes-review-time", String(Date.now())); } catch (err) {}

  if (REVIEWS_URL) {
    fetch(REVIEWS_URL, { method: "POST", mode: "no-cors", headers: { "Content-Type": "text/plain;charset=utf-8" }, body: JSON.stringify(r) })
      .then(() => toast("Shukriya! Aap ka review approval ke baad nazar aayega."))
      .catch(() => toast("Review nahi bhej saka. Dobara koshish karein.", "#dc2626"));
  } else {
    userReviews.unshift(r);
    try { localStorage.setItem("pakshoes-reviews", JSON.stringify(userReviews)); } catch (err) {}
    renderReviews();
    toast("Shukriya! Aap ka review add ho gaya.");
  }
  e.target.reset();
  pickedRating = 5; paintStars();
});

if (REVIEWS_URL) {
  fetch(REVIEWS_URL).then((res) => res.json()).then((list) => {
    if (Array.isArray(list)) { userReviews = list; renderReviews(); }
  }).catch(() => {});
}

renderProducts();
renderCart();
renderReviews();