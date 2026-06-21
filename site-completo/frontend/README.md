# Your Site Title — React + Vite Template

A front-end-only recreation of the reference design: a minimal, bold-typography
marketing site for a gaming/tabletop studio, with a home page, about page,
blog (index + post), and contact page.

Stack: **React 19 + Vite + Tailwind CSS + React Router**. No backend, no CMS —
just clean, organized components ready to wire up to whatever you use later
(a headless CMS, a form service, etc).

## Getting started

```bash
npm install
npm run dev        # starts the dev server (usually http://localhost:5173)
npm run build       # production build into /dist
npm run preview     # preview the production build locally
npm run lint         # eslint
```

## Project structure

```
src/
├── main.jsx                  # React root + BrowserRouter
├── App.jsx                   # Route table
├── index.css                 # Tailwind layers, fonts, spacing + animation CSS
├── data/
│   └── posts.js               # Blog post content (title, date, body, image)
├── hooks/
│   └── useInView.js           # IntersectionObserver hook powering scroll reveals
├── components/
│   ├── layout/
│   │   ├── Navbar.jsx         # Top nav, active-link underline
│   │   ├── Footer.jsx         # Site title / email / credit
│   │   └── PageShell.jsx      # Wraps every page in Navbar + Footer
│   ├── common/
│   │   ├── ImagePlaceholder.jsx   # Art-directed placeholder, swap for real photos
│   │   └── Reveal.jsx          # Toggles `.is-visible`; animation itself lives in CSS
│   ├── home/
│   │   ├── Hero.jsx           # "Play Elevated" overlapping headline + image
│   │   ├── AboutTeaser.jsx    # "Cultivating Extraordinary Play"
│   │   └── JourneyGallery.jsx # "Follow Our Journey" 3-image grid
│   ├── blog/
│   │   └── BlogCard.jsx       # Post preview card for the blog index
│   └── contact/
│       └── ContactForm.jsx    # Controlled form, client-side validation
└── pages/
    ├── Home.jsx               # /
    ├── About.jsx              # /about
    ├── Blog.jsx                # /blog
    ├── BlogPost.jsx            # /blog/:slug
    ├── Contact.jsx             # /contact
    └── NotFound.jsx            # 404 fallback
```

## Spacing and animation settings

These mirror the **Design → Spacing** and **Design → Animations** panels from
the reference site, implemented directly as CSS rather than a settings UI.
Everything lives in `src/index.css`:

```css
:root {
  --page-max-width: 2024px; /* "Page Width (Max)" */
  --site-margin: 4vw;       /* "Site Margin" */
  --anim-duration: 600ms;   /* "Speed: Medium" */
  --anim-ease: cubic-bezier(0.34, 1.56, 0.64, 1); /* "Style: Flex" */
}
```

- **`.site-container`** applies the margin + max-width to any section that
  should stay within the page's normal bounds (nav, footer, text blocks,
  the blog grid, etc).
- **Full-bleed photography** (the Hero, About, and Contact images) skips
  `.site-container` on purpose, so it still touches the true browser edge —
  matching how the reference site's hero images behave.
- **`.reveal`** / **`.reveal.is-visible`** define the actual "Flex" motion:
  elements start slightly shrunken and dropped, then snap into place with
  a springy overshoot easing once they scroll into view. `reveal-delay-1`
  through `-4` stagger groups of elements by 100ms increments.
- The `<Reveal>` component (`src/components/common/Reveal.jsx`) and
  `useInView` hook only ever toggle the `is-visible` class — they contain
  no animation values themselves. A tiny bit of JS (`IntersectionObserver`)
  is unavoidable for true "animate as it scrolls into view" behavior, since
  that can't be done reliably across browsers in CSS alone, but every value
  controlling the motion (duration, easing, transform, distance) lives in
  `index.css`.

To change the animation style or speed later, edit the CSS variables —
e.g. swap `--anim-ease` for a plain `ease-out` and `transform: translateY(28px)`
for just `opacity` if you want closer to a Squarespace "Fade" instead of "Flex".
To change spacing, just edit `--page-max-width` / `--site-margin`.

## Swapping in real photography

The reference design leans entirely on lifestyle photography (dice, board
games, desks, a VR headset, florals). To keep this deliverable strictly
front-end and free of any licensing ambiguity, every photo slot currently
renders `<ImagePlaceholder />` — a soft gradient block with a relevant icon
and a filename label (e.g. `hero-dice-and-book.jpg`) so you know exactly what
to shoot or source.

To drop in a real image anywhere, just pass `src` and `alt`:

```jsx
<ImagePlaceholder
  src="/images/hero.jpg"
  alt="Polyhedral dice and a leather notebook on a wooden desk"
/>
```

Put image files in `public/images/` and reference them as `/images/...`.

## Customizing colors and fonts

Colors and fonts live in `tailwind.config.js`:

- `ink` — near-black text/headlines
- `paper` — white sections
- `mist` — light warm-grey sections (nav/footer/hero backdrop)
- `stone` — darker grey sections (the "Cultivating Extraordinary Play" band)
- `sand` — warm accent used in placeholder art

Headlines use **Archivo** (extra-bold, uppercase, tight tracking) via the
`.heading` utility class in `src/index.css`; body copy uses **Inter**. Both
are loaded from Google Fonts — swap the `@import` URL in `index.css` to use
different typefaces.

## Wiring up the contact form

`ContactForm.jsx` already handles controlled inputs, validation, and a
"sent" state — it just doesn't call an API yet (front-end only, per the
brief). Drop your own request inside `handleSubmit` in
`src/components/contact/ContactForm.jsx` (Formspree, Resend, your own
endpoint, etc).

## Notes on fidelity to the reference

- The blog post body copy was rewritten in an original voice (tailored to a
  game-design studio) rather than reproduced verbatim from the source mockup.
- Navigation shows **Blog / About / Contact** consistently on every page,
  whereas a couple of reference screenshots only showed it on the blog
  pages — this was treated as a minor inconsistency in the original mock
  and standardized for a more coherent real site.
