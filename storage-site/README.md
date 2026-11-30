# Self-Storage Website (`storage-site/`)

This folder contains a complete, ready-to-edit static website for Stoker Storage.
It uses plain HTML, CSS, and a tiny bit of JavaScript — **no special software, no build steps, and no paid hosting required.**

---

## 1. How to Preview the Website on Your Computer

You can view the site right now without uploading anything:

1. Open the `storage-site` folder on your computer.
2. Double-click **`index.html`**.
3. It will open in your normal web browser (Chrome, Edge, Safari, or Firefox).
4. Click the navigation links at the top (`Home`, `Spaces & Prices`, `About`, `FAQ`, `Join the Waitlist`) to preview all five pages.

> **Tip:** Whenever you save an edit to any file, switch back to your browser and press **Refresh** (`Ctrl+R` on Windows, `Cmd+R` on Mac) to see your change immediately.

---

## 2. What Files Are Inside This Folder

| File | What it controls |
| :--- | :--- |
| `assets/site-config.js` | **Start here!** Business name, phone, email, address, access note, Facebook link, and directions. Editing this ONE file updates every page. |
| `index.html` | Home page (hero, waitlist notice, highlights, pricing at a glance). |
| `units.html` | "Spaces & Prices" page. Storage is priced per vehicle; there are no unit sizes. |
| `about.html` | The business story (draft) and location. |
| `contact.html` | Contact details and the waitlist/inquiry form (opens the visitor's email app). |
| `faq.html` | Frequently asked questions, using the owner's answers. |
| `assets/styles.css` | Colors, fonts, spacing, and mobile layout. Brand colors are at the top under `:root`. |
| `assets/site.js` | Fills in the business info, runs the mobile menu, and builds the contact form email. Normally you do not edit this. |

---

## 3. Things the Owner Still Needs to Confirm

Look for text in `[BRACKETS]` and for yellow or blue "Owner note" boxes on the pages. Nothing here is published as fact until confirmed.

- **Tagline** and **year founded** (neither is on the site yet).
- **About story** in `about.html` (draft, awaiting approval).
- **Prices for outdoor parking, campers/RVs/trailers, and personal items** (`index.html` and `units.html`).
- **Whether to show prices** while all indoor spots are pending, and **next season's rate** (`units.html`).
- **Directions** from US-24 / I-69 or a landmark (`assets/site-config.js`, `directionsNote`).
- **Brand colors:** taken from the logo (navy `#001d42`, blue `#0150b9`) at the top of `assets/styles.css`. Confirm or change them. The amber button color is a design choice.
- Remove each "Owner note" box once its items are settled.

## 4. How the Site Describes the Business

- A shared, open, **heated** pole barn (60x100 ft, concrete floor). It is **not** climate controlled.
- **No units, no gate, no lighting claims.** The barn has no unattended access; visits are by appointment.
- Stores cars and trucks, plus boats, campers, RVs, trailers and personal items. Priced **per vehicle or item**.
- All heated indoor spots are pending for 2026-27 (larger items are full just for this season), so the call to action is **Join the Waitlist**.

## 5. Images

Images are in `assets/images/`: the logo (header), a favicon, and the barn photo (home hero and About page). Vehicle license plates must be blurred in any photo you add.

---

## 6. Putting Your Website Online

Follow the companion guide **`git-github-guide.md`** (next to this folder) for plain-English steps to upload this website to GitHub and publish it free with GitHub Pages.
