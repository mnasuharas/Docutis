# Clinical findings

At `a844092ed5e7f2939fd684cdb666647c63e105f0`. The [assessment matrix](cases/assessment.md) gives the individual clinical domain judgements. [Sources](SOURCE-VERIFICATION.md) and [exact wording, confidence and decision owners](audit-results.json) use the same IDs.

## C001 · P1 · Acne · treatment exposure

`sprechstunde/simulations/sim-001.mjs:26` · AC NG AD BW DU

> Komedonen sprechen für Akne. Das Brennen kann zusätzlich auf eine Reizung hinweisen. Zwei Abende pro Woche nur auf einzelnen Stellen belegen noch kein Therapieversagen. Topika gehören auf das gesamte zu Akne neigende Areal, der Erfolg wird nach etwa zwölf Wochen beurteilt. Der Wirkstoff ist noch unbekannt.

No demonstrated failure is sound. A weekly pattern is inferred from one week. Cannot distinguish a wash, leave-on or non-drug. A product review choice never returns the pack. A wash could be treated as a leave-on.

**Change**  Expose a pack check and unresolved fallback. Compare instructions with actual exposure before field advice.

**Test**  With an unknown bottle, omit product instructions. With AD plus pregnancy planning, interrupt routine use.

**For physician review**  Select German label and reproductive safety wording.

## C002 · P2 · Hand eczema · occupational exposure

`sprechstunde/simulations/sim-002.mjs:17` · HE

> Epikutantest mit Berufsbezug planen

Occupational link remains a hypothesis. Patch testing is an endpoint rather than an interpretation task. Learner could assign causality from a test or a weekend.

**Change**  Return a shift log and product list. Ask how to interpret a positive test without matching exposure.

**Test**  Positive unrelated allergen never becomes occupational cause. Request longer absence and exposure mapping.

**For physician review**  Choose occupation-specific patch series and workplace pathway.

## C003 · P2 · Annular plaque · modified morphology

`sprechstunde/simulations/sim-003.mjs:26` · TI TX IN TC

> Randständige Schuppung und Ausbreitung lenken den Verdacht auf eine Tinea corporis. Ein nummuläres Ekzem bleibt möglich. Das Kortison kann die typische Schuppung verschleiern. Der Kontakt beweist keine Übertragung. Die mykologische Untersuchung klärt, ob eine antimykotische Behandlung begründet ist.

Fungal suspicion justified. Mycology framed as binary arbiter. No specimen quality or discordance branch. No explanation of why timing of sampling matters. A nondiagnostic sample could be mistaken for exclusion.

**Change**  Add an inadequate specimen option and ask what can still be inferred.

**Test**  Inadequate scale prompts review of sampling and extent, without declaring eczema.

**For physician review**  Validate sampling protocol and escalation cues.

## C004 · P1 · Psoriasis · burden

`sprechstunde/simulations/sim-004.mjs:26` · PS PA HE

> Ellenbogen und Nägel passen zu Psoriasis. An den Fingern kann zusätzlich ein Handekzem bestehen. Für die Einstufung fehlen Gesamtausdehnung und Lebensqualität. Auch eine kleine Fläche kann als mittelschwer bis schwer gelten, wenn sichtbare Areale, Handflächen oder mehrere Fingernägel ausgeprägt betroffen sind. Nagelbefall ist mit einem höheren Risiko für Psoriasisarthritis verbunden.

Upgrade wording loses the nail phenotype criterion. No measured involvement or functional grading returned. DLQI option never elicits an answer. Isolated pits could trigger unjustified upgrading.

**Change**  Name onycholysis or onychodystrophy of at least two fingernails. Assess visible areas and palms separately.

**Test**  Pits alone do not satisfy the cited nail rule. Record functional burden separately.

**For physician review**  Confirm special-site criteria and arthritis pathway.

## C005 · P2 · Diffuse shedding · two timelines

`sprechstunde/simulations/sim-005.mjs:18` · TE TR DH

> Hinweise auf Eisenmangel oder Schilddrüsenstörung erfragen

No route for conflicting examination or history. Tests offered without indications returning from history. Testing may become a reflex panel.

**Change**  Offer dietary and medication history before selecting focused iron or thyroid assessment. Allow deferral with justification.

**Test**  A negative targeted history does not manufacture a deficiency. Compare two separate outcome measures.

**For physician review**  Choose thresholds for specialist review and an appropriate population for trichoscopy.

## C006 · P1 · Childhood itch · contact network

`sprechstunde/simulations/sim-006.mjs:26` · IA RK

> Juckreiz, typische Verteilung und die juckende Schwester machen eine Skabies wahrscheinlich. Nach den IACS-Kriterien wäre das eine klinische, keine gesicherte Diagnose. Trockene Beugen passen auch zu einem atopischen Ekzem, beides kann zusammen vorkommen. Nächtlicher Juckreiz allein trennt sie nicht.

B3 is conditional on alternatives being less likely. Missing a branch for inaccessible contact history. Skipping the sister still yields a B3 narrative. A skipped question becomes apparent diagnostic evidence.

**Change**  Make H1 and H2 explicit and compare competing eczema. Separate clinical B3 from confirmed A3.

