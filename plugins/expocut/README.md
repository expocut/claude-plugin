# ExpoCut plugin for Claude Code

Teaches Claude Code to edit videos with [ExpoCut](https://expocut.com), the
mobile video editor with an MCP server built in. The plugin ships 18
`expocut-*` editing skills and a `/expocut:status` check. The largest reference
catalogs are linked from the skills and hosted on expocut.com. The plugin
contains only Markdown and JSON.

## Install

```bash
claude plugin marketplace add expocut/claude-plugin
claude plugin install expocut
```

Requirements: Claude Code 2.x, and the ExpoCut app on a phone or tablet on
the same Wi-Fi as this computer.

## Before you start

These skills drive the MCP server built into the ExpoCut app; the plugin does
not connect to it or set it up. Turn it on in ExpoCut under **Settings → AI
Agent (MCP Server)**; https://expocut.com/mcp.html explains how to use it with
Claude Code. Then run `/expocut:status`, and try "list my ExpoCut projects" or
"make a 15-second 9:16 reel from my last project".

**Upgrading from 0.2.x–0.4.x:** the plugin no longer sets up the connection or
ships `/expocut:connect` and `/expocut:disconnect`.

## Troubleshooting

- **`/expocut:status` says ExpoCut doesn't answer**: the phone is asleep,
  ExpoCut is in the background, or the phone and this computer are on
  different networks. Guest Wi-Fi and "AP isolation" block phone-to-computer
  traffic. The address ExpoCut shows can also change after the phone
  reconnects to Wi-Fi.
- **iPhone shows the server as running but nothing connects**: Local Network
  permission was denied. Enable ExpoCut under Settings → Privacy & Security →
  Local Network.

## Tools the skills use

ExpoCut's server has more tools than this list; these are the ones the bundled
skills teach. The server sends each tool's exact parameters to Claude Code.

<!-- tools:start -->
298 tools:

`add_audio_layer`, `add_brush_layer`, `add_caption_layer_from_audio`,
`add_clip_sequence`, `add_device_mockup`, `add_generative_bg_layer`,
`add_html_layer`, `add_image_layer`, `add_layout`, `add_light_leak_overlay`,
`add_light_region`, `add_lottie_layer`, `add_lower_third_layer`,
`add_procedural_filter_layer`, `add_shape_layer`, `add_shape_widget`,
`add_stock_image_layer`, `add_stock_video_layer`, `add_svg_layer`,
`add_text_layer`, `add_three_layer`, `add_video_layer`, `add_widget_layer`,
`analyze_pixels`, `apply_brand_profile_to_project`, `apply_face_blur`,
`apply_global_color_grade`, `apply_liquify`, `apply_portrait_blur`,
`apply_reel`, `apply_subject_blur`, `apply_template`, `audit_font_coverage`,
`auto_duck`, `auto_remove_silence`, `bake_cdl_to_cube`, `beat_cut_from_drums`,
`border_delete_preset`, `border_list_presets`, `border_register_preset`,
`build_loudness_plan`, `camera_move`, `capture_canvas`, `capture_export_frame`,
`capture_project_base_frame`, `chart_set_data`, `clean_audio`,
`clear_junction_transition`, `clear_layer_fade_mask`,
`clear_layer_shader_filters`, `clear_layer_transition`, `clear_light_regions`,
`clear_motion_path`, `clear_resize_review`, `clear_shader_source`,
`clear_text_media_fill`, `clear_text_path`, `clear_text_style_runs`,
`clear_time_remap`, `clear_track_matte`, `codeblock_set_source`,
`compare_timing`, `compare_to_reference`, `compose_single_frame`,
`create_brand_profile`, `create_mask_animation`, `create_project`,
`default_device_class`, `delete_brand_profile`, `delete_project`,
`describe_canvas`, `detect_beats`, `detect_format`, `detect_shots`,
`detect_text`, `duplicate_project`, `export_project`,
`export_template_to_fcpxml`, `export_template_to_lottie`, `face_blur_status`,
`fit_easing`, `flowchart_set_graph`, `fx_compose_from_template`,
`fx_delete_custom`, `fx_dry_run`, `fx_list_custom`, `fx_register_spec`,
`gain_to_loudness_target`, `get_active_project`, `get_authoring_capabilities`,
`get_brand_profile`, `get_canvas_info`, `get_effect_schema`,
`get_export_allowance`, `get_layer`, `get_layer_schema`, `get_project`,
`get_render_status`, `get_resize_review_queue`, `get_selection`,
`get_widget_config`, `import_foreign_file`, `import_from_file_system`,
`import_template_json`, `isolate_voice`, `keyframe_add`,
`keyframe_add_discrete`, `keyframe_clear`, `keyframe_list`,
`keyframe_remove_at`, `keyframe_set_animation`, `keyframe_set_interp`,
`keyframe_snapshot_at`, `liquify_status`, `list_audio_effects`,
`list_audio_transitions`, `list_border_presets`, `list_brand_profiles`,
`list_brushes`, `list_caption_styles`, `list_checkpoints`, `list_effects`,
`list_font_aliases`, `list_fonts`, `list_junctions`,
`list_keyframe_properties`, `list_layers`, `list_layouts`, `list_light_leaks`,
`list_light_regions`, `list_loudness_targets`, `list_lower_thirds`,
`list_mesh_gradients`, `list_motion_path_presets`, `list_projects`,
`list_reels`, `list_shaders`, `list_shape_styles`, `list_shape_textures`,
`list_shapes`, `list_templates`, `list_text_animations`, `list_text_effects`,
`list_text_styles`, `list_tracks`, `list_transitions`, `list_video_effects`,
`list_widgets`, `long_video_to_short`, `lut_delete_custom`, `lut_list_custom`,
`lut_register_custom`, `mask_delete_custom`, `mask_list_custom`,
`mask_register_shape`, `match_font`, `measure_background`,
`measure_edges_over_time`, `measure_loudness`, `measure_regions`,
`measure_shape`, `measure_text_reveal`, `migrate_template`, `mute_video_audio`,
`open_project`, `parse_cube_lut`, `ping`, `playback_status`,
`portrait_blur_download_model`, `portrait_blur_status`, `prebake_layers`,
`preview_filmstrip`, `probe_reference_video`, `query_codec_support`,
`reference_contact_sheet`, `reference_frame`, `refine_to_reference`,
`relink_video_audio`, `remove_layer`, `remove_layer_shader_filter`,
`remove_liquify`, `remove_portrait_blur`, `remove_subject_blur`,
`remove_vocals`, `rename_project`, `render_composited_frame`, `render_still`,
`reorder_layer`, `reorder_track`, `resolve_codec_fallback`,
`resolve_font_fallback`, `roadmap_set_events`, `save_history_checkpoint`,
`save_project`, `save_project_as_template`, `seek_seconds`, `select_layer`,
`separate_audio`, `set_aspect_lock`, `set_audio_reactive`, `set_blur_fill`,
`set_camera`, `set_export_settings`, `set_html_camera`,
`set_html_interactions`, `set_html_mockup`, `set_junction_transition`,
`set_layer_alpha_mode`, `set_layer_alpha_packing`, `set_layer_anchor`,
`set_layer_audio_effects`, `set_layer_audio_offset`,
`set_layer_audio_transitions`, `set_layer_background_remover`,
`set_layer_blend_mode`, `set_layer_border`, `set_layer_border_glow`,
`set_layer_cdl`, `set_layer_chroma_key`, `set_layer_color_adjust`,
`set_layer_crop`, `set_layer_effect`, `set_layer_fade`, `set_layer_fade_mask`,
`set_layer_filter`, `set_layer_fit_mode`, `set_layer_is_adjustment`,
`set_layer_is_null`, `set_layer_lut`, `set_layer_mask`,
`set_layer_motion_path`, `set_layer_overlay_color`, `set_layer_parent`,
`set_layer_scale_xy`, `set_layer_shader_filter`, `set_layer_shatter_fx`,
`set_layer_shutter_angle`, `set_layer_speed`, `set_layer_transition`,
`set_layer_video_effects`, `set_layer_visibility`,
`set_layer_volume_keyframes`, `set_shader_source`, `set_shape`,
`set_shape_canvas_relative_size`, `set_shape_fill`, `set_shape_glow`,
`set_shape_morph`, `set_shape_outline`, `set_shape_style`, `set_stem_mix`,
`set_stretch_pan`, `set_template_theme`, `set_text_animation`,
`set_text_animation_range`, `set_text_effect`, `set_text_font`,
`set_text_font_features`, `set_text_font_variations`, `set_text_media_fill`,
`set_text_path`, `set_text_shade`, `set_text_style`, `set_text_style_runs`,
`set_text_wrap_box`, `set_text_writing_direction`, `set_three_explode`,
`set_time_remap`, `set_track_matte`, `set_track_mute`, `set_track_visibility`,
`set_track_volume`, `set_typewriter`, `set_working_color_space`, `split_layer`,
`stock_curated_photos`, `stock_popular_videos`, `stock_search_photos`,
`stock_search_videos`, `subject_blur_download_model`, `subject_blur_status`,
`suggest_fixes`, `swap_music`, `swap_reel_theme`, `track_element`,
`transcribe_audio`, `trim_layer`, `tts_add_audio_layer`, `tts_list_voices`,
`tts_validate_script`, `undo_to_checkpoint`, `unlink_video_audio`,
`update_brand_profile`, `update_layer`, `update_text`, `update_widget_config`,
`verify_export_parity`, `write_cdl`.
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
