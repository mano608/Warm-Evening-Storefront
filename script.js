/* Warm Evening storefront. Plain JavaScript, no libraries and no backend.
   Order of this file: 1 settings, 2 pictures, 3 data, 4 saved state, 5 price rules,
   6 store page, 7 cart, 8 marketer page, 9 page switching and start-up. */

/* ---------- 1. Settings: change the offers here ---------- */
const FLASH_OFF = 0.20;            // flash sale discount
const FREE_SHIP_AT = 5000;         // cart subtotal that unlocks free shipping
const SHIPPING = 250;              // normal delivery charge
const POINTS_PER_100 = 5;          // loyalty points earned per Rs. 100 spent
const SIGNUP_POINTS = 100;         // points given for joining the email list
const COUPONS = {
  GLOW10:    { off: 0.10, label: "10% off" },
  WELCOME15: { off: 0.15, label: "15% off", welcome: true }   // only after email sign-up, first order only
};

/* ---------- 2. Pictures: each product has a picture named after its id, e.g. jasmine.jpg ---------- */
const picture = (id, size) => `<img src="${id}.jpg" alt="" width="${size || 800}" height="${size || 800}" loading="lazy">`;

/* ---------- 3. Data ---------- */
// plus = the upsell (a better version). pairs = the cross-sell (things that go with it).
const PRODUCTS = [
  { id: "jasmine", name: "Jasmine at Dusk", type: "Candles", price: 1850, text: "Fresh jasmine and warm air. Lahore, 7 pm.", pairs: ["matches", "sachet"], plus: { add: 700, name: "Jasmine Large", text: "A bigger jar with three wicks, for a larger room." } },
  { id: "giftbox", name: "Four Evenings Gift Box", type: "Home & gifts", price: 4200, flash: true, text: "All four scents in small lidded jars, in a deep wine gift box.", pairs: ["trimmer", "matches"], plus: { add: 950, name: "Gift Box Plus", text: "Adds a candle holder and a handwritten card." } },
  { id: "rain", name: "First Rain", type: "Candles", price: 2200, flash: true, text: "Wet earth and green leaves. Islamabad, 5 pm.", pairs: ["melts", "sachet"], plus: { add: 500, name: "First Rain Large", text: "A bigger jar with three wicks, for a larger room." } },
  { id: "sea", name: "Sea Breeze", type: "Candles", price: 1950, flash: true, text: "Salt air and driftwood. Karachi, 6 pm.", pairs: ["matches", "jasmine"], plus: { add: 600, name: "Sea Breeze Large", text: "A bigger jar with three wicks, for a larger room." } },
  { id: "lantern", name: "Arched Brass Lantern", type: "Home & gifts", price: 4900, text: "A brass lantern with four arched windows. Pillar candle included.", pairs: ["matches", "trimmer"], plus: { add: 1100, name: "Lantern Plus", text: "Adds three more pillar candles to burn inside it." } },
  { id: "diffuser", name: "Rose Reed Diffuser", type: "Home & gifts", price: 2600, text: "Rose scent all day, with no flame.", pairs: ["melts", "holder"], plus: { add: 650, name: "Rose Diffuser Large", text: "Double the oil and a spare set of reeds." } },
  { id: "kinnow", name: "Kinnow Winter", type: "Candles", price: 1450, text: "Kinnow peel and clove. Sargodha, 4 pm.", pairs: ["melts", "holder"], plus: { add: 400, name: "Kinnow Large", text: "A bigger jar with three wicks, for a larger room." } },
  { id: "matches", name: "Wooden Matches", type: "Home & gifts", price: 650, text: "Long matches in a ceramic pot, for the first candle of the evening.", pairs: ["melts", "sea"], plus: { add: 250, name: "Matches Plus", text: "Adds two refill packs." } },
  { id: "melts", name: "Scented Tealights", type: "Home & gifts", price: 750, text: "Six small candles in brass cups, to light together.", pairs: ["sachet", "rain"], plus: { add: 300, name: "Tealights Plus", text: "Twelve candles in place of six." } },
  { id: "holder", name: "Brass Candle Holder", type: "Home & gifts", price: 1250, text: "A brass dish with a ring handle, for one tall candle.", pairs: ["trimmer", "kinnow"], plus: { add: 350, name: "Holder Plus", text: "Adds a pack of six tall candles." } },
  { id: "trimmer", name: "Wick Scissors", type: "Home & gifts", price: 900, text: "Slim brass-toned scissors for cutting the wick short before you light it.", pairs: ["holder", "sachet"], plus: { add: 300, name: "Scissors Plus", text: "Adds a matching candle snuffer." } },
  { id: "sachet", name: "Rose Potpourri", type: "Home & gifts", price: 350, text: "Dried petals and rosebuds, for a bowl on a desk or a shelf.", pairs: ["melts", "matches"] }
];
const byId = id => PRODUCTS.find(p => p.id === id);