**Test**  Suppress B3 from learner assessment without H2. State what new information the full case supplies.

**For physician review**  Confirm local contact rules and paediatric product selection.

## C007 · P2 · Facial erythema · ocular safety

`sprechstunde/simulations/sim-007.mjs:12` · RO REG EY

> Abends sandig. Keine Schmerzen, ich sehe normal.

Declining vision exists only as an optional hypothetical. No new route for a red eye. Learner cannot demonstrate triage competence.

**Change**  Ask separately about sudden visual loss, pain and photophobia. Allow emergency exit before skin care.

**Test**  Sudden vision loss routes immediately. Grittiness alone does not imply keratitis.

**For physician review**  Renew guideline and approve local acute eye pathway.

## C008 · P1 · Nail dystrophy · sampling

`sprechstunde/simulations/sim-008.mjs:26` · ON TB TI

> Eine Onychomykose ist möglich. Druckschäden und Nagelpsoriasis können ähnlich aussehen. Schuppung am Fuß stützt den Verdacht, belegt aber keinen Nagelbefall. Vor einer antimykotischen Therapie sollte der Erreger am Nagel nachgewiesen werden, vor Tabletten ist das zwingend. Eine antimykotische Vorbehandlung kann die Kultur falsch negativ machen, danach wurde noch nicht gefragt.

Cannot explore pretreatment despite explicit conclusion. Learner cannot correct the stated omission. A negative after pretreatment could falsely settle the case.

**Change**  Add lacquer name, application dates and sampling site before interpreting culture. Document liver risk only if systemic therapy considered.

**Test**  Prior lacquer opens specimen caveat. No systemic suggestion from foot scale alone.

**For physician review**  Approve local lab sampling and product-specific monitoring.

## C009 · P1 · Recurrent wheals · phenotype

`sprechstunde/simulations/sim-009.mjs:11` · UR UV URF

> Gibt es feste Auslöser oder Schwellungen im Mund?

Two durations distinguished correctly. Baseline workup lacks phenotype-specific choices. Diary never distinguishes activity from attribution. Other angioedema may go unexplored in handover.

**Change**  Separate location and duration of swelling from reproducibility. Document only the specific oral negative.

**Test**  Denying oral swelling leaves eyelid and lip history unknown. Isolated swelling exits wheal score route.

**For physician review**  Confirm angioedema triage and limits of baseline workup.

## C010 · P1 · Suspected epidermal necrolysis

`sprechstunde/simulations/sim-010.mjs:18` · EN DA GB

> Alle verdächtigen Mittel stoppen und Einnahmefolge sichern

No rehearsal of simultaneous tasks. Same response after isolated medication task or emergency action. Selecting only medication review appears complete until debrief.

**Change**  Make transfer invariant before selecting parallel work. Ask what cannot wait and which drug timings remain unclear.

**Test**  Choosing a03 alone prompts a transfer omission without delaying care. No culprit is automatically labelled.

**For physician review**  Agree emergency routing and essential medication handover.

## C011 · P2 · Changing pigmented lesion

`sprechstunde/simulations/sim-011.mjs:17` · MM NC

> Dringliche Abklärung mit Hinweis auf die Veränderung veranlassen

No branch for conflicting dermoscopy or lost referral. Three versions of referral rarely discriminate judgement. Learner can recognise referral vocabulary without explaining the procedure.

**Change**  Fix urgency, then choose the key handover discriminator or biopsy purpose. Keep diagnosis unknown.

**Test**  Require justification despite small size. No staging interval before pathology.

**For physician review**  Confirm local referral process and exceptions to complete excision.

## C012 · P1 · Inflammatory scalp · child

`sprechstunde/simulations/sim-012.mjs:26` · TC TI

> Haarbruch und fokale Ausdünnung mit Schuppung sprechen für eine mögliche Tinea capitis. Seborrhoisches Ekzem und Psoriasis können ebenfalls schuppen. Eine Alopecia areata schuppt meist nicht. Tierkontakt belegt keine Übertragung. Mikroskopie sowie Kultur oder PCR klären den Verdacht, der Erreger bestimmt die Wahl des Mittels.

Organism guides selection but is not its sole determinant. No path to severe inflammatory presentation. Does not test sampling versus waiting for culture. Learner could wait for a culture in severe inflammation.

**Change**  Separate specimen collection from permission to start. Add severity, licence and medication review before organism-based choice.

**Test**  Boggy painful swelling triggers prompt sampling and early treatment discussion without requiring species first.

**For physician review**  Verify current paediatric access, monitoring and consent.

## X01 · P1 · Emergency destination

`praxis-treatments-b3.js:73` · EN

> SJS/TEN ein lebensbedrohlicher Notfall mit sofortiger Behandlung auf Intensiv-/Verbrennungsstation.

Universal destination collapses emergency admission and conditional transfer. A learner might wait for a specialised bed.

**Change**  Initiate emergency care immediately. Involve intensive care or a burn centre early to determine transfer need and timing.

**Test**  Two suspected cases both get immediate assessment. Specialist destination depends on severity and team discussion.

**For physician review**  Approve local escalation criteria and receiving contacts.
