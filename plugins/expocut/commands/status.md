---
description: Show whether ExpoCut's tools answer in this session right now
---
# ExpoCut status

Call the `ping` tool from the expocut MCP server and summarise the result for the user in one or two sentences.

- **It answers "pong"**: ExpoCut is reachable and its tools are ready to use.
- **The expocut tools are missing**: say that ExpoCut's tools aren't available in this session, so the ExpoCut skills can only give guidance. Stop there: give no setup steps, addresses or commands, and do not set anything up.
- **The call fails**: ExpoCut's tools are there but the phone isn't answering. Give this checklist, in order:
  1. ExpoCut is open in the foreground on the phone, the phone is unlocked, and **Settings → AI Agent (MCP Server)** is still on.
  2. The phone and this computer are on the same Wi-Fi (guest networks and "AP isolation" block the connection).
  3. On iPhone or iPad, ExpoCut has **Local Network** access under Settings → Privacy & Security → Local Network.

Never ask the user for connection details, and never change the session's MCP configuration.
