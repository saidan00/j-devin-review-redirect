# Chrome Web Store Listing — copy/paste

## Name
Devin Review Redirect

## Summary (short, max 132 chars)
Jump from any GitHub pull request to its Devin AI review page in one click.

## Description (detailed)
Devin Review Redirect adds a one-click shortcut from a GitHub pull request to
its corresponding Devin AI review page.

When you are viewing a PR like:
  https://github.com/<owner>/<repo>/pull/<number>
click the extension icon and it opens:
  https://app.devin.ai/review/<owner>/<repo>/pull/<number>
in a new tab.

Features:
• One click — no configuration needed
• Opens the review in a new tab, keeping your PR open
• Minimal permissions (activeTab only) — reads the current tab's URL only when
  you click the icon
• No data collected, stored, or transmitted

## Category
Developer Tools

## Language
English

## Single purpose (required field)
Open the Devin AI review page that corresponds to the GitHub pull request in the
active tab.

## Permission justification
- activeTab: Needed to read the URL of the current tab when the user clicks the
  icon, so the extension can detect a GitHub PR and construct the matching Devin
  review URL. No host permissions or background access to other tabs.

## Privacy policy URL
Host PRIVACY.md somewhere public (e.g. a GitHub repo or Gist) and paste the URL.

## Assets you must add manually
- Screenshot(s): 1280x800 or 640x400 PNG/JPEG (at least one required)
- Optional: small promo tile 440x280
- Store icon: 128x128 (already in icons/icon128.png)
```
