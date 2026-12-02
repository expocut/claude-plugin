# ExpoCut plugin for Claude Code

Connects Claude Code to the MCP server built into the [ExpoCut](https://expocut.com)
video editor on your phone or tablet, over your local Wi-Fi. Once paired, Claude
Code can build, review and export videos with ExpoCut's 340+ MCP tools, and the
18 bundled `expocut-*` skills teach it the editing workflows, each with a
`references/tools.md` of exact tool signatures generated from the app.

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
3. In Claude Code run `/plugin`, open the **Installed** tab, select
   **expocut**, and choose **Configure options**. Paste the Server URL and
   Bearer Token. The token is stored in your system credential store, not in
   a file.
4. Run `/reload-plugins`, then `/expocut:status` to check.

`/expocut:connect` walks you through the same steps. Then try "list my ExpoCut
projects" or "make a 15-second 9:16 reel from my last project".

**Upgrading from 0.2.x:** the plugin no longer runs a Node bridge; Claude Code
connects to the phone directly. Your Server URL and Bearer Token carry over.
The phone is no longer re-found automatically when its Wi-Fi address changes:
paste the new Server URL from ExpoCut into **Configure options** instead.
`~/.expocut/` (from 0.1.x) and the old tool-list cache are no longer used; you
can delete them.

## Commands

| Command | What it does |
| --- | --- |
| `/expocut:connect` | Walk through pairing in the plugin's settings |
| `/expocut:status` | Show the configured address and whether ExpoCut answers |
| `/expocut:disconnect` | Explain how to unpair and revoke the token |

## How it works

`.mcp.json` registers ExpoCut as a Streamable HTTP MCP server. Claude Code
connects straight to the **Server URL** and sends the **Bearer Token** in the
`Authorization` header. Both come from the plugin's settings; the token is
kept in the system credential store and only ever sent to that URL. No local
program runs, and no credential is read from or written to a file.

| Plugin option | Meaning |
| --- | --- |
| **Server URL** | the address ExpoCut shows, e.g. `http://192.168.1.20:7333/mcp` |
| **Bearer Token** (sensitive) | the token ExpoCut shows; tap **Rotate** in the app to revoke it |

## Troubleshooting

- **expocut shows as failed in `/mcp`**: the phone is asleep, ExpoCut is in
  the background, you are on different networks, or the phone got a new
  address. Guest Wi-Fi and "AP isolation" block phone-to-computer traffic.
  Compare the Server URL in ExpoCut with **Configure options**, then
  `/reload-plugins` and `/expocut:status`.
- **expocut needs authentication in `/mcp`**: the token was rotated in
  ExpoCut. Copy the new one into **Configure options** and run `/reload-plugins`.
- **iPhone shows the server as running but nothing connects**: Local Network
  permission was denied. Enable ExpoCut under Settings → Privacy & Security →
  Local Network.
- **Tools do not appear after pairing**: run `/reload-plugins`, or `/mcp` and
  reconnect `expocut`, or restart Claude Code.

## Development

```bash
claude --plugin-dir .              # try the plugin from this folder
claude plugin validate .           # manifest check
```

The `expocut-*` skills are copies of https://expocut.com/skills/, refreshed
from the ExpoCut source before each release. Their tool snippets are validated against the app's MCP registry by a parity test
there, so a renamed tool or parameter fails CI before it can reach a skill.

## License

Copyright (c) 2026 ExpoCut. Released under the MIT License; see [LICENSE](../../LICENSE) at the repository root.
