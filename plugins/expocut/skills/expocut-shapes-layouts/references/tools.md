# Tool signatures used by expocut-shapes-layouts

<!-- generated from the live MCP registry by apps/mobile/src/mcp/__tests__/skillsParity.test.ts; do not edit by hand -->

Exact names, parameters and enums of every tool this skill mentions. `*` marks a required parameter.
Time arguments named startTime / duration / *Sec are seconds; keyframe timeMs is milliseconds.

## add_brush_layer

Add a brush-stroke layer. Vector brushes (splat, ink stroke, arrow, encircle, underline, sparkle, neon one-liner, speedlines, lightning…) become shape layers riding the full shape color system; raster brushes (`brush-r-…`: fireworks, smoke, drips, grunge, chalk, snow…) and imported packs (`brush-i-…`, see import_brush_pack) become image layers with the fill baked into the stamp — solid and linear gradient fills only, no stroke/glow. `brush` is an id from list_brushes. Solid fill by default (white for raster); pass gradientColors for a gradient. For neon looks on vector brushes, add a glow afterwards via update_layer patching shapeConfig.glow.

| param | type | notes |
| --- | --- | --- |
| brush\* | string | Brush id — a bundled vector id (see list_brushes) or a raster catalog id (`brush-r-…`). |
| fillColor | string |  |
| gradientColors | array | Two or more hex stops. Sets the fill to a gradient. |
| gradientDirection | string | one of: `horizontal`, `vertical`, `diagonal`, `radial` |
| opacity | number |  |
| canvasRelativeWidth | number | % of canvas width (0–100). Set BOTH canvasRelative* for fixed-fraction sizing. |
| canvasRelativeHeight | number | % of canvas height (0–100) |
| strokeColor | string | #RRGGBB outline color |
| strokeWidth | number |  |
| rotation | number | degrees |
| fadeInMs | number |  |
| fadeOutMs | number |  |
| x | number |  |
| y | number |  |
| scale | number |  |
| startTime | number |  |
| duration | number |  |
| style | object | Partial brush style. fill: {type:"solid",color} \| {type:"gradient",colors[],direction: vertical\|horizontal\|diagonal\|radial} \| {type:"mesh",colors[4]}; softness px; glow {enabled,color,size px,strength 0-1}; shadow {enabled,color,offsetX,offsetY,blur,opacity 0-1}; outline {enabled,color,width px}. Omitted parts keep their current values. |
| preset | string | one of: `neon`, `sunset`, `aurora`, `soft`, `sticker`, `ember` — Raster brushes: start from a look (neon, sunset, aurora, soft, sticker, ember). |

## add_image_layer

Add an image layer from any local file:// URI. Useful for screenshots, logos, photos, SVG-rendered PNGs, etc. For Pexels stock photos specifically use add_stock_image_layer. The layer is fit-to-screen (full-canvas) by default; pass stretchToCanvas:false to letterbox. PLACEMENT (stretchToCanvas:false): x/y are the TOP-LEFT corner in canvas % (default 0/0); the unscaled box is the 150 pt design square = get_canvas_info.layerBaseWidthPct of the canvas width, aspect-preserving (the source is probed at add time and its natural size stored); `scale` grows it about its centre. describe_canvas returns the resolved box.

| param | type | notes |
| --- | --- | --- |
| uri\* | string |  |
| name | string |  |
| startTime | number |  |
| duration | number |  |
| x | number |  |
| y | number |  |
| scale | number |  |
| rotation | number |  |
| opacity | number |  |
| stretchToCanvas | boolean |  |

## add_layout

Add a screen-layout preset (Add Shape ▸ Layouts) — drops one rectangle shape layer per tile, sized in canvas-% so the split follows the project aspect ratio (Full Screen fills the canvas; 2/3 Screen, 4 Square and 5/10 Bars subdivide it; each tile gets a distinct fill color). Returns the created layer ids. Discover layoutId via list_layouts.

| param | type | notes |
| --- | --- | --- |
| layoutId\* | string |  |
| startTime | number | seconds |
| duration | number | seconds |

## add_shape_layer