const DEFAULT_FEATURE = { title: "Good places to start", text: "Three evenings, and a lantern for the corner of the room.", hero: "Scented candles and home fragrance, inspired by evenings in four Pakistani cities.", items: ["jasmine", "rain", "kinnow", "lantern"] };

const PERSONAS = [
  { id: "geographic", type: "Geographic", basis: "Grouped by location: country, region, city or climate.", name: "Bilal, the Karachi flat owner", who: "27, lives near the sea where the air stays humid. Wants light, fresh scents and nothing heavy.", title: "Picked for humid cities", text: "Light, fresh scents for rooms near the sea.", hero: "Light, fresh scents for warm nights and humid air.", items: ["sea", "rain", "diffuser", "sachet"] },
  { id: "demographic", type: "Demographic", basis: "Grouped by age, gender, income, education or occupation.", name: "Hira, the student on a budget", who: "20, BBA student living on pocket money. Wants a nicer room and small gifts for friends.", title: "Picked for students", text: "Small treats that fit a student budget, from Rs. 350.", hero: "Small scents for small rooms, at prices a student can manage.", items: ["sachet", "matches", "melts", "kinnow"] },
  { id: "psychographic", type: "Psychographic", basis: "Grouped by lifestyle, values, attitudes and interests.", name: "Zara, the slow evening lover", who: "25, designer who reads at night and cares how a room looks and feels. Buys fewer, better things.", title: "Picked for slow evenings", text: "Pieces worth leaving on the shelf when they are not lit.", hero: "For evenings with a book, soft light and no hurry.", items: ["lantern", "holder", "jasmine", "diffuser"] },
  { id: "behavioural", type: "Behavioural", basis: "Grouped by buying habits, usage rate, loyalty and benefits sought.", name: "Usman, the loyal gift buyer", who: "29, orders before every birthday, wedding and Eid. Collects points and fills the cart to reach free shipping.", title: "Picked for repeat buyers and gifts", text: "Easy gifts and bigger pieces that earn more loyalty points.", hero: "Gifts that are easy to choose, with points back on every order.", items: ["giftbox", "lantern", "diffuser", "jasmine"] }
];

const TOOLS = [
  { id: "advertising", name: "Advertising", line: "ATL", why: "Paid messages in mass media reach a broad, untargeted audience.", plan: "Billboard near Kalma Chowk and an evening FM radio spot: “Light one. Stay a while.”", when: "Month 1", cost: 60000 },
  { id: "personal", name: "Personal Selling", line: "BTL", why: "One salesperson talks face to face with one customer.", plan: "Campus and mall stall where a team member lets people smell each candle and suggests the large jar.", when: "Month 1", cost: 15000 },
  { id: "sales", name: "Sales Promotion", line: "BTL", why: "Short offers push chosen shoppers to buy now.", plan: "Flash sale, GLOW10 coupon, free shipping over Rs. 5,000 and loyalty points in the store.", when: "Month 2", cost: 25000 },
  { id: "direct", name: "Direct Marketing", line: "BTL", why: "Email, SMS and social messages go straight to the individual.", plan: "Welcome email with WELCOME15, then one message a month to people on the sign-up list.", when: "Month 2", cost: 8000 },
  { id: "pr", name: "Public Relations", line: "ATL", why: "Our reading of the definitions: press and news coverage reaches the general public and builds image.", plan: "Invite a newspaper and a morning show to a candle-making day with students from four cities.", when: "Month 3", cost: 12000 },
  { id: "branding", name: "Branding", line: "ATL", why: "Our reading of the definitions: its aim is broad brand awareness, not one immediate sale.", plan: "Same arched window, flame and slogan on every label, box, poster and page.", when: "All months", cost: 20000 }
];
const MONTHS = ["Month 1", "Month 2", "Month 3", "All months"];

