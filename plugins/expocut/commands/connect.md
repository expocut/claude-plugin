---
description: Pair Claude Code with ExpoCut on your phone (one claude mcp add command, run in your own terminal)
---
# Connect to ExpoCut

Walk the user through pairing. Keep it short and in this order:

1. On the phone, open **ExpoCut → Settings → AI Agent (MCP Server)** and turn it on. On iPhone or iPad, allow **Local Network** access when iOS asks. Keep ExpoCut open and the phone on the same Wi-Fi as this computer.
2. In a terminal of their own (not in this chat), run this once, replacing YOUR_SERVER_URL and YOUR_TOKEN with the **Server URL** and **Bearer Token** that ExpoCut shows:

   ```bash
   claude mcp add --transport http expocut YOUR_SERVER_URL --header "Authorization: Bearer YOUR_TOKEN" --scope user
   ```

   `--scope user` makes ExpoCut available in every project. If an `expocut` server already exists, remove it first with `claude mcp remove expocut --scope user`.
3. Restart Claude Code (or run `/mcp` and reconnect expocut), then run `/expocut:status` to check the connection.

If the phone later gets a new Wi-Fi address, ExpoCut shows the new Server URL: remove the server and add it again with the new URL.

Never run the command for the user, and do not ask them to paste the token into this chat or write it to any file in the project. If they already pasted it here, tell them to tap **Rotate** in ExpoCut and use the new token in their terminal.
