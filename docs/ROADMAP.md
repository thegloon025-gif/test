## Single-commander deck library

- [x] One-click connected Upgrader with a combined Archidekt export.

- [x] Persistent deck versions, branched upgrade budgets and role and win-path comparisons.
- [x] Local CSV inventory with reservations, collection-aware purchase costs and budget search.
- [x] Local bracket conflict explanations, reviewable swaps and four-turn opening-hand practice.

## Precon upgrades

- [x] Load bundled MTGJSON stock lists into the existing single-commander upgrade review.
- [ ] Support products with multiple designated commanders in the Upgrader.

## Architect simulations (unreleased)

- [x] Route connected drafts to Sol and reviews to Astra when available, preferring discovered High variants.

- [x] Review two-land opening hands against actual early spell costs and consider affordable tempo upgrades across commanders.

- [x] Primary Architect workflow, separate B3/B4 validation and individual TXT export.
- [x] Bracket 5 cEDH builds, analysis and TXT export with a user-defined EUR ceiling.
- [x] cEDH budget ranges and Open budget with selected-printing estimates.
- [x] cEDH rankings tab with tournament provenance, recorded results and single-commander build shortcuts.
- [x] Seeded goldfish and paired deck comparisons with budget and combo-aware revision review.
- [x] Recommend optional revisions from paired gameplay-model evidence and preserve the original when the improvement is inconclusive or regresses.
- [x] Automatically review spare budget after generation, report supported upgrades with price reconciliation, and protect known combo packages.
- [x] Review every card's supported costs and jobs in context. Apply affordable corrections to weak or unsupported slots and show the final per-card evidence.
- [x] Supply verified paper Commander choices for AI substitutions and enforce the same format guards on selected cards.
- [x] Recover one unavailable main-deck name in a generated draft and identify the validated replacement.
- [x] Complete clean 99-card drafts and apply coordinated budget repairs before offering export.
- [x] Check affordable equivalent spells and same-channel land tradeoffs against the original win lines. Keep separate editable drafts when both bracket checks fail.
- [x] Include published two-card infinite lines in Bracket 3 combo analysis and allow validated lists to export.
- [x] Explain final-deck win conditions, distinguish resource engines from lethal outlets, and measure access to grouped routes in the seeded trials.
- [x] Account for mana amplifiers in combo setup, check alternate-win enablers, and show Repercussion damage thresholds for each player.
- [ ] Extend supported triggered abilities, tutor decisions and combo execution checks. Gather multiplayer playtest evidence.

## Ranked discovery and combined generation (unreleased)

- [x] Generate independent B3 and B4 decks in one run with a shared input ceiling, individual exports and bracket-specific validation.
- [x] Compare verified Bracket 3 and 4 cardlists together, retain source bracket metadata and collapse identical lists.
- [x] Index the official Commander Spellbook snapshot locally, match inventory and requirements, and explain bounded combo contributions alongside structure and budget.
- [ ] Broaden support for documented wildcard and game-state prerequisites as evidence becomes available. Use playtests to calibrate the discovery score.
- [ ] Recheck the source ZIP and launcher on native Windows.

## Architect information-quality checkpoint (unreleased)

- [x] Typed commander/package/function evidence replaces alphabetical context; full catalog remains available to validation.
- [x] Read-only functional warnings, audited bounded mana/hand probes and explicit strategic revision; no score or automatic warning repairs.
- [ ] Collect fresh user-generated lists and external gameplay feedback under fixed inputs; information coverage is not proof of stronger decks.
- [ ] Broaden precise grammar only for observed defects; official bracket snapshot #10 and native Windows checks remain separate gates.

## Optional ChatGPT Architect experiment (unreleased)

- Explicit plan-only SDK integration and a manual copy/import bridge are implemented separately from deterministic selection; see [setup and limitations](CHATGPT_ARCHITECT.md).
- Required before claiming live readiness: native Windows DPAPI/OAuth/model/direct-plan verification by an eligible user with saved below-100% account app limits. No billing telemetry or zero-charge proof is claimed.
- Deferred: Linux/macOS OS-backed credential providers, current official bracket data #10, Forge #11 and complete gameplay/strategy certification.

## Experimental Upgrader checkpoint (unreleased)

