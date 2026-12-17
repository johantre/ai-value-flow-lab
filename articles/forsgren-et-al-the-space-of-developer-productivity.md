---
lang: nl
title: "The SPACE of Developer Productivity"
author: "Nicole Forsgren, Margaret-Anne Storey, Chandra Maddila, Thomas Zimmermann, Brian Houck, Jenna Butler"
year: 2021
status: reference
tags: [developer-productivity, measurement, metrics, dora, software-development]
source: https://queue.acm.org/detail.cfm?id=3454124
---

> [!note]- Bronnen
> - [ACM Queue — origineel artikel](https://queue.acm.org/detail.cfm?id=3454124) (28 februari 2021)
> - Herdrukt in [Communications of the ACM, vol. 64, nr. 6](https://cacm.acm.org/practice/the-space-of-developer-productivity) (juni 2021, p. 46-53) — zelfde tekst, DOI:10.1145/3453928

## Core finding

> "Productivity cannot be reduced to a single dimension (or metric!)"

Developer-productiviteit is te complex voor één getal. SPACE onderscheidt vijf dimensies: **S**atisfaction & well-being, **P**erformance, **A**ctivity, **C**ommunication & collaboration, **E**fficiency & flow. Geen enkele metric op zich volstaat — productiviteit meten vereist minstens drie dimensies tegelijk, waarvan minstens één perceptueel (survey-data).

## Key findings

- **Aanleiding: de COVID-19-case**: tijdens de verplichte shift naar thuiswerk stegen activiteitsmetrics (commits, snelheid van PR-merges) — terwijl kwalitatief onderzoek net toenemende worstelingen met welzijn blootlegde. Het scherpste praktijkbewijs in het artikel voor waarom activiteitscijfers alléén een vals-positief beeld kunnen geven.
- **Vijf mythes ontkracht** — stuk voor stuk vanuit hetzelfde principe: elke metric mist iets dat een andere dimensie net wél vangt.
    - **Productiviteit is activiteit** → hoge activiteit kan evengoed slecht systeemontwerp of brute-force-werk signaleren als echte vooruitgang.
    - **Productiviteit is individuele performance** → teamwerk, code reviews en on-call tellen even hard mee; wie enkel zichzelf optimaliseert, kan het team schaden.
    - **Er bestaat één metric die alles vangt** → nooit; vergelijken tussen teams of organisaties op één getal gaat voorbij aan context.
    - **Productiviteitsmetingen zijn enkel voor managers** → ook developers zelf hebben baat bij zelfinzicht in hun eigen werkpatroon.
    - **Productiviteit is een kwestie van tools en systemen** → cultuur en "onzichtbaar werk" (mentoring, kennisdeling) wegen even zwaar, maar worden zelden gemeten.
- **De vijf dimensies (SPACE)**:
    - **Satisfaction & well-being** — hoe vervuld/gezond iemand zich voelt; mogelijk een leading indicator vóór een dip elders zichtbaar wordt.
    - **Performance** — uitkomst, niet output: kwaliteit, impact.
    - **Activity** — telbare acties zoals commits en PR's; makkelijk meetbaar, maar onvolledig en vervalsbaar.
    - **Communication & collaboration** — transparantie, kennisdeling, onboarding.
    - **Efficiency & flow** — werk met minimale onderbrekingen en handoffs, door het hele systeem heen.
- **Eén activiteit kan in meerdere dimensies tegelijk vallen** — de dimensies zijn geen vaste hokjes per soort werk, maar vijf lenzen op dezelfde activiteit. Code review bijvoorbeeld:
    - **Satisfaction** — hoe developers de toegewezen reviews ervaren.
    - **Performance** — review-snelheid.
    - **Activity** — aantal voltooide reviews.
    - **Communication & collaboration** — kwaliteit/diepgang van de review.
    - **Efficiency & flow** — of de review het werkritme onderbreekt.
- **Metrics in spanning, met opzet**: kies metrics uit minstens drie verschillende dimensies — nooit meerdere metrics uit dezelfde dimensie stapelen alsof dat een vollediger beeld geeft (commits + PR's + codeertijd zijn alledrie "Activity").
- **Metrics sturen gedrag**: wat een organisatie meet, signaleert wat ze waardeert — een metric toevoegen of schrappen stuurt dus het gedrag mee, niet enkel de meting ervan.
- **Waarschuwing tegen ruizige proxies**: retentie als maat voor tevredenheid, lines-of-code, en story points worden expliciet als risicovolle metrics gemarkeerd (zelfs met een eigen voetnoot in hun eigen metrics-tabel) — ze meten evengoed iets heel anders (compensatie, promotiekansen, teamoptimalisatie ten koste van samenwerking).
- **Expliciete waarschuwing voor bias**: code reviews van vrouwelijke developers krijgen aantoonbaar meer negatieve en minder positieve comments — elke satisfaction-meting rond het reviewproces moet daarop gecontroleerd worden.
- ⚠️ **Praktische waarschuwingen bij gebruik**:
    - Niet te veel metrics tegelijk opleggen — een handvol over minstens drie dimensies volstaat; een lange lijst demotiveert eerder dan dat ze helpt.
    - Normaliseren over lange periodes kan vertekenen (bv. jaarcijfers benadelen wie ouderschapsverlof nam).
    - Perceptuele metingen zijn cultuurgevoelig — sommige culturen rapporteren structureel hoger of lager; nooit cross-cultureel vergelijken zonder dat te verrekenen.
    - Privacy: enkel geanonimiseerd en geaggregeerd op team-niveau rapporteren — in sommige landen is individuele productiviteitsrapportage zelfs niet legaal.
- **DORA genest binnen SPACE**: deployment frequency en lead time noemen de auteurs zelf als *system-level* voorbeelden van de Efficiency & flow-dimensie — DORA en SPACE zijn dus geen concurrerende frameworks; DORA's metrics vormen één dimensie binnen SPACE's bredere canvas.

## Voorbeeldmetrics per dimensie

Het artikel geeft een concrete metrics-tabel (Figure 1), telkens op drie niveaus: individu, team, en systeem (bv. het hele CI/CD-pipeline). Verkort:

| Dimensie | Voorbeeldmetrics |
|---|---|
| Satisfaction & well-being | Developer satisfaction (survey), tevredenheid over toegewezen code reviews, retentie ⚠️ |
| Performance | Code review velocity, reliability/uptime, customer satisfaction |
| Activity | # commits, # code reviews voltooid, coding time, lines of code ⚠️ |
| Communication & collaboration | Kwaliteit van code reviews, PR merge time, kennisdeling/discoverability, onboarding-tijd |
| Efficiency & flow | Productiviteitsperceptie, aantal onderbrekingen, handoffs, deployment frequency |

⚠️ = door de auteurs zelf gemarkeerd als extra-voorzichtig te gebruiken: deze metrics proxyen evengoed iets heel anders (bv. retentie kan ook compensatie of promotiekansen weerspiegelen, niet enkel tevredenheid).

Eén metric kan op elk niveau tegelijk gemeten worden met een andere betekenis: *code review velocity* is zowel individueel (hoe snel ik reviews doe) als team-niveau (de teamafspraak om reviews 24u open te laten) als systeem-niveau (doorlooptijd door de hele pipeline).

## Toegepaste voorbeelden in het origineel

Niet hier samengevat — illustreren vooral wat hierboven al staat, dus de moeite waard om zelf op te zoeken (link: zie Bronnen bovenaan):

- **"Framework in Action"** (CACM-editie p. 49-51)
    - Werkt het "code review"-voorbeeld hierboven in detail uit.
    - Volledige metrics-tabel (Figure 1), op individu-, team- en systeemniveau.
- **Kadertekst "SPACE and SRE: The Framework in Incident Management"** (CACM-editie p. 51)
    - Dezelfde 5 mythes en 5 dimensies, toegepast op incident management/on-call-werk bij SRE's.
    - Eigen voorbeeldmetrics per dimensie: MTTR, severity levels, handoffs.

## Connection to our work

SPACE nestelt [DORA metrics](../concepts/dora-metrics.md) expliciet binnen de Efficiency & flow-dimensie — geen los framework, maar een vernauwing. Nuttig complement: waar DORA zich op delivery performance focust, dwingt SPACE je om ook Satisfaction & well-being en Communication & collaboration mee te wegen — net de dimensies die ontbreken wanneer AI-adoptie puur op throughput/instability wordt beoordeeld (zie [DORA AI Capabilities Model](../concepts/dora-ai-capabilities-model.md)).

De aanbeveling om perceptuele metingen nooit als enige bron te gebruiken, sluit aan bij de METR-bevinding in [State of AI-Assisted Software Development 2025](dora-2025-state-of-ai-assisted-software-development.md): developers die door AI-tools 19% trager werkten, voelden zich zelf 20% sneller. SPACE pleit niet tégen zelfrapportage — satisfaction is zelf een dimensie — maar wél tegen zelfrapportage als enige of onbetwiste bron, precies omdat eigen snelheidsperceptie net zo hard kan bedriegen als een activiteitsmetric.
