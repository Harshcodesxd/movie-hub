# 🎬 MovieHub

A clean, responsive movie and series search web app built with **Vanilla JavaScript**, **Tailwind CSS**, and the **OMDb API**. Search for any title, browse the poster grid, and open a dedicated detail view for full cast, plot, and IMDb ratings.

---

## ✨ Features

- **Live Search:** Query movies and series in real time using the OMDb API (`fetch` + `async/await`).
- **Two-Page Flow:** Click any movie card to navigate from `index.html` to `movie-details.html?id=<imdbID>` using `URLSearchParams`.
- **Detailed Movie View:** Displays poster, release date, age rating, runtime, genre, IMDb rating, full plot overview, director, writer, cast, language, country, and a direct link to IMDb.
- **Responsive Design & Animations:** Mobile-friendly navigation menu, responsive poster grid, skeleton loading states, image fallback placeholders, and smooth CSS entrance transitions (`prefers-reduced-motion` supported).

---

## 🛠️ Tech Stack

- **HTML5**
- **Tailwind CSS** (v4 Browser CDN) & custom **CSS3** (`style.css`)
- **Vanilla JavaScript** (ES6+, DOM APIs, `fetch`, `URLSearchParams`)
- **OMDb API** for live movie and series metadata

---

## 📁 Project Structure

```plaintext
movie-hub/
├── index.html          # Main search & movie grid page
├── movie-details.html  # Individual movie detail page
├── script.js           # Search logic, card rendering & event delegation
├── movie-deatis.js     # Query param parsing & movie detail rendering
├── style.css           # Typography, keyframe animations & skeleton shimmer
└── README.md
```

---

## 🚀 Getting Started

No build step or installation required.

1. Clone the repository:
   ```bash
   git clone https://github.com/Harshcodesxd/movie-hub.git
   cd movie-hub
   ```
2. Open `index.html` in your browser (or launch with the **Live Server** extension in VS Code).

---

## 🔗 Links

- **Repository:** [github.com/Harshcodesxd/movie-hub](https://github.com/Harshcodesxd/movie-hub)
- **API:** [OMDb API](https://www.omdbapi.com/)
