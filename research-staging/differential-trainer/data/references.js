/* Bibliographic data and DOIs were read from PubMed records on 2026-12-26. "scope" says what was actually read. */
(function (root) {
  "use strict";
  const r = (authors, title, journal, year, cite, doi, pmid) => ({ authors, title, journal, year, cite, doi, pmid, scope: "PubMed abstract" });
  root.DDX_REFERENCES = {
    garbe2025: r("Garbe C, et al.", "European consensus-based interdisciplinary guideline for melanoma. Part 1: Diagnostics - Update 2024", "Eur J Cancer", 2025, "215:115152", "10.1016/j.ejca.2024.115152", "39700658"),
    stratigos2026: r("Stratigos AJ, et al.", "European consensus-based interdisciplinary guideline for invasive cutaneous squamous cell carcinoma. Part 1: Diagnostics and prevention - Update 2026", "Eur J Cancer", 2026, "243:116763", "10.1016/j.ejca.2026.116763", "42248744"),
    lallas2018: r("Lallas A, et al.", "Accuracy of Dermoscopic Criteria for the Diagnosis of Melanoma In Situ", "JAMA Dermatol", 2018, "154(4):414-419", "10.1001/jamadermatol.2017.6447", "29466542"),
    menzies2008: r("Menzies SW, et al.", "Dermoscopic evaluation of amelanotic and hypomelanotic melanoma", "Arch Dermatol", 2008, "144(9):1120-7", "10.1001/archderm.144.9.1120", "18794455"),
    carrera2017: r("Carrera C, et al.", "Dermoscopic Clues for Diagnosing Melanomas That Resemble Seborrheic Keratosis", "JAMA Dermatol", 2017, "153(6):544-551", "10.1001/jamadermatol.2017.0129", "28355453"),
    menzies2000: r("Menzies SW, et al.", "Surface microscopy of pigmented basal cell carcinoma", "Arch Dermatol", 2000, "136(8):1012-6", "10.1001/archderm.136.8.1012", "10926737"),
    reiter2021: r("Reiter O, et al.", "Dermoscopic features of basal cell carcinoma and its subtypes: A systematic review", "J Am Acad Dermatol", 2021, "85(3):653-664", "10.1016/j.jaad.2019.11.008", "31706938"),
    schiffner2000: r("Schiffner R, et al.", "Improvement of early recognition of lentigo maligna using dermatoscopy", "J Am Acad Dermatol", 2000, "42(1 Pt 1):25-32", "10.1016/s0190-9622(00)90005-7", "10607316"),
    tiodorovic2015: r("Tiodorovic-Zivkovic D, et al.", "Age, gender, and topography influence the clinical and dermoscopic appearance of lentigo maligna", "J Am Acad Dermatol", 2015, "72(5):801-8", "10.1016/j.jaad.2015.01.030", "25774013"),
    lallas2016: r("Lallas A, et al.", "Dermoscopic clues to differentiate facial lentigo maligna from pigmented actinic keratosis", "Br J Dermatol", 2016, "174(5):1079-85", "10.1111/bjd.14355", "26784739"),
    nascimento2014: r("Nascimento MM, et al.", "Inner gray halo, a novel dermoscopic feature for the diagnosis of pigmented actinic keratosis: clues for the differential diagnosis with lentigo maligna", "J Am Acad Dermatol", 2014, "71(4):708-15", "10.1016/j.jaad.2014.05.025", "24947988"),
    zaballos2008: r("Zaballos P, et al.", "Dermoscopy of dermatofibromas: a prospective morphological study of 412 cases", "Arch Dermatol", 2008, "144(1):75-83", "10.1001/archdermatol.2007.8", "18209171"),
    argenziano2004: r("Argenziano G, et al.", "Vascular structures in skin tumors: a dermoscopy study", "Arch Dermatol", 2004, "140(12):1485-9", "10.1001/archderm.140.12.1485", "15611426"),
    lin2023: r("Lin EY, et al.", "Detection of sebaceous gland hyperplasia with dermoscopy and reflectance confocal microscopy", "Front Med (Lausanne)", 2023, "10:1194748", "10.3389/fmed.2023.1194748", "37457586"),
    rosendahl2012: r("Rosendahl C, et al.", "Dermoscopy of squamous cell carcinoma and keratoacanthoma", "Arch Dermatol", 2012, "148(12):1386-92", "10.1001/archdermatol.2012.2974", "22986634"),
    nirenberg2021: r("Nirenberg A, et al.", "Keratoacanthoma: Update on the Debate", "Am J Dermatopathol", 2021, "43(4):305-307", "10.1097/DAD.0000000000001872", "33395044"),
    zalaudek2012: r("Zalaudek I, et al.", "Dermatoscopy of facial actinic keratosis, intraepidermal carcinoma, and invasive squamous cell carcinoma: a progression model", "J Am Acad Dermatol", 2012, "66(4):589-97", "10.1016/j.jaad.2011.02.011", "21839538"),
    zaballos2007: r("Zaballos P, et al.", "Dermoscopy of solitary angiokeratomas: a morphological study", "Arch Dermatol", 2007, "143(3):318-25", "10.1001/archderm.143.3.318", "17372096"),
    mun2013: r("Mun JH, et al.", "Dermoscopy of subungual haemorrhage: its usefulness in differential diagnosis from nail-unit melanoma", "Br J Dermatol", 2013, "168(6):1224-9", "10.1111/bjd.12209", "23302009"),
    wu2026: r("Wu X, et al.", "Clinical and Dermoscopic Features of Subungual Hemorrhage: A Retrospective Study of 420 Cases", "Skin Res Technol", 2026, "32(10)", "10.1111/srt.70400", "42928658"),
    koga2011: r("Koga H, et al.", "Key point in dermoscopic differentiation between early nail apparatus melanoma and benign longitudinal melanonychia", "J Dermatol", 2011, "38(1):45-52", "10.1111/j.1346-8138.2010.01175.x", "21175755"),
    sawada2014: r("Sawada M, et al.", "Proposed classification of longitudinal melanonychia based on clinical and dermoscopic criteria", "Int J Dermatol", 2014, "53(5):581-5", "10.1111/ijd.12001", "24877173"),
    saida2004: r("Saida T, et al.", "Significance of dermoscopic patterns in detecting malignant melanoma on acral volar skin: results of a multicenter study in Japan", "Arch Dermatol", 2004, "140(10):1233-8", "10.1001/archderm.140.10.1233", "15492186"),
    slawinska2022: r("Sławińska M, et al.", "Significance of Dermoscopy in Association with Clinical Features in Differentiation of Basal Cell Carcinoma and Benign Trichoblastic Tumours", "Cancers (Basel)", 2022, "14(16):3964", "10.3390/cancers14163964", "36010957")
  };
}(typeof window === "undefined" ? globalThis : window));
