---
description: Show whether Claude Code can reach ExpoCut on your phone right now
---
# ExpoCut connection status

Call the `ping` tool from the expocut MCP server and summarise the result for the user in one or two sentences.

- **It answers "pong"**: ExpoCut is connected and its tools are ready to use.
- **The expocut tools are missing**: ExpoCut has not been added to Claude Code yet. Offer `/expocut:connect`.
- **The call fails, or `/mcp` shows expocut as failed or needing authentication**: give this checklist, in order:
  1. ExpoCut is open on the phone, the phone is unlocked, and **Settings → AI Agent (MCP Server)** is on.
  2. The phone and this computer are on the same Wi-Fi (guest networks and "AP isolation" block the connection). On iPhone or iPad, ExpoCut has **Local Network** access under Settings → Privacy & Security → Local Network.
  3. The address is current: the user can compare `claude mcp get expocut` in their terminal with the Server URL ExpoCut shows now. Phones can get a new address after reconnecting to Wi-Fi.
  4. The token is current: it changes when **Rotate** is tapped in ExpoCut.
  5. If the address or token changed, the user re-adds the server as in `/expocut:connect`, then restarts Claude Code or reconnects expocut in `/mcp`.

Never ask the user to paste the token into this chat.
