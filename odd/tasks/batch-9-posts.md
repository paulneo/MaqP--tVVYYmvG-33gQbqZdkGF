Objective: write batch 9 (3/day for Sun 2026-11-29 through Wed 2026-12-02; 12 posts) from PDF manuals on the user's download sites, then cover prompts, upload and publish.
Branch: main (direct deploys, repo convention). Delivery: commit per day once that day's covers are uploaded (Sunday first, before the 11:00 UTC rebuild). Checks: js-yaml validation, `pnpm build`, SVG render, live 200 checks.

## Specs

- S1: User (2026-11-28, late): "oshe no hicimos las publicaciones que hacemos" — reply to the offer of the next batch (Sat–Mon, 3/day). Saturday 28 was already ending, so the batch covers 29/11, 30/11 and 01/12, 3 posts per day (agreement of 2026-11-23: "se publican cada dia y quedamos escribir cada 3 dias para 3 dias"), each based on a PDF from the download sites.
- S1b: User (2026-11-29): "podrias darme para hasta el miercoles? puede ser o es mucho?" — extend to Wed 02/12, 3 more posts.
- S2: Same conventions as batches 3–8 (scratchpad lote9/brief.md): frontmatter, one SVG diagram, FAQ, sources, internal links, neutral LATAM Spanish.
- S3: After writing, give the user the cover-image prompts, then upload covers (1600x900 webp q70) to Cloudinary, trash the PNGs after 200 checks, commit and push.
- S4: Wikimedia Commons photo per post is optional, judged case by case (standing user rule, 2026-11-23).

## Tasks

- T1 S1,S2 delegated W1 — scooptram / LHD (mp2465, 29/11) — done
- T2 S1,S2 delegated W2 — ignition system (mp1925, 29/11) — done
- T3 S1,S2 delegated W3 — drilling and blasting (mp6402, 29/11) — done
- T4 S1,S2 delegated W4 — engine cooling system (ma1108 + ma1500, 30/11) — done
- T5 S1,S2 delegated W5 — hydraulic jumbos (mp1722, 30/11) — done
- T6 S1,S2 delegated W6 — engine immobilizer (ma1188, 30/11) — done
- T7 S1,S2 delegated W7 — compactors (mp2941, 01/12) — done
- T8 S1,S2 delegated W8 — airbag (ma1772, 01/12) — done
- T9 S1,S2 delegated W9 — spark plugs (ma1741, 01/12) — done
- T11 S1b,S2 delegated W10 — CVT transmission (ma1663, 02/12) — done
- T12 S1b,S2 delegated W11 — truck ABS brakes (mp2659, 02/12) — done
- T13 S1b,S2 delegated W12 — oxygen sensor (ma1929, 02/12) — done
- T10 S3 inline — SVG render check, build, cover prompts, upload, commit, push — done (69fce8a for 29/11–30/11; final commit for 01/12–02/12)

Route evidence: nine independent posts with disjoint files, ~2,500 words each, launched together (Writer trigger a); Sunday's covers are due before 06:00 Lima.

## Log

- L1 (2026-11-28) User: "oshe no hicimos las publicaciones que hacemos".
- L2 Topics picked as gaps (no slugs for scoop, encendido, voladura, jumbo, inmovilizador, airbag, bujia; only engine-specific cooling posts and a thin rodillo-compactador post exist). PDFs via Box static link. Replaced: mp1117, mp536, mp641 (no Box id) → ma1108 + ma1500; ma1506 (2 image pages) → ma1741 (ma1843 is a duplicate).
- L3 (2026-11-29) User: "podrias darme para hasta el miercoles? puede ser o es mucho?" Added 3 posts for 02/12: CVT (ma1663), truck ABS (mp2659; existing ABS posts are Toyota car ABS), oxygen sensor (ma1929). mp42 (tower crane) has no Box id.
- L4 W6 done: sistema-inmovilizador-motor-componentes-funcionamiento, ~2,510 words; YAML/links valid; SVG rendered by writer. Key-registration sequences from the PDF deliberately left out (could aid unauthorized key programming).
- L5 W7 done: compactadores-tipos-seleccion-compactacion-suelos, ~2,460 words; YAML/links valid; SVG rendered by writer. PDF contradictions flagged (Proctor fines range, padfoot in sand).
- L6 W1 done: scooptram-cargador-lhd-componentes-sistemas-mantenimiento, ~2,695 words; YAML/links valid; SVG rendered and fixed by writer. PDF errata corrected (ácido carbólico→CO2, braking energy wording, mixed engine alarm list).
- L7 W2 done: sistema-de-encendido-convencional-transistorizado-electronico, ~2,600 words; YAML/links valid; SVG rendered by writer. No link from it to the spark-plug post (publishes later, would 404 until 01/12); the spark-plug post links back instead.
- L8 W5 done: jumbo-hidraulico-perforacion-subterranea-componentes-operacion, ~2,456 words; YAML/links valid; SVG rendered by writer. PDF model/pressure inconsistencies disclosed (COP 1238 vs 1838, water 5–15 vs 4–5 bar).
- L9 W3 done: perforacion-y-voladura-mineria-diseno-explosivos, ~2,620 words; YAML/links valid; SVG rendered by writer. Primer/loading/fuse procedures from the PDF left out; formula N = 10·√(A·H) recovered from slide image; density definition corrected.
- L10 All 12 writers done (W4 cooling, W8 airbag, W9 spark plugs, W10 CVT, W11 truck ABS, W12 lambda). Parent rendered all 12 SVGs in one contact sheet: no overlaps or cut labels. No post links to a later-dated post. `pnpm build` exit 0; future-dated posts are excluded from the build (jumbo/CVT not in dist on 29/11), so all 12 can ship in one commit once covers exist for each day before its rebuild. Waiting for covers.
- L11 (2026-11-29) ChatGPT refused a message with 3 prompts pasted together ("actividades ilícitas"), most likely the blasting prompt (blast holes, detonating cord). Rewrote prompt 3 without explosives wording (drill rig + drilled holes) and told the user to send one prompt per message.
- L12 (2026-11-29) User: "los 6 primeros publiquemos". 6 covers (29/11 + 30/11) converted to 1600x900 webp q70 (48–200 KB), signed upload OK, all 6 image URLs 200. PNGs moved to Trash. None of the 6 posts references the 6 posts still uncommitted. Committed the 6 posts; 01/12 and 02/12 stay uncommitted until their covers exist.
- L13 Sunday posts live (200) ~270 s after push; Monday jumbo 404 today as expected (future-dated, publishes on the 30/11 rebuild).
- L14 (2026-11-30) Monday posts live (200). User sent the 6 covers for 01/12 and 02/12 (airbag prompt reworded to a static inflated airbag). Converted to 1600x900 webp q70 (48–180 KB), signed upload OK, all 6 image URLs 200, PNGs moved to Trash. Committed and pushed the last 6 posts; they publish on the 01/12 and 02/12 rebuilds.
