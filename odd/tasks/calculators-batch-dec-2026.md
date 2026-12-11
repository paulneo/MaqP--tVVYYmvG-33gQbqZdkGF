Objective: add 7 new calculators to /herramientas/ chosen by Google autocomplete demand (2026-12-11), each with a pure calculation module, node tests, a Svelte island and an Astro page; register them and link them from related posts.
Branch: main (direct deploys, repo convention). Delivery: one commit per calculator unit after checks. Test runner: `node --test "tests/**/*.test.ts"`; plus `pnpm exec biome check <files>`, `pnpm typecheck`, `pnpm build`, headless Chrome smoke test of each built page.

## Specs

- S1: User: "podriamos generar mas calculadoras? eso llama mas creo no?". Parent verified with GA (60 days to 2026-12-07): calculators consumo-combustible 117, rendimiento-excavadora 88, volumen-tanque 50 organic sessions among the top 6 landing pages.
- S2: Parent proposed (Google autocomplete hl=es gl=mx, suggestion count): "Consumo de gasolina del auto (km/l) 10", "Caída de tensión en cables 10", "Torque de pernos y del motor 10", "Cilindrada del motor 10", "Medidas de llantas y rines 8", "Pendiente (%, rampas) 7", "Calibre de cable por amperaje y distancia 6".
- S3: User: "has las calculadoras porfa, revisa bien y que si funcionen bien por favor". Every formula is checked against an independent hand calculation in tests; every page is built and its island renders a result in a real browser.
- S4: Same conventions as the existing calculators (src/lib/tools.ts registry, src/lib/calculators/*.ts pure functions, tests/calculators/*.test.ts, src/components/tools/*.svelte, src/pages/herramientas/<slug>.astro with ToolLayout slots calculator/explanation/faq), neutral LATAM Spanish UI copy.

## Tasks

- T1 S2-S4 delegated W1 — calculadora-consumo-de-gasolina (km/l, L/100 km, trip cost) — done
- T2 S2-S4 delegated W2 — calculadora-de-torque-pernos-motor (bolt tightening torque + engine torque/power) — done
- T3 S2-S4 delegated W3 — calculadora-de-cilindrada-motor (displacement from bore/stroke/cylinders, compression ratio) — done
- T4 S2-S4 delegated W4 — calculadora-de-llantas-y-rines (tire size, comparison, speedometer error) — done
- T5 S2-S4 delegated W5 — calculadora-de-pendiente-rampa (%, degrees, ratio, ramp length) — done
- T6 S2-S4 delegated W6 — calculadora-caida-de-tension-cable + calculadora-calibre-de-cable (shared conductor module) — done
- T7 S3-S4 inline — registry entries, tool-suggestions rules, post links, typecheck, build, browser smoke test, commits, push — done

Route evidence: six independent units with disjoint edit surfaces, each ~600 changed lines (module + tests + island + page), launched together (Writer trigger a). Shared files (tools.ts, tool-suggestions.ts, posts) owned by the parent.

## Log

- L1 (2026-12-11) User: "podriamos generar mas calculadoras? eso llama mas creo no? o que mas ideas tienes para este proyecto".
- L2 (2026-12-11) User: "has las calculadoras porfa, revisa bien y que si funcionen bien por favor".
- L3 GA Data API auth expired (invalid_grant) on 2026-12-11; demand evidence uses the 2026-12-07 GA pull and fresh autocomplete counts. Dropped: dosificación de concreto (2 suggestions), corte y relleno (0). No posts scheduled from 11/12; user chose calculators first.
- L4 All 6 writers done: tests fuel-economy 16, bolt-torque 20, engine-displacement 15, tire-size 24, slope 21, electrical-conductors 27. Parent hand-checked one example per unit (1NZ-FE 75×84.7×4 = 1,496.8 cc; 205/55 R16 = 631.9 mm, 215/60 R16 reads 100 at 105.1 km/h; 1.5 m in 20 m = 7.5 % = 4.29°; M10 8.8 dry 75 % = 50.5 N·m; 350 N·m at 3000 rpm = 109.96 kW; 12 AWG Cu 75 °C 15 A 25 m 127 V = 4.75 V / 3.74 %; 20 A 30 m 3 % selects 8 AWG at 2.37 %). Writers' decisions: single-phase drop includes cos φ (equals brief at cos φ = 1); no bifásico option; metric sections sized by voltage drop only; ramp limits from ADA 2010 §405 only.
- L5 Parent: relatedPost for 5 tools, 7 tool-suggestions rules, car-category fallback changed from consumo-combustible-maquinaria to calculadora-consumo-de-gasolina, links added in 6 posts (ley-de-ohm, multimetro, deutz-912, tipos-de-neumaticos, levantamiento-topografico, volvo-ec210b).
- L6 Checks: `node --test "tests/**/*.test.ts"` 161/161 pass; `pnpm typecheck` 70 errors, all in pre-existing files (none in new files); `pnpm build` exit 0, 7 pages built, landing shows 34 calculators; headless Chrome CDP smoke (scratchpad calc/smoke.mjs) 7/7 OK: island hydrated, default values shown, output reacts to input, every radio and select option swept (230 states) without NaN/undefined/JS errors, no horizontal overflow at 375 px.