const PARTNERS = [
  { name: "GIVE & GET", what: "Circular marketplace to rent, sell, exchange or donate used items.", fit: "It is a platform for other people’s used items. It does not make candles.", same: "Students and young adults who like a good home and a fair price.", plan: "List an item on GIVE & GET and receive a Warm Evening coupon. We share their link in every parcel.", win: "They get more listings. We get new customers." },
  { name: "FocusMate", what: "AI study assistant that helps students plan and focus.", fit: "It is a digital study tool. We sell physical products for the home.", same: "University students who study in the evening.", plan: "“Study evening” week: each candle order includes a FocusMate trial, and FocusMate users get a candle offer.", win: "They get trial users. We reach students at exam time." },
  { name: "Roll No. 7 Chai", what: "Campus chai and snacks café.", fit: "It sells food and drink, which our store does not.", same: "18 to 30 year olds who meet friends in the evening.", plan: "Our candles light the café’s tables, and each parcel carries a voucher for a free chai.", win: "They get more visits. People smell our candles before they buy." }
];

/* ---------- 4. Saved state (this browser only) ---------- */
const KEY = "warm-evening";
const fresh = () => ({
  cart: {}, coupon: "", points: 0, usePoints: false, emails: [], welcomeUsed: false, persona: "",
  flashTest: 0, plan: Object.fromEntries(TOOLS.map(t => [t.id, { plan: t.plan, when: t.when, cost: t.cost }])),
  share: { ours: 600000, total: 12000000, rivals: [["Local candle makers", 3600000], ["Imported candle brands", 4800000]] }
});
let state = fresh();
try { state = Object.assign(fresh(), JSON.parse(localStorage.getItem(KEY)) || {}); } catch (e) { /* storage blocked: run without saving */ }
// Drop anything in the cart that is no longer sold
Object.keys(state.cart).forEach(k => { const [id, v] = k.split(":"); const p = byId(id); if (!p || (v === "plus" && !p.plus)) delete state.cart[k]; });
const save = () => { try { localStorage.setItem(KEY, JSON.stringify(state)); } catch (e) { /* ignore */ } };

