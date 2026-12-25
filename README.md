# KnowFood

Type or scan the barcode of a packed food and see its Nutri-Score, calories, sugar, fat, protein, salt and ingredients.

**[Open the live site](https://abhinav0919.github.io/knowFood/)**

Built with plain HTML, CSS and JavaScript. No framework, no build step, no API key. The data comes from [Open Food Facts](https://world.openfoodfacts.org).

![KnowFood home page with an empty barcode and the number box](screenshots/desktop-home.png)

**Contents:** [Why I made it](#why-i-made-it) | [Screenshots](#screenshots) | [What it does](#what-it-does) | [Run it](#run-it-on-your-computer) | [How it works](#how-it-works) | [The API](#the-api) | [Design](#design) | [Known limits](#known-limits) | [What changed](#what-changed-in-the-december-2026-update)

## Why I made it

The nutrition table on a packet is printed small and is hard to compare. Every packet also has a barcode, and Open Food Facts already has the details of many products behind that number. KnowFood joins the two: type the number, read the label in large letters.

## Screenshots

**A product on a computer**

![Nutella result with photo, Nutri-Score E, nutrition table and ingredients](screenshots/desktop-result.png)

**On a phone**

<p>
  <img src="screenshots/phone-home.png" width="260" alt="KnowFood home page on a phone">
  <img src="screenshots/phone-result.png" width="260" alt="Product result on a phone">
</p>

## What it does

- Draws the barcode as you type the number. A finished 13-digit code is a real EAN-13 barcode that a scanner can read.
- Shows calories, fat, saturated fat, sugar, protein and salt in a table like the one on a packet, with a Low, Moderate or High mark where Open Food Facts gives one.
- Shows the Nutri-Score letter from A to E, the ingredients and the product type.
- Scans with the camera in browsers that have `BarcodeDetector`, such as Chrome on Android. In other browsers the button stays hidden.
- Remembers your last 5 products in your own browser.
- Uses the barcode's check digit to tell a typing mistake apart from a product that is missing in the database.
- Works on phones, with a keyboard, and with reduced motion turned on.

## Try these barcodes

| Barcode | Product |
|---|---|
| `8901058000290` | Maggi |
| `8901262151306` | Amul Kool Cafe |
| `3017620422003` | Nutella |

## Run it on your computer

```bash
git clone https://github.com/Abhinav0919/knowFood.git
```

Open the folder in VS Code and start `index.html` with the Live Server extension. You need internet, because the product data is online.

## How it works

```mermaid
flowchart LR
    A[Type or scan] --> B{8 to 14 digits?}
    B -- No --> C[Explain the mistake]
    B -- Yes --> D[Ask Open Food Facts]
    D --> E{Found?}
    E -- Yes --> F[Show the product]
    E -- No --> G{Check digit OK?}
    G -- Yes --> H[Product is not in the database]
    G -- No --> I[A digit is probably wrong]
```

1. `drawBars` turns the digits into black and white columns and draws them as an SVG.
2. `lookUp` checks the number, then `fetchProduct` asks Open Food Facts. It gives up after 20 seconds.
3. `buildProduct`, `buildTable` and `buildText` make the three parts of the result. A row with no value is left out.
4. `remember` saves the product in `localStorage`, so it shows under "You looked at".

### Messages you can see

| Message | Meaning |
|---|---|
| A barcode has 8 to 14 digits and no letters. | The number cannot be a barcode |
| No product found. One digit looks wrong... | Not found, and the check digit does not match |
| Open Food Facts does not have this product yet. | The number is fine, but nobody has added the product |
| Open Food Facts is not answering right now. | Their server has a problem |
| Could not reach Open Food Facts. | No internet, or the request took too long |

### Files

| File | Job |
|---|---|
| `index.html` | The page |
| `style.css` | Colours, layout and phone view |
| `script.js` | Barcode drawing, API request, result, recent products, camera |
| `screenshots/` | Pictures for this README |
| `.github/workflows/screenshots.yml` | Takes those pictures again from the live site |

## The API

```
https://world.openfoodfacts.org/api/v3.6/product/<barcode>.json?fields=...
```

Only the fields the page shows are requested, which keeps the answer small on slow internet.

| Field | Used for |
|---|---|
| `product_name`, `brands`, `quantity` | Name and pack size |
| `image_front_small_url` | Photo |
| `nutriscore_grade` | Letter from A to E |
| `nutrition.aggregated_set.nutrients` | Calories, fat, saturated fat, sugar, protein, salt |
| `nutrient_levels` | Low, Moderate or High |
| `ingredients_text`, `categories` | Text under the table |

## Design

The page looks like a food packet: biscuit-packet yellow, black printing ink, a white label, and a nutrition table with thick lines. The only other colours are the Nutri-Score letters. The font is [Archivo](https://fonts.google.com/specimen/Archivo).

## Known limits

- Some products, mostly local ones, are missing or half filled in Open Food Facts.
- The camera button needs `BarcodeDetector`. Firefox and Safari on iPhone do not have it, so there you type the number.
- Nutri-Score compares similar foods. It does not say how much of a food is fine for you.

## What changed in the December 2026 update

- **Nutrition values are back.** Version 3.6 of the API moved them from `nutriments` to `nutrition.aggregated_set`, so the old page could no longer show calories, sugar or fat.
- A missing product now says so. Before, it showed "Server error (404)".
- Products with an "unknown" Nutri-Score no longer get a badge.
- Axios was replaced with the browser's own `fetch`, so there is no outside script to load.
- New design, camera scanning, recent products and check digit.

## What I learned

- An API can change its answer format, so a missing field should be noticed and not silently skipped
- How EAN-13 barcodes store digits as bars, and how the check digit is calculated
- `async` / `await`, timeouts, and different messages for different errors
- Using `textContent` so text from an API cannot run as code

## Ideas for later

- [ ] Search by product name
- [ ] Compare two products side by side
- [ ] Hindi version

## Credits

Product data is from [Open Food Facts](https://world.openfoodfacts.org), under the [Open Database License](https://opendatacommons.org/licenses/odbl/1-0/). Volunteers fill it in, so it can be incomplete or wrong. If you have an allergy, trust the packet.

Made by **Abhinav Pandey**: [GitHub](https://github.com/Abhinav0919), [LinkedIn](https://www.linkedin.com/in/abhinav-pandey19)
