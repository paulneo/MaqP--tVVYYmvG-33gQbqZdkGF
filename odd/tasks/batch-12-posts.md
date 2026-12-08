Objective: write batch 12 (3/day for Mon 2026-12-07 through Thu 2026-12-10; 12 posts) from PDF manuals on the user's download sites, with topics chosen by search demand and built on data only the manuals have; then cover prompts, upload and publish. Today's 3 go first.
Branch: main (direct deploys, repo convention). Delivery: commit per day once that day's covers are uploaded. Checks: js-yaml validation, link scan, SVG render, `pnpm build`, live 200 checks.

## Specs

- S1: User noticed the gap (last post 05/12): "oshe nos falto publicar jejej". Parent proposed: "Tanda 12, del 07 al 10/12: 12 posts, 3 por día. Hoy primero: escribo los 3 de hoy, te paso sus prompts de portada y los publico en cuanto tenga las imágenes, así hoy sale algo. El 06 no lo relleno." User: "si dale porfa".
- S2: User: "siempre revisa que los temas que escribamos sean importante muy buscados y sacar informacion que solo nosotros tengamos vaya". Each topic needs demand evidence (GA organic landing pages, Google autocomplete) and each post at least 5 manual-specific data points named in the text (scratchpad lote12/brief.md).
- S3: Same conventions as batches 3–11 (scratchpad lote12/brief.md): frontmatter, one SVG diagram, FAQ, sources, internal links, neutral LATAM Spanish, worked numbers and a diagnosis table where the topic allows.
- S4: After writing, give the user the cover-image prompts (one prompt per ChatGPT message; avoid wording that ChatGPT refuses), then upload covers (1600x900 webp q70) to Cloudinary, trash the PNGs after 200 checks, commit and push.

## Tasks

- T1 S2,S3 delegated W1 — brake fluid DOT 3/4/5.1 (ma1813 + ma1939 + ma569 + ma1508, 07/12, frenos) — done
- T2 S2,S3 delegated W2 — TPS sensor (ma1115 + ma1119, 07/12, inyeccion-electronica) — done
- T3 S2,S3 delegated W3 — engine thermostat (ma1802 + ma1255 + ma256 + ma538 + ma229, 07/12, motores) — done
- T4 S2,S3 delegated W4 — MAP sensor (ma952, 08/12, inyeccion-electronica) — done
- T5 S2,S3 delegated W5 — corrugated rebar sizes and weights (mp2077, 08/12, construccion) — done
- T6 S2,S3 delegated W6 — dump truck capacity m³/t (mp1229 + mp2349 + mp1331 + mp2886x, 08/12, camiones) — done
- T7 S2,S3 delegated W7 — 15W-40 engine oil (mp2663, 09/12, lubricacion) — done
- T8 S2,S3 delegated W8 — how to use a multimeter in the car (ma1666 + ma1031 + ma699 + mp2320, 09/12, electricidad-automotriz) — done
- T9 S2,S3 delegated W9 — earthwork volume calculation (mp2572 + mp1738, 09/12, maquinaria) — done
- T10 S2,S3 delegated W10 — topographic survey and leveling (mp188, 10/12, construccion) — done
- T11 S2,S3 delegated W11 — hidrovac brake booster (mp2479, 10/12, frenos) — done
- T12 S2,S3 delegated W12 — Ohm's law with automotive examples (mp3002 + mp6787, 10/12, electricidad-automotriz) — done
- T13 S4 inline — SVG render check, build, cover prompts, upload, commit, push — done

Route evidence: independent posts with disjoint files, ~2,500 words each, launched together per day group (Writer trigger a).

## Log

- L1 (2026-12-07) User: "oshe nos falto publicar jejej" — no posts dated 06/12 or 07/12 (last batch ended 05/12).
- L2 (2026-12-07) User: "si dale porfa, pero siempre revisa que los temas que escribamos sean importante muy buscados y sacar informacion que solo nosotros tengamos vaya".
- L3 Scratchpad had been cleared; dl2.sh and cld-upload.sh restored from the session transcripts into scratchpad/lote12. all.txt rebuilt from post sitemaps (4,452 URLs). GA organic landing pages, 60 days: frenos post 138 sessions (top), consumo-combustible 117, rendimiento-excavadora 88, tipos-de-suelo 71, electricidad 55, volumen-tanque 50, losa/cemento 35–37, hidráulica 30–32, API/SAE 31, motor de arranque 31 (778 s), sensores 17. Google autocomplete (hl=es, gl=mx) returns full suggestion lists for "liquido de frenos" (dot 4, dot 3), "sensor tps", "termostato del motor" (diesel, donde va). No existing post covers brake fluid, TPS or the thermostat specifically.
- L4 08–10/12 topics picked by three filters: Google autocomplete demand (full lists for "sensor map", "varilla corrugada"/"acero de refuerzo fy=4200", "capacidad de volquetes en m3", "aceite 15w40 para que motor es", "como usar un multimetro en una bateria de carro", "calculo de volumen movimiento de tierras", "levantamiento topografico"/"nivelacion topografica", "hidrovac de freno fallas", "ley de ohm"); GA clusters that already rank (frenos, sensores, electricidad, construction, calculators); and a downloadable manual with specific data. Dropped: CKP sensor (no manual), concrete mix design (no manual), multimeter-only mp752 (no download id), steel cables (weaker demand). Calculators to link: kilos-de-acero-por-varilla, numero-de-volquetes-por-excavadora, esponjamiento-de-suelos.
- L5 W5: mp2077 has no rebar weight table or lap rules; weights from ASTM A615 nominal masses (d²/162), labelled in the post. kilos-de-acero-por-varilla calculator only accepts 6–32 mm metric sizes (no inch bars) — possible future improvement.
- L6 Today's 3 (W1 brake fluid, W2 TPS, W3 thermostat) done; W7 15W-40 done. Each cites 7–10 manual data points (e.g. Atos thermostat 82/95 °C, 8.5 mm; Volvo D12 bolt bulletin; ATE boiling points; Volvo VDS interval tables) and flags source errors.
- L7 W10: mp188 is an excerpt (book pp.1–60); its leveling chapter is missing, so the leveling example/tolerance use general criteria (FGCS 12 mm·√K), labelled in the post. 15 planimetry data points from mp188 used.
- L8 All 12 writers done (YAML valid, SVGs rendered by writers). Parent seam check: 3 posts per date 07–10/12, titles 60–72 chars, no internal link to a missing or later-dated post, all /herramientas/ targets exist; `pnpm build` exit 0, today's 3 pages in dist. KaTeX unicodeTextInMathMode warnings come from older posts (no `$` in batch-12 files). Waiting on the user's covers for 07/12.
- L9 (2026-12-07) User sent 6 covers (07/12 and 08/12 posts): webp 1600x900 q70 (52–136 KB), uploaded, all 200, PNGs trashed. Committed 07/12 and 08/12. Remaining: 6 covers for 09–10/12.
- L10 (2026-12-07) User sent the 6 covers for 09–10/12: webp 1600x900 q70 (56–188 KB), uploaded, all 200, PNGs trashed. Committed 09/12 and 10/12. Batch 12 complete: 12 posts for 07–10/12.
