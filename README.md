# KnowFood

Type or scan the barcode of a packed food and see its Nutri-Score, calories, sugar, fat, protein, salt and ingredients.

**[Open the live site](https://abhinav0919.github.io/knowFood/)**

Built with plain HTML, CSS and JavaScript. No framework, no build step, no API key. The data comes from [Open Food Facts](https://world.openfoodfacts.org).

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

| File | Job |
|---|---|
| `index.html` | The page |
| `style.css` | Colours, layout and phone view |
| `script.js` | Barcode drawing, API request, result, recent products, camera |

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
