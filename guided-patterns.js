/* Original teaching diagrams. Coordinates describe drawings, never pixels of a case.
   The prompts paraphrase the canonical definitions and lookFor fields. Review required. */
(function (root) {
  "use strict";
  const registry = root.DOCUTIS_PATTERNS;
  const patterns = new Map(registry.patterns.map(p => [p.id, p]));
  const index = lang => lang === "tr" ? 1 : lang === "de" ? 2 : 0;
  const tips = {
    "polymorphous-vessels": [
      "Birden fazla damar biçimi",
      "Compare the outlines of individual vessels. Can you distinguish at least two shapes?",
      "Damarların şekillerini tek tek karşılaştır. En az iki farklı şekil seçebiliyor musun?",
      "Vergleiche die Form einzelner Gefäße. Erkennst du mindestens zwei verschiedene Formen?"
    ],
    "atypical-pigment-network": [
      "Atipik pigment ağı",
      "Trace the brown mesh. Where do lines become thicker, darker or interrupted?",
      "Kahverengi ağı takip et. Çizgiler nerede kalınlaşıyor, koyulaşıyor veya kesintiye uğruyor?",
      "Folge dem braunen Netz. Wo werden die Linien breiter, dunkler oder unterbrochen?"
    ],
    "parallel-ridge-pattern": [
      "Paralel sırt paterni",
      "On palms and soles, look for pigment on broad ridges. If visible, sweat pores lie on the pigmented bands.",
      "Avuç içi ve ayak tabanında geniş sırtlar boyunca pigment ara. Ter bezi gözenekleri seçilebiliyorsa pigmentli bantların üzerinde yer alır.",
      "Achte an Handflächen und Fußsohlen auf Pigment auf den breiten Leisten. Sichtbare Schweißporen liegen auf den pigmentierten Bändern."
    ],
    "parallel-furrow-pattern": [
      "Paralel oluk paterni",
      "On palms and soles, follow the thin pigmented furrows. Look for the wider, pale ridges between them.",
      "Avuç içi ve ayak tabanında ince pigmentli olukları takip et. Aralarındaki daha geniş, açık renkli sırtları ara.",
      "Folge an Handflächen und Fußsohlen den schmalen pigmentierten Furchen. Dazwischen liegen breitere, helle Leisten."
    ],
    "perifollicular-gray-dots": [
      "Folikül açıklıkları çevresinde gri noktalar",
      "On the face, find a pale follicular opening. Do gray dots surround it evenly or cluster on one side?",
      "Yüzde açık renkli bir folikül açıklığı bul. Gri noktalar çevresine eşit mi dağılmış, yoksa bir tarafta mı kümelenmiş?",
      "Suche im Gesicht eine helle Follikelöffnung. Umgeben graue Punkte sie gleichmäßig oder häufen sie sich auf einer Seite?"
    ],
    "facial-pseudonetwork": [
      "Yüzde psödoağ",
      "Look for pale follicular openings interrupting a brown field on the face. These openings create the net-like appearance.",
      "Yüzde kahverengi zemin üzerindeki açık renkli folikül açıklıklarını ara. Bu açıklıklar ağ benzeri bir görünüm oluşturur.",
      "Suche im Gesicht nach hellen Follikelöffnungen, die eine braune Fläche unterbrechen. So entsteht der netzartige Eindruck."
    ],
    "fibrillar-pattern": [
      "Fibriler patern",
      "On palms and soles, look for short oblique strokes. Compare their spacing, direction and color.",
      "Avuç içi ve ayak tabanında kısa, eğik çizgileri ara. Aralıklarını, yönlerini ve renklerini karşılaştır.",
      "Suche an Handflächen und Fußsohlen nach kurzen schrägen Strichen. Vergleiche Abstände, Richtung und Farbe."
    ],
    "irregular-acral-pigmentation": [
      "Düzensiz akral pigmentasyon",
      "On palms and soles, compare shades across the field. Look for uneven pigmentation without an orderly arrangement of lines.",
      "Avuç içi ve ayak tabanında farklı bölgelerin renk tonlarını karşılaştır. Düzenli çizgiler oluşturmayan, eşit dağılmamış pigmenti ara.",
      "Vergleiche an Handflächen und Fußsohlen die Farbtöne. Achte auf ungleichmäßig verteiltes Pigment ohne regelmäßiges Linienmuster."
    ],
    "longitudinal-nail-plate-lines": [
      "Tırnak plağında boyuna pigmentli çizgiler",
      "Follow the lines along the nail plate. Compare their width, spacing, color and parallelism.",
      "Tırnak plağı boyunca uzanan çizgileri takip et. Kalınlıklarını, aralıklarını, renklerini ve birbirine paralel olup olmadıklarını değerlendir.",
      "Folge den Linien in Längsrichtung der Nagelplatte. Vergleiche Breite, Abstand, Farbe und Parallelität."
    ],
    "hemorrhagic-structureless-area": [
      "Kırmızı-siyah yapısız kanama alanı",
      "Look for a red, maroon or red-black area. Check whether you can distinguish lines or a network within it.",
      "Kırmızı, bordo veya kırmızı-siyah bir alan ara. İçinde çizgi ya da ağ yapısı seçebiliyor musun?",
      "Suche ein rotes, weinrotes oder rot-schwarzes Areal. Erkennst du darin Linien oder ein Netz?"
    ]
  };
  const ids = Object.freeze(Object.keys(tips));
  function label(id, lang) {
    const p = patterns.get(id);
    if (!ids.includes(id) || !p) return ["Other structure", "Diğer yapı", "Andere Struktur"][index(lang)];
    return [p.displayName, tips[id][0], p.displayNameDe][index(lang)];
  }

  function shape(parent, tag, attributes) {
    const item = document.createElementNS("http://www.w3.org/2000/svg", tag);
    for (const [key, value] of Object.entries(attributes)) item.setAttribute(key, value);
    parent.appendChild(item);
    return item;
  }
  let serial = 0;
  function icon(id) {
    const svg = document.createElementNS("http://www.w3.org/2000/svg", "svg");
    svg.setAttribute("class", "gdp-icon");
    svg.setAttribute("viewBox", "0 0 96 96");
    svg.setAttribute("width", 60);
    svg.setAttribute("height", 60);
    svg.setAttribute("aria-hidden", "true");
    if (!ids.includes(id)) return svg;
    const uid = "gdp-" + ++serial;
    const defs = shape(svg, "defs", {});
    const boundary = {cx:48, cy:48, r:45};
    shape(shape(defs,"clipPath",{id:uid}),"circle",boundary);
    const field = shape(svg, "g", {"clip-path":"url(#" + uid + ")"});
    function gradient(name, center, edge) {
      const grad = shape(defs, "radialGradient", {id:uid+name, cx:"42%", cy:"43%", r:"60%"});
      shape(grad, "stop", {offset:"0%", "stop-color":center});
      shape(grad, "stop", {offset:"100%", "stop-color":edge});
      return "url(#" + uid + name + ")";
    }
    const line = (d, stroke, width) => shape(field, "path", {d, stroke, "stroke-width":width, "stroke-linecap":"round", "stroke-linejoin":"round", fill:"none"});
    const dot = (cx,cy,r,fill) => shape(field,"circle",{cx,cy,r,fill});
    const pink = id === "polymorphous-vessels" || id === "hemorrhagic-structureless-area";
    const pseudo = id === "facial-pseudonetwork";
    dot(48,48,46,gradient("base",pink ? "#ffd7cb" : pseudo ? "#a9633f" : "#edbf97", pink ? "#fff0de" : pseudo ? "#d69e75" : "#fae5cd"));
    switch (id) {
      case "polymorphous-vessels":
        for (const [x,y] of [[19,32],[28,39],[18,47],[35,32],[27,51],[62,60],[72,55],[67,72],[79,66]]) dot(x,y,2.6,"#b83b39");
        line("M37 12q18 4 8 14t8 12 M60 16q-8 13 3 14t5 13 M21 69q12-14 18-1t12 2 M38 49q10-9 16 4", "#ae2837", 3.3);
        break;
      case "atypical-pigment-network":
        line("M9 16L28 14L37 30L23 43L5 35 M28 14L35 1 M23 43L28 61L9 70 M28 61L46 65L52 83L44 97 M52 83L71 79L85 88 M71 79L76 62L95 58 M70 27L79 10", "#a06641", 2.6);
        line("M37 30L52 20L70 27L65 45L46 49L37 30 M52 20L51 4 M70 27L93 33 M65 45L76 62 M46 49L46 65", "#704026", 5.4);
        line("M13 71L20 79M47 65L56 62M30 42L37 46", "#8b5332", 3);
        break;
      case "parallel-ridge-pattern":
      case "parallel-furrow-pattern": {
        const ridge = id === "parallel-ridge-pattern";
        field.setAttribute("transform","rotate(-24 48 48)");
        for (let x=8;x<96;x+=20) {
          line("M"+x+" -3q6 22 0 49t0 54",ridge?"#84442a":"#edd2af",14);
          line("M"+(x+10)+" -3q6 22 0 49t0 54",ridge?"#ffe9cb":"#78422b",ridge?2:4);
          for (const [dx,y] of [[2,10],[3,24],[1,38],[-1,52],[-3,66],[-3,80]]) dot(x+dx,y,2,"#fff8e8");
        }
        break;
      }
      case "perifollicular-gray-dots":
      case "facial-pseudonetwork":
        for (let row=0;row<5;row++) for(let col=0;col<4;col++) {
          const x=3+col*26+row%2*13, y=4+row*22+col%2*2;
          dot(x,y,9,pseudo?"#d89669":"#c69271");
          dot(x,y,7.3,"#fff0d4");
          dot(x-1,y+1,2.8,"#ebc7a1");
          if (!pseudo) for (let j=0;j<5;j++) {
            const t = j*.55+col+row*2;
            dot(x+10.8*Math.cos(t),y+10.8*Math.sin(t),1.95,"#505564");
          }
        }
        break;
      case "fibrillar-pattern":
        for(let row=0;row<6;row++) for(let col=0;col<9;col++) {
          line("M"+(col*11-3+row%2*4)+" "+(row*17+9+col%3)+"l8 -11",col%3?"#834a2a":"#a5673f",2.6);
        }
        break;
      case "irregular-acral-pigmentation":
        shape(field,"path",{d:"M13 30Q7 8 39 14T76 25Q91 37 78 63T47 76Q13 90 21 66T13 30",fill:gradient("patch","#754638","#cb8760")});
        shape(field,"path",{d:"M42 36Q34 27 55 19T79 34L73 44Q80 60 58 54T42 36",fill:gradient("spot","#442d31","#755046")});
        break;
      case "longitudinal-nail-plate-lines":
        shape(field,"rect",{x:19,y:0,width:58,height:96,fill:"#ca926c"});
        for (const [x,w,color] of [[22,3,"#8a5135"],[31,6,"#703c29"],[38,2,"#965a3b"],[49,4,"#6a3827"],[56,2,"#7c4b30"],[65,5,"#9c603e"],[74,2,"#6d4029"]]) line("M"+x+" 0v96",color,w);
        break;
      case "hemorrhagic-structureless-area":
        shape(field,"path",{d:"M17 37C21 22 44 8 67 18Q86 27 78 50C77 72 56 86 32 76Q8 67 17 37",fill:gradient("blood","#461428","#9c2a37")});
        break;
    }
    shape(svg,"circle",{...boundary,stroke:"#884628","stroke-opacity":.25,fill:"none"});
    return svg;
  }

  // The learner can inspect a generic diagram before answering. Bibliography
  // titles may name diagnoses and are only available after explicit reveal.
  function card(id, lang, revealed = false) {
    const i = index(lang);
    function node(tag, text) {
      const element = document.createElement(tag);
      if (text) element.textContent = text;
      return element;
    }
    const box = node("details");
    box.className = "gdp-card";
    const heading = node("summary");
    heading.append(icon(id), node("span",label(id, lang)));
    box.append(heading);
    if (!ids.includes(id)) return box;
    const body = node("div");
    body.className = "gdp-body";
    const diagram = node("figure");
    diagram.append(icon(id),node("figcaption",["Schematic","Şema","Schema"][i]));
    const text = node("div");
    text.append(node("strong",["What to look for","Nelere bakmalı?","Worauf achten?"][i]), node("p",tips[id][1+i]));
    if (revealed === true) {
      const refs = node("details");
      refs.append(node("summary",["Reading","Kaynaklar","Quellen"][i]));
      for (const key of patterns.get(id).sourceIds) {
        const source = registry.sources[key];
        if (!source?.url?.startsWith("https://")) continue;
        const a = node("a",source.title);
        a.href = source.url;
        a.target = "_blank";
        a.rel = "noopener noreferrer";
        refs.append(a);
      }
      text.append(refs);
    }
    body.append(diagram, text);
    box.append(body);
    return box;
  }

  root.GUIDED_PATTERNS = Object.freeze({ids, icon, card, label});
})(window);