- Manual import/review/undo/export now implemented on an experimental branch; see [workflow](EXPERIMENTAL_UPGRADER.md).
- Automatic builder evidence remains insufficient for production ranking. Validate real user upgrade choices and external gameplay before broadening automatic package discovery.
- Deferred: alternative-direction redesign, complete recursion packages, exact repeated-engine gameplay, Forge #11, authoritative bracket snapshot #10.

Functional shadow foundation now includes bounded hand/mana probes and all 15 held-out references. Native strategy sensitivity and verified finishing/recursion dependencies remain prerequisites to production use; Forge/Karsten/authoritative brackets stay separate future work.

> Current milestone: [read-only shadow job ledger](SHADOW_JOB_LEDGER.md). Production scalar selection remains unchanged pending validation; incomplete legacy exports now fail closed. Historical measurements below remain frozen.

# CommanderOracle Independent — development roadmap

Last revised: 2026-10-24. Local, deterministic Commander generator: **no paid AI API** is needed to build a deck.

## Stage 11/12 integration — draft PR #9 on PR #8

- [x] Verify exact PR #8 baseline; repair and negatively test local snapshot
  cohorts, persistence, provenance, duplicate counts and CLI paths with spaces.
- [x] Add commander-neutral bounded Oracle engine hypotheses, conditional
  relationship reports, shared multi-role dependencies and capability guards.
- [x] Preserve existing refinement starts and add a bounded opportunity for a
  screened source alternative; expose full audited alternatives and explanations.
- [x] Explicit basics-owned pricing, strict default ceiling, opt-in 7% allowance
  and original-target regeneration with one application of tolerance.
- [ ] Establish an objective winner among incomparable Wilhelt strategies;
  provisional legacy selection remains visible and is not power certification.
- [ ] Expand beyond the narrow supported grammar only for demonstrated
  construction defects; do not restart open-ended simulator expansion.
- [ ] Close missing frozen-catalog reference coverage, manual game/external
  comparisons, native Windows verification and the Deck Upgrader quality gate.
- [ ] Integrate/release only after explicit review. No gameplay-ranking or Pod
  activation; PR #4 remains a separate sibling with archived Stages 1–9.

See `docs/STRATEGY_STAGE11.md` and the Stage 11/12 validation report for actual
prices, exports, runtime, incomplete checks and the quality-gate verdict.

## Stage 10 — Commander research (draft PR #6, separate from #4)

- [x] Independent single-commander Spellbook discovery without imported decks; live nullable-count pagination, partial/unknown coverage and stale provenance.
- [x] Strict actual-commander/declared-bracket Archidekt screening, bounded alias fallback and retained partial results.
- [x] Separate color-compatible advisory suggestions without evicting constructor knowledge; preserve quantities/templates/prerequisites.
- [x] Browser disclosures, live API/schema checks and actual local/browser verification. Read RESEARCH_STAGE10.md and Stage 10 validation for precise coverage and limitations.
- [ ] Native Windows verification, API drift monitoring and permitted external evaluation before merge/release.
- [ ] Review contextual strategy support before integrating advisory color suggestions. No gameplay ranking or spending/combo-count bonus.
- [ ] Investigate authorized EDHREC data and supported commander-set semantics without scraping or pretending these exist.


## Pod combo rules and v1.2 execution groundwork

- [x] Preserve the existing standard combo-policy option and all pricing/source/commitment constraints.
- [x] Audit complete/proposed infinite requirements: quantities, commander, zones/states, alternate-face setup, exact mana symbols, actions, resource and outlet review.
- [x] Expose requirements without claiming inventory is executable; record a conditional paid turn-six example separately from unknown earliest/reliable timing.
- [ ] Implement an explicit Pod High-Power opt-in **after** validated complete-deck timing/reliability evidence exists. Two-card turn-six and later infinites must be allowed; reliably fast turn-three-to-five lines belong to B4; unknown stays unknown.
- [ ] Model alternate faces, craft/additional resources, actual stack order, sickness, source expenditure, net loop resources and win conversion without count-based timing guesses.
- [ ] Agree a definition of reliable execution and measure it against the selected deck. Invalidate evidence after relevant swaps or catalog changes.

See `docs/POD_COMBO_POLICY.md` and `benchmarks/pod-combo-VALIDATION.md`. The pod profile is documented, not enabled, and no pod-approved deck is exported yet.

## Coherent investment follow-up after merged PR #1

