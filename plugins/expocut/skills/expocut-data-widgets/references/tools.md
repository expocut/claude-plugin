# Tool signatures used by expocut-data-widgets

<!-- generated from the live MCP registry by apps/mobile/src/mcp/__tests__/skillsParity.test.ts; do not edit by hand -->

Exact names, parameters and enums of every tool this skill mentions. `*` marks a required parameter.
Time arguments named startTime / duration / *Sec are seconds; keyframe timeMs is milliseconds.

## add_audio_layer

Add an audio layer from any local file:// URI (music, SFX, recordings). For TTS narration specifically use tts_add_audio_layer which generates the WAV first. duration is required (the audio file's length is not auto-detected here). The audio lands on a new row at the bottom of the timeline, below every picture layer.

| param | type | notes |
| --- | --- | --- |
| uri\* | string |  |
| name | string |  |
| mediaOffsetSec | number |  |
| startTime | number |  |
| duration\* | number |  |
| volume | number |  |

## add_device_mockup

Add a clean-room device-frame overlay (phone / tablet / browser) with a TRANSPARENT screen — the "phone mockup" for showcase / "works on any screen" shots. Place a video or image layer BEHIND it (higher trackIndex) at the returned screen rect so it shows through. Generated as an SVG and rendered + exported via the SVG layer pipeline — no native work. Sized as a % of the canvas (aspect-correct from the open project).

| param | type | notes |
| --- | --- | --- |
| device | string | one of: `phone`, `tablet`, `browser` — phone \| tablet \| browser. Default phone. |
| color | string | Frame body colour #RRGGBB. Default #1A1A1F. |
| widthFrac | number | Painted frame width as % of canvas width (default 32). |
| x | number | Top-left x percent 0..100 (default centres horizontally). |
| y | number | Top-left y percent 0..100 (default centres vertically). |
| name | string |  |
| startTime | number | seconds |
| duration | number | seconds; default 5 |
| opacity | number | 0..1 |
| rotation | number | degrees |

## add_html_layer

Add an "html" layer that loads a remote URL or raw HTML/JS and renders it LIVE in the editor canvas in a sandboxed browser view (an embed, a live dashboard, a CodePen-style snippet). The page has no bridge back into the app and URL mode is https-only. viewportMode (phone/tablet/desktop, default phone) forces the page's CSS viewport width, same as a browser device toolbar — a responsive site renders its mobile vs. desktop layout accordingly, in both the live canvas and the export. MP4 export records the page frame by frame on the same virtual clock as the canvas, so scripted interactions (set_html_interactions) and the page's own animations play in the video. Page audio is silent: Web Audio runs on that clock (AudioContext always running, sources end on time, analysers read silence) and media play() never stalls the page. With a music layer whose beats were detected (detect_beats), the page gets window.__expocut.beats (ms from the layer start), __expocut.bpm and an "expocut:beat" event at every beat. html layers are excluded from the CDN template-submission pipeline. PLACEMENT: x/y are the TOP-LEFT corner in canvas % (default 0/0); the unscaled box is the 150 pt design square = get_canvas_info.layerBaseWidthPct of the canvas width. Use set_html_source to change the source or viewportMode afterwards — never update_layer/update_widget_config. Frame it in a device with set_html_mockup and move a 3D camera with set_html_camera. transparent: true clears the page's own html/body background so layers below show through wherever the page paints nothing (canvas and MP4 alpha; for a page without a device frame). session: true loads the page with the app's saved web session — cookies and site storage — so a site the user signed in to in the app (HTML Studio → Sign in) shows signed in, also after an app restart; the user must do the signing in, an agent cannot. Off (default): no site storage.

| param | type | notes |
| --- | --- | --- |
| sourceType\* | string | one of: `url`, `inline` |
| url | string | https: URL. Required when sourceType is "url". |
| html | string | Raw HTML document/fragment. Required when sourceType is "inline". Max 512 KB. |
| name | string |  |
| startTime | number | seconds |
| duration | number | seconds; default 5 |
| x | number | Top-left x percent 0..100 |
| y | number | Top-left y percent 0..100 |
| scale | number |  |
| rotation | number | degrees |
| opacity | number | 0..1 |
| viewportMode | string | one of: `phone`, `tablet`, `desktop` — default phone |
| transparent | boolean | default false |
| session | boolean | default false |

