# Commander-specific deckbuilding

In AI Architect, enter the commander or import the current deck. Set bracket, budget and ownership, describe the theme, and enter exact required and excluded card names. Set a land count and enable unique land names only when the deck needs that restriction. Count each physical land slot once, including playable land backs. Review the proposed deck or swap against the current list before accepting it. Export the validated list for Archidekt.

The advisor receives selected-price candidates with printed event connections, finite search pools and competing searches. A matching trigger describes a possible interaction. Its timing, payment, zone, legal target and outlet still matter. The local strategy builder uses connections to break ties. Unknown card text can still represent useful interaction or a win path. The event matcher covers common printed patterns and does not interpret arbitrary Magic rules. Free-text preferences guide the advisor. Explicit card and land constraints receive deterministic checks.

Collection estimates distinguish full value, owned basics, confirmed collection credit and remaining purchase cost. Only copies needed by the list consume credit. The ledger supports a separate hypothetical transfer scenario programmatically. Estimates omit shipping and may change with the selected printing and catalog date. Partially owned multi-copy cards can receive conservative pricing during candidate construction. Bracket checks use the installed catalog and the app's supported rules. Official status depends on the currency of the data.

## Compare development

Choose trials, seed and turn horizon in the Architect lab. The default is 1,000 games. To reproduce the bundled example with Node 22, from the project root run:

```sh
node tools/compare-functional.mjs > comparison.json
```

To use your own two complete deck texts and Scryfall-derived catalog, run:

```sh
node tools/compare-functional.mjs before.txt after.txt catalog.json my-seed 10 > comparison.json
```

The two decks must share a commander. The second simulation aligns physical card slots with the first. The output records the seed, model version, sample size, horizon and assumptions. Compare ramp seen with ramp cast, missed ordinary land plays, spendable mana, commander deployment and access to printed engine connections. Record those same events during playtests if comparing with table performance.

The regression fixture uses actual paper card records and EUR estimates from a November 28, 2026 snapshot. Its 40 distinct land names include Field of the Dead and Glacial Chasm. The after list swaps Rampaging Baloths for Elvish Mystic. With the default seed, 42.2% of baseline games and 44.3% of revised games cast ramp by turn three. The mean commander cast turn among successful deployments was 5.96 and 5.91 respectively. These observations cover this fixture and policy only.

The model draws on turn one, allows the free multiplayer London mulligan, and uses a bounded keep policy. It assumes no opposing interaction and only tracks supported mana and graveyard actions. A seven-name board milestone counts distinct lands while the commander is deployed. Unsupported combat, dredge decisions, triggers and outlet conversion require rules review or actual play. An optional final JSON scenario argument to the comparison tool evaluates specified land-entry and token events separately from simulated games. Read the supported event fields in src/landfallEvents.mjs. Event totals describe only the supplied board and resources.