- [x] Preserve and reprice the reported €108.02 Ulalek deck under one eligible-printing catalog.
- [x] Trace individual-merit, shortlist, finalist, role, source, budget and fixed-mana barriers.
- [x] Evaluate atomic two/three-card packages, including colored engine plus land repair, without a spending bonus.
- [x] Compare full supported-function dominance before the legacy scalar; preserve input functions, exact colorless capacity, commitments and final budget.
- [x] Add guards against unsupported mana/draw, excessive ramp and unsupported high-curve investments; record candidate expansion limits and accepted/rejected outcomes.
- [ ] Calibrate independent/scalable draw, native support and threat capability against actual gameplay and permitted external evaluation. Static dominance is not certified strength.
- [x] Correct combined enter/cast and enter/attack recognition, singleton entry support and top-library eligibility; reserve bounded discovery slots by engine family.
- [x] Separate supported tutor, cascade, copying and cost-reduction capabilities in complete-deck dominance; record exact candidate elimination edges.
- [ ] Find safe outgoing choices and funding/land-repair packages beyond the bounded search, and validate actual draw access and retained strategic engines through gameplay.
- [x] Add bounded coordinated restoration of deficient paths with explicit surplus coverage limits and retained native infrastructure, raw true-colorless output and existing gates.
- [x] Add deterministic separate deployment probes, source/card hashes and per-candidate selection explanations; preserve distinct engine execution channels and separate fixed-candidate replays from fresh generation.
- [ ] Validate deployment probes against gameplay; model life costs, conditional lands, burst/Spawn mana, combat/ninjutsu, sacrifice/death draw and richer sequencing. Current probes do not certify power.
- [ ] Replace the remaining legacy scalar decisions between incomparable surviving strategies only when stronger validated evidence justifies it.

See `benchmarks/restoration-followup-VALIDATION.md` for the latest PR #2 follow-up and `benchmarks/engine-followup-VALIDATION.md` for its prior stage and `benchmarks/coherent-investment-VALIDATION.md` for its initial results. Prior reports below remain historical.

## Current development after v1.1.5

- [x] Preserve uploaded source as a tagged Git baseline and retain Windows launcher unchanged.
- [x] Replace the single investment trajectory with bounded complete-path comparison, including cheaper improvements and unchanged fallback; preserve existing evidence/policy gates.
- [x] Test pair-specific combo rejection, whole-deck support and fixed-land mana preservation, exact-record pricing and non-Ulalek investment scenarios.
- [x] Preserve high-output cheap sustained acceleration and strengthen the existing efficient-ramp floor after reviewing actual card swaps.
- [x] Correct observed draw-step and restricted-removal role false positives with explicit regressions.
- [x] Add request-scoped caching for unchanged selection-limit counts, with equivalent-gate regression coverage.
- [ ] Prioritize activation/loyalty timing, modal/adventure additional costs and whole-board versus single-target protection before treating further internal-score gains as card-quality improvements.
- [ ] Calibrate against measured gameplay and fresh external evaluation. Historical scores remain unchanged; cached-catalog results are not live quotes.
- [ ] Extend the new bounded atomic investment beyond its current frontier and land-repair limits, with realistic mana sequencing.
- [ ] Verify profiles for the complete current official bracket 1–5 policy. Local profiles cover Brackets 2–5.

The user has now supplied a 32,197-record Scryfall catalog and cached community/Spellbook data. Current offline comparisons and limitations are recorded in `benchmarks/budget-search-VALIDATION.md`; prior absence-of-data statements below describe historical releases.

## Status (v1.1.5)

