# Tool signatures used by expocut-template-import

<!-- generated from the live MCP registry by apps/mobile/src/mcp/__tests__/skillsParity.test.ts; do not edit by hand -->

Exact names, parameters and enums of every tool this skill mentions. `*` marks a required parameter.
Time arguments named startTime / duration / *Sec are seconds; keyframe timeMs is milliseconds.

## add_video_layer

Add a video layer from any local file:// URI (camera roll exports, downloaded clips, TTS-generated screens, etc). For Pexels stock specifically use add_stock_video_layer. mediaOffsetSec sets the source in-point (e.g. mediaOffsetSec=8 to skip first 8s of source). The layer is fit-to-screen (full-canvas) by default; pass stretchToCanvas:false to letterbox (x/y = TOP-LEFT corner in canvas %, default 0/0; the unscaled box is the 150 pt design square aspect-fitted to the source, whose natural size is probed at add time and stored).

| param | type | notes |
| --- | --- | --- |
| uri\* | string | file:// or absolute path |
| name | string |  |
| mediaOffsetSec | number |  |
| startTime | number |  |
| duration | number |  |
| x | number |  |
| y | number |  |
| scale | number |  |
| rotation | number |  |
| opacity | number |  |
| stretchToCanvas | boolean |  |
| volume | number |  |

## audit_font_coverage

Audit a list of font names. Returns {totalRequested, exact[], aliased[], fuzzy[], histogram}. Useful for importer compatibility reports.

| param | type | notes |
| --- | --- | --- |
| fontNames\* | array |  |

## bake_cdl_to_cube

Bake an ASC-CDL into an Adobe `.cube` 3D LUT text payload (DaVinci/Premiere/FCP compatible). Sizes 17/33/65; default 33. Returns `{ cube, size }` — the text is ready to be written to a `.cube` file.

| param | type | notes |
| --- | --- | --- |
| cdl\* | object |  |
| size | number | one of: `17`, `33`, `65` |
| title | string |  |
| allowNegative | boolean |  |
| clipOutput | boolean |  |

## build_loudness_plan

Compute a per-clip gain-ramp plan that normalizes each clip to a target loudness, clamped by the true-peak ceiling. Returns the structured plan + the JSON sidecar payload the native bridge consumes at export time.

| param | type | notes |
| --- | --- | --- |
| rows\* | array |  |
| target\* | string |  |
| mode | string | one of: `absolute`, `relative` |
| maxBoostDb | number |  |
| truePeakCeilingDbtp | number |  |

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

## capture_export_frame

P3.1: render ONE export-accurate frame of the OPEN project at timeSec (default playhead) through the editor's real export builder in single-frame mode — ALL overlay layers composite exactly as a full export (text/shapes/images/shaders/lower-thirds/transcript). Returns an inline JPEG scaled to maxWidth (default 1024) plus the uri of the full-size PNG on the device; returnMode "file" returns only the uri, "base64" the legacy full-size PNG string. Needs the editor mounted (call open_project first). This is the true preview≡export still.

| param | type | notes |
| --- | --- | --- |
| timeSec | number |  |
| format | string | one of: `png`, `jpg` |
| maxWidth | number | 64–2048 (default 1024). |
| returnMode | string | one of: `image`, `file`, `base64` |

## compare_timing

Check our animation's timing against the reference over a window: each element (found by colour, or as one shape in shapeRect, like compare_to_reference) is measured on every sample of both videos, giving when it appears, when it settles into its final box (within settleTolPx, default 1 px) and when it leaves. Returns per-event deltas (ours − reference, ms), order predicates read from the reference ("panel settles before title appears") checked on ours, and failed checks (timing beyond maxDeltaMs, default 50; order; missing). Ours is oursUri (an exported video) or the open project, captured from the live editor canvas at each sample time (oursOffsetSec shifts ours). Default 10 samples/s, at most 120 samples.

| param | type | notes |
| --- | --- | --- |
| uri | string | Local file:// URI (or absolute path) of the reference video or image on the device. |
| layerId | string | Use the media of this video/image layer of the open project instead of a uri. |
| elements\* | array |  |
| startSec | number | Default 0. |
| endSec | number | Default startSec + 2 s. |
| sampleFps | number | 1–30 (default 10). |
| oursUri | string | Our export as a local video; default: the open project. |
| oursOffsetSec | number | Ours time = reference time + offset (default 0). |
| maxDeltaMs | number | Timing limit per event (default 50 ms). |
| settleTolPx | number | Settled = every edge within this of the final box (default 1 px). |
| analysisWidth | number | Decode width in px, 64–1440 (default 360). |

## compare_to_reference

Judge our recreation against the reference frame: renders the OPEN project at oursTimeSec (export-accurate, like capture_export_frame) or reads oursUri, scales both to analysisWidth (default 480) and returns the FLIP perceptual error (NVIDIA LDR-FLIP, 0 = identical) over the frame, plus per-element checks: each element is measured in both frames by colour (color + tolerance or colorRange, optional searchRect) or as one shape (shapeRect), and the result gives its centre shift, size change, ΔE2000 and FLIP, with failedChecks (present / position / size / colour / perceptual) against limits (default 1 px, 2 %, ΔE 2, FLIP 0.1). score is 0–100. Put user media (photos, footage the user will replace) in ignoreRects. Tie an element to the layer that draws it (layerId), then call suggest_fixes for update_layer patches. heatmap:true adds an image of where the frames still differ. Both frames must have the same aspect ratio.

