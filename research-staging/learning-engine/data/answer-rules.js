/* Which answers are offered together, which cases a photograph cannot settle, and the documented context of some cases.
   Aim: exactly one answer that can be defended, realistic alternatives, and no forced diagnosis where the image is not enough.
   DRAFT written without a clinician. The two entries in DECISIONS follow the product owner's written instruction of 2026-12-26;
   they are not a clinician's approval. Every context sentence repeats a fact that the production record states. */
(function (root, factory) {
  "use strict";
  if (typeof module === "object" && module.exports) module.exports = factory();
  else (root.DLE = root.DLE || {}).rules = factory();
})(typeof window !== "undefined" ? window : globalThis, function () {
  "use strict";
  const words = s => s.trim().split(/\s+/).filter(Boolean);
  const table = rows => new Map(rows.map(([k, v]) => [k, words(v)]));

  /* Never offered against this group, because the photograph alone could not prove the choice wrong. Relatives (same lineage) are left out anyway. */
  const BLOCK = table([
    ["lentigo-maligna", "actinic-keratosis lichen-planus-like-keratosis"], ["actinic-keratosis", "squamous-cell-carcinoma-in-situ lentigo-maligna solar-lentigo"],
    ["solar-lentigo", "seborrheic-keratosis actinic-keratosis lichen-planus-like-keratosis"], ["seborrheic-keratosis", "solar-lentigo lichen-planus-like-keratosis"],
    ["lichen-planus-like-keratosis", "melanoma basal-cell-carcinoma squamous-cell-carcinoma-in-situ seborrheic-keratosis solar-lentigo actinic-keratosis"],
    ["trichoblastoma", "basal-cell-carcinoma"], ["basal-cell-carcinoma", "trichoblastoma"], ["malignant-melanocytic-matricoma", "melanoma basal-cell-carcinoma trichoblastoma"],
    ["mammary-paget-disease", "squamous-cell-carcinoma-in-situ hand-eczema contact-dermatitis"], ["squamous-cell-carcinoma-in-situ", "actinic-keratosis"],
    ["dermatofibrosarcoma-protuberans", "dermatofibroma basal-cell-carcinoma"], ["cutaneous-rosai-dorfman-disease", "kaposi-sarcoma cutaneous-leishmaniasis"],
    ["pyogenic-granuloma", "melanoma"], ["lymphangioma", "angiokeratoma cherry-angioma"], ["angiokeratoma", "lymphangioma cherry-angioma"], ["cherry-angioma", "angiokeratoma lymphangioma"],
    ["melanocytic-nevus", "benign-melanonychia"], ["benign-melanonychia", "melanocytic-nevus"],
    ["psoriasis", "hand-eczema"], ["hand-eczema", "psoriasis contact-dermatitis tinea-corporis"], ["contact-dermatitis", "hand-eczema"],
    ["tinea-corporis", "erythema-annulare-centrifugum"], ["erythema-annulare-centrifugum", "erythema-migrans tinea-corporis"], ["erythema-migrans", "erythema-annulare-centrifugum mycobacterial-cellulitis"],
    ["pityriasis-rosea-like-eruption", "secondary-syphilis lichenoid-drug-eruption"], ["secondary-syphilis", "pityriasis-rosea-like-eruption"],
    ["herpes-simplex", "herpes-zoster"], ["herpes-zoster", "herpes-simplex eczema-herpeticum"], ["bullous-pemphigoid", "pemphigus-vulgaris"], ["pemphigus-vulgaris", "bullous-pemphigoid"],
    ["mycobacterial-cellulitis", "bullous-erysipelas necrotizing-fasciitis leukocytoclastic-vasculitis"], ["leukocytoclastic-vasculitis", "mycobacterial-cellulitis drug-reaction-with-eosinophilia-and-systemic-symptoms-dress lichenoid-drug-eruption"],
    ["bullous-erysipelas", "necrotizing-fasciitis mycobacterial-cellulitis"], ["necrotizing-fasciitis", "bullous-erysipelas mycobacterial-cellulitis pyoderma-gangrenosum"],
    ["cutaneous-leishmaniasis", "cutaneous-rosai-dorfman-disease pyoderma-gangrenosum discoid-lupus-erythematosus mycobacterial-cellulitis"], ["pyoderma-gangrenosum", "cutaneous-leishmaniasis venous-leg-ulcer necrotizing-fasciitis"], ["venous-leg-ulcer", "pyoderma-gangrenosum"],
    ["lichenoid-drug-eruption", "lichen-planus drug-reaction-with-eosinophilia-and-systemic-symptoms-dress leukocytoclastic-vasculitis"], ["lichen-planus", "lichenoid-drug-eruption"],
    ["drug-reaction-with-eosinophilia-and-systemic-symptoms-dress", "lichenoid-drug-eruption leukocytoclastic-vasculitis contact-dermatitis"],
    ["toxic-epidermal-necrolysis", "erythema-multiforme leukocytoclastic-vasculitis"], ["erythema-multiforme", "toxic-epidermal-necrolysis"], ["pigmented-demodicosis", "contact-dermatitis"]
  ]);
  /* The same for a single case, where its own record says that the picture does not separate the two. */
  const CASE_BLOCK = table([
    ["case-g25-02", "melanoma"], ["case-m20261224-18", "melanoma"], ["case-m20261224-20", "melanoma"], ["case-m20261224-22", "melanoma lentigo-maligna"], ["case-g31-01", "melanoma"],
    ["case-g18-13", "squamous-cell-carcinoma-in-situ"], ["case-d20261224-01", "pyogenic-granuloma"], ["case-b20261202-10", "squamous-cell-carcinoma seborrheic-keratosis actinic-keratosis"],
    ["case-p20261225-08", "squamous-cell-carcinoma pemphigus-vulgaris"], ["case-b20261203-17", "actinic-keratosis"]
  ]);

  /* Realistic alternatives, nearest first. Used after the differentials that the case itself records. */
  const NEAR = table([
    ["melanoma", "melanocytic-nevus seborrheic-keratosis basal-cell-carcinoma solar-lentigo blue-nevus angiokeratoma dermatofibroma pyogenic-granuloma"],
    ["lentigo-maligna", "solar-lentigo seborrheic-keratosis melanocytic-nevus basal-cell-carcinoma blue-nevus"],
    ["melanocytic-nevus", "melanoma seborrheic-keratosis dermatofibroma basal-cell-carcinoma solar-lentigo angiokeratoma pyogenic-granuloma"],
    ["blue-nevus", "melanoma angiokeratoma dermatofibroma seborrheic-keratosis cherry-angioma basal-cell-carcinoma pyogenic-granuloma"],
    ["spitz-nevus", "melanoma solar-lentigo angiokeratoma pyogenic-granuloma seborrheic-keratosis dermatofibroma"],
    ["basal-cell-carcinoma", "melanoma squamous-cell-carcinoma seborrheic-keratosis actinic-keratosis melanocytic-nevus sebaceous-hyperplasia dermatofibroma pyogenic-granuloma"],
    ["squamous-cell-carcinoma", "basal-cell-carcinoma actinic-keratosis seborrheic-keratosis pyogenic-granuloma melanoma dermatofibroma"],
    ["squamous-cell-carcinoma-in-situ", "basal-cell-carcinoma psoriasis seborrheic-keratosis lichen-planus-like-keratosis tinea-corporis melanoma"],
    ["keratoacanthoma", "basal-cell-carcinoma melanoma pyogenic-granuloma dermatofibroma seborrheic-keratosis molluscum-contagiosum"],
    ["actinic-keratosis", "squamous-cell-carcinoma basal-cell-carcinoma seborrheic-keratosis psoriasis discoid-lupus-erythematosus melanoma"],
    ["seborrheic-keratosis", "melanoma melanocytic-nevus basal-cell-carcinoma squamous-cell-carcinoma dermatofibroma angiokeratoma blue-nevus"],
    ["solar-lentigo", "lentigo-maligna melanocytic-nevus basal-cell-carcinoma blue-nevus pityriasis-versicolor dermatofibroma"],
    ["lichen-planus-like-keratosis", "melanocytic-nevus psoriasis dermatofibroma lichen-planus tinea-corporis blue-nevus"],
    ["dermatofibroma", "melanocytic-nevus melanoma basal-cell-carcinoma seborrheic-keratosis dermatofibrosarcoma-protuberans blue-nevus pyogenic-granuloma"],
    ["dermatofibrosarcoma-protuberans", "melanoma pyogenic-granuloma squamous-cell-carcinoma kaposi-sarcoma melanocytic-nevus"],
    ["cutaneous-rosai-dorfman-disease", "dermatofibroma pyogenic-granuloma basal-cell-carcinoma squamous-cell-carcinoma melanoma"],
    ["kaposi-sarcoma", "lymphangioma pyogenic-granuloma dermatofibroma melanoma cherry-angioma angiokeratoma blue-nevus"],
    ["pyogenic-granuloma", "kaposi-sarcoma cherry-angioma basal-cell-carcinoma dermatofibroma squamous-cell-carcinoma blue-nevus"],
    ["lymphangioma", "kaposi-sarcoma pyogenic-granuloma melanoma dermatofibroma blue-nevus"], ["angiokeratoma", "melanoma blue-nevus pyogenic-granuloma kaposi-sarcoma seborrheic-keratosis"],
    ["cherry-angioma", "melanoma pyogenic-granuloma spider-telangiectasia basal-cell-carcinoma kaposi-sarcoma dermatofibroma"], ["spider-telangiectasia", "cherry-angioma basal-cell-carcinoma pyogenic-granuloma sebaceous-hyperplasia dermatofibroma"],
    ["sebaceous-hyperplasia", "basal-cell-carcinoma molluscum-contagiosum melanocytic-nevus dermatofibroma seborrheic-keratosis"], ["trichoblastoma", "melanocytic-nevus seborrheic-keratosis sebaceous-hyperplasia melanoma dermatofibroma"],
    ["malignant-melanocytic-matricoma", "seborrheic-keratosis blue-nevus angiokeratoma dermatofibroma pyogenic-granuloma"], ["mammary-paget-disease", "psoriasis basal-cell-carcinoma melanoma tinea-corporis lichen-planus"],
    ["psoriasis", "tinea-corporis lichen-planus discoid-lupus-erythematosus pityriasis-rosea-like-eruption secondary-syphilis"], ["hand-eczema", "scabies cutaneous-larva-migrans secondary-syphilis erythema-multiforme lichen-planus"],
    ["contact-dermatitis", "tinea-corporis psoriasis bullous-erysipelas herpes-zoster erythema-multiforme"], ["tinea-corporis", "psoriasis discoid-lupus-erythematosus pityriasis-rosea-like-eruption contact-dermatitis lichen-planus"],
    ["erythema-annulare-centrifugum", "psoriasis lichen-planus discoid-lupus-erythematosus pityriasis-rosea-like-eruption contact-dermatitis"], ["erythema-migrans", "tinea-corporis bullous-erysipelas contact-dermatitis leukocytoclastic-vasculitis psoriasis"],
    ["pityriasis-versicolor", "vitiligo tinea-corporis pityriasis-rosea-like-eruption psoriasis solar-lentigo"], ["vitiligo", "pityriasis-versicolor discoid-lupus-erythematosus lichen-planus tinea-corporis psoriasis"],
    ["pityriasis-rosea-like-eruption", "psoriasis tinea-corporis lichen-planus pityriasis-versicolor contact-dermatitis"], ["secondary-syphilis", "erythema-multiforme psoriasis lichen-planus leukocytoclastic-vasculitis pityriasis-versicolor"],
    ["scabies", "hand-eczema psoriasis cutaneous-larva-migrans contact-dermatitis tinea-corporis"], ["cutaneous-larva-migrans", "scabies contact-dermatitis herpes-zoster tinea-corporis hand-eczema"],
    ["pigmented-demodicosis", "darier-disease psoriasis discoid-lupus-erythematosus pityriasis-versicolor solar-lentigo"], ["darier-disease", "pigmented-demodicosis tinea-capitis psoriasis seborrheic-keratosis pemphigus-vulgaris"],
    ["cutaneous-leishmaniasis", "squamous-cell-carcinoma basal-cell-carcinoma psoriasis herpes-simplex tinea-corporis"],
    ["mycobacterial-cellulitis", "venous-leg-ulcer erythema-migrans contact-dermatitis psoriasis lichenoid-drug-eruption"], ["leukocytoclastic-vasculitis", "contact-dermatitis venous-leg-ulcer erythema-migrans psoriasis lichen-planus"],
    ["bullous-erysipelas", "bullous-pemphigoid contact-dermatitis herpes-zoster venous-leg-ulcer erythema-multiforme"], ["necrotizing-fasciitis", "venous-leg-ulcer leukocytoclastic-vasculitis cutaneous-leishmaniasis squamous-cell-carcinoma herpes-zoster"],
    ["bullous-pemphigoid", "herpes-zoster bullous-erysipelas erythema-multiforme contact-dermatitis herpes-simplex"], ["pemphigus-vulgaris", "eczema-herpeticum herpes-zoster discoid-lupus-erythematosus secondary-syphilis scabies"],
    ["eczema-herpeticum", "pemphigus-vulgaris herpes-zoster scabies secondary-syphilis erythema-multiforme"], ["herpes-simplex", "contact-dermatitis hand-eczema scabies cutaneous-larva-migrans bullous-pemphigoid"], ["herpes-zoster", "bullous-pemphigoid contact-dermatitis lichen-planus bullous-erysipelas cutaneous-larva-migrans"],
    ["lichenoid-drug-eruption", "tinea-corporis psoriasis contact-dermatitis venous-leg-ulcer bullous-erysipelas"], ["drug-reaction-with-eosinophilia-and-systemic-symptoms-dress", "toxic-epidermal-necrolysis psoriasis venous-leg-ulcer tinea-corporis bullous-erysipelas"],
    ["toxic-epidermal-necrolysis", "drug-reaction-with-eosinophilia-and-systemic-symptoms-dress bullous-pemphigoid lichen-planus bullous-erysipelas herpes-zoster"], ["erythema-multiforme", "secondary-syphilis contact-dermatitis hand-eczema leukocytoclastic-vasculitis lichen-planus"],
    ["pyoderma-gangrenosum", "squamous-cell-carcinoma bullous-erysipelas leukocytoclastic-vasculitis basal-cell-carcinoma bullous-pemphigoid"], ["venous-leg-ulcer", "necrotizing-fasciitis squamous-cell-carcinoma leukocytoclastic-vasculitis cutaneous-leishmaniasis bullous-erysipelas"],
    ["discoid-lupus-erythematosus", "psoriasis tinea-corporis cutaneous-leishmaniasis actinic-keratosis lichen-planus"], ["lichen-planus", "psoriasis herpes-zoster contact-dermatitis pityriasis-rosea-like-eruption discoid-lupus-erythematosus"],
    ["alopecia-areata", "tinea-capitis membranous-aplasia-cutis-congenita discoid-lupus-erythematosus vitiligo psoriasis"], ["tinea-capitis", "alopecia-areata psoriasis discoid-lupus-erythematosus membranous-aplasia-cutis-congenita squamous-cell-carcinoma"],
    ["membranous-aplasia-cutis-congenita", "tinea-capitis alopecia-areata discoid-lupus-erythematosus sebaceous-hyperplasia basal-cell-carcinoma"]
  ]);
  /* Where the body site changes what is realistic, this list replaces the general one. */
  const SITE_NEAR = {
    nail: words("melanoma cutaneous-haemorrhage benign-melanonychia melanocytic-nevus squamous-cell-carcinoma-in-situ onychomycosis psoriasis pyogenic-granuloma"),
    acral: words("melanoma melanocytic-nevus cutaneous-haemorrhage angiokeratoma pyogenic-granuloma dermatofibroma seborrheic-keratosis"),
    oral: words("melanoma lichen-planus oral-squamous-papilloma squamous-cell-carcinoma pyogenic-granuloma herpes-simplex melanocytic-nevus")
  };
  const CASE_NEAR = table([
    ["case-e20261225-03", "venous-leg-ulcer squamous-cell-carcinoma leukocytoclastic-vasculitis bullous-erysipelas necrotizing-fasciitis"], ["case-p20261225-11", "psoriasis herpes-simplex squamous-cell-carcinoma hand-eczema tinea-corporis"],
    ["case-i20261224-18", "tinea-corporis cutaneous-larva-migrans secondary-syphilis lichen-planus erythema-multiforme"], ["case-i20261224-05", "squamous-cell-carcinoma cutaneous-leishmaniasis pyoderma-gangrenosum psoriasis erythema-multiforme"]
  ]);
  const SITE = [["nail", /nail/i], ["oral", /tongue|gum|palate|mucosa/i], ["acral", /plantar|sole|palm|volar|heel/i]];
  const siteOf = text => { const hit = SITE.find(([, re]) => re.test(text || "")); return hit ? hit[0] : null; };
  // Only skin tumours and pigment or blood use the site lists; a rash on the sole keeps its own list.
  const SITE_GROUPS = new Set(words("melanoma melanocytic-nevus cutaneous-haemorrhage benign-melanonychia squamous-cell-carcinoma-in-situ squamous-cell-carcinoma oral-squamous-papilloma lichen-planus"));

  /* The photograph alone does not settle these. "Cannot be determined" is then an accepted answer, never a gap.
     Reasons: tissue, test (laboratory), history (history or course), view (close-up only), source (no confirmation named). */
  const REASONS = Object.freeze(["tissue", "test", "history", "view", "source"]);
  const LIMITED_GROUPS = new Map(Object.entries({
    "malignant-melanocytic-matricoma": "tissue", "trichoblastoma": "tissue", "lichen-planus-like-keratosis": "tissue", "cutaneous-rosai-dorfman-disease": "tissue", "pyoderma-gangrenosum": "tissue", "leukocytoclastic-vasculitis": "tissue", "benign-melanonychia": "tissue",
    "dermatofibrosarcoma-protuberans": "view", "mammary-paget-disease": "view", "darier-disease": "view", "kaposi-sarcoma": "tissue",
    "mycobacterial-cellulitis": "test", "cutaneous-leishmaniasis": "test", "pigmented-demodicosis": "test", "secondary-syphilis": "test", "eczema-herpeticum": "test", "bullous-erysipelas": "test",
    "lichenoid-drug-eruption": "history", "drug-reaction-with-eosinophilia-and-systemic-symptoms-dress": "history", "toxic-epidermal-necrolysis": "history", "necrotizing-fasciitis": "history", "contact-dermatitis": "history", "pityriasis-rosea-like-eruption": "history", "erythema-migrans": "history", "erythema-annulare-centrifugum": "tissue",
    "keratoacanthoma": "source", "pyogenic-granuloma": "source"
  }));
  const LIMITED_CASES = new Map(Object.entries({
    "case-g21-07": "source", "case-g18-10": "source", "case-g18-11": "source", "case-g25-03": "tissue", "case-g18-13": "source",
    "case-g25-02": "tissue", "case-m20261224-18": "tissue", "case-m20261224-20": "tissue", "case-m20261224-17": "tissue", "case-m20261224-19": "tissue", "case-m20261224-21": "tissue", "case-m20261224-22": "tissue", "case-m20261224-23": "tissue",
    "case-g31-01": "tissue", "case-g30-01": "tissue", "case-b20261202-02": "tissue", "case-b20261202-06": "tissue", "case-b20261202-07": "tissue", "case-b20261202-10": "tissue",
    "case-g26-05": "tissue", "case-g26-06": "tissue", "case-g26-07": "tissue", "case-g27-05": "tissue", "case-b20261203-01": "tissue", "case-b20261202-16": "tissue", "case-p20261225-08": "tissue"
  }));
  const limited = (caseId, group) => LIMITED_CASES.get(caseId) || LIMITED_GROUPS.get(group) || null;

  /* Documented context, offered as extra information before the final answer. It names no diagnosis. [en, tr, de] */
  const CONTEXT = {
    "case-e20261225-07": ["A 2-year-old child with fever. No known skin disease.", "2 yaşında, ateşi olan bir çocuk. Bilinen bir deri hastalığı yok.", "Ein zweijähriges Kind mit Fieber. Keine bekannte Hautkrankheit."],
    "case-e20261225-08": ["The mouth and nose are also affected.", "Ağız ve burun da tutulmuş.", "Auch Mund und Nase sind betroffen."],
    "case-e20261225-03": ["Recent travel to Costa Rica.", "Kosta Rika'ya seyahat öyküsü var.", "Reise nach Costa Rica in der Vorgeschichte."],
    "case-e20261225-01": ["Takes ruxolitinib, which weakens the immune defence.", "Bağışıklığı zayıflatan ruksolitinib kullanıyor.", "Nimmt Ruxolitinib ein, das die Abwehr schwächt."],
    "case-e20261225-05": ["Long-term immunosuppressive medicine for rheumatoid arthritis; developed septic shock.", "Romatoid artrit için uzun süredir bağışıklığı baskılayan ilaç kullanıyor; septik şok gelişmiş.", "Langfristig immunsuppressive Medikamente wegen rheumatoider Arthritis; es entwickelte sich ein septischer Schock."],
    "case-e20261225-19": ["Low platelets and a weakened immune system.", "Trombositleri düşük, bağışıklığı zayıf.", "Niedrige Thrombozyten und geschwächte Abwehr."],
    "case-e20261225-17": ["The article reports skin detachment on the hips and buttocks, affected mucosa and recent treatment with tislelizumab.", "Makaleye göre kalça ve gluteal bölgede deri soyulması ve mukoza tutulumu var; yakın zamanda tislelizumab verilmiş.", "Laut Artikel Hautablösung an Hüften und Gesäß, Schleimhautbefall und kürzliche Behandlung mit Tislelizumab."],
    "case-e20261225-18": ["Fever and raised liver values. Allopurinol was started ten days earlier.", "Ateş ve yüksek karaciğer değerleri var. On gün önce allopurinol başlanmış.", "Fieber und erhöhte Leberwerte. Allopurinol wurde zehn Tage zuvor begonnen."],
    "case-e20261225-14": ["The rash began four weeks after entecavir was started.", "Döküntü, entekavir başlandıktan dört hafta sonra çıkmış.", "Der Ausschlag begann vier Wochen nach Beginn von Entecavir."],
    "case-i20261224-06": ["The rash began 14 days after a vaccination. A blood test for syphilis was negative.", "Döküntü aşıdan 14 gün sonra başlamış. Sifiliz için kan testi negatif.", "Der Ausschlag begann 14 Tage nach einer Impfung. Der Bluttest auf Syphilis war negativ."],
    "case-i20261224-13": ["Eight days later the patch was larger.", "Sekiz gün sonra leke daha da büyümüş.", "Acht Tage später war der Fleck größer."],
    "case-i20261224-14": ["The rash has been present for four years.", "Döküntü dört yıldır var.", "Der Ausschlag besteht seit vier Jahren."],
    "case-i20261224-10": ["The rash stopped once a relative no longer used a certain product.", "Bir yakını belirli bir ürünü kullanmayı bırakınca döküntü geçmiş.", "Der Ausschlag verschwand, als eine angehörige Person ein bestimmtes Produkt nicht mehr benutzte."],
    "case-e20261225-09": ["No itch and no pain; the person had not noticed the rash.", "Kaşıntı ve ağrı yok; kişi döküntünün farkında değilmiş.", "Kein Juckreiz, kein Schmerz; die Person hatte den Ausschlag nicht bemerkt."],
    "case-e20261225-10": ["Repeated episodes over three years.", "Üç yıldır yineleyen ataklar var.", "Wiederholte Schübe seit drei Jahren."],
    "case-p20261225-09": ["A six-year-old child with a guinea pig at home.", "Altı yaşında bir çocuk; evde kobay besleniyor.", "Ein sechsjähriges Kind mit einem Meerschweinchen zu Hause."],
    "case-p20261225-10": ["A two-month-old baby.", "İki aylık bir bebek.", "Ein zwei Monate alter Säugling."], "case-p20261225-11": ["A ten-year-old child.", "On yaşında bir çocuk.", "Ein zehnjähriges Kind."],
    "case-p20261225-06": ["The mother and a sister have similar lesions.", "Annesinde ve bir kız kardeşinde benzer lezyonlar var.", "Die Mutter und eine Schwester haben ähnliche Veränderungen."],
    "case-p20261225-13": ["A seven-year-old child.", "Yedi yaşında bir çocuk.", "Ein siebenjähriges Kind."]
  };
  const context = (caseId, lang) => Object.prototype.hasOwnProperty.call(CONTEXT, caseId) ? CONTEXT[caseId][{ en: 0, tr: 1, de: 2 }[lang]] : null;

  /* Shown after the answer: an emergency that no photograph can exclude. */
  const URGENT = new Set(words("eczema-herpeticum necrotizing-fasciitis bullous-erysipelas toxic-epidermal-necrolysis drug-reaction-with-eosinophilia-and-systemic-symptoms-dress"));
  /* Product decisions of 2026-12-26 for two cases. status stays a draft until one physician approves it. */
  const DECISIONS = Object.freeze({
    "case-g21-07": Object.freeze({ group: "lentigo-maligna", scoreInvasion: false, note: Object.freeze([
      "The source names lentigo maligna melanoma and says that the patch was marked for biopsy. No tissue result is recorded. In situ and invasive disease cannot be told apart here and are not scored.",
      "Kaynak, lentigo maligna melanomu diyor ve lekenin biyopsi için işaretlendiğini yazıyor. Kayıtlı bir doku sonucu yok. İn situ ve invaziv ayrımı burada yapılamaz, bu yüzden puanlanmaz.",
      "Die Quelle nennt ein Lentigo-maligna-Melanom und schreibt, der Fleck sei für eine Biopsie markiert. Ein Gewebebefund ist nicht dokumentiert. In situ und invasiv lassen sich hier nicht unterscheiden und werden nicht gewertet."]) }),
    "case-e20261225-07": Object.freeze({ group: "eczema-herpeticum", cause: "herpes-simplex-virus", note: Object.freeze([
      "Eczema herpeticum is a widespread herpes simplex infection. In this case the diagnosis was made clinically; no virus test was done. A feverish child with many painful blisters or crusts needs urgent assessment, and a swab can confirm the virus.",
      "Egzama herpetikum, yaygın bir herpes simpleks enfeksiyonudur. Bu vakada tanı klinik olarak konmuş, virüs testi yapılmamış. Çok sayıda ağrılı vezikülü veya kabuğu olan ateşli bir çocuk acilen değerlendirilmelidir; sürüntü örneği virüsü doğrulayabilir.",
      "Das Eczema herpeticatum ist eine ausgedehnte Herpes-simplex-Infektion. In diesem Fall wurde die Diagnose klinisch gestellt, ein Virustest erfolgte nicht. Ein fieberndes Kind mit vielen schmerzhaften Bläschen oder Krusten muss dringend untersucht werden; ein Abstrich kann das Virus nachweisen."]) })
  });
  return Object.freeze({ BLOCK, CASE_BLOCK, NEAR, SITE_NEAR, CASE_NEAR, SITE_GROUPS, REASONS, LIMITED_GROUPS, LIMITED_CASES, CONTEXT, URGENT, DECISIONS, siteOf, limited, context });
});
