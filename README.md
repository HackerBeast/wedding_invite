# Varun & Snehal — Wedding Invitation Website

A lightweight, bilingual wedding invitation website built with plain HTML, CSS and JavaScript. It is designed for GitHub Pages and uses only the photographs and devotional artwork supplied for this invitation.

## Preview locally

No build step or package installation is required.

1. Download or clone this repository.
2. Open a terminal in the project folder.
3. Run:

   ```bash
   python -m http.server 8000
   ```

4. Open <http://localhost:8000> in your browser.

You can also open `index.html` directly, but using the local server is closer to the deployed experience.

## Publish with GitHub Pages

1. Create a new GitHub repository, for example `varun-snehal-wedding`.
2. Upload all files and folders from this project to the repository root. Keep the `assets` folder beside `index.html`.
3. Commit the files to the `main` branch.
4. On GitHub, open **Settings → Pages**.
5. Under **Build and deployment**, choose **Deploy from a branch**.
6. Select the `main` branch and the `/ (root)` folder, then save.
7. Wait for GitHub Pages to finish deploying. Your site address will look like:

   `https://YOUR-USERNAME.github.io/YOUR-REPOSITORY/`

8. Open the published link on a phone and a computer to check the layout.

## Social sharing preview

The project includes `assets/social-preview.webp`. After you know your GitHub Pages address, edit `index.html` and replace both occurrences of:

- `https://YOUR-USERNAME.github.io/YOUR-REPOSITORY/assets/social-preview.webp`

with the full URL for your deployed preview image. Commit that edit. Social platforms may cache previews, so a change can take time to appear in an already-shared link.

## Editing the invitation

- All English and Marathi page copy is in `index.html` in matching `data-en` and `data-mr` attributes. The “A little glimpse of us” section is a five-photo carousel with previous/next controls, slide dots, keyboard arrows and touch swiping. The “Your Courteous” / “आपले विनीत” family roll-call and “Welcoming” / “स्वागतोत्सुक” hosts section follow it.
- The language toggle and lightweight scroll reveals are in `script.js`.
- Colours, typography, spacing and responsive layout are in `styles.css`.
- Website photographs and the invitation-derived Shri Gajanan crop are in `assets/`.

Keep each English/Marathi text pair aligned when editing. The current layout uses relative asset paths (`./assets/...`) so it works from a GitHub Pages project URL as well as from the repository root.

## Included assets

- `couple-plum.webp` — opening couple photograph
- `groom-portrait.webp` and `bride-portrait.webp` — individual portraits
- `couple-traditional.webp` and the two garden photographs — gallery
- `shree-gajanan.png` — cropped directly from the supplied Marathi invitation artwork
- `social-preview.webp` — Open Graph / social sharing preview image

The original full invitation scan and the supplied video are not placed on the public page. The site does not contain RSVP collection, guest login, maps, a countdown, autoplay, music, analytics or external APIs. Google Fonts is used for typography; system fallbacks are specified in CSS.

## Accessibility and performance notes

- The language selector is keyboard-operable and exposes its current state with `aria-pressed`.
- The page updates the document language when switching between English and Marathi.
- Photos include descriptive alternative text and below-the-fold photos are lazy-loaded. The glimpse carousel has native horizontal-scroll fallback behavior if JavaScript is unavailable.
- Reduced-motion preferences are respected; content remains visible when JavaScript or animation observers are unavailable.
- The site has no build process, server-side code, secret keys or database.
