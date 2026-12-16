---
'@qwik.dev/partytown': patch
---

Answer `document.cookie`, `document.title`, `document.hasFocus()` and `document.referrer` from a snapshot sent along with `visibilitychange`, so scripts that send their queue when a page turns hidden can do it before a hidden page is frozen.
