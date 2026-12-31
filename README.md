# Santhana Lakshmi — Personal Developer Portfolio

A responsive, accessible personal portfolio website built with semantic HTML5, modern CSS3, and vanilla JavaScript.

🔗 **Live Website:** https://laksmi2712.github.io/Personal-portfolio/

---

## 📸 Preview

![Portfolio Screenshot](images/mine.png)

*(Tip: Replace `images/mine.png` above with your full-page screenshot filename, such as `images/portfolio-preview.png`, once uploaded to your `images` folder.)*

---

## ✨ Key Features

- **Responsive Mobile-First Layout:** Clean, adaptable design across mobile, tablet, and desktop screens with a collapsible navigation menu.
- **Interactive Project Filtering:** Filter featured projects dynamically by category (`All`, `HTML/CSS`, `JavaScript`).
- **Live GitHub Repositories Integration:** Fetches real-time public repositories from the GitHub REST API (`fetch` & `async/await`), sorted by stars and recent updates, with loading/error handling and a dynamic programming language filter dropdown.
- **Dark & Light Theme Persistence:** Swaps CSS custom properties via a theme toggle button and saves user preference in `localStorage`.
- **Validated & Accessible Contact Form:** Client-side validation for name, email format, and a minimum 20-character message with `aria-live="polite"` status announcements, visible keyboard focus styles, and a 90+ Lighthouse accessibility score.

---

## 🛠️ Technologies Used

- **Frontend:** HTML5, CSS3 (Custom Properties, Flexbox, CSS Grid), Vanilla JavaScript (ES6+)
- **APIs & Storage:** GitHub REST API, Browser `localStorage` API
- **Hosting & Version Control:** Git, GitHub, GitHub Pages

---

## 📂 Project Structure

```text
Personal-portfolio/
├── index.html      # Semantic HTML structure & accessible contact form
├── style.css       # Responsive styles, CSS variables, light/dark themes & focus rings
├── script.js       # Project filters, GitHub API fetch, theme toggle & form validation
├── images/         # Portfolio images and screenshots
└── README.md       # Project documentation
