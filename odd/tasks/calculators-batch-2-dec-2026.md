Objective: add 8 new calculators to /herramientas/ chosen by Google autocomplete demand (2026-12-16), each with a pure calculation module, node tests, a Svelte island and an Astro page; register them and link them from related posts.
Branch: main (direct deploys, repo convention). Delivery: one commit per calculator unit after checks, then a registry/links commit. Test runner: `node --test "tests/**/*.test.ts"`; plus `pnpm exec biome check <files>`, `pnpm typecheck`, `pnpm build`, headless Chrome smoke test of each built page.

## Specs

- S1: User (2026-12-16): "podrias hacer mas calculadoras investiga que mas buscan para hacerlas tambien porfa".
- S2: Topics chosen by Google autocomplete demand (hl=es, gl=mx, suggestion count, full list in scratchpad calc2/ac1.txt): "calculadora de amperaje" 10, "calculadora de transformador" 10, "calculadora de peso de acero" 10 (+ "peso de plancha de acero" 10, "peso de tubo de acero" 10), "calculadora de btu" 10, "calculadora de paneles solares" 10, "calculadora de resistencias" 10 (+ "codigo de colores de resistencias" 10), "calculadora de metros cuadrados" 10 (terreno irregular), "calculadora de azulejos" 9. Not built because an existing tool covers them: block/mortero (ladrillos-por-metro-cuadrado), caudal de bomba (caudal-potencia-bomba-hidraulica), concreto por m3 (cubicaje-de-hormigon).
- S3: Standing quality rule from the previous batch (user, 2026-12-11): "revisa bien y que si funcionen bien por favor". Every formula is checked against an independent hand calculation in tests; every page is built and its island renders a result in a real browser.
- S4: Same conventions as the existing calculators (src/lib/tools.ts registry, src/lib/calculators/*.ts pure functions, tests/calculators/*.test.ts, src/components/tools/*.svelte, src/pages/herramientas/<slug>.astro with ToolLayout slots calculator/explanation/faq), neutral LATAM Spanish UI copy; standard data (tables, ratings) only from a named standard or source, never invented.

## Tasks

- T1 S2-S4 delegated W1 — calculadora-de-amperaje (watts ↔ amperes, mono/bifásico/trifásico, kVA) — done (9850f07)
- T2 S2-S4 delegated W2 — calculadora-de-transformador (kVA sizing, primary/secondary current, standard ratings) — done (792b1e7)
- T3 S2-S4 delegated W3 — calculadora-peso-de-acero (plate, bars, tubes, angles, pipe schedule; steel/stainless/aluminum) — done (72ee9f8)
- T4 S2-S4 delegated W4 — calculadora-btu-aire-acondicionado (BTU/h by area with adjustments, tons, minisplit size) — done (393d5bc)
- T5 S2-S4 delegated W5 — calculadora-paneles-solares (panels from kWh, peak sun hours, inverter, optional batteries) — done (844609d)
- T6 S2-S4 delegated W6 — codigo-de-colores-de-resistencias (4/5/6 bands both ways, series/parallel) — done (28db23b)
- T7 S2-S4 delegated W7 — calculadora-metros-cuadrados-terreno (regular shapes, 4 sides + diagonal, coordinates) — done (cc37c15)
- T8 S2-S4 delegated W8 — calculadora-de-azulejos-y-pisos (pieces, boxes, adhesive, grout) — done (cda52b1)
- T9 S3-S4 inline — registry entries, tool-suggestions rules, post links, typecheck, build, browser smoke test, commits, push — done (registry commit)

Route evidence: eight independent units with disjoint edit surfaces, each ~600–1,100 changed lines (module + tests + island + page), launched together (Writer trigger a). Shared files (tools.ts, tool-suggestions.ts, posts) owned by the parent.

## Log

- L1 (2026-12-16) User: "podrias hacer mas calculadoras investiga que mas buscan para hacerlas tambien porfa".
- L2 GA token still expired; demand from autocomplete only (46 queries in calc2/ac1.txt). Dropped for weak demand: mezcla 2T (1–2), anticongelante (0), velocidad por rpm (0), hp a kw (1), excavación/zanja (0–1), grúa/eslinga/cable de acero (0–2), minisplit/toneladas (1; covered inside BTU), presión hidrostática (1). Deferred: losa aligerada/vigueta (10, needs Peru/Mexico slab tables), tubería conduit (10, needs NEC/NOM conductor area tables), soldadura (6), engranes (6), capacitores (6).
- L3 All 8 writers done. Tests: electrical-power 22, transformer 24, steel-weight 33, ac-btu 18, solar-pv 12, resistor-color 36, land-area 32, tiles 21. Writer findings: IEC 60062:2016 grey tolerance is ±0.01 % (older charts ±0.05 %; page notes both); ENERGY STAR chart verified on energystar.gov (14 rows, 8 ft ceiling); pipe table limited to NPS 1/2–8 (unsure of metric OD for 10/12); no NEC motor FLC tables, no EIA-96, no CFE interconnection limit (left out as uncertain).
- L4 Parent: 8 registry entries (icons verified in @iconify-json/material-symbols; transformer icon changed to electric-meter-outline to differ from resistors), 8 tool-suggestions rules (structural steel rule placed before the rebar rule; "terreno" not used because it matches todo-terreno; car AC post keeps its automotive suggestion), links added in 10 posts (ley-de-ohm ×2, electricidad-fundamentos ×2, manual-electricidad, aire-acondicionado-automotriz, clasificacion-aceros, varilla-corrugada, cuanto-cuesta-construir ×2, levantamiento-topografico, multimetro, remolque-camping).
- L5 Checks: `node --test "tests/**/*.test.ts"` 359/359 pass; biome format errors in tools.ts and tool-suggestions.ts exist on the base commit too (pre-existing); tsc clean for new modules; `pnpm build` exit 0, 8 pages in dist; headless Chrome smoke (scratchpad calc2/smoke.mjs) 9/9 OK incl. control page: hydrated, every select/radio/tab swept (399 states), every visible input changes the output, empty/negative inputs show no NaN/undefined/Infinity, no JS errors, no overflow at 375 px. Default results match hand checks (11,81 A; 66,67→75 kVA, 196,8 A; 140,21 kg; 6.000 BTU/h; 4 paneles 2,083 kWp; 1 kΩ ±5 %; 300 m²; 62 piezas/16 cajas/0,17 kg/m²).
