# Fisura Galería

Static HTML, CSS, JavaScript, and image assets for [fisuragaleria.com](https://fisuragaleria.com/).

## Local preview

Serve this directory with any static HTTP server. For example, from the repository root:

```sh
python3 -m http.server 8000
```

Open <http://localhost:8000/>. The short page URLs depend on the Apache rewrite rules in `.htaccess` when hosted; local preview can use the `.html` filenames directly.

## Maintenance

- Keep page titles and Open Graph/Twitter URLs specific to each page.
- Check HTML and CSS with the W3C Nu HTML Checker and W3C CSS Validator after markup or style changes.
- Check local links and assets with `python3 scripts/check-assets.py`.
- Gallery artwork is stored under `img/art/`; update the artist list and gallery controls in `obras.html` together when adding a collection.
