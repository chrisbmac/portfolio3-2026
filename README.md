# Minimalist Developer Portfolio

Files added: `index.html`, `styles.css`, `script.js`.

Quick setup
- Open `index.html` in your browser to preview. For GitHub repo fetching, serve via a local HTTP server (recommended):

```bash
# Python 3
python -m http.server 8000
# then open http://localhost:8000 in your browser
```

Customize
- Replace the avatar src in `index.html` with your photo.
- Edit the `data-username` attribute on the `#github` section in `index.html` to your GitHub username.
- Replace project cards in the `Projects` section.

Notes
- The GitHub fetcher in `script.js` uses the public GitHub API without auth — rate limits apply. For heavier use, add authentication.
