// ===============================================
// script.js - everything KnowFood does
//   1. draw the barcode while you type
//   2. ask Open Food Facts about the product
//   3. show the product
//   4. remember recent products
//   5. scan with the camera (only where the browser can)
// ===============================================

const API = "https://world.openfoodfacts.org/api/v3.6/product/";

// Ask only for what we show, so the answer is small on slow internet
const FIELDS = "product_name,brands,quantity,categories,ingredients_text," +
               "image_front_small_url,nutriscore_grade,nutrient_levels,nutrition";

const form        = document.querySelector("#form");
const input       = document.querySelector("#barcode");
const button      = document.querySelector("#btn");
const statusText  = document.querySelector("#status");
const result      = document.querySelector("#result");
const bars        = document.querySelector("#bars");
const recentTitle = document.querySelector("#recentTitle");
const recentBox   = document.querySelector("#recent");

// Small helper: make an element with a class and text.
// textContent (not innerHTML) keeps text from the API safe.
function make(tag, className, text) {
  const el = document.createElement(tag);
  if (className) el.className = className;
  if (text !== undefined) el.textContent = text;
  return el;
}

function setStatus(text, isError) {
  statusText.textContent = text;
  statusText.classList.toggle("error", Boolean(isError));
}


// ---------- 1. Draw the barcode ----------
// EAN-13: each digit is 7 thin columns, 1 = black, 0 = white.
// The left half uses pattern L or G. The first digit decides which.
const L = ["0001101", "0011001", "0010011", "0111101", "0100011", "0110001", "0101111", "0111011", "0110111", "0001011"];
const PARITY = ["LLLLLL", "LLGLGG", "LLGGLG", "LLGGGL", "LGLLGG", "LGGLLG", "LGGGLL", "LGLGLG", "LGLGGL", "LGGLGL"];

const invert  = (code) => code.replace(/./g, (c) => (c === "1" ? "0" : "1"));
const reverse = (code) => code.split("").reverse().join("");

function drawBars(digits) {
  // 12 digits (American UPC) is an EAN-13 with a 0 in front
  const code = (digits.length === 12 ? "0" + digits : digits).slice(-13);
  const parity = PARITY[Number(code[0]) || 0];
  let columns = [];

  function add(pattern, className) {
    for (const c of pattern) columns.push(c === "1" ? className : null);
  }

  add("101", "");
  for (let i = 1; i <= 12; i++) {
    if (i === 7) add("01010", "");
    if (code[i] === undefined) {
      add("0100100", "empty");               // digit not typed yet
    } else {
      const left  = L[code[i]];
      const right = invert(left);
      if (i > 6) add(right, "");
      else add(parity[i - 1] === "L" ? left : reverse(right), "");
    }
  }
  add("101", "");

  bars.replaceChildren();
  columns.forEach(function (className, x) {
    if (className === null) return;
    const rect = document.createElementNS("http://www.w3.org/2000/svg", "rect");
    rect.setAttribute("x", x);
    rect.setAttribute("width", 1.02);
    rect.setAttribute("height", 40);
    if (className) rect.setAttribute("class", className);
    bars.appendChild(rect);
  });
}

// The last digit of a barcode is a check digit. It catches typing mistakes.
function checkDigitOk(code) {
  const digits = code.split("").map(Number).reverse();
  const sum = digits.reduce((total, d, i) => total + d * (i % 2 ? 3 : 1), 0);
  return sum % 10 === 0;
}


// ---------- 2. Ask Open Food Facts ----------
// Returns the product, or null when the barcode is not in the database.
async function fetchProduct(barcode) {
  const response = await fetch(`${API}${barcode}.json?fields=${FIELDS}`, {
    signal: AbortSignal.timeout(20000)
  });
  if (response.status === 404) return null;
  if (!response.ok) throw new Error("server");
  const data = await response.json();
  return data.product || null;
}

async function lookUp() {
  const barcode = input.value.replace(/[\s-]/g, "");
  result.hidden = true;

  if (!/^\d{8,14}$/.test(barcode)) {
    setStatus("A barcode has 8 to 14 digits and no letters.", true);
    input.focus();
    return;
  }

  button.disabled = true;
  recentBox.inert = true;
  setStatus("Looking it up...");

  try {
    const product = await fetchProduct(barcode);
    if (product) {
      setStatus("");
      showProduct(product);
      remember(barcode, product.product_name || barcode);
    } else if (checkDigitOk(barcode)) {
      setStatus("Open Food Facts does not have this product yet.", true);
    } else {
      setStatus("No product found. One digit looks wrong, so check the number again.", true);
    }
  } catch (error) {
    setStatus(error.message === "server"
      ? "Open Food Facts is not answering right now. Try again in a minute."
      : "Could not reach Open Food Facts. Check your internet and try again.", true);
  } finally {
    button.disabled = false;
    recentBox.inert = false;
  }
}


// ---------- 3. Show the product ----------
const ROWS = [
  { key: "energy-kcal",   name: "Calories", unit: "kcal", className: "big" },
  { key: "fat",           name: "Fat" },
  { key: "saturated-fat", name: "of which saturated", sub: true },
  { key: "sugars",        name: "Sugar" },
  { key: "proteins",      name: "Protein" },
  { key: "salt",          name: "Salt" }
];

const GRADE_TEXT = {
  a: "A is the best letter a food can get.",
  b: "B is a good score.",
  c: "C is an average score.",
  d: "D is a poor score.",
  e: "E is the lowest letter a food can get."
};