const $ = id => document.getElementById(id);
const rs = n => "Rs. " + Math.round(n).toLocaleString("en-US");
const esc = s => String(s).replace(/[&<>"']/g, c => `&#${c.charCodeAt(0)};`);
let toastTimer;
function toast(text) { $("toast").textContent = text; $("toast").classList.add("on"); clearTimeout(toastTimer); toastTimer = setTimeout(() => $("toast").classList.remove("on"), 2600); }

/* ---------- 5. Price rules ---------- */
const midnight = (() => { const d = new Date(); d.setHours(24, 0, 0, 0); return d.getTime(); })();
const flashEnd = () => state.flashTest || midnight;
const flashOn = () => Date.now() < flashEnd();
const basePrice = p => p.flash && flashOn() ? Math.round(p.price * (1 - FLASH_OFF)) : p.price;
const unitPrice = key => { const [id, v] = key.split(":"); const p = byId(id); return basePrice(p) + (v === "plus" ? p.plus.add : 0); };
const itemName = key => { const [id, v] = key.split(":"); const p = byId(id); return v === "plus" ? p.plus.name : p.name; };

function totals() {
  const keys = Object.keys(state.cart);
  const count = keys.reduce((n, k) => n + state.cart[k], 0);
  const subtotal = keys.reduce((n, k) => n + unitPrice(k) * state.cart[k], 0);
  const discount = state.coupon ? Math.round(subtotal * COUPONS[state.coupon].off) : 0;
  const goods = subtotal - discount;
  const usedPoints = state.usePoints ? Math.min(state.points, goods) : 0;
  const shipping = !count || subtotal >= FREE_SHIP_AT ? 0 : SHIPPING;
  const paid = goods - usedPoints;                       // what is spent on products
  return { count, subtotal, discount, usedPoints, shipping, total: paid + shipping, earn: Math.floor(paid / 100) * POINTS_PER_100 };
}

/* ---------- 6. Store page ---------- */
const priceHtml = p => { const now = basePrice(p); return now < p.price ? `${rs(now)}<s>${rs(p.price)}</s>` : rs(p.price); };
const card = p => `<article class="card">
  <button class="pic" type="button" data-view="${p.id}" aria-label="See ${p.name}">${picture(p.id)}${p.flash && flashOn() ? `<span class="tag">20% off</span>` : ""}</button>
  <div class="info"><h3>${p.name}</h3><p class="price">${priceHtml(p)}</p><p>${p.text}</p>
  <button class="btn line" type="button" data-add="${p.id}:std">Add to cart</button></div></article>`;

let filter = "All";
function drawStore() {
  const f = PERSONAS.find(p => p.id === state.persona) || DEFAULT_FEATURE;
  $("heroLine").textContent = f.hero;
  $("featTitle").textContent = f.title;
  $("featText").textContent = f.text;
  $("featGrid").innerHTML = f.items.map(id => card(byId(id))).join("");
  $("filters").innerHTML = ["All", "Candles", "Home & gifts", "Flash sale"].map(x => `<button type="button" data-filter="${x}" aria-pressed="${x === filter}">${x}</button>`).join("");
  $("shopGrid").innerHTML = PRODUCTS.filter(p => filter === "All" || p.type === filter || (filter === "Flash sale" && p.flash && flashOn())).map(card).join("") || "<p>The flash sale has ended. Every product is back to its normal price.</p>";
  $("ptsBalance").textContent = state.points.toLocaleString("en-US");
  $("cartCount").textContent = totals().count;
}

function openProduct(id) {
  const p = byId(id), base = basePrice(p);
  $("productDlg").innerHTML = `<button class="x" type="button" data-close aria-label="Close">×</button><div class="pd"><div class="art">${picture(id)}</div><div class="txt">
    <h2>${p.name}</h2><p>${p.text}</p>
    <form id="addForm" data-id="${id}">
      <label class="opt"><input type="radio" name="v" value="std" checked><span><b>${p.name}, ${rs(base)}</b>Standard version</span></label>
      ${p.plus ? `<label class="opt"><input type="radio" name="v" value="plus"><span><b>Upgrade to ${p.plus.name}, ${rs(base + p.plus.add)}</b>${p.plus.text} Only ${rs(p.plus.add)} more.</span></label>` : ""}
      <button class="btn plum" type="submit">Add to cart</button>
      ${p.type === "Candles" ? `<p class="fine">Never leave a burning candle unattended.</p>` : ""}
    </form>
    <h3 style="margin-top:22px">Goes well with it</h3>${p.pairs.map(miniRow).join("")}</div></div>`;
  $("productDlg").showModal();
}
const miniRow = id => { const p = byId(id); return `<div class="mini">${picture(id, 64)}<span><b>${p.name}</b><small>${rs(basePrice(p))}</small></span><button class="btn line" type="button" data-add="${id}:std" aria-label="Add ${p.name}">Add</button></div>`; };

let flashWasOn = flashOn();
function tick() {
  const left = Math.max(0, Math.ceil((flashEnd() - Date.now()) / 1000)), two = n => String(n).padStart(2, "0"), on = flashOn();
  $("cdH").textContent = two(Math.floor(left / 3600));
  $("cdM").textContent = two(Math.floor(left / 60) % 60);
  $("cdS").textContent = two(left % 60);
  $("flash").classList.toggle("over", !on);
  const title = on ? "Flash sale: 20% off" : "The flash sale has ended";
  if ($("flashTitle").textContent !== title || !$("flashText").textContent) {
    $("flashTitle").textContent = title;
    $("flashText").textContent = on ? PRODUCTS.filter(p => p.flash).map(p => p.name).join(", ").replace(/, ([^,]*)$/, " and $1") + ". Prices go back up when the clock stops." : "All products are back to their normal prices.";
  }
  const status = !on ? "Sale is over. Prices are back to normal." : state.flashTest ? `Test run: ${left} seconds left.` : "Sale is running until midnight.";
  if ($("flashNow").textContent !== status) $("flashNow").textContent = status;
  if (on !== flashWasOn) { flashWasOn = on; refresh(); toast(on ? "Flash sale is on" : "Flash sale ended. Prices updated."); }
}

$("signup").addEventListener("submit", e => {
  e.preventDefault();
  const email = $("email").value.trim().toLowerCase(), msg = $("signupMsg");
  const say = (text, good) => { msg.textContent = text; msg.className = "msg " + (good ? "good" : "bad"); };
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email)) return say("Enter a full email address, like name@example.com.");
  if (state.emails.includes(email)) return say("This email is already on the list. Your code is WELCOME15.", true);
  const first = !state.emails.length;
  state.emails.push(email);
  if (first) state.points += SIGNUP_POINTS;              // points once per browser, so they cannot be farmed
  $("signup").reset();
  say(first ? "You are in. Use code WELCOME15 for 15% off. 100 points added." : "Added to the list. The welcome gift was already given in this browser.", true);
  refresh();
});