| param | type | notes |
| --- | --- | --- |
| uri | string | Local file:// URI (or absolute path) of the reference video or image on the device. |
| layerId | string | Use the media of this video/image layer of the open project instead of a uri. |
| timeSec | number | Reference time (default 0). |
| oursUri | string | Our render as a local video / image instead of rendering the open project. |
| oursTimeSec | number | Our time (default timeSec). |
| elements | array |  |
| ignoreRects | array |  |
| analysisWidth | number | Compare width in px, 64–1440 (default 480). |
| limits | object |  |
| ppd | number | FLIP's pixels per degree of viewing angle (default 67, a 4K monitor at 70 cm). |
| heatmap | boolean | Add a FLIP heat map image (default false). |
| align | boolean | Measure the overall offset of ours vs the reference (sub-pixel) and undo it before judging (default false). Not undone when the match peak is under 0.1 (the frames differ too much; alignment.applied is false). |

## create_project

Create a new empty project. Returns the project id so subsequent calls can target it. aspectRatio defaults to 9:16 (vertical). fps stored on exportSettings. Unsized image / shape / video layers are sized against the canvas the project is first opened on; pass canvasReferenceWidthPt (e.g. 402) to pin that width so they come out the same on every device. Text font sizes are NOT covered: they stay in points of the device canvas.

| param | type | notes |
| --- | --- | --- |
| name\* | string |  |
| aspectRatio | string | e.g. "9:16", "16:9", "1:1" |
| fps | number |  |
| canvasReferenceWidthPt | number | Canvas width in points that default layer sizes refer to (100–4000). |

## default_device_class

Return the conservative default device class for a platform.

| param | type | notes |
| --- | --- | --- |
| platform\* | string | one of: `ios`, `android` |

## describe_canvas

Describe — as structured TEXT, no image — exactly what is composited at a given frame. Returns, for the requested time (default = current playhead): every VISIBLE layer sorted top-most first, each with its resolved bounding box in canvas % (x/y/w/h, top-left anchored; approx=true when the size is estimated), paint order (lower trackIndex paints on top), opacity and type; plus how many layers are hidden, scheduled outside this frame, or non-visual (audio never paints and is never listed). This is the cheap, mount-free companion to capture_canvas — use it to reason about layout, overlap and z-order without spending an image. timeSec scrubs the described frame only.

| param | type | notes |
| --- | --- | --- |
| timeSec | number |  |

## detect_format

Detect the format of an importable file (lottie / fcpxml / otio / mogrt / cube / cdl / ectpl / unknown) from filename + optional text head.

| param | type | notes |
| --- | --- | --- |
| filename\* | string |  |
| textHead | string | First ~4KB of the file content (UTF-8 text). |
| isZipContainer | boolean |  |

## detect_shots

Find the hard cuts in a reference video (luma-histogram jumps that stand out from their neighbours, so pans and fades do not fire). Returns cut times (s) with a kind — "cut" between two shots, "fromBlank" / "toBlank" when content appears from or vanishes to a blank frame (an intro from black) — and the shot list split on real cuts only. Default 5 samples/s (a cut is reported to within one sample); raise sampleFps on a short window for frame precision.

| param | type | notes |
| --- | --- | --- |
| uri | string | Local file:// URI (or absolute path) of the reference video or image on the device. |
| layerId | string | Use the media of this video/image layer of the open project instead of a uri. |
| startSec | number |  |
| endSec | number |  |
| sampleFps | number | 1–30 (default 5). |
| threshold | number | Histogram distance 0–1 that counts as a cut (default 0.25). |

## detect_text

Read the text in a reference frame on the device (Apple Vision on iOS, bundled ML Kit on Android — offline): every line with its text, confidence and box, its words, and per-character glyph boxes when they can be matched (canvas %, top-left origin). Narrow with rect (canvas %) for one title — small crops are upscaled first. Text over busy footage (a title on photos) often reads only with color: the crop is turned into a black-on-white mask of the pixels near that colour before recognition. Use the text for add_text_layer and as the `text` of match_font / measure_text_reveal, and the glyph boxes for letter positions. Recognition can miss stylised or very thin type; check it against reference_frame.

| param | type | notes |
| --- | --- | --- |
| uri | string | Local file:// URI (or absolute path) of the reference video or image on the device. |
| layerId | string | Use the media of this video/image layer of the open project instead of a uri. |
| timeSec | number | A time when the text is fully shown (default 0). |
| rect | object | Canvas-% rectangle, top-left origin: { x, y, w, h } each 0–100. |
| color | string | #RRGGBB of the text: recognise a mask of the pixels near it (for text over footage). |
| tolerance | number | Max per-channel difference counted as text with color (default 40). |
| level | string | one of: `accurate`, `fast` — iOS only (default accurate). |
| minConfidence | number | Drop lines below this confidence, 0–1 (default 0). |

## export_project

Render and encode the active project to a video file. Reuses the in-editor export pipeline via a module-scope bridge — the editor must be mounted on this project (open_project auto-navigates so this normally just works). Encoder settings come from set_export_settings + the editor's defaults. Returns the local file:// path of the rendered video on success. Long timelines can take minutes (10-minute internal timeout) — longer than many MCP clients wait for one call. For anything over ~30 s of timeline, or several video layers, pass background:true: the call returns immediately with { started: true } and get_render_status reports isExporting, then lastExportUri (or lastExportError) when the encoder finishes. Use get_export_allowance to check whether this installation can export right now.

