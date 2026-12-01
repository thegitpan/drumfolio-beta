const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["assets/export-pdf-DEdNONTM.js","assets/rolldown-runtime-BWaJ3C7D.js","assets/export-music-BA3VdwIZ.js","assets/esm-BofmuiTX.js","assets/midi-import-CLwnoems.js","assets/Midi-i8bjmdDd.js","assets/scan-roll-DpTwv2mY.js","assets/transcribe-B9egfNhk.js"])))=>i.map(i=>d[i]);
(function(){let e=document.createElement(`link`).relList;if(e&&e.supports&&e.supports(`modulepreload`))return;for(let e of document.querySelectorAll(`link[rel="modulepreload"]`))n(e);new MutationObserver(e=>{for(let t of e)if(t.type===`childList`)for(let e of t.addedNodes)e.tagName===`LINK`&&e.rel===`modulepreload`&&n(e)}).observe(document,{childList:!0,subtree:!0});function t(e){let t={};return e.integrity&&(t.integrity=e.integrity),e.referrerPolicy&&(t.referrerPolicy=e.referrerPolicy),t.credentials=e.crossOrigin===`use-credentials`?`include`:e.crossOrigin===`anonymous`?`omit`:`same-origin`,t}function n(e){if(e.ep)return;e.ep=!0;let n=t(e);fetch(e.href,n)}})();function e({state:e,save:t,jump:n}){let r=e=>document.getElementById(e),i=r(`song-sections`),a=r(`section-bar`),o=r(`section-name`),s=r(`section-list`),c=i.querySelector(`form`),l;function u(){let{project:t,map:l,live:d}=e();o.value=t.sections?.[a.value]??``,r(`section-remove`).hidden=!o.value,c.hidden=d,s.replaceChildren();for(let[e,r]of l.bars.entries()){let c=t.sections?.[r.number];if(!c)continue;let l=document.createElement(`button`);l.className=`choice`,l.textContent=r.number+` · `+c,l.onclick=()=>{d?(i.close(),n(e)):(a.value=String(r.number),u(),o.focus())},s.append(l)}s.children.length||(s.textContent=d?`Aggiungi le sezioni in Studio.`:`Nessuna sezione salvata.`)}async function d(n){let s=e();if(s.session!==l){i.close();return}let c=o.value.trim();if(!c&&!n)return;let d={...s.project.sections};n?delete d[a.value]:d[a.value]=c;try{await t(d),e().session===l?u():i.close()}catch(e){r(`section-error`).textContent=e.message}}c.onsubmit=e=>{e.preventDefault(),d(!1)},r(`section-remove`).onclick=()=>d(!0),a.onchange=u,r(`section-close`).onclick=()=>i.close();function f(){let t=e();l=t.session,a.replaceChildren();for(let e of t.map.bars)e.number>0&&a.add(new Option(`Battuta `+e.number,String(e.number)));a.value=String(Math.max(1,t.map.bars[t.index].number)),r(`section-error`).textContent=``,u(),i.showModal()}r(`open-sections`).onclick=f,r(`study-sections`).onclick=()=>{r(`study-dialog`).close(),f()}}var t=`modulepreload`,n=function(e){return`/drumfolio-beta/`+e},r={},i=function(e){return e.pathname.endsWith(`.css`)},a=function(e,t,n){if(t in e)return e[t];let r=n();if(!r){e[t]=void 0;return}let i=r.then(()=>{e[t]=void 0},n=>{throw e[t]=void 0,n});return e[t]=i,i},o=function(e,o,s){let c=Promise.resolve();if(o&&o.length>0){let e,l=document.querySelector(`meta[property=csp-nonce]`),u=l?.nonce||l?.getAttribute(`nonce`);function d(e){return Promise.all(e.map(e=>Promise.resolve(e).then(e=>({status:`fulfilled`,value:e}),e=>({status:`rejected`,reason:e}))))}function f(e){return import.meta.resolve?new URL(import.meta.resolve(e)):new URL(e,import.meta.url)}c=d(o.map(o=>{o=n(o,s);let c=f(o),l=i(c);return a(r,c.href,()=>{if(e===void 0){e={all:new Set,styles:new Set};let t=document.getElementsByTagName(`link`);for(let n=t.length-1;n>=0;n--){let r=t[n];e.all.add(r.href),r.rel===`stylesheet`&&e.styles.add(r.href)}}if((l?e.styles:e.all).has(c.href))return;let n=document.createElement(`link`);if(n.rel=l?`stylesheet`:t,l||(n.as=`script`),n.crossOrigin=``,n.href=c.href,u&&n.setAttribute(`nonce`,u),document.head.appendChild(n),l)return new Promise((e,t)=>{let r=i=>{n.removeEventListener(`load`,r),n.removeEventListener(`error`,r),i.type===`error`?t(Error(`Unable to preload CSS for ${c}`)):e(i)};n.addEventListener(`load`,r),n.addEventListener(`error`,r)})})}).filter(e=>e!==void 0))}function l(e){let t=new Event(`vite:preloadError`,{cancelable:!0});if(t.payload=e,window.dispatchEvent(t),!t.defaultPrevented)throw e}return c.then(t=>{for(let e of t||[])e.status===`rejected`&&l(e.reason);return e().catch(l)})},s=e=>document.getElementById(e),c={pdf:`PDF`,drums:`progetto .drums`,mid:`MIDI`,musicxml:`MusicXML`};function l(e){let t=s(`export-dialog`),n=s(`export-format`),r=0,i,a;function l(){r++,i&&URL.revokeObjectURL(i),i=null,a=null;for(let e of[`export-download`,`export-print`])s(e).removeAttribute(`href`);s(`export-actions`).hidden=!0}async function u(){l();let t=r,u=n.value;s(`export-status`).textContent=`Preparazione `+c[u]+`…`;try{let n=await e(),l;if(u===`pdf`&&(l=await(await o(async()=>{let{exportPdf:e}=await import(`./export-pdf-DEdNONTM.js`);return{exportPdf:e}},__vite__mapDeps([0,1]))).exportPdf(n)),u===`drums`&&(l=new Blob([JSON.stringify(n.project)],{type:`application/json`})),u===`mid`&&(l=await(await o(async()=>{let{exportMidi:e}=await import(`./export-music-BA3VdwIZ.js`);return{exportMidi:e}},__vite__mapDeps([2,1]))).exportMidi(n)),u===`musicxml`&&(l=(await o(async()=>{let{exportXml:e}=await import(`./export-music-BA3VdwIZ.js`);return{exportXml:e}},__vite__mapDeps([2,1]))).exportXml(n)),r!==t)return;let d=(n.title.replace(/[\x00-\x1f<>:"/\\|?*]/g,` `).trim().slice(0,120)||`Spartito`)+`.`+u;a=new File([l],d,{type:l.type}),i=URL.createObjectURL(a),s(`export-download`).href=i,s(`export-download`).download=d,s(`export-download`).textContent=`Scarica `+c[u],s(`export-print`).hidden=u!==`pdf`,u===`pdf`&&(s(`export-print`).href=i),s(`export-share`).hidden=!navigator.canShare?.({files:[a]}),s(`export-share`).textContent=`Condividi `+c[u],s(`export-status`).textContent=d,s(`export-actions`).hidden=!1}catch(e){r===t&&(s(`export-status`).textContent=e.message||`Esportazione interrotta. Riprova.`)}}s(`export-score`).onclick=()=>{t.open||(n.value=`pdf`,t.showModal(),u())},n.onchange=u,t.onclose=l,s(`export-close`).onclick=()=>t.close(),s(`export-share`).onclick=async()=>{try{await navigator.share({files:[a]})}catch(e){e.name!==`AbortError`&&(s(`export-status`).textContent=`Puoi scaricare il file.`)}}}function u(e){return new Promise((t,n)=>{let r=indexedDB.open(e,1);r.onupgradeneeded=()=>{for(let e of[`scores`,`audio`,`settings`])r.result.createObjectStore(e)},r.onsuccess=()=>t(r.result),r.onerror=()=>n(r.error)})}var d=u(`drumfolio-studio`),f=d,p=null;function m(e){p=e,f=e?u(`drumfolio-studio-user-`+e):d}var h=()=>p;async function g(e,t,n,r=f){let i=await r;return new Promise((r,a)=>{let o=i.transaction(e,t),s=n(o.objectStore(e));o.oncomplete=()=>r(s.result),o.onerror=o.onabort=()=>a(o.error??Error(`Salvataggio interrotto.`))})}function ee(e){return e?.bytes instanceof ArrayBuffer?new File([e.bytes],e.name,{type:e.type}):e}async function _(e){return{name:e.name,type:e.type,bytes:await e.arrayBuffer()}}async function v(e,t){let n=await g(e,`readonly`,e=>e.get(t));return e===`audio`?ee(n):t===`pending-song`&&n?{...n,file:ee(n.file)}:n}function y(e,t){return!p||e.id===`pocket-study`?{...e,localRevision:crypto.randomUUID()}:{...e,revision:t?.revision??null,change:crypto.randomUUID()}}function te(e){p&&e?.id!==`pocket-study`&&window.dispatchEvent(new Event(`score-written`))}async function ne(e,t){let n=await f;return new Promise((r,i)=>{let a=n.transaction(`scores`,`readwrite`),o=a.objectStore(`scores`),s=o.get(e),c,l;s.onsuccess=()=>{try{c=t(s.result),c&&o.put(c,e)}catch(e){l=e,a.abort()}},a.oncomplete=()=>r(c),a.onabort=a.onerror=()=>i(l??a.error??Error(`Salvataggio interrotto.`))})}var b=e=>e?.change??e?.revision??e?.localRevision??null;async function x(e,t,n,r){if(e===`scores`){let e=await ne(t,e=>{if(r!==void 0&&b(e)!==r)throw Error(`Lo spartito è stato aggiornato. Riaprilo dal repertorio per continuare.`);return y(n,e)});return te(e),e}return e===`audio`&&(n=await _(n)),t===`pending-song`&&(n={...n,file:await _(n.file)}),g(e,`readwrite`,e=>e.put(n,t))}var re=(e,t)=>g(e,`readonly`,e=>e.count(t)).then(e=>e>0),ie=async()=>(await he()).filter(e=>!e.deleted);async function ae(e,t){let n=f,r=(await g(`scores`,`readonly`,e=>e.getAll(),n)).filter(({project:e})=>e&&Math.abs(e.duration-t)<.02&&(Number.isInteger(e.first_numbered_bar)||[`aligned`,`manual`,`pickup`].includes(e.bar_source)));if(!r.length)return;let i=await g(`settings`,`readonly`,e=>e.get(`active`),n);r.sort((e,t)=>Number(t.id===i)-Number(e.id===i));let a,o;for(let{id:s,project:c}of r){let r=ee(await g(`audio`,`readonly`,e=>e.get(s),n));if(!r||r.size!==e.size)continue;a??=new Uint8Array(await e.arrayBuffer());let l=new Uint8Array(await r.arrayBuffer());if(!a.every((e,t)=>e===l[t]))continue;let{bpm:u,meter:d,bar_times:f,bar_source:p,first_numbered_bar:m}=c,h={duration:t,bpm:u,meter:d,bar_times:f,bar_source:p,first_numbered_bar:m};if(s===i)return h;if(o&&JSON.stringify(o)!==JSON.stringify(h))return;o=h}return o}function oe(){return g(`settings`,`readwrite`,e=>e.delete(`pending-song`))}async function se(e,t,n,r=!1,i){let a=await f;return new Promise((o,s)=>{let c=a.transaction([`scores`,`audio`,`settings`],`readwrite`);c.oncomplete=()=>{te(e),o(e)},c.onabort=c.onerror=()=>s(c.error??Error(`Spazio insufficiente per salvare il brano.`));try{let a=c.objectStore(`scores`),o=c.objectStore(`audio`),s=c.objectStore(`settings`);a.add(e,e.id),t&&o.put(t,e.id),n&&o.put(n,[e.id,`drums`]),i&&s.put(i,[`pdf`,e.id]),!r&&!i&&(s.put(e.id,`active`),s.delete(`pending-song`))}catch(e){c.abort(),s(e)}})}var ce=e=>le(`pocket-study`,e);async function le(e,t){let[n,r,i]=await Promise.all([g(`audio`,`readonly`,t=>t.get(e)),g(`audio`,`readonly`,t=>t.get([e,`drums`])),g(`settings`,`readonly`,t=>t.get([`pdf`,e]))]);return se(y({id:crypto.randomUUID(),project:t}),n,r,!0,i)}function ue(e,t){return se(y(e),null,null,!1,t)}async function de(e,t,n){let[r,i]=await Promise.all([_(t),_(n)]);return se(y(e),r,i)}async function fe(){if(!p)return[];let[e,t]=await Promise.all([g(`scores`,`readonly`,e=>e.getAll(),d),he()]),n=new Set(t.map(e=>e.id));return e.filter(e=>e.id!==`pocket-study`&&!n.has(e.id))}async function pe(e){if(!p)throw Error(`Accedi per associare uno spartito.`);let[t,n,r,i]=await Promise.all([g(`scores`,`readonly`,t=>t.get(e),d),g(`audio`,`readonly`,t=>t.get(e),d),g(`audio`,`readonly`,t=>t.get([e,`drums`]),d),g(`settings`,`readonly`,t=>t.get([`pdf`,e]),d)]);if(!t||e===`pocket-study`)throw Error(`Spartito ospite non disponibile.`);return se(y({id:e,project:t.project}),n,r,!0,i)}async function me(e,t){let n=await f;return new Promise((r,i)=>{let a=n.transaction([`scores`,`audio`,`settings`],`readwrite`),o=a.objectStore(`settings`),s=a.objectStore(`scores`),c=a.objectStore(`audio`),l=s.get(e.id),u;l.onsuccess=()=>{let n=l.result;if(!(n?.deleted||n?.revision===e.revision)){if(n?.change===e.revision)s.put({...n,revision:e.revision,change:null},e.id);else{if(n?.change){let t=crypto.randomUUID(),r=(n.project.score_title||n.project.name)+` (copia locale)`;if(s.add(y({id:t,project:{...n.project,name:r,score_title:r}}),t),n.project.mode===`pdf`){let n=o.get([`pdf`,e.id]);n.onsuccess=()=>{n.result&&o.put(n.result,[`pdf`,t])}}for(let n of[!1,!0]){let r=c.get(n?[e.id,`drums`]:e.id);r.onsuccess=()=>{r.result&&c.put(r.result,n?[t,`drums`]:t)}}u=`conflict`}else u=`updated`;t&&o.put(t,[`pdf`,e.id]),s.put({id:e.id,revision:e.revision,pdfStorageChecked:e.pdfStorageChecked,change:null,project:{...n?.project,...e.score,detection:e.score.detection,rests:e.score.rests,bar_times:e.score.bar_times,bar_source:e.score.bar_source,first_numbered_bar:e.score.first_numbered_bar}},e.id)}}},a.oncomplete=()=>r(u),a.onerror=a.onabort=()=>i(a.error??Error(`Salvataggio interrotto.`))})}var he=()=>g(`scores`,`readonly`,e=>e.getAll());async function ge(e,{pending:t=!!p,expected:n}={}){let r=await f;return new Promise((i,a)=>{let o=r.transaction([`scores`,`audio`,`settings`],`readwrite`),s=o.objectStore(`scores`),c=o.objectStore(`audio`),l=o.objectStore(`settings`),u=s.get(e),d=!1;u.onsuccess=()=>{let r=u.result;if(!r||n!==void 0&&b(r)!==n){d=!0;return}t?s.put({id:e,deleted:!0,pdf:r.project?.mode===`pdf`||r.pdf,change:crypto.randomUUID()},e):s.delete(e),c.delete(e),c.delete([e,`drums`]),l.delete([`pdf`,e]),l.delete([`pdf-page`,e]);let i=l.get(`active`);i.onsuccess=()=>{i.result===e&&l.delete(`active`)}},o.oncomplete=()=>{t&&!d&&te({id:e}),i(!d)},o.onerror=o.onabort=()=>a(o.error)})}async function _e(){if(!p)return;let e=await f;await new Promise((t,n)=>{let r=[`settings`,`scores`,`audio`],i=e.transaction(r,`readwrite`);for(let e of r)i.objectStore(e).clear();i.oncomplete=t,i.onerror=i.onabort=()=>n(i.error)})}var ve=`<!-- @license lucide-static v1.79.0 - ISC -->
<svg
  class="lucide lucide-activity"
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="M22 12h-2.48a2 2 0 0 0-1.93 1.46l-2.35 8.36a.25.25 0 0 1-.48 0L9.24 2.18a.25.25 0 0 0-.48 0l-2.35 8.36A2 2 0 0 1 4.49 12H2" />
</svg>
`,ye=`<!-- @license lucide-static v1.79.0 - ISC -->
<svg
  class="lucide lucide-arrow-left"
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="m12 19-7-7 7-7" />
  <path d="M19 12H5" />
</svg>
`,be=`<!-- @license lucide-static v1.79.0 - ISC -->
<svg
  class="lucide lucide-audio-lines"
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="M2 10v3" />
  <path d="M6 6v11" />
  <path d="M10 3v18" />
  <path d="M14 8v7" />
  <path d="M18 5v13" />
  <path d="M22 10v3" />
</svg>
`,xe=`<!-- @license lucide-static v1.79.0 - ISC -->
<svg
  class="lucide lucide-book-open"
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="M12 5v16" />
  <path d="M20.001 19A2 2 0 0022 17V5a2 2 0 00-1.999-2L16 3.002A5 5 0 0012 5a5 5 0 00-4-2H4a2 2 0 00-2 2v12a2 2 0 001.999 2H8a5 5 0 014 2 5 5 0 014-2z" />
</svg>
`,Se=`<!-- @license lucide-static v1.79.0 - ISC -->
<svg
  class="lucide lucide-check"
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="M20 6 9 17l-5-5" />
</svg>
`,Ce=`<!-- @license lucide-static v1.79.0 - ISC -->
<svg
  class="lucide lucide-chevron-down"
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="m6 9 6 6 6-6" />
</svg>
`,we=`<!-- @license lucide-static v1.79.0 - ISC -->
<svg
  class="lucide lucide-chevron-left"
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="m15 18-6-6 6-6" />
</svg>
`,Te=`<!-- @license lucide-static v1.79.0 - ISC -->
<svg
  class="lucide lucide-chevron-right"
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="m9 18 6-6-6-6" />
</svg>
`,Ee=`<!-- @license lucide-static v1.79.0 - ISC -->
<svg
  class="lucide lucide-chevron-up"
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="m18 15-6-6-6 6" />
</svg>
`,De=`<!-- @license lucide-static v1.79.0 - ISC -->
<svg
  class="lucide lucide-chevrons-up-down"
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="m7 15 5 5 5-5" />
  <path d="m7 9 5-5 5 5" />
</svg>
`,Oe=`<!-- @license lucide-static v1.79.0 - ISC -->
<svg
  class="lucide lucide-circle-user-round"
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="M17.925 20.056a6 6 0 0 0-11.851.001" />
  <circle cx="12" cy="11" r="4" />
  <circle cx="12" cy="12" r="10" />
</svg>
`,ke=`<!-- @license lucide-static v1.79.0 - ISC -->
<svg
  class="lucide lucide-cloud-upload"
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="M12 13v8" />
  <path d="M4 14.899A7 7 0 1 1 15.71 8h1.79a4.5 4.5 0 0 1 2.5 8.242" />
  <path d="m8 17 4-4 4 4" />
</svg>
`,Ae=`<!-- @license lucide-static v1.79.0 - ISC -->
<svg
  class="lucide lucide-crown"
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="M11.562 3.266a.5.5 0 0 1 .876 0L15.39 8.87a1 1 0 0 0 1.516.294L21.183 5.5a.5.5 0 0 1 .798.519l-2.834 10.246a1 1 0 0 1-.956.734H5.81a1 1 0 0 1-.957-.734L2.02 6.02a.5.5 0 0 1 .798-.519l4.276 3.664a1 1 0 0 0 1.516-.294z" />
  <path d="M5 21h14" />
</svg>
`,je=`<!-- @license lucide-static v1.79.0 - ISC -->
<svg
  class="lucide lucide-disc-3"
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <circle cx="12" cy="12" r="10" />
  <path d="M6 12c0-1.7.7-3.2 1.8-4.2" />
  <circle cx="12" cy="12" r="2" />
  <path d="M18 12c0 1.7-.7 3.2-1.8 4.2" />
</svg>
`,Me=`<!-- @license lucide-static v1.79.0 - ISC -->
<svg
  class="lucide lucide-download"
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="M12 15V3" />
  <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
  <path d="m7 10 5 5 5-5" />
</svg>
`,Ne=`<!-- @license lucide-static v1.79.0 - ISC -->
<svg
  class="lucide lucide-drum"
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="m2 2 8 8" />
  <path d="m22 2-8 8" />
  <ellipse cx="12" cy="9" rx="10" ry="5" />
  <path d="M7 13.4v7.9" />
  <path d="M12 14v8" />
  <path d="M17 13.4v7.9" />
  <path d="M2 9v8a10 5 0 0 0 20 0V9" />
</svg>
`,Pe=`<!-- @license lucide-static v1.79.0 - ISC -->
<svg
  class="lucide lucide-ellipsis"
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <circle cx="12" cy="12" r="1" />
  <circle cx="19" cy="12" r="1" />
  <circle cx="5" cy="12" r="1" />
</svg>
`,Fe=`<!-- @license lucide-static v1.79.0 - ISC -->
<svg
  class="lucide lucide-external-link"
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="M15 3h6v6" />
  <path d="M10 14 21 3" />
  <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6" />
</svg>
`,Ie=`<!-- @license lucide-static v1.79.0 - ISC -->
<svg
  class="lucide lucide-folder-open"
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="m6 14 1.5-2.9A2 2 0 0 1 9.24 10H20a2 2 0 0 1 1.94 2.5l-1.54 6a2 2 0 0 1-1.95 1.5H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h3.9a2 2 0 0 1 1.69.9l.81 1.2a2 2 0 0 0 1.67.9H18a2 2 0 0 1 2 2v2" />
</svg>
`,Le=`<!-- @license lucide-static v1.79.0 - ISC -->
<svg
  class="lucide lucide-headphones"
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="M3 14h3a2 2 0 0 1 2 2v3a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-7a9 9 0 0 1 18 0v7a2 2 0 0 1-2 2h-1a2 2 0 0 1-2-2v-3a2 2 0 0 1 2-2h3" />
</svg>
`,Re=`<!-- @license lucide-static v1.79.0 - ISC -->
<svg
  class="lucide lucide-headset"
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="M3 11h3a2 2 0 0 1 2 2v3a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-5Zm0 0a9 9 0 1 1 18 0m0 0v5a2 2 0 0 1-2 2h-1a2 2 0 0 1-2-2v-3a2 2 0 0 1 2-2h3Z" />
  <path d="M21 16v2a4 4 0 0 1-4 4h-5" />
</svg>
`,ze=`<!-- @license lucide-static v1.79.0 - ISC -->
<svg
  class="lucide lucide-history"
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8" />
  <path d="M3 3v5h5" />
  <path d="M12 7v5l4 2" />
</svg>
`,Be=`<!-- @license lucide-static v1.79.0 - ISC -->
<svg
  class="lucide lucide-house"
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="M15 21v-8a1 1 0 0 0-1-1h-4a1 1 0 0 0-1 1v8" />
  <path d="M3 10a2 2 0 0 1 .709-1.528l7-6a2 2 0 0 1 2.582 0l7 6A2 2 0 0 1 21 10v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" />
</svg>
`,Ve=`<!-- @license lucide-static v1.79.0 - ISC -->
<svg
  class="lucide lucide-link-2"
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="M9 17H7A5 5 0 0 1 7 7h2" />
  <path d="M15 7h2a5 5 0 1 1 0 10h-2" />
  <line x1="8" x2="16" y1="12" y2="12" />
</svg>
`,He=`<!-- @license lucide-static v1.79.0 - ISC -->
<svg
  class="lucide lucide-list-music"
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="M16 5H3" />
  <path d="M11 12H3" />
  <path d="M11 19H3" />
  <path d="M21 16V5" />
  <circle cx="18" cy="16" r="3" />
</svg>
`,Ue=`<!-- @license lucide-static v1.79.0 - ISC -->
<svg
  class="lucide lucide-lock-keyhole"
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <circle cx="12" cy="16" r="1" />
  <rect x="3" y="10" width="18" height="12" rx="2" />
  <path d="M7 10V7a5 5 0 0 1 10 0v3" />
</svg>
`,We=`<!-- @license lucide-static v1.79.0 - ISC -->
<svg
  class="lucide lucide-log-in"
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="m10 17 5-5-5-5" />
  <path d="M15 12H3" />
  <path d="M15 3h4a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2h-4" />
</svg>
`,Ge=`<!-- @license lucide-static v1.79.0 - ISC -->
<svg
  class="lucide lucide-maximize-2"
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="M15 3h6v6" />
  <path d="m21 3-7 7" />
  <path d="m3 21 7-7" />
  <path d="M9 21H3v-6" />
</svg>
`,Ke=`<!-- @license lucide-static v1.79.0 - ISC -->
<svg
  class="lucide lucide-mic"
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="M12 19v3" />
  <path d="M19 10v2a7 7 0 0 1-14 0v-2" />
  <rect x="9" y="2" width="6" height="13" rx="3" />
</svg>
`,qe=`<!-- @license lucide-static v1.79.0 - ISC -->
<svg
  class="lucide lucide-music-2"
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="m19 6-5.2-3.9a.5.5 0 0 0-.8.4V18" />
  <circle cx="9" cy="18" r="4" />
</svg>
`,Je=`<!-- @license lucide-static v1.79.0 - ISC -->
<svg
  class="lucide lucide-panel-left"
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <rect width="18" height="18" x="3" y="3" rx="2" />
  <path d="M9 3v18" />
</svg>
`,Ye=`<!-- @license lucide-static v1.79.0 - ISC -->
<svg
  class="lucide lucide-pause"
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <rect x="14" y="3" width="5" height="18" rx="1" />
  <rect x="5" y="3" width="5" height="18" rx="1" />
</svg>
`,Xe=`<!-- @license lucide-static v1.79.0 - ISC -->
<svg
  class="lucide lucide-pencil-line"
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="M13 21h8" />
  <path d="m15 5 4 4" />
  <path d="M21.174 6.812a1 1 0 0 0-3.986-3.987L3.842 16.174a2 2 0 0 0-.5.83l-1.321 4.352a.5.5 0 0 0 .623.622l4.353-1.32a2 2 0 0 0 .83-.497z" />
</svg>
`,Ze=`<!-- @license lucide-static v1.79.0 - ISC -->
<svg
  class="lucide lucide-pencil"
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="M21.174 6.812a1 1 0 0 0-3.986-3.987L3.842 16.174a2 2 0 0 0-.5.83l-1.321 4.352a.5.5 0 0 0 .623.622l4.353-1.32a2 2 0 0 0 .83-.497z" />
  <path d="m15 5 4 4" />
</svg>
`,Qe=`<!-- @license lucide-static v1.79.0 - ISC -->
<svg
  class="lucide lucide-play"
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="M5 5a2 2 0 0 1 3.008-1.728l11.997 6.998a2 2 0 0 1 .003 3.458l-12 7A2 2 0 0 1 5 19z" />
</svg>
`,$e=`<!-- @license lucide-static v1.79.0 - ISC -->
<svg
  class="lucide lucide-plus"
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="M5 12h14" />
  <path d="M12 5v14" />
</svg>
`,et=`<!-- @license lucide-static v1.79.0 - ISC -->
<svg
  class="lucide lucide-radio"
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="M16.247 7.761a6 6 0 0 1 0 8.478" />
  <path d="M19.075 4.933a10 10 0 0 1 0 14.134" />
  <path d="M4.925 19.067a10 10 0 0 1 0-14.134" />
  <path d="M7.753 16.239a6 6 0 0 1 0-8.478" />
  <circle cx="12" cy="12" r="2" />
</svg>
`,tt=`<!-- @license lucide-static v1.79.0 - ISC -->
<svg
  class="lucide lucide-redo-2"
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="m15 14 5-5-5-5" />
  <path d="M20 9H9.5A5.5 5.5 0 0 0 4 14.5A5.5 5.5 0 0 0 9.5 20H13" />
</svg>
`,nt=`<!-- @license lucide-static v1.79.0 - ISC -->
<svg
  class="lucide lucide-repeat"
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="m17 2 4 4-4 4" />
  <path d="M3 11v-1a4 4 0 0 1 4-4h14" />
  <path d="m7 22-4-4 4-4" />
  <path d="M21 13v1a4 4 0 0 1-4 4H3" />
</svg>
`,rt=`<!-- @license lucide-static v1.79.0 - ISC -->
<svg
  class="lucide lucide-save"
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="M15.2 3a2 2 0 0 1 1.4.6l3.8 3.8a2 2 0 0 1 .6 1.4V19a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2z" />
  <path d="M17 21v-7a1 1 0 0 0-1-1H8a1 1 0 0 0-1 1v7" />
  <path d="M7 3v4a1 1 0 0 0 1 1h7" />
</svg>
`,it=`<!-- @license lucide-static v1.79.0 - ISC -->
<svg
  class="lucide lucide-search"
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="m21 21-4.34-4.34" />
  <circle cx="11" cy="11" r="8" />
</svg>
`,at=`<!-- @license lucide-static v1.79.0 - ISC -->
<svg
  class="lucide lucide-settings-2"
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="M14 17H5" />
  <path d="M19 7h-9" />
  <circle cx="17" cy="17" r="3" />
  <circle cx="7" cy="7" r="3" />
</svg>
`,ot=`<!-- @license lucide-static v1.79.0 - ISC -->
<svg
  class="lucide lucide-shield"
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z" />
</svg>
`,st=`<!-- @license lucide-static v1.79.0 - ISC -->
<svg
  class="lucide lucide-skip-back"
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="M17.971 4.285A2 2 0 0 1 21 6v12a2 2 0 0 1-3.029 1.715l-9.997-5.998a2 2 0 0 1-.003-3.432z" />
  <path d="M3 20V4" />
</svg>
`,ct=`<!-- @license lucide-static v1.79.0 - ISC -->
<svg
  class="lucide lucide-sliders-horizontal"
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="M10 5H3" />
  <path d="M12 19H3" />
  <path d="M14 3v4" />
  <path d="M16 17v4" />
  <path d="M21 12h-9" />
  <path d="M21 19h-5" />
  <path d="M21 5h-7" />
  <path d="M8 10v4" />
  <path d="M8 12H3" />
</svg>
`,lt=`<!-- @license lucide-static v1.79.0 - ISC -->
<svg
  class="lucide lucide-ticket"
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="M2 9a3 3 0 0 1 0 6v2a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-2a3 3 0 0 1 0-6V7a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2Z" />
  <path d="M13 5v2" />
  <path d="M13 17v2" />
  <path d="M13 11v2" />
</svg>
`,ut=`<!-- @license lucide-static v1.79.0 - ISC -->
<svg
  class="lucide lucide-trash-2"
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="M10 11v6" />
  <path d="M14 11v6" />
  <path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6" />
  <path d="M3 6h18" />
  <path d="M8 6V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2" />
</svg>
`,dt=`<!-- @license lucide-static v1.79.0 - ISC -->
<svg
  class="lucide lucide-undo-2"
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="M9 14 4 9l5-5" />
  <path d="M4 9h10.5a5.5 5.5 0 0 1 5.5 5.5a5.5 5.5 0 0 1-5.5 5.5H11" />
</svg>
`,ft=`<!-- @license lucide-static v1.79.0 - ISC -->
<svg
  class="lucide lucide-upload"
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="M12 3v12" />
  <path d="m17 8-5-5-5 5" />
  <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
</svg>
`,pt=`<!-- @license lucide-static v1.79.0 - ISC -->
<svg
  class="lucide lucide-volume-2"
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="M11 4.702a.705.705 0 0 0-1.203-.498L6.413 7.587A1.4 1.4 0 0 1 5.416 8H3a1 1 0 0 0-1 1v6a1 1 0 0 0 1 1h2.416a1.4 1.4 0 0 1 .997.413l3.383 3.384A.705.705 0 0 0 11 19.298z" />
  <path d="M16 9a5 5 0 0 1 0 6" />
  <path d="M19.364 18.364a9 9 0 0 0 0-12.728" />
</svg>
`,mt=`<!-- @license lucide-static v1.79.0 - ISC -->
<svg
  class="lucide lucide-x"
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="M18 6 6 18" />
  <path d="m6 6 12 12" />
</svg>
`,S=e=>Math.round(e*12),ht=e=>e/12,gt=[4,8,16,32,64],_t=gt.map(e=>e*1.5),vt=[...gt,..._t],yt=e=>_t.includes(e)?`1/`+e/1.5+` T`:`1/`+e,bt=[32,16,8,4,2,1,.5],xt=new Map;function St(e,t){let n=t===`dotted`?e*1.5:t===`triplet`?e*2/3:e;xt.set(S(n),{value:n,base:e,dotted:t===`dotted`,triplet:t===`triplet`,label:`1/`+32/e+(t===`dotted`?` puntato`:t===`triplet`?` in terzina`:``)})}for(let e of bt)for(let t of[`plain`,`dotted`,`triplet`])St(e,t);var Ct=[...xt.values()].map(e=>e.value);for(let e of[.25,.125])St(e,`triplet`);St(.25,`plain`);var wt=e=>Number.isFinite(e)&&xt.get(S(e))?.value===e,Tt=e=>xt.get(S(e));function Et(e){let t=S(e),n=t,r=384;for(;r;)[n,r]=[r,n%r];return t/n+`/`+384/n}var Dt=bt.map(S),Ot=[...xt.keys()].sort((e,t)=>t-e);function kt(e,t,n,r=2,i=0,a=!1){let o=new Map,s=S(t),c=S(n),l=S(i),u=[];for(let t of e){let e=S(t.tick);o.has(e)||o.set(e,[]),o.get(e).push(t);let n=t.hit??t.rest,i=Tt(n.written),a=n.snap_grid?32/n.snap_grid:r,s=i?.triplet?S(n.written):!n.written&&Tt(a)?.triplet&&(e+l)%(3*S(a))!=0?S(a):0;if(s){let t=e-(e+l)%(3*s);u.some(e=>e.start===t&&e.cell===s)||u.push({start:t,end:t+3*s,cell:s})}}let d=[...o.keys(),s].sort((e,t)=>e-t),f=[],p=0;for(let e of d)for(;p<e;){let t=o.get(p)??[],n=t.filter(e=>e.hit).map(e=>e.hit),r=t.find(e=>e.rest)?.rest,i=n.find(e=>e.written)?.written??r?.written,s=e-p,d=S(i);if(!d||d>s){let e=u.find(e=>p>=e.start&&p<e.end&&(p-e.start)%e.cell===0);if(e&&e.cell<=s)d=e.cell;else{let e=u.reduce((e,t)=>t.start>p?Math.min(e,t.start-p):e,s),r=n.length?Math.min(e,c):e;if(a&&!t.length){let e=3*c,t=Math.min(r,e-(p+l)%e);d=t===e?e:Dt.find(e=>e<=t)??Ot.find(e=>e<=t)}else d=Dt.find(e=>e<=r&&(i||(p+l)%e===0))??Ot.find(e=>e<=r)}}f.push({tick:ht(p),value:ht(d),room:ht(s),hits:n,rest:r}),p+=d}return f}var C={kick:[`Cassa`,1],low_tom:[`Tom basso`,3],snare:[`Rullante`,5],mid_tom:[`Tom medio`,6],high_tom:[`Tom alto`,7],ride:[`Ride`,8],hi_hat_closed:[`Hi-hat chiuso`,9],hi_hat_open:[`Hi-hat aperto`,9],crash:[`Crash`,10],hi_hat_pedal:[`Hi-hat a pedale`,-1],unknown:[`Da assegnare`,14]},At=e=>[`hi_hat_closed`,`hi_hat_open`,`crash`,`ride`,`unknown`].includes(e),w=(e,t)=>t?.notation===`single`?`drums`:e.instrument?At(e.instrument)?`cymbals`:`drums`:e.voice,jt=e=>Number.isInteger(e)&&e>=0&&e<=100;function Mt(e){let t=e?.overrides;return jt(e?.level)&&(t===void 0||typeof t==`object`&&!!t&&!Array.isArray(t)&&Object.entries(t).every(([e,t])=>Object.hasOwn(C,e)&&jt(t)))}var Nt=e=>vt.includes(e)||e===384;function Pt(e){if(!e||e.mode===`pdf`||typeof e.name!=`string`||e.version!==1||!Number.isFinite(e.bpm)||e.bpm<10||e.bpm>500||!Number.isFinite(e.duration)||e.duration<=0||!/^(?:[1-9]|[12]\d|3[0-2])\/(?:2|4|8|16)$/.test(e.meter)||!vt.includes(e.grid??16)||!Array.isArray(e.events)||!Array.isArray(e.automatic))throw Error(`Formato del progetto non valido.`);for(let t of[e.events,e.automatic]){let n=new Set;for(let r of t){if(!r||typeof r.id!=`string`||n.has(r.id)||!Object.hasOwn(C,r.instrument)||!Number.isFinite(r.time)||r.time<0||r.time>e.duration||!Number.isInteger(r.velocity)||r.velocity<1||r.velocity>127||r.written!==void 0&&!wt(r.written)||r.snap_grid!==void 0&&!Nt(r.snap_grid)||r.ornament!==void 0&&r.ornament!==`flam`||r.tie_over!==void 0&&typeof r.tie_over!=`boolean`||r.touch!==void 0&&![`accent`,`ghost`].includes(r.touch))throw Error(`Il progetto contiene un colpo non valido.`);n.add(r.id)}}if(e.detection!==void 0){let t=e.detection;if(!Mt(t)||!Array.isArray(t.minimum)||t.minimum.length!==e.automatic.length||!t.minimum.every(jt)||!Array.isArray(t.excluded)||!t.excluded.every(e=>typeof e==`string`))throw Error(`Impostazioni di sensibilità non valide.`)}if(e.rests!==void 0){if(!Array.isArray(e.rests))throw Error(`Elenco delle pause non valido.`);let t=new Set(e.events.map(e=>e.id));for(let n of e.rests){if(!n||typeof n.id!=`string`||t.has(n.id)||![`drums`,`cymbals`].includes(n.voice)||!Number.isFinite(n.time)||n.time<0||n.time>=e.duration||!wt(n.written)&&!(n.measure&&n.written===Number(e.meter.split(`/`)[0])*32/Number(e.meter.split(`/`)[1]))||n.snap_grid!==void 0&&!Nt(n.snap_grid))throw Error(`Il progetto contiene una pausa non valida.`);t.add(n.id)}}if(e.hidden_rests!==void 0&&(!Array.isArray(e.hidden_rests)||e.hidden_rests.some(t=>!t||![`drums`,`cymbals`].includes(t.voice)||!Number.isFinite(t.time)||t.time<0||t.time>=e.duration||!Number.isFinite(t.written)||t.written<=0)))throw Error(`Indicazioni delle pause non valide.`);if(e.bar_times!==void 0&&(!Array.isArray(e.bar_times)||!e.bar_times.length||e.bar_times.some((t,n,r)=>!Number.isFinite(t)||t<0||t>=e.duration||n&&t<=r[n-1])))throw Error(`Mappa delle battute non valida.`)}function T(e){let[t,n]=e.meter.split(`/`).map(Number),r=32/n,i=t*r,a=32/(e.grid??16),o=e.bar_times??[0],s=i*60/(8*e.bpm),c=o.length>1?o[1]-o[0]:s,l=o.length>1?o.at(-1)-o.at(-2):s,u=Math.ceil(o[0]/c-1e-9),d=[],f=e=>d.push({start:e,length:i});for(let e=0;e<u;e++)f(Math.max(0,o[0]-(u-e)*c));for(o.forEach(f);d.at(-1).start+l<e.duration-1e-8;)f(d.at(-1).start+l);d.forEach((e,t)=>{e.end=d[t+1]?.start??e.start+l}),u&&(d[0].length=Math.max(1,Math.round(i*(d[0].end-d[0].start)/c)));let p=+(d[0].length<i),m=Number.isInteger(e.first_numbered_bar)&&e.first_numbered_bar>=0&&e.first_numbered_bar<d.length?e.first_numbered_bar:e.bar_source===`manual`?u:p;d.forEach((e,t)=>{e.number=t-m+1});function h(t,n,r=e.grid??16){let i=384/r,a=S(t),o=a%i,s=Math.max(0,a-i),c=n*12;return c<=o/2?0:ht(Math.max(0,Math.min(s,o+i*Math.round((c-o)/i))))}function g(t,n=!1,r=e.grid??16){let i=0,a=d.length;for(;i+1<a;){let e=i+a>>1;d[e].start<=t?i=e:a=e}let o=d[i],s=o.length*(t-o.start)/(o.end-o.start);if(!n)return{bar:i,tick:Math.max(0,Math.min(s,o.length))};let c=Math.max(0,o.length-32/r);return i+1<d.length&&s>=(c+o.length)/2?{bar:i+1,tick:0}:{bar:i,tick:h(o.length,s,r)}}return{bars:d,at:g,seconds:(e,t)=>d[e].start+(d[e].end-d[e].start)*t/d[e].length,snapTick:h,beat:r,q:a,full:i,firstComplete:p,notation:e.notation,autoBars:e.bar_source===`beat-this`}}function Ft(e,t){if(!Number.isFinite(t)||t<10||t>500)throw Error(`Scegli un tempo tra 10 e 500 BPM.`);let n=T(e),r=n.bars.find(e=>e.number===1)?.start??n.bars[n.firstComplete]?.start??0,i={bpm:t,bar_source:`aligned`};if(e.bar_times?.length||r>0){let a=n.bars.filter(e=>e.length===n.full||e.start===r).map(n=>r+(n.start-r)*e.bpm/t).filter(t=>t>=0&&t<e.duration);i.bar_times=a.length?a:[r]}return n.bars.some(e=>e.number===1)&&(i.first_numbered_bar=T({...e,...i}).at(r).bar),i}function It(e,t,n,r){let{bar:i,tick:a}=e.at(t),o=S(e.q),s=S(e.bars[i].length),c=s%o,l=(a*12-c)/o,u=c+o*(n>0?Math.floor(l+1e-8)+1:Math.ceil(l-1e-8)-1);if(u<0&&a>1e-8&&(u=0),u<0){if(!i)return null;u=Math.max(0,S(e.bars[--i].length)-o)}else if(u>=s){if(!e.bars[++i])return null;u=0}let d=e.seconds(i,u/12);return d<r?d:null}function Lt(){let e=60/96,t=[];for(let n=0;n<12;n++){let r=(r,i,a)=>t.push({id:`pocket-`+t.length,time:(4*n+r)*e,instrument:i,velocity:a});for(let e=0;e<8;e++)r(e/2,n%4==0&&!e?`crash`:e===7&&n%3==2?`hi_hat_open`:`hi_hat_closed`,e%2?68:87);for(let e of n%2?[0,1.5,2.5]:[0,2,2.5])r(e,`kick`,104);r(1,`snare`,104),r(3,`snare`,106),n%4==3&&(r(3.5,`high_tom`,88),r(3.75,`low_tom`,96))}return{version:1,name:`Midnight Pocket`,artist:`Drumfolio Sessions`,bpm:96,meter:`4/4`,duration:48*e,grid:16,tracks:{},mode:`stem`,sections:{1:`Groove`,5:`Variazione`,9:`Ripresa`},events:t,automatic:structuredClone(t)}}function Rt(e,t,{firstBar:n=!1}={}){if(!Number.isFinite(t)||t<0||t>=e.duration)throw Error(`Scegli un punto prima della fine del brano.`);let r=T(e),i=r.bars.slice(r.firstComplete),a=i.length?i:r.bars;return zt(e,a,a.reduce((e,n)=>Math.abs(n.start-t)<Math.abs(e.start-t)?n:e),t,n)}function zt(e,t,n,r,i){let a=r-n.start,o={bar_times:t.map(e=>e===n?r:e.start+a).filter(t=>t>=0&&t<e.duration),bar_source:`aligned`};if(i||Number.isInteger(e.first_numbered_bar)||e.bar_source===`manual`){let t=T({...e,...o}),a=t.at(r).bar;o.first_numbered_bar=i?a:Math.max(0,Math.min(t.bars.length-1,a-n.number+1))}return o}function Bt(e,t){if(e.meter!==`4/4`||!Number.isFinite(t)||t<0||t>=e.duration)throw Error(`Seleziona un colpo in una battuta di 4/4.`);let{bars:n,firstComplete:r}=T(e),i=n.slice(r),a=i.map((e,t)=>t?e.start-i[t-1].start:e.end-e.start),o=e=>Math.abs(t-(i[e].start-a[e]/8)),s=i.reduce((e,t,n)=>o(n)<o(e)?n:e,0),c=a[s],l=t+c/8;if(l-c<0){let n=i[s+1],r=n?n.start-i[s].start:240/e.bpm;c=t+r/8+r<e.duration?r:240/e.bpm,l=t+c/8}if(l>=e.duration)throw Error(`Il brano finisce prima dell’uno successivo.`);return{...zt(e,i,i[s],l,!0),bar_source:`pickup`}}function Vt(e,t){if(!Number.isInteger(e.first_numbered_bar)&&e.bar_source!==`manual`)return t;let n=T(e).bars.find(e=>e.number===1)?.start;if(n===void 0)return t;let r={...e,...t,first_numbered_bar:void 0};if(e.bar_source===`pickup`)return{...t,...Rt(r,n,{firstBar:!0}),bar_source:`pickup`};let{bars:i,full:a}=T(r),o=i.reduce((e,t,r)=>Math.abs(t.start-n)<Math.abs(i[e].start-n)?r:e,0);if([`manual`,`aligned`,`beat-this-aligned`].includes(e.bar_source)){let e=i.map(e=>e.start);o>0&&i[0].length<a&&e.shift();let s=e.indexOf(i[o].start);e[s]=n;let c={...t,bar_times:e,bar_source:`beat-this-aligned`};return{...c,first_numbered_bar:T({...r,...c}).at(n).bar}}return{...t,first_numbered_bar:o}}function Ht(e,t,n){let r=T(e).at(t).bar;if(!Number.isInteger(n)||n<1||n>r+1)throw Error(`Scegli un numero fra 1 e `+(r+1)+`.`);return r-n+1}function Ut(e,t,n){let r=e.events.find(e=>e.id===t);if(!r||![4,8,16,32,64].includes(n))throw Error(`Scegli un colpo e il valore della terzina.`);let i=T(e),a=e=>i.at(e.time,!0,e.snap_grid),{bar:o,tick:s}=a(r),c=S(s),l=384/(n*1.5),u=c+3*l;if(u>S(i.bars[o].length))throw Error(`La terzina supera la stanghetta. Scegli un valore più breve.`);let d=ht(l),f=new Map,p=[],m=new Map;for(let n of[...e.events,...e.rests??[]]){if(w(n,e)!==w(r,e))continue;let i=a(n),s=S(i.tick);if(!(i.bar!==o||s>=u)){if(s<c){if(n.written&&s+S(n.written)>c)throw Error(`Una figura scritta occupa l’inizio della terzina.`)}else{if(n.voice||(s-c)%l||n.id!==t&&n.written&&n.written!==d)throw Error(`La terzina incontra un’altra figura. Accorciala o scegli un altro punto.`);if(n.instrument===r.instrument){if(m.has(s))throw Error(`Ci sono due colpi sovrapposti in questa posizione.`);m.set(s,n)}}}}for(let t=0;t<3;t++){let n=c+t*l,a=m.get(n),s=i.seconds(o,ht(n));if(s>=e.duration)throw Error(`La terzina supera la fine del brano.`);a?f.set(a.id,{...a,written:d,snap_grid:a.snap_grid??e.grid??16}):p.push({id:crypto.randomUUID(),time:s,instrument:r.instrument,velocity:r.velocity,written:d,snap_grid:384})}return e.events.map(e=>f.get(e.id)??e).concat(p)}var Wt=(e,t)=>e.overrides?.[t]??e.level;function Gt(e,t){if(e?.level!==t?.level)return!1;let n=e.overrides??{},r=t.overrides??{};return Object.keys(n).length===Object.keys(r).length&&Object.entries(n).every(([e,t])=>r[e]===t)}var Kt=[`time`,`instrument`,`velocity`,`written`,`touch`,`ornament`,`tie_over`,`snap_grid`];function qt(e,t,n=e.detection){let r=typeof t==`number`?{level:t,overrides:n?.overrides}:t;if(!Mt(r)||!n)throw Error(`Sensibilità non valida.`);let i=new Map(e.events.map(e=>[e.id,e])),a=new Set(n.excluded),o=new Map(i),s=[];for(let[t,c]of e.automatic.entries()){let e=Wt(r,c.instrument),l=Wt(n,c.instrument);if(e===l)continue;let u=n.minimum[t],d=i.get(c.id);d?(a.delete(c.id),u>e&&Kt.every(e=>d[e]===c[e])&&o.delete(d.id)):u<=l?a.add(c.id):u<=e&&!a.has(c.id)&&s.push(c)}let c=e=>e.instrument+`@`+Math.round(e.time*1e3),l=new Set([...o.values()].map(c));if(s.length){let t=T(e),n=new Map,r=new Set,i=e=>t.at(e.time,!0,e.snap_grid),a=(e,{bar:t,tick:n})=>e+`@`+t+`/`+n,u=new Map(e.automatic.map(e=>[e.id,e]));for(let e of o.values()){let t=u.get(e.id);t&&t.time===e.time&&t.instrument===e.instrument||r.add(a(e.instrument,i(e)))}for(let t of e.rests??[]){let{bar:r,tick:a}=i(t),o=w(t,e)+`@`+r;n.has(o)||n.set(o,[]),n.get(o).push([a,a+t.written])}for(let t of s){let s=i(t),u=n.get(w(t,e)+`@`+s.bar)??[];l.has(c(t))||r.has(a(t.instrument,s))||u.some(([e,t])=>s.tick>=e&&s.tick<t)||(o.set(t.id,{...t}),l.add(c(t)))}}return{events:[...o.values()].sort((e,t)=>e.time-t.time),detection:{minimum:n.minimum,level:r.level,...Object.keys(r.overrides??{}).length?{overrides:{...r.overrides}}:{},excluded:[...a]}}}var Jt=[`hi_hat_closed`,`hi_hat_open`,`hi_hat_pedal`],Yt=[...Jt,`ride`,`crash`],Xt={cymbals:Yt,hats:Jt},Zt={general:`Generale`,cymbals:`Piatti e hi-hat`,hats:`Tutti gli hi-hat`},Qt=e=>Zt[e]??C[e][0],$t=[`snare`,`kick`,`high_tom`,`mid_tom`,`low_tom`,...Yt,`unknown`];function en(e){let t=e=>`<option value="${e}">${Qt(e)}</option>`;return`<fieldset class="sensitivity-control" id="${e}-panel">
    <legend>Sensibilità di rilevamento</legend>
    <div class="sensitivity-row"><label class="sr" for="${e}-scope">Strumento o gruppo</label>
      <select id="${e}-scope">${t(`general`)}<optgroup label="Gruppi">${t(`cymbals`)}${t(`hats`)}</optgroup>
      <optgroup label="Singoli strumenti">${$t.map(t).join(``)}</optgroup></select>
      <output for="${e}" id="${e}-value">40%</output></div>
    <input type="range" min="0" max="100" step="1" id="${e}" value="40" aria-describedby="${e}-hint">
    <small id="${e}-hint"></small>
    <button type="button" class="sensitivity-reset" id="${e}-reset" hidden>Usa la sensibilità generale</button>
  </fieldset>`}function tn(e,t=()=>{}){let n=t=>document.getElementById(e+t),r=n(``),i=n(`-scope`),a=n(`-reset`),o=n(`-panel`),s,c=()=>i.value===`general`?[]:Xt[i.value]??[i.value];function l(){let e=c(),t=e.map(e=>Wt(s,e)),o=new Set(t).size>1,l=o?Math.round(t.reduce((e,t)=>e+t,0)/t.length):t[0]??s.level;r.value=String(l);let u=o?`Valori diversi`:l+`%`;n(`-value`).value=u,r.setAttribute(`aria-label`,`Sensibilità · `+Qt(i.value)),r.setAttribute(`aria-valuetext`,u);let d=s.overrides,f=Object.keys(d).length>0;a.hidden=e.length?!e.some(e=>Object.hasOwn(d,e)):!f,a.textContent=e.length?`Usa la sensibilità generale`:`Riporta tutti gli strumenti al valore generale`;let p=`Abbassa per tenere i colpi più chiari. Scegli uno strumento per regolarlo da solo.`;!e.length&&f&&(p=`Il valore generale si applica agli strumenti senza una regolazione personalizzata.`),e.length>1?p=`Sposta il cursore per impostare lo stesso valore per `+e.map(e=>Qt(e).toLowerCase()).join(`, `)+`.`:e.length&&(p=(a.hidden?`Segue il valore generale. `:``)+`Regola solo `+Qt(i.value).toLowerCase()+`.`),n(`-hint`).textContent=p;for(let e of i.options)Object.hasOwn(C,e.value)&&(e.textContent=Qt(e.value)+(Object.hasOwn(d,e.value)?` · `+d[e.value]+`%`:``))}function u(){l(),t(s,c(),Qt(i.value))}return r.oninput=()=>{let e=Number(r.value),t=c();if(!t.length)s={...s,level:e};else{let n={...s.overrides};for(let r of t)n[r]=e;s={...s,overrides:n}}u()},i.onchange=u,a.onclick=()=>{let e={...s.overrides};for(let t of c().length?c():Object.keys(e))delete e[t];s={...s,overrides:e},u()},{load({level:e=40,overrides:t={}}={},n=`general`){s={level:e,overrides:{...t}},i.value=n,l()},refresh:u,read:()=>s,disable(e){o.disabled=e}}}var nn=Object.assign({"/node_modules/lucide-static/icons/activity.svg":ve,"/node_modules/lucide-static/icons/arrow-left.svg":ye,"/node_modules/lucide-static/icons/audio-lines.svg":be,"/node_modules/lucide-static/icons/book-open.svg":xe,"/node_modules/lucide-static/icons/check.svg":Se,"/node_modules/lucide-static/icons/chevron-down.svg":Ce,"/node_modules/lucide-static/icons/chevron-left.svg":we,"/node_modules/lucide-static/icons/chevron-right.svg":Te,"/node_modules/lucide-static/icons/chevron-up.svg":Ee,"/node_modules/lucide-static/icons/chevrons-up-down.svg":De,"/node_modules/lucide-static/icons/circle-user-round.svg":Oe,"/node_modules/lucide-static/icons/cloud-upload.svg":ke,"/node_modules/lucide-static/icons/crown.svg":Ae,"/node_modules/lucide-static/icons/disc-3.svg":je,"/node_modules/lucide-static/icons/download.svg":Me,"/node_modules/lucide-static/icons/drum.svg":Ne,"/node_modules/lucide-static/icons/ellipsis.svg":Pe,"/node_modules/lucide-static/icons/external-link.svg":Fe,"/node_modules/lucide-static/icons/folder-open.svg":Ie,"/node_modules/lucide-static/icons/headphones.svg":Le,"/node_modules/lucide-static/icons/headset.svg":Re,"/node_modules/lucide-static/icons/history.svg":ze,"/node_modules/lucide-static/icons/house.svg":Be,"/node_modules/lucide-static/icons/link-2.svg":Ve,"/node_modules/lucide-static/icons/list-music.svg":He,"/node_modules/lucide-static/icons/lock-keyhole.svg":Ue,"/node_modules/lucide-static/icons/log-in.svg":We,"/node_modules/lucide-static/icons/maximize-2.svg":Ge,"/node_modules/lucide-static/icons/mic.svg":Ke,"/node_modules/lucide-static/icons/music-2.svg":qe,"/node_modules/lucide-static/icons/panel-left.svg":Je,"/node_modules/lucide-static/icons/pause.svg":Ye,"/node_modules/lucide-static/icons/pencil-line.svg":Xe,"/node_modules/lucide-static/icons/pencil.svg":Ze,"/node_modules/lucide-static/icons/play.svg":Qe,"/node_modules/lucide-static/icons/plus.svg":$e,"/node_modules/lucide-static/icons/radio.svg":et,"/node_modules/lucide-static/icons/redo-2.svg":tt,"/node_modules/lucide-static/icons/repeat.svg":nt,"/node_modules/lucide-static/icons/save.svg":rt,"/node_modules/lucide-static/icons/search.svg":it,"/node_modules/lucide-static/icons/settings-2.svg":at,"/node_modules/lucide-static/icons/shield.svg":ot,"/node_modules/lucide-static/icons/skip-back.svg":st,"/node_modules/lucide-static/icons/sliders-horizontal.svg":ct,"/node_modules/lucide-static/icons/ticket.svg":lt,"/node_modules/lucide-static/icons/trash-2.svg":ut,"/node_modules/lucide-static/icons/undo-2.svg":dt,"/node_modules/lucide-static/icons/upload.svg":ft,"/node_modules/lucide-static/icons/volume-2.svg":pt,"/node_modules/lucide-static/icons/x.svg":mt});function E(e){return nn[`/node_modules/lucide-static/icons/`+e+`.svg`]??``}function D(e,t,n,r=``){return`<button id="${e}" class="icon-button ${r}" title="${t}" aria-label="${t}">${E(n)}</button>`}var rn=e=>String(e).padStart(2,`0`),an=e=>Math.floor(e/60)+`:`+rn(Math.floor(e%60)),O=e=>String(e??``).replace(/[&<>"']/g,e=>({"&":`&amp;`,"<":`&lt;`,">":`&gt;`,'"':`&quot;`,"'":`&#39;`})[e]);function on(){return`<header class="top"><div class="top-inner"><a class="wordmark" href="#repertorio" aria-label="Drumfolio · Home" title="Torna alla Home"><span class="brand-mark" aria-hidden="true"><i></i><i></i><i></i></span>drumfolio<span>.</span></a>
<div class="modes" hidden aria-label="Modalità"><button id="studio">${E(`sliders-horizontal`)}Studio</button><button id="live">${E(`radio`)}Live</button></div>
<button id="home-account" hidden></button><button id="upgrade" hidden>Drumfolio Plus</button><button id="library" class="icon-button" aria-label="Repertorio" hidden>${E(`folder-open`)}</button></div></header>
<main id="workspace" hidden>
<div class="song"><div class="cover" aria-hidden="true"><i></i><b>df.</b></div><div class="song-name"><span class="eyebrow" id="artist"></span><h1 id="title"></h1><div class="spec"><span id="bpm"></span><i></i><span id="meter"></span><i></i><span id="bar-total"></span></div></div></div>
<section class="score-panel" aria-label="Spartito"><div class="sheet-tools"><div class="sheet-label">${E(`book-open`)}<h2>Spartito</h2></div><button id="save-score" type="button" aria-label="Salva spartito" title="Salva spartito nel Repertorio">${E(`save`)}<span>Salva</span></button><button id="export-score" aria-label="Esporta spartito in PDF, MIDI, MusicXML o progetto" title="Esporta spartito">${E(`download`)}Esporta</button><button id="score-legend" aria-haspopup="dialog" aria-controls="notation-guide" title="Legenda dello spartito">${E(`list-music`)}<span>Legenda</span></button><div class="bar-tools"><button id="first-bar" aria-pressed="false" aria-controls="bar-placement">Inizio battute</button>${D(`align-bars`,`Allinea battute`,`ellipsis`)}</div><div class="sheet-nav">${D(`previous`,`Pagina precedente`,`chevron-left`)}<span id="page" class="mono"></span>${D(`next`,`Pagina successiva`,`chevron-right`)}</div></div>
<div id="composer-tools" hidden><button id="compose-pen" aria-pressed="true">Scrittura</button><select id="compose-kit" aria-label="Scrittura dal rigo o con strumento fisso"></select><button id="compose-rest" aria-pressed="false" title="Inserisci una pausa">Pausa</button><select id="compose-rest-value" hidden aria-label="Durata della pausa da inserire"></select><button id="extend-score">+ Battuta</button></div>
<div id="study-selection" hidden><span role="status"></span><button id="study-cancel">Annulla</button></div>
<div id="bar-placement" hidden><span role="status">Tocca il rigo dove vuoi l’uno della battuta 1.</span><button id="use-playhead">Usa cursore</button>${D(`cancel-placement`,`Annulla posizionamento`,`x`)}</div>
<div class="score-workbench">
<aside class="inspector editor" aria-label="Strumenti di modifica">
<div class="ins-head"><h3>${E(`sliders-horizontal`)}<span id="ins-title">Modifica</span></h3><button id="edit-toggle" aria-controls="note-details" aria-expanded="false">${E(`sliders-horizontal`)}<span>Modifica</span>${E(`chevron-up`)}</button>
<div class="edit-buttons">${D(`undo`,`Annulla`,`undo-2`)}${D(`redo`,`Ripristina`,`redo-2`)}${D(`remove`,`Elimina colpo`,`trash-2`)}</div></div>
<div class="timing-strip"><label class="timing-input" for="inline-bpm"><span>Tempo · ♩ BPM</span><input type="number" min="10" max="500" step="any" inputmode="decimal" id="inline-bpm" title="Tempo in semiminime al minuto"></label><label class="timing-input" for="inline-grid"><span>Griglia</span><select id="inline-grid"></select></label><button id="tempo" aria-label="Modifica tempo in BPM"><span>Tempo</span><strong id="tempo-text"></strong></button><button id="grid"><span>Griglia</span><strong id="grid-text"></strong></button></div>
<div id="note-details" class="notation-editor">
<div class="note-fields"><div class="ins-field"><label for="instrument">Strumento</label><select id="instrument"></select></div>
<div class="ins-field" id="rest-info" hidden><span>Durata della pausa</span><output id="rest-duration"></output></div><div class="ins-field" id="touch-field" hidden><label for="note-touch">Tocco</label><select id="note-touch"><option value="">Normale</option><option value="accent">Accento</option><option value="ghost">Ghost note</option></select></div>
<div class="ins-field"><label for="figure-value">Valore</label><div class="figure-control"><button id="shorter" aria-label="Dimezza il valore" title="Dimezza il valore">−</button><select id="figure-value"></select><button id="longer" aria-label="Raddoppia il valore" title="Raddoppia il valore">+</button></div></div>
<div id="move-field" class="ins-field" hidden><span id="position-title">Posizione</span><div class="step-control">${D(`earlier`,`Anticipa di un passo di griglia`,`chevron-left`)}<output id="note-beat"></output>${D(`later`,`Posticipa di un passo di griglia`,`chevron-right`)}</div></div></div>
<div class="note-actions"><button id="write-rest" aria-pressed="false">Inserisci pausa</button><button id="convert-figure" hidden></button><button id="hat-articulation" hidden>Apri hi-hat</button><button id="snare-roll" hidden>Rullata 1/32</button><button id="pickup" hidden aria-label="Usa come levare del 4" title="La battuta 1 inizierà un ottavo dopo questo colpo">Levare del 4</button></div></div></aside>
<div class="paper"><div class="paper-heading"><div><div class="section-meta"><span class="section-rule"></span><span id="section-label"></span></div><h3 id="section-title"></h3></div><div class="paper-actions"><button id="open-sections">Sezioni</button><div id="paper-meter"></div></div></div><div id="bars"></div></div>
</div></section>
<div id="drag-label" role="status" hidden></div>
<div class="hint"><span class="hint-dot"></span><span id="hint"></span></div>
</main>
<footer class="transport" hidden><div class="transport-inner"><div class="track-row"><div class="source-switch" role="group" aria-label="Sorgente audio"><button id="original-source" aria-label="Canzone originale" hidden>Originale</button><button id="drums-source" aria-label="Batteria isolata" hidden>Batteria</button><button id="source" aria-label="Altre sorgenti audio">${E(`headphones`)}<span id="source-name">Spartito</span>${E(`chevron-down`)}</button></div><span class="mono"><span id="elapsed">0:00</span><em> / </em><span id="duration"></span></span></div>
<label class="seek"><span class="sr">Posizione nel brano</span><input type="range" id="seek" min="0" step=".01" value="0"></label>
<div class="transport-row"><div class="bar-now"><span class="eyebrow">Battuta</span><strong id="bar-now"></strong></div><div class="play-group">${D(`rewind`,`Torna a inizio battuta`,`skip-back`)}${D(`play`,`Riproduci`,`play`,`play`)}${D(`loop`,`Ripeti battuta`,`repeat`)}<button id="study-tools" aria-haspopup="dialog" title="Loop A–B e velocità di studio">A–B</button></div></div></div></footer>
<main id="section-screen"><p class="page-note" role="status">Apertura del repertorio…</p></main>
<nav id="app-nav" aria-label="Navigazione principale"><div class="nav-inner">
<button data-route="repertorio">${E(`book-open`)}<span>Repertorio</span></button>
<button data-route="supporto">${E(`headset`)}<span>Supporto</span></button>
<button id="new-action" aria-label="Nuova trascrizione"><span>${E(`plus`)}</span></button>
<button data-route="account">${E(`circle-user-round`)}<span>Account</span></button>
<button data-route="altro">${E(`ellipsis`)}<span>Altro</span></button>
</div></nav>
<dialog id="create-sheet" aria-labelledby="create-title"><div class="grip"></div><div class="dialog-head"><h2 id="create-title">Nuova trascrizione</h2>${D(`close-create`,`Chiudi`,`x`)}</div>
<button type="button" class="compose-shortcut" id="compose-new">${E(`pencil-line`)}Scrivi uno spartito vuoto</button>
<button type="button" class="compose-shortcut" id="import-pdf">${E(`book-open`)}Importa spartito PDF</button>
<label class="separation-choice" for="separation-mode">Separazione batteria<select id="separation-mode"><option value="fast">Rapida</option><option value="detailed">Approfondita · più lenta</option></select></label>
${en(`import-sensitivity`)}
<button class="file-tile" id="pick-song">${E(`cloud-upload`)}<strong>Scegli un file</strong><small>MP3, WAV, M4A, FLAC, MP4 o MIDI</small></button>
<form id="link-form"><label for="import-url">Importa da un link</label><div class="field-action"><input required type="url" id="import-url" inputmode="url" placeholder="https://…" autocomplete="off"><button aria-label="Apri link" type="submit">${E(`chevron-right`)}</button></div><small>Link audio, YouTube, Instagram o TikTok</small></form>
<button id="record-audio" class="record-row">${E(`mic`)}<span>Registra al microfono</span></button><p id="create-status" role="status"></p>
</dialog>
<dialog id="manage-score"><div class="dialog-head"><h2>Gestisci spartito</h2><button data-close>Chiudi</button></div><form><label for="score-new-name">Nuovo titolo</label><input id="score-new-name" maxlength="160" required><button class="mint-button">Salva titolo</button></form><button data-remove class="secondary-btn">Elimina spartito</button><div data-confirm hidden><p>Eliminare lo spartito dal repertorio e dai dispositivi sincronizzati? Verrà rimossa anche la copia audio salvata da Drumfolio.</p><button class="secondary-btn">Conferma eliminazione</button></div></dialog>
<dialog id="song-sections"><div class="dialog-head"><h2>Sezioni del brano</h2><button id="section-close" aria-label="Chiudi sezioni">×</button></div><div id="section-list"></div><form><label>Battuta <select id="section-bar"></select></label><label>Nome <input id="section-name" required maxlength="80" placeholder="Ritornello"></label><button class="mint-button">Salva sezione</button><button type="button" class="secondary-btn" id="section-remove">Elimina sezione</button></form><p id="section-error" role="status"></p></dialog>
<dialog id="mix-dialog"><div class="dialog-head"><h2>Mixer</h2><button aria-label="Chiudi mixer">×</button></div><label>Traccia audio <input id="mix-recording" type="range" min="0" max="100"><output></output></label><label>Suoni dello spartito <input id="mix-score" type="range" min="0" max="100"><output></output></label></dialog>
<dialog id="study-dialog" aria-labelledby="study-title"><div class="dialog-head"><h2 id="study-title">Studio del brano</h2>${D(`close-study`,`Chiudi impostazioni di studio`,`x`)}</div>
<div class="study-controls"><label for="study-speed">Velocità di ascolto</label><select id="study-speed"><option value=".5">50%</option><option value=".65">65%</option><option value=".75">75%</option><option value=".85">85%</option><option value="1" selected>100%</option></select>
<label><input type="checkbox" id="study-click"> Metronomo</label>
<button class="secondary-btn" id="study-sections">Sezioni del brano</button><label><input type="checkbox" id="study-count"> Una battuta di conteggio prima di partire</label>
<button class="mint-button" id="study-pick">Seleziona A–B sul pentagramma</button><button id="study-clear" class="secondary-btn" hidden>Disattiva loop</button></div></dialog>
<dialog id="notation-guide" aria-labelledby="guide-title"><div class="dialog-head"><h2 id="guide-title">Legenda dello spartito</h2>${D(`close-guide`,`Chiudi legenda`,`x`)}</div><div id="guide-switch" role="group" aria-label="Sezione della legenda"><button data-guide="drums">Tamburi</button><button data-guide="cymbals">Piatti</button><button data-guide="signs">Figure e segni</button></div><div id="guide-keys"></div></dialog>
<dialog id="dialog" aria-labelledby="dialog-title"><div class="dialog-head"><h2 id="dialog-title"></h2>${D(`close`,`Chiudi`,`x`)}</div><div id="dialog-body"></div></dialog>
<dialog id="import-progress" aria-labelledby="import-title"><div class="import-symbol">${E(`audio-lines`)}</div>
<span class="eyebrow">Importa brano</span><h2 id="import-title"></h2>
<p id="import-phase" role="status"></p><progress id="import-meter" aria-labelledby="import-phase" max="1" value="0"></progress>
<p id="import-message" aria-live="off" hidden></p>
<div class="import-foot"><span id="import-detail">Analisi sul dispositivo</span><button id="cancel-import">Annulla</button></div></dialog>
<dialog id="export-dialog" aria-labelledby="export-title"><div class="dialog-head"><h2 id="export-title">Esporta spartito</h2>${D(`export-close`,`Chiudi esportazione`,`x`)}</div>
<label>Formato <select id="export-format"><option value="pdf">PDF</option><option value="drums">Progetto (.drums)</option><option value="mid">MIDI</option><option value="musicxml">MusicXML</option></select></label><p id="export-status" role="status"></p><div id="export-actions" hidden><a id="export-download" class="mint-button">Scarica PDF</a><a id="export-print" class="secondary-btn" target="_blank" rel="noopener">Apri per stampare</a><button id="export-share" class="secondary-btn" hidden>Condividi PDF</button></div></dialog>
<dialog id="pdf-viewer" aria-labelledby="pdf-title">
<header class="pdf-controls"><h2 id="pdf-title"></h2>${D(`pdf-close`,`Chiudi spartito PDF`,`x`)}</header>
<div id="pdf-paper" aria-label="Spartito PDF"></div>
<footer class="pdf-controls">${D(`pdf-prev`,`Pagina PDF precedente`,`chevron-left`)}<output id="pdf-position" aria-live="polite"></output>${D(`pdf-next`,`Pagina PDF successiva`,`chevron-right`)}</footer>
</dialog><input type="file" id="pdf-file" accept=".pdf,application/pdf" hidden>
<input type="file" id="song-file" accept="audio/mpeg,.mp3" hidden>
<div id="notice" role="status" aria-live="polite"></div>
<input type="file" id="project-file" accept="*/*" hidden><input type="file" id="audio-file" accept="audio/*,.mp3,.wav,.m4a" hidden>`}function sn(e,t){return`<div class="catalog-tools"><input id="catalog-search" type="search" aria-label="Cerca nel repertorio" placeholder="Cerca titolo o artista"><select id="catalog-filter" aria-label="Tipo di spartito"><option value="">Tutti</option><option value="score">Spartiti modificabili</option><option value="pdf">PDF</option></select></div><div class="section-card">`+e.map(e=>{let n=e.project.score_title||e.project.name;return`<div class="catalog-item" data-kind="`+(e.project.mode===`pdf`?`pdf`:`score`)+`">`+t(e)+`<button data-manage="`+O(e.id)+`" aria-label="Gestisci `+O(n)+`">`+E(`ellipsis`)+`</button></div>`}).join(``)+`</div><p id="catalog-empty" hidden>Nessun risultato.</p>`}function cn(e){let t=e.querySelector(`#catalog-search`);if(!t)return;let n=t.value.trim().toLocaleLowerCase(`it`),r=e.querySelector(`#catalog-filter`).value,i=0;for(let t of e.querySelectorAll(`.catalog-item`))t.hidden=r&&r!==t.dataset.kind||!t.textContent.toLocaleLowerCase(`it`).includes(n),t.hidden||i++;e.querySelector(`#catalog-empty`).hidden=i>0}async function ln(e,t,n){let r=await v(`scores`,e);if(!r?.project)return;let i=document.querySelector(`#manage-score`),a=i.querySelector(`input`),o=i.querySelector(`form`);a.value=r.project.score_title||r.project.name;let s=i.querySelector(`[data-confirm]`);s.hidden=!0;let c=i.querySelector(`[data-remove]`);c.hidden=!1,i.querySelector(`[data-close]`).onclick=()=>i.close(),c.onclick=()=>{s.hidden=!1,c.hidden=!0},o.onsubmit=async o=>{o.preventDefault();let s=a.value.trim();if(s)try{let n={...r.project,name:s};n.mode!==`pdf`&&(n.artist??=r.project.name.split(` - `).slice(0,-1).join(` - `),n.score_title=s),await x(`scores`,e,{id:e,project:n},b(r)),i.close(),await t(e,!1)}catch(e){n(e)}},s.querySelector(`button`).onclick=async()=>{try{if(!await ge(e,{expected:b(r)}))throw Error(`Lo spartito è cambiato. Riapri la gestione.`);i.close(),await t(e,!0)}catch(e){n(e)}},i.showModal()}var un={name:`drumfolio-studio`,version:`0.1.0`,private:!0,type:`module`,scripts:{dev:`vite`,build:`vite build`,sync:`npm run build && cap sync`,test:`node --test tests/*.test.js`,"test:ui":`playwright test`,"test:services":`playwright test --config=playwright.services.config.js`},dependencies:{"@capacitor/android":`^8.6.2`,"@capacitor/app":`^8.1.2`,"@capacitor/browser":`^8.0.5`,"@capacitor/core":`^8.6.2`,"@capacitor/ios":`^8.6.2`,"@fontsource-variable/dm-sans":`^5.3.0`,"@fontsource/ibm-plex-mono":`^5.3.0`,"@revenuecat/purchases-capacitor":`^14.1.2`,"@supabase/supabase-js":`^2.119.2`,"@tonejs/midi":`^2.0.28`,"@vexflow-fonts/bravura":`^1.0.2`,"@wasm-audio-decoders/flac":`0.2.12`,"fft.js":`^4.0.4`,"lucide-static":`^1.79.0`,"onnxruntime-web":`^1.22.0`,"pdfjs-dist":`^6.5.438`,pdfkit:`^0.21.0`,"svg-to-pdfkit":`^0.1.8`},devDependencies:{"@capacitor/cli":`^8.6.2`,"@playwright/test":`^1.65.1`,vite:`^8.3.8`}},dn=e=>86-C[e][1]*8/2,k=(e,t,n,r,i=1)=>`<line x1="${e}" y1="${t}" x2="${n}" y2="${r}" stroke="currentColor" stroke-width="${i}"/>`,A=(e,t,n,r=32)=>`<text class="musicglyph" x="${e}" y="${t}" font-size="${r}">&#x${n};</text>`,fn=[[1.13,.04,.54],[1.13,.57,.01],[1.08,1.5,1.5],[.99,.7,1.01],[1.28,.72,2],[1.46,1.71,2],[1.7,1.72,3.02],[1.94,2.76,3],[2.17,2.79,4]],pn=e=>(58595+Math.log2(32/e)).toString(16).toUpperCase(),mn=[`E0A9`,`E0A8`,`E0A7`],hn={hi_hat_pedal:mn,hi_hat_closed:mn,hi_hat_open:mn,crash:[`E0BE`,`E0BC`,`E0BB`],ride:[`E0DB`,`E0D9`,`E0D8`],unknown:mn},gn=[`E0A4`,`E0A3`,`E0A2`],_n={hi_hat_pedal:`Piede solo · X nello spazio sotto il rigo`,kick:`Primo spazio dal basso`,low_tom:`Secondo spazio dal basso`,snare:`Terzo spazio dal basso`,mid_tom:`Quarta linea dal basso`,high_tom:`Quarto spazio dal basso`,ride:`Rombo sulla linea superiore`,hi_hat_closed:`Bacchetta · X nel primo spazio sopra il rigo`,hi_hat_open:`Bacchetta · X nello stesso spazio, con un cerchietto sopra`,crash:`Triangolo con taglio addizionale`,unknown:`Croce arancione da assegnare`};function vn(e,t,n,r=!1,i=null){let a=dn(e),o=n===32?2:+(n===16),s=(hn[e]??gn)[o];r&&(e===`crash`&&(s=mn[o]),e===`ride`&&(s=`E0D9`));let c=e===`crash`?k(t-7,a,t+7,a,.75):``;return(e===`hi_hat_open`?`<circle class="open-hat-mark"${i===null?``:` data-hat-target="${i}"`} cx="${t}" cy="${a-10}" r="2.8" fill="none" stroke="currentColor" stroke-width="1.25"/>`:``)+c+`<g class="${e===`unknown`?`uncertain`:``}">`+A(t-4.4,a,s)+`</g>`}function yn(e){let t=(e,t,n,r)=>`<li class="legend-row"><svg viewBox="${r}" aria-hidden="true">${n}</svg><div><b>${e}</b><small>${t}</small></div></li>`,n=Array.from({length:5},(e,t)=>k(2,86-t*8,70,86-t*8,.65)).join(``),r=e=>t(C[e][0],_n[e],n+vn(e,36,8),`0 23 72 75`),i=[[`drums`,`Tamburi`,[`kick`,`low_tom`,`snare`,`mid_tom`,`high_tom`].map(r)],[`cymbals`,`Piatti e altri segni`,[`hi_hat_pedal`,`hi_hat_closed`,`hi_hat_open`,`crash`,`ride`,`unknown`].map(r)],[`signs`,`Figure e segni`,[...[[`Ottavo · 1/8`,`Un tratto di unione o una bandierina`,`E1D7`],[`Sedicesimo · 1/16`,`Due tratti di unione o due bandierine`,`E1D9`],[`Trentaduesimo · 1/32`,`Tre tratti di unione o tre bandierine`,`E1DB`],[`Sessantaquattresimo · 1/64`,`Quattro tratti di unione o quattro bandierine`,`E1DD`],[`Punto di valore`,`Prolunga la figura della metà`,`E1E7`],[`Pausa di quarto`,`Un quarto di silenzio`,`E4E5`],[`Accento`,`Colpo marcato`,`E4A0`]].map(([e,n,r])=>t(e,n,A(18,33,r,26),`0 0 48 55`)),t(`Terzina`,`Tre figure nel tempo di due`,k(5,24,15,24)+k(30,24,41,24)+`<text x="18" y="28">3</text>`,`0 0 48 55`),t(`Ghost note`,`Colpo leggero, indicato tra parentesi`,A(12,33,`E0F5`,26)+A(18,33,`E0A4`,26)+A(27,33,`E0F6`,26),`0 0 48 55`)]]];return(e===`signs`?``:`<p class="key-intro">Conta le linee e gli spazi dal basso verso l’alto.</p>`)+`<div class="key-groups${e?` single`:``}">`+i.filter(([t])=>!e||t===e).map(([,t,n])=>`<section>${e?``:`<h3>`+t+`</h3>`}<ul>${n.join(``)}</ul></section>`).join(``)+`</div>`}function bn(e,t){for(let n=0;n+1<e.length;n++){let r=e[n].find(e=>e.hit?.tie_over&&e.tick===t.bars[n].length-4);r&&!e[n+1].some(e=>!e.tick)&&e[n+1].push({tick:0,hit:{...r.hit,written:void 0,tie_over:!1,continuation:!0}})}}function xn(e,t,n,r,i,a=[],o=null){let s=o?.width??350,c=o?.left??33,l=o?s-c-12:307,u=t.bars[e],d=u.length,f=e=>c+e*l/d,p=``,m=``,h=``,g=``;for(let e=0;e<5;e++)p+=k(2,86-e*8,s-2,86-e*8,.72);p+=k(2,54,2,86)+k(s-2,54,s-2,86),o?.clef!==!1&&(p+=A(4,70,`E069`,26));let ee=[[],[]],_=[];for(let e of n)ee[Number(w(e.hit??e.rest,t)===`cymbals`)].push(e);let v=ee.filter(e=>e.length).length,y=Number(i.split(`/`)[0])*t.beat,te=t.beat*(i===`6/8`?3:1),ne=e=>Math.floor((y-d+e)/te),b=v===0&&d===y,x=e===0&&t.autoBars&&u.number<=0&&d<y&&v===0;x&&(p+=`<text x="`+f(d/2)+`" y="37" text-anchor="middle" class="beat">Prima dell’uno · `+(u.end-u.start).toLocaleString(`it`,{maximumFractionDigits:2})+` s</text>`);function re(n,o,s,c,l=!1){let u=t.seconds(e,n.tick),d=n.rest??{id:`gap-`+e+`-`+c+`-`+S(n.tick),time:u,voice:c,written:n.value,snap_grid:384,implicit:!0,measure:l};if(d.implicit&&a.some(e=>e.voice===c&&Math.abs(e.time-u)<1e-6&&e.written===n.value))return;let f=Tt(n.value),m=l?`di battuta · `+i:f.label,h=_.length;_.push({x:o,y:s,rest:d,value:n.value,room:n.room}),p+=`<g class="rest-mark" data-rest-target="`+h+`" aria-label="Pausa `+m+`"><title>Pausa `+m+`</title>`,d.id===r&&(p+=`<circle cx="`+o+`" cy="`+s+`" r="8.3" class="focus-note"/>`);let g=l?32:f.base,ee=o-(l?4:2),[v,y,te]=fn[Math.log2(32/g)],ne=7*v+(f?.dotted?6:0);p+=`<rect class="rest-hit" x="`+(ee-3)+`" y="`+(s-7*y-3)+`" width="`+(ne+6)+`" height="`+(7*(y+te)+6)+`" fill="transparent"/>`,p+=A(ee,s,pn(g),28),!l&&f.dotted&&(p+=A(o+8,s,`E1E7`,20)),p+=`</g>`}b&&re({tick:0,value:d,room:d},f(d/2),62,`drums`,!0);for(let e=0;e<2&&!b&&!x;e++){if(!ee[e].length&&(v||e))continue;let n=t.notation===`single`||e===1,a=n?1:-1,c=kt(ee[e],d,t.beat,t.q,y-d,i===`6/8`),l=v<2||ee[e].some(e=>e.rest||e.hit?.written),u=v<2?70:n?46:94;for(let t of c){let i=f(t.tick);if(t.rest||!t.hits.length){let n=t.rest?.measure&&t.value===y;if(l&&re(t,n?f(d/2):i,n?62:u,e?`cymbals`:`drums`,n),!t.hits.length)continue}let{base:a,dotted:c}=Tt(t.value),p=t.hits.map(e=>dn(e.instrument));t.stemX=i+(n?4.3:-4.2),t.top=n?Math.min(...p)-23:Math.max(...p)+22,t.start=n?Math.max(...p):Math.min(...p),t.flags=Math.max(0,Math.log2(8/a));for(let e of t.hits){let n=dn(e.instrument);if(_.push({x:i,y:n,hit:e,value:t.value,room:t.room}),e.id===r&&(h+=`<circle cx="${i}" cy="${n}" r="8.3" class="focus-note"/>`),h+=vn(e.instrument,i,a,o?.traditional,_.length-1),e.ornament===`flam`){let e=i-9;h+=A(e-2,n+2,`E0A4`,17)+k(e+2,n+2,e+2,n-10,.8)+A(e+2,n-10,`E240`,13)+k(e-1,n-4,e+5,n-8,.8)}if(e.continuation||e.tie_over&&t.tick===d-4){let t=e.continuation?4:i+3,r=e.continuation?i-3:s-3;h+=`<path d="M `+t+` `+(n+2)+` Q `+(t+r)/2+` `+(n+10)+` `+r+` `+(n+2)+`" fill="none" stroke="currentColor" stroke-width="1.3"/>`}c&&(h+=A(i+(e.touch===`ghost`?12:7),n,`E1E7`,20)),e.touch===`ghost`&&(h+=A(i-9,n,`E0F5`,26)+A(i+6,n,`E0F6`,26))}t.hits.some(e=>e.touch===`accent`)&&(h+=A(i-4,n?t.top-4:t.top+8,`E4A0`,22))}for(let e=0;e<c.length;){let t=c[e];if(!Tt(t.value)?.triplet){e++;continue}let r=e+1;for(;r<c.length&&r<e+3&&c[r].value===t.value;)r++;if(c.slice(e,r).some(e=>e.hits.length||l)){let e=f(t.tick)-2,i=f(c[r-1].tick)+5,a=(e+i)/2,o=n?16:115,s=n?3:-3;i-e>14&&(p+=k(e,o+s,e,o)+k(e,o,a-4,o)+k(a+4,o,i,o)+k(i,o,i,o+s)),p+=`<text class="tuplet" x="`+a+`" y="`+(o+3)+`" text-anchor="middle" font-size="9" font-style="italic">3</text>`}e=r}for(let e=0;e<c.length;){let t=c[e];if(!t.hits.length||t.value>=32){e++;continue}let r=e;for(;t.flags&&r+1<c.length&&c[r+1].flags&&ne(c[r+1].tick)===ne(t.tick);)r++;let i=c.slice(e,r+1),o=(n?Math.min:Math.max)(...i.map(e=>e.top));for(let e=0;e<i.length;e++){let t=i[e];if(m+=k(t.stemX,t.start,t.stemX,o,1.1),i.length===1&&t.flags)m+=A(t.stemX,o,(57920+2*(t.flags-1)+ +!n).toString(16),28);else for(let n=0;n<t.flags;n++){let r=o+a*n*3.8;i[e+1]?.flags>n?m+=k(t.stemX,r,i[e+1].stemX,r,2.8):i[e-1]?.flags>n||(m+=k(t.stemX,r,t.stemX+(e?-5:5),r,2.8))}}e=r+1}}for(let e=0;!x&&e<d;e++){let n=e+y-d;n%t.beat===0&&(g+=`<text x="${f(e)}" y="129" class="beat">${1+n/t.beat}</text>`)}return{targets:_,html:`<svg class="staff" data-bar="${e}" viewBox="0 0 ${s} 139" role="img" aria-label="${u.number>0?`Battuta `+u.number:d<y?`Anacrusi`:`Intro`}${b?`, pausa di battuta`:``}">${p}${m}${h}${g}<g class="cursor" visibility="hidden"><line y1="20" y2="114"/><circle cy="20" r="2.8"/></g></svg>`}}var Sn;(function(e){e.Unimplemented=`UNIMPLEMENTED`,e.Unavailable=`UNAVAILABLE`})(Sn||={});var Cn=class extends Error{constructor(e,t,n){super(e),this.message=e,this.code=t,this.data=n}},wn=e=>e?.androidBridge?`android`:e?.webkit?.messageHandlers?.bridge?`ios`:`web`,Tn=e=>{let t=e.CapacitorCustomPlatform||null,n=e.Capacitor||{},r=n.Plugins=n.Plugins||{},i=()=>t===null?wn(e):t.name,a=()=>i()!==`web`,o=e=>!!(l.get(e)?.platforms.has(i())||s(e)),s=e=>n.PluginHeaders?.find(t=>t.name===e),c=t=>e.console.error(t),l=new Map;return n.convertFileSrc||=e=>e,n.getPlatform=i,n.handleError=c,n.isNativePlatform=a,n.isPluginAvailable=o,n.registerPlugin=(e,a={})=>{let o=l.get(e);if(o)return console.warn(`Capacitor plugin "${e}" already registered. Cannot register plugins twice.`),o.proxy;let c=i(),u=s(e),d,f=async()=>(!d&&c in a?d=d=typeof a[c]==`function`?await a[c]():a[c]:t!==null&&!d&&`web`in a&&(d=d=typeof a.web==`function`?await a.web():a.web),d),p=(t,r)=>{if(u){let i=u?.methods.find(e=>r===e.name);if(i)return i.rtype===`promise`?t=>n.nativePromise(e,r.toString(),t):(t,i)=>n.nativeCallback(e,r.toString(),t,i);if(t)return t[r]?.bind(t)}else if(t)return t[r]?.bind(t);else throw new Cn(`"${e}" plugin is not implemented on ${c}`,Sn.Unimplemented)},m=t=>{let n,r=(...r)=>{let i=f().then(i=>{let a=p(i,t);if(a){let e=a(...r);return n=e?.remove,e}throw new Cn(`"${e}.${t}()" is not implemented on ${c}`,Sn.Unimplemented)});return t===`addListener`&&(i.remove=async()=>n()),i};return r.toString=()=>`${t.toString()}() { [capacitor code] }`,Object.defineProperty(r,"name",{value:t,writable:!1,configurable:!1}),r},h=m(`addListener`),g=m(`removeListener`),ee=(e,t)=>{let n=h({eventName:e},t).then(e=>e),r=async()=>{let t=await n;await g({eventName:e,callbackId:t})},i=new Promise(e=>n.then(()=>e({remove:r})));return i.remove=async()=>{console.warn(`Using addListener() without 'await' is deprecated.`),await r()},i},_=new Proxy({},{get(e,t){switch(t){case`$$typeof`:return;case`toJSON`:return()=>({});case`addListener`:return u?ee:h;case`removeListener`:return g;default:return m(t)}}});return r[e]=_,l.set(e,{name:e,proxy:_,platforms:new Set([...Object.keys(a),...u?[c]:[]])}),_},n.Exception=Cn,n.DEBUG=!!n.DEBUG,n.isLoggingEnabled=!!n.isLoggingEnabled,n},En=(e=>e.Capacitor=Tn(e))(typeof globalThis<`u`?globalThis:typeof self<`u`?self:typeof window<`u`?window:typeof global<`u`?global:{}),Dn=En.registerPlugin,On=class{constructor(){this.listeners={},this.retainedEventArguments={},this.windowListeners={}}addListener(e,t){let n=!1;this.listeners[e]||(this.listeners[e]=[],n=!0),this.listeners[e].push(t);let r=this.windowListeners[e];return r&&!r.registered&&this.addWindowListener(r),n&&this.sendRetainedArgumentsForEvent(e),Promise.resolve({remove:async()=>this.removeListener(e,t)})}async removeAllListeners(){this.listeners={};for(let e in this.windowListeners)this.removeWindowListener(this.windowListeners[e]);this.windowListeners={}}notifyListeners(e,t,n){let r=this.listeners[e];if(r)r.forEach(e=>e(t));else if(n){let n=this.retainedEventArguments[e];n||=[],n.push(t),this.retainedEventArguments[e]=n}}hasListeners(e){return!!this.listeners[e]?.length}registerWindowListener(e,t){this.windowListeners[t]={registered:!1,windowEventName:e,pluginEventName:t,handler:e=>{this.notifyListeners(t,e)}}}unimplemented(e=`not implemented`){return new En.Exception(e,Sn.Unimplemented)}unavailable(e=`not available`){return new En.Exception(e,Sn.Unavailable)}async removeListener(e,t){let n=this.listeners[e];if(!n)return;let r=n.indexOf(t);r!==-1&&this.listeners[e].splice(r,1),this.listeners[e].length||this.removeWindowListener(this.windowListeners[e])}addWindowListener(e){window.addEventListener(e.windowEventName,e.handler),e.registered=!0}removeWindowListener(e){e&&(window.removeEventListener(e.windowEventName,e.handler),e.registered=!1)}sendRetainedArgumentsForEvent(e){let t=this.retainedEventArguments[e];t&&(delete this.retainedEventArguments[e],t.forEach(t=>{this.notifyListeners(e,t)}))}},kn=e=>encodeURIComponent(e).replace(/%(2[346B]|5E|60|7C)/g,decodeURIComponent).replace(/[()]/g,escape),An=e=>e.replace(/(%[\dA-F]{2})+/gi,decodeURIComponent),jn=class extends On{async getCookies(){let e=document.cookie,t={};return e.split(`;`).forEach(e=>{if(e.length<=0)return;let[n,r]=e.replace(/=/,`CAP_COOKIE`).split(`CAP_COOKIE`);n=An(n).trim(),r=An(r).trim(),t[n]=r}),t}async setCookie(e){try{let t=kn(e.key),n=kn(e.value),r=e.expires?`; expires=${e.expires.replace(`expires=`,``)}`:``,i=(e.path||`/`).replace(`path=`,``),a=e.url!=null&&e.url.length>0?`domain=${e.url}`:``;document.cookie=`${t}=${n||``}${r}; path=${i}; ${a};`}catch(e){return Promise.reject(e)}}async deleteCookie(e){try{document.cookie=`${e.key}=; Max-Age=0`}catch(e){return Promise.reject(e)}}async clearCookies(){try{let e=document.cookie.split(`;`)||[];for(let t of e)document.cookie=t.replace(/^ +/,``).replace(/=.*/,`=;expires=${new Date().toUTCString()};path=/`)}catch(e){return Promise.reject(e)}}async clearAllCookies(){try{await this.clearCookies()}catch(e){return Promise.reject(e)}}};Dn(`CapacitorCookies`,{web:()=>new jn});var Mn=async e=>new Promise((t,n)=>{let r=new FileReader;r.onload=()=>{let e=r.result;t(e.indexOf(`,`)>=0?e.split(`,`)[1]:e)},r.onerror=e=>n(e),r.readAsDataURL(e)}),Nn=(e={})=>{let t=Object.keys(e);return Object.keys(e).map(e=>e.toLocaleLowerCase()).reduce((n,r,i)=>(n[r]=e[t[i]],n),{})},Pn=(e,t=!0)=>e?Object.entries(e).reduce((e,n)=>{let[r,i]=n,a,o;return Array.isArray(i)?(o=``,i.forEach(e=>{a=t?encodeURIComponent(e):e,o+=`${r}=${a}&`}),o.slice(0,-1)):(a=t?encodeURIComponent(i):i,o=`${r}=${a}`),`${e}&${o}`},``).substr(1):null,Fn=(e,t={})=>{let n=Object.assign({method:e.method||`GET`,headers:e.headers},t),r=Nn(e.headers)[`content-type`]||``;if(typeof e.data==`string`)n.body=e.data;else if(r.includes(`application/x-www-form-urlencoded`)){let t=new URLSearchParams;for(let[n,r]of Object.entries(e.data||{}))t.set(n,r);n.body=t.toString()}else if(r.includes(`multipart/form-data`)||e.data instanceof FormData){let t=new FormData;if(e.data instanceof FormData)e.data.forEach((e,n)=>{t.append(n,e)});else for(let n of Object.keys(e.data))t.append(n,e.data[n]);n.body=t;let r=new Headers(n.headers);r.delete(`content-type`),n.headers=r}else(r.includes(`application/json`)||typeof e.data==`object`)&&(n.body=JSON.stringify(e.data));return n},In=class extends On{async request(e){let t=Fn(e,e.webFetchExtra),n=Pn(e.params,e.shouldEncodeUrlParams),r=n?`${e.url}?${n}`:e.url,i=await fetch(r,t),a=i.headers.get(`content-type`)||``,{responseType:o=`text`}=i.ok?e:{};a.includes(`application/json`)&&(o=`json`);let s,c;switch(o){case`arraybuffer`:case`blob`:c=await i.blob(),s=await Mn(c);break;case`json`:s=await i.json();break;default:s=await i.text()}let l={};return i.headers.forEach((e,t)=>{l[t]=e}),{data:s,headers:l,status:i.status,url:i.url}}async get(e){return this.request(Object.assign(Object.assign({},e),{method:`GET`}))}async post(e){return this.request(Object.assign(Object.assign({},e),{method:`POST`}))}async put(e){return this.request(Object.assign(Object.assign({},e),{method:`PUT`}))}async patch(e){return this.request(Object.assign(Object.assign({},e),{method:`PATCH`}))}async delete(e){return this.request(Object.assign(Object.assign({},e),{method:`DELETE`}))}};Dn(`CapacitorHttp`,{web:()=>new In});var Ln;(function(e){e.Dark=`DARK`,e.Light=`LIGHT`,e.Default=`DEFAULT`})(Ln||={});var Rn;(function(e){e.StatusBar=`StatusBar`,e.NavigationBar=`NavigationBar`})(Rn||={});var zn=class extends On{async setStyle(){this.unavailable(`not available for web`)}async setAnimation(){this.unavailable(`not available for web`)}async show(){this.unavailable(`not available for web`)}async hide(){this.unavailable(`not available for web`)}};Dn(`SystemBars`,{web:()=>new zn});var Bn=Dn(`App`,{web:()=>o(()=>import(`./web-By2xJXuL.js`).then(e=>new e.AppWeb),[])}),Vn=Dn(`Browser`,{web:()=>o(()=>import(`./web-BTWHnyZS.js`).then(e=>new e.BrowserWeb),[])}),Hn={BASE_URL:`/drumfolio-beta/`,DEV:!1,MODE:`production`,PROD:!0,SSR:!1,VITE_SUPABASE_PUBLISHABLE_KEY:`sb_publishable_TEyTU3tuJHc9kGNAHSJOhg_AJdzNgss`,VITE_SUPABASE_URL:`https://eskaigregmpgljwkhtph.supabase.co`},Un=!!(Hn.VITE_SUPABASE_URL&&Hn.VITE_SUPABASE_PUBLISHABLE_KEY),Wn=En.isNativePlatform(),Gn={ios:Hn.VITE_RC_IOS_KEY,android:Hn.VITE_RC_ANDROID_KEY}[En.getPlatform()],Kn=!!(Wn&&Gn),qn=!Wn,Jn=Wn?`drumfolio://auth/callback`:location.origin+location.pathname,Yn,Xn,Zn,Qn;async function $n(){if(!Un)throw Error(`L’accesso online sarà disponibile dopo la configurazione del servizio.`);return Xn??=o(async()=>{let{createClient:e}=await import(`./dist-DwhOg3L3.js`);return{createClient:e}},[]).then(({createClient:e})=>e(Hn.VITE_SUPABASE_URL,Hn.VITE_SUPABASE_PUBLISHABLE_KEY,{auth:{flowType:`pkce`,detectSessionInUrl:!Wn}})),Yn=await Xn,Yn}async function er(){return(await $n()).auth}async function tr(){if(!Un)return null;let{data:e,error:t}=await(await er()).getSession();if(t)throw t;return e.session?.user??null}async function nr(e,t){if(!Un)return;let n=await er();if(n.onAuthStateChange((t,n)=>setTimeout(()=>e(n?.user??null,t===`PASSWORD_RECOVERY`),0)),!Wn)return;async function r(r){let i=new URL(r);if(i.protocol!==`drumfolio:`||i.host!==`auth`||i.pathname!==`/callback`)return;let a=i.searchParams.get(`code`);if(a&&a!==Qn){Qn=a;try{let{data:t,error:r}=await n.exchangeCodeForSession(a);if(r)throw r;i.searchParams.get(`recovery`)===`1`&&setTimeout(()=>e(t.user,!0),0)}catch(e){Qn=null,t(e)}finally{await Vn.close().catch(()=>{})}}}await Bn.addListener(`appUrlOpen`,({url:e})=>r(e).catch(t));let i=await Bn.getLaunchUrl();i?.url&&await r(i.url)}async function rr(e,t,n){let r=await er();if(e===`google`||e===`apple`){let{data:t,error:n}=await r.signInWithOAuth({provider:e,options:{redirectTo:Jn,skipBrowserRedirect:Wn}});if(n)throw n;Wn&&await Vn.open({url:t.url});return}let i;if(i=e===`register`?await r.signUp({email:t,password:n,options:{emailRedirectTo:Jn}}):e===`password`?await r.updateUser({password:n}):await r.signInWithPassword({email:t,password:n}),i.error)throw i.error;return i.data}async function ir(){let{error:e}=await(await er()).signOut({scope:`local`});if(e)throw e}async function ar(e){if(!Kn)throw Error(`Lo store non è attivo in questa versione.`);Zn||=(async()=>{let e=await o(()=>import(`./esm-BofmuiTX.js`).then(e=>e.t),__vite__mapDeps([3,1]));return await e.Purchases.configure({apiKey:Gn}),e})().catch(e=>{throw Zn=null,e});let t=await Zn,n=t.Purchases,r=await n.getAppUserID();return e&&r.appUserID!==e.id?await n.logIn({appUserID:e.id}):!e&&!(await n.isAnonymous()).isAnonymous&&await n.logOut(),t}async function or(e){if(!Kn)return{active:!1,credits:null,packages:[]};let{Purchases:t}=await ar(e),[{customerInfo:n},r,i]=await Promise.all([t.getCustomerInfo(),t.getOfferings(),t.getVirtualCurrencies().then(({virtualCurrencies:e})=>Object.values(e.all)).catch(()=>null)]);return{active:!!n.entitlements.active[Hn.VITE_RC_ENTITLEMENT||`plus`],credits:i,packages:r.current?.availablePackages??[]}}async function sr(e,t){await(await ar(e)).Purchases.purchasePackage({aPackage:t})}async function cr(e){await(await ar(e)).Purchases.restorePurchases()}async function lr(e){let{error:t}=await(await er()).updateUser({data:{display_name:e}});if(t)throw t}async function ur(e,t){let n=Hn.VITE_MEDIA_RESOLVER_URL;if(!n||!Un)return null;let r=new URL(n);if(r.protocol!==`https:`&&!(r.protocol===`http:`&&[`localhost`,`127.0.0.1`].includes(r.hostname)))throw Error(`Il servizio per i link richiede HTTPS.`);let{data:i,error:a}=await(await er()).getSession();if(a)throw a;if(!i.session)return null;let o=await fetch(r,{method:`POST`,signal:t,redirect:`error`,credentials:`omit`,headers:{"Content-Type":`application/json`,Authorization:`Bearer `+i.session.access_token},body:JSON.stringify({url:e.href})});if(!o.ok)throw Error(`Il servizio non ha potuto leggere questo post.`);let s=decodeURIComponent(o.headers.get(`X-Audio-Title`)||`Audio dal post`);return new File([await o.blob()],s+`.m4a`,{type:`audio/mp4`})}async function dr(e){let{error:t}=await(await er()).resetPasswordForEmail(e,{redirectTo:Jn});if(t)throw t}async function fr(e,t){if(!e||t!==`ELIMINA`)throw Error(`Conferma richiesta.`);let n=await $n(),r=n.storage.from(`drumfolio-pdf`);for(;;){let{data:t,error:n}=await r.list(e,{limit:100});if(n)throw n;if(!t.length)break;let i=await r.remove(t.map(t=>e+`/`+t.name));if(i.error)throw i.error}let{error:i}=await n.rpc(`drumfolio_delete_my_account`,{confirmation:t});if(i)throw i}var pr=10485760;function mr(e){if(!(e instanceof ArrayBuffer)||!e.byteLength||e.byteLength>10485760||!new TextDecoder().decode(e.slice(0,1024)).includes(`%PDF-`))throw Error(`Scegli uno spartito PDF valido, fino a 10 MB.`)}function hr(e){if(e.version!==1||typeof e.name!=`string`||!e.name.trim()||!Number.isSafeInteger(e.pages)||e.pages<1)throw Error(`Dati dello spartito PDF non validi.`);return{version:1,mode:`pdf`,name:e.name.slice(0,500),pages:e.pages}}async function gr(e,t){mr(t);let n=await new Promise((e,n)=>{let r=new FileReader;r.onload=()=>e(r.result.split(`,`)[1]),r.onerror=()=>n(r.error),r.readAsDataURL(new Blob([t],{type:`application/pdf`}))});return{...hr(e),events:[],automatic:[],pdf:n}}function _r(e){let t=hr(e);if(typeof e.pdf!=`string`||e.pdf.length>13981016)throw Error(`File PDF non valido.`);let n=atob(e.pdf),r=new Uint8Array(n.length);for(let e=0;e<n.length;e++)r[e]=n.charCodeAt(e);return mr(r.buffer),{project:t,bytes:r.buffer}}var vr=`drumfolio-pdf`,yr=1048576;async function br(e,t,n,r,i){if(mr(i),i.byteLength<=1048576)return gr(r,i);let a=t+`/`+n+`.pdf`,{error:o}=await e.storage.from(vr).upload(a,i,{contentType:`application/pdf`,upsert:!1});if(o&&String(o.statusCode??o.status)!==`409`&&o.error!==`Duplicate`)throw o;return{...hr(r),events:[],automatic:[],pdf_path:a}}async function xr(e,t,n,r){if(!r.pdf_path)return _r(r);if(r.pdf_path!==t+`/`+n+`.pdf`)throw Error(`Percorso del PDF non valido.`);let{data:i,error:a}=await e.storage.from(vr).download(r.pdf_path);if(a)throw a;let o=await i.arrayBuffer();return mr(o),{project:hr(r),bytes:o}}function Sr(e){Pt(e);let t=e=>typeof e==`string`?e.slice(0,500):void 0,n=e=>e.map(({id:e,time:t,instrument:n,velocity:r,written:i,touch:a,ornament:o,tie_over:s,snap_grid:c})=>({id:e,time:t,instrument:n,velocity:r,written:i,touch:a,ornament:o,tie_over:s,snap_grid:c}));return{version:1,mode:e.mode===`composition`?`composition`:void 0,name:t(e.name),score_title:t(e.score_title),artist:t(e.artist),notation:e.notation===`single`?`single`:void 0,bpm:e.bpm,meter:e.meter,duration:e.duration,grid:e.grid??16,bar_times:e.bar_times,bar_source:t(e.bar_source),first_numbered_bar:Number.isInteger(e.first_numbered_bar)?e.first_numbered_bar:void 0,sections:e.sections?Object.fromEntries(Object.entries(e.sections).filter(([e,t])=>/^\d+$/.test(e)&&typeof t==`string`).map(([e,n])=>[e,t(n)])):void 0,events:n(e.events),automatic:n(e.automatic),detection:e.detection?{level:e.detection.level,overrides:e.detection.overrides,minimum:e.detection.minimum,excluded:e.detection.excluded}:void 0,hidden_rests:e.hidden_rests?.map(({time:e,voice:t,written:n})=>({time:e,voice:t,written:n})),rests:e.rests?.map(({id:e,time:t,voice:n,written:r,measure:i,snap_grid:a})=>({id:e,time:t,voice:n,written:r,measure:i,snap_grid:a}))}}var Cr,wr=!1,Tr,Er=``;function Dr(e){Er=e,window.dispatchEvent(new Event(`sync-status`))}function Or(e=800){h()&&(clearTimeout(Tr),Tr=setTimeout(jr,e))}function kr(e){if(e.error)throw e.error;return e.data}async function Ar(){let e=h(),t=await $n(),n=()=>t.from(`drumfolio_scores`),r=await he(),i=new Map(r.map(e=>[e.id,e])),a=new Set,o=new Map;for(let t=0;;t+=250){let r=kr(await n().select(`id,revision`).eq(`owner_id`,e).order(`id`).range(t,t+249));for(let e of r)o.set(e.id,e.revision);if(r.length<250)break}for(let[e,t]of o){let n=i.get(e);t!==n?.revision&&t!==n?.change&&a.add(e)}for(let i of r)if(i.deleted)kr(await n().delete().eq(`owner_id`,e).eq(`id`,i.id)),i.pdf&&kr(await t.storage.from(vr).remove([e+`/`+i.id+`.pdf`])),await ge(i.id,{pending:!1,expected:b(i)}),a.delete(i.id);else if(i.revision&&!o.has(i.id)){if(i.change){let e={...i.project,name:i.project.name+` (copia locale)`,score_title:(i.project.score_title||i.project.name)+` (copia locale)`};await le(i.id,e),wr=!0}await ge(i.id,{pending:!1,expected:b(i)})?window.dispatchEvent(new CustomEvent(`remote-score`,{detail:i.id})):wr=!0}else if(!a.has(i.id)){if(!i.change&&i.project.mode===`pdf`&&!i.pdfStorageChecked){let e=await v(`settings`,[`pdf`,i.id]);if(e){let t=e.byteLength>yr;await ne(i.id,e=>{if(b(e)===b(i))return{...e,pdfStorageChecked:!0,change:t?crypto.randomUUID():null}}),t&&(wr=!0)}}if(i.change){if(o.get(i.id)!==i.change){let r={score:i.project.mode===`pdf`?await br(t,e,i.id,i.project,await v(`settings`,[`pdf`,i.id])):Sr(i.project),revision:i.change};if(i.revision){if(kr(await n().update(r).eq(`owner_id`,e).eq(`id`,i.id).eq(`revision`,i.revision).select(`id`)).length===0){wr=!0;continue}}else{let t=await n().insert({...r,id:i.id,owner_id:e});if(t.error?.code===`23505`){a.add(i.id);continue}kr(t)}}await ne(i.id,e=>{if(e&&e.revision===i.revision)return{...e,pdfStorageChecked:i.project.mode===`pdf`,revision:i.change,change:e.change===i.change?null:e.change}})}}for(let r of a){let i=kr(await n().select(`id,score,revision`).eq(`owner_id`,e).eq(`id`,r).maybeSingle());if(!i){wr=!0;continue}let a;if(i.score.mode===`pdf`){let n=await xr(t,e,r,i.score);a=n.bytes,i.pdfStorageChecked=!!i.score.pdf_path||a.byteLength<=1048576,i.score=n.project}else Pt(i.score);let o=await me(i,a);o&&a&&!i.pdfStorageChecked&&(wr=!0),o===`conflict`&&(wr=!0,window.dispatchEvent(new Event(`score-conflict`))),o&&window.dispatchEvent(new CustomEvent(`remote-score`,{detail:r}))}}function jr(){if(!h())return;if(Cr)return wr=!0,Cr;let e=async()=>{do wr=!1,await Ar();while(wr);Dr(`Spartiti sincronizzati`)};return Dr(`Sincronizzazione in corso…`),Cr=Promise.resolve().then(()=>navigator.locks?navigator.locks.request(`drumfolio-sync-`+h(),e):e()).catch(()=>Dr(`Sincronizzazione in attesa. Le modifiche sono salvate sul dispositivo.`)).finally(()=>{Cr=null}),Cr}function Mr(){h()&&(window.addEventListener(`score-written`,()=>Or()),window.addEventListener(`online`,()=>Or(0)),document.addEventListener(`visibilitychange`,()=>{document.hidden||Or(0)}),setInterval(()=>{!document.hidden&&navigator.onLine&&Or(0)},6e4),jr())}var j=(e,t,n,r=``)=>`<button class="menu-row" data-act="${O(e)}"><i>${E(t)}</i><span><strong>${O(n)}</strong>${r?`<small>`+O(r)+`</small>`:``}</span>${E(`chevron-right`)}</button>`,Nr=(e,t=``)=>`<div class="page-head"><h1>${O(e)}</h1>${t?`<p>`+O(t)+`</p>`:``}</div>`,Pr=(e,t)=>`<section class="section-group"><h2>${O(e)}</h2><div class="section-card">${t}</div></section>`,Fr=(e,t)=>`<button class="mint-button" data-act="${e}">${O(t)}</button>`,Ir=(e,t)=>`<details><summary>${O(e)}${E(`chevron-down`)}</summary><p>${O(t)}</p></details>`,Lr=[[`Come scrivo una rullata in trentaduesimi?`,`Durante l’importazione Drumfolio cerca le sequenze di rullante al tempo del brano e scrive i colpi riconosciuti in 1/32. Per inserire una rullata a mano, seleziona il primo colpo di rullante, tocca Rullata 1/32, indica il numero di colpi e scegli Scrivi rullata. Quattro colpi occupano un ottavo, otto occupano un quarto. Se hai la batteria isolata sul dispositivo puoi anche rilevare la sequenza e applicare la proposta. Annulla ripristina sia i colpi sia la griglia.`],[`Come importo un brano?`,`Tocca il +, scegli un file da File o Download e tieni Drumfolio in primo piano. La batteria viene separata sul dispositivo. Al termine si apre lo spartito.`],[`Come correggo un colpo?`,`In Studio tocca la nota e scegli lo strumento, oppure trascinala. Vicino al dito compare il nome e senti il suono quando cambi strumento. Per passare da hi-hat aperto a chiuso, che condividono la posizione, usa Strumento. Con un doppio tocco aggiungi un colpo. Con il cestino lo elimini.`],[`Come scrivo durate e pause?`,`Seleziona una nota e cambia Valore, oppure dimezzalo o raddoppialo con − e +. I colpi simultanei con lo stesso gambo condividono la durata. Puoi scegliere anche un valore puntato o cambiare il tocco in accento o ghost note. Per scrivere una pausa tocca Inserisci pausa, scegli il valore e tocca il rigo nella voce dei tamburi o dei piatti. Seleziona una pausa scritta per cambiarla, eliminarla o trasformarla in un colpo. Annulla e Ripristina sono sotto lo spartito.`],[`Come scelgo l’inizio della battuta 1?`,`In Studio tocca Inizio battute e poi il punto sul rigo dove senti l’uno. Per usare la posizione del player, scegli Usa cursore. Se il brano inizia sul levare del 4, seleziona quel colpo e tocca Usa come levare del 4. La battuta 1 inizierà un ottavo dopo. Con Annulla recuperi la griglia precedente.`],[`Come ascolto soltanto la batteria?`,`Nel player tocca la sorgente audio e scegli Batteria isolata. Per confrontarla con la trascrizione scegli Suoni dello spartito.`],[`Come suono con la modalità Live?`,`Apri un brano, tocca Live e avvia il player. Il cursore segue il tempo. Il pulsante con le due frecce mette in loop la battuta corrente.`],[`Dove sono i miei brani?`,`Da ospite i brani restano sul dispositivo. Nella beta web, accedendo con Google puoi sincronizzare spartiti e correzioni. Originale e batteria isolata restano sul dispositivo.`],[`Posso usare il link di un post?`,`Incolla il link nella nuova trascrizione. Per YouTube, Instagram e TikTok scegli anche il file del post. Drumfolio conserva il riferimento accanto al brano.`]],Rr=new Set([`studio`,`repertorio`,`supporto`,`account`,`altro`,`accesso`,`registrazione`,`profilo`,`plus`,`legenda`,`licenze`,`password`,`recupero`,`elimina-account`,`numerazione`]);function zr(e){let t=document.getElementById(`section-screen`),n=document.getElementById(`app-nav`),r=e=>document.getElementById(e),i=`repertorio`,a=`repertorio`,o=0,s=e.user,c=null,l=null,u=!1;function d(){let t=location.hash.slice(1);return!Rr.has(t)||[`studio`,`numerazione`].includes(t)&&!e.active()?`repertorio`:t}function f(e){d()===e?ue():location.hash=e}function p(t){e.notify(t?.message||`Operazione interrotta.`)}async function g(){let e=s?`profile:`+s.id:`profile:guest`,t=await v(`settings`,e);return t||(t={id:s?.id??crypto.randomUUID(),name:``},await x(`settings`,e,t)),t}let ee=()=>c?.name||s?.user_metadata?.display_name||s?.email||`Musicista ospite`;function _(){let e=[`accesso`,`registrazione`,`profilo`,`password`,`recupero`,`elimina-account`,`plus`].includes(i)?`account`:[`legenda`,`licenze`,`numerazione`].includes(i)?`altro`:i;n.querySelectorAll(`[data-route]`).forEach(t=>{t.dataset.route===e?t.setAttribute(`aria-current`,`page`):t.removeAttribute(`aria-current`)})}function y(t){if(t.project.mode===`pdf`){let{name:e,pages:n}=t.project;return`<button class="song-row" data-score="${O(t.id)}"><i class="record-disc">${E(`book-open`)}</i><span><strong>${O(e)}</strong><small>PDF · ${n} ${n===1?`pagina`:`pagine`}</small></span>${E(`chevron-right`)}</button>`}let n=t.project,r=n.artist||n.name.split(` - `).slice(0,-1).join(` - `),i=n.score_title||n.name.split(` - `).at(-1),a=[r,an(n.duration),Math.round(n.bpm)+` BPM`].filter(Boolean).join(` · `);return`<button class="song-row" data-score="${O(t.id)}"><i class="record-disc">${E(`disc-3`)}</i><span><strong>${O(i)}</strong><small>${O(a)}</small></span>${t.id===e.active()?`<b class="open-dot" title="Spartito aperto"></b>`:E(`chevron-right`)}</button>`}async function te(){let[e,t]=await Promise.all([ie(),v(`settings`,`pending-song`)]),n=e.filter(e=>e.id!==`pocket-study`).sort((e,t)=>e.project.name.localeCompare(t.project.name,`it`)),r=`<section class="home-hero"><div class="home-hero-content"><h1>${n.length?`Nuova trascrizione`:`Il tuo primo brano`}</h1>
      <p>Importa una canzone per ottenere lo spartito modificabile della batteria.</p>
      <button class="home-upload" data-act="new">${E(`upload`)}Carica un brano</button> <button class="compose-home" data-act="compose">${E(`pencil-line`)}Scrivi uno spartito</button></div></section>`,i=n.length?sn(n,y):`<div class="home-empty">${E(`folder-open`)}<div><strong>Nessun brano salvato</strong><p>${s&&qn?`Qui ritrovi anche gli spartiti sincronizzati.`:`I brani che importi vengono salvati su questo dispositivo.`}</p></div></div>`;return r+(t?Pr(`Importazione incompleta`,j(`resume`,`history`,`Riprendi importazione`,t.file.name)+j(`discard`,`trash-2`,`Scarta importazione incompleta`)):``)+`<section aria-labelledby="home-songs"><div class="catalog-title"><h2 id="home-songs">Il tuo repertorio</h2>${n.length?`<span>`+n.length+`</span>`:``}</div>${i}</section>
      <div class="home-shortcuts">${j(`pdf`,`book-open`,`Importa spartito PDF`,`Fino a 10 MB`)}${j(`project`,`folder-open`,`Apri un progetto`,`File .drums`)}${j(`demo`,`headphones`,`Prova una demo`,`Midnight Pocket`)}</div>`}function ne(){return Nr(`Supporto`,`Guida a Drumfolio Studio`)+Pr(`Domande frequenti`,Lr.map(([e,t])=>Ir(e,t)).join(``))+j(`legenda`,`book-open`,`Legenda dello spartito`)}async function b(){c=await g();let e=ee();return Nr(`Account`)+`<div class="profile-card"><div class="avatar">${O(e.trim().slice(0,1).toUpperCase())}</div><h2>${O(e)}</h2><p>${O(s?.email||`Profilo su questo dispositivo`)}</p><small>ID · ${O(c.id)}</small>${Fr(`profilo`,`Modifica profilo`)}</div>`+(s?``:Pr(`Accesso`,j(`accesso`,`log-in`,`Accedi o registrati`)))+(qn?``:Pr(`Crediti e abbonamento`,`<div id="balance" class="balance" aria-live="polite">${Kn?`Caricamento saldo…`:`Trascrizione locale inclusa`}</div>`+j(`plus`,`ticket`,`Drumfolio Plus`,`Piani e ripristino acquisti`)))+(s?await ae():``)+(s?Pr(`Gestione account`,(qn?``:j(`password`,`lock-keyhole`,`Cambia password`))+j(`logout`,`log-in`,`Esci dall’account`)+j(`elimina-account`,`trash-2`,`Elimina account e dati`)):``)}let re=e=>`<strong>${e.active?`Drumfolio Plus`:`Piano Studio`}</strong>${e.credits===null?`<p>Saldo crediti temporaneamente non disponibile.</p>`:e.credits.map(e=>`<p>`+O(e.name)+` · `+O(e.balance)+`</p>`).join(``)}`;async function ae(){let e=(await fe()).map(e=>j(`adopt-`+e.id,`cloud-upload`,e.project.score_title||e.project.name,`Copia nel mio account`)).join(``);return(qn?Pr(`Sincronizzazione`,`<p class="page-note" id="sync-status" role="status">${O(Er||`Spartiti e correzioni nel tuo account`)}</p>`+j(`sync`,`cloud-upload`,`Sincronizza ora`,`MP3 e batteria isolata restano sul dispositivo`)):``)+(e?Pr(`Scegli uno spartito ospite da copiare`,e):``)}function se(){if(qn&&i!==`password`)return`<div class="login-image"></div>`+Nr(`Accedi a Drumfolio`,`Ritrova spartiti e correzioni sui tuoi dispositivi.`)+`<div class="providers"><button data-act="google" `+(Un?``:`disabled`)+`>Continua con Google</button></div>`+(Un?``:`<p class="page-note">Accesso Google non configurato in questa anteprima.</p>`)+`<div class="end-actions">`+Fr(`repertorio`,`Continua come ospite`)+`</div>`;let e=i===`registrazione`,t=i===`password`,n=Un?``:` disabled`;return`<div class="login-image"></div>`+Nr(t?`Cambia password`:e?`Crea un account`:`Accedi a Drumfolio`)+(Un?``:`<div class="guest-access"><p>Il profilo ospite è disponibile su questo dispositivo. L’accesso online richiede il collegamento del servizio account.</p>`+Fr(`repertorio`,`Continua come ospite`)+`</div>`)+`<form class="account-form" id="auth-form">${t?``:`<label>Email<input name="email" type="email" autocomplete="email" required`+n+`></label>`}<label>${t?`Nuova password`:`Password`}<input name="password" type="password" autocomplete="${e||t?`new-password`:`current-password`}" ${e||t?`minlength="8"`:``} required${n}></label><button class="mint-button" ${n}>${t?`Salva password`:e?`Crea account`:`Accedi`}</button></form>`+(t?``:`<div class="providers"><button data-act="google"${n}>Continua con Google</button><button data-act="apple"${n}>Continua con Apple</button></div>`)+(t?``:`<div class="end-actions">${e?``:`<button data-act="recupero">Password dimenticata?</button>`}<button data-act="${e?`accesso`:`registrazione`}">${e?`Ho già un account`:`Registrati`}</button>${Un?`<button data-act="repertorio">Continua come ospite</button>`:``}</div>`)}async function ce(){if(i===`repertorio`)return te();if(i===`supporto`)return ne();if(i===`account`)return b();if([`accesso`,`registrazione`,`password`].includes(i))return se();if(i===`recupero`)return Nr(`Recupera password`)+`<form id="reset-form" class="account-form"><label>Email<input type="email" name="email" required autocomplete="email"></label><button class="mint-button">Invia link di recupero</button></form>`;if(i===`elimina-account`&&s)return Nr(`Elimina il tuo account`,`Perderai definitivamente profilo, spartiti e PDF sincronizzati. Se hai un abbonamento, gestiscilo anche nello store.`)+`<form id="delete-account-form" class="account-form"><label>Scrivi ELIMINA per confermare<input name="confirmation" required pattern="ELIMINA" autocomplete="off"></label><button class="secondary-btn" type="submit">Elimina definitivamente il mio account</button></form>`;if(i===`profilo`)return c=await g(),Nr(`Modifica profilo`)+`<form id="profile-form" class="account-form"><label>Nome visualizzato<input name="name" required maxlength="60" value="${O(c.name||s?.user_metadata?.display_name||``)}" placeholder="Il tuo nome"></label><button class="mint-button">Salva profilo</button></form>`;if(i===`plus`&&qn)return b();if(i===`plus`)return Nr(`Drumfolio Plus`)+Pr(`Abbonamento`,`<div id="offers" class="balance" role="status">`+(Kn?`Caricamento piani…`:`Gli acquisti saranno disponibili con la distribuzione sugli store. Le trascrizioni locali sono già incluse.`)+`</div>`)+`<button class="secondary-btn" data-act="restore" ${Kn?``:`disabled`}>${E(`history`)}Ripristina acquisti</button>`;if(i===`numerazione`){let t=e.barInfo();return Nr(`Numera la battuta`,`Il cursore si trova nella battuta che inizia a `+t.time.toFixed(2).replace(`.`,`,`)+` s.`)+`<form id="bar-form" class="account-form"><label>Numero di battuta<input name="bar" type="number" inputmode="numeric" min="1" max="${t.max}" step="1" value="${Math.max(1,t.number)}" required></label><p class="page-note">La numerazione automatica conta anche le battute intere di pausa. Puoi scegliere qui un primo numero diverso.</p><button class="mint-button">Applica allo spartito</button></form><button class="secondary-btn reset-count" data-act="auto-bars">Conta tutte le battute intere</button>`}if(i===`legenda`)return Nr(`Legenda dello spartito`)+yn();if(i===`licenze`){let e=await fetch(`/drumfolio-beta/third-party.txt`);if(!e.ok)throw Error(`Licenze non disponibili.`);return Nr(`Licenze`)+`<pre class="licenses">`+O(await e.text())+`</pre>`}let t=``;try{let n=new URL(e.sourceLink());n.protocol===`https:`&&!n.username&&!n.password&&(t=Pr(`Fonte del brano`,`<a class="source-link" target="_blank" rel="noopener noreferrer" href="`+O(n.href)+`">`+O(n.hostname)+` `+E(`external-link`)+`</a>`))}catch{}return Nr(`Altro`)+t+Pr(`Studio`,(e.active()?j(`numerazione`,`list-music`,`Numera la battuta al cursore`):``)+j(`legenda`,`drum`,`Legenda dello spartito`)+j(`project`,`folder-open`,`Apri progetto .drums`)+j(`supporto`,`headset`,`Supporto`))+Pr(`Drumfolio`,(qn?``:j(`plus`,`ticket`,`Piani e acquisti`))+j(`licenze`,`book-open`,`Licenze software`))+`<p class="page-note"><a href="/drumfolio-beta/privacy.html">Privacy della beta</a></p><p class="page-note">Drumfolio Studio · `+O(un.version)+`</p>`}async function le(e){try{let t=await or(s);if(e!==o)return;l=t,i===`account`&&(r(`balance`).innerHTML=re(t)),i===`plus`&&(r(`offers`).innerHTML=re(t)+(t.packages.length?t.packages.map((e,t)=>j(`buy-`+t,`ticket`,e.product.title,e.product.priceString)).join(``):`<p>Nessun piano disponibile nello store.</p>`))}catch{e===o&&((r(`balance`)||r(`offers`)).textContent=`Store irraggiungibile. Riapri questa sezione per riprovare.`)}}async function ue(){let n=++o;i=d();let c=i===`studio`;c||e.pause(),document.body.classList.toggle(`section-open`,!c),document.body.classList.toggle(`studio-open`,c),r(`workspace`).hidden=!c,t.hidden=c,document.querySelector(`.transport`).hidden=!c,document.querySelector(`.modes`).hidden=!c;let l=i===`repertorio`;(l||c)&&(a=i),document.body.classList.toggle(`home-open`,l),r(`home-account`).hidden=!l,r(`home-account`).innerHTML=E(`circle-user-round`)+(s?`Il mio account`:`Accedi`),r(`library`).hidden=l;let u=c?`Torna alla Home`:a===`studio`?`Torna allo spartito`:`Torna al repertorio`;if(r(`library`).setAttribute(`aria-label`,u),r(`library`).title=u,r(`library`).classList.toggle(`home-link`,c),r(`library`).innerHTML=c?E(`house`)+`<span>Home</span>`:E(`arrow-left`),r(`upgrade`).hidden=qn||c||i===`plus`,_(),window.scrollTo(0,0),c)t.replaceChildren();else{t.setAttribute(`aria-busy`,`true`),t.replaceChildren();try{let e=await ce();if(n!==o)return;t.innerHTML=e+`<p id="page-status" class="page-note" role="status"></p>`,Kn&&[`account`,`plus`].includes(i)&&le(n)}catch(e){n===o&&(t.textContent=e.message)}finally{n===o&&t.removeAttribute(`aria-busy`)}}}let de=t=>{r(`page-status`)?r(`page-status`).textContent=t:e.notify(t)};async function me(t){if(Rr.has(t))f(t);else if(t===`sync`)await jr(),await ue();else if(t.startsWith(`adopt-`)&&s)await pe(t.slice(6)),await ue();else if(t===`auto-bars`)await e.numberBar(null);else if(t===`compose`)e.compose();else if(t===`demo`)await e.openDemo();else if(t===`new`)e.create();else if(t===`file`)r(`song-file`).click();else if(t===`pdf`)r(`pdf-file`).click();else if(t===`project`)r(`project-file`).click();else if(t===`resume`){let t=await v(`settings`,`pending-song`);t&&await e.resume(t)}else if(t===`discard`)await oe(),await ue();else if(t===`login`||t===`google`||t===`apple`)await rr(t);else if(t===`logout`)await ir(),f(`account`);else if(t===`restore`||t.startsWith(`buy-`)){if(u)return;u=!0;try{t===`restore`?await cr(s):await sr(s,l.packages[Number(t.slice(4))]),await ue(),de(t===`restore`?`Verifica acquisti completata.`:`Acquisto completato.`)}finally{u=!1}}}return n.onclick=t=>{let n=t.target.closest(`button`);n&&(n.id===`new-action`?e.create():f(n.dataset.route))},t.oninput=t.onchange=()=>cn(t),t.onclick=t=>{let n=t.target.closest(`button`);n&&(n.dataset.manage?ln(n.dataset.manage,async(t,n)=>{await e.libraryChange(t,n),await ue()},p).catch(p):n.dataset.score?v(`scores`,n.dataset.score).then(t=>e.open(t)).catch(p):n.dataset.act&&me(n.dataset.act).catch(e=>de(e.message)))},t.onsubmit=async t=>{if(t.preventDefault(),u)return;u=!0;let n=t.target,r=new FormData(n),a=n.querySelector(`button[type=submit],.mint-button`);a.disabled=!0;try{if(n.id===`reset-form`)await dr(r.get(`email`)),de(`Se l’indirizzo è registrato riceverai un link per impostare la nuova password.`);else if(n.id===`delete-account-form`){let e=s.id,t=async()=>{await fr(e,r.get(`confirmation`)),await _e(),await ir()};navigator.locks?await navigator.locks.request(`drumfolio-sync-`+e,t):await t(),f(`repertorio`)}else if(n.id===`bar-form`)await e.numberBar(Number(r.get(`bar`)));else if(n.id===`profile-form`){let e=String(r.get(`name`)).trim();if(!e)throw Error(`Inserisci un nome.`);s&&await lr(e),await x(`settings`,s?`profile:`+s.id:`profile:guest`,{...c,name:e}),f(`account`)}else{let e=i===`registrazione`,t=await rr(i===`password`?`password`:e?`register`:`login`,r.get(`email`),r.get(`password`));e&&!t?.session?de(`Controlla la tua email per confermare la registrazione.`):f(`account`)}}catch(e){de(e.message)}finally{u=!1,a.disabled=!1}},r(`upgrade`).onclick=()=>f(`plus`),r(`home-account`).onclick=()=>f(s?`account`:`accesso`),r(`library`).onclick=()=>f(i===`studio`?`repertorio`:a),window.addEventListener(`hashchange`,ue),En.getPlatform()===`android`&&Bn.addListener(`backButton`,()=>{let e=document.querySelector(`dialog[open]`);if(e){let t=new Event(`cancel`,{cancelable:!0});e.dispatchEvent(t)&&e.close()}else i===`repertorio`?Bn.minimizeApp():f([`registrazione`,`profilo`,`plus`,`password`,`recupero`,`elimina-account`].includes(i)?`account`:`repertorio`)}),nr((t,n)=>{if(!qn&&(t?.id??null)!==h()&&(e.pause(),m(t?.id??null),e.forgetActive()),n&&t){s=t,f(`password`);return}let r=s?.id!==t?.id||s?.email!==t?.email||s?.user_metadata?.display_name!==t?.user_metadata?.display_name;qn&&(t?.id??null)!==h()?(document.body.inert=!0,e.pause(),location.replace(location.pathname+location.search+`#account`),location.reload()):(s=t,t&&[`accesso`,`registrazione`].includes(i)?f(`account`):r&&i!==`studio`&&ue())},p).catch(p),window.addEventListener(`sync-status`,()=>{r(`sync-status`)&&(r(`sync-status`).textContent=Er)}),window.addEventListener(`remote-score`,()=>{i===`repertorio`&&ue()}),{go:f,render:ue}}var Br=`audio/*,video/mp4,.mp3,.wav,.m4a,.aac,.flac,.ogg,.webm,.mp4,.mid,.midi`;function Vr(e){return/(^|\.)(youtube\.com|youtu\.be|instagram\.com|tiktok\.com)$/.test(e.hostname.toLowerCase())}function Hr(e){let t;try{t=new URL(e.trim())}catch{throw Error(`Inserisci un collegamento HTTPS completo.`)}if(t.protocol!==`https:`||t.username||t.password)throw Error(`Usa un collegamento HTTPS pubblico.`);return t}async function Ur(e,t){let n=await fetch(e,{signal:t,credentials:`omit`,referrerPolicy:`no-referrer`});if(!n.ok)throw Error(`Il link non ha restituito un file audio.`);let r=n.headers.get(`Content-Type`)?.split(`;`)[0]??``;if(r.startsWith(`text/`)||r===`application/json`)throw Error(`Il link apre una pagina. Abbina il file audio per trascriverlo.`);let i=decodeURIComponent(e.pathname.split(`/`).pop()||`Audio da link`);return new File([await n.blob()],i,{type:r})}async function Wr(){if(!navigator.mediaDevices?.getUserMedia||!window.MediaRecorder)throw Error(`Il microfono non è accessibile. Puoi importare una registrazione dai File.`);let e=await navigator.mediaDevices.getUserMedia({audio:{echoCancellation:!1,noiseSuppression:!1,autoGainControl:!1}}),t=()=>e.getTracks().forEach(e=>e.stop());try{let n=[`audio/mp4`,`audio/webm;codecs=opus`,`audio/ogg;codecs=opus`].find(e=>MediaRecorder.isTypeSupported(e)),r=new MediaRecorder(e,n?{mimeType:n}:{}),i=[],a=new Promise((e,a)=>{r.ondataavailable=e=>{e.data.size&&i.push(e.data)},r.onstop=()=>{t();let a=r.mimeType||i[0]?.type||n||`audio/mp4`,o=a.includes(`webm`)?`webm`:a.includes(`ogg`)?`ogg`:`m4a`,s=new Date().toISOString().slice(0,19).replace(`T`,` `).replaceAll(`:`,`-`);e(new File(i,`Registrazione `+s+`.`+o,{type:a}))},r.onerror=()=>{t(),a(Error(`La registrazione è stata interrotta.`))}});return r.start(1e3),{result:a,stop(){r.state===`inactive`?t():r.stop()}}}catch(e){throw t(),e}}function Gr({importFile:e,pause:t}){let n=e=>document.getElementById(e),r=n(`create-sheet`),i=n(`create-status`),a=n(`song-file`),o=tn(`import-sensitivity`),s,c,l,u,d=0,f=n(`record-audio`),p=n(`pick-song`);a.accept=Br;function m(e){n(`separation-mode`).disabled=e,o.disable(e),p.disabled=e,n(`link-form`).querySelector(`button`).disabled=e,n(`import-url`).disabled=e}function h(){r.open&&r.close()}function g(){d++,s&&=(s.stop(),null),clearInterval(c),l?.abort(),l=null,u=null,n(`separation-mode`).value=`fast`,m(!1),f.disabled=!1,f.classList.remove(`recording`),f.querySelector(`span`).textContent=`Registra al microfono`,n(`link-form`).reset(),i.textContent=``,p.querySelector(`strong`).textContent=`Scegli un file`}function ee(){if(r.open)return;t(),g();let e;try{let t=localStorage.getItem(`drumfolio-import-sensitivity`),n=JSON.parse(t),r=typeof n==`number`?{level:n}:n;Mt(r)&&(e=r)}catch{}o.load(e),r.showModal()}function _(e){i.textContent=e.name===`NotAllowedError`?`Consenti il microfono nelle impostazioni di Drumfolio.`:e.message||`Operazione interrotta.`}async function v(t,r){let i=n(`separation-mode`).value,a=o.read();try{localStorage.setItem(`drumfolio-import-sensitivity`,JSON.stringify(a))}catch{}h(),await e(t,r,i,a)}return r.addEventListener(`close`,g),r.onclick=e=>{if(e.target===r){let t=r.getBoundingClientRect();(e.clientY<t.top||e.clientX<t.left||e.clientX>t.right)&&h()}},n(`close-create`).onclick=h,p.onclick=()=>a.click(),a.onchange=async e=>{let t=e.target.files[0];a.value=``,t&&await v(t,u)},n(`import-url`).oninput=()=>{u=null,p.querySelector(`strong`).textContent=`Scegli un file`,i.textContent=``},n(`link-form`).onsubmit=async e=>{e.preventDefault();let t=d;try{let e=Hr(n(`import-url`).value);u=e.href,m(!0),f.disabled=!0,i.textContent=`Lettura del link…`,l=new AbortController;let r=Vr(e);r&&(p.querySelector(`strong`).textContent=`Abbina il file del post`);let a=r?await ur(e,l.signal):await Ur(e,l.signal);if(!a){i.textContent=`Collega il file audio o video del post. Il link verrà salvato insieme allo spartito.`;return}t===d&&await v(a,e.href)}catch(e){t===d&&e.name!==`AbortError`&&(i.textContent=(e instanceof TypeError?`Il sito non consente di scaricare il file da questo link.`:e.message)+` Puoi scegliere il file dal dispositivo.`)}finally{t===d&&(m(!1),f.disabled=!1)}},f.onclick=async()=>{if(s){f.disabled=!0,s.stop();return}let e=d;m(!0),f.disabled=!0;try{let t=await Wr();if(e!==d){t.stop(),await t.result;return}s=t,f.disabled=!1,f.classList.add(`recording`);let n=Date.now(),r=()=>{f.querySelector(`span`).textContent=`Termina e trascrivi · `+an((Date.now()-n)/1e3)};r(),c=setInterval(r,300),i.textContent=`Registrazione in corso`;let a=await t.result;e===d&&await v(a)}catch(t){e===d&&_(t)}finally{e===d&&(s=null,clearInterval(c),m(!1),f.disabled=!1,f.classList.remove(`recording`),f.querySelector(`span`).textContent=`Registra al microfono`)}},ee}var Kr=[`Stiamo preparando lo spartito della tua canzone, un colpo alla volta.`,`Puoi già scaldare i polsi. Il paradiddle sul tavolo vale come riscaldamento.`,`Ci vuole un po’, perché ci piace fare le cose per bene. Anche le pause.`,`Se stai tenendo il tempo con il piede, siamo già in due.`,`Le ghost note parlano piano. Qui in studio c’è posto anche per chi sussurra.`,`Hai presente quella bacchetta spaiata? È un buon momento per cercare la sua gemella.`,`Grazie della pazienza. Stiamo dando a ogni colpo il suo posto sul rigo.`,`Un saluto a chi è partito con due colpetti sul tavolo e adesso sta facendo un assolo.`,`La cassa fa «tum», il rullante risponde «pa». La conversazione promette bene.`,`Prova a contare fino a quattro senza muovere la testa. Difficile, eh?`,`Un ottavo puntato è un ottavo che si è fermato ancora un po’.`,`La cosa bella di una batteria immaginaria? Puoi avere tutti i tom che vuoi.`,`Uno, due, tre, quattro… E niente, ci siamo ricascati.`,`Le ginocchia fanno da tom, il pavimento da cassa. Chi ha bisogno della sala prove?`,`Tra batteristi ci si capisce. A volte basta dire «pa-pa-tum».`,`Bacchette pronte? C’è un leggio che aspetta proprio questa canzone.`],qr=0;function Jr(e){function t(){e.textContent=Kr[qr],qr=(qr+1)%Kr.length}t(),e.hidden=!1;let n=window.setInterval(t,8e3);return()=>{window.clearInterval(n),e.hidden=!0,e.textContent=``}}var Yr=`/drumfolio-beta/assets/KICK-DZiLFu8G.mp3`,Xr=`/drumfolio-beta/assets/SNARE-C4NL-P2o.mp3`,Zr=`/drumfolio-beta/assets/HH%20CLOSED-zKU_qbP1.mp3`,Qr=`/drumfolio-beta/assets/HH%20OPEN-LT3A2x1M.mp3`,$r=`/drumfolio-beta/assets/CRASH-QqE9u_A4.mp3`,ei=`/drumfolio-beta/assets/RIDE-JTqQoHUZ.mp3`,ti=`/drumfolio-beta/assets/TOM-DOJr4yeC.mp3`,ni=`/drumfolio-beta/assets/TIMP-BgbCJjJV.mp3`;async function ri(e,t){let n=await e.arrayBuffer(),r=n.byteLength>=4&&new DataView(n).getUint32(0)===1716281667;try{return await t.decodeAudioData(r?n.slice(0):n)}catch(e){if(!r)throw e}let{FLACDecoder:i}=await o(async()=>{let{FLACDecoder:e}=await import(`./flac-BqfAJ19Z.js`);return{FLACDecoder:e}},[]),a=new i;await a.ready;try{let{channelData:e,sampleRate:r,samplesDecoded:i,errors:o}=await a.decodeFile(new Uint8Array(n));if(!i||o.length)throw Error(`File FLAC incompleto.`);let s=t.createBuffer(e.length,i,r);if(e.forEach((e,t)=>s.copyToChannel(e,t)),r===t.sampleRate)return s;let c=Math.ceil(i*t.sampleRate/r),l=new OfflineAudioContext(e.length,c,t.sampleRate),u=l.createBufferSource();return u.buffer=s,u.connect(l.destination),u.start(),await l.startRendering()}finally{a.free()}}function ii(e,t,n,r,i,a){let o=n+Math.max(0,e-t)*r;return o<i||a===null?Math.min(o,i):a+(o-i)%(i-a)}function ai(e,t){let n=t===`6/8`?e.beat*3:e.beat,r=[];for(let[t,i]of e.bars.entries()){let a=e.full-i.length;for(let o=(n-a%n)%n;o<i.length;o+=n)r.push({time:e.seconds(t,o),click:!0,accent:o+a===0})}return{pulse:n,clicks:r,beats:e.full/n}}function oi(e,t,n,r,i,a,o){let s=Math.max(i,Math.min(a,t));if(n===null||s!==t||n+r>e.length)return s;let c=Math.max(i,t-o),l=Math.min(a,t+o,e.length-r),u=s,d=-1/0;function f(t){let i=0,a=0;for(let o=0;o<r;o+=12){let r=e[t+o];i+=r*e[n+o],a+=r*r}let o=i/Math.sqrt(a+1e-12);o>d&&(d=o,u=t)}f(s);for(let e=c;e<=l;e+=8)f(e);let p=u;for(let e=Math.max(c,p-7);e<=Math.min(l,p+7);e++)f(e);return u}var si={kick:Yr,snare:Xr,hi_hat_closed:Zr,hi_hat_open:Qr,crash:$r,ride:ei,mid_tom:ti,high_tom:ti,low_tom:ni,hi_hat_pedal:Zr},M,ci,li,ui=0,di,fi,pi,mi,hi=1,gi=1;function _i(e,t){gi=e,hi=t,pi&&(pi.gain.value=t,mi.gain.value=e)}var vi=new Set,N=()=>!!di,yi=()=>di?ii(M.currentTime,di.begin,ui,di.rate,di.end,di.repeatAt):ui;async function bi(e=!0){M??=new AudioContext,pi||(pi=M.createGain(),mi=M.createGain(),pi.connect(M.destination),mi.connect(M.destination),_i(gi,hi)),await M.resume(),e&&(ci??=Promise.all([...new Set(Object.values(si))].map(async e=>{let t=await fetch(e);if(!t.ok)throw Error(`Campione audio non disponibile.`);let n=await M.decodeAudioData(await t.arrayBuffer()),r=0;if(e.endsWith(`.mp3`)){let e=Math.min(n.length,Math.round(n.sampleRate*.02));for(let t=0;t<n.numberOfChannels;t++){let r=n.getChannelData(t);for(let t=0;t<e;t++)if(Math.abs(r[t])>.001){e=t;break}}r=Math.max(0,e/n.sampleRate-.001)}return[e,{buffer:n,offset:r}]})).then(Object.fromEntries).catch(e=>{throw ci=null,e}),li=await ci)}function xi(e,t,n,r=pi){let i=li?.[si[e]];if(!i)return;let a=M.createBufferSource(),o=M.createGain();a.buffer=i.buffer,e===`high_tom`&&(a.playbackRate.value=2**(3/12)),o.gain.value=n*.7,a.connect(o).connect(r),vi.add(a),a.onended=()=>{vi.delete(a),o.disconnect()},a.start(t,i.offset)}var Si=0;function Ci(){Si++}function wi(e){return e===`ghost`?.38:e===`accent`?1.3:1}async function Ti(e,t){let n=++Si;await bi(),n===Si&&xi(e,M.currentTime,.8*wi(t),M.destination)}async function Ei(e){return await bi(!1),ri(e,M)}function Di(e,t,n=M.destination){t?e.connect(t).connect(n):e.connect(n),vi.add(e),e.onended=()=>{vi.delete(e),e.disconnect(),t?.disconnect()}}function Oi(e,t){let n=M.createOscillator(),r=M.createGain();n.frequency.value=t?1500:1e3,r.gain.setValueAtTime(.001,e),r.gain.exponentialRampToValueAtTime(t?.24:.16,e+.002),r.gain.exponentialRampToValueAtTime(.001,e+.035),Di(n,r),n.start(e),n.stop(e+.036)}function ki(){N()&&(ui=yi()),clearInterval(fi),di=null;for(let e of vi)e.stop();vi.clear()}function Ai(e){ki(),ui=e}function ji(e,t){let n=0,r=e.length;for(;n<r;){let i=n+r>>>1;e[i].time<t?n=i+1:r=i}return n}function Mi(e,t){return{from:e,when:t,index:ji(di.events,e),grain:0,previousTail:null,started:!1}}function Ni(e,t,n,{rate:r,end:i,repeatAt:a,clicks:o,leadBeats:s,beatSeconds:c}){ki(),ui=t;let l=M.currentTime+.025,u=l+s*c/r;di={rate:r,end:i,repeatAt:a,track:n,events:[...e,...o].sort((e,t)=>e.time-t.time),begin:u},di.pass=Mi(t,u);for(let e=0;e<s;e++)Oi(l+e*c/r,e===0);Fi(),fi=setInterval(Fi,25)}function Pi(e,t,n,r){let{track:i,rate:a,end:o}=e,s=Math.min(o,i.duration);if(t.from>=s)return;if(a===1){if(t.started)return;let e=Math.max(0,M.currentTime-t.when),n=t.from+e;if(n<s){let r=M.createBufferSource();r.buffer=i,Di(r,null,mi),r.start(t.when+e,n,s-n)}t.started=!0;return}let c=i.sampleRate,l=Math.round(c*.032),u=l/c,d=i.getChannelData(0),f=Math.ceil(t.from*c),p=Math.min(d.length,Math.ceil(s*c)),m=Math.min(r,t.when+(s-t.from)/a);for(;;t.grain++){let e=t.when+t.grain*u;if(e>=n||e>=m)return;if(e+u<M.currentTime){t.previousTail=null;continue}let r=oi(d,Math.round((t.from+a*t.grain*u)*c),t.previousTail,l,f,Math.max(f,p-2*l),Math.round(.008*c)),o=Math.min(2*u,m-e,(p-r)/c);if(o<=0)continue;let s=M.createBufferSource(),h=M.createGain();s.buffer=i;let g=e+Math.min(u,o);h.gain.setValueAtTime(+!t.grain,e),h.gain.linearRampToValueAtTime(1,g),h.gain.linearRampToValueAtTime(0,e+o),Di(s,h,mi),s.start(e,r/c,o),t.previousTail=r+l}}function Fi(){let e=di;if(!e||!e.pass)return;let t=M.currentTime+.16;for(;e.pass&&e.pass.when<t;){let n=e.pass,r=n.when+(e.end-n.from)/e.rate;for(e.track&&Pi(e,n,t,r);n.index<e.events.length;){let r=e.events[n.index],i=n.when+(r.time-n.from)/e.rate;if(r.time>=e.end||i>=t)break;if(n.index++,i<M.currentTime-.025)continue;let a=Math.max(M.currentTime,i);if(r.click){Oi(a,r.accent);continue}if(!hi)continue;let o=r.velocity/127*wi(r.touch);r.ornament===`flam`&&xi(r.instrument,Math.max(M.currentTime,a-.026),o*.45),xi(r.instrument,a,o)}if(r>t)return;e.pass=e.repeatAt===null?null:Mi(e.repeatAt,r)}}var Ii=e=>document.getElementById(e);function Li({analysisJob:e,openProject:t,renderHome:n,settled:r,clearTrack:i,pause:a,notify:s,fail:c,dialog:l,action:u}){async function d(c){if(e.active)return;let l=new AbortController;e.active=l;let u=Ii(`import-progress`),d=(e,t,n)=>{Ii(`import-phase`).textContent=e,Ii(`import-meter`).value=t;let r=n>=60?Math.ceil(n/60)+` min`:Math.max(1,Math.ceil(n))+` s`;Ii(`import-detail`).textContent=Number.isFinite(n)&&n>0?`Separazione · circa `+r+` rimanenti`:`Analisi sul dispositivo`};Ii(`import-title`).textContent=c.file.name,Ii(`cancel-import`).disabled=!1,d(`Preparazione del brano`,0),a(),i(),u.showModal();let f=Jr(Ii(`import-message`)),p;if(navigator.wakeLock)try{p=await navigator.wakeLock.request(`screen`)}catch{}try{await r(),await x(`settings`,`pending-song`,c);let{analyzeSong:e}=await o(async()=>{let{analyzeSong:e}=await import(`./import-song--Ic1sy66.js`);return{analyzeSong:e}},[]),n=await e(c.file,l.signal,d,c.separation,ae,c.sensitivity);l.signal.throwIfAborted(),c.sourceUrl&&(n.project.source_url=c.sourceUrl);let i={id:c.id,project:n.project};Pt(i.project),Ii(`cancel-import`).disabled=!0,d(`Salvataggio dello spartito`,.99),await t(await de(i,c.file,n.stem)),i.project.events.length?n.rollCheckUnavailable?s(`Spartito pronto. Verifica approfondita delle rullate non disponibile per questa importazione.`):i.project.duration>=8&&i.project.bar_source===`estimated`?s(`Spartito pronto · battute stimate dai colpi di batteria.`):s(`Spartito pronto per la modifica.`):s(`Nessun colpo rilevato. Puoi aggiungerlo sul rigo.`)}catch(e){if(l.signal.aborted)await oe(),s(`Importazione annullata.`);else throw e}finally{f(),e.active=null,u.close(),await p?.release(),window.location.hash&&window.location.hash!==`#repertorio`||await n()}}Ii(`cancel-import`).onclick=()=>e.active?.abort(),Ii(`import-progress`).oncancel=t=>{t.preventDefault(),Ii(`cancel-import`).disabled||e.active?.abort()};let f=Gr({pause:a,async importFile(e,n,r,i){try{if(/\.midi?$/i.test(e.name)||/audio\/(x-)?midi/i.test(e.type)){let{midiScore:r}=await o(async()=>{let{midiScore:e}=await import(`./midi-import-CLwnoems.js`);return{midiScore:e}},__vite__mapDeps([4,5,1])),i=await r(e);n&&(i.source_url=n),Pt(i);let a={id:crypto.randomUUID(),project:i};await t(await x(`scores`,a.id,a))}else await d({id:crypto.randomUUID(),file:e,sourceUrl:n,separation:r,sensitivity:i})}catch(e){c(e)}}});function p(){a(),l(`Scrivi uno spartito`,[]);let e=Ii(`dialog-body`);e.innerHTML=`<form class="tempo-form compose-form"><label>Titolo<input name="title" maxlength="120" value="Nuovo spartito" required></label><label>Tempo (♩ BPM)<input name="bpm" type="number" min="10" max="500" step=".01" value="120" required></label><label>Metrica<select name="meter" aria-label="Metrica"><option>4/4</option><option>3/4</option><option>6/8</option></select></label><label>Battute<input name="bars" type="number" min="1" max="512" value="4" required></label><button type="submit">Crea spartito</button></form>`;let n=e.firstElementChild;n.elements.title.select(),n.onsubmit=e=>{e.preventDefault(),bi().catch(c);let i=n.elements,a=i.title.value.trim()||`Nuovo spartito`,o=i.meter.value,[s,l]=o.split(`/`).map(Number),d=i.bpm.valueAsNumber,f={version:1,name:a,score_title:a,mode:`composition`,duration:i.bars.valueAsNumber*s*4/l*60/d,meter:o,bpm:d,grid:16,events:[],automatic:[]},p={id:crypto.randomUUID(),project:f},m=n.querySelector(`button`);m.disabled=!0,u(async()=>{try{Pt(f),await r(),await t(await x(`scores`,p.id,p)),Ii(`dialog`).close()}finally{m.disabled=!1}})()}}return{create:f,compose:p,importSong:d}}var Ri=e=>e===`snare`||e.endsWith(`_tom`)||e===`unknown`;function zi(e,t){let n=e.bars[e.at(t).bar];return(n.end-n.start)/n.length}function Bi(e,t,n,r=1){let i=[],a=[];for(let o of e){if(a.length){let e=a.at(-1),s=zi(t,e.time);(r===2&&s>.052||Math.abs(o.time-e.time-r*s)>r*s*.22)&&(a.length>=n&&i.push(a),a=[])}a.push(o)}return a.length>=n&&i.push(a),i}function Vi(e,t){return Bi(e.filter(e=>e.instrument===`snare`).sort((e,t)=>e.time-t.time),t,3)}function Hi(e,t,n){let r=e.events.find(e=>e.id===t&&e.instrument===`snare`);if(!r||!Number.isInteger(n)||n<2||n>32)throw Error(`Seleziona il primo rullante e scegli da 2 a 32 colpi.`);let i=T({...e,grid:32}),{bar:a,tick:o}=i.at(r.time,!0),s=r.time-i.seconds(a,o),c=[];for(let t=0;t<n;t++){if(!i.bars[a])throw Error(`La rullata supera la fine del brano.`);let t=i.seconds(a,o)+s;if(t>=e.duration)throw Error(`La rullata supera la fine del brano.`);c.push({time:t,velocity:r.velocity}),++o===i.bars[a].length&&(a++,o=0)}return Wi(e,i,c,!1)}function Ui(e,t){return Wi(e,T({...e,grid:32}),t,!0)}function Wi(e,t,n,r){let i=0,a=t.bars.map(e=>{let t=i;return i+=e.length,t}),o=e=>{let n=t.at(e,!0);return a[n.bar]+n.tick},s=new Map,c=[],l=new Set,u=new Map(e.events.map(e=>[e.id,e])),d=new Map;for(let t of[...e.events,...e.rests??[]]){if(w(t,e)!==`drums`)continue;let n=o(t.time);for(let e=n;e<n+(t.written||1);e++)d.has(e)||d.set(e,[]),d.get(e).push(t)}for(let i of n){let n=o(i.time);if(l.has(n))throw Error(`Due attacchi cadono nella stessa posizione. Verifica l’allineamento della battuta.`);l.add(n);let a=d.get(n)??[],f=a.find(e=>e.instrument===`snare`&&o(e.time)===n);if(!f&&r){let r=zi(t,i.time)*.31,a=e.automatic.filter(e=>Ri(e.instrument)&&Math.abs(e.time-i.time)<r).sort((e,t)=>Math.abs(e.time-i.time)-Math.abs(t.time-i.time))[0];if(a&&(f=u.get(a.id),!f||f.instrument!==a.instrument||f.time!==a.time||o(f.time)!==n))throw Error(`Qui c’è una correzione manuale. Scegli il numero di colpi per scrivere la rullata.`)}for(let e of a){if(e.voice)throw Error(`La rullata incontra una pausa scritta. Accorciala o eliminala prima di continuare.`);if(e.written>1&&e.id!==f?.id&&!s.has(e.id))throw Error(`La rullata incontra una figura lunga nella stessa voce. Accorciala prima di continuare.`)}f?s.set(f.id,{...f,instrument:`snare`,snap_grid:32,written:1}):c.push({id:crypto.randomUUID(),instrument:`snare`,time:i.time,velocity:i.velocity,snap_grid:32,written:1})}return e.events.map(e=>s.get(e.id)??e).concat(c)}function Gi(e,t,n){let r=t.bars[n];function i(i,a=!1){return(i??[]).flatMap(i=>{let o=t.at(i.time,!a,i.snap_grid);if(o.bar!==n)return[];let s=(i.time-r.start)/(r.end-r.start),c={...i};return delete c.id,delete c.time,a||(c.snap_grid??=e.grid??16),[{fraction:s,tick:o.tick,data:c}]})}return{meter:e.meter,length:r.length,events:i(e.events),rests:i(e.rests),hidden_rests:i(e.hidden_rests,!0)}}function Ki(e,t,n,r){let i=t.bars[n];if(e.meter!==r.meter||i.length!==r.length)throw Error(`Scegli una battuta con la stessa durata e metrica della battuta copiata.`);function a(r,a,o=!1){let s=(r??[]).filter(e=>t.at(e.time,!o,e.snap_grid).bar!==n),c=a.map(({fraction:r,tick:a,data:s})=>{let c=i.start+r*(i.end-i.start),l=t.at(c,!o,s.snap_grid);if((c<0||l.bar!==n||Math.abs(l.tick-a)>1e-7)&&(c=t.seconds(n,a)),c>=e.duration)throw Error(`Il brano termina prima della fine del groove da incollare.`);return o?{...s,time:c}:{...s,time:c,id:crypto.randomUUID()}});return[...s,...c].sort((e,t)=>e.time-t.time)}let o={events:a(e.events,r.events),rests:a(e.rests,r.rests),hidden_rests:a(e.hidden_rests,r.hidden_rests,!0)};if(e.detection){let r=new Set(o.events.map(e=>e.id)),i=new Set(e.detection.excluded);for(let a of e.automatic)!r.has(a.id)&&t.at(a.time,!0,a.snap_grid).bar===n&&i.add(a.id);o.detection={...e.detection,excluded:[...i]}}return o}async function qi(e,t,n){if(e.sampleRate!==t.sampleRate)throw Error(`Le tracce hanno frequenze diverse.`);let r=Math.min(e.length,t.length);for(let i=0;i<r;i+=262144){if(!n())return;let a=Math.min(r,i+262144);for(let n=0;n<e.numberOfChannels;n++){let r=e.getChannelData(n),o=t.getChannelData(Math.min(n,t.numberOfChannels-1));for(let e=i;e<a;e++)r[e]=Math.max(-1,Math.min(1,r[e]-o[e]))}await new Promise(e=>setTimeout(e,0))}}function Ji(e){let t=document.getElementById(`mix-dialog`),n=[`mix-recording`,`mix-score`].map(e=>document.getElementById(e)),r=()=>n.map(e=>Number(e.value)/100);function i(){n.forEach(e=>e.nextElementSibling.textContent=e.value+`%`),e(...r())}return n.forEach(e=>e.oninput=i),t.querySelector(`button`).onclick=()=>t.close(),{open:()=>t.showModal(),levels:r,reset(e){n[0].disabled=!e,n[0].value=100,n[1].value=e?0:100,i()}}}var P=e=>document.getElementById(e);P(`app`).innerHTML=on();var Yi=Object.keys(C),Xi=matchMedia(`(min-width:760px)`);P(`instrument`).innerHTML=Yi.map(e=>`<option value="${e}">${C[e][0]}</option>`).join(``);var Zi=null,Qi,$i=0,ea=null,F,I,L,ta,R=0,z=null,B=!1,V=null,na=null,ra=``,ia=!1,aa=!1,oa=Ji((e,t)=>{_i(e,t),t&&(N()||ha)&&bi().catch(Y)}),sa=!1,ca=[],la=[],ua=new Map,H=null,da=null,fa,pa=0,ma=!1,ha=!1,ga=!1,U=!1,W=null,_a=1,va=!1,ya=!1,ba,xa,Sa=-1,Ca=Promise.resolve(),wa,Ta=new Map,Ea=matchMedia(`(max-width:759px) and (orientation:portrait) and (max-height:600px)`),Da=matchMedia(`(orientation:landscape) and (max-height:550px)`),Oa=()=>Ea.matches?1:B||Da.matches?2:Xi.matches?4:2,G=e=>L.bars[e].number>0?rn(L.bars[e].number):L.bars[e].length<L.full?L.autoBars&&!ta[e]?.length?`Attesa`:`Lev.`:`Intro`,K=()=>F.events.find(e=>e.id===z),ka=new Map,Aa=e=>F.rests?.find(t=>t.id===e)??ka.get(e),ja=()=>Aa(z),Ma=e=>L.at(e.time,!0,e.snap_grid);function Na(e,t=e.written){if(e.measure&&t===L.full)return`Battuta intera · `+F.meter;let n=Tt(t);return({1:`Intero`,2:`Metà`,4:`Quarto`,8:`Ottavo`,16:`Sedicesimo`,32:`Trentaduesimo`,64:`Sessantaquattresimo`}[32/n.base]??`1/`+32/n.base)+(n.dotted?` puntato`:n.triplet?` in terzina`:``)+` · `+Et(t)}function Pa(e,t){if((t.time??e.time)>=F.duration)throw Error(`La pausa è oltre la fine del brano.`);let{implicit:n,...r}={...e,...t};n&&(r.id=crypto.randomUUID());let i={rests:n?[...F.rests??[],r]:F.rests.map(t=>t.id===e.id?r:t)};if((e.time!==r.time||e.voice!==r.voice)&&e.time<F.duration){let{time:t,voice:n,written:r}=e;i.hidden_rests=[...F.hidden_rests??[],{time:t,voice:n,written:r}]}return $(F.events,r.id,F.grid,i)}var q=!1,Fa=0,Ia=0,La=()=>q&&F.mode===`composition`?Ia:Fa,Ra=e=>e.map(e=>`<option value="`+e+`">`+yt(e)+`</option>`).join(``);P(`inline-grid`).innerHTML=`<optgroup label="Griglia binaria">`+Ra(vt.filter(e=>!_t.includes(e)))+`</optgroup><optgroup label="Griglia in terzine">`+Ra(_t)+`</optgroup>`;var za=(e,t)=>`<optgroup label="`+e+`">`+t.map(e=>`<option value="`+e+`">`+Tt(e).label+`</option>`).join(``)+`</optgroup>`;P(`compose-rest-value`).innerHTML=`<option value="0">Come la griglia</option>`+za(`Semplici`,bt)+za(`Puntati`,bt.map(e=>e*1.5))+za(`In terzina (3:2)`,bt.map(e=>e*2/3)),P(`figure-value`).innerHTML=P(`compose-rest-value`).innerHTML.replace(`Come la griglia`,`Auto`)+`<option value="group">Scrivi tre colpi in terzina…</option>`;var Ba=()=>L.at(yi()).bar,Va=()=>ia?na:null;function J(e){clearTimeout(fa),P(`notice`).textContent=e,fa=setTimeout(()=>P(`notice`).textContent=``,3800)}function Y(e){J(e.message||`Operazione interrotta`)}function Ha(e){return(...t)=>Promise.resolve().then(()=>e(...t)).catch(Y)}function Ua(){L=T(F),ba=ai(L,F.meter),ta=L.bars.map(()=>[]);for(let e of F.events){let t=Ma(e);ta[t.bar].push({hit:e,tick:t.tick})}for(let e of F.rests??[]){let t=Ma(e);ta[t.bar].push({rest:e,tick:t.tick})}bn(ta,L)}function Wa(e){document.querySelector(`.inspector`).classList.toggle(`expanded`,e),P(`edit-toggle`).setAttribute(`aria-expanded`,String(e))}P(`edit-toggle`).onclick=()=>Wa(P(`edit-toggle`).getAttribute(`aria-expanded`)!==`true`);function Ga(e){for(let t of P(`guide-switch`).children)t.setAttribute(`aria-pressed`,String(e===t.dataset.guide));P(`guide-keys`).innerHTML=yn(e)}P(`guide-switch`).onclick=e=>{let t=e.target.closest(`[data-guide]`);t&&Ga(t.dataset.guide)},P(`score-legend`).onclick=()=>{Z(),Ga(ja()?`signs`:K()&&(K().instrument===`hi_hat_pedal`||w(K())===`cymbals`)?`cymbals`:`drums`),P(`notation-guide`).showModal()},P(`notation-guide`).onclose=()=>P(`guide-keys`).replaceChildren(),P(`close-guide`).onclick=()=>P(`notation-guide`).close(),P(`notation-guide`).onclick=e=>{if(e.target===P(`notation-guide`)){let t=e.target.getBoundingClientRect();(e.clientX<t.left||e.clientX>t.right||e.clientY<t.top||e.clientY>t.bottom)&&e.target.close()}};var Ka=!1,qa=null;function X(){let e=F.mode===`composition`;P(`composer-tools`).hidden=!e||B,P(`compose-pen`).setAttribute(`aria-pressed`,String(Ka&&!q)),P(`compose-rest`).setAttribute(`aria-pressed`,String(q)),P(`compose-rest-value`).hidden=!q,P(`compose-rest-value`).value=Ia,P(`compose-kit`).hidden=q,P(`compose-kit`).disabled=!Ka;let t=Oa(),n=Math.min(L.bars.length,R+t),r=Ba();document.body.classList.toggle(`live`,B),P(`live`).setAttribute(`aria-pressed`,String(B)),P(`studio`).setAttribute(`aria-pressed`,String(!B));let i=F.name.indexOf(` - `);P(`title`).textContent=F.score_title||(i>0?F.name.slice(i+3):F.name),P(`artist`).textContent=F.artist||(i>0?F.name.slice(0,i):`Repertorio personale`),P(`bpm`).textContent=F.meter===`6/8`?`♩. = `+Number((F.bpm*2/3).toFixed(1)).toLocaleString(`it`):Number(F.bpm.toFixed(1)).toLocaleString(`it`)+` BPM`,P(`bpm`).title=F.meter===`6/8`?`Pulsazioni al minuto sulla semiminima puntata`:`Pulsazioni al minuto sulla semiminima`,P(`meter`).textContent=F.meter,P(`bar-total`).textContent=L.bars.length-L.bars.filter(e=>e.number<=0).length+` battute`,P(`page`).textContent=Math.floor(R/t)+1+` / `+Math.ceil(L.bars.length/t),P(`previous`).disabled=R===0,P(`next`).disabled=n===L.bars.length;let a=Object.entries(F.sections??{}).filter(([e])=>Number(e)<=L.bars[R].number).sort(([e],[t])=>Number(t)-Number(e))[0];P(`section-label`).textContent=B?`MODALITÀ LIVE`:`BATTUTE `+G(R)+` — `+G(n-1),P(`section-title`).textContent=B?`Battuta `+G(r):a?.[1]||`Batteria`,P(`paper-meter`).textContent=F.meter,ua=new Map,ka=new Map;let o=[];for(let e=R;e<n;e++){let t=xn(e,L,ta[e],B?null:z,F.meter,F.hidden_rests);ua.set(e,t.targets);for(let e of t.targets)e.rest?.implicit&&ka.set(e.rest.id,e.rest);let n=ta[e].some(e=>!e.hit?.continuation)?`Sostituisci`:`Incolla`,r=B?``:`<div class="measure-actions">
      <button data-copy-bar="${e}" aria-label="Copia battuta ${G(e)}">Copia</button>
      ${qa?`<button data-paste-bar="${e}" aria-label="${n} battuta ${G(e)}">${n}</button>`:``}</div>`,i=V&&e>=V.a&&e<=V.b,a=U&&e===W?`A`:i?e===V.a&&e===V.b?`A–B`:e===V.a?`A`:e===V.b?`B`:``:``,s=U?`<button class="pick-measure" data-loop-bar="${e}" aria-label="Seleziona battuta ${G(e)} come ${W===null?`A`:`B`}"></button>`:``;o.push(`<div class="measure ${i?`loop-range`:``}" data-measure="${e}">${s}<div class="measure-meta"><span class="index">${G(e)}</span>${a?`<b class="loop-mark">${a}</b>`:``}${r}</div>${t.html}</div>`)}P(`bars`).innerHTML=o.join(``);for(let e of P(`bars`).querySelectorAll(`.staff`))if(!B)for(let t of ua.get(+e.dataset.bar)){if(t.rest)continue;let n=document.createElementNS(`http://www.w3.org/2000/svg`,`circle`);for(let[e,r]of Object.entries({cx:t.x,cy:t.y,r:7,fill:`transparent`}))n.setAttribute(e,r);n.style.touchAction=`none`,e.append(n)}P(`duration`).textContent=an(F.duration),document.querySelector(`.bar-tools`).hidden=B,P(`original-source`).hidden=sa||!ra&&!ma,P(`drums-source`).hidden=sa||!ma,P(`original-source`).setAttribute(`aria-pressed`,String(ia&&!aa&&!sa)),P(`drums-source`).setAttribute(`aria-pressed`,String(ia&&aa)),document.querySelector(`.source-switch`).classList.toggle(`has-audio`,!(!ra&&!ma||sa)),P(`source-name`).textContent=ia?sa?`Senza batteria`:aa?`Batteria isolata`:ra:`Suoni dello spartito`,P(`seek`).max=F.duration,document.activeElement!==P(`inline-bpm`)&&(P(`inline-bpm`).value=Number(F.bpm.toFixed(2))),P(`inline-grid`).value=F.grid??16,P(`tempo-text`).textContent=Number(F.bpm.toFixed(1)).toLocaleString(`it`)+` BPM`,P(`grid-text`).textContent=yt(F.grid??16),P(`undo`).disabled=!ca.length,P(`redo`).disabled=!la.length;let s=K(),c=ja(),l=s??c;if(P(`ins-title`).textContent=c?`Pausa`:s?C[s.instrument][0]:`Modifica`,P(`move-field`).hidden=!l,l){let{bar:e,tick:t}=Ma(l),n=1+Math.floor((L.full-L.bars[e].length+t)/L.beat),r=(L.full-L.bars[e].length+t)%L.beat,i=L.beat===8?{0:``,2:` e`,4:` &`,6:` a`}[r]:void 0;P(`position-title`).textContent=`Pos. · batt. `+G(e),P(`note-beat`).textContent=n+(i??(r?`+`+Et(r):``)),P(`note-beat`).title=`Battuta `+G(e)+`, movimento `+n+(r?`, più `+Et(r)+` di intero`:``);for(let[e,t]of[[`earlier`,-1],[`later`,1]]){let n=P(e),r=(t<0?`Anticipa`:`Posticipa`)+(l.measure?` di una battuta`:` di un passo di griglia`);n.disabled=Ho(l,t)===null,n.title=r,n.setAttribute(`aria-label`,r)}}P(`hat-articulation`).hidden=B||![`hi_hat_open`,`hi_hat_closed`].includes(s?.instrument),P(`hat-articulation`).textContent=s?.instrument===`hi_hat_open`?`Chiudi hi-hat`:`Apri hi-hat`,P(`snare-roll`).hidden=B||s?.instrument!==`snare`,P(`remove`).disabled=!l,P(`remove`).setAttribute(`aria-label`,c?`Elimina pausa`:`Elimina colpo`),P(`remove`).title=c?`Elimina pausa`:`Elimina colpo`,P(`pickup`).hidden=B||!s||F.meter!==`4/4`,s&&(P(`instrument`).value=s.instrument),P(`hint`).textContent=q?`Tocca il rigo nella voce della pausa: tamburi in basso, piatti in alto.`:e&&Ka?`Tocca la testa di una nota per selezionarla, trascinala per spostarla. In modalità «Dal rigo», tocca un’altezza libera per aggiungere un altro strumento sullo stesso battito.`:c?`Pausa · Scegli il valore o lo strumento da inserire.`:s?C[s.instrument][0]+` · `+_n[s.instrument].toLocaleLowerCase(`it`)+` · Trascina per spostare il colpo.`:`Tocca un colpo per selezionarlo. Doppio tocco sul rigo per inserirlo.`,oo(l),P(`loop`).setAttribute(`aria-pressed`,String(V!==null)),P(`loop`).setAttribute(`aria-label`,V?`Disattiva loop`:`Ripeti battuta`),P(`loop`).title=V?`Disattiva loop`:`Ripeti battuta`,P(`study-tools`).classList.toggle(`engaged`,!!(V||_a!==1||va||ya)),P(`study-tools`).title=`Loop A–B · `+Math.round(_a*100)+`%`,P(`study-tools`).setAttribute(`aria-label`,`Loop A–B e velocità di studio`),P(`study-selection`).hidden=!U,U&&(P(`study-selection`).querySelector(`span`).textContent=W===null?`Tocca la battuta iniziale (A).`:`A · `+G(W)+` — Ora tocca la battuta finale (B).`),Sa=-1,Ja()}function Ja(){let e=Math.min(F.duration,Math.max(0,yi())),{bar:t,tick:n}=L.at(e);if(N()&&(t<R||t>=R+Oa())){R=Math.floor(t/Oa())*Oa(),X();return}if(Sa!==t){P(`bar-now`).textContent=G(t),B&&(P(`section-title`).textContent=`Battuta `+G(t));for(let e of P(`bars`).querySelectorAll(`.measure`)){let n=+e.dataset.measure===t;e.classList.toggle(`current`,n),e.querySelector(`.cursor`).setAttribute(`visibility`,n?`visible`:`hidden`)}Sa=t}let r=33+n*307/L.bars[t].length;P(`bars`).querySelector(`[data-bar="${t}"] .cursor`)?.setAttribute(`transform`,`translate(`+r+` 0)`),P(`elapsed`).textContent=an(e),P(`seek`).value=e,P(`seek`).style.setProperty(`--progress`,e/F.duration*100+`%`)}function Ya(){P(`play`).innerHTML=E(N()?`pause`:`play`),P(`play`).setAttribute(`aria-label`,N()?`Pausa`:`Riproduci`)}function Z(){cancelAnimationFrame(xa),ha=!1,pa++,ki(),Ya()}function Xa(e,t=!0){ha=!1,pa++,e=Math.max(0,Math.min(e,F.duration));let n=N();Ai(e),!U&&V&&(e<L.bars[V.a].start||e>=L.bars[V.b].end)&&(V=null),t&&(R=Math.floor(L.at(e).bar/Oa())*Oa()),n&&Za(e),X(),Ya()}function Za(e,t=!1){let n=V?Math.min(F.duration,L.bars[V.b].end):F.duration,r=V?L.bars[V.a].start:null,i=V&&(e<r||e>=n)?r:e,a=L.bars[L.at(i).bar];Ni(F.events,i,Va(),{rate:_a,end:n,repeatAt:r,clicks:va?ba.clicks:[],leadBeats:t&&ya?ba.beats:0,beatSeconds:(a.end-a.start)*ba.pulse/a.length})}async function Qa(e=!0){if(U&&(U=!1,W=null,X()),ga&&go(!1),N()||ha){Z();return}ha=!0;let t=++pa;try{if(await bi(oa.levels()[1]>0),t!==pa)return;if(ia&&!na){let e=await v(`audio`,aa?[I,`drums`]:I);if(t!==pa)return;if(!e)throw Error(`Traccia audio non disponibile sul dispositivo.`);let n=await Ei(e);if(t!==pa)return;if(sa){let e=await v(`audio`,[I,`drums`]);if(!e)throw Error(`Batteria isolata assente sul dispositivo.`);if(await qi(n,await Ei(e),()=>t===pa),t!==pa)return}na=n}let n=yi();n>=F.duration-.01&&(n=0),Za(n,e),Ya(),cancelAnimationFrame(xa),$a()}finally{t===pa&&(ha=!1)}}function $a(){N()&&(!V&&yi()>=F.duration?(Z(),Ai(F.duration),Ja()):(Ja(),xa=requestAnimationFrame($a)))}async function eo(e){if(go(!1),Wa(!1),q=!1,B=e,R=Math.floor(Ba()/Oa())*Oa(),z=null,X(),e&&navigator.wakeLock)try{wa=await navigator.wakeLock.request(`screen`)}catch{}!e&&wa&&(await wa.release(),wa=null)}function to(){return{sections:F.sections,duration:F.duration,events:F.events,rests:F.rests,hidden_rests:F.hidden_rests,grid:F.grid??16,selected:z,detection:F.detection,meter:F.meter,bpm:F.bpm,bar_times:F.bar_times,bar_source:F.bar_source,first_numbered_bar:F.first_numbered_bar}}function Q(e,{manualSave:t=!1}={}){let n=$i,r=Ca.then(()=>{if($i===n)return e()});return Ca=r.catch(e=>{$i===n&&(t||(ea=e),F&&X()),Y(e)}),r}function $(e,t,n=F.grid??16,r={}){let i=to();return ro({...to(),events:e,selected:t,grid:n,...r},()=>{ca.push(i),ca.length>80&&ca.shift(),la=[]})}async function no(e,t){if(I===`pocket-study`&&t){await Ta.get(I);let t=await ce(e);I=t.id,Zi=b(t),await x(`settings`,`active`,I)}else Zi=b(await x(`scores`,I,{id:I,project:e},Zi))}async function ro(e,t){let{selected:n,...r}=e,i={...F,...r},a=i.duration!==F.duration||i.bar_times!==F.bar_times||i.bpm!==F.bpm||i.meter!==F.meter;await no(i,!!h()),ea=null,t(),F=i,z=n,Ua(),a&&(V=null,U=!1,W=null,R=Math.min(R,L.bars.length-1),yi()>F.duration&&Ai(F.duration));let o=K()??ja();if(a||o){let e=o&&!N()?Ma(o).bar:Ba();R=Math.floor(e/Oa())*Oa()}N()&&Za(yi()),X()}function io(e=!1){if(!B)return Q(()=>{let t=e?la:ca,n=e?ca:la,r=to();if(t.length)return ro(t.at(-1),()=>{n.push(r),t.pop()})})}function ao(e,t){let{bar:n,tick:r}=Ma(e),i=w(e,F),a=ta[n].filter(e=>{let n=e.hit??e.rest;return n.id!==t&&w(n,F)===i}),o=kt(a,L.bars[n].length,L.beat,L.q,L.full-L.bars[n].length,F.meter===`6/8`),s=o.find(e=>e.tick===r),c=a.reduce((e,t)=>t.tick>r?Math.min(t.tick,e):e,L.bars[n].length),l=o.some(e=>e.tick<r&&S(e.tick)+S(e.value)>S(r)&&(e.rest||e.hits.some(e=>e.written)));return{tick:r,value:s?.value??L.q,hits:s?.hits??[],rest:s?.rest,room:(S(c)-S(r))/12,blocked:l}}function oo(e){let t=e?ao(e):null;e?.implicit&&(t.value=e.written);let n=!!e?.voice,r=t?.value??(La()||L.q),i=n?r:e?e.written??t.hits.find(e=>e.written)?.written??0:La(),a=t?.room??L.full;for(let t of P(`figure-value`).options){if(t.value===`group`){t.disabled=!e?.instrument;continue}let r=Number(t.value);t.disabled=r===0?n:r>a}let o=P(`figure-value`);if(o.querySelector(`[data-extra]`)?.remove(),i&&!Ct.includes(i)){let t=new Option(n?Na(e):Et(i),i);t.dataset.extra=`true`,o.add(t)}P(`rest-info`).hidden=!n,n&&(P(`rest-duration`).textContent=Na(e,r)),P(`figure-value`).options[0].textContent=e&&!i?`Auto · `+Tt(r).label:`Auto`,P(`figure-value`).value=i,P(`shorter`).disabled=!Ct.includes(r/2),P(`longer`).disabled=!Ct.includes(r*2)||r*2>a,P(`touch-field`).hidden=!e?.instrument,P(`note-touch`).value=e?.touch??``,P(`convert-figure`).hidden=!e,P(`convert-figure`).textContent=n?`Trasforma in colpo`:t?.hits.length>1?`Accordo in pausa`:`Trasforma in pausa`,P(`write-rest`).setAttribute(`aria-pressed`,String(q)),P(`write-rest`).textContent=q?`Annulla inserimento pausa`:`Inserisci pausa`}function so(){let e=K();if(!e)return;Z();let t={4:`due quarti`,8:`un quarto`,16:`un ottavo`,32:`un sedicesimo`,64:`un trentaduesimo`};Oo(`Scrivi tre colpi in terzina`,[4,8,16,32,64].map(n=>({text:`Terzina di 1/`+n,detail:`3 colpi in `+t[n],icon:`music-2`,go:()=>Q(()=>$(Ut(F,e.id,n),e.id))})))}function co(e){let t=z;t?Q(()=>{let n=F.events.find(e=>e.id===t)??Aa(t);if(!n)return;let r=ao(n);if(e>r.room)throw Error(`Il valore supera il prossimo colpo, la pausa o la fine della battuta.`);if(n.voice)return!e||e===n.written?void 0:Pa(n,{written:e,measure:!1,snap_grid:n.snap_grid??F.grid??16});let i=new Set(r.hits.map(e=>e.id));return $(F.events.map(t=>i.has(t.id)?{...t,written:e||void 0,snap_grid:t.snap_grid??F.grid??16}:t),t)}):(q&&F.mode===`composition`?Ia=e:Fa=e,X())}function lo(e,t){if(t.blocked||t.rest)throw Error(`Qui c’è già una figura scritta. Accorciala o eliminala per inserire il colpo o la pausa.`);if(e.written>t.room)throw Error(`Scegli un valore più breve per lo spazio disponibile in questa voce.`)}function uo(e,t){return Q(async()=>{if(e>=F.duration)throw Error(`Scegli un punto prima della fine del brano.`);let n={id:crypto.randomUUID(),time:e,voice:w({instrument:t},F)},r=ao(n);if(r.hits.length)throw Error(`Seleziona il colpo e usa il comando per trasformarlo in pausa.`);n.snap_grid=F.grid??16,n.written=La()||(L.q<=r.room?L.q:r.value),lo(n,r),await $(F.events,n.id,F.grid,{rests:[...F.rests??[],n]}),q=!1,X()})}function fo(){let e=z,t=P(`instrument`).value;Q(()=>{let n=F.events.find(t=>t.id===e),r=Aa(e);if(n){if(n.time>=F.duration)throw Error(`Scegli un colpo prima della fine del brano.`);let{hits:t,value:r}=ao(n),i=new Set(t.map(e=>e.id)),a={id:e,time:n.time,voice:w(n,F),written:r,snap_grid:n.snap_grid??F.grid??16};return $(F.events.filter(e=>!i.has(e.id)),e,F.grid,{rests:[...F.rests??[],a]})}if(r){if(r.time>=F.duration)throw Error(`La pausa è oltre la fine del brano.`);let n={id:r.implicit?crypto.randomUUID():e,time:r.time,instrument:t,velocity:96,snap_grid:r.snap_grid??F.grid??16,written:r.measure&&!Ct.includes(r.written)?Math.min(L.beat,r.written):r.written},i=ao(n,e);if(lo(n,i),i.hits.some(e=>e.instrument===t))throw Error(`Questo colpo è già presente.`);return n.written=i.hits.find(e=>e.written)?.written??n.written,Ti(t).catch(Y),$([...F.events,n],n.id,F.grid,{rests:F.rests?.filter(t=>t.id!==e)})}})}function po(){if(B||!z)return;let e=z;return Q(()=>{if(F.events.some(t=>t.id===e))return $(F.events.filter(t=>t.id!==e),null);let t=Aa(e);if(t){let{voice:n,time:r,written:i}=t;if(r>=F.duration)throw Error(`La pausa è oltre la fine del brano.`);return $(F.events,null,F.grid,{rests:F.rests?.filter(t=>t.id!==e),hidden_rests:[...F.hidden_rests??[],{voice:n,time:r,written:i}]})}})}function mo(e,t,n){return Q(()=>{let r=F.events.find(t=>t.id===e.id);if(!r)return;let i=n??r.time;if(F.events.some(n=>n.id!==e.id&&n.instrument===t&&Math.abs(n.time-i)<5e-4)){X(),J(`Questo colpo è già presente.`);return}let a={...r,instrument:t,time:i,snap_grid:i===r.time?r.snap_grid:F.grid??16},o=ao(a,e.id);if(w(a,F)!==w(r,F)||i!==r.time){if(lo(a,o),o.hits.some(e=>e.instrument===t))throw Error(`Questo colpo è già presente sulla griglia.`);o.hits.length&&(a.written=o.hits[0].written)}return $(F.events.map(t=>t.id===e.id?a:t),e.id)})}function ho(e,t){let n=e.getBoundingClientRect(),r=350/n.width;return{x:(t.clientX-n.left)*r,y:(t.clientY-n.top)*r}}function go(e){e&&U&&(U=!1,W=null,X()),ga=e,e&&(q=!1,oo(K()??ja())),wo(),H=null,da=null,P(`first-bar`).setAttribute(`aria-pressed`,String(e)),P(`bar-placement`).hidden=!e,P(`bars`).classList.toggle(`placing`,e),P(`bars`).querySelector(`.start-preview`)?.remove()}function _o(e,t){let n=Number(e.dataset.bar),r=Math.max(33,Math.min(340,ho(e,t).x));return{x:r,t:L.seconds(n,(r-33)*L.bars[n].length/307)}}function vo(e,t){let n=P(`bars`).querySelector(`.start-preview`);if(!e){n?.remove();return}let{x:r,t:i}=_o(e,t);i>=F.duration?n?.remove():(n||(n=document.createElementNS(`http://www.w3.org/2000/svg`,`path`),n.setAttribute(`class`,`start-preview`),n.setAttribute(`d`,`M -4 16 H 4 L 0 21 Z M 0 21 V 115`)),n.parentNode!==e&&e.append(n),n.setAttribute(`transform`,`translate(`+r+` 0)`))}function yo(e){e>=F.duration?J(`Scegli un punto prima della fine del brano.`):(go(!1),Xa(e),Q(async()=>{await $(F.events,null,F.grid??16,Rt(F,e,{firstBar:!0})),J(`Battuta 1 impostata a `+e.toLocaleString(`it`,{maximumFractionDigits:2})+` s`)}))}function bo(e,t,n=0){let r=+e.dataset.bar,{x:i,y:a}=ho(e,t),o=L.bars[r],s=L.snapTick(o.length,(i-33)*o.length/307),c=L.seconds(r,s),l=(86-a-n)*2/8;return{bar:r,tick:s,t:c,key:Yi.filter(e=>e!==`unknown`).sort((e,t)=>Math.abs(C[e][1]-l)-Math.abs(C[t][1]-l))[0],x:i,y:a}}function xo(e,t,n){let r=bo(t,n,e.hatOffset??0),{hit:i}=e,a=e.svg===t&&Math.abs(n.clientX-e.x)<=9,o=Math.abs(n.clientY-e.y)>=e.pitchThreshold?r.key:i.instrument;o===`hi_hat_closed`&&i.instrument===`hi_hat_open`&&(o=`hi_hat_open`);let s=a?i.time:r.t;return{...L.at(s,!0),key:o,time:s}}function So(e,t,n){let r=bo(t,n),i=e.rest,a=Math.abs(n.clientY-e.y)>e.pitchThreshold,o=F.notation===`single`?`drums`:a?r.y<54?`cymbals`:`drums`:i.voice,s=i.measure?L.bars[r.bar].start:e.svg===t&&Math.abs(n.clientX-e.x)<=3?i.time:r.t;return{...L.at(s,!0,s===i.time?i.snap_grid:void 0),time:s,voice:o,rest:i,y:o===`cymbals`?46:70}}function Co(e,t,n){return Q(()=>{let r=Aa(e.id);if(!r||t===r.time&&n===r.voice)return;if(t<0||t>=F.duration)throw Error(`Scegli una posizione dentro il brano.`);let i={...r,time:t,voice:n,snap_grid:t===r.time?r.snap_grid:F.grid??16},a=ao(i,r.id);if(lo(i,a),a.hits.length)throw Error(`Questa posizione contiene già un colpo.`);return Pa(r,i)})}function wo(){P(`drag-label`).hidden=!0,P(`bars`).querySelector(`.drop-preview`)?.remove()}function To(e,t,n){let r=P(`drag-label`),i=n.rest?`Pausa · `+Na(n.rest):C[n.key][0];r.hidden=!1,r.textContent!==i&&(r.textContent=i);let a=r.offsetWidth/2+6;r.style.left=Math.max(a,Math.min(innerWidth-a,t.clientX))+`px`,r.style.top=(t.clientY>68?t.clientY-25:t.clientY+55)+`px`,P(`bars`).querySelector(`.drop-preview`)?.remove(),e.insertAdjacentHTML(`beforeend`,`<circle class="drop-preview" cx="${33+n.tick*307/L.bars[n.bar].length}" cy="${n.y??dn(n.key)}" r="7" fill="#73b896" stroke="#25543b" pointer-events="none"/>`)}P(`bars`).onclick=e=>{let t=e.target.closest(`[data-loop-bar]`);if(U&&t){let e=Number(t.dataset.loopBar);if(W===null){W=e,X(),P(`bars`).querySelector(`[data-loop-bar="`+e+`"]`)?.focus();return}V={a:Math.min(W,e),b:Math.max(W,e)},U=!1,W=null,Xa(L.bars[V.a].start),J(`Loop `+G(V.a)+`–`+G(V.b)+` pronto. Premi Riproduci.`),P(`play`).focus();return}let n=e.target.closest(`[data-copy-bar],[data-paste-bar]`);if(!n||B)return;let r=n.hasAttribute(`data-copy-bar`),i=Number(r?n.dataset.copyBar:n.dataset.pasteBar);Q(async()=>{if(!L.bars[i])return;if(r){qa=Gi(F,L,i),X(),J(`Battuta `+G(i)+` copiata. Scegli dove incollarla.`);return}if(!qa)return;let{events:e,...t}=Ki(F,L,i,qa);await $(e,null,F.grid,t),J(`Groove incollato nella battuta `+G(i))})},P(`bars`).onpointerdown=e=>{if(e.button!==0||H)return;let t=e.target.closest(`.staff`);if(!t)return;if(ga){H={id:e.pointerId},t.setPointerCapture(e.pointerId),vo(t,e);return}let n=bo(t,e),r=307*L.q/(2*L.bars[n.bar].length),i=e.target.closest(`[data-rest-target]`),a=ua.get(n.bar).filter(e=>Math.abs(e.x-n.x)<=r).map(e=>({...e,distance:Math.hypot((e.x-n.x)*.84,e.y-n.y)})).filter(e=>e.distance<10).sort((e,t)=>e.distance-t.distance),o=Math.max(2,3*t.getBoundingClientRect().width/350),s=e.target.closest(`[data-hat-target]`),c=s?ua.get(n.bar)[Number(s.dataset.hatTarget)]:i?ua.get(n.bar)[Number(i.dataset.restTarget)]:a[0];H={id:e.pointerId,svg:t,hatOffset:s?c.y-n.y:0,hit:c?.hit,rest:Ka&&c?.rest?.implicit?void 0:c?.rest,x:e.clientX,y:e.clientY,pitchThreshold:o,drag:!1},(H.hit||Ka)&&!B&&!q&&bi().catch(Y),t.setPointerCapture(e.pointerId)},P(`bars`).addEventListener(`touchstart`,e=>{e.touches.length===1&&(H?.hit||H?.rest)&&!B&&!q&&!ga&&e.cancelable&&e.preventDefault()},{passive:!1}),P(`bars`).onpointermove=e=>{if(ga){H&&H.id!==e.pointerId||vo(document.elementFromPoint(e.clientX,e.clientY)?.closest(`.staff`),e);return}if(H?.id!==e.pointerId||B||q||!H.hit&&!H.rest||((Math.hypot(e.clientX-H.x,e.clientY-H.y)>6||Math.abs(e.clientY-H.y)>=H.pitchThreshold)&&(H.drag=!0),!H.drag))return;let t=document.elementFromPoint(e.clientX,e.clientY)?.closest(`.staff`);if(!t){wo();return}if(H.rest){To(t,e,So(H,t,e));return}let n=xo(H,t,e);To(t,e,n),H.previewKey!==n.key&&(H.previewKey=n.key,Ti(n.key,H.hit.touch).catch(Y))},P(`bars`).onpointerleave=()=>{ga&&P(`bars`).querySelector(`.start-preview`)?.remove()},P(`bars`).onpointercancel=()=>{H=null,wo(),Ci(),X()},P(`bars`).onpointerup=e=>{if(H?.id!==e.pointerId)return;let t=H,{hit:n,rest:r,drag:i,x:a,y:o}=t;H=null,wo();let s=document.elementFromPoint(e.clientX,e.clientY)?.closest(`.staff`);if(ga){s?yo(_o(s,e).t):vo(null,e);return}if(!s||!i&&Math.hypot(e.clientX-a,e.clientY-o)>8){X();return}let c=bo(s,e);if(B){Xa(L.bars[c.bar].start);return}if(q){uo(c.t,c.key);return}if(i&&r){let n=So(t,s,e);Wa(!0),z=r.id,da=null,Co(r,n.time,n.voice);return}if(i&&n){da=null;let{time:r,key:i}=xo(t,s,e);Wa(!0),r<F.duration?(mo(n,i,r),i!==t.previewKey&&Ti(i,n.touch).catch(Y)):X();return}if(Ka&&r){Wa(!0),z=r.id,X();return}if(Ka&&n&&(t.hatOffset||dn(n.instrument)===dn(c.key))){Eo(n);return}if(Ka){let e=P(`compose-kit`).value,t=e===`staff`||e===`staff-open`?c.key===`hi_hat_closed`&&e===`staff-open`?`hi_hat_open`:c.key:e;c.t<F.duration&&Do(c.t,t);return}let l=performance.now(),u=da&&l-da.now<375&&Math.hypot(e.clientX-da.x,e.clientY-da.y)<16,d=u&&da.implicit,f=d||u&&da.bar===c.bar&&da.tick===c.tick&&da.key===c.key;if(d&&(c=da.location),da=f?null:{now:l,bar:c.bar,tick:c.tick,key:c.key,x:e.clientX,y:e.clientY,implicit:r?.implicit,location:c},r&&!d)Wa(!0),z=r.id,w({instrument:P(`instrument`).value},F)!==r.voice&&(P(`instrument`).value=r.voice===`drums`?`snare`:`hi_hat_closed`),X();else if(f&&(d||!n||dn(n.instrument)!==dn(c.key))&&c.t<F.duration){let e=c.key===`hi_hat_closed`&&P(`instrument`).value===`hi_hat_open`?`hi_hat_open`:c.key;Wa(!0),Do(c.t,e)}else n?Eo(n):(z=null,Xa(Math.min(F.duration,c.t),!1))};function Eo(e){Wa(!0),z=e.id,X(),Ti(e.instrument,e.touch).catch(Y)}function Do(e,t){let n={id:crypto.randomUUID(),time:e,instrument:t,velocity:96,snap_grid:F.grid??16};Q(()=>{let e=ao(n);if(e.hits.some(e=>e.instrument===t))Ti(t).catch(Y);else return n.written=e.hits.length?e.hits[0].written:Fa||(_t.includes(F.grid)?L.q:void 0),lo(n,e),Ti(t).catch(Y),$([...F.events,n],n.id)})}function Oo(e,t){P(`dialog-title`).textContent=e,P(`dialog-body`).replaceChildren();for(let e of t){let t=document.createElement(`button`);t.className=`choice`,t.innerHTML=E(e.icon)+O(e.text)+(e.detail?`<small>`+O(e.detail)+`</small>`:``),t.onclick=Ha(()=>(P(`dialog`).close(),e.go())),P(`dialog-body`).append(t)}P(`dialog`).open||P(`dialog`).showModal()}P(`snare-roll`).onclick=()=>{let e=K(),t=F;if(B||e?.instrument!==`snare`)return;Z(),go(!1),Oo(`Rullata in trentaduesimi`,[]);let n=P(`dialog-body`);n.innerHTML=`<p class="roll-help">Il rullante selezionato è il primo colpo. Otto trentaduesimi occupano un quarto.</p>
    <form class="roll-form"><label for="roll-count">Numero di colpi</label><input id="roll-count" type="number" inputmode="numeric" min="2" max="32" value="4" required><button type="submit">Scrivi rullata</button></form>
    <button id="roll-detect" class="choice" ${ma?``:`hidden`}>Rileva dalla batteria isolata</button>
    <p id="roll-status" class="roll-help" role="status"></p><button id="roll-apply" class="choice" hidden></button>`;let r=P(`roll-status`),i=P(`roll-detect`),a=P(`roll-apply`),s=()=>P(`dialog`).open&&r.isConnected,c=async(n,i)=>{try{await Q(async()=>{if(s()){if(t!==F)throw Error(`Lo spartito è cambiato. Seleziona di nuovo il primo colpo.`);await $(n(),e.id,32),P(`dialog`).close(),J(`Rullata di `+i+` colpi · Griglia 1/32`)}})}catch(e){s()&&(r.textContent=e.message)}};n.querySelector(`form`).onsubmit=n=>{n.preventDefault();let r=P(`roll-count`).valueAsNumber;c(()=>Hi(t,e.id,r),r)},i.onclick=async()=>{i.disabled=!0,r.textContent=`Ascolto il passaggio sulla traccia di batteria…`;try{let n=await v(`audio`,[I,`drums`]);if(!n)throw Error(`La batteria isolata non è disponibile su questo dispositivo.`);let{scanStemRoll:i}=await o(async()=>{let{scanStemRoll:e}=await import(`./scan-roll-DpTwv2mY.js`);return{scanStemRoll:e}},__vite__mapDeps([6,7,1])),l=await i(n,t,e.time);if(!s())return;if(!l.length)throw Error(`Nessuna sequenza regolare di trentaduesimi rilevata qui. Puoi indicare il numero di colpi.`);r.textContent=`Da `+l[0].time.toLocaleString(`it`,{maximumFractionDigits:3})+` a `+l.at(-1).time.toLocaleString(`it`,{maximumFractionDigits:3})+` s`,a.hidden=!1,a.textContent=`Applica `+l.length+` colpi rilevati`,a.onclick=()=>c(()=>Ui(t,l),l.length)}catch(e){s()&&(r.textContent=e.message,i.disabled=!1)}}};async function ko(e,t=!0){await Ca,go(!1),I!==e.id&&(_a=1,va=!1,ya=!1),U=!1,W=null,qa=null,Wa(!1),Pt(e.project),Z(),Ai(0),V=null,R=0,z=null,B=!1,Ka=e.project.mode===`composition`,Ia=0,P(`compose-kit`).value=`staff`,q=!1,Fa=0,ca=[],la=[],wa&&=(await wa.release(),null),$i++,ea=null,I=e.id,Zi=b(e),F=e.project,na=null,ra=``;let[n,r]=await Promise.all([re(`audio`,[I,`drums`]),re(`audio`,I)]);ma=n,r&&(ra=F.original_name||`Originale`),aa=ma,ia=ma||r,sa=!1,oa.reset(ia),Ua(),X(),await x(`settings`,`active`,I),t&&Qi.go(`studio`)}async function Ao(e,t=!1,n=!1){if(ia===e&&aa===t&&sa===n)return;let r=N()||ha;Z(),ia!==e&&oa.reset(e),ia=e,aa=t,sa=n,na=null,X(),r&&await Qa(!1)}async function jo(){let e=[{text:`Suoni dello spartito`,detail:ia?``:`Attivi`,icon:`drum`,go:()=>Ao(!1)}];ma&&e.push({text:`Batteria isolata`,detail:ia&&aa?`Attiva`:``,icon:`audio-lines`,go:()=>Ao(!0,!0)}),ra&&e.push({text:`Canzone originale`,detail:ra,icon:`music-2`,go:()=>Ao(!0)}),ra&&ma&&e.push({text:`Senza batteria`,detail:`Base per suonare`,icon:`music-2`,go:()=>Ao(!0,!1,!0)}),e.push({text:`Mixer`,detail:`Volume traccia e spartito`,icon:`sliders-horizontal`,go:()=>oa.open()}),ma&&ra||e.push({text:`Abbina una traccia audio`,icon:`headphones`,go:()=>P(`audio-file`).click()}),Oo(`Sorgente audio`,e)}var Mo={active:null},{create:No,compose:Po,importSong:Fo}=Li({analysisJob:Mo,openProject:ko,pause:Z,notify:J,fail:Y,action:Ha,dialog:Oo,renderHome:()=>Qi.render(),settled:()=>Ca,clearTrack:()=>{na=null}});e({state:()=>({project:F,map:L,live:B,session:$i,index:Ba()}),save:e=>Q(()=>$(F.events,z,F.grid??16,{sections:e})),jump:e=>Xa(L.bars[e].start)}),l(async()=>{let e=$i;if(await Ca,ea)throw ea;if(!F||e!==$i)throw Error(`Riapri l’esportazione dallo spartito desiderato.`);return{project:F,map:L,byBar:ta,title:P(`title`).textContent,artist:F.artist||(F.name.includes(` - `)?F.name.split(` - `)[0]:``),tempo:P(`bpm`).textContent,labels:L.bars.map((e,t)=>G(t))}});var Io=P(`save-score`);Io.onclick=async()=>{if(!Io.disabled&&F){Io.disabled=!0;try{await Q(async()=>{if(ea)throw ea;await no(F,!0),J(`Spartito salvato nel Repertorio su questo dispositivo.`)},{manualSave:!0})}catch{}finally{Io.disabled=!1}}},P(`import-pdf`).onclick=()=>{P(`create-sheet`).close(),P(`pdf-file`).click()},P(`pdf-file`).onchange=Ha(async e=>{let t=e.target.files[0];if(e.target.value=``,!t)return;Z();let n=await o(()=>import(`./pdf-viewer-CL3uKBd3.js`),[]),r=await n.importPdf(t);Qi.go(`repertorio`),await n.openPdf(r)}),P(`compose-new`).onclick=()=>{P(`create-sheet`).close(),Po()},P(`compose-kit`).innerHTML=`<option value="staff">Dal rigo</option><option value="staff-open">Dal rigo · HH aperto</option><optgroup label="Scrivi sempre questo strumento">`+Yi.filter(e=>e!==`unknown`).map(e=>`<option value="${e}">Fisso · ${C[e][0]}</option>`).join(``)+`</optgroup>`,P(`compose-kit`).onchange=()=>{let e=P(`compose-kit`).value;e!==`staff`&&Ti(e===`staff-open`?`hi_hat_open`:e).catch(Y)},P(`compose-pen`).onclick=()=>{Ka=q||!Ka,z=null,q=!1,X()},P(`extend-score`).onclick=()=>Q(async()=>{let e=F.duration,t=L.bars.at(-1);await $(F.events,null,F.grid,{duration:t.end+(t.end-t.start)}),Xa(e)});function Lo(e){return zr({user:e,pause:()=>{Z(),go(!1)},notify:J,active:()=>I,sourceLink:()=>F?.source_url,create:No,compose:Po,resume:Fo,forgetActive:()=>{I=null,F=null,na=null,$i++},libraryChange:async(e,t)=>{e===I&&(await Ca,t?(Z(),I=null,F=null,na=null,Qi.go(`repertorio`)):await ko(await v(`scores`,e),!1))},openDemo:async()=>{let e=await v(`scores`,`pocket-study`);e||=await x(`scores`,`pocket-study`,{id:`pocket-study`,project:Lt()}),await ko(e)},barInfo:()=>{let e=Ba(),t=L.bars[e];return{time:t.start,number:t.number,max:e+1}},numberBar:async e=>{await Ca;let t=yi(),n=e===null?L.firstComplete:Ht(F,t,e);if(await Q(()=>$(F.events,z,F.grid??16,{first_numbered_bar:n})),F.first_numbered_bar!==n)throw Error(`Impossibile salvare la numerazione.`);Xa(t),Qi.go(`studio`)},open:async e=>{if(await Ca,e.project.mode===`pdf`)return Z(),(await o(async()=>{let{openPdf:e}=await import(`./pdf-viewer-CL3uKBd3.js`);return{openPdf:e}},[])).openPdf(e);e.id===I&&!ea&&b(e)===Zi?Qi.go(`studio`):await ko(e)}})}P(`project-file`).onchange=Ha(async e=>{let t=e.target.files[0];if(e.target.value=``,!t)return;let n;try{n=JSON.parse(await t.text())}catch{throw Error(`Scegli un file progetto .drums.`)}Pt(n);let r={id:crypto.randomUUID(),project:n};await ko(await x(`scores`,r.id,r))}),P(`audio-file`).onchange=Ha(async e=>{let t=e.target.files[0];if(e.target.value=``,!t)return;let n=I,r=(Ta.get(n)??Promise.resolve()).catch(()=>{}).then(async()=>{let e=await Ei(t);await x(`audio`,n,t),I===n&&(Z(),na=e,ia=!0,aa=!1,sa=!1,oa.reset(!0),ra=t.name,X())});Ta.set(n,r);try{await r}finally{Ta.get(n)===r&&Ta.delete(n)}}),P(`source`).onclick=Ha(jo),P(`original-source`).onclick=Ha(()=>ra?Ao(!0):P(`audio-file`).click()),P(`drums-source`).onclick=Ha(()=>Ao(!0,!0)),P(`first-bar`).onclick=()=>{Z(),go(!ga)},P(`cancel-placement`).onclick=()=>{go(!1),P(`first-bar`).focus()},P(`use-playhead`).onclick=()=>yo(yi()),P(`pickup`).onclick=()=>{let e=K();e&&!B&&(Z(),go(!1),Q(async()=>{let t=F.events.find(t=>t.id===e.id);if(!t)return;let n=Bt(F,t.time);await $(F.events,t.id,F.grid??16,n),Xa(t.time);let r=L.bars[n.first_numbered_bar].start;J(`Colpo sul levare del 4 · Battuta 1 a `+r.toLocaleString(`it`,{maximumFractionDigits:2})+` s`)}))};async function Ro(){if(Mo.active)return;let e=I,t=new AbortController,n=P(`import-progress`);Mo.active=t,P(`cancel-import`).disabled=!1,P(`import-title`).textContent=`Battute del brano`,P(`import-detail`).textContent=`Analisi sul dispositivo`;let r=(e,t)=>{P(`import-phase`).textContent=e,P(`import-meter`).value=t};r(`Apertura della traccia originale`,0),n.showModal();try{if(await Ca,I!==e)return;let n=await v(`audio`,e);if(!n)throw Error(`Abbina la canzone originale dal menu delle sorgenti audio.`);let i=F,{analyzeBarLines:a}=await o(async()=>{let{analyzeBarLines:e}=await import(`./import-song--Ic1sy66.js`);return{analyzeBarLines:e}},[]),{bpm:s,meter:c,bar_times:l,duration:u}=i,d=await a(n,{events:[...i.events].sort((e,t)=>e.time-t.time),bpm:s,meter:c,bar_times:l,duration:u},t.signal,r);t.signal.throwIfAborted(),P(`cancel-import`).disabled=!0,await Q(async()=>{if(I!==e||F!==i)throw Error(`Lo spartito è cambiato durante l’analisi. Riapri Allinea battute per riprovare.`);await $(F.events,z,F.grid??16,Vt(F,d)),J(`Battute rilevate sul brano originale · `+d.bpm.toFixed(1)+` BPM`)})}catch(e){t.signal.aborted?J(`Analisi annullata.`):Y(e)}finally{Mo.active=null,n.close()}}async function zo(){let e=F,t=I,n=P(`dialog`);Z(),Oo(`Sensibilità dei colpi`,[]);let r=P(`dialog-body`);r.innerHTML=en(`score-sensitivity`)+`<p id="sensitivity-count" role="status"></p><button class="mint-button" id="apply-sensitivity">Applica allo spartito</button>`;let i=P(`score-sensitivity`),a=P(`sensitivity-count`),s=P(`apply-sensitivity`),c=e.detection,l=()=>t===I&&F===e&&n.open&&i.isConnected;function u(t,n=[],r=``){if(!c)return;let i=qt(e,t,c),o=i.events.length+` colpi sullo spartito`;if(n.length){let t=new Set(n),a=e=>e.filter(e=>t.has(e.instrument)).length;o+=` · `+r+` `+a(e.events)+` → `+a(i.events)}return a.textContent=o,i}let d=tn(`score-sensitivity`,u);if(d.load(c??{level:100},K()?.instrument),!c){d.disable(!0),s.disabled=!0,a.textContent=`Lettura della batteria già separata…`;try{let{rankSavedStem:n}=await o(async()=>{let{rankSavedStem:e}=await import(`./rank-saved-stem-CQ9NSBVX.js`);return{rankSavedStem:e}},[]),r=await v(`audio`,[t,`drums`]);if(!l())return;if(!r)throw Error(`Reimporta il brano per regolare la sensibilità.`);let i=await n(r,e);if(!l())return;c={level:100,minimum:i,excluded:[]},d.disable(!1),s.disabled=!1}catch(e){l()&&(a.textContent=e.message);return}}d.refresh(),s.onclick=Ha(async()=>{if(!l())return;let r=u(d.read());n.close(),await Q(()=>{if(t!==I||F!==e)throw Error(`Lo spartito è cambiato. Riapri la sensibilità.`);if(!(e.detection&&Gt(r.detection,e.detection)))return $(r.events,r.events.some(e=>e.id===z)?z:null,F.grid,{detection:r.detection})})})}P(`align-bars`).onclick=()=>{Z(),go(!1);let e=yi(),t=K(),n=e=>Q(()=>$(F.events,z,F.grid??16,Rt(F,e))),r=[];(F.detection||ma&&F.automatic.length)&&r.push({text:`Sensibilità di rilevamento`,icon:`sliders-horizontal`,detail:F.detection?F.detection.level+`% generale · regola per strumento`:`Regola i colpi dalla batteria isolata`,go:zo}),[`4/4`,`6/8`].includes(F.meter)&&ra&&r.push({text:`Rileva battute dall’originale`,detail:`Beat This! · ascolta la pulsazione di tutta la canzone`,icon:`audio-lines`,go:Ro}),t&&r.push({text:`Il colpo selezionato è sull’uno`,detail:C[t.instrument][0]+` · `+t.time.toFixed(2)+` s`,icon:`drum`,go:()=>n(t.time)}),e<F.duration&&r.push({text:`L’uno è al cursore`,detail:e.toFixed(2)+` s`,icon:`list-music`,go:()=>n(e)}),F.meter===`4/4`&&r.push({text:`Ricalcola dal ritmo`,detail:`Aggiorna BPM e battute dai colpi salvati`,icon:`list-music`,go:()=>Q(async()=>{let{estimateTiming:e}=await o(async()=>{let{estimateTiming:e}=await import(`./transcribe-B9egfNhk.js`);return{estimateTiming:e}},__vite__mapDeps([7,1])),t=e([...F.events].sort((e,t)=>e.time-t.time),F.duration);if(!t.bar_times)throw Error(`Colpi insufficienti. Indica l’uno sullo spartito.`);await $(F.events,z,F.grid??16,Vt(F,t)),J(`Battute ricalcolate · `+t.bpm.toFixed(1)+` BPM`)})}),Oo(`Allinea battute`,r)},P(`close`).onclick=()=>P(`dialog`).close(),P(`dialog`).onclick=e=>{if(e.target===P(`dialog`)){let t=e.target.getBoundingClientRect();(e.clientX<t.left||e.clientX>t.right||e.clientY<t.top||e.clientY>t.bottom)&&e.target.close()}},P(`study-tools`).onclick=()=>{P(`study-speed`).value=String(_a).replace(/^0\./,`.`),P(`study-click`).checked=va,P(`study-count`).checked=ya,P(`study-clear`).hidden=!V,V&&(P(`study-clear`).textContent=`Disattiva loop `+G(V.a)+`–`+G(V.b)),P(`study-dialog`).showModal()},P(`close-study`).onclick=()=>P(`study-dialog`).close(),P(`study-click`).onchange=P(`study-speed`).onchange=()=>{_a=Number(P(`study-speed`).value),va=P(`study-click`).checked,N()&&Za(yi()),X()},P(`study-count`).onchange=()=>{ya=P(`study-count`).checked,X()},P(`study-pick`).onclick=()=>{P(`study-dialog`).close(),Z(),go(!1),U=!0,W=null,X(),P(`bars`).querySelector(`[data-loop-bar]`)?.focus()},P(`study-cancel`).onclick=()=>{U=!1,W=null,X(),P(`study-tools`).focus()},P(`study-clear`).onclick=()=>{V=null,W=null,U=!1,N()&&Za(yi()),P(`study-dialog`).close(),X()},P(`play`).onclick=Ha(()=>Qa()),P(`rewind`).onclick=()=>Xa(L.bars[Ba()].start),P(`seek`).oninput=e=>Xa(+e.target.value),P(`loop`).onclick=()=>{U=!1,W=null,V=V===null?{a:Ba(),b:Ba()}:null,N()&&Za(yi()),X()},P(`studio`).onclick=Ha(()=>eo(!1)),P(`live`).onclick=Ha(()=>eo(!0)),P(`previous`).onclick=()=>Xa(L.bars[Math.max(0,R-Oa())].start),P(`next`).onclick=()=>Xa(L.bars[Math.min(L.bars.length-1,R+Oa())].start);function Bo(e){Q(()=>{if((F.grid??16)!==e)return $(F.events,z,e)})}function Vo(e){F.mode===`composition`&&e!==F.bpm?(Z(),Q(()=>{let t=F.bpm/e,n=e=>e?.map(e=>({...e,time:e.time*t}));return $(n(F.events),z,F.grid,{bpm:e,duration:F.duration*t,bar_times:F.bar_times?.map(e=>e*t),rests:n(F.rests),hidden_rests:n(F.hidden_rests)})})):e!==Number(F.bpm.toFixed(2))&&Q(()=>$(F.events,z,F.grid,Ft(F,e)))}P(`inline-grid`).onchange=e=>Bo(Number(e.target.value)),P(`grid`).onclick=()=>Oo(`Griglia spartito`,vt.map(e=>({text:yt(e)+(_t.includes(e)?` · Terzina`:``),icon:`settings-2`,detail:(F.grid??16)===e?`Attiva`:``,go:()=>Bo(e)}))),P(`inline-bpm`).onchange=e=>{let t=e.target;if(!t.value||!t.validity.valid){t.value=Number(F.bpm.toFixed(2)),J(`Scegli un tempo tra 10 e 500 BPM.`);return}let n=Number(t.valueAsNumber.toFixed(2));t.value=n,Vo(n)},P(`inline-bpm`).onkeydown=e=>{e.key===`Escape`&&(e.target.value=Number(F.bpm.toFixed(2))),(e.key===`Enter`||e.key===`Escape`)&&e.target.blur()},P(`tempo`).onclick=()=>{Z(),Oo(`Tempo dello spartito`,[]);let e=P(`dialog-body`);e.innerHTML=`<form class="tempo-form"><label for="tempo-input">Tempo (BPM)</label><input id="tempo-input" type="number" inputmode="decimal" min="10" max="500" step=".01" required><p>Il tempo ridisegna la griglia attorno alla battuta 1. I colpi restano sincronizzati con l’audio.</p><button type="submit">Applica tempo</button></form>`,F.mode===`composition`&&(e.querySelector(`p`).textContent=`Le note e le pause mantengono la loro posizione nella battuta.`);let t=P(`tempo-input`);t.value=Number(F.bpm.toFixed(2)),t.focus(),t.select(),e.firstElementChild.onsubmit=e=>{e.preventDefault();let n=t.valueAsNumber;P(`dialog`).close(),Vo(n)}};function Ho(e,t){if(e.measure){let n=L.bars[Ma(e).bar+t];return n?.length===L.full?n.start:null}return It(L,e.time,t,F.duration)}function Uo(e){let t=K()??ja();if(!t)return;let n=Ho(t,e);n!==null&&(t.instrument?mo(t,t.instrument,n):Co(t,n,t.voice))}P(`earlier`).onclick=()=>Uo(-1),P(`later`).onclick=()=>Uo(1),P(`undo`).onclick=()=>io(),P(`redo`).onclick=()=>io(!0),P(`remove`).onclick=po,P(`figure-value`).onchange=e=>{e.target.value===`group`?(X(),so()):co(Number(e.target.value))};function Wo(e){let t=K()??ja(),n=(t?t.voice?t.written:ao(t).value:La()||L.q)*e;Ct.includes(n)&&co(n)}P(`shorter`).onclick=()=>Wo(.5),P(`longer`).onclick=()=>Wo(2),P(`convert-figure`).onclick=fo,P(`compose-rest-value`).onchange=e=>co(Number(e.target.value)),P(`compose-rest`).onclick=P(`write-rest`).onclick=()=>{Z(),go(!1),q=!q,z=null,X()},P(`note-touch`).onchange=e=>{let t=z,n=e.target.value||void 0;Q(()=>{let e=F.events.find(e=>e.id===t);if(e&&n!==e.touch)return Ti(e.instrument,n).catch(Y),$(F.events.map(e=>e.id===t?{...e,touch:n}:e),t)})},P(`hat-articulation`).onclick=()=>{let e=K();if(!e||![`hi_hat_closed`,`hi_hat_open`].includes(e.instrument))return;let t=e.instrument===`hi_hat_open`?`hi_hat_closed`:`hi_hat_open`;mo(e,t),Ti(t,e.touch).catch(Y)},P(`instrument`).onchange=e=>{let t=K(),n=e.target.value;t&&(mo(t,n),Ti(n,t.touch).catch(Y))},document.onkeydown=e=>{document.querySelector(`dialog[open]`)||(U&&e.key===`Escape`?P(`study-cancel`).click():q&&e.key===`Escape`?(e.preventDefault(),q=!1,X()):ga&&e.key===`Escape`?(e.preventDefault(),go(!1),P(`first-bar`).focus()):!F||document.body.classList.contains(`section-open`)||P(`create-sheet`).open||[`INPUT`,`TEXTAREA`].includes(e.target.tagName)||P(`dialog`).open||P(`import-progress`).open||(!B&&(e.metaKey||e.ctrlKey)&&e.key.toLowerCase()===`z`?(e.preventDefault(),io(e.shiftKey)):e.target.tagName!==`SELECT`&&(e.code===`Space`&&e.target.tagName!==`BUTTON`&&(e.preventDefault(),Ha(Qa)()),!B&&z&&!e.metaKey&&!e.ctrlKey&&!e.altKey&&[`+`,`-`].includes(e.key)&&(e.preventDefault(),Wo(e.key===`+`?2:.5)),!B&&[`Backspace`,`Delete`].includes(e.key)&&(e.preventDefault(),po()))))};for(let e of[Xi,Ea,Da])e.onchange=()=>{if(!F)return;let e=K()??ja(),t=e&&!N()?Ma(e).bar:Ba();R=Math.floor(t/Oa())*Oa(),X()};document.addEventListener(`visibilitychange`,()=>{document.hidden&&F&&Z()});async function Go(){let e=await tr().catch(e=>(Y(e),null));m(e?.id??null),Qi=Lo(e),[`#studio`,`#numerazione`].includes(window.location.hash)&&window.history.replaceState(null,``,window.location.pathname+window.location.search),await Qi.render(),window.addEventListener(`score-conflict`,()=>J(`Due versioni modificate. Trovi la copia locale nel repertorio.`)),window.addEventListener(`remote-score`,async e=>{if(e.detail!==I||(await Ca,I!==e.detail))return;let t=await v(`scores`,I);if(!t||t.deleted)Z(),I=null,F=null,na=null,Qi.go(`repertorio`);else if(t&&b(t)!==Zi){if(N()){J(`Versione aggiornata disponibile nel repertorio.`);return}await ko(t,!1)}}),qn&&Mr()}Go().catch(Y);export{ue as _,On as a,qt as c,w as d,Tt as f,x as g,v as h,pr as i,C as l,kt as m,ri as n,Dn as o,S as p,mr as r,xn as s,Vi as t,T as u,o as v};