/* ---------- 7. Cart ---------- */
let couponNote = { text: "", good: false }, couponDraft = "";
function drawCart() {
  const t = totals(), keys = Object.keys(state.cart), gap = FREE_SHIP_AT - t.subtotal;
  const inCart = keys.map(k => k.split(":")[0]);
  const suggest = [...new Set(inCart.flatMap(id => byId(id).pairs))].filter(id => !inCart.includes(id)).slice(0, 2);
  const head = `<button class="x" type="button" data-close aria-label="Close cart">×</button><div class="cart"><h2>Your cart</h2>`;
  if (!keys.length) { $("cartDlg").innerHTML = head + `<p>Your cart is empty. Pick a candle and it will show up here.</p><button class="btn plum" type="button" data-close>Keep shopping</button></div>`; return; }
  $("cartDlg").innerHTML = head +
    `<div class="ship"><p>${gap > 0 ? `Add ${rs(gap)} more for free shipping` : "You have free shipping"}</p><div class="meter" role="progressbar" aria-label="Progress to free shipping" aria-valuemin="0" aria-valuemax="${FREE_SHIP_AT}" aria-valuenow="${Math.min(t.subtotal, FREE_SHIP_AT)}"><i style="width:${Math.min(100, t.subtotal / FREE_SHIP_AT * 100)}%"></i></div></div>` +
    keys.map(k => { const [id, v] = k.split(":"), p = byId(id), n = itemName(k); return `<div class="item">${picture(id, 72)}<div><b>${n}</b><small>${rs(unitPrice(k))} each</small>
      <div class="qty"><button type="button" data-qty="${k}" data-by="-1" aria-label="One less ${n}">−</button><span>${state.cart[k]}</span><button type="button" data-qty="${k}" data-by="1" aria-label="One more ${n}">+</button></div></div><b>${rs(unitPrice(k) * state.cart[k])}</b>
      ${v === "std" && p.plus ? `<button class="up" type="button" data-up="${id}"><b>Upgrade to ${p.plus.name} for ${rs(p.plus.add)} more${state.cart[k] > 1 ? " each" : ""}.</b> ${p.plus.text}</button>` : ""}</div>`; }).join("") +
    (suggest.length ? `<h3 style="margin-top:22px">Goes well with your cart</h3>${suggest.map(miniRow).join("")}` : "") +
    `<form id="couponForm" style="margin-top:18px"><label for="coupon">Coupon code</label><div class="row" style="flex-wrap:nowrap"><input id="coupon" autocomplete="off" value="${esc(state.coupon || couponDraft)}" placeholder="Try GLOW10"><button class="btn line" type="submit">Apply</button></div><p class="msg ${couponNote.good ? "good" : "bad"}" role="status">${esc(couponNote.text)}</p></form>` +
    `<label class="use"><input id="usePts" type="checkbox" ${state.usePoints ? "checked" : ""} ${state.points ? "" : "disabled"}><span>Use my points (${state.points} available)</span></label>` +
    `<table class="sum"><tr><td>Subtotal</td><td>${rs(t.subtotal)}</td></tr>${t.discount ? `<tr><td>Coupon ${state.coupon}</td><td>− ${rs(t.discount)}</td></tr>` : ""}${t.usedPoints ? `<tr><td>Points used</td><td>− ${rs(t.usedPoints)}</td></tr>` : ""}<tr><td>Shipping</td><td>${t.shipping ? rs(t.shipping) : "Free"}</td></tr><tr class="tot"><td>Total</td><td>${rs(t.total)}</td></tr></table>` +
    `<button class="btn plum wide" type="button" id="order">Place demo order</button><p class="fine">This order earns ${t.earn} points. Demo store: no payment is taken.</p></div>`;
}

