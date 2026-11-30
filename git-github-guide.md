# Beginner's Guide to Git, GitHub, and Putting Your Website Online

Welcome! If you have never used Git or GitHub before, you are in the right place. This guide walks you through everything step by step in plain English — **no coding tools or command-line typing required.**

By the end of this guide, you will have:
- A free GitHub account
- Your Stoker Storage website uploaded safely to the cloud
- Your website live on the internet for free using **GitHub Pages**
- Your buddy added so they can help manage or host the site
- The confidence to edit prices, contact details, or text anytime right in your web browser

---

## 1. What Are Git and GitHub? (And How Are They Different?)

People often say "Git" and "GitHub" together, which makes them sound like the same thing. They are closely related, but they do two different jobs:

- **Git** is a *version-tracking tool*. Think of it like an extra-smart "Save" and "Track Changes" system for a folder of files. Every time you save a milestone, Git takes a snapshot of your entire website so you can see what changed, when it changed, and undo mistakes if needed.
- **GitHub** is a *website* (`https://github.com`) that stores your Git-tracked folders online in the cloud. Think of it like Google Drive or Dropbox, built specifically for websites and code. GitHub also gives you:
  - A web editor so you can change files from any computer
  - Safe sharing so a helper (a "collaborator") can work on the site with you
  - **GitHub Pages**, a free feature that turns your uploaded HTML files into a real, public website

**In one sentence:** *Git is the tool that remembers every version of your files; GitHub is the website where those files live online.*

> **Good news:** Because GitHub has a built-in web interface, you do **not** need to install Git on your computer to get your website online today.

---

## 2. Create a Free GitHub Account

