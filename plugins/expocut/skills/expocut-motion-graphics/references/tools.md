# Tool signatures used by expocut-motion-graphics

<!-- generated from the live MCP registry by apps/mobile/src/mcp/__tests__/skillsParity.test.ts; do not edit by hand -->

Exact names, parameters and enums of every tool this skill mentions. `*` marks a required parameter.
Time arguments named startTime / duration / *Sec are seconds; keyframe timeMs is milliseconds.

## add_three_layer

Add a 3D layer that renders live on the canvas and in the export. Give ONE source: `shape` (a built-in solid, default torusKnot), `svgContent` (your own logo or icon as raw <svg> markup) or `svgLayerId` (an existing SVG layer) — the filled outlines are extruded into a solid with bevelled edges and holes kept (the counter of an O stays open); strokes-only artwork has nothing to extrude and is refused — or `modelUri` (a file:// or bundled:// .glb / .gltf / .obj). `material`: standard, flat, glossy, metallic, wireframe, chrome, gold or glass (a glass look: see-through with a bright rim, no refraction); an SVG logo defaults to chrome. `color` tints every material except gold (chrome and glass default to white). `animation`: spin, float, pulse, bounce, orbit, wave, shake, extrudeIn (the depth grows out of the flat outline) or turnReveal (turns in from edge-on; the SVG default). `depth` (0.02–2, default 0.35) and `bevel` (0–0.2, default 0.03) are in the shape's units, its larger side being 2.2. `transparent:false` keeps a dark backdrop behind the object. x/y = top-left of the 150 pt design square in canvas % (default 25/25); startTime / duration in seconds (default 0 / 4). Answers with the layer id and, for SVG, how many solids and holes were extruded and which elements were left out.

| param | type | notes |
| --- | --- | --- |
| shape | string | one of: `cube`, `sphere`, `torusKnot`, `icosahedron`, `torus`, `cone`, `dodecahedron`, `octahedron`, `cylinder`, `plane`, `capsule`, `ring`, `teapot` |
| svgContent | string | Raw <svg>…</svg> markup to extrude. |
| svgLayerId | string | An existing SVG layer to extrude. |
| modelUri | string | file:// or bundled:// .glb / .gltf / .obj |
| material | string | one of: `standard`, `wireframe`, `flat`, `glossy`, `metallic`, `chrome`, `gold`, `glass` |
| color | string | #RRGGBB |
| animation | string | one of: `spin`, `float`, `pulse`, `bounce`, `orbit`, `wave`, `shake`, `extrudeIn`, `turnReveal` |
| transparent | boolean | default true |
| depth | number |  |
| bevel | number |  |
| startTime | number | seconds |
| duration | number | seconds; default 4 |
| x | number | Top-left x percent 0..100 |
| y | number | Top-left y percent 0..100 |
| scale | number |  |
| rotation | number | degrees |
| opacity | number | 0..1 |
| name | string |  |

## camera_move

Bake a kinetic-typography camera move into the project camera (all values become ordinary camera keyframes, so canvas and export match). move: zoom_to_point — zoom to toZoom about a point (anchor {x,y} canvas-%, or the centre of layerIds[0]) that stays still on screen, e.g. a smash zoom into a word; holdSec keeps it. shake — seeded procedural shake added on top: amount (pan, canvas-% 0..10), rotation (deg 0..15), frequency (Hz 0.5..25), octaves 1..4, decay 0..1 (1 = dies away), seed. follow — the camera moves onto each of layerIds as it appears (by start time): moveSec per move, leadSec early, fill (0.2..1 of the frame width; 0 = no zoom), level (turn with rotated words), minZoom / maxZoom. depth_of_field — blur each of layerIds by its distance (Layer.z) from the focus depth: focusFrom → focusTo racks focus over the window, aperture = blur px per depth unit (writes fx.blur keyframes). startSec / durationSec set the window (follow uses the layers’ own times); easing linear|easeIn|easeOut|easeInOut|spring|back. Targeted layers are set to follow the camera.

| param | type | notes |
| --- | --- | --- |
| move\* | string | one of: `zoom_to_point`, `shake`, `follow`, `depth_of_field` |
| startSec | number |  |
| durationSec | number |  |
| layerIds | array |  |
| easing | string | one of: `linear`, `easeIn`, `easeOut`, `easeInOut`, `spring`, `back` |
| anchor | object |  |
| toZoom | number |  |
| holdSec | number |  |
| amount | number |  |
| rotation | number |  |
| frequency | number |  |
| octaves | number |  |
| decay | number |  |
| seed | number |  |
| moveSec | number |  |
| leadSec | number |  |
| fill | number |  |
| level | boolean |  |
| minZoom | number |  |
| maxZoom | number |  |
| focusFrom | number |  |
| focusTo | number |  |
| aperture | number |  |

## capture_canvas

Capture the editor canvas to a PNG (or JPG) at a given frame and return it as an MCP image block, so you can SEE the project state — layer placement, colors, overlap, final composition. The leading text block is SELF-DESCRIBING for debugging: it reports the captured time, project canvas size (aspectRatio + resolution), total length, layer/track counts, and — most useful — the list of layers actually VISIBLE at that frame (sorted top-most first, each with its computed bounding box in canvas %), so an empty/wrong frame is immediately explainable. DEBUG VIEWS: xray=true dims the composition and draws labeled layer bounding boxes on top; outlinesOnly=true hides content entirely (borders only); grid=true overlays a 10%-step coordinate grid with % labels to pin-point positions — all composable with timeSec. Requires the editor mounted on the active project (Library → tap the project). timeSec scrubs the playhead first; maxWidth defaults to 512 (cap 1024). ANDROID CAVEAT: this capture is a software view-snapshot, which does NOT include camera-based 3D — a layer with rotationX/rotationY renders FLAT here even though the real screen and the export both show the tilt. When that applies to the frame you asked for, the result carries a `warnings` entry naming the affected layers; use capture_export_frame to see the tilt. Do not read a flat capture as a tilt bug on Android.

| param | type | notes |
| --- | --- | --- |
| timeSec | number |  |
| maxWidth | number |  |
| format | string | one of: `png`, `jpg` |
| quality | number |  |
| xray | boolean |  |
| outlinesOnly | boolean |  |
| grid | boolean |  |

## clear_layer_transition

Remove transition(s) from a layer. role: in | out | both (default both). Clears both the classic and shader channel plus the duration/easing/intensity/blur tweaks for the affected role(s).

| param | type | notes |
| --- | --- | --- |
| layerId\* | string |  |
| role | string | one of: `in`, `out`, `both` |

## clear_motion_path

Remove the motion-path animation from a layer, restoring its static + keyframe position track.

| param | type | notes |
| --- | --- | --- |
| layerId\* | string |  |

## create_mask_animation

Create a complete mask animation in one call. Select any mask shape and a built-in pattern (shape-aware samples such as mirror:sample:reveal, or core patterns such as reveal, pulse, sweep, elastic), then choose a curve/easing. For full control pass keyframes as a custom graph; each node can change mask rect, feather, expansion, rotation, bandWidth, invert, opacity, layerRotation, and filter. The result is real LayerAnimation data used by canvas preview and export, and returns a receipt.

| param | type | notes |
| --- | --- | --- |
| layerId\* | string |  |
| shape | string | one of: `rectangle`, `roundedRect`, `ellipse`, `triangle`, `star`, `heart`, `cross`, `xShape`, `linear`, `mirror`, `radial`, `angular`, `diamond`, `path`, `text` |
| rect | object |  |
| rotation | number |  |
| bandWidth | number |  |
| feather | number |  |
| expansion | number |  |
| gradientSoftness | number |  |
| invert | boolean |  |
| mirrorAxis | string | one of: `horizontal`, `vertical` |
| pattern | string | Built-in pattern id. Omit when using custom keyframes. |
| curve | any | Easing applied to scalar transitions; supports named curves or cubic bezier. |
| keyframes | array | Custom animation graph nodes, sorted automatically by timeMs. |
| replaceExisting | boolean | Clear prior mask/opacity/filter tracks (default true). |

## describe_canvas

Describe — as structured TEXT, no image — exactly what is composited at a given frame. Returns, for the requested time (default = current playhead): every VISIBLE layer sorted top-most first, each with its resolved bounding box in canvas % (x/y/w/h, top-left anchored; approx=true when the size is estimated), paint order (lower trackIndex paints on top), opacity and type; plus how many layers are hidden, scheduled outside this frame, or non-visual (audio never paints and is never listed). This is the cheap, mount-free companion to capture_canvas — use it to reason about layout, overlap and z-order without spending an image. timeSec scrubs the described frame only.

| param | type | notes |
| --- | --- | --- |
| timeSec | number |  |

## export_project

Render and encode the active project to a video file. Reuses the in-editor export pipeline via a module-scope bridge — the editor must be mounted on this project (open_project auto-navigates so this normally just works). Encoder settings come from set_export_settings + the editor's defaults. Returns the local file:// path of the rendered video on success. Long timelines can take minutes (10-minute internal timeout) — longer than many MCP clients wait for one call. For anything over ~30 s of timeline, or several video layers, pass background:true: the call returns immediately with { started: true } and get_render_status reports isExporting, then lastExportUri (or lastExportError) when the encoder finishes. Use get_export_allowance to check whether this installation can export right now.

| param | type | notes |
| --- | --- | --- |
| background | boolean | Return immediately and poll get_render_status instead of blocking until the file is written. |

## get_active_project

Return the currently-open project id, layer count, and export settings.

No parameters.

## get_canvas_info

Return the canvas/preview context in one cheap call (no image, editor need not be mounted): aspectRatio + numeric aspect, pixel width/height (from the stored resolution, else the 1080p preset — resolutionAssumed=true), the editor canvas size in points, layerBaseWidthPct / layerBaseHeightPct (how big an unsized layer lands, as % of the canvas), fps, format, quality, total duration (ms + sec), estimated frame count, layer/track counts, current playhead, isPlaying and the selected layer id. Use this to understand the frame size, the default layer size and the timeline length before placing layers or capturing.

No parameters.

## get_effect_schema

Get the full schema for ONE effect — every param's kind, default, range, and unit, plus advanced params and preset values. Use this before calling set_layer_effect / add_generative_bg_layer / add_procedural_filter_layer so fxParams stays in the effect's accepted ranges. Pair with list_effects for discovery first.

| param | type | notes |
| --- | --- | --- |
| id\* | string |  |

## get_layer

Return the full Layer object (every field) for a given id. Use this to diff state, then `update_layer` to patch.

| param | type | notes |
| --- | --- | --- |
| layerId\* | string |  |

## keyframe_add

Add or replace a scalar keyframe on a layer. Accepts image, text, shape, and video layers for the common transform/opacity/fx/border/mask/color surface. Call list_keyframe_properties to see the full property catalog, which layer types each applies to and the value units. UNITS that differ from the static setters: color.saturation / color.brightness / color.contrast are PERCENT DELTAS (−100..+100, 0 = unchanged; saturation −100 = greyscale) — not the −1..+1 of set_layer_color_adjust; color.hueShift is degrees; opacity is 0..1; transform.scale is a multiplier. The easing curve (interp) is optional; default is linear.

| param | type | notes |
| --- | --- | --- |
| layerId\* | string |  |
| property\* | string | one of: `transform.x`, `transform.y`, `transform.scale`, `transform.scaleX`, `transform.scaleY`, `transform.rotation`, `transform.rotationX`, `transform.rotationY`, `transform.anchorX`, `transform.anchorY`, `opacity`, `color.hueShift`, `color.saturation`, `color.brightness`, `color.contrast`, `color.intensity`, `fx.blur`, `fx.intensity`, `mask.rect.x`, `mask.rect.y`, `mask.rect.width`, `mask.rect.height`, `mask.feather`, `mask.expansion`, `mask.rotation`, `mask.bandWidth`, `mask.gradientSoftness`, `shape.morph`, `three.explode`, `secondaryEffect.intensity`, `audio.volume`, `filter.id`, `filter.intensity`, `transition.inIntensity`, `transition.outIntensity`, `border.width`, `border.glowIntensity`, `border.cornerRadius`, `text.color.r`, `text.color.g`, `text.color.b`, `text.stroke.color.r`, `text.stroke.color.g`, `text.stroke.color.b`, `text.stroke.width`, `text.letterSpacing`, `text.rangeOffset`, `border.color.r`, `border.color.g`, `border.color.b`, `x`, `y`, `scale`, `scaleX`, `scaleY`, `rotation`, `rotationX`, `rotationY`, `anchorX`, `anchorY` — Animatable scalar property. Full dot-path (transform.scale) or shorthand (scale) accepted. text.letterSpacing animates tracking in the same unit as the static letterSpacing field (canvas points; negative tightens). text.rangeOffset (−1..1) slides the per-character range selector window through the text (see set_text_animation_range). |
| timeMs\* | number | Time on the timeline in milliseconds. |
| value\* | number | Numeric value at this keyframe. |
| interp | object | Easing leaving this keyframe. Shape: { type: "hold" \| "linear" } \| { type: "bezier", x1, y1, x2, y2 } \| { type: "preset", name: "ease" \| "easeIn" \| "easeOut" \| "easeInOut" \| "bounce" \| "elastic" \| "spring" }. Default linear. |

## keyframe_add_discrete

Add a discrete (held-step) keyframe — for properties that do not interpolate (font weight, italic, mask shape, transition id, etc.). Value type follows the property: string for font/family/align/transform/pattern/glowMode/shape/transition ids; boolean for italic / invert.

| param | type | notes |
| --- | --- | --- |
| layerId\* | string |  |
| property\* | string | one of: `text.fontWeight`, `text.italic`, `text.fontFamily`, `text.align`, `text.transform`, `border.pattern`, `border.glowMode`, `mask.shape`, `mask.invert`, `mask.mirrorAxis`, `transition.in.id`, `transition.out.id`, `shape.fillStyle`, `lut.id` |
| timeMs\* | number |  |
| value\* | any |  |

## keyframe_clear

Clear all keyframes on a layer. Pass a property to clear only that track. This is the "remove animation" path — equivalent to the editor's Reset button.

| param | type | notes |
| --- | --- | --- |
| layerId\* | string |  |
| property | string |  |

## keyframe_list

Return the full LayerAnimation JSON for a layer — every scalar track, position track, and discrete track. Use to inspect current keyframes before authoring more.

| param | type | notes |
| --- | --- | --- |
| layerId\* | string |  |

## keyframe_remove_at

Remove every keyframe at the given time across all tracks on a layer (the editor "delete column" UX). Times are matched with the same tolerance the editor uses (~1 ms). To remove only one property, pass the whole animation through keyframe_set_animation with that track stripped.

| param | type | notes |
| --- | --- | --- |
| layerId\* | string |  |
| timeMs\* | number |  |

## keyframe_set_animation

Bulk-replace the entire LayerAnimation on a layer. Use when the agent has authored a full animation plan (multiple tracks, full keyframe sequences) in one shot. Validates each property against the layer type. Pass an empty animation { tracks: [] } to clear.

| param | type | notes |
| --- | --- | --- |
| layerId\* | string |  |
| animation\* | object |  |

## keyframe_set_interp

Replace the easing curve leaving a keyframe at the given time. Use to refine an existing animation without re-adding the keyframe value.

| param | type | notes |
| --- | --- | --- |
| layerId\* | string |  |
| property\* | string | one of: `transform.x`, `transform.y`, `transform.scale`, `transform.scaleX`, `transform.scaleY`, `transform.rotation`, `transform.rotationX`, `transform.rotationY`, `transform.anchorX`, `transform.anchorY`, `opacity`, `color.hueShift`, `color.saturation`, `color.brightness`, `color.contrast`, `color.intensity`, `fx.blur`, `fx.intensity`, `mask.rect.x`, `mask.rect.y`, `mask.rect.width`, `mask.rect.height`, `mask.feather`, `mask.expansion`, `mask.rotation`, `mask.bandWidth`, `mask.gradientSoftness`, `shape.morph`, `three.explode`, `secondaryEffect.intensity`, `audio.volume`, `filter.id`, `filter.intensity`, `transition.inIntensity`, `transition.outIntensity`, `border.width`, `border.glowIntensity`, `border.cornerRadius`, `text.color.r`, `text.color.g`, `text.color.b`, `text.stroke.color.r`, `text.stroke.color.g`, `text.stroke.color.b`, `text.stroke.width`, `text.letterSpacing`, `text.rangeOffset`, `border.color.r`, `border.color.g`, `border.color.b`, `x`, `y`, `scale`, `scaleX`, `scaleY`, `rotation`, `rotationX`, `rotationY`, `anchorX`, `anchorY` |
| timeMs\* | number |  |
| interp\* | object |  |

## keyframe_snapshot_at

Capture the layer's current resolved transform + opacity + color values as a column of keyframes at the given time. Useful for setting a "before" state before authoring subsequent changes — mirrors the editor's "Add Snapshot" button.

| param | type | notes |
| --- | --- | --- |
| layerId\* | string |  |
| timeMs\* | number |  |

## list_fonts

List the bundled text fonts (the Fonts tab): id, label, category, source (system / google / rtl) and isRTL. Filter by category (sans-serif, serif, display, handwriting, monospace, rounded, condensed, arabic, urdu, …) or source. Pass an id to set_text_font or add_text_layer({fontFamily}). Google Fonts beyond this set load at runtime.

| param | type | notes |
| --- | --- | --- |
| category | string | one of: `sans-serif`, `serif`, `display`, `handwriting`, `monospace`, `rounded`, `condensed`, `arabic`, `urdu` |
| source | string | one of: `system`, `google`, `rtl` |

## list_keyframe_properties

Catalog every animatable property the keyframe system supports — scalar (interpolated) and discrete (held-step) — with the layer types each applies to, plus unit / range / neutral for the properties whose value scale is easy to get wrong (the color.* tracks are percent deltas, −100..+100). Optionally filter by layerType to see only what is valid on image / text / shape / video / audio.

| param | type | notes |
| --- | --- | --- |
| layerType | string | one of: `image`, `text`, `shape`, `video`, `audio`, `animation`, `lottie` |

## list_layers

List all layers in the active project. Returns a compact summary per layer.

No parameters.

## list_motion_path_presets

List every motion-path preset (id + name + category). Use the id with set_layer_motion_path.

No parameters.

## list_transitions

List all entrance/exit transitions (fadeIn, slideUp, lightCinematic, …). Use the returned id at creation time with add_text_layer / add_shape_layer transitionIn or transitionOut, or on an existing layer with set_layer_transition. Shader-category ids are cover-and-reveal GPU transitions. Durations are in seconds.

No parameters.

## open_project

Load a project into the active editor session by id.

| param | type | notes |
| --- | --- | --- |
| id\* | string |  |

## preview_filmstrip

Capture a STRIP of evenly-spaced frames across a time range and return them as labeled MCP image blocks — so you can SEE motion, a transition or pacing instead of one still. Args: fromSec (default 0), toSec (default project end), frames (1..12, default 6), maxWidth (64..512, default 320), format ("jpg" default / "png"), quality. The leading text block lists each frame index and time. Requires the editor mounted on the active project (same as capture_canvas). For a single high-detail frame use capture_canvas instead.

| param | type | notes |
| --- | --- | --- |
| fromSec | number |  |
| toSec | number |  |
| frames | number |  |
| maxWidth | number |  |
| format | string | one of: `png`, `jpg` |
| quality | number |  |

## save_history_checkpoint

Push a session-scoped checkpoint of the editor state onto the undo stack. Returns the checkpoint id. Use undo() to revert to the previous checkpoint or undo_to_checkpoint({id}) for direct jump.

| param | type | notes |
| --- | --- | --- |
| label | string |  |

## save_project

Persist the active editor session to projects.json. Call after any sequence of layer mutations to make them durable across app restarts.

No parameters.

## set_aspect_lock

Lock or unlock proportional scaling on a layer's edge-handle gestures. When locked, scaleX/scaleY move together.

| param | type | notes |
| --- | --- | --- |
| layerId\* | string |  |
| locked\* | boolean |  |

## set_camera

Set (or clear) the project-level virtual camera. Tracks are keyframe arrays { t: microseconds (project-relative), v: value } — panX/panY in canvas-% units, panZ (dolly, 0 = neutral), zoom (1 = neutral), rotation in degrees. Layers opt in via update_layer patch { cameraEnabled: true, z?: -1..1 }. Pass clear: true to remove the camera.

| param | type | notes |
| --- | --- | --- |
| panXTrack | object \| null |  |
| panYTrack | object \| null |  |
| panZTrack | object \| null |  |
| zoomTrack | object \| null |  |
| rotationTrack | object \| null |  |
| parallaxStrength | number |  |
| clear | boolean |  |

## set_junction_transition

Put a transition on the CUT between two adjacent clips (the joiner), or change the one already there. Address the cut by the pair of layers that meet at it — call list_junctions first to find them. effectId comes from list_transitions (e.g. wipe.iris, slide.push-left, distort.warp, dissolve.cross). durationSec is clamped to what the cut can actually hold at the chosen alignment. params carries the family options, and is the ONLY route to several of them: wipe.iris takes originX / originY (0..1, where the circle grows from; 0.5/0.5 = centre) and bulge (0..1 rim refraction — a water-droplet lens riding the advancing edge); the distort family takes blur, blurAniso (0 = even blur, 1 = a directional streak), blurAngle (degrees) and blurStreak; wipes take angle / softness / borderWidth; dissolve.film takes gamma. Unknown params are ignored, out-of-range values are clamped.

| param | type | notes |
| --- | --- | --- |
| fromLayerId\* | string | Outgoing clip — the one that ends at the cut. |
| toLayerId\* | string | Incoming clip — the one that starts at the cut. |
| effectId\* | string | Transition id from list_transitions. |
| durationSec | number | Clamped to the cut's capacity. Default 1s. |
| alignment | string | one of: `center`, `start`, `end` |
| ease | string | one of: `none`, `in`, `out`, `inOut`, `custom` |
| reverse | boolean | Play the effect backwards. |
| endRatio | number | Progress reached on the final frame, 0..1. Below 1 the incoming clip never fully resolves. |
| params | object | Family options — see the description. |

## set_layer_anchor

Set the layer's anchor pivot for scale + rotation. 0..1 in normalized layer-local coords (top-left origin). Default (when unset) is 0.5, 0.5 = center.

| param | type | notes |
| --- | --- | --- |
| layerId\* | string |  |
| anchorX | number |  |
| anchorY | number |  |

## set_layer_border

Add or tune the stroke border around a layer (separate from set_layer_border_glow). presetId applies a built-in look (Polaroid, Film Strip, Neon Pink, Rainbow, … — see list_border_presets) as the base; the other args then override it. width is px @ 1080p. pattern: solid|dashed|dotted|double. cornerRadius rounds the corners (RADIUS). sides sets per-side visibility + per-side width (the SIDES / Per-side widths controls). position: inside|outside|center. Pass enabled=false to remove the stroke (preserves any glow).

| param | type | notes |
| --- | --- | --- |
| layerId\* | string |  |
| presetId | string | Built-in border preset id (see list_border_presets). |
| enabled | boolean |  |
| width | number |  |
| color | string |  |
| pattern | string | one of: `solid`, `dashed`, `dotted`, `double` |
| cornerRadius | number |  |
| position | string | one of: `inside`, `outside`, `center` |
| sides | object | Per-side { visible?, width? } for top/right/bottom/left. |

## set_layer_border_glow

Enable or tune the halo glow around any layer. Modes: static, pulse, rainbow, chase, breathe, gradient. radius: 0..40 px @ 1080p. intensity: 0..100 %. speed: 0.25..4. For gradient mode pass colorStops=["#hex1","#hex2",...]. layers (1..3) stacks halos for the "thick neon" look. Pass enabled=false to turn the halo off.

| param | type | notes |
| --- | --- | --- |
| layerId\* | string |  |
| enabled | boolean |  |
| mode | string | one of: `static`, `pulse`, `rainbow`, `chase`, `breathe`, `gradient` |
| color | string |  |
| radius | number |  |
| intensity | number |  |
| speed | number |  |
| position | string | one of: `inside`, `outside` |
| colorStops | array |  |
| borderSpeedMultiplier | number |  |
| layers | number | one of: `1`, `2`, `3` |

## set_layer_color_adjust

Adjust hue / saturation / brightness on an image, video, or shape layer. hue: 0..360 degrees of rotation. saturation: -1 (greyscale) to +1 (double). brightness: -1 (black) to +1 (white). intensity: 0..1 global blend.

| param | type | notes |
| --- | --- | --- |
| layerId\* | string |  |
| hue | number |  |
| saturation | number |  |
| brightness | number |  |
| intensity | number |  |

## set_layer_effect

Apply (or clear) a visual effect on an existing layer. Use list_effects to discover valid effectIds and which params each accepts; an id from fx_register_spec works too, for a declarative layer-fx or filter spec, with params speed, intensity (0-100), loop and the spec's INPUTS. Pass effectId=null or "" to remove the effect: a registered spec when the layer has one, then a background / filter effect, otherwise its layer animation (entrance / loop / text effect).

| param | type | notes |
| --- | --- | --- |
| layerId\* | string |  |
| effectId | string \| null |  |
| params | object |  |

## set_layer_fade

Set per-layer fade-in and/or fade-out (milliseconds). Works on every layer type. For video/audio it ducks the alpha + volume envelope; for text/shape it cross-fades the rendered alpha. Pass 0 to clear.

| param | type | notes |
| --- | --- | --- |
| layerId\* | string |  |
| fadeInMs | number |  |
| fadeOutMs | number |  |

## set_layer_filter

Apply a preset filter to an image or video layer (single look — e.g. "Vintage", "Lo-Fi"). For granular effect chains use set_layer_video_effects instead. intensity 0..1 blends the filter back to original. Pass filterId=null to clear.

| param | type | notes |
| --- | --- | --- |
| layerId\* | string |  |
| filterId | string \| null |  |
| intensity | number |  |

## set_layer_mask

Clip a layer to a mask — the full Layer Mask panel. SHAPE: rectangle, roundedRect (corner radius rides bandWidth 0..0.5 — a squircle/pill panel), ellipse (Circle), triangle, star, heart, cross, xShape, linear, mirror, radial, angular, diamond, path, text. ADJUST: rect {x,y,width,height} in 0..1 layer space (x/y = offset, w/h = size) + rotation (degrees). EDGE: feather (px @1080p), invert (show outside the shape). EFFECT: effect {type, intensity, speed, curve} = cinematic motion on the masked content (zoomIn/Out, pulse, breathe, panLeft/Right/Up/Down, kenBurns, spin, sway, shake; type="none" clears); morph {material, intensity, detail, direction} = Shape-Morph material between shape keyframes (water/wave/sand/air/stone/particles/marbles/wires; "none" clears). shape="text" is Video-in-Text via textData {content, fontFamily?, fontWeight?, italic?, align?}. Pass enabled=false to remove the mask.

| param | type | notes |
| --- | --- | --- |
| layerId\* | string |  |
| enabled | boolean |  |
| shape | string | one of: `rectangle`, `roundedRect`, `ellipse`, `triangle`, `star`, `heart`, `cross`, `xShape`, `linear`, `mirror`, `radial`, `angular`, `diamond`, `path`, `text` |
| rect | object |  |
| rotation | number | degrees, clockwise about rect centre |
| bandWidth | number | mirror shape only, 0..1 |
| feather | number |  |
| invert | boolean |  |
| textData | object |  |
| effect | object |  |
| morph | object |  |

## set_layer_motion_path

Animate a layer along a preset motion path (arc, loop, heart, spiral, …) instead of authoring position keyframes. When set, the path overrides the layer's position track for its full duration. presetId must match an id from MOTION_PATH_PRESETS — call list_motion_path_presets to discover. scale=fraction of canvas (0..1, default 0.5). offsetX/Y nudge the path centre in canvas-%. rotateDeg rotates the whole path. orientToPath=true makes the layer face along the tangent.

| param | type | notes |
| --- | --- | --- |
| layerId\* | string |  |
| presetId\* | string |  |
| scale | number |  |
| offsetX | number |  |
| offsetY | number |  |
| rotateDeg | number |  |
| orientToPath | boolean |  |
| autoReverse | boolean |  |
| phase | number |  |

## set_layer_scale_xy

Independent horizontal / vertical scale on a layer (overrides the uniform scale). Pass scaleX=-1 to mirror horizontally, scaleY=-1 to flip vertically. Setting either side leaves the uniform `scale` in place as a multiplier.

| param | type | notes |
| --- | --- | --- |
| layerId\* | string |  |
| scaleX | number |  |
| scaleY | number |  |

## set_layer_shatter_fx

Shatter an image or text layer: mode "assemble" — shards fly in and assemble into the layer at its start — or "shatter" — it breaks into shards that fly off at its end. Start from a preset: glass-assemble (1.2 s, glass edges), shards-burst-in (0.9 s, far and spinning) or shatter-out (1 s exit). Then override: duration (seconds, 0.3–5), shards (6–80 pieces), spread (0–2 × the layer diagonal), spin (0–2 half-turns), depth (0–1, pieces grow/shrink in flight), edgeGlow (0–1), seed (a new shard pattern). Fields you omit keep their current value (or the preset value). The shatter replaces the transition and fade on that edge, so they are cleared (listed in `cleared`). Image layers: photos, PNG logos and SVG artwork — an SVG layer is converted to a bitmap first (`rasterized: true`; it is then no longer editable as vector code). Crop, filters / LUT / colour grade, masks, chroma key, background removal, border, FX animation and blend modes are refused with the reason. Text layers shatter their own letters (on a text layer the effect also replaces the text animation on that edge); curved / path text, text surfaces, image or gradient fills and text effects are refused. clear: true removes the effect. Returns the effect window in seconds from the layer start.

| param | type | notes |
| --- | --- | --- |
| layerId\* | string |  |
| preset | string | one of: `glass-assemble`, `shards-burst-in`, `shatter-out` |
| mode | string | one of: `assemble`, `shatter` |
| duration | number |  |
| shards | number |  |
| spread | number |  |
| spin | number |  |
| depth | number |  |
| edgeGlow | number |  |
| seed | number |  |
| clear | boolean |  |

## set_layer_speed

Set a video/audio layer's playback speed (slow-mo / fast-forward). speed=2 plays twice as fast and halves the clip's timeline duration; speed=0.5 is slow motion and doubles it. The source in/out points are preserved (only the timeline length changes). keepPitch (default true) keeps the audio pitch natural; set false for the classic varispeed effect. Video / audio layers only. Presets: 0.25, 0.5, 0.75, 1, 1.5, 2, 3, 4.

| param | type | notes |
| --- | --- | --- |
| layerId\* | string |  |
| speed\* | number | 0.1..100 (e.g. 0.5 = slow-mo, 2 = 2× faster) |
| keepPitch | boolean | preserve audio pitch (default true) |

## set_layer_transition

Set or change the entrance (in) / exit (out) transition on an EXISTING layer. Each role takes a transition id from list_transitions plus optional durationSec/easing/intensity/blur. Classic and Shader-category ids are mutually exclusive per role — picking one clears the other automatically. For Shader-category ids (liquidwipe, slicewipe, …) you can also "Customize" the look via preset (a named preset like "Pink Boards" / "Cyan Shards") and shaderParams (fxParams such as fillColors / angle / transparentBg / revealOnly / useTexture — see get_effect_schema). Pass {id:null} (or "none") to clear a role. Provide at least one of in/out.

| param | type | notes |
| --- | --- | --- |
| layerId\* | string |  |
| in | object |  |
| out | object |  |

## set_layer_volume_keyframes

Set the volume automation curve on an audio or video layer. keyframes are sorted by timeMs internally; the encoder linearly interpolates between them. Common pattern: duck under a voice-over by adding [{0,1},{ducked_start,1},{ducked_end,0.3},…,{end,1}].

| param | type | notes |
| --- | --- | --- |
| layerId\* | string |  |
| keyframes\* | array |  |

## set_shape_morph

Morph a shape layer's outline between 2–8 states — e.g. button → loader → toggle. Each state is { shape } (an id from list_shapes; not lines or rulers), { pathData, viewBox: [w, h] } (SVG path data in that design box; curves, arcs and holes are fine), or multi-colour SVG artwork: { svg } (markup) or { svgLayerId } (an SVG layer of the project). With catalog shapes and paths, fill, outline and glow follow the morphing outline. With artwork, every filled piece keeps its own colour (gradients read as grey, strokes are ignored; at most 24 pieces) and pieces are matched by place, size and colour; catalog states use the shape's fill and the outline and glow are not drawn. Separate pieces grow from or shrink to a point. By default the states are spread evenly over the layer's duration (holdSec rests on each, default 30 % of a step) as shape.morph keyframes — 0 = first state, 1 = second, 1.5 = halfway to the third — which keyframe_add / keyframe_set_interp can then edit; animate:false keeps one position (value). The first state is usually the shape the layer shows now. clear:true removes the morph. Answers with when each state is reached.

| param | type | notes |
| --- | --- | --- |
| layerId\* | string |  |
| states | array |  |
| animate | boolean |  |
| holdSec | number |  |
| value | number |  |
| clear | boolean |  |

## set_text_animation

Set text-specific entrance / exit / loop animations on an existing text layer (distinct from generic transitionIn/Out). Use list_text_animations to discover ids. Each slot is optional; pass null to clear. Duration is in seconds; loopSpeed is a multiplier. inParams / outParams of a per-character preset also take a tunable easing that replaces the preset's: ease 'back' (overshoot 0..4), 'spring' (springStiffness 10..500, springDamping 1..60, springMass 0.2..5 — runs over the real duration) or 'elastic' (elasticPeriod 0.1..1); ease 'preset' or absent keeps the preset's own.

| param | type | notes |
| --- | --- | --- |
| layerId\* | string |  |
| inId | string \| null |  |
| outId | string \| null |  |
| loopId | string \| null |  |
| inDurationSec | number |  |
| outDurationSec | number |  |
| loopSpeed | number |  |
| inParams | object \| null |  |
| outParams | object \| null |  |
| loopParams | object \| null |  |

## set_three_explode

Exploded view for a 3D layer showing an imported model (.glb / .gltf / .obj): the model's parts move apart — away from its centre (`mode: radial`, default) or to their side of one `axis` (x, y or z) — by `distance` (0.1–3, default 0.8; the model is 2.2 across), outer parts leading when `stagger` > 0 (0–0.9, default 0.3). By default it animates over the layer (`pattern: outAndBack` comes apart, holds and reassembles; `out` comes apart and stays) as `three.explode` keyframes (0 = assembled, 1 = fully apart) that keyframe_add / keyframe_set_interp retime like any property; `animate:false` holds `value` (default 1). `clear:true` removes it and its keyframes. Answers with the parts (name and path) and the keys. Refuses preset shapes, SVG logos and models made of one merged mesh (export the model with separate objects to explode it); skinned (rigged) parts stay with their bones.

| param | type | notes |
| --- | --- | --- |
| layerId\* | string |  |
| mode | string | one of: `radial`, `axis` |
| axis | string | one of: `x`, `y`, `z` |
| distance | number |  |
| stagger | number |  |
| animate | boolean | default true |
| pattern | string | one of: `outAndBack`, `out` |
| value | number | held amount when animate:false |
| clear | boolean |  |

## set_typewriter

Enable a character-by-character typewriter reveal on a text layer. charDelayMs sets how fast each character appears (30-80 ms = human-feeling; lower = robotic-fast). Pass charDelayMs=0 to clear.

| param | type | notes |
| --- | --- | --- |
| layerId\* | string |  |
| charDelayMs | number |  |
| startDelayMs | number |  |

## split_layer

Cut a layer into two halves at atSec (relative to the layer's startTime). The first half keeps the original id; the second half is a fresh layer with its mediaOffset advanced by atSec so it continues playing the source seamlessly. Both halves keep all styling, effects, color settings, and both stay on the SAME timeline row, so the cut between them is a junction — set_junction_transition can put a blend on it (the returned `junction` gives the layer pair to address it by).

| param | type | notes |
| --- | --- | --- |
| layerId\* | string |  |
| atSec\* | number |  |

## update_layer

Merge a partial patch into the layer with the given id. Use this for tweaks like changing position, opacity, scale, fontSize, transitionIn etc. without rebuilding the layer. UNITS: startTime and duration in the patch are SECONDS (same as add_*_layer), even though get_layer and template JSON report them in milliseconds — a millisecond-looking value is rejected. A fontFamily in the patch is resolved like set_text_font (Google faces are downloaded first). Caption segment/style edits also rebuild word data and resize the timeline clip including its animation tail. rotationX / rotationY tilt the layer out of plane in degrees (0 = flat, clamped to ±75) — that is the card-in-3D-space move; plain `rotation` remains the in-plane spin. Supported on every visual layer type that can rotate at all — image, video, base video, text, shape, shape-widget, collage and Lottie — on canvas and at export. Android also supports out-of-plane tilt for transcript and lower-third. iOS captions export their in-plane rotation and scale; out-of-plane tilt for transcript and lower-third is not supported by the iOS encoder.

| param | type | notes |
| --- | --- | --- |
| id\* | string |  |
| patch\* | object |  |
