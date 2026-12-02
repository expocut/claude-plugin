---
description: Show whether Claude Code can reach ExpoCut on your phone right now
---
# ExpoCut connection status

Call the `ping` tool from the expocut MCP server and summarise the result for the user in one or two sentences.

- **It answers "pong"**: ExpoCut is connected and its tools are ready to use.
- **The expocut tools are missing**: ExpoCut's server has not been connected to Claude Code yet. That is a one-time step the user does themselves, described under "Connect your phone" in this plugin's README (also at https://expocut.com/mcp.html). Do not set it up for them.
- **The call fails, or `/mcp` shows expocut as failed or needing authentication**: give this checklist, in order:
  1. ExpoCut is open on the phone, the phone is unlocked, and **Settings → AI Agent (MCP Server)** is on.
  2. The phone and this computer are on the same Wi-Fi (guest networks and "AP isolation" block the connection). On iPhone or iPad, ExpoCut has **Local Network** access under Settings → Privacy & Security → Local Network.
  3. The Server URL the user connected still matches the one ExpoCut shows now (phones can get a new address after reconnecting to Wi-Fi), and the token is current (it changes when **Rotate** is tapped). If either changed, the user updates their connection as the README describes.

Never ask the user to paste the token into this chat.
