# stealth_startup landing page

Minimal "coming soon" page with an email signup, meant to be served by GitHub Pages.

## Email collection

Signups go to [Formspree](https://formspree.io), where you can view and export them. The endpoint is the `action` of the form in [index.html](index.html); [script.js](script.js) submits to the same URL without leaving the page.

## Enable GitHub Pages

In the repo's GitHub Settings → Pages, set the source to the `main` branch, root directory. The site will publish at `https://<username>.github.io/stealth_startup/`.
