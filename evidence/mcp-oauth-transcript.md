# MCP OAuth transcript — redacted

Run date: 2026-12-23 (UTC). All OAuth parameters below are elided.
Redactions: `<brand-email>` replaces the account email; `<port>` replaces the local
callback port; `state`, `code_challenge`, `client_id` and authorization codes are removed.

---

## 1. Starting the headless OAuth flow

`opencode mcp auth vercel` was discovered via `opencode mcp --help`; the Vercel
playbook only instructs OpenCode users to “ask the user to run `/mcps`”.

First attempt started about 05:24–05:25 UTC with a 240 s process timeout. It expired
mid-consent after the team step. It had to be restarted at 05:29:26 UTC; previously
authorized teams carried over.

Second attempt (successful):

```text
$ opencode mcp auth vercel
◇  Authorization started
●  Authorize vercel in your browser. This window will close automatically.
●  https://vercel.com/oauth/authorize?response_type=code&client_id=<redacted>
   &code_challenge=<redacted>&redirect_uri=http%3A%2F%2F127.0.0.1%3A<port>%2Fcallback
   &state=<redacted>&scope=openid+offline_access&resource=https%3A%2F%2Fmcp.vercel.com%2F
◇  Waiting for authorization...

$ opencode mcp list
⚠  vercel  needs authentication
```

## 2. Consent screens (browser, agent-driven)

The authorize page showed:

- “opencode is requesting to use Vercel MCP with your Vercel account.”
- “opencode is hosted at opencode.ai and isn't verified by Vercel.”
- **Read and write permissions (31)** · **Read-only permissions (5)**
- “Authorize at least one team” with a team entry and an **Authorize** link.
- A disabled **Allow Access** button.

Sequence (timestamps from screenshot mtimes):

| UTC | Step | Result |
|---|---|---|
| 05:25:47 | Authorize URL opened; page inspected | Team step visible, Allow Access disabled |
| 05:27:11 | Team **Authorize** clicked | Second panel: project scope (screenshot `06-mcp-project-scope.webp`) |
| 05:27:32 | Automatic Vercel email arrives | “`<CODE>` is your Vercel log in code” — “You already have a Vercel account, so we'll log you in instead.” Not requested |
| 05:27:48 | Project scope checkbox checked; **Authorize** clicked | Returned to first panel; **Allow Access** now enabled |
| 05:27:53 | **Allow Access** clicked | Third layer: **Verify Your Identity** modal |
| ~05:29:26 | First `opencode mcp auth` process had expired (240 s timeout) | Restarted OAuth; team authorization retained |
| 05:30:02 | Consent revisited | Project scope step shown again |
| 05:30:44 | Clicked **Send Code**; Vercel email arrives | “We received a request … to confirm the following action on your Vercel account: authorize app. Use this code: `<CODE>`. This code expires in 5 minutes.” |
| 05:30:48 | 6-digit code entered into six-box input (screenshot `07-mcp-email-verification.webp`) | Authorization completed in browser |
| 05:31:29 | CLI process exits | `◆ Connected to vercel` / `Done` |
| 05:31:30 | Browser success page captured (`08-mcp-connected.webp`) | “Authorization successful. OpenCode is now connected to vercel.” |

Inbox reads were performed with the agent's IMAP skill against the brand inbox
(address and credentials stored locally only, not in this repo). Two messages were
read during the window:

```text
uid 663 · 2026-12-23 05:27:32 UTC · Vercel <system@vercel.com>
Subject: <CODE> is your Vercel log in code
Body: WELCOME BACK TO VERCEL — You already have a Vercel account, so we'll log you in instead.
      A login request was made from <redacted location>. ...

uid 664 · 2026-12-23 05:30:44 UTC · Vercel <system@vercel.com>
Subject: Your Vercel security code: <CODE>
Body: We received a request from <redacted location> to confirm the following action on
      your Vercel account: authorize app. Use this code: <CODE>. This code expires in 5 minutes.
```

Location and IP in the emails were redacted from the published screenshots.

## 3. Connection verified

```text
$ opencode mcp list
✓ vercel  connected

$ cat /tmp/opencode/opencode-mcp-auth.log | tail
◆  Connected to vercel
└  Done
```

Immediately afterwards, the running OpenCode session loaded the Vercel MCP server
without a restart. 200+ tools became available. First two verification calls:

```text
▶ list_teams({})
{
  "teams": [
    {
      "name": "miprojt-8125's projects",
      "slug": "miprojt-8125",
      "id": "<team-id>",
      "billing": { "plan": "hobby" }
    }
  ]
}

▶ search_vercel_documentation({ "topic": "deploy from CLI static site" })
### Deploy a single static file with vercel or vercel deploy
Source: https://vercel.com/docs/cli/deploy
Pass a file path to deploy only that file using static settings. ...
```

MCP tools used later to confirm the deployment: `list_projects`, `list_deployments`.
