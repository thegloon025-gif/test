## 1.2.10 — Neutral combo discovery

- Architect draws package examples and budget investment candidates from discovered records. Bundled rules evidence remains available during deck checks. Compact infinites no longer receive a dedicated prompt slot.

## 1.2.9 — Explore commander strategies

- Selecting a commander surfaces optional play patterns in AI Architect. Each suggestion describes the plan and carries into the build alongside free-text preferences.

## 1.2.8 — Commander-specific functional analysis

- Retrieve candidates from printed commander interactions, validate explicit land and card constraints, separate collection credits from gross value, and compare seeded mana development across a chosen turn horizon. See [functional deckbuilding](docs/FUNCTIONAL_DECKBUILDING.md) for scope and reproduction.

## 1.2.7 — One-click connected upgrades

- Run the connected Architect directly from the Upgrader and export its combined, locally validated result. Per-package review and the original input remain available.

## 1.2.6 — Connected Architect model defaults

- Automatically prefer discovered Sol models for drafts and Astra models for upgrades and revisions. Enable the first validated deck’s review by default. Started requests record the actual model in local history. Reasoning effort follows the connected SDK default.

## 1.2.5 — Opening mana and tapped lands

- Architect builds consider affordable land swaps even at the ceiling when a swap opens a turn-one or turn-two printed cost in the deck. The targeted pass retains source colors, land types and supported packages.
- Generated and imported Builder lists show the chance that both lands in an exactly-two-land opening seven have forced tapped entry. A per-cost breakdown checks both land orders and reports coverage for supported sources.

## 1.2.4 — Paper Commander card choices

- The Architect receives additional verified, on-color catalog names for substitutions. Deck selection and final validation reject digital-only and Arena-rebalanced records, including stale records with conflicting format flags.

## 1.2.3 — Architect slot repair and Archidekt text export

- Builder and Upgrader TXT downloads use Archidekt quantities, group repeated basics and mark the commander on the first line.

- A generated deck with one unavailable main-deck card can use the existing local slot repair. The budget review names the original line and its replacement. Manual imports can opt in.

## 1.2.2 — Optional 7% budget allowance

- Show the maximum beside the budget control. Apply the allowance once to a deck target or an upgrade purchase budget, rounded down to the cent.

## 1.2.1 — Architect budget repair

- Architect budget repair checks cheaper spells with matching rules and mana costs, interchangeable combo support, and lands that preserve mana channels with a limited tapped-entry tradeoff. Failed builds show the remaining shortfall and retain each bracket’s editable draft.

## 1.2.0 — Deck library and player tools (unreleased)

- Save and branch single-commander deck versions, compare cuts and additions by role and win path, and track incremental spending. Open versions in the Upgrader or export for Archidekt and Moxfield.
- Import a quantity-aware local collection, reserve copies, and use available stock for purchase budgets. Preview bracket swaps and practice opening hands with repeatable shuffles, manual London mulligans and four turns of play.
- Gate local API requests consistently and require a session token for mutations. Split the fast and slow test commands and verify exported pricing in the benchmark runner.

## Unreleased precon upgrades

- Find a stock Commander precon by product name, set code or commander and load the list into the Upgrader. The bundled MTGJSON snapshot works offline. Secret Lair products can add their SLD card names to the cut locks.

## Unreleased Architect win conditions

- Analyze the commander and final 99 for direct wins, resource loops needing a payoff, conditional finishes, value engines and incomplete packages. Expand a line to inspect its starting state, payments, execution, selected Oracle text and source.
- Group equivalent variants and show shared pieces. Generated decks, plain-text or JSON imports, reviewed Upgrader lists and public deck imports use the same report.
- Include win-path findings in revision evidence and check proposed revisions for lost finishes. The seeded goldfish reports named-piece access and supported starting states separately. Full combo execution is shown as “Not modeled”.
- Use shared mana production rules for combo witnesses and include required doublers and land Auras in the line. Check the enablers for alternate wins. Repercussion lines include a per-player damage calculator.

## Unreleased Architect usage resume

- Resume the connected plan after a ChatGPT quota reset with explicit confirmation in the connection panel. Keep the daily local attempt count and display local exhaustion separately from the provider stop.

## Unreleased Architect revision assessment

- Match shared cards across paired shuffles when comparing an optional revision with its original deck.
- Recommend a revision only when the paired trials support a meaningful modeled gain and show no material regression. Keep the original active and show the evidence for AI candidates that fall short.
- Display previously missing deltas for early ramp, mana after casting the commander, opening hands, and mana curve.

## Unreleased Architect draft repair and cEDH budgets

- Complete a fully resolved 99-card Architect draft with a legal, priced card chosen for its role in the deck.
- Look for coordinated cheaper substitutions when an initial draft exceeds its ceiling. Validate and export the completed repair as a whole.
- Add Bracket 5 budget ranges through €4,000 and an Open budget option for generation, analysis, and export.

## Unreleased Architect card quality review

- Review the entire draft for common printed casting and activation requirements, commander synergy and actual card advantage. Surface supported roles, situational cards and unresolved findings in the Architect result.
- Use those findings to make affordable replacements even near the budget ceiling. Reconcile each accepted swap with the selected pricing mode, preserve known combo routes and retain the bracket's legality gates.
- Let optimized drafts recover from an over-budget estimate when a cheaper swap preserves supported functions. Show the draft's issues and the reasons for the swaps.

## Unreleased cEDH