- [x] v0.8.1: repair `find-my-combos` quantity-object POST format and camelCase response decoding (fixtures tested; live backend still unverified in offline sandbox).
- [x] v0.8.2 code: normalize Spellbook `uses`/`requires` with quantities, zones, states, mana requirements and source data; conservative local type/MV/template matching; separate *named inventory*, *template inventory* and *execution (never certified)*.
- [x] v0.8.2 code: save successful API variants to a bounded, source-labeled local library, then propose at most one useful, affordable combo package after core deck roles have priority. The generator does not call Spellbook or require a paid AI provider. Keep existing budget/pricing modes.
- [x] v0.8.2 regression suite: 61 tests passing in build environment, including the existing 54. Source-inspection/synthetic construction tests for Ulalek, Yuriko, Wilhelt and Light-Paws; frozen v0.8.1 engine A/B fixture comparison.
- [x] v0.8.3: **actual user-recorded Spellbook response** supplied for `test2`: 10 included variants, 115 near. Fixed five valid template IDs containing `--34` / `--46` rejected by v0.8.2. Exact Eldrazi MV 4–6/Changeling query handled fail-closed, and a local-only startup recovery from matching old cached requests is implemented.
- [x] v0.8.3: New package scoring rejects off-plan added enablers, favors native commander strategy and existing overlap; UI exposes selected outcome and package members. Recorded offline fixture validation and 67/67 passing tests.
- [x] v0.8.4: repaired genuine user-reported duplicate `Sol Ring` by name-based nonbasic selection and final validation. Current UI lists individual inventory-complete combos separately from deliberately selected package. Same synthetic catalog replay: original v0.8.3 selected two Sol Rings, patched version one. 70/70 automated tests pass.
- [x] v0.8.5: fix duplicated-face names colliding after export (`Sol Ring // Sol Ring` → `Sol Ring`), with both failing-before/passing-after synthetic tests; enforce final exported-name singleton audit, expose running server version and detect already-occupied Windows port to avoid silently using a previous build. 72/72 automated tests pass.
- [x] **v0.8.6 — conservative gameplay-quality heuristics:** separate durable repeatable ramp from Scion/Spawn/Treasure bursts and restricted Powerstone mana; evaluate usable five-color land fixing with tribe, Gate and Cave requirements; reserve practical interaction/draw/commander protection before generic filler. Generate a visible per-deck diagnostic without claiming a certified bracket or gameplay simulation. Added synthetic v0.8.5 A/B reference; 82/82 tests pass. See `benchmarks/v086-VALIDATION.md`.
- [x] **v0.8.7 — High Bracket 3 optimization (experimental):** added Balanced / High power targets (browser defaults to High for B3). High protects dedicated shielding, real spot removal and cheap card advantage through budget upgrades, penalizes weak taxing counters and uses reliable land source evaluation for basic allocation. Preserves combo/singleton/pricing/gc constraints. Real user-supplied v0.8.6 export and one-scan Deckcheck score 23 (middle B3) archived; 87/87 local tests pass on synthetic mechanics fixtures. Independent high-B3 rating **NOT verified**. See `benchmarks/v087-VALIDATION.md`.
- [x] **v0.8.8 — Overlapping package optimization (experimental):** move bounded Spellbook package planning after protected utility floors and before primary-engine fill; greedily rank overlapping noncommander components and actual additional inventory-complete combos. B3 High allows up to 3 proposed packages / 6 new cards while retaining conservative compact-combo policy; B4 optimized allows up to 4 / 8 and can evaluate an on-plan-for-colorless-mana compact engine, not arbitrary unrelated cards. Locks selected components during reinvestment, uses no paid API, and displays network evidence separately from execution certainty. Frozen v0.8.7 generator, local A/B synthetic fixture and 91/91 tests. **Real Scryfall-backed score gain unverified.** See `benchmarks/v088-VALIDATION.md`.
- [x] **v0.8.9 — strategy-balanced selection and castability gate:** reject snow-cost spells without an already selected snow-producing land; differentiate narrow activated-ability counters, soft permission, and general counters; count cantrips separately from card advantage. Enforce whole-deck counter/instant/narrow-response ceilings for typed-cast strategies during initial choice, combo package commits and reinvestment (with role floors preserved). Give card-independent tribal-cast engines additional plan credit. Expose selection diagnostics to the UI and API. Maintain B3 High/B4 limits, recorded combo library, Scryfall budget and singleton checks. Frozen v0.8.8 generator with deterministic A/B on synthetic prices, plus five new regressions: **96/96 tests passed**. Genuine Scryfall-catalog and EDHCheck/EDHPowerLevel improvement not measured. See `benchmarks/v089-VALIDATION.md`.
- [x] **v0.8.10 — whole-deck candidate portfolio (experimental):** preserve the deterministic v0.8.9 constructor as a baseline, then evaluate three bounded full-deck one-for-one refinement paths (cohesion, tempo, resilience) using all 99 cards simultaneously. Explicit penalties for redundant role counts, off-strategy slots and insufficiently supported effects; diminishing returns for overlapping Spellbook inventory matches. Hard gates enforce identical land slots, commander-strategy roles, early mana, targeted removal/shields, budget, castability, Game Changers, Bracket 3 compact-combo policy and singleton names. Report candidate scores and swaps transparently as **internal heuristics, not EDHCheck, EDHPowerLevel or measured game wins**. Frozen v0.8.9 A/B reference, deliberately weak synthetic 99-card adversarial regression, **99/99 passing automated tests** and recorded user-supplied score baselines. See `benchmarks/v0810-VALIDATION.md`.
- [x] **v0.8.11 — evaluation foundation correction:** strict role evidence separates positive draw from cantrips/conditional value; whole-deck support dependency warnings; bounded spell-demand-sensitive land swaps; protected broad-answer/draw/shield floors in late swaps. UI exposes new audits separately from the legacy fuzzy checks. Frozen v0.8.8 reference retained. Real-catalog performance improvement NOT VERIFIED. See `benchmarks/v0811-VALIDATION.md`.
- [x] **v0.9.0 — Community evidence engine:** deduplicated validated source lists, bracket-isolated cohorts, shrunk pair lifts, cross-commander generic staple baseline when sufficient, stable complete-link archetype groups, bounded recurring card packages with evidence/provenance, source page 1–3 choice, UI uncertainty. **Does not yet power automatic deck generation.** 113/113 tests pass on controlled catalogs; live Archidekt and real quality improvements unverified. See `benchmarks/v090-VALIDATION.md`.
- [x] **v1.0.0 — source-backed construction (first stage):** optional bracket-isolated community package seeding with explicit source-deck attribution and protected atomic multi-card commitments. Candidate groups cannot exceed combined singleton, curve, Game Changer, budget, role/selection and snow gates. Public UI supports local-only A/B vs eligible community strategy, and strict fallback. 116/116 tests passing and smoke check passed. Synthetic A/B confirms exports actually differ; land-containing community packages and full independently rebuilt archetypes remain future work. See `benchmarks/v100-VALIDATION.md`.
- [x] **v1.1.0 — strategy-first reconstruction:** multiple independent whole-deck candidates using complete bracket-matched Archidekt source structures or local profiles; card/land joint optimization; robust fallback/A-B against old engine, optional Spellbook package integration, price/legal/name/GC/casting constraints and provenance reporting. This is *not* a demonstrated external power increase. See `benchmarks/v110-VALIDATION.md`.
- [x] **v1.1.1 — one-click public research before generation:** bounded Archidekt discovery, validated source list imports, one source Spellbook inventory check per build, cached replay and explicit offline fallback all triggered by Generate with three core inputs. Manual research is now optional. Does not claim live power certification or an upgrader.
- [x] **v1.1.2–v1.1.3 — pricing integrity:** screen eligible Scryfall printings, distinguish unverified modeled English NM estimates from EN NM CSV offers, enforce full-list budget reconciliation using exact selected printings and provide original-budget + extra regeneration.
- [x] **v1.1.4 — grounded research and timing signals:** source-deck structural screening within automatic Archidekt selection, fractional card-flow evidence, ramp affordability assessment for heavy curves and an optional commander-marked Archidekt category export. No live EDHREC scraping or verified improved power score.
- [x] **v1.1.5 — invest toward the requested ceiling:** post-land complete-deck candidate upgrades with cost-neutral quality evaluation, narrow budget-utilization preference among comparable candidate decks, comprehensive policy gates and transparent estimated-price differences. Upgrades are *not forced* when no credible improvement exists. Correctness tested on synthetic decks; Ulalek real-catalog A/B and external ratings remain open.
- [ ] **Authorized EDHREC data integration:** assess licensed/authorized access. EDHREC public frontend JSON is not a general-purpose licensed API; do not silently crawl it for a competing deckbuilder.
- [ ] **Real integration gate remains open:** Recheck on the user's actual validated `test2` deck and real Scryfall cache; confirm 10 named+template inventory matches from the repaired saved response (actual casting-zone/mana timing still unverified), compare full genuine-card decks at €191 Bracket 3, and inspect actual changes against baseline. The generated Ulalek list and user-supplied Deckcheck screenshots were supplied; no real Scryfall snapshot was supplied to this build environment.

