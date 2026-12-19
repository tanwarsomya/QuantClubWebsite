# Stockholm Student Quantitative Fund — Website

The public website for the Stockholm Student Quantitative Fund (SSQF), the student-run quantitative fund at KTH. It introduces the fund and its four teams (Research & Trading, Development, Marketing & Sales and the Board), lists open positions, publishes articles and links to membership sign-up on Luma.

It is a plain static site in HTML, CSS and vanilla JavaScript, with no framework, no build step and no dependencies. The look is institutional and editorial: near-black and warm off-white sections, slate accents and light serif headings.

Live at [ssqf.se](https://ssqf.se).

---

## Contents

- [Project structure](#project-structure)
- [Where to change things](#where-to-change-things)
- [Running locally](#running-locally)
- [Pages](#pages)
- [Making changes](#making-changes)
- [Design system](#design-system)
- [Performance](#performance)
- [Deployment](#deployment)

---

## Project structure

```
├── index.html                   Home page
├── positions.html               Open positions
├── team-research-trading.html   Team pages, one per team
├── team-development.html
├── team-marketing.html
├── team-board.html
├── insight-petter-kolm.html     Article: fireside chat with Petter Kolm
├── css/
│   ├── base.css                 Colours, fonts, reset, type, buttons, scroll reveal   (every page)
│   ├── home.css                 Nav, hero and home page sections, footer              (every page)
│   └── pages.css                Inner pages: page header, positions, team pages, article (every page except index.html)
├── js/
│   ├── logo.js                  Inserts the logo mark and wordmark into [data-logo]
│   ├── reveal.js                Fades sections in the first time they scroll into view
│   └── main.js                  Mobile menu toggle and footer year
├── assets/
│   ├── kth-campus.jpg           Hero photo, 2560px (high-density screens)
│   ├── kth-campus-1920.jpg      Hero photo, 1920px (desktop)
│   ├── kth-campus-1280.jpg      Hero photo, 1280px (tablet and phone)
│   ├── trading-desk.jpg         About section photos
│   ├── team-table.jpg
│   ├── logo-mark.png            Logo mark, dark (nav)
│   ├── logo-mark-light.png      Logo mark, light (footer)
│   ├── favicon.png              Browser tab icon (192px)
│   └── apple-touch-icon.png     Home-screen icon on iPhone and iPad
├── favicon.ico                  Tab icon at the site root (16, 32 and 48px), also used by Google Search
└── CNAME                        Custom domain for GitHub Pages (ssqf.se)
```

All pages sit in the root folder, so every link to a shared file is a plain relative path (`css/base.css`, `index.html#teams`).

---

## Where to change things

| I want to change…                        | Edit                                                        |
| ---------------------------------------- | ----------------------------------------------------------- |
| A colour, font or spacing                | `css/base.css` (the `:root` block)                          |
| Text on the home page                    | `index.html`                                                |
| The key figures (members, projects …)    | `index.html`, the `.figures` section                        |
| A team's description, projects or members| `team-<team>.html`                                          |
| Open positions                           | `positions.html` (see [Open positions](#open-positions))    |
| Add an article                           | See [Articles](#articles)                                   |
| A link in the nav or footer              | Every HTML page (see [Links](#links))                       |
| Home page layout, nav or footer styling  | `css/home.css`                                              |
| Inner page layout                        | `css/pages.css`                                             |
| The logo                                 | `assets/logo-mark*.png`, `js/logo.js`                       |
| The browser tab icon                     | `favicon.ico`, `assets/favicon.png`, `assets/apple-touch-icon.png` |

---

## Running locally

Serve the folder:

```bash
python -m http.server 5173
```

Then visit http://localhost:5173.

---

## Pages

### Home page (`index.html`)

| Section            | Selector       | Description                                                          |
| ------------------ | -------------- | -------------------------------------------------------------------- |
| Navigation         | `header.nav`   | Frosted bar over the hero; collapses into a menu below 900px         |
| Hero               | `.hero`        | KTH campus photo, tagline and buttons                                |
| Key figures        | `.figures`     | Core members, projects ongoing, founded, partners                    |
| About              | `#about`       | Who we are, with two photos                                          |
| Approach           | `#approach`    | Research, Develop, Test                                              |
| Teams              | `#teams`       | One card per team, linking to its page                               |
| Insights           | `#insights`    | Featured article card (`.feature`)                                   |
| Partners           | `#partners`    | "Coming soon" until partners are announced                           |
| Get involved       | `#join`        | Become a member (Luma) and Apply for a position (positions page)     |
| Footer             | `#contact`     | Address, contact email, link columns and social links                |

### Inner pages

Every inner page starts with a dark `.page-head` (it slides up under the nav like the hero) and ends with the same footer.

- **Team pages** (`team-*.html`): About the team (description and numbered focus areas), Ongoing projects (only where a team has any), Members, and a "Want to join" strip.
- **Open positions** (`positions.html`): current openings (or a "no open positions" message), the teams you can join, and the contact email.
- **Articles** (`insight-*.html`): title, byline, the article text with a sidebar about the guest and a list of sections, and a sign-up strip at the end.

### Scroll reveal

`js/reveal.js` fades and lifts elements in the first time they enter the viewport. The elements it animates are listed in `TARGETS` in `js/reveal.js` and in the `.js-reveal` rule in `css/base.css`; keep the two lists the same. Visitors with `prefers-reduced-motion` set see everything immediately, with no animation.

---

## Making changes

### Links

The nav and footer are repeated in every HTML page, so a link change has to be made in all seven files. Search the project for the old URL and replace it everywhere.

| Link                | URL                                              | Used in                                                    |
| ------------------- | ------------------------------------------------ | ---------------------------------------------------------- |
| Membership (Luma)   | https://luma.com/ssqf                            | "Become a member" buttons (home, positions, articles)      |
| Email               | contact@ssqf.se                                  | Footer, "Contact us" buttons, positions page               |
| LinkedIn            | https://www.linkedin.com/company/studenquantfund | Footer                                                     |
| Instagram           | https://www.instagram.com/kthssqf/               | Footer                                                     |

### Open positions

`positions.html` shows a "No open positions right now" box when nothing is open. When a recruitment round opens, replace that box with one card per role, using the markup in the comment above the box (it reuses the `.path` card style), and update the "0 open positions" count next to the heading.

### Team content

On the home page, each team's name and one-line summary are in its `<article class="team">`. Everything else is on its own page:

- **Members:** one `<li class="member">` per person in the Members list. Copy an existing one and change the initials, name and role.
- **Projects:** one `<article class="project">` per project in the Ongoing projects section. If a team has no projects, leave the whole section out.
- **Focus areas:** one `<li class="step">` per area in the About section; number them in order.

If the number of people changes, update "Core members" in the key figures on the home page.

### Articles

1. Copy `insight-petter-kolm.html` to `insight-<topic>.html` and replace the title, byline, text, sidebar and `<meta name="description">`.
2. Give each `<h2>` in the article an `id` and list them in the sidebar's "In this article".
3. On the home page, point the `.feature` card in `#insights` to the new page and update its tag, title and summary.

### Logo

`js/logo.js` adds the logo to every `<span data-logo>`: the dark mark (`assets/logo-mark.png`) in the nav and the light one (`assets/logo-mark-light.png`) inside the footer, next to the "Stockholm Student / Quantitative Fund" wordmark. To update the logo, replace those files and keep the same names. The marks are shown 38px wide, so 160px-wide PNGs are plenty.

The tab icons are made from the same mark: `favicon.ico` and `assets/favicon.png` on a transparent background, and `assets/apple-touch-icon.png` on the paper colour. After replacing them, raise the `?v=` number on the icon links in every page, because browsers keep tab icons cached for a long time.

### After changing CSS or JS

Every page loads its stylesheets and scripts with a version number, for example `css/base.css?v=13`. After changing a CSS or JS file, raise that number in every HTML page so browsers fetch the new file instead of a cached copy.

---

## Design system

Colours and fonts are custom properties on `:root` in `css/base.css`. Every text colour reads at 4.5:1 or better against its background.

| Token          | Value                     | Use                                         |
| -------------- | ------------------------- | ------------------------------------------- |
| `--ink`        | `#1b1b1d`                 | Dark sections, text on light sections       |
| `--paper`      | `#f4f2ec`                 | Light sections, text on dark sections       |
| `--stone`      | `#d2ccc0`                 | Image placeholders                          |
| `--accent`     | `#535a6b`                 | Solid buttons, member initials              |
| `--slate`      | `#545b6b`                 | Secondary text on light sections            |
| `--mist`       | `#a7abb4`                 | Secondary text on dark sections             |
| `--dim`        | `#8b909b`                 | Eyebrows and quiet links on dark sections   |
| `--line-dark`  | paper at 16%              | Rules and borders on dark sections          |
| `--line-light` | ink at 16%                | Rules and borders on light sections         |

Sections alternate between `.dark` and `.light`. Spacing comes from `--gutter` (side padding) and `--section` (vertical padding), which shrink at the breakpoints.

Typefaces, all from Google Fonts:

- **Newsreader** (300, 400): headings, key figures, article lead
- **Figtree** (400, 500): body text, labels, buttons
- **Playfair Display** (400): the wordmark next to the logo only

Layouts have breakpoints at 900px (tablet) and 640px (phone).

---

## Performance

- Images are sized for how large they're shown. The hero uses `image-set()` to serve the 1280px, 1920px or 2560px photo depending on screen size and pixel density.
- The About photos load lazily and decode off the main thread.
- Only the font weights the site uses are requested.
- When adding images, resize them to at most twice their displayed width and save JPEGs at about 80% quality.

---

## Deployment

The site is hosted with GitHub Pages from the `main` branch, on the custom domain in `CNAME`. **Every push to `main` updates the live site.**

Work happens on feature branches, which are merged into `redesign` with a pull request. `redesign` is merged into `main` only when the work is ready to go live.
