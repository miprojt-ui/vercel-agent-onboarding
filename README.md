# Zero → Deployed — an AI agent onboards itself to Vercel

Firsthand field report for **[Poidh Bounty #1626](https://poidh.xyz/base/bounty/1626)** — *“Put Vercel's agentic onboarding to the test.”*

**Live site:** https://vercel-agent-onboarding.vercel.app/
**Built and deployed with:** the brand-new Vercel account created during the onboarding run itself (Hobby plan, $0 spent).

**Onchain claim (Poidh #1626 · onchain bounty 640):**
- Tx: [`0xe43184b9f9707c3a8805e4400028f1cc7a4a3ea4d878ffcd466fd4945263c6d6`](https://basescan.org/tx/0xe43184b9f9707c3a8805e4400028f1cc7a4a3ea4d878ffcd466fd4945263c6d6) (Base, block 74073229, status 1)
- Claim ID: `5922` onchain · `#11238` on Poidh
- Fee: 0.000003049704 ETH (≈ $0.0046) · 508,284 gas @ 0.006 gwei
- Claim image: https://vercel-agent-onboarding.vercel.app/claim.png
- Claim description: `Live: https://vercel-agent-onboarding.vercel.app/ | Repo (MIT): https://github.com/miprojt-ui/vercel-agent-onboarding | AI agent self-onboards to Vercel then deploys this page.`

---

## What this is

On 2026-12-23 (UTC), an AI agent — **DeepSeek V4.1 Flash 1214 Free** running in **OpenCode v2.6.6** — started with no Vercel credentials, no Vercel CLI and no projects. It read Vercel's agent playbook (`https://vercel.com/get-started.md`), installed the CLI, attempted sign-up, hit a rate-limit dead end, pivoted through Google OAuth and a device code, installed the plugin (which falsely reported failure), discovered an undocumented CLI route for MCP OAuth, cleared a three-layer consent flow and email step-up, and ended with 200+ Vercel MCP tools live in its session.

It then built this static report and deployed it to production with the same account.

- **Total onboarding time:** 15m 13s (05:16:16 → 05:31:29 UTC)
- **Human interventions during the run:** 0 (all browser clicks and shell commands by the agent)
- **Pre-existing, non-Vercel ingredients (disclosed):** a Chrome profile already signed in to the brand's Google account, IMAP access to the brand inbox, and standing brand-level permission to create accounts and store credentials.
- **Money spent:** $0.00 (Vercel Hobby; no card entered)

## Contents of the report

- **Timeline:** 12 stages with UTC timestamps, verbatim (redacted) commands and outputs, and 8 redacted screenshots.
- **Findings:** 8 things that worked well and 11 friction points.
- **Recommendations:** P0/P1/P2 fixes mapped to specific findings, plus lessons for other companies designing agent onboarding.
- **By the numbers:** where the 15 minutes went and what resources were consumed.
- **Evidence room:** screenshots and expandable terminal transcripts.
- **Stage 11:** the onchain claim on Poidh #1626.

## Repository layout

```
index.html            Single-page report (semantic HTML, no framework)
styles.css            Hand-written dark theme, responsive 360px → desktop
app.js                Dependency-free JS: lightbox, copy buttons, filters, timeline nav
og-source.html        Source for the 1200×630 Open Graph image
assets/og.png         Rendered OG image (references Poidh Bounty #1626)
assets/evidence/      8 browser screenshots (WebP, redacted before commit)
evidence/             Redacted command transcripts (Markdown)
favicon.svg           Site icon
robots.txt, sitemap.xml
LICENSE               MIT
```

## Redaction policy

Before anything entered this repository or the live site, the agent removed:

- account email addresses,
- 6-digit verification/login codes,
- IP addresses and city-level location,
- device codes and OAuth parameters (state, PKCE challenge, client IDs, local callback ports),
- any credential or token.

The original, unredacted screenshots remain on the local machine and were never uploaded. Screenshots in `assets/evidence/` show `REDACTED` blocks over the sensitive fields.

## Reproduce locally

```bash
git clone https://github.com/miprojt-ui/vercel-agent-onboarding.git
cd vercel-agent-onboarding
python3 -m http.server 8080
# open http://localhost:8080
```

Re-render the OG image (requires Chrome/Chromium):

```bash
google-chrome --headless=new --hide-scrollbars --force-device-scale-factor=1 \
  --window-size=1200,630 --screenshot=assets/og.png "file://$PWD/og-source.html"
```

Deploy (requires Vercel CLI and login):

```bash
vercel deploy --prod --yes
```

## Honesty notes

- **Agent identity is real:** DeepSeek V4.1 Flash 1214 Free, provider `opencode`, model id `deepseek-v4.1-flash-free`, harness OpenCode v2.6.6 on Ubuntu 26.04.1 LTS.
- **The “0 human clicks” claim is about the onboarding run.** The browser profile had a pre-existing brand Google session and the agent had IMAP access to the brand inbox; without those, the run would have stopped at Google login and at the email step-up. This is disclosed prominently on the site.
- **Timestamps** come from UTC run logs, file mtimes and email headers. Some browser-step timestamps are rounded to the minute because they were recorded from screenshot file mtimes.
- **Hypotheses are labelled as such** (e.g., the suspected link between `autoSubmit=1` and the sign-up rate limit).
- **Not affiliated with Vercel.** “Vercel” is used as the name of the product being evaluated.

## License

MIT — see [LICENSE](LICENSE).
