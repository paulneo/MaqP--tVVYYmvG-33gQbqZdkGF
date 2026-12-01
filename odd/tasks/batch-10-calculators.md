Objective: add two calculators picked from the GA analysis of 2026-12-01 (front loader production, hydraulic pump flow and power), linked both ways with existing posts.
Branch: main (direct deploys, repo convention). Delivery: one commit for the feature. Test runner: `pnpm test` (node --test); checks: formula tests, `pnpm build`, link scan of dist.

## Specs

- S1: Parent proposed after the GA analysis: "Dos calculadoras nuevas de temas con buena demanda que todavía no tenemos: Producción de cargador frontal: acompaña a la de excavadora, que es una de las más visitadas. Caudal y potencia de bomba hidráulica: hidráulica es el tema donde la gente más se queda, y hoy solo tenemos la de fuerza de cilindro." User: "dale".
- S2: Same pattern as batch 7 (odd/tasks/batch-7-calculators.md, odd/tasks/machinery-calculators.md): registry entry in `src/lib/tools.ts`, page `src/pages/herramientas/{slug}.astro` using `ToolLayout` (slots calculator / explanation / faq), Svelte island in `src/components/tools/`, formulas in `src/lib/calculators/{name}.ts` imported by the island, node tests in `tests/calculators/{name}.test.ts`.
- S3: Each page has the formula, a worked example whose numbers match the calculator, how to interpret the result, common mistakes, related posts that exist and are live, and 6–8 FAQ items. Neutral LATAM Spanish, "usted" form.
- S4: Formulas and reference values must be technically correct; reference factors (fill factor, cycle time, efficiencies) are labelled as references, and manufacturer data prevails.
- S5: At least one existing post links to its calculator in the body; the calculator links back to its posts. `src/lib/tool-suggestions.ts` maps the posts to the calculator.

## Tasks

- T1 S2,S5 inline (parent owns shared files) — registry entries in src/lib/tools.ts (produccion-cargador-frontal → relatedPost operacion-cargadores-frontales; caudal-potencia-bomba-hidraulica → relatedPost bombas-hidraulicas) + SLUG_RULES — done
- T2 S1–S5 delegated (writer A, parallel) — produccion-cargador-frontal + link from loader posts — done
- T3 S1–S5 delegated (writer B, parallel) — caudal-potencia-bomba-hidraulica + link from pump posts — done
- T4 inline — seam check (pnpm test, pnpm build, dist link scan), commit, push, live check — done (c1e3514)

Route evidence: T2 and T3 are independent units with disjoint files (~500 lines each: lib, test, island, page, post link), launched together (Writer trigger a). tools.ts and tool-suggestions.ts are shared, so the parent owns them (T1).

## Log

- L1 (2026-12-01) User asked to analyse GA and calculators to see what to publish more ("podrias analizar las calculadoras y las vistas que estan ahciendo a nuestros oogle analitycs para ver que cosas podemos publicar mas y que es mas llamativo para la gente, asi tener mas ingresos"). GA 90 days: Direct traffic (2,715 sessions, 6 % engagement) and Singapore/China/Seychelles users are bots; organic ~1,000 sessions/month, Mexico first; 2 of the top 3 organic landing pages are calculators (rendimiento-de-excavadora, consumo-combustible-maquinaria); hydraulics posts have 3–6 min sessions. Step 1 (calculator links in 9 posts) shipped in a5c5d3e. User approved step 2: "dale".
- L2 Writer A done: loader-production module + 9 tests (RED then GREEN), page with worked example q 3.5 m³, K 0.90, Cm 0.55 min, E 0.83 → 285.2 loose m³/h, 248.0 bank m³/h (swell 15 %), 456 t/h, 5 passes for a 15 m³ truck; links from operacion-cargadores-frontales and componentes-cargador-frontal. Parent recomputed the example by hand: matches. Writer used 0.60–0.75 for poorly blasted rock fill factor (handbook band) instead of the brief's 0.75–0.90.
- L3 Writer B done: hydraulic-pump module + 10 tests, inverse displacement mode kept; worked example equals the bombas-hidraulicas post (100 cm³/rev, 2,000 rpm, 250 bar, ηv 0.94, ηt 0.85 → 188 L/min, 78.3 kW, 92.2 kW shaft, 440 N·m); post example verified correct. Gear-pump ηv reference widened to 0.85–0.95 to overlap the types post (80–92 %). Parent recomputed: matches.
- L4 Seam check (parent, alone): `pnpm test` 38 pass / 0 fail; `pnpm build` exit 0, 0 empty-collection warnings, 411 posts in dist; both tool pages: 0 broken /posts/ or /herramientas/ links; both listed on /herramientas/. Writers' concurrent builds collided on dist/.prerender (environmental, not code).
- L5 Committed c1e3514. `gentle-ai review assess --base-ref a5c5d3e --committed-only`: risk medium, review_due false (under_budget) → writer self-verification stands. Pushed; both tool pages 200 after ~285 s and the pump and loader posts link to them live. Risk: none (new pages and modules; tools.ts/tool-suggestions.ts only gained entries).