- Add Bracket 5 generation, analysis and TXT export. Tune the competitive profile for early mana, interaction and compact win routes within the selected budget.
- Allow declared Bracket 5 lists in community deck discovery and research.
- Add a commander rankings tab with EDHTop16 links and an optional TopDeck tournament feed. Show sample coverage, entry share and recorded win rate.

## Unreleased Architect Bracket 3 export

- Report two-card infinite combos in Architect’s combo analysis and allow validated Bracket 3 lists containing them to export.

## Unreleased Architect catalog setup

- Show the database download or refresh step in Architect when its local catalog is unavailable or needs updated printing data.

## Unreleased Architect budget optimization

- Reinvest spare budget after a connected Architect draft passes validation. Evaluate land, ramp, tutor, protection, draw, interaction and win-route upgrades using the selected catalog and cached combo evidence.
- Retain supported deck functions and known combo packages. Revalidate the 100-card list, bracket restrictions and exact-printing total after each accepted pass.
- Show the ceiling, starting and final estimates, remaining budget, and why candidates were accepted or rejected. Manual import can opt into the same review.

## Unreleased Architect-first deckbuilding

- Put Architect generation and TXT export in the main workflow. Move local generator controls and results under Advanced.
- Add 100, 500 and 1,000-trial seeded goldfish comparisons, published combo availability and modeled starting conditions.
- Simulate suggested revisions on the original seed and disclose cost, consistency and combo changes before a user can adopt them.

## Unreleased Architect sign-in

- Open ChatGPT authorization from the browser's sign-in click, keep a visible fallback link during authorization, and show setup or connection errors beside the button.
- Cancel pending sign-in from the same panel. Connected sign-in uses the official DevKit and Windows credential storage.

## Unreleased combined deck generation

- Generate separate Bracket 3 and 4 decks in one run, with per-deck pricing and export validation, shared commander and color combo research, and bracket-specific construction.
- Switch between the results to inspect and export either deck. Report individual generation failures and compare extra-budget revisions within the same bracket.

## Unreleased ranked public deck discovery

- Default public deck search to combined Brackets 3 + 4, with independent B3 and B4 options, declared bracket checks and exact cardlist deduplication across sources.
- Check every verified candidate against the locally cached Commander Spellbook bulk snapshot. Show two- and three-card matches, direct and delayed wins, engine outcomes, and setup requirements.
- Rank with a shared structure, mana, budget and bounded combo score. Discount redundant routes and surface unavailable or partial combo coverage while preserving the active EUR budget and pricing assumptions.
- Stream search progress and preserve source imports, the bracket-specific generator, and its saved community and EDHREC research.

## Unreleased Architect strategy evidence — still 1.1.5

- Replaced alphabetical candidate context with commander-specific package/function retrieval, cached source structures, published combo prerequisites and exact selected-record price options.
- Added read-only ledger/dependency/independently audited mana-hand observations after hard checks, specific warnings and explicit user-directed strategic revision. Builder requests do not automatically repair; Upgrader acceptance, authentication and financial safeguards remain.
- No external power claim, version bump, merge, release or production selection change. See docs/ARCHITECT_STRATEGY_EVIDENCE.md.

## Unreleased optional ChatGPT Architect — version remains 1.1.5

- Added an opt-in official pinned DevKit adapter with Windows DPAPI storage, model discovery, strict confirmation/quota/session guards and bounded advisory jobs. No API-key or paid-provider route.
- Added manual copy/import with shared local Builder/Upgrader verification and separate package approval. Native Windows sign-in and live account/billing remain unverified; unsupported secure storage fails closed.

## Unreleased experimental Upgrader (version remains 1.1.5)

- Added explicit local UI import, score-free atomic proposal review, incremental acquisition costing, ownership/resale assumptions, undo and validated 100-card export.
- Reuses frozen read-only ledger/goldfish; builder integration remains NOT YET. No automatic migration or paid dependencies.

- Added offline score-free functional shadow probes, physical-dependency analysis and counterfactual ablations; production selection remains unchanged. See docs/FUNCTIONAL_SHADOW.md.

## Unreleased shadow job ledger — still 1.1.5

Adds a local read-only, score-free card-job ledger, plan-specific obligation observations and destructive-mutation diagnostics. No construction/selection integration or export changes. The isolated legacy guard refuses incomplete direct/fallback outputs while preserving valid strategy-first construction. Generated evidence and private reference analysis remain separate. See docs/SHADOW_JOB_LEDGER.md for supported/unsupported/unknown semantics, limits and proposed migration of the six scalar decision points. No release or gameplay-power claim.

## Unreleased — Stage 11/12 integration (draft PR #9)

- Validate the exact Stage 12 branch before changes; preserve conflicting local
  observations, explicit unknown source age and non-ranked examples. Rebuild
  persisted derived data, bound reads, use unique atomic writes and exercise
  real CLI imports with paths containing spaces. No network EDHREC adapter or
  recommendation-statistic production ranking.
- Discover bounded Oracle-backed engine hypotheses without commander-name
  presets or private reference lists. Describe actual supporting cards,
  sacrifice costs, material, death outcomes, multi-role dependencies and unknowns.
  Reject conditional reduction assumptions and repair zero-MV discovery ordering.
- Preserve prior preferred/mana/access refinement opportunities and offer a
  fourth bounded turn to a screened source alternative. Protect distinct
  relationship capabilities during complete-candidate pruning; keep uncertainty
  and the existing comparator explicit rather than inventing a new power score.
- Reject unsupported native-engine removal: simple generic role dominance no
  longer certifies replacing selected life/sacrifice/Treasure conversions.
  Preserve physical-card equivalence across printing aliases and explain
  quarantined proposals. Correct observed spell-type/MV prerequisites; unparsed
  target/zone qualifiers remain unknown instead of earning generic cast credit.
