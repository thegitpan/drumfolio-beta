const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["assets/export-pdf-CHjBrJFp.js","assets/rolldown-runtime-BWaJ3C7D.js","assets/export-music-us2DyRUl.js","assets/esm-B-glVamg.js","assets/import-song-P03r795x.js","assets/fft-Dw-X5UrC.js","assets/midi-import-CLwnoems.js","assets/Midi-i8bjmdDd.js","assets/scan-roll-BT9sxGyN.js","assets/transcribe-71ClO-Xs.js"])))=>i.map(i=>d[i]);
(function(){let e=document.createElement(`link`).relList;if(e&&e.supports&&e.supports(`modulepreload`))return;for(let e of document.querySelectorAll(`link[rel="modulepreload"]`))n(e);new MutationObserver(e=>{for(let t of e)if(t.type===`childList`)for(let e of t.addedNodes)e.tagName===`LINK`&&e.rel===`modulepreload`&&n(e)}).observe(document,{childList:!0,subtree:!0});function t(e){let t={};return e.integrity&&(t.integrity=e.integrity),e.referrerPolicy&&(t.referrerPolicy=e.referrerPolicy),t.credentials=e.crossOrigin===`use-credentials`?`include`:e.crossOrigin===`anonymous`?`omit`:`same-origin`,t}function n(e){if(e.ep)return;e.ep=!0;let n=t(e);fetch(e.href,n)}})();var e={separation:`Separazione della batteria`,acoustic:`Rilevamento acustico`,onsets:`Riconoscimento neurale dei colpi`,timing:`Rilevamento delle battute`,eighths:`Verifica degli ottavi`,profile:`Profilo timbrico`,cymbals:`Riconoscimento dei piatti`,kickSnare:`Cassa e rullante`,crashOverlap:`Separazione dei crash sovrapposti`,notation:`Scrittura dello spartito`},t=e=>Object.values(e??{}).some(e=>e?.state===`failed`);function n({state:e,save:t,jump:n}){let r=e=>document.getElementById(e),i=r(`song-sections`),a=r(`section-bar`),o=r(`section-name`),s=r(`section-list`),c=i.querySelector(`form`),l;function u(){let{project:t,map:l,live:d}=e();o.value=t.sections?.[a.value]??``,r(`section-remove`).hidden=!o.value,c.hidden=d,s.replaceChildren();for(let[e,r]of l.bars.entries()){let c=t.sections?.[r.number];if(!c)continue;let l=document.createElement(`button`);l.className=`choice`,l.textContent=r.number+` · `+c,l.onclick=()=>{d?(i.close(),n(e)):(a.value=String(r.number),u(),o.focus())},s.append(l)}s.children.length||(s.textContent=d?`Aggiungi le sezioni in Studio.`:`Nessuna sezione salvata.`)}async function d(n){let s=e();if(s.session!==l){i.close();return}let c=o.value.trim();if(!c&&!n)return;let d={...s.project.sections};n?delete d[a.value]:d[a.value]=c;try{await t(d),e().session===l?u():i.close()}catch(e){r(`section-error`).textContent=e.message}}c.onsubmit=e=>{e.preventDefault(),d(!1)},r(`section-remove`).onclick=()=>d(!0),a.onchange=u,r(`section-close`).onclick=()=>i.close();function f(){let t=e();l=t.session,a.replaceChildren();for(let e of t.map.bars)e.number>0&&a.add(new Option(`Battuta `+e.number,String(e.number)));a.value=String(Math.max(1,t.map.bars[t.index].number)),r(`section-error`).textContent=``,u(),i.showModal()}r(`open-sections`).onclick=f,r(`study-sections`).onclick=()=>{r(`study-dialog`).close(),f()}}var r;(function(e){e.Unimplemented=`UNIMPLEMENTED`,e.Unavailable=`UNAVAILABLE`})(r||={});var i=class extends Error{constructor(e,t,n){super(e),this.message=e,this.code=t,this.data=n}},a=e=>e?.androidBridge?`android`:e?.webkit?.messageHandlers?.bridge?`ios`:`web`,o=e=>{let t=e.CapacitorCustomPlatform||null,n=e.Capacitor||{},o=n.Plugins=n.Plugins||{},s=()=>t===null?a(e):t.name,c=()=>s()!==`web`,l=e=>!!(f.get(e)?.platforms.has(s())||u(e)),u=e=>n.PluginHeaders?.find(t=>t.name===e),d=t=>e.console.error(t),f=new Map;return n.convertFileSrc||=e=>e,n.getPlatform=s,n.handleError=d,n.isNativePlatform=c,n.isPluginAvailable=l,n.registerPlugin=(e,a={})=>{let c=f.get(e);if(c)return console.warn(`Capacitor plugin "${e}" already registered. Cannot register plugins twice.`),c.proxy;let l=s(),d=u(e),p,m=async()=>(!p&&l in a?p=p=typeof a[l]==`function`?await a[l]():a[l]:t!==null&&!p&&`web`in a&&(p=p=typeof a.web==`function`?await a.web():a.web),p),h=(t,a)=>{if(d){let r=d?.methods.find(e=>a===e.name);if(r)return r.rtype===`promise`?t=>n.nativePromise(e,a.toString(),t):(t,r)=>n.nativeCallback(e,a.toString(),t,r);if(t)return t[a]?.bind(t)}else if(t)return t[a]?.bind(t);else throw new i(`"${e}" plugin is not implemented on ${l}`,r.Unimplemented)},g=t=>{let n,a=(...a)=>{let o=m().then(o=>{let s=h(o,t);if(s){let e=s(...a);return n=e?.remove,e}throw new i(`"${e}.${t}()" is not implemented on ${l}`,r.Unimplemented)});return t===`addListener`&&(o.remove=async()=>n()),o};return a.toString=()=>`${t.toString()}() { [capacitor code] }`,Object.defineProperty(a,"name",{value:t,writable:!1,configurable:!1}),a},_=g(`addListener`),ee=g(`removeListener`),te=(e,t)=>{let n=_({eventName:e},t).then(e=>e),r=async()=>{let t=await n;await ee({eventName:e,callbackId:t})},i=new Promise(e=>n.then(()=>e({remove:r})));return i.remove=async()=>{console.warn(`Using addListener() without 'await' is deprecated.`),await r()},i},ne=new Proxy({},{get(e,t){switch(t){case`$$typeof`:return;case`toJSON`:return()=>({});case`addListener`:return d?te:_;case`removeListener`:return ee;default:return g(t)}}});return o[e]=ne,f.set(e,{name:e,proxy:ne,platforms:new Set([...Object.keys(a),...d?[l]:[]])}),ne},n.Exception=i,n.DEBUG=!!n.DEBUG,n.isLoggingEnabled=!!n.isLoggingEnabled,n},s=(e=>e.Capacitor=o(e))(typeof globalThis<`u`?globalThis:typeof self<`u`?self:typeof window<`u`?window:typeof global<`u`?global:{}),c=s.registerPlugin,l=class{constructor(){this.listeners={},this.retainedEventArguments={},this.windowListeners={}}addListener(e,t){let n=!1;this.listeners[e]||(this.listeners[e]=[],n=!0),this.listeners[e].push(t);let r=this.windowListeners[e];return r&&!r.registered&&this.addWindowListener(r),n&&this.sendRetainedArgumentsForEvent(e),Promise.resolve({remove:async()=>this.removeListener(e,t)})}async removeAllListeners(){this.listeners={};for(let e in this.windowListeners)this.removeWindowListener(this.windowListeners[e]);this.windowListeners={}}notifyListeners(e,t,n){let r=this.listeners[e];if(r)r.forEach(e=>e(t));else if(n){let n=this.retainedEventArguments[e];n||=[],n.push(t),this.retainedEventArguments[e]=n}}hasListeners(e){return!!this.listeners[e]?.length}registerWindowListener(e,t){this.windowListeners[t]={registered:!1,windowEventName:e,pluginEventName:t,handler:e=>{this.notifyListeners(t,e)}}}unimplemented(e=`not implemented`){return new s.Exception(e,r.Unimplemented)}unavailable(e=`not available`){return new s.Exception(e,r.Unavailable)}async removeListener(e,t){let n=this.listeners[e];if(!n)return;let r=n.indexOf(t);r!==-1&&this.listeners[e].splice(r,1),this.listeners[e].length||this.removeWindowListener(this.windowListeners[e])}addWindowListener(e){window.addEventListener(e.windowEventName,e.handler),e.registered=!0}removeWindowListener(e){e&&(window.removeEventListener(e.windowEventName,e.handler),e.registered=!1)}sendRetainedArgumentsForEvent(e){let t=this.retainedEventArguments[e];t&&(delete this.retainedEventArguments[e],t.forEach(t=>{this.notifyListeners(e,t)}))}},u=e=>encodeURIComponent(e).replace(/%(2[346B]|5E|60|7C)/g,decodeURIComponent).replace(/[()]/g,escape),d=e=>e.replace(/(%[\dA-F]{2})+/gi,decodeURIComponent),f=class extends l{async getCookies(){let e=document.cookie,t={};return e.split(`;`).forEach(e=>{if(e.length<=0)return;let[n,r]=e.replace(/=/,`CAP_COOKIE`).split(`CAP_COOKIE`);n=d(n).trim(),r=d(r).trim(),t[n]=r}),t}async setCookie(e){try{let t=u(e.key),n=u(e.value),r=e.expires?`; expires=${e.expires.replace(`expires=`,``)}`:``,i=(e.path||`/`).replace(`path=`,``),a=e.url!=null&&e.url.length>0?`domain=${e.url}`:``;document.cookie=`${t}=${n||``}${r}; path=${i}; ${a};`}catch(e){return Promise.reject(e)}}async deleteCookie(e){try{document.cookie=`${e.key}=; Max-Age=0`}catch(e){return Promise.reject(e)}}async clearCookies(){try{let e=document.cookie.split(`;`)||[];for(let t of e)document.cookie=t.replace(/^ +/,``).replace(/=.*/,`=;expires=${new Date().toUTCString()};path=/`)}catch(e){return Promise.reject(e)}}async clearAllCookies(){try{await this.clearCookies()}catch(e){return Promise.reject(e)}}};c(`CapacitorCookies`,{web:()=>new f});var p=async e=>new Promise((t,n)=>{let r=new FileReader;r.onload=()=>{let e=r.result;t(e.indexOf(`,`)>=0?e.split(`,`)[1]:e)},r.onerror=e=>n(e),r.readAsDataURL(e)}),m=(e={})=>{let t=Object.keys(e);return Object.keys(e).map(e=>e.toLocaleLowerCase()).reduce((n,r,i)=>(n[r]=e[t[i]],n),{})},h=(e,t=!0)=>e?Object.entries(e).reduce((e,n)=>{let[r,i]=n,a,o;return Array.isArray(i)?(o=``,i.forEach(e=>{a=t?encodeURIComponent(e):e,o+=`${r}=${a}&`}),o.slice(0,-1)):(a=t?encodeURIComponent(i):i,o=`${r}=${a}`),`${e}&${o}`},``).substr(1):null,g=(e,t={})=>{let n=Object.assign({method:e.method||`GET`,headers:e.headers},t),r=m(e.headers)[`content-type`]||``;if(typeof e.data==`string`)n.body=e.data;else if(r.includes(`application/x-www-form-urlencoded`)){let t=new URLSearchParams;for(let[n,r]of Object.entries(e.data||{}))t.set(n,r);n.body=t.toString()}else if(r.includes(`multipart/form-data`)||e.data instanceof FormData){let t=new FormData;if(e.data instanceof FormData)e.data.forEach((e,n)=>{t.append(n,e)});else for(let n of Object.keys(e.data))t.append(n,e.data[n]);n.body=t;let r=new Headers(n.headers);r.delete(`content-type`),n.headers=r}else(r.includes(`application/json`)||typeof e.data==`object`)&&(n.body=JSON.stringify(e.data));return n},_=class extends l{async request(e){let t=g(e,e.webFetchExtra),n=h(e.params,e.shouldEncodeUrlParams),r=n?`${e.url}?${n}`:e.url,i=await fetch(r,t),a=i.headers.get(`content-type`)||``,{responseType:o=`text`}=i.ok?e:{};a.includes(`application/json`)&&(o=`json`);let s,c;switch(o){case`arraybuffer`:case`blob`:c=await i.blob(),s=await p(c);break;case`json`:s=await i.json();break;default:s=await i.text()}let l={};return i.headers.forEach((e,t)=>{l[t]=e}),{data:s,headers:l,status:i.status,url:i.url}}async get(e){return this.request(Object.assign(Object.assign({},e),{method:`GET`}))}async post(e){return this.request(Object.assign(Object.assign({},e),{method:`POST`}))}async put(e){return this.request(Object.assign(Object.assign({},e),{method:`PUT`}))}async patch(e){return this.request(Object.assign(Object.assign({},e),{method:`PATCH`}))}async delete(e){return this.request(Object.assign(Object.assign({},e),{method:`DELETE`}))}};c(`CapacitorHttp`,{web:()=>new _});var ee;(function(e){e.Dark=`DARK`,e.Light=`LIGHT`,e.Default=`DEFAULT`})(ee||={});var te;(function(e){e.StatusBar=`StatusBar`,e.NavigationBar=`NavigationBar`})(te||={});var ne=class extends l{async setStyle(){this.unavailable(`not available for web`)}async setAnimation(){this.unavailable(`not available for web`)}async show(){this.unavailable(`not available for web`)}async hide(){this.unavailable(`not available for web`)}};c(`SystemBars`,{web:()=>new ne});var re=`modulepreload`,ie=function(e){return`/drumfolio-beta/`+e},ae={},oe=function(e){return e.pathname.endsWith(`.css`)},se=function(e,t,n){if(t in e)return e[t];let r=n();if(!r){e[t]=void 0;return}let i=r.then(()=>{e[t]=void 0},n=>{throw e[t]=void 0,n});return e[t]=i,i},v=function(e,t,n){let r=Promise.resolve();if(t&&t.length>0){let e,i=document.querySelector(`meta[property=csp-nonce]`),a=i?.nonce||i?.getAttribute(`nonce`);function o(e){return Promise.all(e.map(e=>Promise.resolve(e).then(e=>({status:`fulfilled`,value:e}),e=>({status:`rejected`,reason:e}))))}function s(e){return import.meta.resolve?new URL(import.meta.resolve(e)):new URL(e,import.meta.url)}r=o(t.map(t=>{t=ie(t,n);let r=s(t),i=oe(r);return se(ae,r.href,()=>{if(e===void 0){e={all:new Set,styles:new Set};let t=document.getElementsByTagName(`link`);for(let n=t.length-1;n>=0;n--){let r=t[n];e.all.add(r.href),r.rel===`stylesheet`&&e.styles.add(r.href)}}if((i?e.styles:e.all).has(r.href))return;let t=document.createElement(`link`);if(t.rel=i?`stylesheet`:re,i||(t.as=`script`),t.crossOrigin=``,t.href=r.href,a&&t.setAttribute(`nonce`,a),document.head.appendChild(t),i)return new Promise((e,n)=>{let i=a=>{t.removeEventListener(`load`,i),t.removeEventListener(`error`,i),a.type===`error`?n(Error(`Unable to preload CSS for ${r}`)):e(a)};t.addEventListener(`load`,i),t.addEventListener(`error`,i)})})}).filter(e=>e!==void 0))}function i(e){let t=new Event(`vite:preloadError`,{cancelable:!0});if(t.payload=e,window.dispatchEvent(t),!t.defaultPrevented)throw e}return r.then(t=>{for(let e of t||[])e.status===`rejected`&&i(e.reason);return e().catch(i)})},ce=s.getPlatform()===`android`,le=c(`ScoreExport`);async function ue(e){let t=await new Promise((t,n)=>{let r=new FileReader;r.onload=()=>t(r.result),r.onerror=()=>n(r.error),r.readAsDataURL(e)});return{name:e.name,base64:t.slice(t.indexOf(`,`)+1)}}var y=e=>document.getElementById(e),de={pdf:`PDF`,drums:`progetto .drums`,mid:`MIDI`,musicxml:`MusicXML`};function fe(e){let t=y(`export-dialog`),n=y(`export-format`),r=0,i,a,o=!1;function s(){r++,i&&!ce&&URL.revokeObjectURL(i),i=null,a=null;for(let e of[`export-download`,`export-print`])y(e).removeAttribute(`href`);y(`export-actions`).hidden=!0}async function c(){s();let t=r,o=n.value;y(`export-status`).textContent=`Preparazione `+de[o]+`…`;try{let n=await e(),s;if(o===`pdf`&&(s=await(await v(async()=>{let{exportPdf:e}=await import(`./export-pdf-CHjBrJFp.js`);return{exportPdf:e}},__vite__mapDeps([0,1]))).exportPdf(n)),o===`drums`&&(s=new Blob([JSON.stringify(n.project)],{type:`application/json`})),o===`mid`&&(s=await(await v(async()=>{let{exportMidi:e}=await import(`./export-music-us2DyRUl.js`);return{exportMidi:e}},__vite__mapDeps([2,1]))).exportMidi(n)),o===`musicxml`&&(s=(await v(async()=>{let{exportXml:e}=await import(`./export-music-us2DyRUl.js`);return{exportXml:e}},__vite__mapDeps([2,1]))).exportXml(n)),r!==t)return;let c=(n.title.replace(/[\x00-\x1f<>:"/\\|?*]/g,` `).trim().slice(0,120)||`Spartito`)+`.`+o;a=new File([s],c,{type:s.type}),i=ce?`#`:URL.createObjectURL(a),y(`export-download`).href=i,y(`export-download`).download=c,y(`export-download`).textContent=`Scarica `+de[o],y(`export-print`).hidden=o!==`pdf`,o===`pdf`&&(y(`export-print`).href=i),y(`export-share`).hidden=!ce&&!navigator.canShare?.({files:[a]}),y(`export-share`).textContent=`Condividi `+de[o],y(`export-status`).textContent=c,y(`export-actions`).hidden=!1}catch(e){r===t&&(y(`export-status`).textContent=e.message||`Esportazione interrotta. Riprova.`)}}if(y(`export-score`).onclick=()=>{t.open||(n.value=`pdf`,t.showModal(),c())},n.onchange=c,t.onclose=s,y(`export-close`).onclick=()=>t.close(),ce){let e=e=>async t=>{if(t.preventDefault(),o||!a)return;o=!0;let n=r;try{let t=await le[e](await ue(a));r===n&&t?.saved&&(y(`export-status`).textContent=`File salvato.`)}catch(e){r===n&&(y(`export-status`).textContent=e.message||`Esportazione interrotta. Riprova.`)}finally{o=!1}};y(`export-download`).onclick=e(`save`),y(`export-print`).textContent=`Stampa PDF`,y(`export-print`).onclick=e(`printPdf`),y(`export-share`).onclick=e(`share`)}else y(`export-share`).onclick=async()=>{try{await navigator.share({files:[a]})}catch(e){e.name!==`AbortError`&&(y(`export-status`).textContent=`Puoi scaricare il file.`)}}}function pe(e){return new Promise((t,n)=>{let r=indexedDB.open(e,1);r.onupgradeneeded=()=>{for(let e of[`scores`,`audio`,`settings`])r.result.createObjectStore(e)},r.onsuccess=()=>t(r.result),r.onerror=()=>n(r.error)})}var me=pe(`drumfolio-studio`),b=me,he=null;function ge(e){he=e,b=e?pe(`drumfolio-studio-user-`+e):me}var _e=()=>he;async function x(e,t,n,r=b){let i=await r;return new Promise((r,a)=>{let o=i.transaction(e,t),s=n(o.objectStore(e));o.oncomplete=()=>r(s.result),o.onerror=o.onabort=()=>a(o.error??Error(`Salvataggio interrotto.`))})}function ve(e){return e?.bytes instanceof ArrayBuffer?new File([e.bytes],e.name,{type:e.type}):e}async function ye(e){return{name:e.name,type:e.type,bytes:await e.arrayBuffer()}}async function S(e,t){let n=await x(e,`readonly`,e=>e.get(t));return e===`audio`?ve(n):t===`pending-song`&&n?{...n,file:ve(n.file)}:n}function be(e,t){return!he||e.id===`pocket-study`?{...e,localRevision:crypto.randomUUID()}:{...e,revision:t?.revision??null,change:crypto.randomUUID()}}function xe(e){he&&e?.id!==`pocket-study`&&window.dispatchEvent(new Event(`score-written`))}async function Se(e,t){let n=await b;return new Promise((r,i)=>{let a=n.transaction(`scores`,`readwrite`),o=a.objectStore(`scores`),s=o.get(e),c,l;s.onsuccess=()=>{try{c=t(s.result),c&&o.put(c,e)}catch(e){l=e,a.abort()}},a.oncomplete=()=>r(c),a.onabort=a.onerror=()=>i(l??a.error??Error(`Salvataggio interrotto.`))})}var Ce=e=>e?.change??e?.revision??e?.localRevision??null;async function we(e,t,n,r){if(e===`scores`){let e=await Se(t,e=>{if(r!==void 0&&Ce(e)!==r)throw Error(`Lo spartito è stato aggiornato. Riaprilo dal repertorio per continuare.`);return be(n,e)});return xe(e),e}return e===`audio`&&(n=await ye(n)),t===`pending-song`&&(n={...n,file:await ye(n.file)}),x(e,`readwrite`,e=>e.put(n,t))}var Te=(e,t)=>x(e,`readonly`,e=>e.count(t)).then(e=>e>0),Ee=async()=>(await Le()).filter(e=>!e.deleted);async function De(e,t){let n=b,r=(await x(`scores`,`readonly`,e=>e.getAll(),n)).filter(({project:e})=>e&&Math.abs(e.duration-t)<.02&&(Number.isInteger(e.first_numbered_bar)||[`aligned`,`manual`,`pickup`].includes(e.bar_source)));if(!r.length)return;let i=await x(`settings`,`readonly`,e=>e.get(`active`),n);r.sort((e,t)=>Number(t.id===i)-Number(e.id===i));let a,o;for(let{id:s,project:c}of r){let r=ve(await x(`audio`,`readonly`,e=>e.get(s),n));if(!r||r.size!==e.size)continue;a??=new Uint8Array(await e.arrayBuffer());let l=new Uint8Array(await r.arrayBuffer());if(!a.every((e,t)=>e===l[t]))continue;let{bpm:u,meter:d,bar_times:f,bar_source:p,first_numbered_bar:m}=c,h={duration:t,bpm:u,meter:d,bar_times:f,bar_source:p,first_numbered_bar:m};if(s===i)return h;if(o&&JSON.stringify(o)!==JSON.stringify(h))return;o=h}return o}function Oe(){return x(`settings`,`readwrite`,e=>e.delete(`pending-song`))}async function ke(e,t,n,r=!1,i){let a=await b;return new Promise((o,s)=>{let c=a.transaction([`scores`,`audio`,`settings`],`readwrite`);c.oncomplete=()=>{xe(e),o(e)},c.onabort=c.onerror=()=>s(c.error??Error(`Spazio insufficiente per salvare il brano.`));try{let a=c.objectStore(`scores`),o=c.objectStore(`audio`),s=c.objectStore(`settings`);a.add(e,e.id),t&&o.put(t,e.id),n&&o.put(n,[e.id,`drums`]),i&&s.put(i,[`pdf`,e.id]),!r&&!i&&(s.put(e.id,`active`),s.delete(`pending-song`))}catch(e){c.abort(),s(e)}})}var Ae=e=>je(`pocket-study`,e);async function je(e,t){let[n,r,i]=await Promise.all([x(`audio`,`readonly`,t=>t.get(e)),x(`audio`,`readonly`,t=>t.get([e,`drums`])),x(`settings`,`readonly`,t=>t.get([`pdf`,e]))]);return ke(be({id:crypto.randomUUID(),project:t}),n,r,!0,i)}function Me(e,t){return ke(be(e),null,null,!1,t)}async function Ne(e,t,n){let[r,i]=await Promise.all([ye(t),ye(n)]);return ke(be(e),r,i)}async function Pe(){if(!he)return[];let[e,t]=await Promise.all([x(`scores`,`readonly`,e=>e.getAll(),me),Le()]),n=new Set(t.map(e=>e.id));return e.filter(e=>e.id!==`pocket-study`&&!n.has(e.id))}async function Fe(e){if(!he)throw Error(`Accedi per associare uno spartito.`);let[t,n,r,i]=await Promise.all([x(`scores`,`readonly`,t=>t.get(e),me),x(`audio`,`readonly`,t=>t.get(e),me),x(`audio`,`readonly`,t=>t.get([e,`drums`]),me),x(`settings`,`readonly`,t=>t.get([`pdf`,e]),me)]);if(!t||e===`pocket-study`)throw Error(`Spartito ospite non disponibile.`);return ke(be({id:e,project:t.project}),n,r,!0,i)}async function Ie(e,t,n){let r=await b;return new Promise((i,a)=>{let o=r.transaction([`scores`,`audio`,`settings`],`readwrite`),s=o.objectStore(`settings`),c=o.objectStore(`scores`),l=o.objectStore(`audio`),u=c.get(e.id),d;u.onsuccess=()=>{let r=u.result;if((!r?.deleted||n&&r.change===n.change)&&(r?.deleted||r?.revision!==e.revision)){if(r?.change===e.revision)c.put({...r,revision:e.revision,change:null},e.id);else{if(r?.change&&!r.deleted){let t=crypto.randomUUID(),n=(r.project.score_title||r.project.name)+` (copia locale)`;if(c.add(be({id:t,project:{...r.project,name:n,score_title:n}}),t),r.project.mode===`pdf`){let n=s.get([`pdf`,e.id]);n.onsuccess=()=>{n.result&&s.put(n.result,[`pdf`,t])}}for(let n of[!1,!0]){let r=l.get(n?[e.id,`drums`]:e.id);r.onsuccess=()=>{r.result&&l.put(r.result,n?[t,`drums`]:t)}}d=`conflict`}else d=`updated`;t&&s.put(t,[`pdf`,e.id]),c.put({id:e.id,revision:e.revision,pdfStorageChecked:e.pdfStorageChecked,change:null,project:{...r?.project,...e.score,detection:e.score.detection,rests:e.score.rests,bar_times:e.score.bar_times,bar_source:e.score.bar_source,first_numbered_bar:e.score.first_numbered_bar}},e.id)}}},o.oncomplete=()=>i(d),o.onerror=o.onabort=()=>a(o.error??Error(`Salvataggio interrotto.`))})}var Le=()=>x(`scores`,`readonly`,e=>e.getAll());async function Re(e,{pending:t=!!he,expected:n}={}){let r=await b;return new Promise((i,a)=>{let o=r.transaction([`scores`,`audio`,`settings`],`readwrite`),s=o.objectStore(`scores`),c=o.objectStore(`audio`),l=o.objectStore(`settings`),u=s.get(e),d=!1;u.onsuccess=()=>{let r=u.result;if(!r||n!==void 0&&Ce(r)!==n){d=!0;return}t?s.put({id:e,deleted:!0,revision:r.revision,lastChange:r.change,title:r.project?.score_title||r.project?.name,pdf:r.project?.mode===`pdf`||r.pdf,change:crypto.randomUUID()},e):s.delete(e),c.delete(e),c.delete([e,`drums`]),l.delete([`pdf`,e]),l.delete([`pdf-page`,e]);let i=l.get(`active`);i.onsuccess=()=>{i.result===e&&l.delete(`active`)}},o.oncomplete=()=>{t&&!d&&xe({id:e}),i(!d)},o.onerror=o.onabort=()=>a(o.error)})}async function ze(){if(!he)return;let e=await b;await new Promise((t,n)=>{let r=[`settings`,`scores`,`audio`],i=e.transaction(r,`readwrite`);for(let e of r)i.objectStore(e).clear();i.oncomplete=t,i.onerror=i.onabort=()=>n(i.error)})}var Be=Object.assign({"/node_modules/lucide-static/icons/activity.svg":`<!-- @license lucide-static v1.79.0 - ISC -->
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
`,"/node_modules/lucide-static/icons/arrow-left.svg":`<!-- @license lucide-static v1.79.0 - ISC -->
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
`,"/node_modules/lucide-static/icons/audio-lines.svg":`<!-- @license lucide-static v1.79.0 - ISC -->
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
`,"/node_modules/lucide-static/icons/book-open.svg":`<!-- @license lucide-static v1.79.0 - ISC -->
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
`,"/node_modules/lucide-static/icons/check.svg":`<!-- @license lucide-static v1.79.0 - ISC -->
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
`,"/node_modules/lucide-static/icons/chevron-down.svg":`<!-- @license lucide-static v1.79.0 - ISC -->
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
`,"/node_modules/lucide-static/icons/chevron-left.svg":`<!-- @license lucide-static v1.79.0 - ISC -->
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
`,"/node_modules/lucide-static/icons/chevron-right.svg":`<!-- @license lucide-static v1.79.0 - ISC -->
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
`,"/node_modules/lucide-static/icons/chevron-up.svg":`<!-- @license lucide-static v1.79.0 - ISC -->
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
`,"/node_modules/lucide-static/icons/chevrons-up-down.svg":`<!-- @license lucide-static v1.79.0 - ISC -->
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
`,"/node_modules/lucide-static/icons/circle-user-round.svg":`<!-- @license lucide-static v1.79.0 - ISC -->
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
`,"/node_modules/lucide-static/icons/cloud-upload.svg":`<!-- @license lucide-static v1.79.0 - ISC -->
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
`,"/node_modules/lucide-static/icons/crown.svg":`<!-- @license lucide-static v1.79.0 - ISC -->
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
`,"/node_modules/lucide-static/icons/disc-3.svg":`<!-- @license lucide-static v1.79.0 - ISC -->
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
`,"/node_modules/lucide-static/icons/download.svg":`<!-- @license lucide-static v1.79.0 - ISC -->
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
`,"/node_modules/lucide-static/icons/drum.svg":`<!-- @license lucide-static v1.79.0 - ISC -->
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
`,"/node_modules/lucide-static/icons/ellipsis.svg":`<!-- @license lucide-static v1.79.0 - ISC -->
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
`,"/node_modules/lucide-static/icons/external-link.svg":`<!-- @license lucide-static v1.79.0 - ISC -->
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
`,"/node_modules/lucide-static/icons/folder-open.svg":`<!-- @license lucide-static v1.79.0 - ISC -->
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
`,"/node_modules/lucide-static/icons/headphones.svg":`<!-- @license lucide-static v1.79.0 - ISC -->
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
`,"/node_modules/lucide-static/icons/headset.svg":`<!-- @license lucide-static v1.79.0 - ISC -->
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
`,"/node_modules/lucide-static/icons/history.svg":`<!-- @license lucide-static v1.79.0 - ISC -->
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
`,"/node_modules/lucide-static/icons/house.svg":`<!-- @license lucide-static v1.79.0 - ISC -->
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
`,"/node_modules/lucide-static/icons/link-2.svg":`<!-- @license lucide-static v1.79.0 - ISC -->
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
`,"/node_modules/lucide-static/icons/list-music.svg":`<!-- @license lucide-static v1.79.0 - ISC -->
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
`,"/node_modules/lucide-static/icons/lock-keyhole.svg":`<!-- @license lucide-static v1.79.0 - ISC -->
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
`,"/node_modules/lucide-static/icons/log-in.svg":`<!-- @license lucide-static v1.79.0 - ISC -->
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
`,"/node_modules/lucide-static/icons/maximize-2.svg":`<!-- @license lucide-static v1.79.0 - ISC -->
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
`,"/node_modules/lucide-static/icons/metronome.svg":`<!-- @license lucide-static v1.79.0 - ISC -->
<svg
  class="lucide lucide-metronome"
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
  <path d="M12 11.4V9.1" />
  <path d="m12 17 6.59-6.59" />
  <path d="m15.05 5.7-.218-.691a3 3 0 0 0-5.663 0L4.418 19.695A1 1 0 0 0 5.37 21h13.253a1 1 0 0 0 .951-1.31L18.45 16.2" />
  <circle cx="20" cy="9" r="2" />
</svg>
`,"/node_modules/lucide-static/icons/mic.svg":`<!-- @license lucide-static v1.79.0 - ISC -->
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
`,"/node_modules/lucide-static/icons/music-2.svg":`<!-- @license lucide-static v1.79.0 - ISC -->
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
`,"/node_modules/lucide-static/icons/panel-left.svg":`<!-- @license lucide-static v1.79.0 - ISC -->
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
`,"/node_modules/lucide-static/icons/pause.svg":`<!-- @license lucide-static v1.79.0 - ISC -->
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
`,"/node_modules/lucide-static/icons/pencil-line.svg":`<!-- @license lucide-static v1.79.0 - ISC -->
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
`,"/node_modules/lucide-static/icons/pencil.svg":`<!-- @license lucide-static v1.79.0 - ISC -->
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
`,"/node_modules/lucide-static/icons/play.svg":`<!-- @license lucide-static v1.79.0 - ISC -->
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
`,"/node_modules/lucide-static/icons/plus.svg":`<!-- @license lucide-static v1.79.0 - ISC -->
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
`,"/node_modules/lucide-static/icons/radio.svg":`<!-- @license lucide-static v1.79.0 - ISC -->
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
`,"/node_modules/lucide-static/icons/redo-2.svg":`<!-- @license lucide-static v1.79.0 - ISC -->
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
`,"/node_modules/lucide-static/icons/repeat.svg":`<!-- @license lucide-static v1.79.0 - ISC -->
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
`,"/node_modules/lucide-static/icons/save.svg":`<!-- @license lucide-static v1.79.0 - ISC -->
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
`,"/node_modules/lucide-static/icons/search.svg":`<!-- @license lucide-static v1.79.0 - ISC -->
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
`,"/node_modules/lucide-static/icons/settings-2.svg":`<!-- @license lucide-static v1.79.0 - ISC -->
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
`,"/node_modules/lucide-static/icons/shield.svg":`<!-- @license lucide-static v1.79.0 - ISC -->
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
`,"/node_modules/lucide-static/icons/skip-back.svg":`<!-- @license lucide-static v1.79.0 - ISC -->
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
`,"/node_modules/lucide-static/icons/sliders-horizontal.svg":`<!-- @license lucide-static v1.79.0 - ISC -->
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
`,"/node_modules/lucide-static/icons/ticket.svg":`<!-- @license lucide-static v1.79.0 - ISC -->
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
`,"/node_modules/lucide-static/icons/trash-2.svg":`<!-- @license lucide-static v1.79.0 - ISC -->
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
`,"/node_modules/lucide-static/icons/undo-2.svg":`<!-- @license lucide-static v1.79.0 - ISC -->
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
`,"/node_modules/lucide-static/icons/upload.svg":`<!-- @license lucide-static v1.79.0 - ISC -->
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
`,"/node_modules/lucide-static/icons/volume-2.svg":`<!-- @license lucide-static v1.79.0 - ISC -->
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
`,"/node_modules/lucide-static/icons/x.svg":`<!-- @license lucide-static v1.79.0 - ISC -->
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
`});function C(e){return Be[`/node_modules/lucide-static/icons/`+e+`.svg`]??``}function w(e,t,n,r=``){return`<button id="${e}" class="icon-button ${r}" title="${t}" aria-label="${t}">${C(n)}</button>`}var Ve=e=>String(e).padStart(2,`0`),He=e=>Math.floor(e/60)+`:`+Ve(Math.floor(e%60)),T=e=>String(e??``).replace(/[&<>"']/g,e=>({"&":`&amp;`,"<":`&lt;`,">":`&gt;`,'"':`&quot;`,"'":`&#39;`})[e]);function Ue(){return`<header class="top"><div class="top-inner"><a class="wordmark" href="#repertorio" aria-label="Drumfolio · Home" title="Torna alla Home"><span class="brand-mark" aria-hidden="true"><i></i><i></i><i></i></span>drumfolio<span>.</span></a>
<div class="modes" hidden aria-label="Modalità"><button id="studio">${C(`sliders-horizontal`)}Studio</button><button id="live">${C(`radio`)}Live</button></div>
<button id="home-account" hidden></button><button id="upgrade" hidden>Drumfolio Plus</button><button id="library" class="icon-button" aria-label="Repertorio" hidden>${C(`folder-open`)}</button></div></header>
<main id="workspace" hidden>
<div class="song"><div class="cover" aria-hidden="true"><i></i><b>df.</b></div><div class="song-name"><span class="eyebrow" id="artist"></span><h1 id="title"></h1><div class="spec"><span id="bpm"></span><i></i><span id="meter"></span><i></i><span id="bar-total"></span></div></div><button type="button" class="analysis-status" id="analysis-status" hidden></button></div>
<section class="score-panel" aria-label="Spartito"><div class="sheet-tools"><div class="sheet-label">${C(`book-open`)}<h2>Spartito</h2></div><button id="save-score" type="button" aria-label="Salva spartito" title="Salva spartito nel Repertorio">${C(`save`)}<span>Salva</span></button><button id="export-score" aria-label="Esporta spartito in PDF, MIDI, MusicXML o progetto" title="Esporta spartito">${C(`download`)}Esporta</button><button id="score-legend" aria-haspopup="dialog" aria-controls="notation-guide" title="Legenda dello spartito">${C(`list-music`)}<span>Legenda</span></button><div class="bar-tools"><button id="first-bar" aria-pressed="false" aria-controls="bar-placement">Inizio battute</button>${w(`align-bars`,`Allinea battute`,`ellipsis`)}</div><div class="sheet-nav">${w(`previous`,`Pagina precedente`,`chevron-left`)}<span id="page" class="mono"></span>${w(`next`,`Pagina successiva`,`chevron-right`)}</div></div>
<div id="composer-tools" hidden><button id="compose-pen" aria-pressed="true">Scrittura</button><select id="compose-kit" aria-label="Scrittura dal rigo o con strumento fisso"></select><button id="compose-rest" aria-pressed="false" title="Inserisci una pausa">Pausa</button><select id="compose-rest-value" hidden aria-label="Durata della pausa da inserire"></select><button id="extend-score">+ Battuta</button></div>
<div id="study-selection" hidden><span role="status"></span><button id="study-cancel">Annulla</button></div>
<div id="bar-placement" hidden><span role="status">Tocca il rigo dove vuoi l’uno della battuta 1.</span><button id="use-playhead">Usa cursore</button>${w(`cancel-placement`,`Annulla posizionamento`,`x`)}</div>
<div class="score-workbench">
<aside class="inspector editor" aria-label="Strumenti di modifica">
<div class="ins-head"><h3>${C(`sliders-horizontal`)}<span id="ins-title">Modifica</span></h3><button id="edit-toggle" aria-controls="note-details" aria-expanded="false">${C(`sliders-horizontal`)}<span>Modifica</span>${C(`chevron-up`)}</button>
<div class="edit-buttons">${w(`undo`,`Annulla`,`undo-2`)}${w(`redo`,`Ripristina`,`redo-2`)}${w(`remove`,`Elimina colpo`,`trash-2`)}</div></div>
<div class="timing-strip"><label class="timing-input" for="inline-bpm"><span>Tempo · ♩ BPM</span><input type="number" min="10" max="500" step="any" inputmode="decimal" id="inline-bpm" title="Tempo in semiminime al minuto"></label><label class="timing-input" for="inline-grid"><span>Griglia</span><select id="inline-grid"></select></label><button id="tempo" aria-label="Modifica tempo in BPM"><span>Tempo</span><strong id="tempo-text"></strong></button><button id="grid"><span>Griglia</span><strong id="grid-text"></strong></button></div>
<div id="note-details" class="notation-editor">
<div class="note-fields"><div class="ins-field"><label for="instrument">Strumento</label><select id="instrument"></select></div>
<div class="ins-field" id="rest-info" hidden><span>Durata della pausa</span><output id="rest-duration"></output></div><div class="ins-field" id="touch-field" hidden><label for="note-touch">Tocco</label><select id="note-touch"><option value="">Normale</option><option value="accent">Accento</option><option value="ghost">Ghost note</option></select></div>
<div class="ins-field"><label for="figure-value">Valore</label><div class="figure-control"><button id="shorter" aria-label="Dimezza il valore" title="Dimezza il valore">−</button><select id="figure-value"></select><button id="longer" aria-label="Raddoppia il valore" title="Raddoppia il valore">+</button></div></div>
<div id="move-field" class="ins-field" hidden><span id="position-title">Posizione</span><div class="step-control">${w(`earlier`,`Anticipa di un passo di griglia`,`chevron-left`)}<output id="note-beat"></output>${w(`later`,`Posticipa di un passo di griglia`,`chevron-right`)}</div></div></div>
<div class="note-actions"><button id="write-rest" aria-pressed="false">Inserisci pausa</button><button id="convert-figure" hidden></button><button id="hat-articulation" hidden>Apri hi-hat</button><button id="snare-roll" hidden>Rullata 1/32</button><button id="pickup" hidden aria-label="Usa come levare del 4" title="La battuta 1 inizierà un ottavo dopo questo colpo">Levare del 4</button></div></div></aside>
<div class="paper"><div class="paper-heading"><div><div class="section-meta"><span class="section-rule"></span><span id="section-label"></span></div><h3 id="section-title"></h3></div><div class="paper-actions"><button id="open-sections">Sezioni</button><div id="paper-meter"></div></div></div><div id="bars"></div></div>
</div></section>
<div id="drag-label" role="status" hidden></div>
<div class="hint"><span class="hint-dot"></span><span id="hint"></span></div>
</main>
<footer class="transport" hidden><div class="transport-inner"><div class="track-row"><div class="source-switch" role="group" aria-label="Sorgente audio"><button id="original-source" aria-label="Canzone originale" hidden>Originale</button><button id="drums-source" aria-label="Batteria isolata" hidden>Batteria</button><button id="source" aria-label="Altre sorgenti audio">${C(`headphones`)}<span id="source-name">Spartito</span>${C(`chevron-down`)}</button></div><span class="mono"><span id="elapsed">0:00</span><em> / </em><span id="duration"></span></span></div>
<label class="seek"><span class="sr">Posizione nel brano</span><input type="range" id="seek" min="0" step=".01" value="0"></label>
<div class="transport-row"><div class="bar-now"><span class="eyebrow">Battuta</span><strong id="bar-now"></strong></div><div class="play-group">${w(`rewind`,`Torna a inizio battuta`,`skip-back`)}${w(`play`,`Riproduci`,`play`,`play`)}${w(`loop`,`Ripeti battuta`,`repeat`)}<button id="toggle-click" type="button" aria-label="Click" aria-pressed="false" title="Metronomo">${C(`metronome`)}<span>Click</span></button><button id="study-tools" aria-haspopup="dialog" title="Loop A–B e velocità di studio">A–B</button></div></div></div></footer>
<main id="section-screen"><p class="page-note" role="status">Apertura del repertorio…</p></main>
<nav id="app-nav" aria-label="Navigazione principale"><div class="nav-inner">
<button data-route="repertorio">${C(`book-open`)}<span>Repertorio</span></button>
<button data-route="supporto">${C(`headset`)}<span>Supporto</span></button>
<button id="new-action" aria-label="Nuova trascrizione"><span>${C(`plus`)}</span></button>
<button data-route="account">${C(`circle-user-round`)}<span>Account</span></button>
<button data-route="altro">${C(`ellipsis`)}<span>Altro</span></button>
</div></nav>
<dialog id="create-sheet" aria-labelledby="create-title"><div class="grip"></div><div class="dialog-head"><h2 id="create-title">Nuova trascrizione</h2>${w(`close-create`,`Chiudi`,`x`)}</div>
<button type="button" class="compose-shortcut" id="compose-new">${C(`pencil-line`)}Scrivi uno spartito vuoto</button>
<button type="button" class="compose-shortcut" id="import-pdf">${C(`book-open`)}Importa spartito PDF</button>
<button class="file-tile" id="pick-song">${C(`cloud-upload`)}<strong>Scegli un file</strong><small>MP3, WAV, M4A, FLAC, MP4 o MIDI</small></button>
<form id="link-form"><label for="import-url">Importa da un link</label><div class="field-action"><input required type="url" id="import-url" inputmode="url" placeholder="https://…" autocomplete="off"><button aria-label="Apri link" type="submit">${C(`chevron-right`)}</button></div><small>Link audio, YouTube, Instagram o TikTok</small></form>
<button id="record-audio" class="record-row">${C(`mic`)}<span>Registra al microfono</span></button><p id="create-status" role="status"></p>
</dialog>
<dialog id="manage-score"><div class="dialog-head"><h2>Gestisci spartito</h2><button data-close>Chiudi</button></div><form><label for="score-new-name">Nuovo titolo</label><input id="score-new-name" maxlength="160" required><button class="mint-button">Salva titolo</button></form><button data-remove class="secondary-btn">Elimina spartito</button><div data-confirm hidden><p>Eliminare lo spartito dal repertorio e dai dispositivi sincronizzati? Verrà rimossa anche la copia audio salvata da Drumfolio.</p><button class="secondary-btn">Conferma eliminazione</button></div></dialog>
<dialog id="song-sections"><div class="dialog-head"><h2>Sezioni del brano</h2><button id="section-close" aria-label="Chiudi sezioni">×</button></div><div id="section-list"></div><form><label>Battuta <select id="section-bar"></select></label><label>Nome <input id="section-name" required maxlength="80" placeholder="Ritornello"></label><button class="mint-button">Salva sezione</button><button type="button" class="secondary-btn" id="section-remove">Elimina sezione</button></form><p id="section-error" role="status"></p></dialog>
<dialog id="mix-dialog"><div class="dialog-head"><h2>Mixer</h2><button aria-label="Chiudi mixer">×</button></div><label>Traccia audio <input id="mix-recording" type="range" min="0" max="100"><output></output></label><label>Suoni dello spartito <input id="mix-score" type="range" min="0" max="100"><output></output></label></dialog>
<dialog id="study-dialog" aria-labelledby="study-title"><div class="dialog-head"><h2 id="study-title">Studio del brano</h2>${w(`close-study`,`Chiudi impostazioni di studio`,`x`)}</div>
<div class="study-controls"><label for="study-speed">Velocità di ascolto</label><select id="study-speed"><option value=".5">50%</option><option value=".65">65%</option><option value=".75">75%</option><option value=".85">85%</option><option value="1" selected>100%</option></select>
<label><input type="checkbox" id="study-click"> Metronomo</label>
<button class="secondary-btn" id="study-sections">Sezioni del brano</button><label><input type="checkbox" id="study-count"> Una battuta di conteggio prima di partire</label>
<button class="mint-button" id="study-pick">Seleziona A–B sul pentagramma</button><button id="study-clear" class="secondary-btn" hidden>Disattiva loop</button></div></dialog>
<dialog id="notation-guide" aria-labelledby="guide-title"><div class="dialog-head"><h2 id="guide-title">Legenda dello spartito</h2>${w(`close-guide`,`Chiudi legenda`,`x`)}</div><div id="guide-switch" role="group" aria-label="Sezione della legenda"><button data-guide="drums">Tamburi</button><button data-guide="cymbals">Piatti</button><button data-guide="signs">Figure e segni</button></div><div id="guide-keys"></div></dialog>
<dialog id="dialog" aria-labelledby="dialog-title"><div class="dialog-head"><h2 id="dialog-title"></h2>${w(`close`,`Chiudi`,`x`)}</div><div id="dialog-body"></div></dialog>
<dialog id="import-progress" aria-labelledby="import-title"><div class="import-symbol">${C(`audio-lines`)}</div>
<span class="eyebrow">Importa brano</span><h2 id="import-title"></h2>
<p id="import-phase" role="status"></p><progress id="import-meter" aria-labelledby="import-phase" max="1" value="0"></progress>
<p id="import-message" aria-live="off" hidden></p>
<div class="import-foot"><span id="import-detail">Analisi sul dispositivo</span><button id="cancel-import">Annulla</button></div></dialog>
<dialog id="export-dialog" aria-labelledby="export-title"><div class="dialog-head"><h2 id="export-title">Esporta spartito</h2>${w(`export-close`,`Chiudi esportazione`,`x`)}</div>
<label>Formato <select id="export-format"><option value="pdf">PDF</option><option value="drums">Progetto (.drums)</option><option value="mid">MIDI</option><option value="musicxml">MusicXML</option></select></label><p id="export-status" role="status"></p><div id="export-actions" hidden><a id="export-download" class="mint-button">Scarica PDF</a><a id="export-print" class="secondary-btn" target="_blank" rel="noopener">Apri per stampare</a><button id="export-share" class="secondary-btn" hidden>Condividi PDF</button></div></dialog>
<dialog id="pdf-viewer" aria-labelledby="pdf-title">
<header class="pdf-controls"><h2 id="pdf-title"></h2>${w(`pdf-close`,`Chiudi spartito PDF`,`x`)}</header>
<div id="pdf-paper" aria-label="Spartito PDF"></div>
<footer class="pdf-controls">${w(`pdf-prev`,`Pagina PDF precedente`,`chevron-left`)}<output id="pdf-position" aria-live="polite"></output>${w(`pdf-next`,`Pagina PDF successiva`,`chevron-right`)}</footer>
</dialog><input type="file" id="pdf-file" accept=".pdf,application/pdf" hidden>
<input type="file" id="song-file" accept="audio/mpeg,.mp3" hidden>
<div id="notice" role="status" aria-live="polite"></div>
<input type="file" id="project-file" accept="*/*" hidden><input type="file" id="audio-file" accept="audio/*,.mp3,.wav,.m4a" hidden>`}function We(e){return e.mode===`composition`||e.mode===`pdf`}function Ge(e,t){function n(e,n,r,i){let a=r.map(e=>{let n=e.project.score_title||e.project.name;return`<div class="catalog-item" data-kind="`+(e.project.mode===`pdf`?`pdf`:`score`)+`">`+t(e)+`<button data-manage="`+T(e.id)+`" aria-label="Gestisci `+T(n)+`">`+C(`ellipsis`)+`</button></div>`}).join(``);return`<section class="collection" aria-labelledby="${e}"><h3 id="${e}">${n}<span aria-hidden="true">${r.length}</span></h3>`+(a?`<div class="section-card">`+a+`</div>`:`<p class="collection-empty">`+i+`</p>`)+`</section>`}return(e.length?`<div class="catalog-tools"><input id="catalog-search" type="search" aria-label="Cerca nel repertorio" placeholder="Cerca titolo o artista"><select id="catalog-filter" aria-label="Tipo di spartito"><option value="">Tutti</option><option value="score">Spartiti modificabili</option><option value="pdf">PDF</option></select></div>`:``)+n(`my-sheets`,`I miei spartiti`,e.filter(e=>We(e.project)),`Qui ritrovi gli spartiti che scrivi e i PDF che importi.`)+n(`my-songs`,`Le mie canzoni`,e.filter(e=>!We(e.project)),`Nessun brano salvato`)+`<p id="catalog-empty" hidden>Nessun risultato.</p>`}function Ke(e){let t=e.querySelector(`#catalog-search`);if(!t)return;let n=t.value.trim().toLocaleLowerCase(`it`),r=e.querySelector(`#catalog-filter`).value,i=0;for(let t of e.querySelectorAll(`.catalog-item`))t.hidden=r&&r!==t.dataset.kind||!t.textContent.toLocaleLowerCase(`it`).includes(n),t.hidden||i++;for(let t of e.querySelectorAll(`.collection`))t.hidden=!!(n||r)&&!t.querySelector(`.catalog-item:not([hidden])`);e.querySelector(`#catalog-empty`).hidden=i>0}async function qe(e,t,n){let r=await S(`scores`,e);if(!r?.project)return;let i=document.querySelector(`#manage-score`),a=i.querySelector(`input`),o=i.querySelector(`form`);a.value=r.project.score_title||r.project.name;let s=i.querySelector(`[data-confirm]`);s.hidden=!0;let c=i.querySelector(`[data-remove]`);c.hidden=!1,i.querySelector(`[data-close]`).onclick=()=>i.close(),c.onclick=()=>{s.hidden=!1,c.hidden=!0},o.onsubmit=async o=>{o.preventDefault();let s=a.value.trim();if(s)try{let n={...r.project,name:s};n.mode!==`pdf`&&(n.artist??=r.project.name.split(` - `).slice(0,-1).join(` - `),n.score_title=s),await we(`scores`,e,{id:e,project:n},Ce(r)),i.close(),await t(e,!1)}catch(e){n(e)}},s.querySelector(`button`).onclick=async()=>{try{if(!await Re(e,{expected:Ce(r)}))throw Error(`Lo spartito è cambiato. Riapri la gestione.`);i.close(),await t(e,!0)}catch(e){n(e)}},i.showModal()}var Je={name:`drumfolio-studio`,version:`1.4.0-beta`,private:!0,type:`module`,scripts:{dev:`vite`,build:`vite build`,sync:`npm run build && cap sync`,test:`node --test tests/*.test.js`,"test:ui":`playwright test`,"test:services":`playwright test --config=playwright.services.config.js`},dependencies:{"@capacitor/android":`^8.6.2`,"@capacitor/app":`^8.1.2`,"@capacitor/browser":`^8.0.5`,"@capacitor/core":`^8.6.2`,"@capacitor/ios":`^8.6.2`,"@fontsource-variable/dm-sans":`^5.3.0`,"@fontsource/ibm-plex-mono":`^5.3.0`,"@revenuecat/purchases-capacitor":`^14.1.2`,"@supabase/supabase-js":`^2.119.2`,"@tonejs/midi":`^2.0.28`,"@vexflow-fonts/bravura":`^1.0.2`,"@wasm-audio-decoders/flac":`0.2.12`,"fft.js":`^4.0.4`,"lucide-static":`^1.79.0`,"onnxruntime-web":`^1.22.0`,"pdfjs-dist":`^6.5.438`,pdfkit:`^0.21.0`,"svg-to-pdfkit":`^0.1.8`},devDependencies:{"@capacitor/cli":`^8.6.2`,"@playwright/test":`^1.65.1`,vite:`^8.3.8`}},E=e=>Math.round(e*12),Ye=e=>e/12,Xe=[4,8,16,32,64],Ze=Xe.map(e=>e*1.5),Qe=[...Xe,...Ze],$e=e=>Ze.includes(e)?`1/`+e/1.5+` T`:`1/`+e,et=[32,16,8,4,2,1,.5],tt=new Map;function nt(e,t){let n=t===`dotted`?e*1.5:t===`triplet`?e*2/3:e;tt.set(E(n),{value:n,base:e,dotted:t===`dotted`,triplet:t===`triplet`,label:`1/`+32/e+(t===`dotted`?` puntato`:t===`triplet`?` in terzina`:``)})}for(let e of et)for(let t of[`plain`,`dotted`,`triplet`])nt(e,t);var rt=[...tt.values()].map(e=>e.value);for(let e of[.25,.125])nt(e,`triplet`);nt(.25,`plain`);var it=e=>Number.isFinite(e)&&tt.get(E(e))?.value===e,at=e=>tt.get(E(e));function ot(e){let t=E(e),n=t,r=384;for(;r;)[n,r]=[r,n%r];return t/n+`/`+384/n}var st=et.map(E),ct=[...tt.keys()].sort((e,t)=>t-e);function lt(e,t,n,r=2,i=0,a=!1){let o=new Map,s=E(t),c=E(n),l=E(i),u=[];for(let t of e){let e=E(t.tick);o.has(e)||o.set(e,[]),o.get(e).push(t);let n=t.hit??t.rest,i=at(n.written),a=n.snap_grid?32/n.snap_grid:r,s=i?.triplet?E(n.written):!n.written&&at(a)?.triplet&&(e+l)%(3*E(a))!=0?E(a):0;if(s){let t=e-(e+l)%(3*s);u.some(e=>e.start===t&&e.cell===s)||u.push({start:t,end:t+3*s,cell:s})}}let d=[...o.keys(),s].sort((e,t)=>e-t),f=[],p=0;for(let e of d)for(;p<e;){let t=o.get(p)??[],n=t.filter(e=>e.hit).map(e=>e.hit),r=t.find(e=>e.rest)?.rest,i=n.find(e=>e.written)?.written??r?.written,s=e-p,d=E(i);if(!d||d>s){let e=u.find(e=>p>=e.start&&p<e.end&&(p-e.start)%e.cell===0);if(e&&e.cell<=s)d=e.cell;else{let e=u.reduce((e,t)=>t.start>p?Math.min(e,t.start-p):e,s),r=n.length?Math.min(e,c):e;if(a&&!t.length){let e=3*c,t=Math.min(r,e-(p+l)%e);d=t===e?e:st.find(e=>e<=t)??ct.find(e=>e<=t)}else d=st.find(e=>e<=r&&(i||(p+l)%e===0))??ct.find(e=>e<=r)}}f.push({tick:Ye(p),value:Ye(d),room:Ye(s),hits:n,rest:r}),p+=d}return f}var D={kick:[`Cassa`,1],low_tom:[`Tom basso`,3],snare:[`Rullante`,5],mid_tom:[`Tom medio`,6],high_tom:[`Tom alto`,7],ride:[`Ride`,8],hi_hat_closed:[`Hi-hat chiuso`,9],hi_hat_open:[`Hi-hat aperto`,9],crash:[`Crash`,10],hi_hat_pedal:[`Hi-hat a pedale`,-1],unknown:[`Da assegnare`,14]},ut=e=>[`hi_hat_closed`,`hi_hat_open`,`crash`,`ride`,`unknown`].includes(e),O=(e,t)=>t?.notation===`single`?`drums`:e.instrument?ut(e.instrument)?`cymbals`:`drums`:e.voice,dt=e=>Number.isInteger(e)&&e>=0&&e<=100;function ft(e){let t=e?.overrides;return dt(e?.level)&&(t===void 0||typeof t==`object`&&!!t&&!Array.isArray(t)&&Object.entries(t).every(([e,t])=>Object.hasOwn(D,e)&&dt(t)))}var pt=e=>Qe.includes(e)||e===384;function mt(e){if(!e||e.mode===`pdf`||typeof e.name!=`string`||e.version!==1||!Number.isFinite(e.bpm)||e.bpm<10||e.bpm>500||!Number.isFinite(e.duration)||e.duration<=0||!/^(?:[1-9]|[12]\d|3[0-2])\/(?:2|4|8|16)$/.test(e.meter)||!Qe.includes(e.grid??16)||!Array.isArray(e.events)||!Array.isArray(e.automatic))throw Error(`Formato del progetto non valido.`);for(let t of[e.events,e.automatic]){let n=new Set;for(let r of t){if(!r||typeof r.id!=`string`||n.has(r.id)||!Object.hasOwn(D,r.instrument)||!Number.isFinite(r.time)||r.time<0||r.time>e.duration||!Number.isInteger(r.velocity)||r.velocity<1||r.velocity>127||r.written!==void 0&&!it(r.written)||r.snap_grid!==void 0&&!pt(r.snap_grid)||r.flam_delay!==void 0&&(!Number.isFinite(r.flam_delay)||r.flam_delay<.012||r.flam_delay>.03)||r.ornament!==void 0&&r.ornament!==`flam`||r.tie_over!==void 0&&typeof r.tie_over!=`boolean`||r.touch!==void 0&&![`accent`,`ghost`].includes(r.touch))throw Error(`Il progetto contiene un colpo non valido.`);n.add(r.id)}}if(e.detection!==void 0){let t=e.detection;if(!ft(t)||!Array.isArray(t.minimum)||t.minimum.length!==e.automatic.length||!t.minimum.every(dt)||!Array.isArray(t.excluded)||!t.excluded.every(e=>typeof e==`string`))throw Error(`Impostazioni di sensibilità non valide.`)}if(e.rests!==void 0){if(!Array.isArray(e.rests))throw Error(`Elenco delle pause non valido.`);let t=new Set(e.events.map(e=>e.id));for(let n of e.rests){if(!n||typeof n.id!=`string`||t.has(n.id)||![`drums`,`cymbals`].includes(n.voice)||!Number.isFinite(n.time)||n.time<0||n.time>=e.duration||!it(n.written)&&!(n.measure&&n.written===Number(e.meter.split(`/`)[0])*32/Number(e.meter.split(`/`)[1]))||n.snap_grid!==void 0&&!pt(n.snap_grid))throw Error(`Il progetto contiene una pausa non valida.`);t.add(n.id)}}if(e.hidden_rests!==void 0&&(!Array.isArray(e.hidden_rests)||e.hidden_rests.some(t=>!t||![`drums`,`cymbals`].includes(t.voice)||!Number.isFinite(t.time)||t.time<0||t.time>=e.duration||!Number.isFinite(t.written)||t.written<=0)))throw Error(`Indicazioni delle pause non valide.`);if(e.bar_times!==void 0&&(!Array.isArray(e.bar_times)||!e.bar_times.length||e.bar_times.some((t,n,r)=>!Number.isFinite(t)||t<0||t>=e.duration||n&&t<=r[n-1])))throw Error(`Mappa delle battute non valida.`)}function k(e){let[t,n]=e.meter.split(`/`).map(Number),r=32/n,i=t*r,a=32/(e.grid??16),o=e.bar_times??[0],s=i*60/(8*e.bpm),c=o.length>1?o[1]-o[0]:s,l=o.length>1?o.at(-1)-o.at(-2):s,u=Math.ceil(o[0]/c-1e-9),d=[],f=e=>d.push({start:e,length:i});for(let e=0;e<u;e++)f(Math.max(0,o[0]-(u-e)*c));for(o.forEach(f);d.at(-1).start+l<e.duration-1e-8;)f(d.at(-1).start+l);d.forEach((e,t)=>{e.end=d[t+1]?.start??e.start+l}),u&&(d[0].length=Math.max(1,Math.round(i*(d[0].end-d[0].start)/c)));let p=+(d[0].length<i),m=Number.isInteger(e.first_numbered_bar)&&e.first_numbered_bar>=0&&e.first_numbered_bar<d.length?e.first_numbered_bar:e.bar_source===`manual`?u:p;d.forEach((e,t)=>{e.number=t-m+1});function h(t,n,r=e.grid??16){let i=384/r,a=E(t),o=a%i,s=Math.max(0,a-i),c=n*12;return c<=o/2?0:Ye(Math.max(0,Math.min(s,o+i*Math.round((c-o)/i))))}function g(t,n=!1,r=e.grid??16){let i=0,a=d.length;for(;i+1<a;){let e=i+a>>1;d[e].start<=t?i=e:a=e}let o=d[i],s=o.length*(t-o.start)/(o.end-o.start);if(!n)return{bar:i,tick:Math.max(0,Math.min(s,o.length))};let c=Math.max(0,o.length-32/r);return i+1<d.length&&s>=(c+o.length)/2?{bar:i+1,tick:0}:{bar:i,tick:h(o.length,s,r)}}return{bars:d,at:g,seconds:(e,t)=>d[e].start+(d[e].end-d[e].start)*t/d[e].length,snapTick:h,beat:r,q:a,full:i,firstComplete:p,notation:e.notation,autoBars:e.bar_source===`beat-this`}}function ht(e,t){if(!Number.isFinite(t)||t<10||t>500)throw Error(`Scegli un tempo tra 10 e 500 BPM.`);let n=k(e),r=n.bars.find(e=>e.number===1)?.start??n.bars[n.firstComplete]?.start??0,i={bpm:t,bar_source:`aligned`};if(e.bar_times?.length||r>0){let a=n.bars.filter(e=>e.length===n.full||e.start===r).map(n=>r+(n.start-r)*e.bpm/t).filter(t=>t>=0&&t<e.duration);i.bar_times=a.length?a:[r]}return n.bars.some(e=>e.number===1)&&(i.first_numbered_bar=k({...e,...i}).at(r).bar),i}function gt(e,t,n,r){let{bar:i,tick:a}=e.at(t),o=E(e.q),s=E(e.bars[i].length),c=s%o,l=(a*12-c)/o,u=c+o*(n>0?Math.floor(l+1e-8)+1:Math.ceil(l-1e-8)-1);if(u<0&&a>1e-8&&(u=0),u<0){if(!i)return null;u=Math.max(0,E(e.bars[--i].length)-o)}else if(u>=s){if(!e.bars[++i])return null;u=0}let d=e.seconds(i,u/12);return d<r?d:null}function _t(){let e=60/96,t=[];for(let n=0;n<12;n++){let r=(r,i,a)=>t.push({id:`pocket-`+t.length,time:(4*n+r)*e,instrument:i,velocity:a});for(let e=0;e<8;e++)r(e/2,n%4==0&&!e?`crash`:e===7&&n%3==2?`hi_hat_open`:`hi_hat_closed`,e%2?68:87);for(let e of n%2?[0,1.5,2.5]:[0,2,2.5])r(e,`kick`,104);r(1,`snare`,104),r(3,`snare`,106),n%4==3&&(r(3.5,`high_tom`,88),r(3.75,`low_tom`,96))}return{version:1,name:`Midnight Pocket`,artist:`Drumfolio Sessions`,bpm:96,meter:`4/4`,duration:48*e,grid:16,tracks:{},mode:`stem`,sections:{1:`Groove`,5:`Variazione`,9:`Ripresa`},events:t,automatic:structuredClone(t)}}function vt(e,t,{firstBar:n=!1}={}){if(!Number.isFinite(t)||t<0||t>=e.duration)throw Error(`Scegli un punto prima della fine del brano.`);let r=k(e),i=r.bars.slice(r.firstComplete),a=i.length?i:r.bars;return yt(e,a,a.reduce((e,n)=>Math.abs(n.start-t)<Math.abs(e.start-t)?n:e),t,n)}function yt(e,t,n,r,i){let a=r-n.start,o={bar_times:t.map(e=>e===n?r:e.start+a).filter(t=>t>=0&&t<e.duration),bar_source:`aligned`};if(i||Number.isInteger(e.first_numbered_bar)||e.bar_source===`manual`){let t=k({...e,...o}),a=t.at(r).bar;o.first_numbered_bar=i?a:Math.max(0,Math.min(t.bars.length-1,a-n.number+1))}return o}function bt(e,t){if(e.meter!==`4/4`||!Number.isFinite(t)||t<0||t>=e.duration)throw Error(`Seleziona un colpo in una battuta di 4/4.`);let{bars:n,firstComplete:r}=k(e),i=n.slice(r),a=i.map((e,t)=>t?e.start-i[t-1].start:e.end-e.start),o=e=>Math.abs(t-(i[e].start-a[e]/8)),s=i.reduce((e,t,n)=>o(n)<o(e)?n:e,0),c=a[s],l=t+c/8;if(l-c<0){let n=i[s+1],r=n?n.start-i[s].start:240/e.bpm;c=t+r/8+r<e.duration?r:240/e.bpm,l=t+c/8}if(l>=e.duration)throw Error(`Il brano finisce prima dell’uno successivo.`);return{...yt(e,i,i[s],l,!0),bar_source:`pickup`}}function xt(e,t){if(!Number.isInteger(e.first_numbered_bar)&&e.bar_source!==`manual`)return t;let n=k(e).bars.find(e=>e.number===1)?.start;if(n===void 0)return t;let r={...e,...t,first_numbered_bar:void 0};if(e.bar_source===`pickup`)return{...t,...vt(r,n,{firstBar:!0}),bar_source:`pickup`};let{bars:i,full:a}=k(r),o=i.reduce((e,t,r)=>Math.abs(t.start-n)<Math.abs(i[e].start-n)?r:e,0);if([`manual`,`aligned`,`beat-this-aligned`].includes(e.bar_source)){let e=i.map(e=>e.start);o>0&&i[0].length<a&&e.shift();let s=e.indexOf(i[o].start);e[s]=n;let c={...t,bar_times:e,bar_source:`beat-this-aligned`};return{...c,first_numbered_bar:k({...r,...c}).at(n).bar}}return{...t,first_numbered_bar:o}}function St(e,t,n){let r=k(e).at(t).bar;if(!Number.isInteger(n)||n<1||n>r+1)throw Error(`Scegli un numero fra 1 e `+(r+1)+`.`);return r-n+1}function Ct(e,t,n){let r=e.events.find(e=>e.id===t);if(!r||![4,8,16,32,64].includes(n))throw Error(`Scegli un colpo e il valore della terzina.`);let i=k(e),a=e=>i.at(e.time,!0,e.snap_grid),{bar:o,tick:s}=a(r),c=E(s),l=384/(n*1.5),u=c+3*l;if(u>E(i.bars[o].length))throw Error(`La terzina supera la stanghetta. Scegli un valore più breve.`);let d=Ye(l),f=new Map,p=[],m=new Map;for(let n of[...e.events,...e.rests??[]]){if(O(n,e)!==O(r,e))continue;let i=a(n),s=E(i.tick);if(!(i.bar!==o||s>=u)){if(s<c){if(n.written&&s+E(n.written)>c)throw Error(`Una figura scritta occupa l’inizio della terzina.`)}else{if(n.voice||(s-c)%l||n.id!==t&&n.written&&n.written!==d)throw Error(`La terzina incontra un’altra figura. Accorciala o scegli un altro punto.`);if(n.instrument===r.instrument){if(m.has(s))throw Error(`Ci sono due colpi sovrapposti in questa posizione.`);m.set(s,n)}}}}for(let t=0;t<3;t++){let n=c+t*l,a=m.get(n),s=i.seconds(o,Ye(n));if(s>=e.duration)throw Error(`La terzina supera la fine del brano.`);a?f.set(a.id,{...a,written:d,snap_grid:a.snap_grid??e.grid??16}):p.push({id:crypto.randomUUID(),time:s,instrument:r.instrument,velocity:r.velocity,written:d,snap_grid:384})}return e.events.map(e=>f.get(e.id)??e).concat(p)}var wt=e=>86-D[e][1]*8/2,Tt=wt(`hi_hat_open`)-10,A=(e,t,n,r,i=1)=>`<line x1="${e}" y1="${t}" x2="${n}" y2="${r}" stroke="currentColor" stroke-width="${i}"/>`,Et=(e,t,n,r=32)=>`<text class="musicglyph" x="${e}" y="${t}" font-size="${r}">&#x${n};</text>`,Dt=[[1.13,.04,.54],[1.13,.57,.01],[1.08,1.5,1.5],[.99,.7,1.01],[1.28,.72,2],[1.46,1.71,2],[1.7,1.72,3.02],[1.94,2.76,3],[2.17,2.79,4]],Ot=e=>(58595+Math.log2(32/e)).toString(16).toUpperCase(),kt=[`E0A9`,`E0A8`,`E0A7`],At={hi_hat_pedal:kt,hi_hat_closed:kt,hi_hat_open:kt,crash:[`E0BE`,`E0BC`,`E0BB`],ride:[`E0DB`,`E0D9`,`E0D8`],unknown:kt},jt=[`E0A4`,`E0A3`,`E0A2`],Mt={hi_hat_pedal:`Piede solo · X nello spazio sotto il rigo`,kick:`Primo spazio dal basso`,low_tom:`Secondo spazio dal basso`,snare:`Terzo spazio dal basso`,mid_tom:`Quarta linea dal basso`,high_tom:`Quarto spazio dal basso`,ride:`Rombo sulla linea superiore`,hi_hat_closed:`Bacchetta · X nel primo spazio sopra il rigo`,hi_hat_open:`Bacchetta · X nello stesso spazio, con un cerchietto sopra. Tocca all’altezza del cerchietto per scriverlo`,crash:`Triangolo con taglio addizionale`,unknown:`Croce arancione da assegnare`};function Nt(e,t,n,r=!1,i=null){let a=wt(e),o=n===32?2:+(n===16),s=(At[e]??jt)[o];r&&(e===`crash`&&(s=kt[o]),e===`ride`&&(s=`E0D9`));let c=e===`crash`?A(t-7,a,t+7,a,.75):``;return(e===`hi_hat_open`?`<circle class="open-hat-mark"${i===null?``:` data-hat-target="${i}"`} cx="${t}" cy="${Tt}" r="2.8" fill="none" stroke="currentColor" stroke-width="1.25"/>`:``)+c+`<g class="${e===`unknown`?`uncertain`:``}">`+Et(t-4.4,a,s)+`</g>`}function Pt(e){let t=(e,t,n,r)=>`<li class="legend-row"><svg viewBox="${r}" aria-hidden="true">${n}</svg><div><b>${e}</b><small>${t}</small></div></li>`,n=Array.from({length:5},(e,t)=>A(2,86-t*8,70,86-t*8,.65)).join(``),r=e=>t(D[e][0],Mt[e],n+Nt(e,36,8),`0 23 72 75`),i=[[`drums`,`Tamburi`,[`kick`,`low_tom`,`snare`,`mid_tom`,`high_tom`].map(r)],[`cymbals`,`Piatti e altri segni`,[`hi_hat_pedal`,`hi_hat_closed`,`hi_hat_open`,`crash`,`ride`,`unknown`].map(r)],[`signs`,`Figure e segni`,[...[[`Ottavo · 1/8`,`Un tratto di unione o una bandierina`,`E1D7`],[`Sedicesimo · 1/16`,`Due tratti di unione o due bandierine`,`E1D9`],[`Trentaduesimo · 1/32`,`Tre tratti di unione o tre bandierine`,`E1DB`],[`Sessantaquattresimo · 1/64`,`Quattro tratti di unione o quattro bandierine`,`E1DD`],[`Punto di valore`,`Prolunga la figura della metà`,`E1E7`],[`Pausa di quarto`,`Un quarto di silenzio`,`E4E5`],[`Accento`,`Colpo marcato`,`E4A0`]].map(([e,n,r])=>t(e,n,Et(18,33,r,26),`0 0 48 55`)),t(`Terzina`,`Tre figure nel tempo di due`,A(5,24,15,24)+A(30,24,41,24)+`<text x="18" y="28">3</text>`,`0 0 48 55`),t(`Ghost note`,`Colpo leggero, indicato tra parentesi`,Et(12,33,`E0F5`,26)+Et(18,33,`E0A4`,26)+Et(27,33,`E0F6`,26),`0 0 48 55`)]]];return(e===`signs`?``:`<p class="key-intro">Conta le linee e gli spazi dal basso verso l’alto.</p>`)+`<div class="key-groups${e?` single`:``}">`+i.filter(([t])=>!e||t===e).map(([,t,n])=>`<section>${e?``:`<h3>`+t+`</h3>`}<ul>${n.join(``)}</ul></section>`).join(``)+`</div>`}function Ft(e,t){for(let n=0;n+1<e.length;n++){let r=e[n].find(e=>e.hit?.tie_over&&e.tick===t.bars[n].length-4);r&&!e[n+1].some(e=>!e.tick)&&e[n+1].push({tick:0,hit:{...r.hit,written:void 0,tie_over:!1,continuation:!0}})}}function It(e,t,n,r,i,a=[],o=null){let s=o?.width??350,c=o?.left??33,l=o?s-c-12:307,u=t.bars[e],d=u.length,f=e=>c+e*l/d,p=``,m=``,h=``,g=``;if(o?.staff!==!1){for(let e=0;e<5;e++)p+=A(0,86-e*8,s,86-e*8,.72);p+=`<g class="measure-start">`+A(0,54,0,86)+`</g>`+A(s,54,s,86)}o?.clef!==!1&&(p+=`<g class="staff-clef">`+Et(4,70,`E069`,26)+`</g>`);let _=[[],[]],ee=[];for(let e of n)_[Number(O(e.hit??e.rest,t)===`cymbals`)].push(e);let te=_.filter(e=>e.length).length,ne=Number(i.split(`/`)[0])*t.beat,re=t.beat*(i===`6/8`?3:1),ie=e=>Math.floor((ne-d+e)/re),ae=te===0&&d===ne,oe=e===0&&t.autoBars&&u.number<=0&&d<ne&&te===0;oe&&(p+=`<text x="`+f(d/2)+`" y="37" text-anchor="middle" class="beat">Prima dell’uno · `+(u.end-u.start).toLocaleString(`it`,{maximumFractionDigits:2})+` s</text>`);function se(n,o,s,c,l=!1){let u=t.seconds(e,n.tick),d=n.rest??{id:`gap-`+e+`-`+c+`-`+E(n.tick),time:u,voice:c,written:n.value,snap_grid:384,implicit:!0,measure:l};if(d.implicit&&a.some(e=>e.voice===c&&Math.abs(e.time-u)<1e-6&&e.written===n.value))return;let f=at(n.value),m=l?`di battuta · `+i:f.label,h=ee.length;ee.push({x:o,y:s,rest:d,value:n.value,room:n.room}),p+=`<g class="rest-mark" data-rest-target="`+h+`" aria-label="Pausa `+m+`"><title>Pausa `+m+`</title>`,d.id===r&&(p+=`<circle cx="`+o+`" cy="`+s+`" r="8.3" class="focus-note"/>`);let g=l?32:f.base,_=o-(l?4:2),[te,ne,re]=Dt[Math.log2(32/g)],ie=7*te+(f?.dotted?6:0);p+=`<rect class="rest-hit" x="`+(_-3)+`" y="`+(s-7*ne-3)+`" width="`+(ie+6)+`" height="`+(7*(ne+re)+6)+`" fill="transparent"/>`,p+=Et(_,s,Ot(g),28),!l&&f.dotted&&(p+=Et(o+8,s,`E1E7`,20)),p+=`</g>`}ae&&se({tick:0,value:d,room:d},f(d/2),62,`drums`,!0);for(let e=0;e<2&&!ae&&!oe;e++){if(!_[e].length&&(te||e))continue;let n=t.notation===`single`||e===1,a=n?1:-1,c=lt(_[e],d,t.beat,t.q,ne-d,i===`6/8`),l=te<2||_[e].some(e=>e.rest||e.hit?.written),u=te<2?70:n?46:94;for(let t of c){let i=f(t.tick);if(t.rest||!t.hits.length){let n=t.rest?.measure&&t.value===ne;if(l&&se(t,n?f(d/2):i,n?62:u,e?`cymbals`:`drums`,n),!t.hits.length)continue}let{base:a,dotted:c}=at(t.value),p=t.hits.map(e=>wt(e.instrument));t.stemX=i+(n?4.3:-4.2),t.top=n?Math.min(...p)-23:Math.max(...p)+22,t.start=n?Math.max(...p):Math.min(...p),t.flags=Math.max(0,Math.log2(8/a));for(let e of t.hits){let n=wt(e.instrument);if(ee.push({x:i,y:n,hit:e,value:t.value,room:t.room}),e.id===r&&(h+=`<circle cx="${i}" cy="${n}" r="8.3" class="focus-note"/>`),h+=Nt(e.instrument,i,a,o?.traditional,ee.length-1),e.ornament===`flam`){let e=i-9;h+=Et(e-2,n+2,`E0A4`,17)+A(e+2,n+2,e+2,n-10,.8)+Et(e+2,n-10,`E240`,13)+A(e-1,n-4,e+5,n-8,.8)}if(e.continuation||e.tie_over&&t.tick===d-4){let t=e.continuation?4:i+3,r=e.continuation?i-3:s-3;h+=`<path d="M `+t+` `+(n+2)+` Q `+(t+r)/2+` `+(n+10)+` `+r+` `+(n+2)+`" fill="none" stroke="currentColor" stroke-width="1.3"/>`}c&&(h+=Et(i+(e.touch===`ghost`?12:7),n,`E1E7`,20)),e.touch===`ghost`&&(h+=Et(i-9,n,`E0F5`,26)+Et(i+6,n,`E0F6`,26))}t.hits.some(e=>e.touch===`accent`)&&(h+=Et(i-4,n?t.top-4:t.top+8,`E4A0`,22))}for(let e=0;e<c.length;){let t=c[e];if(!at(t.value)?.triplet){e++;continue}let r=e+1;for(;r<c.length&&r<e+3&&c[r].value===t.value;)r++;if(c.slice(e,r).some(e=>e.hits.length||l)){let e=f(t.tick)-2,i=f(c[r-1].tick)+5,a=(e+i)/2,o=n?16:115,s=n?3:-3;i-e>14&&(p+=A(e,o+s,e,o)+A(e,o,a-4,o)+A(a+4,o,i,o)+A(i,o,i,o+s)),p+=`<text class="tuplet" x="`+a+`" y="`+(o+3)+`" text-anchor="middle" font-size="9" font-style="italic">3</text>`}e=r}for(let e=0;e<c.length;){let t=c[e];if(!t.hits.length||t.value>=32){e++;continue}let r=e;for(;t.flags&&r+1<c.length&&c[r+1].flags&&ie(c[r+1].tick)===ie(t.tick);)r++;let i=c.slice(e,r+1),o=(n?Math.min:Math.max)(...i.map(e=>e.top));for(let e=0;e<i.length;e++){let t=i[e];if(m+=A(t.stemX,t.start,t.stemX,o,1.1),i.length===1&&t.flags)m+=Et(t.stemX,o,(57920+2*(t.flags-1)+ +!n).toString(16),28);else for(let n=0;n<t.flags;n++){let r=o+a*n*3.8;i[e+1]?.flags>n?m+=A(t.stemX,r,i[e+1].stemX,r,2.8):i[e-1]?.flags>n||(m+=A(t.stemX,r,t.stemX+(e?-5:5),r,2.8))}}e=r+1}}for(let e=0;!oe&&e<d;e++){let n=e+ne-d;n%t.beat===0&&(g+=`<text x="${f(e)}" y="129" class="beat">${1+n/t.beat}</text>`)}return{targets:ee,html:`<svg class="staff" data-bar="${e}" viewBox="0 0 ${s} 139" role="img" aria-label="${u.number>0?`Battuta `+u.number:d<ne?`Anacrusi`:`Intro`}${ae?`, pausa di battuta`:``}">${p}${m}${h}${g}<g class="cursor" visibility="hidden"><line y1="20" y2="114"/><circle cy="20" r="2.8"/></g></svg>`}}var Lt={battute:`Battute o tempo sbagliati`,cassa:`Cassa`,rullante:`Rullante`,tom:`Tom`,timpano:`Timpano`,piatti:`Hi-hat e piatti`,importazione:`L’importazione si blocca o è troppo lenta`,altro:`Altro`,bene:`Va bene, voglio solo dirlo`},Rt=(e,t)=>String(e??``).replace(/\s+/g,` `).trim().slice(0,t),zt=e=>Math.floor(e/60)+`:`+String(Math.floor(e%60)).padStart(2,`0`);function Bt(n,r={}){let i=[`App: `+Rt(r.version,40)+(r.platform?` · `+Rt(r.platform,20):``)];if(r.browser&&i.push(`Dispositivo: `+Rt(r.browser,180)),(r.cores||r.memory)&&i.push(`Processore: `+[r.cores&&r.cores+` core`,r.memory&&`memoria circa `+r.memory+` GB`].filter(Boolean).join(`, `)),!n||n.mode===`pdf`)return i;n.engine&&i.push(`Motore: `+Rt(n.engine,160)),n.duration>0&&i.push(`Durata del brano: `+zt(n.duration)),n.bpm>0&&i.push(`Tempo: `+Number(n.bpm.toFixed(1))+` BPM, `+Rt(n.meter||`4/4`,8));let a=n.analysis_report;if(a){let n=Object.values(a).reduce((e,t)=>e+(t?.ms>0?t.ms:0),0);n&&i.push(`Tempo di analisi, somma delle fasi: `+Math.round(n/1e3)+` s`),t(a)&&i.push(`Fasi interrotte: `+Object.keys(a).filter(e=>a[e]?.state===`failed`).map(t=>e[t]??t).join(`, `)),a.kickSnare?.state===`fallback`&&i.push(`Cassa e rullante: motore precedente`)}return i}function Vt({problem:e,bar:t,title:n,note:r},i){let a=[`Problema: `+(Lt[e]??Lt.altro)];Rt(n,120)&&a.push(`Brano: `+Rt(n,120)),Rt(t,40)&&a.push(`Battuta: `+Rt(t,40));let o=String(r??``).trim().slice(0,600);return o&&a.push(``,o),[...a,``,`--- Dati tecnici ---`,...i].join(`
`)}var Ht=(e,t,n)=>`mailto:`+(e??``)+`?subject=`+encodeURIComponent(`Drumfolio beta · `+(Lt[t]??Lt.altro))+`&body=`+encodeURIComponent(n.replace(/\n/g,`\r
`)),Ut=c(`App`,{web:()=>v(()=>import(`./web-BZR6yw7n.js`).then(e=>new e.AppWeb),[])}),Wt=c(`Browser`,{web:()=>v(()=>import(`./web-BmI0Q1PF.js`).then(e=>new e.BrowserWeb),[])}),Gt={BASE_URL:`/drumfolio-beta/`,DEV:!1,MODE:`production`,PROD:!0,SSR:!1,VITE_ENGINE_341:`1`,VITE_SUPABASE_PUBLISHABLE_KEY:`sb_publishable_TEyTU3tuJHc9kGNAHSJOhg_AJdzNgss`,VITE_SUPABASE_URL:`https://eskaigregmpgljwkhtph.supabase.co`},Kt=!!(Gt.VITE_SUPABASE_URL&&Gt.VITE_SUPABASE_PUBLISHABLE_KEY),qt=s.isNativePlatform(),Jt=s.getPlatform()===`android`,Yt=`drumfolio-oauth-callbacks`,Xt={ios:Gt.VITE_RC_IOS_KEY,android:Gt.VITE_RC_ANDROID_KEY}[s.getPlatform()],Zt=!!(qt&&Xt),Qt=!qt,$t=Qt||Jt,en=Kt&&$t?`sb-${new URL(Gt.VITE_SUPABASE_URL).hostname.split(`.`)[0]}-auth-token`:null,tn=`drumfolio://auth/callback`,nn=qt?tn:location.origin+location.pathname,rn,an,on,sn;async function cn(){if(!Kt)throw Error(`L’accesso online sarà disponibile dopo la configurazione del servizio.`);return an??=v(async()=>{let{createClient:e}=await import(`./dist-DwhOg3L3.js`);return{createClient:e}},[]).then(({createClient:e})=>e(Gt.VITE_SUPABASE_URL,Gt.VITE_SUPABASE_PUBLISHABLE_KEY,{auth:{flowType:`pkce`,detectSessionInUrl:!qt,...en?{storageKey:en}:{}}})),rn=await an,rn}async function ln(){return(await cn()).auth}function un(){if(!en)return null;try{let e=JSON.parse(localStorage.getItem(en))?.user;return typeof e?.id==`string`&&e.id?e:null}catch{return null}}async function dn(){if(!Kt)return null;let e=un();if($t&&!navigator.onLine)return e;let t=ln().then(e=>e.getSession()),{data:n,error:r}=await(e?Promise.race([t,new Promise(t=>setTimeout(()=>t({data:{session:{user:e}}}),2500))]):t);if($t&&r?.name===`AuthRetryableFetchError`)return un();if(r)throw r;return n.session?.user??null}async function fn(e){let t=await crypto.subtle.digest(`SHA-256`,new TextEncoder().encode(e));return Array.from(new Uint8Array(t),e=>e.toString(16).padStart(2,`0`)).join(``)}async function pn(e,t){if(!Kt)return;let n=await ln();if(n.onAuthStateChange((t,n)=>{$t&&t===`INITIAL_SESSION`&&!n&&un()||setTimeout(()=>e(n?.user??null,t===`PASSWORD_RECOVERY`),0)}),!qt)return;async function r(e){if(e!==tn&&!e.startsWith(tn+`?`))return;let r=new URLSearchParams(e.slice(26));if(r.has(`error`)){await Wt.close().catch(()=>{}),t(Error(r.get(`error`)===`access_denied`?`Accesso annullato.`:`Il servizio non ha completato l’accesso. Riprova.`));return}let i=r.get(`code`);if(i&&i!==sn){sn=i;try{let e=await fn(i),t=(localStorage.getItem(Yt)||``).split(` `).filter(Boolean);if(t.includes(e))return;let a=r.get(`sb_flow_id`),{error:o}=await n.exchangeCodeForSession(i,a?{flowId:a}:void 0);if(o)throw o;localStorage.setItem(Yt,[...t.slice(-7),e].join(` `))}catch(e){sn=null,t(e)}finally{await Wt.close().catch(()=>{})}}}await Ut.addListener(`appUrlOpen`,({url:e})=>r(e).catch(t));let i=await Ut.getLaunchUrl();i?.url&&await r(i.url)}async function mn(e,t,n){let r=await ln();if(e===`google`||e===`apple`){let{data:t,error:n}=await r.signInWithOAuth({provider:e,options:{redirectTo:nn,skipBrowserRedirect:qt}});if(n)throw n;qt&&await Wt.open({url:t.url});return}let i;if(i=e===`register`?await r.signUp({email:t,password:n,options:{emailRedirectTo:nn}}):e===`password`?await r.updateUser({password:n}):await r.signInWithPassword({email:t,password:n}),i.error)throw i.error;return i.data}async function hn(){if(Jt&&en&&!navigator.onLine){for(let e of Object.keys(localStorage))(e===en||e.startsWith(en+`-`))&&localStorage.removeItem(e);return!0}let{error:e}=await(await ln()).signOut({scope:`local`});if(e&&(!$t||e.name!==`AuthRetryableFetchError`||un()))throw e;return!1}async function gn(e){if(!Zt)throw Error(`Lo store non è attivo in questa versione.`);on||=(async()=>{let e=await v(()=>import(`./esm-B-glVamg.js`).then(e=>e.t),__vite__mapDeps([3,1]));return await e.Purchases.configure({apiKey:Xt}),e})().catch(e=>{throw on=null,e});let t=await on,n=t.Purchases,r=await n.getAppUserID();return e&&r.appUserID!==e.id?await n.logIn({appUserID:e.id}):!e&&!(await n.isAnonymous()).isAnonymous&&await n.logOut(),t}async function _n(e){if(!Zt)return{active:!1,credits:null,packages:[]};let{Purchases:t}=await gn(e),[{customerInfo:n},r,i]=await Promise.all([t.getCustomerInfo(),t.getOfferings(),t.getVirtualCurrencies().then(({virtualCurrencies:e})=>Object.values(e.all)).catch(()=>null)]);return{active:!!n.entitlements.active[Gt.VITE_RC_ENTITLEMENT||`plus`],credits:i,packages:r.current?.availablePackages??[]}}async function vn(e,t){await(await gn(e)).Purchases.purchasePackage({aPackage:t})}async function yn(e){await(await gn(e)).Purchases.restorePurchases()}async function bn(e){let{error:t}=await(await ln()).updateUser({data:{display_name:e}});if(t)throw t}async function xn(e,t){let n=Gt.VITE_MEDIA_RESOLVER_URL;if(!n||!Kt)return null;let r=new URL(n);if(r.protocol!==`https:`&&!(r.protocol===`http:`&&[`localhost`,`127.0.0.1`].includes(r.hostname)))throw Error(`Il servizio per i link richiede HTTPS.`);let{data:i,error:a}=await(await ln()).getSession();if(a)throw a;if(!i.session)return null;let o=await fetch(r,{method:`POST`,signal:t,redirect:`error`,credentials:`omit`,headers:{"Content-Type":`application/json`,Authorization:`Bearer `+i.session.access_token},body:JSON.stringify({url:e.href})});if(!o.ok)throw Error(`Il servizio non ha potuto leggere questo post.`);let s=decodeURIComponent(o.headers.get(`X-Audio-Title`)||`Audio dal post`);return new File([await o.blob()],s+`.m4a`,{type:`audio/mp4`})}async function Sn(e){let{error:t}=await(await ln()).resetPasswordForEmail(e,{redirectTo:nn});if(t)throw t}async function Cn(e,t){if(!e||t!==`ELIMINA`)throw Error(`Conferma richiesta.`);let n=await cn(),r=n.storage.from(`drumfolio-pdf`);for(;;){let{data:t,error:n}=await r.list(e,{limit:100});if(n)throw n;if(!t.length)break;let i=await r.remove(t.map(t=>e+`/`+t.name));if(i.error)throw i.error}let{error:i}=await n.rpc(`drumfolio_delete_my_account`,{confirmation:t});if(i)throw i}var wn=10485760;function Tn(e){if(!(e instanceof ArrayBuffer)||!e.byteLength||e.byteLength>10485760||!new TextDecoder().decode(e.slice(0,1024)).includes(`%PDF-`))throw Error(`Scegli uno spartito PDF valido, fino a 10 MB.`)}function En(e){if(e.version!==1||typeof e.name!=`string`||!e.name.trim()||!Number.isSafeInteger(e.pages)||e.pages<1)throw Error(`Dati dello spartito PDF non validi.`);return{version:1,mode:`pdf`,name:e.name.slice(0,500),pages:e.pages}}async function Dn(e,t){Tn(t);let n=await new Promise((e,n)=>{let r=new FileReader;r.onload=()=>e(r.result.split(`,`)[1]),r.onerror=()=>n(r.error),r.readAsDataURL(new Blob([t],{type:`application/pdf`}))});return{...En(e),events:[],automatic:[],pdf:n}}function On(e){let t=En(e);if(typeof e.pdf!=`string`||e.pdf.length>13981016)throw Error(`File PDF non valido.`);let n=atob(e.pdf),r=new Uint8Array(n.length);for(let e=0;e<n.length;e++)r[e]=n.charCodeAt(e);return Tn(r.buffer),{project:t,bytes:r.buffer}}var kn=`drumfolio-pdf`,An=1048576;async function jn(e,t,n,r,i){if(Tn(i),i.byteLength<=1048576)return Dn(r,i);let a=t+`/`+n+`.pdf`,{error:o}=await e.storage.from(kn).upload(a,i,{contentType:`application/pdf`,upsert:!1});if(o&&String(o.statusCode??o.status)!==`409`&&o.error!==`Duplicate`)throw o;return{...En(r),events:[],automatic:[],pdf_path:a}}async function Mn(e,t,n,r){if(!r.pdf_path)return On(r);if(r.pdf_path!==t+`/`+n+`.pdf`)throw Error(`Percorso del PDF non valido.`);let{data:i,error:a}=await e.storage.from(kn).download(r.pdf_path);if(a)throw a;let o=await i.arrayBuffer();return Tn(o),{project:En(r),bytes:o}}function Nn(e){mt(e);let t=e=>typeof e==`string`?e.slice(0,500):void 0,n=e=>e.map(({id:e,time:t,instrument:n,velocity:r,written:i,touch:a,ornament:o,flam_delay:s,tie_over:c,snap_grid:l})=>({id:e,time:t,instrument:n,velocity:r,written:i,touch:a,ornament:o,flam_delay:s,tie_over:c,snap_grid:l}));return{version:1,mode:e.mode===`composition`?`composition`:void 0,name:t(e.name),score_title:t(e.score_title),artist:t(e.artist),notation:e.notation===`single`?`single`:void 0,bpm:e.bpm,meter:e.meter,duration:e.duration,grid:e.grid??16,bar_times:e.bar_times,bar_source:t(e.bar_source),first_numbered_bar:Number.isInteger(e.first_numbered_bar)?e.first_numbered_bar:void 0,sections:e.sections?Object.fromEntries(Object.entries(e.sections).filter(([e,t])=>/^\d+$/.test(e)&&typeof t==`string`).map(([e,n])=>[e,t(n)])):void 0,events:n(e.events),automatic:n(e.automatic),detection:e.detection?{level:e.detection.level,overrides:e.detection.overrides,minimum:e.detection.minimum,excluded:e.detection.excluded}:void 0,hidden_rests:e.hidden_rests?.map(({time:e,voice:t,written:n})=>({time:e,voice:t,written:n})),rests:e.rests?.map(({id:e,time:t,voice:n,written:r,measure:i,snap_grid:a})=>({id:e,time:t,voice:n,written:r,measure:i,snap_grid:a}))}}var Pn,Fn=!1,In,Ln=``;function Rn(e){Ln=e,window.dispatchEvent(new Event(`sync-status`))}function zn(e=800){_e()&&(clearTimeout(In),In=setTimeout(Hn,e))}function Bn(e){if(e.error)throw e.error;return e.data}async function Vn(){let e=_e(),t=await cn(),n=async()=>{let{data:n,error:r}=await t.auth.getSession();if(r)throw r;if(n.session?.user?.id!==e)throw Error(`Sessione di un altro account.`)};await n();let r=()=>t.from(`drumfolio_scores`),i=await Le(),a=new Map(i.map(e=>[e.id,e])),o=new Set,s=new Map;for(let t=0;;t+=250){let n=Bn(await r().select(`id,revision`).eq(`owner_id`,e).order(`id`).range(t,t+249));for(let e of n)s.set(e.id,e.revision);if(n.length<250)break}await n();for(let[e,t]of s){let n=a.get(e);t!==n?.revision&&t!==n?.change&&o.add(e)}let c=new Set;for(let a of i)try{if(a.deleted){await n();let i=s.get(a.id);if(i){if(i!==a.revision&&i!==a.lastChange){o.add(a.id);continue}if(!Bn(await r().delete().eq(`owner_id`,e).eq(`id`,a.id).eq(`revision`,i).select(`id`))?.length){Fn=!0;continue}}a.pdf&&Bn(await t.storage.from(kn).remove([e+`/`+a.id+`.pdf`])),await Re(a.id,{pending:!1,expected:Ce(a)}),o.delete(a.id);continue}if(a.revision&&!s.has(a.id)){if(await n(),a.change){let e={...a.project,name:a.project.name+` (copia locale)`,score_title:(a.project.score_title||a.project.name)+` (copia locale)`};await je(a.id,e),Fn=!0}await Re(a.id,{pending:!1,expected:Ce(a)})?window.dispatchEvent(new CustomEvent(`remote-score`,{detail:a.id})):Fn=!0;continue}if(o.has(a.id))continue;if(!a.change&&a.project.mode===`pdf`&&!a.pdfStorageChecked){let e=await S(`settings`,[`pdf`,a.id]);if(e){let t=e.byteLength>An;await Se(a.id,e=>{if(Ce(e)===Ce(a))return{...e,pdfStorageChecked:!0,change:t?crypto.randomUUID():null}}),t&&(Fn=!0)}}if(!a.change)continue;if(s.get(a.id)!==a.change){let n={score:a.project.mode===`pdf`?await jn(t,e,a.id,a.project,await S(`settings`,[`pdf`,a.id])):Nn(a.project),revision:a.change};if(a.revision){if(Bn(await r().update(n).eq(`owner_id`,e).eq(`id`,a.id).eq(`revision`,a.revision).select(`id`)).length===0){Fn=!0;continue}}else{let t=await r().insert({...n,id:a.id,owner_id:e});if(t.error?.code===`23505`){o.add(a.id);continue}Bn(t)}}await Se(a.id,e=>{if(e&&e.revision===a.revision)return{...e,pdfStorageChecked:a.project.mode===`pdf`,revision:a.change,change:e.change===a.change?null:e.change}})}catch{c.add(a.project?.score_title||a.project?.name||a.title||a.id)}for(let n of o){let i=n;try{let o=Bn(await r().select(`id,score,revision`).eq(`owner_id`,e).eq(`id`,n).maybeSingle());if(!o){Fn=!0;continue}i=o.score?.score_title||o.score?.name||n;let s;if(o.score.mode===`pdf`){let r=await Mn(t,e,n,o.score);s=r.bytes,o.pdfStorageChecked=!!o.score.pdf_path||s.byteLength<=1048576,o.score=r.project}else mt(o.score);let c=await Ie(o,s,a.get(n)?.deleted?a.get(n):void 0);c&&s&&!o.pdfStorageChecked&&(Fn=!0),c===`conflict`&&(Fn=!0,window.dispatchEvent(new Event(`score-conflict`))),c&&window.dispatchEvent(new CustomEvent(`remote-score`,{detail:n}))}catch{c.add(i)}}return[...c]}function Hn(){if(!_e())return;if(!navigator.onLine){Rn(`Sincronizzazione in attesa. Le modifiche sono salvate sul dispositivo.`);return}if(Pn)return Fn=!0,Pn;let e=async()=>{let e;do Fn=!1,e=await Vn();while(Fn);Rn(e.length?`Spartiti da sincronizzare: `+e.join(`, `):`Spartiti sincronizzati`)};return Rn(`Sincronizzazione in corso…`),Pn=Promise.resolve().then(()=>navigator.locks?navigator.locks.request(`drumfolio-sync-`+_e(),e):e()).catch(()=>Rn(`Sincronizzazione in attesa. Le modifiche sono salvate sul dispositivo.`)).finally(()=>{Pn=null}),Pn}function Un(){_e()&&(window.addEventListener(`score-written`,()=>zn()),window.addEventListener(`online`,()=>zn(0)),document.addEventListener(`visibilitychange`,()=>{document.hidden||zn(0)}),setInterval(()=>{!document.hidden&&navigator.onLine&&zn(0)},6e4),Hn())}var j=(e,t,n,r=``)=>`<button class="menu-row" data-act="${T(e)}"><i>${C(t)}</i><span><strong>${T(n)}</strong>${r?`<small>`+T(r)+`</small>`:``}</span>${C(`chevron-right`)}</button>`,Wn=(e,t=``)=>`<div class="page-head"><h1>${T(e)}</h1>${t?`<p>`+T(t)+`</p>`:``}</div>`,Gn=(e,t)=>`<section class="section-group"><h2>${T(e)}</h2><div class="section-card">${t}</div></section>`,Kn=(e,t)=>`<button class="mint-button" data-act="${e}">${T(t)}</button>`,qn=(e,t)=>`<details><summary>${T(e)}${C(`chevron-down`)}</summary><p>${T(t)}</p></details>`,Jn=[[`Come scrivo una rullata in trentaduesimi?`,`Durante l’importazione Drumfolio cerca le sequenze di rullante al tempo del brano e scrive i colpi riconosciuti in 1/32. Per inserire una rullata a mano, seleziona il primo colpo di rullante, tocca Rullata 1/32, indica il numero di colpi e scegli Scrivi rullata. Quattro colpi occupano un ottavo, otto occupano un quarto. Se hai la batteria isolata sul dispositivo puoi anche rilevare la sequenza e applicare la proposta. Annulla ripristina sia i colpi sia la griglia.`],[`Come importo un brano?`,`Tocca il +, scegli un file da File o Download e tieni Drumfolio in primo piano. La batteria viene separata sul dispositivo. Al termine si apre lo spartito.`],[`Come correggo un colpo?`,`In Studio tocca la nota e scegli lo strumento, oppure trascinala. Vicino al dito compare il nome e senti il suono quando cambi strumento. Per passare da hi-hat aperto a chiuso, che condividono la posizione, usa Strumento. Con un doppio tocco aggiungi un colpo. Con il cestino lo elimini.`],[`Come scrivo durate e pause?`,`Seleziona una nota e cambia Valore, oppure dimezzalo o raddoppialo con − e +. I colpi simultanei con lo stesso gambo condividono la durata. Puoi scegliere anche un valore puntato o cambiare il tocco in accento o ghost note. Per scrivere una pausa tocca Inserisci pausa, scegli il valore e tocca il rigo nella voce dei tamburi o dei piatti. Seleziona una pausa scritta per cambiarla, eliminarla o trasformarla in un colpo. Annulla e Ripristina sono sotto lo spartito.`],[`Come scelgo l’inizio della battuta 1?`,`In Studio tocca Inizio battute e poi il punto sul rigo dove senti l’uno. Per usare la posizione del player, scegli Usa cursore. Se il brano inizia sul levare del 4, seleziona quel colpo e tocca Usa come levare del 4. La battuta 1 inizierà un ottavo dopo. Con Annulla recuperi la griglia precedente.`],[`Come ascolto soltanto la batteria?`,`Nel player tocca la sorgente audio e scegli Batteria isolata. Per confrontarla con la trascrizione scegli Suoni dello spartito.`],[`Come suono con la modalità Live?`,`Apri un brano, tocca Live e avvia il player. Il cursore segue il tempo. Il pulsante con le due frecce mette in loop la battuta corrente.`],[`Dove trovo lo spartito che sto scrivendo?`,`Tocca Salva in Studio. In Repertorio apri I miei spartiti e tocca il titolo per continuare. Da ospite ritrovi il lavoro nello stesso browser. Con il tuo account puoi sincronizzarlo anche sugli altri dispositivi.`],[`Dove sono i miei brani?`,`Da ospite i brani restano sul dispositivo. Nella beta web e su Android, accedendo con Google puoi sincronizzare spartiti e correzioni. Originale e batteria isolata restano sul dispositivo.`],[`Posso usare il link di un post?`,`Incolla il link nella nuova trascrizione. Per YouTube, Instagram e TikTok scegli anche il file del post. Drumfolio conserva il riferimento accanto al brano.`]],Yn=s.getPlatform()===`android`,Xn=!Qt&&(!Yn||Zt),Zn=new Set([`studio`,`repertorio`,`supporto`,`account`,`altro`,`accesso`,`registrazione`,`profilo`,`plus`,`legenda`,`licenze`,`password`,`recupero`,`elimina-account`,`numerazione`,`segnala`]);function Qn(e){let t=document.getElementById(`section-screen`),n=document.getElementById(`app-nav`),r=e=>document.getElementById(e),i=`repertorio`,a=`repertorio`,o=0,c=e.user,l=null,u=null,d=!1,f,p=`account`;async function m(t){if(f)f.page=t;else{f={page:t},document.body.inert=!0,e.pause();try{await e.flush()}finally{location.replace(location.pathname+location.search+`#`+f.page),location.reload()}}}function h(){let t=location.hash.slice(1);return!Zn.has(t)||[`studio`,`numerazione`].includes(t)&&!e.active()?`repertorio`:t}function g(e){h()===e?b():location.hash=e}function _(t){e.notify(t?.message||`Operazione interrotta.`)}async function ee(){let e=c?`profile:`+c.id:`profile:guest`,t=await S(`settings`,e);return t||(t={id:c?.id??crypto.randomUUID(),name:``},await we(`settings`,e,t)),t}let te=()=>l?.name||c?.user_metadata?.display_name||c?.email||`Musicista ospite`;function ne(){let e=[`accesso`,`registrazione`,`profilo`,`password`,`recupero`,`elimina-account`,`plus`].includes(i)?`account`:[`legenda`,`licenze`,`numerazione`].includes(i)?`altro`:i===`segnala`?`supporto`:i;n.querySelectorAll(`[data-route]`).forEach(t=>{t.dataset.route===e?t.setAttribute(`aria-current`,`page`):t.removeAttribute(`aria-current`)})}function re(t){if(t.project.mode===`pdf`){let{name:e,pages:n}=t.project;return`<button class="song-row" data-score="${T(t.id)}"><i class="record-disc">${C(`book-open`)}</i><span><strong>${T(e)}</strong><small>PDF · ${n} ${n===1?`pagina`:`pagine`}</small></span>${C(`chevron-right`)}</button>`}let n=t.project,r=n.artist||n.name.split(` - `).slice(0,-1).join(` - `),i=n.score_title||n.name.split(` - `).at(-1),a=[r,He(n.duration),Math.round(n.bpm)+` BPM`].filter(Boolean).join(` · `);return`<button class="song-row" data-score="${T(t.id)}"><i class="record-disc">${C(n.mode===`composition`?`pencil-line`:`disc-3`)}</i><span><strong>${T(i)}</strong><small>${T(a)}</small></span>${t.id===e.active()?`<b class="open-dot" title="Spartito aperto"></b>`:C(`chevron-right`)}</button>`}async function ie(){let[e,t]=await Promise.all([Ee(),S(`settings`,`pending-song`)]),n=e.filter(e=>e.id!==`pocket-study`).sort((e,t)=>e.project.name.localeCompare(t.project.name,`it`)),r=`<section class="home-hero"><div class="home-hero-content"><h1>${n.length?`Nuova trascrizione`:`Il tuo primo brano`}</h1>
      <p>Importa una canzone per ottenere lo spartito modificabile della batteria.</p>
      <button class="home-upload" data-act="new">${C(`upload`)}Carica un brano</button> <button class="compose-home" data-act="compose">${C(`pencil-line`)}Scrivi uno spartito</button></div></section>`,i=Ge(n,re);return r+(t?Gn(`Importazione incompleta`,j(`resume`,`history`,`Riprendi importazione`,t.file.name)+j(`discard`,`trash-2`,`Scarta importazione incompleta`)):``)+`<section aria-labelledby="home-songs"><div class="catalog-title"><h2 id="home-songs">Il tuo repertorio</h2>${n.length?`<span>`+n.length+`</span>`:``}</div>${i}</section>
      <div class="home-shortcuts">${j(`pdf`,`book-open`,`Importa spartito PDF`,`Fino a 10 MB`)}${j(`project`,`folder-open`,`Apri un progetto`,`File .drums`)}${j(`demo`,`headphones`,`Prova una demo`,`Midnight Pocket`)}</div>`}function ae(){return Wn(`Supporto`,`Guida a Drumfolio Studio`)+Gn(`Beta`,j(`segnala`,`pencil-line`,`Segnala un errore`,`Oppure dicci cosa va bene`))+Gn(`Domande frequenti`,Jn.map(([e,t])=>qn(e,t)).join(``))+j(`legenda`,`book-open`,`Legenda dello spartito`)}let oe=()=>({version:Je.version,platform:s.getPlatform(),browser:navigator.userAgent,cores:navigator.hardwareConcurrency,memory:navigator.deviceMemory}),se=[];function v(){let t=e.active()?e.project():null,n=t&&t.mode!==`pdf`,r=n&&a===`studio`;return se=Bt(r?t:null,oe()),Wn(`Segnala un errore`,`Si apre la tua app di posta con il messaggio già scritto. Lo invii tu.`)+`<form id="feedback-form" class="account-form"><label>Che cosa non va?<select name="problem" required><option value="">Scegli</option>${Object.entries(Lt).map(([e,t])=>`<option value="${e}">${T(t)}</option>`).join(``)}</select></label>`+(n?`<label>Di quale brano parli?<select name="scope" required><option value="">Scegli</option><option value="open"${r?` selected`:``}>${T(t.score_title||t.name)}, aperto in Studio</option><option value="other">Un altro brano o nessuno</option></select></label><label id="feedback-bar"${r?``:` hidden`}>Battuta<input name="bar" maxlength="40" value="${T(e.barInfo().number)}" autocomplete="off"></label>`:``)+`<label>Titolo e artista, se vuoi<input name="title" maxlength="120" autocomplete="off"></label><label>Racconta in poche parole<textarea name="note" rows="4" maxlength="600"></textarea></label><details class="feedback-facts"><summary>Dati tecnici inclusi${C(`chevron-down`)}</summary><pre>${T(se.join(`
`))}</pre></details><p class="page-note">Audio e spartito restano sul dispositivo. Nell’email inserisci l’indirizzo di chi ti ha dato la beta.</p><button class="mint-button" type="submit">Prepara l’email</button><button class="secondary-btn" type="button" data-act="copy-feedback">Copia il messaggio</button></form>`}function ce(t){let n=r(`feedback-form`),i=n?.elements.scope;if(!i)return;t.name===`problem`&&t.value===`importazione`&&(i.value=`other`);let a=i.value===`open`;r(`feedback-bar`).hidden=!a,se=Bt(a?e.project():null,oe()),n.querySelector(`.feedback-facts pre`).textContent=se.join(`
`)}let le=()=>{let e=Object.fromEntries(new FormData(r(`feedback-form`)));return e.scope!==`open`&&delete e.bar,[e.problem,Vt(e,se)]};async function ue(){l=await ee();let e=te();return Wn(`Account`)+`<div class="profile-card"><div class="avatar">${T(e.trim().slice(0,1).toUpperCase())}</div><h2>${T(e)}</h2><p>${T(c?.email||`Profilo su questo dispositivo`)}</p><small>ID · ${T(l.id)}</small>${Kn(`profilo`,`Modifica profilo`)}</div>`+(c?``:Gn(`Accesso`,j(`accesso`,`log-in`,`Accedi o registrati`)))+(Xn?Gn(`Crediti e abbonamento`,`<div id="balance" class="balance" aria-live="polite">${Zt?`Caricamento saldo…`:`Trascrizione locale inclusa`}</div>`+j(`plus`,`ticket`,`Drumfolio Plus`,`Piani e ripristino acquisti`)):``)+(c?await de():``)+(c?Gn(`Gestione account`,(Qt?``:j(`password`,`lock-keyhole`,`Cambia password`))+j(`logout`,`log-in`,`Esci dall’account`)+j(`elimina-account`,`trash-2`,`Elimina account e dati`)):``)}let y=e=>`<strong>${e.active?`Drumfolio Plus`:`Piano Studio`}</strong>${e.credits===null?`<p>Saldo crediti temporaneamente non disponibile.</p>`:e.credits.map(e=>`<p>`+T(e.name)+` · `+T(e.balance)+`</p>`).join(``)}`;async function de(){let e=(await Pe()).map(e=>j(`adopt-`+e.id,`cloud-upload`,e.project.score_title||e.project.name,`Copia nel mio account`)).join(``);return($t?Gn(`Sincronizzazione`,`<p class="page-note" id="sync-status" role="status">${T(Ln||`Spartiti e correzioni nel tuo account`)}</p>`+j(`sync`,`cloud-upload`,`Sincronizza ora`,`MP3 e batteria isolata restano sul dispositivo`)):``)+(e?Gn(`Scegli uno spartito ospite da copiare`,e):``)}function fe(){if(Qt&&i!==`password`)return`<div class="login-image"></div>`+Wn(`Accedi a Drumfolio`,`Ritrova spartiti e correzioni sui tuoi dispositivi.`)+`<div class="providers"><button data-act="google" `+(Kt?``:`disabled`)+`>Continua con Google</button></div>`+(Kt?``:`<p class="page-note">Accesso Google non configurato in questa anteprima.</p>`)+`<div class="end-actions">`+Kn(`repertorio`,`Continua come ospite`)+`</div>`;let e=i===`registrazione`,t=i===`password`,n=Kt?``:` disabled`;return`<div class="login-image"></div>`+Wn(t?`Cambia password`:e?`Crea un account`:`Accedi a Drumfolio`)+(Kt?``:`<div class="guest-access"><p>Il profilo ospite è disponibile su questo dispositivo. L’accesso online richiede il collegamento del servizio account.</p>`+Kn(`repertorio`,`Continua come ospite`)+`</div>`)+`<form class="account-form" id="auth-form">${t?``:`<label>Email<input name="email" type="email" autocomplete="email" required`+n+`></label>`}<label>${t?`Nuova password`:`Password`}<input name="password" type="password" autocomplete="${e||t?`new-password`:`current-password`}" ${e||t?`minlength="8"`:``} required${n}></label><button class="mint-button" ${n}>${t?`Salva password`:e?`Crea account`:`Accedi`}</button></form>`+(t?``:`<div class="providers"><button data-act="google"${n}>Continua con Google</button><button data-act="apple"${n}>Continua con Apple</button></div>`)+(t?``:`<div class="end-actions">${e?``:`<button data-act="recupero">Password dimenticata?</button>`}<button data-act="${e?`accesso`:`registrazione`}">${e?`Ho già un account`:`Registrati`}</button>${Kt?`<button data-act="repertorio">Continua come ospite</button>`:``}</div>`)}async function pe(){if(i===`repertorio`)return ie();if(i===`supporto`)return ae();if(i===`segnala`)return v();if(i===`account`)return ue();if([`accesso`,`registrazione`,`password`].includes(i))return fe();if(i===`recupero`)return Wn(`Recupera password`)+`<form id="reset-form" class="account-form"><label>Email<input type="email" name="email" required autocomplete="email"></label><button class="mint-button">Invia link di recupero</button></form>`;if(i===`elimina-account`&&c)return Wn(`Elimina il tuo account`,`Perderai definitivamente profilo, spartiti e PDF sincronizzati. Se hai un abbonamento, gestiscilo anche nello store.`)+`<form id="delete-account-form" class="account-form"><label>Scrivi ELIMINA per confermare<input name="confirmation" required pattern="ELIMINA" autocomplete="off"></label><button class="secondary-btn" type="submit">Elimina definitivamente il mio account</button></form>`;if(i===`profilo`)return l=await ee(),Wn(`Modifica profilo`)+`<form id="profile-form" class="account-form"><label>Nome visualizzato<input name="name" required maxlength="60" value="${T(l.name||c?.user_metadata?.display_name||``)}" placeholder="Il tuo nome"></label><button class="mint-button">Salva profilo</button></form>`;if(i===`plus`&&!Xn)return ue();if(i===`plus`)return Wn(`Drumfolio Plus`)+Gn(`Abbonamento`,`<div id="offers" class="balance" role="status">`+(Zt?`Caricamento piani…`:`Gli acquisti saranno disponibili con la distribuzione sugli store. Le trascrizioni locali sono già incluse.`)+`</div>`)+`<button class="secondary-btn" data-act="restore" ${Zt?``:`disabled`}>${C(`history`)}Ripristina acquisti</button>`;if(i===`numerazione`){let t=e.barInfo();return Wn(`Numera la battuta`,`Il cursore si trova nella battuta che inizia a `+t.time.toFixed(2).replace(`.`,`,`)+` s.`)+`<form id="bar-form" class="account-form"><label>Numero di battuta<input name="bar" type="number" inputmode="numeric" min="1" max="${t.max}" step="1" value="${Math.max(1,t.number)}" required></label><p class="page-note">La numerazione automatica conta anche le battute intere di pausa. Puoi scegliere qui un primo numero diverso.</p><button class="mint-button">Applica allo spartito</button></form><button class="secondary-btn reset-count" data-act="auto-bars">Conta tutte le battute intere</button>`}if(i===`legenda`)return Wn(`Legenda dello spartito`)+Pt();if(i===`licenze`){let e=await fetch(`/drumfolio-beta/third-party.txt`);if(!e.ok)throw Error(`Licenze non disponibili.`);return Wn(`Licenze`)+`<pre class="licenses">`+T(await e.text())+`</pre>`}let t=``;try{let n=new URL(e.sourceLink());n.protocol===`https:`&&!n.username&&!n.password&&(t=Gn(`Fonte del brano`,`<a class="source-link" target="_blank" rel="noopener noreferrer" href="`+T(n.href)+`">`+T(n.hostname)+` `+C(`external-link`)+`</a>`))}catch{}return Wn(`Altro`)+t+Gn(`Studio`,(e.active()?j(`numerazione`,`list-music`,`Numera la battuta al cursore`):``)+j(`legenda`,`drum`,`Legenda dello spartito`)+j(`project`,`folder-open`,`Apri progetto .drums`)+j(`supporto`,`headset`,`Supporto`))+Gn(`Drumfolio`,(Xn?j(`plus`,`ticket`,`Piani e acquisti`):``)+j(`licenze`,`book-open`,`Licenze software`))+`<p class="page-note"><a href="/drumfolio-beta/privacy.html">Privacy della beta</a></p><p class="page-note">Drumfolio Studio · `+T(Je.version)+`</p>`}async function me(e){try{let t=await _n(c);if(e!==o)return;u=t,i===`account`&&(r(`balance`).innerHTML=y(t)),i===`plus`&&(r(`offers`).innerHTML=y(t)+(t.packages.length?t.packages.map((e,t)=>j(`buy-`+t,`ticket`,e.product.title,e.product.priceString)).join(``):`<p>Nessun piano disponibile nello store.</p>`))}catch{e===o&&((r(`balance`)||r(`offers`)).textContent=`Store irraggiungibile. Riapri questa sezione per riprovare.`)}}async function b(){let n=++o;i=h();let s=i===`studio`;s||e.pause(),document.body.classList.toggle(`section-open`,!s),document.body.classList.toggle(`studio-open`,s),r(`workspace`).hidden=!s,t.hidden=s,document.querySelector(`.transport`).hidden=!s,document.querySelector(`.modes`).hidden=!s;let l=i===`repertorio`;(l||s)&&(a=i),document.body.classList.toggle(`home-open`,l),r(`home-account`).hidden=!l,r(`home-account`).innerHTML=C(`circle-user-round`)+(c?`Il mio account`:`Accedi`),r(`library`).hidden=l;let u=s?`Torna alla Home`:a===`studio`?`Torna allo spartito`:`Torna al repertorio`;if(r(`library`).setAttribute(`aria-label`,u),r(`library`).title=u,r(`library`).classList.toggle(`home-link`,s),r(`library`).innerHTML=s?C(`house`)+`<span>Home</span>`:C(`arrow-left`),r(`upgrade`).hidden=!Xn||s||i===`plus`,ne(),window.scrollTo(0,0),s)t.replaceChildren();else{t.setAttribute(`aria-busy`,`true`),t.replaceChildren();try{let e=await pe();if(n!==o)return;t.innerHTML=e+`<p id="page-status" class="page-note" role="status"></p>`,Zt&&[`account`,`plus`].includes(i)&&me(n)}catch(e){n===o&&(t.textContent=e.message)}finally{n===o&&t.removeAttribute(`aria-busy`)}}}let he=t=>{r(`page-status`)?r(`page-status`).textContent=t:e.notify(t)};async function x(t){if(Zn.has(t))g(t);else if(t===`copy-feedback`){if(!r(`feedback-form`).reportValidity())return;try{await navigator.clipboard.writeText(le()[1])}catch{throw Error(`Copia non riuscita. Usa Prepara l’email.`)}he(`Messaggio copiato. Incollalo dove preferisci e invialo a chi ti ha dato la beta.`)}else if(t===`sync`)await Hn(),await b();else if(t.startsWith(`adopt-`)&&c)await Fe(t.slice(6)),await b();else if(t===`auto-bars`)await e.numberBar(null);else if(t===`compose`)e.compose();else if(t===`demo`)await e.openDemo();else if(t===`new`)e.create();else if(t===`file`)r(`song-file`).click();else if(t===`pdf`)r(`pdf-file`).click();else if(t===`project`)r(`project-file`).click();else if(t===`resume`){let t=await S(`settings`,`pending-song`);t&&await e.resume(t)}else if(t===`discard`)await Oe(),await b();else if(t===`login`||t===`google`||t===`apple`)await mn(t);else if(t===`logout`)await hn()?await m(`account`):g(`account`);else if(t===`restore`||t.startsWith(`buy-`)){if(d)return;d=!0;try{t===`restore`?await yn(c):await vn(c,u.packages[Number(t.slice(4))]),await b(),he(t===`restore`?`Verifica acquisti completata.`:`Acquisto completato.`)}finally{d=!1}}}return n.onclick=t=>{let n=t.target.closest(`button`);n&&(n.id===`new-action`?e.create():g(n.dataset.route))},t.oninput=()=>Ke(t),t.onchange=e=>{Ke(t),ce(e.target)},t.onclick=t=>{let n=t.target.closest(`button`);n&&(n.dataset.manage?qe(n.dataset.manage,async(t,n)=>{await e.libraryChange(t,n),await b()},_).catch(_):n.dataset.score?S(`scores`,n.dataset.score).then(t=>e.open(t)).catch(_):n.dataset.act&&x(n.dataset.act).catch(e=>he(e.message)))},t.onsubmit=async t=>{if(t.preventDefault(),d)return;d=!0;let n=t.target,r=new FormData(n),a=n.querySelector(`button[type=submit],.mint-button`);a.disabled=!0;try{if(n.id===`feedback-form`)location.href=Ht(``,...le()),he(`Se la posta non si apre, tocca Copia il messaggio.`);else if(n.id===`reset-form`)await Sn(r.get(`email`)),he(`Se l’indirizzo è registrato riceverai un link per impostare la nuova password.`);else if(n.id===`delete-account-form`){let e=c.id;p=`repertorio`;let t=async()=>{await Cn(e,r.get(`confirmation`)),await ze(),await hn()};navigator.locks?await navigator.locks.request(`drumfolio-sync-`+e,t):await t(),g(`repertorio`)}else if(n.id===`bar-form`)await e.numberBar(Number(r.get(`bar`)));else if(n.id===`profile-form`){let e=String(r.get(`name`)).trim();if(!e)throw Error(`Inserisci un nome.`);c&&await bn(e),await we(`settings`,c?`profile:`+c.id:`profile:guest`,{...l,name:e}),g(`account`)}else{let e=i===`registrazione`,t=await mn(i===`password`?`password`:e?`register`:`login`,r.get(`email`),r.get(`password`));e&&!t?.session?he(`Controlla la tua email per confermare la registrazione.`):g(`account`)}}catch(e){p=`account`,he(e.message)}finally{d=!1,a.disabled=!1}},r(`upgrade`).onclick=()=>g(`plus`),r(`home-account`).onclick=()=>g(c?`account`:`accesso`),r(`library`).onclick=()=>g(i===`studio`?`repertorio`:a),window.addEventListener(`hashchange`,b),Yn&&Ut.addListener(`backButton`,()=>{let e=document.querySelector(`dialog[open]`);if(e){let t=new Event(`cancel`,{cancelable:!0});e.dispatchEvent(t)&&e.close()}else i===`repertorio`?Ut.minimizeApp():g([`registrazione`,`profilo`,`plus`,`password`,`recupero`,`elimina-account`].includes(i)?`account`:`repertorio`)}),pn((t,n)=>{!$t&&(t?.id??null)!==_e()&&(e.pause(),ge(t?.id??null),e.forgetActive());let r=c?.id!==t?.id||c?.email!==t?.email||c?.user_metadata?.display_name!==t?.user_metadata?.display_name;$t&&(t?.id??null)!==_e()?m(n?`password`:t?`account`:p).catch(_):(c=t,n&&t?g(`password`):t&&[`accesso`,`registrazione`].includes(i)?g(`account`):r&&i!==`studio`&&b())},_).catch(_),window.addEventListener(`sync-status`,()=>{r(`sync-status`)&&(r(`sync-status`).textContent=Ln)}),window.addEventListener(`remote-score`,()=>{i===`repertorio`&&b()}),{go:g,render:b}}var $n=`audio/*,video/mp4,.mp3,.wav,.m4a,.aac,.flac,.ogg,.webm,.mp4,.mid,.midi`;function er(e){return/(^|\.)(youtube\.com|youtu\.be|instagram\.com|tiktok\.com)$/.test(e.hostname.toLowerCase())}function tr(e){let t;try{t=new URL(e.trim())}catch{throw Error(`Inserisci un collegamento HTTPS completo.`)}if(t.protocol!==`https:`||t.username||t.password)throw Error(`Usa un collegamento HTTPS pubblico.`);return t}async function nr(e,t){let n=await fetch(e,{signal:t,credentials:`omit`,referrerPolicy:`no-referrer`});if(!n.ok)throw Error(`Il link non ha restituito un file audio.`);let r=n.headers.get(`Content-Type`)?.split(`;`)[0]??``;if(r.startsWith(`text/`)||r===`application/json`)throw Error(`Il link apre una pagina. Abbina il file audio per trascriverlo.`);let i=decodeURIComponent(e.pathname.split(`/`).pop()||`Audio da link`);return new File([await n.blob()],i,{type:r})}async function rr(){if(!navigator.mediaDevices?.getUserMedia||!window.MediaRecorder)throw Error(`Il microfono non è accessibile. Puoi importare una registrazione dai File.`);let e=await navigator.mediaDevices.getUserMedia({audio:{echoCancellation:!1,noiseSuppression:!1,autoGainControl:!1}}),t=()=>e.getTracks().forEach(e=>e.stop());try{let n=[`audio/mp4`,`audio/webm;codecs=opus`,`audio/ogg;codecs=opus`].find(e=>MediaRecorder.isTypeSupported(e)),r=new MediaRecorder(e,n?{mimeType:n}:{}),i=[],a=new Promise((e,a)=>{r.ondataavailable=e=>{e.data.size&&i.push(e.data)},r.onstop=()=>{t();let a=r.mimeType||i[0]?.type||n||`audio/mp4`,o=a.includes(`webm`)?`webm`:a.includes(`ogg`)?`ogg`:`m4a`,s=new Date().toISOString().slice(0,19).replace(`T`,` `).replaceAll(`:`,`-`);e(new File(i,`Registrazione `+s+`.`+o,{type:a}))},r.onerror=()=>{t(),a(Error(`La registrazione è stata interrotta.`))}});return r.start(1e3),{result:a,stop(){r.state===`inactive`?t():r.stop()}}}catch(e){throw t(),e}}function ir({importFile:e,pause:t}){let n=e=>document.getElementById(e),r=n(`create-sheet`),i=n(`create-status`),a=n(`song-file`),o,s,c,l,u=0,d=n(`record-audio`),f=n(`pick-song`);a.accept=$n;function p(e){f.disabled=e,n(`link-form`).querySelector(`button`).disabled=e,n(`import-url`).disabled=e}function m(){r.open&&r.close()}function h(){u++,o&&=(o.stop(),null),clearInterval(s),c?.abort(),c=null,l=null,p(!1),d.disabled=!1,d.classList.remove(`recording`),d.querySelector(`span`).textContent=`Registra al microfono`,n(`link-form`).reset(),i.textContent=``,f.querySelector(`strong`).textContent=`Scegli un file`}function g(){r.open||(t(),h(),r.showModal())}function _(e){i.textContent=e.name===`NotAllowedError`?`Consenti il microfono nelle impostazioni di Drumfolio.`:e.message||`Operazione interrotta.`}async function ee(t,n){m(),await e(t,n)}return r.addEventListener(`close`,h),r.onclick=e=>{if(e.target===r){let t=r.getBoundingClientRect();(e.clientY<t.top||e.clientX<t.left||e.clientX>t.right)&&m()}},n(`close-create`).onclick=m,f.onclick=()=>a.click(),a.onchange=async e=>{let t=e.target.files[0];a.value=``,t&&await ee(t,l)},n(`import-url`).oninput=()=>{l=null,f.querySelector(`strong`).textContent=`Scegli un file`,i.textContent=``},n(`link-form`).onsubmit=async e=>{e.preventDefault();let t=u;try{let e=tr(n(`import-url`).value);l=e.href,p(!0),d.disabled=!0,i.textContent=`Lettura del link…`,c=new AbortController;let r=er(e);r&&(f.querySelector(`strong`).textContent=`Abbina il file del post`);let a=r?await xn(e,c.signal):await nr(e,c.signal);if(!a){i.textContent=`Collega il file audio o video del post. Il link verrà salvato insieme allo spartito.`;return}t===u&&await ee(a,e.href)}catch(e){t===u&&e.name!==`AbortError`&&(i.textContent=(e instanceof TypeError?`Il sito non consente di scaricare il file da questo link.`:e.message)+` Puoi scegliere il file dal dispositivo.`)}finally{t===u&&(p(!1),d.disabled=!1)}},d.onclick=async()=>{if(o){d.disabled=!0,o.stop();return}let e=u;p(!0),d.disabled=!0;try{let t=await rr();if(e!==u){t.stop(),await t.result;return}o=t,d.disabled=!1,d.classList.add(`recording`);let n=Date.now(),r=()=>{d.querySelector(`span`).textContent=`Termina e trascrivi · `+He((Date.now()-n)/1e3)};r(),s=setInterval(r,300),i.textContent=`Registrazione in corso`;let a=await t.result;e===u&&await ee(a)}catch(t){e===u&&_(t)}finally{e===u&&(o=null,clearInterval(s),p(!1),d.disabled=!1,d.classList.remove(`recording`),d.querySelector(`span`).textContent=`Registra al microfono`)}},g}var ar=[`Stiamo preparando lo spartito della tua canzone, un colpo alla volta.`,`Puoi già scaldare i polsi. Il paradiddle sul tavolo vale come riscaldamento.`,`Ci vuole un po’, perché ci piace fare le cose per bene. Anche le pause.`,`Se stai tenendo il tempo con il piede, siamo già in due.`,`Le ghost note parlano piano. Qui in studio c’è posto anche per chi sussurra.`,`Hai presente quella bacchetta spaiata? È un buon momento per cercare la sua gemella.`,`Grazie della pazienza. Stiamo dando a ogni colpo il suo posto sul rigo.`,`Un saluto a chi è partito con due colpetti sul tavolo e adesso sta facendo un assolo.`,`La cassa fa «tum», il rullante risponde «pa». La conversazione promette bene.`,`Prova a contare fino a quattro senza muovere la testa. Difficile, eh?`,`Un ottavo puntato è un ottavo che si è fermato ancora un po’.`,`La cosa bella di una batteria immaginaria? Puoi avere tutti i tom che vuoi.`,`Uno, due, tre, quattro… E niente, ci siamo ricascati.`,`Le ginocchia fanno da tom, il pavimento da cassa. Chi ha bisogno della sala prove?`,`Tra batteristi ci si capisce. A volte basta dire «pa-pa-tum».`,`Bacchette pronte? C’è un leggio che aspetta proprio questa canzone.`],or=0;function sr(e){function t(){e.textContent=ar[or],or=(or+1)%ar.length}t(),e.hidden=!1;let n=window.setInterval(t,8e3);return()=>{window.clearInterval(n),e.hidden=!0,e.textContent=``}}var cr=`/drumfolio-beta/assets/KICK-DZiLFu8G.mp3`,lr=`/drumfolio-beta/assets/SNARE-C4NL-P2o.mp3`,ur=`/drumfolio-beta/assets/HH%20CLOSED-zKU_qbP1.mp3`,dr=`/drumfolio-beta/assets/HH%20OPEN-LT3A2x1M.mp3`,fr=`/drumfolio-beta/assets/CRASH-QqE9u_A4.mp3`,pr=`/drumfolio-beta/assets/RIDE-JTqQoHUZ.mp3`,mr=`/drumfolio-beta/assets/TOM-DOJr4yeC.mp3`,hr=`/drumfolio-beta/assets/TIMP-BgbCJjJV.mp3`;async function gr(e,t){let n=await e.arrayBuffer(),r=n.byteLength>=4&&new DataView(n).getUint32(0)===1716281667;try{return await t.decodeAudioData(r?n.slice(0):n)}catch(e){if(!r)throw e}let{FLACDecoder:i}=await v(async()=>{let{FLACDecoder:e}=await import(`./flac-BqfAJ19Z.js`);return{FLACDecoder:e}},[]),a=new i;await a.ready;try{let{channelData:e,sampleRate:r,samplesDecoded:i,errors:o}=await a.decodeFile(new Uint8Array(n));if(!i||o.length)throw Error(`File FLAC incompleto.`);let s=t.createBuffer(e.length,i,r);if(e.forEach((e,t)=>s.copyToChannel(e,t)),r===t.sampleRate)return s;let c=Math.ceil(i*t.sampleRate/r),l=new OfflineAudioContext(e.length,c,t.sampleRate),u=l.createBufferSource();return u.buffer=s,u.connect(l.destination),u.start(),await l.startRendering()}finally{a.free()}}function _r(e,t,n,r,i,a){let o=n+Math.max(0,e-t)*r;return o<i||a===null?Math.min(o,i):a+(o-i)%(i-a)}function vr(e,t){let n=t===`6/8`?e.beat*3:e.beat,r=[];for(let[t,i]of e.bars.entries()){let a=e.full-i.length;for(let o=(n-a%n)%n;o<i.length;o+=n)r.push({time:e.seconds(t,o),click:!0,accent:o+a===0})}return{pulse:n,clicks:r,beats:e.full/n}}function yr(e,t,n,r,i,a,o){let s=Math.max(i,Math.min(a,t));if(n===null||s!==t||n+r>e.length)return s;let c=Math.max(i,t-o),l=Math.min(a,t+o,e.length-r),u=s,d=-1/0;function f(t){let i=0,a=0;for(let o=0;o<r;o+=12){let r=e[t+o];i+=r*e[n+o],a+=r*r}let o=i/Math.sqrt(a+1e-12);o>d&&(d=o,u=t)}f(s);for(let e=c;e<=l;e+=8)f(e);let p=u;for(let e=Math.max(c,p-7);e<=Math.min(l,p+7);e++)f(e);return u}var br={kick:cr,snare:lr,hi_hat_closed:ur,hi_hat_open:dr,crash:fr,ride:pr,mid_tom:mr,high_tom:mr,low_tom:hr,hi_hat_pedal:ur},M,xr,Sr,Cr=0,wr,Tr,Er,Dr=!1;function Or(e){Dr=e,Er&&(Er.gain.value=+!!e)}var kr,Ar,jr=1,Mr=1;function Nr(e,t){Mr=e,jr=t,kr&&(kr.gain.value=t,Ar.gain.value=e)}var Pr=new Set,N=()=>!!wr,Fr=()=>wr?_r(M.currentTime,wr.begin,Cr,wr.rate,wr.end,wr.repeatAt):Cr;async function Ir(e=!0){M??=new AudioContext,kr||(kr=M.createGain(),Ar=M.createGain(),Er=M.createGain(),Er.connect(M.destination),Or(Dr),kr.connect(M.destination),Ar.connect(M.destination),Nr(Mr,jr)),await M.resume(),e&&(xr??=Promise.all([...new Set(Object.values(br))].map(async e=>{let t=await fetch(e);if(!t.ok)throw Error(`Campione audio non disponibile.`);let n=await M.decodeAudioData(await t.arrayBuffer()),r=0;if(e.endsWith(`.mp3`)){let e=Math.min(n.length,Math.round(n.sampleRate*.02));for(let t=0;t<n.numberOfChannels;t++){let r=n.getChannelData(t);for(let t=0;t<e;t++)if(Math.abs(r[t])>.001){e=t;break}}r=Math.max(0,e/n.sampleRate-.001)}return[e,{buffer:n,offset:r}]})).then(Object.fromEntries).catch(e=>{throw xr=null,e}),Sr=await xr)}function Lr(e,t,n,r=kr){let i=Sr?.[br[e]];if(!i)return;let a=M.createBufferSource(),o=M.createGain();a.buffer=i.buffer,e===`high_tom`&&(a.playbackRate.value=2**(3/12)),o.gain.value=n*.7,a.connect(o).connect(r),Pr.add(a),a.onended=()=>{Pr.delete(a),o.disconnect()},a.start(t,i.offset)}var Rr=0;function zr(){Rr++}function Br(e){return e===`ghost`?.38:e===`accent`?1.3:1}async function Vr(e,t){let n=++Rr;await Ir(),n===Rr&&Lr(e,M.currentTime,.8*Br(t),M.destination)}async function Hr(e){return await Ir(!1),gr(e,M)}function Ur(e,t,n=M.destination){t?e.connect(t).connect(n):e.connect(n),Pr.add(e),e.onended=()=>{Pr.delete(e),e.disconnect(),t?.disconnect()}}function Wr(e,t,n=M.destination){let r=M.createOscillator(),i=M.createGain();r.frequency.value=t?1500:1e3,i.gain.setValueAtTime(.001,e),i.gain.exponentialRampToValueAtTime(t?.24:.16,e+.002),i.gain.exponentialRampToValueAtTime(.001,e+.035),Ur(r,i,n),r.start(e),r.stop(e+.036)}function Gr(){N()&&(Cr=Fr()),clearInterval(Tr),wr=null;for(let e of Pr)e.stop();Pr.clear()}function Kr(e){Gr(),Cr=e}function qr(e,t){let n=0,r=e.length;for(;n<r;){let i=n+r>>>1;e[i].time<t?n=i+1:r=i}return n}function Jr(e,t){return{from:e,when:t,index:qr(wr.events,e),grain:0,previousTail:null,started:!1}}function Yr(e,t,n,{rate:r,end:i,repeatAt:a,clicks:o,leadBeats:s,beatSeconds:c}){Gr(),Cr=t;let l=M.currentTime+.025,u=l+s*c/r;wr={rate:r,end:i,repeatAt:a,track:n,events:[...e,...o].sort((e,t)=>e.time-t.time),begin:u},wr.pass=Jr(t,u);for(let e=0;e<s;e++)Wr(l+e*c/r,e===0);Zr(),Tr=setInterval(Zr,25)}function Xr(e,t,n,r){let{track:i,rate:a,end:o}=e,s=Math.min(o,i.duration);if(t.from>=s)return;if(a===1){if(t.started)return;let e=Math.max(0,M.currentTime-t.when),n=t.from+e;if(n<s){let r=M.createBufferSource();r.buffer=i,Ur(r,null,Ar),r.start(t.when+e,n,s-n)}t.started=!0;return}let c=i.sampleRate,l=Math.round(c*.032),u=l/c,d=i.getChannelData(0),f=Math.ceil(t.from*c),p=Math.min(d.length,Math.ceil(s*c)),m=Math.min(r,t.when+(s-t.from)/a);for(;;t.grain++){let e=t.when+t.grain*u;if(e>=n||e>=m)return;if(e+u<M.currentTime){t.previousTail=null;continue}let r=yr(d,Math.round((t.from+a*t.grain*u)*c),t.previousTail,l,f,Math.max(f,p-2*l),Math.round(.008*c)),o=Math.min(2*u,m-e,(p-r)/c);if(o<=0)continue;let s=M.createBufferSource(),h=M.createGain();s.buffer=i;let g=e+Math.min(u,o);h.gain.setValueAtTime(+!t.grain,e),h.gain.linearRampToValueAtTime(1,g),h.gain.linearRampToValueAtTime(0,e+o),Ur(s,h,Ar),s.start(e,r/c,o),t.previousTail=r+l}}function Zr(){let e=wr;if(!e||!e.pass)return;let t=M.currentTime+.16;for(;e.pass&&e.pass.when<t;){let n=e.pass,r=n.when+(e.end-n.from)/e.rate;for(e.track&&Xr(e,n,t,r);n.index<e.events.length;){let r=e.events[n.index],i=n.when+(r.time-n.from)/e.rate;if(r.time>=e.end||i>=t)break;if(n.index++,i<M.currentTime-.025)continue;let a=Math.max(M.currentTime,i);if(r.click){Dr&&Wr(a,r.accent,Er);continue}if(!jr)continue;let o=r.velocity/127*Br(r.touch);r.ornament===`flam`&&Lr(r.instrument,Math.max(M.currentTime,a-(r.flam_delay??.026)/e.rate),o*.45),Lr(r.instrument,a,o)}if(r>t)return;e.pass=e.repeatAt===null?null:Jr(e.repeatAt,r)}}var Qr=e=>document.getElementById(e);function $r({analysisJob:e,openProject:n,renderHome:r,settled:i,clearTrack:a,pause:o,notify:s,fail:c,dialog:l,action:u}){async function d(c){if(e.active)return;let l=new AbortController;e.active=l;let u=Qr(`import-progress`),d=(e,t,n)=>{Qr(`import-phase`).textContent=e,Qr(`import-meter`).value=t;let r=n>=60?Math.ceil(n/60)+` min`:Math.max(1,Math.ceil(n))+` s`;Qr(`import-detail`).textContent=Number.isFinite(n)&&n>0?`Separazione · circa `+r+` rimanenti`:`Analisi sul dispositivo`};Qr(`import-title`).textContent=c.file.name,Qr(`cancel-import`).disabled=!1,d(`Preparazione del brano`,0),o(),a(),u.showModal();let f=sr(Qr(`import-message`)),p;if(navigator.wakeLock)try{p=await navigator.wakeLock.request(`screen`)}catch{}try{await i(),await we(`settings`,`pending-song`,c);let{analyzeSong:e}=await v(async()=>{let{analyzeSong:e}=await import(`./import-song-P03r795x.js`);return{analyzeSong:e}},__vite__mapDeps([4,1,5])),r=await e(c.file,l.signal,d,c.retry?null:De);l.signal.throwIfAborted(),c.sourceUrl&&(r.project.source_url=c.sourceUrl);let a={id:c.id,project:r.project};mt(a.project),Qr(`cancel-import`).disabled=!0,d(`Salvataggio dello spartito`,.99),await n(await Ne(a,c.file,r.stem)),t(a.project.analysis_report)?s(`Trascrizione parziale. Apri i dettagli per riprovare.`):a.project.events.length?a.project.duration>=8&&a.project.bar_source===`estimated`?s(`Spartito pronto · battute stimate dai colpi di batteria.`):s(`Spartito pronto per la modifica.`):s(`Nessun colpo rilevato. Puoi aggiungerlo sul rigo.`)}catch(e){if(l.signal.aborted)await Oe(),s(`Importazione annullata.`);else throw e}finally{f(),e.active=null,u.close(),await p?.release(),window.location.hash&&window.location.hash!==`#repertorio`||await r()}}Qr(`cancel-import`).onclick=()=>e.active?.abort(),Qr(`import-progress`).oncancel=t=>{t.preventDefault(),Qr(`cancel-import`).disabled||e.active?.abort()};let f=ir({pause:o,async importFile(e,t){try{if(/\.midi?$/i.test(e.name)||/audio\/(x-)?midi/i.test(e.type)){let{midiScore:r}=await v(async()=>{let{midiScore:e}=await import(`./midi-import-CLwnoems.js`);return{midiScore:e}},__vite__mapDeps([6,7,1])),i=await r(e);t&&(i.source_url=t),mt(i);let a={id:crypto.randomUUID(),project:i};await n(await we(`scores`,a.id,a))}else await d({id:crypto.randomUUID(),file:e,sourceUrl:t})}catch(e){c(e)}}});function p(){o(),l(`Scrivi uno spartito`,[]);let e=Qr(`dialog-body`);e.innerHTML=`<form class="tempo-form compose-form"><label>Titolo<input name="title" maxlength="120" value="Nuovo spartito" required></label><label>Tempo (♩ BPM)<input name="bpm" type="number" min="10" max="500" step=".01" value="120" required></label><label>Metrica<select name="meter" aria-label="Metrica"><option>4/4</option><option>3/4</option><option>6/8</option></select></label><label>Battute<input name="bars" type="number" min="1" max="512" value="4" required></label><button type="submit">Crea spartito</button></form>`;let t=e.firstElementChild;t.elements.title.select(),t.onsubmit=e=>{e.preventDefault(),Ir().catch(c);let r=t.elements,a=r.title.value.trim()||`Nuovo spartito`,o=r.meter.value,[s,l]=o.split(`/`).map(Number),d=r.bpm.valueAsNumber,f={version:1,name:a,score_title:a,mode:`composition`,duration:r.bars.valueAsNumber*s*4/l*60/d,meter:o,bpm:d,grid:16,events:[],automatic:[]},p={id:crypto.randomUUID(),project:f},m=t.querySelector(`button`);m.disabled=!0,u(async()=>{try{mt(f),await i(),await n(await we(`scores`,p.id,p)),Qr(`dialog`).close()}finally{m.disabled=!1}})()}}return{create:f,compose:p,importSong:d}}var ei=(e,t)=>e.overrides?.[t]??e.level;function ti(e,t){if(e?.level!==t?.level)return!1;let n=e.overrides??{},r=t.overrides??{};return Object.keys(n).length===Object.keys(r).length&&Object.entries(n).every(([e,t])=>r[e]===t)}var ni=[`time`,`instrument`,`velocity`,`written`,`touch`,`ornament`,`flam_delay`,`tie_over`,`snap_grid`];function ri(e,t,n=e.detection){let r=typeof t==`number`?{level:t,overrides:n?.overrides}:t;if(!ft(r)||!n)throw Error(`Sensibilità non valida.`);let i=new Map(e.events.map(e=>[e.id,e])),a=new Set(n.excluded),o=new Map(i),s=[];for(let[t,c]of e.automatic.entries()){let e=ei(r,c.instrument),l=ei(n,c.instrument);if(e===l)continue;let u=n.minimum[t],d=i.get(c.id);d?(a.delete(c.id),u>e&&ni.every(e=>d[e]===c[e])&&o.delete(d.id)):u<=l?a.add(c.id):u<=e&&!a.has(c.id)&&s.push(c)}let c=e=>e.instrument+`@`+Math.round(e.time*1e3),l=new Set([...o.values()].map(c));if(s.length){let t=k(e),n=new Map,r=new Set,i=e=>t.at(e.time,!0,e.snap_grid),a=(e,{bar:t,tick:n})=>e+`@`+t+`/`+n,u=new Map(e.automatic.map(e=>[e.id,e]));for(let e of o.values()){let t=u.get(e.id);t&&t.time===e.time&&t.instrument===e.instrument||r.add(a(e.instrument,i(e)))}for(let t of e.rests??[]){let{bar:r,tick:a}=i(t),o=O(t,e)+`@`+r;n.has(o)||n.set(o,[]),n.get(o).push([a,a+t.written])}for(let t of s){let s=i(t),u=n.get(O(t,e)+`@`+s.bar)??[];l.has(c(t))||r.has(a(t.instrument,s))||u.some(([e,t])=>s.tick>=e&&s.tick<t)||(o.set(t.id,{...t}),l.add(c(t)))}}return{events:[...o.values()].sort((e,t)=>e.time-t.time),detection:{minimum:n.minimum,level:r.level,...Object.keys(r.overrides??{}).length?{overrides:{...r.overrides}}:{},excluded:[...a]}}}var ii=[`hi_hat_closed`,`hi_hat_open`,`hi_hat_pedal`],ai=[...ii,`ride`,`crash`],oi={cymbals:ai,hats:ii},si={general:`Generale`,cymbals:`Piatti e hi-hat`,hats:`Tutti gli hi-hat`},ci=e=>e===40?`Consigliata`:e<40?`Meno colpi`:`Più colpi`,li=e=>si[e]??D[e][0],ui=[`snare`,`kick`,`high_tom`,`mid_tom`,`low_tom`,...ai,`unknown`];function di(e){let t=e=>`<option value="${e}">${li(e)}</option>`;return`<fieldset class="sensitivity-control" id="${e}-panel">
    <legend>Colpi sullo spartito</legend>
    <div class="sensitivity-row"><label class="sr" for="${e}-scope">Strumento o gruppo</label>
      <select id="${e}-scope">${t(`general`)}<optgroup label="Gruppi">${t(`cymbals`)}${t(`hats`)}</optgroup>
      <optgroup label="Singoli strumenti">${ui.map(t).join(``)}</optgroup></select>
      <output for="${e}" id="${e}-value">${ci(40)}</output></div>
    <input type="range" min="0" max="100" step="1" id="${e}" value="40" aria-describedby="${e}-hint">
    <small id="${e}-hint"></small>
    <button type="button" class="sensitivity-reset" id="${e}-reset" hidden></button>
  </fieldset>`}function fi(e,t=()=>{}){let n=t=>document.getElementById(e+t),r=n(``),i=n(`-scope`),a=n(`-reset`),o=n(`-panel`),s,c=()=>i.value===`general`?[]:oi[i.value]??[i.value];function l(){let e=c(),t=e.map(e=>ei(s,e)),o=new Set(t).size>1,l=o?Math.round(t.reduce((e,t)=>e+t,0)/t.length):t[0]??s.level;r.value=String(l);let u=o?`Valori diversi`:ci(l);n(`-value`).value=u,r.setAttribute(`aria-label`,`Colpi sullo spartito · `+li(i.value)),r.setAttribute(`aria-valuetext`,u+(o||l===40?``:`, posizione `+l+` di 100`));let d=s.overrides,f=Object.keys(d).length>0;a.hidden=e.length?!e.some(e=>Object.hasOwn(d,e)):!f&&s.level===40,a.textContent=e.length?`Usa il valore generale`:`Torna alla trascrizione consigliata`;let p=`La trascrizione consigliata è la più precisa. A sinistra restano solo i colpi più chiari, a destra compaiono anche quelli incerti.`;!e.length&&f&&(p=`Il valore generale si applica agli strumenti senza una regolazione personalizzata.`),e.length>1?p=`Sposta il cursore per impostare lo stesso valore per `+e.map(e=>li(e).toLowerCase()).join(`, `)+`.`:e.length&&(p=(a.hidden?`Segue il valore generale. `:``)+`Regola solo `+li(i.value).toLowerCase()+`.`),n(`-hint`).textContent=p;for(let e of i.options)Object.hasOwn(D,e.value)&&(e.textContent=li(e.value)+(Object.hasOwn(d,e.value)?` · `+ci(d[e.value]).toLowerCase():``))}function u(){l(),t(s,c(),li(i.value))}return r.oninput=()=>{let e=Number(r.value),t=c();if(!t.length)s={...s,level:e};else{let n={...s.overrides};for(let r of t)n[r]=e;s={...s,overrides:n}}u()},i.onchange=u,a.onclick=()=>{let e=c(),t={...s.overrides};for(let n of e)delete t[n];s=e.length?{...s,overrides:t}:{level:40,overrides:{}},u()},{load({level:e=40,overrides:t={}}={},n=`general`){s={level:e,overrides:{...t}},i.value=n,l()},refresh:u,read:()=>s,disable(e){o.disabled=e}}}var pi=e=>e===`snare`||e.endsWith(`_tom`)||e===`unknown`;function mi(e,t){let n=e.bars[e.at(t).bar];return(n.end-n.start)/n.length}function hi(e,t,n,r=1){let i=[],a=[];for(let o of e){if(a.length){let e=a.at(-1),s=mi(t,e.time);(r===2&&s>.052||Math.abs(o.time-e.time-r*s)>r*s*.22)&&(a.length>=n&&i.push(a),a=[])}a.push(o)}return a.length>=n&&i.push(a),i}function gi(e,t){return hi(e.filter(e=>e.instrument===`snare`).sort((e,t)=>e.time-t.time),t,3)}function _i(e,t,n){let r=e.events.find(e=>e.id===t&&e.instrument===`snare`);if(!r||!Number.isInteger(n)||n<2||n>32)throw Error(`Seleziona il primo rullante e scegli da 2 a 32 colpi.`);let i=k({...e,grid:32}),{bar:a,tick:o}=i.at(r.time,!0),s=r.time-i.seconds(a,o),c=[];for(let t=0;t<n;t++){if(!i.bars[a])throw Error(`La rullata supera la fine del brano.`);let t=i.seconds(a,o)+s;if(t>=e.duration)throw Error(`La rullata supera la fine del brano.`);c.push({time:t,velocity:r.velocity}),++o===i.bars[a].length&&(a++,o=0)}return yi(e,i,c,!1)}function vi(e,t){return yi(e,k({...e,grid:32}),t,!0)}function yi(e,t,n,r){let i=0,a=t.bars.map(e=>{let t=i;return i+=e.length,t}),o=e=>{let n=t.at(e,!0);return a[n.bar]+n.tick},s=new Map,c=[],l=new Set,u=new Map(e.events.map(e=>[e.id,e])),d=new Map;for(let t of[...e.events,...e.rests??[]]){if(O(t,e)!==`drums`)continue;let n=o(t.time);for(let e=n;e<n+(t.written||1);e++)d.has(e)||d.set(e,[]),d.get(e).push(t)}for(let i of n){let n=o(i.time);if(l.has(n))throw Error(`Due attacchi cadono nella stessa posizione. Verifica l’allineamento della battuta.`);l.add(n);let a=d.get(n)??[],f=a.find(e=>e.instrument===`snare`&&o(e.time)===n);if(!f&&r){let r=mi(t,i.time)*.31,a=e.automatic.filter(e=>pi(e.instrument)&&Math.abs(e.time-i.time)<r).sort((e,t)=>Math.abs(e.time-i.time)-Math.abs(t.time-i.time))[0];if(a&&(f=u.get(a.id),!f||f.instrument!==a.instrument||f.time!==a.time||o(f.time)!==n))throw Error(`Qui c’è una correzione manuale. Scegli il numero di colpi per scrivere la rullata.`)}for(let e of a){if(e.voice)throw Error(`La rullata incontra una pausa scritta. Accorciala o eliminala prima di continuare.`);if(e.written>1&&e.id!==f?.id&&!s.has(e.id))throw Error(`La rullata incontra una figura lunga nella stessa voce. Accorciala prima di continuare.`)}f?s.set(f.id,{...f,instrument:`snare`,snap_grid:32,written:1}):c.push({id:crypto.randomUUID(),instrument:`snare`,time:i.time,velocity:i.velocity,snap_grid:32,written:1})}return e.events.map(e=>s.get(e.id)??e).concat(c)}function bi(e,t,n){let r=t.bars[n];function i(i,a=!1){return(i??[]).flatMap(i=>{let o=t.at(i.time,!a,i.snap_grid);if(o.bar!==n)return[];let s=(i.time-r.start)/(r.end-r.start),c={...i};return delete c.id,delete c.time,a||(c.snap_grid??=e.grid??16),[{fraction:s,tick:o.tick,data:c}]})}return{meter:e.meter,length:r.length,events:i(e.events),rests:i(e.rests),hidden_rests:i(e.hidden_rests,!0)}}function xi(e,t,n,r){let i=t.bars[n];if(e.meter!==r.meter||i.length!==r.length)throw Error(`Scegli una battuta con la stessa durata e metrica della battuta copiata.`);function a(r,a,o=!1){let s=(r??[]).filter(e=>t.at(e.time,!o,e.snap_grid).bar!==n),c=a.map(({fraction:r,tick:a,data:s})=>{let c=i.start+r*(i.end-i.start),l=t.at(c,!o,s.snap_grid);if((c<0||l.bar!==n||Math.abs(l.tick-a)>1e-7)&&(c=t.seconds(n,a)),c>=e.duration)throw Error(`Il brano termina prima della fine del groove da incollare.`);return o?{...s,time:c}:{...s,time:c,id:crypto.randomUUID()}});return[...s,...c].sort((e,t)=>e.time-t.time)}let o={events:a(e.events,r.events),rests:a(e.rests,r.rests),hidden_rests:a(e.hidden_rests,r.hidden_rests,!0)};if(e.detection){let r=new Set(o.events.map(e=>e.id)),i=new Set(e.detection.excluded);for(let a of e.automatic)!r.has(a.id)&&t.at(a.time,!0,a.snap_grid).bar===n&&i.add(a.id);o.detection={...e.detection,excluded:[...i]}}return o}async function Si(e,t,n){if(e.sampleRate!==t.sampleRate)throw Error(`Le tracce hanno frequenze diverse.`);let r=Math.min(e.length,t.length);for(let i=0;i<r;i+=262144){if(!n())return;let a=Math.min(r,i+262144);for(let n=0;n<e.numberOfChannels;n++){let r=e.getChannelData(n),o=t.getChannelData(Math.min(n,t.numberOfChannels-1));for(let e=i;e<a;e++)r[e]=Math.max(-1,Math.min(1,r[e]-o[e]))}await new Promise(e=>setTimeout(e,0))}}function Ci(e){let t=document.getElementById(`mix-dialog`),n=[`mix-recording`,`mix-score`].map(e=>document.getElementById(e)),r=()=>n.map(e=>Number(e.value)/100);function i(){n.forEach(e=>e.nextElementSibling.textContent=e.value+`%`),e(...r())}return n.forEach(e=>e.oninput=i),t.querySelector(`button`).onclick=()=>t.close(),{open:()=>t.showModal(),levels:r,reset(e){n[0].disabled=!e,n[0].value=100,n[1].value=e?0:100,i()}}}var P=e=>document.getElementById(e);P(`app`).innerHTML=Ue();var wi=Object.keys(D),Ti=matchMedia(`(min-width:760px)`);P(`instrument`).innerHTML=wi.map(e=>`<option value="${e}">${D[e][0]}</option>`).join(``);var Ei=null,Di,Oi=0,ki=null,F,I,L,Ai,R=0,z=null,B=!1,V=null,ji=null,Mi=``,Ni=!1,Pi=!1,Fi=Ci((e,t)=>{Nr(e,t),t&&(N()||Wi)&&Ir().catch(Y)}),Ii=!1,Li=[],Ri=[],zi=new Map,H=null,Bi=null,Vi,Hi=0,Ui=!1,Wi=!1,Gi=!1,U=!1,W=null,Ki=1,qi=!1,Ji=!1,Yi,Xi,Zi=-1,Qi=Promise.resolve(),$i,ea=new Map,ta=matchMedia(`(max-width:759px) and (orientation:portrait) and (max-height:600px)`),na=matchMedia(`(orientation:landscape) and (max-height:550px)`),ra=()=>ta.matches?1:B||na.matches?2:Ti.matches?4:2,G=e=>L.bars[e].number>0?Ve(L.bars[e].number):L.bars[e].length<L.full?L.autoBars&&!Ai[e]?.length?`Attesa`:`Lev.`:`Intro`,K=()=>F.events.find(e=>e.id===z),ia=new Map,aa=e=>F.rests?.find(t=>t.id===e)??ia.get(e),oa=()=>aa(z),sa=e=>L.at(e.time,!0,e.snap_grid);function ca(e,t=e.written){if(e.measure&&t===L.full)return`Battuta intera · `+F.meter;let n=at(t);return({1:`Intero`,2:`Metà`,4:`Quarto`,8:`Ottavo`,16:`Sedicesimo`,32:`Trentaduesimo`,64:`Sessantaquattresimo`}[32/n.base]??`1/`+32/n.base)+(n.dotted?` puntato`:n.triplet?` in terzina`:``)+` · `+ot(t)}function la(e,t){if((t.time??e.time)>=F.duration)throw Error(`La pausa è oltre la fine del brano.`);let{implicit:n,...r}={...e,...t};n&&(r.id=crypto.randomUUID());let i={rests:n?[...F.rests??[],r]:F.rests.map(t=>t.id===e.id?r:t)};if((e.time!==r.time||e.voice!==r.voice)&&e.time<F.duration){let{time:t,voice:n,written:r}=e;i.hidden_rests=[...F.hidden_rests??[],{time:t,voice:n,written:r}]}return $(F.events,r.id,F.grid,i)}var q=!1,ua=0,da=0,fa=()=>q&&F.mode===`composition`?da:ua,pa=e=>e.map(e=>`<option value="`+e+`">`+$e(e)+`</option>`).join(``);P(`inline-grid`).innerHTML=`<optgroup label="Griglia binaria">`+pa(Qe.filter(e=>!Ze.includes(e)))+`</optgroup><optgroup label="Griglia in terzine">`+pa(Ze)+`</optgroup>`;var ma=(e,t)=>`<optgroup label="`+e+`">`+t.map(e=>`<option value="`+e+`">`+at(e).label+`</option>`).join(``)+`</optgroup>`;P(`compose-rest-value`).innerHTML=`<option value="0">Come la griglia</option>`+ma(`Semplici`,et)+ma(`Puntati`,et.map(e=>e*1.5))+ma(`In terzina (3:2)`,et.map(e=>e*2/3)),P(`figure-value`).innerHTML=P(`compose-rest-value`).innerHTML.replace(`Come la griglia`,`Auto`)+`<option value="group">Scrivi tre colpi in terzina…</option>`;var ha=()=>L.at(Fr()).bar,ga=()=>Ni?ji:null;function J(e){clearTimeout(Vi),P(`notice`).textContent=e,Vi=setTimeout(()=>P(`notice`).textContent=``,3800)}function Y(e){J(e.message||`Operazione interrotta`)}function _a(e){return(...t)=>Promise.resolve().then(()=>e(...t)).catch(Y)}function va(){L=k(F),Yi=vr(L,F.meter),Ai=L.bars.map(()=>[]);for(let e of F.events){let t=sa(e);Ai[t.bar].push({hit:e,tick:t.tick})}for(let e of F.rests??[]){let t=sa(e);Ai[t.bar].push({rest:e,tick:t.tick})}Ft(Ai,L)}function ya(e){document.querySelector(`.inspector`).classList.toggle(`expanded`,e),P(`edit-toggle`).setAttribute(`aria-expanded`,String(e))}P(`edit-toggle`).onclick=()=>ya(P(`edit-toggle`).getAttribute(`aria-expanded`)!==`true`);function ba(e){for(let t of P(`guide-switch`).children)t.setAttribute(`aria-pressed`,String(e===t.dataset.guide));P(`guide-keys`).innerHTML=Pt(e)}P(`guide-switch`).onclick=e=>{let t=e.target.closest(`[data-guide]`);t&&ba(t.dataset.guide)},P(`score-legend`).onclick=()=>{Z(),ba(oa()?`signs`:K()&&(K().instrument===`hi_hat_pedal`||O(K())===`cymbals`)?`cymbals`:`drums`),P(`notation-guide`).showModal()},P(`notation-guide`).onclose=()=>P(`guide-keys`).replaceChildren(),P(`close-guide`).onclick=()=>P(`notation-guide`).close(),P(`notation-guide`).onclick=e=>{if(e.target===P(`notation-guide`)){let t=e.target.getBoundingClientRect();(e.clientX<t.left||e.clientX>t.right||e.clientY<t.top||e.clientY>t.bottom)&&e.target.close()}};var xa=!1,Sa=null;function X(){let e=F.mode===`composition`;P(`composer-tools`).hidden=!e||B,P(`compose-pen`).setAttribute(`aria-pressed`,String(xa&&!q)),P(`compose-rest`).setAttribute(`aria-pressed`,String(q)),P(`compose-rest-value`).hidden=!q,P(`compose-rest-value`).value=da,P(`compose-kit`).hidden=q,P(`compose-kit`).disabled=!xa;let n=ra(),r=Math.min(L.bars.length,R+n),i=ha();document.body.classList.toggle(`live`,B),P(`live`).setAttribute(`aria-pressed`,String(B)),P(`studio`).setAttribute(`aria-pressed`,String(!B));let a=F.name.indexOf(` - `);P(`title`).textContent=F.score_title||(a>0?F.name.slice(a+3):F.name),P(`artist`).textContent=F.artist||(a>0?F.name.slice(0,a):`Repertorio personale`),P(`bpm`).textContent=F.meter===`6/8`?`♩. = `+Number((F.bpm*2/3).toFixed(1)).toLocaleString(`it`):Number(F.bpm.toFixed(1)).toLocaleString(`it`)+` BPM`,P(`bpm`).title=F.meter===`6/8`?`Pulsazioni al minuto sulla semiminima puntata`:`Pulsazioni al minuto sulla semiminima`,P(`meter`).textContent=F.meter,P(`bar-total`).textContent=L.bars.length-L.bars.filter(e=>e.number<=0).length+` battute`,P(`page`).textContent=Math.floor(R/n)+1+` / `+Math.ceil(L.bars.length/n),P(`previous`).disabled=R===0,P(`next`).disabled=r===L.bars.length;let o=Object.entries(F.sections??{}).filter(([e])=>Number(e)<=L.bars[R].number).sort(([e],[t])=>Number(t)-Number(e))[0];P(`section-label`).textContent=B?`MODALITÀ LIVE`:`BATTUTE `+G(R)+` — `+G(r-1),P(`section-title`).textContent=B?`Battuta `+G(i):o?.[1]||`Batteria`,P(`paper-meter`).textContent=F.meter,zi=new Map,ia=new Map;let s=[];for(let e=R;e<r;e++){let t=It(e,L,Ai[e],B?null:z,F.meter,F.hidden_rests);zi.set(e,t.targets);for(let e of t.targets)e.rest?.implicit&&ia.set(e.rest.id,e.rest);let n=Ai[e].some(e=>!e.hit?.continuation)?`Sostituisci`:`Incolla`,r=B?``:`<div class="measure-actions">
      <button data-copy-bar="${e}" aria-label="Copia battuta ${G(e)}">Copia</button>
      ${Sa?`<button data-paste-bar="${e}" aria-label="${n} battuta ${G(e)}">${n}</button>`:``}</div>`,i=V&&e>=V.a&&e<=V.b,a=U&&e===W?`A`:i?e===V.a&&e===V.b?`A–B`:e===V.a?`A`:e===V.b?`B`:``:``,o=U?`<button class="pick-measure" data-loop-bar="${e}" aria-label="Seleziona battuta ${G(e)} come ${W===null?`A`:`B`}"></button>`:``;s.push(`<div class="measure ${i?`loop-range`:``}" data-measure="${e}">${o}<div class="measure-meta"><span class="index">${G(e)}</span>${a?`<b class="loop-mark">${a}</b>`:``}${r}</div>${t.html}</div>`)}P(`bars`).innerHTML=s.join(``);for(let e of P(`bars`).querySelectorAll(`.staff`))if(!B)for(let t of zi.get(+e.dataset.bar)){if(t.rest)continue;let n=document.createElementNS(`http://www.w3.org/2000/svg`,`circle`);for(let[e,r]of Object.entries({cx:t.x,cy:t.y,r:7,fill:`transparent`}))n.setAttribute(e,r);n.style.touchAction=`none`,e.append(n)}P(`duration`).textContent=He(F.duration),document.querySelector(`.bar-tools`).hidden=B,P(`original-source`).hidden=Ii||!Mi&&!Ui,P(`drums-source`).hidden=Ii||!Ui,P(`original-source`).setAttribute(`aria-pressed`,String(Ni&&!Pi&&!Ii)),P(`drums-source`).setAttribute(`aria-pressed`,String(Ni&&Pi)),document.querySelector(`.source-switch`).classList.toggle(`has-audio`,!(!Mi&&!Ui||Ii)),P(`source-name`).textContent=Ni?Ii?`Senza batteria`:Pi?`Batteria isolata`:Mi:`Suoni dello spartito`,P(`seek`).max=F.duration,document.activeElement!==P(`inline-bpm`)&&(P(`inline-bpm`).value=Number(F.bpm.toFixed(2))),P(`inline-grid`).value=F.grid??16;let c=P(`analysis-status`);c.hidden=!F.analysis_report,c.textContent=t(F.analysis_report)?`Trascrizione parziale`:`Dettagli analisi`,P(`tempo-text`).textContent=Number(F.bpm.toFixed(1)).toLocaleString(`it`)+` BPM`,P(`grid-text`).textContent=$e(F.grid??16),P(`undo`).disabled=!Li.length,P(`redo`).disabled=!Ri.length;let l=K(),u=oa(),d=l??u;if(P(`ins-title`).textContent=u?`Pausa`:l?D[l.instrument][0]:`Modifica`,P(`move-field`).hidden=!d,d){let{bar:e,tick:t}=sa(d),n=1+Math.floor((L.full-L.bars[e].length+t)/L.beat),r=(L.full-L.bars[e].length+t)%L.beat,i=L.beat===8?{0:``,2:` e`,4:` &`,6:` a`}[r]:void 0;P(`position-title`).textContent=`Pos. · batt. `+G(e),P(`note-beat`).textContent=n+(i??(r?`+`+ot(r):``)),P(`note-beat`).title=`Battuta `+G(e)+`, movimento `+n+(r?`, più `+ot(r)+` di intero`:``);for(let[e,t]of[[`earlier`,-1],[`later`,1]]){let n=P(e),r=(t<0?`Anticipa`:`Posticipa`)+(d.measure?` di una battuta`:` di un passo di griglia`);n.disabled=vo(d,t)===null,n.title=r,n.setAttribute(`aria-label`,r)}}P(`hat-articulation`).hidden=B||![`hi_hat_open`,`hi_hat_closed`].includes(l?.instrument),P(`hat-articulation`).textContent=l?.instrument===`hi_hat_open`?`Chiudi hi-hat`:`Apri hi-hat`,P(`snare-roll`).hidden=B||l?.instrument!==`snare`,P(`remove`).disabled=!d,P(`remove`).setAttribute(`aria-label`,u?`Elimina pausa`:`Elimina colpo`),P(`remove`).title=u?`Elimina pausa`:`Elimina colpo`,P(`pickup`).hidden=B||!l||F.meter!==`4/4`,l&&(P(`instrument`).value=l.instrument),P(`hint`).textContent=q?`Tocca il rigo nella voce della pausa: tamburi in basso, piatti in alto.`:e&&xa?`Tocca la testa di una nota per selezionarla, trascinala per spostarla. In modalità «Dal rigo», tocca un’altezza libera per aggiungere un altro strumento sullo stesso battito.`:u?`Pausa · Scegli il valore o lo strumento da inserire.`:l?D[l.instrument][0]+` · `+Mt[l.instrument].toLocaleLowerCase(`it`)+` · Trascina per spostare il colpo.`:`Tocca un colpo per selezionarlo. Doppio tocco sul rigo per inserirlo.`,Fa(d),P(`loop`).setAttribute(`aria-pressed`,String(V!==null)),P(`loop`).setAttribute(`aria-label`,V?`Disattiva loop`:`Ripeti battuta`),P(`loop`).title=V?`Disattiva loop`:`Ripeti battuta`,P(`toggle-click`).setAttribute(`aria-pressed`,String(qi)),P(`toggle-click`).title=qi?`Disattiva il metronomo`:`Attiva il metronomo`,P(`study-tools`).classList.toggle(`engaged`,!!(V||Ki!==1||qi||Ji)),P(`study-tools`).title=`Loop A–B · `+Math.round(Ki*100)+`%`,P(`study-tools`).setAttribute(`aria-label`,`Loop A–B e velocità di studio`),P(`study-selection`).hidden=!U,U&&(P(`study-selection`).querySelector(`span`).textContent=W===null?`Tocca la battuta iniziale (A).`:`A · `+G(W)+` — Ora tocca la battuta finale (B).`),Zi=-1,Ca()}function Ca(){let e=Math.min(F.duration,Math.max(0,Fr())),{bar:t,tick:n}=L.at(e);if(N()&&(t<R||t>=R+ra())){R=Math.floor(t/ra())*ra(),X();return}if(Zi!==t){P(`bar-now`).textContent=G(t),B&&(P(`section-title`).textContent=`Battuta `+G(t));for(let e of P(`bars`).querySelectorAll(`.measure`)){let n=+e.dataset.measure===t;e.classList.toggle(`current`,n),e.querySelector(`.cursor`).setAttribute(`visibility`,n?`visible`:`hidden`)}Zi=t}let r=33+n*307/L.bars[t].length;P(`bars`).querySelector(`[data-bar="${t}"] .cursor`)?.setAttribute(`transform`,`translate(`+r+` 0)`),P(`elapsed`).textContent=He(e),P(`seek`).value=e,P(`seek`).style.setProperty(`--progress`,e/F.duration*100+`%`)}function wa(){P(`play`).innerHTML=C(N()?`pause`:`play`),P(`play`).setAttribute(`aria-label`,N()?`Pausa`:`Riproduci`)}function Z(){cancelAnimationFrame(Xi),Wi=!1,Hi++,Gr(),wa()}function Ta(e,t=!0){Wi=!1,Hi++,e=Math.max(0,Math.min(e,F.duration));let n=N();Kr(e),!U&&V&&(e<L.bars[V.a].start||e>=L.bars[V.b].end)&&(V=null),t&&(R=Math.floor(L.at(e).bar/ra())*ra()),n&&Ea(e),X(),wa()}function Ea(e,t=!1){let n=V?Math.min(F.duration,L.bars[V.b].end):F.duration,r=V?L.bars[V.a].start:null,i=V&&(e<r||e>=n)?r:e,a=L.bars[L.at(i).bar];Yr(F.events,i,ga(),{rate:Ki,end:n,repeatAt:r,clicks:Yi.clicks,leadBeats:t&&Ji?Yi.beats:0,beatSeconds:(a.end-a.start)*Yi.pulse/a.length})}async function Da(e=!0){if(U&&(U=!1,W=null,X()),Gi&&Wa(!1),N()||Wi){Z();return}Wi=!0;let t=++Hi;try{if(await Ir(Fi.levels()[1]>0),t!==Hi)return;if(Ni&&!ji){let e=await S(`audio`,Pi?[I,`drums`]:I);if(t!==Hi)return;if(!e)throw Error(`Traccia audio non disponibile sul dispositivo.`);let n=await Hr(e);if(t!==Hi)return;if(Ii){let e=await S(`audio`,[I,`drums`]);if(!e)throw Error(`Batteria isolata assente sul dispositivo.`);if(await Si(n,await Hr(e),()=>t===Hi),t!==Hi)return}ji=n}let n=Fr();n>=F.duration-.01&&(n=0),Ea(n,e),wa(),cancelAnimationFrame(Xi),Oa()}finally{t===Hi&&(Wi=!1)}}function Oa(){N()&&(!V&&Fr()>=F.duration?(Z(),Kr(F.duration),Ca()):(Ca(),Xi=requestAnimationFrame(Oa)))}async function ka(e){if(Wa(!1),ya(!1),q=!1,B=e,R=Math.floor(ha()/ra())*ra(),z=null,X(),e&&navigator.wakeLock)try{$i=await navigator.wakeLock.request(`screen`)}catch{}!e&&$i&&(await $i.release(),$i=null)}function Aa(){return{sections:F.sections,duration:F.duration,events:F.events,rests:F.rests,hidden_rests:F.hidden_rests,grid:F.grid??16,selected:z,detection:F.detection,meter:F.meter,bpm:F.bpm,bar_times:F.bar_times,bar_source:F.bar_source,first_numbered_bar:F.first_numbered_bar}}function Q(e,{manualSave:t=!1}={}){let n=Oi,r=Qi.then(()=>{if(Oi===n)return e()});return Qi=r.catch(e=>{Oi===n&&(t||(ki=e),F&&X()),Y(e)}),r}function $(e,t,n=F.grid??16,r={}){let i=Aa();return Ma({...Aa(),events:e,selected:t,grid:n,...r},()=>{Li.push(i),Li.length>80&&Li.shift(),Ri=[]})}async function ja(e,t){if(I===`pocket-study`&&t){await ea.get(I);let t=await Ae(e);I=t.id,Ei=Ce(t),await we(`settings`,`active`,I)}else Ei=Ce(await we(`scores`,I,{id:I,project:e},Ei))}async function Ma(e,t){let{selected:n,...r}=e,i={...F,...r},a=i.duration!==F.duration||i.bar_times!==F.bar_times||i.bpm!==F.bpm||i.meter!==F.meter;await ja(i,!!_e()),ki=null,t(),F=i,z=n,va(),a&&(V=null,U=!1,W=null,R=Math.min(R,L.bars.length-1),Fr()>F.duration&&Kr(F.duration));let o=K()??oa();if(a||o){let e=o&&!N()?sa(o).bar:ha();R=Math.floor(e/ra())*ra()}N()&&Ea(Fr()),X()}function Na(e=!1){if(!B)return Q(()=>{let t=e?Ri:Li,n=e?Li:Ri,r=Aa();if(t.length)return Ma(t.at(-1),()=>{n.push(r),t.pop()})})}function Pa(e,t){let{bar:n,tick:r}=sa(e),i=O(e,F),a=Ai[n].filter(e=>{let n=e.hit??e.rest;return n.id!==t&&O(n,F)===i}),o=lt(a,L.bars[n].length,L.beat,L.q,L.full-L.bars[n].length,F.meter===`6/8`),s=o.find(e=>e.tick===r),c=a.reduce((e,t)=>t.tick>r?Math.min(t.tick,e):e,L.bars[n].length),l=o.some(e=>e.tick<r&&E(e.tick)+E(e.value)>E(r)&&(e.rest||e.hits.some(e=>e.written)));return{tick:r,value:s?.value??L.q,hits:s?.hits??[],rest:s?.rest,room:(E(c)-E(r))/12,blocked:l}}function Fa(e){let t=e?Pa(e):null;e?.implicit&&(t.value=e.written);let n=!!e?.voice,r=t?.value??(fa()||L.q),i=n?r:e?e.written??t.hits.find(e=>e.written)?.written??0:fa(),a=t?.room??L.full;for(let t of P(`figure-value`).options){if(t.value===`group`){t.disabled=!e?.instrument;continue}let r=Number(t.value);t.disabled=r===0?n:r>a}let o=P(`figure-value`);if(o.querySelector(`[data-extra]`)?.remove(),i&&!rt.includes(i)){let t=new Option(n?ca(e):ot(i),i);t.dataset.extra=`true`,o.add(t)}P(`rest-info`).hidden=!n,n&&(P(`rest-duration`).textContent=ca(e,r)),P(`figure-value`).options[0].textContent=e&&!i?`Auto · `+at(r).label:`Auto`,P(`figure-value`).value=i,P(`shorter`).disabled=!rt.includes(r/2),P(`longer`).disabled=!rt.includes(r*2)||r*2>a,P(`touch-field`).hidden=!e?.instrument,P(`note-touch`).value=e?.touch??``,P(`convert-figure`).hidden=!e,P(`convert-figure`).textContent=n?`Trasforma in colpo`:t?.hits.length>1?`Accordo in pausa`:`Trasforma in pausa`,P(`write-rest`).setAttribute(`aria-pressed`,String(q)),P(`write-rest`).textContent=q?`Annulla inserimento pausa`:`Inserisci pausa`}function Ia(){let e=K();if(!e)return;Z();let t={4:`due quarti`,8:`un quarto`,16:`un ottavo`,32:`un sedicesimo`,64:`un trentaduesimo`};no(`Scrivi tre colpi in terzina`,[4,8,16,32,64].map(n=>({text:`Terzina di 1/`+n,detail:`3 colpi in `+t[n],icon:`music-2`,go:()=>Q(()=>$(Ct(F,e.id,n),e.id))})))}function La(e){let t=z;t?Q(()=>{let n=F.events.find(e=>e.id===t)??aa(t);if(!n)return;let r=Pa(n);if(e>r.room)throw Error(`Il valore supera il prossimo colpo, la pausa o la fine della battuta.`);if(n.voice)return!e||e===n.written?void 0:la(n,{written:e,measure:!1,snap_grid:n.snap_grid??F.grid??16});let i=new Set(r.hits.map(e=>e.id));return $(F.events.map(t=>i.has(t.id)?{...t,written:e||void 0,snap_grid:t.snap_grid??F.grid??16}:t),t)}):(q&&F.mode===`composition`?da=e:ua=e,X())}function Ra(e,t){if(t.blocked||t.rest)throw Error(`Qui c’è già una figura scritta. Accorciala o eliminala per inserire il colpo o la pausa.`);if(e.written>t.room)throw Error(`Scegli un valore più breve per lo spazio disponibile in questa voce.`)}function za(e,t){return Q(async()=>{if(e>=F.duration)throw Error(`Scegli un punto prima della fine del brano.`);let n={id:crypto.randomUUID(),time:e,voice:O({instrument:t},F)},r=Pa(n);if(r.hits.length)throw Error(`Seleziona il colpo e usa il comando per trasformarlo in pausa.`);n.snap_grid=F.grid??16,n.written=fa()||(L.q<=r.room?L.q:r.value),Ra(n,r),await $(F.events,n.id,F.grid,{rests:[...F.rests??[],n]}),q=!1,X()})}function Ba(){let e=z,t=P(`instrument`).value;Q(()=>{let n=F.events.find(t=>t.id===e),r=aa(e);if(n){if(n.time>=F.duration)throw Error(`Scegli un colpo prima della fine del brano.`);let{hits:t,value:r}=Pa(n),i=new Set(t.map(e=>e.id)),a={id:e,time:n.time,voice:O(n,F),written:r,snap_grid:n.snap_grid??F.grid??16};return $(F.events.filter(e=>!i.has(e.id)),e,F.grid,{rests:[...F.rests??[],a]})}if(r){if(r.time>=F.duration)throw Error(`La pausa è oltre la fine del brano.`);let n={id:r.implicit?crypto.randomUUID():e,time:r.time,instrument:t,velocity:96,snap_grid:r.snap_grid??F.grid??16,written:r.measure&&!rt.includes(r.written)?Math.min(L.beat,r.written):r.written},i=Pa(n,e);if(Ra(n,i),i.hits.some(e=>e.instrument===t))throw Error(`Questo colpo è già presente.`);return n.written=i.hits.find(e=>e.written)?.written??n.written,Vr(t).catch(Y),$([...F.events,n],n.id,F.grid,{rests:F.rests?.filter(t=>t.id!==e)})}})}function Va(){if(B||!z)return;let e=z;return Q(()=>{if(F.events.some(t=>t.id===e))return $(F.events.filter(t=>t.id!==e),null);let t=aa(e);if(t){let{voice:n,time:r,written:i}=t;if(r>=F.duration)throw Error(`La pausa è oltre la fine del brano.`);return $(F.events,null,F.grid,{rests:F.rests?.filter(t=>t.id!==e),hidden_rests:[...F.hidden_rests??[],{voice:n,time:r,written:i}]})}})}function Ha(e,t,n){return Q(()=>{let r=F.events.find(t=>t.id===e.id);if(!r)return;let i=n??r.time;if(F.events.some(n=>n.id!==e.id&&n.instrument===t&&Math.abs(n.time-i)<5e-4)){X(),J(`Questo colpo è già presente.`);return}let a={...r,instrument:t,time:i,snap_grid:i===r.time?r.snap_grid:F.grid??16},o=Pa(a,e.id);if(O(a,F)!==O(r,F)||i!==r.time){if(Ra(a,o),o.hits.some(e=>e.instrument===t))throw Error(`Questo colpo è già presente sulla griglia.`);o.hits.length&&(a.written=o.hits[0].written)}return $(F.events.map(t=>t.id===e.id?a:t),e.id)})}function Ua(e,t){let n=e.getBoundingClientRect(),r=350/n.width;return{x:(t.clientX-n.left)*r,y:(t.clientY-n.top)*r}}function Wa(e){e&&U&&(U=!1,W=null,X()),Gi=e,e&&(q=!1,Fa(K()??oa())),Qa(),H=null,Bi=null,P(`first-bar`).setAttribute(`aria-pressed`,String(e)),P(`bar-placement`).hidden=!e,P(`bars`).classList.toggle(`placing`,e),P(`bars`).querySelector(`.start-preview`)?.remove()}function Ga(e,t){let n=Number(e.dataset.bar),r=Math.max(33,Math.min(340,Ua(e,t).x));return{x:r,t:L.seconds(n,(r-33)*L.bars[n].length/307)}}function Ka(e,t){let n=P(`bars`).querySelector(`.start-preview`);if(!e){n?.remove();return}let{x:r,t:i}=Ga(e,t);i>=F.duration?n?.remove():(n||(n=document.createElementNS(`http://www.w3.org/2000/svg`,`path`),n.setAttribute(`class`,`start-preview`),n.setAttribute(`d`,`M -4 16 H 4 L 0 21 Z M 0 21 V 115`)),n.parentNode!==e&&e.append(n),n.setAttribute(`transform`,`translate(`+r+` 0)`))}function qa(e){e>=F.duration?J(`Scegli un punto prima della fine del brano.`):(Wa(!1),Ta(e),Q(async()=>{await $(F.events,null,F.grid??16,vt(F,e,{firstBar:!0})),J(`Battuta 1 impostata a `+e.toLocaleString(`it`,{maximumFractionDigits:2})+` s`)}))}function Ja(e,t,n=0){let r=+e.dataset.bar,{x:i,y:a}=Ua(e,t),o=L.bars[r],s=L.snapTick(o.length,(i-33)*o.length/307),c=L.seconds(r,s),l=(86-a-n)*2/8;return{bar:r,tick:s,t:c,key:wi.filter(e=>e!==`unknown`).sort((e,t)=>Math.abs(D[e][1]-l)-Math.abs(D[t][1]-l))[0],x:i,y:a}}function Ya(e,t,n){let r=Ja(t,n,e.hatOffset??0),{hit:i}=e,a=e.svg===t&&Math.abs(n.clientX-e.x)<=9,o=Math.abs(n.clientY-e.y)>=e.pitchThreshold?r.key:i.instrument;o===`hi_hat_closed`&&i.instrument===`hi_hat_open`&&(o=`hi_hat_open`);let s=a?i.time:r.t;return{...L.at(s,!0),key:o,time:s}}function Xa(e,t,n){let r=Ja(t,n),i=e.rest,a=Math.abs(n.clientY-e.y)>e.pitchThreshold,o=F.notation===`single`?`drums`:a?r.y<54?`cymbals`:`drums`:i.voice,s=i.measure?L.bars[r.bar].start:e.svg===t&&Math.abs(n.clientX-e.x)<=3?i.time:r.t;return{...L.at(s,!0,s===i.time?i.snap_grid:void 0),time:s,voice:o,rest:i,y:o===`cymbals`?46:70}}function Za(e,t,n){return Q(()=>{let r=aa(e.id);if(!r||t===r.time&&n===r.voice)return;if(t<0||t>=F.duration)throw Error(`Scegli una posizione dentro il brano.`);let i={...r,time:t,voice:n,snap_grid:t===r.time?r.snap_grid:F.grid??16},a=Pa(i,r.id);if(Ra(i,a),a.hits.length)throw Error(`Questa posizione contiene già un colpo.`);return la(r,i)})}function Qa(){P(`drag-label`).hidden=!0,P(`bars`).querySelector(`.drop-preview`)?.remove()}function $a(e,t,n){let r=P(`drag-label`),i=n.rest?`Pausa · `+ca(n.rest):D[n.key][0];r.hidden=!1,r.textContent!==i&&(r.textContent=i);let a=r.offsetWidth/2+6;r.style.left=Math.max(a,Math.min(innerWidth-a,t.clientX))+`px`,r.style.top=(t.clientY>68?t.clientY-25:t.clientY+55)+`px`,P(`bars`).querySelector(`.drop-preview`)?.remove(),e.insertAdjacentHTML(`beforeend`,`<circle class="drop-preview" cx="${33+n.tick*307/L.bars[n.bar].length}" cy="${n.y??wt(n.key)}" r="7" fill="#73b896" stroke="#25543b" pointer-events="none"/>`)}P(`bars`).onclick=e=>{let t=e.target.closest(`[data-loop-bar]`);if(U&&t){let e=Number(t.dataset.loopBar);if(W===null){W=e,X(),P(`bars`).querySelector(`[data-loop-bar="`+e+`"]`)?.focus();return}V={a:Math.min(W,e),b:Math.max(W,e)},U=!1,W=null,Ta(L.bars[V.a].start),J(`Loop `+G(V.a)+`–`+G(V.b)+` pronto. Premi Riproduci.`),P(`play`).focus();return}let n=e.target.closest(`[data-copy-bar],[data-paste-bar]`);if(!n||B)return;let r=n.hasAttribute(`data-copy-bar`),i=Number(r?n.dataset.copyBar:n.dataset.pasteBar);Q(async()=>{if(!L.bars[i])return;if(r){Sa=bi(F,L,i),X(),J(`Battuta `+G(i)+` copiata. Scegli dove incollarla.`);return}if(!Sa)return;let{events:e,...t}=xi(F,L,i,Sa);await $(e,null,F.grid,t),J(`Groove incollato nella battuta `+G(i))})},P(`bars`).onpointerdown=e=>{if(e.button!==0||H)return;let t=e.target.closest(`.staff`);if(!t)return;if(Gi){H={id:e.pointerId},t.setPointerCapture(e.pointerId),Ka(t,e);return}let n=Ja(t,e),r=307*L.q/(2*L.bars[n.bar].length),i=e.target.closest(`[data-rest-target]`),a=zi.get(n.bar).filter(e=>Math.abs(e.x-n.x)<=r).map(e=>({...e,distance:Math.hypot((e.x-n.x)*.84,e.y-n.y)})).filter(e=>e.distance<10).sort((e,t)=>e.distance-t.distance),o=Math.max(2,3*t.getBoundingClientRect().width/350),s=e.target.closest(`[data-hat-target]`),c=s?zi.get(n.bar)[Number(s.dataset.hatTarget)]:i?zi.get(n.bar)[Number(i.dataset.restTarget)]:a[0];H={id:e.pointerId,svg:t,hatOffset:s?c.y-n.y:0,hit:c?.hit,rest:xa&&c?.rest?.implicit?void 0:c?.rest,x:e.clientX,y:e.clientY,pitchThreshold:o,drag:!1},(H.hit||xa)&&!B&&!q&&Ir().catch(Y),t.setPointerCapture(e.pointerId)},P(`bars`).addEventListener(`touchstart`,e=>{e.touches.length===1&&(H?.hit||H?.rest)&&!B&&!q&&!Gi&&e.cancelable&&e.preventDefault()},{passive:!1}),P(`bars`).onpointermove=e=>{if(Gi){H&&H.id!==e.pointerId||Ka(document.elementFromPoint(e.clientX,e.clientY)?.closest(`.staff`),e);return}if(H?.id!==e.pointerId||B||q||!H.hit&&!H.rest||((Math.hypot(e.clientX-H.x,e.clientY-H.y)>6||Math.abs(e.clientY-H.y)>=H.pitchThreshold)&&(H.drag=!0),!H.drag))return;let t=document.elementFromPoint(e.clientX,e.clientY)?.closest(`.staff`);if(!t){Qa();return}if(H.rest){$a(t,e,Xa(H,t,e));return}let n=Ya(H,t,e);$a(t,e,n),H.previewKey!==n.key&&(H.previewKey=n.key,Vr(n.key,H.hit.touch).catch(Y))},P(`bars`).onpointerleave=()=>{Gi&&P(`bars`).querySelector(`.start-preview`)?.remove()},P(`bars`).onpointercancel=()=>{H=null,Qa(),zr(),X()},P(`bars`).onpointerup=e=>{if(H?.id!==e.pointerId)return;let t=H,{hit:n,rest:r,drag:i,x:a,y:o}=t;H=null,Qa();let s=document.elementFromPoint(e.clientX,e.clientY)?.closest(`.staff`);if(Gi){s?qa(Ga(s,e).t):Ka(null,e);return}if(!s||!i&&Math.hypot(e.clientX-a,e.clientY-o)>8){X();return}let c=Ja(s,e);if(B){Ta(L.bars[c.bar].start);return}if(q){za(c.t,c.key);return}if(i&&r){let n=Xa(t,s,e);ya(!0),z=r.id,Bi=null,Za(r,n.time,n.voice);return}if(i&&n){Bi=null;let{time:r,key:i}=Ya(t,s,e);ya(!0),r<F.duration?(Ha(n,i,r),i!==t.previewKey&&Vr(i,n.touch).catch(Y)):X();return}let l=Math.abs(c.y-Tt)<=4&&c.x>=29&&c.x<=340,u=xa?P(`compose-kit`).value:`staff`,d=u===`staff`||u===`staff-open`;if(t.hatOffset&&n?.instrument===`hi_hat_open`){eo(n);return}if((d?l||u===`staff-open`&&c.key===`hi_hat_closed`:u===`hi_hat_open`)&&(!r||l&&r.implicit)&&c.t<F.duration){Bi=null,to(c.t,`hi_hat_open`);return}if(xa&&r){ya(!0),z=r.id,X();return}if(xa&&n&&(t.hatOffset||wt(n.instrument)===wt(c.key))){eo(n);return}if(xa){let e=P(`compose-kit`).value,t=e===`staff`||e===`staff-open`?c.key===`hi_hat_closed`&&e===`staff-open`?`hi_hat_open`:c.key:e;c.t<F.duration&&to(c.t,t);return}let f=performance.now(),p=Bi&&f-Bi.now<375&&Math.hypot(e.clientX-Bi.x,e.clientY-Bi.y)<16,m=p&&Bi.implicit,h=m||p&&Bi.bar===c.bar&&Bi.tick===c.tick&&Bi.key===c.key;if(m&&(c=Bi.location),Bi=h?null:{now:f,bar:c.bar,tick:c.tick,key:c.key,x:e.clientX,y:e.clientY,implicit:r?.implicit,location:c},r&&!m)ya(!0),z=r.id,O({instrument:P(`instrument`).value},F)!==r.voice&&(P(`instrument`).value=r.voice===`drums`?`snare`:`hi_hat_closed`),X();else if(h&&(m||!n||wt(n.instrument)!==wt(c.key))&&c.t<F.duration){let e=c.key===`hi_hat_closed`&&P(`instrument`).value===`hi_hat_open`?`hi_hat_open`:c.key;ya(!0),to(c.t,e)}else n?eo(n):(z=null,Ta(Math.min(F.duration,c.t),!1))};function eo(e){ya(!0),z=e.id,X(),Vr(e.instrument,e.touch).catch(Y)}function to(e,t){let n={id:crypto.randomUUID(),time:e,instrument:t,velocity:96,snap_grid:F.grid??16};Q(()=>{let e=Pa(n),r=e.hits.find(e=>e.instrument===t);if(r){t===`hi_hat_open`?eo(r):Vr(t).catch(Y);return}let i=t===`hi_hat_open`&&e.hits.find(e=>e.instrument===`hi_hat_closed`);return i?(Vr(t,i.touch).catch(Y),$(F.events.map(e=>e.id===i.id?{...e,instrument:t}:e),i.id)):(n.written=e.hits.length?e.hits[0].written:ua||(Ze.includes(F.grid)?L.q:void 0),Ra(n,e),Vr(t).catch(Y),$([...F.events,n],n.id))})}function no(e,t){P(`dialog-title`).textContent=e,P(`dialog-body`).replaceChildren();for(let e of t){let t=document.createElement(`button`);t.className=`choice`,t.innerHTML=C(e.icon)+T(e.text)+(e.detail?`<small>`+T(e.detail)+`</small>`:``),t.onclick=_a(()=>(P(`dialog`).close(),e.go())),P(`dialog-body`).append(t)}P(`dialog`).open||P(`dialog`).showModal()}P(`snare-roll`).onclick=()=>{let e=K(),t=F;if(B||e?.instrument!==`snare`)return;Z(),Wa(!1),no(`Rullata in trentaduesimi`,[]);let n=P(`dialog-body`);n.innerHTML=`<p class="roll-help">Il rullante selezionato è il primo colpo. Otto trentaduesimi occupano un quarto.</p>
    <form class="roll-form"><label for="roll-count">Numero di colpi</label><input id="roll-count" type="number" inputmode="numeric" min="2" max="32" value="4" required><button type="submit">Scrivi rullata</button></form>
    <button id="roll-detect" class="choice" ${Ui?``:`hidden`}>Rileva dalla batteria isolata</button>
    <p id="roll-status" class="roll-help" role="status"></p><button id="roll-apply" class="choice" hidden></button>`;let r=P(`roll-status`),i=P(`roll-detect`),a=P(`roll-apply`),o=()=>P(`dialog`).open&&r.isConnected,s=async(n,i)=>{try{await Q(async()=>{if(o()){if(t!==F)throw Error(`Lo spartito è cambiato. Seleziona di nuovo il primo colpo.`);await $(n(),e.id,32),P(`dialog`).close(),J(`Rullata di `+i+` colpi · Griglia 1/32`)}})}catch(e){o()&&(r.textContent=e.message)}};n.querySelector(`form`).onsubmit=n=>{n.preventDefault();let r=P(`roll-count`).valueAsNumber;s(()=>_i(t,e.id,r),r)},i.onclick=async()=>{i.disabled=!0,r.textContent=`Ascolto il passaggio sulla traccia di batteria…`;try{let n=await S(`audio`,[I,`drums`]);if(!n)throw Error(`La batteria isolata non è disponibile su questo dispositivo.`);let{scanStemRoll:i}=await v(async()=>{let{scanStemRoll:e}=await import(`./scan-roll-BT9sxGyN.js`);return{scanStemRoll:e}},__vite__mapDeps([8,9,1,5])),c=await i(n,t,e.time);if(!o())return;if(!c.length)throw Error(`Nessuna sequenza regolare di trentaduesimi rilevata qui. Puoi indicare il numero di colpi.`);r.textContent=`Da `+c[0].time.toLocaleString(`it`,{maximumFractionDigits:3})+` a `+c.at(-1).time.toLocaleString(`it`,{maximumFractionDigits:3})+` s`,a.hidden=!1,a.textContent=`Applica `+c.length+` colpi rilevati`,a.onclick=()=>s(()=>vi(t,c),c.length)}catch(e){o()&&(r.textContent=e.message,i.disabled=!1)}}};async function ro(e,t=!0){await Qi,Wa(!1),I!==e.id&&(Ki=1,qi=!1,Or(!1),Ji=!1),U=!1,W=null,Sa=null,ya(!1),mt(e.project),Z(),Kr(0),V=null,R=0,z=null,B=!1,xa=e.project.mode===`composition`,da=0,P(`compose-kit`).value=`staff`,q=!1,ua=0,Li=[],Ri=[],$i&&=(await $i.release(),null),Oi++,ki=null,I=e.id,Ei=Ce(e),F=e.project,ji=null,Mi=``;let[n,r]=await Promise.all([Te(`audio`,[I,`drums`]),Te(`audio`,I)]);Ui=n,r&&(Mi=F.original_name||`Originale`),Pi=Ui,Ni=Ui||r,Ii=!1,Fi.reset(Ni),va(),X(),await we(`settings`,`active`,I),t&&Di.go(`studio`)}async function io(e,t=!1,n=!1){if(Ni===e&&Pi===t&&Ii===n)return;let r=N()||Wi;Z(),Ni!==e&&Fi.reset(e),Ni=e,Pi=t,Ii=n,ji=null,X(),r&&await Da(!1)}async function ao(){let e=[{text:`Suoni dello spartito`,detail:Ni?``:`Attivi`,icon:`drum`,go:()=>io(!1)}];Ui&&e.push({text:`Batteria isolata`,detail:Ni&&Pi?`Attiva`:``,icon:`audio-lines`,go:()=>io(!0,!0)}),Mi&&e.push({text:`Canzone originale`,detail:Mi,icon:`music-2`,go:()=>io(!0)}),Mi&&Ui&&e.push({text:`Senza batteria`,detail:`Base per suonare`,icon:`music-2`,go:()=>io(!0,!1,!0)}),e.push({text:`Mixer`,detail:`Volume traccia e spartito`,icon:`sliders-horizontal`,go:()=>Fi.open()}),Ui&&Mi||e.push({text:`Abbina una traccia audio`,icon:`headphones`,go:()=>P(`audio-file`).click()}),no(`Sorgente audio`,e)}var oo={active:null},{create:so,compose:co,importSong:lo}=$r({analysisJob:oo,openProject:ro,pause:Z,notify:J,fail:Y,action:_a,dialog:no,renderHome:()=>Di.render(),settled:()=>Qi,clearTrack:()=>{ji=null}});P(`analysis-status`).onclick=()=>{let n=F.analysis_report;if(!n)return;let r={ok:`Completata`,failed:`Interrotta`,estimated:`Battute stimate`,cached:`Battute salvate`,unused:`Non richiesta`,unmatched:`Timbro diverso`,fallback:`Motore precedente`},i=[];t(n)&&i.push({text:`Riprova in un nuovo spartito`,icon:`refresh-cw`,go:async()=>{let e=await S(`audio`,I);e?await lo({id:crypto.randomUUID(),file:e,sourceUrl:F.source_url,retry:!0}):(J(`Seleziona di nuovo il brano originale.`),P(`song-file`).click())}}),i.push({text:`Segnala un errore`,icon:`pencil-line`,go:()=>Di.go(`segnala`)}),no(t(n)?`Trascrizione parziale`:`Dettagli analisi`,i);for(let[t,i]of Object.entries(e)){let e=n[t];if(!e)continue;let a=document.createElement(`p`);a.textContent=i+` · `+(r[e.state]??`Sconosciuta`)+(e.ms>0?` · `+(e.ms/1e3).toLocaleString(`it`,{maximumFractionDigits:1})+` s`:``),P(`dialog-body`).append(a)}},n({state:()=>({project:F,map:L,live:B,session:Oi,index:ha()}),save:e=>Q(()=>$(F.events,z,F.grid??16,{sections:e})),jump:e=>Ta(L.bars[e].start)}),fe(async()=>{let e=Oi;if(await Qi,ki)throw ki;if(!F||e!==Oi)throw Error(`Riapri l’esportazione dallo spartito desiderato.`);return{project:F,map:L,byBar:Ai,title:P(`title`).textContent,artist:F.artist||(F.name.includes(` - `)?F.name.split(` - `)[0]:``),tempo:P(`bpm`).textContent,labels:L.bars.map((e,t)=>G(t))}});var uo=P(`save-score`);uo.onclick=async()=>{if(!uo.disabled&&F){uo.disabled=!0;try{await Q(async()=>{if(ki)throw ki;await ja(F,!0),J(`Spartito salvato nel Repertorio · `+(F.mode===`composition`?`I miei spartiti`:`Le mie canzoni`)+`.`)},{manualSave:!0})}catch{}finally{uo.disabled=!1}}},P(`import-pdf`).onclick=()=>{P(`create-sheet`).close(),P(`pdf-file`).click()},P(`pdf-file`).onchange=_a(async e=>{let t=e.target.files[0];if(e.target.value=``,!t)return;Z();let n=await v(()=>import(`./pdf-viewer-DqH__B0M.js`),[]),r=await n.importPdf(t);Di.go(`repertorio`),await n.openPdf(r)}),P(`compose-new`).onclick=()=>{P(`create-sheet`).close(),co()},P(`compose-kit`).innerHTML=`<option value="staff">Dal rigo</option><option value="staff-open">Dal rigo · HH aperto</option><optgroup label="Scrivi sempre questo strumento">`+wi.filter(e=>e!==`unknown`).map(e=>`<option value="${e}">Fisso · ${D[e][0]}</option>`).join(``)+`</optgroup>`,P(`compose-kit`).onchange=()=>{let e=P(`compose-kit`).value;e!==`staff`&&Vr(e===`staff-open`?`hi_hat_open`:e).catch(Y)},P(`compose-pen`).onclick=()=>{xa=q||!xa,z=null,q=!1,X()},P(`extend-score`).onclick=()=>Q(async()=>{let e=F.duration,t=L.bars.at(-1);await $(F.events,null,F.grid,{duration:t.end+(t.end-t.start)}),Ta(e)});function fo(e){return Qn({user:e,pause:()=>{Z(),Wa(!1)},notify:J,flush:()=>Promise.all([Qi,...ea.values()]),active:()=>I,sourceLink:()=>F?.source_url,create:so,compose:co,resume:lo,forgetActive:()=>{I=null,F=null,ji=null,Oi++},libraryChange:async(e,t)=>{e===I&&(await Qi,t?(Z(),I=null,F=null,ji=null,Di.go(`repertorio`)):await ro(await S(`scores`,e),!1))},openDemo:async()=>{let e=await S(`scores`,`pocket-study`);e||=await we(`scores`,`pocket-study`,{id:`pocket-study`,project:_t()}),await ro(e)},project:()=>F,barInfo:()=>{let e=ha(),t=L.bars[e];return{time:t.start,number:t.number,max:e+1}},numberBar:async e=>{await Qi;let t=Fr(),n=e===null?L.firstComplete:St(F,t,e);if(await Q(()=>$(F.events,z,F.grid??16,{first_numbered_bar:n})),F.first_numbered_bar!==n)throw Error(`Impossibile salvare la numerazione.`);Ta(t),Di.go(`studio`)},open:async e=>{if(await Qi,e.project.mode===`pdf`)return Z(),(await v(async()=>{let{openPdf:e}=await import(`./pdf-viewer-DqH__B0M.js`);return{openPdf:e}},[])).openPdf(e);e.id===I&&!ki&&Ce(e)===Ei?Di.go(`studio`):await ro(e)}})}P(`project-file`).onchange=_a(async e=>{let t=e.target.files[0];if(e.target.value=``,!t)return;let n;try{n=JSON.parse(await t.text())}catch{throw Error(`Scegli un file progetto .drums.`)}mt(n);let r={id:crypto.randomUUID(),project:n};await ro(await we(`scores`,r.id,r))}),P(`audio-file`).onchange=_a(async e=>{let t=e.target.files[0];if(e.target.value=``,!t)return;let n=I,r=(ea.get(n)??Promise.resolve()).catch(()=>{}).then(async()=>{let e=await Hr(t);await we(`audio`,n,t),I===n&&(Z(),ji=e,Ni=!0,Pi=!1,Ii=!1,Fi.reset(!0),Mi=t.name,X())});ea.set(n,r);try{await r}finally{ea.get(n)===r&&ea.delete(n)}}),P(`source`).onclick=_a(ao),P(`original-source`).onclick=_a(()=>Mi?io(!0):P(`audio-file`).click()),P(`drums-source`).onclick=_a(()=>io(!0,!0)),P(`first-bar`).onclick=()=>{Z(),Wa(!Gi)},P(`cancel-placement`).onclick=()=>{Wa(!1),P(`first-bar`).focus()},P(`use-playhead`).onclick=()=>qa(Fr()),P(`pickup`).onclick=()=>{let e=K();e&&!B&&(Z(),Wa(!1),Q(async()=>{let t=F.events.find(t=>t.id===e.id);if(!t)return;let n=bt(F,t.time);await $(F.events,t.id,F.grid??16,n),Ta(t.time);let r=L.bars[n.first_numbered_bar].start;J(`Colpo sul levare del 4 · Battuta 1 a `+r.toLocaleString(`it`,{maximumFractionDigits:2})+` s`)}))};async function po(){if(oo.active)return;let e=I,t=new AbortController,n=P(`import-progress`);oo.active=t,P(`cancel-import`).disabled=!1,P(`import-title`).textContent=`Battute del brano`,P(`import-detail`).textContent=`Analisi sul dispositivo`;let r=(e,t)=>{P(`import-phase`).textContent=e,P(`import-meter`).value=t};r(`Apertura della traccia originale`,0),n.showModal();try{if(await Qi,I!==e)return;let n=await S(`audio`,e);if(!n)throw Error(`Abbina la canzone originale dal menu delle sorgenti audio.`);let i=F,{analyzeBarLines:a}=await v(async()=>{let{analyzeBarLines:e}=await import(`./import-song-P03r795x.js`);return{analyzeBarLines:e}},__vite__mapDeps([4,1,5])),{bpm:o,meter:s,bar_times:c,duration:l}=i,u=await a(n,{events:[...i.events].sort((e,t)=>e.time-t.time),bpm:o,meter:s,bar_times:c,duration:l},t.signal,r);t.signal.throwIfAborted(),P(`cancel-import`).disabled=!0,await Q(async()=>{if(I!==e||F!==i)throw Error(`Lo spartito è cambiato durante l’analisi. Riapri Allinea battute per riprovare.`);await $(F.events,z,F.grid??16,xt(F,u)),J(`Battute rilevate sul brano originale · `+u.bpm.toFixed(1)+` BPM`)})}catch(e){t.signal.aborted?J(`Analisi annullata.`):Y(e)}finally{oo.active=null,n.close()}}async function mo(){let e=F,t=I,n=P(`dialog`);Z(),no(`Opzioni avanzate`,[]);let r=P(`dialog-body`);r.innerHTML=di(`score-sensitivity`)+`<p id="sensitivity-count" role="status"></p><button class="mint-button" id="apply-sensitivity">Applica allo spartito</button>`;let i=P(`score-sensitivity`),a=P(`sensitivity-count`),o=P(`apply-sensitivity`),s=e.detection,c=()=>t===I&&F===e&&n.open&&i.isConnected;function l(t,n=[],r=``){if(!s)return;let i=ri(e,t,s),o=i.events.length+` colpi sullo spartito`;if(n.length){let t=new Set(n),a=e=>e.filter(e=>t.has(e.instrument)).length;o+=` · `+r+` `+a(e.events)+` → `+a(i.events)}return a.textContent=o,i}let u=fi(`score-sensitivity`,l);if(u.load(s??{level:100},K()?.instrument),!s){u.disable(!0),o.disabled=!0,a.textContent=`Lettura della batteria già separata…`;try{let{rankSavedStem:n}=await v(async()=>{let{rankSavedStem:e}=await import(`./rank-saved-stem-BxySfz-o.js`);return{rankSavedStem:e}},[]),r=await S(`audio`,[t,`drums`]);if(!c())return;if(!r)throw Error(`Reimporta il brano per regolare i colpi.`);let i=await n(r,e);if(!c())return;s={level:100,minimum:i,excluded:[]},u.disable(!1),o.disabled=!1}catch(e){c()&&(a.textContent=e.message);return}}u.refresh(),o.onclick=_a(async()=>{if(!c())return;let r=l(u.read());n.close(),await Q(()=>{if(t!==I||F!==e)throw Error(`Lo spartito è cambiato. Riapri le opzioni avanzate.`);if(!(e.detection&&ti(r.detection,e.detection)))return $(r.events,r.events.some(e=>e.id===z)?z:null,F.grid,{detection:r.detection})})})}P(`align-bars`).onclick=()=>{Z(),Wa(!1);let e=Fr(),t=K(),n=e=>Q(()=>$(F.events,z,F.grid??16,vt(F,e))),r=[];[`4/4`,`6/8`].includes(F.meter)&&Mi&&r.push({text:`Rileva battute dall’originale`,detail:`Beat This! · ascolta la pulsazione di tutta la canzone`,icon:`audio-lines`,go:po}),t&&r.push({text:`Il colpo selezionato è sull’uno`,detail:D[t.instrument][0]+` · `+t.time.toFixed(2)+` s`,icon:`drum`,go:()=>n(t.time)}),e<F.duration&&r.push({text:`L’uno è al cursore`,detail:e.toFixed(2)+` s`,icon:`list-music`,go:()=>n(e)}),F.meter===`4/4`&&r.push({text:`Ricalcola dal ritmo`,detail:`Aggiorna BPM e battute dai colpi salvati`,icon:`list-music`,go:()=>Q(async()=>{let{estimateTiming:e}=await v(async()=>{let{estimateTiming:e}=await import(`./transcribe-71ClO-Xs.js`);return{estimateTiming:e}},__vite__mapDeps([9,1,5])),t=e([...F.events].sort((e,t)=>e.time-t.time),F.duration);if(!t.bar_times)throw Error(`Colpi insufficienti. Indica l’uno sullo spartito.`);await $(F.events,z,F.grid??16,xt(F,t)),J(`Battute ricalcolate · `+t.bpm.toFixed(1)+` BPM`)})}),(F.detection||Ui&&F.automatic.length)&&r.push({text:`Opzioni avanzate`,icon:`sliders-horizontal`,detail:`Mostra più o meno colpi sullo spartito`,go:mo}),no(`Allinea battute`,r)},P(`close`).onclick=()=>P(`dialog`).close(),P(`dialog`).onclick=e=>{if(e.target===P(`dialog`)){let t=e.target.getBoundingClientRect();(e.clientX<t.left||e.clientX>t.right||e.clientY<t.top||e.clientY>t.bottom)&&e.target.close()}},P(`study-tools`).onclick=()=>{P(`study-speed`).value=String(Ki).replace(/^0\./,`.`),P(`study-click`).checked=qi,P(`study-count`).checked=Ji,P(`study-clear`).hidden=!V,V&&(P(`study-clear`).textContent=`Disattiva loop `+G(V.a)+`–`+G(V.b)),P(`study-dialog`).showModal()},P(`close-study`).onclick=()=>P(`study-dialog`).close();function ho(e){qi=e,Or(e),P(`study-click`).checked=e,X()}P(`toggle-click`).onclick=()=>ho(!qi),P(`study-click`).onchange=()=>ho(P(`study-click`).checked),P(`study-speed`).onchange=()=>{Ki=Number(P(`study-speed`).value),N()&&Ea(Fr()),X()},P(`study-count`).onchange=()=>{Ji=P(`study-count`).checked,X()},P(`study-pick`).onclick=()=>{P(`study-dialog`).close(),Z(),Wa(!1),U=!0,W=null,X(),P(`bars`).querySelector(`[data-loop-bar]`)?.focus()},P(`study-cancel`).onclick=()=>{U=!1,W=null,X(),P(`study-tools`).focus()},P(`study-clear`).onclick=()=>{V=null,W=null,U=!1,N()&&Ea(Fr()),P(`study-dialog`).close(),X()},P(`play`).onclick=_a(()=>Da()),P(`rewind`).onclick=()=>Ta(L.bars[ha()].start),P(`seek`).oninput=e=>Ta(+e.target.value),P(`loop`).onclick=()=>{U=!1,W=null,V=V===null?{a:ha(),b:ha()}:null,N()&&Ea(Fr()),X()},P(`studio`).onclick=_a(()=>ka(!1)),P(`live`).onclick=_a(()=>ka(!0)),P(`previous`).onclick=()=>Ta(L.bars[Math.max(0,R-ra())].start),P(`next`).onclick=()=>Ta(L.bars[Math.min(L.bars.length-1,R+ra())].start);function go(e){Q(()=>{if((F.grid??16)!==e)return $(F.events,z,e)})}function _o(e){F.mode===`composition`&&e!==F.bpm?(Z(),Q(()=>{let t=F.bpm/e,n=e=>e?.map(e=>({...e,time:e.time*t}));return $(n(F.events),z,F.grid,{bpm:e,duration:F.duration*t,bar_times:F.bar_times?.map(e=>e*t),rests:n(F.rests),hidden_rests:n(F.hidden_rests)})})):e!==Number(F.bpm.toFixed(2))&&Q(()=>$(F.events,z,F.grid,ht(F,e)))}P(`inline-grid`).onchange=e=>go(Number(e.target.value)),P(`grid`).onclick=()=>no(`Griglia spartito`,Qe.map(e=>({text:$e(e)+(Ze.includes(e)?` · Terzina`:``),icon:`settings-2`,detail:(F.grid??16)===e?`Attiva`:``,go:()=>go(e)}))),P(`inline-bpm`).onchange=e=>{let t=e.target;if(!t.value||!t.validity.valid){t.value=Number(F.bpm.toFixed(2)),J(`Scegli un tempo tra 10 e 500 BPM.`);return}let n=Number(t.valueAsNumber.toFixed(2));t.value=n,_o(n)},P(`inline-bpm`).onkeydown=e=>{e.key===`Escape`&&(e.target.value=Number(F.bpm.toFixed(2))),(e.key===`Enter`||e.key===`Escape`)&&e.target.blur()},P(`tempo`).onclick=()=>{Z(),no(`Tempo dello spartito`,[]);let e=P(`dialog-body`);e.innerHTML=`<form class="tempo-form"><label for="tempo-input">Tempo (BPM)</label><input id="tempo-input" type="number" inputmode="decimal" min="10" max="500" step=".01" required><p>Il tempo ridisegna la griglia attorno alla battuta 1. I colpi restano sincronizzati con l’audio.</p><button type="submit">Applica tempo</button></form>`,F.mode===`composition`&&(e.querySelector(`p`).textContent=`Le note e le pause mantengono la loro posizione nella battuta.`);let t=P(`tempo-input`);t.value=Number(F.bpm.toFixed(2)),t.focus(),t.select(),e.firstElementChild.onsubmit=e=>{e.preventDefault();let n=t.valueAsNumber;P(`dialog`).close(),_o(n)}};function vo(e,t){if(e.measure){let n=L.bars[sa(e).bar+t];return n?.length===L.full?n.start:null}return gt(L,e.time,t,F.duration)}function yo(e){let t=K()??oa();if(!t)return;let n=vo(t,e);n!==null&&(t.instrument?Ha(t,t.instrument,n):Za(t,n,t.voice))}P(`earlier`).onclick=()=>yo(-1),P(`later`).onclick=()=>yo(1),P(`undo`).onclick=()=>Na(),P(`redo`).onclick=()=>Na(!0),P(`remove`).onclick=Va,P(`figure-value`).onchange=e=>{e.target.value===`group`?(X(),Ia()):La(Number(e.target.value))};function bo(e){let t=K()??oa(),n=(t?t.voice?t.written:Pa(t).value:fa()||L.q)*e;rt.includes(n)&&La(n)}P(`shorter`).onclick=()=>bo(.5),P(`longer`).onclick=()=>bo(2),P(`convert-figure`).onclick=Ba,P(`compose-rest-value`).onchange=e=>La(Number(e.target.value)),P(`compose-rest`).onclick=P(`write-rest`).onclick=()=>{Z(),Wa(!1),q=!q,z=null,X()},P(`note-touch`).onchange=e=>{let t=z,n=e.target.value||void 0;Q(()=>{let e=F.events.find(e=>e.id===t);if(e&&n!==e.touch)return Vr(e.instrument,n).catch(Y),$(F.events.map(e=>e.id===t?{...e,touch:n}:e),t)})},P(`hat-articulation`).onclick=()=>{let e=K();if(!e||![`hi_hat_closed`,`hi_hat_open`].includes(e.instrument))return;let t=e.instrument===`hi_hat_open`?`hi_hat_closed`:`hi_hat_open`;Ha(e,t),Vr(t,e.touch).catch(Y)},P(`instrument`).onchange=e=>{let t=K(),n=e.target.value;t&&(Ha(t,n),Vr(n,t.touch).catch(Y))},document.onkeydown=e=>{document.querySelector(`dialog[open]`)||(U&&e.key===`Escape`?P(`study-cancel`).click():q&&e.key===`Escape`?(e.preventDefault(),q=!1,X()):Gi&&e.key===`Escape`?(e.preventDefault(),Wa(!1),P(`first-bar`).focus()):!F||document.body.classList.contains(`section-open`)||P(`create-sheet`).open||[`INPUT`,`TEXTAREA`].includes(e.target.tagName)||P(`dialog`).open||P(`import-progress`).open||(!B&&(e.metaKey||e.ctrlKey)&&e.key.toLowerCase()===`z`?(e.preventDefault(),Na(e.shiftKey)):e.target.tagName!==`SELECT`&&(e.code===`Space`&&e.target.tagName!==`BUTTON`&&(e.preventDefault(),_a(Da)()),!B&&z&&!e.metaKey&&!e.ctrlKey&&!e.altKey&&[`+`,`-`].includes(e.key)&&(e.preventDefault(),bo(e.key===`+`?2:.5)),!B&&[`Backspace`,`Delete`].includes(e.key)&&(e.preventDefault(),Va()))))};for(let e of[Ti,ta,na])e.onchange=()=>{if(!F)return;let e=K()??oa(),t=e&&!N()?sa(e).bar:ha();R=Math.floor(t/ra())*ra(),X()};document.addEventListener(`visibilitychange`,()=>{document.hidden&&F&&Z()});async function xo(){let e=await dn().catch(e=>(Y(e),null));ge(e?.id??null),Di=fo(e),[`#studio`,`#numerazione`].includes(window.location.hash)&&window.history.replaceState(null,``,window.location.pathname+window.location.search),await Di.render(),window.addEventListener(`score-conflict`,()=>J(`Due versioni modificate. Trovi la copia locale nel repertorio.`)),window.addEventListener(`remote-score`,async e=>{if(e.detail!==I||(await Qi,I!==e.detail))return;let t=await S(`scores`,I);if(!t||t.deleted)Z(),I=null,F=null,ji=null,Di.go(`repertorio`);else if(t&&Ce(t)!==Ei){if(N()){J(`Versione aggiornata disponibile nel repertorio.`);return}await ro(t,!1)}}),$t&&Un()}xo().catch(Y);export{Me as _,Tn as a,c as b,D as c,O as d,at as f,we as g,S as h,gr as i,k as l,lt as m,ri as n,wn as o,E as p,ei as r,It as s,gi as t,mt as u,v,l as y};