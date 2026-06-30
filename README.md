# Devin Review Redirect

A minimal Chrome extension. When you're on a GitHub pull request page and click the
extension icon, it opens the corresponding **Devin review** page in a new tab.

It maps:

```
https://github.com/<owner>/<repo>/pull/<number>
        ↓
https://app.devin.ai/review/<owner>/<repo>/pull/<number>
```

## Install (development)

1. Open `chrome://extensions`
2. Enable **Developer mode** (top right)
3. Click **Load unpacked** and select this folder
4. Pin the extension, open a GitHub PR, and click the icon

## Build a store package

```bash
./package.sh
```

This produces `devin-review-redirect-<version>.zip` ready to upload to the
Chrome Web Store Developer Dashboard.

## Files

- `manifest.json` — Manifest V3 config (uses `activeTab`, no host permissions)
- `background.js` — service worker that handles the click and redirect
- `icons/` — extension icons (16/32/48/128)
- `PRIVACY.md` — privacy policy (no data collected)