Add a shape layer. `shape` is any built-in preset id — basic (rectangle, circle, triangle, hexagon…), arrows (arrow, chevron…), stars (star, burst, sun…), objects (heart, shield, speech_bubble, badge, ribbon, callout…), lines, rulers. Call list_shapes to discover ids. PLACEMENT: x/y are the TOP-LEFT corner of the shape box in canvas % (default 50/50, i.e. the box STARTS at the canvas centre — pass x = 50 − w/2, y = 50 − h/2 to centre it). SIZE: set BOTH canvasRelativeWidth/Height for an exact % box; otherwise the box is the 150 pt design square = get_canvas_info.layerBaseWidthPct of the canvas width (its height in % depends on the aspect). describe_canvas returns the resolved box. For gradient backgrounds: pass gradientColors=[startHex, endHex] and stretchToCanvas=true.

| param | type | notes |
| --- | --- | --- |
| shape | string | one of: `circle`, `ellipse`, `square`, `rectangle`, `rounded_rect`, `triangle`, `diamond`, `pentagon`, `hexagon`, `octagon`, `parallelogram`, `trapezoid`, `cross`, `right_triangle`, `heptagon`, `nonagon`, `decagon`, `semicircle`, `quarter_circle`, `donut`, `l_shape`, `t_shape`, `rhombus`, `kite`, `capsule`, `arrow`, `arrow_left`, `arrow_up`, `arrow_down`, `arrow_double`, `chevron`, `chevron_left`, `arrow_up_down`, `arrow_block`, `arrow_bent`, `chevron_double`, `chevron_up`, `chevron_down`, `arrow_notched`, `arrow_curved`, `star`, `star4`, `star6`, `star8`, `star3`, `star10`, `star12`, `sun`, `flower4`, `flower6`, `burst`, `heart`, `crescent`, `cloud`, `shield`, `speech_bubble`, `lightning`, `teardrop`, `leaf`, `moon`, `crown`, `infinity`, `badge`, `clover4`, `spade`, `club`, `hexagram`, `octagram`, `speech_bubble_round`, `thought_bubble`, `callout`, `gear`, `frame`, `ribbon`, `egg`, `flag`, `cross_rounded`, `puzzle`, `arrow_circle`, `line`, `line_diagonal`, `bracket_left`, `bracket_right`, `brace_left`, `brace_right`, `line_wavy`, `line_zigzag`, `line_double`, `angle`, `ruler_horizontal`, `ruler_vertical` |
| fillColor | string |  |
| gradientColors | array | Two or more hex stops. Sets the fill to a gradient. |
| gradientDirection | string | one of: `horizontal`, `vertical`, `diagonal`, `radial` |
| opacity | number |  |
| stretchToCanvas | boolean |  |
| canvasRelativeWidth | number | % of canvas width (0–100). Set BOTH canvasRelative* for fixed-fraction sizing. |
| canvasRelativeHeight | number | % of canvas height (0–100) |
| strokeColor | string | #RRGGBB outline color |
| strokeWidth | number |  |
| cornerRadius | number |  |
| rotation | number | degrees |
| fadeInMs | number |  |
| fadeOutMs | number |  |
| x | number | Top-left x percent 0..100 (default 50) |
| y | number | Top-left y percent 0..100 (default 50) |
| scale | number | Scales the box about its centre |
| startTime | number |  |
| duration | number |  |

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

## add_svg_layer

Add a vector (SVG) layer from raw <svg> markup — the crisp, scale-independent way to drop in a logo or icon (use your OWN artwork). The markup is sanitized (scripts / remote refs / event handlers stripped, 256 KB cap) before it is stored. Renders in the editor canvas + capture_canvas and rasterizes for native export. Preserves aspect by default; pass stretchToCanvas:true to fill the canvas. PLACEMENT: x/y are the TOP-LEFT corner in canvas % (default 0/0); the unscaled box is the 150 pt design square = get_canvas_info.layerBaseWidthPct of the canvas width; `scale` grows it about its centre. describe_canvas returns the resolved box.

| param | type | notes |
| --- | --- | --- |
| svgContent\* | string | Raw <svg>…</svg> markup. |
| name | string |  |
| startTime | number | seconds |
| duration | number | seconds; default 5 |
| x | number | Top-left x percent 0..100 |
| y | number | Top-left y percent 0..100 |
| scale | number |  |
| rotation | number | degrees |
| opacity | number | 0..1 |
| stretchToCanvas | boolean | Fill the canvas (default false → preserve aspect) |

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

## describe_canvas

