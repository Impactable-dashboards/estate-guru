# assets/

Per-client static assets. Drop the client logo here as `<client>-logo.png` and point
`room.config.json → client.logo` at it (e.g. `/assets/industrial-fire-logo.png`).

In the room nav, swap the text wordmark for the logo:
```html
<a class="brand" href="/">
  <img class="clogo" src="/assets/<client>-logo.png" alt="<Client Name>">
  <span class="xsep">×</span>
  <span class="wm">impact<span class="acc">able</span></span>
</a>
```
The template ships with the `.cwm` text lockup as the fallback (no logo committed — this stays
client-agnostic per blueprint §17). This `README.md` is excluded from the deploy via `.vercelignore`.
