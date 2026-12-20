# CommaFeed → daily.dev share button

Adds a [daily.dev](https://daily.dev) button to the footer of each expanded entry in CommaFeed. Click the button to open the daily.dev share flow for that article. It does not change the CommaFeed application, so CommaFeed updates stay safe.

## Files

* `commafeed-dailydev.custom.js` — the main script. Use this with CommaFeed's Custom JS setting.
* `commafeed-dailydev.user.js` — the same script as a userscript, for Tampermonkey or Violentmonkey.

## Install (Custom JS)

Open your CommaFeed instance and sign in.
Go to Settings → Custom code.
Paste the full contents of commafeed-dailydev.custom.js into Custom JS code that will be executed on page load.
Save and reload CommaFeed.
The Custom JS setting is per user. Each user who wants the button must add it.

## Install (userscript, optional)

Install Tampermonkey or Violentmonkey in your browser.

Open `commafeed-dailydev.user.js` and change the @match line to your CommaFeed address, for example:

```js
// @match        https://feeds.example.com/*
```

The default @match is `https://www.commafeed.com/*`.

Save the script in your userscript manager and reload CommaFeed.  Do not use both methods at the same time. The script already guards against running twice, but one method is enough.

## Use

Expand an entry. A purple daily.dev button appears in the entry footer. Click it. A new tab opens at `https://daily.dev/<article URL>`, which leads to daily.dev's share flow. On wide screens the button shows the daily.dev text. On narrow screens it shows only the icon.

## Limits

* The script reads CommaFeed's current page structure. A future CommaFeed update may break the button and need a script fix.
* The button is added only to expanded entries, including entries in expanded view mode.
* Only http and https article links get a button.
