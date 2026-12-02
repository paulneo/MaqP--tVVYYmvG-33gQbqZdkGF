Objective: write batch 11 (3/day for Thu 2026-12-03 through Sat 2026-12-05; 9 posts) from PDF manuals on the user's download sites, with topics steered by the GA analysis of 2026-12-01; then cover prompts, upload and publish.
Branch: main (direct deploys, repo convention). Delivery: commit per day once that day's covers are uploaded (future-dated posts can ship early only with their covers). Checks: js-yaml validation, link scan, SVG render, `pnpm build`, live 200 checks.

## Specs

- S1: Parent proposed: "Tanda del 3 al 5 de diciembre, con los temas que mejor funcionan: sistemas del auto y el camión (dirección, alternador, embrague) y maquinaria con cálculos. Le pondría menos minería, que todavía no muestra visitas. Cada post enlaza a una calculadora cuando tenga sentido." User: "dale dale".
- S2: Same conventions as batches 3–9 (scratchpad lote11/brief.md): frontmatter, one SVG diagram, FAQ, sources, internal links, neutral LATAM Spanish, worked numbers and a diagnosis table where the topic allows.
- S3: After writing, give the user the cover-image prompts (one prompt per ChatGPT message; avoid wording that ChatGPT refuses), then upload covers (1600x900 webp q70) to Cloudinary, trash the PNGs after 200 checks, commit and push.
- S4: Wikimedia Commons photo per post is optional, judged case by case (standing user rule, 2026-11-23).

## Tasks

- T1 S1,S2 delegated W1 — manual gearbox (ma1033 + ma1050, 03/12, transmisiones) — done
- T2 S1,S2 delegated W2 — engine brake and retarders (ma567 + mp2261, 03/12, frenos) — done
- T3 S1,S2 delegated W3 — heavy machinery production calculations (mp2495, 03/12, maquinaria) — done
- T4 S1,S2 delegated W4 — CV joints (ma1137 + ma821, 04/12, transmisiones) — done
- T5 S1,S2 delegated W5 — electric power steering (ma992 + ma1571, 04/12, direccion) — done
- T6 S1,S2 delegated W6 — machinery owning and operating cost (mp2498, 04/12, maquinaria) — done
- T7 S1,S2 delegated W7 — engine timing system belt/chain (ma1273 + ma1553, 05/12, motores) — done
- T8 S1,S2 delegated W8 — engine lubrication system (ma1722 + ma1274 + ma1021, 05/12, motores) — done
- T9 S1,S2 delegated W9 — EGR valve (ma1538, 05/12, motores) — done
- T10 S3 inline — SVG render check, build, cover prompts, upload, commit, push — done (b575dcc, dbd1ad3, this commit)

Route evidence: nine independent posts with disjoint files, ~2,500 words each, launched together (Writer trigger a).

## Log

- L1 (2026-12-01) User: "dale dale" (approving the batch for 03–05/12 proposed after the GA analysis).
- L2 Source sites' Box static links now return 404; PDFs downloaded through the pages' Google Drive id (scratchpad dl2.sh: Box first, Drive fallback). all.txt rebuilt from both sitemaps (5,028 URLs). Topic gaps checked against src/content/posts: arbol-transmision (724 words, 2024) exists, so W4 covers CV joints and links to it; sistemas-lubricacion is Caterpillar machinery, so W8 covers car/truck engine lubrication. mp308 and ma50 have no download id.
- L3 All 9 writers done (YAML and links valid; worked examples checked against the site calculators in W3/W6). Parent fixes: EPS category maquinaria-pesada → mecanica-automotriz (the brief pointed at a heavy-machinery steering post); W3 title cut to 71 chars (schema max 80; build failed). W7 chose mecanica-automotriz itself. SVG renders checked by writers (W1, W4, W7, W8) and parent (W2, W3, W5, W6, W9): no overlaps. `pnpm build` exit 0, 0 empty-collection warnings.
- L4 (2026-12-01) User sent 7 images; 5 usable (gearbox, truck on grade, CV axle, EPS rack, excavator cost) → webp 1600x900 q70, uploaded, all 200, PNGs trashed. Two were 6-panel collages (left in Downloads, untouched). Missing covers: rendimiento (03/12, asked again as a single image) and the 3 Saturday covers. None of the 5 covered posts links to the 4 uncovered ones; committed the 5.
- L5 (2026-12-01) User sent the 3 Saturday covers (timing belt, oil pour, sooty EGR valve): webp 1600x900 q70, uploaded, all 200, PNGs trashed. None links to the uncovered rendimiento post; committed the 3. Only rendimiento (03/12) still waits for its cover.
- L6 (2026-12-01) ChatGPT refused the first rendimiento prompt (false harassment flag); a simpler wording worked. Cover uploaded (webp q70, 200), PNG trashed, post committed. Batch 11 complete: 9 posts for 03–05/12.