Describe — as structured TEXT, no image — exactly what is composited at a given frame. Returns, for the requested time (default = current playhead): every VISIBLE layer sorted top-most first, each with its resolved bounding box in canvas % (x/y/w/h, top-left anchored; approx=true when the size is estimated), paint order (lower trackIndex paints on top), opacity and type; plus how many layers are hidden, scheduled outside this frame, or non-visual (audio never paints and is never listed). This is the cheap, mount-free companion to capture_canvas — use it to reason about layout, overlap and z-order without spending an image. timeSec scrubs the described frame only.

| param | type | notes |
| --- | --- | --- |
| timeSec | number |  |

## get_canvas_info

Return the canvas/preview context in one cheap call (no image, editor need not be mounted): aspectRatio + numeric aspect, pixel width/height (from the stored resolution, else the 1080p preset — resolutionAssumed=true), the editor canvas size in points, layerBaseWidthPct / layerBaseHeightPct (how big an unsized layer lands, as % of the canvas), fps, format, quality, total duration (ms + sec), estimated frame count, layer/track counts, current playhead, isPlaying and the selected layer id. Use this to understand the frame size, the default layer size and the timeline length before placing layers or capturing.

No parameters.

## get_layer

Return the full Layer object (every field) for a given id. Use this to diff state, then `update_layer` to patch.

| param | type | notes |
| --- | --- | --- |
| layerId\* | string |  |

## list_border_presets

List the built-in border presets (the Border panel preset row: Polaroid, Film Strip, Neon Pink, Rainbow, Cyan Breathe, …): id + name. Apply with set_layer_border({presetId}). (Distinct from border_list_presets, which lists your own custom-registered presets.)

No parameters.

## list_brushes

List all brush strokes added as layers. Two kinds: `vector` strokes (arrows, circles/frames, underline/highlight, sparkle, neon one-liners, comic FX, energy FX, splatter, ink, marker, paint, dry brush, spray, scribble) that ride the shape color system, and `raster` stamps (fireworks, smoke, drips, grunge, chalk, snow, texture, nature — ids `brush-r-…`) that become image layers with the fill baked in, plus the user's imported Photoshop packs (category `custom`, ids `brush-i-…`, see import_brush_pack). Returns id, display name, category, kind and aspect (width/height). Pass the id to add_brush_layer as `brush`. Optionally filter by category. Catalog entries need network access the first time.

| param | type | notes |
| --- | --- | --- |
| category | string | one of: `arrows`, `circles`, `underline`, `sparkle`, `neon`, `comic`, `energy`, `splatter`, `ink`, `marker`, `paint`, `drybrush`, `spray`, `scribble`, `fireworks`, `smoke`, `drips`, `grunge`, `chalk`, `snow`, `texture`, `nature`, `ornament`, `corner`, `custom` |

## list_layers

List all layers in the active project. Returns a compact summary per layer.

No parameters.

## list_layouts

List the screen-layout presets (the Add Shape ▸ Layouts tab): Full Screen, Half Screen, 2 / 3 Screen, 4 Square, 5 / 10 Bars, 5 / 10 B&W Bars. Each is a compound preset that add_layout turns into rectangle shape layers tiling the canvas. Returns id + name.

No parameters.

## list_mesh_gradients

List the Mesh fill gradient presets by category (lamp, sunset, ocean, aurora, galaxy, neon, pastel, …): id + name + category. Pass an id to set_shape_fill({style:"mesh", meshPresetId}).

| param | type | notes |
| --- | --- | --- |
| category | string |  |

## list_shape_styles

List the one-tap shape style presets (the Shape Style "Pick a look" row): id + name. Apply with set_shape_style.

No parameters.

## list_shape_textures

List the Pattern fill textures (gold, marble, holographic, …): id + name. Pass an id to set_shape_fill({style:"texture", textureId}).

No parameters.

## list_shapes

List all built-in shape presets the editor can render (basic, arrows, stars, objects, lines, rulers — e.g. circle, arrow, star, burst, badge, ribbon, speech_bubble, callout). Returns id, display name, and category. Pass the id to add_shape_layer as `shape`. Optionally filter by category.

| param | type | notes |
| --- | --- | --- |
| category | string | one of: `basic`, `arrows`, `stars`, `objects`, `lines`, `rulers` |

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

## set_export_settings

Update the active project export settings (aspectRatio, resolution, quality, format, fps). Only the fields you pass are changed; the rest are preserved.

| param | type | notes |
| --- | --- | --- |
| aspectRatio | string | e.g. "9:16", "16:9", "1:1" |
| resolution | string | e.g. "1080x1920" |
| quality | string |  |
| format | string |  |
| fps | number |  |

## set_layer_blend_mode