function add(key) {
  const [id, v] = key.split(":");
  if (!byId(id)) return;
  state.cart[key] = (state.cart[key] || 0) + 1;
  refresh();
  if ($("productDlg").open) $("productDlg").close();
  if (!$("cartDlg").open) { $("cartDlg").showModal(); $("cartDlg").scrollTop = 0; }
  toast(itemName(key) + " added");
}

function applyCoupon(text) {
  const code = text.trim().toUpperCase(), c = Object.hasOwn(COUPONS, code) ? COUPONS[code] : null;
  const no = t => { state.coupon = ""; couponDraft = text.trim(); couponNote = { text: t, good: false }; };
  if (!code) { no(""); couponNote.text = "Coupon removed."; }
  else if (!c) no("That code does not exist. Check the spelling.");
  else if (c.welcome && !state.emails.length) no("Sign up with your email on the store page to unlock this code.");
  else if (c.welcome && state.welcomeUsed) no("This code works on the first order only.");
  else { state.coupon = code; couponDraft = ""; couponNote = { text: `${code} applied: ${c.label}.`, good: true }; }
  refresh();
}

function placeOrder() {
  const t = totals();
  if (!t.count) return;
  const lines = Object.keys(state.cart).map(k => `<tr><td>${state.cart[k]} × ${itemName(k)}</td><td>${rs(unitPrice(k) * state.cart[k])}</td></tr>`).join("");
  if (state.coupon && COUPONS[state.coupon].welcome) state.welcomeUsed = true;
  const code = state.coupon;
  state.points += t.earn - t.usedPoints;
  Object.assign(state, { cart: {}, coupon: "", usePoints: false });
  couponNote = { text: "", good: false }; couponDraft = "";
  refresh();
  $("cartDlg").innerHTML = `<button class="x" type="button" data-close aria-label="Close">×</button><div class="cart"><h2>Demo order placed</h2><p>You earned ${t.earn} points and now have ${state.points}.</p>
    <table class="sum">${lines}${t.discount ? `<tr><td>Coupon ${code}</td><td>− ${rs(t.discount)}</td></tr>` : ""}${t.usedPoints ? `<tr><td>Points used</td><td>− ${rs(t.usedPoints)}</td></tr>` : ""}<tr><td>Shipping</td><td>${t.shipping ? rs(t.shipping) : "Free"}</td></tr><tr class="tot"><td>Total</td><td>${rs(t.total)}</td></tr></table>
    <button class="btn plum wide" type="button" data-close>Back to the store</button><p class="fine">Nothing was charged and nothing will be delivered.</p></div>`;
  $("cartDlg").scrollTop = 0;
}

function refresh() { drawStore(); drawCart(); save(); }

/* ---------- 8. Marketer page ---------- */
function drawPersonas() {
  $("personaGrid").innerHTML = PERSONAS.map(p => { const on = p.id === state.persona; return `<button class="persona" type="button" data-persona="${p.id}" aria-pressed="${on}"><span class="top">${p.type}</span><span class="thumbs">${p.items.slice(0, 3).map(i => picture(i, 120)).join("")}</span><span class="body"><b>${p.name}</b><i>${p.who}</i>${p.basis}<span class="pick" style="display:block">${on ? "Showing in the store" : "Show in the store"}</span></span></button>`; }).join("");
  const p = PERSONAS.find(x => x.id === state.persona);
  $("personaNow").innerHTML = p
    ? `<span>Store now features: ${p.items.map(i => byId(i).name).join(", ")}.</span><a class="btn plum" href="#featured">See it in the store</a><button class="btn line" type="button" data-persona="">Clear persona</button>`
    : `<span>No persona chosen. The store shows its general picks: ${DEFAULT_FEATURE.items.map(i => byId(i).name).join(", ")}.</span>`;
}