1. Open your web browser and go to **[https://github.com](https://github.com)**.
2. Click the **Sign up** button in the top-right corner.
3. Enter your **email address**, create a strong **password**, and pick a **username**.
   - *Tip:* Your username will appear in your free GitHub website address (for example, `https://yourusername.github.io/storage-site`), so pick something clean and professional — like your business name or your own name (using letters, numbers, and hyphens only, no spaces).
4. Complete the quick human-verification puzzle and click **Create account**.
5. Check your email inbox for a verification code from GitHub and enter it on the website.
6. If GitHub asks a few survey questions (like team size or goals), you can pick any answer or click **Skip personalization** at the bottom.
7. Make sure you select the **Free** plan — everything you need for this website is 100% free.

---

## 3. Create a New Repository (No Command Line Needed)

On GitHub, every project lives inside a **repository** (often called a **repo**). A repository is simply an online project folder that keeps your website files and their full save history together.

1. Make sure you are signed in to GitHub.
2. In the top-right corner of the page, click the **`+`** icon and choose **New repository**.
3. Fill out the short form:
   - **Repository name:** Type a short, simple name with no spaces, such as `storage-website` (or your business name, like `stoker-storage-website`).
   - **Description (optional):** Something simple like `Website for Stoker Storage`.
   - **Public vs. Private:** Choose **Public**.
     - *Why Public?* A website is meant to be seen by the public anyway, and GitHub's free **GitHub Pages** web hosting requires a Public repository on the Free plan. (Never put private passwords or customer credit card info inside a public repository.)
   - **Initialize this repository:** Leave the checkboxes unchecked for now (no README, no `.gitignore`, no license needed — your `storage-site` folder already has its own `README.md`).
4. Click the green **Create repository** button.

You will now see a page with setup options. Ignore the technical command-line boxes — we are going to use the simple drag-and-drop uploader!

---

## 4. Upload Your `storage-site` Files (Drag and Drop) & Make Your First Commit

Before uploading, make sure you have filled in your business details in `storage-site/assets/site-config.js` (or you can upload first and edit them on GitHub later — either order works!).

### Step-by-step upload:

1. On your new empty repository page, look for the blue text link near the top that says **"uploading an existing file"** and click it.
   - *(If your repository already has files in it later, you can reach this same screen anytime by clicking **Add file** -> **Upload files**.)*
2. Open the **`storage-site`** folder on your computer in Finder (Mac) or File Explorer (Windows).
3. **Important:** Open *inside* the `storage-site` folder so you can see:
   - `index.html`
   - `spaces.html`
   - `about.html`
   - `contact.html`
   - `faq.html`
   - `README.md`
   - the `assets` folder (which holds `styles.css`, `site-config.js`, and `site.js`)
4. Select **all of those files and the `assets` folder together**, then drag and drop them into the big **"Drag files here to add them to your repository"** box on GitHub.
   - *Why drag the contents instead of the outer `storage-site` folder?* Because GitHub Pages looks for `index.html` at the very top level of your repository to know what your home page is.
5. Wait a few seconds until all the filenames finish loading in the list below the box.

### What is a "Commit"?

At the bottom of the upload page, you will see a box labeled **Commit changes**.

A **commit** is like pressing **"Save" with a short sticky note** attached. Instead of overwriting your old files forever, GitHub saves a dated snapshot of your project along with your note explaining what you added or changed. If you ever make a mistake later, you can look back at your past commits to see what changed.

6. In the first text box (the commit summary), type a short description such as:
   ```text
   Upload first version of Stoker Storage website
   ```
7. Leave **"Commit directly to the `main` branch"** selected.
8. Click the green **Commit changes** button.

GitHub will process the files for a few seconds and then show your repository's file list! Double-check that `index.html` is visible right there in the main list, along with the `assets` folder.

---

## 5. Turn On GitHub Pages (Make the Site Live!)

**GitHub Pages** is GitHub's free web hosting service. It reads your `index.html` and other pages and gives you a real web link anyone can visit on a phone or computer.

1. Inside your repository on GitHub, click the **Settings** tab near the top (it has a small gear icon).
2. In the left sidebar, scroll down and click **Pages** (under the "Code and automation" section).
3. Under **Build and deployment**:
   - **Source:** Make sure **Deploy from a branch** is selected.
   - **Branch:** Click the dropdown that currently says `None` and choose **`main`**.
   - **Folder:** Leave it set to **`/ (root)`**.
4. Click **Save**.
5. Wait **1 to 3 minutes**, then refresh the Settings -> Pages screen.
6. A banner will appear at the top saying:
   > **"Your site is live at `https://YOUR-USERNAME.github.io/YOUR-REPO-NAME/`"**
7. Click **Visit site** to see your live website!

*(Optional for later: If you buy a custom domain name like `www.yourstoragebusiness.com`, your buddy can connect it right here on this same **Settings -> Pages** page under **Custom domain**.)*

---

## 6. Give Your Buddy Access as a Collaborator

If a friend or developer is helping you host the site, connect a custom domain, or make design updates, you can invite them as a **collaborator** without ever sharing your GitHub password.

1. Ask your buddy for their **GitHub username** (or the email address linked to their GitHub account).
2. Open your repository on GitHub and click the **Settings** tab.
3. In the left sidebar, click **Collaborators** (under "Access").
   - *Note:* GitHub may ask you to re-enter your password or verification code to confirm it is really you.
4. Click the green **Add people** button.
5. Type your buddy's GitHub username or email address, select them from the dropdown list, and click **Add [name] to this repository**.
6. GitHub sends them an email invitation. Once they click **Accept invitation**, they can view and edit files, help set up hosting or a custom domain, and keep the site updated with you.

> **You stay in control:** As the repository owner, you can return to **Settings -> Collaborators** at any time to see who has access or remove someone with one click.

---

## 7. How to Edit a Page Later (Using the Pencil Icon)

You do not need special software to update your phone number, access details, or prices after the site is live. You can edit any file directly on GitHub:

### Example: Updating your business info or a price

1. Go to your repository on GitHub.
2. Click the file you want to edit:
   - To change your **business name, phone, email, address, or access note** across the whole site, click **`assets`**, then click **`site-config.js`**.
   - To change a **price**, click **`spaces.html`** (the Spaces & Prices page).
   - To edit your **story** or **FAQ answers**, click **`about.html`** or **`faq.html`**.
3. Look at the top-right corner of the file preview box and click the **pencil icon** (hovering over it says **Edit this file**).
4. Click into the text and make your change.
   - *Tip for `site-config.js`:* Only change the words **inside** the quotation marks (`"..."`), and keep the quotes and commas at the end of each line.
   - *Tip for HTML files:* Only change the visible text between the angle-bracket tags (for example, change `$40 / month` to `$45 / month`, leaving `<td>` and `</td>` untouched).
5. When you are done, click the green **Commit changes...** button in the top-right corner.
6. A pop-up asks for a short commit message — type what you changed (for example, `Update phone number` or `Change indoor car price to $45`).
7. Leave **"Commit directly to the `main` branch"** selected and click **Commit changes**.

### Watching your change go live

- GitHub Pages automatically rebuilds your live website whenever you commit a change.
- Wait **1 to 2 minutes**, then open your live website and refresh the page.
- *Don't see your change yet?* Your browser may be showing a saved ("cached") copy. Try a **hard refresh**:
  - **Windows:** Press `Ctrl + Shift + R` (or `Ctrl + F5`)
  - **Mac:** Press `Cmd + Shift + R`

---

## 8. Plain-English Glossary

You will run into these six terms whenever people talk about Git and GitHub. Here is what each one actually means:

| Term | Plain-English Meaning |
| :--- | :--- |
| **Repository** ("repo") | Your project's online folder on GitHub. It holds all your website files plus the complete history of every change ever saved. |
| **Commit** | A saved snapshot of your changes, paired with a short message describing what you updated (like hitting "Save" with a sticky note). |
| **Branch** | A separate working copy/timeline of your project inside the same repository. Most simple websites only use one main timeline called `main`. Teams sometimes create a second branch to test a big redesign before merging it into `main`. |
| **Clone** | Downloading a full copy of a GitHub repository onto your own computer so you can edit it locally with Git. |
| **Push** | Sending (uploading) commits you saved on your computer *up* to GitHub so GitHub has your latest changes. |
| **Pull** | Fetching (downloading) the newest changes from GitHub *down* to your computer — for example, grabbing updates your buddy made so your local copy stays in sync. |

---

## 9. Optional: Using the Command Line Later

> **This entire section is 100% optional.** Everything in Sections 2–7 above works forever using just the GitHub website. You only need the command line if you later want to edit many files on your own computer and sync them to GitHub quickly.

### One-time setup (if you ever want to try it)

1. Install Git from [https://git-scm.com/downloads](https://git-scm.com/downloads) (or install the beginner-friendly visual app **GitHub Desktop** from [https://desktop.github.com](https://desktop.github.com), which gives you buttons instead of typing commands!).
2. Open your computer's terminal app (**Terminal** on Mac, **Git Bash** or **PowerShell** on Windows) and tell Git your name and email so your commits are labeled properly:

```bash
git config --global user.name "Your Name"
git config --global user.email "your-email@example.com"
```

### Everyday command-line workflow

1. **Download your repository once (`clone`):**
   Replace the URL below with your repository's real link from GitHub's green **<> Code** button.
   ```bash
   git clone https://github.com/YOUR-USERNAME/YOUR-REPO-NAME.git
   cd YOUR-REPO-NAME
   ```

2. **Get any changes your buddy made (`pull`):**
   ```bash
   git pull
   ```

3. **Edit your files** on your computer using any text editor and save them.

4. **Check which files you changed (`status`):**
   ```bash
   git status
   ```

5. **Prepare and save a snapshot (`add` and `commit`):**
   ```bash
   git add .
   git commit -m "Describe what you changed here"
   ```
   - `git add .` tells Git to include all modified files in this save.
   - `git commit -m "..."` saves the snapshot with your short note.

6. **Upload your saved commits to GitHub (`push`):**
   ```bash
   git push
   ```
   Within 1–2 minutes, GitHub Pages will automatically publish your updated website!