## Additional v0.8.x follow-up

- [x] Add an independent strategy-first constructor and preserve the old engine as an explicit baseline.
- [ ] Calibrate full-deck scoring against genuine benchmark decks and gameplay evidence before certifying improvement.

- [x] Replace the inflated acceleration counter with conservative repeatable-mana reporting and separate burst/Powerstone counters.
- [ ] Extend the conservative snow/mana-feasibility gate beyond {S} to nonland resource prerequisites, alternate mana costs, color timing, and adaptive snow-land selection.
- [ ] Extend ramp analysis to account for tappedness, turn-by-turn timing, hybrid mana and activated-only source spending in draw simulations.
- [x] Initial five-color land access audit with independent land fixtures, including tribe-only rainbow abilities, Gate and Cave dependency.
- [ ] Reproduce gameplay-quality and singleton results with the full real Scryfall snapshot and updated deck export; simulate realistic opening hands and verify bracket power independently.
- [ ] Consider bulk-data backup and one-click export/import to protect against temporary extraction loss.

## Planned releases

- **Next — automated deck evaluation and in-app upgrader:** evaluate community source lists with more reliable local playability evidence, authorize external evaluator automation only when allowed, and let users import their own deck and request a bracket/budget-aware strategy-preserving upgrade with proposed swaps and price deltas. These are **not implemented** in v1.1.1.

