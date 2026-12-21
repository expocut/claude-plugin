#!/usr/bin/env node
/**
 * Make the synced expocut-* skills fit the Claude plugin directory's policy.
 *
 * Run after every `node tools/sync-plugin-skills.mjs` in the ExpoCut monorepo
 * (that sync copies expocut.com/skills verbatim and would bring these back):
 *
 *   npm run prepare:directory
 *
 * What it removes, and why (directory findings on v0.4.0, 2026-12-02):
 * - voice cloning (clone_voice, saved cloned voices, My audio): the directory
 *   does not list plugins that clone a real person's voice
 * - Community template publishing (submit_template, list_my_submissions,
 *   delete_my_submission): publishes publicly with no signed-in account
 * - running or downloading validate-reel.mjs: code run after review
 * - the free-plan export limit wording (not announced yet)
 *
 * And to stay under the directory's 500 KiB text limit for non-Verified
 * organizations (finding on v0.5.1, 2026-12-05), it drops every generated
 * references/tools.md (the server sends each tool's parameters itself) and
 * moves the largest catalogs to their hosted copies on expocut.com/skills,
 * rewriting the skills' links to point there. The run fails if the plugin's
 * non-image files still exceed TEXT_BUDGET bytes.
 *
 * Every edit asserts that its source text is there (or already rewritten), so
 * a wording change on expocut.com fails loudly instead of slipping through.
 * Safe to run twice.
 */
import { readFileSync, writeFileSync, readdirSync, statSync, rmSync, existsSync } from 'node:fs';
import { dirname, join, relative } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const skills = join(root, 'plugins', 'expocut', 'skills');
const problems = [];
let edits = 0;

const abs = (rel) => (rel.startsWith('/') ? rel : join(skills, rel));
const read = (rel) => readFileSync(abs(rel), 'utf8');
const write = (rel, s) => writeFileSync(abs(rel), s);

/**
 * Replace `from` with `to` in one file; fine if already replaced. A pure
 * deletion (empty `to`) can't be checked that way; the final sweep covers it.
 */
function replace(rel, from, to) {
  if (!existsSync(abs(rel))) return; // moved to expocut.com below
  const s = read(rel);
  if (s.includes(from)) {
    write(rel, s.split(from).join(to));
    edits++;
  } else if (to && !s.includes(to)) {
    problems.push(`${rel}: text not found: ${JSON.stringify(from.slice(0, 80))}`);
  }
}

/** Remove a block from `start` up to (not including) `end`, or to EOF. */
function cut(rel, start, end) {
  const s = read(rel);
  const i = s.indexOf(start);
  if (i < 0) return; // already removed
  const j = end ? s.indexOf(end, i + start.length) : s.length;
  if (j < 0) return problems.push(`${rel}: end marker not found after ${JSON.stringify(start)}`);
  write(rel, (s.slice(0, i).replace(/\n+$/, '\n') + (end ? '\n' + s.slice(j) : '')));
  edits++;
}

/** Remove `## tool` sections from a generated references/tools.md. */
function dropTools(rel, names) {
  let s = read(rel);
  for (const name of names) {
    const re = new RegExp(`\\n## ${name}\\n[\\s\\S]*?(?=\\n## |$)`);
    if (re.test(s)) {
      s = s.replace(re, '');
      edits++;
    }
  }
  write(rel, s.replace(/\n*$/, '\n'));
}

function* walk(dir, base = skills) {
  for (const n of readdirSync(dir)) {
    const p = join(dir, n);
    if (statSync(p).isDirectory()) yield* walk(p, base);
    else if (n.endsWith('.md')) yield relative(base, p);
  }
}

// ── voice cloning ────────────────────────────────────────────────────
const CLONE_TOOLS = ['clone_voice', 'list_saved_voices', 'list_created_audio', 'add_created_audio_to_timeline'];
cut('expocut-voice-narration/SKILL.md', '## Saved cloned voices and My audio');

// ── Community publishing ─────────────────────────────────────────────
const PUBLISH_TOOLS = ['submit_template', 'list_my_submissions', 'delete_my_submission'];
const TB = 'expocut-templates-brand/SKILL.md';
replace(TB, '\\"publish / share this to the Community\\", \\"delete my upload\\", ', '');
replace(TB, 'submit_template / list_my_submissions / delete_my_submission, ', '');
replace(TB,
  "brand consistent across them, capture a finished edit as a template, and — only with explicit\nconsent — publish it. ",
  "brand consistent across them, and capture a finished edit as a template. ");