Composite blend mode for this layer. One of: normal, multiply, screen, overlay, darken, lighten, color-dodge, color-burn, hard-light, soft-light, difference, exclusion, add, subtract.

| param | type | notes |
| --- | --- | --- |
| layerId\* | string |  |
| mode\* | string | one of: `normal`, `multiply`, `screen`, `overlay`, `darken`, `lighten`, `color-dodge`, `color-burn`, `hard-light`, `soft-light`, `difference`, `exclusion`, `add`, `subtract` |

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

## set_layer_fade

Set per-layer fade-in and/or fade-out (milliseconds). Works on every layer type. For video/audio it ducks the alpha + volume envelope; for text/shape it cross-fades the rendered alpha. Pass 0 to clear.

| param | type | notes |
| --- | --- | --- |
| layerId\* | string |  |
| fadeInMs | number |  |
| fadeOutMs | number |  |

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

## set_shape

Change the silhouette of an existing shape layer (the "Change" button) — e.g. swap a 5-Point Star for a hexagon. `shape` is any id from list_shapes. Keeps the current fill / outline / glow.

| param | type | notes |
| --- | --- | --- |
| layerId\* | string |  |
| shape\* | string |  |

## set_shape_canvas_relative_size

Size a shape layer as a fraction of the canvas (widthPct + heightPct in 0..100). Use for bottom-strip bars and any shape that must keep a fixed canvas fraction at any canvas size.

| param | type | notes |
| --- | --- | --- |
| layerId\* | string |  |
| widthPct | number |  |
| heightPct | number |  |

## set_shape_fill

Set the fill of an existing shape layer (the Fill tab). style maps to the UI tiles: "solid" = Color (needs color), "transparent" = Empty, "gradient" = Blend (needs gradientColors[2+] + gradientDirection), "texture" = Pattern (needs textureId from list_shape_textures), "mesh" = Mesh (needs meshPresetId from list_mesh_gradients), "image" = Photo / "video" = Movie (needs mediaUri + optional mediaFit). Switching style clears the other fill sources. opacity 0..1 sets the shape opacity.

| param | type | notes |
| --- | --- | --- |
| layerId\* | string |  |
| style\* | string | one of: `solid`, `transparent`, `gradient`, `texture`, `mesh`, `image`, `video` |
| color | string | #RRGGBB (style="solid"). |
| gradientColors | array | 2+ stops (style="gradient"). |
| gradientDirection | string | one of: `horizontal`, `vertical`, `diagonal`, `radial` |
| textureId | string | Pattern id from list_shape_textures (style="texture"). |
| meshPresetId | string | Mesh id from list_mesh_gradients (style="mesh"). |
| mediaUri | string | Local file:// (style="image"/"video"). |
| mediaFit | string | one of: `cover`, `contain`, `fill`, `none` |
| opacity | number | 0..1 |

## set_shape_glow

Same surface as set_layer_border_glow but for shape layers — writes to shapeConfig.glow instead of border.glow. Target layer must be type="shape" (created via add_shape_layer).

| param | type | notes |
| --- | --- | --- |
| layerId\* | string |  |
| enabled | boolean |  |
| mode | string | one of: `static`, `pulse`, `rainbow`, `chase`, `breathe`, `gradient` |
| color | string |  |
| radius | number |  |
| intensity | number |  |
| speed | number |  |
| colorStops | array |  |
| borderSpeedMultiplier | number |  |
| layers | number | one of: `1`, `2`, `3` |
| placement | string | one of: `outer`, `inner`, `both` — Where the halo sits relative to the shape (Glow ▸ Placement). |

## set_shape_outline

Set the outline (stroke) of an existing shape layer (the Outline tab): color, width (px = Outline Thickness), align (inside / center / outside = Position), opacity (0..1, the shape opacity). Pass width:0 to remove the outline. Only the fields you pass change.

| param | type | notes |
| --- | --- | --- |
| layerId\* | string |  |
| color | string | #RRGGBB |
| width | number | px (Outline Thickness) |
| align | string | one of: `inside`, `center`, `outside` |
| opacity | number | 0..1 |

## set_shape_style

Apply a one-tap shape style preset (the "Pick a look" row — e.g. "clean", "neon-pink", "rainbow", "ghost"). The preset rewrites fill + outline + glow together. Discover ids with list_shape_styles.

| param | type | notes |
| --- | --- | --- |
| layerId\* | string |  |
| styleId\* | string |  |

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
