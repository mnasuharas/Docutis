/* Case batches added from 25 December 2026. Loads after case-data.js and extends the same registry; earlier records are untouched.
   Kept apart so that screens without these cases do not download them. Educational drafts; clinician review required. */
(function () {
  "use strict";
  /* Each batch: letter, date, group, image folder, articles, then rows.
     Article: creator, journal, PMC ID, DOI, licence, consent statement.
     Row: article, label, disease ID, category, level, method, histopathology source, site, Fitzpatrick type stated by the article,
     title, two observations, teaching line, comparison line, evidence notes, then the images
     (c = clinical or d = dermoscopy, figure, panel, width, height, 1 when author marks remain). File names, crop boxes and SHA-256 values are in acquisition-ledger.js. */
  const batches = [
    {
    letter: "e", date: "2026-12-25", folder: "batch-20261225-emergency",
    newDiagnoses: [["nontuberculous-mycobacterial-infection","Mycobacterial cellulitis","benign-or-inflammatory","infectious"],["leukocytoclastic-vasculitis","Leukocytoclastic vasculitis","benign-or-inflammatory","inflammatory"],["pyoderma-gangrenosum","Pyoderma gangrenosum","benign-or-inflammatory","inflammatory"],["eczema-herpeticum","Eczema herpeticum","benign-or-inflammatory","infectious"],["erythema-multiforme","Erythema multiforme","benign-or-inflammatory","inflammatory"],["granuloma-annulare","Perforating granuloma annulare","benign-or-inflammatory","inflammatory"],["lichenoid-drug-eruption","Lichenoid drug eruption","benign-or-inflammatory","inflammatory"],["toxic-epidermal-necrolysis","Toxic epidermal necrolysis","benign-or-inflammatory","inflammatory"],["drug-reaction-with-eosinophilia-and-systemic-symptoms","Drug reaction with eosinophilia and systemic symptoms (DRESS)","benign-or-inflammatory","inflammatory"],["necrotizing-fasciitis","Necrotizing fasciitis","benign-or-inflammatory","infectious"],["venous-leg-ulcer","Venous leg ulcer","benign-or-inflammatory","inflammatory"]],
    contrasts: ["mimic","mimic","mimic","mimic","mimic","mimic","mimic","mimic","","mimic"],
    articles: {
      "mhaemophilum": ["Sayabovorn N and coauthors","BMC Infectious Diseases 2021","PMC7792301","10.1186/s12879-020-05703-2","CC BY 4.0","The article states written informed consent from the family of the patient to publish the case and its images."],
      "lcv": ["Buck M and coauthors","BMC Gastroenterology 2020","PMC7389435","10.1186/s12876-020-01371-3","CC BY 4.0","The article states written informed consent to publish the case and its images."],
      "leishmaniasis": ["Waggett S and coauthors","JAAD Case Reports 2024","PMC11564052","10.1016/j.jdcr.2024.08.006","CC BY 4.0","The article states that the patient provided informed consent to publish the case."],
      "pyoderma": ["Tolete C and coauthors","JAAD Case Reports 2026","PMC12963896","10.1016/j.jdcr.2025.12.018","CC BY 4.0","The article states written informed consent to publish case details including photographs."],
      "erysipelas": ["Zhang X and coauthors","Frontiers in Immunology 2025","PMC12626943","10.3389/fimmu.2025.1691694","CC BY 4.0","The article states written informed consent to publish potentially identifiable images and data."],
      "pemphigoid": ["Perry A and coauthors","JAAD Case Reports 2026","PMC13241892","10.1016/j.jdcr.2026.04.048","CC BY 4.0","The article states written consent to publish photographs and medical information in print and online."],
      "herpeticum": ["Almoalem M and coauthors","International Journal of Emergency Medicine 2022","PMC9123798","10.1186/s12245-022-00425-5","CC BY 4.0","The article states informed consent from the child's next of kin to publish the paper and its images."],
      "pemphigus": ["Verdelli A and coauthors","Frontiers in Immunology 2026","PMC13543155","10.3389/fimmu.2026.1907863","CC BY 4.0","The article states written informed consent to publish potentially identifiable images and data."],
      "syphilis": ["Streight KL and coauthors","Journal of Medical Case Reports 2019","PMC6659237","10.1186/s13256-019-2171-z","CC BY 4.0","The article states written informed consent to publish the case and its images."],
      "multiforme": ["Eckembrecher F and coauthors","JAAD Case Reports 2025","PMC12083888","10.1016/j.jdcr.2025.03.002","CC BY 4.0","The article states written consent to publish photographs and medical information in print and online."],
      "tinea": ["Constantino-Silva RN and coauthors","Journal of Fungi 2020","PMC7712173","10.3390/jof6040238","CC BY 4.0","The article states that the patient signed a consent form; the wording does not mention images."],
      "annulare": ["Piqué-Duran E and coauthors","Dermatopathology 2025","PMC12192448","10.3390/dermatopathology12020016","CC BY 4.0","The article states informed consent from the patient; the wording does not mention images."],
      "incognito": ["Nowowiejska J and coauthors","Journal of Fungi 2022","PMC8951265","10.3390/jof8030312","CC BY 4.0","The article states informed consent from the patient; the wording does not mention images."],
      "lichenoid": ["Cheong XK and coauthors","BMC Gastroenterology 2020","PMC7501723","10.1186/s12876-020-01452-3","CC BY 4.0","The article states written informed consent to publish the case and its images."],
      "zoster": ["Kozu Y and coauthors","Journal of Medical Case Reports 2026","PMC13162472","10.1186/s13256-026-05978-0","CC BY 4.0","The article states written informed consent to publish the case and its images."],
      "lichenplanus": ["Musick AN and coauthors","Journal of Medical Case Reports 2024","PMC10981816","10.1186/s13256-024-04389-3","CC BY 4.0","The article states written informed consent to publish the case and its images."],
      "ten": ["Jin S and coauthors","Frontiers in Immunology 2025","PMC12626797","10.3389/fimmu.2025.1707956","CC BY 4.0","The article states written informed consent to publish potentially identifiable images and data."],
      "dress": ["Ibrahim H and coauthors","Cureus 2025","PMC12483764","10.7759/cureus.91354","CC BY 4.0","The article states written informed consent to publish the case and its images."],
      "fasciitis": ["Davis MJ and coauthors","Clinical Case Reports 2023","PMC10541569","10.1002/ccr3.7718","CC BY 4.0","The article states written informed consent to publish the report."],
      "venous": ["Kharazm P and coauthors","International Journal of Surgery Case Reports 2025","PMC12001099","10.1016/j.ijscr.2025.111263","CC BY 4.0","The article states consent to publish the article and the images of the patient."]
    },
    rows: [
      ["mhaemophilum","Mycobacterial cellulitis","nontuberculous-mycobacterial-infection","Bacterial infection","a","h","case_text","Left lower leg","","One red, swollen lower leg","One lower leg is red and swollen from below the knee to the ankle, with darker red patches around the ankle.","The redness fades without a sharp edge, and the toes keep an almost normal color; no blister or open wound is visible.","Redness of one leg that worsens despite usual antibiotics needs a skin sample, above all when the immune system is weakened.","A swollen red leg with a blurred edge, reported on one side only.","Histopathology. The article reports suppurative granulomas with many acid-fast bacilli in a biopsy from the left leg; the tissue culture grew Mycobacterium haemophilum. The patient was taking ruxolitinib and also had Cryptococcus in the blood. The photograph dates from admission; the biopsy was taken about one month later.",["c","Figure 1","",365,740]],
      ["lcv","Leukocytoclastic vasculitis","leukocytoclastic-vasculitis","Vascular and vasculitic","i","h","case_text","Both lower legs","","Tender redness on both lower legs","Both lower legs show broad, fairly even redness from below the knees down to the ankles.","The redness looks similar on both sides; a few small dark spots lie on the shins, and no blister is visible.","Similar tender redness on both legs is unusual for cellulitis; when antibiotics do not help, a biopsy can show inflamed vessels.","Similar redness on both legs at the same time.","Histopathology. The article reports leukocytoclastic vasculitis in a skin biopsy; bacterial cultures of skin and blood stayed negative. The patient had Crohn's disease and was first treated for presumed cellulitis. Faint pen lines remain on one shin.",["c","Figure 3","",400,535,1]],
      ["leishmaniasis","Cutaneous leishmaniasis","cutaneous-leishmaniasis","Parasitic infection","a","l","","Left leg","","A spreading leg ulcer with a chain of smaller sores","A large, irregular red ulcer with yellow areas lies on the leg; its border is raised and red to violet.","Above it, several smaller crusted sores and violet bumps follow a line along the leg.","A leg ulcer with new bumps in a line needs infection tests and a travel history before immunosuppressive treatment is started.","Smaller sores lined up along the leg above the ulcer.","The article reports a polymerase chain reaction test positive for Leishmania panamensis after travel to Costa Rica. Repeat histopathology showed only rare organisms inside cells; Giemsa and CD1a stains were negative. The ulcer was first treated as pyoderma gangrenosum.",["c","Figure 1","F",352,478]],
      ["pyoderma","Pyoderma gangrenosum","pyoderma-gangrenosum","Inflammatory ulcer","a","h","case_text","Right lower leg, front","","A broad, crusted wound above the ankle","A broad, irregular raw area covers the shin above the ankle, with pink-red tissue and yellow-gray crusts and discharge.","The skin around the wound is dark violet to brown and shiny; no chain of separate bumps is visible.","A painful, spreading ulcer with a violet border needs biopsy and cultures; the diagnosis holds only after infection has been looked for.","One broad ulcer area without a line of separate bumps.","Histopathology. The article states that the punch biopsy of this second patient was consistent with pyoderma gangrenosum and describes a similar work-up to its first patient, in whom stains and cultures showed no infection.",["c","Figure 2","A",360,740]],
      ["erysipelas","Bullous erysipelas","erysipelas","Bacterial infection","a","l","","Left lower leg and foot","","A swollen leg with purple-red patches","The lower leg and foot are swollen, with diffuse redness and large purple to dark red patches.","On the top of the foot, the surface is dark and blistered; the discoloration runs up the leg without a clear edge.","Fast-spreading redness with blood-filled blisters and fever is an emergency; blood and blister fluid need testing without delay.","Purple bleeding into swollen skin, developing within a day.","The article reports Escherichia coli in blister fluid culture and in sequencing. The patient took long-term immunosuppressive medicine for rheumatoid arthritis and developed septic shock. No histopathology is described.",["c","Figure 1","",584,1600]],
      ["pemphigoid","Localized bullous pemphigoid","bullous-pemphigoid","Autoimmune blistering","i","h","case_text","Left lower leg","","Yellow blisters and crusts on a pink lower leg","The front of the lower leg is pink and scaly, with yellow-brown crusts and shallow raw spots.","Several yellowish, fluid-filled or collapsed blisters sit close together just above the ankle.","New blisters around a leg ulcer that does not heal under compression should prompt a biopsy and antibody tests.","Yellowish blisters on pink, scaly skin, returning over time.","Histopathology. The article reports a split below the epidermis with many eosinophils; BP180 and BP230 antibodies were raised. Direct immunofluorescence could not be assessed. The patient also had chronic venous insufficiency.",["c","Figure 1","",530,1080]],
      ["herpeticum","Eczema herpeticum","eczema-herpeticum","Viral infection","i","c","","Back (trunk)","","Many small dark spots of similar size on the back","Many small, dark red to brown spots are scattered over the back, close together and mostly similar in size.","Many spots look like tiny crusts; the skin between them has a normal color, and no large raw area is visible.","A feverish child with many painful blisters or crusts needs urgent assessment; a swab for herpes virus can confirm the cause.","Dense, small spots of similar size, appearing within days.","The dermatology team made this diagnosis on clinical grounds in a 2-year-old with fever and no known skin disease. No Tzanck smear, polymerase chain reaction or viral culture was done; the bacterial swab was negative. No histopathology is given.",["c","Figure 2","",380,385]],
      ["pemphigus","Pemphigus vulgaris","pemphigus-vulgaris","Autoimmune blistering","i","h","case_text","Upper back","","Raw spots and dark crusts on the upper back","Dark red to brown crusts of different sizes are scattered over the upper back, with wide areas of normal skin between them.","Near the midline, one larger, red raw area without a crust is visible; no intact blister can be seen.","Raw spots on the skin together with painful mouth sores call for a biopsy, direct immunofluorescence and antibody tests.","Fewer, larger sores of unequal size with a raw red base.","Histopathology. The article reports a split just above the basal cell layer with loss of cell contact; direct immunofluorescence showed deposits between epidermal cells, and desmoglein antibodies were raised. The mouth and nose were also affected.",["c","Figure 3","A",760,480]],
      ["syphilis","Secondary syphilis","secondary-syphilis","Bacterial infection","i","l","","Sole","","Brown spots on the sole","Many round to oval, evenly brown spots lie on the arch and inner side of the sole.","The spots differ in size but have clear edges; no rings, blisters or open sores are visible.","A rash that reaches the palms or soles, even without itch or pain, should prompt a blood test for syphilis.","Flat, evenly brown spots without rings or blisters.","The article reports a reactive rapid plasma reagin test at 1:512 and a positive treponemal test. The person did not notice the rash, and the lesions did not itch or hurt. No histopathology is described.",["c","Figure 1","",555,355]],
      ["multiforme","Erythema multiforme","erythema-multiforme","Reactive eruption","i","h","case_text","Palms","","Dusky spots on both palms","Small, round, pink to dusky spots are scattered over both palms, on the fleshy parts as well as in the center.","Some spots have a darker center and a paler or pink rim; one lies on a finger.","Look for target-like spots on palms, soles and forearms, and check the mouth, eyes and genitals for sores.","Spots with a darker center and a paler rim, like a target.","Histopathology. The article reports vacuolar interface dermatitis with damaged keratinocytes in biopsies from palm and forearm, consistent with this diagnosis. The person had repeated episodes over three years.",["c","Figure 1","",582,430]],
      ["tinea","Tinea corporis","tinea-corporis","Fungal infection","i","l","","Abdomen","","A large curved red line on the abdomen","A thin, curved red border crosses the abdomen and encloses a large area of paler skin.","Inside the area, many smaller pink patches and curved lines are scattered, mostly in the lower part.","A spreading ring-shaped rash needs a scraping from the active edge for microscopy and culture; also check feet, hands and nails.","A very thin red edge around a wide area, with patches inside.","The article reports Trichophyton rubrum from a skin scraping. The infection had lasted 20 years on the hands, nails and ankle and had recently spread to the groin and abdomen. No histopathology is described.",["c","Figure 1","",695,685]],
      ["annulare","Perforating granuloma annulare","granuloma-annulare","Granulomatous","a","h","case_text","Elbow","","A curved pink plaque near the elbow","A curved, raised pink-red band almost closes a ring around paler skin; the band is wide and firm-looking.","On a pink background, groups of orange-brown plugs, yellowish and white scale and a few fine vessels are visible.","A ring without fine scale at its edge is not always a fungal infection; if the scraping is negative, consider a biopsy.","A wide, raised, smooth-looking band with small plugs.","Histopathology. The article reports palisading granulomas with mucin in two biopsies, close to blocked follicles and cysts; stains showed no fungi or mycobacteria. The clinical image shows a relapse on the right elbow; the article does not say from which elbow the dermoscopic image was taken.",["c","Figure 1","C",540,435],["d","Figure 1","E",445,365]],
      ["incognito","Tinea incognito","tinea-corporis","Fungal infection","i","l","","Left thigh and knee","","Widespread redness of the thigh with a curved lower edge","The back of the thigh and knee is covered by broad red to brownish patches that run into each other.","Below the knee, the redness ends in a clear, curved, slightly scaly edge; small separate spots lie outside it.","If presumed eczema spreads under a corticosteroid cream, stop and think of fungus; a simple scraping can settle the question.","A clear, curved, scaly edge, with spread under a corticosteroid ointment.","The article reports fungal hyphae on direct microscopy and Trichophyton mentagrophytes in culture. The rash had been treated as eczema with a corticosteroid ointment for one month. No histopathology is described.",["c","Figure 2","a",350,555]],
      ["lichenoid","Lichenoid drug eruption","lichenoid-drug-eruption","Drug eruption","i","h","case_text","Right leg","","Merging red patches along one leg","Broad, red to violet patches run together from the lower thigh to the ankle and foot.","At the edges, the redness breaks up into many small separate dots; no single continuous rim is visible.","Ask about every medicine started in the weeks or months before an itchy, widespread rash, including tablets for liver disease.","An edge that breaks up into small dots, after a new medicine.","Histopathology. The article reports inflammation at the junction of epidermis and dermis with occasional eosinophils and no vasculitis. The rash began four weeks after entecavir was started and improved after it was stopped, together with corticosteroid treatment. No patch or prick test was done.",["c","Figure 1","",350,740]],
      ["zoster","Herpes zoster","herpes-zoster","Viral infection","i","c","","Left arm","","Groups of red patches along one arm","Several groups of red patches follow a band along the inner side of one arm.","Small raised spots sit close together on the red patches; the skin between the groups looks normal.","Pain on one side can come before the rash; check muscle strength, because weakness of the same arm can follow.","Soft red groups in a band, with pain that came first.","The article gives a clinical diagnosis based on pain and vesicles from the neck to the left arm; no virus test or histopathology is reported. Weakness of the arm followed two weeks after the rash began.",["c","Figure 1","a",480,470]],
      ["lichenplanus","Lichen planus","lichen-planus","Interface dermatitis","i","h","case_text","Right thigh","","A band of violet, flat-topped bumps on the thigh","Many red-violet bumps run across the thigh in a band; some merge into larger plaques at one end.","The bumps look firm, shiny and flat on top, with angular outlines; no fluid-filled blister or crust is visible.","Itchy violet flat bumps in a band can imitate shingles; also check wrists, mouth, genitals and nails, and biopsy if unsure.","Firm, violet, flat-topped bumps with angular edges, mainly itchy.","Histopathology. The article reports saw-tooth epidermal thickening with wedge-shaped hypergranulosis in the skin biopsy. The rash appeared on a thigh that had received radiotherapy for skin cancer.",["c","Figure 2","",896,430]],
      ["ten","Toxic epidermal necrolysis","toxic-epidermal-necrolysis","Drug eruption","a","c","","Arm","","Dark red spots merging on a limb","Many irregular dark red to violet spots cover the limb and merge into larger patches.","Pale normal skin remains between the spots; in the merged patches, the surface looks wrinkled and slightly loose.","Painful dusky spots, blisters, sore mucosa or skin that slides off mean an emergency; list all recent medicines at once.","Separate dusky spots with pale skin between them and a loosening surface.","The article describes a clinical diagnosis with skin detachment on hips and buttocks, mucosal involvement and a positive Nikolsky sign; no histopathology is given. It rates tislelizumab as a very probable trigger. The caption calls this limb the arm.",["c","Figure 1","A",351,360]],
      ["dress","Drug reaction with eosinophilia and systemic symptoms (DRESS)","drug-reaction-with-eosinophilia-and-systemic-symptoms","Drug eruption","a","h","case_text","Both lower legs","","Deep red color over both lower legs","Both lower legs are deep red to violet almost all the way around, from below the knees to the ankles.","The color is patchy, with fine scale; no blisters, crusts or raw areas are visible.","A widespread rash with fever after a new medicine needs blood counts and liver tests, repeated over several days.","Almost continuous redness with fine scale and no loosening skin.","Histopathology. The article reports interface dermatitis with dead keratinocytes and eosinophils in a biopsy from the arm. Fever, raised liver values and a late rise of eosinophils also supported the diagnosis; allopurinol had been started ten days earlier.",["c","Figure 2","B",376,500]],
      ["fasciitis","Necrotizing fasciitis","necrotizing-fasciitis","Fungal infection","a","h","case_text","Right inner ankle","","Black crusts in a ring above the ankle","Thick, shiny black-red crusts form a partial ring above the ankle, with more crusts beside it.","The skin around the crusts is dusky red to violet; dried fluid and tiny red spots run downward.","Fast swelling, strong pain and dusky or black skin need surgical assessment at once; do not wait for test results.","Black crusts on dusky skin that changed within days.","Histopathology. The article reports fungal hyphae in subcutaneous tissue, fascia and a blood vessel after urgent surgery. Tissue cultures grew Trichophyton rubrum, Staphylococcus aureus and Enterococcus faecalis. The patient had low platelets and a weakened immune system; this cause is very rare.",["c","Figure 1","",490,480]],
      ["venous","Venous leg ulcer","venous-leg-ulcer","Ulcer","i","c","","Left lower leg","","A round open wound in a dark area of the leg","A round, clearly bordered open wound lies on the lower leg, with a red, grainy center and a yellowish rim.","A wide dark brown to violet area surrounds the wound; small brown crusts lie below it.","A long-lasting leg ulcer in dark, hardened skin should lead to duplex ultrasound of the veins, even without visible varicose veins.","A grainy red wound in brown skin that has been present for two years.","This is a clinical diagnosis. Duplex ultrasound showed marked backflow in the great saphenous vein, and the ulcer healed after treatment of the vein. No histopathology or culture result is given.",["c","Figure 1","",380,480]]
    ],
    comparisonTexts: [
      ["Both show red, tender lower legs that were treated as a bacterial infection.","Calling every red leg cellulitis and changing antibiotics without comparing both legs or taking a biopsy."],
      ["Both show large leg ulcers with a red to violet border.","Suppressing the immune system for a violet-edged ulcer before infection, including travel-related infection, has been excluded."],
      ["Both show blisters and open areas on a red, swollen lower leg.","Judging blisters on a red leg without asking how fast they came and whether the person has a fever."],
      ["Both show scattered dark crusts on the back.","Reading crusts as harmless scratches, although the original blisters have already broken."],
      ["Both show small round spots on palms or soles.","Explaining spots on palms or soles as a harmless reaction without a blood test for syphilis."],
      ["Both show curved or ring-shaped red borders with paler skin inside.","Treating every ring as fungus, or none of them, without a scraping from the edge."],
      ["Both show broad, merging, itchy red patches on a leg.","Starting a corticosteroid for an unclear red rash without a fungal test or a medicine history."],
      ["Both show grouped red bumps in a band on one limb.","Deciding on shingles from the band alone, without looking for blisters and asking about pain or itch."],
      ["Both show widespread dark red skin after a new medicine.","Treating a drug rash as harmless without checking temperature, mucosa, skin tenderness and blood values."],
      ["Both show a wound with dark skin around it on the lower leg.","Dressing a dark leg wound as a routine ulcer without asking about speed, pain and general illness."]
    ]
    }
  ];
  const levels = { i: "introductory", m: "intermediate", a: "advanced" };
  const methods = { h: "histopathology", l: "laboratory_test", c: "clinical_diagnosis", e: "expert_diagnosis" };
  const licenses = { "CC BY 4.0": "by/4.0/", "CC BY 3.0": "by/3.0/", "CC BY-SA 4.0": "by-sa/4.0/", "CC0 1.0": "" };
  const caution = "Source evidence and Docutis clinician review are separate; this case is an educational draft.";
  const limits = "The images cannot show itch, pain, change over time, exposure history or test results.";
  const addedInformation = "Dermoscopy adds color, scale and vessel detail to the clinical overview; it does not replace a laboratory test or biopsy.";
  const pending = { monograph: false, reviewStatus: "clinician review required", clinicalReview: null };
  const number = index => String(index + 1).padStart(2, "0");
  const freeze = value => {
    if (value && typeof value === "object" && !Object.isFrozen(value)) { Object.values(value).forEach(freeze); Object.freeze(value); }
    return value;
  };
  const cases = [], pairs = [], comparisons = [], diagnoses = [];

  batches.forEach(({ letter, date, folder, articles, newDiagnoses, contrasts, rows, comparisonTexts }) => {
    const stamp = `${letter}${date.replaceAll("-", "")}`;
    newDiagnoses.forEach(([id, name, pole, mimicGroup]) => diagnoses.push({
      id, name, pole, ...(mimicGroup ? { mimicGroup } : {}), ...pending, limitation: "Teaching diagnosis for case linkage. Not a condition monograph and not a treatment record."
    }));
    rows.forEach((row, index) => {
      const [article, label, diseaseId, category, level, method, tissueSource, site, skinType, title, first, second, lesson, contrast, notes, ...files] = row;
      const nn = number(index), base = `${stamp}-${nn}`, id = `case-${base}`, at = Math.floor(index / 2);
      const [creator, journal, pmc, doi, license, consentBasis] = articles[article];
      const partner = rows[index % 2 ? index - 1 : index + 1];
      const [shared, commonTrap] = comparisonTexts[at];
      const comparisonId = `cmp-${stamp}-${number(at)}`;
      const isPair = files.length === 2;
      const types = files.map(file => file[0] === "d" ? "dermoscopy" : "clinical");
      const imageIds = types.map(type => `img-${base}-${type}`);
      const texts = [first, second];
      const licenseUrl = license === "CC0 1.0" ? "https://creativecommons.org/publicdomain/zero/1.0/" : `https://creativecommons.org/licenses/${licenses[license]}`;
      const images = files.map(([, figure, panel, width, height, marks], fileIndex) => {
        const place = `${figure}${panel ? ` ${panel}` : ""}`;
        const description = isPair ? texts[fileIndex] : first;
        return {
          id: imageIds[fileIndex], type: types[fileIndex], src: `assets/media/cases/${folder}/${nn}-${types[fileIndex]}.webp`,
          dimensions: { width, height }, alt: description, caption: description,
          source: `${creator}, ${journal}, ${place} (${pmc})`, sourceUrl: `https://doi.org/${doi}`, creator, license, licenseUrl,
          attribution: `${creator}, ${journal}, ${place}, https://doi.org/${doi}. ${license}. Docutis cropped and re-encoded for web use.`,
          attributionRequired: true, modificationStatus: "cropped",
          modificationsNotes: `Cropped to one panel without upscaling, long edge maximum 1600 px, WebP, metadata stripped, output ${width} by ${height} px.${marks ? " Marks printed by the authors were kept." : ""} Source file, crop box and SHA-256 values are in acquisition-ledger.js.`,
          accessDate: date, metadataCheckedAt: date, sourceVerificationStatus: "verified", patientIdentifiable: false,
          consentBasis: `${consentBasis} Stored frame inspected; the person is not recognizable from it.`,
          verificationMethod: "AI-assisted check of the article text, license and image; not clinician review",
          verificationEvidence: `${pmc}, ${place}: license, consent statement, caption and case text read in the open-access full text.`
        };
      });
      const observations = texts.map((text, textIndex) => ({ id: `obs-${base}-${textIndex + 1}`, kind: "observation", modality: types[textIndex] || types[0], text }));
      const truth = { confirmedDiagnosis: label, confirmationMethod: methods[method], confirmationNotes: notes, confidenceNote: caution };
      if (tissueSource) truth.histopathologySource = tissueSource;
      const criteria = isPair && tissueSource ? ["histopath_confirmed_pair"] : [];
      const reasons = isPair && tissueSource ? [`Existing source_documented_pair registry and ${tissueSource} histopathology confirmation; no slide or report is newly inferred.`] : [];
      const contrastName = contrasts[at];
      if (contrastName === "mimic") { criteria.push("inflammatory_infectious_contrast"); reasons.push(`Existing infection versus inflammation comparison: ${comparisonId}.`); }
      if (contrastName === "pole") { criteria.push("benign_malignant_contrast"); reasons.push(`Existing opposite-pole comparison: ${comparisonId}.`); }
      const item = {
        id, slug: base, title, diagnosisLabel: label, diseaseId, category, educationalLevel: levels[level],
        caseType: isPair ? "clinical_dermoscopic" : types[0] === "dermoscopy" ? "dermoscopic" : "clinical",
        patientContext: { anatomicalSite: site, ...(skinType ? { presentationNotes: `The source records Fitzpatrick skin type ${skinType}.` } : {}) },
        images, diagnosticGroundTruth: truth, observations,
        interpretations: [{ id: `int-${base}`, kind: "interpretation", relatedObservationIds: observations.map(entry => entry.id), text: lesson }],
        dermoscopicFeatures: [],
        differentials: [{ diagnosis: partner[1], supportingFeatures: [shared], contradictingFeatures: [contrast], teachingDistinction: lesson }],
        teachingPoints: [{ id: `tp-${base}-a`, title: "Describe before interpreting", text: lesson }, { id: `tp-${base}-b`, title: "Keep evidence levels separate", text: notes }],
        compareWith: [comparisonId], recordedScreeningDecision: null, patterns: [], annotations: [], localization: null,
        reviewStatus: "clinician review required", clinicalReview: null,
        clinicalAction: "For clinical assessment and management principles, consult the linked condition record and current guidance; these images do not define a treatment protocol.",
        valueGate: criteria.length ? { criteria, diagnosticStructures: [], comparisonIds: contrastName ? [comparisonId] : [], justification: reasons.join(" ") }
          : { criteria: ["needs_review"], diagnosticStructures: [], comparisonIds: [], justification: "Look-alike comparison inside one diagnostic group; the owner decides whether it stays in the library." }
      };
      if (isPair) {
        item.pairedModality = {
          clinicalObservation: first, dermoscopicObservation: second, addedValue: addedInformation, reasoningImpact: lesson, limits,
          informationGain: "dermoscopy_adds_support", informationGainNote: lesson,
          comparison: { clinicalClue: first, dermoscopicClue: second, addedInformation, diagnosticConflict: limits, teachingRule: lesson }
        };
        item.modalityIntegration = `${first} ${second}`;
      }
      cases.push(item);
      const single = types[0] === "dermoscopy" ? ["dermoscopic image", "clinical photograph"] : ["clinical photograph", "dermoscopic image"];
      pairs.push({
        caseId: id, provenance: isPair ? "source_documented_pair" : "not_paired",
        basis: isPair ? `${pmc} presents both images as the same case or the same figure series; the article does not state that both frames show the identical spot.`
          : `Only a ${single[0]} is stored. No ${single[1]} of this lesion is in the registry, so the case is not a pair.`,
        clinicalImageIds: imageIds.filter((value, position) => types[position] === "clinical"), dermoscopicImageIds: imageIds.filter((value, position) => types[position] === "dermoscopy"),
        informationGain: isPair ? "dermoscopy_adds_support" : null, informationGainNote: isPair ? lesson : null
      });
      if (index % 2) return;
      comparisons.push({
        id: comparisonId, caseIdA: id, caseIdB: `case-${stamp}-${number(index + 1)}`, sharedFeatures: [shared], favouringA: [contrast], favouringB: [partner[13]],
        discriminator: null, commonTrap, limits: "Different people; these frame-specific differences are teaching observations, not validated diagnostic rules."
      });
    });
  });

  const registry = window.DOCUTIS_CASES;
  const add = (list, extra) => Object.freeze([...list, ...extra.map(freeze)]);
  window.DOCUTIS_CASES = Object.freeze({
    ...registry, cases: add(registry.cases, cases), comparisons: add(registry.comparisons, comparisons),
    pairProvenance: add(registry.pairProvenance, pairs), teachingDiagnoses: add(registry.teachingDiagnoses, diagnoses)
  });
}());