replace(TB,
  "the app; a Community upload leaves the phone and is public the moment it lands, so confirm before\ncalling it.",
  "the app.");
replace(TB, 'theming, brand text/logo, saving, sharing: this skill.', 'theming, brand text/logo, saving: this skill.');
cut(TB, '7. Share to the Community', '## Tools you will use');
for (const t of PUBLISH_TOOLS) {
  const s = read(TB);
  const row = s.split('\n').find((l) => l.startsWith(`| \`${t}\` |`));
  if (row) { write(TB, s.replace(row + '\n', '')); edits++; }
}
cut(TB, '### 4. Publish, check, retract', '## Pitfalls');
cut(TB, '- `submit_template` is irreversible', '- `category` on');
replace(TB, '\n\n- `category` on', '\n- `category` on'); // keep the Pitfalls list tight
replace(TB, '`category` on `save_project_as_template` / `submit_template` is a free string',
  '`category` on `save_project_as_template` is a free string');
replace(TB, '`delete_brand_profile` and `delete_my_submission` are destructive',
  '`delete_brand_profile` is destructive');

const RT = 'expocut-reel-templates/SKILL.md';
replace(RT,
  '- Applying the bundled template, brand profiles, `set_template_theme` palettes, Community\n  `submit_template` / `delete_my_submission` → **expocut-templates-brand**.',
  '- Applying the bundled template, brand profiles, `set_template_theme` palettes →\n  **expocut-templates-brand**.');
replace('expocut-template-import/references/formats.md',
  'Zip bundle (`template.json` + `assets/…`, produced by `submit_template`)',
  'Zip bundle (`template.json` + `assets/…`, exported by the app)');

// ── validate-reel.mjs: no running or downloading code ────────────────
replace(RT, '- [ ] Ran `node reference/validate-reel.mjs my-reel.json` — zero ERRORs.',
  '- [ ] Checked every layer against `reference/layer-capability-matrix.json` and §12 — no `breaks` combos.');
replace(RT, 'machine-readable in `reference/layer-capability-matrix.json`; enforced offline by\n`reference/validate-reel.mjs`.',
  'machine-readable in `reference/layer-capability-matrix.json`.');
{
  const s = read(RT);
  const lines = s.split('\n').filter((l) => !l.startsWith('| `reference/validate-reel.mjs` |')
    && !l.startsWith('If `reference/validate-reel.mjs` is missing'));
  const out = lines.join('\n').replace(/(\| `reference\/layer-capability-matrix\.json` \|[^\n]*\n)\n(\| `reference\/schema\.md`)/, '$1$2');
  if (out !== s) { write(RT, out); edits++; }
}
const REC = 'expocut-reel-templates/reference/recipes.md';
rmSync(join(skills, 'expocut-reel-templates/reference/validate-reel.mjs'), { force: true });
{
  // Either the synced wording or the one 0.5.4 shipped becomes the current one.
  const now = 'Check every block against `layer-capability-matrix.json` before you hand a template over.';
  const s = read(REC);
  const out = s.replace('Run `node validate-reel.mjs your-reel.json` before every publish.', now)
    .replace('Check every block against `layer-capability-matrix.json` before every publish.', now);
  if (!out.includes(now)) problems.push(`${REC}: validate-reel line not found`);
  if (out !== s) { write(REC, out); edits++; }
}
// (its `node validate-reel.mjs` step goes with the whole test loop, rewritten below)

// ── unannounced export-limit wording ─────────────────────────────────
const LIMIT = [
  [' Free allows 100 completed exports and requires email verification after 10; paid packages are unlimited. Use get_export_allowance to inspect this gate. Verification is completed in the app.',
    ' Use get_export_allowance to check whether this installation can export right now.'],
  ['Read the current export allowance without exporting or exposing the account email. Free: 100 completed exports per installation, email verification before export 11. Paid packages: unlimited. Other export checks still apply.',
    'Read whether this installation can export right now, without exporting. Other export checks still apply.'],
  ['Call get_export_allowance before export_project when checking access. Free includes 100 completed exports per installation, with email verification required after 10; paid packages have unlimited exports. The readout includes gate, remaining and emailVerified, without exposing the address. Verification is completed in the app; the export pipeline enforces the gate.',
    'Call get_export_allowance before export_project when checking access. It reports whether this installation can export right now; relay what it says to the user. Anything it asks the user to do happens in the app, and the export pipeline enforces it.'],
];