function drawPlanner() {
  $("planGrid").innerHTML = TOOLS.map(t => { const s = state.plan[t.id]; return `<article class="plan"><h3>${t.name}<span class="badge ${t.line}">${t.line}</span></h3><p>${t.line === "ATL" ? "Above-the-line." : "Below-the-line."} ${t.why}</p>
    <label for="p-${t.id}">Plan</label><textarea id="p-${t.id}" data-plan="${t.id}" data-f="plan">${esc(s.plan)}</textarea>
    <div class="two"><div><label for="w-${t.id}">When</label><select id="w-${t.id}" data-plan="${t.id}" data-f="when">${MONTHS.map(m => `<option ${m === s.when ? "selected" : ""}>${m}</option>`).join("")}</select></div>
    <div><label for="c-${t.id}">Budget (Rs.)</label><input id="c-${t.id}" type="number" min="0" step="500" value="${s.cost}" data-plan="${t.id}" data-f="cost"></div></div></article>`; }).join("");
  drawBudget();
}
function drawBudget() {
  const sum = l => TOOLS.filter(t => t.line === l).reduce((n, t) => n + state.plan[t.id].cost, 0), a = sum("ATL"), b = sum("BTL"), all = a + b;
  $("budget").innerHTML = `<b>Total sample budget: ${rs(all)}</b><div class="bar" aria-hidden="true">${a ? `<i style="flex:${a};background:var(--plum)"></i>` : ""}${b ? `<i style="flex:${b};background:var(--sand)"></i>` : ""}</div>
    <div class="key"><span style="--c:var(--plum)">Above-the-line ${rs(a)}${all ? ` (${Math.round(a / all * 100)}%)` : ""}</span><span style="--c:var(--sand)">Below-the-line ${rs(b)}${all ? ` (${100 - Math.round(a / all * 100)}%)` : ""}</span></div>`;
}

function drawShareForm() {
  const s = state.share;
  $("shareForm").innerHTML = `<fieldset><div class="two"><div><label for="s-ours">Warm Evening sales (Rs.)</label><input id="s-ours" type="number" min="0" value="${s.ours}"></div><div><label for="s-total">Total industry sales (Rs.)</label><input id="s-total" type="number" min="1" value="${s.total}"></div></div></fieldset>` +
    s.rivals.map((r, i) => `<div class="two"><div><label for="s-n${i}">Competitor ${i + 1}</label><input id="s-n${i}" maxlength="40" value="${esc(r[0])}"></div><div><label for="s-v${i}">Its sales (Rs.)</label><input id="s-v${i}" type="number" min="0" value="${r[1]}"></div></div>`).join("");
  drawShare();
}
const pct = n => (n > 0 && n < 0.01 ? "<0.01" : +n.toFixed(2)) + "%";
function drawShare() {
  const s = state.share, known = s.ours + s.rivals.reduce((n, r) => n + r[1], 0);
  const fail = !(s.total > 0) ? "Enter total industry sales above zero." : known > s.total ? `The companies add up to ${rs(known)}, which is more than the industry total. Raise the total or lower a sales figure.` : "";
  $("shareLine").className = fail ? "msg bad" : "";
  if (fail) { $("shareBig").textContent = "–"; $("shareLine").textContent = fail; $("shareChart").innerHTML = ""; return; }
  const share = s.ours / s.total * 100;
  $("shareBig").textContent = pct(share);
  $("shareLine").textContent = `${rs(s.ours)} ÷ ${rs(s.total)} × 100 = ${pct(share)}`;
  const rows = [["Warm Evening", s.ours], ...s.rivals.map((r, i) => [r[0] || `Competitor ${i + 1}`, r[1]]), ["Everyone else", s.total - known]];
  const max = Math.max(...rows.map(r => r[1]));
  $("shareChart").innerHTML = rows.map(([n, v], i) => `<div class="${i ? "" : "us"}" title="${esc(n)}: ${rs(v)}"><span class="name">${esc(n)}</span><span class="track"><i style="width:calc((100% - 72px) * ${v / max})"></i>${pct(v / s.total * 100)}</span></div>`).join("");
}
$("shareForm").addEventListener("input", () => {
  const num = id => Math.max(0, Number($(id).value) || 0);
  state.share = { ours: num("s-ours"), total: num("s-total"), rivals: state.share.rivals.map((_, i) => [$("s-n" + i).value, num("s-v" + i)]) };
  drawShare(); save();
});
$("planGrid").addEventListener("input", e => {
  const { plan, f } = e.target.dataset;
  state.plan[plan][f] = f === "cost" ? Math.max(0, Number(e.target.value) || 0) : e.target.value;
  drawBudget(); save();
});
$("planReset").addEventListener("click", () => { state.plan = fresh().plan; drawPlanner(); save(); toast("Planner reset"); });
$("flash1").addEventListener("click", () => { state.flashTest = Date.now() + 60000; save(); tick(); });
$("flashDay").addEventListener("click", () => { state.flashTest = 0; save(); tick(); });

