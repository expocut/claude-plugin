# ExpoCut for Claude Code

**Edit videos on your phone from your terminal.** This plugin teaches Claude
Code to drive [ExpoCut](https://expocut.com), the mobile video editor with an
MCP server built in, over your local Wi-Fi. No cloud, no upload: Claude talks to the
app on your phone, and every edit lands live on the timeline where you can undo
it.

```
> make a 15-second 9:16 reel from my last three clips, punchy captions, teal-orange grade
```

What you get:

- **340+ MCP tools** covering the whole editor: projects, clips, keyframes,
  masks, text animations, 224 effects, 110 shaders, LUTs and CDL grading, stems
  and ducking, on-device voiceover and captions, Lottie / FCPXML / .mogrt import,
  and export to MP4.
- **18 editing skills** that teach Claude how a good editor works: reels and
  hooks, motion graphics, compositing, colour, FX looks, audio post, kinetic
  captions, data widgets, templates and brand kits. Each ships the exact tool
  signatures, generated from the app's code.
- **Nothing to install on the computer.** Claude Code talks to the phone
  directly over your Wi-Fi; you add it once with `claude mcp add`.

## Install

```bash
claude plugin marketplace add expocut/claude-plugin
claude plugin install expocut
```

(If you have several marketplaces with a plugin called `expocut`, use
`claude plugin install expocut@expocut-plugins`.)

Then in ExpoCut open **Settings → AI Agent (MCP Server)**, switch it on, and
add it to Claude Code once from your own terminal, typing the whole Server URL
and token exactly as ExpoCut shows them:

```bash
claude mcp add --transport http expocut <Server URL> --header "Authorization: Bearer <Bearer Token>" --scope user
```

Restart Claude Code and run `/expocut:status`. When the phone's address
changes or you tap **Rotate**, run `claude mcp remove expocut --scope user`
and add it again.

Needs the phone on the same Wi-Fi. Full guide and troubleshooting: [plugins/expocut/README.md](plugins/expocut/README.md).

## Try these

- "List my ExpoCut projects and open the newest one."
- "Add captions from the voiceover and make them pop word by word."
- "Give this a cinematic teal-orange look, but keep skin tones natural."
- "Cut this 4-minute talk down to a 45-second short with a hook in the first 2 seconds."
- "Duck the music under the voice and normalise for TikTok."

## Claude Desktop app

For Claude Desktop, a small Node bridge ships as a Desktop extension; it also
re-finds the phone when its address changes and keeps the tool list while it
sleeps. Build it with `npm run build:desktop`
and install `desktop-extension/dist/expocut-<version>.mcpb` from Settings →
Extensions, or download the bundle from the releases page. Paste the Server URL
and Bearer Token into the extension settings. Details:
[desktop-extension/README.md](desktop-extension/README.md).

Layout:

```
.claude-plugin/marketplace.json   the marketplace (lists ./plugins/expocut)
plugins/expocut/                  the plugin: commands/, skills/ (Markdown + JSON only)
desktop-extension/                bridge/, manifest + build script for the Claude Desktop extension
```

Develop and test:

```bash
npm test                                  # Desktop bridge tests against a fake phone
claude --plugin-dir ./plugins/expocut     # load the plugin from disk
claude plugin validate .                  # validate marketplace + plugin manifests
```

## License

Copyright (c) 2026 ExpoCut. Released under the MIT License; see [LICENSE](LICENSE).
