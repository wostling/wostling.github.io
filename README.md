# wostling.github.io

Will Ostling's engineering portfolio.

Plain HTML and CSS. There is no build step: what is in this folder is the site.

GitHub Pages serves the `main` branch at https://wostling.github.io, so a push to `main` updates the live site.

## Add to a page

Unfinished parts are left out of this copy, so a section appears here once its text or pictures are ready.

**An image.** Save it in `images/`, then add it with its real width and height:

    <img src="images/drivetrain-cover.webp" alt="What the picture shows" width="1600" height="686" loading="lazy">

Leave out `loading="lazy"` for the large picture at the top of a page.
About 1600 px wide is enough for a large image and 800 px for the rest.

## Files

- `index.html`: home page
- `drivetrain.html`, `packaging.html`, `aero.html`, `battery.html`, `chassis.html`, `cooling.html`: projects
- `rebuild.html`: the three-day rebuild before the EV26 competition
- `drawings.html`: my three EV26 engineering drawings
- `research.html`, `about.html`
- `404.html`: shown for any address that doesn't exist
- `images/`: `name-480.webp`, `-800`, `-1000` and `-1280` are smaller copies of `name.webp`, numbered by width in pixels. Each browser loads the one that fits. Replace them all together
- `images/header-drawing.webp`: the top view of EV26 in the green headers, taken from sheet 1 without its labels. `images/header-phone.webp` is a small copy with thicker lines for phones and tablets
- `images/share-*.jpg`: the picture each page shows when its link is shared, 1200 x 630 px
- `favicon-48.png`, `favicon-192.png`, `apple-touch-icon.png`: the site icon, Will's photo of the galaxy M81 inside a sprocket, for browser tabs and phone home screens
- `sitemap.xml`, `robots.txt`: the page list for search engines. Add new pages to the sitemap
- `googleafd1decfbcf9d0bb.html`, `BingSiteAuth.xml`: prove to Google and Bing that Will owns the site. Do not remove them
- `styles.css`: all styling, with colors at the top
- `mount.js`: the chain tensioner drawing on the drivetrain page
- `zoom.js`: opens a picture full size when clicked, with pinch zoom for the drawings
- `ev26-drawings.pdf`: the drawings to download. `images/ev26-sheet-*.svg` are the same sheets for the full-size view on the page
- `fonts/`: Inter, under the SIL Open Font License, cut down to the characters and weights the site uses

## License

The MIT License covers the website's code only. The photos, renders, drawings, text and resume are not
covered, and may not be reused without permission. See `LICENSE`.