- Add audited complete alternatives and a text-only Why this deck comparison
  view. Add explicit basic-land valuation and optional €4 effective hard maximum,
  consistent construction, reconciliation and original-target regeneration.
- Add frozen-input generation, held-out reference preprocessing, independent
  receipt audits and browser/API workflow tools. Historical measurements and
  original caches remain unchanged. No version bump, merge, release, Pod
  activation, PR #4 stateful gameplay ranking or automatic upgrader.

## Unreleased — Stage 10 automatic commander research (draft PR #6)

- Independent commander-containing Spellbook discovery works without Archidekt sources, with live nullable-total pagination, useful partial results and honest stale-cache fallback.
- Add capped local-color/legal advisory suggestions separately from constructor variants; preserve bracket, source, combo and exact-pricing safeguards.
- Show separate candidate/source-inventory counts, retrieval provenance, cache age, unknown coverage and local catalog evidence in the browser.
- Add scoped cache validation, streamed size limits, shared Spellbook pacing, serialized library writes and focused regressions. Version stays 1.1.5; no merge, release or external power claim.

## Unreleased — combo execution requirements and fixed-cache B3/B4 benchmark

- Preserve standard combo gates and record the requested Pod High-Power rules separately as v1.2 requirements. Cached loop data does not establish reliable timing; no pod profile or pod-approved export is silently enabled.
- Add structured execution-requirement audits for complete and proposed infinites in both constructors. Preserve quantities, commander participation, zones/states, full steps, true-colorless payments, template requirements and resource/outlet review. Expose the requirements in browser disclosures.
- Flag alternate-face setup, including transformed Enigma Jewel / Locus prerequisites; do not mistake a cheap front face for a deployed back-face engine. Timing and win conversion remain unknown/unverified.
- Add a read-only fixed-cache Ulalek B3 High / B4 Optimized benchmark and exact-printing exports, plus an explicit turn-six mana-ledger example whose draw order is assumed and whose reliability is unknown. No power gain, combo execution certification, version bump or release is claimed.

## Unreleased — PR #2 functional restoration and deployment evidence

- Restore deficient complete investment paths with bounded coordinated fixing, sustained mana, protection and answer packages; reserve evaluations for repairs and retain native supported infrastructure, combo locks, source spines and exact-printing/budget gates.
- Record explicit coverage floors instead of protecting every surplus count. Preserve all raw true-colorless output; reject paid level mana and false board-wide protection assembled from unrelated Oracle clauses.
- Compare surviving complete strategies using separate deterministic deployment probes, including exact colored/hybrid/true-colorless payment after setup and commander optional payment. Preserve distinct engine channels; only paired significant nondecreasing endpoint improvements prune alternatives. Incomparable strategies still use the legacy scalar; no price or spending merit.
- Add restoration/payment/deployment regressions and trace accepted repairs and complete candidate selection reasons. Validation and remaining risks: `benchmarks/restoration-followup-VALIDATION.md`. PR #2 stays draft; no release or external gameplay improvement is claimed.

## Unreleased — PR #2 strategy support and card-access follow-up

- Keep tutors, cascade streams, cast copying, passive/activated trigger copying and cost reduction distinct in complete-deck dominance. Generic role surplus can no longer hide the loss of these supported capabilities; surplus-only advantages cannot prune an independent strategy after coverage targets are met. No price bonus is added.
- Recognize chosen-type enter-or-attack draw, singleton creature-entry draw, combined entry/cast triggers and eligible top-library spell access. Preserve conditional classifications and reject unsupported coven, Class-level, emblem, same-name, payment, combat-only and temporary effects.
- Apply post-draw power conditions and account for zero-MV reversible casting faces in engine discovery without altering pricing records.
- Reserve bounded discovery slots by engine family and expose named support, frontiers and complete-candidate dominance edges. Add an exact-candidate replay tool and regression coverage.
- Continue draft PR #2; fixed-cache comparisons and remaining quality risks are recorded in `benchmarks/engine-followup-VALIDATION.md`. No improved external power is claimed.

## Unreleased — coherent multi-card investment and regression tracing

- Preserve the user's actual €108.02 Ulalek list and real-world evaluator regression as historical evidence, without claiming price equivalence to v1.1.1.
- Add bounded atomic two/three-card investments and spell/land packages. Compare supported full-deck functions before falling back to the old scalar score; spending earns no bonus.
- Protect original true-colorless capacity, combo commitments, functional coverage and exact-record budget gates; require mana support for additional expensive threats and prevent ramp overprovision.
- Reject unsupported/delayed/quoted mana and conditional, temporary, consumed or self-replacing draw as reliable engines. Expose accepted packages and bounded rejection traces; preserve the existing research/pricing/Windows flows.
- Retain structural source ordering, add the complete re-invested reference as a candidate, and bound expensive package expansion to three candidates.
- Add synthetic regressions and read-only replay tools. See `docs/COHERENT_INVESTMENT.md` and `benchmarks/coherent-investment-VALIDATION.md` for actual results and limitations. No gameplay improvement is certified.

## Unreleased — bounded budget-search portfolio

