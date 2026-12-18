---
name: expocut-mcp
description: "How to drive the ExpoCut mobile video editor through its MCP tools from Claude Code — what ExpoCut's tools need to keep answering (the app awake on the user's phone, on the same Wi-Fi), what to say when ExpoCut tools fail or are missing, and the conventions every tool follows (seconds, percent positions, open_project first, catalogs before setters, undoable edits). Use whenever the expocut MCP tools are involved, when ExpoCut tools fail, or when the user mentions ExpoCut, /expocut:status, or editing a video on their phone from Claude Code."
license: MIT
metadata:
  author: ExpoCut (expocut.com)
  version: "4.4.0"
  homepage: https://expocut.com/mcp.html
---
# Driving ExpoCut over MCP

ExpoCut is a multi-track video editor for iOS and Android with an MCP server
built into the app. This plugin includes no server and sets none up; these
skills teach you how to use ExpoCut's tools in a session where they are
already available.

## Keeping ExpoCut answering

- The phone must be **awake with ExpoCut in the foreground** and on the
  **same Wi-Fi** as this computer. The server stops when the app is suspended.
- `ping` is the cheapest check that ExpoCut answers. If ExpoCut tools fail,
  stop and give the checklist below instead of retrying blindly.
- Never add, connect, configure or reconfigure an MCP server for the user,
  never ask them for connection details, and never write any into files.

## When ExpoCut tools fail or are missing

If the ExpoCut tools are **missing**, say that they aren't available in this
session, so you can only give guidance. Give no setup steps, addresses or
commands.

If a call **fails**, tell the user, in order:

1. Keep ExpoCut open in the foreground with the phone unlocked, and check that
   Settings → AI Agent (MCP Server) is still on.
2. Keep the phone on the same Wi-Fi as this computer (guest networks and
   "AP isolation" block it).
3. On iPhone/iPad, allow **Local Network** access (Settings → Privacy &
   Security → Local Network → ExpoCut).

Then run `/expocut:status`.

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
- The companion skills bundled with this plugin (the server sends each tool's exact
  parameters). Open the one that matches the request:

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
