# NoorCodePad

**NoorCodePad** is a free, mobile-friendly HTML, CSS and JavaScript playground by **Noor Infotech**.

It lets users write front-end code, see live output, and share a self-contained link that shows both the code and the output.

## Features

- HTML, CSS and JavaScript editors
- Live output preview
- Auto-run toggle
- One-click Run button
- Copy code buttons
- Open output in a new window
- Share links using URL hash encoding
- Local autosave in the browser
- Mobile-friendly tab interface
- No build step required
- Works as a static website on GitHub Pages

## Demo / Local Use

Open `index.html` directly in a browser, or run a local server:

```bash
python3 -m http.server 8000
```

Then open:

```text
http://localhost:8000
```

## CDN usage

Users can paste CDN links directly in the HTML editor:

```html
<link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/animate.css/4.1.1/animate.min.css">
<script src="https://cdnjs.cloudflare.com/ajax/libs/gsap/3.12.5/gsap.min.js"></script>
```

The JavaScript editor runs after the HTML editor content, so CDN scripts placed in HTML are available to your JS code.

## Share links

Click **Share** to generate a link like:

```text
https://your-site.com/#code=ENCODED_DATA
```

The encoded data contains:

- project title
- HTML
- CSS
- JavaScript

This is encoding, not encryption. Anyone with the link can decode/read the code. Very large projects can create long URLs. For short links, connect the Share button to a backend/database later.

## Deploy to GitHub Pages

1. Create a new repository under `https://github.com/noor-infotech`.
2. Upload these files.
3. Go to **Settings > Pages**.
4. Select branch `main` and root folder `/`.
5. Save.

## Project structure

```text
NoorCodePad/
├── index.html
├── styles.css
├── script.js
├── README.md
├── LICENSE
├── CONTRIBUTING.md
├── CODE_OF_CONDUCT.md
└── .github/
```

## License

MIT License. Free for personal and commercial use.
