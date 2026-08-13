# Comp Fin Advisory Services — Website

Plain HTML/CSS/JS. No build step, no framework, no cost. Three pages
(`index.html`, `services.html`, `about.html`) share `css/styles.css`
and `js/script.js`.

## 1. Find everything you need to change

Every placeholder is written as `EDIT_SOMETHING` in capitals, so you
can search the whole project for the word `EDIT_` and go through
them one by one. In VS Code: `Ctrl/Cmd+Shift+F` → search `EDIT_`.

Main things still worth reviewing:
- The 9 services in `services.html` and on the homepage are filled in with real names and drafted descriptions from your services banner — read through them and adjust the wording/bullets to match exactly how you'd describe each one.
- `EDIT_EMAIL@example.com`, `EDIT_PHONE`, `EDIT_ADDRESS` — in the footer of all 3 files and the contact section in `about.html`
- `EDIT_CLIENT_NAME_1..7` — in `index.html`, the scrolling client strip
- `EDIT_NAME_1..4`, `EDIT_ROLE`, `EDIT_ONE_LINE_CREDENTIAL` — in `index.html`, the team slider
- Firm story, stats, process text, credentials — in `about.html`
- The landscape photo banner on the homepage (see section 3 below)

## 2. Add / remove client names (the sliding strip)

In `index.html`, find `<div class="marquee-track">`. Each client is
one line:
```html
<span class="client-name">Your Client Name</span>
```
Add or delete lines freely — the script automatically duplicates the
list so the scroll loops seamlessly. If you'd rather show real client
logos instead of text names, replace the `<span>` with an `<img>` tag
pointing to a logo file (add logo images to a new `assets/` folder).

## 3. Add the landscape photo (beneath the header)

On the homepage only, right under the navigation bar, there's a wide
placeholder banner marked `EDIT_PHOTO`. Find this in `index.html`:
```html
<div class="photo-banner">
  <div class="photo-banner-label"> ... </div>
</div>
```
Replace the whole block with:
```html
<img class="photo-banner" src="assets/hero-photo.jpg" alt="Comp Fin Advisory Services">
```
Put your landscape (wide, not tall) photo in a new `assets/` folder
next to `index.html`. Aim for at least 1600px wide so it stays sharp
on large screens — a wide office, team, or skyline shot works well
here.

## 4. Add / remove team members (the profile slider)

Also in `index.html`, find `<div class="team-track">`. Each person is
one `.team-card` block:
```html
<div class="team-card">
  <div class="team-avatar">AK</div>       <!-- initials, or replace with <img src="assets/photo.jpg"> -->
  <h3>Full Name</h3>
  <div class="team-role">Their Role</div>
  <p class="team-bio">One line about them.</p>
</div>
```
Copy/paste the block to add someone, delete a block to remove someone.

To use real photos instead of initials: replace
`<div class="team-avatar">AK</div>` with
`<div class="team-avatar"><img src="assets/name.jpg" style="width:100%;height:100%;border-radius:50%;object-fit:cover;"></div>`.

## 5. Add / remove services (the big expanding buttons)

In `services.html`, each service is one `.service-item` block —
copy one, change the id, number, heading, and the two text columns
inside `.service-panel-inner`. No JavaScript changes are needed; the
expand/collapse behaviour is generic and reads any `.service-item`
automatically.

## 6. The homepage now has a few extra sections

Following NMR Capital Advisors' site as a reference, `index.html` now
also includes:
- **Credentials strip** — SEBI reg. no. and other numbers, right under the hero
- **About teaser** — a short blurb that links through to the full `about.html` page
- **Resources & Documents** — a grid of downloadable-document cards (grievance policy, fee terms, etc.)

For the document cards: once you have real PDF files, put them in a
new `assets/docs/` folder and change each card's `href="#"` to point
at the file, e.g. `href="assets/docs/grievance-policy.pdf"`.

## 7. The real logo is now in place

Your logo (from the PDF you sent) is now used in the header and
footer of all 3 pages, as `assets/logo.png` (and a sharper
`assets/logo@2x.png` for high-resolution screens).

- In the **header**, it shows in full color at 48px tall.
- In the **footer**, it's shown in white (via a CSS filter) so it's
  visible against the dark teal background. If you'd rather show it
  in full color there too, find `.footer-logo` in `css/styles.css`
  and delete the line `filter:brightness(0) invert(1);`.

To swap in a different logo later: replace `assets/logo.png` (and
`assets/logo@2x.png`) with your new file, keeping the same filenames
— no HTML changes needed. If the new logo has a very different width-
to-height ratio, you may want to adjust `.brand-logo` and
`.footer-logo` heights in `css/styles.css` so it doesn't look
stretched or tiny.

## 8. Preview it locally before publishing

Any of these works, from inside the `site` folder:
- Just double-click `index.html` to open it in a browser, or
- Run a tiny local server so relative links behave exactly like they
  will online: `python3 -m http.server 8000` then visit
  `http://localhost:8000`

## 9. Publish it for free, using your existing Google domain

Since your domain was bought through Google, **Firebase Hosting**
(also a Google product) is the smoothest free option — generous free
tier, free HTTPS, and it's built to point a domain you already own at
it.

1. Install Node.js if you don't have it, then in a terminal:
   ```
   npm install -g firebase-tools
   firebase login
   ```
2. Inside this `site` folder:
   ```
   firebase init hosting
   ```
   - Choose "Create a new project" (or use an existing Google Cloud/Firebase project)
   - Public directory: `.` (this folder itself, since `index.html` is already at the top level)
   - Configure as a single-page app: **No**
   - Set up automatic builds with GitHub: **No** (unless you want that later)
3. Deploy:
   ```
   firebase deploy
   ```
   You'll get a live `*.web.app` URL immediately.
4. Point your existing domain at it: in the Firebase console →
   **Hosting → Add custom domain**, enter your domain, and Firebase
   will show you exactly which DNS records to add. Add those records
   wherever your domain's DNS is managed (Google Domains records were
   migrated to Squarespace Domains in 2023–24, so if your domain was
   bought via Google Domains you'll likely manage DNS at
   squarespace.com/domains now — if it's still under Google, use
   Google Cloud DNS / Google Workspace's domain settings).
5. Firebase issues a free SSL certificate for the domain automatically
   — no extra step needed.

**Alternative (also free, no Google account needed):** GitHub Pages —
push this folder to a GitHub repository, enable Pages in the repo
settings, then add a `CNAME` DNS record at your domain registrar
pointing to `<yourusername>.github.io`.

## 10. Notes on the code

- No external JS libraries or frameworks — everything in `js/script.js` is plain vanilla JS.
- Fonts (Fraunces, IBM Plex Sans, IBM Plex Mono) load free from Google Fonts via the `<link>` tags in each page's `<head>`.
- The design respects `prefers-reduced-motion` and has visible keyboard focus states, so it stays accessible as you edit it.
