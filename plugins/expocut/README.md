# ExpoCut plugin for Claude Code

Teaches Claude Code to edit videos with [ExpoCut](https://expocut.com), the
mobile video editor with an MCP server built in. The plugin ships 18
`expocut-*` editing skills (each with a `references/tools.md` of exact tool
signatures generated from the app) and a `/expocut:status` check. The plugin
contains only Markdown and JSON.

## Install

```bash
claude plugin marketplace add expocut/claude-plugin
claude plugin install expocut
```

Requirements: Claude Code 2.x, and ExpoCut on a phone or tablet on the same
Wi-Fi as this computer.

## Connect your phone

ExpoCut's MCP server is one you host yourself: it runs inside the ExpoCut app
on your own phone and only listens on your local network. Connect it to Claude
Code once:

1. In ExpoCut open **Settings → AI Agent (MCP Server)** and turn it on.
   On iPhone/iPad, allow **Local Network** access when iOS asks.
2. In your own terminal, add it as an HTTP MCP server named `expocut`, typing
   the whole **Server URL** and the **Bearer Token** exactly as ExpoCut shows
   them (the URL looks like `http://192.168.1.20:7333/mcp`):

   ```bash
   claude mcp add --transport http expocut <Server URL> --header "Authorization: Bearer <Bearer Token>" --scope user
   ```

3. Restart Claude Code, then run `/expocut:status`.

Then try "list my ExpoCut projects" or "make a 15-second 9:16 reel from my
last project".

When the phone gets a new Wi-Fi address, or you tap **Rotate** in ExpoCut, run
`claude mcp remove expocut --scope user` and add it again with the new values.
To disconnect, remove it the same way and tap **Rotate** to revoke the token.
The full tool reference is at https://expocut.com/mcp.html.

**Upgrading from 0.2.x–0.4.x:** the plugin no longer sets up the connection or
ships `/expocut:connect` and `/expocut:disconnect`; connect once as above.

## Troubleshooting

- **expocut shows as failed in `/mcp`**: the phone is asleep, ExpoCut is in
  the background, you are on different networks, or the phone got a new
  address. Guest Wi-Fi and "AP isolation" block phone-to-computer traffic.
  Compare `claude mcp get expocut` with the Server URL ExpoCut shows; if it
  changed, remove and re-add the server, then restart Claude Code.
- **expocut needs authentication in `/mcp`**: the token was rotated in
  ExpoCut. Remove and re-add the server with the new token.
- **iPhone shows the server as running but nothing connects**: Local Network
  permission was denied. Enable ExpoCut under Settings → Privacy & Security →
  Local Network.
- **Tools do not appear after connecting**: restart Claude Code, or run `/mcp`
  and reconnect `expocut`. Check that `claude mcp list` shows it.

## Tools the skills use

ExpoCut's server has more tools than this list; these are the ones the bundled
skills teach. Each skill's `references/tools.md` has the exact parameters.

<!-- tools:start -->
298 tools.

| Tool | What it does |
| --- | --- |
| `add_audio_layer` | Add an audio layer from any local file:// URI (music, SFX, recordings). |
| `add_brush_layer` | Add a brush-stroke layer. |
| `add_caption_layer_from_audio` | Transcribe an audio file and create a transcript layer with the segments (and real per-word timings, when available) populated. |
| `add_clip_sequence` | Place N clips in order on the timeline as one call — the "room tour" / multi-scene composite. |
| `add_device_mockup` | Add a clean-room device-frame overlay (phone / tablet / browser) with a TRANSPARENT screen — the "phone mockup" for showcase / "works on any screen" shots. |
| `add_generative_bg_layer` | Add an animated shader background layer (aurora, plasma, galaxy, lightning, threads, silk, waves, turbulence — the last being a plain fractal-noise field,… |
| `add_html_layer` | Add an "html" layer that loads a remote URL or raw HTML/JS and renders it LIVE in the editor canvas in a sandboxed browser view (an embed, a live dashboard,… |
| `add_image_layer` | Add an image layer from any local file:// URI. |
| `add_layout` | Add a screen-layout preset (Add Shape ▸ Layouts) — drops one rectangle shape layer per tile, sized in canvas-% so the split follows the project aspect ratio… |
| `add_light_leak_overlay` | Add a CDN Light Leak as a real-footage overlay on a new "light" track above the current content. |
| `add_light_region` | Add a per-layer Light / LUT Zone — a grade-only lighting region (the "Light" bottom-bar tool). |
| `add_lottie_layer` | Add a Lottie animation layer (motion graphics, stickers, icons). |
| `add_lower_third_layer` | Add a lower-third title card layer (broadcast-style name + role overlay). |
| `add_procedural_filter_layer` | Add a whole-canvas procedural filter layer (grain, dither, noise treatments, scanlines, etc.). |
| `add_shape_layer` | Add a shape layer. shape is any built-in preset id — basic (rectangle, circle, triangle, hexagon…), arrows (arrow, chevron…), stars (star, burst, sun…),… |
| `add_shape_widget` | Add a shape-widget layer: rows of shapes (1–8 per row) with an animation mode. |
| `add_stock_image_layer` | Download a Pexels photo and add it as an image layer in the active project. |
| `add_stock_video_layer` | Download a Pexels video and add it as a video layer. |
| `add_svg_layer` | Add a vector (SVG) layer from raw <svg> markup — the crisp, scale-independent way to drop in a logo or icon (use your OWN artwork). |
| `add_text_layer` | Add a text layer. |
| `add_three_layer` | Add a 3D layer that renders live on the canvas and in the export. |
| `add_video_layer` | Add a video layer from any local file:// URI (camera roll exports, downloaded clips, TTS-generated screens, etc). |
| `add_widget_layer` | Add a widget layer (clock, scoreboard, poll, qr-code, weather, caption, confetti, …). |
| `analyze_pixels` | Pixel-analysis pipeline (both platforms): load a base64 image, run color-range masks, measure per-mask bounding box + center, optionally diff against a… |
| `apply_brand_profile_to_project` | Substitute the brand profile's fields into the active project's layers. |
| `apply_face_blur` | Detects every face in a video/image layer and censors it with a box that TRACKS the face over time (keyframed, so a moving subject stays covered). mode… |
| `apply_global_color_grade` | Apply a uniform LUT + colorAdjust to every video/image layer that overlaps the given time range. |
| `apply_liquify` | Warps a layer with push / bloat / pucker brush strokes — the Liquify tool, expressed as data. |
| `apply_portrait_blur` | Applies Portrait Blur to an image or video layer: cuts the subject out with the on-device model, then splits the layer into a sharp subject in front of a… |
| `apply_reel` | Create a new project from a bundled Reel + optional theme. |
| `apply_subject_blur` | Blurs everything EXCEPT the subject, with a soft per-pixel falloff. |
| `apply_template` | Create a new project from a bundled template, load it into the editor, and auto-navigate. bindings is an optional { slotId: value } map — use list_templates… |
| `audit_font_coverage` | Audit a list of font names. |
| `auto_duck` | Duck the music layer when the vocal stem is active. |
| `auto_remove_silence` | Auto-edit: detect and ripple-delete the silent gaps in a video/audio clip, closing the timeline so the result is one tight cut. |
| `bake_cdl_to_cube` | Bake an ASC-CDL into an Adobe .cube 3D LUT text payload (DaVinci/Premiere/FCP compatible). |
| `beat_cut_from_drums` | Detect onsets on the isolated DRUM stem and return cut times (ms) to place cuts/transitions. |
| `border_delete_preset` | Remove a previously-registered border preset by id. |
| `border_list_presets` | List registered AI/user border presets. |
| `border_register_preset` | Save a named BorderConfig preset under a stable id so the agent can reuse the same border across layers. |
| `build_loudness_plan` | Compute a per-clip gain-ramp plan that normalizes each clip to a target loudness, clamped by the true-peak ceiling. |
| `camera_move` | Bake a kinetic-typography camera move into the project camera (all values become ordinary camera keyframes, so canvas and export match). move: zoom_to_point… |
| `capture_canvas` | Capture the editor canvas to a PNG (or JPG) at a given frame and return it as an MCP image block, so you can SEE the project state — layer placement,… |
| `capture_export_frame` | P3.1: render ONE export-accurate frame of the OPEN project at timeSec (default playhead) through the editor's real export builder in single-frame mode — ALL… |
| `capture_project_base_frame` | P3.1: render the OPEN project's lowest-track video layer at timeSec (default playhead) through the NATIVE effect compositor with that layer's real filter… |
| `chart_set_data` | Replace the data of a chart widget layer. |
| `clean_audio` | AI audio cleanup: denoise and enhance speech on a video/audio layer on-device (non-destructive). |
| `clear_junction_transition` | Remove the transition from a CUT, leaving a straight cut. |
| `clear_layer_fade_mask` | Remove the spatial fade mask ("fade on edge") from a layer. |
| `clear_layer_shader_filters` | Remove all shader filters from a layer (added via set_layer_shader_filter). |
| `clear_layer_transition` | Remove transition(s) from a layer. role: in \| out \| both (default both). |
| `clear_light_regions` | Remove one Light / LUT Zone region (pass regionId) or the whole stack (omit regionId) from a layer. |
| `clear_motion_path` | Remove the motion-path animation from a layer, restoring its static + keyframe position track. |
| `clear_resize_review` | Dismiss the entire aspect-change review queue (equivalent to accepting all re-anchored layers). |
| `clear_shader_source` | Remove the source image/video from a shader layer so it falls back to its procedural fill. |
| `clear_text_media_fill` | Remove the video/image media fill from a text layer, restoring solid/gradient fill. |
| `clear_text_path` | Remove the curved path layout from a text layer. |
| `clear_text_style_runs` | Remove all per-range style runs from a text layer. |
| `clear_time_remap` | Remove the time-remap track from a layer. |
| `clear_track_matte` | Remove a track-matte configuration from a layer. |
| `codeblock_set_source` | Set a code block layer's code (up to 4000 characters, 80 lines; tabs become 4 spaces), its language (javascript, typescript, python, swift, kotlin, json,… |
| `compare_timing` | Check our animation's timing against the reference over a window: each element (found by colour, or as one shape in shapeRect, like compare_to_reference) is… |
| `compare_to_reference` | Judge our recreation against the reference frame: renders the OPEN project at oursTimeSec (export-accurate, like capture_export_frame) or reads oursUri,… |
| `compose_single_frame` | P3.1: render ONE frame of the OPEN project through the NATIVE EXPORT pipeline (composeVideo single-frame mode) — same videoComposition + overlay loop as a… |
| `create_brand_profile` | Create a new brand profile. |
| `create_mask_animation` | Create a complete mask animation in one call. |
| `create_project` | Create a new empty project. |
| `default_device_class` | Return the conservative default device class for a platform. |
| `delete_brand_profile` | Delete a brand profile. |
| `delete_project` | Permanently delete a project from disk + the Library store. |
| `describe_canvas` | Describe — as structured TEXT, no image — exactly what is composited at a given frame. |
| `detect_beats` | Detect the beat grid of an audio or video layer's sound and store it on the layer — the same as the Beats button: the beats show as ticks on the clip in the… |
| `detect_format` | Detect the format of an importable file (lottie / fcpxml / otio / mogrt / cube / cdl / ectpl / unknown) from filename + optional text head. |
| `detect_shots` | Find the hard cuts in a reference video (luma-histogram jumps that stand out from their neighbours, so pans and fades do not fire). |
| `detect_text` | Read the text in a reference frame on the device (Apple Vision on iOS, bundled ML Kit on Android — offline): every line with its text, confidence and box,… |
| `duplicate_project` | Duplicate a project — clones its layers, tracks, timelineClips, exportSettings into a fresh id. |
| `export_project` | Render and encode the active project to a video file. |
| `export_template_to_fcpxml` | Export an ExpoCut Template to Final Cut Pro XML (FCPXML 1.10). |
| `export_template_to_lottie` | Export an ExpoCut Template to a Lottie Bodymovin v5 JSON object. |
| `face_blur_status` | Reports whether face detection is available on this device and whether the layer already has a face-blur track. |
| `fit_easing` | Turn measured motion into ExpoCut keyframes: give samples [{ timeSec, value }] of one property over time (e.g. measure_edges_over_time first/last, or… |
| `flowchart_set_graph` | Replace the nodes and arrows of a flowchart widget layer; it lays itself out. |
| `fx_compose_from_template` | Materialize a full FxSpec from a curated template family and overrides. |
| `fx_delete_custom` | Remove a previously-registered FxSpec by id. |
| `fx_dry_run` | Validate + sample-evaluate a candidate FxSpec at the given times. |
| `fx_list_custom` | List FxSpecs whose author is ai or user (never builtin). |
| `fx_register_spec` | Submit a full FxSpec (declarative or shader) and admit it to the registry. |
| `gain_to_loudness_target` | Compute the dB gain to apply to a signal at currentLufs to land at the named target (tiktok / spotify / youtube / appleMusic / broadcastEbu / broadcastUs,… |
| `get_active_project` | Return the currently-open project id, layer count, and export settings. |
| `get_authoring_capabilities` | Report which AI asset-authoring surfaces are permitted right now, the current permission tier, and the lowest tier that would unlock each locked surface. |
| `get_brand_profile` | Read the full brand profile by id. |
| `get_canvas_info` | Return the canvas/preview context in one cheap call (no image, editor need not be mounted): aspectRatio + numeric aspect, pixel width/height (from the… |
| `get_effect_schema` | Get the full schema for ONE effect — every param's kind, default, range, and unit, plus advanced params and preset values. |
| `get_export_allowance` | Read whether this installation can export right now, without exporting. |
| `get_layer` | Return the full Layer object (every field) for a given id. |
| `get_layer_schema` | Return the public field list for the Layer type, grouped by category (core, text, animation, transition, audio, media, color, visual_effects, compositing,… |
| `get_project` | Return the entire active project content: { projectId, layers, tracks, timelineClips, exportSettings, selectedLayerId, playheadMs }. |
| `get_render_status` | Report render state without starting one: { isExporting, lastExportUri, lastExportError, exportSettings, estimatedFrames, totalDurationSec }. |
| `get_resize_review_queue` | List layer ids flagged for review after an aspect-ratio change (the AspectChangeReviewModal queue). |
| `get_selection` | Return the currently-selected layer id (or null). |
| `get_widget_config` | Read the current widget config for a layer. |
| `import_foreign_file` | Import a Lottie .json / FCPXML .fcpxml / Adobe .mogrt file and return the synthesized Template + structured warnings. |
| `import_from_file_system` | Read a Lottie/FCPXML/.mogrt file from the device filesystem (absolute file:// URI or path under the document dir) and run it through the foreign-file importer. |
| `import_template_json` | Create a new project from a raw Template JSON document (the same shape produced by save_project_as_template, the "Templates → + Import" UI path, or a… |
| `isolate_voice` | Voice isolate / dialogue boost — separate, then raise the vocal stem and duck the others (talking-head clips). |
| `keyframe_add` | Add or replace a scalar keyframe on a layer. |
| `keyframe_add_discrete` | Add a discrete (held-step) keyframe — for properties that do not interpolate (font weight, italic, mask shape, transition id, etc.). |
| `keyframe_clear` | Clear all keyframes on a layer. |
| `keyframe_list` | Return the full LayerAnimation JSON for a layer — every scalar track, position track, and discrete track. |
| `keyframe_remove_at` | Remove every keyframe at the given time across all tracks on a layer (the editor "delete column" UX). |
| `keyframe_set_animation` | Bulk-replace the entire LayerAnimation on a layer. |
| `keyframe_set_interp` | Replace the easing curve leaving a keyframe at the given time. |
| `keyframe_snapshot_at` | Capture the layer's current resolved transform + opacity + color values as a column of keyframes at the given time. |
| `liquify_status` | Reports whether a Liquify warp is on a layer and returns its strokes, so they can be extended and re-applied rather than redrawn. |
| `list_audio_effects` | List all audio effects (EQ, dynamics, spatial, modulation, filter, creative, voice). |
| `list_audio_transitions` | List all audio transitions (fades, filter sweeps, beat-aligned, creative). canIn/canOut flags indicate whether the transition can be used as in / out /… |
| `list_border_presets` | List the built-in border presets (the Border panel preset row: Polaroid, Film Strip, Neon Pink, Rainbow, Cyan Breathe, …): id + name. |
| `list_brand_profiles` | List every saved brand profile (id, name, isDefault, socialCount, updatedAt). |
| `list_brushes` | List all brush strokes added as layers. |
| `list_caption_styles` | List the animated caption presets shared by the caption demo and canvas. |
| `list_checkpoints` | List session checkpoints with id, label, ts, and cursor position. |
| `list_effects` | List all visual effects available for layers (aurora, plasma, glitch, springEntrance, etc). |
| `list_font_aliases` | List the curated font-name aliases the fallback resolver knows about. |
| `list_fonts` | List the bundled text fonts (the Fonts tab): id, label, category, source (system / google / rtl) and isRTL. |
| `list_junctions` | List every CUT between two adjacent clips on the timeline, with the transition sitting on it (or null for a straight cut). |
| `list_keyframe_properties` | Catalog every animatable property the keyframe system supports — scalar (interpolated) and discrete (held-step) — with the layer types each applies to, plus… |
| `list_layers` | List all layers in the active project. |
| `list_layouts` | List the screen-layout presets (the Add Shape ▸ Layouts tab): Full Screen, Half Screen, 2 / 3 Screen, 4 Square, 5 / 10 Bars, 5 / 10 B&W Bars. |
| `list_light_leaks` | List Light Leak overlay presets from the CDN catalog. |
| `list_light_regions` | Inspect a layer's Light / LUT Zone stack — every region's id, shape, scope, label, enabled flag, intensity, and whether it carries a grade and/or a filter look. |
| `list_loudness_targets` | List the named loudness targets the resolver knows about. |
| `list_lower_thirds` | List all lower-third presets (broadcast-style title cards). |
| `list_mesh_gradients` | List the Mesh fill gradient presets by category (lamp, sunset, ocean, aurora, galaxy, neon, pastel, …): id + name + category. |
| `list_motion_path_presets` | List every motion-path preset (id + name + category). |
| `list_projects` | List all projects with id, name, aspectRatio, and updatedAt. |
| `list_reels` | List bundled Reels (short-form templates with themed variants). |
| `list_shaders` | List the animated generative-background shaders (the "Shader Effects" gallery) grouped by thematic category — fluid, fire, light, cosmic, geometric, retro,… |
| `list_shape_styles` | List the one-tap shape style presets (the Shape Style "Pick a look" row): id + name. |
| `list_shape_textures` | List the Pattern fill textures (gold, marble, holographic, …): id + name. |
| `list_shapes` | List all built-in shape presets the editor can render (basic, arrows, stars, objects, lines, rulers — e.g. circle, arrow, star, burst, badge, ribbon,… |
| `list_templates` | List bundled templates with id, name, category, aspectRatio, durationMs, slotCount. |
| `list_text_animations` | List all text-specific animation ids (entrance, exit, loop) usable in set_text_animation. |
| `list_text_effects` | List stacked text effect presets (Style ▸ Effects — glow / outline / 3D / shadow / retro / metallic / comic / tech …): id, label, category. |
| `list_text_styles` | List one-tap text style presets (Style ▸ Text Styles — e.g. |
| `list_tracks` | List every track with id, type, name, layerCount, isVisible, isMuted, volume. |
| `list_transitions` | List all entrance/exit transitions (fadeIn, slideUp, lightCinematic, …). |
| `list_video_effects` | List all per-layer video effects (Film, Color, Mood, Stylize, Light, Blur & Focus, Distort). |
| `list_widgets` | List all widget types the editor can render (clock, scoreboard, poll, qr-code, weather, …). |
| `long_video_to_short` | Auto-edit: turn a long take into a short by keeping the most energetic passages (after trimming dead air) up to targetDurationSec, laid end-to-end in… |
| `lut_delete_custom` | Remove a previously-registered custom LUT by id. |
| `lut_list_custom` | List registered custom LUTs (AI and user). |
| `lut_register_custom` | Register a custom 3D LUT. |
| `mask_delete_custom` | Remove a previously-registered custom mask shape by id. |
| `mask_list_custom` | List registered AI/user custom mask shapes (metadata only). |
| `mask_register_shape` | Register a custom mask shape. |
| `match_font` | Find the closest font for one line of text in a reference frame by rendering it: give the line's rect (canvas %), its colour, and the exact text shown (e.g.… |
| `measure_background` | Find the flat background colour of a reference frame (from its border) and the boxes of everything laid out on it — cards, panels, video tiles, blocks — via… |
| `measure_edges_over_time` | Track where content starts and ends along one scanline, frame by frame — the way to measure an entrance: a panel growing up from a pinned bottom (axis "y",… |
| `measure_loudness` | EBU R128 loudness measurement on a mono PCM buffer. |
| `measure_regions` | Measure elements in one reference frame by colour: for each region, the bounding box (canvas %), centre, coverage and mean colour (#hex) of the pixels… |
| `measure_shape` | Measure one card, panel, pill or box to a fraction of a pixel at the source resolution: give a canvas-% rect that contains just that shape with background… |
| `measure_text_reveal` | Time a text entrance letter by letter: give the text area (canvas % rect), the settled text colour, a startSec BEFORE the text appears and an endSec after… |
| `migrate_template` | Run the D9 data-model migrator over a list of legacy-shaped layers. |
| `mute_video_audio` | Mute or unmute the embedded audio on a video layer (does not detach the audio into its own track). |
| `open_project` | Load a project into the active editor session by id. |
| `parse_cube_lut` | Parse an Adobe .cube LUT text file. |
| `ping` | Health check. Returns "pong" with a server timestamp. |
| `playback_status` | Report current playback state: { isPlaying, playheadMs, totalDurationMs }. |
| `portrait_blur_download_model` | Downloads the segmentation model Portrait Blur needs for this layer (IS-Net ~44 MB for stills, RVM for video). |
| `portrait_blur_status` | Reports whether Portrait Blur is applied to a layer and whether the segmentation model it needs is already on the device. |
| `prebake_layers` | Write a portable bundle of the open project — project.json plus assets/ (paths relative to the bundle, a SHA-256 per file) — in which every layer that needs… |
| `preview_filmstrip` | Capture a STRIP of evenly-spaced frames across a time range and return them as labeled MCP image blocks — so you can SEE motion, a transition or pacing… |
| `probe_reference_video` | Read a reference video's basic facts on the device: display width/height (rotation applied), aspect (e.g. "16:9"), fps, durationSec, hasAudio, codec. |
| `query_codec_support` | Check whether a given video or audio codec is supported on the target platform + device class. |
| `reference_contact_sheet` | One tiled JPEG of a reference video so you can SEE its structure (scenes, layout, entrances) in a single image. |
| `reference_frame` | One frame of a reference video (or the reference image) as a JPEG, optionally cropped to a canvas-% rectangle to zoom into a detail (a label, a corner… |
| `refine_to_reference` | Close the last gap automatically (render-and-compare): nudges a few bounded parameters of 1–4 layers — x / y (canvas %), scale, fontSize, letterSpacing,… |
| `relink_video_audio` | Re-attach a detached audio layer back into its source video. |
| `remove_layer` | Remove the layer with the given id from the active project. |
| `remove_layer_shader_filter` | Remove ONE shader filter from a layer’s chain — by effectId (first matching instance) or by zero-based index. |
| `remove_liquify` | Removes the Liquify warp from a layer, leaving any other filters in its chain alone. |
| `remove_portrait_blur` | Removes Portrait Blur: restores the layer’s original (un-cut) source and deletes the blurred background copy. |
| `remove_subject_blur` | Removes Subject Blur from a layer, leaving any other filters in its chain alone. |
| `remove_vocals` | Karaoke / vocal remover — separate and mute the vocal stem, leaving an instrumental. |
| `rename_project` | Rename a project. |
| `render_composited_frame` | P3.1 test: render one video frame at timeSec through the NATIVE effect compositor (same chain as export: chroma→mask→fade→grade→LUT) and return an inline… |
| `render_still` | Render the current frame to an image FILE on disk and return its file:// uri (plus width/height/atMs). |
| `reorder_layer` | Change a layer's z-order. "front" pulls it to trackIndex 0 (top); "back" pushes it past every other layer (bottom). |
| `reorder_track` | Move a track to a new index in the tracks array. toIndex is clamped to [0, tracks.length-1]. |
| `resolve_codec_fallback` | Resolve the degrade-and-warn output profile for the given requested codec / container / alpha / bit-depth on the target platform. |
| `resolve_font_fallback` | Resolve a foreign font name (e.g. "Bebas Neue", "Proxima Nova", "Roboto") to the closest bundled font. |
| `roadmap_set_events` | Replace all milestones on a roadmap (timeline) widget layer. |
| `save_history_checkpoint` | Push a session-scoped checkpoint of the editor state onto the undo stack. |
| `save_project` | Persist the active editor session to projects.json. |
| `save_project_as_template` | Serialise the currently-open project to a custom Template JSON. |
| `seek_seconds` | Move the playhead to a time in seconds (convenience wrapper around seek which takes seconds already). |
| `select_layer` | Set the currently-selected layer (or null to clear). |
| `separate_audio` | Separate a clip into vocals/drums/bass/other stems on-device (non-destructive — adds 4 audio stem layers, source untouched). tier: "fast" (Spleeter,… |
| `set_aspect_lock` | Lock or unlock proportional scaling on a layer's edge-handle gestures. |
| `set_audio_reactive` | Make a layer react to a stem's loudness (zoom-pulse / flash / wobble): the stem is analysed on the device and its envelope is written as keyframes on the… |
| `set_blur_fill` | Override the auto-blur-background fill for a fitMode: contain layer. true = always on, false = always off, null = auto (the CapCut-style default for… |
| `set_camera` | Set (or clear) the project-level virtual camera. |
| `set_export_settings` | Update the active project export settings (aspectRatio, resolution, quality, format, fps). |
| `set_html_camera` | Frame an html layer (usually one with a device mockup) in 3D and move the camera — HTML Studio's Camera tab. recipe sets an angle, lens and move that work… |
| `set_html_interactions` | Script what happens on an html layer's page over time — like a Maestro flow or Cypress test, played back on the canvas and recorded into the MP4. |
| `set_html_mockup` | Put an html layer's page inside a generic device mockup and light it — HTML Studio's Device and Light tabs. |
| `set_junction_transition` | Put a transition on the CUT between two adjacent clips (the joiner), or change the one already there. |
| `set_layer_alpha_mode` | Set the source-alpha interpretation: straight (RGB independent) or premultiplied (RGB already multiplied by alpha). |
| `set_layer_alpha_packing` | Enable/disable stacked-alpha packing for a layer: a single source where the bottom half carries RGB and the top half carries a luma matte, composited into… |
| `set_layer_anchor` | Set the layer's anchor pivot for scale + rotation. 0..1 in normalized layer-local coords (top-left origin). |
| `set_layer_audio_effects` | Set the per-layer audio effect chain (EQ, dynamics, spatial, modulation, filter, voice). |
| `set_layer_audio_offset` | Nudge an audio layer's playback relative to its timeline startTime. |
| `set_layer_audio_transitions` | Set audio entrance/exit transitions (fades, beat-aligned cuts, filter sweeps). |
| `set_layer_background_remover` | Remove the background of a layer. |
| `set_layer_blend_mode` | Composite blend mode for this layer. |
| `set_layer_border` | Add or tune the stroke border around a layer (separate from set_layer_border_glow). presetId applies a built-in look (Polaroid, Film Strip, Neon Pink,… |
| `set_layer_border_glow` | Enable or tune the halo glow around any layer. |
| `set_layer_cdl` | Apply an ASC CDL grade (slope/offset/power + saturation) to a layer. |
| `set_layer_chroma_key` | Configure green-screen / chroma-key removal on a video layer. keyColor is hex (#00FF00 for green-screen, #0000FF for blue). similarity (0..1) widens the… |
| `set_layer_color_adjust` | Adjust hue / saturation / brightness on an image, video, or shape layer. hue: 0..360 degrees of rotation. saturation: -1 (greyscale) to +1 (double).… |
| `set_layer_crop` | Crop an image or video layer to a sub-rectangle of the source. |
| `set_layer_effect` | Apply (or clear) a visual effect on an existing layer. |
| `set_layer_fade` | Set per-layer fade-in and/or fade-out (milliseconds). |
| `set_layer_fade_mask` | Apply a spatial gradient alpha fade ("fade on edge") to an image/video/shape layer. mode: linear (directional gradient via angle… |
| `set_layer_filter` | Apply a preset filter to an image or video layer (single look — e.g. "Vintage", "Lo-Fi"). |
| `set_layer_fit_mode` | Set how a media layer fits inside its bounding box: contain \| cover \| fill \| scale-down \| none. |
| `set_layer_is_adjustment` | Convert this layer to an adjustment layer (its effect stack applies to every layer beneath it). |
| `set_layer_is_null` | Mark a layer as a "null object" — it carries a transform rig for parented children but renders nothing itself. |
| `set_layer_lut` | Apply a 3D LUT (color lookup table) to an image or video layer. id is the LUT id from the app's registered LUTs. intensity blends 0..1 (1 = full LUT, 0 = no… |
| `set_layer_mask` | Clip a layer to a mask — the full Layer Mask panel. |
| `set_layer_motion_path` | Animate a layer along a preset motion path (arc, loop, heart, spiral, …) instead of authoring position keyframes. |
| `set_layer_overlay_color` | Apply a tint overlay to any layer. |
| `set_layer_parent` | AE-style parenting: child layer inherits the parent's world-space transform (position × scale × rotation). |
| `set_layer_scale_xy` | Independent horizontal / vertical scale on a layer (overrides the uniform scale). |
| `set_layer_shader_filter` | Apply a procedural/shader FILTER to an EXISTING image/video layer — the 7 parametric engines (cinematicgrade: split-tone wheels + skin protection +… |
| `set_layer_shatter_fx` | Shatter an image or text layer: mode "assemble" — shards fly in and assemble into the layer at its start — or "shatter" — it breaks into shards that fly off… |
| `set_layer_shutter_angle` | Shutter-angle motion blur on a BASE video clip — an export-time temporal blend of each frame with the previous few (echo), which smooths the strobing that… |
| `set_layer_speed` | Set a video/audio layer's playback speed (slow-mo / fast-forward). speed=2 plays twice as fast and halves the clip's timeline duration; speed=0.5 is slow… |
| `set_layer_transition` | Set or change the entrance (in) / exit (out) transition on an EXISTING layer. |
| `set_layer_video_effects` | Set the per-layer video effect chain (Film, Color, Mood, Stylize, Light, Blur & Focus, Distort). |
| `set_layer_visibility` | Toggle Layer.isHidden (hide from canvas + skip in export) and/or Layer.isLocked (prevent the user from selecting / dragging it in the editor). |
| `set_layer_volume_keyframes` | Set the volume automation curve on an audio or video layer. keyframes are sorted by timeMs internally; the encoder linearly interpolates between them. |
| `set_shader_source` | Give an existing shader layer (generativeBg / proceduralFilter) a source image/video to sample as its fill (the "Source Media" Pick Image / Pick Video… |
| `set_shape` | Change the silhouette of an existing shape layer (the "Change" button) — e.g. swap a 5-Point Star for a hexagon. shape is any id from list_shapes. |
| `set_shape_canvas_relative_size` | Size a shape layer as a fraction of the canvas (widthPct + heightPct in 0..100). |
| `set_shape_fill` | Set the fill of an existing shape layer (the Fill tab). style maps to the UI tiles: "solid" = Color (needs color), "transparent" = Empty, "gradient" = Blend… |
| `set_shape_glow` | Same surface as set_layer_border_glow but for shape layers — writes to shapeConfig.glow instead of border.glow. |
| `set_shape_morph` | Morph a shape layer's outline between 2–8 states — e.g. button → loader → toggle. |
| `set_shape_outline` | Set the outline (stroke) of an existing shape layer (the Outline tab): color, width (px = Outline Thickness), align (inside / center / outside = Position),… |
| `set_shape_style` | Apply a one-tap shape style preset (the "Pick a look" row — e.g. "clean", "neon-pink", "rainbow", "ghost"). |
| `set_stem_mix` | Set per-stem volume (0..1) and/or mute on already-separated stems. |
| `set_stretch_pan` | Pan a stretchToCanvas layer within the canvas (percentage of canvas, can be negative). |
| `set_template_theme` | Re-theme the currently-open palette-based template project with a different palette (e.g. "sapphire", "emerald", "my-brand"). |
| `set_text_animation` | Set text-specific entrance / exit / loop animations on an existing text layer (distinct from generic transitionIn/Out). |
| `set_text_animation_range` | Constrain which glyphs the layer's perCharacter text animation touches, and how. start/end are 0..1 fractions of the units; offset (−1..1) slides that… |
| `set_text_effect` | Apply a stacked text effect preset to an existing text layer (Style ▸ Effects — glow / outline / 3D / shadow / retro / metallic / comic / tech). |
| `set_text_font` | Set the font of an existing text layer (Fonts tab). fontFamily is a bundled font id from list_fonts (e.g. "helvetica-neue", "futura", "georgia"), a Google… |
| `set_text_font_features` | Set OpenType feature toggles for a text layer (liga, smcp, tnum, ss01…). |
| `set_text_font_variations` | Set variable-font axis values (wght, wdth, slnt, …) for a text layer. |
| `set_text_media_fill` | Fill a text layer's glyphs with a video or image ("Video in Text"). uri is a local file:// path; type is 'video' or 'image'. offsetSec (video only) picks… |
| `set_text_path` | Lay text glyphs along a path. path is a CurvedTextPath spec (see src/text/CurvedTextLayout). |
| `set_text_shade` | Apply a stylized SVG shade silhouette behind a text layer (brush stroke, cloud, banner, starburst…). |
| `set_text_style` | Apply a one-tap text style preset to an existing text layer (Style ▸ Text Styles — e.g. "title-hero", "title-news", "title-breaking"). |
| `set_text_style_runs` | Replace a text layer's per-range style runs with the provided array. |
| `set_text_wrap_box` | Set the wrap width of a text or transcript layer as a fraction of canvas width (0.08..2), matching the canvas arrows. |
| `set_text_writing_direction` | Force a text layer's bidi direction. auto = detect from Unicode strong chars, ltr/rtl = force. |
| `set_three_explode` | Exploded view for a 3D layer showing an imported model (.glb / .gltf / .obj): the model's parts move apart — away from its centre (mode: radial, default) or… |
| `set_time_remap` | Map playhead time → source-media time for a video/audio layer. |
| `set_track_matte` | Composite this layer through another layer's alpha (or luma) as a track matte. |
| `set_track_mute` | Mute or unmute an audio/video track. |
| `set_track_visibility` | Show or hide an entire track (hidden tracks are skipped in canvas + export). |
| `set_track_volume` | Set the track-level volume multiplier (0..2.5). |
| `set_typewriter` | Enable a character-by-character typewriter reveal on a text layer. charDelayMs sets how fast each character appears (30-80 ms = human-feeling; lower =… |
| `set_working_color_space` | Set the project's working color space. |
| `split_layer` | Cut a layer into two halves at atSec (relative to the layer's startTime). |
| `stock_curated_photos` | Pexels curated/featured photo feed. |
| `stock_popular_videos` | Pexels popular video feed. |
| `stock_search_photos` | Search Pexels photos. |
| `stock_search_videos` | Search Pexels videos. |
| `subject_blur_download_model` | Downloads the segmentation model Subject Blur needs for this layer (IS-Net ~44 MB for stills, RVM for video). |
| `subject_blur_status` | Reports whether Subject Blur is applied to a layer and whether the segmentation model it needs is already on the device. |
| `suggest_fixes` | Turn the last compare_to_reference result into update_layer patches for the elements that failed a check and carry a layerId: position (canvas %) recentred… |
| `swap_music` | Copyright-safe music strip — mute the music stems (bass+other, optionally drums) so you can re-layer a licensed track from the library. |
| `swap_reel_theme` | Re-skin the currently-open Reel project with a different theme. |
| `track_element` | Follow a textured element as it slides — a photo panning inside a frame, a card moving in, a Ken Burns drift, a camera pan — by sub-pixel registration of… |
| `transcribe_audio` | Transcribe an audio file using on-device Whisper. |
| `trim_layer` | Trim a video/audio (or any) layer. mediaOffsetSec moves the in-point into the source media; durationSec sets how long the clip plays for on the timeline;… |
| `tts_add_audio_layer` | Generate speech with the on-device TTS engine (Kokoro; falls back to AVSpeech if Kokoro not downloaded) and add the resulting WAV as an audio layer. |
| `tts_list_voices` | List all Kokoro TTS voices. |
| `tts_validate_script` | Parse a TTS script WITHOUT synthesising. |
| `undo_to_checkpoint` | Jump directly to a specific checkpoint by id. |
| `unlink_video_audio` | Detach a video layer's embedded audio into a separate audio Layer + Track. |
| `update_brand_profile` | Merge a partial patch into a brand profile. |
| `update_layer` | Merge a partial patch into the layer with the given id. |
| `update_text` | Edit the core properties of an EXISTING text layer (the Edit Text ▸ Text tab): text content, fontSize (pt), lineHeight (multiplier), fontWeight… |
| `update_widget_config` | Merge a partial config patch into a widget layer's *Config field. |
| `verify_export_parity` | Canvas-vs-export verification. |
| `write_cdl` | Serialise one or more ASC-CDL grades into an XML document (.cdl for one, .ccc for many, or cdl-list for ColorDecisionList). |
<!-- tools:end -->

## Development

```bash
claude --plugin-dir .              # try the plugin from this folder
claude plugin validate .           # manifest check
```

The `expocut-*` skills are copies of https://expocut.com/skills/, refreshed
from the ExpoCut source before each release, then adjusted for the plugin
directory by `npm run prepare:directory` at the repository root (which also
regenerates the tool list above). Their tool snippets are validated against
the app's MCP registry by a parity test there, so a renamed tool or parameter
fails CI before it can reach a skill.

## License

Copyright (c) 2026 ExpoCut. Released under the MIT License; see [LICENSE](../../LICENSE) at the repository root.
