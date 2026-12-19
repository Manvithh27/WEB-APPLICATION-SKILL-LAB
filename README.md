# Password Strength Educator (PassGuard Educator)

An interactive, privacy-first cybersecurity education website designed to teach students how to create strong passwords and passphrases **without collecting, storing, logging, or transmitting real passwords**.

Built with pure **HTML5, CSS3, and Vanilla JavaScript** — zero backend, zero database, zero external dependencies, and ready to open locally in Chrome or deploy straight to GitHub Pages.

> **Privacy First:** Your practice inputs are analyzed locally and are never stored or transmitted. Never enter real passwords.

---

## Features

1. **Interactive Password Strength Analyzer**
   - Real-time client-side analysis with show/hide toggle, clear button, and fictional practice sample chips.
   - Five strength categories: **Very Weak**, **Weak**, **Moderate**, **Strong**, and **Very Strong**.
   - Length- and pattern-first heuristic engine aligned with modern guidance (does **not** treat uppercase letters, numbers, or special characters as mandatory).
   - Inspects password length, common passwords (with leetspeak normalization), famous phrases, predictable suffixes/years/dates, repeated characters/chunks, alphabetical & numerical sequences, keyboard walks, word repetition, and passphrase structure.
   - Includes a clear disclaimer that heuristic strength ratings do **not** guarantee real-world account security.

2. **Secure Passphrase Generator**
   - Generates random passphrases of **4 to 8 words** from a curated offline wordlist.
   - Uses cryptographically secure browser randomness (`window.crypto.getRandomValues`) with **rejection sampling** to avoid modulo bias.
   - Refuses to silently fall back to `Math.random()` if Web Crypto is unavailable.
   - Optional word separators (`-`, space, `_`, `.`, `/`, or none) and optional word capitalization toggle.
   - Displays word count, character length, wordlist size, and approximate entropy estimate.
   - Regenerate, Copy (with safe offline fallback), and Clear buttons. Nothing is auto-saved.

3. **Password Comparison Lab**
   - Side-by-side comparison of two fictional passwords or passphrases.
   - Preset fictional comparison pairs (e.g., *Complex Short vs. Long Passphrase*).
   - Shows relative strength estimate, length difference, predictability warnings, and plain-language explanations.

4. **Passphrase Educator & Cybersecurity Pillars**
   - Explains what a passphrase is, why length multiplies guessing resistance, why unrelated words matter, passwords vs. passphrases, and common password mistakes.
   - Interactive fictional examples that load straight into the analyzer.
   - Expandable cards covering **Password Managers**, **Multi-Factor Authentication (MFA)**, **Phishing Prevention**, **Password Reuse**, **Account Protection**, and **Strong Passphrase Creation**.

5. **Interactive 12-Question Security Quiz**
   - Multiple-choice questions spanning password length, passphrases, reuse, credential stuffing, phishing, password managers, MFA, randomness, breach response, strength meters, and privacy hygiene.
   - Progress bar, live score, immediate feedback with explanations, animated final score ring, full question review, and Restart Quiz button.

6. **Modern Responsive UI**
   - Premium dark cybersecurity theme (deep navy, electric blue, purple gradients, cyan highlights, glassmorphism) plus a working **Dark / Light Mode** toggle.
   - Responsive across desktop, laptop, tablet, and mobile with an accessible mobile navigation menu.
   - Keyboard-accessible controls, ARIA live regions, skip link, and `prefers-reduced-motion` support.

---

## Technologies Used

- **HTML5** (semantic landmarks, accessibility attributes, CSP meta policy)
- **CSS3** (custom properties, CSS Grid, Flexbox, glassmorphism, dark/light themes)
- **Vanilla JavaScript (ES6+)** (Web Crypto API, IntersectionObserver, DOM APIs)
- **No external frameworks, libraries, fonts, CDNs, or APIs**

---

## Project Structure

```text
password-strength-educator/
├── index.html   # Semantic structure and all 7 sections
├── style.css    # Theme variables, glassmorphism UI, responsive layout
├── script.js    # Local analyzer, wordlist, CSPRNG generator, comparison & quiz
└── README.md    # Documentation and deployment instructions
```

---

## Installation & Local Preview

No Node.js, Python, npm, server, or API keys are required.

1. Download or clone this repository:
   ```bash
   git clone https://github.com/<your-username>/password-strength-educator.git
   ```
2. Open the project folder.
3. Double-click **`index.html`** (or right-click → **Open with → Google Chrome**).

---

## Usage Instructions

1. **Analyzer:** Enter a *fictional* practice password or click a sample chip to inspect pattern flags, weaknesses, positive signals, and suggestions.
2. **Generator:** Pick 4–8 words, choose an optional separator, and click **Generate Passphrase**. Use **Clear** when finished.
3. **Compare:** Click a preset pair or type two fictional strings to see why length and unpredictability beat short symbol-heavy patterns.
4. **Learn:** Read the Passphrase Educator table, click fictional examples to test them, and expand the six Cybersecurity Pillar cards.
5. **Quiz:** Answer all 12 questions for instant explanations, your final score, and a full review.
6. **Theme & Privacy:** Toggle dark/light mode in the top-right bar, or click **Clear All Practice Inputs** in the Privacy section anytime.

---

## Privacy & Safety Features

- **Zero backend or database** — everything executes in your browser.
- **Strict Content Security Policy** (`connect-src 'none'`, `form-action 'none'`) blocks network requests.
- **No input storage** — entered passwords, comparison samples, generated phrases, and quiz answers are never saved to `localStorage`, `sessionStorage`, cookies, or IndexedDB. *(Only your optional Dark/Light display preference is saved under `pse_theme_preference`.)*
- **No console logging or analytics** — zero tracking scripts and zero input logging.
- **Self-verifiable** — open browser DevTools (**Network**, **Application**, and **Console** tabs) while using the site to confirm zero outgoing requests and zero stored inputs.

---

## Deploying to GitHub Pages

1. Create a new public repository on GitHub (for example: `password-strength-educator`).
2. Upload or push all four files (`index.html`, `style.css`, `script.js`, `README.md`) to the root of the `main` branch:
   ```bash
   git init
   git add index.html style.css script.js README.md
   git commit -m "Initial commit: Password Strength Educator"
   git branch -M main
   git remote add origin https://github.com/<your-username>/password-strength-educator.git
   git push -u origin main
   ```
3. On GitHub, go to **Settings → Pages**.
4. Under **Build and deployment → Source**, choose **Deploy from a branch**.
5. Select branch **`main`** and folder **`/ (root)`**, then click **Save**.
6. Wait ~1–2 minutes. Your live site will be published at:
   `https://<your-username>.github.io/password-strength-educator/`

All stylesheet and script paths are relative (`style.css`, `script.js`), so everything works seamlessly on GitHub Pages subpaths.

---

## Educational Disclaimer

This project is intended strictly for educational demonstrations. Strength scores are heuristic estimates against common guessing patterns and **do not guarantee account security**. Real-world protection relies on unique passwords per account, a reputable password manager, phishing awareness, and multi-factor authentication (MFA).