- Compare completed quality, intermediate-investment and value paths with the unchanged deck, using existing strategy/deck evidence. Permit cheaper improvements and continued upgrades at the cap; remove spending bonuses.
- Reject swaps against the proposed whole deck, preserving support and fixed-land mana evidence; retain pair-specific alternatives and count land Game Changers. Sum exact selected-record costs throughout.
- Correct draw-step-only triggers counted as card advantage and restricted creature exile counted as broad removal, with Oracle-shaped regression cases.
- Preserve existing efficient ramp through a ten-source floor and protect explicit high-output cheap sustained mana after a real-cache card review exposed an unsafe acceleration cut.
- Cache unchanged selection-limit counts within each generation request without changing gate semantics. Preserve the Windows launcher, v1.1.5 baseline, pricing provenance, integrations and legacy fallback.
- Add adversarial portfolio, budget, combo, support, legality, mana and pricing regressions plus a cached four-commander comparison tool. These are not certified gameplay improvements or new external scores.
- Audit and local validation instructions: `docs/BUDGET_SEARCH_AUDIT.md` and `benchmarks/budget-search-VALIDATION.md`.

## v1.1.5 — Full-budget opportunity optimization (2026-10-21)

- Strategy-first decks now run a guarded, bounded, quality-increasing budget investment stage **after** jointly choosing spells and lands. This fixes the v1.1.4 behavioral gap where the constructor remained biased toward cheaper cards even with €80–€120 spare. It seeks improvements, not arbitrary spending.
- Acquisition cost is no longer a stand-in for card quality during upgrade selection; extra EUR spend is only permitted if a replacement has positive strategic utility and whole-deck heuristics do not deteriorate. Price-based preference among near-equal *full candidates* is mild, not a forced spend.
- Preserves exact selected printings and budget reconciliations, singleton legality, role floors, demonstrated positive card advantage, combo package commitments, Bracket 3 no-known-compact-infinite policy, response ceilings, conservative casting checks, and source-deck strategic structure. Land selection stays unchanged by the new improvement stage.
- New transparent `budgetInvestment` report and browser checks show estimated before/after price, swaps, remaining budget and explicit limits. User-supplied Cardmarket EN NM data and modeled estimates remain distinct.
- New bounded synthetic regressions demonstrate an affordable stronger €75 card being selected instead of cheap filler, an over-cap premium being rejected, no forced spending when improvements are unavailable, retained combo commitments and B3 compact-combo prevention. 53 targeted tests across 11 files passed, including prior pricing and strategy regressions. External power improvements and real Scryfall-backed catalog results still require user testing.

## v1.1.4 — Source screening, timing evidence & commander-category export (2026-10-21)

- Added `src/sourceQuality.mjs`: structural feasibility evidence for previously validated bracket-matched public decks. Screens card-role composition, early usable ramp, direct versus conditional draw, interaction, lands, costly threats, dependency warnings and missing catalog cards; **not** a win-rate or EDH power score. The auto-research selector now considers structural evidence alongside creator diversity, duplicates, price proximity and legality. Full community-source templates are ranked by quality when their bracket and commander match.
- Added `src/playabilityEvidence.mjs`: separates <=2 mana repeatable ramp, three-mana ramp, one-shot Spawn/Scion/Treasure bursts, expensive threats, and fractional card-flow access. Strategy scoring rewards efficiently supported higher curves and discounts high-cost/unsupported conditional draw instead of penalizing Eldrazi solely for a high average mana value. These are observable timing *proxies*, not turn-by-turn games.
- Generated deck API/UI now shows those timing metrics. Automatic research reports the first few screened-source metrics so source selection is auditable.
- Added separate `Copy Archidekt category list` export using `1x Commander Name [Commander]` and `1x Card Name` rows. The original Moxfield-compatible export is unchanged; Archidekt may still require selecting the commander in its UI. No authenticated push or silent claim that importer behavior is guaranteed.
- Preserved v1.1.3 final exact-printing price reconciliation, eligible-printing rules, hard EUR cap, combo/legality gates and local fallback.
- **EDHREC automatic JSON scraping is not included.** Its published terms restrict automated data acquisition and use to build competing services; authorization is needed before a live EDHREC provider can be shipped. Archidekt + Scryfall remain the automatic inputs. No external power-rating gain or Cardmarket EN NM offer verification claimed.

## v1.1.3 — Final export pricing identity repair (2026-10-21)

- Fix an export pricing identity mismatch detected in real use: generator spent €182.50 but final audit incorrectly reconstructed €228.93 for a €191 cap. The v1.1.2 audit used a last-write-wins catalog map keyed only by displayed name; duplicate names can resolve to a different Oracle/printing record and a different price.
- Both constructors now attach a non-serialized provenance record of the **exact** selected cards/printings. The final audit verifies every exported line against that original identity, selected price, and the active catalog ID/printing; it still fails closed for unpriced, overbudget, corrupted, or mismatched data.
- Direct audits lacking generator provenance now reject ambiguous display-name matches instead of silently selecting the first/last price.
- New regression tests verify same-name/different-price records, expensive selected copies, mutated record/printing detection, correct full-deck audits for both local constructors, and preservation of provenance through fallback object spreads.
- The existing eligible printing and modeled English-NM pricing policies are unchanged. This fixes **internal price agreement**, not verified Cardmarket purchase prices; refresh the Scryfall catalog if upgrading from pre-v1.1.2.
- Limitation: the exact cause of the user's specific €46.43 discrepancy cannot be proven without their locally cached catalog. The repaired code addresses the demonstrated class of mismatches.

## v1.1.2 — Printing eligibility, transparent EN NM estimate, extra-budget regeneration

