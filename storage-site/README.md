# Stoker Storage Website (`storage-site/`)

This folder contains the static website for **Stoker Storage LLC** — heated indoor vehicle storage in a shared 60x100 pole barn just outside Roanoke, Indiana.
It uses plain HTML, CSS, and a small amount of JavaScript — **no special software, no build steps, and no paid hosting required.**

---

## 1. How to Preview the Website on Your Computer

1. Open the `storage-site` folder on your computer.
2. Double-click **`index.html`**.
3. It will open in your normal web browser (Chrome, Edge, Safari, or Firefox).
4. Use the top navigation (`Home`, `Spaces & Pricing`, `About`, `FAQ`, `Join Waitlist`) to preview all five pages.

> **Tip:** Whenever you save an edit to any file, switch back to your browser and press **Refresh** (`Ctrl+R` on Windows, `Cmd+R` on Mac) to see your change right away.

---

## 2. What Files Are Inside This Folder

| File | What it controls |
| :--- | :--- |
| `assets/site-config.js` | Shared contact info, address, Facebook link, access note, directions note, and current season status. Editing this file updates shared labels across all pages. |
| `index.html` | Home page (hero with barn photo, waitlist banner, barn highlights, security section, and per-vehicle pricing summary). |
| `spaces.html` | Spaces & Pricing page (per-vehicle car/truck introductory rate, boat pricing, outdoor parking placeholder, prepay special, fees, and policies). |
| `about.html` | Business story (draft pending owner confirmation), barn details, contact info, and barn photos. |
| `faq.html` | Frequently Asked Questions (availability, pricing, heating, insurance, battery tenders, barn cats, key policy, access, payments, and rules). |
| `contact.html` | Waitlist / contact inquiry form (opens email), direct contact links, move-in steps, and directions. |
| `assets/styles.css` | Layout, fonts, spacing, and colors. Brand color variables are at the top under `:root`. |
| `assets/site.js` | Small helper script for shared config fields, mobile menu, optional photo placeholders, and the waitlist email form. |

---

## 3. Logos & Photo Files

### Already uploaded in `storage-site/assets/`
- `assets/logo-horizontal-cropped.png` — used in the header navigation on every page.
- `assets/logo-square-cropped.png` — used as the browser favicon, social preview image, and footer logo.
- `assets/barn-wide-blurred.jpg` — used as the hero photo on `index.html` and barn photo on `about.html` (checked for readable license plates; visible plates are blurred).

### Still need to be uploaded
The pages already include placeholder references for these two image files (they fall back cleanly to a text box until uploaded):
- `assets/barn-camera.jpg` — security and facility section on `index.html` and `about.html`.
- `assets/all-spots-pending.png` — seasonal waitlist banner on `index.html` and `spaces.html`.

When you upload those files into `storage-site/assets/` using those exact filenames, they will appear on the site automatically.
**Photo rule:** Always blur license plates in any vehicle photo before uploading.

---

## 4. Items Pending Owner Confirmation

These items are either held back or shown as draft / "Coming soon" until confirmed by Chase and Emma Joann Stoker:

- **About-us story** in `about.html` — currently uses the approved-pending draft text; edit or confirm as needed.
- **Tagline** — none added yet.
- **Outdoor parking price** — marked "Coming soon" on `spaces.html` and `index.html`.
- **Next season's rate** and whether to keep showing prices while indoor spots are pending.
- **Directions** from US-24 / I-69 or a nearby landmark — currently marked "Coming soon" in `assets/site-config.js`.
- **Access times** beyond "by appointment" — currently only lists "By appointment."
- **Brand colors** — currently charcoal/slate pulled from the monochrome logo with a warm amber accent in `assets/styles.css`.
- **Additional payment methods** (such as Venmo or online cards) if added later.

---

## 5. Putting Your Website Online

Follow the companion guide **`git-github-guide.md`** in the repository root for plain-English, step-by-step instructions to edit files on GitHub and publish with GitHub Pages.
