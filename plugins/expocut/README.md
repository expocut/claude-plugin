# ExpoCut plugin for Claude Code

Teaches Claude Code to edit videos with [ExpoCut](https://expocut.com), the
mobile video editor with an MCP server built in. The plugin ships 18
`expocut-*` editing skills (each with a `references/tools.md` of exact tool
signatures generated from the app) and three pairing commands. Claude Code
talks to ExpoCut's 340+ MCP tools on your phone or tablet directly over your
local Wi-Fi.

## Install

```bash
claude plugin marketplace add expocut/claude-plugin
claude plugin install expocut
```

Requirements: Claude Code 2.x. ExpoCut and this computer must be on the same
Wi-Fi. Nothing else is installed or run on this computer.

## Pair with your phone

1. In ExpoCut open **Settings → AI Agent (MCP Server)** and turn it on.
   On iPhone/iPad, allow **Local Network** access when iOS asks.
2. Copy the **Server URL** and **Bearer Token** it shows.
3. In your terminal, add ExpoCut to Claude Code once:

   ```bash
   claude mcp add --transport http expocut YOUR_SERVER_URL --header "Authorization: Bearer YOUR_TOKEN" --scope user
   ```

4. Restart Claude Code, then run `/expocut:status` to check.

`/expocut:connect` walks you through the same steps. Then try "list my ExpoCut
projects" or "make a 15-second 9:16 reel from my last project".

When the phone gets a new Wi-Fi address, ExpoCut shows the new Server URL: run
`claude mcp remove expocut --scope user` and add it again.

**Upgrading from 0.2.x or 0.3.x:** the plugin no longer sets up the connection
from its settings form, so add ExpoCut once with the command above. The old
Server URL and Bearer Token settings are no longer used.

## Commands

| Command | What it does |
| --- | --- |
| `/expocut:connect` | Walk through adding ExpoCut with `claude mcp add` |
| `/expocut:status` | Check whether ExpoCut answers, with a fix-it checklist |
| `/expocut:disconnect` | Explain how to remove the server and revoke the token |

## How it works

ExpoCut's MCP server speaks Streamable HTTP on the phone's private network
address and requires the Bearer Token. `claude mcp add` registers it with
Claude Code as a server named `expocut`; Claude Code connects to it directly
and sends the token in the `Authorization` header. The plugin itself contains
only Markdown and JSON: skills that know ExpoCut's tools and workflows, and
the pairing commands.

## Troubleshooting

- **expocut shows as failed in `/mcp`**: the phone is asleep, ExpoCut is in
  the background, you are on different networks, or the phone got a new
  address. Guest Wi-Fi and "AP isolation" block phone-to-computer traffic.
  Compare `claude mcp get expocut` with the Server URL ExpoCut shows; if it
  changed, remove and re-add the server, then restart Claude Code.
- **expocut needs authentication in `/mcp`**: the token was rotated in
  ExpoCut. Remove and re-add the server with the new token.
- **iPhone shows the server as running but nothing connects**: Local Network
  permission was denied. Enable ExpoCut under Settings → Privacy & Security →
  Local Network.
- **Tools do not appear after pairing**: restart Claude Code, or run `/mcp`
  and reconnect `expocut`. Check `claude mcp list` shows it.

## Development

```bash
claude --plugin-dir .              # try the plugin from this folder
claude plugin validate .           # manifest check
```

The `expocut-*` skills are copies of https://expocut.com/skills/, refreshed
from the ExpoCut source before each release (text files only: the reel
template linter `validate-reel.mjs` is published on expocut.com instead). Their tool snippets are validated against the app's MCP registry by a parity test
there, so a renamed tool or parameter fails CI before it can reach a skill.

## License

Copyright (c) 2026 ExpoCut. Released under the MIT License; see [LICENSE](../../LICENSE) at the repository root.