- Screen Scryfall **printings** before selecting lowest EUR by Oracle ID: no World Championship/gold/silver-border, acorn, digital-only, non-English, or oversized copies. Selected eligible printing source metadata is saved for review. Existing v1.1.1 cached pricing is explicitly labeled unaudited until re-sync; known `wc*` cache prices are masked.
- New optional **Modeled EN NM estimate** pricing mode adapted from the user's provided `pricing.zip`. It is a clearly labeled piecewise heuristic—not Cardmarket inventory, a live quote, or a verified cart. The existing CSV-based EN NM mode remains separate.
- Final 100-card export receives a server-side price ledger and hard count, budget and total reconciliation. Any missing, discrepant or over-budget selection fails closed.
- New collapsible per-card price/set breakdown with Cardmarket English NM search links.
- New **Regenerate with extra budget** option: optional user-entered actual cart total (informational only), original cap plus extra euros, full-deck regeneration and before/after list comparison. Preserves old deck text in-session, does not fake improvement or alter card-level costs based on one basket number.
- Pricing unit regressions and server smoke test. Full source in `benchmarks/v112-VALIDATION.md`.

# Changelog

## v1.1.1 — Automatic research → combo evidence → generation (2026-10-21)

- Added `src/autoResearch.mjs` for bounded (36 preview / 24 detailed / 8 newly saved) on-demand public Archidekt research with commander/bracket/legality checks, duplicate handling, creator-diversity selection and price-relevance estimates. Manual imports stay optional; never treat title or popularity as a quality score.
- Added `src/researchFlow.mjs`, connecting Generate to fresh source imports, one cached/verified Commander Spellbook source check and finally the existing strategy-first generator. One Generate click defaults to that online workflow, using only commander, budget and bracket with optional advanced settings.
- Successful commander/bracket searches are reused for six hours in one server session. Failures preserve saved examples/local fallback and report why online research did not finish. Local-only A/B turns network research off.
- UI and API show verified/rejected source counts, combo check status and note that Spellbook inventories are not game-state verified; no automated EDHCheck/EDHPowerLevel integration yet. The upgrader remains planned, not part of this release.
- Added regressions for discovery correctness, rate limiting, live-to-saved handoff, one-source combo provenance, offline fallback, wrong-bracket exclusion and search reuse. No claim of externally verified stronger decks.


## v1.1.0 — Independent strategy-first whole-deck construction (2026-10-21)

- Adds `src/strategyFirst.mjs`: independently selects each candidate's spells and lands, either adopting a broad bracket-matched public source skeleton or building a local archetype from scratch. Community source spells and lands are counted separately and attributed; unrelated/unknown-bracket decks cannot seed candidates.
- Adds tactical role scaffolding, real `{C}` and colored-source considerations, too-many-three-mana-rock penalties, conditional-engine support warnings, hard singleton/Game Changer/budget/snow/selection gates, candidate evidence and deterministic full-deck comparison. Reuses existing Spellbook package proposals on an atomic and optional basis.
- The v1.0 constructor remains available through `constructionMode: legacy` and in the browser. `constructionMode: strategy-first` is the new UI default; the old engine remains a comparison/reference and automatic fail-safe for mechanically invalid or markedly inferior candidates.
- UI reports independent candidate counts, selected source, source-template spell/land counts, legacy and selected **internal** quality scores. Does not claim stronger EDHCheck, EDHPowerLevel, game wins or official bracket compliance.
- Seven new focused synthetic tests for independent full construction, B3 source spell+land use, all hard invariants, deterministic selection, bracket isolation, manual source preference and compact infinite-combo rejection. **123/123 tests passed.** See `benchmarks/v110-VALIDATION.md`.

## v1.0.0 — Community-informed package construction (2026-10-21)

- Added `src/communityConstruction.mjs` to produce multiple bounded **nonland strategy seeds** from the v0.9 local evidence engine, restricted to the selected commander and declared bracket. Candidate signals consider sample size, independently identified creators, source provenance, card availability, conservative mechanical utility and pricing. They are **observations, not measured power**.
- The generator now commits eligible recurring **multi-card packages as units** after functional role reserves and before the existing strategy/combo/filler stages. Package members (including already-selected cards) remain protected against the budget reinvestment and whole-deck optimizer. Standalone pre-existing community staples are not automatically locked.
- Implemented atomic combined validation for Game Changers, singleton/export names, mana curve, instant/counter ceilings, castability, support dependencies, role capacity, final deck size and budget; infeasible groups are skipped with reasons instead of half-added.
- Added `Community-informed` and `Local-only baseline` modes plus source-supported strategy selection, API research options (`/api/community/build-options`) and on-deck transparent construction diagnostics. Existing Scryfall cache, recorded Spellbook variants and price policy remain unchanged.
- New `tests/v100-construction.test.mjs` demonstrates strategy selection, bracket filtering, source attribution, real effect on the exported deck vs local-only, preserved atomic packages, deterministic 100-card exports and cumulative Game Changer rejection. Uses a **synthetic fixture**, NOT genuine power scores.
- Important limits: land-containing community packages are not added as atomic units by the new nonland package seeder; mana construction and later land swaps remain heuristic. A/B deck power must be checked independently on the user's real Scryfall catalog. Public decks and inferred packages may still be poor.
- **116/116 Node tests passed** with bounded concurrency, zero failures. Server/UI smoke passed using an empty cache; genuinely higher external power remains unverified. See `benchmarks/v100-VALIDATION.md`.

## v0.9.0 — Community Knowledge Engine (2026-10-21)

