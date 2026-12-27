# wostling.github.io

Will Ostling's engineering portfolio.

Plain HTML and CSS. There is no build step: what is in this folder is the site.

GitHub Pages serves the `main` branch at https://wostling.github.io, so a push to `main` updates the live site.

## Fill in a blank

Every empty space has the class `blank`. Search a page for `class="blank` to find them.

**An image.** Save it in `images/` under the name shown in the space, then replace the whole
`<figure class="blank">…</figure>` (a `<span>` on the home page) with:

    <img src="images/drivetrain-cover.webp" alt="What the picture shows" width="1600" height="686" loading="lazy">

Use the picture's real width and height. Keep other classes, such as `wide cover`, on the `<img>`.
Leave out `loading="lazy"` for the large picture at the top of a page.
About 1600 px wide is enough for a large image and 800 px for the rest.

**Text.** Replace `<p class="blank">Add: …</p>` with `<p>Your text</p>`.

**A number.** Replace `<dt class="blank">Add a number</dt>` with `<dt>14 kg</dt>`.

## Files

- `index.html`: home page
- `drivetrain.html`, `packaging.html`, `aero.html`, `battery.html`, `chassis.html`, `cooling.html`: projects
- `rebuild.html`: the three-day rebuild before the EV26 competition
- `drawings.html`: EV25 and EV26 engineering drawings
- `research.html`, `about.html`
- `sitemap.xml`, `robots.txt`: the page list for search engines. Add new pages to the sitemap
- `googleafd1decfbcf9d0bb.html`: proves to Google that Will owns the site. Do not remove it
- `styles.css`: all styling, with colors at the top
- `mount.js`: the chain tensioner drawing on the drivetrain page
- `zoom.js`: opens a picture full size when clicked
- `fonts/`: Archivo, under the SIL Open Font License