// ── no server setup, even by pointer (DP_TAG_BOUNCE again on v0.5.3,
// 2026-12-18): "paired with the server" and links that explain how to make
// the server available read as a step that adds an undeclared server.
const COMPAT = [
  ["compatibility: Works standalone as guidance; becomes hands-on when paired with the ExpoCut in-app MCP server (private/loopback network only).",
    "compatibility: Works standalone as guidance; becomes hands-on in a session where ExpoCut's MCP tools are already available."],
  ["compatibility: Works standalone as guidance for hand-authoring the JSON; becomes hands-on when paired with the ExpoCut in-app MCP server (build in the editor, then export the reel).",
    "compatibility: Works standalone as guidance for hand-authoring the JSON; becomes hands-on in a session where ExpoCut's MCP tools are already available (build in the editor, then export the reel)."],
];

for (const rel of walk(skills)) {
  if (rel.endsWith('references/tools.md')) dropTools(rel, [...CLONE_TOOLS, ...PUBLISH_TOOLS]);
  let s = read(rel);
  const before = s;
  for (const [a, b] of [...LIMIT, ...COMPAT]) s = s.split(a).join(b);
  if (s !== before) { write(rel, s); edits++; }
}

// ── README: list the tools the skills use ────────────────────────────
// The directory asks a plugin whose users host their own server to list its
// tools in the README. Built from the (already cleaned) references/tools.md.
const readmePath = join(root, 'plugins', 'expocut', 'README.md');
const toolFiles = [...walk(skills)].filter((rel) => rel.endsWith('references/tools.md'));
if (toolFiles.length) {
  const names = new Set(['ping']);
  for (const rel of toolFiles) {
    for (const m of read(rel).matchAll(/\n## ([a-z0-9_]+)\n/g)) names.add(m[1]);
  }
  const lines = [];
  let line = '';
  for (const n of [...names].sort()) {
    const item = `\`${n}\``;
    if (line && line.length + item.length + 2 > 78) { lines.push(line + ','); line = item; }
    else line = line ? `${line}, ${item}` : item;
  }
  lines.push(line + '.');
  const block = `<!-- tools:start -->\n${names.size} tools:\n\n${lines.join('\n')}\n<!-- tools:end -->`;
  const s = readFileSync(readmePath, 'utf8');
  const out = s.replace(/<!-- tools:start -->[\s\S]*?<!-- tools:end -->/, block);
  if (out === s && !s.includes(block)) problems.push('README.md: tools markers not found');
  if (out !== s) { writeFileSync(readmePath, out); edits++; }
}
replace(readmePath,
  '`expocut-*` editing skills (each with a `references/tools.md` of exact tool\nsignatures generated from the app) and a `/expocut:status` check.',
  "`expocut-*` editing skills and a `/expocut:status` check. The skills read the\napp's catalogs through its own list tools.");
replace(readmePath,
  "skills teach. Each skill's `references/tools.md` has the exact parameters.",
  "skills teach. The server sends each tool's exact parameters to Claude Code.");

// ── size: stay under the directory's 500 KiB text limit ──────────────
const HOST = 'https://expocut.com/skills';
replace('expocut-mcp/SKILL.md',
  '- The companion skills bundled with this plugin (each ships `references/tools.md`\n  with exact signatures). Open the one that matches the request:',
  '- The companion skills bundled with this plugin (the server sends each tool\'s exact\n  parameters). Open the one that matches the request:');
for (const rel of toolFiles) { rmSync(join(skills, rel)); edits++; }
const HOSTED = [
  'expocut-fx-looks/references/effects-catalog.md',
  'expocut-kinetic-captions/references/lower-thirds.md',
  'expocut-kinetic-captions/references/fonts-styles-effects.md',
  'expocut-kinetic-captions/references/text-animations.md',
  'expocut-data-widgets/references/widget-configs.md',
  'expocut-template-import/references/formats.md',
];
for (const file of HOSTED) {
  const [skill, ...rest] = file.split('/');
  const local = rest.join('/');
  const skillMd = `${skill}/SKILL.md`;
  const esc = local.replace(/[.*+?^${}()|[\]\\/]/g, '\\$&');
  const s = read(skillMd);
  const out = s.replace(new RegExp(`(?<![\\w/.-])${esc}`, 'g'), `${HOST}/${file}`);
  if (out !== s) { write(skillMd, out); edits++; }
  if (existsSync(join(skills, file))) { rmSync(join(skills, file)); edits++; }
}
replace(RT, '| `reference/examples/` | Two complete worked templates + their generator. |\n', '');
replace(RT, `| ${HOST}/expocut-reel-templates/reference/examples/README.md | Complete worked templates (hosted on expocut.com). |\n`, '');
if (existsSync(join(skills, 'expocut-reel-templates/reference/examples'))) {
  rmSync(join(skills, 'expocut-reel-templates/reference/examples'), { recursive: true });
  edits++;
}

// ── no instructions fetched from a server (DP "needs a person's approval"
// on v0.5.4, 2026-12-18): links that tell Claude to go read a hosted catalog
// or "the live tool reference" read as fetching instructions from a server.
// Point at the app's own list_* / get_* tools instead, which answer over the
// same MCP connection, and drop the expocut.com/mcp.html reference lines.
const KC = 'expocut-kinetic-captions/SKILL.md';
const TA = `${HOST}/expocut-kinetic-captions/references/text-animations.md`;
replace(KC, `(typewriter family tuning, see ${TA})`,
  '(typewriter family tuning: each list_text_animations entry lists its params)');
replace(KC, `Full grouped catalog with per-character and popular flags: ${TA}. Keep`,
  'list_text_animations returns every id with its tunable params. Keep');
replace(KC,
  `- ${TA} — all 199 animation ids grouped by type and category, per-character and popular flags, typewriter params.\n`
  + `- ${HOST}/expocut-kinetic-captions/references/lower-thirds.md — all 180 lower-third presets by category with line counts.\n`
  + `- ${HOST}/expocut-kinetic-captions/references/fonts-styles-effects.md — 44 fonts (RTL flagged), 99 text styles with their key props, 85 text effects.\n`,
  '- Catalogs come from the app: list_text_animations (ids and tunable params), list_lower_thirds, list_fonts (RTL flagged), list_text_styles (with the props each applies), list_text_effects.\n');

const DW = 'expocut-data-widgets/SKILL.md';
const WC = `${HOST}/expocut-data-widgets/references/widget-configs.md`;
replace(DW, `Read the real keys in ${WC} before guessing.`,
  'Read the real keys with get_widget_config { layerId } (it returns the merged config, defaults included) before guessing.');
replace(DW, `Full lists with defaults: ${WC}.`,
  'get_widget_config shows the full config with its defaults.');
replace(DW,
  `- ${WC} — every widget config key with its default and enum values, the ticker and bar-chart-race shapes, CSV contract.\n`,
  '- list_widgets for widget ids; get_widget_config { layerId } for every config key and its current value.\n');

const FX = 'expocut-fx-looks/SKILL.md';
const EC = `${HOST}/expocut-fx-looks/references/effects-catalog.md`;
replace(FX, `The full list with param keys is in \`${EC}\`.`,
  '`list_effects {}` returns the full list, and `get_effect_schema { id }` the param keys of one.');
replace(FX,
  `- \`${EC}\` - effect ids grouped by category with param keys, plus the 77 video effects, the popular light leaks and the border presets. It is a snapshot: \`list_effects {}\` is the live answer.\n`,
  '- `list_effects {}` and `get_effect_schema { id }` - effect ids by category and each one\'s params; `list_video_effects`, `list_light_leaks` and `list_border_presets` for the rest.\n');

const TI = 'expocut-template-import/SKILL.md';
const FM = `${HOST}/expocut-template-import/references/formats.md`;
replace(TI, `approximated feature (per-format list in \`${FM}\`). An FCPXML`, 'approximated feature. An FCPXML');
replace(TI, `What a \`.mogrt\` import can and cannot\nrecover is listed in \`${FM}\` (fonts, 3D camera, per-character animators, exact\nkeyframe timing are the known gaps; each is reported as a warning, never silently wrong).`,
  'A `.mogrt` import\'s known gaps are fonts, 3D camera,\nper-character animators and exact keyframe timing; each is reported as a warning, never silently wrong.');
replace(TI, `- \`${FM}\` — per-format matrix (what maps, what degrades, the warning texts),\n  the full 62-entry font alias table, codec and device-class tables. Read it when a warning needs\n  explaining or when the user asks "what will I lose".\n`, '');

// leftover "submit" wording from the removed Community publishing
replace(TI, 'saving or submitting templates →', 'saving templates →');
replace(TI, '(apply / save / submit / theme)', '(apply / save / theme)');
replace(TB, 'before any save, submit, theme or brand call', 'before any save, theme or brand call');

for (const rel of walk(skills)) {
  const s = read(rel);
  const out = s.split('\n').flatMap((l) => {
    if (!/^- .*https:\/\/expocut\.com\/mcp\.html/.test(l)) return [l];
    const sib = l.indexOf('Siblings:');
    return sib < 0 ? [] : ['- ' + l.slice(sib)];
  }).join('\n');
  if (out !== s) { write(rel, out); edits++; }
}

replace(readmePath, '`expocut-*` editing skills and a `/expocut:status` check. The largest reference\ncatalogs are linked from the skills and hosted on expocut.com.',
  "`expocut-*` editing skills and a `/expocut:status` check. The skills read the\napp's catalogs through its own list tools.");
replace(readmePath, 'The `expocut-*` skills are copies of https://expocut.com/skills/, refreshed',
  'The `expocut-*` skills are copies of the ExpoCut skills, refreshed');

// ── nothing sent elsewhere, nothing extra installed (same v0.5.4 finding).
// The template skill described ExpoCut's own publishing pipeline: uploading
// assets to our CDN and dropping the JSON there. Users can't do that, and it
// reads as sending their media to a server. Same for our simulator/ffmpeg test
// loop, and for a README telling the reader to add a second marketplace.
replace(RT, 'is a single JSON file (served from the CDN) that the app', 'is a single JSON file that the app');
replace(RT, '— host on the ExpoCut CDN (`https://expocut.b-cdn.net/reels/assets/<template-id>/…`) or a reliable source (Pexels previews).',
  '— use links the user already has, or stock media from `stock_search_photos` / `stock_search_videos`. Never upload the user\'s media anywhere.');
replace(RT, "re-import it through the app's picker or upload to the CDN before exporting the template.",
  "leave that slot `required:true` with no default, so each user picks their own media.");
replace(RT, "Host it on the trusted CDN and it renders. SVG graphics", 'If one does, export again once the image shows on the canvas. SVG graphics');
replace(RT, '- Ship a **`previewVideoUri`** and **`thumbnail`** — the gallery needs both.',
  '- **`previewVideoUri`** and **`thumbnail`** are optional for a template you import yourself.');
replace(RT, '(paste this before you publish)', '(run through this before you hand it over)');
replace(RT, '- [ ] Every media asset is a **public CDN/URL** — zero `file://` paths.', '- [ ] Every default media asset is an **https URL** — zero `file://` paths.');
replace(RT, '- [ ] `previewVideoUri` + `thumbnail` present.\n', '');
replace(RT, 'wire `slotRef`, host defaults on the CDN.', 'wire `slotRef`, set text and stock-media defaults.');
replace(RT, '8. **Publish** — attach `previewVideoUri` + `thumbnail`, drop the JSON on the CDN.',
  '8. **Hand over** — give the user the finished JSON; `import_template_json` opens it as a project.');
replace(RT, 'units cheat-sheet, and the sim test loop.', 'units cheat-sheet, and the test loop.');
const RS = 'expocut-reel-templates/reference/schema.md';
replace(RS, 'CDN URLs (required for the gallery)', 'https URLs (optional)');
replace(RS, 'CDN URLs only.', 'https URLs only.');
const RR = 'expocut-reel-templates/reference/recipes.md';
const SIM = '## 9. Sim test loop (what actually verifies a template)';
if (read(RR).includes(SIM)) {
  cut(RR, SIM, '## 10. Wizard behaviour');
  replace(RR, '## 10. Wizard behaviour', `## 9. Test loop (what actually verifies a template)

1. Check the JSON against \`layer-capability-matrix.json\`.
2. \`import_template_json\`, then \`preview_filmstrip\` for pacing and \`capture_export_frame\`
   for single frames rendered the way the export does.
3. \`export_project\` once. It is synchronous (about 40–60 s) and must not be wrapped in a
   retry loop: a second call while one is running fails with "another export is already in
   progress". Ask the user to watch the finished MP4; it is the ground truth.

---

## 10. Wizard behaviour`);
}
replace(readmePath, '## Install\n\n```bash\nclaude plugin marketplace add expocut/claude-plugin\nclaude plugin install expocut\n```\n\nRequirements: Claude Code 2.x, and the ExpoCut app',
  '## Requirements\n\nClaude Code 2.x, and the ExpoCut app');

// ── final sweep: nothing banned may remain ───────────────────────────
const BANNED = [
  /clone_voice|list_saved_voices|cloned voice|voice clon/i,
  /submit_template|list_my_submissions|delete_my_submission|to the Community/i,
  /node (reference\/)?validate-reel\.mjs|validate-reel\.mjs\` is missing/,
  /100 (completed )?exports|email verification|paid packages|emailVerified|Elite plan/i,
];
const pluginDir = join(root, 'plugins', 'expocut');
for (const rel of walk(pluginDir, pluginDir)) {
  const s = readFileSync(join(pluginDir, rel), 'utf8');
  // The directory refuses plugin text that adds an MCP server the plugin does
  // not declare (DP_TAG_BOUNCE); setup lives on expocut.com and the repo README.
  // v0.5.3 was refused again for pointers to setup: a link that "explains"
  // connecting, the address/token ExpoCut shows, or being "paired with" it.
  const SETUP = /claude mcp (add|remove|get)|--header|Bearer |\.mcp\.json|mcpServers|explains (how to use it with Claude Code|what to do)|makes it\s+available to Claude Code|address (and|or) token|\*\*Rotate\*\*|needing authentication|paired with the ExpoCut|Server URL/i;
  // No pointer to instructions hosted on a server (frontmatter homepage is metadata).
  const REMOTE = /^(?!\s*homepage:).*(expocut\.com\/skills\/|expocut\.com\/mcp\.html)/m;
  // No uploading or publishing the user's work, no second marketplace, no shell recipes.
  const ELSEWHERE = /upload to the CDN|on the (ExpoCut |trusted )?CDN\b(?! library)|drop the JSON|plugin marketplace add|plugin install|^ffmpeg /mi;
  for (const re of [...BANNED, SETUP, REMOTE, ELSEWHERE, /references\/tools\.md/]) {
    const m = s.match(re);
    if (m) problems.push(`${rel}: still contains ${JSON.stringify(m[0])}`);
  }
}

// Every file but images counts toward the limit (SVG included).
const TEXT_BUDGET = 480_000; // bytes; the directory's limit is 500 KiB
let textBytes = 0;
(function size(dir) {
  for (const n of readdirSync(dir)) {
    const p = join(dir, n);
    if (statSync(p).isDirectory()) size(p);
    else if (!/\.(png|jpe?g|gif|webp)$/i.test(n)) textBytes += statSync(p).size;
  }
})(pluginDir);
// The directory refuses images and fonts it can't check (finding on v0.5.2,
// 2026-12-06); the listing icon is set on the submission page instead.
(function media(dir) {
  for (const n of readdirSync(dir)) {
    const p = join(dir, n);
    if (statSync(p).isDirectory()) media(p);
    else if (/\.(png|jpe?g|gif|webp|svg|ico|ttf|otf|woff2?)$/i.test(n)) problems.push(`${relative(pluginDir, p)}: images and fonts are refused`);
  }
})(pluginDir);
if (textBytes > TEXT_BUDGET) problems.push(`plugin text is ${textBytes} bytes, over the ${TEXT_BUDGET}-byte budget`);

if (problems.length) {
  console.error(`prepare-directory: ${problems.length} problem(s)\n  ` + problems.join('\n  '));
  process.exit(1);
}
console.log(`prepare-directory: ${edits} edit(s); skills are clean; ${textBytes} bytes of text`);