| param | type | notes |
| --- | --- | --- |
| background | boolean | Return immediately and poll get_render_status instead of blocking until the file is written. |

## export_template_to_fcpxml

Export an ExpoCut Template to Final Cut Pro XML (FCPXML 1.10). Supports text / image / video / shape layers; audio + unsupported types drop with structured warnings. Returns `{ xml, warnings }` ready to be written to disk.

| param | type | notes |
| --- | --- | --- |
| template\* | object |  |
| fps | number |  |
| width | number |  |
| height | number |  |
| wrapInLibrary | boolean |  |

## export_template_to_lottie

Export an ExpoCut Template to a Lottie Bodymovin v5 JSON object. Supports text / image / shape layers; video / unknown layer types are dropped with structured warnings. Returns `{ lottie, warnings }`.

| param | type | notes |
| --- | --- | --- |
| template\* | object |  |
| fr | number |  |
| width | number |  |
| height | number |  |

## fit_easing

Turn measured motion into ExpoCut keyframes: give samples [{ timeSec, value }] of one property over time (e.g. measure_edges_over_time first/last, or measure_regions bbox.x per frame; null values are skipped). Fits hold → ease → hold with a sub-frame startSec / endSec and the easing as a cubic bezier (x handles 0–1) or one of the editor's presets — evaluated with the renderer's own easing maths, so the keys replay as fitted. A preset is preferred when it is nearly as good. Pass from / to when known (a panel growing from its pinned bottom edge starts at that edge). With tolerance (same unit as the samples), the motion is split into more segments until the worst error fits (error-bounded keys, ≤ maxSegments, default 3). Returns segments, rms / maxError, ranked alternatives, keyframes for update_layer ({ t µs, v, out }) and for keyframe_add ({ timeMs, value, interp }). Values stay in the samples' unit — map them to the layer property yourself (e.g. a pinned-bottom grow keys transform.scaleY and transform.y together).

