---
type: concept
tags: [concept, dora, devops, software-delivery, metrics]
---

# DORA-metrics

> [!note]- Bronnen
> - [dora.dev — geschiedenis van de DORA-metrics](https://dora.dev/guides/dora-metrics/history/)
> - Oorspronkelijke publicatie van de vier metrics: [Accelerate](../books/forsgren-accelerate-building-and-scaling-high-performing-technology-o.md) — Forsgren, Humble & Kim (2018)

De set metrics die het DevOps Research and Assessment-team (Forsgren, Humble, Kim) ontwikkelde om software delivery performance te meten. Oorspronkelijk vier metrics, gepubliceerd in [Accelerate](../books/forsgren-accelerate-building-and-scaling-high-performing-technology-o.md) (2018): [[deployment-frequency]], [[lead-time]], [[mttr]] en [[change-failure-rate]]. Het model is sindsdien herhaaldelijk herzien door DORA zelf — dit concept houdt die evolutie bij, los van de boeksamenvatting uit 2018.

## Evolutie van het meetmodel

- **2014** — DORA start met vier kandidaat-variabelen voor "IT performance": deployment frequency, lead time for changes, MTTR en change fail rate. Change fail rate correleerde toen niet significant met de andere drie, dus het model gebruikte er in de praktijk eerst maar drie.
- **2015** — De metrics worden gegroepeerd in twee assen: *throughput* (deployment frequency + lead time) en *stability* (MTTR + change fail rate). DORA noemt dit zelf het moment dat hun onderzoek "de mythe ontkrachtte dat snelheid ten koste gaat van stabiliteit" ([dora.dev](https://dora.dev/guides/dora-metrics/history/)).
- **2016–2017** — De vier metrics worden "de standaard benchmark voor de industrie" (dezelfde bron).
- **2018** — *Accelerate* verschijnt met deze vier metrics. DORA voegt daarnaast **availability** toe als maat voor operationele gezondheid; het model heet voortaan "Software Delivery **and Operational** (SDO) performance".
- **2021** — "Availability" wordt verbreed tot **reliability** (omvat ook latency, performance, schaalbaarheid). Het 2021-rapport noemde dit destijds abusievelijk "de vijfde metric" — DORA corrigeerde dat later zelf: reliability meet operationele performance, geen onderdeel van de vier delivery-metrics zelf.
- **2023** — MTTR wordt herdoopt en geherdefinieerd tot **Failed Deployment Recovery Time**, om herstel na een eigen wijziging te onderscheiden van herstel na externe uitval (bv. een datacenter-storing).
- **2024** — Volgens DORA zelf de belangrijkste structurele wijziging tot nu toe: change failure rate bleek vooral een proxy voor *rework*. DORA voegde een echte vijfde metric toe — **Deployment Rework Rate** (% van de deployments dat ongeplande herstelwerk vergt). Het model heet sindsdien "Software Delivery **Throughput and Instability**", niet langer "de 4 keys".

## De metrics in detail

### ⏱️ Throughput — hoe snel en hoe vaak verandering de productie bereikt

**Deployment Frequency** ([[deployment-frequency]]) — hoe vaak een team succesvol naar productie deployt. Bij high performers: meerdere keren per dag. Naam ongewijzigd sinds 2014.

**Change Lead Time** (voorheen *Lead Time for Changes*, zie [[lead-time]]) — de tijd vanaf de **eerste commit** van een wijziging tot die wijziging succesvol in productie draait. \
⚠️ **Niet te verwarren met** "lead time" in de bredere Lean-betekenis (tijd van klantvraag/idee tot levering): deze klok start pas bij de eerste commit, niet bij de vraag zelf. Het verschil — de backlog-wachttijd — is geen ruis maar een signaal: een lange wachttijd wijst vaak op een onhoudbaar grote backlog, of kan onnodig upfront analyse-/denkwerk maskeren dat het proces alleen maar zwaarder maakt.

**Failed Deployment Recovery Time** (voorheen *MTTR*, zie [[mttr]]) — hersteltijd na een storing veroorzaakt door een **eigen wijziging**. \
⚠️ De oude MTTR telde ook herstel na externe uitval (bv. een datacenter-storing) mee; sinds 2023 telt enkel zelf-veroorzaakte storingen, voor vergelijkbaarheid met de andere delivery-metrics.

### 🔧 Instability — hoeveel van wat je deployed, extra werk oplevert

**Change Failure Rate** ([[change-failure-rate]]) — percentage deployments dat een storing in productie veroorzaakt die remediëring vereist (rollback, hotfix, patch). Naam ongewijzigd sinds 2014.

**Deployment Rework Rate** (nieuw, 2024) — percentage deployments dat ongepland herstelwerk vergt. \
⚠️ **Deployment Rework Rate ≠ Change Failure Rate** — Failure Rate telt enkel geëscaleerde storingen; Rework Rate vangt ook de stille fixes die nooit als incident geregistreerd werden, maar wél capaciteit opslokken.

### ⚙️ Operationele performance — naast, niet binnen, de delivery-metrics

**Reliability** (voorheen *Availability*, 2018–2021) — bredere operationele maat: naast uptime ook latency, performance en schaalbaarheid. \
⚠️ **Verschil met de vier delivery-metrics hierboven**: reliability meet hoe goed het systeem draait (operationeel), niet hoe snel en veilig je verandert (delivery). Een organisatie kan sterk scoren op de vier delivery-metrics en toch een reliability-probleem hebben, of omgekeerd. DORA noemde reliability in 2021 nog abusievelijk "de vijfde metric", alsof ze bij delivery hoorde — dat is intussen gecorrigeerd.

## De huidige 5 metrics (2024+)

| As | Metric | In het kort |
|---|---|---|
| ⏱️ Throughput | Deployment Frequency | Hoe vaak je deployt |
| ⏱️ Throughput | Change Lead Time | Eerste commit → productie |
| ⏱️ Throughput | Failed Deployment Recovery Time | Hersteltijd na eigen storing |
| 🔧 Instability | Change Failure Rate | % deployments met geëscaleerde storing |
| 🔧 Instability | Deployment Rework Rate | % deployments met stil, ongepland herstelwerk |

## Prestatiecategorieën: high / medium / low performers

[Accelerate](../books/forsgren-accelerate-building-and-scaling-high-performing-technology-o.md) groepeerde organisaties op basis van deze metrics in prestatiecategorieën:

| Metric | High performer (2018) |
|---|---|
| Deployment Frequency | Meerdere keren per dag |
| Change Lead Time | Minder dan een uur |
| Failed Deployment Recovery Time | Minder dan een uur |
| Change Failure Rate | 0–15% |

⚠️ **Dit is volatieler materiaal dan de metrics zelf**: het aantal tiers (3 → 4 met "elite" vanaf 2018 → terug 3 vanaf 2022) en de exacte bandbreedtes verschilden van rapport tot rapport, en DORA verving de tiers in 2025 volledig door "archetypes". De conclusie uit het boek zelf blijft wel overeind: **prestatie clustert — een organisatie scoort zelden hoog op de ene metric en laag op een andere** (zie [Accelerate](../books/forsgren-accelerate-building-and-scaling-high-performing-technology-o.md) voor de volledige redenering).

## Connection to our work

Zie [Accelerate](../books/forsgren-accelerate-building-and-scaling-high-performing-technology-o.md) voor Forsgren, Humble & Kim's oorspronkelijke 2018-onderzoek met de originele vier metrics — die samenvatting blijft bewust een momentopname van het boek. Recentere DORA-bevindingen die niet uit het boek zelf komen krijgen hun eigen concept-pagina's: zie [[dora-ai-capabilities-model]] voor AI-impact op delivery en de 7 condities die bepalen of AI helpt of schaadt. Zie [The SPACE of Developer Productivity](../articles/forsgren-et-al-the-space-of-developer-productivity.md) voor hoe deze metrics (DORA = Efficiency & flow) zich verhouden tot een bredere, vijfdimensionale kijk op developer-productiviteit.
