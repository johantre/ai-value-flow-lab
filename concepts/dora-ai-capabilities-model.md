---
type: concept
tags: [concept, dora, ai, software-delivery, organizational-design]
---

# DORA AI Capabilities Model

> [!note]- Bronnen
> - [DORA — 2024 State of DevOps Report (aankondiging)](https://cloud.google.com/blog/products/devops-sre/announcing-the-2024-dora-report)
> - Voor de volledige 2025-cijfers (uit het 142p. PDF-rapport): zie [State of AI-Assisted Software Development 2025](../articles/dora-2025-state-of-ai-assisted-software-development.md)
> - [DORA — introductie van het AI Capabilities Model](https://cloud.google.com/blog/products/ai-machine-learning/introducing-doras-inaugural-ai-capabilities-model)

DORA's onderzoek naar wat AI-adoptie daadwerkelijk doet met software delivery performance, en het model (2025) dat verklaart waarom het resultaat zo sterk verschilt van organisatie tot organisatie. **AI-adoptie** meet DORA via self-report: hoe intensief een respondent AI-tools in zijn eigen werk zegt te gebruiken — geen ja/nee-vlag, maar een gebruiksintensiteit. Kernboodschap: AI is een **spiegel en een vermenigvuldiger** — het versterkt wat er al is. Goede organisatorische condities worden er beter van, zwakke worden er zichtbaarder en erger door.

Dit bouwt voort op [[dora-metrics]], maar is een apart concept omdat het niet over het meetmodel zelf gaat, maar over wat AI-adoptie met die metrics doet.

## Bevindingen 2024 vs. 2025 — een ommekeer, met één constante

- **2024**: meer AI-gebruik correleerde met **-1,5% throughput** en **-7,2% stabiliteit**. DORA's conclusie destijds: AI is geen wondermiddel — zonder de basis (kleine batches, robuuste tests) verbetert AI het proces niet automatisch. Wel een positief signaal: meer AI-gebruik hing ook samen met betere documentatie (+7,5%), codekwaliteit (+3,4%) en snellere code reviews (+3,1%). 39% van de respondenten had weinig tot geen vertrouwen in AI-gegenereerde code.
- **2025**: adoptie steeg naar 90% (+14,1% t.o.v. 2024), met een mediaan van 2 uur per dag AI-gebruik. De throughput-relatie **draaide om naar positief** — de eerste keer sinds AI-adoptie gemeten wordt. De stabiliteit bleef negatief: hogere AI-adoptie correleert nog steeds met hogere software delivery instability. Volledige cijfers: zie [State of AI-Assisted Software Development 2025](../articles/dora-2025-state-of-ai-assisted-software-development.md).
- **2025 Trust paradox**: >80% rapporteert hogere productiviteit, terwijl 30% weinig tot geen vertrouwen heeft in AI-gegenereerde code (7% helemaal niet, 23% een beetje). Snelheid en vertrouwen bewegen dus niet in dezelfde richting — dezelfde spanning zien we ook in [Faros AI Productivity Paradox](../articles/faros-ai-productivity-paradox.md) (verificatielast stijgt sterk) en [Workday](../articles/workday-beyond-productivity-measuring-real-value-of-ai.md) (77% controleert AI-output even grondig als mensenwerk).

## Platform engineering (nieuw aandachtspunt sinds 2024)

Een **intern platform** is gedeelde zelfbedieningsinfrastructuur die developer-teams gebruiken om te bouwen en te deployen — bv. een gestandaardiseerde CI/CD-pipeline, een self-service deployment-portaal, een gedeelde observability-stack. Een **platform-initiatief** is het traject waarin een organisatie zo'n platform opzet of uitbreidt.

Interne platformen verhogen aantoonbaar de productiviteit, vaker in grotere organisaties — met twee nuances:
- Een platform-initiatief veroorzaakt eerst een **tijdelijke prestatiedip**, voor de baten zichtbaar worden.
- Het werkt alleen als het platform zelf user-centered ontworpen is én developers autonomie laat — opleggen zonder die twee werkt averechts.

## De 7 capabilities (2025)

Gebaseerd op 78 interviews, bestaande literatuur en expertinzichten, getoetst via een survey van ~5.000 respondenten — de condities die bepalen of AI-adoptie een organisatie vooruit- of achteruithelpt:

1. **Heldere, gecommuniceerde AI-koers** — duidelijkheid over verwachtingen, experimenteerruimte en welke tools toegelaten zijn.
2. **Gezonde data-ecosystemen** — interne data van hoge kwaliteit, makkelijk toegankelijk, uniform.
3. **AI-toegang tot interne data** — AI gekoppeld aan bedrijfseigen context i.p.v. een generiek model.
4. **Sterke version-control-praktijk** — version control wordt een kritischer vangnet naarmate AI de wijzigingssnelheid opdrijft.
5. **Kleine batches** — een al langer bekend DORA-principe, nu nog krachtiger onder AI.
6. **User-centric focus** — de focus blijft bij de eindgebruiker van het product, niet bij de developer die de AI bedient: zonder dit kan AI-adoptie de teamperformance net *schaden* — meer code, niet per se meer waarde voor wie het product gebruikt.
7. **Kwalitatieve interne platformen** — dezelfde platformen als hierboven: de gedeelde capaciteit die nodig is om AI-baten organisatiebreed te laten schalen, in plaats van dat elk team het zelf opnieuw uitvindt.

## Connection to our work

Sluit aan bij de speculatieve "DORA-logica toegepast op AI" in [Accelerate](../books/forsgren-accelerate-building-and-scaling-high-performing-technology-o.md) — dat was een analogie vóór dit onderzoek bestond; dit concept is het echte, recentere DORA-onderzoek dat die intuïtie bevestigt. Voor de volledige 2025-cijfers en het verband met [AI Org Dysfunction Map — meta-principe](../issues/ai-org-dysfunction-map.md#het-meta-principe-ai-als-versterker-van-bestaande-dysfunctions) (AI als "amplifier" van bestaande sterktes/zwaktes): zie [State of AI-Assisted Software Development 2025](../articles/dora-2025-state-of-ai-assisted-software-development.md).
