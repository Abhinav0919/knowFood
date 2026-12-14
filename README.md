<div align="center">

# 🥫 KnowFood

**Know your food better.**
Type the barcode of any packed food and see its Nutri-Score, calories, sugar, fat, protein and ingredients in one place.

[![Live Demo](https://img.shields.io/badge/Live_Demo-Open_App-2ea44f?style=for-the-badge)](https://abhinav0919.github.io/knowFood/)

![HTML](https://img.shields.io/badge/HTML5-E34F26?style=flat&logo=html5&logoColor=white)
![CSS](https://img.shields.io/badge/CSS3-1572B6?style=flat&logo=css3&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=flat&logo=javascript&logoColor=black)
![Axios](https://img.shields.io/badge/Axios-5A29E4?style=flat&logo=axios&logoColor=white)
![Open Food Facts](https://img.shields.io/badge/Data-Open_Food_Facts-85744C?style=flat)

</div>

---

## 📑 Contents

- [Screenshots](#-screenshots)
- [Features](#-features)
- [What you can see](#-what-you-can-see)
- [Built with](#%EF%B8%8F-built-with)
- [How to run](#-how-to-run)
- [Try these barcodes](#-try-these-barcodes)
- [How it works](#%EF%B8%8F-how-it-works)
- [Project structure](#-project-structure)
- [Things I learned](#-things-i-learned)
- [Ideas for later](#-ideas-for-later)
- [Credits](#-credits)
- [Author](#-author)

## 📸 Screenshots

<p align="center">
  <img width="49%" alt="KnowFood screenshot 1" src="https://github.com/user-attachments/assets/8232b02d-e078-4c07-a91f-8a050b951863" />
  <img width="49%" alt="KnowFood screenshot 2" src="https://github.com/user-attachments/assets/c7aef9df-b886-4469-a3ec-42e90773b92b" />
</p>

## ✨ Features

- 🔍 Search a product by its barcode
- ⌨️ Press **Enter** or click **Get Details**
- 🟢 Nutri-Score badge with color (A = best, E = worst)
- 🗂️ Nutrition details shown as easy info cards
- ✅ Input check with a clear error message for a wrong barcode
- ⏳ Loading, "not found" and "no internet" messages
- 🔒 The button is disabled while a search is running, so it can't be clicked twice
- 🧭 Sidebar with Home, GitHub and LinkedIn links
- 📱 Responsive design: the sidebar moves to the top on small screens

## 🧾 What you can see

For each product the app shows its image, name, brand and Nutri-Score, plus these info cards (nutrition values are per 100 g):

| Card | What it shows |
|------|---------------|
| Brand | Who makes the product |
| Quantity | Pack size |
| Calories | Energy in kcal |
| Sugar | Sugar in grams |
| Fat | Fat in grams |
| Protein | Protein in grams |
| Salt | Salt in grams |
| Categories | Product type, such as snacks or spreads |
| Ingredients | The full ingredient list |

### Nutri-Score

| Grade | Meaning |
|:-----:|---------|
| **A** | Best nutritional quality |
| **B** | Good |
| **C** | Average |
| **D** | Poor |
| **E** | Worst nutritional quality |

## 🛠️ Built with

- **HTML** for the page structure
- **CSS** for the styling and responsive layout
- **JavaScript** for the app logic
- [**Axios**](https://axios-http.com/) for API requests
- [**Open Food Facts API**](https://openfoodfacts.github.io/openfoodfacts-server/api/) for product data

## 🚀 How to run

1. Download or clone this repository:
   ```bash
   git clone https://github.com/Abhinav0919/knowFood.git
   ```
2. Open the folder in VS Code.
3. Open `index.html` with the Live Server extension (or just open it in your browser).
4. Type a barcode and click **Get Details**.

> [!NOTE]
> You need an internet connection, because the data comes from the API. No API key or sign-up is needed.

## 🧪 Try these barcodes

- `3017620422003`
- `8901262151306`

You can find more barcodes on the back of any packed food, or browse [Open Food Facts](https://world.openfoodfacts.org).

## ⚙️ How it works

```mermaid
flowchart LR
    A[Type barcode] --> B{Valid?<br/>8 to 14 digits}
    B -- No --> C[Show error]
    B -- Yes --> D[Request to Open Food Facts<br/>with Axios]
    D --> E{Product found?}
    E -- No --> F[Show 'not found']
    E -- Yes --> G[buildFacts]
    G --> H[showResult]
```

1. You type a barcode and click the button (or press Enter).
2. The app checks that the barcode is valid (8 to 14 digits).
3. It sends a request to the Open Food Facts API with Axios:
   ```
   https://world.openfoodfacts.org/api/v3.6/product/<barcode>.json
   ```
4. The details are put in a list (`buildFacts`).
5. The page shows the product image, name, brand, Nutri-Score and the info cards (`showResult`).

## 📁 Project structure

```
knowFood/
├── index.html   # Page layout: sidebar, search box and result area
├── style.css    # Styles, Nutri-Score colors and responsive layout
├── script.js    # Fetching data, building the info cards and error handling
└── README.md
```

## 📚 Things I learned

- Fetching data from an API with `async` / `await`
- Handling errors with `try` / `catch` / `finally`
- Building page elements with JavaScript (`createElement`, `appendChild`)
- Using `forEach` to show a list of items
- Making a responsive layout with `@media`

## 💡 Ideas for later

- [ ] Scan barcodes with the phone camera
- [ ] Search products by name, not just barcode
- [ ] Save recent searches
- [ ] Compare two products side by side
- [ ] Dark mode

> [!NOTE]
> Open Food Facts is filled in by volunteers, so some products have missing information. If a detail is missing, its card is not shown.

## 🙏 Credits

Product data is from [Open Food Facts](https://world.openfoodfacts.org) and is available under the [Open Database License (ODbL)](https://opendatacommons.org/licenses/odbl/1-0/).

## 👤 Author

**Abhinav Pandey**

[![GitHub](https://img.shields.io/badge/GitHub-Abhinav0919-181717?style=flat&logo=github)](https://github.com/Abhinav0919)
[![LinkedIn](https://img.shields.io/badge/LinkedIn-abhinav--pandey19-0A66C2?style=flat&logo=linkedin)](https://www.linkedin.com/in/abhinav-pandey19)

<div align="center">

⭐ If you found this project useful, give it a star!

</div>
