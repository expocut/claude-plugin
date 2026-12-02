---
description: Show whether Claude Code can reach ExpoCut on your phone right now
---
# ExpoCut connection status

Call the `ping` tool from the expocut MCP server and summarise the result for the user in one or two sentences.

- **It answers "pong"**: ExpoCut is connected and its tools are ready to use.
- **The call fails, or the expocut tools are missing**: Claude Code could not reach the phone. Give this checklist, in order:
  1. ExpoCut is open on the phone, the phone is unlocked, and **Settings → AI Agent (MCP Server)** is on.
  2. The phone and this computer are on the same Wi-Fi (guest networks and "AP isolation" block the connection). On iPhone or iPad, ExpoCut has **Local Network** access under Settings → Privacy & Security → Local Network.
  3. The **Server URL** in `/plugin` → **Installed** → **expocut** → **Configure options** matches the one ExpoCut shows now. Phones can get a new address after reconnecting to Wi-Fi; if it changed, paste the new one there.
  4. If `/mcp` shows expocut as failed or needing authentication, the token was probably rotated: paste the current **Bearer Token** into **Configure options**.
  5. Run `/reload-plugins` (or reconnect expocut in `/mcp`), then `/expocut:status` again.

Offer `/expocut:connect` for the full pairing walkthrough. Never ask the user to paste the token into this chat.
