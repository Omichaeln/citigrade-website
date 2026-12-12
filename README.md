# Citigrade Investments website

The website for Citigrade Investments, signwriting and signage in Rusape, Manicaland, since 1998. It's a plain static site: HTML, CSS, JavaScript, images and fonts, with no build step.

## Publish on Cloudflare Pages

1. In the Cloudflare dashboard, open **Workers & Pages**, choose **Create**, then the **Pages** tab and **Connect to Git**.
2. Pick this repository, `citigrade-website`, and the `main` branch.
3. Set **Framework preset** to None, leave **Build command** empty, and set **Build output directory** to `/` (the repository root).
4. Press **Save and Deploy**. Cloudflare gives you a `*.pages.dev` address to check the site.
5. In the project, open **Custom domains** and add `citigrade.app`, then `www.citigrade.app`. Accept the DNS records Cloudflare offers.

Each push to `main` then redeploys the site automatically. `_headers` sets caching for photos and fonts, and `404.html` is the page shown for a missing link.

## What's where

- `index.html`: the page.
- `assets/site.css` and `assets/site.js`: the design and the behaviour (gallery, charts, photo viewer).
- `assets/work.js`: the list of photos in the gallery, in page order. Add or reorder work here.
- `assets/media-sizes.js` and `media/`: the photos, in several sizes. They're generated from the original photos by the build script kept with the project files.
- `assets/logo/`: the 12 logo files. `assets/favicon.svg` is the site icon.
- `assets/fonts/`: Lato, under the SIL Open Font License (`LATO-OFL.txt`).

No email address is shown yet. To add one, add a row to the contact list in `index.html` (`dl.contact__list`).