- Replaced naive per-commander co-occurrence statistics with a locally computed evidence model using **deduplicated Archidekt 100-card lists**, Wilson inclusion intervals, **sample-size-shrunk co-occurrence lifts**, transparent per-package source decks, and provisional confidence tiers. Never equates popularity with play quality.
- Suppresses generic-staple false positives **only when enough other-commanders data is available in the same bracket scope**; missing reference samples are explicitly shown as unknown, not fabricated. Excludes catalog-confirmed basic lands from package signals.
- Builds **bounded recurring two/three-card packages**, using actual shared deck observations instead of guessing mechanical combos. Retains the existing Commander Spellbook combo library as a separate validated source.
- Replaces transitive/chaining archetype grouping with deterministic complete-link similarity clusters and characteristic nonuniversal cards.
- Adds manual Archidekt search pages 2/3 with per-page scoped cached previews and secured selected-list imports; page choice cannot silently authorize a different import search. Preserves rate limiting, public URL constraints and all existing imports.
- Updates UI to show provenance, sample breadth, reference-data availability, adjusted vs raw pair lift, caveats and package evidence. **This does not alter automatic deck construction**: true community-informed generation is planned for v1.0.
- Adds `tests/v090-knowledge.test.mjs` for copied-deck handling, staple baselines, bracket separation, cluster bridges, sample uncertainty, package provenance, basic-land suppression and page-scoped discovery. **113/113 automated tests pass**; local server/UI/API smoke passed.
- **No live Archidekt or full Scryfall-backed external-power result is claimed.** See `benchmarks/v090-VALIDATION.md`.

## v0.8.11 — Role evidence and demand-aware mana refinement (2026-10-21)

- Corrects the overconfident role reports that rated nearly every draw mention and restricted answer as effective. `src/roleEvidence.mjs` distinguishes positive draw, cantrips/conditional engines, broad answers, conditional interaction and dedicated shields. New cross-deck dependency evidence checks spell-cast, cycling and artifact payoffs.
- Reweights the bounded complete-deck scorer toward verifiable positive function, reducing the reward for narrow interaction, unproven cantrips and unsupported conditional engines. Protects achievable strict positive-draw, broad-answer and shield floors during swaps.
- Adds `src/manaBaseOptimizer.mjs` to improve land choices against selected spells' color requirements under budget, singleton, colorless and snow-feasibility safeguards. Previously land slots were frozen.
- Updates UI diagnostics to distinguish strict evidence from broad legacy matches and disclose land swaps. Keeps prior local import, combo, legality, pricing and export infrastructure.
- Independent tests and synthetic v0.8.8 reference comparison included. **Does not claim improved real-world power without a true Scryfall catalog and external evaluation.** See `benchmarks/v0811-VALIDATION.md`.


## v0.8.10 — Deterministic whole-deck portfolios (2026-10-21)

- Builds on v0.8.9: existing deck construction, offline Spellbook library, Archidekt import/discovery, € budgets, pricing distinctions, power targets, export singleton checking, and quality audits preserved.
- Adds `src/wholeDeckOptimizer.mjs`: independent, card-name-neutral scoring of complete 99-card decks across resources, proactive commander strategy, resilient interaction, mana efficiency, mechanical support and *diminishing* combo-network rewards.
- Compares an unchanged baseline against three deterministic, bounded refinement portfolios: cohesion, tempo and resilience. Shortlist pruning limits costly whole-deck evaluations so generation stays local and responsive.
- One-for-one proposals cannot erode baseline-supported functional/strategy role floors, locked Spellbook components, spell/land balance, Scryfall EUR cap, eligible Game Changers, selected-land castability or canonical singleton names. B3 cannot newly create an early compact infinite; B2 cannot newly add an infinite combo from recorded variants.
- Exposes the chosen candidate, number of validated swaps, and before/after **internal heuristic scores** in the UI/API; explicitly NOT an external rating or a gameplay simulation.
- Frozen v0.8.9 generator and independent synthetic test cases; real v0.8.9 B3/B4 screenshots recorded with correct site names. **99/99 automated tests passed**, and the v0.8.10 server/UI version smoke test passed. External gameplay power improvement remains unverified. Benchmark limits are in `benchmarks/v0810-VALIDATION.md`.


## v0.8.9 — Strategy-balanced selection, narrow-answer ceilings, snow casting gate (2026-10-21)

- Built directly on v0.8.8. Archidekt discovery, saved Spellbook variants, bounded combo packages, B3 High/B4 selection, pricing modes, and singleton/export validation remain.
- Added `src/selectionPolicy.mjs`: skip spells with a mandatory `{S}` casting cost when the **selected** mana base has no mana-producing snow lands. Validate before selection, during combo-package commitment and budget upgrades, and inspect final exports. This does NOT claim general spell-execution verification.
- Distinguish narrow activated-/triggered-ability counters, other restricted counters, taxing permission and broad counters. For cast-a-creature / cast-a-tribe plans, reserve room for actual strategy cards by capping instants (20), counters (4 for B3, 5 for B4) and narrow counters (2). Do not impose the same instant cap on spell-centric commanders. Maintain real interaction and shielding floors.
- Treat single-card cantrips separately from multi-card/repeatable advantage in quality scoring; reward cards that intrinsically support the commander's trigger, regardless of specific commander identity.
- Expose selection totals and unmatched `{S}` checks in the in-app gameplay audit. Added five regression tests including a combo-package injection attempt and a frozen v0.8.8 synthetic A/B comparator.
- Automated suite: **96/96 pass** in the build environment, on synthetic and recorded-data fixtures. A/B tests improve the selection constraints but do NOT establish a higher EDHCheck/EDHPowerLevel score or real Scryfall-card deck quality. See `benchmarks/v089-VALIDATION.md`.

## v0.8.8 — B3/B4 overlapping combo-network construction (2026-10-21)

