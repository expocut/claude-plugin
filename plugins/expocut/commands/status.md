---
description: Show whether Claude Code can reach ExpoCut on your phone right now
---
# ExpoCut connection status

Call the `ping` tool from the expocut MCP server and summarise the result for the user in one or two sentences.

- **It answers "pong"**: ExpoCut is connected and its tools are ready to use.
- **The expocut tools are missing**: ExpoCut's MCP server isn't available in this session. Say so, and point the user to ExpoCut → Settings → AI Agent (MCP Server) and https://expocut.com/mcp.html. Do not set anything up for them.
- **The call fails, or `/mcp` shows expocut as failed or needing authentication**: give this checklist, in order:
  1. ExpoCut is open on the phone, the phone is unlocked, and **Settings → AI Agent (MCP Server)** is on.
  2. The phone and this computer are on the same Wi-Fi (guest networks and "AP isolation" block the connection). On iPhone or iPad, ExpoCut has **Local Network** access under Settings → Privacy & Security → Local Network.
  3. The address and token ExpoCut shows may have changed (phones can get a new address after reconnecting to Wi-Fi; **Rotate** changes the token). https://expocut.com/mcp.html explains what to do.

Never ask the user to paste the token into this chat.
