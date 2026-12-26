/* Lazy outpatient workstation. Keep all styling local to the module. */
(() => {
  "use strict";
  const root = document.getElementById("biopsyExcisionApp");
  const data = window.DOCUTIS_BIOPSY_DATA;
  if (!root || !data) return;
  const {labels, tabs} = data;
  let active = 0, weight = "70", site = 0;
  const answers = [];
  const lang = () => ["de","tr"].includes(document.documentElement.lang) ? document.documentElement.lang : "en";
  const local = value => value[lang()];
  const number = value => value.toLocaleString(lang(), {maximumFractionDigits: 3});

  function add(parent, tag, text, attrs = {}) {
    const node = document.createElement(tag);
    for (const [key, value] of Object.entries(attrs)) node.setAttribute(key, value);
    if (text != null) node.textContent = text;
    parent.appendChild(node);
    return node;
  }
  const box = (parent, name) => add(parent,"div",null,{class:name});
  const button = (parent, text, action) => {
    const node = add(parent,"button",text,{type:"button"});
    node.addEventListener("click",action);
    return node;
  };
  function fold(parent, title) {
    const node = add(parent,"details");
    add(node,"summary",title);
    return node;
  }

  add(document.head,"style",`
    #biopsyExcisionApp {max-width:1100px;margin:auto;color:var(--ac-ink);line-height:1.55;overflow-wrap:anywhere}
    #biopsyExcisionApp * {box-sizing:border-box;min-width:0}
    #biopsyExcisionApp :is(h2,h3,p,figure,dl,dd) {margin:0;color:inherit}
    #biopsyExcisionModule:has(#bx-panel) {background:transparent;border:0;box-shadow:none;padding-inline:0}
    #biopsyExcisionApp h2 {font-size:clamp(1.7rem,4vw,2.8rem);letter-spacing:-.04em;line-height:1.12;margin:.45rem 0}
    #biopsyExcisionApp h3 {font-size:1.24rem;letter-spacing:-.02em;margin-bottom:.65rem}
    #biopsyExcisionApp :is(.kicker,a,sup) {color:var(--ac-action);font-weight:700}
    #biopsyExcisionApp .kicker {font-size:.76rem;letter-spacing:.13em;text-transform:uppercase}
    #biopsyExcisionApp :is(small,figcaption,.note) {display:block;color:var(--ac-muted);font-size:.84rem}
    #biopsyExcisionApp [role=tablist] {display:flex;overflow-x:auto;gap:6px;scrollbar-width:thin;padding:6px 3px;margin:1.15rem 0}
    #biopsyExcisionApp :is(button,input,select) {font:600 .92rem/1.35 system-ui;color:var(--ac-ink);background:var(--ac-panel);border:1px solid var(--ac-line);border-radius:14px;padding:10px 15px;margin:0;min-height:44px;max-width:100%}
    #biopsyExcisionApp button {cursor:pointer}
    #biopsyExcisionApp [role=tab] {flex:none;white-space:nowrap;border-radius:30px}
    #biopsyExcisionApp button:is([aria-selected=true],.primary) {background:var(--ac-red);border-color:var(--ac-red);color:white}
    #biopsyExcisionApp button:is(:hover,[aria-pressed=true]) {border-color:var(--ac-action)}
    #biopsyExcisionApp :focus-visible {outline:3px solid var(--ac-action);outline-offset:1px}
    #biopsyExcisionApp [role=tabpanel],#biopsyPocketCard {border-radius:22px;background:var(--ac-panel);padding:clamp(15px,3vw,32px);box-shadow:var(--ac-shadow)}
    #biopsyExcisionApp :is(details,.block + .block) {border-top:1px solid var(--ac-line);margin-top:20px;padding-top:18px}
    #biopsyExcisionApp summary {cursor:pointer;font-weight:700;padding:6px 0;min-height:40px}
    #biopsyExcisionApp .row {display:grid;gap:6px 20px;padding:.8rem 0;font-size:.96rem}
    #biopsyExcisionApp .row + .row {border-top:1px solid var(--ac-line)}
    #biopsyExcisionApp sup {margin-left:.28em;font-size:.78em;line-height:0}
    #biopsyExcisionApp sup a {text-decoration:none;padding:2px}
    #biopsyExcisionApp .grid {display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,255px),1fr));gap:16px;margin:14px 0}
    #biopsyExcisionApp svg {width:100%;max-width:440px;display:block;margin:auto;background:var(--ac-paper);border-radius:15px}
    #biopsyExcisionApp figcaption {padding:8px 0}
    #biopsyExcisionApp .photos button {width:100%;padding:0;overflow:hidden}
    #biopsyExcisionApp img {width:100%;height:200px;object-fit:contain;display:block}
    #biopsyExcisionApp .controls {display:flex;flex-wrap:wrap;align-items:center;gap:12px;margin:14px 0;font-weight:600}
    #biopsyExcisionApp input[type=number] {width:90px}
    #biopsyExcisionApp input[type=range] {flex:1 1 150px;accent-color:var(--ac-red);padding:0}
    #biopsyExcisionApp table {width:100%;table-layout:fixed;font-size:.91rem;border-collapse:collapse}
    #biopsyExcisionApp :is(th,td) {text-align:left;background:transparent;color:inherit;padding:10px 4px;border:0;border-bottom:1px solid var(--ac-line)}
    #biopsyExcisionApp th:first-child {width:46%}
    #biopsyExcisionApp :is(thead,.alert,.result,.facts) {background:var(--ac-tint)}
    #biopsyExcisionApp :is(.alert,.facts,.result) {padding:15px;border-radius:14px;margin-top:14px}
    #biopsyExcisionApp .facts {display:grid;grid-template-columns:1fr 1fr;gap:14px}
    #biopsyExcisionApp dt {font-size:.86rem;color:var(--ac-muted)}
    #biopsyExcisionApp dd {font-weight:bold}
    #biopsyExcisionApp .options {display:flex;flex-wrap:wrap;gap:8px;margin-top:12px}
    #biopsyExcisionApp .options button {text-align:left}
    #biopsyExcisionApp .result:empty {display:none}
    #biopsyExcisionApp li {padding:5px;scroll-margin-top:120px}
    #biopsyPocketCard {margin-top:18px}
    @media(min-width:760px) {
      #biopsyExcisionApp .row:has(strong) {grid-template-columns: minmax(155px,26%) 1fr}
      #biopsyExcisionApp .map {display:grid;grid-template-columns:1fr 1.5fr;gap:24px;align-items:start}
      #biopsyExcisionApp .facts {grid-template-columns:repeat(4,1fr)}
    }
    @media screen { #biopsyPocketCard.print-only {display:none} }
    @media print {
      #biopsyExcisionApp #biopsyPocketCard {display:block!important;color:black;background:white;font:10pt/1.3 system-ui;box-shadow:none;padding:0}
      #biopsyPocketCard :is(button,sup) {display:none!important}
      #biopsyExcisionApp #biopsyPocketCard .row {font-size:10pt;display:block}
      #biopsyPocketCard strong {display:block}
      #biopsyExcisionApp #biopsyPocketCard small {color:black}
    }
  `);

  function diagram(parent, title, height, draw) {
    const figure = add(parent,"figure");
    const svg = document.createElementNS("http://www.w3.org/2000/svg","svg");
    figure.appendChild(svg);
    for (const [k,v] of Object.entries({viewBox:"0 0 320 "+height,role:"img","aria-label":title,
      fill:"none",stroke:"currentColor","stroke-width":1.6,"stroke-linecap":"round","stroke-linejoin":"round"})) svg.setAttribute(k,v);
    const accent = "var(--ac-action)";
    function shape(tag, attrs) {
      const node = document.createElementNS(svg.namespaceURI,tag);
      Object.entries(attrs).forEach(([k,v])=>node.setAttribute(k,v));
      svg.appendChild(node);
      return node;
    }
    const path = (d,stroke="currentColor",fill="none",dash="none") => shape("path",{d,stroke,fill,"stroke-dasharray":dash});
    const label = (x,y,text) => {
      shape("text",{x,y,stroke:"none",fill:"currentColor","font-size":14,"font-weight":600,"text-anchor":"middle"}).textContent=text;
    };
    draw(path,label,accent);
    add(figure,"figcaption",title);
  }
  function ellipse(parent,title) {
    diagram(parent,title,176,(p,l,a)=>{
      p("M27 85 C101 65 105 47 160 47 S219 65 293 85 C219 105 215 123 160 123 S101 105 27 85Z",a,"var(--ac-tint)");
      p("M110 85H293 M160 47V123","currentColor","none","4 5");
      p("M143 80 Q144 65 163 70 Q188 79 171 96 Q151 108 143 80Z",a,a);
      p("M154 40L166 54M166 40L154 54 M27 139v10m0 -5H293m0 -5v10");
      l(160,28,"12 h"); l(82,90,"≈30°"); l(160,165,"3:1 – 4:1");
    });
  }
  function tension(parent,title) {
    diagram(parent,title,176,(p,l,a)=>{
      p("M28 70C17 -1 135 -3 124 70Q118 125 76 140Q35 125 28 70Z M45 69q10 -6 20 0M87 69q10 -6 20 0M76 74l-4 13h8M64 106q12 4 24 0");
      p("M214 19q0 12 -37 16l-15 43 18 6 12 -22Q205 106 189 145H275Q259 106 272 62l12 22 18 -6 -15 -43Q250 31 250 19M213 32q19 19 38 0");
      p("M49 38q27 -7 54 0M44 47q32 -6 64 0M42 57q34 -6 68 0M42 65l-9 -4M42 72l-9 5M110 65l9 -4M110 72l9 5M62 84l-13 20M90 84l13 20M66 119h20",a);
      for (let y=52;y<140;y+=14) p("M202 "+y+" q30 10 60 0",a);
      l(158,163,"RSTL");
    });
  }
  function danger(parent) {
    diagram(parent,local(data.zones[0]),261,(p,l,a)=>{
      p("M94 209L109 153C44 83 102 12 171 24Q234 32 231 91L226 102L245 130L231 134L234 151L227 158Q237 188 212 188L173 181L173 213L224 238M94 209L47 238", "currentColor","var(--ac-panel)");
      p("M131 113C104 82 101 143 126 138L131 121M200 100q11 -8 21 0M204 86l18 2M214 151h18M126 141L98 228M131 143L156 224");
      p("M134 110L196 62M127 135Q142 207 217 171M116 171L75 203","#268b89","none","5 3");
      p("M134 132Q142 94 132 66L145 42M133 68L111 51M184 183Q182 157 210 137L219 106",a);
      p("M132 116L209 144","#c88a26");
      [[177,64],[159,194],[81,179],[119,79],[202,123],[169,119]].forEach(([x,y],i)=>l(x,y,i+1));
      l(255,35,"VII · XI");
    });
  }
  function suture(parent,title,i) {
    diagram(parent,title,138,(p,l,a)=>{
      p("M15 52H126Q145 52 152 33L160 49L168 33Q175 52 194 52H305V117H15Z","var(--ac-muted)","var(--ac-tint)");
      p("M15 65H124Q142 65 153 49M167 49Q178 65 196 65H305M160 49V116","var(--ac-muted)","none","4 4");
      p(["M160 98C99 101 101 59 150 60L170 60C219 59 221 101 160 98M154 92l12 12M166 92l-12 12",
        "M110 44C105 113 215 113 210 44L174 28H146L110 44M104 38l12 12M116 38l-12 12",
        "M71 42C75 133 245 133 249 42L182 44Q160 84 138 44L71 42M65 36l12 12M77 36L65 48"][i],a);
      p("M142 27l7 -10 4 8M178 27l-7 -10 -4 8",a);
    });
  }

  function calculator(parent) {
    const controls = box(parent,"controls");
    add(controls,"label",local(labels.kg),{for:"bx-weight"});
    const input = add(controls,"input",null,{id:"bx-weight",type:"number",inputmode:"decimal",min:30,max:200,step:"0.1"});
    const slider = add(controls,"input",null,{type:"range",min:30,max:200,step:"0.1","aria-label":local(labels.kg)});
    input.value = weight;
    const output = add(parent,"div",null,{"aria-live":"polite"});
    function update() {
      output.replaceChildren();
      weight = input.value;
      const kg = Number(weight);
      const valid = kg >= 30 && kg <= 200 && Number.isInteger(kg * 10);
      input.setAttribute("aria-invalid",!valid);
      if (!valid) {
        add(output,"p",local(labels.invalid));
        return;
      }
      slider.value = weight;
      const table = add(output,"table",null,{"aria-label":local(data.dose[0])});
      const header = add(add(table,"thead"),"tr");
      [local(labels.drug),"mg","mL"].forEach(text=>add(header,"th",text,{scope:"col"}));
      const body = add(table,"tbody");
      for (const [name,rates,cap,strengths] of data.drugs) {
        for (const strength of strengths) {
          const row = add(body,"tr");
          const percent = number(strength/10);
          const concentration = lang()==="tr" ? "%"+percent : percent+"%";
          const agent = local(name);
          const label = agent.includes("{strength}") ? agent.replace("{strength}",concentration) : agent+" "+concentration;
          const title = add(row,"th",label,{scope:"row"});
          add(title,"small",rates.map(number).join("–")+" mg/kg · ≤"+cap+" mg");
          const amounts = rates.map(rate=>Math.min(cap,kg*rate));
          // Truncate at hundredths rather than rounding a volume above its limit.
          for (const divisor of [1,strength]) {
            const values = amounts.map(mg=>number(Math.floor(mg*100/divisor+1e-9)/100));
            add(row,"td",[...new Set(values)].join("–"));
          }
        }
      }
    }
    input.addEventListener("input",update);
    slider.addEventListener("input",()=>{input.value=slider.value; update();});
    update();
  }

  function selector(parent) {
    const controls = box(parent,"controls");
    add(controls,"label",local(labels.site),{for:"bx-site"});
    const select = add(controls,"select",null,{id:"bx-site"});
    data.sites.forEach(([title],index)=>add(select,"option",local(title),{value:index}));
    select.value = String(site);
    const fields = add(parent,"dl",null,{class:"facts","aria-live":"polite"});
    function update() {
      fields.replaceChildren();
      site = Number(select.value);
      const [,deep,skin,arc,days] = data.sites[site];
      const values = [deep,skin,local(labels.needle)+" · "+arc,days];
      local(labels.fields).split("|").forEach((label,i)=>{
        const field = box(fields,"field");
        add(field,"dt",label);
        add(field,"dd",values[i]);
      });
    }
    select.addEventListener("change",update);
    update();
  }

  function gallery(parent,keys) {
    const photos = keys.map(k=>data.photos[k]).filter(photo=>!window.DOCUTIS_QUARANTINE?.isHidden(photo.src));
    if (!photos.length) return;
    const grid = box(fold(parent,local(labels.gallery)),"grid photos");
    for (const photo of photos) {
      const title = ({de:photo.titleDe,tr:photo.titleTr,en:photo.title})[lang()];
      const figure = add(grid,"figure");
      const open = button(figure,null,()=>window.DOCUTIS_VIEWER?.openModal({...photo,title,alt:title},{title,lang:lang(),disclosed:true}));
      add(open,"img",null,{src:photo.src,alt:title,loading:"lazy"});
      const caption = add(figure,"figcaption");
      add(caption,"a",title,{href:photo.sourceUrl});
      add(caption,"span"," · "+photo.creator+" · "+local(labels.adapted)+" · ");
      add(caption,"a",photo.license,{href:photo.licenseUrl});
    }
  }

  function render(focusTab=false) {
    root.replaceChildren();
    add(root,"p",local(labels.sub),{class:"kicker"});
    add(root,"h2",local(labels.title));
    add(root,"p",local(labels.note),{class:"note",role:"note"});
    const strip = add(root,"div",null,{role:"tablist","aria-label":local(labels.sub)});
    const buttons = tabs.map((title,i)=>{
      function activate(index) {
        active = (index+tabs.length)%tabs.length;
        render(true);
      }
      const tab = button(strip,local(title),()=>activate(i));
      tab.setAttribute("role","tab");
      tab.setAttribute("id","bx-tab-"+i);
      tab.setAttribute("aria-controls","bx-panel");
      tab.setAttribute("aria-selected",i===active);
      tab.setAttribute("tabindex",i===active ? 0 : -1);
      tab.addEventListener("keydown",event=>{
        const index = {ArrowLeft:i-1,ArrowRight:i+1,Home:0,End:tabs.length-1}[event.key];
        if (index === undefined) return;
        event.preventDefault();
        activate(index);
      });
      return tab;
    });
    const panel = add(root,"div",null,{role:"tabpanel",id:"bx-panel","aria-labelledby":"bx-tab-"+active,tabindex:0});
    const refs = new Map();
    const bibliography = document.createElement("details");
    add(bibliography,"summary",local(labels.sources));
    const list = add(bibliography,"ol");
    function cite(node,ids) {
      const sup = add(node,"sup");
      ids.split(" ").forEach((key,i)=>{
        const id = "bx-ref-"+key;
        if (!refs.has(key)) {
          const [label,url] = data.sources[key];
          const item = add(list,"li",null,{id,tabindex:-1});
          add(item,"a",label,{href:url,target:"_blank",rel:"noopener noreferrer"});
          refs.set(key,{item,num:refs.size+1});
        }
        const {item,num} = refs.get(key);
        if (i) add(sup,"span",",");
        const link = add(sup,"a",num,{href:"#"+id,"aria-label":local(labels.sources)+" "+num});
        link.addEventListener("click",e=>{
          e.preventDefault();
          bibliography.open = true;
          item.focus();
          item.scrollIntoView?.({block:"center"});
        });
      });
    }
    function row(parent,value,ids) {
      const parts = local(value).split("|");
      const line = box(parent,"row");
      if (parts.length>1) add(line,"strong",parts.shift());
      const body = add(line,"p",parts[0]);
      if (ids) cite(body,ids);
    }
    function section(content,refsByRow,collapsed=false,widget=null) {
      const title = local(content[0]);
      const node = collapsed ? fold(panel,title) : box(panel,"block");
      if (!collapsed) add(node,"h3",title);
      if (widget) widget(node);
      content.slice(1).forEach((value,i)=>row(node,value,Array.isArray(refsByRow)?refsByRow[i]:refsByRow));
      return node;
    }
    if (active===0) {
      section(data.plan,["diagnosis","skin"]);
      section(data.geometry,["ellipse","tension"],false,node=>{
        const grid = box(node,"grid");
        ellipse(grid,local(data.geometry[1]).split("|")[0]);
        tension(grid,local(data.geometry[2]).split("|")[0]);
      });
      const zone = fold(panel,local(data.zones[0]));
      const map = box(zone,"map");
      danger(map);
      const key = box(map,"legend");
      data.zones.slice(1).forEach((value,i)=>row(key,value,["face","face","neck","face","face","duct"][i]));
      section(data.prevention,["blood","blood","blood","blood","pre","endo pre"],true);
      gallery(panel,["marking-melanoma","marking-defect","nail-melanoma","acral-sole"]);
    } else if (active===1) {
      section(data.dose,["doses ropi pril toxicity","pril doses"],false,calculator);
      const alert = section(data.rescue,"last");
      alert.setAttribute("class","block alert");
      section(data.blocks,["buffer","blocks","repair"],true);
      section(data.procedures,"skin",true);
      gallery(panel,["punch-4mm","punch-defects","punch-formalin","curettage-melanoma"]);
    } else if (active===2) {
      section(data.closure,"needle repair",false,selector);
      section(data.layers,["post","needle","needle","needle"],false,node=>{
        const grid = box(node,"grid");
        data.layers.slice(2).forEach((value,i)=>suture(grid,local(value).split("|")[0],i));
      });
      section(data.ladder,["recon","recon","recon","graft"],true);
      section(data.after,["post","post","post","post","scar"],true);
      gallery(panel,["simple-interrupted","primary-closure","eyelid-suturing","scalp-closure","shoulder-closure","scalp-defect","scalp-healed"]);
    } else if (active===3) {
      section(data.oncology,["bcc","bcc mohs","aad scc","aad scc","diagnosis","esmo mm"]);
      section(data.pathology,["mohs","skin","mm aad"],true);
      gallery(panel,["specimen-formalin","gross-sectioning","orientation-ink","bread-loafing","mohs-ear"]);
    } else {
      data.cases.forEach(([correct,source,content],index)=>{
        const [prompt,a,b,reason] = local(content).split("|");
        const item = fold(panel,(index+1)+". "+prompt);
        const options = box(item,"options");
        const result = add(item,"div",null,{class:"result",role:"status"});
        const choices = [a,b].map((text,i)=>button(options,text,()=>answer(i)));
        function answer(i) {
          answers[index] = i;
          choices.forEach((choice,n)=>choice.setAttribute("aria-pressed",i===n));
          result.replaceChildren();
          add(result,"strong",local(correct===i?labels.yes:labels.no)+" ");
          add(result,"span",reason);
          cite(result,source);
        }
        if (answers[index]!==undefined) answer(answers[index]);
      });
    }
    // The browser print command must also work from the four reference tabs.
    const card = add(root,"div",null,{id:"biopsyPocketCard",class:active===4 ? "" : "print-only"});
    add(card,"h3",local(labels.sub)+" · "+local(labels.pocket));
    data.pocket.forEach((entry,i)=>row(card,entry,active===4 && ["blood pre","bcc aad diagnosis esmo","post skin"][i]));
    // Preserve the shared print disclaimer hook.
    add(card,"small",local(labels.note),{class:"insitu-banner"});
    button(card,local(labels.print),()=>window.print()).setAttribute("class","primary");
    root.appendChild(bibliography);
    if (focusTab) buttons[active].focus({preventScroll:true});
    if (focusTab || active) buttons[active].scrollIntoView?.({block:"nearest",inline:"nearest"});
  }
  window.addEventListener("docutis:locale-ready",()=>render());
  document.getElementById("docutisLanguage")?.addEventListener("change",()=>render());
  render();
})();