| param | type | notes |
| --- | --- | --- |
| samples\* | array |  |
| from | number | Known start value. |
| to | number | Known end value. |
| tolerance | number | Worst-case error allowed before splitting (samples' unit). |
| maxSegments | number | 1–5 (default 3). |

## gain_to_loudness_target

Compute the dB gain to apply to a signal at `currentLufs` to land at the named target (tiktok / spotify / youtube / appleMusic / broadcastEbu / broadcastUs, or a numeric LUFS string). Capped at `maxBoostDb` (default 12).

| param | type | notes |
| --- | --- | --- |
| currentLufs\* | number |  |
| target\* | string |  |
| maxBoostDb | number |  |

## import_foreign_file

Import a Lottie .json / FCPXML .fcpxml / Adobe .mogrt file and return the synthesized Template + structured warnings. Provide either `text` (for JSON/XML) or `bytesBase64` (for .mogrt).

| param | type | notes |
| --- | --- | --- |
| filename\* | string | File name with extension; drives format detection. |
| bytesBase64 | string | Base64-encoded raw bytes (use for .mogrt). |
| text | string | UTF-8 text content (use for Lottie / FCPXML). |

## import_from_file_system

Read a Lottie/FCPXML/.mogrt file from the device filesystem (absolute file:// URI or path under the document dir) and run it through the foreign-file importer. Sibling of `import_foreign_file` that avoids needing the caller to base64-encode the payload.

| param | type | notes |
| --- | --- | --- |
| path\* | string | Absolute file:// URI or path relative to the document directory. |
| filename | string | Override filename for format detection (defaults to basename of path). |

## import_template_json

Create a new project from a raw Template JSON document (the same shape produced by save_project_as_template, the "Templates → + Import" UI path, or a hand-authored My-Templates file). Treats the input as UNTRUSTED — runs validateTemplate with BOTH strictOneLayerPerTrack (rejects two layers on one trackIndex) AND enforceSecurity (URL-scheme whitelist on every remoteSource: https / asset / bundled / data only — http, file, blob are rejected; size caps on layers/slots/tracks/strings/duration). After validation, runs the same inflate→brand→theme→persist→load→navigate pipeline as apply_template. Use this when you want to drop a JSON authored offline straight into the editor without going through the file-picker. Returns the new projectId, layer count, any unfilled required slots, and validation warnings (non-blocking).

| param | type | notes |
| --- | --- | --- |
| template | object | Full Template document. Must declare schemaVersion "1.0", id, name, category, aspectRatio, durationMs, and non-empty slots/tracks/layers arrays. Omit when using `path`. |
| path | string | Alternative to `template`: read the document from the device filesystem — an absolute file:// URI or a path relative to the app document directory (plain-JSON .json / .ectpl). The file is parsed and then validated exactly like an inline document, so a large template authored offline can be imported with one short call. |
| name | string | Project display name. Defaults to template.name. |
| bindings | object | Optional { slotId: SlotValue } map to pre-fill slots at import time. |
| themeId | string | Optional palette id from the template — applied immediately. |

## keyframe_add

Add or replace a scalar keyframe on a layer. Accepts image, text, shape, and video layers for the common transform/opacity/fx/border/mask/color surface. Call list_keyframe_properties to see the full property catalog, which layer types each applies to and the value units. UNITS that differ from the static setters: color.saturation / color.brightness / color.contrast are PERCENT DELTAS (−100..+100, 0 = unchanged; saturation −100 = greyscale) — not the −1..+1 of set_layer_color_adjust; color.hueShift is degrees; opacity is 0..1; transform.scale is a multiplier. The easing curve (interp) is optional; default is linear.

| param | type | notes |
| --- | --- | --- |
| layerId\* | string |  |
| property\* | string | one of: `transform.x`, `transform.y`, `transform.scale`, `transform.scaleX`, `transform.scaleY`, `transform.rotation`, `transform.rotationX`, `transform.rotationY`, `transform.anchorX`, `transform.anchorY`, `opacity`, `color.hueShift`, `color.saturation`, `color.brightness`, `color.contrast`, `color.intensity`, `fx.blur`, `fx.intensity`, `mask.rect.x`, `mask.rect.y`, `mask.rect.width`, `mask.rect.height`, `mask.feather`, `mask.expansion`, `mask.rotation`, `mask.bandWidth`, `mask.gradientSoftness`, `shape.morph`, `three.explode`, `secondaryEffect.intensity`, `audio.volume`, `filter.id`, `filter.intensity`, `transition.inIntensity`, `transition.outIntensity`, `border.width`, `border.glowIntensity`, `border.cornerRadius`, `text.color.r`, `text.color.g`, `text.color.b`, `text.stroke.color.r`, `text.stroke.color.g`, `text.stroke.color.b`, `text.stroke.width`, `text.letterSpacing`, `text.rangeOffset`, `border.color.r`, `border.color.g`, `border.color.b`, `x`, `y`, `scale`, `scaleX`, `scaleY`, `rotation`, `rotationX`, `rotationY`, `anchorX`, `anchorY` — Animatable scalar property. Full dot-path (transform.scale) or shorthand (scale) accepted. text.letterSpacing animates tracking in the same unit as the static letterSpacing field (canvas points; negative tightens). text.rangeOffset (−1..1) slides the per-character range selector window through the text (see set_text_animation_range). |
| timeMs\* | number | Time on the timeline in milliseconds. |
| value\* | number | Numeric value at this keyframe. |
| interp | object | Easing leaving this keyframe. Shape: { type: "hold" \| "linear" } \| { type: "bezier", x1, y1, x2, y2 } \| { type: "preset", name: "ease" \| "easeIn" \| "easeOut" \| "easeInOut" \| "bounce" \| "elastic" \| "spring" }. Default linear. |

## list_font_aliases

List the curated font-name aliases the fallback resolver knows about. Each entry maps a normalized foreign-font name (lowercased + punctuation-stripped) to the bundled font id it resolves to.

No parameters.

## list_fonts

List the bundled text fonts (the Fonts tab): id, label, category, source (system / google / rtl) and isRTL. Filter by category (sans-serif, serif, display, handwriting, monospace, rounded, condensed, arabic, urdu, …) or source. Pass an id to set_text_font or add_text_layer({fontFamily}). Google Fonts beyond this set load at runtime.

| param | type | notes |
| --- | --- | --- |
| category | string | one of: `sans-serif`, `serif`, `display`, `handwriting`, `monospace`, `rounded`, `condensed`, `arabic`, `urdu` |
| source | string | one of: `system`, `google`, `rtl` |

## list_layers

List all layers in the active project. Returns a compact summary per layer.

No parameters.

## list_loudness_targets

List the named loudness targets the resolver knows about.

No parameters.

## lut_register_custom

Register a custom 3D LUT. Two variants: pass cubeText for a raw Adobe .cube file, or pass grade for a declarative {whiteBalance, toneCurve, lift} descriptor that gets baked to a Lut3d on demand. The new id is callable from set_layer_lut.

| param | type | notes |
| --- | --- | --- |
| id\* | string |  |
| name\* | string |  |
| cubeText | string | Raw Adobe .cube text. Max 1 MB. |
| grade | object |  |
| persist | boolean |  |

## match_font

Find the closest font for one line of text in a reference frame by rendering it: give the line's rect (canvas %), its colour, and the exact text shown (e.g. "HIKING"; omitted → read with detect_text). Each candidate face is scaled to the measured ink height, its letter spacing solved from the measured line width, and its glyph shapes scored by overlap (IoU 0–1) with the reference, letter by letter when both split into the same letters. Returns the best candidates with fontSize and letterSpacing in reference px and editor points, ready for set_text_font / update_layer. Candidates: font ids ("gf:montserrat:500"), or families × weights (Google family slugs; default 16 popular sans families × 400/500/700). Google faces are downloaded on first use. Treat the result as a ranked shortlist — similar faces can score close on short text; confirm the winner with capture_export_frame. fontSizePt / letterSpacingPt use canvasWidthPt and can be ~2 % off the editor's device-canvas points.

| param | type | notes |
| --- | --- | --- |
| uri | string | Local file:// URI (or absolute path) of the reference video or image on the device. |
| layerId | string | Use the media of this video/image layer of the open project instead of a uri. |
| timeSec | number | A time when the line is fully shown (default 0). |
| rect\* | object | Canvas-% rectangle, top-left origin: { x, y, w, h } each 0–100. |
| color\* | string | #RRGGBB of the text. |
| text | string | The exact characters on the line, including spaces (default: read by detect_text). |
| tolerance | number | Max per-channel difference counted as text (default 40). |
| candidates | array | Font ids to try. |
| families | array | Google family slugs (e.g. "dm-sans"). |
| weights | array | Weights for families (default 400/500/700). |
| top | number | How many results to return (default 5). |
| canvasWidthPt | number | Editor canvas width in points (default: the open project's, else 402). |

## measure_background

Find the flat background colour of a reference frame (from its border) and the boxes of everything laid out on it — cards, panels, video tiles, blocks — via recursive projection cuts. Returns background #hex, how uniform the border is (share 0–1) and content boxes in canvas % with their mean colours. Works on layouts over a plain background (e.g. 3 rounded panels on black); with a full-bleed photo background share is low and boxes are unreliable — use measure_regions instead.

| param | type | notes |
| --- | --- | --- |
| uri | string | Local file:// URI (or absolute path) of the reference video or image on the device. |
| layerId | string | Use the media of this video/image layer of the open project instead of a uri. |
| timeSec | number | Default: a settled frame at 40% of the video. |
| tolerance | number | Max per-channel difference still counted as background (default 24). |
| analysisWidth | number | Decode width in px, 64–1440 (default 720). |

## measure_edges_over_time

Track where content starts and ends along one scanline, frame by frame — the way to measure an entrance: a panel growing up from a pinned bottom (axis "y", at = the panel's centre x %), a bar wiping in from the left (axis "x", at = its row y %). Each sample gives first/last (canvas %) of the non-background content plus every run. Frame-accurate decode; default sampleFps = the video fps (max 30), at most 150 samples. Feed first/last over time into keyframes (and later fit_easing).

| param | type | notes |
| --- | --- | --- |
| uri | string | Local file:// URI (or absolute path) of the reference video or image on the device. |
| layerId | string | Use the media of this video/image layer of the open project instead of a uri. |
| axis\* | string | one of: `x`, `y` |
| at\* | number | Scanline position in canvas % (x % for axis "y", y % for axis "x"). |
| startSec | number | Default 0. |
| endSec | number | Default startSec + 1 s. |
| sampleFps | number | 1–60 (default: video fps, max 30). |
| background | string | #RRGGBB background; default: detected from the last sampled frame border. |
| tolerance | number | Max per-channel difference counted as background (default 24). |
| analysisWidth | number | Decode width in px, 64–1440 (default 720). |

## measure_loudness

EBU R128 loudness measurement on a mono PCM buffer. Returns integrated LUFS, max short-term LUFS, true-peak dBTP, and gated-block count.

| param | type | notes |
| --- | --- | --- |
| samplesBase64\* | string | Base64-encoded Float32Array of mono samples in [-1, 1]. |
| sampleRate\* | number |  |

## measure_regions

Measure elements in one reference frame by colour: for each region, the bounding box (canvas %), centre, coverage and mean colour (#hex) of the pixels inside its colour range. Give a colorRange ({rLo..bHi} 0–255) or a color "#RRGGBB" + tolerance, and narrow with searchRect / excludeRect (canvas %). Example: white title text → { name:"title", colorRange:{rLo:200,gLo:200,bLo:200}, searchRect:{x:0,y:60,w:100,h:30} }. Use the bbox for a layer's position/size and meanColor for its colour. precision:"full" re-measures every found region at the source resolution (bbox to the source pixel, 3-decimal canvas %) and averages its colour away from anti-aliased edges; give expectColor to get deltaE (CIEDE2000: ≈1 just noticeable, ≤2 a match).

| param | type | notes |
| --- | --- | --- |
| uri | string | Local file:// URI (or absolute path) of the reference video or image on the device. |
| layerId | string | Use the media of this video/image layer of the open project instead of a uri. |
| timeSec | number | Default 0. |
| analysisWidth | number | Decode width in px, 64–1440 (default 720). |
| precision | string | one of: `analysis`, `full` — Default "analysis". |
| regions\* | array |  |

## measure_shape

Measure one card, panel, pill or box to a fraction of a pixel at the source resolution: give a canvas-% rect that contains just that shape with background around it. Returns fill vs outline, the outer box (3-decimal canvas % and sub-pixel source px, read from the anti-aliased edges), the corner radius of each corner (px and relative to the shorter side: 0.5 = full pill ends, 0 = square), the outline stroke width, the clean fill/stroke colour and background (#hex, away from edge bleed) and, with expectColor, deltaE (CIEDE2000). Best on flat or gently varying colours; a photo inside a panel still gives the box but a less certain radius — use cornerRadius.consensusPx (corners that fit cleanly; each corner carries fitRmsPx).

| param | type | notes |
| --- | --- | --- |
| uri | string | Local file:// URI (or absolute path) of the reference video or image on the device. |
| layerId | string | Use the media of this video/image layer of the open project instead of a uri. |
| timeSec | number | Default 0. |
| rect\* | object | Canvas-% rectangle, top-left origin: { x, y, w, h } each 0–100. |
| tolerance | number | Max per-channel difference counted as background (default 24). |
| expectColor | string | #RRGGBB the shape should be — adds deltaE. |

## measure_text_reveal

Time a text entrance letter by letter: give the text area (canvas % rect), the settled text colour, a startSec BEFORE the text appears and an endSec after it has settled. Each letter (split by the gaps between glyphs) is scored frame by frame between how it looked before and after, so typewriter pops, fades and wipes all work, over a plain or a photo background. Returns per-letter appearSec / fullSec (interpolated between frames), charStaggerMs (straight-line fit of appear time over letter index — the editor typewriter's charStagger, robust to frame quantisation) and charStaggerMedianMs, glyphRiseMs, first / last letter times and the style: "glyph" (typewriter), "fade", "wipe" or "all-at-once". Letters that touch (tight kerning, scripts) count as one cluster — compare glyphCount with the text.

| param | type | notes |
| --- | --- | --- |
| uri | string | Local file:// URI (or absolute path) of the reference video or image on the device. |
| layerId | string | Use the media of this video/image layer of the open project instead of a uri. |
| rect\* | object | Canvas-% rectangle, top-left origin: { x, y, w, h } each 0–100. |
| color\* | string | #RRGGBB of the settled text. |
| tolerance | number | Max per-channel difference counted as text (default 30). |
| startSec\* | number | A time before the text appears. |
| endSec\* | number | A time after the text has fully settled. |
| sampleFps | number | 1–60 (default: the video fps, max 30). |
| analysisWidth | number | Decode width, 64–1440 (default 1440). |

## migrate_template

Run the D9 data-model migrator over a list of legacy-shaped layers. Back-fills D1–D5 defaults (parentId / position / scale / rotation / trackIndex / startTime / duration / blendMode / opacity) and drops dangling trackMatte refs. Returns migrated layers + a per-layer fill report.

| param | type | notes |
| --- | --- | --- |
| layers\* | array |  |

## open_project

Load a project into the active editor session by id.

| param | type | notes |
| --- | --- | --- |
| id\* | string |  |

## parse_cube_lut

Parse an Adobe `.cube` LUT text file. Returns the parsed metadata (size, domain, title) and the data length. The data buffer itself is not serialized — call `apply_global_color_grade` or future LUT tools to use the LUT in the editor.

| param | type | notes |
| --- | --- | --- |
| text\* | string |  |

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

## probe_reference_video

Read a reference video's basic facts on the device: display width/height (rotation applied), aspect (e.g. "16:9"), fps, durationSec, hasAudio, codec. Step one of recreating a video as a template — match the project and export settings to these numbers.

| param | type | notes |
| --- | --- | --- |
| uri | string | Local file:// URI (or absolute path) of the reference video or image on the device. |
| layerId | string | Use the media of this video/image layer of the open project instead of a uri. |

## query_codec_support

Check whether a given video or audio codec is supported on the target platform + device class. Returns {supported, reason?}.

| param | type | notes |
| --- | --- | --- |
| kind\* | string | one of: `video`, `audio` |
| codec\* | string |  |
| platform\* | string | one of: `ios`, `android` |
| deviceClass | string |  |

## reference_contact_sheet

One tiled JPEG of a reference video so you can SEE its structure (scenes, layout, entrances) in a single image. Samples startSec→endSec at `fps` (default 2; use 10–15 over the first 1–2 s to see an intro animation), at most 64 tiles, tiles read left→right then top→bottom. The text block maps every tile index to its timeSec. Use reference_frame to zoom into one moment.

| param | type | notes |
| --- | --- | --- |
| uri | string | Local file:// URI (or absolute path) of the reference video or image on the device. |
| layerId | string | Use the media of this video/image layer of the open project instead of a uri. |
| startSec | number | Default 0. |
| endSec | number | Default: end of the video. |
| fps | number | Samples per second, 0.1–15 (default 2). |
| cols | number | Tiles per row (default: fits the tile count, max 10). |
| maxWidth | number | Sheet width in px, 256–2048 (default 1024). |

## reference_frame

One frame of a reference video (or the reference image) as a JPEG, optionally cropped to a canvas-% rectangle to zoom into a detail (a label, a corner radius, a stroke). The decode is frame-accurate. maxWidth defaults to 768 px to keep the result small.

| param | type | notes |
| --- | --- | --- |
| uri | string | Local file:// URI (or absolute path) of the reference video or image on the device. |
| layerId | string | Use the media of this video/image layer of the open project instead of a uri. |
| timeSec | number | Default 0. |
| crop | object | Canvas-% rectangle, top-left origin: { x, y, w, h } each 0–100. |
| maxWidth | number | 64–1440 (default 768). |

## refine_to_reference

Close the last gap automatically (render-and-compare): nudges a few bounded parameters of 1–4 layers — x / y (canvas %), scale, fontSize, letterSpacing, rotation — renders each candidate on the live editor canvas (fast preview capture, no export) at 1–6 reference times, scores it with FLIP against the reference inside rect (minus ignoreRects), and keeps the best (bounded Nelder–Mead, budget evaluations, default 40). Changes are relative to the layer as it is and also shift / scale its keyframe tracks, so animated layers move as a whole. Ranges default to ±2 % position, ±10 % size, ±4 pt spacing, ±3°. Start from a measured build (this refines, it does not search widely). apply:true (default) writes the best patch; the result has before / after scores, the patches and the original values. Each evaluation takes about one canvas capture per time; confirm the result with compare_to_reference (export-accurate). Needs the editor open on the project.

| param | type | notes |
| --- | --- | --- |
| uri | string | Local file:// URI (or absolute path) of the reference video or image on the device. |
| layerId | string | Use the media of this video/image layer of the open project instead of a uri. |
| layerIds\* | array | 1–4 layer ids. |
| times\* | array | 1–6 reference times (s) that show the layers settled or mid-move. |
| oursTimes | array | Matching project times (default = times). |
| params | array | Default: x, y, fontSize for text; x, y, scale otherwise. |
| ranges | object | Half-range per parameter (x / y %, size factors as 0.1 = ±10 %, pt, degrees). |
| rect | object | Canvas-% rectangle, top-left origin: { x, y, w, h } each 0–100. |
| ignoreRects | array |  |
| budget | number | Max candidate renders (default 40, max 150). |
| analysisWidth | number | Judge width in px, 64–1440 (default 320). |
| ppd | number | FLIP's pixels per degree (default 67). |
| apply | boolean | Write the best patch (default true). |

## remove_layer

Remove the layer with the given id from the active project.

| param | type | notes |
| --- | --- | --- |
| id\* | string |  |

## reorder_layer

Change a layer's z-order. "front" pulls it to trackIndex 0 (top); "back" pushes it past every other layer (bottom). Pass an explicit number for fine control. Other layers are shifted to keep the trackIndex sequence dense.

| param | type | notes |
| --- | --- | --- |
| layerId\* | string |  |
| position\* | any |  |

## resolve_codec_fallback

Resolve the degrade-and-warn output profile for the given requested codec / container / alpha / bit-depth on the target platform. Returns the effective profile + structured warnings.

| param | type | notes |
| --- | --- | --- |
| videoCodec\* | string |  |
| audioCodec\* | string |  |
| container\* | string | one of: `mp4`, `mov`, `webm`, `mxf`, `mkv` |
| alpha\* | boolean |  |
| bitDepth\* | number | one of: `8`, `10` |
| platform\* | string | one of: `ios`, `android` |
| deviceClass | string |  |

## resolve_font_fallback

Resolve a foreign font name (e.g. "Bebas Neue", "Proxima Nova", "Roboto") to the closest bundled font. Returns {font, confidence, reason, exactMatch, requestedWeight?}. Used by the importer to map imported templates onto the bundled-font set.

| param | type | notes |
| --- | --- | --- |
| name\* | string | The font name from the foreign template. |
| weight | any | Optional weight: named (ultralight..black) or numeric (100..900). Numeric values are quantized to the nearest named weight. |
| italic | boolean |  |
| category | string | one of: `sans-serif`, `serif`, `display`, `handwriting`, `monospace`, `rounded`, `condensed`, `arabic`, `urdu` — Optional pre-narrowed category from the source. |

## save_project

Persist the active editor session to projects.json. Call after any sequence of layer mutations to make them durable across app restarts.

No parameters.

## save_project_as_template

Serialise the currently-open project to a custom Template JSON. Two modes: "template" (default) — text/media layers become editable slots, other layers baked in (reusable recipe); "snapshot" — every layer property (media URIs, keyframes, effects, masks, light zones, camera params, shader/three params, filters, LUTs, transitions) is preserved verbatim (same edit, no slotification). Snapshot is what Community sharing packages as an .ectpl bundle. Returns the Template body and registers it under user-custom templates. AUTHORING RULES (verified on-device; see docs/MCP-template-authoring.md): (1) one layer = one object — unique trackIndex per layer, lower paints on top (violations rejected in template mode; snapshot mode preserves the source project as-is); (2) position{x,y} is the layer TOP-LEFT corner, not center — center a W×H box at (cx,cy) via x=cx-W/2,y=cy-H/2; (3) center text with textFullWidth+textAlign:"center"; (4) shape keyframes paint in preview (opacity/rotation everywhere; position on non-stretch shapes; transform.scale ONLY on base-box shapes — canvas-relative/stretch sizes are final); fadeInMs/fadeOutMs stays simplest for plain fades; (5) full-canvas via stretchToCanvas+fitMode:"fill"; (6) video cards = shape fillStyle:"video" + media slotRef; (7) captions = transcript layer needing transcriptSegments + textAnimationWords + textAnimationStyleId, with contiguous segment timing and no overlap of no-caption beats. Verify with capture_canvas (xray+grid).

| param | type | notes |
| --- | --- | --- |
| id\* | string |  |
| name\* | string |  |
| description | string |  |
| category | string |  |
| mode | string | one of: `template`, `snapshot` — "template" (default) = slotified reusable recipe; "snapshot" = full-fidelity clone of the current project (preserves all layer properties verbatim). |

## set_export_settings

Update the active project export settings (aspectRatio, resolution, quality, format, fps). Only the fields you pass are changed; the rest are preserved.

| param | type | notes |
| --- | --- | --- |
| aspectRatio | string | e.g. "9:16", "16:9", "1:1" |
| resolution | string | e.g. "1080x1920" |
| quality | string |  |
| format | string |  |
| fps | number |  |

## set_layer_cdl

Apply an ASC CDL grade (slope/offset/power + saturation) to a layer. Each of slope/offset/power is an RGB triplet. Partial inputs merge with existing values; identity = [1,1,1]/[0,0,0]/[1,1,1] sat=1.

| param | type | notes |
| --- | --- | --- |
| layerId\* | string |  |
| slope | array |  |
| offset | array |  |
| power | array |  |
| saturation | number |  |

## set_layer_lut

Apply a 3D LUT (color lookup table) to an image or video layer. `id` is the LUT id from the app's registered LUTs. intensity blends 0..1 (1 = full LUT, 0 = no change). Pass id=null or "" to remove the LUT.

| param | type | notes |
| --- | --- | --- |
| layerId\* | string |  |
| id | string \| null |  |
| intensity | number |  |

## set_text_font

Set the font of an existing text layer (Fonts tab). fontFamily is a bundled font id from list_fonts (e.g. "helvetica-neue", "futura", "georgia"), a Google font id ("gf:montserrat:800", "gf:barlow-condensed:800italic"), or a plain Google family name ("Bebas Neue" — the layer's current weight / italic picks the cut). A Google face that is not on the device yet is downloaded and registered before the layer changes, so the canvas and the export both draw it. The response carries the resolved id and a status (bundled / registered / downloaded / unresolved — unresolved means the system face draws).

| param | type | notes |
| --- | --- | --- |
| layerId\* | string |  |
| fontFamily\* | string |  |

## set_typewriter

Enable a character-by-character typewriter reveal on a text layer. charDelayMs sets how fast each character appears (30-80 ms = human-feeling; lower = robotic-fast). Pass charDelayMs=0 to clear.

| param | type | notes |
| --- | --- | --- |
| layerId\* | string |  |
| charDelayMs | number |  |
| startDelayMs | number |  |

## submit_template

Snapshot the currently-open project, bundle its local file:// assets into an .ectpl zip, and submit it to the ExpoCut Community. Uses snapshot mode so every layer property is preserved verbatim. The app UI requires Elite; submissions are validated and published immediately. Private media is stripped by default; set stripPrivateMedia=false only when the author explicitly intends to share source media. Returns the shared template, optional preview links, retention/expiry, and an owner record so only this device can delete the submission.

| param | type | notes |
| --- | --- | --- |
| id\* | string |  |
| name\* | string |  |
| description | string |  |
| category | string |  |
| metadata | object | Optional author + submission metadata forwarded to the backend as a JSON form field. |
| retention | string | one of: `once`, `1d`, `7d`, `21d`, `30d` — How long the Community keeps the submission. "once" deletes on first download; otherwise it auto-deletes after the interval. The service caps retention at 60 days. |
| thumbnailUri | string | Optional local file:// URI to a thumbnail image (jpg/png/webp, ≤512 KB) for the Community preview. |
| previewVideoUri | string | Optional local file:// URI for a rendered demo MP4 to show with the Community template. |
| stripPrivateMedia | boolean | Defaults true: remove video/image/audio source URIs before sharing while preserving masks, effects, keyframes and layout. Set false only for media explicitly intended to be public. |

## suggest_fixes

Turn the last compare_to_reference result into update_layer patches for the elements that failed a check and carry a layerId: position (canvas %) recentred on the reference, fontSize (text) or scale / scaleX / scaleY by the measured size ratio, and textColor set to the reference colour. One step toward the reference — apply, then compare again.

No parameters.

## track_element

Follow a textured element as it slides — a photo panning inside a frame, a card moving in, a Ken Burns drift, a camera pan — by sub-pixel registration of each sample against the previous one, steps added up (windowed phase correlation, then Lucas–Kanade; translation only, no rotation / zoom). rect (canvas %) is the area at startSec; with follow (default) the window moves with the element, so moves larger than the rect still follow; follow:false keeps the window fixed to measure content panning inside a frame. Each sample: dx / dy from the start (canvas %, and analysis px), the rect's new x / y, and peak (0–1 match strength of that step; under ~0.1 the step is not trustworthy). Feed x / y over time into fit_easing. For flat graphics with clear edges, measure_edges_over_time is simpler.

| param | type | notes |
| --- | --- | --- |
| uri | string | Local file:// URI (or absolute path) of the reference video or image on the device. |
| layerId | string | Use the media of this video/image layer of the open project instead of a uri. |
| rect\* | object | Canvas-% rectangle, top-left origin: { x, y, w, h } each 0–100. |
| follow | boolean | Move the window with the element (default true). false keeps it fixed — content panning inside a frame. |
| startSec | number | Default 0. |
| endSec | number | Default startSec + 1 s. |
| sampleFps | number | 1–60 (default: video fps, max 30). |
| analysisWidth | number | Decode width in px, 64–1440 (default 720). |

## update_layer

Merge a partial patch into the layer with the given id. Use this for tweaks like changing position, opacity, scale, fontSize, transitionIn etc. without rebuilding the layer. UNITS: startTime and duration in the patch are SECONDS (same as add_*_layer), even though get_layer and template JSON report them in milliseconds — a millisecond-looking value is rejected. A fontFamily in the patch is resolved like set_text_font (Google faces are downloaded first). Caption segment/style edits also rebuild word data and resize the timeline clip including its animation tail. rotationX / rotationY tilt the layer out of plane in degrees (0 = flat, clamped to ±75) — that is the card-in-3D-space move; plain `rotation` remains the in-plane spin. Supported on every visual layer type that can rotate at all — image, video, base video, text, shape, shape-widget, collage and Lottie — on canvas and at export. Android also supports out-of-plane tilt for transcript and lower-third. iOS captions export their in-plane rotation and scale; out-of-plane tilt for transcript and lower-third is not supported by the iOS encoder.

| param | type | notes |
| --- | --- | --- |
| id\* | string |  |
| patch\* | object |  |

## write_cdl

Serialise one or more ASC-CDL grades into an XML document (`.cdl` for one, `.ccc` for many, or `cdl-list` for ColorDecisionList). Round-trips through `parseCdlXml`. Returns `{ xml, kind }`.

| param | type | notes |
| --- | --- | --- |
| entries\* | array |  |
| kind | string | one of: `cdl`, `ccc`, `cdl-list` |