- Replaced the single, late Spellbook package commitment with bounded **multi-package network selection** after mana, interaction, draw and shielding safeguards but before commander-engine and filler selection. This gives interconnected, synergistic pieces an opportunity to enter the 99.
- Added `src/packageNetwork.mjs`: evaluates distinct noncommander shared pieces and how many other vetted variants become inventory-complete with a new inclusion. Candidate source must be user-verified on-demand Spellbook data; no paid AI, background API, invented combos, or commander-specific decklists.
- B3 High can select up to three packages / six new cards. B4 can select up to four / eight, includes efficient support-card weighting and allows a narrow compact colorless-mana package when the commander explicitly needs `{C}`. These are heuristic playstyle policies, NOT independently certified official bracket compliance.
- Added new upper bounds to protect commander engine quotas, land/spell counts, budget, singleton names, color identity, Game Changer count, and late-curve caps. Chosen combo pieces stay locked from the reinvestment pass.
- Browser shows v0.8.8 and combo-network statistics, clearly flagged inventory-only. Bracket 3 High selection restores automatically when switching back from B4. Version mismatch detection retained.
- Added frozen v0.8.7 reference and `tools/compare-v087-v088.mjs` synthetic A/B; tested bracket 3 High and 4 and no-Spelbook-data fallback. Existing snapshot regression expectation updated to accept any matching 4–6 MV Eldrazi template rather than a specific fixture name.
- Full automated suite: **91/91 passing** on local and synthetic/recorded fixtures. Local server smoke test reported separately in validation. **Not externally verified:** real generated score increase, full user Scryfall catalog / Cardmarket EN NM pricing, or gameplay execution of any infinite loop.

## v0.8.7 — 2026-10-21 — High Bracket 3 Power Target (experimental)

- Added a Bracket 3 power-target selector (Balanced / High), with High chosen by default in the browser for stronger upgraded decks. Existing API consumers default to Balanced; non-Bracket-3 generation is unchanged.
- High ranks truly efficient early ramp, direct commander protection, practical spot removal and reliable card advantage above conditional taxing counters or unrelated filler. It reserves dedicated supporting roles **before** selecting the commander engine and preserves those quotas through budget-reinvestment swaps.
- Raised the potential five-color nonbasic budget ceiling for High and repaired demand-based basic-land allocation to use reliable mana clauses, not only produced-mana metadata.
- Added transparent high-power quality diagnostics and tests. Baseline `benchmarks/ulalek-v086-user.txt` is the actual user-supplied 100-card v0.8.6 export; one Deckcheck screenshot rated it score 23 / Bracket 3, not independent power validation.
- **87/87 tests pass**, local server smoke tested; real Scryfall-backed €191 high-B3 and Deckcheck rerun still pending. See `benchmarks/v087-VALIDATION.md`.

## v0.8.6 — 2026-10-20 — Gameplay Quality & Mana Intelligence (heuristic)

- Added `src/deckQuality.mjs` to distinguish repeatable general-purpose early ramp, one-shot tokens, Powerstone mana, true commander shielding, accessible draw and effective interaction. A conservative, offline audit reports deficits rather than certifying an official bracket.
- Reworked land scoring and colored-source reporting to discount lands restricted to unsupported creature types and Gate/Cave mana dependencies. Unconditional and conditional mana are recorded separately.
- Reserved functional interaction/draw/commander-protection slots before the commander-tribal expansion stage. The one-package Spellbook strategy, EUR budgets, curve caps, legality and v0.8.5 singleton fixes remain.
- Added gameplay-quality warnings to the UI and API, ten independent regression tests, and a frozen v0.8.5 synthetic comparison reference. **82/82 tests pass**. This is NOT a real Scryfall-backed deck strength result. See `benchmarks/v086-VALIDATION.md`.

# Changelog

## v0.8.5 — Reversible-face singleton and stale-server safeguards (2026-10-20)

- User's next Ulalek deck export still contained **two copies of Sol Ring**. Investigated v0.8.4 selection, post-build validation, and export formatting rather than declaring the prior fix complete.
- Root gap reproduced deterministically: internal catalog entries `Sol Ring` and `Sol Ring // Sol Ring` were treated as different by singleton rules, but the export formatter collapses the duplicated-face name to the same `Sol Ring`. Two focused tests initially **failed** on unmodified v0.8.4: direct singleton validation and full generator export. Both **pass** after this fix.
- New shared `exportCardName` canonicalizes only names that repeat across both faces and drives both final formatting and name-based selection/validation. Added a second independent audit of the exact output-name view before serializing the 100-card list. Do not dedupe different real front/back names or basic lands.
- App/server identify themselves as **v0.8.5** on the UI and `/api/status`; API-generated decks carry their server version. The launcher now refuses to open an already-running localhost:4285 server, avoiding silent launches of an older installation. Close old CommanderOracle server terminals before launching a new release.
- Test results: **72/72 passed** on synthetic catalogs, including the two new initially failing regressions. Local server startup/status/UI checks passed. The user's full real Scryfall cache is still unavailable to the build environment, so the exact Windows deck remains unverified until the user regenerates it.


## v0.8.4 — Commander singleton export gate and full combo inventory display (2026-10-20)