function buildProduct(product) {
  const box = make("div", "product");

  if (product.image_front_small_url) {
    const img = make("img");
    img.src = product.image_front_small_url;
    img.alt = "Front of the packet";
    img.height = 240;
    img.onerror = () => img.remove();
    box.append(img);
  }

  box.append(make("h2", "", product.product_name || "Product without a name"));
  const line = [product.brands, product.quantity].filter(Boolean).join(", ");
  if (line) box.append(make("p", "brand", line));

  // The API can also answer "unknown" or "not-applicable"
  const grade = String(product.nutriscore_grade).toLowerCase();
  if (GRADE_TEXT[grade]) {
    const list = make("ol", "grades");
    list.setAttribute("aria-hidden", "true");
    for (const letter of "abcde") {
      list.append(make("li", letter + (letter === grade ? " on" : ""), letter.toUpperCase()));
    }
    box.append(list, make("p", "grade-text", "Nutri-Score: " + GRADE_TEXT[grade]));
  } else {
    box.append(make("p", "grade-text", "This product has no Nutri-Score."));
  }
  return box;
}

function buildTable(product) {
  const set = (product.nutrition && product.nutrition.aggregated_set) || {};
  const nutrients = set.nutrients || {};
  const levels = product.nutrient_levels || {};
  const table = make("table", "facts");
  const body = make("tbody");

  for (const row of ROWS) {
    const item = nutrients[row.key];
    if (!item || item.value == null) continue;

    const tr = make("tr", row.className);
    const name = make("th", row.sub ? "sub" : "", row.name);
    name.scope = "row";

    // "~" means the value was estimated from the ingredients
    const about = item.modifier === "~" ? "about " : "";
    const value = about + Number(item.value.toFixed(row.unit ? 0 : 1)) + " " + (row.unit || "g");
    const level = levels[row.key] || "";

    tr.append(name, make("td", "", value), make("td", level, level && level[0].toUpperCase() + level.slice(1)));
    body.append(tr);
  }

  if (!body.children.length) return make("p", "", "Nobody has added nutrition values for this product yet.");

  const per = String(set.per || "100g").replace(/(\d)([a-z])/i, "$1 $2");
  table.append(make("caption", "", "Nutrition in " + per), body);
  return table;
}

function buildText(product) {
  const box = make("div", "wide");
  if (product.ingredients_text) {
    box.append(make("h3", "", "Ingredients"), make("p", "", product.ingredients_text));
  }
  if (product.categories) {
    box.append(make("h3", "", "Found under"), make("p", "", product.categories));
  }
  return box;
}

function showProduct(product) {
  result.replaceChildren(buildProduct(product), buildTable(product));
  const text = buildText(product);
  if (text.children.length) result.append(text);
  result.hidden = false;
  result.focus({ preventScroll: true });
  result.scrollIntoView();
}


// ---------- 4. Recent products ----------
const SAMPLES = [
  { code: "8901058000290", name: "Maggi" },
  { code: "8901262151306", name: "Amul Kool Cafe" },
  { code: "3017620422003", name: "Nutella" }
];

function readRecent() {
  try {
    const saved = JSON.parse(localStorage.getItem("knowfoodRecent"));
    return Array.isArray(saved) ? saved : [];
  } catch (error) {
    return []; // storage is blocked or broken: just show the samples
  }
}

function remember(code, name) {
  const list = readRecent().filter((item) => item.code !== code);
  list.unshift({ code, name });
  try {
    localStorage.setItem("knowfoodRecent", JSON.stringify(list.slice(0, 5)));
  } catch (error) {
    return;
  }
  showRecent();
}

function showRecent() {
  const recent = readRecent();
  recentTitle.textContent = recent.length ? "You looked at" : "No packet nearby? Try one of these";
  recentBox.replaceChildren();
  for (const item of recent.length ? recent : SAMPLES) {
    const b = make("button", "", item.name);
    b.type = "button";
    b.addEventListener("click", () => useCode(item.code));
    recentBox.append(b);
  }
}

function useCode(code) {
  input.value = code;
  drawBars(code);
  lookUp();
}


// ---------- 5. Camera ----------
// BarcodeDetector is built into Chrome on Android. Elsewhere the button stays hidden.
const scanBtn = document.querySelector("#scanBtn");
const scanner = document.querySelector("#scanner");
const camera  = document.querySelector("#camera");

if ("BarcodeDetector" in window && navigator.mediaDevices) scanBtn.hidden = false;

async function scan() {
  let stream;
  try {
    stream = await navigator.mediaDevices.getUserMedia({ video: { facingMode: "environment" } });
  } catch (error) {
    setStatus("The camera did not open. Allow it in the browser, or type the number.", true);
    return;
  }

  let found = "";
  try {
    const detector = new BarcodeDetector({ formats: ["ean_13", "ean_8", "upc_a"] });
    setStatus("");
    scanner.showModal();
    camera.srcObject = stream;
    await camera.play();

    while (scanner.open && !found) {
      const codes = await detector.detect(camera);
      if (codes.length) found = codes[0].rawValue;
      else await new Promise((done) => setTimeout(done, 200));
    }
  } catch (error) {
    if (scanner.open) setStatus("Scanning did not work here. Type the number instead.", true);
  } finally {
    stream.getTracks().forEach((track) => track.stop()); // always switch the camera off
    camera.srcObject = null;
    scanner.close();
  }
  if (found) useCode(found);
}


// ---------- Start ----------
form.addEventListener("submit", function (event) {
  event.preventDefault();
  if (!button.disabled) lookUp();
});
input.addEventListener("input", () => drawBars(input.value.replace(/\D/g, "").slice(0, 14)));
scanBtn.addEventListener("click", scan);
document.querySelector("#closeScan").addEventListener("click", () => scanner.close());

drawBars("");
showRecent();
