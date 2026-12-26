# Mokita VPN

Persian RTL static website for Mokita VPN and introductions to its music and group-management Telegram services.

- Existing repository: `KindoraHQ/moktiva` (unchanged identity).
- Hosting: https://moktiva.netlify.app/ on the existing Netlify project.
- Production branch: `main`; no framework, package installation or build command required.
- Publish directory: repository root. `netlify.toml` configures this explicitly.
- No custom domain, DNS change, server integration, analytics, forms or payment processing.

## Local preview

Run `python -m http.server 4187 --bind 127.0.0.1` from this directory and open `http://127.0.0.1:4187/`.

## Editing

`index.html`: page content. `styles.css`: layout and locally hosted Vazirmatn. `app.js`: platform filters, guides, dialogs and menu. `assets/mark.svg`: original geometric Mokita monogram.

Telegram VPN sales contacts confirmed by the owner (2026-12-26), in this order: https://t.me/nedarezae1370, then https://t.me/KindoTeam. Music, group-management and technical help stay with KindoTeam. Payment methods: USDT, ETH, BTC, USDC by prior coordination; Owner-approved receiving addresses are published for ETH/USDT/USDC on Ethereum and BNB/USDT-BEP20 on BNB Smart Chain (same owner-provided address, 2026-12-02), plus BTC on Bitcoin mainnet. TRON/TRC20 was removed at the owner's request on 2026-12-02. There is no on-site checkout, automatic payment confirmation or fixed pricing. Plans and refund commitments remain pending confirmation. Ava is excluded from the public service offering. Never insert guessed contact details, user VPN configurations, keys, UUIDs, subscription URLs or administrative endpoints. Telegram sections are descriptions only and do not connect to live services.

Before enabling sales: obtain confirmed plans, delivery workflow and reviewed policies. Update the public copy and verify all links. The hosting privacy explanation describes this website, not VPN traffic logging.

## Deployment and rollback

Push the reviewed commit to the existing `main` branch to trigger Netlify. Confirm the deployed commit and public HTTP response. Do not change project visibility, domain settings or nameservers.

Rollback by republishing the previous successful Netlify deployment, or revert the website commit in Git and push. Original pre-redesign source commit: `97b0ba241cb78b2d45fcecf197ee74b93c43fceb`. A verified full source/history backup is maintained outside this repository in the workspace private backup directory. No VPN services are involved in website rollback.

## Sources and assets

Download links checked against original Hiddify / 2dust GitHub repositories and Apple App Store listings. Client guides are practical summaries; option names vary across versions. Do not claim every client feature was tested on a physical device.

Vazirmatn: https://github.com/rastikerdar/vazirmatn — SIL Open Font License, bundled in `assets/OFL.txt`. Original site illustrations use SVG/CSS and include no reference-site assets.

## Usability and discovery update

Payment method selector defaults to rial coordination; crypto panels show one network at a time, with local QR SVGs containing only the receiving address (no amount or automatic transfer). Canonical, social metadata, robots.txt, sitemap.xml and three standalone Persian device guides use only the netlify.app hostname. No Search Console account was connected and indexing/ranking is not guaranteed. Guides contain explicitly labeled original schematic illustrations rather than fabricated app screenshots. Unknown prices, hours and refund terms remain a pre-payment checklist, not promises.


### Display preference
The day/night switch follows system appearance on first visit. Explicit choices are stored locally under `mokita-theme`, shared by the homepage and guides, and never sent to a server. The standalone early `theme.js` avoids a theme flash and works within the existing CSP.

Download cards link directly to official release assets for Hiddify Android universal APK / Windows x64 Setup and v2rayN Windows x64 ZIP. These use stable latest/download asset names. v2rayNG Android universal APK is pinned to 2.3.11 because the filename includes its version; update that URL when choosing a new verified release. iOS cards link directly to their App Store app pages. No installer binaries are hosted or committed to this repository.

## Analytics — 2026-10-31
Current public copy identifies Cloudflare Pages hosting; the Netlify notes above are historical. Cloudflare Web Analytics uses manual installation through analytics.js (same loader on the homepage and three guides). Automatic injection must remain off to respect browser opt-out. Dashboard: https://dash.cloudflare.com/6e12648a3cc865c1717f28257c99913b/web-analytics/overview?siteTag~in=af6dec6566564df59e5dd8397d2bb756&excludeBots=Yes
Owner exclusion: open https://mokitavpn.com/analytics-owner.html once in each browser/device. It stores only an opt-out flag locally and sends no analytics from that page. This is not authentication or a secret. No visitor identifiers, cookies or custom tracking backend are added. Visits are not unique people. Historical EU-excluded and CSP-blocked traffic may be incomplete. Do not infer human visitor counts from raw HTTP requests.

## Live footer counter
Pages Function /api/visits uses dedicated D1 binding VISITS_DB (mokita-daily-visits). Wrangler configuration is now the binding source of truth; the public static build stays at the repository root. _routes.json invokes Functions only for /api/visits. No API credentials are sent to the browser. The footer updates on load, every 60 seconds and returning to the tab. The server determines the Brussels calendar day (including DST). A random browser UUID changes daily; a unique database key prevents repeat counting. This is a new daily-browser metric, not Cloudflare Visits or exact unique humans, and starts at deployment without seeding historical numbers. Owner opt-out permits read-only display, without adding to the counter. Missing storage means read-only; errors show unavailable instead of invented numbers. Known bots are ignored, but this is not a fraud-proof counter. Rolling retention about 32 days; no IPs, user agents, account identifiers or secrets are stored.
