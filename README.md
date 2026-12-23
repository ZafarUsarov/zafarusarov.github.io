# ZU. — Digital Space

Personal website of Zafar Usarov, focused on IT and Business Informatics, professional links and travel.

**Website:** [zafarusarov.github.io](https://zafarusarov.github.io/)

## Overview

- Responsive layout with German, English and Uzbek localization
- Light, dark and system color modes
- Interactive Canvas-based technology and travel visualizations
- Professional profile, projects and social links

## Stack

HTML, CSS and vanilla JavaScript. No build step or runtime framework required.

## Structure

```text
index.html       Page structure and metadata
style.css        Layout, themes and responsive styles
script.js        Localization, interactions and visualizations
favicon.svg      Site icon
uzde-logo.webp   UzDe project logo
```

## Local development

Run a static HTTP server from the repository root:

```sh
python3 -m http.server 8000
```

Open `http://localhost:8000`.

## Deployment

Hosted on GitHub Pages from the `main` branch, repository root. Changes are published through commits to `main`.

## Maintainer

[Zafar Usarov](https://github.com/ZafarUsarov)

## Additional features

The share dialog provides a QR code and vCard. The web app manifest and service worker support installation and offline access after the first visit. Search metadata and a social preview are included.

The CI workflow checks JavaScript syntax and local HTML references.
