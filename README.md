# henokakriso.com

Static portfolio for **Henok Arega Akriso / SERGIO**, embedded systems engineer, computer scientist and founder of Halziz.

Plain HTML, CSS, vanilla JavaScript and JSON. No build step, package manager or backend. Deployable through GitHub Pages using the custom domain in `CNAME`.

## Structure

```text
/
├── index.html
├── CNAME
├── robots.txt
├── sitemap.xml
├── data/
│   ├── projects.json
│   ├── experience.json
│   ├── skills.json
│   ├── journal.json
│   ├── profile.json
│   ├── social-links.json
│   ├── business-card.json
│   ├── facebook-archive.json
│   └── navigation.json
├── projects/
│   ├── bilen.html
│   ├── ozayn.html
│   ├── edunex.html
│   └── kidane.html
├── assets/
│   ├── css/
│   │   ├── home.css
│   │   ├── style.css
│   │   └── ecosystem.css
│   ├── js/
│   │   ├── home.js
│   │   └── script.js
│   ├── icons/
│   └── images/
│       ├── general/
│       ├── projects/
│       ├── profile/
│       ├── business-card/
│       └── history/facebook-archive/
└── README.md
```

`index.html` loads only `assets/css/home.css` and `assets/js/home.js`. Project pages continue to use `assets/css/style.css`, `assets/css/ecosystem.css` and `assets/js/script.js`.

## Related sites

- `https://research.henokakriso.com`
- `https://blogs.henokakriso.com`
- `https://products.henokakriso.com`

The main homepage links to all three in the footer. Project pages link back through the portfolio footer.

## Content rules

- Keep every claim verifiable. Do not add customers, partnerships, revenue, team size, awards, certifications, benchmark scores or usage numbers unless they can be supported.
- Project statuses are part of the content: Bilen and Kidane are research and development; Ozayn is active development; Edunex is a built project.
- Do not add a source link to a project until a public repository has been verified. Current `source` values in `data/projects.json` are `null`.
- The public email address is not added to page text or structured data. Contact is routed through verified public profiles. The original business-card artwork still shows the contact details printed in the supplied design.
- The business card images are original user-supplied artwork. The back image contains contact information and should be reviewed before publication.
- The Facebook archive images were supplied by the site owner and are published as neutral history records. Captions avoid dates that could not be verified.
- Social links are limited to the verified profiles in `data/social-links.json`. Facebook and YouTube remain `COMING SOON` until URLs are confirmed.
- Missing social profile URLs must remain `null` and must not be rendered as broken links.
- The contact section is a profile directory, not a message form. The site does not collect, transmit or store messages.
- The main site is the portfolio. Blogs, Research and Products content belongs on their subdomains.

## Editing

### Project metadata

Edit `data/projects.json`. Keep `status`, `summary`, `direction` and `focus` aligned with the corresponding project page. Update both when a project changes.

### Personal history

History records live in `data/facebook-archive.json`. The lightbox renders them from `assets/images/history/facebook-archive/`. Add a record only when the image and its description can be supported.

### Business card

Card metadata lives in `data/business-card.json`. The front and back are real images. The homepage displays both sides simultaneously and provides direct download controls for each original file.

### Images

Keep the existing image paths or update every reference consistently. Preserve meaningful `alt` text, intrinsic `width` and `height`, and `loading="lazy"` for below-the-fold images. Referenced images live under `assets/`. Some unused root-level source images remain in the working folder pending the privacy and ownership review; do not treat them as deployed assets.

## Local preview

Open `index.html` directly, or serve the folder so JSON fetching and relative links behave like production:

```bash
python3 -m http.server 8123
```

Then visit `http://localhost:8123/`.

## Deployment

1. The active GitHub repository for this working copy is `halziz/henokakriso.com`; GitHub Pages is not enabled there yet.
2. Confirm `CNAME` contains exactly `henokakriso.com`.
3. Deploy this folder as the site root.
4. Verify the homepage, all project pages, data loading, lightbox, social links, business card actions and mobile navigation.
5. Confirm the three subdomains resolve before relying on their links in production.
6. Keep HTTPS enabled after the certificate is issued.

The live `henokakriso.com` apex currently serves the previous portfolio from `henokakriso/henokakriso.com`. Do not repoint it to this working copy without explicit approval. Do not claim a subdomain is live until its own DNS and GitHub Pages certificate are verified.

## Asset note

`assets/images/business-card/business-card-back.png` contains the contact details present in the original artwork. Treat the file as public if it remains in the deployed repository.
