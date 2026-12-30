# Happy New Year 2027

<p>
  <img src="./src/assets/banner_website.png" alt="Happy New Year 2027 project banner" width="100%">
</p>

<div align="center">

[![React](https://img.shields.io/badge/React-19-61DAFB?logo=react&logoColor=white)](https://react.dev/)
[![Vite](https://img.shields.io/badge/Vite-8-646CFF?logo=vite&logoColor=white)](https://vite.dev/)
[![JavaScript](https://img.shields.io/badge/JavaScript-ES2024-F7DF1E?logo=javascript&logoColor=black)](https://developer.mozilla.org/docs/Web/JavaScript)
[![CSS3](https://img.shields.io/badge/CSS3-Responsive-1572B6?logo=css3&logoColor=white)](https://developer.mozilla.org/docs/Web/CSS)
[![ESLint](https://img.shields.io/badge/ESLint-10-4B32C3?logo=eslint&logoColor=white)](https://eslint.org/)

</div>

A responsive React web page created for the **2026/27 — 1DAW-S** course in *Lenguajes de Marcas y Sistemas de Gestión de Información*. Visitors enter an institutional email address and receive a New Year greeting only when their address appears in the project's allowlist.

---

## Table of Contents

- [Features](#features)
- [How It Works](#how-it-works)
- [Tech Stack](#tech-stack)
- [Project Structure](#project-structure)
- [Component Guide](#component-guide)
- [Assets](#assets)
- [Getting Started](#getting-started)
- [Available Scripts](#available-scripts)
- [Email Allowlist](#email-allowlist)
- [Styling and Responsive Design](#styling-and-responsive-design)
- [Production Build](#production-build)
- [Security Considerations](#security-considerations)
- [Customization](#customization)
- [Author](#author)

---

## Features

- Email verification with a normalized allowlist
- Case-insensitive and whitespace-tolerant matching
- Animated 2027 greeting for authorized addresses
- Clear denial message for unauthorized addresses
- Responsive header, form, background, and footer
- Accessible email label and keyboard-friendly form submission
- Strict mode-enabled React rendering
- Local JSON-based allowlist with no backend dependency
- Automated linting through ESLint

## How It Works

```text
User enters an email
        │
        ▼
Browser trims whitespace
        │
        ▼
Email is converted to lowercase
        │
        ▼
Email is compared with allowedEmails.json
        │
        ├── Match found ──────► 2027 greeting GIF
        │
        └── No match ─────────► Access denied message
```

Editing the input after a result clears the previous allowed or denied state, preventing stale feedback while the user types.

---

## Tech Stack

| Area | Technology |
| --- | --- |
| UI library | React 19 |
| Build tool | Vite 8 |
| Rendering | `react-dom/client` |
| Language | JavaScript (ES modules / JSX) |
| Styling | CSS3 |
| Validation tooling | ESLint 10 |
| React lint rules | `eslint-plugin-react-hooks`, `eslint-plugin-react-refresh` |
| Fonts | Google Fonts: DM Sans, Great Vibes, Montserrat, Playfair Display and Poppins |

---

## Project Structure

```text
HappyNewyear2027/
├── public/
│   └── (public static files)
├── src/
│   ├── assets/
│   │   ├── banner_website.png
│   │   ├── happy_new_year_2027.gif
│   │   ├── matrix.png
│   │   └── web_background.jpeg
│   ├── components/
│   │   ├── allowedEmails.json
│   │   ├── emailInput.jsx
│   │   ├── footer.jsx
│   │   └── header.jsx
│   ├── App.css
│   ├── App.jsx
│   └── main.jsx
├── .gitignore
├── eslint.config.js
├── index.html
├── package.json
├── vite.config.js
└── README.md
```

---

## Component Guide

### `main.jsx`

The application entry point:

- Imports the global stylesheet
- Imports the root `App` component
- Creates the React root on `#root`
- Wraps the application in `<StrictMode>`

### `App.jsx`

The page-level composition component. It renders the application in semantic sections:

```jsx
<header>
  <Header />
</header>
<main>
  <EmailInput />
</main>
<footer>
  <Footer />
</footer>
```

### `Header`

Defined in `src/components/header.jsx`.

- Displays `matrix.png` as the header image
- Shows the FP development course title
- Displays the course and language-markup module details
- Uses responsive, fluid typography and an overlay for legibility

### `EmailInput`

Defined in `src/components/emailInput.jsx`.

This is the main interactive component.

State:

| State | Values | Purpose |
| --- | --- | --- |
| `email` | string | Stores the email entered in the input |
| `status` | `allowed`, `denied`, or `null` | Controls the result shown after submission |

Behavior:

1. Prevents the browser from reloading the page on submit.
2. Trims the email address.
3. Converts it to lowercase.
4. Creates a JavaScript `Set` from the allowlist.
5. Sets the result to `allowed` or `denied`.
6. Shows the New Year GIF or an explanatory error message.

The native `type="email"` and `required` attributes provide basic browser validation. The component also includes a visually hidden label for assistive technology.

### `Footer`

Defined in `src/components/footer.jsx`.

- Presents the developer name and professional badge
- Links to the author's email address
- Links to the GitHub profile with secure external-link attributes
- Displays the technology stack and copyright

### `allowedEmails.json`

Defined in `src/components/allowedEmails.json`.

Contains the allowlisted email addresses in a JSON array under the `emails` property. Email checks are performed locally in the browser.

### `App.css`

Contains all application styles:

- Global reset and document layout
- Flexbox page structure
- Header styling and matrix image treatment
- Email form and verification states
- Greeting GIF presentation
- Footer layout and link cards
- Mobile breakpoint for smaller screens
- Reusable screen-reader-only accessibility utility

---

## Assets

| Asset | Usage |
| --- | --- |
| `matrix.png` | Header background image |
| `web_background.jpeg` | Main content background |
| `happy_new_year_2027.gif` | Authorized-user greeting |
| `banner_website.png` | Project banner, suitable for README or social preview use |

Assets located in `src/assets` are imported and bundled by Vite. Files in `public` remain accessible directly from the site root.

---

## Getting Started

### Prerequisites

- Node.js 20.19+ or 22.12+
- npm 10+

### Installation

```bash
# Clone the repository
git clone https://github.com/Juanakas/HappyNewyear2027.git

# Enter the project folder
cd HappyNewyear2027

# Install dependencies
npm install
```

### Run Locally

```bash
npm run dev
```

Vite will print the local development URL in the terminal, usually:

```text
http://localhost:5173/
```

---

## Available Scripts

| Command | Description |
| --- | --- |
| `npm run dev` | Start the Vite development server |
| `npm run build` | Create an optimized production build in `dist` |
| `npm run preview` | Preview the production build locally |
| `npm run lint` | Run ESLint across the project |

---

## Email Allowlist

The allowlist is stored in `src/components/allowedEmails.json`:

```json
{
  "emails": [
    "student@alumnatflorida.es",
    "tutor@florida-uni.es"
  ]
}
```

To add or remove an address:

1. Open `src/components/allowedEmails.json`.
2. Add or remove a string inside the `emails` array.
3. Keep every address in quotes and separate entries with commas.
4. Restart or refresh the Vite development server if needed.

Matching behavior:

- ` Name@AlumnatFlorida.es ` matches `name@alumnatflorida.es`
- Uppercase addresses are accepted
- Leading and trailing spaces are ignored

---

## Styling and Responsive Design

The interface uses a red, gold, green, and dark institutional color palette:

| Purpose | Example |
| --- | --- |
| Primary red | `#d91f3d` |
| Footer red | `#b81d24` |
| Accent yellow | `#fde047` |
| Dark green | `#102820` |
| Light background | `#f6f8fb` |

Important responsive techniques include:

- `clamp()` for scalable typography
- Flexible form rows
- CSS Grid and Flexbox layouts
- A `768px` media query for mobile background sizing
- `backdrop-filter` for the semi-transparent email card
- CSS transitions and hover states for interactive elements
- `overflow-wrap: anywhere` for long footer values

---

## Production Build

Generate and verify the production bundle:

```bash
npm run lint
npm run build
npm run preview
```

The build output is generated in the `dist` directory. Deploy the contents of `dist` to a static hosting provider such as GitHub Pages, Netlify, Vercel, or any standard web server.

> The current Vite configuration uses the default base path. Configure `base` in `vite.config.js` if the site will be hosted below a subdirectory.

---

## Security Considerations

This project is a front-end demonstration, not an authentication system.

- All allowlist addresses are visible to users in the browser bundle.
- The check does not prove an email owner's identity.
- No server-side verification or secure session is created.
- Anyone can inspect or modify the source, list, or browser code.

Do not use this implementation to protect private resources or sensitive data. For real access control, send verification through a backend provider and keep authorization rules on a trusted server.

---

## Customization

### Change the greeting

Replace `src/assets/happy_new_year_2027.gif` or change the import in `emailInput.jsx`.

### Change the visual header

Replace `src/assets/matrix.png` or update `Header` in `src/components/header.jsx`.

### Change the main background

Replace `src/assets/web_background.jpeg` or update the `main` background declaration in `src/App.css`.

### Change content or colors

- Page structure: `src/App.jsx`
- Form behavior: `src/components/emailInput.jsx`
- Header content: `src/components/header.jsx`
- Footer content: `src/components/footer.jsx`
- Styles and colors: `src/App.css`
- Page metadata: `index.html`

---

## Author

**Juan Clemente Guerrero de la Torre**

- Email: [jugude@alumnatflorida.es](mailto:jugude@alumnatflorida.es)
- GitHub: [https://github.com/Juanakas](https://github.com/Juanakas)

<p align="center">
  Built with React and Vite for the 2026/27 1DAW-S coursework.
</p>