## add_lottie_layer

Add a Lottie animation layer (motion graphics, stickers, icons). Pass either uri (a file:// path, an http(s) URL, or the Lottie JSON text itself) or presetId (bundled animation: pulse-circle, spinning-star, bouncing-heart, pulsing-star, fade-ring, spinning-ring, pulse-glow, rotating-rings, pulsing-circles, floating-stars, slide-line, pulse-dot, corner-star, expand-ring, flash-star, spin-rings, zoom-burst, sparkle-burst, floating-dots). The JSON is read and stored inline, which is what the renderer plays. PLACEMENT: x/y is the TOP-LEFT corner in canvas % (default 50/50); the animation paints in the 150 pt design square (get_canvas_info.layerBaseWidthPct of the canvas width). Use playbackSpeed to speed up / slow down (1.0 default) and loop=true to repeat for the full layer duration.

| param | type | notes |
| --- | --- | --- |
| uri | string |  |
| presetId | string |  |
| startTime | number |  |
| duration | number |  |
| x | number |  |
| y | number |  |
| scale | number |  |
| rotation | number |  |
| opacity | number |  |
| playbackSpeed | number |  |
| loop | boolean |  |

## add_lower_third_layer

Add a lower-third title card layer (broadcast-style name + role overlay). Use list_lower_thirds for preset ids. Pass lines[] to override the default placeholder text. PLACEMENT: x/y is the TOP-LEFT corner in canvas % (default 50/75, i.e. the card starts at the horizontal centre, in the lower quarter); the card is CONTENT-SIZED (describe_canvas reports the default square as approx) and most presets animate in and out within the layer duration.

| param | type | notes |
| --- | --- | --- |
| presetId\* | string |  |
| lines | array |  |
| startTime | number |  |
| duration | number |  |
| x | number |  |
| y | number |  |

## add_shape_widget

Add a shape-widget layer: rows of shapes (1–8 per row) with an animation mode. Omit rows for the default 3-row layout. Each row: {shape, count, fillColor}. animation one of: none, scroll-up, scroll-down, scroll-left, scroll-right, continue, parallel, juggling, swapping, zoom-in, zoom-shapes. PLACEMENT: x/y is the TOP-LEFT of a SQUARE box (the 150 pt design square = get_canvas_info.layerBaseWidthPct of the canvas width); the rows are centred vertically inside it, so a single row paints in the middle of that square, not at y. startTime/duration in seconds.

| param | type | notes |
| --- | --- | --- |
| rows | array |  |
| gap | number | spacing fraction between cells/rows (0–0.4) |
| animation | string | one of: `none`, `scroll-up`, `scroll-down`, `scroll-left`, `scroll-right`, `continue`, `parallel`, `juggling`, `swapping`, `zoom-in`, `zoom-shapes` |
| animationSpeed | number | speed multiplier (0.25–4) |
| backgroundColor | string \| null |  |
| x | number |  |
| y | number |  |
| scale | number |  |
| rotation | number |  |
| opacity | number |  |
| startTime | number |  |
| duration | number |  |

## add_text_layer

Add a text layer. Defaults to fullWidth=true + textAlign="center" so the text auto-fits the canvas regardless of aspect ratio (9:16, 16:9, 1:1) — perfect for title cards. x/y are the TOP-LEFT corner of the text LAYER BOX in canvas % (fullWidth pins x=0). Every layer box is at least 60 × 40 pt with its content centred, so a block shorter than 40 pt (a small one-line label) draws lower than y — by (40 − block) / 2 pt, about 7 % of a 16:9 canvas — and an intrinsic-width run narrower than 60 pt is centred sideways the same way. The response reports this as blockTopPct / minBoxOffsetPct; subtract the offset from y to land a label exactly. Use verticalAnchor="top|center|bottom" instead of computing y: it places the block top at 12 %, the glyph centre at 50 %, or the block bottom at 88 % on any aspect, with that offset already taken out. startTime/duration are seconds. Use transitionIn/Out (e.g. "fade", "scale") for entrance/exit animations.

| param | type | notes |
| --- | --- | --- |
| text\* | string |  |
| fontSize | number |  |
| fontFamily | string |  |
| fontWeight | string | e.g. "400", "700", "bold" |
| fontItalic | boolean |  |
| textColor | string | #RRGGBB |
| textAlign | string | one of: `left`, `center`, `right`, `justify` |
| fullWidth | boolean | Default true. Layer spans full canvas width; textAlign places the glyphs. |
| noWrap | boolean | Keep the text on ONE line however wide it is (it may run past the canvas edge). For a scrolling title: noWrap:true, then set_text_animation loopId "loop-scroll" with loopParams {distancePct, direction:"left"\|"right"} (distancePct is % of canvas width travelled per loop). Implies fullWidth:false unless you pass fullWidth yourself. |
| verticalAnchor | string | one of: `top`, `center`, `bottom` — Convenience for y. Use this OR y, not both. |
| x | number | Top-left x percent 0..100. Ignored when fullWidth=true. |
| y | number | Top-left y percent 0..100. |
| scale | number |  |
| rotation | number | degrees |
| opacity | number | 0..1 |
| letterSpacing | number | pt tracking; 2–3 for luxe caps labels |
| textTransform | string | one of: `none`, `uppercase`, `lowercase`, `capitalize` |
| lineHeight | number | multiplier, e.g. 1.2 |
| startTime | number | seconds |
| duration | number | seconds |
| fadeInMs | number |  |
| fadeOutMs | number |  |
| transitionIn | string |  |
| transitionOut | string |  |
| transitionInDuration | number | seconds |
| transitionOutDuration | number | seconds |
| textShadowColor | string |  |
| textShadowBlur | number |  |
| textStrokeColor | string |  |
| textStrokeWidth | number |  |
| textAutoFit | object | Shrink-to-fit. Resolver picks the largest fontSize ≤ maxSize that fits the text within maxLines lines, never below minSize. |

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

## add_widget_layer

Add a widget layer (clock, scoreboard, poll, qr-code, weather, caption, confetti, …). Use list_widgets to discover valid widgetId values. config is a partial — fields you omit are filled by the widget's default factory. PLACEMENT: x/y is the TOP-LEFT corner in canvas % (default 50/50). Widgets are CONTENT-SIZED: the painted box hugs the widget (a clock pill is wider and much shorter than the default square that describe_canvas reports as approx). Exceptions: bar-chart-race (90 × 50, at 5/25), roadmap (90 × 30, at 5/35), chart (90 × 36, at 5/32), flowchart (90 × 40, at 5/30), codeblock (90 × 30, at 5/35) and spectrum (90 × 20, at 5/62) fill a canvas-% box (canvasRelativeWidth/Height); resize them with update_layer. startTime/duration in seconds.

| param | type | notes |
| --- | --- | --- |
| widgetId\* | string | one of: news-ticker, live-clock, countdown, stopwatch, scoreboard, poll, stat-bar, quote-card, breaking-banner, news-alert, follower-counter, like-burst, comment-bubble, qr-code, weather-card, caption-box, confetti, fire-meter, roadmap (timeline of milestones — set them with roadmap_set_events), chart (line/area/pie/donut — set its data with chart_set_data), flowchart (boxes + arrows that draw on in order — set them with flowchart_set_graph), codeblock (highlighted code that types itself out — set it with codeblock_set_source), fxkit (short animated overlays: config.kind one of messages\|comment\|follow\|stamp\|checklist\|brackets\|scribble\|headline\|timeline\|glass\|uninstall\|dots\|swipe\|grid\|fan\|keyword\|counter\|step\|chips\|quote\|countdown\|prompt\|toggles\|receipt\|led\|spotlight\|sticker\|cursor\|quiz\|callout\|comic\|speedlines\|gauge\|ransom\|tape\|wheel\|scratch\|lineReveal\|splitTitle\|depthTitle\|outlineTitle\|flashCut\|marquee\|newspaper\|reelIntro\|ratioMorph\|viewfinder\|hairline\|filmRails\|guides\|burnIn\|curtain\|photoStrip\|burnedEdges\|cueMarks\|frameRoll\|leader\|shutter\|vhsOsd\|standby\|slate\|chapter\|trueStory\|intertitle\|advisory\|comingSoon\|laurels\|clockSpin\|ticket\|screenplay\|telegram\|storyboard\|credits\|cornerCredits\|creditPairs\|route\|caseFile\|redaction\|coords, config.text (lists one item per line), config.title, config.accent #RRGGBB, config.images (up to 8 picture URIs by slot — grid tiles around you in reading order, fan phones left to right; '' leaves a slot empty), config.labels (fan: a view count per phone), config.params (per-kind settings — see get_widget_config / FX_KIT_PARAMS: e.g. theme, speed, gap, angle, thickness), config.preset (a one-tap look, quote: corporate\|executive\|editorial\|review\|leader\|press\|wedding\|birthday\|graduation\|speaker\|awards\|neon\|sticky\|typewriter\|pop\|frosted\|dream\|christmas\|newyear\|valentine\|eid\|diwali\|halloween\|spring\|autumn); each kind picks its own box, place and length — for brackets / scribble put the box over the face), spectrum (bars that move with a song — config.sourceLayerId picks the audio or video layer, default the first audio layer; spans that clip unless startTime / duration are given; the audio is analysed before the call answers). character (a rigged 2D character animated by keyframes — config.characterId one of person:ava\|person:leo\|person:sana\|person:kai\|person:maya\|person:omar\|person:zoe\|mascot:reely\|mascot:clip\|mascot:chroma\|mascot:pip\|mascot:iris\|mascot:snip\|mascot:kiko\|mascot:wave\|mascot:cap\|mascot:stak\|mascot:strip\|mascot:trix\|mascot:rocket\|mascot:mor\|mascot:marko\|mascot:octo\|mascot:cheet\|mascot:parry\|mascot:alpha\|mascot:voxel\|mascot:masq\|mascot:bolt\|mascot:peel\|mascot:tick\|mascot:cam; config.keyframes [{durationMs, actions [{action, speed, strength, loop}] (several layer by body region, e.g. walk + wave) with action one of none\|breathe\|idle\|talk\|wave\|point\|thumbs-up\|clap\|think\|shrug\|nod\|shake-head\|walk\|run\|jump\|sit\|fall\|dance-bounce\|dance-sway\|dance-disco\|celebrate, expression one of neutral\|happy\|sad\|angry\|surprised\|wink\|sleepy\|love, talk {line — what it says —, useVoice}, eyes {mode camera\|direction\|wander\|follow, x, y −1…1}, pose {head, lean, armL, foreL, armR, foreR, legL, shinL, legR, shinR (degrees), y}, place {x, y} — feet as 0–1 of the box; a different place makes the character travel there —, transition {style smooth\|snap\|ease-in\|ease-out\|bounce, durationMs, gait auto\|walk\|run\|hop\|glide} — into this keyframe, bubble {kind none\|speech\|thought\|shout\|whisper\|narration — a comic balloon; thought keeps the mouth still —, text — "" shows the talk line —, side auto\|left\|right, reveal pop\|words, fill, ink, size 0.6–1.8}}] played back to back, config.frameKeys [{t, joints, spreadMs}] pin a pose at one frame, config.voice {audioLayerId — a voice / audio layer —, transcriptLayerId — a captions layer —, sensitivity, smoothing}, config.gaze {headFollow, followLayerId}, config.look (people: skin, hair, top, bottom, shoes, hairStyle, outfit, beard), config.accessories {glasses, hat, hatColor, headphones}, config.style {size, outlineWidth, outlineColor, shadow, glow, glowColor, squash, hue}, config.flip; full width × 40 at 0/45, as long as its keyframes). For broadcast-style title cards use add_lower_third_layer instead. |
| config | object |  |
| x | number |  |
| y | number |  |
| scale | number |  |
| rotation | number |  |
| opacity | number |  |
| startTime | number |  |
| duration | number |  |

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

## chart_set_data

Replace the data of a chart widget layer. Pass EITHER `data: { categories, series: [{ label, color?, values }] }` (one value per category; null leaves a gap) OR `csv`: a table whose first row is a blank cell then the categories and each next row a series label, an optional #RRGGBB colour and its values — or two columns "label,value" per row for a single series (the natural pie input). Up to 60 categories and 12 series; labels up to 40 characters. A pie or donut shows the categories of a single series, else each series' last value. Returns how long the chart takes to draw. Type, look and timing are set with update_widget_config.

| param | type | notes |
| --- | --- | --- |
| layerId\* | string |  |
| data | object |  |
| csv | string |  |

## codeblock_set_source

Set a code block layer's code (up to 4000 characters, 80 lines; tabs become 4 spaces), its language (javascript, typescript, python, swift, kotlin, json, bash, plain — drives the highlighting; omitted keeps the current one), the file name in its window bar (title; "" removes it) and the lines drawn on a highlight band (highlightLines: 1-based numbers or "2, 4-6"; omitted keeps those still inside the code). The code types itself out (or appears line by line) as set with update_widget_config reveal. Returns the line count and how long the reveal takes.

| param | type | notes |
| --- | --- | --- |
| layerId\* | string |  |
| code\* | string |  |
| language | string | one of: `javascript`, `typescript`, `python`, `swift`, `kotlin`, `json`, `bash`, `plain` |
| title | string |  |
| highlightLines | any |  |

## describe_canvas

Describe — as structured TEXT, no image — exactly what is composited at a given frame. Returns, for the requested time (default = current playhead): every VISIBLE layer sorted top-most first, each with its resolved bounding box in canvas % (x/y/w/h, top-left anchored; approx=true when the size is estimated), paint order (lower trackIndex paints on top), opacity and type; plus how many layers are hidden, scheduled outside this frame, or non-visual (audio never paints and is never listed). This is the cheap, mount-free companion to capture_canvas — use it to reason about layout, overlap and z-order without spending an image. timeSec scrubs the described frame only.

| param | type | notes |
| --- | --- | --- |
| timeSec | number |  |

## detect_beats

Detect the beat grid of an audio or video layer's sound and store it on the layer — the same as the Beats button: the beats show as ticks on the clip in the timeline. html layers that overlap the music get the grid too: their page can read window.__expocut.beats (beat times in ms from the html layer's start), __expocut.bpm and __expocut.beatIndex(), and receives an "expocut:beat" event on window at every beat — on the canvas and in the export alike. With bpm the grid is laid evenly from downbeatOffsetSec instead of detected. Returns the tempo, the beat count, the first beats (timeline seconds) and the html layers now carrying the grid.

| param | type | notes |
| --- | --- | --- |
| layerId\* | string | Audio or video layer to analyse. |
| bpm | number | Explicit tempo (20–400) instead of detection. |
| downbeatOffsetSec | number | Seconds into the clip of the first beat. |

## flowchart_set_graph

Replace the nodes and arrows of a flowchart widget layer; it lays itself out. Pass EITHER `text` — one arrow per line, "([Idea]) -> [Build] -> {Works?}", then "{Works?} -> ((Ship)) : yes" (shapes [rect] (round) ([pill]) {diamond} ((circle)); -> solid, --> dashed, <-> both ends, --- no head; " : label" names a single-arrow line; a node alone on a line is allowed) — OR `nodes: [{id?, label, shape?, color?}]` plus `edges: [{from, to, label?, style? solid|dashed, arrow? end|both|none}]` where from/to are node ids or labels. Up to 30 nodes and 60 arrows; node labels up to 40 characters, arrow labels up to 24, colours #RRGGBB. Arrows pointing back to an earlier node route round the outside. Returns the node ids and when each node appears (seconds from the layer start). Title, direction, order, theme and timing are set with update_widget_config.

| param | type | notes |
| --- | --- | --- |
| layerId\* | string |  |
| text | string |  |
| nodes | array |  |
| edges | array |  |

## get_canvas_info

Return the canvas/preview context in one cheap call (no image, editor need not be mounted): aspectRatio + numeric aspect, pixel width/height (from the stored resolution, else the 1080p preset — resolutionAssumed=true), the editor canvas size in points, layerBaseWidthPct / layerBaseHeightPct (how big an unsized layer lands, as % of the canvas), fps, format, quality, total duration (ms + sec), estimated frame count, layer/track counts, current playhead, isPlaying and the selected layer id. Use this to understand the frame size, the default layer size and the timeline length before placing layers or capturing.

No parameters.

## get_layer

Return the full Layer object (every field) for a given id. Use this to diff state, then `update_layer` to patch.

| param | type | notes |
| --- | --- | --- |
| layerId\* | string |  |

## get_widget_config

Read the current widget config for a layer. Returns { field, config } where field is the layer's *Config key.

| param | type | notes |
| --- | --- | --- |
| layerId\* | string |  |

## list_layers

List all layers in the active project. Returns a compact summary per layer.

No parameters.

## list_widgets

List all widget types the editor can render (clock, scoreboard, poll, qr-code, weather, …). Returns the widget id, display name, category, and the layer.type string used internally.

No parameters.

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

## roadmap_set_events

Replace all milestones on a roadmap (timeline) widget layer. Pass EITHER `events: [{label, title, subtitle?, color?}]` OR `csv` with one "label,title,subtitle,color" row per milestone (a header row is skipped). 1–30 milestones; label up to 24 characters (usually a year or date), title up to 80, subtitle up to 120, color as #RRGGBB. Returns when each milestone appears (seconds from the layer start) so other layers can be timed to it. Layout, theme and timing are set with update_widget_config.

| param | type | notes |
| --- | --- | --- |
| layerId\* | string |  |
| events | array |  |
| csv | string |  |

## set_html_camera

Frame an html layer (usually one with a device mockup) in 3D and move the camera — HTML Studio's Camera tab. recipe sets an angle, lens and move that work together: showcase | launch | hero | pop | tabletop | cinematic. Or set them yourself (omitted = unchanged): angle (flat | hero-left | hero-right | tilt-back | isometric | top-down) or pose {rotationX, rotationY, rotation} degrees (tilt back / turn / spin, ±75 out of plane); lens wide | normal | tele (wide = most depth, tele = flattest); the move — intro: none | reveal | rise | drop-in | spin | flip | whip | pull-back | dolly; loop: still | float | swing | orbit | breathe | slow-turn | push-in | tilt-up; exit: none | tilt-away | drop-out | spin-out | push-through. The pose is written to the layer's rotationX / rotationY / rotation and the move is baked into keyframes on transform.rotationX / rotationY / scaleX / scaleY over the layer window (replacing any there), so the canvas and the MP4 play it identically.

| param | type | notes |
| --- | --- | --- |
| layerId\* | string |  |
| recipe | string | one of: `showcase`, `launch`, `hero`, `pop`, `tabletop`, `cinematic` |
| angle | string | one of: `flat`, `hero-left`, `hero-right`, `tilt-back`, `isometric`, `top-down` |
| pose | object |  |
| lens | string | one of: `wide`, `normal`, `tele` |
| intro | string | one of: `none`, `reveal`, `rise`, `drop-in`, `spin`, `flip`, `whip`, `pull-back`, `dolly` |
| loop | string | one of: `still`, `float`, `swing`, `orbit`, `breathe`, `slow-turn`, `push-in`, `tilt-up` |
| exit | string | one of: `none`, `tilt-away`, `drop-out`, `spin-out`, `push-through` |

## set_html_interactions

Script what happens on an html layer's page over time — like a Maestro flow or Cypress test, played back on the canvas and recorded into the MP4. REPLACES the whole script. steps run in order; each waits `wait` seconds (default 0.5) after the previous step finishes. Step types: {type:"tap", target} · {type:"type", target, text, charsPerSec?=12, clearFirst?=true, submit?=false} · {type:"scroll", to:{kind:"by",dy}|{kind:"y",y}|{kind:"target",target}, duration? s, easing?:"easeInOut"|"easeOut"|"linear"} · {type:"swipe", target, dx, dy, duration? s, release?:"flick"|"hold"} (carousels/sliders) · {type:"hover", target} · {type:"key", key:"Enter"|"Tab"|"Escape"|"ArrowDown"|"ArrowUp"} · {type:"script", code} (JS run once inside the page). target: {kind:"text", text, index?} (the element showing that text — button, link, field placeholder — like Maestro tapOn / Cypress contains; exact match beats partial; index = nth visible match, 0-based) | {kind:"point", x, y} (CSS px in the emulated viewport at that moment) | {kind:"selector", selector}. pointer: auto (touch dot on phone/tablet, cursor on desktop) | touch | cursor | none. Steps past the layer end are clamped. Returns per-step validation errors.

| param | type | notes |
| --- | --- | --- |
| layerId\* | string |  |
| steps\* | array | Ordered steps; see the tool description. [] clears the script. |
| pointer | string | one of: `auto`, `none`, `touch`, `cursor` |

## set_html_mockup

Put an html layer's page inside a generic device mockup and light it — HTML Studio's Device and Light tabs. PATCHES the current mockup (omitted fields keep their value). frame: none | phone-punch | phone | tablet | laptop | monitor | browser ("none" = just the page, no cover; choosing a device also sets the matching viewportMode: phones → phone, tablet → tablet, laptop / monitor / browser → desktop). finish: midnight | silver | natural | blue | clay-light | clay-dark. shadow: none | soft | float. depth (default true): the device thickness shows as it turns (set_html_camera). glare: glass reflection that slides with the angle. browserTheme: light | dark (browser frame). glow: the screen light on what is behind the device — {mode:"off"} | {mode:"color", color:"#rrggbb"} | {mode:"auto"} (samples the page's own colours once; needs the page to load) with intensity / size 0..1. sweep: none | once | loop (a band of light across the glass). rim: "#rrggbb" edge light, or null to remove. All of it renders the same on the canvas and in the MP4.

| param | type | notes |
| --- | --- | --- |
| layerId\* | string |  |
| frame | string | one of: `none`, `phone-punch`, `phone`, `tablet`, `laptop`, `monitor`, `browser` |
| finish | string | one of: `midnight`, `silver`, `natural`, `blue`, `clay-light`, `clay-dark` |
| shadow | string | one of: `none`, `soft`, `float` |
| depth | boolean |  |
| glare | boolean |  |
| browserTheme | string | one of: `light`, `dark` |
| glow | object |  |
| sweep | string | one of: `none`, `once`, `loop` |
| rim | string \| null | #rrggbb or null |

## set_layer_fit_mode

Set how a media layer fits inside its bounding box: contain | cover | fill | scale-down | none. Per CLAUDE.md §13, this also keeps the legacy `stretchToCanvas` boolean in lockstep (fill ↔ true, others ↔ false).

| param | type | notes |
| --- | --- | --- |
| layerId\* | string |  |
| fitMode\* | string | one of: `contain`, `cover`, `fill`, `scale-down`, `none` |

## undo_to_checkpoint

Jump directly to a specific checkpoint by id.

| param | type | notes |
| --- | --- | --- |
| id\* | string |  |

## update_layer

Merge a partial patch into the layer with the given id. Use this for tweaks like changing position, opacity, scale, fontSize, transitionIn etc. without rebuilding the layer. UNITS: startTime and duration in the patch are SECONDS (same as add_*_layer), even though get_layer and template JSON report them in milliseconds — a millisecond-looking value is rejected. A fontFamily in the patch is resolved like set_text_font (Google faces are downloaded first). Caption segment/style edits also rebuild word data and resize the timeline clip including its animation tail. rotationX / rotationY tilt the layer out of plane in degrees (0 = flat, clamped to ±75) — that is the card-in-3D-space move; plain `rotation` remains the in-plane spin. Supported on every visual layer type that can rotate at all — image, video, base video, text, shape, shape-widget, collage and Lottie — on canvas and at export. Android also supports out-of-plane tilt for transcript and lower-third. iOS captions export their in-plane rotation and scale; out-of-plane tilt for transcript and lower-third is not supported by the iOS encoder.

| param | type | notes |
| --- | --- | --- |
| id\* | string |  |
| patch\* | object |  |

## update_widget_config

Merge a partial config patch into a widget layer's *Config field. Routes by layer.type: clock → clockConfig, scoreboard → scoreboardConfig, poll → pollConfig, statbar → statBarConfig, quote → quoteConfig, banner → bannerConfig, newsalert → newsAlertConfig, follower → followerConfig, likeburst → likeBurstConfig, comment → commentConfig, qrcode → qrCodeConfig, weather → weatherConfig, caption → captionConfig, confetti → confettiConfig, firemeter → fireMeterConfig, ticker → tickerConfig, lowerthird → lowerThirdConfig, collage → collageConfig, shape → shapeConfig, roadmap → roadmapConfig (layout line|zigzag|vertical|scenes, reveal pop|slide|fade, dot circle|ring|diamond, theme midnight|paper|neon|keynote — a theme also sets its colours — colors, stepMs, fitToDuration, showProgress; milestones via roadmap_set_events), chart → chartConfig (kind line|area|pie|donut, title, valueFormat {prefix, suffix, decimals, compact}, showAxes, showGrid, showLegend, showValues, smooth, fitToDuration, durationMs, staggerMs, theme — a theme also sets its colours — colors; data via chart_set_data), flowchart → flowchartConfig (title, layout auto-lr|auto-tb|manual — manual places each box at positions {nodeId: {x, y}}, its centre as 0–1 of the chart area, a box without one staying where manualBase auto-lr|auto-tb puts it; the arrows route between the boxes —, order flow|list, stepMs, fitToDuration, theme midnight|paper|neon|keynote — a theme also sets its colours — colors; nodes and arrows via flowchart_set_graph), spectrum → spectrumConfig (sourceLayerId — an audio layer or a video with sound —, style bars|mirror|ring|wave|dots, bandCount 8–48, smoothing 0–1, gain 0.5–2, caps, glow, theme midnight|paper|neon|keynote — a theme also sets its colours — colors), codeblock → codeBlockConfig (title, showWindowBar, lineNumbers, reveal {mode type|line|none, fitToDuration, speedMs}, theme night|day|neon|terminal — a theme also sets its colours — colors {…, tokens {keyword, string, comment, number, type, function, property, punctuation, plain}}; the code, language and highlighted lines via codeblock_set_source), fxkit → fxKitConfig (kind, text — lists one item per line —, title, accent #RRGGBB, images — up to 8 picture URIs by slot for grid / fan, labels — a view count per fan phone, params — per-kind settings such as theme, speed, gap, angle, thickness, direction; preset — a one-tap look that replaces the style settings and accent (quote: corporate, executive, wedding, christmas, eid, diwali…; tweak with params in a later call); a new kind keeps the layer box, so move / resize it with update_layer). character → characterConfig (characterId, keyframes, frameKeys, voice, gaze, look, accessories, style, flip — the same fields add_widget_layer documents; nested objects merge, lists such as keyframes replace whole). Use get_widget_config to inspect the current shape before patching.

| param | type | notes |
| --- | --- | --- |
| layerId\* | string |  |
| config\* | object |  |
