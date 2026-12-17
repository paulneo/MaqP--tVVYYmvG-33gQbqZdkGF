Objective: write batch 13 (3/day for Wed 2026-12-16 through Sat 2026-12-19; 12 posts) from PDF manuals on the user's download sites, topics chosen by search demand and built on data only the manuals have; covers made by the parent in the user's Chrome with Gemini (Nano Banana Pro), uploaded, PNGs deleted, pushed per day. Today's 3 go first.
Branch: main (direct deploys, repo convention). Delivery: commit per day once that day's covers are uploaded. Checks: js-yaml validation, link scan, SVG render, `pnpm build`, live 200 checks.

## Specs

- S1: User noticed the gap (last post 10/12): "oshe nos olvidamos de publicar como vamos". Parent proposed: "¿Armamos un lote nuevo desde hoy (16/12), con 3 posts al día como antes y temas con búsquedas reales y datos que solo nosotros tengamos?" User: "si podrias entrar tu a mi navegador y crear las imagenes con nano banan pro?  publicarlas y la spusheas luego que descargas las eliminas que dices". 11/12–15/12 are not backfilled.
- S2: Standing rule (2026-12-07): "siempre revisa que los temas que escribamos sean importante muy buscados y sacar informacion que solo nosotros tengamos vaya". Each topic needs demand evidence (Google autocomplete; GA unavailable this session) and each post at least 5 manual-specific data points named in the text (scratchpad lote13/brief.md).
- S3: Same conventions as batches 3–12 (scratchpad lote13/brief.md): frontmatter, one SVG diagram, FAQ, sources, internal links, neutral LATAM Spanish, worked numbers and a diagnosis table where the topic allows.
- S4: Covers: the parent generates them in the user's Chrome with Gemini "Nano Banana Pro", downloads them, converts to 1600x900 webp q70, uploads to Cloudinary, deletes the downloaded PNGs after the 200 checks, commits and pushes per day.

## Tasks

- T1 S2,S3 delegated W1 — CKP crankshaft position sensor (ma948 + ma1441 + ma1174 + ma1090, 16/12, inyeccion-electronica) — done
- T2 S2,S3 delegated W2 — ignition coil (ma1882 + ma1906 + ma1935 + ma1100, 16/12, electricidad-automotriz) — done
- T3 S2,S3 delegated W3 — bulldozer parts and functions (mp1553 + mp1329 + mp2238, 16/12, maquinaria) — done
- T4 S2,S3 delegated W4 — MAF sensor (ma950 + ma126, 17/12, inyeccion-electronica) — done
- T5 S2,S3 delegated W5 — check engine light and OBD2 codes (ma1223 + ma1644 + ma1173 + ma1712, 17/12, inyeccion-electronica) — done
- T6 S2,S3 delegated W6 — automatic transmission failures and ATF (ma1245 + ma1070, 17/12, transmision) — done
- T7 S2,S3 delegated W7 — ECT coolant temperature sensor (ma951 + ma4091, 18/12, inyeccion-electronica) — done
- T8 S2,S3 delegated W8 — how to read a tire size (ma1755 + ma1567, 18/12, neumaticos) — done
- T9 S2,S3 delegated W9 — low engine oil pressure (mp1017 + mp1119 + mp2453, 18/12, motores) — done
- T10 S2,S3 delegated W10 — engine compression test (ma697 + ma706 + ma728, 19/12, motores) — done
- T11 S2,S3 delegated W11 — hydraulic excavator maintenance intervals (mp1386 + mp2045 + mp1023, 19/12, maquinaria) — done
- T12 S2,S3 delegated W12 — cutting edges and end bits for dozers and graders (mp948 + mp2860, 19/12, maquinaria) — done
- T13 S4 inline — SVG render check, build, Gemini covers, upload, commit, push per day — done

Route evidence: independent posts with disjoint files, ~2,500 words each, launched together (Writer trigger a).

## Log

- L1 (2026-12-16) User: "oshe nos olvidamos de publicar como vamos". main was in sync with origin; last post dated 10/12; 11/12–16/12 empty.
- L2 (2026-12-16) User: "si podrias entrar tu a mi navegador y crear las imagenes con nano banan pro?  publicarlas y la spusheas luego que descargas las eliminas que dices".
- L3 Scratch tooling (dl2.sh, cld-upload.sh, brief.md, all.txt 4,452 URLs) restored from the batch-12 transcript into scratchpad/lote13. GA MCP token expired (invalid_grant), so demand comes from Google autocomplete (hl=es, gl=mx) only; lists in scratchpad lote13/ac.txt. All 12 main queries return full suggestion lists (10) except "como leer la medida de una llanta" (5; "medidas de llantas" 10) and "cuchillas para bulldozer" (2; "cuchilla motoniveladora" 10).
- L4 Dropped as already covered by existing posts: hydraulic cylinders (2 posts), idle valve ISCV (3), undercarriage wear (1), OTR tires (1). Dropped for missing manuals: concrete mix design 210, CMP sensor. Failed downloads: ma1777, ma1780 (videos), mp117, mp239, mp389, mp778, mp797 (no file link); replaced by mp1386, mp2045, mp948.
- L5 All 12 writers done (YAML valid, SVGs rendered by writers, 7–17 manual data points each). Source errors flagged in posts: ma1755 load index 77, mp2238 remaining-hours arithmetic, mp1119 pump clearance sign, ma951 °F label, ma1906 kΩ typo; mp1017 has no pressure values, mp948 has no spec tables, ma1245 lacks the ATF change pages (posts say so).
- L6 Covers: 12 images made in Gemini (Imágenes, 16:9, 2720x1530 JPEG; the UI shows no model name, so "Nano Banana Pro" is not visible in the UI), converted to 1600x900 webp q70 (82–230 KB), uploaded to Cloudinary, all 200; source JPEGs moved out of Downloads and trashed after upload. Gemini tip: pick 16:9 in the aspect menu without pressing Escape afterwards.
- L7 Seam check: 3 posts per date 16–19/12, titles 62–76 chars, no internal or related link to a missing or later-dated post, all /herramientas/ targets exist; `pnpm build` exit 0 with all 12 files present (6 pages rendered for 16–17/12; 18–19/12 publish on their daily rebuilds). Commits: dd881e3 (16/12), ecfa8c6 (17/12), then 18/12 and 19/12.
