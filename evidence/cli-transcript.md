# CLI transcript — redacted

Run date: 2026-12-23 (UTC). Agent: DeepSeek V4.1 Flash 1214 Free in OpenCode v2.6.6.
Redactions: `<brand-email>` replaces the account email; `<CODE>` replaces device codes;
`<port>` replaces the local OAuth callback port; long tokens/IDs in URLs are removed.

---

## 1. Discovery

```text
$ curl -sS https://vercel.com/get-started.md | head
---
title: Get started with Vercel
...
surfaces: [cli, plugin, skills, mcp]
---
```

Fetched 2026-12-23 05:16:16 UTC · HTTP 200 · `content-type: text/markdown` · 10,283 bytes.
The playbook has three sections (CLI, guidance/plugin, MCP), a completion checklist,
and a fallback (`vercel deploy --temporary`) for agents without an account.

## 2. CLI install and logged-out state

```text
$ npm install --global vercel@latest
added 13 packages in 14s

$ vercel --version
Vercel CLI 69.8.0 (native)

$ vercel whoami
> Logged out.
> Run `vercel deploy --temporary` to create a temporary deployment you can claim later,
  or `vercel login` to log in.

$ vercel project ls
> No projects found under miprojt-8125.
```

Note: `vercel project ls` also printed onboarding instructions addressed to AI agents
(“If the user already requested Vercel setup, skip this offer. Otherwise, ask if they
want to onboard to Vercel…”). That paragraph is omitted from data output here; it is
reported as friction finding F10.

```text
$ vercel login --help
# no non-interactive flags listed

$ vercel signup --help
# reveals: --email <EMAIL>
```

## 3. Sign-up attempt (rate-limited)

Started in background at 05:16:42 UTC so the CLI could wait while browser automation ran.

```text
$ vercel signup --email <brand-email>
> Visit https://vercel.com/signup?email=<brand-email>&autoSubmit=1&next=%2Foauth%2Fdevice%3Fuser_code%3D<CODE>
  to create your account with <brand-email> (device code <CODE>).
```

Browser result at 05:17:33 UTC (screenshot `01-signup-rate-limited.webp`):

```text
You just made an attempt. Please try again in a few minutes.
```

No error code, no timer, no alternative buttons on the error state. The agent opened
“Other Sign Up options”, which revealed Google, GitHub, Claude and ChatGPT.

## 4. Google OAuth pivot and device approval

Browser steps (all executed by the agent over Chrome DevTools Protocol):

1. 05:18:44 UTC — expand “Other Sign Up options”.
2. 05:20:15 UTC — click “Continue with Google”; choose the brand account on the chooser.
3. 05:20:58 UTC — Google consent screen: click “Continuar” (UI locale: Spanish).
4. 05:21:45 UTC — Vercel device page: `<CODE>` matches the CLI; team selected;
   click “Allow Access”.
5. 05:22:42 UTC — CLI finishes, writes `~/.local/share/com.vercel.cli/auth.json`.

```text
  Welcome to Vercel! Your account is ready and you are signed in.

$ vercel whoami
miprojt-8125

$ vercel project ls
No projects found under miprojt-8125.
```

The welcome output also recommends enabling 2FA and says “The account owner must
enable 2FA in a browser. Give this link to the user.”

## 5. Plugin setup

```text
$ vercel setup plugin
{
  "status": "confirmation_required",
  "message": "Re-run with --yes to install the Vercel plugin for OpenCode.",
  ...
}
```

```text
$ vercel setup plugin --yes
Installed the Vercel plugin for OpenCode. Restart OpenCode, then run /mcps to sign in.

{
  "status": "error",
  "reason": "plugin_failed",
  "message": "Couldn't inspect Codex plugins. Install or update the Codex CLI, sign in with `codex login`, then re-run `vercel setup plugin --agent codex`. Installed the Vercel plugin for OpenCode.",
  "plugins": [
    { "agent": "claude-code", "status": "not_detected" },
    { "agent": "codex",       "status": "failed", "message": "Couldn't inspect Codex plugins..." },
    { "agent": "opencode",    "status": "installed", "message": "Installed the Vercel plugin for OpenCode." }
  ]
}
✗ Setup incomplete
  Vercel plugin   Failed for Codex; Confirmation required for OpenCode
```

Verification of the actual result:

```text
$ opencode plugin list
vercel-plugin   06632f0   github:vercel/vercel-plugin
```

Config written at `~/.config/opencode/opencode.json` (05:23:37 UTC) with
`"plugins": ["github:vercel/vercel-plugin"]`.

`vercel setup --dry-run` produced the same `status: "error"` / `✗ Setup incomplete`
summary while confirming the OpenCode plugin was installed (screenshot/terminal log).

## 6. MCP discovery

```text
$ vercel mcp --clients "OpenCode"
{
  "status": "error",
  "reason": "invalid_clients",
  "message": "Invalid client(s): OpenCode. Valid options: Claude Code, Claude.ai and Claude for desktop, Cursor, VS Code with Copilot.",
  "next": [ { "command": "vercel mcp --clients 'Cursor,VS Code with Copilot'" } ]
}

$ opencode mcp list
No MCP servers configured

$ opencode mcp --help
# reveals: opencode mcp auth [name]
```

See `mcp-oauth-transcript.md` for the OAuth flow that followed.

## 7. Environment

- Ubuntu 26.04.1 LTS · Linux 7.0.0-48-generic
- Node v22.23.1 · npm 10.9.8
- Vercel CLI 69.8.0
- OpenCode 2.6.6
- Google Chrome 157.0.8103.50 (Playwright over CDP, `http://127.0.0.1:9222`)
