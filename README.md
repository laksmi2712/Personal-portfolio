# Santhana Lakshmi — Personal Developer Portfolio

A responsive, accessible personal portfolio website built with semantic HTML5, modern CSS3, and vanilla JavaScript.

🔗 **Live Site:** https://laksmi2712.github.io/Personal-portfolio/

## 📸 Preview

![Portfolio Screenshot](images/portfolio-preview.png)

## ✨ Features

- **Responsive Mobile-First Design:** Adapts cleanly across mobile phones, tablets, and desktops with a collapsible mobile navigation menu.
- **Interactive Project Filtering:** Filter featured projects by technology (`All`, `HTML/CSS`, `JavaScript`).
- **Live GitHub Repositories (`fetch` & `async/await`):** Dynamically loads public repositories from the GitHub REST API, sorted by stars and recent updates, complete with loading/error states and a language filter dropdown.
- **Dark & Light Theme Persistence:** Swaps CSS custom properties via a theme toggle and remembers user preference in `localStorage`.
- **Accessible Validated Contact Form:** Client-side validation for name, email format, and minimum 20-character message length with `aria-live` feedback, keyboard focus rings, and 90+ Lighthouse accessibility score.

## 🛠️ Tech Stack

- **Frontend:** HTML5, CSS3 (Custom Properties, Flexbox, CSS Grid), Vanilla JavaScript (ES6+)
- **APIs & Storage:** GitHub REST API, Web Storage API (`localStorage`)
- **Deployment:** GitHub Pages

## 📚 What I Learned

- Fetching asynchronous data with `fetch` and `async/await` while handling loading and network error states gracefully.
- Implementing client-side form validation with `event.preventDefault()`, live error clearing, and accessible ARIA attributes.
- Auditing contrast, keyboard tab order, and SEO metadata using Chrome DevTools Lighthouse and deploying a static site on GitHub Pages.
