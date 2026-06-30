// Matches: https://github.com/<owner>/<repo>/pull/<number>
const PR_RE = /^https:\/\/github\.com\/([^/]+)\/([^/]+)\/pull\/(\d+)/;

chrome.action.onClicked.addListener((tab) => {
  if (!tab || !tab.url) return;

  const m = tab.url.match(PR_RE);
  if (!m) {
    // Not on a GitHub PR page — do nothing.
    return;
  }

  const [, owner, repo, number] = m;
  const devinUrl = `https://app.devin.ai/review/${owner}/${repo}/pull/${number}`;

  chrome.tabs.create({ url: devinUrl, active: true });
});
