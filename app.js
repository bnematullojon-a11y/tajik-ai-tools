const $=s=>document.querySelector(s);
const search=$("#search"),list=$("#word-list"),count=$("#entry-count"),message=$("#result-message"),filters=[...document.querySelectorAll(".filter")],tabs=[...document.querySelectorAll(".tab")],panels=[$("#panel-vocabulary"),$("#panel-text"),$("#panel-translator")];
let entries=[],category="all",direction="both";
const norm=s=>String(s??"").normalize("NFC").toLocaleLowerCase().trim();
function makeCard(e){const a=document.createElement("article");a.className="word-card";const top=document.createElement("div");top.className="word-top";const primary=document.createElement("span");const secondary=document.createElement("span");if(direction==="tg-en"){primary.className="word-tajik";primary.lang="tg";primary.textContent=e.tajik;secondary.className="word-english";secondary.textContent=e.english}else{primary.className="word-english";primary.textContent=e.english;secondary.className="word-tajik";secondary.lang="tg";secondary.textContent=e.tajik}top.append(primary,secondary);a.append(top);const meta=document.createElement("p");meta.className="word-meta";meta.textContent=e.category;a.append(meta);if(e.example){const ex=document.createElement("p");ex.className="word-example";ex.textContent=e.example;a.append(ex)}return a}
function render(){const q=norm(search.value),found=entries.filter(e=>(category==="all"||e.category===category)&&(!q||(direction==="en-tg"?[e.english]:direction==="tg-en"?[e.tajik,e.transliteration]:[e.tajik,e.english,e.transliteration]).some(v=>norm(v).includes(q))));list.replaceChildren();if(!found.length){const p=document.createElement("p");p.className="empty";p.textContent="No matching words yet. Try another search or category.";list.append(p)}else{const f=document.createDocumentFragment();found.forEach(e=>f.append(makeCard(e)));list.append(f)}count.textContent=`${found.length} of ${entries.length} entries`;message.textContent=`${found.length} ${found.length===1?"word":"words"} found`}
search.addEventListener("input",render);\n$("#dictionary-direction").addEventListener("change",e=>{direction=e.target.value==="both"?"both":e.target.value==="tg-en"?"tg-en":"en-tg";render()});
filters.forEach(b=>b.addEventListener("click",()=>{category=b.dataset.category;filters.forEach(x=>{const on=x===b;x.classList.toggle("active",on);x.setAttribute("aria-pressed",String(on))});render()}));
tabs.forEach((tab,i)=>tab.addEventListener("click",()=>{tabs.forEach((t,j)=>{const on=i===j;t.classList.toggle("active",on);t.setAttribute("aria-selected",String(on));panels[j].hidden=!on})}));
const input=$("#text-input"),output=$("#text-output"),copy=$("#copy-button"),status=$("#text-status");
function cleanText(s){return String(s??"").normalize("NFC").replace(/[\t\u00a0 ]+/g," ").replace(/ *\n */g,"\n").replace(/\n{3,}/g,"\n\n").trim()}
function stats(s){const t=s.trim(),words=t?t.split(/\s+/u).length:0,lines=s?s.split("\n").length:0;$("#char-count").textContent=`${s.length} ${s.length===1?"character":"characters"}`;$("#word-count").textContent=`${words} ${words===1?"word":"words"}`;$("#line-count").textContent=`${lines} ${lines===1?"line":"lines"}`}
$("#normalize-button").addEventListener("click",()=>{const result=cleanText(input.value);output.value=result;stats(result);copy.disabled=!result;status.textContent="Done. Text was normalized to NFC and extra whitespace cleaned. Spelling and grammar were not changed."});
$("#clear-button").addEventListener("click",()=>{input.value="";output.value="";stats("");copy.disabled=true;status.textContent="Text cleared.";input.focus()});
copy.addEventListener("click",async()=>{try{await navigator.clipboard.writeText(output.value);status.textContent="Copied to clipboard."}catch{output.focus();output.select();status.textContent="Clipboard unavailable. Select the text and copy it manually."}});
stats("");
fetch("./data/vocabulary.json").then(r=>{if(!r.ok)throw Error(`Vocabulary request failed: ${r.status}`);return r.json()}).then(d=>{if(!Array.isArray(d.entries))throw Error("Invalid vocabulary data");entries=d.entries;render()}).catch(e=>{count.textContent="Unavailable";message.textContent="Could not load vocabulary. Run a local web server; see README.";const p=document.createElement("p");p.className="empty";p.textContent="Start a local server and reload the page.";list.replaceChildren(p);console.error(e)});

// AI translator frontend scaffold. No API key or model call is included in this static site.
const translateInput=$("#translate-input"),translateOutput=$("#translate-output"),translateButton=$("#translate-button"),translateStatus=$("#translate-status"),sourceLanguage=$("#source-language"),targetLanguage=$("#target-language");
const TRANSLATE_API_URL="https://YOUR-WORKER-NAME.YOUR-SUBDOMAIN.workers.dev/translate";
translateButton.addEventListener("click",async()=>{
  const text=translateInput.value.trim();
  if(!text){translateStatus.textContent="Enter text to translate first.";return}
  if(!TRANSLATE_API_URL||TRANSLATE_API_URL.includes("YOUR-WORKER-NAME")){translateStatus.textContent="The translation server is not configured yet. Follow API_SETUP.md and replace the placeholder Worker URL in app.js.";return}
  translateButton.disabled=true;translateStatus.textContent="Translating…";
  try{
    const response=await fetch(TRANSLATE_API_URL,{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({text,sourceLanguage:sourceLanguage.value,targetLanguage:targetLanguage.value})});
    const data=await response.json().catch(()=>({}));
    if(!response.ok)throw new Error(data.error||"Translation request failed.");
    if(typeof data.translation!=="string"||!data.translation.trim())throw new Error("The translation service returned an empty result.");
    translateOutput.value=data.translation;translateStatus.textContent="Translation complete. Review the result, especially for formal or high-stakes use.";
  }catch(error){translateStatus.textContent=error.message||"Could not reach the translation service."}
  finally{translateButton.disabled=false}
});
$("#translate-copy").addEventListener("click",async()=>{
  if(!translateOutput.value)return;
  try{await navigator.clipboard.writeText(translateOutput.value);translateStatus.textContent="Translation copied."}
  catch{translateOutput.focus();translateOutput.select();translateStatus.textContent="Clipboard unavailable. Select and copy the translation manually."}
});
$("#translate-clear").addEventListener("click",()=>{translateInput.value="";translateOutput.value="";translateStatus.textContent="Text cleared."});
