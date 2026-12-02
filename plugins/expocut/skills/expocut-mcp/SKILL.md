---
name: expocut-mcp
description: "How to drive the ExpoCut mobile video editor through its MCP tools from Claude Code — the connection model (the app on the user's phone over local Wi-Fi, reached directly over HTTP), what to do when ExpoCut tools fail to connect or are missing, and the conventions every tool follows (seconds, percent positions, open_project first, catalogs before setters, undoable edits). Use whenever the expocut MCP tools are involved, when ExpoCut tools fail to connect, or when the user mentions ExpoCut, /expocut:connect, or editing a video on their phone from Claude Code."
license: MIT
metadata:
  author: ExpoCut (expocut.com)
  version: "4.1.0"
  homepage: https://expocut.com/mcp.html
---
# Driving ExpoCut over MCP

ExpoCut is a multi-track video editor for iOS and Android. It embeds an MCP
server that only listens on the phone's private network address. The
user registers it in Claude Code once as an HTTP MCP server named `expocut`
(see below); Claude Code then connects straight to that address with the
user's Bearer Token. Nothing goes through the internet.

## Connection model

- The phone must be **awake with ExpoCut in the foreground** and on the
  **same Wi-Fi** as this computer. The server stops when the app is suspended.
- The user pairs once, in a terminal of their own, with the Server URL and
  Bearer Token from **ExpoCut → Settings → AI Agent (MCP Server)**:
  `claude mcp add --transport http expocut YOUR_SERVER_URL --header "Authorization: Bearer YOUR_TOKEN" --scope user`.
  `/expocut:connect` walks through it. Never run that command for them.
- `ping` is the cheapest check that ExpoCut answers. If ExpoCut tools fail
  with a connection or authentication error, or are missing entirely, stop
  and give the checklist below instead of retrying blindly.
- Never ask the user to paste the token into chat, and never write tokens
  into project files; it belongs only in their own `claude mcp add` command.

## When ExpoCut is not connected

Tell the user, in order:

1. Open ExpoCut → Settings → AI Agent (MCP Server) and turn it on.
2. On iPhone/iPad, allow **Local Network** access when prompted (or in
   Settings → Privacy & Security → Local Network → ExpoCut).
3. Keep the phone on the same Wi-Fi and unlocked with ExpoCut open.
4. If ExpoCut was never added, or its address or token changed (phones can
   get a new address; **Rotate** changes the token), re-add the server as in
   `/expocut:connect`, restart Claude Code or reconnect expocut in `/mcp`, and
   run `/expocut:status` to re-check.

## Conventions every tool follows

- **Time is seconds.** `startTime`, `duration`, `timeSec`, `*Sec`,
  `*Duration` arguments are decimal seconds (`0.5`, not `500`). Readouts such
  as `get_layer` and `get_project` report milliseconds.
- **Position is top-left percent.** `x` / `y` are 0–100 % of the canvas.
  Full-canvas layers pass `stretchToCanvas: true`.
- **Open a project first.** Layer and setter tools need an open project:
  `create_project` (or `list_projects`) then `open_project`, which also
  navigates the app to the editor.
- **Catalog before setter.** Tools that take an id (`effectId`, `fontId`,
  `transitionId`, `shaderId`, `shapeId`…) reject unknown ids with a hint to the
  matching `list_*` tool or `get_effect_schema`. Discover at runtime; catalogs
  evolve between app versions.
- **Z-order: 0 is front.** New layers land at `trackIndex 0`; use
  `reorder_layer` to restack.
- **Every call is undoable** in the app's edit history, but the edit is live
  on the user's device the moment it returns. Confirm before deleting projects
  or media, and never loop a failing call.

## Typical loop

```text
list_projects / create_project → open_project
add_video_layer / add_image_layer / add_text_layer …   (time in seconds)
set_* / update_layer / keyframe_add                     (ids from list_*)
describe_canvas { timeSec }   cheap, image-free layout readout
capture_canvas  { timeSec }   a real frame you can look at
get_export_allowance {}       can this installation export right now?
export_project  {}            → get_render_status until the file path appears
```

Prefer `describe_canvas` for checking geometry and reserve `capture_canvas`
for judging the look; both drive the live editor, so keep the phone awake.
If an export is refused, call `get_export_allowance` and tell the user what
it reports; anything it asks for is done in the app, not over MCP.

## Where to look things up

- Full tool reference with schemas: https://expocut.com/mcp.html
- The companion skills bundled with this plugin (each ships `references/tools.md`
  with exact signatures). Open the one that matches the request:

| ask | skill |
| --- | --- |
| make a reel / edit these clips / everyday flow | expocut-video-creating |
| projects, tracks, playback, undo, checkpoints, inspection, export settings | expocut-editor-ops |
| keyframes, motion paths, camera moves (follow / smash zoom / shake / depth of field), mask animation | expocut-motion-graphics |
| blend modes, mattes, parenting, time remap, chroma key, layer fit | expocut-compositing |
| fast cuts, speed ramps, junction transitions, zoom punches | expocut-social-speed-edit |
| LUTs, CDL, colour adjust, light regions | expocut-color-grading |
| effects, shaders, video effects, light leaks, borders | expocut-fx-looks |
| stems, ducking, beat cuts, cleanup, loudness, audio effects | expocut-audio-post |
| voiceover, transcription, captions from narration | expocut-voice-narration |
| text animations, styles, fonts, lower thirds, captions | expocut-kinetic-captions |
| chart race, widgets, device mockups | expocut-data-widgets |
| shapes, brushes, mesh gradients, layouts, SVG | expocut-shapes-layouts |
| Lottie / .mogrt / FCPXML import and export | expocut-template-import |
| bundled templates, reel themes, brand kits | expocut-templates-brand |
| authoring an .ectpl reel template | expocut-reel-templates |
| registering custom FX, LUTs, borders, masks, light leaks | expocut-asset-authoring |
| hooks, pacing, safe zones, retention | expocut-retention-playbook |
