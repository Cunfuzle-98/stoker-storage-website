# Self-Storage Website (`storage-site/`)

This folder contains a complete, ready-to-edit static website for your self-storage business.
It uses plain HTML, CSS, and a tiny bit of JavaScript — **no special software, no build steps, and no paid hosting required.**

---

## 1. How to Preview the Website on Your Computer

You can view the site right now without uploading anything:

1. Open the `storage-site` folder on your computer.
2. Double-click **`index.html`**.
3. It will open in your normal web browser (Chrome, Edge, Safari, or Firefox).
4. Click the navigation links at the top (`Home`, `Units & Prices`, `About`, `FAQ`, `Reserve / Contact`) to preview all five pages.

> **Tip:** Whenever you save an edit to any file, switch back to your browser and press **Refresh** (`Ctrl+R` on Windows, `Cmd+R` on Mac) to see your change immediately.

---

## 2. What Files Are Inside This Folder

| File | What it controls |
| :--- | :--- |
| `assets/site-config.js` | **Start here!** Your business name, phone, email, address, hours, and directions. Editing this ONE file automatically updates every page on the website. |
| `index.html` | Home page (hero banner, short intro, highlights, popular unit preview). |
| `units.html` | Unit sizes and monthly prices table (currently has sample placeholder prices). |
| `about.html` | Your business story, facility promises, hours, and location. |
| `contact.html` | Contact details, directions placeholder, and reservation inquiry form. |
| `faq.html` | Frequently Asked Questions (access hours, insurance, move-in, payments, gate codes). |
| `assets/styles.css` | Colors, fonts, spacing, and mobile layout. (Brand colors are at the very top under `:root`.) |
| `assets/site.js` | Small helper script that fills in your business info, powers the mobile menu, and builds the contact form email. You do not normally need to edit this file. |

---

## 3. Where to Edit Your Business Info (Step-by-Step Checklist)

Open files in any plain text editor (Notepad on Windows, TextEdit in plain-text mode on Mac, VS Code, or directly on GitHub using the pencil icon).

### Step A — Update Shared Business Details (1 File)
Open **`assets/site-config.js`** and replace each placeholder inside the quotes (`"..."`):

- `businessName` — Your business name (replaces `[BUSINESS NAME]` on every page and browser tab)
- `tagline` — One-sentence description of your facility
- `phone` — Your phone number (also makes every phone link clickable on mobile!)
- `email` — Your business email (also sets where the contact form sends inquiries!)
- `streetAddress`, `cityStateZip`, `fullAddress` — Your street address
- `officeHours` — When staff are available in the office or by phone
- `accessHours` — When tenants can access units through the gate
- `serviceArea` — Your town, city, or county
- `yearFounded` & `ownerName` — Used on the About page
- `directionsNote` — Helpful landmark or highway directions

### Step B — Update Page-Specific Placeholders
After updating `assets/site-config.js`, check these four files:

1. **`units.html`**
   - Replace the sample monthly prices (`$49`, `$79`, `$119`, `$159`, `$199`, `$269`) with your real rates.
   - Add or remove rows to match the exact unit sizes you offer (and update "Drive-Up" or "Climate Controlled").
   - Remove the yellow "Placeholder Prices" notice box once your real prices are entered.
2. **`index.html`**
   - Update the "Starting at $49/mo / $119/mo / $199/mo" sample prices in the Popular Sizes section so they match `units.html`.
   - Optionally personalize the welcome paragraph (marked with `<!-- EDIT HERE -->`).
3. **`about.html`**
   - Replace the `[PLACEHOLDER STORY PARAGRAPH ...]` text with your real business story.
4. **`faq.html`**
   - Update the bracketed policy placeholders (`[POLICY PLACEHOLDER]`, `[BILLING DAY]`, `[ACCEPTED PAYMENTS]`, `[MOVE-OUT NOTICE]`) to match your rental agreement.
   - Remove the blue "Tip for the site owner" notice box when done.

### Optional Tweaks for Later
- **Colors:** Open `assets/styles.css` and edit `--color-primary` (navy) or `--color-accent` (amber button color) near the top of the file.
- **Google Map:** On `contact.html`, you can replace the dashed "Map & Directions Placeholder" box with a free embed code from Google Maps (`Share` -> `Embed a map`).
- **Contact Form Without Email App:** Right now the contact form opens the visitor's email app (`mailto:`), which works with zero setup. If you later want form submissions emailed straight to your inbox without opening their email app, you can connect a free form service like [Formspree](https://formspree.io) in `contact.html`.

---

## 4. Putting Your Website Online

Follow the companion guide **`git-github-guide.md`** (located right next to this folder) for plain-English, step-by-step instructions to upload this website to GitHub and publish it for free using GitHub Pages.
