# Bramhand Katha – Character + FX Sheets

Design, craft and background follow the felt cut-out style. Animation and the 3D look follow the kathputli-cinema style.

| Sheet | File |
|---|---|
| Master style (v3) | `sheet.png` |
| Shri Vishnu + Garud + Sheshnag | `sheet-vishnu.png` |
| Mahadev + Vasuki + Nandi | `sheet-mahadev.png` |
| Brahma Dev + Hans + Kamal | `sheet-brahma.png` |
| Devi (Durga, Lakshmi, Saraswati, Parvati, Kali, Ganga) + Simha + Ullu | `sheet-devi.png` |
| Asura Lok (Daitya, Rakshas, Dashanan, Mahish, Rakshasi, Mayavi) | `sheet-asura.png` |
| Brahmand Kit (creatures, planets, places, universal recipe) | `sheet-jiv-jantu.png` |

## Code
- `lib.css`, `lib.js`: felt filters, the face library (eyes, mouths, tilak, hair, crowns) and `head()`.
- `kit.js`:
  - extra eyes and mouths (`EYEX`, `MOUTHX`)
  - held items (`ITEM`)
  - jointed `arm()` and `fig2()` puppet
  - creatures (`JIV`) and world props (`PROP`)
  - `buildSheet(cfg)`, which builds a sheet in the same 11-card format.

## New character in 3 steps
1. Copy any `sheet-*.html`.
2. Change the head config: skin, eyes, mouth, tilak, back/front/crown.
3. Change the items, vahan and scene, then render (Playwright, 2400px wide, wait for `window.DONE`).

## Video format (approved: dark 3D diorama + leather kathputli)
- Reference film: `video/out/samudra-manthan-v3-30s.mp4`. Its source is `video/samudra-manthan-v3.html` + `video/samudra-manthan-v3.cues.json`.
- Engine: `video/engine.js`: camera layers, night world, Vasuki body and hood, 3D mountain and helix, figures, captions, `film()`.
- New story: copy `video/story-template.html` + `video/story-template.cues.json`, then run:
  `cd video && ./build.sh <story>.html <story>.cues.json out/<story>-30s.mp4 30`
- Sound: `video/audio_kit.py` (cue types are listed in its docstring).
- Claude Code skill: `.claude/skills/bramhand-katha-video/` (the sheets are copied into its `sheets/`; refresh them with `python3 brahmand-skill/sync_skill_sheets.py`). Just ask "<story> ki video banao".
- Older drafts: `samudra-manthan.html` (v1, rejected look) and `samudra-manthan-v2.html` (v2). Keep them as history only.
