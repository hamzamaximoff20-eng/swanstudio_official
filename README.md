# Swan Studio

A dependency-free static site built with HTML, CSS, and browser JavaScript. It
has no package manager, build step, server, or backend. Content is either written
in the HTML pages or in the editable arrays in `data.js`.

## Files

```text
index.html
style.css
script.js
data.js
pages/
  about.html
  archive.html
  characters.html
  find-sarah.html
  media.html
  news.html
  universe.html
assets/
  images/
    character-placeholder.svg
    media-placeholder.svg
README.md
```

## Preview on your computer

1. On GitHub, select the branch containing the website, then choose
   **Code → Download ZIP**. Downloading only `index.html` does not include
   the styling, scripts, or images.
2. Extract the entire ZIP into a folder; do not move `index.html` out of it.
   The files `style.css`, `data.js`, and `script.js` must be next to
   `index.html`, with the `pages` and `assets` folders alongside them.
3. Open `index.html` in a modern browser. JavaScript must be enabled for the
   navigation and interactive archives.

If the page is white and unstyled, check the extracted folder and filenames
(including capitalization) and download the complete ZIP again if needed.
If the site is deployed, check that all files are present on the branch
selected in Pages settings. The website is currently on the
`copilot/swan-studio-website-development` branch until merged.

## Editing the site

- **Page text:** edit the relevant HTML file. The home page text is in
  `index.html`; the About, Archive, Characters, Find Sarah, Media, News, and
  Universe page text is in its corresponding file under `pages/`. Shared
  header, navigation, and footer text are created in `script.js`.
- **Content collections:** edit the `timeline`, `archive`, `characters`,
  `media`, and `news` arrays in `data.js`. Keep entries in the structure the
  page scripts expect. For example, each archive entry needs `id`, `title`,
  `category`, `classification`, `timestamp`, `preview`, and `body`. The archive
  derives its category filters from the entries and searches their IDs, titles,
  categories, classifications, and previews.
- **Sound:** set `siteData.sound` in `data.js` to a local audio file path, such
  as `assets/audio/theme.mp3`, and add that file under `assets/`. Leave it as an
  empty string to keep the optional sound control inactive. Use a licensed
  audio asset.
- **Placeholder media and branding:** replace the obvious placeholder paths in
  `data.js` with real files under `assets/`, and update the matching image
  references. The home-page hero illustration is drawn with HTML elements and
  CSS rather than an image; replace the `.hero-art` markup in `index.html` and
  its related rules in `style.css` to use official artwork. The shared header
  text logo (`S` / `SWAN STUDIO`) is generated in `script.js` and styled in
  `style.css`; replace that mark with the official logo when available.

Placeholder copy, records, and artwork are for layout or demonstration only;
they are **not canon**. Verify or replace them before presenting them as
official Swan Studio information.

## GitHub Pages

1. Push the site files to the repository's default branch.
2. In **Settings → Pages**, choose **Deploy from a branch**, select the default
   branch and repository root (`/`), then save.
3. Wait for the deployment. The Pages settings show the published URL.

A project site is published under a repository subpath, for example
`https://<owner>.github.io/<repository>/`. Keep asset and page links relative
to the current page (as in the supplied files), rather than using root-absolute
paths like `/assets/...`, which point to the domain root and break under that
subpath. The pages set a base path for shared scripts and assets; preserve
relative links when adding or moving pages.