/* ---------- 9. Page switching and start-up ---------- */
function route() {
  const target = $(location.hash.slice(1)) || $("store"), view = target.closest(".view") || $("store");
  document.querySelectorAll(".view").forEach(v => { v.hidden = v !== view; });
  document.querySelectorAll("nav a").forEach(a => a.toggleAttribute("aria-current", false));
  const link = document.querySelector(`nav a[href="#${view.id === "marketer" ? "marketer" : target.id === "story" ? "story" : "shop"}"]`);
  link.setAttribute("aria-current", "page");
  if (target === view) window.scrollTo(0, 0); else target.scrollIntoView();
}
window.addEventListener("hashchange", route);

document.addEventListener("click", e => {
  const b = e.target.closest("button");
  if (e.target.matches("dialog")) {                       // a click on the dark area closes the window
    const r = e.target.getBoundingClientRect();
    if (e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom) e.target.close();
    return;
  }
  if (!b) return;
  const d = b.dataset;
  if ("close" in d) b.closest("dialog").close();
  else if (d.add) add(d.add);
  else if (d.view) openProduct(d.view);
  else if (d.filter) { filter = d.filter; drawStore(); document.querySelector(`[data-filter="${filter}"]`).focus(); }
  else if (d.qty) { state.cart[d.qty] += Number(d.by); if (state.cart[d.qty] < 1) delete state.cart[d.qty]; if (!Object.keys(state.cart).length) { state.coupon = ""; couponNote.text = ""; } refresh(); const again = document.querySelector(`[data-qty="${d.qty}"][data-by="${d.by}"]`); if (again) again.focus(); }
  else if (d.up) { const n = state.cart[d.up + ":std"]; delete state.cart[d.up + ":std"]; state.cart[d.up + ":plus"] = (state.cart[d.up + ":plus"] || 0) + n; refresh(); toast("Upgraded to " + byId(d.up).plus.name); }
  else if ("persona" in d) { state.persona = d.persona; drawPersonas(); refresh(); const again = document.querySelector(`.persona[data-persona="${d.persona}"]`); if (again) again.focus(); }
  else if (b.id === "openCart") { drawCart(); $("cartDlg").showModal(); }
  else if (b.id === "order") placeOrder();
});
document.addEventListener("submit", e => {
  if (e.target.id === "couponForm") { e.preventDefault(); applyCoupon($("coupon").value); }
  if (e.target.id === "addForm") { e.preventDefault(); add(e.target.dataset.id + ":" + new FormData(e.target).get("v")); }
});
document.addEventListener("change", e => { if (e.target.id === "usePts") { state.usePoints = e.target.checked; refresh(); $("usePts").focus(); } });

const planOf = t => Object.assign({ plan: t.plan, when: t.when, cost: t.cost }, state.plan[t.id]);
state.plan = Object.fromEntries(TOOLS.map(t => [t.id, planOf(t)]));
if (state.flashTest && Date.now() - state.flashTest > 3600000) state.flashTest = 0;   // an old test run is forgotten
flashWasOn = flashOn();
$("partnerGrid").innerHTML = PARTNERS.map(p => `<article class="partner"><h3>${esc(p.name)}</h3><p>${p.what}</p><dl><dt>Why it does not compete</dt><dd>${p.fit}</dd><dt>Customers we share</dt><dd>${p.same}</dd><dt>Joint promotion</dt><dd>${esc(p.plan)}</dd><dt>Who gains what</dt><dd>${p.win}</dd></dl></article>`).join("");
refresh(); drawPersonas(); drawPlanner(); drawShareForm(); tick(); route();
setInterval(tick, 1000);