- Fixed the actual v0.8.3 generated-deck report of **two Sol Rings**. The generator previously deduplicated with Oracle IDs, but Commander restricts nonbasic English **names**. Selection and budget-reinvestment now reject a second nonbasic with an already-selected name, including catalog records with different IDs and a spare record named like the commander.
- Added `src/deckValidation.mjs`, an independent name-based singleton audit of the complete exported deck, including the commander. Rejects an invalid export rather than marking it structurally complete. Basic lands can repeat; exceptional copy counts require the card's own explicit matching Oracle-text permission. Generator does not yet intentionally build multiple-copy exception-card decks.
- Generated-deck checks now show **every reported inventory-complete combo** (up to 20 displayed), separately from the one package deliberately selected. Every result remains marked execution-unverified; source variants are not gameplay proofs.
- Added three regression tests, including an end-to-end synthetic catalog with **two Sol Ring records using distinct Oracle IDs**, a duplicate commander name, and explicit copy-limit exceptions. Independently reproduced 2 Sol Rings in the unmodified v0.8.3 generator versus 1 in v0.8.4 on the same synthetic fixture. Full suite: **70/70 passing**.
- Real user screenshot of Ulalek €191 B3 shows 125 saved Spellbook variants, Echoes of Eternity intentionally added, and three inventory-complete combinations. This demonstrates an improvement in relevant package choice but does **not** verify actual execution or the Scryfall card snapshot; the true 100-card real-catalog rerun requires testing on the user's Windows installation. See `benchmarks/v084-VALIDATION.md`.

## v0.8.3 — Template recovery and commander-aligned package ranking (2026-10-20)

- Fixed Spellbook ID parsing/persistence for template placeholders using `--N` suffixes, without accepting arbitrary IDs. Existing v0.8.2 libraries with 120 recorded Ulalek variants can now recover the five missing records from their saved cache.
- Implemented exact bounded predicate support for the observed `(t:eldrazi or keyword:changeling) t:creature mv>3 mv<7` expression, and recognized the corresponding `Eldrazi Creature Card with MV=4, 5 or 6` display name. Also supports the observed `mv<=1 (mana={0} or mana={1} or mana={C}) is:permanent` template; arbitrary expressions still fail closed.
- Added offline-only startup library repair using hashed requests derived from **verified** imported 100-card decks; no automatic requests to Spellbook, Scryfall, or Archidekt.
- Combo package selection now rejects newly added cards with no commander-specific synergy or independent utility and scores whole-package strategy alignment, existing overlap, commitment cost, commander involvement, and documented outcomes. Preserves original ramp/draw/interaction guards and exact budget/bracket rules.
- Added names/results and matched-template explanation to generated-deck checks; inventory completeness remains explicitly unverified for game-state execution.
- Added six tests (`tests/v083-repair.test.mjs`) and a reduced **user-provided actual API response** regression fixture with 10 included and 115 near variants. Full suite 67/67 passing. This is verified *response shape and local matching*, not a real Scryfall-backed gameplay benchmark. See `benchmarks/v083-VALIDATION.md`.
- Fully unattended community research, live spellbook syncing, actual bracket policy verification, and independent gameplay simulation remain future work.


## v0.8.2 — Combo-aware construction (2026-10-20)

### Added

- `src/comboTemplates.mjs`: fail-closed matcher for explicit type/subtype and mana-value predicates (including 4, 5, or 6; 4–6; bounded comparison queries). Uses castable faces rather than text mentions or transformed-only backs. Rejects unsupported Scryfall searches instead of treating them as a wildcard.
- Named-card quantity/commander-position checks plus wildcard-template inventory matching against distinct named requirements; exposes named completeness, template pending, matching candidates, and *never-verified* execution status.
- Preserves `requires`/`uses` quantities, zones, card states, Spellbook bracket tags, `manaNeeded`, `manaValueNeeded`, and prerequisites rather than dropping them.
- `src/comboLibrary.mjs`: atomic, provenance-labeled cache of normalized API variants by commander. Populated **only** after a successful on-demand `/api/community/combos` request (or a valid previously cached response). Cards/decks can be generated locally even without that cache.
- `src/comboConstruction.mjs`: optional whole-package evaluator with catalog identity, Commander legality/color identity, price, commander strategy, curve limits, game-changer limits, conservative bracket policies and limited extra card slots. The primary generator completes ramp, interaction, draw and plan roles first. Selected cards are protected from budget reinvestment swaps.
- Generator/UI reports locally known variants, selected package cards and matched template replacements, and explicitly never labels card inventory as a mechanically executable win condition.
- Frozen `benchmarks/frozen/generator-v081-reference.mjs` and reproducible `tools/compare-v081-v082.mjs` script for real Scryfall cache A/B when supplied.
- `tests/combo-construction.test.mjs` with explicit hand-checked *synthetic* regression cases; current full suite 61/61.

### Compatibility and verification

- Preserved Scryfall, Archidekt imports/discovery, manual Spellbook checks, pricing modes, B2/B3/B4, and existing UI API routes; with no library variants, v0.8.2 chooses the same cards as v0.8.1 on its synthetic control fixture.
- Existing 54 tests remain green (one template test expectation updated because a distinct commander creature is a valid inventory template match). New tests are not misrepresented as live game verification.
- **Not verified:** actual 10 included combinations for Ulalek `test2`, live Spellbook backend behavior, and real-card €191 Ulalek B3/Yuriko/Wilhelt/Light-Paws benchmark. No genuine card catalog, recorded `test2` Spellbook response, or Cardmarket EN NM offer data shipped with the uploaded archive. Outbound DNS to official card/APIs failed during build.
- The supported template grammar and conservative B2/B3 combo restrictions are heuristics; `bracketTag` values are retained without guessing an official numerical mapping. Manual rule, starting-zone, casting-permission, resource and timing review is required.

## v0.8.1 — Spellbook request repair

- Changed Spellbook request entries from card-name strings to `{card, quantity}`.
- Added camelCase/nested response support, bounded 400/422 detail messages and zero-count safeguards.
