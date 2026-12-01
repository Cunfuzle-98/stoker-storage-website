# Stoker Storage Website (`storage-site/`)

This folder contains a complete, ready-to-edit static website for Stoker Storage LLC.
It uses plain HTML, CSS, and a tiny bit of JavaScript — **no special software, no build steps, and no paid hosting required.**

---

## 1. How to Preview the Website on Your Computer

You can view the site right now without uploading anything:

1. Open the `storage-site` folder on your computer.
2. Double-click **`index.html`**.
3. It will open in your normal web browser (Chrome, Edge, Safari, or Firefox).
4. Click the navigation links at the top (`Home`, `Spaces & Prices`, `About`, `FAQ`, `Contact`) to preview all five pages, or click **Join the Waitlist** to open the Google Form.

> **Tip:** Whenever you save an edit to any file, switch back to your browser and press **Refresh** (`Ctrl+R` on Windows, `Cmd+R` on Mac) to see your change immediately.

---

## 2. What Files Are Inside This Folder

| File | What it controls |
| :--- | :--- |
| `assets/site-config.js` | **Start here!** Business name, legal name, phone, email, general location (`location`), visit address note (`addressNote`), access note, Facebook link, customer agreement PDF link (`agreementUrl`), and Google Form waitlist keys (`waitlistFormUrl`, `waitlistFormSpaceEntryId`). Editing this ONE file updates every page. |
| `index.html` | Home page (hero, waitlist notice, highlights, pricing at a glance). |
| `spaces.html` | "Spaces & Prices" page. Storage is priced per vehicle or item. All waitlist and "Ask Us" buttons link directly to the prefilled Google Form. |
| `about.html` | The business story and general location. |
| `contact.html` | Primary Google Form waitlist button, direct contact options (call/text, Facebook, customer agreement PDF), and the backup email (`mailto:`) form ("Or email us"). |
| `faq.html` | Frequently asked questions, using the owner's answers. |
| `assets/styles.css` | Colors, fonts, spacing, and mobile layout. Brand colors are at the top under `:root`. |
| `assets/site.js` | Fills in the business info, builds prefilled Google Form waitlist URLs, runs the mobile menu, and builds the backup email form. Normally you do not edit this. |

---

## 3. How the Site Describes the Business

- **Heated barn storage** in a `6,000 sq ft` pole barn with a concrete floor, just outside Roanoke, Indiana. It is **not** climate controlled.
- **No units, no gate, no office, no locks, no lighting claims.** The barn has no unattended access; visits are by appointment only.
- **Street address is intentionally not published** on the website. Pages show `Just outside Roanoke, IN` and note that the exact address is given when a visit is booked.
- Security cameras are on site and are **not** continuously monitored.
- Stores cars and trucks, plus boats, campers, RVs, trailers and personal items. Priced **per vehicle or item** (boats about $6 per foot of overall length (OAL), quoted case by case).
- All heated indoor spots are pending for 2026-27 (larger items are full just for this season), so the call to action is **Join the Waitlist** and follow Facebook for availability updates.

## 4. Waitlist Form & `assets/site-config.js` Keys

- The primary waitlist is a **Google Form** whose responses go to the **Leads** sheet.
- The `mailto:` form on `contact.html` ("Or email us") is kept as a backup for visitors who prefer email.
- Key settings in `assets/site-config.js`:
  - `waitlistFormUrl` — Google Form URL used for the top-nav **Join the Waitlist** button on every page and all **Join the Waitlist** / **Ask Us** buttons across `index.html`, `spaces.html`, `about.html`, and `contact.html`.
  - `waitlistFormSpaceEntryId` — Google Form entry ID (`entry.1182651989`) used to prefill the space selection (`Car/truck`, `Boat`, `Camper/RV/trailer`, `Personal items`, `Outdoor parking`).
  - `agreementUrl` — Customer agreement PDF export link.
  - `location` — General location (`Just outside Roanoke, IN`); the street address is intentionally omitted.
  - `addressNote` — Visit privacy note shown near contact and visit details.

## 5. Public URL Placeholder

Each HTML page includes Open Graph tags, a canonical link, and `LocalBusiness` JSON-LD using `https://stokerstorage.com` as a placeholder URL until the final public URL is confirmed. Update those URLs in the `<head>` of all five HTML files once the live domain is final.

## 6. Images

Images are in `assets/images/`: the logo (header), a favicon, and the barn photo (home hero and About page). Vehicle license plates must be blurred in any photo you add.

---

## 7. Putting Your Website Online

Follow the companion guide **`git-github-guide.md`** (next to this folder) for plain-English steps to upload this website to GitHub and publish it free with GitHub Pages.