- **v1.1 released — independent archetype reconstruction:** up to seven independently built complete lists using full source deck structures or local strategies, with explicit reference-engine fallback. Empirical power calibration remains open.
- **v1.2 — Deeper mechanics + mana/price optimization:** more robust Oracle/Scryfall casting state, simulation of mana sequencing, Cardmarket evidence, and support-prerequisite correctness.
- **v1.2 — Mana and price optimization:** hypergeometric hand/curve evaluation; better colorless and colored-source handling; robust B2/B3/B4 analysis; distinguish Scryfall EUR estimates from user-imported Cardmarket EN Near Mint offers.
- **v1.3 — Gameplay benchmarks:** genuine independently computed gameplay tests and comparisons against MTGOracle.gg; never certify playability based on the generator's own score.
- **v1.4 — Usability/release:** desktop builds, UI refinement and performance hardening.
- **Later — Deck Upgrade Advisor:** analyze an imported real deck, propose affordable, constraint-aware cuts and adds, and retain user preferences.

## Acceptance gates for future work

1. Run the full `npm test` suite and preserve all existing API/UI features.
2. With a genuine cached public Scryfall snapshot, run `node tools/compare-v081-v082.mjs <benchmark-cards.json.gz>` (the script applies to archived earlier versions; use `node tools/compare-v089-v0810.mjs` for the latest synthetic A/B test). Verify deck legality, exact 100 cards, price and bracket policy; inspect actual exported 99 + commander lists.
3. Check `test2` through the normal imported-deck Spellbook workflow. Count named and template matches based on **actual API variants**, not a fixed expectation of 10.
4. Investigate generic replacements and their zone/mana prerequisites in the game rules; static card inventory is not executable gameplay.
5. Record known fixture origins/limitations, not invented price snapshots or claimed live-card benchmarks.

### v1.1.2 pricing integrity checkpoint

- [x] Filter non-playable printings before choosing a lowest observed EUR source.
- [x] Separate Scryfall EUR, modeled EN NM and user-provided EN NM quote snapshot.
- [x] Itemized deck price audit; fail closed on unknown card, missing price or final cap breach.
- [x] Optional actual-cart reference and extra-budget full regeneration with session comparison.
- [ ] Obtain verified live Cardmarket English NM offers and multi-seller shipping where officially available and permitted.
- [ ] Calibrate tiered EN NM estimate against diverse verified per-card quotes before calling it predictive.
- [ ] External real-Scryfall budget and EDHCheck/EDHPowerLevel validation after user refreshes printing provenance.
- [ ] Build durable saved-deck history and in-app guided strategy-preserving upgrade flow.

The functional-planning and paired-development baseline is documented in [functional deckbuilding](FUNCTIONAL_DECKBUILDING.md). Future extensions include more Oracle event patterns and opponent-aware playtest comparisons.

Architect now surfaces optional strategy suggestions for recognized commander abilities. Additional mechanics can extend this catalog as coverage grows.

Bundled combo examples are reserved for inventory review and rules checks. Keep recommendation retrieval independent of curated example IDs.
