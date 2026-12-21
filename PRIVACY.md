# Lights Down – Privacy Policy

Last updated: 21 December 2026

Lights Down is a browser extension that improves watching videos on YouTube. It has no account, no analytics, no
telemetry, no ads and no remote code. The developer does not collect, receive or store any data about you.

## What stays in your browser

- **Settings** are saved in your browser's storage (`chrome.storage.sync`). If you turned on browser sync, your browser
  syncs them with your own browser account. You can export and import them as a JSON file in the settings.
- **Short-lived cache:** dislike counts and sponsor segments are kept in the session storage of the browser for about
  10 minutes, so the same video is not looked up again. It is cleared when the browser closes.
- **Codec choice:** the allowed codecs are kept in YouTube's `localStorage` (`ytk-codecs`) so they apply before the
  page loads. Lights Down also sets `ytk-*` attributes on YouTube pages. Neither holds personal data.

## What is sent to other services

Lights Down talks to two independent services, only to show what you asked for:

| Service | When | What is sent |
|---|---|---|
| [Return YouTube Dislike](https://returnyoutubedislike.com) (`returnyoutubedislikeapi.com`) | When the **Dislike count** module is on (on by default, explained at installation) and you open a video or a Short | The ID of the video. Like any server, it also sees your IP address. No cookies are sent. |
| [SponsorBlock](https://sponsor.ajay.app) (`sponsor.ajay.app`) | Only when you turn on **Skip sponsors** and grant access to the site | The first 4 characters of a SHA-256 hash of the video ID, so the server does not learn exactly which video you watch. No cookies are sent. |

These services have their own privacy policies. Lights Down only reads from them: it never votes and never submits
anything. Turn a module off to stop its requests.

## What Lights Down does not do

- It does not read, collect or send your browsing history, your YouTube account, your comments or anything you type.
- It does not sell or transfer data, and does not use data for advertising, credit or anything other than the features
  above.
- It runs only on `youtube.com` and `youtube-nocookie.com`.

## Changes and contact

Changes to this policy are published in this file, in the
[Lights Down repository](https://github.com/Hemal1k/LightsDown). Questions:
[open an issue](https://github.com/Hemal1k/LightsDown/issues).
