const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["assets/esm-CKdTX8rA.js","assets/rolldown-runtime-BWaJ3C7D.js","assets/scan-roll-Bf6bFzN7.js","assets/transcribe-B9egfNhk.js","assets/midi-import-B0euCMKK.js"])))=>i.map(i=>d[i]);
(function(){let e=document.createElement(`link`).relList;if(e&&e.supports&&e.supports(`modulepreload`))return;for(let e of document.querySelectorAll(`link[rel="modulepreload"]`))n(e);new MutationObserver(e=>{for(let t of e)if(t.type===`childList`)for(let e of t.addedNodes)e.tagName===`LINK`&&e.rel===`modulepreload`&&n(e)}).observe(document,{childList:!0,subtree:!0});function t(e){let t={};return e.integrity&&(t.integrity=e.integrity),e.referrerPolicy&&(t.referrerPolicy=e.referrerPolicy),t.credentials=e.crossOrigin===`use-credentials`?`include`:e.crossOrigin===`anonymous`?`omit`:`same-origin`,t}function n(e){if(e.ep)return;e.ep=!0;let n=t(e);fetch(e.href,n)}})();var e={name:`drumfolio-studio`,version:`0.1.0`,private:!0,type:`module`,scripts:{dev:`vite`,build:`vite build`,sync:`npm run build && cap sync`,test:`node --test tests/*.test.js`,"test:ui":`playwright test`,"test:services":`playwright test --config=playwright.services.config.js`},dependencies:{"@capacitor/android":`^8.6.2`,"@capacitor/app":`^8.1.2`,"@capacitor/browser":`^8.0.5`,"@capacitor/core":`^8.6.2`,"@capacitor/ios":`^8.6.2`,"@fontsource-variable/dm-sans":`^5.3.0`,"@fontsource/ibm-plex-mono":`^5.3.0`,"@revenuecat/purchases-capacitor":`^14.1.2`,"@supabase/supabase-js":`^2.119.2`,"@tonejs/midi":`^2.0.28`,"@vexflow-fonts/bravura":`^1.0.2`,"@wasm-audio-decoders/flac":`0.2.12`,"fft.js":`^4.0.4`,"lucide-static":`^1.79.0`,"onnxruntime-web":`^1.22.0`,"pdfjs-dist":`^6.5.438`},devDependencies:{"@capacitor/cli":`^8.6.2`,"@playwright/test":`^1.65.1`,vite:`^8.3.8`}};function t(e){return new Promise((t,n)=>{let r=indexedDB.open(e,1);r.onupgradeneeded=()=>{for(let e of[`scores`,`audio`,`settings`])r.result.createObjectStore(e)},r.onsuccess=()=>t(r.result),r.onerror=()=>n(r.error)})}var n=t(`drumfolio-studio`),r=n,i=null;function a(e){i=e,r=e?t(`drumfolio-studio-user-`+e):n}var o=()=>i;async function s(e,t,n,i=r){let a=await i;return new Promise((r,i)=>{let o=a.transaction(e,t),s=n(o.objectStore(e));o.oncomplete=()=>r(s.result),o.onerror=o.onabort=()=>i(o.error??Error(`Salvataggio interrotto.`))})}function c(e){return e?.bytes instanceof ArrayBuffer?new File([e.bytes],e.name,{type:e.type}):e}async function l(e){return{name:e.name,type:e.type,bytes:await e.arrayBuffer()}}async function u(e,t){let n=await s(e,`readonly`,e=>e.get(t));return e===`audio`?c(n):t===`pending-song`&&n?{...n,file:c(n.file)}:n}function d(e,t){return!i||e.id===`pocket-study`?e:{...e,revision:t?.revision??null,change:crypto.randomUUID()}}function f(e){i&&e?.id!==`pocket-study`&&window.dispatchEvent(new Event(`score-written`))}async function p(e,t){let n=await r;return new Promise((r,i)=>{let a=n.transaction(`scores`,`readwrite`),o=a.objectStore(`scores`),s=o.get(e),c,l;s.onsuccess=()=>{try{c=t(s.result),c&&o.put(c,e)}catch(e){l=e,a.abort()}},a.oncomplete=()=>r(c),a.onabort=a.onerror=()=>i(l??a.error??Error(`Salvataggio interrotto.`))})}var m=e=>e?.change??e?.revision??null;async function h(e,t,n,r){if(e===`scores`){let e=await p(t,e=>{if(r!==void 0&&m(e)!==r)throw Error(`Lo spartito è stato aggiornato. Riaprilo dal repertorio per continuare.`);return d(n,e)});return f(e),e}return e===`audio`&&(n=await l(n)),t===`pending-song`&&(n={...n,file:await l(n.file)}),s(e,`readwrite`,e=>e.put(n,t))}var g=(e,t)=>s(e,`readonly`,e=>e.count(t)).then(e=>e>0),_=()=>s(`scores`,`readonly`,e=>e.getAll());async function v(e,t){let n=r,i=(await s(`scores`,`readonly`,e=>e.getAll(),n)).filter(({project:e})=>e&&Math.abs(e.duration-t)<.02&&(Number.isInteger(e.first_numbered_bar)||[`aligned`,`manual`,`pickup`].includes(e.bar_source)));if(!i.length)return;let a=await s(`settings`,`readonly`,e=>e.get(`active`),n);i.sort((e,t)=>Number(t.id===a)-Number(e.id===a));let o,l;for(let{id:r,project:u}of i){let i=c(await s(`audio`,`readonly`,e=>e.get(r),n));if(!i||i.size!==e.size)continue;o??=new Uint8Array(await e.arrayBuffer());let d=new Uint8Array(await i.arrayBuffer());if(!o.every((e,t)=>e===d[t]))continue;let{bpm:f,meter:p,bar_times:m,bar_source:h,first_numbered_bar:g}=u,_={duration:t,bpm:f,meter:p,bar_times:m,bar_source:h,first_numbered_bar:g};if(r===a)return _;if(l&&JSON.stringify(l)!==JSON.stringify(_))return;l=_}return l}function ee(){return s(`settings`,`readwrite`,e=>e.delete(`pending-song`))}async function y(e,t,n,i=!1,a){let o=await r;return new Promise((r,s)=>{let c=o.transaction([`scores`,`audio`,`settings`],`readwrite`);c.oncomplete=()=>{f(e),r(e)},c.onabort=c.onerror=()=>s(c.error??Error(`Spazio insufficiente per salvare il brano.`));try{let r=c.objectStore(`scores`),o=c.objectStore(`audio`),s=c.objectStore(`settings`);r.add(e,e.id),t&&o.put(t,e.id),n&&o.put(n,[e.id,`drums`]),a&&s.put(a,[`pdf`,e.id]),!i&&!a&&(s.put(e.id,`active`),s.delete(`pending-song`))}catch(e){c.abort(),s(e)}})}function te(e,t){return y(d(e),null,null,!1,t)}async function ne(e,t,n){let[r,i]=await Promise.all([l(t),l(n)]);return y(d(e),r,i)}async function re(){if(!i)return[];let[e,t]=await Promise.all([s(`scores`,`readonly`,e=>e.getAll(),n),_()]),r=new Set(t.map(e=>e.id));return e.filter(e=>e.id!==`pocket-study`&&!r.has(e.id))}async function ie(e){if(!i)throw Error(`Accedi per associare uno spartito.`);let[t,r,a,o]=await Promise.all([s(`scores`,`readonly`,t=>t.get(e),n),s(`audio`,`readonly`,t=>t.get(e),n),s(`audio`,`readonly`,t=>t.get([e,`drums`]),n),s(`settings`,`readonly`,t=>t.get([`pdf`,e]),n)]);if(!t||e===`pocket-study`)throw Error(`Spartito ospite non disponibile.`);return y(d({id:e,project:t.project}),r,a,!0,o)}async function ae(e,t){let n=await r;return new Promise((r,i)=>{let a=n.transaction([`scores`,`audio`,`settings`],`readwrite`),o=a.objectStore(`settings`),s=a.objectStore(`scores`),c=a.objectStore(`audio`),l=s.get(e.id),u;l.onsuccess=()=>{let n=l.result;if(n?.revision!==e.revision){if(n?.change===e.revision)s.put({...n,revision:e.revision,change:null},e.id);else{if(n?.change){let t=crypto.randomUUID(),r=(n.project.score_title||n.project.name)+` (copia locale)`;if(s.add(d({id:t,project:{...n.project,name:r,score_title:r}}),t),n.project.mode===`pdf`){let n=o.get([`pdf`,e.id]);n.onsuccess=()=>{n.result&&o.put(n.result,[`pdf`,t])}}for(let n of[!1,!0]){let r=c.get(n?[e.id,`drums`]:e.id);r.onsuccess=()=>{r.result&&c.put(r.result,n?[t,`drums`]:t)}}u=`conflict`}else u=`updated`;t&&o.put(t,[`pdf`,e.id]),s.put({id:e.id,revision:e.revision,change:null,project:{...n?.project,...e.score,detection:e.score.detection,rests:e.score.rests,bar_times:e.score.bar_times,bar_source:e.score.bar_source,first_numbered_bar:e.score.first_numbered_bar}},e.id)}}},a.oncomplete=()=>r(u),a.onerror=a.onabort=()=>i(a.error??Error(`Salvataggio interrotto.`))})}var oe=`<!-- @license lucide-static v1.79.0 - ISC -->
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
`,se=`<!-- @license lucide-static v1.79.0 - ISC -->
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
`,ce=`<!-- @license lucide-static v1.79.0 - ISC -->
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
`,le=`<!-- @license lucide-static v1.79.0 - ISC -->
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
`,ue=`<!-- @license lucide-static v1.79.0 - ISC -->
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
`,de=`<!-- @license lucide-static v1.79.0 - ISC -->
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
`,fe=`<!-- @license lucide-static v1.79.0 - ISC -->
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
`,pe=`<!-- @license lucide-static v1.79.0 - ISC -->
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
`,me=`<!-- @license lucide-static v1.79.0 - ISC -->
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
`,he=`<!-- @license lucide-static v1.79.0 - ISC -->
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
`,ge=`<!-- @license lucide-static v1.79.0 - ISC -->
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
`,_e=`<!-- @license lucide-static v1.79.0 - ISC -->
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
`,ve=`<!-- @license lucide-static v1.79.0 - ISC -->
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
`,ye=`<!-- @license lucide-static v1.79.0 - ISC -->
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
`,be=`<!-- @license lucide-static v1.79.0 - ISC -->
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
`,xe=`<!-- @license lucide-static v1.79.0 - ISC -->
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
`,Se=`<!-- @license lucide-static v1.79.0 - ISC -->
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
`,Ce=`<!-- @license lucide-static v1.79.0 - ISC -->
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
`,we=`<!-- @license lucide-static v1.79.0 - ISC -->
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
`,Te=`<!-- @license lucide-static v1.79.0 - ISC -->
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
`,Ee=`<!-- @license lucide-static v1.79.0 - ISC -->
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
`,De=`<!-- @license lucide-static v1.79.0 - ISC -->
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
`,Oe=`<!-- @license lucide-static v1.79.0 - ISC -->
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
`,ke=`<!-- @license lucide-static v1.79.0 - ISC -->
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
`,Ae=`<!-- @license lucide-static v1.79.0 - ISC -->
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
`,je=`<!-- @license lucide-static v1.79.0 - ISC -->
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
`,Me=`<!-- @license lucide-static v1.79.0 - ISC -->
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
`,Ne=`<!-- @license lucide-static v1.79.0 - ISC -->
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
`,Pe=`<!-- @license lucide-static v1.79.0 - ISC -->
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
`,Fe=`<!-- @license lucide-static v1.79.0 - ISC -->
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
`,Ie=`<!-- @license lucide-static v1.79.0 - ISC -->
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
`,Le=`<!-- @license lucide-static v1.79.0 - ISC -->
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
`,Re=`<!-- @license lucide-static v1.79.0 - ISC -->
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
`,ze=`<!-- @license lucide-static v1.79.0 - ISC -->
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
`,Be=`<!-- @license lucide-static v1.79.0 - ISC -->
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
`,Ve=`<!-- @license lucide-static v1.79.0 - ISC -->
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
`,He=`<!-- @license lucide-static v1.79.0 - ISC -->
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
`,Ue=`<!-- @license lucide-static v1.79.0 - ISC -->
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
`,We=`<!-- @license lucide-static v1.79.0 - ISC -->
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
`,Ge=`<!-- @license lucide-static v1.79.0 - ISC -->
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
`,Ke=`<!-- @license lucide-static v1.79.0 - ISC -->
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
`,qe=`<!-- @license lucide-static v1.79.0 - ISC -->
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
`,Je=`<!-- @license lucide-static v1.79.0 - ISC -->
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
`,Ye=`<!-- @license lucide-static v1.79.0 - ISC -->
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
`,Xe=`<!-- @license lucide-static v1.79.0 - ISC -->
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
`,Ze=`<!-- @license lucide-static v1.79.0 - ISC -->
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
`,Qe=`<!-- @license lucide-static v1.79.0 - ISC -->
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
`,$e=`<!-- @license lucide-static v1.79.0 - ISC -->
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
`,et=`<!-- @license lucide-static v1.79.0 - ISC -->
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
`,tt=`<!-- @license lucide-static v1.79.0 - ISC -->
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
`,b=e=>Math.round(e*12),nt=e=>e/12,rt=[4,8,16,32,64],it=rt.map(e=>e*1.5),at=[...rt,...it],ot=e=>it.includes(e)?`1/`+e/1.5+` T`:`1/`+e,st=[32,16,8,4,2,1,.5],ct=new Map;function lt(e,t){let n=t===`dotted`?e*1.5:t===`triplet`?e*2/3:e;ct.set(b(n),{value:n,base:e,dotted:t===`dotted`,triplet:t===`triplet`,label:`1/`+32/e+(t===`dotted`?` puntato`:t===`triplet`?` in terzina`:``)})}for(let e of st)for(let t of[`plain`,`dotted`,`triplet`])lt(e,t);var ut=[...ct.values()].map(e=>e.value);for(let e of[.25,.125])lt(e,`triplet`);lt(.25,`plain`);var dt=e=>Number.isFinite(e)&&ct.get(b(e))?.value===e,ft=e=>ct.get(b(e));function pt(e){let t=b(e),n=t,r=384;for(;r;)[n,r]=[r,n%r];return t/n+`/`+384/n}var mt=st.map(b),ht=[...ct.keys()].sort((e,t)=>t-e);function gt(e,t,n,r=2,i=0,a=!1){let o=new Map,s=b(t),c=b(n),l=b(i),u=[];for(let t of e){let e=b(t.tick);o.has(e)||o.set(e,[]),o.get(e).push(t);let n=t.hit??t.rest,i=ft(n.written),a=n.snap_grid?32/n.snap_grid:r,s=i?.triplet?b(n.written):!n.written&&ft(a)?.triplet&&(e+l)%(3*b(a))!=0?b(a):0;if(s){let t=e-(e+l)%(3*s);u.some(e=>e.start===t&&e.cell===s)||u.push({start:t,end:t+3*s,cell:s})}}let d=[...o.keys(),s].sort((e,t)=>e-t),f=[],p=0;for(let e of d)for(;p<e;){let t=o.get(p)??[],n=t.filter(e=>e.hit).map(e=>e.hit),r=t.find(e=>e.rest)?.rest,i=n.find(e=>e.written)?.written??r?.written,s=e-p,d=b(i);if(!d||d>s){let e=u.find(e=>p>=e.start&&p<e.end&&(p-e.start)%e.cell===0);if(e&&e.cell<=s)d=e.cell;else{let e=u.reduce((e,t)=>t.start>p?Math.min(e,t.start-p):e,s),r=n.length?Math.min(e,c):e;if(a&&!t.length){let e=3*c,t=Math.min(r,e-(p+l)%e);d=t===e?e:mt.find(e=>e<=t)??ht.find(e=>e<=t)}else d=mt.find(e=>e<=r&&(i||(p+l)%e===0))??ht.find(e=>e<=r)}}f.push({tick:nt(p),value:nt(d),room:nt(s),hits:n,rest:r}),p+=d}return f}var x={kick:[`Cassa`,1],low_tom:[`Tom basso`,3],snare:[`Rullante`,5],mid_tom:[`Tom medio`,6],high_tom:[`Tom alto`,7],ride:[`Ride`,8],hi_hat_closed:[`Hi-hat chiuso`,9],hi_hat_open:[`Hi-hat aperto`,9],crash:[`Crash`,10],hi_hat_pedal:[`Hi-hat a pedale`,-1],unknown:[`Da assegnare`,14]},_t=e=>[`hi_hat_closed`,`hi_hat_open`,`crash`,`ride`,`unknown`].includes(e),S=(e,t)=>t?.notation===`single`?`drums`:e.instrument?_t(e.instrument)?`cymbals`:`drums`:e.voice,vt=e=>Number.isInteger(e)&&e>=0&&e<=100;function yt(e){let t=e?.overrides;return vt(e?.level)&&(t===void 0||typeof t==`object`&&!!t&&!Array.isArray(t)&&Object.entries(t).every(([e,t])=>Object.hasOwn(x,e)&&vt(t)))}var bt=e=>at.includes(e)||e===384;function xt(e){if(!e||e.mode===`pdf`||typeof e.name!=`string`||e.version!==1||!Number.isFinite(e.bpm)||e.bpm<10||e.bpm>500||!Number.isFinite(e.duration)||e.duration<=0||!/^(?:[1-9]|[12]\d|3[0-2])\/(?:2|4|8|16)$/.test(e.meter)||!at.includes(e.grid??16)||!Array.isArray(e.events)||!Array.isArray(e.automatic))throw Error(`Formato del progetto non valido.`);for(let t of[e.events,e.automatic]){let n=new Set;for(let r of t){if(!r||typeof r.id!=`string`||n.has(r.id)||!Object.hasOwn(x,r.instrument)||!Number.isFinite(r.time)||r.time<0||r.time>e.duration||!Number.isInteger(r.velocity)||r.velocity<1||r.velocity>127||r.written!==void 0&&!dt(r.written)||r.snap_grid!==void 0&&!bt(r.snap_grid)||r.ornament!==void 0&&r.ornament!==`flam`||r.tie_over!==void 0&&typeof r.tie_over!=`boolean`||r.touch!==void 0&&![`accent`,`ghost`].includes(r.touch))throw Error(`Il progetto contiene un colpo non valido.`);n.add(r.id)}}if(e.detection!==void 0){let t=e.detection;if(!yt(t)||!Array.isArray(t.minimum)||t.minimum.length!==e.automatic.length||!t.minimum.every(vt)||!Array.isArray(t.excluded)||!t.excluded.every(e=>typeof e==`string`))throw Error(`Impostazioni di sensibilità non valide.`)}if(e.rests!==void 0){if(!Array.isArray(e.rests))throw Error(`Elenco delle pause non valido.`);let t=new Set(e.events.map(e=>e.id));for(let n of e.rests){if(!n||typeof n.id!=`string`||t.has(n.id)||![`drums`,`cymbals`].includes(n.voice)||!Number.isFinite(n.time)||n.time<0||n.time>=e.duration||!dt(n.written)&&!(n.measure&&n.written===Number(e.meter.split(`/`)[0])*32/Number(e.meter.split(`/`)[1]))||n.snap_grid!==void 0&&!bt(n.snap_grid))throw Error(`Il progetto contiene una pausa non valida.`);t.add(n.id)}}if(e.hidden_rests!==void 0&&(!Array.isArray(e.hidden_rests)||e.hidden_rests.some(t=>!t||![`drums`,`cymbals`].includes(t.voice)||!Number.isFinite(t.time)||t.time<0||t.time>=e.duration||!Number.isFinite(t.written)||t.written<=0)))throw Error(`Indicazioni delle pause non valide.`);if(e.bar_times!==void 0&&(!Array.isArray(e.bar_times)||!e.bar_times.length||e.bar_times.some((t,n,r)=>!Number.isFinite(t)||t<0||t>=e.duration||n&&t<=r[n-1])))throw Error(`Mappa delle battute non valida.`)}function C(e){let[t,n]=e.meter.split(`/`).map(Number),r=32/n,i=t*r,a=32/(e.grid??16),o=e.bar_times??[0],s=i*60/(8*e.bpm),c=o.length>1?o[1]-o[0]:s,l=o.length>1?o.at(-1)-o.at(-2):s,u=Math.ceil(o[0]/c-1e-9),d=[],f=e=>d.push({start:e,length:i});for(let e=0;e<u;e++)f(Math.max(0,o[0]-(u-e)*c));for(o.forEach(f);d.at(-1).start+l<e.duration-1e-8;)f(d.at(-1).start+l);d.forEach((e,t)=>{e.end=d[t+1]?.start??e.start+l}),u&&(d[0].length=Math.max(1,Math.round(i*(d[0].end-d[0].start)/c)));let p=+(d[0].length<i),m=Number.isInteger(e.first_numbered_bar)&&e.first_numbered_bar>=0&&e.first_numbered_bar<d.length?e.first_numbered_bar:e.bar_source===`manual`?u:p;d.forEach((e,t)=>{e.number=t-m+1});function h(t,n,r=e.grid??16){let i=384/r,a=b(t),o=a%i,s=Math.max(0,a-i),c=n*12;return c<=o/2?0:nt(Math.max(0,Math.min(s,o+i*Math.round((c-o)/i))))}function g(t,n=!1,r=e.grid??16){let i=0,a=d.length;for(;i+1<a;){let e=i+a>>1;d[e].start<=t?i=e:a=e}let o=d[i],s=o.length*(t-o.start)/(o.end-o.start);if(!n)return{bar:i,tick:Math.max(0,Math.min(s,o.length))};let c=Math.max(0,o.length-32/r);return i+1<d.length&&s>=(c+o.length)/2?{bar:i+1,tick:0}:{bar:i,tick:h(o.length,s,r)}}return{bars:d,at:g,seconds:(e,t)=>d[e].start+(d[e].end-d[e].start)*t/d[e].length,snapTick:h,beat:r,q:a,full:i,firstComplete:p,notation:e.notation,autoBars:e.bar_source===`beat-this`}}function St(e,t){if(!Number.isFinite(t)||t<10||t>500)throw Error(`Scegli un tempo tra 10 e 500 BPM.`);let n=C(e),r=n.bars.find(e=>e.number===1)?.start??n.bars[n.firstComplete]?.start??0,i={bpm:t,bar_source:`aligned`};if(e.bar_times?.length||r>0){let a=n.bars.filter(e=>e.length===n.full||e.start===r).map(n=>r+(n.start-r)*e.bpm/t).filter(t=>t>=0&&t<e.duration);i.bar_times=a.length?a:[r]}return n.bars.some(e=>e.number===1)&&(i.first_numbered_bar=C({...e,...i}).at(r).bar),i}function Ct(e,t,n,r){let{bar:i,tick:a}=e.at(t),o=b(e.q),s=b(e.bars[i].length),c=s%o,l=(a*12-c)/o,u=c+o*(n>0?Math.floor(l+1e-8)+1:Math.ceil(l-1e-8)-1);if(u<0&&a>1e-8&&(u=0),u<0){if(!i)return null;u=Math.max(0,b(e.bars[--i].length)-o)}else if(u>=s){if(!e.bars[++i])return null;u=0}let d=e.seconds(i,u/12);return d<r?d:null}function wt(){let e=60/96,t=[];for(let n=0;n<12;n++){let r=(r,i,a)=>t.push({id:`pocket-`+t.length,time:(4*n+r)*e,instrument:i,velocity:a});for(let e=0;e<8;e++)r(e/2,n%4==0&&!e?`crash`:e===7&&n%3==2?`hi_hat_open`:`hi_hat_closed`,e%2?68:87);for(let e of n%2?[0,1.5,2.5]:[0,2,2.5])r(e,`kick`,104);r(1,`snare`,104),r(3,`snare`,106),n%4==3&&(r(3.5,`high_tom`,88),r(3.75,`low_tom`,96))}return{version:1,name:`Midnight Pocket`,artist:`Drumfolio Sessions`,bpm:96,meter:`4/4`,duration:48*e,grid:16,tracks:{},mode:`stem`,sections:{1:`Groove`,5:`Variazione`,9:`Ripresa`},events:t,automatic:structuredClone(t)}}function Tt(e,t,{firstBar:n=!1}={}){if(!Number.isFinite(t)||t<0||t>=e.duration)throw Error(`Scegli un punto prima della fine del brano.`);let r=C(e),i=r.bars.slice(r.firstComplete),a=i.length?i:r.bars;return Et(e,a,a.reduce((e,n)=>Math.abs(n.start-t)<Math.abs(e.start-t)?n:e),t,n)}function Et(e,t,n,r,i){let a=r-n.start,o={bar_times:t.map(e=>e===n?r:e.start+a).filter(t=>t>=0&&t<e.duration),bar_source:`aligned`};if(i||Number.isInteger(e.first_numbered_bar)||e.bar_source===`manual`){let t=C({...e,...o}),a=t.at(r).bar;o.first_numbered_bar=i?a:Math.max(0,Math.min(t.bars.length-1,a-n.number+1))}return o}function Dt(e,t){if(e.meter!==`4/4`||!Number.isFinite(t)||t<0||t>=e.duration)throw Error(`Seleziona un colpo in una battuta di 4/4.`);let{bars:n,firstComplete:r}=C(e),i=n.slice(r),a=i.map((e,t)=>t?e.start-i[t-1].start:e.end-e.start),o=e=>Math.abs(t-(i[e].start-a[e]/8)),s=i.reduce((e,t,n)=>o(n)<o(e)?n:e,0),c=a[s],l=t+c/8;if(l-c<0){let n=i[s+1],r=n?n.start-i[s].start:240/e.bpm;c=t+r/8+r<e.duration?r:240/e.bpm,l=t+c/8}if(l>=e.duration)throw Error(`Il brano finisce prima dell’uno successivo.`);return{...Et(e,i,i[s],l,!0),bar_source:`pickup`}}function Ot(e,t){if(!Number.isInteger(e.first_numbered_bar)&&e.bar_source!==`manual`)return t;let n=C(e).bars.find(e=>e.number===1)?.start;if(n===void 0)return t;let r={...e,...t,first_numbered_bar:void 0};if(e.bar_source===`pickup`)return{...t,...Tt(r,n,{firstBar:!0}),bar_source:`pickup`};let{bars:i,full:a}=C(r),o=i.reduce((e,t,r)=>Math.abs(t.start-n)<Math.abs(i[e].start-n)?r:e,0);if([`manual`,`aligned`,`beat-this-aligned`].includes(e.bar_source)){let e=i.map(e=>e.start);o>0&&i[0].length<a&&e.shift();let s=e.indexOf(i[o].start);e[s]=n;let c={...t,bar_times:e,bar_source:`beat-this-aligned`};return{...c,first_numbered_bar:C({...r,...c}).at(n).bar}}return{...t,first_numbered_bar:o}}function kt(e,t,n){let r=C(e).at(t).bar;if(!Number.isInteger(n)||n<1||n>r+1)throw Error(`Scegli un numero fra 1 e `+(r+1)+`.`);return r-n+1}function At(e,t,n){let r=e.events.find(e=>e.id===t);if(!r||![4,8,16,32,64].includes(n))throw Error(`Scegli un colpo e il valore della terzina.`);let i=C(e),a=e=>i.at(e.time,!0,e.snap_grid),{bar:o,tick:s}=a(r),c=b(s),l=384/(n*1.5),u=c+3*l;if(u>b(i.bars[o].length))throw Error(`La terzina supera la stanghetta. Scegli un valore più breve.`);let d=nt(l),f=new Map,p=[],m=new Map;for(let n of[...e.events,...e.rests??[]]){if(S(n,e)!==S(r,e))continue;let i=a(n),s=b(i.tick);if(!(i.bar!==o||s>=u)){if(s<c){if(n.written&&s+b(n.written)>c)throw Error(`Una figura scritta occupa l’inizio della terzina.`)}else{if(n.voice||(s-c)%l||n.id!==t&&n.written&&n.written!==d)throw Error(`La terzina incontra un’altra figura. Accorciala o scegli un altro punto.`);if(n.instrument===r.instrument){if(m.has(s))throw Error(`Ci sono due colpi sovrapposti in questa posizione.`);m.set(s,n)}}}}for(let t=0;t<3;t++){let n=c+t*l,a=m.get(n),s=i.seconds(o,nt(n));if(s>=e.duration)throw Error(`La terzina supera la fine del brano.`);a?f.set(a.id,{...a,written:d,snap_grid:a.snap_grid??e.grid??16}):p.push({id:crypto.randomUUID(),time:s,instrument:r.instrument,velocity:r.velocity,written:d,snap_grid:384})}return e.events.map(e=>f.get(e.id)??e).concat(p)}var jt=(e,t)=>e.overrides?.[t]??e.level;function Mt(e,t){if(e?.level!==t?.level)return!1;let n=e.overrides??{},r=t.overrides??{};return Object.keys(n).length===Object.keys(r).length&&Object.entries(n).every(([e,t])=>r[e]===t)}var Nt=[`time`,`instrument`,`velocity`,`written`,`touch`,`ornament`,`tie_over`,`snap_grid`];function Pt(e,t,n=e.detection){let r=typeof t==`number`?{level:t,overrides:n?.overrides}:t;if(!yt(r)||!n)throw Error(`Sensibilità non valida.`);let i=new Map(e.events.map(e=>[e.id,e])),a=new Set(n.excluded),o=new Map(i),s=[];for(let[t,c]of e.automatic.entries()){let e=jt(r,c.instrument),l=jt(n,c.instrument);if(e===l)continue;let u=n.minimum[t],d=i.get(c.id);d?(a.delete(c.id),u>e&&Nt.every(e=>d[e]===c[e])&&o.delete(d.id)):u<=l?a.add(c.id):u<=e&&!a.has(c.id)&&s.push(c)}let c=e=>e.instrument+`@`+Math.round(e.time*1e3),l=new Set([...o.values()].map(c));if(s.length){let t=C(e),n=new Map,r=new Set,i=e=>t.at(e.time,!0,e.snap_grid),a=(e,{bar:t,tick:n})=>e+`@`+t+`/`+n,u=new Map(e.automatic.map(e=>[e.id,e]));for(let e of o.values()){let t=u.get(e.id);t&&t.time===e.time&&t.instrument===e.instrument||r.add(a(e.instrument,i(e)))}for(let t of e.rests??[]){let{bar:r,tick:a}=i(t),o=S(t,e)+`@`+r;n.has(o)||n.set(o,[]),n.get(o).push([a,a+t.written])}for(let t of s){let s=i(t),u=n.get(S(t,e)+`@`+s.bar)??[];l.has(c(t))||r.has(a(t.instrument,s))||u.some(([e,t])=>s.tick>=e&&s.tick<t)||(o.set(t.id,{...t}),l.add(c(t)))}}return{events:[...o.values()].sort((e,t)=>e.time-t.time),detection:{minimum:n.minimum,level:r.level,...Object.keys(r.overrides??{}).length?{overrides:{...r.overrides}}:{},excluded:[...a]}}}var Ft=[`hi_hat_closed`,`hi_hat_open`,`hi_hat_pedal`],It=[...Ft,`ride`,`crash`],Lt={cymbals:It,hats:Ft},Rt={general:`Generale`,cymbals:`Piatti e hi-hat`,hats:`Tutti gli hi-hat`},zt=e=>Rt[e]??x[e][0],Bt=[`snare`,`kick`,`high_tom`,`mid_tom`,`low_tom`,...It,`unknown`];function Vt(e){let t=e=>`<option value="${e}">${zt(e)}</option>`;return`<fieldset class="sensitivity-control" id="${e}-panel">
    <legend>Sensibilità di rilevamento</legend>
    <div class="sensitivity-row"><label class="sr" for="${e}-scope">Strumento o gruppo</label>
      <select id="${e}-scope">${t(`general`)}<optgroup label="Gruppi">${t(`cymbals`)}${t(`hats`)}</optgroup>
      <optgroup label="Singoli strumenti">${Bt.map(t).join(``)}</optgroup></select>
      <output for="${e}" id="${e}-value">40%</output></div>
    <input type="range" min="0" max="100" step="1" id="${e}" value="40" aria-describedby="${e}-hint">
    <small id="${e}-hint"></small>
    <button type="button" class="sensitivity-reset" id="${e}-reset" hidden>Usa la sensibilità generale</button>
  </fieldset>`}function Ht(e,t=()=>{}){let n=t=>document.getElementById(e+t),r=n(``),i=n(`-scope`),a=n(`-reset`),o=n(`-panel`),s,c=()=>i.value===`general`?[]:Lt[i.value]??[i.value];function l(){let e=c(),t=e.map(e=>jt(s,e)),o=new Set(t).size>1,l=o?Math.round(t.reduce((e,t)=>e+t,0)/t.length):t[0]??s.level;r.value=String(l);let u=o?`Valori diversi`:l+`%`;n(`-value`).value=u,r.setAttribute(`aria-label`,`Sensibilità · `+zt(i.value)),r.setAttribute(`aria-valuetext`,u);let d=s.overrides,f=Object.keys(d).length>0;a.hidden=e.length?!e.some(e=>Object.hasOwn(d,e)):!f,a.textContent=e.length?`Usa la sensibilità generale`:`Riporta tutti gli strumenti al valore generale`;let p=`Abbassa per tenere i colpi più chiari. Scegli uno strumento per regolarlo da solo.`;!e.length&&f&&(p=`Il valore generale si applica agli strumenti senza una regolazione personalizzata.`),e.length>1?p=`Sposta il cursore per impostare lo stesso valore per `+e.map(e=>zt(e).toLowerCase()).join(`, `)+`.`:e.length&&(p=(a.hidden?`Segue il valore generale. `:``)+`Regola solo `+zt(i.value).toLowerCase()+`.`),n(`-hint`).textContent=p;for(let e of i.options)Object.hasOwn(x,e.value)&&(e.textContent=zt(e.value)+(Object.hasOwn(d,e.value)?` · `+d[e.value]+`%`:``))}function u(){l(),t(s,c(),zt(i.value))}return r.oninput=()=>{let e=Number(r.value),t=c();if(!t.length)s={...s,level:e};else{let n={...s.overrides};for(let r of t)n[r]=e;s={...s,overrides:n}}u()},i.onchange=u,a.onclick=()=>{let e={...s.overrides};for(let t of c().length?c():Object.keys(e))delete e[t];s={...s,overrides:e},u()},{load({level:e=40,overrides:t={}}={},n=`general`){s={level:e,overrides:{...t}},i.value=n,l()},refresh:u,read:()=>s,disable(e){o.disabled=e}}}var Ut=Object.assign({"/node_modules/lucide-static/icons/activity.svg":oe,"/node_modules/lucide-static/icons/arrow-left.svg":se,"/node_modules/lucide-static/icons/audio-lines.svg":ce,"/node_modules/lucide-static/icons/book-open.svg":le,"/node_modules/lucide-static/icons/check.svg":ue,"/node_modules/lucide-static/icons/chevron-down.svg":de,"/node_modules/lucide-static/icons/chevron-left.svg":fe,"/node_modules/lucide-static/icons/chevron-right.svg":pe,"/node_modules/lucide-static/icons/chevron-up.svg":me,"/node_modules/lucide-static/icons/chevrons-up-down.svg":he,"/node_modules/lucide-static/icons/circle-user-round.svg":ge,"/node_modules/lucide-static/icons/cloud-upload.svg":_e,"/node_modules/lucide-static/icons/crown.svg":ve,"/node_modules/lucide-static/icons/disc-3.svg":ye,"/node_modules/lucide-static/icons/download.svg":be,"/node_modules/lucide-static/icons/drum.svg":xe,"/node_modules/lucide-static/icons/ellipsis.svg":Se,"/node_modules/lucide-static/icons/external-link.svg":Ce,"/node_modules/lucide-static/icons/folder-open.svg":we,"/node_modules/lucide-static/icons/headphones.svg":Te,"/node_modules/lucide-static/icons/headset.svg":Ee,"/node_modules/lucide-static/icons/history.svg":De,"/node_modules/lucide-static/icons/house.svg":Oe,"/node_modules/lucide-static/icons/link-2.svg":ke,"/node_modules/lucide-static/icons/list-music.svg":Ae,"/node_modules/lucide-static/icons/lock-keyhole.svg":je,"/node_modules/lucide-static/icons/log-in.svg":Me,"/node_modules/lucide-static/icons/maximize-2.svg":Ne,"/node_modules/lucide-static/icons/mic.svg":Pe,"/node_modules/lucide-static/icons/music-2.svg":Fe,"/node_modules/lucide-static/icons/panel-left.svg":Ie,"/node_modules/lucide-static/icons/pause.svg":Le,"/node_modules/lucide-static/icons/pencil-line.svg":Re,"/node_modules/lucide-static/icons/pencil.svg":ze,"/node_modules/lucide-static/icons/play.svg":Be,"/node_modules/lucide-static/icons/plus.svg":Ve,"/node_modules/lucide-static/icons/radio.svg":He,"/node_modules/lucide-static/icons/redo-2.svg":Ue,"/node_modules/lucide-static/icons/repeat.svg":We,"/node_modules/lucide-static/icons/search.svg":Ge,"/node_modules/lucide-static/icons/settings-2.svg":Ke,"/node_modules/lucide-static/icons/shield.svg":qe,"/node_modules/lucide-static/icons/skip-back.svg":Je,"/node_modules/lucide-static/icons/sliders-horizontal.svg":Ye,"/node_modules/lucide-static/icons/ticket.svg":Xe,"/node_modules/lucide-static/icons/trash-2.svg":Ze,"/node_modules/lucide-static/icons/undo-2.svg":Qe,"/node_modules/lucide-static/icons/upload.svg":$e,"/node_modules/lucide-static/icons/volume-2.svg":et,"/node_modules/lucide-static/icons/x.svg":tt});function w(e){return Ut[`/node_modules/lucide-static/icons/`+e+`.svg`]??``}function T(e,t,n,r=``){return`<button id="${e}" class="icon-button ${r}" title="${t}" aria-label="${t}">${w(n)}</button>`}var Wt=e=>String(e).padStart(2,`0`),Gt=e=>Math.floor(e/60)+`:`+Wt(Math.floor(e%60)),E=e=>String(e??``).replace(/[&<>"']/g,e=>({"&":`&amp;`,"<":`&lt;`,">":`&gt;`,'"':`&quot;`,"'":`&#39;`})[e]);function Kt(){return`<header class="top"><div class="top-inner"><a class="wordmark" href="#repertorio" aria-label="Drumfolio · Home" title="Torna alla Home"><span class="brand-mark" aria-hidden="true"><i></i><i></i><i></i></span>drumfolio<span>.</span></a>
<div class="modes" hidden aria-label="Modalità"><button id="studio">${w(`sliders-horizontal`)}Studio</button><button id="live">${w(`radio`)}Live</button></div>
<button id="home-account" hidden></button><button id="upgrade" hidden>Drumfolio Plus</button><button id="library" class="icon-button" aria-label="Repertorio" hidden>${w(`folder-open`)}</button></div></header>
<main id="workspace" hidden>
<div class="song"><div class="cover" aria-hidden="true"><i></i><b>df.</b></div><div class="song-name"><span class="eyebrow" id="artist"></span><h1 id="title"></h1><div class="spec"><span id="bpm"></span><i></i><span id="meter"></span><i></i><span id="bar-total"></span></div></div></div>
<section class="score-panel" aria-label="Spartito"><div class="sheet-tools"><div class="sheet-label">${w(`book-open`)}<h2>Spartito</h2></div><button id="score-legend" aria-haspopup="dialog" aria-controls="notation-guide" title="Legenda dello spartito">${w(`list-music`)}<span>Legenda</span></button><div class="bar-tools"><button id="first-bar" aria-pressed="false" aria-controls="bar-placement">Inizio battute</button>${T(`align-bars`,`Allinea battute`,`ellipsis`)}</div><div class="sheet-nav">${T(`previous`,`Pagina precedente`,`chevron-left`)}<span id="page" class="mono"></span>${T(`next`,`Pagina successiva`,`chevron-right`)}</div></div>
<div id="composer-tools" hidden><button id="compose-pen" aria-pressed="true">Scrittura</button><select id="compose-kit" aria-label="Scrittura dal rigo o con strumento fisso"></select><button id="compose-rest" aria-pressed="false" title="Inserisci una pausa">Pausa</button><select id="compose-rest-value" hidden aria-label="Durata della pausa da inserire"></select><button id="extend-score">+ Battuta</button></div>
<div id="bar-placement" hidden><span role="status">Tocca il rigo dove vuoi l’uno della battuta 1.</span><button id="use-playhead">Usa cursore</button>${T(`cancel-placement`,`Annulla posizionamento`,`x`)}</div>
<div class="score-workbench">
<aside class="inspector editor" aria-label="Strumenti di modifica">
<div class="ins-head"><h3>${w(`sliders-horizontal`)}<span id="ins-title">Modifica</span></h3><button id="edit-toggle" aria-controls="note-details" aria-expanded="false">${w(`sliders-horizontal`)}<span>Modifica</span>${w(`chevron-up`)}</button>
<div class="edit-buttons">${T(`undo`,`Annulla`,`undo-2`)}${T(`redo`,`Ripristina`,`redo-2`)}${T(`remove`,`Elimina colpo`,`trash-2`)}</div></div>
<div class="timing-strip"><label class="timing-input" for="inline-bpm"><span>Tempo · ♩ BPM</span><input type="number" min="10" max="500" step="any" inputmode="decimal" id="inline-bpm" title="Tempo in semiminime al minuto"></label><label class="timing-input" for="inline-grid"><span>Griglia</span><select id="inline-grid"></select></label><button id="tempo" aria-label="Modifica tempo in BPM"><span>Tempo</span><strong id="tempo-text"></strong></button><button id="grid"><span>Griglia</span><strong id="grid-text"></strong></button></div>
<div id="note-details" class="notation-editor">
<div class="note-fields"><div class="ins-field"><label for="instrument">Strumento</label><select id="instrument"></select></div>
<div class="ins-field" id="rest-info" hidden><span>Durata della pausa</span><output id="rest-duration"></output></div><div class="ins-field" id="touch-field" hidden><label for="note-touch">Tocco</label><select id="note-touch"><option value="">Normale</option><option value="accent">Accento</option><option value="ghost">Ghost note</option></select></div>
<div class="ins-field"><label for="figure-value">Valore</label><div class="figure-control"><button id="shorter" aria-label="Dimezza il valore" title="Dimezza il valore">−</button><select id="figure-value"></select><button id="longer" aria-label="Raddoppia il valore" title="Raddoppia il valore">+</button></div></div>
<div id="move-field" class="ins-field" hidden><span id="position-title">Posizione</span><div class="step-control">${T(`earlier`,`Anticipa di un passo di griglia`,`chevron-left`)}<output id="note-beat"></output>${T(`later`,`Posticipa di un passo di griglia`,`chevron-right`)}</div></div></div>
<div class="note-actions"><button id="write-rest" aria-pressed="false">Inserisci pausa</button><button id="convert-figure" hidden></button><button id="snare-roll" hidden>Rullata 1/32</button><button id="pickup" hidden aria-label="Usa come levare del 4" title="La battuta 1 inizierà un ottavo dopo questo colpo">Levare del 4</button></div></div></aside>
<div class="paper"><div class="paper-heading"><div><div class="section-meta"><span class="section-rule"></span><span id="section-label"></span></div><h3 id="section-title"></h3></div><div id="paper-meter"></div></div><div id="bars"></div></div>
</div></section>
<div id="drag-label" role="status" hidden></div>
<div class="hint"><span class="hint-dot"></span><span id="hint"></span></div>
</main>
<footer class="transport" hidden><div class="transport-inner"><div class="track-row"><div class="source-switch" role="group" aria-label="Sorgente audio"><button id="original-source" aria-label="Canzone originale" hidden>Originale</button><button id="drums-source" aria-label="Batteria isolata" hidden>Batteria</button><button id="source" aria-label="Altre sorgenti audio">${w(`headphones`)}<span id="source-name">Spartito</span>${w(`chevron-down`)}</button></div><span class="mono"><span id="elapsed">0:00</span><em> / </em><span id="duration"></span></span></div>
<label class="seek"><span class="sr">Posizione nel brano</span><input type="range" id="seek" min="0" step=".01" value="0"></label>
<div class="transport-row"><div class="bar-now"><span class="eyebrow">Battuta</span><strong id="bar-now"></strong></div><div class="play-group">${T(`rewind`,`Torna a inizio battuta`,`skip-back`)}${T(`play`,`Riproduci`,`play`,`play`)}${T(`loop`,`Ripeti battuta`,`repeat`)}</div></div></div></footer>
<main id="section-screen"><p class="page-note" role="status">Apertura del repertorio…</p></main>
<nav id="app-nav" aria-label="Navigazione principale"><div class="nav-inner">
<button data-route="repertorio">${w(`book-open`)}<span>Repertorio</span></button>
<button data-route="supporto">${w(`headset`)}<span>Supporto</span></button>
<button id="new-action" aria-label="Nuova trascrizione"><span>${w(`plus`)}</span></button>
<button data-route="account">${w(`circle-user-round`)}<span>Account</span></button>
<button data-route="altro">${w(`ellipsis`)}<span>Altro</span></button>
</div></nav>
<dialog id="create-sheet" aria-labelledby="create-title"><div class="grip"></div><div class="dialog-head"><h2 id="create-title">Nuova trascrizione</h2>${T(`close-create`,`Chiudi`,`x`)}</div>
<button type="button" class="compose-shortcut" id="compose-new">${w(`pencil-line`)}Scrivi uno spartito vuoto</button>
<button type="button" class="compose-shortcut" id="import-pdf">${w(`book-open`)}Importa spartito PDF</button>
<label class="separation-choice" for="separation-mode">Separazione batteria<select id="separation-mode"><option value="fast">Rapida</option><option value="detailed">Approfondita · più lenta</option></select></label>
${Vt(`import-sensitivity`)}
<button class="file-tile" id="pick-song">${w(`cloud-upload`)}<strong>Scegli un file</strong><small>MP3, WAV, M4A, FLAC, MP4 o MIDI</small></button>
<form id="link-form"><label for="import-url">Importa da un link</label><div class="field-action"><input required type="url" id="import-url" inputmode="url" placeholder="https://…" autocomplete="off"><button aria-label="Apri link" type="submit">${w(`chevron-right`)}</button></div><small>Link audio, YouTube, Instagram o TikTok</small></form>
<button id="record-audio" class="record-row">${w(`mic`)}<span>Registra al microfono</span></button><p id="create-status" role="status"></p>
</dialog>
<dialog id="notation-guide" aria-labelledby="guide-title"><div class="dialog-head"><h2 id="guide-title">Legenda dello spartito</h2>${T(`close-guide`,`Chiudi legenda`,`x`)}</div><div id="guide-switch" role="group" aria-label="Sezione della legenda"><button data-guide="drums">Tamburi</button><button data-guide="cymbals">Piatti</button><button data-guide="signs">Figure e segni</button></div><div id="guide-keys"></div></dialog>
<dialog id="dialog" aria-labelledby="dialog-title"><div class="dialog-head"><h2 id="dialog-title"></h2>${T(`close`,`Chiudi`,`x`)}</div><div id="dialog-body"></div></dialog>
<dialog id="import-progress" aria-labelledby="import-title"><div class="import-symbol">${w(`audio-lines`)}</div>
<span class="eyebrow">Importa brano</span><h2 id="import-title"></h2>
<p id="import-phase" role="status"></p><progress id="import-meter" aria-labelledby="import-phase" max="1" value="0"></progress>
<p id="import-message" aria-live="off" hidden></p>
<div class="import-foot"><span id="import-detail">Analisi sul dispositivo</span><button id="cancel-import">Annulla</button></div></dialog>
<dialog id="pdf-viewer" aria-labelledby="pdf-title">
<header class="pdf-controls"><h2 id="pdf-title"></h2>${T(`pdf-close`,`Chiudi spartito PDF`,`x`)}</header>
<div id="pdf-paper" aria-label="Spartito PDF"></div>
<footer class="pdf-controls">${T(`pdf-prev`,`Pagina PDF precedente`,`chevron-left`)}<output id="pdf-position" aria-live="polite"></output>${T(`pdf-next`,`Pagina PDF successiva`,`chevron-right`)}</footer>
</dialog><input type="file" id="pdf-file" accept=".pdf,application/pdf" hidden>
<input type="file" id="song-file" accept="audio/mpeg,.mp3" hidden>
<div id="notice" role="status" aria-live="polite"></div>
<input type="file" id="project-file" accept="*/*" hidden><input type="file" id="audio-file" accept="audio/*,.mp3,.wav,.m4a" hidden>`}var qt=e=>86-x[e][1]*8/2,D=(e,t,n,r,i=1)=>`<line x1="${e}" y1="${t}" x2="${n}" y2="${r}" stroke="currentColor" stroke-width="${i}"/>`,O=(e,t,n,r=32)=>`<text class="musicglyph" x="${e}" y="${t}" font-size="${r}">&#x${n};</text>`,Jt=[[1.13,.04,.54],[1.13,.57,.01],[1.08,1.5,1.5],[.99,.7,1.01],[1.28,.72,2],[1.46,1.71,2],[1.7,1.72,3.02],[1.94,2.76,3],[2.17,2.79,4]],Yt=e=>(58595+Math.log2(32/e)).toString(16).toUpperCase(),Xt=[`E0A9`,`E0A8`,`E0A7`],Zt={hi_hat_pedal:Xt,hi_hat_closed:Xt,hi_hat_open:[`E0B3`,`E0B2`,`E0B1`],crash:[`E0BE`,`E0BC`,`E0BB`],ride:[`E0DB`,`E0D9`,`E0D8`],unknown:Xt},Qt=[`E0A4`,`E0A3`,`E0A2`],$t={hi_hat_pedal:`Croce nello spazio sotto il rigo`,kick:`Primo spazio dal basso`,low_tom:`Secondo spazio dal basso`,snare:`Terzo spazio dal basso`,mid_tom:`Quarta linea dal basso`,high_tom:`Quarto spazio dal basso`,ride:`Rombo sulla linea superiore`,hi_hat_closed:`Croce sopra il rigo`,hi_hat_open:`Croce cerchiata sopra il rigo`,crash:`Triangolo con taglio addizionale`,unknown:`Croce arancione da assegnare`},en=e=>e===`hi_hat_closed`?54:e===`ride`?50:qt(e);function tn(e,t,n,r=!1){let i=r?en(e):qt(e),a=n===32?2:+(n===16),o=(Zt[e]??Qt)[a];r&&((e===`crash`||e===`hi_hat_open`)&&(o=Xt[a]),e===`ride`&&(o=`E0D9`));let s=e===`crash`?D(t-7,i,t+7,i,.75):``;return(r&&e===`hi_hat_open`?`<circle cx="${t}" cy="${i-24}" r="2.3" fill="white" stroke="currentColor" stroke-width=".6"/>`:``)+s+`<g class="${e===`unknown`?`uncertain`:``}">`+O(t-4.4,i,o)+`</g>`}function nn(e){let t=(e,t,n,r)=>`<li class="legend-row"><svg viewBox="${r}" aria-hidden="true">${n}</svg><div><b>${e}</b><small>${t}</small></div></li>`,n=Array.from({length:5},(e,t)=>D(2,86-t*8,70,86-t*8,.65)).join(``),r=e=>t(x[e][0],$t[e],n+tn(e,36,8),`0 23 72 75`),i=[[`drums`,`Tamburi`,[`kick`,`low_tom`,`snare`,`mid_tom`,`high_tom`].map(r)],[`cymbals`,`Piatti e altri segni`,[`hi_hat_pedal`,`hi_hat_closed`,`hi_hat_open`,`crash`,`ride`,`unknown`].map(r)],[`signs`,`Figure e segni`,[...[[`Ottavo · 1/8`,`Un tratto di unione o una bandierina`,`E1D7`],[`Sedicesimo · 1/16`,`Due tratti di unione o due bandierine`,`E1D9`],[`Trentaduesimo · 1/32`,`Tre tratti di unione o tre bandierine`,`E1DB`],[`Sessantaquattresimo · 1/64`,`Quattro tratti di unione o quattro bandierine`,`E1DD`],[`Punto di valore`,`Prolunga la figura della metà`,`E1E7`],[`Pausa di quarto`,`Un quarto di silenzio`,`E4E5`],[`Accento`,`Colpo marcato`,`E4A0`]].map(([e,n,r])=>t(e,n,O(18,33,r,26),`0 0 48 55`)),t(`Terzina`,`Tre figure nel tempo di due`,D(5,24,15,24)+D(30,24,41,24)+`<text x="18" y="28">3</text>`,`0 0 48 55`),t(`Ghost note`,`Colpo leggero, indicato tra parentesi`,O(12,33,`E0F5`,26)+O(18,33,`E0A4`,26)+O(27,33,`E0F6`,26),`0 0 48 55`)]]];return(e===`signs`?``:`<p class="key-intro">Conta le linee e gli spazi dal basso verso l’alto.</p>`)+`<div class="key-groups${e?` single`:``}">`+i.filter(([t])=>!e||t===e).map(([,t,n])=>`<section>${e?``:`<h3>`+t+`</h3>`}<ul>${n.join(``)}</ul></section>`).join(``)+`</div>`}function rn(e,t){for(let n=0;n+1<e.length;n++){let r=e[n].find(e=>e.hit?.tie_over&&e.tick===t.bars[n].length-4);r&&!e[n+1].some(e=>!e.tick)&&e[n+1].push({tick:0,hit:{...r.hit,written:void 0,tie_over:!1,continuation:!0}})}}function an(e,t,n,r,i,a=[],o=null){let s=o?.width??350,c=o?.left??33,l=o?s-c-12:307,u=t.bars[e],d=u.length,f=e=>c+e*l/d,p=``,m=``,h=``,g=``;for(let e=0;e<5;e++)p+=D(2,86-e*8,s-2,86-e*8,.72);p+=D(2,54,2,86)+D(s-2,54,s-2,86),o?.clef!==!1&&(p+=O(4,70,`E069`,26));let _=[[],[]],v=[];for(let e of n)_[Number(S(e.hit??e.rest,t)===`cymbals`)].push(e);let ee=_.filter(e=>e.length).length,y=Number(i.split(`/`)[0])*t.beat,te=t.beat*(i===`6/8`?3:1),ne=e=>Math.floor((y-d+e)/te),re=ee===0&&d===y,ie=e===0&&t.autoBars&&u.number<=0&&d<y&&ee===0;ie&&(p+=`<text x="`+f(d/2)+`" y="37" text-anchor="middle" class="beat">Prima dell’uno · `+(u.end-u.start).toLocaleString(`it`,{maximumFractionDigits:2})+` s</text>`);function ae(n,o,s,c,l=!1){let u=t.seconds(e,n.tick),d=n.rest??{id:`gap-`+e+`-`+c+`-`+b(n.tick),time:u,voice:c,written:n.value,snap_grid:384,implicit:!0,measure:l};if(d.implicit&&a.some(e=>e.voice===c&&Math.abs(e.time-u)<1e-6&&e.written===n.value))return;let f=ft(n.value),m=l?`di battuta · `+i:f.label,h=v.length;v.push({x:o,y:s,rest:d,value:n.value,room:n.room}),p+=`<g class="rest-mark" data-rest-target="`+h+`" aria-label="Pausa `+m+`"><title>Pausa `+m+`</title>`,d.id===r&&(p+=`<circle cx="`+o+`" cy="`+s+`" r="8.3" class="focus-note"/>`);let g=l?32:f.base,_=o-(l?4:2),[ee,y,te]=Jt[Math.log2(32/g)],ne=7*ee+(f?.dotted?6:0);p+=`<rect class="rest-hit" x="`+(_-3)+`" y="`+(s-7*y-3)+`" width="`+(ne+6)+`" height="`+(7*(y+te)+6)+`" fill="transparent"/>`,p+=O(_,s,Yt(g),28),!l&&f.dotted&&(p+=O(o+8,s,`E1E7`,20)),p+=`</g>`}re&&ae({tick:0,value:d,room:d},f(d/2),62,`drums`,!0);for(let e=0;e<2&&!re&&!ie;e++){if(!_[e].length&&(ee||e))continue;let n=t.notation===`single`||e===1,a=n?1:-1,c=gt(_[e],d,t.beat,t.q,y-d,i===`6/8`),l=ee<2||_[e].some(e=>e.rest||e.hit?.written),u=ee<2?70:n?46:94;for(let t of c){let i=f(t.tick);if(t.rest||!t.hits.length){let n=t.rest?.measure&&t.value===y;if(l&&ae(t,n?f(d/2):i,n?62:u,e?`cymbals`:`drums`,n),!t.hits.length)continue}let{base:a,dotted:c}=ft(t.value),p=o?.traditional?en:qt,m=t.hits.map(e=>p(e.instrument));t.stemX=i+(n?4.3:-4.2),t.top=n?Math.min(...m)-23:Math.max(...m)+22,t.start=n?Math.max(...m):Math.min(...m),t.flags=Math.max(0,Math.log2(8/a));for(let e of t.hits){let n=p(e.instrument);if(v.push({x:i,y:n,hit:e,value:t.value,room:t.room}),e.id===r&&(h+=`<circle cx="${i}" cy="${n}" r="8.3" class="focus-note"/>`),h+=tn(e.instrument,i,a,o?.traditional),e.ornament===`flam`){let e=i-9;h+=O(e-2,n+2,`E0A4`,17)+D(e+2,n+2,e+2,n-10,.8)+O(e+2,n-10,`E240`,13)+D(e-1,n-4,e+5,n-8,.8)}if(e.continuation||e.tie_over&&t.tick===d-4){let t=e.continuation?4:i+3,r=e.continuation?i-3:s-3;h+=`<path d="M `+t+` `+(n+2)+` Q `+(t+r)/2+` `+(n+10)+` `+r+` `+(n+2)+`" fill="none" stroke="currentColor" stroke-width="1.3"/>`}c&&(h+=O(i+(e.touch===`ghost`?12:7),n,`E1E7`,20)),e.touch===`ghost`&&(h+=O(i-9,n,`E0F5`,26)+O(i+6,n,`E0F6`,26))}t.hits.some(e=>e.touch===`accent`)&&(h+=O(i-4,n?t.top-4:t.top+8,`E4A0`,22))}for(let e=0;e<c.length;){let t=c[e];if(!ft(t.value)?.triplet){e++;continue}let r=e+1;for(;r<c.length&&r<e+3&&c[r].value===t.value;)r++;if(c.slice(e,r).some(e=>e.hits.length||l)){let e=f(t.tick)-2,i=f(c[r-1].tick)+5,a=(e+i)/2,o=n?16:115,s=n?3:-3;i-e>14&&(p+=D(e,o+s,e,o)+D(e,o,a-4,o)+D(a+4,o,i,o)+D(i,o,i,o+s)),p+=`<text class="tuplet" x="`+a+`" y="`+(o+3)+`" text-anchor="middle" font-size="9" font-style="italic">3</text>`}e=r}for(let e=0;e<c.length;){let t=c[e];if(!t.hits.length||t.value>=32){e++;continue}let r=e;for(;t.flags&&r+1<c.length&&c[r+1].flags&&ne(c[r+1].tick)===ne(t.tick);)r++;let i=c.slice(e,r+1),o=(n?Math.min:Math.max)(...i.map(e=>e.top));for(let e=0;e<i.length;e++){let t=i[e];if(m+=D(t.stemX,t.start,t.stemX,o,1.1),i.length===1&&t.flags)m+=O(t.stemX,o,(57920+2*(t.flags-1)+ +!n).toString(16),28);else for(let n=0;n<t.flags;n++){let r=o+a*n*3.8;i[e+1]?.flags>n?m+=D(t.stemX,r,i[e+1].stemX,r,2.8):i[e-1]?.flags>n||(m+=D(t.stemX,r,t.stemX+(e?-5:5),r,2.8))}}e=r+1}}for(let e=0;!ie&&e<d;e++){let n=e+y-d;n%t.beat===0&&(g+=`<text x="${f(e)}" y="129" class="beat">${1+n/t.beat}</text>`)}return{targets:v,html:`<svg class="staff" data-bar="${e}" viewBox="0 0 ${s} 139" role="img" aria-label="${u.number>0?`Battuta `+u.number:d<y?`Anacrusi`:`Intro`}${re?`, pausa di battuta`:``}">${p}${m}${h}${g}<g class="cursor" visibility="hidden"><line y1="20" y2="114"/><circle cy="20" r="2.8"/></g></svg>`}}var on;(function(e){e.Unimplemented=`UNIMPLEMENTED`,e.Unavailable=`UNAVAILABLE`})(on||={});var sn=class extends Error{constructor(e,t,n){super(e),this.message=e,this.code=t,this.data=n}},cn=e=>e?.androidBridge?`android`:e?.webkit?.messageHandlers?.bridge?`ios`:`web`,ln=e=>{let t=e.CapacitorCustomPlatform||null,n=e.Capacitor||{},r=n.Plugins=n.Plugins||{},i=()=>t===null?cn(e):t.name,a=()=>i()!==`web`,o=e=>!!(l.get(e)?.platforms.has(i())||s(e)),s=e=>n.PluginHeaders?.find(t=>t.name===e),c=t=>e.console.error(t),l=new Map;return n.convertFileSrc||=e=>e,n.getPlatform=i,n.handleError=c,n.isNativePlatform=a,n.isPluginAvailable=o,n.registerPlugin=(e,a={})=>{let o=l.get(e);if(o)return console.warn(`Capacitor plugin "${e}" already registered. Cannot register plugins twice.`),o.proxy;let c=i(),u=s(e),d,f=async()=>(!d&&c in a?d=d=typeof a[c]==`function`?await a[c]():a[c]:t!==null&&!d&&`web`in a&&(d=d=typeof a.web==`function`?await a.web():a.web),d),p=(t,r)=>{if(u){let i=u?.methods.find(e=>r===e.name);if(i)return i.rtype===`promise`?t=>n.nativePromise(e,r.toString(),t):(t,i)=>n.nativeCallback(e,r.toString(),t,i);if(t)return t[r]?.bind(t)}else if(t)return t[r]?.bind(t);else throw new sn(`"${e}" plugin is not implemented on ${c}`,on.Unimplemented)},m=t=>{let n,r=(...r)=>{let i=f().then(i=>{let a=p(i,t);if(a){let e=a(...r);return n=e?.remove,e}throw new sn(`"${e}.${t}()" is not implemented on ${c}`,on.Unimplemented)});return t===`addListener`&&(i.remove=async()=>n()),i};return r.toString=()=>`${t.toString()}() { [capacitor code] }`,Object.defineProperty(r,"name",{value:t,writable:!1,configurable:!1}),r},h=m(`addListener`),g=m(`removeListener`),_=(e,t)=>{let n=h({eventName:e},t).then(e=>e),r=async()=>{let t=await n;await g({eventName:e,callbackId:t})},i=new Promise(e=>n.then(()=>e({remove:r})));return i.remove=async()=>{console.warn(`Using addListener() without 'await' is deprecated.`),await r()},i},v=new Proxy({},{get(e,t){switch(t){case`$$typeof`:return;case`toJSON`:return()=>({});case`addListener`:return u?_:h;case`removeListener`:return g;default:return m(t)}}});return r[e]=v,l.set(e,{name:e,proxy:v,platforms:new Set([...Object.keys(a),...u?[c]:[]])}),v},n.Exception=sn,n.DEBUG=!!n.DEBUG,n.isLoggingEnabled=!!n.isLoggingEnabled,n},un=(e=>e.Capacitor=ln(e))(typeof globalThis<`u`?globalThis:typeof self<`u`?self:typeof window<`u`?window:typeof global<`u`?global:{}),dn=un.registerPlugin,fn=class{constructor(){this.listeners={},this.retainedEventArguments={},this.windowListeners={}}addListener(e,t){let n=!1;this.listeners[e]||(this.listeners[e]=[],n=!0),this.listeners[e].push(t);let r=this.windowListeners[e];return r&&!r.registered&&this.addWindowListener(r),n&&this.sendRetainedArgumentsForEvent(e),Promise.resolve({remove:async()=>this.removeListener(e,t)})}async removeAllListeners(){this.listeners={};for(let e in this.windowListeners)this.removeWindowListener(this.windowListeners[e]);this.windowListeners={}}notifyListeners(e,t,n){let r=this.listeners[e];if(r)r.forEach(e=>e(t));else if(n){let n=this.retainedEventArguments[e];n||=[],n.push(t),this.retainedEventArguments[e]=n}}hasListeners(e){return!!this.listeners[e]?.length}registerWindowListener(e,t){this.windowListeners[t]={registered:!1,windowEventName:e,pluginEventName:t,handler:e=>{this.notifyListeners(t,e)}}}unimplemented(e=`not implemented`){return new un.Exception(e,on.Unimplemented)}unavailable(e=`not available`){return new un.Exception(e,on.Unavailable)}async removeListener(e,t){let n=this.listeners[e];if(!n)return;let r=n.indexOf(t);r!==-1&&this.listeners[e].splice(r,1),this.listeners[e].length||this.removeWindowListener(this.windowListeners[e])}addWindowListener(e){window.addEventListener(e.windowEventName,e.handler),e.registered=!0}removeWindowListener(e){e&&(window.removeEventListener(e.windowEventName,e.handler),e.registered=!1)}sendRetainedArgumentsForEvent(e){let t=this.retainedEventArguments[e];t&&(delete this.retainedEventArguments[e],t.forEach(t=>{this.notifyListeners(e,t)}))}},pn=e=>encodeURIComponent(e).replace(/%(2[346B]|5E|60|7C)/g,decodeURIComponent).replace(/[()]/g,escape),mn=e=>e.replace(/(%[\dA-F]{2})+/gi,decodeURIComponent),hn=class extends fn{async getCookies(){let e=document.cookie,t={};return e.split(`;`).forEach(e=>{if(e.length<=0)return;let[n,r]=e.replace(/=/,`CAP_COOKIE`).split(`CAP_COOKIE`);n=mn(n).trim(),r=mn(r).trim(),t[n]=r}),t}async setCookie(e){try{let t=pn(e.key),n=pn(e.value),r=e.expires?`; expires=${e.expires.replace(`expires=`,``)}`:``,i=(e.path||`/`).replace(`path=`,``),a=e.url!=null&&e.url.length>0?`domain=${e.url}`:``;document.cookie=`${t}=${n||``}${r}; path=${i}; ${a};`}catch(e){return Promise.reject(e)}}async deleteCookie(e){try{document.cookie=`${e.key}=; Max-Age=0`}catch(e){return Promise.reject(e)}}async clearCookies(){try{let e=document.cookie.split(`;`)||[];for(let t of e)document.cookie=t.replace(/^ +/,``).replace(/=.*/,`=;expires=${new Date().toUTCString()};path=/`)}catch(e){return Promise.reject(e)}}async clearAllCookies(){try{await this.clearCookies()}catch(e){return Promise.reject(e)}}};dn(`CapacitorCookies`,{web:()=>new hn});var gn=async e=>new Promise((t,n)=>{let r=new FileReader;r.onload=()=>{let e=r.result;t(e.indexOf(`,`)>=0?e.split(`,`)[1]:e)},r.onerror=e=>n(e),r.readAsDataURL(e)}),_n=(e={})=>{let t=Object.keys(e);return Object.keys(e).map(e=>e.toLocaleLowerCase()).reduce((n,r,i)=>(n[r]=e[t[i]],n),{})},vn=(e,t=!0)=>e?Object.entries(e).reduce((e,n)=>{let[r,i]=n,a,o;return Array.isArray(i)?(o=``,i.forEach(e=>{a=t?encodeURIComponent(e):e,o+=`${r}=${a}&`}),o.slice(0,-1)):(a=t?encodeURIComponent(i):i,o=`${r}=${a}`),`${e}&${o}`},``).substr(1):null,yn=(e,t={})=>{let n=Object.assign({method:e.method||`GET`,headers:e.headers},t),r=_n(e.headers)[`content-type`]||``;if(typeof e.data==`string`)n.body=e.data;else if(r.includes(`application/x-www-form-urlencoded`)){let t=new URLSearchParams;for(let[n,r]of Object.entries(e.data||{}))t.set(n,r);n.body=t.toString()}else if(r.includes(`multipart/form-data`)||e.data instanceof FormData){let t=new FormData;if(e.data instanceof FormData)e.data.forEach((e,n)=>{t.append(n,e)});else for(let n of Object.keys(e.data))t.append(n,e.data[n]);n.body=t;let r=new Headers(n.headers);r.delete(`content-type`),n.headers=r}else(r.includes(`application/json`)||typeof e.data==`object`)&&(n.body=JSON.stringify(e.data));return n},bn=class extends fn{async request(e){let t=yn(e,e.webFetchExtra),n=vn(e.params,e.shouldEncodeUrlParams),r=n?`${e.url}?${n}`:e.url,i=await fetch(r,t),a=i.headers.get(`content-type`)||``,{responseType:o=`text`}=i.ok?e:{};a.includes(`application/json`)&&(o=`json`);let s,c;switch(o){case`arraybuffer`:case`blob`:c=await i.blob(),s=await gn(c);break;case`json`:s=await i.json();break;default:s=await i.text()}let l={};return i.headers.forEach((e,t)=>{l[t]=e}),{data:s,headers:l,status:i.status,url:i.url}}async get(e){return this.request(Object.assign(Object.assign({},e),{method:`GET`}))}async post(e){return this.request(Object.assign(Object.assign({},e),{method:`POST`}))}async put(e){return this.request(Object.assign(Object.assign({},e),{method:`PUT`}))}async patch(e){return this.request(Object.assign(Object.assign({},e),{method:`PATCH`}))}async delete(e){return this.request(Object.assign(Object.assign({},e),{method:`DELETE`}))}};dn(`CapacitorHttp`,{web:()=>new bn});var xn;(function(e){e.Dark=`DARK`,e.Light=`LIGHT`,e.Default=`DEFAULT`})(xn||={});var Sn;(function(e){e.StatusBar=`StatusBar`,e.NavigationBar=`NavigationBar`})(Sn||={});var Cn=class extends fn{async setStyle(){this.unavailable(`not available for web`)}async setAnimation(){this.unavailable(`not available for web`)}async show(){this.unavailable(`not available for web`)}async hide(){this.unavailable(`not available for web`)}};dn(`SystemBars`,{web:()=>new Cn});var wn=`modulepreload`,Tn=function(e){return`/drumfolio-beta/`+e},En={},Dn=function(e){return e.pathname.endsWith(`.css`)},On=function(e,t,n){if(t in e)return e[t];let r=n();if(!r){e[t]=void 0;return}let i=r.then(()=>{e[t]=void 0},n=>{throw e[t]=void 0,n});return e[t]=i,i},k=function(e,t,n){let r=Promise.resolve();if(t&&t.length>0){let e,i=document.querySelector(`meta[property=csp-nonce]`),a=i?.nonce||i?.getAttribute(`nonce`);function o(e){return Promise.all(e.map(e=>Promise.resolve(e).then(e=>({status:`fulfilled`,value:e}),e=>({status:`rejected`,reason:e}))))}function s(e){return import.meta.resolve?new URL(import.meta.resolve(e)):new URL(e,import.meta.url)}r=o(t.map(t=>{t=Tn(t,n);let r=s(t),i=Dn(r);return On(En,r.href,()=>{if(e===void 0){e={all:new Set,styles:new Set};let t=document.getElementsByTagName(`link`);for(let n=t.length-1;n>=0;n--){let r=t[n];e.all.add(r.href),r.rel===`stylesheet`&&e.styles.add(r.href)}}if((i?e.styles:e.all).has(r.href))return;let t=document.createElement(`link`);if(t.rel=i?`stylesheet`:wn,i||(t.as=`script`),t.crossOrigin=``,t.href=r.href,a&&t.setAttribute(`nonce`,a),document.head.appendChild(t),i)return new Promise((e,n)=>{let i=a=>{t.removeEventListener(`load`,i),t.removeEventListener(`error`,i),a.type===`error`?n(Error(`Unable to preload CSS for ${r}`)):e(a)};t.addEventListener(`load`,i),t.addEventListener(`error`,i)})})}).filter(e=>e!==void 0))}function i(e){let t=new Event(`vite:preloadError`,{cancelable:!0});if(t.payload=e,window.dispatchEvent(t),!t.defaultPrevented)throw e}return r.then(t=>{for(let e of t||[])e.status===`rejected`&&i(e.reason);return e().catch(i)})},kn=dn(`App`,{web:()=>k(()=>import(`./web-Bs78v-T9.js`).then(e=>new e.AppWeb),[])}),An=dn(`Browser`,{web:()=>k(()=>import(`./web-Dct-Rm89.js`).then(e=>new e.BrowserWeb),[])}),jn={BASE_URL:`/drumfolio-beta/`,DEV:!1,MODE:`production`,PROD:!0,SSR:!1,VITE_SUPABASE_PUBLISHABLE_KEY:`sb_publishable_TEyTU3tuJHc9kGNAHSJOhg_AJdzNgss`,VITE_SUPABASE_URL:`https://eskaigregmpgljwkhtph.supabase.co`},Mn=!!(jn.VITE_SUPABASE_URL&&jn.VITE_SUPABASE_PUBLISHABLE_KEY),Nn=un.isNativePlatform(),Pn={ios:jn.VITE_RC_IOS_KEY,android:jn.VITE_RC_ANDROID_KEY}[un.getPlatform()],Fn=!!(Nn&&Pn),In=!Nn,Ln=Nn?`drumfolio://auth/callback`:location.origin+location.pathname,Rn,zn,Bn,Vn;async function Hn(){if(!Mn)throw Error(`L’accesso online sarà disponibile dopo la configurazione del servizio.`);return zn??=k(async()=>{let{createClient:e}=await import(`./dist-DwhOg3L3.js`);return{createClient:e}},[]).then(({createClient:e})=>e(jn.VITE_SUPABASE_URL,jn.VITE_SUPABASE_PUBLISHABLE_KEY,{auth:{flowType:`pkce`,detectSessionInUrl:!Nn}})),Rn=await zn,Rn}async function Un(){return(await Hn()).auth}async function Wn(){if(!In||!Mn)return null;let{data:e,error:t}=await(await Un()).getSession();if(t)throw t;return e.session?.user??null}async function Gn(e,t){if(!Mn)return;let n=await Un();if(n.onAuthStateChange((t,n)=>setTimeout(()=>e(n?.user??null),0)),!Nn)return;async function r(e){let r=new URL(e);if(r.protocol!==`drumfolio:`||r.host!==`auth`||r.pathname!==`/callback`)return;let i=r.searchParams.get(`code`);if(i&&i!==Vn){Vn=i;try{let{error:e}=await n.exchangeCodeForSession(i);if(e)throw e}catch(e){Vn=null,t(e)}finally{await An.close().catch(()=>{})}}}await kn.addListener(`appUrlOpen`,({url:e})=>r(e).catch(t));let i=await kn.getLaunchUrl();i?.url&&await r(i.url)}async function Kn(e,t,n){let r=await Un();if(e===`google`||e===`apple`){let{data:t,error:n}=await r.signInWithOAuth({provider:e,options:{redirectTo:Ln,skipBrowserRedirect:Nn}});if(n)throw n;Nn&&await An.open({url:t.url});return}let i;if(i=e===`register`?await r.signUp({email:t,password:n,options:{emailRedirectTo:Ln}}):e===`password`?await r.updateUser({password:n}):await r.signInWithPassword({email:t,password:n}),i.error)throw i.error;return i.data}async function qn(){let{error:e}=await(await Un()).signOut({scope:`local`});if(e)throw e}async function Jn(e){if(!Fn)throw Error(`Lo store non è attivo in questa versione.`);Bn||=(async()=>{let e=await k(()=>import(`./esm-CKdTX8rA.js`).then(e=>e.t),__vite__mapDeps([0,1]));return await e.Purchases.configure({apiKey:Pn}),e})().catch(e=>{throw Bn=null,e});let t=await Bn,n=t.Purchases,r=await n.getAppUserID();return e&&r.appUserID!==e.id?await n.logIn({appUserID:e.id}):!e&&!(await n.isAnonymous()).isAnonymous&&await n.logOut(),t}async function Yn(e){if(!Fn)return{active:!1,credits:null,packages:[]};let{Purchases:t}=await Jn(e),[{customerInfo:n},r,i]=await Promise.all([t.getCustomerInfo(),t.getOfferings(),t.getVirtualCurrencies().then(({virtualCurrencies:e})=>Object.values(e.all)).catch(()=>null)]);return{active:!!n.entitlements.active[jn.VITE_RC_ENTITLEMENT||`plus`],credits:i,packages:r.current?.availablePackages??[]}}async function Xn(e,t){await(await Jn(e)).Purchases.purchasePackage({aPackage:t})}async function Zn(e){await(await Jn(e)).Purchases.restorePurchases()}async function Qn(e){let{error:t}=await(await Un()).updateUser({data:{display_name:e}});if(t)throw t}async function $n(e,t){let n=jn.VITE_MEDIA_RESOLVER_URL;if(!n||!Mn)return null;let r=new URL(n);if(r.protocol!==`https:`&&!(r.protocol===`http:`&&[`localhost`,`127.0.0.1`].includes(r.hostname)))throw Error(`Il servizio per i link richiede HTTPS.`);let{data:i,error:a}=await(await Un()).getSession();if(a)throw a;if(!i.session)return null;let o=await fetch(r,{method:`POST`,signal:t,redirect:`error`,credentials:`omit`,headers:{"Content-Type":`application/json`,Authorization:`Bearer `+i.session.access_token},body:JSON.stringify({url:e.href})});if(!o.ok)throw Error(`Il servizio non ha potuto leggere questo post.`);let s=decodeURIComponent(o.headers.get(`X-Audio-Title`)||`Audio dal post`);return new File([await o.blob()],s+`.m4a`,{type:`audio/mp4`})}var er=10485760;function tr(e){if(!(e instanceof ArrayBuffer)||!e.byteLength||e.byteLength>10485760||!new TextDecoder().decode(e.slice(0,1024)).includes(`%PDF-`))throw Error(`Scegli uno spartito PDF valido, fino a 10 MB.`)}function nr(e){if(e.version!==1||typeof e.name!=`string`||!e.name.trim()||!Number.isSafeInteger(e.pages)||e.pages<1)throw Error(`Dati dello spartito PDF non validi.`);return{version:1,mode:`pdf`,name:e.name.slice(0,500),pages:e.pages}}async function rr(e,t){tr(t);let n=await new Promise((e,n)=>{let r=new FileReader;r.onload=()=>e(r.result.split(`,`)[1]),r.onerror=()=>n(r.error),r.readAsDataURL(new Blob([t],{type:`application/pdf`}))});return{...nr(e),events:[],automatic:[],pdf:n}}function ir(e){let t=nr(e);if(typeof e.pdf!=`string`||e.pdf.length>13981016)throw Error(`File PDF non valido.`);let n=atob(e.pdf),r=new Uint8Array(n.length);for(let e=0;e<n.length;e++)r[e]=n.charCodeAt(e);return tr(r.buffer),{project:t,bytes:r.buffer}}function ar(e){xt(e);let t=e=>typeof e==`string`?e.slice(0,500):void 0,n=e=>e.map(({id:e,time:t,instrument:n,velocity:r,written:i,touch:a,ornament:o,tie_over:s,snap_grid:c})=>({id:e,time:t,instrument:n,velocity:r,written:i,touch:a,ornament:o,tie_over:s,snap_grid:c}));return{version:1,mode:e.mode===`composition`?`composition`:void 0,name:t(e.name),score_title:t(e.score_title),artist:t(e.artist),notation:e.notation===`single`?`single`:void 0,bpm:e.bpm,meter:e.meter,duration:e.duration,grid:e.grid??16,bar_times:e.bar_times,bar_source:t(e.bar_source),first_numbered_bar:Number.isInteger(e.first_numbered_bar)?e.first_numbered_bar:void 0,sections:e.sections?Object.fromEntries(Object.entries(e.sections).filter(([e,t])=>/^\d+$/.test(e)&&typeof t==`string`).map(([e,n])=>[e,t(n)])):void 0,events:n(e.events),automatic:n(e.automatic),detection:e.detection?{level:e.detection.level,overrides:e.detection.overrides,minimum:e.detection.minimum,excluded:e.detection.excluded}:void 0,hidden_rests:e.hidden_rests?.map(({time:e,voice:t,written:n})=>({time:e,voice:t,written:n})),rests:e.rests?.map(({id:e,time:t,voice:n,written:r,measure:i,snap_grid:a})=>({id:e,time:t,voice:n,written:r,measure:i,snap_grid:a}))}}var or,sr=!1,cr,lr=``;function ur(e){lr=e,window.dispatchEvent(new Event(`sync-status`))}function dr(e=800){o()&&(clearTimeout(cr),cr=setTimeout(mr,e))}function fr(e){if(e.error)throw e.error;return e.data}async function pr(){let e=o(),t=await Hn(),n=()=>t.from(`drumfolio_scores`),r=await _(),i=new Map(r.map(e=>[e.id,e])),a=new Set,s=new Map;for(let t=0;;t+=250){let r=fr(await n().select(`id,revision`).eq(`owner_id`,e).order(`id`).range(t,t+249));for(let e of r)s.set(e.id,e.revision);if(r.length<250)break}for(let[e,t]of s){let n=i.get(e);t!==n?.revision&&t!==n?.change&&a.add(e)}for(let t of r)if(t.change&&!a.has(t.id)){if(s.get(t.id)!==t.change){let r={score:t.project.mode===`pdf`?await rr(t.project,await u(`settings`,[`pdf`,t.id])):ar(t.project),revision:t.change};if(t.revision){if(fr(await n().update(r).eq(`owner_id`,e).eq(`id`,t.id).eq(`revision`,t.revision).select(`id`)).length===0){a.add(t.id);continue}}else{let i=await n().insert({...r,id:t.id,owner_id:e});if(i.error?.code===`23505`){a.add(t.id);continue}fr(i)}}await p(t.id,e=>{if(e&&e.revision===t.revision)return{...e,revision:t.change,change:e.change===t.change?null:e.change}})}for(let t of a){let r=fr(await n().select(`id,score,revision`).eq(`owner_id`,e).eq(`id`,t).single()),i;if(r.score.mode===`pdf`){let e=ir(r.score);i=e.bytes,r.score=e.project}else xt(r.score);let a=await ae(r,i);a===`conflict`&&(sr=!0,window.dispatchEvent(new Event(`score-conflict`))),a&&window.dispatchEvent(new CustomEvent(`remote-score`,{detail:t}))}}function mr(){if(!o())return;if(or)return sr=!0,or;let e=async()=>{do sr=!1,await pr();while(sr);ur(`Spartiti sincronizzati`)};return ur(`Sincronizzazione in corso…`),or=Promise.resolve().then(()=>navigator.locks?navigator.locks.request(`drumfolio-sync-`+o(),e):e()).catch(()=>ur(`Sincronizzazione in attesa. Le modifiche sono salvate sul dispositivo.`)).finally(()=>{or=null}),or}function hr(){o()&&(window.addEventListener(`score-written`,()=>dr()),window.addEventListener(`online`,()=>dr(0)),document.addEventListener(`visibilitychange`,()=>{document.hidden||dr(0)}),setInterval(()=>{!document.hidden&&navigator.onLine&&dr(0)},6e4),mr())}var A=(e,t,n,r=``)=>`<button class="menu-row" data-act="${E(e)}"><i>${w(t)}</i><span><strong>${E(n)}</strong>${r?`<small>`+E(r)+`</small>`:``}</span>${w(`chevron-right`)}</button>`,gr=(e,t=``)=>`<div class="page-head"><h1>${E(e)}</h1>${t?`<p>`+E(t)+`</p>`:``}</div>`,_r=(e,t)=>`<section class="section-group"><h2>${E(e)}</h2><div class="section-card">${t}</div></section>`,vr=(e,t)=>`<button class="mint-button" data-act="${e}">${E(t)}</button>`,yr=(e,t)=>`<details><summary>${E(e)}${w(`chevron-down`)}</summary><p>${E(t)}</p></details>`,br=[[`Come scrivo una rullata in trentaduesimi?`,`Durante l’importazione Drumfolio cerca le sequenze di rullante al tempo del brano e scrive i colpi riconosciuti in 1/32. Per inserire una rullata a mano, seleziona il primo colpo di rullante, tocca Rullata 1/32, indica il numero di colpi e scegli Scrivi rullata. Quattro colpi occupano un ottavo, otto occupano un quarto. Se hai la batteria isolata sul dispositivo puoi anche rilevare la sequenza e applicare la proposta. Annulla ripristina sia i colpi sia la griglia.`],[`Come importo un brano?`,`Tocca il +, scegli un file da File o Download e tieni Drumfolio in primo piano. La batteria viene separata sul dispositivo. Al termine si apre lo spartito.`],[`Come correggo un colpo?`,`In Studio tocca la nota e scegli lo strumento, oppure trascinala. Vicino al dito compare il nome e senti il suono quando cambi strumento. Per passare da hi-hat aperto a chiuso, che condividono la posizione, usa Strumento. Con un doppio tocco aggiungi un colpo. Con il cestino lo elimini.`],[`Come scrivo durate e pause?`,`Seleziona una nota e cambia Valore, oppure dimezzalo o raddoppialo con − e +. I colpi simultanei con lo stesso gambo condividono la durata. Puoi scegliere anche un valore puntato o cambiare il tocco in accento o ghost note. Per scrivere una pausa tocca Inserisci pausa, scegli il valore e tocca il rigo nella voce dei tamburi o dei piatti. Seleziona una pausa scritta per cambiarla, eliminarla o trasformarla in un colpo. Annulla e Ripristina sono sotto lo spartito.`],[`Come scelgo l’inizio della battuta 1?`,`In Studio tocca Inizio battute e poi il punto sul rigo dove senti l’uno. Per usare la posizione del player, scegli Usa cursore. Se il brano inizia sul levare del 4, seleziona quel colpo e tocca Usa come levare del 4. La battuta 1 inizierà un ottavo dopo. Con Annulla recuperi la griglia precedente.`],[`Come ascolto soltanto la batteria?`,`Nel player tocca la sorgente audio e scegli Batteria isolata. Per confrontarla con la trascrizione scegli Suoni dello spartito.`],[`Come suono con la modalità Live?`,`Apri un brano, tocca Live e avvia il player. Il cursore segue il tempo. Il pulsante con le due frecce mette in loop la battuta corrente.`],[`Dove sono i miei brani?`,`Da ospite i brani restano sul dispositivo. Nella beta web, accedendo con Google puoi sincronizzare spartiti e correzioni. Originale e batteria isolata restano sul dispositivo.`],[`Posso usare il link di un post?`,`Incolla il link nella nuova trascrizione. Per YouTube, Instagram e TikTok scegli anche il file del post. Drumfolio conserva il riferimento accanto al brano.`]],xr=new Set([`studio`,`repertorio`,`supporto`,`account`,`altro`,`accesso`,`registrazione`,`profilo`,`plus`,`legenda`,`licenze`,`password`,`numerazione`]);function Sr(t){let n=document.getElementById(`section-screen`),r=document.getElementById(`app-nav`),i=e=>document.getElementById(e),a=`repertorio`,s=`repertorio`,c=0,l=t.user,d=null,f=null,p=!1;function m(){let e=location.hash.slice(1);return!xr.has(e)||[`studio`,`numerazione`].includes(e)&&!t.active()?`repertorio`:e}function g(e){m()===e?me():location.hash=e}function v(e){t.notify(e?.message||`Operazione interrotta.`)}async function y(){let e=l?`profile:`+l.id:`profile:guest`,t=await u(`settings`,e);return t||(t={id:l?.id??crypto.randomUUID(),name:``},await h(`settings`,e,t)),t}let te=()=>d?.name||l?.user_metadata?.display_name||l?.email||`Musicista ospite`;function ne(){let e=[`accesso`,`registrazione`,`profilo`,`password`,`plus`].includes(a)?`account`:[`legenda`,`licenze`,`numerazione`].includes(a)?`altro`:a;r.querySelectorAll(`[data-route]`).forEach(t=>{t.dataset.route===e?t.setAttribute(`aria-current`,`page`):t.removeAttribute(`aria-current`)})}function ae(e){if(e.project.mode===`pdf`){let{name:t,pages:n}=e.project;return`<button class="song-row" data-score="${E(e.id)}"><i class="record-disc">${w(`book-open`)}</i><span><strong>${E(t)}</strong><small>PDF · ${n} ${n===1?`pagina`:`pagine`}</small></span>${w(`chevron-right`)}</button>`}let n=e.project,r=n.artist||n.name.split(` - `).slice(0,-1).join(` - `),i=n.score_title||n.name.split(` - `).at(-1),a=[r,Gt(n.duration),Math.round(n.bpm)+` BPM`].filter(Boolean).join(` · `);return`<button class="song-row" data-score="${E(e.id)}"><i class="record-disc">${w(`disc-3`)}</i><span><strong>${E(i)}</strong><small>${E(a)}</small></span>${e.id===t.active()?`<b class="open-dot" title="Spartito aperto"></b>`:w(`chevron-right`)}</button>`}async function oe(){let[e,t]=await Promise.all([_(),u(`settings`,`pending-song`)]),n=e.filter(e=>e.id!==`pocket-study`).sort((e,t)=>e.project.name.localeCompare(t.project.name,`it`)),r=`<section class="home-hero"><div class="home-hero-content"><h1>${n.length?`Nuova trascrizione`:`Il tuo primo brano`}</h1>
      <p>Importa una canzone per ottenere lo spartito modificabile della batteria.</p>
      <button class="home-upload" data-act="new">${w(`upload`)}Carica un brano</button> <button class="compose-home" data-act="compose">${w(`pencil-line`)}Scrivi uno spartito</button></div></section>`,i=n.length?`<div class="section-card">${n.map(ae).join(``)}</div>`:`<div class="home-empty">${w(`folder-open`)}<div><strong>Nessun brano salvato</strong><p>${l&&In?`Qui ritrovi anche gli spartiti sincronizzati.`:`I brani che importi vengono salvati su questo dispositivo.`}</p></div></div>`;return r+(t?_r(`Importazione incompleta`,A(`resume`,`history`,`Riprendi importazione`,t.file.name)+A(`discard`,`trash-2`,`Scarta importazione incompleta`)):``)+`<section aria-labelledby="home-songs"><div class="catalog-title"><h2 id="home-songs">Il tuo repertorio</h2>${n.length?`<span>`+n.length+`</span>`:``}</div>${i}</section>
      <div class="home-shortcuts">${A(`pdf`,`book-open`,`Importa spartito PDF`,`Fino a 10 MB`)}${A(`project`,`folder-open`,`Apri un progetto`,`File .drums`)}${A(`demo`,`headphones`,`Prova una demo`,`Midnight Pocket`)}</div>`}function se(){return gr(`Supporto`,`Guida a Drumfolio Studio`)+_r(`Domande frequenti`,br.map(([e,t])=>yr(e,t)).join(``))+A(`legenda`,`book-open`,`Legenda dello spartito`)}async function ce(){d=await y();let e=te();return gr(`Account`)+`<div class="profile-card"><div class="avatar">${E(e.trim().slice(0,1).toUpperCase())}</div><h2>${E(e)}</h2><p>${E(l?.email||`Profilo su questo dispositivo`)}</p><small>ID · ${E(d.id)}</small>${vr(`profilo`,`Modifica profilo`)}</div>`+(l?``:_r(`Accesso`,A(`accesso`,`log-in`,`Accedi o registrati`)))+(In?``:_r(`Crediti e abbonamento`,`<div id="balance" class="balance" aria-live="polite">${Fn?`Caricamento saldo…`:`Trascrizione locale inclusa`}</div>`+A(`plus`,`ticket`,`Drumfolio Plus`,`Piani e ripristino acquisti`)))+(In&&l?await ue():``)+(l?_r(`Gestione account`,(In?``:A(`password`,`lock-keyhole`,`Cambia password`))+A(`logout`,`log-in`,`Esci dall’account`)):``)}let le=e=>`<strong>${e.active?`Drumfolio Plus`:`Piano Studio`}</strong>${e.credits===null?`<p>Saldo crediti temporaneamente non disponibile.</p>`:e.credits.map(e=>`<p>`+E(e.name)+` · `+E(e.balance)+`</p>`).join(``)}`;async function ue(){let e=(await re()).map(e=>A(`adopt-`+e.id,`cloud-upload`,e.project.score_title||e.project.name,`Copia nel mio account`)).join(``);return _r(`Sincronizzazione`,`<p class="page-note" id="sync-status" role="status">${E(lr||`Spartiti e correzioni nel tuo account`)}</p>`+A(`sync`,`cloud-upload`,`Sincronizza ora`,`MP3 e batteria isolata restano sul dispositivo`))+(e?_r(`Scegli uno spartito ospite da copiare`,e):``)}function de(){if(In)return`<div class="login-image"></div>`+gr(`Accedi a Drumfolio`,`Ritrova spartiti e correzioni sui tuoi dispositivi.`)+`<div class="providers"><button data-act="google" `+(Mn?``:`disabled`)+`>Continua con Google</button></div>`+(Mn?``:`<p class="page-note">Accesso Google non configurato in questa anteprima.</p>`)+`<div class="end-actions">`+vr(`repertorio`,`Continua come ospite`)+`</div>`;let e=a===`registrazione`,t=a===`password`,n=Mn?``:` disabled`;return`<div class="login-image"></div>`+gr(t?`Cambia password`:e?`Crea un account`:`Accedi a Drumfolio`)+(Mn?``:`<div class="guest-access"><p>Il profilo ospite è disponibile su questo dispositivo. L’accesso online richiede il collegamento del servizio account.</p>`+vr(`repertorio`,`Continua come ospite`)+`</div>`)+`<form class="account-form" id="auth-form">${t?``:`<label>Email<input name="email" type="email" autocomplete="email" required`+n+`></label>`}<label>${t?`Nuova password`:`Password`}<input name="password" type="password" autocomplete="${e||t?`new-password`:`current-password`}" ${e||t?`minlength="8"`:``} required${n}></label><button class="mint-button" ${n}>${t?`Salva password`:e?`Crea account`:`Accedi`}</button></form>`+(t?``:`<div class="providers"><button data-act="google"${n}>Continua con Google</button><button data-act="apple"${n}>Continua con Apple</button></div>`)+(t?``:`<div class="end-actions"><button data-act="${e?`accesso`:`registrazione`}">${e?`Ho già un account`:`Registrati`}</button>${Mn?`<button data-act="repertorio">Continua come ospite</button>`:``}</div>`)}async function fe(){if(a===`repertorio`)return oe();if(a===`supporto`)return se();if(a===`account`)return ce();if([`accesso`,`registrazione`,`password`].includes(a))return de();if(a===`profilo`)return d=await y(),gr(`Modifica profilo`)+`<form id="profile-form" class="account-form"><label>Nome visualizzato<input name="name" required maxlength="60" value="${E(d.name||l?.user_metadata?.display_name||``)}" placeholder="Il tuo nome"></label><button class="mint-button">Salva profilo</button></form>`;if(a===`plus`&&In)return ce();if(a===`plus`)return gr(`Drumfolio Plus`)+_r(`Abbonamento`,`<div id="offers" class="balance" role="status">`+(Fn?`Caricamento piani…`:`Gli acquisti saranno disponibili con la distribuzione sugli store. Le trascrizioni locali sono già incluse.`)+`</div>`)+`<button class="secondary-btn" data-act="restore" ${Fn?``:`disabled`}>${w(`history`)}Ripristina acquisti</button>`;if(a===`numerazione`){let e=t.barInfo();return gr(`Numera la battuta`,`Il cursore si trova nella battuta che inizia a `+e.time.toFixed(2).replace(`.`,`,`)+` s.`)+`<form id="bar-form" class="account-form"><label>Numero di battuta<input name="bar" type="number" inputmode="numeric" min="1" max="${e.max}" step="1" value="${Math.max(1,e.number)}" required></label><p class="page-note">La numerazione automatica conta anche le battute intere di pausa. Puoi scegliere qui un primo numero diverso.</p><button class="mint-button">Applica allo spartito</button></form><button class="secondary-btn reset-count" data-act="auto-bars">Conta tutte le battute intere</button>`}if(a===`legenda`)return gr(`Legenda dello spartito`)+nn();if(a===`licenze`){let e=await fetch(`/drumfolio-beta/third-party.txt`);if(!e.ok)throw Error(`Licenze non disponibili.`);return gr(`Licenze`)+`<pre class="licenses">`+E(await e.text())+`</pre>`}let n=``;try{let e=new URL(t.sourceLink());e.protocol===`https:`&&!e.username&&!e.password&&(n=_r(`Fonte del brano`,`<a class="source-link" target="_blank" rel="noopener noreferrer" href="`+E(e.href)+`">`+E(e.hostname)+` `+w(`external-link`)+`</a>`))}catch{}return gr(`Altro`)+n+_r(`Studio`,(t.active()?A(`numerazione`,`list-music`,`Numera la battuta al cursore`):``)+A(`legenda`,`drum`,`Legenda dello spartito`)+A(`project`,`folder-open`,`Apri progetto .drums`)+A(`supporto`,`headset`,`Supporto`))+_r(`Drumfolio`,(In?``:A(`plus`,`ticket`,`Piani e acquisti`))+A(`licenze`,`book-open`,`Licenze software`))+(In?`<p class="page-note"><a href="/drumfolio-beta/privacy.html">Privacy della beta</a></p>`:``)+`<p class="page-note">Drumfolio Studio · `+E(e.version)+`</p>`}async function pe(e){try{let t=await Yn(l);if(e!==c)return;f=t,a===`account`&&(i(`balance`).innerHTML=le(t)),a===`plus`&&(i(`offers`).innerHTML=le(t)+(t.packages.length?t.packages.map((e,t)=>A(`buy-`+t,`ticket`,e.product.title,e.product.priceString)).join(``):`<p>Nessun piano disponibile nello store.</p>`))}catch{e===c&&((i(`balance`)||i(`offers`)).textContent=`Store irraggiungibile. Riapri questa sezione per riprovare.`)}}async function me(){let e=++c;a=m();let r=a===`studio`;r||t.pause(),document.body.classList.toggle(`section-open`,!r),document.body.classList.toggle(`studio-open`,r),i(`workspace`).hidden=!r,n.hidden=r,document.querySelector(`.transport`).hidden=!r,document.querySelector(`.modes`).hidden=!r;let o=a===`repertorio`;(o||r)&&(s=a),document.body.classList.toggle(`home-open`,o),i(`home-account`).hidden=!o,i(`home-account`).innerHTML=w(`circle-user-round`)+(l?`Il mio account`:`Accedi`),i(`library`).hidden=o;let u=r?`Torna alla Home`:s===`studio`?`Torna allo spartito`:`Torna al repertorio`;if(i(`library`).setAttribute(`aria-label`,u),i(`library`).title=u,i(`library`).classList.toggle(`home-link`,r),i(`library`).innerHTML=r?w(`house`)+`<span>Home</span>`:w(`arrow-left`),i(`upgrade`).hidden=In||r||a===`plus`,ne(),window.scrollTo(0,0),r)n.replaceChildren();else{n.setAttribute(`aria-busy`,`true`),n.replaceChildren();try{let t=await fe();if(e!==c)return;n.innerHTML=t+`<p id="page-status" class="page-note" role="status"></p>`,Fn&&[`account`,`plus`].includes(a)&&pe(e)}catch(t){e===c&&(n.textContent=t.message)}finally{e===c&&n.removeAttribute(`aria-busy`)}}}let he=e=>{i(`page-status`)?i(`page-status`).textContent=e:t.notify(e)};async function ge(e){if(xr.has(e))g(e);else if(e===`sync`)await mr(),await me();else if(e.startsWith(`adopt-`)&&l)await ie(e.slice(6)),await me();else if(e===`auto-bars`)await t.numberBar(null);else if(e===`compose`)t.compose();else if(e===`demo`)await t.openDemo();else if(e===`new`)t.create();else if(e===`file`)i(`song-file`).click();else if(e===`pdf`)i(`pdf-file`).click();else if(e===`project`)i(`project-file`).click();else if(e===`resume`){let e=await u(`settings`,`pending-song`);e&&await t.resume(e)}else if(e===`discard`)await ee(),await me();else if(e===`login`||e===`google`||e===`apple`)await Kn(e);else if(e===`logout`)await qn(),g(`account`);else if(e===`restore`||e.startsWith(`buy-`)){if(p)return;p=!0;try{e===`restore`?await Zn(l):await Xn(l,f.packages[Number(e.slice(4))]),await me(),he(e===`restore`?`Verifica acquisti completata.`:`Acquisto completato.`)}finally{p=!1}}}return r.onclick=e=>{let n=e.target.closest(`button`);n&&(n.id===`new-action`?t.create():g(n.dataset.route))},n.onclick=e=>{let n=e.target.closest(`button`);n&&(n.dataset.score?u(`scores`,n.dataset.score).then(e=>t.open(e)).catch(v):n.dataset.act&&ge(n.dataset.act).catch(e=>he(e.message)))},n.onsubmit=async e=>{if(e.preventDefault(),p)return;p=!0;let n=e.target,r=new FormData(n),i=n.querySelector(`button[type=submit],.mint-button`);i.disabled=!0;try{if(n.id===`bar-form`)await t.numberBar(Number(r.get(`bar`)));else if(n.id===`profile-form`){let e=String(r.get(`name`)).trim();if(!e)throw Error(`Inserisci un nome.`);l&&await Qn(e),await h(`settings`,l?`profile:`+l.id:`profile:guest`,{...d,name:e}),g(`account`)}else{let e=a===`registrazione`,t=await Kn(a===`password`?`password`:e?`register`:`login`,r.get(`email`),r.get(`password`));e&&!t?.session?he(`Controlla la tua email per confermare la registrazione.`):g(`account`)}}catch(e){he(e.message)}finally{p=!1,i.disabled=!1}},i(`upgrade`).onclick=()=>g(`plus`),i(`home-account`).onclick=()=>g(l?`account`:`accesso`),i(`library`).onclick=()=>g(a===`studio`?`repertorio`:s),window.addEventListener(`hashchange`,me),un.getPlatform()===`android`&&kn.addListener(`backButton`,()=>{let e=document.querySelector(`dialog[open]`);if(e){let t=new Event(`cancel`,{cancelable:!0});e.dispatchEvent(t)&&e.close()}else a===`repertorio`?kn.minimizeApp():g([`registrazione`,`profilo`,`plus`,`password`].includes(a)?`account`:`repertorio`)}),Gn(e=>{let n=l?.id!==e?.id||l?.email!==e?.email||l?.user_metadata?.display_name!==e?.user_metadata?.display_name;In&&(e?.id??null)!==o()?(document.body.inert=!0,t.pause(),location.replace(location.pathname+location.search+`#account`),location.reload()):(l=e,e&&[`accesso`,`registrazione`].includes(a)?g(`account`):n&&a!==`studio`&&me())},v).catch(v),window.addEventListener(`sync-status`,()=>{i(`sync-status`)&&(i(`sync-status`).textContent=lr)}),window.addEventListener(`remote-score`,()=>{a===`repertorio`&&me()}),{go:g,render:me}}var Cr=`audio/*,video/mp4,.mp3,.wav,.m4a,.aac,.flac,.ogg,.webm,.mp4,.mid,.midi`;function wr(e){return/(^|\.)(youtube\.com|youtu\.be|instagram\.com|tiktok\.com)$/.test(e.hostname.toLowerCase())}function Tr(e){let t;try{t=new URL(e.trim())}catch{throw Error(`Inserisci un collegamento HTTPS completo.`)}if(t.protocol!==`https:`||t.username||t.password)throw Error(`Usa un collegamento HTTPS pubblico.`);return t}async function Er(e,t){let n=await fetch(e,{signal:t,credentials:`omit`,referrerPolicy:`no-referrer`});if(!n.ok)throw Error(`Il link non ha restituito un file audio.`);let r=n.headers.get(`Content-Type`)?.split(`;`)[0]??``;if(r.startsWith(`text/`)||r===`application/json`)throw Error(`Il link apre una pagina. Abbina il file audio per trascriverlo.`);let i=decodeURIComponent(e.pathname.split(`/`).pop()||`Audio da link`);return new File([await n.blob()],i,{type:r})}async function Dr(){if(!navigator.mediaDevices?.getUserMedia||!window.MediaRecorder)throw Error(`Il microfono non è accessibile. Puoi importare una registrazione dai File.`);let e=await navigator.mediaDevices.getUserMedia({audio:{echoCancellation:!1,noiseSuppression:!1,autoGainControl:!1}}),t=()=>e.getTracks().forEach(e=>e.stop());try{let n=[`audio/mp4`,`audio/webm;codecs=opus`,`audio/ogg;codecs=opus`].find(e=>MediaRecorder.isTypeSupported(e)),r=new MediaRecorder(e,n?{mimeType:n}:{}),i=[],a=new Promise((e,a)=>{r.ondataavailable=e=>{e.data.size&&i.push(e.data)},r.onstop=()=>{t();let a=r.mimeType||i[0]?.type||n||`audio/mp4`,o=a.includes(`webm`)?`webm`:a.includes(`ogg`)?`ogg`:`m4a`,s=new Date().toISOString().slice(0,19).replace(`T`,` `).replaceAll(`:`,`-`);e(new File(i,`Registrazione `+s+`.`+o,{type:a}))},r.onerror=()=>{t(),a(Error(`La registrazione è stata interrotta.`))}});return r.start(1e3),{result:a,stop(){r.state===`inactive`?t():r.stop()}}}catch(e){throw t(),e}}function Or({importFile:e,pause:t}){let n=e=>document.getElementById(e),r=n(`create-sheet`),i=n(`create-status`),a=n(`song-file`),o=Ht(`import-sensitivity`),s,c,l,u,d=0,f=n(`record-audio`),p=n(`pick-song`);a.accept=Cr;function m(e){n(`separation-mode`).disabled=e,o.disable(e),p.disabled=e,n(`link-form`).querySelector(`button`).disabled=e,n(`import-url`).disabled=e}function h(){r.open&&r.close()}function g(){d++,s&&=(s.stop(),null),clearInterval(c),l?.abort(),l=null,u=null,n(`separation-mode`).value=`fast`,m(!1),f.disabled=!1,f.classList.remove(`recording`),f.querySelector(`span`).textContent=`Registra al microfono`,n(`link-form`).reset(),i.textContent=``,p.querySelector(`strong`).textContent=`Scegli un file`}function _(){if(r.open)return;t(),g();let e;try{let t=localStorage.getItem(`drumfolio-import-sensitivity`),n=JSON.parse(t),r=typeof n==`number`?{level:n}:n;yt(r)&&(e=r)}catch{}o.load(e),r.showModal()}function v(e){i.textContent=e.name===`NotAllowedError`?`Consenti il microfono nelle impostazioni di Drumfolio.`:e.message||`Operazione interrotta.`}async function ee(t,r){let i=n(`separation-mode`).value,a=o.read();try{localStorage.setItem(`drumfolio-import-sensitivity`,JSON.stringify(a))}catch{}h(),await e(t,r,i,a)}return r.addEventListener(`close`,g),r.onclick=e=>{if(e.target===r){let t=r.getBoundingClientRect();(e.clientY<t.top||e.clientX<t.left||e.clientX>t.right)&&h()}},n(`close-create`).onclick=h,p.onclick=()=>a.click(),a.onchange=async e=>{let t=e.target.files[0];a.value=``,t&&await ee(t,u)},n(`import-url`).oninput=()=>{u=null,p.querySelector(`strong`).textContent=`Scegli un file`,i.textContent=``},n(`link-form`).onsubmit=async e=>{e.preventDefault();let t=d;try{let e=Tr(n(`import-url`).value);u=e.href,m(!0),f.disabled=!0,i.textContent=`Lettura del link…`,l=new AbortController;let r=wr(e);r&&(p.querySelector(`strong`).textContent=`Abbina il file del post`);let a=r?await $n(e,l.signal):await Er(e,l.signal);if(!a){i.textContent=`Collega il file audio o video del post. Il link verrà salvato insieme allo spartito.`;return}t===d&&await ee(a,e.href)}catch(e){t===d&&e.name!==`AbortError`&&(i.textContent=(e instanceof TypeError?`Il sito non consente di scaricare il file da questo link.`:e.message)+` Puoi scegliere il file dal dispositivo.`)}finally{t===d&&(m(!1),f.disabled=!1)}},f.onclick=async()=>{if(s){f.disabled=!0,s.stop();return}let e=d;m(!0),f.disabled=!0;try{let t=await Dr();if(e!==d){t.stop(),await t.result;return}s=t,f.disabled=!1,f.classList.add(`recording`);let n=Date.now(),r=()=>{f.querySelector(`span`).textContent=`Termina e trascrivi · `+Gt((Date.now()-n)/1e3)};r(),c=setInterval(r,300),i.textContent=`Registrazione in corso`;let a=await t.result;e===d&&await ee(a)}catch(t){e===d&&v(t)}finally{e===d&&(s=null,clearInterval(c),m(!1),f.disabled=!1,f.classList.remove(`recording`),f.querySelector(`span`).textContent=`Registra al microfono`)}},_}var kr=[`Stiamo preparando lo spartito della tua canzone, un colpo alla volta.`,`Puoi già scaldare i polsi. Il paradiddle sul tavolo vale come riscaldamento.`,`Ci vuole un po’, perché ci piace fare le cose per bene. Anche le pause.`,`Se stai tenendo il tempo con il piede, siamo già in due.`,`Le ghost note parlano piano. Qui in studio c’è posto anche per chi sussurra.`,`Hai presente quella bacchetta spaiata? È un buon momento per cercare la sua gemella.`,`Grazie della pazienza. Stiamo dando a ogni colpo il suo posto sul rigo.`,`Un saluto a chi è partito con due colpetti sul tavolo e adesso sta facendo un assolo.`,`La cassa fa «tum», il rullante risponde «pa». La conversazione promette bene.`,`Prova a contare fino a quattro senza muovere la testa. Difficile, eh?`,`Un ottavo puntato è un ottavo che si è fermato ancora un po’.`,`La cosa bella di una batteria immaginaria? Puoi avere tutti i tom che vuoi.`,`Uno, due, tre, quattro… E niente, ci siamo ricascati.`,`Le ginocchia fanno da tom, il pavimento da cassa. Chi ha bisogno della sala prove?`,`Tra batteristi ci si capisce. A volte basta dire «pa-pa-tum».`,`Bacchette pronte? C’è un leggio che aspetta proprio questa canzone.`],Ar=0;function jr(e){function t(){e.textContent=kr[Ar],Ar=(Ar+1)%kr.length}t(),e.hidden=!1;let n=window.setInterval(t,8e3);return()=>{window.clearInterval(n),e.hidden=!0,e.textContent=``}}var Mr=e=>e===`snare`||e.endsWith(`_tom`)||e===`unknown`;function Nr(e,t){let n=e.bars[e.at(t).bar];return(n.end-n.start)/n.length}function Pr(e,t,n,r=1){let i=[],a=[];for(let o of e){if(a.length){let e=a.at(-1),s=Nr(t,e.time);(r===2&&s>.052||Math.abs(o.time-e.time-r*s)>r*s*.22)&&(a.length>=n&&i.push(a),a=[])}a.push(o)}return a.length>=n&&i.push(a),i}function Fr(e,t){return Pr(e.filter(e=>e.instrument===`snare`).sort((e,t)=>e.time-t.time),t,3)}function Ir(e,t,n){let r=e.events.find(e=>e.id===t&&e.instrument===`snare`);if(!r||!Number.isInteger(n)||n<2||n>32)throw Error(`Seleziona il primo rullante e scegli da 2 a 32 colpi.`);let i=C({...e,grid:32}),{bar:a,tick:o}=i.at(r.time,!0),s=r.time-i.seconds(a,o),c=[];for(let t=0;t<n;t++){if(!i.bars[a])throw Error(`La rullata supera la fine del brano.`);let t=i.seconds(a,o)+s;if(t>=e.duration)throw Error(`La rullata supera la fine del brano.`);c.push({time:t,velocity:r.velocity}),++o===i.bars[a].length&&(a++,o=0)}return Rr(e,i,c,!1)}function Lr(e,t){return Rr(e,C({...e,grid:32}),t,!0)}function Rr(e,t,n,r){let i=0,a=t.bars.map(e=>{let t=i;return i+=e.length,t}),o=e=>{let n=t.at(e,!0);return a[n.bar]+n.tick},s=new Map,c=[],l=new Set,u=new Map(e.events.map(e=>[e.id,e])),d=new Map;for(let t of[...e.events,...e.rests??[]]){if(S(t,e)!==`drums`)continue;let n=o(t.time);for(let e=n;e<n+(t.written||1);e++)d.has(e)||d.set(e,[]),d.get(e).push(t)}for(let i of n){let n=o(i.time);if(l.has(n))throw Error(`Due attacchi cadono nella stessa posizione. Verifica l’allineamento della battuta.`);l.add(n);let a=d.get(n)??[],f=a.find(e=>e.instrument===`snare`&&o(e.time)===n);if(!f&&r){let r=Nr(t,i.time)*.31,a=e.automatic.filter(e=>Mr(e.instrument)&&Math.abs(e.time-i.time)<r).sort((e,t)=>Math.abs(e.time-i.time)-Math.abs(t.time-i.time))[0];if(a&&(f=u.get(a.id),!f||f.instrument!==a.instrument||f.time!==a.time||o(f.time)!==n))throw Error(`Qui c’è una correzione manuale. Scegli il numero di colpi per scrivere la rullata.`)}for(let e of a){if(e.voice)throw Error(`La rullata incontra una pausa scritta. Accorciala o eliminala prima di continuare.`);if(e.written>1&&e.id!==f?.id&&!s.has(e.id))throw Error(`La rullata incontra una figura lunga nella stessa voce. Accorciala prima di continuare.`)}f?s.set(f.id,{...f,instrument:`snare`,snap_grid:32,written:1}):c.push({id:crypto.randomUUID(),instrument:`snare`,time:i.time,velocity:i.velocity,snap_grid:32,written:1})}return e.events.map(e=>s.get(e.id)??e).concat(c)}function zr(e,t,n){let r=t.bars[n];function i(i,a=!1){return(i??[]).flatMap(i=>{let o=t.at(i.time,!a,i.snap_grid);if(o.bar!==n)return[];let s=(i.time-r.start)/(r.end-r.start),c={...i};return delete c.id,delete c.time,a||(c.snap_grid??=e.grid??16),[{fraction:s,tick:o.tick,data:c}]})}return{meter:e.meter,length:r.length,events:i(e.events),rests:i(e.rests),hidden_rests:i(e.hidden_rests,!0)}}function Br(e,t,n,r){let i=t.bars[n];if(e.meter!==r.meter||i.length!==r.length)throw Error(`Scegli una battuta con la stessa durata e metrica della battuta copiata.`);function a(r,a,o=!1){let s=(r??[]).filter(e=>t.at(e.time,!o,e.snap_grid).bar!==n),c=a.map(({fraction:r,tick:a,data:s})=>{let c=i.start+r*(i.end-i.start),l=t.at(c,!o,s.snap_grid);if((c<0||l.bar!==n||Math.abs(l.tick-a)>1e-7)&&(c=t.seconds(n,a)),c>=e.duration)throw Error(`Il brano termina prima della fine del groove da incollare.`);return o?{...s,time:c}:{...s,time:c,id:crypto.randomUUID()}});return[...s,...c].sort((e,t)=>e.time-t.time)}let o={events:a(e.events,r.events),rests:a(e.rests,r.rests),hidden_rests:a(e.hidden_rests,r.hidden_rests,!0)};if(e.detection){let r=new Set(o.events.map(e=>e.id)),i=new Set(e.detection.excluded);for(let a of e.automatic)!r.has(a.id)&&t.at(a.time,!0,a.snap_grid).bar===n&&i.add(a.id);o.detection={...e.detection,excluded:[...i]}}return o}var Vr=`/drumfolio-beta/assets/KICK-DZiLFu8G.mp3`,Hr=`/drumfolio-beta/assets/SNARE-C4NL-P2o.mp3`,Ur=`/drumfolio-beta/assets/HH%20CLOSED-zKU_qbP1.mp3`,Wr=`/drumfolio-beta/assets/HH%20OPEN-LT3A2x1M.mp3`,Gr=`/drumfolio-beta/assets/CRASH-QqE9u_A4.mp3`,Kr=`/drumfolio-beta/assets/RIDE-JTqQoHUZ.mp3`,qr=`/drumfolio-beta/assets/TOM-DOJr4yeC.mp3`,Jr=`/drumfolio-beta/assets/TIMP-BgbCJjJV.mp3`;async function Yr(e,t){let n=await e.arrayBuffer(),r=n.byteLength>=4&&new DataView(n).getUint32(0)===1716281667;try{return await t.decodeAudioData(r?n.slice(0):n)}catch(e){if(!r)throw e}let{FLACDecoder:i}=await k(async()=>{let{FLACDecoder:e}=await import(`./flac-BqfAJ19Z.js`);return{FLACDecoder:e}},[]),a=new i;await a.ready;try{let{channelData:e,sampleRate:r,samplesDecoded:i,errors:o}=await a.decodeFile(new Uint8Array(n));if(!i||o.length)throw Error(`File FLAC incompleto.`);let s=t.createBuffer(e.length,i,r);if(e.forEach((e,t)=>s.copyToChannel(e,t)),r===t.sampleRate)return s;let c=Math.ceil(i*t.sampleRate/r),l=new OfflineAudioContext(e.length,c,t.sampleRate),u=l.createBufferSource();return u.buffer=s,u.connect(l.destination),u.start(),await l.startRendering()}finally{a.free()}}var Xr={kick:Vr,snare:Hr,hi_hat_closed:Ur,hi_hat_open:Wr,crash:Gr,ride:Kr,mid_tom:qr,high_tom:qr,low_tom:Jr,hi_hat_pedal:Ur},j,Zr,Qr,$r=0,ei=0,ti=[],ni=0,ri,ii=new Set,M=()=>j&&N()?j.currentTime-$r:ei,N=()=>ri!==void 0;async function ai(e=!0){j??=new AudioContext,await j.resume(),e&&(Zr??=Promise.all([...new Set(Object.values(Xr))].map(async e=>{let t=await fetch(e);if(!t.ok)throw Error(`Campione audio non disponibile.`);let n=await j.decodeAudioData(await t.arrayBuffer()),r=0;if(e.endsWith(`.mp3`)){let e=Math.min(n.length,Math.round(n.sampleRate*.02));for(let t=0;t<n.numberOfChannels;t++){let r=n.getChannelData(t);for(let t=0;t<e;t++)if(Math.abs(r[t])>.001){e=t;break}}r=Math.max(0,e/n.sampleRate-.001)}return[e,{buffer:n,offset:r}]})).then(Object.fromEntries).catch(e=>{throw Zr=null,e}),Qr=await Zr)}function oi(e,t,n){let r=Qr?.[Xr[e]];if(!r)return;let i=j.createBufferSource(),a=j.createGain();i.buffer=r.buffer,e===`high_tom`&&(i.playbackRate.value=2**(3/12)),a.gain.value=n*.7,i.connect(a).connect(j.destination),ii.add(i),i.onended=()=>{ii.delete(i),a.disconnect()},i.start(t,r.offset)}var si=0;function ci(){si++}function li(e){return e===`ghost`?.38:e===`accent`?1.3:1}async function ui(e,t){let n=++si;await ai(),n===si&&oi(e,j.currentTime,.8*li(t))}async function di(e){return await ai(!1),Yr(e,j)}function fi(){N()&&(ei=M()),ri=void 0;for(let e of ii)e.stop();ii.clear()}function pi(e){fi(),ei=e}function mi(e,t,n){if(fi(),ei=t,$r=j.currentTime-t,ri=n??null,ti=e.filter(e=>e.time>=t-.001).sort((e,t)=>e.time-t.time),ni=0,n&&t<n.duration){let e=j.createBufferSource();e.buffer=n,e.connect(j.destination),ii.add(e),e.onended=()=>ii.delete(e),e.start(0,t)}}function hi(e){if(!N()||ri)return;let t=Math.min(e,M()+.12);for(;ni<ti.length&&ti[ni].time<t;){let e=ti[ni++],t=Math.max(j.currentTime,$r+e.time),n=e.velocity/127*li(e.touch);e.ornament===`flam`&&oi(e.instrument,Math.max(j.currentTime,t-.026),n*.45),oi(e.instrument,t,n)}}var P=e=>document.getElementById(e);P(`app`).innerHTML=Kt();var gi=Object.keys(x),_i=matchMedia(`(min-width:760px)`);P(`instrument`).innerHTML=gi.map(e=>`<option value="${e}">${x[e][0]}</option>`).join(``);var vi=null,yi,F,I,L,bi,R=0,z=null,B=!1,V=null,xi=null,Si=``,Ci=!1,wi=!1,Ti=[],Ei=[],Di=new Map,H=null,U=null,Oi,ki=0,Ai=null,ji=!1,Mi=!1,Ni=!1,Pi=-1,Fi=Promise.resolve(),Ii,Li=new Map,Ri=matchMedia(`(max-width:759px) and (orientation:portrait) and (max-height:600px)`),zi=matchMedia(`(orientation:landscape) and (max-height:550px)`),W=()=>Ri.matches?1:B||zi.matches?2:_i.matches?4:2,Bi=e=>L.bars[e].number>0?Wt(L.bars[e].number):L.bars[e].length<L.full?L.autoBars&&!bi[e]?.length?`Attesa`:`Lev.`:`Intro`,G=()=>F.events.find(e=>e.id===z),Vi=new Map,Hi=e=>F.rests?.find(t=>t.id===e)??Vi.get(e),Ui=()=>Hi(z),Wi=e=>L.at(e.time,!0,e.snap_grid);function Gi(e,t=e.written){if(e.measure&&t===L.full)return`Battuta intera · `+F.meter;let n=ft(t);return({1:`Intero`,2:`Metà`,4:`Quarto`,8:`Ottavo`,16:`Sedicesimo`,32:`Trentaduesimo`,64:`Sessantaquattresimo`}[32/n.base]??`1/`+32/n.base)+(n.dotted?` puntato`:n.triplet?` in terzina`:``)+` · `+pt(t)}function Ki(e,t){if((t.time??e.time)>=F.duration)throw Error(`La pausa è oltre la fine del brano.`);let{implicit:n,...r}={...e,...t};n&&(r.id=crypto.randomUUID());let i={rests:n?[...F.rests??[],r]:F.rests.map(t=>t.id===e.id?r:t)};if((e.time!==r.time||e.voice!==r.voice)&&e.time<F.duration){let{time:t,voice:n,written:r}=e;i.hidden_rests=[...F.hidden_rests??[],{time:t,voice:n,written:r}]}return $(F.events,r.id,F.grid,i)}var K=!1,qi=0,Ji=0,Yi=()=>K&&F.mode===`composition`?Ji:qi,Xi=e=>e.map(e=>`<option value="`+e+`">`+ot(e)+`</option>`).join(``);P(`inline-grid`).innerHTML=`<optgroup label="Griglia binaria">`+Xi(at.filter(e=>!it.includes(e)))+`</optgroup><optgroup label="Griglia in terzine">`+Xi(it)+`</optgroup>`;var Zi=(e,t)=>`<optgroup label="`+e+`">`+t.map(e=>`<option value="`+e+`">`+ft(e).label+`</option>`).join(``)+`</optgroup>`;P(`compose-rest-value`).innerHTML=`<option value="0">Come la griglia</option>`+Zi(`Semplici`,st)+Zi(`Puntati`,st.map(e=>e*1.5))+Zi(`In terzina (3:2)`,st.map(e=>e*2/3)),P(`figure-value`).innerHTML=P(`compose-rest-value`).innerHTML.replace(`Come la griglia`,`Auto`)+`<option value="group">Scrivi tre colpi in terzina…</option>`;var Qi=()=>L.at(M()).bar,$i=()=>Ci?xi:null;function q(e){clearTimeout(Oi),P(`notice`).textContent=e,Oi=setTimeout(()=>P(`notice`).textContent=``,3800)}function J(e){q(e.message||`Operazione interrotta`)}function Y(e){return(...t)=>Promise.resolve().then(()=>e(...t)).catch(J)}function ea(){L=C(F),bi=L.bars.map(()=>[]);for(let e of F.events){let t=Wi(e);bi[t.bar].push({hit:e,tick:t.tick})}for(let e of F.rests??[]){let t=Wi(e);bi[t.bar].push({rest:e,tick:t.tick})}rn(bi,L)}function ta(e){document.querySelector(`.inspector`).classList.toggle(`expanded`,e),P(`edit-toggle`).setAttribute(`aria-expanded`,String(e))}P(`edit-toggle`).onclick=()=>ta(P(`edit-toggle`).getAttribute(`aria-expanded`)!==`true`);function na(e){for(let t of P(`guide-switch`).children)t.setAttribute(`aria-pressed`,String(e===t.dataset.guide));P(`guide-keys`).innerHTML=nn(e)}P(`guide-switch`).onclick=e=>{let t=e.target.closest(`[data-guide]`);t&&na(t.dataset.guide)},P(`score-legend`).onclick=()=>{Z(),na(Ui()?`signs`:G()&&(G().instrument===`hi_hat_pedal`||S(G())===`cymbals`)?`cymbals`:`drums`),P(`notation-guide`).showModal()},P(`notation-guide`).onclose=()=>P(`guide-keys`).replaceChildren(),P(`close-guide`).onclick=()=>P(`notation-guide`).close(),P(`notation-guide`).onclick=e=>{if(e.target===P(`notation-guide`)){let t=e.target.getBoundingClientRect();(e.clientX<t.left||e.clientX>t.right||e.clientY<t.top||e.clientY>t.bottom)&&e.target.close()}};var ra=!1,ia=null;function X(){let e=F.mode===`composition`;P(`composer-tools`).hidden=!e||B,P(`compose-pen`).setAttribute(`aria-pressed`,String(ra&&!K)),P(`compose-rest`).setAttribute(`aria-pressed`,String(K)),P(`compose-rest-value`).hidden=!K,P(`compose-rest-value`).value=Ji,P(`compose-kit`).hidden=K,P(`compose-kit`).disabled=!ra;let t=W(),n=Math.min(L.bars.length,R+t),r=Qi();document.body.classList.toggle(`live`,B),P(`live`).setAttribute(`aria-pressed`,String(B)),P(`studio`).setAttribute(`aria-pressed`,String(!B));let i=F.name.indexOf(` - `);P(`title`).textContent=F.score_title||(i>0?F.name.slice(i+3):F.name),P(`artist`).textContent=F.artist||(i>0?F.name.slice(0,i):`Repertorio personale`),P(`bpm`).textContent=F.meter===`6/8`?`♩. = `+Number((F.bpm*2/3).toFixed(1)).toLocaleString(`it`):Number(F.bpm.toFixed(1)).toLocaleString(`it`)+` BPM`,P(`bpm`).title=F.meter===`6/8`?`Pulsazioni al minuto sulla semiminima puntata`:`Pulsazioni al minuto sulla semiminima`,P(`meter`).textContent=F.meter,P(`bar-total`).textContent=L.bars.length-L.bars.filter(e=>e.number<=0).length+` battute`,P(`page`).textContent=Math.floor(R/t)+1+` / `+Math.ceil(L.bars.length/t),P(`previous`).disabled=R===0,P(`next`).disabled=n===L.bars.length;let a=Object.entries(F.sections??{}).filter(([e])=>Number(e)<=L.bars[R].number).sort(([e],[t])=>Number(t)-Number(e))[0];P(`section-label`).textContent=B?`MODALITÀ LIVE`:`BATTUTE `+Bi(R)+` — `+Bi(n-1),P(`section-title`).textContent=B?`Battuta `+Bi(r):a?.[1]||`Batteria`,P(`paper-meter`).textContent=F.meter,Di=new Map,Vi=new Map;let o=[];for(let e=R;e<n;e++){let t=an(e,L,bi[e],B?null:z,F.meter,F.hidden_rests);Di.set(e,t.targets);for(let e of t.targets)e.rest?.implicit&&Vi.set(e.rest.id,e.rest);let n=bi[e].some(e=>!e.hit?.continuation)?`Sostituisci`:`Incolla`,r=B?``:`<div class="measure-actions">
      <button data-copy-bar="${e}" aria-label="Copia battuta ${Bi(e)}">Copia</button>
      ${ia?`<button data-paste-bar="${e}" aria-label="${n} battuta ${Bi(e)}">${n}</button>`:``}</div>`;o.push(`<div class="measure" data-measure="${e}"><div class="measure-meta"><span class="index">${Bi(e)}</span>${r}</div>${t.html}</div>`)}P(`bars`).innerHTML=o.join(``);for(let e of P(`bars`).querySelectorAll(`.staff`))if(!B)for(let t of Di.get(+e.dataset.bar)){if(t.rest)continue;let n=document.createElementNS(`http://www.w3.org/2000/svg`,`circle`);for(let[e,r]of Object.entries({cx:t.x,cy:t.y,r:7,fill:`transparent`}))n.setAttribute(e,r);n.style.touchAction=`none`,e.append(n)}P(`duration`).textContent=Gt(F.duration),document.querySelector(`.bar-tools`).hidden=B,P(`original-source`).hidden=!Si&&!ji,P(`drums-source`).hidden=!ji,P(`original-source`).setAttribute(`aria-pressed`,String(Ci&&!wi)),P(`drums-source`).setAttribute(`aria-pressed`,String(Ci&&wi)),document.querySelector(`.source-switch`).classList.toggle(`has-audio`,!!(Si||ji)),P(`source-name`).textContent=Ci?wi?`Batteria isolata`:Si:`Suoni dello spartito`,P(`seek`).max=F.duration,document.activeElement!==P(`inline-bpm`)&&(P(`inline-bpm`).value=Number(F.bpm.toFixed(2))),P(`inline-grid`).value=F.grid??16,P(`tempo-text`).textContent=Number(F.bpm.toFixed(1)).toLocaleString(`it`)+` BPM`,P(`grid-text`).textContent=ot(F.grid??16),P(`undo`).disabled=!Ti.length,P(`redo`).disabled=!Ei.length;let s=G(),c=Ui(),l=s??c;if(P(`ins-title`).textContent=c?`Pausa`:s?x[s.instrument][0]:`Modifica`,P(`move-field`).hidden=!l,l){let{bar:e,tick:t}=Wi(l),n=1+Math.floor((L.full-L.bars[e].length+t)/L.beat),r=(L.full-L.bars[e].length+t)%L.beat,i=L.beat===8?{0:``,2:` e`,4:` &`,6:` a`}[r]:void 0;P(`position-title`).textContent=`Pos. · batt. `+Bi(e),P(`note-beat`).textContent=n+(i??(r?`+`+pt(r):``)),P(`note-beat`).title=`Battuta `+Bi(e)+`, movimento `+n+(r?`, più `+pt(r)+` di intero`:``);for(let[e,t]of[[`earlier`,-1],[`later`,1]]){let n=P(e),r=(t<0?`Anticipa`:`Posticipa`)+(l.measure?` di una battuta`:` di un passo di griglia`);n.disabled=Ja(l,t)===null,n.title=r,n.setAttribute(`aria-label`,r)}}P(`snare-roll`).hidden=B||s?.instrument!==`snare`,P(`remove`).disabled=!l,P(`remove`).setAttribute(`aria-label`,c?`Elimina pausa`:`Elimina colpo`),P(`remove`).title=c?`Elimina pausa`:`Elimina colpo`,P(`pickup`).hidden=B||!s||F.meter!==`4/4`,s&&(P(`instrument`).value=s.instrument),P(`hint`).textContent=K?`Tocca il rigo nella voce della pausa: tamburi in basso, piatti in alto.`:e&&ra?`Tocca la testa di una nota per selezionarla, trascinala per spostarla. In modalità «Dal rigo», tocca un’altezza libera per aggiungere un altro strumento sullo stesso battito.`:c?`Pausa · Scegli il valore o lo strumento da inserire.`:s?x[s.instrument][0]+` · `+$t[s.instrument].toLocaleLowerCase(`it`)+` · Trascina per spostare il colpo.`:`Tocca un colpo per selezionarlo. Doppio tocco sul rigo per inserirlo.`,ha(l),P(`loop`).setAttribute(`aria-pressed`,String(V!==null)),Pi=-1,aa()}function aa(){let e=Math.min(F.duration,Math.max(0,M())),{bar:t,tick:n}=L.at(e);if(N()&&(t<R||t>=R+W())){R=Math.floor(t/W())*W(),X();return}if(Pi!==t){P(`bar-now`).textContent=Bi(t),B&&(P(`section-title`).textContent=`Battuta `+Bi(t));for(let e of P(`bars`).querySelectorAll(`.measure`)){let n=+e.dataset.measure===t;e.classList.toggle(`current`,n),e.querySelector(`.cursor`).setAttribute(`visibility`,n?`visible`:`hidden`)}Pi=t}let r=33+n*307/L.bars[t].length;P(`bars`).querySelector(`[data-bar="${t}"] .cursor`)?.setAttribute(`transform`,`translate(`+r+` 0)`),P(`elapsed`).textContent=Gt(e),P(`seek`).value=e,P(`seek`).style.setProperty(`--progress`,e/F.duration*100+`%`)}function oa(){P(`play`).innerHTML=w(N()?`pause`:`play`),P(`play`).setAttribute(`aria-label`,N()?`Pausa`:`Riproduci`)}function Z(){Mi=!1,ki++,fi(),oa()}function sa(e,t=!0){Mi=!1,ki++,e=Math.max(0,Math.min(e,F.duration));let n=N();pi(e),V!==null&&L.at(e).bar!==V&&(V=null),t&&(R=Math.floor(L.at(e).bar/W())*W()),n&&mi(F.events,e,$i()),X(),oa()}async function ca(){if(Ni&&wa(!1),N()||Mi){Z();return}Mi=!0;let e=++ki;try{if(await ai(!Ci),e!==ki)return;if(Ci&&!xi){let t=await u(`audio`,wi?[I,`drums`]:I);if(e!==ki)return;if(!t)throw Error(`Traccia audio non disponibile sul dispositivo.`);let n=await di(t);if(e!==ki)return;xi=n}let t=M();t>=F.duration-.01&&(t=0),V!==null&&L.at(t).bar!==V&&(t=L.bars[V].start),mi(F.events,t,$i()),oa(),la()}finally{e===ki&&(Mi=!1)}}function la(){if(!N())return;let e=V===null?F.duration:Math.min(L.bars[V].end,F.duration);if(M()>=e){if(V===null){Z(),pi(e),aa();return}mi(F.events,L.bars[V].start,$i())}hi(e),aa(),requestAnimationFrame(la)}async function ua(e){if(wa(!1),ta(!1),K=!1,B=e,R=Math.floor(Qi()/W())*W(),z=null,X(),e&&navigator.wakeLock)try{Ii=await navigator.wakeLock.request(`screen`)}catch{}!e&&Ii&&(await Ii.release(),Ii=null)}function da(){return{duration:F.duration,events:F.events,rests:F.rests,hidden_rests:F.hidden_rests,grid:F.grid??16,selected:z,detection:F.detection,meter:F.meter,bpm:F.bpm,bar_times:F.bar_times,bar_source:F.bar_source,first_numbered_bar:F.first_numbered_bar}}function Q(e){let t=I,n=Fi.then(()=>{if(I===t)return e()});return Fi=n.catch(e=>{F&&I===t&&X(),J(e)}),n}function $(e,t,n=F.grid??16,r={}){let i=da();return fa({...da(),events:e,selected:t,grid:n,...r},()=>{Ti.push(i),Ti.length>80&&Ti.shift(),Ei=[]})}async function fa(e,t){let{selected:n,...r}=e,i={...F,...r},a=i.duration!==F.duration||i.bar_times!==F.bar_times||i.bpm!==F.bpm||i.meter!==F.meter,s=o()&&I===`pocket-study`?crypto.randomUUID():I,c=await h(`scores`,s,{id:s,project:i},s===I?vi:void 0);s!==I&&(I=s,await h(`settings`,`active`,I)),vi=m(c),t(),F=i,z=n,ea(),a&&(V=null,R=Math.min(R,L.bars.length-1),M()>F.duration&&pi(F.duration));let l=G()??Ui();if(a||l){let e=l&&!N()?Wi(l).bar:Qi();R=Math.floor(e/W())*W()}N()&&mi(F.events,M(),$i()),X()}function pa(e=!1){if(!B)return Q(()=>{let t=e?Ei:Ti,n=e?Ti:Ei,r=da();if(t.length)return fa(t.at(-1),()=>{n.push(r),t.pop()})})}function ma(e,t){let{bar:n,tick:r}=Wi(e),i=S(e,F),a=bi[n].filter(e=>{let n=e.hit??e.rest;return n.id!==t&&S(n,F)===i}),o=gt(a,L.bars[n].length,L.beat,L.q,L.full-L.bars[n].length,F.meter===`6/8`),s=o.find(e=>e.tick===r),c=a.reduce((e,t)=>t.tick>r?Math.min(t.tick,e):e,L.bars[n].length),l=o.some(e=>e.tick<r&&b(e.tick)+b(e.value)>b(r)&&(e.rest||e.hits.some(e=>e.written)));return{tick:r,value:s?.value??L.q,hits:s?.hits??[],rest:s?.rest,room:(b(c)-b(r))/12,blocked:l}}function ha(e){let t=e?ma(e):null;e?.implicit&&(t.value=e.written);let n=!!e?.voice,r=t?.value??(Yi()||L.q),i=n?r:e?e.written??t.hits.find(e=>e.written)?.written??0:Yi(),a=t?.room??L.full;for(let t of P(`figure-value`).options){if(t.value===`group`){t.disabled=!e?.instrument;continue}let r=Number(t.value);t.disabled=r===0?n:r>a}let o=P(`figure-value`);if(o.querySelector(`[data-extra]`)?.remove(),i&&!ut.includes(i)){let t=new Option(n?Gi(e):pt(i),i);t.dataset.extra=`true`,o.add(t)}P(`rest-info`).hidden=!n,n&&(P(`rest-duration`).textContent=Gi(e,r)),P(`figure-value`).options[0].textContent=e&&!i?`Auto · `+ft(r).label:`Auto`,P(`figure-value`).value=i,P(`shorter`).disabled=!ut.includes(r/2),P(`longer`).disabled=!ut.includes(r*2)||r*2>a,P(`touch-field`).hidden=!e?.instrument,P(`note-touch`).value=e?.touch??``,P(`convert-figure`).hidden=!e,P(`convert-figure`).textContent=n?`Trasforma in colpo`:t?.hits.length>1?`Accordo in pausa`:`Trasforma in pausa`,P(`write-rest`).setAttribute(`aria-pressed`,String(K)),P(`write-rest`).textContent=K?`Annulla inserimento pausa`:`Inserisci pausa`}function ga(){let e=G();if(!e)return;Z();let t={4:`due quarti`,8:`un quarto`,16:`un ottavo`,32:`un sedicesimo`,64:`un trentaduesimo`};Ia(`Scrivi tre colpi in terzina`,[4,8,16,32,64].map(n=>({text:`Terzina di 1/`+n,detail:`3 colpi in `+t[n],icon:`music-2`,go:()=>Q(()=>$(At(F,e.id,n),e.id))})))}function _a(e){let t=z;t?Q(()=>{let n=F.events.find(e=>e.id===t)??Hi(t);if(!n)return;let r=ma(n);if(e>r.room)throw Error(`Il valore supera il prossimo colpo, la pausa o la fine della battuta.`);if(n.voice)return!e||e===n.written?void 0:Ki(n,{written:e,measure:!1,snap_grid:n.snap_grid??F.grid??16});let i=new Set(r.hits.map(e=>e.id));return $(F.events.map(t=>i.has(t.id)?{...t,written:e||void 0,snap_grid:t.snap_grid??F.grid??16}:t),t)}):(K&&F.mode===`composition`?Ji=e:qi=e,X())}function va(e,t){if(t.blocked||t.rest)throw Error(`Qui c’è già una figura scritta. Accorciala o eliminala per inserire il colpo o la pausa.`);if(e.written>t.room)throw Error(`Scegli un valore più breve per lo spazio disponibile in questa voce.`)}function ya(e,t){return Q(async()=>{if(e>=F.duration)throw Error(`Scegli un punto prima della fine del brano.`);let n={id:crypto.randomUUID(),time:e,voice:S({instrument:t},F)},r=ma(n);if(r.hits.length)throw Error(`Seleziona il colpo e usa il comando per trasformarlo in pausa.`);n.snap_grid=F.grid??16,n.written=Yi()||(L.q<=r.room?L.q:r.value),va(n,r),await $(F.events,n.id,F.grid,{rests:[...F.rests??[],n]}),K=!1,X()})}function ba(){let e=z,t=P(`instrument`).value;Q(()=>{let n=F.events.find(t=>t.id===e),r=Hi(e);if(n){if(n.time>=F.duration)throw Error(`Scegli un colpo prima della fine del brano.`);let{hits:t,value:r}=ma(n),i=new Set(t.map(e=>e.id)),a={id:e,time:n.time,voice:S(n,F),written:r,snap_grid:n.snap_grid??F.grid??16};return $(F.events.filter(e=>!i.has(e.id)),e,F.grid,{rests:[...F.rests??[],a]})}if(r){if(r.time>=F.duration)throw Error(`La pausa è oltre la fine del brano.`);let n={id:r.implicit?crypto.randomUUID():e,time:r.time,instrument:t,velocity:96,snap_grid:r.snap_grid??F.grid??16,written:r.measure&&!ut.includes(r.written)?Math.min(L.beat,r.written):r.written},i=ma(n,e);if(va(n,i),i.hits.some(e=>e.instrument===t))throw Error(`Questo colpo è già presente.`);return n.written=i.hits.find(e=>e.written)?.written??n.written,ui(t).catch(J),$([...F.events,n],n.id,F.grid,{rests:F.rests?.filter(t=>t.id!==e)})}})}function xa(){if(B||!z)return;let e=z;return Q(()=>{if(F.events.some(t=>t.id===e))return $(F.events.filter(t=>t.id!==e),null);let t=Hi(e);if(t){let{voice:n,time:r,written:i}=t;if(r>=F.duration)throw Error(`La pausa è oltre la fine del brano.`);return $(F.events,null,F.grid,{rests:F.rests?.filter(t=>t.id!==e),hidden_rests:[...F.hidden_rests??[],{voice:n,time:r,written:i}]})}})}function Sa(e,t,n){return Q(()=>{let r=F.events.find(t=>t.id===e.id);if(!r)return;let i=n??r.time;if(F.events.some(n=>n.id!==e.id&&n.instrument===t&&Math.abs(n.time-i)<5e-4)){X(),q(`Questo colpo è già presente.`);return}let a={...r,instrument:t,time:i,snap_grid:i===r.time?r.snap_grid:F.grid??16},o=ma(a,e.id);if(S(a,F)!==S(r,F)||i!==r.time){if(va(a,o),o.hits.some(e=>e.instrument===t))throw Error(`Questo colpo è già presente sulla griglia.`);o.hits.length&&(a.written=o.hits[0].written)}return $(F.events.map(t=>t.id===e.id?a:t),e.id)})}function Ca(e,t){let n=e.getBoundingClientRect(),r=350/n.width;return{x:(t.clientX-n.left)*r,y:(t.clientY-n.top)*r}}function wa(e){Ni=e,e&&(K=!1,ha(G()??Ui())),Ma(),H=null,U=null,P(`first-bar`).setAttribute(`aria-pressed`,String(e)),P(`bar-placement`).hidden=!e,P(`bars`).classList.toggle(`placing`,e),P(`bars`).querySelector(`.start-preview`)?.remove()}function Ta(e,t){let n=Number(e.dataset.bar),r=Math.max(33,Math.min(340,Ca(e,t).x));return{x:r,t:L.seconds(n,(r-33)*L.bars[n].length/307)}}function Ea(e,t){let n=P(`bars`).querySelector(`.start-preview`);if(!e){n?.remove();return}let{x:r,t:i}=Ta(e,t);i>=F.duration?n?.remove():(n||(n=document.createElementNS(`http://www.w3.org/2000/svg`,`path`),n.setAttribute(`class`,`start-preview`),n.setAttribute(`d`,`M -4 16 H 4 L 0 21 Z M 0 21 V 115`)),n.parentNode!==e&&e.append(n),n.setAttribute(`transform`,`translate(`+r+` 0)`))}function Da(e){e>=F.duration?q(`Scegli un punto prima della fine del brano.`):(wa(!1),sa(e),Q(async()=>{await $(F.events,null,F.grid??16,Tt(F,e,{firstBar:!0})),q(`Battuta 1 impostata a `+e.toLocaleString(`it`,{maximumFractionDigits:2})+` s`)}))}function Oa(e,t){let n=+e.dataset.bar,{x:r,y:i}=Ca(e,t),a=L.bars[n],o=L.snapTick(a.length,(r-33)*a.length/307),s=L.seconds(n,o),c=(86-i)*2/8;return{bar:n,tick:o,t:s,key:gi.filter(e=>e!==`unknown`).sort((e,t)=>Math.abs(x[e][1]-c)-Math.abs(x[t][1]-c))[0],x:r,y:i}}function ka(e,t,n){let r=Oa(t,n),{hit:i}=e,a=e.svg===t&&Math.abs(n.clientX-e.x)<=9,o=Math.abs(n.clientY-e.y)>=e.pitchThreshold?r.key:i.instrument;o===`hi_hat_closed`&&i.instrument===`hi_hat_open`&&(o=`hi_hat_open`);let s=a?i.time:r.t;return{...L.at(s,!0),key:o,time:s}}function Aa(e,t,n){let r=Oa(t,n),i=e.rest,a=Math.abs(n.clientY-e.y)>e.pitchThreshold,o=F.notation===`single`?`drums`:a?r.y<54?`cymbals`:`drums`:i.voice,s=i.measure?L.bars[r.bar].start:e.svg===t&&Math.abs(n.clientX-e.x)<=3?i.time:r.t;return{...L.at(s,!0,s===i.time?i.snap_grid:void 0),time:s,voice:o,rest:i,y:o===`cymbals`?46:70}}function ja(e,t,n){return Q(()=>{let r=Hi(e.id);if(!r||t===r.time&&n===r.voice)return;if(t<0||t>=F.duration)throw Error(`Scegli una posizione dentro il brano.`);let i={...r,time:t,voice:n,snap_grid:t===r.time?r.snap_grid:F.grid??16},a=ma(i,r.id);if(va(i,a),a.hits.length)throw Error(`Questa posizione contiene già un colpo.`);return Ki(r,i)})}function Ma(){P(`drag-label`).hidden=!0,P(`bars`).querySelector(`.drop-preview`)?.remove()}function Na(e,t,n){let r=P(`drag-label`),i=n.rest?`Pausa · `+Gi(n.rest):x[n.key][0];r.hidden=!1,r.textContent!==i&&(r.textContent=i);let a=r.offsetWidth/2+6;r.style.left=Math.max(a,Math.min(innerWidth-a,t.clientX))+`px`,r.style.top=(t.clientY>68?t.clientY-25:t.clientY+55)+`px`,P(`bars`).querySelector(`.drop-preview`)?.remove(),e.insertAdjacentHTML(`beforeend`,`<circle class="drop-preview" cx="${33+n.tick*307/L.bars[n.bar].length}" cy="${n.y??qt(n.key)}" r="7" fill="#73b896" stroke="#25543b" pointer-events="none"/>`)}P(`bars`).onclick=e=>{let t=e.target.closest(`[data-copy-bar],[data-paste-bar]`);if(!t||B)return;let n=t.hasAttribute(`data-copy-bar`),r=Number(n?t.dataset.copyBar:t.dataset.pasteBar);Q(async()=>{if(!L.bars[r])return;if(n){ia=zr(F,L,r),X(),q(`Battuta `+Bi(r)+` copiata. Scegli dove incollarla.`);return}if(!ia)return;let{events:e,...t}=Br(F,L,r,ia);await $(e,null,F.grid,t),q(`Groove incollato nella battuta `+Bi(r))})},P(`bars`).onpointerdown=e=>{if(e.button!==0||H)return;let t=e.target.closest(`.staff`);if(!t)return;if(Ni){H={id:e.pointerId},t.setPointerCapture(e.pointerId),Ea(t,e);return}let n=Oa(t,e),r=307*L.q/(2*L.bars[n.bar].length),i=e.target.closest(`[data-rest-target]`),a=Di.get(n.bar).filter(e=>Math.abs(e.x-n.x)<=r).map(e=>({...e,distance:Math.hypot((e.x-n.x)*.84,e.y-n.y)})).filter(e=>e.distance<10).sort((e,t)=>e.distance-t.distance),o=Math.max(2,3*t.getBoundingClientRect().width/350),s=i?Di.get(n.bar)[Number(i.dataset.restTarget)]:a[0];H={id:e.pointerId,svg:t,hit:s?.hit,rest:ra&&s?.rest?.implicit?void 0:s?.rest,x:e.clientX,y:e.clientY,pitchThreshold:o,drag:!1},(H.hit||ra)&&!B&&!K&&ai().catch(J),t.setPointerCapture(e.pointerId)},P(`bars`).addEventListener(`touchstart`,e=>{e.touches.length===1&&(H?.hit||H?.rest)&&!B&&!K&&!Ni&&e.cancelable&&e.preventDefault()},{passive:!1}),P(`bars`).onpointermove=e=>{if(Ni){H&&H.id!==e.pointerId||Ea(document.elementFromPoint(e.clientX,e.clientY)?.closest(`.staff`),e);return}if(H?.id!==e.pointerId||B||K||!H.hit&&!H.rest||((Math.hypot(e.clientX-H.x,e.clientY-H.y)>6||Math.abs(e.clientY-H.y)>=H.pitchThreshold)&&(H.drag=!0),!H.drag))return;let t=document.elementFromPoint(e.clientX,e.clientY)?.closest(`.staff`);if(!t){Ma();return}if(H.rest){Na(t,e,Aa(H,t,e));return}let n=ka(H,t,e);Na(t,e,n),H.previewKey!==n.key&&(H.previewKey=n.key,ui(n.key,H.hit.touch).catch(J))},P(`bars`).onpointerleave=()=>{Ni&&P(`bars`).querySelector(`.start-preview`)?.remove()},P(`bars`).onpointercancel=()=>{H=null,Ma(),ci(),X()},P(`bars`).onpointerup=e=>{if(H?.id!==e.pointerId)return;let t=H,{hit:n,rest:r,drag:i,x:a,y:o}=t;H=null,Ma();let s=document.elementFromPoint(e.clientX,e.clientY)?.closest(`.staff`);if(Ni){s?Da(Ta(s,e).t):Ea(null,e);return}if(!s||!i&&Math.hypot(e.clientX-a,e.clientY-o)>8){X();return}let c=Oa(s,e);if(B){sa(L.bars[c.bar].start);return}if(K){ya(c.t,c.key);return}if(i&&r){let n=Aa(t,s,e);ta(!0),z=r.id,U=null,ja(r,n.time,n.voice);return}if(i&&n){U=null;let{time:r,key:i}=ka(t,s,e);ta(!0),r<F.duration?(Sa(n,i,r),i!==t.previewKey&&ui(i,n.touch).catch(J)):X();return}if(ra&&r){ta(!0),z=r.id,X();return}if(ra&&n&&qt(n.instrument)===qt(c.key)){Pa(n);return}if(ra){let e=P(`compose-kit`).value,t=e===`staff`||e===`staff-open`?c.key===`hi_hat_closed`&&e===`staff-open`?`hi_hat_open`:c.key:e;c.t<F.duration&&Fa(c.t,t);return}let l=performance.now(),u=U&&l-U.now<375&&Math.hypot(e.clientX-U.x,e.clientY-U.y)<16,d=u&&U.implicit,f=d||u&&U.bar===c.bar&&U.tick===c.tick&&U.key===c.key;if(d&&(c=U.location),U=f?null:{now:l,bar:c.bar,tick:c.tick,key:c.key,x:e.clientX,y:e.clientY,implicit:r?.implicit,location:c},r&&!d)ta(!0),z=r.id,S({instrument:P(`instrument`).value},F)!==r.voice&&(P(`instrument`).value=r.voice===`drums`?`snare`:`hi_hat_closed`),X();else if(f&&(d||!n||qt(n.instrument)!==qt(c.key))&&c.t<F.duration){let e=c.key===`hi_hat_closed`&&P(`instrument`).value===`hi_hat_open`?`hi_hat_open`:c.key;ta(!0),Fa(c.t,e)}else n?Pa(n):(z=null,sa(Math.min(F.duration,c.t),!1))};function Pa(e){ta(!0),z=e.id,X(),ui(e.instrument,e.touch).catch(J)}function Fa(e,t){let n={id:crypto.randomUUID(),time:e,instrument:t,velocity:96,snap_grid:F.grid??16};Q(()=>{let e=ma(n);if(e.hits.some(e=>e.instrument===t))ui(t).catch(J);else return n.written=e.hits.length?e.hits[0].written:qi||(it.includes(F.grid)?L.q:void 0),va(n,e),ui(t).catch(J),$([...F.events,n],n.id)})}function Ia(e,t){P(`dialog-title`).textContent=e,P(`dialog-body`).replaceChildren();for(let e of t){let t=document.createElement(`button`);t.className=`choice`,t.innerHTML=w(e.icon)+E(e.text)+(e.detail?`<small>`+E(e.detail)+`</small>`:``),t.onclick=Y(()=>(P(`dialog`).close(),e.go())),P(`dialog-body`).append(t)}P(`dialog`).open||P(`dialog`).showModal()}P(`snare-roll`).onclick=()=>{let e=G(),t=F;if(B||e?.instrument!==`snare`)return;Z(),wa(!1),Ia(`Rullata in trentaduesimi`,[]);let n=P(`dialog-body`);n.innerHTML=`<p class="roll-help">Il rullante selezionato è il primo colpo. Otto trentaduesimi occupano un quarto.</p>
    <form class="roll-form"><label for="roll-count">Numero di colpi</label><input id="roll-count" type="number" inputmode="numeric" min="2" max="32" value="4" required><button type="submit">Scrivi rullata</button></form>
    <button id="roll-detect" class="choice" ${ji?``:`hidden`}>Rileva dalla batteria isolata</button>
    <p id="roll-status" class="roll-help" role="status"></p><button id="roll-apply" class="choice" hidden></button>`;let r=P(`roll-status`),i=P(`roll-detect`),a=P(`roll-apply`),o=()=>P(`dialog`).open&&r.isConnected,s=async(n,i)=>{try{await Q(async()=>{if(o()){if(t!==F)throw Error(`Lo spartito è cambiato. Seleziona di nuovo il primo colpo.`);await $(n(),e.id,32),P(`dialog`).close(),q(`Rullata di `+i+` colpi · Griglia 1/32`)}})}catch(e){o()&&(r.textContent=e.message)}};n.querySelector(`form`).onsubmit=n=>{n.preventDefault();let r=P(`roll-count`).valueAsNumber;s(()=>Ir(t,e.id,r),r)},i.onclick=async()=>{i.disabled=!0,r.textContent=`Ascolto il passaggio sulla traccia di batteria…`;try{let n=await u(`audio`,[I,`drums`]);if(!n)throw Error(`La batteria isolata non è disponibile su questo dispositivo.`);let{scanStemRoll:i}=await k(async()=>{let{scanStemRoll:e}=await import(`./scan-roll-Bf6bFzN7.js`);return{scanStemRoll:e}},__vite__mapDeps([2,3,1])),c=await i(n,t,e.time);if(!o())return;if(!c.length)throw Error(`Nessuna sequenza regolare di trentaduesimi rilevata qui. Puoi indicare il numero di colpi.`);r.textContent=`Da `+c[0].time.toLocaleString(`it`,{maximumFractionDigits:3})+` a `+c.at(-1).time.toLocaleString(`it`,{maximumFractionDigits:3})+` s`,a.hidden=!1,a.textContent=`Applica `+c.length+` colpi rilevati`,a.onclick=()=>s(()=>Lr(t,c),c.length)}catch(e){o()&&(r.textContent=e.message,i.disabled=!1)}}};async function La(e,t=!0){await Fi,wa(!1),ia=null,ta(!1),xt(e.project),Z(),pi(0),V=null,R=0,z=null,B=!1,ra=e.project.mode===`composition`,Ji=0,P(`compose-kit`).value=`staff`,K=!1,qi=0,Ti=[],Ei=[],Ii&&=(await Ii.release(),null),I=e.id,vi=m(e),F=e.project,xi=null,Si=``;let[n,r]=await Promise.all([g(`audio`,[I,`drums`]),g(`audio`,I)]);ji=n,r&&(Si=F.original_name||`Originale`),wi=ji,Ci=ji||r,ea(),X(),await h(`settings`,`active`,I),t&&yi.go(`studio`)}async function Ra(e,t=!1){if(Ci===e&&wi===t)return;let n=N()||Mi;Z(),Ci=e,wi=t,xi=null,X(),n&&await ca()}async function za(){let e=[{text:`Suoni dello spartito`,detail:Ci?``:`Attivi`,icon:`drum`,go:()=>Ra(!1)}];ji&&e.push({text:`Batteria isolata`,detail:Ci&&wi?`Attiva`:``,icon:`audio-lines`,go:()=>Ra(!0,!0)}),Si&&e.push({text:`Canzone originale`,detail:Si,icon:`music-2`,go:()=>Ra(!0)}),ji&&Si||e.push({text:`Abbina una traccia audio`,icon:`headphones`,go:()=>P(`audio-file`).click()}),Ia(`Sorgente audio`,e)}async function Ba(e){if(Ai)return;let t=new AbortController;Ai=t;let n=P(`import-progress`),r=(e,t,n)=>{P(`import-phase`).textContent=e,P(`import-meter`).value=t;let r=n>=60?Math.ceil(n/60)+` min`:Math.max(1,Math.ceil(n))+` s`;P(`import-detail`).textContent=Number.isFinite(n)&&n>0?`Separazione · circa `+r+` rimanenti`:`Analisi sul dispositivo`};P(`import-title`).textContent=e.file.name,P(`cancel-import`).disabled=!1,r(`Preparazione del brano`,0),Z(),xi=null,n.showModal();let i=jr(P(`import-message`)),a;if(navigator.wakeLock)try{a=await navigator.wakeLock.request(`screen`)}catch{}try{await Fi,await h(`settings`,`pending-song`,e);let{analyzeSong:n}=await k(async()=>{let{analyzeSong:e}=await import(`./import-song-DIKVKVFF.js`);return{analyzeSong:e}},[]),i=await n(e.file,t.signal,r,e.separation,v,e.sensitivity);t.signal.throwIfAborted(),e.sourceUrl&&(i.project.source_url=e.sourceUrl);let a={id:e.id,project:i.project};xt(a.project),P(`cancel-import`).disabled=!0,r(`Salvataggio dello spartito`,.99),await La(await ne(a,e.file,i.stem)),a.project.events.length?i.rollCheckUnavailable?q(`Spartito pronto. Verifica approfondita delle rullate non disponibile per questa importazione.`):a.project.duration>=8&&a.project.bar_source===`estimated`?q(`Spartito pronto · battute stimate dai colpi di batteria.`):q(`Spartito pronto per la modifica.`):q(`Nessun colpo rilevato. Puoi aggiungerlo sul rigo.`)}catch(e){if(t.signal.aborted)await ee(),q(`Importazione annullata.`);else throw e}finally{i(),Ai=null,n.close(),await a?.release(),window.location.hash&&window.location.hash!==`#repertorio`||await yi.render()}}P(`cancel-import`).onclick=()=>Ai?.abort(),P(`import-progress`).oncancel=e=>{e.preventDefault(),P(`cancel-import`).disabled||Ai?.abort()};var Va=Or({pause:Z,async importFile(e,t,n,r){try{if(/\.midi?$/i.test(e.name)||/audio\/(x-)?midi/i.test(e.type)){let{midiScore:n}=await k(async()=>{let{midiScore:e}=await import(`./midi-import-B0euCMKK.js`);return{midiScore:e}},__vite__mapDeps([4,1])),r=await n(e);t&&(r.source_url=t),xt(r);let i={id:crypto.randomUUID(),project:r};await La(await h(`scores`,i.id,i))}else await Ba({id:crypto.randomUUID(),file:e,sourceUrl:t,separation:n,sensitivity:r})}catch(e){J(e)}}});function Ha(){Z(),Ia(`Scrivi uno spartito`,[]);let e=P(`dialog-body`);e.innerHTML=`<form class="tempo-form compose-form"><label>Titolo<input name="title" maxlength="120" value="Nuovo spartito" required></label><label>Tempo (♩ BPM)<input name="bpm" type="number" min="10" max="500" step=".01" value="120" required></label><label>Metrica<select name="meter" aria-label="Metrica"><option>4/4</option><option>3/4</option><option>6/8</option></select></label><label>Battute<input name="bars" type="number" min="1" max="512" value="4" required></label><button type="submit">Crea spartito</button></form>`;let t=e.firstElementChild;t.elements.title.select(),t.onsubmit=e=>{e.preventDefault(),ai().catch(J);let n=t.elements,r=n.title.value.trim()||`Nuovo spartito`,i=n.meter.value,[a,o]=i.split(`/`).map(Number),s=n.bpm.valueAsNumber,c={version:1,name:r,score_title:r,mode:`composition`,duration:n.bars.valueAsNumber*a*4/o*60/s,meter:i,bpm:s,grid:16,events:[],automatic:[]},l={id:crypto.randomUUID(),project:c},u=t.querySelector(`button`);u.disabled=!0,Y(async()=>{try{xt(c),await Fi,await La(await h(`scores`,l.id,l)),P(`dialog`).close()}finally{u.disabled=!1}})()}}P(`import-pdf`).onclick=()=>{P(`create-sheet`).close(),P(`pdf-file`).click()},P(`pdf-file`).onchange=Y(async e=>{let t=e.target.files[0];if(e.target.value=``,!t)return;Z();let n=await k(()=>import(`./pdf-viewer-DUs0fH-x.js`),[]),r=await n.importPdf(t);yi.go(`repertorio`),await n.openPdf(r)}),P(`compose-new`).onclick=()=>{P(`create-sheet`).close(),Ha()},P(`compose-kit`).innerHTML=`<option value="staff">Dal rigo</option><option value="staff-open">Dal rigo · HH aperto</option><optgroup label="Scrivi sempre questo strumento">`+gi.filter(e=>e!==`unknown`).map(e=>`<option value="${e}">Fisso · ${x[e][0]}</option>`).join(``)+`</optgroup>`,P(`compose-kit`).onchange=()=>{let e=P(`compose-kit`).value;e!==`staff`&&ui(e===`staff-open`?`hi_hat_open`:e).catch(J)},P(`compose-pen`).onclick=()=>{ra=K||!ra,z=null,K=!1,X()},P(`extend-score`).onclick=()=>Q(async()=>{let e=F.duration,t=L.bars.at(-1);await $(F.events,null,F.grid,{duration:t.end+(t.end-t.start)}),sa(e)});function Ua(e){return Sr({user:e,pause:()=>{Z(),wa(!1)},notify:q,active:()=>I,sourceLink:()=>F?.source_url,create:Va,compose:Ha,resume:Ba,openDemo:async()=>{let e=await u(`scores`,`pocket-study`);e||=await h(`scores`,`pocket-study`,{id:`pocket-study`,project:wt()}),await La(e)},barInfo:()=>{let e=Qi(),t=L.bars[e];return{time:t.start,number:t.number,max:e+1}},numberBar:async e=>{await Fi;let t=M(),n=e===null?L.firstComplete:kt(F,t,e);if(await Q(()=>$(F.events,z,F.grid??16,{first_numbered_bar:n})),F.first_numbered_bar!==n)throw Error(`Impossibile salvare la numerazione.`);sa(t),yi.go(`studio`)},open:async e=>{if(await Fi,e.project.mode===`pdf`)return Z(),(await k(async()=>{let{openPdf:e}=await import(`./pdf-viewer-DUs0fH-x.js`);return{openPdf:e}},[])).openPdf(e);e.id===I&&m(e)===vi?yi.go(`studio`):await La(e)}})}P(`project-file`).onchange=Y(async e=>{let t=e.target.files[0];if(e.target.value=``,!t)return;let n;try{n=JSON.parse(await t.text())}catch{throw Error(`Scegli un file progetto .drums.`)}xt(n);let r={id:crypto.randomUUID(),project:n};await La(await h(`scores`,r.id,r))}),P(`audio-file`).onchange=Y(async e=>{let t=e.target.files[0];if(e.target.value=``,!t)return;let n=I,r=(Li.get(n)??Promise.resolve()).catch(()=>{}).then(async()=>{let e=await di(t);await h(`audio`,n,t),I===n&&(Z(),xi=e,Ci=!0,wi=!1,Si=t.name,X())});Li.set(n,r);try{await r}finally{Li.get(n)===r&&Li.delete(n)}}),P(`source`).onclick=Y(za),P(`original-source`).onclick=Y(()=>Si?Ra(!0):P(`audio-file`).click()),P(`drums-source`).onclick=Y(()=>Ra(!0,!0)),P(`first-bar`).onclick=()=>{Z(),wa(!Ni)},P(`cancel-placement`).onclick=()=>{wa(!1),P(`first-bar`).focus()},P(`use-playhead`).onclick=()=>Da(M()),P(`pickup`).onclick=()=>{let e=G();e&&!B&&(Z(),wa(!1),Q(async()=>{let t=F.events.find(t=>t.id===e.id);if(!t)return;let n=Dt(F,t.time);await $(F.events,t.id,F.grid??16,n),sa(t.time);let r=L.bars[n.first_numbered_bar].start;q(`Colpo sul levare del 4 · Battuta 1 a `+r.toLocaleString(`it`,{maximumFractionDigits:2})+` s`)}))};async function Wa(){if(Ai)return;let e=I,t=new AbortController,n=P(`import-progress`);Ai=t,P(`cancel-import`).disabled=!1,P(`import-title`).textContent=`Battute del brano`,P(`import-detail`).textContent=`Analisi sul dispositivo`;let r=(e,t)=>{P(`import-phase`).textContent=e,P(`import-meter`).value=t};r(`Apertura della traccia originale`,0),n.showModal();try{if(await Fi,I!==e)return;let n=await u(`audio`,e);if(!n)throw Error(`Abbina la canzone originale dal menu delle sorgenti audio.`);let i=F,{analyzeBarLines:a}=await k(async()=>{let{analyzeBarLines:e}=await import(`./import-song-DIKVKVFF.js`);return{analyzeBarLines:e}},[]),{bpm:o,meter:s,bar_times:c,duration:l}=i,d=await a(n,{events:[...i.events].sort((e,t)=>e.time-t.time),bpm:o,meter:s,bar_times:c,duration:l},t.signal,r);t.signal.throwIfAborted(),P(`cancel-import`).disabled=!0,await Q(async()=>{if(I!==e||F!==i)throw Error(`Lo spartito è cambiato durante l’analisi. Riapri Allinea battute per riprovare.`);await $(F.events,z,F.grid??16,Ot(F,d)),q(`Battute rilevate sul brano originale · `+d.bpm.toFixed(1)+` BPM`)})}catch(e){t.signal.aborted?q(`Analisi annullata.`):J(e)}finally{Ai=null,n.close()}}async function Ga(){let e=F,t=I,n=P(`dialog`);Z(),Ia(`Sensibilità dei colpi`,[]);let r=P(`dialog-body`);r.innerHTML=Vt(`score-sensitivity`)+`<p id="sensitivity-count" role="status"></p><button class="mint-button" id="apply-sensitivity">Applica allo spartito</button>`;let i=P(`score-sensitivity`),a=P(`sensitivity-count`),o=P(`apply-sensitivity`),s=e.detection,c=()=>t===I&&F===e&&n.open&&i.isConnected;function l(t,n=[],r=``){if(!s)return;let i=Pt(e,t,s),o=i.events.length+` colpi sullo spartito`;if(n.length){let t=new Set(n),a=e=>e.filter(e=>t.has(e.instrument)).length;o+=` · `+r+` `+a(e.events)+` → `+a(i.events)}return a.textContent=o,i}let d=Ht(`score-sensitivity`,l);if(d.load(s??{level:100},G()?.instrument),!s){d.disable(!0),o.disabled=!0,a.textContent=`Lettura della batteria già separata…`;try{let{rankSavedStem:n}=await k(async()=>{let{rankSavedStem:e}=await import(`./rank-saved-stem-CQ9NSBVX.js`);return{rankSavedStem:e}},[]),r=await u(`audio`,[t,`drums`]);if(!c())return;if(!r)throw Error(`Reimporta il brano per regolare la sensibilità.`);let i=await n(r,e);if(!c())return;s={level:100,minimum:i,excluded:[]},d.disable(!1),o.disabled=!1}catch(e){c()&&(a.textContent=e.message);return}}d.refresh(),o.onclick=Y(async()=>{if(!c())return;let r=l(d.read());n.close(),await Q(()=>{if(t!==I||F!==e)throw Error(`Lo spartito è cambiato. Riapri la sensibilità.`);if(!(e.detection&&Mt(r.detection,e.detection)))return $(r.events,r.events.some(e=>e.id===z)?z:null,F.grid,{detection:r.detection})})})}P(`align-bars`).onclick=()=>{Z(),wa(!1);let e=M(),t=G(),n=e=>Q(()=>$(F.events,z,F.grid??16,Tt(F,e))),r=[];(F.detection||ji&&F.automatic.length)&&r.push({text:`Sensibilità di rilevamento`,icon:`sliders-horizontal`,detail:F.detection?F.detection.level+`% generale · regola per strumento`:`Regola i colpi dalla batteria isolata`,go:Ga}),[`4/4`,`6/8`].includes(F.meter)&&Si&&r.push({text:`Rileva battute dall’originale`,detail:`Beat This! · ascolta la pulsazione di tutta la canzone`,icon:`audio-lines`,go:Wa}),t&&r.push({text:`Il colpo selezionato è sull’uno`,detail:x[t.instrument][0]+` · `+t.time.toFixed(2)+` s`,icon:`drum`,go:()=>n(t.time)}),e<F.duration&&r.push({text:`L’uno è al cursore`,detail:e.toFixed(2)+` s`,icon:`list-music`,go:()=>n(e)}),F.meter===`4/4`&&r.push({text:`Ricalcola dal ritmo`,detail:`Aggiorna BPM e battute dai colpi salvati`,icon:`list-music`,go:()=>Q(async()=>{let{estimateTiming:e}=await k(async()=>{let{estimateTiming:e}=await import(`./transcribe-B9egfNhk.js`);return{estimateTiming:e}},__vite__mapDeps([3,1])),t=e([...F.events].sort((e,t)=>e.time-t.time),F.duration);if(!t.bar_times)throw Error(`Colpi insufficienti. Indica l’uno sullo spartito.`);await $(F.events,z,F.grid??16,Ot(F,t)),q(`Battute ricalcolate · `+t.bpm.toFixed(1)+` BPM`)})}),Ia(`Allinea battute`,r)},P(`close`).onclick=()=>P(`dialog`).close(),P(`dialog`).onclick=e=>{if(e.target===P(`dialog`)){let t=e.target.getBoundingClientRect();(e.clientX<t.left||e.clientX>t.right||e.clientY<t.top||e.clientY>t.bottom)&&e.target.close()}},P(`play`).onclick=Y(ca),P(`rewind`).onclick=()=>sa(L.bars[Qi()].start),P(`seek`).oninput=e=>sa(+e.target.value),P(`loop`).onclick=()=>{V=V===null?Qi():null,N()&&mi(F.events,M(),$i()),X()},P(`studio`).onclick=Y(()=>ua(!1)),P(`live`).onclick=Y(()=>ua(!0)),P(`previous`).onclick=()=>sa(L.bars[Math.max(0,R-W())].start),P(`next`).onclick=()=>sa(L.bars[Math.min(L.bars.length-1,R+W())].start);function Ka(e){Q(()=>{if((F.grid??16)!==e)return $(F.events,z,e)})}function qa(e){F.mode===`composition`&&e!==F.bpm?(Z(),Q(()=>{let t=F.bpm/e,n=e=>e?.map(e=>({...e,time:e.time*t}));return $(n(F.events),z,F.grid,{bpm:e,duration:F.duration*t,bar_times:F.bar_times?.map(e=>e*t),rests:n(F.rests),hidden_rests:n(F.hidden_rests)})})):e!==Number(F.bpm.toFixed(2))&&Q(()=>$(F.events,z,F.grid,St(F,e)))}P(`inline-grid`).onchange=e=>Ka(Number(e.target.value)),P(`grid`).onclick=()=>Ia(`Griglia spartito`,at.map(e=>({text:ot(e)+(it.includes(e)?` · Terzina`:``),icon:`settings-2`,detail:(F.grid??16)===e?`Attiva`:``,go:()=>Ka(e)}))),P(`inline-bpm`).onchange=e=>{let t=e.target;if(!t.value||!t.validity.valid){t.value=Number(F.bpm.toFixed(2)),q(`Scegli un tempo tra 10 e 500 BPM.`);return}let n=Number(t.valueAsNumber.toFixed(2));t.value=n,qa(n)},P(`inline-bpm`).onkeydown=e=>{e.key===`Escape`&&(e.target.value=Number(F.bpm.toFixed(2))),(e.key===`Enter`||e.key===`Escape`)&&e.target.blur()},P(`tempo`).onclick=()=>{Z(),Ia(`Tempo dello spartito`,[]);let e=P(`dialog-body`);e.innerHTML=`<form class="tempo-form"><label for="tempo-input">Tempo (BPM)</label><input id="tempo-input" type="number" inputmode="decimal" min="10" max="500" step=".01" required><p>Il tempo ridisegna la griglia attorno alla battuta 1. I colpi restano sincronizzati con l’audio.</p><button type="submit">Applica tempo</button></form>`,F.mode===`composition`&&(e.querySelector(`p`).textContent=`Le note e le pause mantengono la loro posizione nella battuta.`);let t=P(`tempo-input`);t.value=Number(F.bpm.toFixed(2)),t.focus(),t.select(),e.firstElementChild.onsubmit=e=>{e.preventDefault();let n=t.valueAsNumber;P(`dialog`).close(),qa(n)}};function Ja(e,t){if(e.measure){let n=L.bars[Wi(e).bar+t];return n?.length===L.full?n.start:null}return Ct(L,e.time,t,F.duration)}function Ya(e){let t=G()??Ui();if(!t)return;let n=Ja(t,e);n!==null&&(t.instrument?Sa(t,t.instrument,n):ja(t,n,t.voice))}P(`earlier`).onclick=()=>Ya(-1),P(`later`).onclick=()=>Ya(1),P(`undo`).onclick=()=>pa(),P(`redo`).onclick=()=>pa(!0),P(`remove`).onclick=xa,P(`figure-value`).onchange=e=>{e.target.value===`group`?(X(),ga()):_a(Number(e.target.value))};function Xa(e){let t=G()??Ui(),n=(t?t.voice?t.written:ma(t).value:Yi()||L.q)*e;ut.includes(n)&&_a(n)}P(`shorter`).onclick=()=>Xa(.5),P(`longer`).onclick=()=>Xa(2),P(`convert-figure`).onclick=ba,P(`compose-rest-value`).onchange=e=>_a(Number(e.target.value)),P(`compose-rest`).onclick=P(`write-rest`).onclick=()=>{Z(),wa(!1),K=!K,z=null,X()},P(`note-touch`).onchange=e=>{let t=z,n=e.target.value||void 0;Q(()=>{let e=F.events.find(e=>e.id===t);if(e&&n!==e.touch)return ui(e.instrument,n).catch(J),$(F.events.map(e=>e.id===t?{...e,touch:n}:e),t)})},P(`instrument`).onchange=e=>{let t=G(),n=e.target.value;t&&(Sa(t,n),ui(n,t.touch).catch(J))},document.onkeydown=e=>{document.querySelector(`dialog[open]`)||(K&&e.key===`Escape`?(e.preventDefault(),K=!1,X()):Ni&&e.key===`Escape`?(e.preventDefault(),wa(!1),P(`first-bar`).focus()):!F||document.body.classList.contains(`section-open`)||P(`create-sheet`).open||[`INPUT`,`TEXTAREA`].includes(e.target.tagName)||P(`dialog`).open||P(`import-progress`).open||(!B&&(e.metaKey||e.ctrlKey)&&e.key.toLowerCase()===`z`?(e.preventDefault(),pa(e.shiftKey)):e.target.tagName!==`SELECT`&&(e.code===`Space`&&e.target.tagName!==`BUTTON`&&(e.preventDefault(),Y(ca)()),!B&&z&&!e.metaKey&&!e.ctrlKey&&!e.altKey&&[`+`,`-`].includes(e.key)&&(e.preventDefault(),Xa(e.key===`+`?2:.5)),!B&&[`Backspace`,`Delete`].includes(e.key)&&(e.preventDefault(),xa()))))};for(let e of[_i,Ri,zi])e.onchange=()=>{if(!F)return;let e=G()??Ui(),t=e&&!N()?Wi(e).bar:Qi();R=Math.floor(t/W())*W(),X()};document.addEventListener(`visibilitychange`,()=>{document.hidden&&F&&Z()});async function Za(){let e=await Wn().catch(e=>(J(e),null));a(e?.id??null),yi=Ua(e),[`#studio`,`#numerazione`].includes(window.location.hash)&&window.history.replaceState(null,``,window.location.pathname+window.location.search),await yi.render(),window.addEventListener(`score-conflict`,()=>q(`Due versioni modificate. Trovi la copia locale nel repertorio.`)),window.addEventListener(`remote-score`,async e=>{if(e.detail!==I||(await Fi,I!==e.detail))return;let t=await u(`scores`,I);if(t&&m(t)!==vi){if(N()){q(`Versione aggiornata disponibile nel repertorio.`);return}await La(t,!1)}}),hr()}Za().catch(J);export{k as a,Pt as c,h as d,te as f,er as i,C as l,Fr as n,fn as o,tr as r,dn as s,Yr as t,u};