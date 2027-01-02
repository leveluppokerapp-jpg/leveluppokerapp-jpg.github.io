(()=>{var jd=Object.defineProperty;var It=(n,t)=>()=>(n&&(t=n(n=0)),t);var oe=(n,t)=>{for(var e in t)jd(n,e,{get:t[e],enumerable:!0})};var pn,fr,Zm,tg,eg,Zt,At,Tt,Rh,Ch,Sa,yy,ng,rg,ig,sg,ka,_y,Vh,Dh,Pa,vy,Bt=It(()=>{(function(n){n.Unimplemented="UNIMPLEMENTED",n.Unavailable="UNAVAILABLE"})(pn||(pn={}));fr=class extends Error{constructor(t,e,r){super(t),this.message=t,this.code=e,this.data=r}},Zm=n=>{var t,e;return n!=null&&n.androidBridge?"android":!((e=(t=n==null?void 0:n.webkit)===null||t===void 0?void 0:t.messageHandlers)===null||e===void 0)&&e.bridge?"ios":"web"},tg=n=>{let t=n.CapacitorCustomPlatform||null,e=n.Capacitor||{},r=e.Plugins=e.Plugins||{},i=()=>t!==null?t.name:Zm(n),o=()=>i()!=="web",a=w=>{let E=f.get(w);return!!(E!=null&&E.platforms.has(i())||l(w))},l=w=>{var E;return(E=e.PluginHeaders)===null||E===void 0?void 0:E.find(x=>x.name===w)},h=w=>n.console.error(w),f=new Map,y=(w,E={})=>{let x=f.get(w);if(x)return console.warn('Capacitor plugin "'.concat(w,'" already registered. Cannot register plugins twice.')),x.proxy;let C=i(),N=l(w),V,B=async()=>(!V&&C in E?V=typeof E[C]=="function"?V=await E[C]():V=E[C]:t!==null&&!V&&"web"in E&&(V=typeof E.web=="function"?V=await E.web():V=E.web),V),k=(p,g)=>{var _,b;if(N){let T=N==null?void 0:N.methods.find(m=>g===m.name);if(T)return T.rtype==="promise"?m=>e.nativePromise(w,g.toString(),m):(m,it)=>e.nativeCallback(w,g.toString(),m,it);if(p)return(_=p[g])===null||_===void 0?void 0:_.bind(p)}else{if(p)return(b=p[g])===null||b===void 0?void 0:b.bind(p);throw new fr('"'.concat(w,'" plugin is not implemented on ').concat(C),pn.Unimplemented)}},O=p=>{let g,_=(...b)=>{let T=B().then(m=>{let it=k(m,p);if(it){let St=it(...b);return g=St==null?void 0:St.remove,St}else throw new fr('"'.concat(w,".").concat(p,'()" is not implemented on ').concat(C),pn.Unimplemented)});return p==="addListener"&&(T.remove=async()=>g()),T};return _.toString=()=>"".concat(p.toString(),"() { [capacitor code] }"),Object.defineProperty(_,"name",{value:p,writable:!1,configurable:!1}),_},D=O("addListener"),j=O("removeListener"),F=(p,g)=>{let _=D({eventName:p},g).then(m=>m),b=async()=>{let m=await _;await j({eventName:p,callbackId:m})},T=new Promise(m=>_.then(()=>m({remove:b})));return T.remove=async()=>{console.warn("Using addListener() without 'await' is deprecated."),await b()},T},v=new Proxy({},{get(p,g){switch(g){case"$$typeof":return;case"toJSON":return()=>({});case"addListener":return N?F:D;case"removeListener":return j;default:return O(g)}}});return r[w]=v,f.set(w,{name:w,proxy:v,platforms:new Set([...Object.keys(E),...N?[C]:[]])}),v};return e.convertFileSrc||(e.convertFileSrc=w=>w),e.getPlatform=i,e.handleError=h,e.isNativePlatform=o,e.isPluginAvailable=a,e.registerPlugin=y,e.Exception=fr,e.DEBUG=!!e.DEBUG,e.isLoggingEnabled=!!e.isLoggingEnabled,e},eg=n=>n.Capacitor=tg(n),Zt=eg(typeof globalThis!="undefined"?globalThis:typeof self!="undefined"?self:typeof window!="undefined"?window:typeof global!="undefined"?global:{}),At=Zt.registerPlugin,Tt=class{constructor(){this.listeners={},this.retainedEventArguments={},this.windowListeners={}}addListener(t,e){let r=!1;this.listeners[t]||(this.listeners[t]=[],r=!0),this.listeners[t].push(e);let o=this.windowListeners[t];o&&!o.registered&&this.addWindowListener(o),r&&this.sendRetainedArgumentsForEvent(t);let a=async()=>this.removeListener(t,e);return Promise.resolve({remove:a})}async removeAllListeners(){this.listeners={};for(let t in this.windowListeners)this.removeWindowListener(this.windowListeners[t]);this.windowListeners={}}notifyListeners(t,e,r){let i=this.listeners[t];if(!i){if(r){let o=this.retainedEventArguments[t];o||(o=[]),o.push(e),this.retainedEventArguments[t]=o}return}i.forEach(o=>o(e))}hasListeners(t){var e;return!!(!((e=this.listeners[t])===null||e===void 0)&&e.length)}registerWindowListener(t,e){this.windowListeners[e]={registered:!1,windowEventName:t,pluginEventName:e,handler:r=>{this.notifyListeners(e,r)}}}unimplemented(t="not implemented"){return new Zt.Exception(t,pn.Unimplemented)}unavailable(t="not available"){return new Zt.Exception(t,pn.Unavailable)}async removeListener(t,e){let r=this.listeners[t];if(!r)return;let i=r.indexOf(e);i!==-1&&this.listeners[t].splice(i,1),this.listeners[t].length||this.removeWindowListener(this.windowListeners[t])}addWindowListener(t){window.addEventListener(t.windowEventName,t.handler),t.registered=!0}removeWindowListener(t){t&&(window.removeEventListener(t.windowEventName,t.handler),t.registered=!1)}sendRetainedArgumentsForEvent(t){let e=this.retainedEventArguments[t];e&&(delete this.retainedEventArguments[t],e.forEach(r=>{this.notifyListeners(t,r)}))}},Rh=n=>encodeURIComponent(n).replace(/%(2[346B]|5E|60|7C)/g,decodeURIComponent).replace(/[()]/g,escape),Ch=n=>n.replace(/(%[\dA-F]{2})+/gi,decodeURIComponent),Sa=class extends Tt{async getCookies(){let t=document.cookie,e={};return t.split(";").forEach(r=>{if(r.length<=0)return;let[i,o]=r.replace(/=/,"CAP_COOKIE").split("CAP_COOKIE");i=Ch(i).trim(),o=Ch(o).trim(),e[i]=o}),e}async setCookie(t){try{let e=Rh(t.key),r=Rh(t.value),i=t.expires?"; expires=".concat(t.expires.replace("expires=","")):"",o=(t.path||"/").replace("path=",""),a=t.url!=null&&t.url.length>0?"domain=".concat(t.url):"";document.cookie="".concat(e,"=").concat(r||"").concat(i,"; path=").concat(o,"; ").concat(a,";")}catch(e){return Promise.reject(e)}}async deleteCookie(t){try{document.cookie="".concat(t.key,"=; Max-Age=0")}catch(e){return Promise.reject(e)}}async clearCookies(){try{let t=document.cookie.split(";")||[];for(let e of t)document.cookie=e.replace(/^ +/,"").replace(/=.*/,"=;expires=".concat(new Date().toUTCString(),";path=/"))}catch(t){return Promise.reject(t)}}async clearAllCookies(){try{await this.clearCookies()}catch(t){return Promise.reject(t)}}},yy=At("CapacitorCookies",{web:()=>new Sa}),ng=async n=>new Promise((t,e)=>{let r=new FileReader;r.onload=()=>{let i=r.result;t(i.indexOf(",")>=0?i.split(",")[1]:i)},r.onerror=i=>e(i),r.readAsDataURL(n)}),rg=(n={})=>{let t=Object.keys(n);return Object.keys(n).map(i=>i.toLocaleLowerCase()).reduce((i,o,a)=>(i[o]=n[t[a]],i),{})},ig=(n,t=!0)=>n?Object.entries(n).reduce((r,i)=>{let[o,a]=i,l,h;return Array.isArray(a)?(h="",a.forEach(f=>{l=t?encodeURIComponent(f):f,h+="".concat(o,"=").concat(l,"&")}),h.slice(0,-1)):(l=t?encodeURIComponent(a):a,h="".concat(o,"=").concat(l)),"".concat(r,"&").concat(h)},"").substr(1):null,sg=(n,t={})=>{let e=Object.assign({method:n.method||"GET",headers:n.headers},t),i=rg(n.headers)["content-type"]||"";if(typeof n.data=="string")e.body=n.data;else if(i.includes("application/x-www-form-urlencoded")){let o=new URLSearchParams;for(let[a,l]of Object.entries(n.data||{}))o.set(a,l);e.body=o.toString()}else if(i.includes("multipart/form-data")||n.data instanceof FormData){let o=new FormData;if(n.data instanceof FormData)n.data.forEach((l,h)=>{o.append(h,l)});else for(let l of Object.keys(n.data))o.append(l,n.data[l]);e.body=o;let a=new Headers(e.headers);a.delete("content-type"),e.headers=a}else(i.includes("application/json")||typeof n.data=="object")&&(e.body=JSON.stringify(n.data));return e},ka=class extends Tt{async request(t){let e=sg(t,t.webFetchExtra),r=ig(t.params,t.shouldEncodeUrlParams),i=r?"".concat(t.url,"?").concat(r):t.url,o=await fetch(i,e),a=o.headers.get("content-type")||"",{responseType:l="text"}=o.ok?t:{};a.includes("application/json")&&(l="json");let h,f;switch(l){case"arraybuffer":case"blob":f=await o.blob(),h=await ng(f);break;case"json":h=await o.json();break;case"document":case"text":default:h=await o.text()}let y={};return o.headers.forEach((w,E)=>{y[E]=w}),{data:h,headers:y,status:o.status,url:o.url}}async get(t){return this.request(Object.assign(Object.assign({},t),{method:"GET"}))}async post(t){return this.request(Object.assign(Object.assign({},t),{method:"POST"}))}async put(t){return this.request(Object.assign(Object.assign({},t),{method:"PUT"}))}async patch(t){return this.request(Object.assign(Object.assign({},t),{method:"PATCH"}))}async delete(t){return this.request(Object.assign(Object.assign({},t),{method:"DELETE"}))}},_y=At("CapacitorHttp",{web:()=>new ka});(function(n){n.Dark="DARK",n.Light="LIGHT",n.Default="DEFAULT"})(Vh||(Vh={}));(function(n){n.StatusBar="StatusBar",n.NavigationBar="NavigationBar"})(Dh||(Dh={}));Pa=class extends Tt{async setStyle(){this.unavailable("not available for web")}async setAnimation(){this.unavailable("not available for web")}async show(){this.unavailable("not available for web")}async hide(){this.unavailable("not available for web")}},vy=At("SystemBars",{web:()=>new Pa})});var Ra,Nh=It(()=>{(function(n){n[n.Flush=0]="Flush",n[n.Add=1]="Add"})(Ra||(Ra={}))});var Oh={};oe(Oh,{TextToSpeechWeb:()=>Ca});var Ca,Lh=It(()=>{Bt();Ca=class extends Tt{constructor(){super(),this.speechSynthesis=null,"speechSynthesis"in window&&(this.speechSynthesis=window.speechSynthesis,window.addEventListener("beforeunload",()=>{this.stop()}))}async speak(t){this.speechSynthesis||this.throwUnsupportedError(),await this.stop();let e=this.speechSynthesis,r=this.createSpeechSynthesisUtterance(t);return new Promise((i,o)=>{r.onend=()=>{i()},r.onerror=a=>{o(a)},e.speak(r)})}async stop(){this.speechSynthesis||this.throwUnsupportedError(),this.speechSynthesis.cancel()}async getSupportedLanguages(){return{languages:this.getSpeechSynthesisVoices().map(i=>i.lang).filter((i,o,a)=>a.indexOf(i)==o)}}async getSupportedVoices(){return{voices:this.getSpeechSynthesisVoices()}}async isLanguageSupported(t){return{supported:(await this.getSupportedLanguages()).languages.includes(t.lang)}}async openInstall(){this.throwUnimplementedError()}createSpeechSynthesisUtterance(t){let e=this.getSpeechSynthesisVoices(),r=new SpeechSynthesisUtterance,{text:i,lang:o,rate:a,pitch:l,volume:h,voice:f}=t;return f!==void 0&&(r.voice=e[f]),h!==void 0&&(r.volume=h>=0&&h<=1?h:1),a!==void 0&&(r.rate=a>=.1&&a<=10?a:1),l!==void 0&&(r.pitch=l>=0&&l<=2?l:2),o&&(r.lang=o),r.text=i,r}getSpeechSynthesisVoices(){return this.speechSynthesis||this.throwUnsupportedError(),(!this.supportedVoices||this.supportedVoices.length<1)&&(this.supportedVoices=this.speechSynthesis.getVoices()),this.supportedVoices}throwUnsupportedError(){throw this.unavailable("SpeechSynthesis API not available in this browser.")}throwUnimplementedError(){throw this.unimplemented("Not implemented on web.")}}});var Fh={};oe(Fh,{QueueStrategy:()=>Ra,TextToSpeech:()=>og});var og,Mh=It(()=>{Bt();Nh();og=At("TextToSpeech",{web:()=>Promise.resolve().then(()=>(Lh(),Oh)).then(n=>new n.TextToSpeechWeb)});"speechSynthesis"in window&&window.speechSynthesis});var Bh=It(()=>{});var Uh={};oe(Uh,{KeepAwakeWeb:()=>Va});var Va,$h=It(()=>{Bt();Va=class extends Tt{constructor(){super(...arguments),this.wakeLock=null,this._isSupported=typeof navigator!="undefined"&&"wakeLock"in navigator,this.handleVisibilityChange=()=>{document.visibilityState==="visible"&&this.keepAwake()}}async keepAwake(){this._isSupported||this.throwUnsupportedError(),this.wakeLock&&await this.allowSleep(),this.wakeLock=await navigator.wakeLock.request("screen"),document.addEventListener("visibilitychange",this.handleVisibilityChange),document.addEventListener("fullscreenchange",this.handleVisibilityChange)}async allowSleep(){var t;this._isSupported||this.throwUnsupportedError(),(t=this.wakeLock)===null||t===void 0||t.release(),this.wakeLock=null,document.removeEventListener("visibilitychange",this.handleVisibilityChange),document.removeEventListener("fullscreenchange",this.handleVisibilityChange)}async isSupported(){return{isSupported:this._isSupported}}async isKeptAwake(){return this._isSupported||this.throwUnsupportedError(),{isKeptAwake:!!this.wakeLock}}throwUnsupportedError(){throw this.unavailable("Screen Wake Lock API not available in this browser.")}}});var qh={};oe(qh,{KeepAwake:()=>ag});var ag,jh=It(()=>{Bt();Bh();ag=At("KeepAwake",{web:()=>Promise.resolve().then(()=>($h(),Uh)).then(n=>new n.KeepAwakeWeb)})});var Da,zh=It(()=>{(function(n){n[n.Sunday=1]="Sunday",n[n.Monday=2]="Monday",n[n.Tuesday=3]="Tuesday",n[n.Wednesday=4]="Wednesday",n[n.Thursday=5]="Thursday",n[n.Friday=6]="Friday",n[n.Saturday=7]="Saturday"})(Da||(Da={}))});var Gh={};oe(Gh,{LocalNotificationsWeb:()=>Na});var Na,Kh=It(()=>{Bt();Na=class extends Tt{constructor(){super(...arguments),this.pending=[],this.deliveredNotifications=[],this.hasNotificationSupport=()=>{if(!("Notification"in window)||!Notification.requestPermission)return!1;if(Notification.permission!=="granted")try{new Notification("")}catch(t){if(t instanceof Error&&t.name==="TypeError")return!1}return!0}}async getDeliveredNotifications(){let t=[];for(let e of this.deliveredNotifications){let r={title:e.title,id:parseInt(e.tag),body:e.body};t.push(r)}return{notifications:t}}async removeDeliveredNotifications(t){for(let e of t.notifications){let r=this.deliveredNotifications.find(i=>i.tag===String(e.id));r==null||r.close(),this.deliveredNotifications=this.deliveredNotifications.filter(()=>!r)}}async removeDeliveredNotificationsById(t){for(let e of t.ids){let r=this.deliveredNotifications.find(i=>i.tag===String(e));r==null||r.close(),this.deliveredNotifications=this.deliveredNotifications.filter(i=>i!==r)}}async removeAllDeliveredNotifications(){for(let t of this.deliveredNotifications)t.close();this.deliveredNotifications=[]}async getByIds(t){let e=t.ids.map(o=>String(o)),r=this.pending.filter(o=>e.includes(String(o.id))),i=this.deliveredNotifications.filter(o=>e.includes(o.tag)).map(o=>this.deliveredToSchema(o));return{notifications:[...r,...i]}}async getAll(t){let e=[...this.pending],r=this.deliveredNotifications.map(i=>this.deliveredToSchema(i));return(t==null?void 0:t.state)==="SCHEDULED"?{notifications:e}:(t==null?void 0:t.state)==="TRIGGERED"?{notifications:r}:{notifications:[...e,...r]}}deliveredToSchema(t){return{title:t.title,id:parseInt(t.tag),body:t.body}}async createChannel(){throw this.unimplemented("Not implemented on web.")}async deleteChannel(){throw this.unimplemented("Not implemented on web.")}async listChannels(){throw this.unimplemented("Not implemented on web.")}async schedule(t){if(!this.hasNotificationSupport())throw this.unavailable("Notifications not supported in this browser.");for(let e of t.notifications)this.sendNotification(e);return{notifications:t.notifications.map(e=>({id:e.id}))}}async update(t){if(!this.hasNotificationSupport())throw this.unavailable("Notifications not supported in this browser.");let e=[];for(let r of t.notifications){let i=this.pending.findIndex(o=>o.id===r.id);i!==-1&&(this.pending.splice(i,1),this.sendNotification(r),e.push(r))}return{notifications:e.map(r=>({id:r.id}))}}async getPending(){return{notifications:this.pending}}async cancelAll(){this.pending=[]}async registerActionTypes(){throw this.unimplemented("Not implemented on web.")}async cancel(t){this.pending=this.pending.filter(e=>!t.notifications.find(r=>r.id===e.id))}async areEnabled(){let{display:t}=await this.checkPermissions();return{value:t==="granted"}}async changeExactNotificationSetting(){throw this.unimplemented("Not implemented on web.")}async checkExactNotificationSetting(){throw this.unimplemented("Not implemented on web.")}async requestPermissions(){if(!this.hasNotificationSupport())throw this.unavailable("Notifications not supported in this browser.");return{display:this.transformNotificationPermission(await Notification.requestPermission())}}async checkPermissions(){if(!this.hasNotificationSupport())throw this.unavailable("Notifications not supported in this browser.");return{display:this.transformNotificationPermission(Notification.permission)}}transformNotificationPermission(t){switch(t){case"granted":return"granted";case"denied":return"denied";default:return"prompt"}}sendPending(){var t;let e=[],r=new Date().getTime();for(let i of this.pending)!((t=i.schedule)===null||t===void 0)&&t.at&&i.schedule.at.getTime()<=r&&(this.buildNotification(i),e.push(i));this.pending=this.pending.filter(i=>!e.find(o=>o===i))}sendNotification(t){var e;if(!((e=t.schedule)===null||e===void 0)&&e.at){let r=t.schedule.at.getTime()-new Date().getTime();this.pending.push(t),setTimeout(()=>{this.sendPending()},r);return}this.buildNotification(t)}buildNotification(t){let e=new Notification(t.title,{body:t.body,tag:String(t.id)});return e.addEventListener("click",this.onClick.bind(this,t),!1),e.addEventListener("show",this.onShow.bind(this,t),!1),e.addEventListener("close",()=>{this.deliveredNotifications=this.deliveredNotifications.filter(()=>!this)},!1),this.deliveredNotifications.push(e),e}onClick(t){let e={actionId:"tap",notification:t};this.notifyListeners("localNotificationActionPerformed",e)}onShow(t){this.notifyListeners("localNotificationReceived",t)}}});var Hh={};oe(Hh,{LocalNotifications:()=>cg,Weekday:()=>Da});var cg,Wh=It(()=>{Bt();zh();cg=At("LocalNotifications",{web:()=>Promise.resolve().then(()=>(Kh(),Gh)).then(n=>new n.LocalNotificationsWeb)})});var Qh=It(()=>{});var Jh={};oe(Jh,{AppWeb:()=>Oa});var Oa,Xh=It(()=>{Bt();Oa=class extends Tt{constructor(){super(),this.handleVisibilityChange=()=>{let t={isActive:document.hidden!==!0};this.notifyListeners("appStateChange",t),document.hidden?this.notifyListeners("pause",null):this.notifyListeners("resume",null)},document.addEventListener("visibilitychange",this.handleVisibilityChange,!1)}exitApp(){throw this.unimplemented("Not implemented on web.")}async getInfo(){throw this.unimplemented("Not implemented on web.")}async getLaunchUrl(){return{url:""}}async getState(){return{isActive:document.hidden!==!0}}async minimizeApp(){throw this.unimplemented("Not implemented on web.")}async toggleBackButtonHandler(){throw this.unimplemented("Not implemented on web.")}async getAppLanguage(){return{value:navigator.language.split("-")[0].toLowerCase()}}}});var Yh={};oe(Yh,{App:()=>ug});var ug,Zh=It(()=>{Bt();Qh();ug=At("App",{web:()=>Promise.resolve().then(()=>(Xh(),Jh)).then(n=>new n.AppWeb)})});var Kc=()=>{};var Qc=function(n){let t=[],e=0;for(let r=0;r<n.length;r++){let i=n.charCodeAt(r);i<128?t[e++]=i:i<2048?(t[e++]=i>>6|192,t[e++]=i&63|128):(i&64512)===55296&&r+1<n.length&&(n.charCodeAt(r+1)&64512)===56320?(i=65536+((i&1023)<<10)+(n.charCodeAt(++r)&1023),t[e++]=i>>18|240,t[e++]=i>>12&63|128,t[e++]=i>>6&63|128,t[e++]=i&63|128):(t[e++]=i>>12|224,t[e++]=i>>6&63|128,t[e++]=i&63|128)}return t},zd=function(n){let t=[],e=0,r=0;for(;e<n.length;){let i=n[e++];if(i<128)t[r++]=String.fromCharCode(i);else if(i>191&&i<224){let o=n[e++];t[r++]=String.fromCharCode((i&31)<<6|o&63)}else if(i>239&&i<365){let o=n[e++],a=n[e++],l=n[e++],h=((i&7)<<18|(o&63)<<12|(a&63)<<6|l&63)-65536;t[r++]=String.fromCharCode(55296+(h>>10)),t[r++]=String.fromCharCode(56320+(h&1023))}else{let o=n[e++],a=n[e++];t[r++]=String.fromCharCode((i&15)<<12|(o&63)<<6|a&63)}}return t.join("")},Jc={byteToCharMap_:null,charToByteMap_:null,byteToCharMapWebSafe_:null,charToByteMapWebSafe_:null,ENCODED_VALS_BASE:"ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789",get ENCODED_VALS(){return this.ENCODED_VALS_BASE+"+/="},get ENCODED_VALS_WEBSAFE(){return this.ENCODED_VALS_BASE+"-_."},HAS_NATIVE_SUPPORT:typeof atob=="function",encodeByteArray(n,t){if(!Array.isArray(n))throw Error("encodeByteArray takes an array as a parameter");this.init_();let e=t?this.byteToCharMapWebSafe_:this.byteToCharMap_,r=[];for(let i=0;i<n.length;i+=3){let o=n[i],a=i+1<n.length,l=a?n[i+1]:0,h=i+2<n.length,f=h?n[i+2]:0,y=o>>2,w=(o&3)<<4|l>>4,E=(l&15)<<2|f>>6,x=f&63;h||(x=64,a||(E=64)),r.push(e[y],e[w],e[E],e[x])}return r.join("")},encodeString(n,t){return this.HAS_NATIVE_SUPPORT&&!t?btoa(n):this.encodeByteArray(Qc(n),t)},decodeString(n,t){return this.HAS_NATIVE_SUPPORT&&!t?atob(n):zd(this.decodeStringToByteArray(n,t))},decodeStringToByteArray(n,t){this.init_();let e=t?this.charToByteMapWebSafe_:this.charToByteMap_,r=[];for(let i=0;i<n.length;){let o=e[n.charAt(i++)],l=i<n.length?e[n.charAt(i)]:0;++i;let f=i<n.length?e[n.charAt(i)]:64;++i;let w=i<n.length?e[n.charAt(i)]:64;if(++i,o==null||l==null||f==null||w==null)throw new as;let E=o<<2|l>>4;if(r.push(E),f!==64){let x=l<<4&240|f>>2;if(r.push(x),w!==64){let C=f<<6&192|w;r.push(C)}}}return r},init_(){if(!this.byteToCharMap_){this.byteToCharMap_={},this.charToByteMap_={},this.byteToCharMapWebSafe_={},this.charToByteMapWebSafe_={};for(let n=0;n<this.ENCODED_VALS.length;n++)this.byteToCharMap_[n]=this.ENCODED_VALS.charAt(n),this.charToByteMap_[this.byteToCharMap_[n]]=n,this.byteToCharMapWebSafe_[n]=this.ENCODED_VALS_WEBSAFE.charAt(n),this.charToByteMapWebSafe_[this.byteToCharMapWebSafe_[n]]=n,n>=this.ENCODED_VALS_BASE.length&&(this.charToByteMap_[this.ENCODED_VALS_WEBSAFE.charAt(n)]=n,this.charToByteMapWebSafe_[this.ENCODED_VALS.charAt(n)]=n)}}},as=class extends Error{constructor(){super(...arguments),this.name="DecodeBase64StringError"}},Gd=function(n){let t=Qc(n);return Jc.encodeByteArray(t,!0)},On=function(n){return Gd(n).replace(/\./g,"")},Xc=function(n){try{return Jc.decodeString(n,!0)}catch(t){console.error("base64Decode failed: ",t)}return null};function Yc(){if(typeof self!="undefined")return self;if(typeof window!="undefined")return window;if(typeof global!="undefined")return global;throw new Error("Unable to locate global object.")}var Kd=()=>Yc().__FIREBASE_DEFAULTS__,Hd=()=>{if(typeof process=="undefined"||typeof process.env=="undefined")return;let n=process.env.__FIREBASE_DEFAULTS__;if(n)return JSON.parse(n)},Wd=()=>{if(typeof document=="undefined")return;let n;try{n=document.cookie.match(/__FIREBASE_DEFAULTS__=([^;]+)/)}catch{return}let t=n&&Xc(n[1]);return t&&JSON.parse(t)},cs=()=>{try{return Kc()||Kd()||Hd()||Wd()}catch(n){console.info("Unable to get __FIREBASE_DEFAULTS__ due to: ".concat(n));return}},Qd=n=>{var t,e;return(e=(t=cs())===null||t===void 0?void 0:t.emulatorHosts)===null||e===void 0?void 0:e[n]},Zc=n=>{let t=Qd(n);if(!t)return;let e=t.lastIndexOf(":");if(e<=0||e+1===t.length)throw new Error("Invalid host ".concat(t," with no separate hostname and port!"));let r=parseInt(t.substring(e+1),10);return t[0]==="["?[t.substring(1,e-1),r]:[t.substring(0,e),r]},us=()=>{var n;return(n=cs())===null||n===void 0?void 0:n.config};var Or=class{constructor(){this.reject=()=>{},this.resolve=()=>{},this.promise=new Promise((t,e)=>{this.resolve=t,this.reject=e})}wrapCallback(t){return(e,r)=>{e?this.reject(e):this.resolve(r),typeof t=="function"&&(this.promise.catch(()=>{}),t.length===1?t(e):t(e,r))}}};function Lr(n){try{return(n.startsWith("http://")||n.startsWith("https://")?new URL(n).hostname:n).endsWith(".cloudworkstations.dev")}catch{return!1}}async function tu(n){return(await fetch(n,{credentials:"include"})).ok}function eu(n,t){if(n.uid)throw new Error('The "uid" field is no longer supported by mockUserToken. Please use "sub" instead for Firebase Auth User ID.');let e={alg:"none",type:"JWT"},r=t||"demo-project",i=n.iat||0,o=n.sub||n.user_id;if(!o)throw new Error("mockUserToken must contain 'sub' or 'user_id' field!");let a=Object.assign({iss:"https://securetoken.google.com/".concat(r),aud:r,iat:i,exp:i+3600,auth_time:i,sub:o,user_id:o,firebase:{sign_in_provider:"custom",identities:{}}},n);return[On(JSON.stringify(e)),On(JSON.stringify(a)),""].join(".")}var Nn={};function Jd(){let n={prod:[],emulator:[]};for(let t of Object.keys(Nn))Nn[t]?n.emulator.push(t):n.prod.push(t);return n}function Xd(n){let t=document.getElementById(n),e=!1;return t||(t=document.createElement("div"),t.setAttribute("id",n),e=!0),{created:e,element:t}}var Hc=!1;function nu(n,t){if(typeof window=="undefined"||typeof document=="undefined"||!Lr(window.location.host)||Nn[n]===t||Nn[n]||Hc)return;Nn[n]=t;function e(E){return"__firebase__banner__".concat(E)}let r="__firebase__banner",o=Jd().prod.length>0;function a(){let E=document.getElementById(r);E&&E.remove()}function l(E){E.style.display="flex",E.style.background="#7faaf0",E.style.position="fixed",E.style.bottom="5px",E.style.left="5px",E.style.padding=".5em",E.style.borderRadius="5px",E.style.alignItems="center"}function h(E,x){E.setAttribute("width","24"),E.setAttribute("id",x),E.setAttribute("height","24"),E.setAttribute("viewBox","0 0 24 24"),E.setAttribute("fill","none"),E.style.marginLeft="-6px"}function f(){let E=document.createElement("span");return E.style.cursor="pointer",E.style.marginLeft="16px",E.style.fontSize="24px",E.innerHTML=" &times;",E.onclick=()=>{Hc=!0,a()},E}function y(E,x){E.setAttribute("id",x),E.innerText="Learn more",E.href="https://firebase.google.com/docs/studio/preview-apps#preview-backend",E.setAttribute("target","__blank"),E.style.paddingLeft="5px",E.style.textDecoration="underline"}function w(){let E=Xd(r),x=e("text"),C=document.getElementById(x)||document.createElement("span"),N=e("learnmore"),V=document.getElementById(N)||document.createElement("a"),B=e("preprendIcon"),k=document.getElementById(B)||document.createElementNS("http://www.w3.org/2000/svg","svg");if(E.created){let O=E.element;l(O),y(V,N);let D=f();h(k,B),O.append(k,C,V,D),document.body.appendChild(O)}o?(C.innerText="Preview backend disconnected.",k.innerHTML='<g clip-path="url(#clip0_6013_33858)">\n<path d="M4.8 17.6L12 5.6L19.2 17.6H4.8ZM6.91667 16.4H17.0833L12 7.93333L6.91667 16.4ZM12 15.6C12.1667 15.6 12.3056 15.5444 12.4167 15.4333C12.5389 15.3111 12.6 15.1667 12.6 15C12.6 14.8333 12.5389 14.6944 12.4167 14.5833C12.3056 14.4611 12.1667 14.4 12 14.4C11.8333 14.4 11.6889 14.4611 11.5667 14.5833C11.4556 14.6944 11.4 14.8333 11.4 15C11.4 15.1667 11.4556 15.3111 11.5667 15.4333C11.6889 15.5444 11.8333 15.6 12 15.6ZM11.4 13.6H12.6V10.4H11.4V13.6Z" fill="#212121"/>\n</g>\n<defs>\n<clipPath id="clip0_6013_33858">\n<rect width="24" height="24" fill="white"/>\n</clipPath>\n</defs>'):(k.innerHTML='<g clip-path="url(#clip0_6083_34804)">\n<path d="M11.4 15.2H12.6V11.2H11.4V15.2ZM12 10C12.1667 10 12.3056 9.94444 12.4167 9.83333C12.5389 9.71111 12.6 9.56667 12.6 9.4C12.6 9.23333 12.5389 9.09444 12.4167 8.98333C12.3056 8.86111 12.1667 8.8 12 8.8C11.8333 8.8 11.6889 8.86111 11.5667 8.98333C11.4556 9.09444 11.4 9.23333 11.4 9.4C11.4 9.56667 11.4556 9.71111 11.5667 9.83333C11.6889 9.94444 11.8333 10 12 10ZM12 18.4C11.1222 18.4 10.2944 18.2333 9.51667 17.9C8.73889 17.5667 8.05556 17.1111 7.46667 16.5333C6.88889 15.9444 6.43333 15.2611 6.1 14.4833C5.76667 13.7056 5.6 12.8778 5.6 12C5.6 11.1111 5.76667 10.2833 6.1 9.51667C6.43333 8.73889 6.88889 8.06111 7.46667 7.48333C8.05556 6.89444 8.73889 6.43333 9.51667 6.1C10.2944 5.76667 11.1222 5.6 12 5.6C12.8889 5.6 13.7167 5.76667 14.4833 6.1C15.2611 6.43333 15.9389 6.89444 16.5167 7.48333C17.1056 8.06111 17.5667 8.73889 17.9 9.51667C18.2333 10.2833 18.4 11.1111 18.4 12C18.4 12.8778 18.2333 13.7056 17.9 14.4833C17.5667 15.2611 17.1056 15.9444 16.5167 16.5333C15.9389 17.1111 15.2611 17.5667 14.4833 17.9C13.7167 18.2333 12.8889 18.4 12 18.4ZM12 17.2C13.4444 17.2 14.6722 16.6944 15.6833 15.6833C16.6944 14.6722 17.2 13.4444 17.2 12C17.2 10.5556 16.6944 9.32778 15.6833 8.31667C14.6722 7.30555 13.4444 6.8 12 6.8C10.5556 6.8 9.32778 7.30555 8.31667 8.31667C7.30556 9.32778 6.8 10.5556 6.8 12C6.8 13.4444 7.30556 14.6722 8.31667 15.6833C9.32778 16.6944 10.5556 17.2 12 17.2Z" fill="#212121"/>\n</g>\n<defs>\n<clipPath id="clip0_6083_34804">\n<rect width="24" height="24" fill="white"/>\n</clipPath>\n</defs>',C.innerText="Preview backend running in this workspace."),C.setAttribute("id",x)}document.readyState==="loading"?window.addEventListener("DOMContentLoaded",w):w()}function ru(){return typeof navigator!="undefined"&&typeof navigator.userAgent=="string"?navigator.userAgent:""}function Yd(){var n;let t=(n=cs())===null||n===void 0?void 0:n.forceEnvironment;if(t==="node")return!0;if(t==="browser")return!1;try{return Object.prototype.toString.call(global.process)==="[object process]"}catch{return!1}}function iu(){return!Yd()&&!!navigator.userAgent&&navigator.userAgent.includes("Safari")&&!navigator.userAgent.includes("Chrome")}function ls(){try{return typeof indexedDB=="object"}catch{return!1}}function su(){return new Promise((n,t)=>{try{let e=!0,r="validate-browser-context-for-indexeddb-analytics-module",i=self.indexedDB.open(r);i.onsuccess=()=>{i.result.close(),e||self.indexedDB.deleteDatabase(r),n(!0)},i.onupgradeneeded=()=>{e=!1},i.onerror=()=>{var o;t(((o=i.error)===null||o===void 0?void 0:o.message)||"")}}catch(e){t(e)}})}var Zd="FirebaseError",jt=class n extends Error{constructor(t,e,r){super(e),this.code=t,this.customData=r,this.name=Zd,Object.setPrototypeOf(this,n.prototype),Error.captureStackTrace&&Error.captureStackTrace(this,Ln.prototype.create)}},Ln=class{constructor(t,e,r){this.service=t,this.serviceName=e,this.errors=r}create(t,...e){let r=e[0]||{},i="".concat(this.service,"/").concat(t),o=this.errors[t],a=o?tf(o,r):"Error",l="".concat(this.serviceName,": ").concat(a," (").concat(i,").");return new jt(i,l,r)}};function tf(n,t){return n.replace(ef,(e,r)=>{let i=t[r];return i!=null?String(i):"<".concat(r,"?>")})}var ef=/\{\$([^}]+)}/g;function Oe(n,t){if(n===t)return!0;let e=Object.keys(n),r=Object.keys(t);for(let i of e){if(!r.includes(i))return!1;let o=n[i],a=t[i];if(Wc(o)&&Wc(a)){if(!Oe(o,a))return!1}else if(o!==a)return!1}for(let i of r)if(!e.includes(i))return!1;return!0}function Wc(n){return n!==null&&typeof n=="object"}var Sg=4*60*60*1e3;function hs(n){return n&&n._delegate?n._delegate:n}var zt=class{constructor(t,e,r){this.name=t,this.instanceFactory=e,this.type=r,this.multipleInstances=!1,this.serviceProps={},this.instantiationMode="LAZY",this.onInstanceCreated=null}setInstantiationMode(t){return this.instantiationMode=t,this}setMultipleInstances(t){return this.multipleInstances=t,this}setServiceProps(t){return this.serviceProps=t,this}setInstanceCreatedCallback(t){return this.onInstanceCreated=t,this}};var we="[DEFAULT]";var ds=class{constructor(t,e){this.name=t,this.container=e,this.component=null,this.instances=new Map,this.instancesDeferred=new Map,this.instancesOptions=new Map,this.onInitCallbacks=new Map}get(t){let e=this.normalizeInstanceIdentifier(t);if(!this.instancesDeferred.has(e)){let r=new Or;if(this.instancesDeferred.set(e,r),this.isInitialized(e)||this.shouldAutoInitialize())try{let i=this.getOrInitializeService({instanceIdentifier:e});i&&r.resolve(i)}catch{}}return this.instancesDeferred.get(e).promise}getImmediate(t){var e;let r=this.normalizeInstanceIdentifier(t==null?void 0:t.identifier),i=(e=t==null?void 0:t.optional)!==null&&e!==void 0?e:!1;if(this.isInitialized(r)||this.shouldAutoInitialize())try{return this.getOrInitializeService({instanceIdentifier:r})}catch(o){if(i)return null;throw o}else{if(i)return null;throw Error("Service ".concat(this.name," is not available"))}}getComponent(){return this.component}setComponent(t){if(t.name!==this.name)throw Error("Mismatching Component ".concat(t.name," for Provider ").concat(this.name,"."));if(this.component)throw Error("Component for ".concat(this.name," has already been provided"));if(this.component=t,!!this.shouldAutoInitialize()){if(rf(t))try{this.getOrInitializeService({instanceIdentifier:we})}catch{}for(let[e,r]of this.instancesDeferred.entries()){let i=this.normalizeInstanceIdentifier(e);try{let o=this.getOrInitializeService({instanceIdentifier:i});r.resolve(o)}catch{}}}}clearInstance(t=we){this.instancesDeferred.delete(t),this.instancesOptions.delete(t),this.instances.delete(t)}async delete(){let t=Array.from(this.instances.values());await Promise.all([...t.filter(e=>"INTERNAL"in e).map(e=>e.INTERNAL.delete()),...t.filter(e=>"_delete"in e).map(e=>e._delete())])}isComponentSet(){return this.component!=null}isInitialized(t=we){return this.instances.has(t)}getOptions(t=we){return this.instancesOptions.get(t)||{}}initialize(t={}){let{options:e={}}=t,r=this.normalizeInstanceIdentifier(t.instanceIdentifier);if(this.isInitialized(r))throw Error("".concat(this.name,"(").concat(r,") has already been initialized"));if(!this.isComponentSet())throw Error("Component ".concat(this.name," has not been registered yet"));let i=this.getOrInitializeService({instanceIdentifier:r,options:e});for(let[o,a]of this.instancesDeferred.entries()){let l=this.normalizeInstanceIdentifier(o);r===l&&a.resolve(i)}return i}onInit(t,e){var r;let i=this.normalizeInstanceIdentifier(e),o=(r=this.onInitCallbacks.get(i))!==null&&r!==void 0?r:new Set;o.add(t),this.onInitCallbacks.set(i,o);let a=this.instances.get(i);return a&&t(a,i),()=>{o.delete(t)}}invokeOnInitCallbacks(t,e){let r=this.onInitCallbacks.get(e);if(r)for(let i of r)try{i(t,e)}catch{}}getOrInitializeService({instanceIdentifier:t,options:e={}}){let r=this.instances.get(t);if(!r&&this.component&&(r=this.component.instanceFactory(this.container,{instanceIdentifier:nf(t),options:e}),this.instances.set(t,r),this.instancesOptions.set(t,e),this.invokeOnInitCallbacks(r,t),this.component.onInstanceCreated))try{this.component.onInstanceCreated(this.container,t,r)}catch{}return r||null}normalizeInstanceIdentifier(t=we){return this.component?this.component.multipleInstances?t:we:t}shouldAutoInitialize(){return!!this.component&&this.component.instantiationMode!=="EXPLICIT"}};function nf(n){return n===we?void 0:n}function rf(n){return n.instantiationMode==="EAGER"}var Fr=class{constructor(t){this.name=t,this.providers=new Map}addComponent(t){let e=this.getProvider(t.name);if(e.isComponentSet())throw new Error("Component ".concat(t.name," has already been registered with ").concat(this.name));e.setComponent(t)}addOrOverwriteComponent(t){this.getProvider(t.name).isComponentSet()&&this.providers.delete(t.name),this.addComponent(t)}getProvider(t){if(this.providers.has(t))return this.providers.get(t);let e=new ds(t,this);return this.providers.set(t,e),e}getProviders(){return Array.from(this.providers.values())}};var sf=[],G;(function(n){n[n.DEBUG=0]="DEBUG",n[n.VERBOSE=1]="VERBOSE",n[n.INFO=2]="INFO",n[n.WARN=3]="WARN",n[n.ERROR=4]="ERROR",n[n.SILENT=5]="SILENT"})(G||(G={}));var of={debug:G.DEBUG,verbose:G.VERBOSE,info:G.INFO,warn:G.WARN,error:G.ERROR,silent:G.SILENT},af=G.INFO,cf={[G.DEBUG]:"log",[G.VERBOSE]:"log",[G.INFO]:"info",[G.WARN]:"warn",[G.ERROR]:"error"},uf=(n,t,...e)=>{if(t<n.logLevel)return;let r=new Date().toISOString(),i=cf[t];if(i)console[i]("[".concat(r,"]  ").concat(n.name,":"),...e);else throw new Error("Attempted to log a message with an invalid logType (value: ".concat(t,")"))},Le=class{constructor(t){this.name=t,this._logLevel=af,this._logHandler=uf,this._userLogHandler=null,sf.push(this)}get logLevel(){return this._logLevel}set logLevel(t){if(!(t in G))throw new TypeError('Invalid value "'.concat(t,'" assigned to `logLevel`'));this._logLevel=t}setLogLevel(t){this._logLevel=typeof t=="string"?of[t]:t}get logHandler(){return this._logHandler}set logHandler(t){if(typeof t!="function")throw new TypeError("Value assigned to `logHandler` must be a function");this._logHandler=t}get userLogHandler(){return this._userLogHandler}set userLogHandler(t){this._userLogHandler=t}debug(...t){this._userLogHandler&&this._userLogHandler(this,G.DEBUG,...t),this._logHandler(this,G.DEBUG,...t)}log(...t){this._userLogHandler&&this._userLogHandler(this,G.VERBOSE,...t),this._logHandler(this,G.VERBOSE,...t)}info(...t){this._userLogHandler&&this._userLogHandler(this,G.INFO,...t),this._logHandler(this,G.INFO,...t)}warn(...t){this._userLogHandler&&this._userLogHandler(this,G.WARN,...t),this._logHandler(this,G.WARN,...t)}error(...t){this._userLogHandler&&this._userLogHandler(this,G.ERROR,...t),this._logHandler(this,G.ERROR,...t)}};var lf=(n,t)=>t.some(e=>n instanceof e),ou,au;function hf(){return ou||(ou=[IDBDatabase,IDBObjectStore,IDBIndex,IDBCursor,IDBTransaction])}function df(){return au||(au=[IDBCursor.prototype.advance,IDBCursor.prototype.continue,IDBCursor.prototype.continuePrimaryKey])}var cu=new WeakMap,ps=new WeakMap,uu=new WeakMap,fs=new WeakMap,gs=new WeakMap;function ff(n){let t=new Promise((e,r)=>{let i=()=>{n.removeEventListener("success",o),n.removeEventListener("error",a)},o=()=>{e(Nt(n.result)),i()},a=()=>{r(n.error),i()};n.addEventListener("success",o),n.addEventListener("error",a)});return t.then(e=>{e instanceof IDBCursor&&cu.set(e,n)}).catch(()=>{}),gs.set(t,n),t}function pf(n){if(ps.has(n))return;let t=new Promise((e,r)=>{let i=()=>{n.removeEventListener("complete",o),n.removeEventListener("error",a),n.removeEventListener("abort",a)},o=()=>{e(),i()},a=()=>{r(n.error||new DOMException("AbortError","AbortError")),i()};n.addEventListener("complete",o),n.addEventListener("error",a),n.addEventListener("abort",a)});ps.set(n,t)}var ms={get(n,t,e){if(n instanceof IDBTransaction){if(t==="done")return ps.get(n);if(t==="objectStoreNames")return n.objectStoreNames||uu.get(n);if(t==="store")return e.objectStoreNames[1]?void 0:e.objectStore(e.objectStoreNames[0])}return Nt(n[t])},set(n,t,e){return n[t]=e,!0},has(n,t){return n instanceof IDBTransaction&&(t==="done"||t==="store")?!0:t in n}};function lu(n){ms=n(ms)}function mf(n){return n===IDBDatabase.prototype.transaction&&!("objectStoreNames"in IDBTransaction.prototype)?function(t,...e){let r=n.call(Mr(this),t,...e);return uu.set(r,t.sort?t.sort():[t]),Nt(r)}:df().includes(n)?function(...t){return n.apply(Mr(this),t),Nt(cu.get(this))}:function(...t){return Nt(n.apply(Mr(this),t))}}function gf(n){return typeof n=="function"?mf(n):(n instanceof IDBTransaction&&pf(n),lf(n,hf())?new Proxy(n,ms):n)}function Nt(n){if(n instanceof IDBRequest)return ff(n);if(fs.has(n))return fs.get(n);let t=gf(n);return t!==n&&(fs.set(n,t),gs.set(t,n)),t}var Mr=n=>gs.get(n);function du(n,t,{blocked:e,upgrade:r,blocking:i,terminated:o}={}){let a=indexedDB.open(n,t),l=Nt(a);return r&&a.addEventListener("upgradeneeded",h=>{r(Nt(a.result),h.oldVersion,h.newVersion,Nt(a.transaction),h)}),e&&a.addEventListener("blocked",h=>e(h.oldVersion,h.newVersion,h)),l.then(h=>{o&&h.addEventListener("close",()=>o()),i&&h.addEventListener("versionchange",f=>i(f.oldVersion,f.newVersion,f))}).catch(()=>{}),l}var yf=["get","getKey","getAll","getAllKeys","count"],_f=["put","add","delete","clear"],ys=new Map;function hu(n,t){if(!(n instanceof IDBDatabase&&!(t in n)&&typeof t=="string"))return;if(ys.get(t))return ys.get(t);let e=t.replace(/FromIndex$/,""),r=t!==e,i=_f.includes(e);if(!(e in(r?IDBIndex:IDBObjectStore).prototype)||!(i||yf.includes(e)))return;let o=async function(a,...l){let h=this.transaction(a,i?"readwrite":"readonly"),f=h.store;return r&&(f=f.index(l.shift())),(await Promise.all([f[e](...l),i&&h.done]))[0]};return ys.set(t,o),o}lu(n=>({...n,get:(t,e,r)=>hu(t,e)||n.get(t,e,r),has:(t,e)=>!!hu(t,e)||n.has(t,e)}));var vs=class{constructor(t){this.container=t}getPlatformInfoString(){return this.container.getProviders().map(e=>{if(vf(e)){let r=e.getImmediate();return"".concat(r.library,"/").concat(r.version)}else return null}).filter(e=>e).join(" ")}};function vf(n){let t=n.getComponent();return(t==null?void 0:t.type)==="VERSION"}var ws="@firebase/app",fu="0.13.2";var Gt=new Le("@firebase/app"),wf="@firebase/app-compat",bf="@firebase/analytics-compat",Ef="@firebase/analytics",If="@firebase/app-check-compat",Tf="@firebase/app-check",Af="@firebase/auth",xf="@firebase/auth-compat",Sf="@firebase/database",kf="@firebase/data-connect",Pf="@firebase/database-compat",Rf="@firebase/functions",Cf="@firebase/functions-compat",Vf="@firebase/installations",Df="@firebase/installations-compat",Nf="@firebase/messaging",Of="@firebase/messaging-compat",Lf="@firebase/performance",Ff="@firebase/performance-compat",Mf="@firebase/remote-config",Bf="@firebase/remote-config-compat",Uf="@firebase/storage",$f="@firebase/storage-compat",qf="@firebase/firestore",jf="@firebase/ai",zf="@firebase/firestore-compat",Gf="firebase",Kf="11.10.0";var bs="[DEFAULT]",Hf={[ws]:"fire-core",[wf]:"fire-core-compat",[Ef]:"fire-analytics",[bf]:"fire-analytics-compat",[Tf]:"fire-app-check",[If]:"fire-app-check-compat",[Af]:"fire-auth",[xf]:"fire-auth-compat",[Sf]:"fire-rtdb",[kf]:"fire-data-connect",[Pf]:"fire-rtdb-compat",[Rf]:"fire-fn",[Cf]:"fire-fn-compat",[Vf]:"fire-iid",[Df]:"fire-iid-compat",[Nf]:"fire-fcm",[Of]:"fire-fcm-compat",[Lf]:"fire-perf",[Ff]:"fire-perf-compat",[Mf]:"fire-rc",[Bf]:"fire-rc-compat",[Uf]:"fire-gcs",[$f]:"fire-gcs-compat",[qf]:"fire-fst",[zf]:"fire-fst-compat",[jf]:"fire-vertex","fire-js":"fire-js",[Gf]:"fire-js-all"};var Br=new Map,Wf=new Map,Es=new Map;function pu(n,t){try{n.container.addComponent(t)}catch(e){Gt.debug("Component ".concat(t.name," failed to register with FirebaseApp ").concat(n.name),e)}}function Fn(n){let t=n.name;if(Es.has(t))return Gt.debug("There were multiple attempts to register component ".concat(t,".")),!1;Es.set(t,n);for(let e of Br.values())pu(e,n);for(let e of Wf.values())pu(e,n);return!0}function _u(n,t){let e=n.container.getProvider("heartbeat").getImmediate({optional:!0});return e&&e.triggerHeartbeat(),n.container.getProvider(t)}function vu(n){return n==null?!1:n.settings!==void 0}var Qf={"no-app":"No Firebase App '{$appName}' has been created - call initializeApp() first","bad-app-name":"Illegal App name: '{$appName}'","duplicate-app":"Firebase App named '{$appName}' already exists with different options or config","app-deleted":"Firebase App named '{$appName}' already deleted","server-app-deleted":"Firebase Server App has been deleted","no-options":"Need to provide options, when not being deployed to hosting via source.","invalid-app-argument":"firebase.{$appName}() takes either no argument or a Firebase App instance.","invalid-log-argument":"First argument to `onLog` must be null or a function.","idb-open":"Error thrown when opening IndexedDB. Original error: {$originalErrorMessage}.","idb-get":"Error thrown when reading from IndexedDB. Original error: {$originalErrorMessage}.","idb-set":"Error thrown when writing to IndexedDB. Original error: {$originalErrorMessage}.","idb-delete":"Error thrown when deleting from IndexedDB. Original error: {$originalErrorMessage}.","finalization-registry-not-supported":"FirebaseServerApp deleteOnDeref field defined but the JS runtime does not support FinalizationRegistry.","invalid-server-app-environment":"FirebaseServerApp is not for use in browser environments."},ae=new Ln("app","Firebase",Qf);var Is=class{constructor(t,e,r){this._isDeleted=!1,this._options=Object.assign({},t),this._config=Object.assign({},e),this._name=e.name,this._automaticDataCollectionEnabled=e.automaticDataCollectionEnabled,this._container=r,this.container.addComponent(new zt("app",()=>this,"PUBLIC"))}get automaticDataCollectionEnabled(){return this.checkDestroyed(),this._automaticDataCollectionEnabled}set automaticDataCollectionEnabled(t){this.checkDestroyed(),this._automaticDataCollectionEnabled=t}get name(){return this.checkDestroyed(),this._name}get options(){return this.checkDestroyed(),this._options}get config(){return this.checkDestroyed(),this._config}get container(){return this._container}get isDeleted(){return this._isDeleted}set isDeleted(t){this._isDeleted=t}checkDestroyed(){if(this.isDeleted)throw ae.create("app-deleted",{appName:this._name})}};var wu=Kf;function xs(n,t={}){let e=n;typeof t!="object"&&(t={name:t});let r=Object.assign({name:bs,automaticDataCollectionEnabled:!0},t),i=r.name;if(typeof i!="string"||!i)throw ae.create("bad-app-name",{appName:String(i)});if(e||(e=us()),!e)throw ae.create("no-options");let o=Br.get(i);if(o){if(Oe(e,o.options)&&Oe(r,o.config))return o;throw ae.create("duplicate-app",{appName:i})}let a=new Fr(i);for(let h of Es.values())a.addComponent(h);let l=new Is(e,r,a);return Br.set(i,l),l}function bu(n=bs){let t=Br.get(n);if(!t&&n===bs&&us())return xs();if(!t)throw ae.create("no-app",{appName:n});return t}function ce(n,t,e){var r;let i=(r=Hf[n])!==null&&r!==void 0?r:n;e&&(i+="-".concat(e));let o=i.match(/\s|\//),a=t.match(/\s|\//);if(o||a){let l=['Unable to register library "'.concat(i,'" with version "').concat(t,'":')];o&&l.push('library name "'.concat(i,'" contains illegal characters (whitespace or "/")')),o&&a&&l.push("and"),a&&l.push('version name "'.concat(t,'" contains illegal characters (whitespace or "/")')),Gt.warn(l.join(" "));return}Fn(new zt("".concat(i,"-version"),()=>({library:i,version:t}),"VERSION"))}var Jf="firebase-heartbeat-database",Xf=1,Mn="firebase-heartbeat-store",_s=null;function Eu(){return _s||(_s=du(Jf,Xf,{upgrade:(n,t)=>{switch(t){case 0:try{n.createObjectStore(Mn)}catch(e){console.warn(e)}}}}).catch(n=>{throw ae.create("idb-open",{originalErrorMessage:n.message})})),_s}async function Yf(n){try{let e=(await Eu()).transaction(Mn),r=await e.objectStore(Mn).get(Iu(n));return await e.done,r}catch(t){if(t instanceof jt)Gt.warn(t.message);else{let e=ae.create("idb-get",{originalErrorMessage:t==null?void 0:t.message});Gt.warn(e.message)}}}async function mu(n,t){try{let r=(await Eu()).transaction(Mn,"readwrite");await r.objectStore(Mn).put(t,Iu(n)),await r.done}catch(e){if(e instanceof jt)Gt.warn(e.message);else{let r=ae.create("idb-set",{originalErrorMessage:e==null?void 0:e.message});Gt.warn(r.message)}}}function Iu(n){return"".concat(n.name,"!").concat(n.options.appId)}var Zf=1024,tp=30,Ts=class{constructor(t){this.container=t,this._heartbeatsCache=null;let e=this.container.getProvider("app").getImmediate();this._storage=new As(e),this._heartbeatsCachePromise=this._storage.read().then(r=>(this._heartbeatsCache=r,r))}async triggerHeartbeat(){var t,e;try{let i=this.container.getProvider("platform-logger").getImmediate().getPlatformInfoString(),o=gu();if(((t=this._heartbeatsCache)===null||t===void 0?void 0:t.heartbeats)==null&&(this._heartbeatsCache=await this._heartbeatsCachePromise,((e=this._heartbeatsCache)===null||e===void 0?void 0:e.heartbeats)==null)||this._heartbeatsCache.lastSentHeartbeatDate===o||this._heartbeatsCache.heartbeats.some(a=>a.date===o))return;if(this._heartbeatsCache.heartbeats.push({date:o,agent:i}),this._heartbeatsCache.heartbeats.length>tp){let a=np(this._heartbeatsCache.heartbeats);this._heartbeatsCache.heartbeats.splice(a,1)}return this._storage.overwrite(this._heartbeatsCache)}catch(r){Gt.warn(r)}}async getHeartbeatsHeader(){var t;try{if(this._heartbeatsCache===null&&await this._heartbeatsCachePromise,((t=this._heartbeatsCache)===null||t===void 0?void 0:t.heartbeats)==null||this._heartbeatsCache.heartbeats.length===0)return"";let e=gu(),{heartbeatsToSend:r,unsentEntries:i}=ep(this._heartbeatsCache.heartbeats),o=On(JSON.stringify({version:2,heartbeats:r}));return this._heartbeatsCache.lastSentHeartbeatDate=e,i.length>0?(this._heartbeatsCache.heartbeats=i,await this._storage.overwrite(this._heartbeatsCache)):(this._heartbeatsCache.heartbeats=[],this._storage.overwrite(this._heartbeatsCache)),o}catch(e){return Gt.warn(e),""}}};function gu(){return new Date().toISOString().substring(0,10)}function ep(n,t=Zf){let e=[],r=n.slice();for(let i of n){let o=e.find(a=>a.agent===i.agent);if(o){if(o.dates.push(i.date),yu(e)>t){o.dates.pop();break}}else if(e.push({agent:i.agent,dates:[i.date]}),yu(e)>t){e.pop();break}r=r.slice(1)}return{heartbeatsToSend:e,unsentEntries:r}}var As=class{constructor(t){this.app=t,this._canUseIndexedDBPromise=this.runIndexedDBEnvironmentCheck()}async runIndexedDBEnvironmentCheck(){return ls()?su().then(()=>!0).catch(()=>!1):!1}async read(){if(await this._canUseIndexedDBPromise){let e=await Yf(this.app);return e!=null&&e.heartbeats?e:{heartbeats:[]}}else return{heartbeats:[]}}async overwrite(t){var e;if(await this._canUseIndexedDBPromise){let i=await this.read();return mu(this.app,{lastSentHeartbeatDate:(e=t.lastSentHeartbeatDate)!==null&&e!==void 0?e:i.lastSentHeartbeatDate,heartbeats:t.heartbeats})}else return}async add(t){var e;if(await this._canUseIndexedDBPromise){let i=await this.read();return mu(this.app,{lastSentHeartbeatDate:(e=t.lastSentHeartbeatDate)!==null&&e!==void 0?e:i.lastSentHeartbeatDate,heartbeats:[...i.heartbeats,...t.heartbeats]})}else return}};function yu(n){return On(JSON.stringify({version:2,heartbeats:n})).length}function np(n){if(n.length===0)return-1;let t=0,e=n[0].date;for(let r=1;r<n.length;r++)n[r].date<e&&(e=n[r].date,t=r);return t}function rp(n){Fn(new zt("platform-logger",t=>new vs(t),"PRIVATE")),Fn(new zt("heartbeat",t=>new Ts(t),"PRIVATE")),ce(ws,fu,n),ce(ws,fu,"esm2017"),ce("fire-js","")}rp("");var ip="firebase",sp="11.10.0";ce(ip,sp,"app");var Tu=typeof globalThis!="undefined"?globalThis:typeof window!="undefined"?window:typeof global!="undefined"?global:typeof self!="undefined"?self:{},Au={};var Kt,Ss;(function(){var n;function t(v,p){function g(){}g.prototype=p.prototype,v.D=p.prototype,v.prototype=new g,v.prototype.constructor=v,v.C=function(_,b,T){for(var m=Array(arguments.length-2),it=2;it<arguments.length;it++)m[it-2]=arguments[it];return p.prototype[b].apply(_,m)}}function e(){this.blockSize=-1}function r(){this.blockSize=-1,this.blockSize=64,this.g=Array(4),this.B=Array(this.blockSize),this.o=this.h=0,this.s()}t(r,e),r.prototype.s=function(){this.g[0]=1732584193,this.g[1]=4023233417,this.g[2]=2562383102,this.g[3]=271733878,this.o=this.h=0};function i(v,p,g){g||(g=0);var _=Array(16);if(typeof p=="string")for(var b=0;16>b;++b)_[b]=p.charCodeAt(g++)|p.charCodeAt(g++)<<8|p.charCodeAt(g++)<<16|p.charCodeAt(g++)<<24;else for(b=0;16>b;++b)_[b]=p[g++]|p[g++]<<8|p[g++]<<16|p[g++]<<24;p=v.g[0],g=v.g[1],b=v.g[2];var T=v.g[3],m=p+(T^g&(b^T))+_[0]+3614090360&4294967295;p=g+(m<<7&4294967295|m>>>25),m=T+(b^p&(g^b))+_[1]+3905402710&4294967295,T=p+(m<<12&4294967295|m>>>20),m=b+(g^T&(p^g))+_[2]+606105819&4294967295,b=T+(m<<17&4294967295|m>>>15),m=g+(p^b&(T^p))+_[3]+3250441966&4294967295,g=b+(m<<22&4294967295|m>>>10),m=p+(T^g&(b^T))+_[4]+4118548399&4294967295,p=g+(m<<7&4294967295|m>>>25),m=T+(b^p&(g^b))+_[5]+1200080426&4294967295,T=p+(m<<12&4294967295|m>>>20),m=b+(g^T&(p^g))+_[6]+2821735955&4294967295,b=T+(m<<17&4294967295|m>>>15),m=g+(p^b&(T^p))+_[7]+4249261313&4294967295,g=b+(m<<22&4294967295|m>>>10),m=p+(T^g&(b^T))+_[8]+1770035416&4294967295,p=g+(m<<7&4294967295|m>>>25),m=T+(b^p&(g^b))+_[9]+2336552879&4294967295,T=p+(m<<12&4294967295|m>>>20),m=b+(g^T&(p^g))+_[10]+4294925233&4294967295,b=T+(m<<17&4294967295|m>>>15),m=g+(p^b&(T^p))+_[11]+2304563134&4294967295,g=b+(m<<22&4294967295|m>>>10),m=p+(T^g&(b^T))+_[12]+1804603682&4294967295,p=g+(m<<7&4294967295|m>>>25),m=T+(b^p&(g^b))+_[13]+4254626195&4294967295,T=p+(m<<12&4294967295|m>>>20),m=b+(g^T&(p^g))+_[14]+2792965006&4294967295,b=T+(m<<17&4294967295|m>>>15),m=g+(p^b&(T^p))+_[15]+1236535329&4294967295,g=b+(m<<22&4294967295|m>>>10),m=p+(b^T&(g^b))+_[1]+4129170786&4294967295,p=g+(m<<5&4294967295|m>>>27),m=T+(g^b&(p^g))+_[6]+3225465664&4294967295,T=p+(m<<9&4294967295|m>>>23),m=b+(p^g&(T^p))+_[11]+643717713&4294967295,b=T+(m<<14&4294967295|m>>>18),m=g+(T^p&(b^T))+_[0]+3921069994&4294967295,g=b+(m<<20&4294967295|m>>>12),m=p+(b^T&(g^b))+_[5]+3593408605&4294967295,p=g+(m<<5&4294967295|m>>>27),m=T+(g^b&(p^g))+_[10]+38016083&4294967295,T=p+(m<<9&4294967295|m>>>23),m=b+(p^g&(T^p))+_[15]+3634488961&4294967295,b=T+(m<<14&4294967295|m>>>18),m=g+(T^p&(b^T))+_[4]+3889429448&4294967295,g=b+(m<<20&4294967295|m>>>12),m=p+(b^T&(g^b))+_[9]+568446438&4294967295,p=g+(m<<5&4294967295|m>>>27),m=T+(g^b&(p^g))+_[14]+3275163606&4294967295,T=p+(m<<9&4294967295|m>>>23),m=b+(p^g&(T^p))+_[3]+4107603335&4294967295,b=T+(m<<14&4294967295|m>>>18),m=g+(T^p&(b^T))+_[8]+1163531501&4294967295,g=b+(m<<20&4294967295|m>>>12),m=p+(b^T&(g^b))+_[13]+2850285829&4294967295,p=g+(m<<5&4294967295|m>>>27),m=T+(g^b&(p^g))+_[2]+4243563512&4294967295,T=p+(m<<9&4294967295|m>>>23),m=b+(p^g&(T^p))+_[7]+1735328473&4294967295,b=T+(m<<14&4294967295|m>>>18),m=g+(T^p&(b^T))+_[12]+2368359562&4294967295,g=b+(m<<20&4294967295|m>>>12),m=p+(g^b^T)+_[5]+4294588738&4294967295,p=g+(m<<4&4294967295|m>>>28),m=T+(p^g^b)+_[8]+2272392833&4294967295,T=p+(m<<11&4294967295|m>>>21),m=b+(T^p^g)+_[11]+1839030562&4294967295,b=T+(m<<16&4294967295|m>>>16),m=g+(b^T^p)+_[14]+4259657740&4294967295,g=b+(m<<23&4294967295|m>>>9),m=p+(g^b^T)+_[1]+2763975236&4294967295,p=g+(m<<4&4294967295|m>>>28),m=T+(p^g^b)+_[4]+1272893353&4294967295,T=p+(m<<11&4294967295|m>>>21),m=b+(T^p^g)+_[7]+4139469664&4294967295,b=T+(m<<16&4294967295|m>>>16),m=g+(b^T^p)+_[10]+3200236656&4294967295,g=b+(m<<23&4294967295|m>>>9),m=p+(g^b^T)+_[13]+681279174&4294967295,p=g+(m<<4&4294967295|m>>>28),m=T+(p^g^b)+_[0]+3936430074&4294967295,T=p+(m<<11&4294967295|m>>>21),m=b+(T^p^g)+_[3]+3572445317&4294967295,b=T+(m<<16&4294967295|m>>>16),m=g+(b^T^p)+_[6]+76029189&4294967295,g=b+(m<<23&4294967295|m>>>9),m=p+(g^b^T)+_[9]+3654602809&4294967295,p=g+(m<<4&4294967295|m>>>28),m=T+(p^g^b)+_[12]+3873151461&4294967295,T=p+(m<<11&4294967295|m>>>21),m=b+(T^p^g)+_[15]+530742520&4294967295,b=T+(m<<16&4294967295|m>>>16),m=g+(b^T^p)+_[2]+3299628645&4294967295,g=b+(m<<23&4294967295|m>>>9),m=p+(b^(g|~T))+_[0]+4096336452&4294967295,p=g+(m<<6&4294967295|m>>>26),m=T+(g^(p|~b))+_[7]+1126891415&4294967295,T=p+(m<<10&4294967295|m>>>22),m=b+(p^(T|~g))+_[14]+2878612391&4294967295,b=T+(m<<15&4294967295|m>>>17),m=g+(T^(b|~p))+_[5]+4237533241&4294967295,g=b+(m<<21&4294967295|m>>>11),m=p+(b^(g|~T))+_[12]+1700485571&4294967295,p=g+(m<<6&4294967295|m>>>26),m=T+(g^(p|~b))+_[3]+2399980690&4294967295,T=p+(m<<10&4294967295|m>>>22),m=b+(p^(T|~g))+_[10]+4293915773&4294967295,b=T+(m<<15&4294967295|m>>>17),m=g+(T^(b|~p))+_[1]+2240044497&4294967295,g=b+(m<<21&4294967295|m>>>11),m=p+(b^(g|~T))+_[8]+1873313359&4294967295,p=g+(m<<6&4294967295|m>>>26),m=T+(g^(p|~b))+_[15]+4264355552&4294967295,T=p+(m<<10&4294967295|m>>>22),m=b+(p^(T|~g))+_[6]+2734768916&4294967295,b=T+(m<<15&4294967295|m>>>17),m=g+(T^(b|~p))+_[13]+1309151649&4294967295,g=b+(m<<21&4294967295|m>>>11),m=p+(b^(g|~T))+_[4]+4149444226&4294967295,p=g+(m<<6&4294967295|m>>>26),m=T+(g^(p|~b))+_[11]+3174756917&4294967295,T=p+(m<<10&4294967295|m>>>22),m=b+(p^(T|~g))+_[2]+718787259&4294967295,b=T+(m<<15&4294967295|m>>>17),m=g+(T^(b|~p))+_[9]+3951481745&4294967295,v.g[0]=v.g[0]+p&4294967295,v.g[1]=v.g[1]+(b+(m<<21&4294967295|m>>>11))&4294967295,v.g[2]=v.g[2]+b&4294967295,v.g[3]=v.g[3]+T&4294967295}r.prototype.u=function(v,p){p===void 0&&(p=v.length);for(var g=p-this.blockSize,_=this.B,b=this.h,T=0;T<p;){if(b==0)for(;T<=g;)i(this,v,T),T+=this.blockSize;if(typeof v=="string"){for(;T<p;)if(_[b++]=v.charCodeAt(T++),b==this.blockSize){i(this,_),b=0;break}}else for(;T<p;)if(_[b++]=v[T++],b==this.blockSize){i(this,_),b=0;break}}this.h=b,this.o+=p},r.prototype.v=function(){var v=Array((56>this.h?this.blockSize:2*this.blockSize)-this.h);v[0]=128;for(var p=1;p<v.length-8;++p)v[p]=0;var g=8*this.o;for(p=v.length-8;p<v.length;++p)v[p]=g&255,g/=256;for(this.u(v),v=Array(16),p=g=0;4>p;++p)for(var _=0;32>_;_+=8)v[g++]=this.g[p]>>>_&255;return v};function o(v,p){var g=l;return Object.prototype.hasOwnProperty.call(g,v)?g[v]:g[v]=p(v)}function a(v,p){this.h=p;for(var g=[],_=!0,b=v.length-1;0<=b;b--){var T=v[b]|0;_&&T==p||(g[b]=T,_=!1)}this.g=g}var l={};function h(v){return-128<=v&&128>v?o(v,function(p){return new a([p|0],0>p?-1:0)}):new a([v|0],0>v?-1:0)}function f(v){if(isNaN(v)||!isFinite(v))return w;if(0>v)return V(f(-v));for(var p=[],g=1,_=0;v>=g;_++)p[_]=v/g|0,g*=4294967296;return new a(p,0)}function y(v,p){if(v.length==0)throw Error("number format error: empty string");if(p=p||10,2>p||36<p)throw Error("radix out of range: "+p);if(v.charAt(0)=="-")return V(y(v.substring(1),p));if(0<=v.indexOf("-"))throw Error('number format error: interior "-" character');for(var g=f(Math.pow(p,8)),_=w,b=0;b<v.length;b+=8){var T=Math.min(8,v.length-b),m=parseInt(v.substring(b,b+T),p);8>T?(T=f(Math.pow(p,T)),_=_.j(T).add(f(m))):(_=_.j(g),_=_.add(f(m)))}return _}var w=h(0),E=h(1),x=h(16777216);n=a.prototype,n.m=function(){if(N(this))return-V(this).m();for(var v=0,p=1,g=0;g<this.g.length;g++){var _=this.i(g);v+=(0<=_?_:4294967296+_)*p,p*=4294967296}return v},n.toString=function(v){if(v=v||10,2>v||36<v)throw Error("radix out of range: "+v);if(C(this))return"0";if(N(this))return"-"+V(this).toString(v);for(var p=f(Math.pow(v,6)),g=this,_="";;){var b=D(g,p).g;g=B(g,b.j(p));var T=((0<g.g.length?g.g[0]:g.h)>>>0).toString(v);if(g=b,C(g))return T+_;for(;6>T.length;)T="0"+T;_=T+_}},n.i=function(v){return 0>v?0:v<this.g.length?this.g[v]:this.h};function C(v){if(v.h!=0)return!1;for(var p=0;p<v.g.length;p++)if(v.g[p]!=0)return!1;return!0}function N(v){return v.h==-1}n.l=function(v){return v=B(this,v),N(v)?-1:C(v)?0:1};function V(v){for(var p=v.g.length,g=[],_=0;_<p;_++)g[_]=~v.g[_];return new a(g,~v.h).add(E)}n.abs=function(){return N(this)?V(this):this},n.add=function(v){for(var p=Math.max(this.g.length,v.g.length),g=[],_=0,b=0;b<=p;b++){var T=_+(this.i(b)&65535)+(v.i(b)&65535),m=(T>>>16)+(this.i(b)>>>16)+(v.i(b)>>>16);_=m>>>16,T&=65535,m&=65535,g[b]=m<<16|T}return new a(g,g[g.length-1]&-2147483648?-1:0)};function B(v,p){return v.add(V(p))}n.j=function(v){if(C(this)||C(v))return w;if(N(this))return N(v)?V(this).j(V(v)):V(V(this).j(v));if(N(v))return V(this.j(V(v)));if(0>this.l(x)&&0>v.l(x))return f(this.m()*v.m());for(var p=this.g.length+v.g.length,g=[],_=0;_<2*p;_++)g[_]=0;for(_=0;_<this.g.length;_++)for(var b=0;b<v.g.length;b++){var T=this.i(_)>>>16,m=this.i(_)&65535,it=v.i(b)>>>16,St=v.i(b)&65535;g[2*_+2*b]+=m*St,k(g,2*_+2*b),g[2*_+2*b+1]+=T*St,k(g,2*_+2*b+1),g[2*_+2*b+1]+=m*it,k(g,2*_+2*b+1),g[2*_+2*b+2]+=T*it,k(g,2*_+2*b+2)}for(_=0;_<p;_++)g[_]=g[2*_+1]<<16|g[2*_];for(_=p;_<2*p;_++)g[_]=0;return new a(g,0)};function k(v,p){for(;(v[p]&65535)!=v[p];)v[p+1]+=v[p]>>>16,v[p]&=65535,p++}function O(v,p){this.g=v,this.h=p}function D(v,p){if(C(p))throw Error("division by zero");if(C(v))return new O(w,w);if(N(v))return p=D(V(v),p),new O(V(p.g),V(p.h));if(N(p))return p=D(v,V(p)),new O(V(p.g),p.h);if(30<v.g.length){if(N(v)||N(p))throw Error("slowDivide_ only works with positive integers.");for(var g=E,_=p;0>=_.l(v);)g=j(g),_=j(_);var b=F(g,1),T=F(_,1);for(_=F(_,2),g=F(g,2);!C(_);){var m=T.add(_);0>=m.l(v)&&(b=b.add(g),T=m),_=F(_,1),g=F(g,1)}return p=B(v,b.j(p)),new O(b,p)}for(b=w;0<=v.l(p);){for(g=Math.max(1,Math.floor(v.m()/p.m())),_=Math.ceil(Math.log(g)/Math.LN2),_=48>=_?1:Math.pow(2,_-48),T=f(g),m=T.j(p);N(m)||0<m.l(v);)g-=_,T=f(g),m=T.j(p);C(T)&&(T=E),b=b.add(T),v=B(v,m)}return new O(b,v)}n.A=function(v){return D(this,v).h},n.and=function(v){for(var p=Math.max(this.g.length,v.g.length),g=[],_=0;_<p;_++)g[_]=this.i(_)&v.i(_);return new a(g,this.h&v.h)},n.or=function(v){for(var p=Math.max(this.g.length,v.g.length),g=[],_=0;_<p;_++)g[_]=this.i(_)|v.i(_);return new a(g,this.h|v.h)},n.xor=function(v){for(var p=Math.max(this.g.length,v.g.length),g=[],_=0;_<p;_++)g[_]=this.i(_)^v.i(_);return new a(g,this.h^v.h)};function j(v){for(var p=v.g.length+1,g=[],_=0;_<p;_++)g[_]=v.i(_)<<1|v.i(_-1)>>>31;return new a(g,v.h)}function F(v,p){var g=p>>5;p%=32;for(var _=v.g.length-g,b=[],T=0;T<_;T++)b[T]=0<p?v.i(T+g)>>>p|v.i(T+g+1)<<32-p:v.i(T+g);return new a(b,v.h)}r.prototype.digest=r.prototype.v,r.prototype.reset=r.prototype.s,r.prototype.update=r.prototype.u,Ss=Au.Md5=r,a.prototype.add=a.prototype.add,a.prototype.multiply=a.prototype.j,a.prototype.modulo=a.prototype.A,a.prototype.compare=a.prototype.l,a.prototype.toNumber=a.prototype.m,a.prototype.toString=a.prototype.toString,a.prototype.getBits=a.prototype.i,a.fromNumber=f,a.fromString=y,Kt=Au.Integer=a}).apply(typeof Tu!="undefined"?Tu:typeof self!="undefined"?self:typeof window!="undefined"?window:{});var Ur=typeof globalThis!="undefined"?globalThis:typeof window!="undefined"?window:typeof global!="undefined"?global:typeof self!="undefined"?self:{},Ht={};var ks,op,Fe,Ps,Bn,$r,Rs,Cs,Vs;(function(){var n,t=typeof Object.defineProperties=="function"?Object.defineProperty:function(s,c,u){return s==Array.prototype||s==Object.prototype||(s[c]=u.value),s};function e(s){s=[typeof globalThis=="object"&&globalThis,s,typeof window=="object"&&window,typeof self=="object"&&self,typeof Ur=="object"&&Ur];for(var c=0;c<s.length;++c){var u=s[c];if(u&&u.Math==Math)return u}throw Error("Cannot find global object")}var r=e(this);function i(s,c){if(c)t:{var u=r;s=s.split(".");for(var d=0;d<s.length-1;d++){var I=s[d];if(!(I in u))break t;u=u[I]}s=s[s.length-1],d=u[s],c=c(d),c!=d&&c!=null&&t(u,s,{configurable:!0,writable:!0,value:c})}}function o(s,c){s instanceof String&&(s+="");var u=0,d=!1,I={next:function(){if(!d&&u<s.length){var A=u++;return{value:c(A,s[A]),done:!1}}return d=!0,{done:!0,value:void 0}}};return I[Symbol.iterator]=function(){return I},I}i("Array.prototype.values",function(s){return s||function(){return o(this,function(c,u){return u})}});var a=a||{},l=this||self;function h(s){var c=typeof s;return c=c!="object"?c:s?Array.isArray(s)?"array":c:"null",c=="array"||c=="object"&&typeof s.length=="number"}function f(s){var c=typeof s;return c=="object"&&s!=null||c=="function"}function y(s,c,u){return s.call.apply(s.bind,arguments)}function w(s,c,u){if(!s)throw Error();if(2<arguments.length){var d=Array.prototype.slice.call(arguments,2);return function(){var I=Array.prototype.slice.call(arguments);return Array.prototype.unshift.apply(I,d),s.apply(c,I)}}return function(){return s.apply(c,arguments)}}function E(s,c,u){return E=Function.prototype.bind&&Function.prototype.bind.toString().indexOf("native code")!=-1?y:w,E.apply(null,arguments)}function x(s,c){var u=Array.prototype.slice.call(arguments,1);return function(){var d=u.slice();return d.push.apply(d,arguments),s.apply(this,d)}}function C(s,c){function u(){}u.prototype=c.prototype,s.aa=c.prototype,s.prototype=new u,s.prototype.constructor=s,s.Qb=function(d,I,A){for(var P=Array(arguments.length-2),X=2;X<arguments.length;X++)P[X-2]=arguments[X];return c.prototype[I].apply(d,P)}}function N(s){let c=s.length;if(0<c){let u=Array(c);for(let d=0;d<c;d++)u[d]=s[d];return u}return[]}function V(s,c){for(let u=1;u<arguments.length;u++){let d=arguments[u];if(h(d)){let I=s.length||0,A=d.length||0;s.length=I+A;for(let P=0;P<A;P++)s[I+P]=d[P]}else s.push(d)}}class B{constructor(c,u){this.i=c,this.j=u,this.h=0,this.g=null}get(){let c;return 0<this.h?(this.h--,c=this.g,this.g=c.next,c.next=null):c=this.i(),c}}function k(s){return/^[\s\xa0]*$/.test(s)}function O(){var s=l.navigator;return s&&(s=s.userAgent)?s:""}function D(s){return D[" "](s),s}D[" "]=function(){};var j=O().indexOf("Gecko")!=-1&&!(O().toLowerCase().indexOf("webkit")!=-1&&O().indexOf("Edge")==-1)&&!(O().indexOf("Trident")!=-1||O().indexOf("MSIE")!=-1)&&O().indexOf("Edge")==-1;function F(s,c,u){for(let d in s)c.call(u,s[d],d,s)}function v(s,c){for(let u in s)c.call(void 0,s[u],u,s)}function p(s){let c={};for(let u in s)c[u]=s[u];return c}let g="constructor hasOwnProperty isPrototypeOf propertyIsEnumerable toLocaleString toString valueOf".split(" ");function _(s,c){let u,d;for(let I=1;I<arguments.length;I++){d=arguments[I];for(u in d)s[u]=d[u];for(let A=0;A<g.length;A++)u=g[A],Object.prototype.hasOwnProperty.call(d,u)&&(s[u]=d[u])}}function b(s){var c=1;s=s.split(":");let u=[];for(;0<c&&s.length;)u.push(s.shift()),c--;return s.length&&u.push(s.join(":")),u}function T(s){l.setTimeout(()=>{throw s},0)}function m(){var s=Pe;let c=null;return s.g&&(c=s.g,s.g=s.g.next,s.g||(s.h=null),c.next=null),c}class it{constructor(){this.h=this.g=null}add(c,u){let d=St.get();d.set(c,u),this.h?this.h.next=d:this.g=d,this.h=d}}var St=new B(()=>new me,s=>s.reset());class me{constructor(){this.next=this.g=this.h=null}set(c,u){this.h=c,this.g=u,this.next=null}reset(){this.next=this.g=this.h=null}}let ee,Ut=!1,Pe=new it,bt=()=>{let s=l.Promise.resolve(void 0);ee=()=>{s.then(Re)}};var Re=()=>{for(var s;s=m();){try{s.h.call(s.g)}catch(u){T(u)}var c=St;c.j(s),100>c.h&&(c.h++,s.next=c.g,c.g=s)}Ut=!1};function ne(){this.s=this.s,this.C=this.C}ne.prototype.s=!1,ne.prototype.ma=function(){this.s||(this.s=!0,this.N())},ne.prototype.N=function(){if(this.C)for(;this.C.length;)this.C.shift()()};function dt(s,c){this.type=s,this.g=this.target=c,this.defaultPrevented=!1}dt.prototype.h=function(){this.defaultPrevented=!0};var hd=function(){if(!l.addEventListener||!Object.defineProperty)return!1;var s=!1,c=Object.defineProperty({},"passive",{get:function(){s=!0}});try{let u=()=>{};l.addEventListener("test",u,c),l.removeEventListener("test",u,c)}catch{}return s}();function _n(s,c){if(dt.call(this,s?s.type:""),this.relatedTarget=this.g=this.target=null,this.button=this.screenY=this.screenX=this.clientY=this.clientX=0,this.key="",this.metaKey=this.shiftKey=this.altKey=this.ctrlKey=!1,this.state=null,this.pointerId=0,this.pointerType="",this.i=null,s){var u=this.type=s.type,d=s.changedTouches&&s.changedTouches.length?s.changedTouches[0]:null;if(this.target=s.target||s.srcElement,this.g=c,c=s.relatedTarget){if(j){t:{try{D(c.nodeName);var I=!0;break t}catch{}I=!1}I||(c=null)}}else u=="mouseover"?c=s.fromElement:u=="mouseout"&&(c=s.toElement);this.relatedTarget=c,d?(this.clientX=d.clientX!==void 0?d.clientX:d.pageX,this.clientY=d.clientY!==void 0?d.clientY:d.pageY,this.screenX=d.screenX||0,this.screenY=d.screenY||0):(this.clientX=s.clientX!==void 0?s.clientX:s.pageX,this.clientY=s.clientY!==void 0?s.clientY:s.pageY,this.screenX=s.screenX||0,this.screenY=s.screenY||0),this.button=s.button,this.key=s.key||"",this.ctrlKey=s.ctrlKey,this.altKey=s.altKey,this.shiftKey=s.shiftKey,this.metaKey=s.metaKey,this.pointerId=s.pointerId||0,this.pointerType=typeof s.pointerType=="string"?s.pointerType:dd[s.pointerType]||"",this.state=s.state,this.i=s,s.defaultPrevented&&_n.aa.h.call(this)}}C(_n,dt);var dd={2:"touch",3:"pen",4:"mouse"};_n.prototype.h=function(){_n.aa.h.call(this);var s=this.i;s.preventDefault?s.preventDefault():s.returnValue=!1};var vn="closure_listenable_"+(1e6*Math.random()|0),fd=0;function pd(s,c,u,d,I){this.listener=s,this.proxy=null,this.src=c,this.type=u,this.capture=!!d,this.ha=I,this.key=++fd,this.da=this.fa=!1}function _r(s){s.da=!0,s.listener=null,s.proxy=null,s.src=null,s.ha=null}function vr(s){this.src=s,this.g={},this.h=0}vr.prototype.add=function(s,c,u,d,I){var A=s.toString();s=this.g[A],s||(s=this.g[A]=[],this.h++);var P=Mi(s,c,d,I);return-1<P?(c=s[P],u||(c.fa=!1)):(c=new pd(c,this.src,A,!!d,I),c.fa=u,s.push(c)),c};function Fi(s,c){var u=c.type;if(u in s.g){var d=s.g[u],I=Array.prototype.indexOf.call(d,c,void 0),A;(A=0<=I)&&Array.prototype.splice.call(d,I,1),A&&(_r(c),s.g[u].length==0&&(delete s.g[u],s.h--))}}function Mi(s,c,u,d){for(var I=0;I<s.length;++I){var A=s[I];if(!A.da&&A.listener==c&&A.capture==!!u&&A.ha==d)return I}return-1}var Bi="closure_lm_"+(1e6*Math.random()|0),Ui={};function Ka(s,c,u,d,I){if(d&&d.once)return Wa(s,c,u,d,I);if(Array.isArray(c)){for(var A=0;A<c.length;A++)Ka(s,c[A],u,d,I);return null}return u=zi(u),s&&s[vn]?s.K(c,u,f(d)?!!d.capture:!!d,I):Ha(s,c,u,!1,d,I)}function Ha(s,c,u,d,I,A){if(!c)throw Error("Invalid event type");var P=f(I)?!!I.capture:!!I,X=qi(s);if(X||(s[Bi]=X=new vr(s)),u=X.add(c,u,d,P,A),u.proxy)return u;if(d=md(),u.proxy=d,d.src=s,d.listener=u,s.addEventListener)hd||(I=P),I===void 0&&(I=!1),s.addEventListener(c.toString(),d,I);else if(s.attachEvent)s.attachEvent(Ja(c.toString()),d);else if(s.addListener&&s.removeListener)s.addListener(d);else throw Error("addEventListener and attachEvent are unavailable.");return u}function md(){function s(u){return c.call(s.src,s.listener,u)}let c=gd;return s}function Wa(s,c,u,d,I){if(Array.isArray(c)){for(var A=0;A<c.length;A++)Wa(s,c[A],u,d,I);return null}return u=zi(u),s&&s[vn]?s.L(c,u,f(d)?!!d.capture:!!d,I):Ha(s,c,u,!0,d,I)}function Qa(s,c,u,d,I){if(Array.isArray(c))for(var A=0;A<c.length;A++)Qa(s,c[A],u,d,I);else d=f(d)?!!d.capture:!!d,u=zi(u),s&&s[vn]?(s=s.i,c=String(c).toString(),c in s.g&&(A=s.g[c],u=Mi(A,u,d,I),-1<u&&(_r(A[u]),Array.prototype.splice.call(A,u,1),A.length==0&&(delete s.g[c],s.h--)))):s&&(s=qi(s))&&(c=s.g[c.toString()],s=-1,c&&(s=Mi(c,u,d,I)),(u=-1<s?c[s]:null)&&$i(u))}function $i(s){if(typeof s!="number"&&s&&!s.da){var c=s.src;if(c&&c[vn])Fi(c.i,s);else{var u=s.type,d=s.proxy;c.removeEventListener?c.removeEventListener(u,d,s.capture):c.detachEvent?c.detachEvent(Ja(u),d):c.addListener&&c.removeListener&&c.removeListener(d),(u=qi(c))?(Fi(u,s),u.h==0&&(u.src=null,c[Bi]=null)):_r(s)}}}function Ja(s){return s in Ui?Ui[s]:Ui[s]="on"+s}function gd(s,c){if(s.da)s=!0;else{c=new _n(c,this);var u=s.listener,d=s.ha||s.src;s.fa&&$i(s),s=u.call(d,c)}return s}function qi(s){return s=s[Bi],s instanceof vr?s:null}var ji="__closure_events_fn_"+(1e9*Math.random()>>>0);function zi(s){return typeof s=="function"?s:(s[ji]||(s[ji]=function(c){return s.handleEvent(c)}),s[ji])}function ft(){ne.call(this),this.i=new vr(this),this.M=this,this.F=null}C(ft,ne),ft.prototype[vn]=!0,ft.prototype.removeEventListener=function(s,c,u,d){Qa(this,s,c,u,d)};function _t(s,c){var u,d=s.F;if(d)for(u=[];d;d=d.F)u.push(d);if(s=s.M,d=c.type||c,typeof c=="string")c=new dt(c,s);else if(c instanceof dt)c.target=c.target||s;else{var I=c;c=new dt(d,s),_(c,I)}if(I=!0,u)for(var A=u.length-1;0<=A;A--){var P=c.g=u[A];I=wr(P,d,!0,c)&&I}if(P=c.g=s,I=wr(P,d,!0,c)&&I,I=wr(P,d,!1,c)&&I,u)for(A=0;A<u.length;A++)P=c.g=u[A],I=wr(P,d,!1,c)&&I}ft.prototype.N=function(){if(ft.aa.N.call(this),this.i){var s=this.i,c;for(c in s.g){for(var u=s.g[c],d=0;d<u.length;d++)_r(u[d]);delete s.g[c],s.h--}}this.F=null},ft.prototype.K=function(s,c,u,d){return this.i.add(String(s),c,!1,u,d)},ft.prototype.L=function(s,c,u,d){return this.i.add(String(s),c,!0,u,d)};function wr(s,c,u,d){if(c=s.i.g[String(c)],!c)return!0;c=c.concat();for(var I=!0,A=0;A<c.length;++A){var P=c[A];if(P&&!P.da&&P.capture==u){var X=P.listener,ht=P.ha||P.src;P.fa&&Fi(s.i,P),I=X.call(ht,d)!==!1&&I}}return I&&!d.defaultPrevented}function Xa(s,c,u){if(typeof s=="function")u&&(s=E(s,u));else if(s&&typeof s.handleEvent=="function")s=E(s.handleEvent,s);else throw Error("Invalid listener argument");return 2147483647<Number(c)?-1:l.setTimeout(s,c||0)}function Ya(s){s.g=Xa(()=>{s.g=null,s.i&&(s.i=!1,Ya(s))},s.l);let c=s.h;s.h=null,s.m.apply(null,c)}class yd extends ne{constructor(c,u){super(),this.m=c,this.l=u,this.h=null,this.i=!1,this.g=null}j(c){this.h=arguments,this.g?this.i=!0:Ya(this)}N(){super.N(),this.g&&(l.clearTimeout(this.g),this.g=null,this.i=!1,this.h=null)}}function wn(s){ne.call(this),this.h=s,this.g={}}C(wn,ne);var Za=[];function tc(s){F(s.g,function(c,u){this.g.hasOwnProperty(u)&&$i(c)},s),s.g={}}wn.prototype.N=function(){wn.aa.N.call(this),tc(this)},wn.prototype.handleEvent=function(){throw Error("EventHandler.handleEvent not implemented")};var Gi=l.JSON.stringify,_d=l.JSON.parse,vd=class{stringify(s){return l.JSON.stringify(s,void 0)}parse(s){return l.JSON.parse(s,void 0)}};function Ki(){}Ki.prototype.h=null;function ec(s){return s.h||(s.h=s.i())}function nc(){}var bn={OPEN:"a",kb:"b",Ja:"c",wb:"d"};function Hi(){dt.call(this,"d")}C(Hi,dt);function Wi(){dt.call(this,"c")}C(Wi,dt);var ge={},rc=null;function br(){return rc=rc||new ft}ge.La="serverreachability";function ic(s){dt.call(this,ge.La,s)}C(ic,dt);function En(s){let c=br();_t(c,new ic(c))}ge.STAT_EVENT="statevent";function sc(s,c){dt.call(this,ge.STAT_EVENT,s),this.stat=c}C(sc,dt);function vt(s){let c=br();_t(c,new sc(c,s))}ge.Ma="timingevent";function oc(s,c){dt.call(this,ge.Ma,s),this.size=c}C(oc,dt);function In(s,c){if(typeof s!="function")throw Error("Fn must not be null and must be a function");return l.setTimeout(function(){s()},c)}function Tn(){this.g=!0}Tn.prototype.xa=function(){this.g=!1};function wd(s,c,u,d,I,A){s.info(function(){if(s.g)if(A)for(var P="",X=A.split("&"),ht=0;ht<X.length;ht++){var Q=X[ht].split("=");if(1<Q.length){var pt=Q[0];Q=Q[1];var mt=pt.split("_");P=2<=mt.length&&mt[1]=="type"?P+(pt+"="+Q+"&"):P+(pt+"=redacted&")}}else P=null;else P=A;return"XMLHTTP REQ ("+d+") [attempt "+I+"]: "+c+"\n"+u+"\n"+P})}function bd(s,c,u,d,I,A,P){s.info(function(){return"XMLHTTP RESP ("+d+") [ attempt "+I+"]: "+c+"\n"+u+"\n"+A+" "+P})}function Ce(s,c,u,d){s.info(function(){return"XMLHTTP TEXT ("+c+"): "+Id(s,u)+(d?" "+d:"")})}function Ed(s,c){s.info(function(){return"TIMEOUT: "+c})}Tn.prototype.info=function(){};function Id(s,c){if(!s.g)return c;if(!c)return null;try{var u=JSON.parse(c);if(u){for(s=0;s<u.length;s++)if(Array.isArray(u[s])){var d=u[s];if(!(2>d.length)){var I=d[1];if(Array.isArray(I)&&!(1>I.length)){var A=I[0];if(A!="noop"&&A!="stop"&&A!="close")for(var P=1;P<I.length;P++)I[P]=""}}}}return Gi(u)}catch{return c}}var Er={NO_ERROR:0,gb:1,tb:2,sb:3,nb:4,rb:5,ub:6,Ia:7,TIMEOUT:8,xb:9},ac={lb:"complete",Hb:"success",Ja:"error",Ia:"abort",zb:"ready",Ab:"readystatechange",TIMEOUT:"timeout",vb:"incrementaldata",yb:"progress",ob:"downloadprogress",Pb:"uploadprogress"},Qi;function Ir(){}C(Ir,Ki),Ir.prototype.g=function(){return new XMLHttpRequest},Ir.prototype.i=function(){return{}},Qi=new Ir;function re(s,c,u,d){this.j=s,this.i=c,this.l=u,this.R=d||1,this.U=new wn(this),this.I=45e3,this.H=null,this.o=!1,this.m=this.A=this.v=this.L=this.F=this.S=this.B=null,this.D=[],this.g=null,this.C=0,this.s=this.u=null,this.X=-1,this.J=!1,this.O=0,this.M=null,this.W=this.K=this.T=this.P=!1,this.h=new cc}function cc(){this.i=null,this.g="",this.h=!1}var uc={},Ji={};function Xi(s,c,u){s.L=1,s.v=Sr($t(c)),s.m=u,s.P=!0,lc(s,null)}function lc(s,c){s.F=Date.now(),Tr(s),s.A=$t(s.v);var u=s.A,d=s.R;Array.isArray(d)||(d=[String(d)]),Tc(u.i,"t",d),s.C=0,u=s.j.J,s.h=new cc,s.g=qc(s.j,u?c:null,!s.m),0<s.O&&(s.M=new yd(E(s.Y,s,s.g),s.O)),c=s.U,u=s.g,d=s.ca;var I="readystatechange";Array.isArray(I)||(I&&(Za[0]=I.toString()),I=Za);for(var A=0;A<I.length;A++){var P=Ka(u,I[A],d||c.handleEvent,!1,c.h||c);if(!P)break;c.g[P.key]=P}c=s.H?p(s.H):{},s.m?(s.u||(s.u="POST"),c["Content-Type"]="application/x-www-form-urlencoded",s.g.ea(s.A,s.u,s.m,c)):(s.u="GET",s.g.ea(s.A,s.u,null,c)),En(),wd(s.i,s.u,s.A,s.l,s.R,s.m)}re.prototype.ca=function(s){s=s.target;let c=this.M;c&&qt(s)==3?c.j():this.Y(s)},re.prototype.Y=function(s){try{if(s==this.g)t:{let mt=qt(this.g);var c=this.g.Ba();let Ne=this.g.Z();if(!(3>mt)&&(mt!=3||this.g&&(this.h.h||this.g.oa()||Cc(this.g)))){this.J||mt!=4||c==7||(c==8||0>=Ne?En(3):En(2)),Yi(this);var u=this.g.Z();this.X=u;e:if(hc(this)){var d=Cc(this.g);s="";var I=d.length,A=qt(this.g)==4;if(!this.h.i){if(typeof TextDecoder=="undefined"){ye(this),An(this);var P="";break e}this.h.i=new l.TextDecoder}for(c=0;c<I;c++)this.h.h=!0,s+=this.h.i.decode(d[c],{stream:!(A&&c==I-1)});d.length=0,this.h.g+=s,this.C=0,P=this.h.g}else P=this.g.oa();if(this.o=u==200,bd(this.i,this.u,this.A,this.l,this.R,mt,u),this.o){if(this.T&&!this.K){e:{if(this.g){var X,ht=this.g;if((X=ht.g?ht.g.getResponseHeader("X-HTTP-Initial-Response"):null)&&!k(X)){var Q=X;break e}}Q=null}if(u=Q)Ce(this.i,this.l,u,"Initial handshake response via X-HTTP-Initial-Response"),this.K=!0,Zi(this,u);else{this.o=!1,this.s=3,vt(12),ye(this),An(this);break t}}if(this.P){u=!0;let Rt;for(;!this.J&&this.C<P.length;)if(Rt=Td(this,P),Rt==Ji){mt==4&&(this.s=4,vt(14),u=!1),Ce(this.i,this.l,null,"[Incomplete Response]");break}else if(Rt==uc){this.s=4,vt(15),Ce(this.i,this.l,P,"[Invalid Chunk]"),u=!1;break}else Ce(this.i,this.l,Rt,null),Zi(this,Rt);if(hc(this)&&this.C!=0&&(this.h.g=this.h.g.slice(this.C),this.C=0),mt!=4||P.length!=0||this.h.h||(this.s=1,vt(16),u=!1),this.o=this.o&&u,!u)Ce(this.i,this.l,P,"[Invalid Chunked Response]"),ye(this),An(this);else if(0<P.length&&!this.W){this.W=!0;var pt=this.j;pt.g==this&&pt.ba&&!pt.M&&(pt.j.info("Great, no buffering proxy detected. Bytes received: "+P.length),ss(pt),pt.M=!0,vt(11))}}else Ce(this.i,this.l,P,null),Zi(this,P);mt==4&&ye(this),this.o&&!this.J&&(mt==4?Mc(this.j,this):(this.o=!1,Tr(this)))}else $d(this.g),u==400&&0<P.indexOf("Unknown SID")?(this.s=3,vt(12)):(this.s=0,vt(13)),ye(this),An(this)}}}catch{}finally{}};function hc(s){return s.g?s.u=="GET"&&s.L!=2&&s.j.Ca:!1}function Td(s,c){var u=s.C,d=c.indexOf("\n",u);return d==-1?Ji:(u=Number(c.substring(u,d)),isNaN(u)?uc:(d+=1,d+u>c.length?Ji:(c=c.slice(d,d+u),s.C=d+u,c)))}re.prototype.cancel=function(){this.J=!0,ye(this)};function Tr(s){s.S=Date.now()+s.I,dc(s,s.I)}function dc(s,c){if(s.B!=null)throw Error("WatchDog timer not null");s.B=In(E(s.ba,s),c)}function Yi(s){s.B&&(l.clearTimeout(s.B),s.B=null)}re.prototype.ba=function(){this.B=null;let s=Date.now();0<=s-this.S?(Ed(this.i,this.A),this.L!=2&&(En(),vt(17)),ye(this),this.s=2,An(this)):dc(this,this.S-s)};function An(s){s.j.G==0||s.J||Mc(s.j,s)}function ye(s){Yi(s);var c=s.M;c&&typeof c.ma=="function"&&c.ma(),s.M=null,tc(s.U),s.g&&(c=s.g,s.g=null,c.abort(),c.ma())}function Zi(s,c){try{var u=s.j;if(u.G!=0&&(u.g==s||ts(u.h,s))){if(!s.K&&ts(u.h,s)&&u.G==3){try{var d=u.Da.g.parse(c)}catch{d=null}if(Array.isArray(d)&&d.length==3){var I=d;if(I[0]==0){t:if(!u.u){if(u.g)if(u.g.F+3e3<s.F)Vr(u),Rr(u);else break t;is(u),vt(18)}}else u.za=I[1],0<u.za-u.T&&37500>I[2]&&u.F&&u.v==0&&!u.C&&(u.C=In(E(u.Za,u),6e3));if(1>=mc(u.h)&&u.ca){try{u.ca()}catch{}u.ca=void 0}}else ve(u,11)}else if((s.K||u.g==s)&&Vr(u),!k(c))for(I=u.Da.g.parse(c),c=0;c<I.length;c++){let Q=I[c];if(u.T=Q[0],Q=Q[1],u.G==2)if(Q[0]=="c"){u.K=Q[1],u.ia=Q[2];let pt=Q[3];pt!=null&&(u.la=pt,u.j.info("VER="+u.la));let mt=Q[4];mt!=null&&(u.Aa=mt,u.j.info("SVER="+u.Aa));let Ne=Q[5];Ne!=null&&typeof Ne=="number"&&0<Ne&&(d=1.5*Ne,u.L=d,u.j.info("backChannelRequestTimeoutMs_="+d)),d=u;let Rt=s.g;if(Rt){let Nr=Rt.g?Rt.g.getResponseHeader("X-Client-Wire-Protocol"):null;if(Nr){var A=d.h;A.g||Nr.indexOf("spdy")==-1&&Nr.indexOf("quic")==-1&&Nr.indexOf("h2")==-1||(A.j=A.l,A.g=new Set,A.h&&(es(A,A.h),A.h=null))}if(d.D){let os=Rt.g?Rt.g.getResponseHeader("X-HTTP-Session-Id"):null;os&&(d.ya=os,Y(d.I,d.D,os))}}u.G=3,u.l&&u.l.ua(),u.ba&&(u.R=Date.now()-s.F,u.j.info("Handshake RTT: "+u.R+"ms")),d=u;var P=s;if(d.qa=$c(d,d.J?d.ia:null,d.W),P.K){gc(d.h,P);var X=P,ht=d.L;ht&&(X.I=ht),X.B&&(Yi(X),Tr(X)),d.g=P}else Lc(d);0<u.i.length&&Cr(u)}else Q[0]!="stop"&&Q[0]!="close"||ve(u,7);else u.G==3&&(Q[0]=="stop"||Q[0]=="close"?Q[0]=="stop"?ve(u,7):rs(u):Q[0]!="noop"&&u.l&&u.l.ta(Q),u.v=0)}}En(4)}catch{}}var Ad=class{constructor(s,c){this.g=s,this.map=c}};function fc(s){this.l=s||10,l.PerformanceNavigationTiming?(s=l.performance.getEntriesByType("navigation"),s=0<s.length&&(s[0].nextHopProtocol=="hq"||s[0].nextHopProtocol=="h2")):s=!!(l.chrome&&l.chrome.loadTimes&&l.chrome.loadTimes()&&l.chrome.loadTimes().wasFetchedViaSpdy),this.j=s?this.l:1,this.g=null,1<this.j&&(this.g=new Set),this.h=null,this.i=[]}function pc(s){return s.h?!0:s.g?s.g.size>=s.j:!1}function mc(s){return s.h?1:s.g?s.g.size:0}function ts(s,c){return s.h?s.h==c:s.g?s.g.has(c):!1}function es(s,c){s.g?s.g.add(c):s.h=c}function gc(s,c){s.h&&s.h==c?s.h=null:s.g&&s.g.has(c)&&s.g.delete(c)}fc.prototype.cancel=function(){if(this.i=yc(this),this.h)this.h.cancel(),this.h=null;else if(this.g&&this.g.size!==0){for(let s of this.g.values())s.cancel();this.g.clear()}};function yc(s){if(s.h!=null)return s.i.concat(s.h.D);if(s.g!=null&&s.g.size!==0){let c=s.i;for(let u of s.g.values())c=c.concat(u.D);return c}return N(s.i)}function xd(s){if(s.V&&typeof s.V=="function")return s.V();if(typeof Map!="undefined"&&s instanceof Map||typeof Set!="undefined"&&s instanceof Set)return Array.from(s.values());if(typeof s=="string")return s.split("");if(h(s)){for(var c=[],u=s.length,d=0;d<u;d++)c.push(s[d]);return c}c=[],u=0;for(d in s)c[u++]=s[d];return c}function Sd(s){if(s.na&&typeof s.na=="function")return s.na();if(!s.V||typeof s.V!="function"){if(typeof Map!="undefined"&&s instanceof Map)return Array.from(s.keys());if(!(typeof Set!="undefined"&&s instanceof Set)){if(h(s)||typeof s=="string"){var c=[];s=s.length;for(var u=0;u<s;u++)c.push(u);return c}c=[],u=0;for(let d in s)c[u++]=d;return c}}}function _c(s,c){if(s.forEach&&typeof s.forEach=="function")s.forEach(c,void 0);else if(h(s)||typeof s=="string")Array.prototype.forEach.call(s,c,void 0);else for(var u=Sd(s),d=xd(s),I=d.length,A=0;A<I;A++)c.call(void 0,d[A],u&&u[A],s)}var vc=RegExp("^(?:([^:/?#.]+):)?(?://(?:([^\\\\/?#]*)@)?([^\\\\/?#]*?)(?::([0-9]+))?(?=[\\\\/?#]|$))?([^?#]+)?(?:\\?([^#]*))?(?:#([\\s\\S]*))?$");function kd(s,c){if(s){s=s.split("&");for(var u=0;u<s.length;u++){var d=s[u].indexOf("="),I=null;if(0<=d){var A=s[u].substring(0,d);I=s[u].substring(d+1)}else A=s[u];c(A,I?decodeURIComponent(I.replace(/\+/g," ")):"")}}}function _e(s){if(this.g=this.o=this.j="",this.s=null,this.m=this.l="",this.h=!1,s instanceof _e){this.h=s.h,Ar(this,s.j),this.o=s.o,this.g=s.g,xr(this,s.s),this.l=s.l;var c=s.i,u=new kn;u.i=c.i,c.g&&(u.g=new Map(c.g),u.h=c.h),wc(this,u),this.m=s.m}else s&&(c=String(s).match(vc))?(this.h=!1,Ar(this,c[1]||"",!0),this.o=xn(c[2]||""),this.g=xn(c[3]||"",!0),xr(this,c[4]),this.l=xn(c[5]||"",!0),wc(this,c[6]||"",!0),this.m=xn(c[7]||"")):(this.h=!1,this.i=new kn(null,this.h))}_e.prototype.toString=function(){var s=[],c=this.j;c&&s.push(Sn(c,bc,!0),":");var u=this.g;return(u||c=="file")&&(s.push("//"),(c=this.o)&&s.push(Sn(c,bc,!0),"@"),s.push(encodeURIComponent(String(u)).replace(/%25([0-9a-fA-F]{2})/g,"%$1")),u=this.s,u!=null&&s.push(":",String(u))),(u=this.l)&&(this.g&&u.charAt(0)!="/"&&s.push("/"),s.push(Sn(u,u.charAt(0)=="/"?Cd:Rd,!0))),(u=this.i.toString())&&s.push("?",u),(u=this.m)&&s.push("#",Sn(u,Dd)),s.join("")};function $t(s){return new _e(s)}function Ar(s,c,u){s.j=u?xn(c,!0):c,s.j&&(s.j=s.j.replace(/:$/,""))}function xr(s,c){if(c){if(c=Number(c),isNaN(c)||0>c)throw Error("Bad port number "+c);s.s=c}else s.s=null}function wc(s,c,u){c instanceof kn?(s.i=c,Nd(s.i,s.h)):(u||(c=Sn(c,Vd)),s.i=new kn(c,s.h))}function Y(s,c,u){s.i.set(c,u)}function Sr(s){return Y(s,"zx",Math.floor(2147483648*Math.random()).toString(36)+Math.abs(Math.floor(2147483648*Math.random())^Date.now()).toString(36)),s}function xn(s,c){return s?c?decodeURI(s.replace(/%25/g,"%2525")):decodeURIComponent(s):""}function Sn(s,c,u){return typeof s=="string"?(s=encodeURI(s).replace(c,Pd),u&&(s=s.replace(/%25([0-9a-fA-F]{2})/g,"%$1")),s):null}function Pd(s){return s=s.charCodeAt(0),"%"+(s>>4&15).toString(16)+(s&15).toString(16)}var bc=/[#\/\?@]/g,Rd=/[#\?:]/g,Cd=/[#\?]/g,Vd=/[#\?@]/g,Dd=/#/g;function kn(s,c){this.h=this.g=null,this.i=s||null,this.j=!!c}function ie(s){s.g||(s.g=new Map,s.h=0,s.i&&kd(s.i,function(c,u){s.add(decodeURIComponent(c.replace(/\+/g," ")),u)}))}n=kn.prototype,n.add=function(s,c){ie(this),this.i=null,s=Ve(this,s);var u=this.g.get(s);return u||this.g.set(s,u=[]),u.push(c),this.h+=1,this};function Ec(s,c){ie(s),c=Ve(s,c),s.g.has(c)&&(s.i=null,s.h-=s.g.get(c).length,s.g.delete(c))}function Ic(s,c){return ie(s),c=Ve(s,c),s.g.has(c)}n.forEach=function(s,c){ie(this),this.g.forEach(function(u,d){u.forEach(function(I){s.call(c,I,d,this)},this)},this)},n.na=function(){ie(this);let s=Array.from(this.g.values()),c=Array.from(this.g.keys()),u=[];for(let d=0;d<c.length;d++){let I=s[d];for(let A=0;A<I.length;A++)u.push(c[d])}return u},n.V=function(s){ie(this);let c=[];if(typeof s=="string")Ic(this,s)&&(c=c.concat(this.g.get(Ve(this,s))));else{s=Array.from(this.g.values());for(let u=0;u<s.length;u++)c=c.concat(s[u])}return c},n.set=function(s,c){return ie(this),this.i=null,s=Ve(this,s),Ic(this,s)&&(this.h-=this.g.get(s).length),this.g.set(s,[c]),this.h+=1,this},n.get=function(s,c){return s?(s=this.V(s),0<s.length?String(s[0]):c):c};function Tc(s,c,u){Ec(s,c),0<u.length&&(s.i=null,s.g.set(Ve(s,c),N(u)),s.h+=u.length)}n.toString=function(){if(this.i)return this.i;if(!this.g)return"";let s=[],c=Array.from(this.g.keys());for(var u=0;u<c.length;u++){var d=c[u];let A=encodeURIComponent(String(d)),P=this.V(d);for(d=0;d<P.length;d++){var I=A;P[d]!==""&&(I+="="+encodeURIComponent(String(P[d]))),s.push(I)}}return this.i=s.join("&")};function Ve(s,c){return c=String(c),s.j&&(c=c.toLowerCase()),c}function Nd(s,c){c&&!s.j&&(ie(s),s.i=null,s.g.forEach(function(u,d){var I=d.toLowerCase();d!=I&&(Ec(this,d),Tc(this,I,u))},s)),s.j=c}function Od(s,c){let u=new Tn;if(l.Image){let d=new Image;d.onload=x(se,u,"TestLoadImage: loaded",!0,c,d),d.onerror=x(se,u,"TestLoadImage: error",!1,c,d),d.onabort=x(se,u,"TestLoadImage: abort",!1,c,d),d.ontimeout=x(se,u,"TestLoadImage: timeout",!1,c,d),l.setTimeout(function(){d.ontimeout&&d.ontimeout()},1e4),d.src=s}else c(!1)}function Ld(s,c){let u=new Tn,d=new AbortController,I=setTimeout(()=>{d.abort(),se(u,"TestPingServer: timeout",!1,c)},1e4);fetch(s,{signal:d.signal}).then(A=>{clearTimeout(I),A.ok?se(u,"TestPingServer: ok",!0,c):se(u,"TestPingServer: server error",!1,c)}).catch(()=>{clearTimeout(I),se(u,"TestPingServer: error",!1,c)})}function se(s,c,u,d,I){try{I&&(I.onload=null,I.onerror=null,I.onabort=null,I.ontimeout=null),d(u)}catch{}}function Fd(){this.g=new vd}function Md(s,c,u){let d=u||"";try{_c(s,function(I,A){let P=I;f(I)&&(P=Gi(I)),c.push(d+A+"="+encodeURIComponent(P))})}catch(I){throw c.push(d+"type="+encodeURIComponent("_badmap")),I}}function Pn(s){this.l=s.Ub||null,this.j=s.eb||!1}C(Pn,Ki),Pn.prototype.g=function(){return new kr(this.l,this.j)},Pn.prototype.i=function(s){return function(){return s}}({});function kr(s,c){ft.call(this),this.D=s,this.o=c,this.m=void 0,this.status=this.readyState=0,this.responseType=this.responseText=this.response=this.statusText="",this.onreadystatechange=null,this.u=new Headers,this.h=null,this.B="GET",this.A="",this.g=!1,this.v=this.j=this.l=null}C(kr,ft),n=kr.prototype,n.open=function(s,c){if(this.readyState!=0)throw this.abort(),Error("Error reopening a connection");this.B=s,this.A=c,this.readyState=1,Cn(this)},n.send=function(s){if(this.readyState!=1)throw this.abort(),Error("need to call open() first. ");this.g=!0;let c={headers:this.u,method:this.B,credentials:this.m,cache:void 0};s&&(c.body=s),(this.D||l).fetch(new Request(this.A,c)).then(this.Sa.bind(this),this.ga.bind(this))},n.abort=function(){this.response=this.responseText="",this.u=new Headers,this.status=0,this.j&&this.j.cancel("Request was aborted.").catch(()=>{}),1<=this.readyState&&this.g&&this.readyState!=4&&(this.g=!1,Rn(this)),this.readyState=0},n.Sa=function(s){if(this.g&&(this.l=s,this.h||(this.status=this.l.status,this.statusText=this.l.statusText,this.h=s.headers,this.readyState=2,Cn(this)),this.g&&(this.readyState=3,Cn(this),this.g)))if(this.responseType==="arraybuffer")s.arrayBuffer().then(this.Qa.bind(this),this.ga.bind(this));else if(typeof l.ReadableStream!="undefined"&&"body"in s){if(this.j=s.body.getReader(),this.o){if(this.responseType)throw Error('responseType must be empty for "streamBinaryChunks" mode responses.');this.response=[]}else this.response=this.responseText="",this.v=new TextDecoder;Ac(this)}else s.text().then(this.Ra.bind(this),this.ga.bind(this))};function Ac(s){s.j.read().then(s.Pa.bind(s)).catch(s.ga.bind(s))}n.Pa=function(s){if(this.g){if(this.o&&s.value)this.response.push(s.value);else if(!this.o){var c=s.value?s.value:new Uint8Array(0);(c=this.v.decode(c,{stream:!s.done}))&&(this.response=this.responseText+=c)}s.done?Rn(this):Cn(this),this.readyState==3&&Ac(this)}},n.Ra=function(s){this.g&&(this.response=this.responseText=s,Rn(this))},n.Qa=function(s){this.g&&(this.response=s,Rn(this))},n.ga=function(){this.g&&Rn(this)};function Rn(s){s.readyState=4,s.l=null,s.j=null,s.v=null,Cn(s)}n.setRequestHeader=function(s,c){this.u.append(s,c)},n.getResponseHeader=function(s){return this.h&&this.h.get(s.toLowerCase())||""},n.getAllResponseHeaders=function(){if(!this.h)return"";let s=[],c=this.h.entries();for(var u=c.next();!u.done;)u=u.value,s.push(u[0]+": "+u[1]),u=c.next();return s.join("\r\n")};function Cn(s){s.onreadystatechange&&s.onreadystatechange.call(s)}Object.defineProperty(kr.prototype,"withCredentials",{get:function(){return this.m==="include"},set:function(s){this.m=s?"include":"same-origin"}});function xc(s){let c="";return F(s,function(u,d){c+=d,c+=":",c+=u,c+="\r\n"}),c}function ns(s,c,u){t:{for(d in u){var d=!1;break t}d=!0}d||(u=xc(u),typeof s=="string"?u!=null&&encodeURIComponent(String(u)):Y(s,c,u))}function et(s){ft.call(this),this.headers=new Map,this.o=s||null,this.h=!1,this.v=this.g=null,this.D="",this.m=0,this.l="",this.j=this.B=this.u=this.A=!1,this.I=null,this.H="",this.J=!1}C(et,ft);var Bd=/^https?$/i,Ud=["POST","PUT"];n=et.prototype,n.Ha=function(s){this.J=s},n.ea=function(s,c,u,d){if(this.g)throw Error("[goog.net.XhrIo] Object is active with another request="+this.D+"; newUri="+s);c=c?c.toUpperCase():"GET",this.D=s,this.l="",this.m=0,this.A=!1,this.h=!0,this.g=this.o?this.o.g():Qi.g(),this.v=this.o?ec(this.o):ec(Qi),this.g.onreadystatechange=E(this.Ea,this);try{this.B=!0,this.g.open(c,String(s),!0),this.B=!1}catch(A){Sc(this,A);return}if(s=u||"",u=new Map(this.headers),d)if(Object.getPrototypeOf(d)===Object.prototype)for(var I in d)u.set(I,d[I]);else if(typeof d.keys=="function"&&typeof d.get=="function")for(let A of d.keys())u.set(A,d.get(A));else throw Error("Unknown input type for opt_headers: "+String(d));d=Array.from(u.keys()).find(A=>A.toLowerCase()=="content-type"),I=l.FormData&&s instanceof l.FormData,!(0<=Array.prototype.indexOf.call(Ud,c,void 0))||d||I||u.set("Content-Type","application/x-www-form-urlencoded;charset=utf-8");for(let[A,P]of u)this.g.setRequestHeader(A,P);this.H&&(this.g.responseType=this.H),"withCredentials"in this.g&&this.g.withCredentials!==this.J&&(this.g.withCredentials=this.J);try{Rc(this),this.u=!0,this.g.send(s),this.u=!1}catch(A){Sc(this,A)}};function Sc(s,c){s.h=!1,s.g&&(s.j=!0,s.g.abort(),s.j=!1),s.l=c,s.m=5,kc(s),Pr(s)}function kc(s){s.A||(s.A=!0,_t(s,"complete"),_t(s,"error"))}n.abort=function(s){this.g&&this.h&&(this.h=!1,this.j=!0,this.g.abort(),this.j=!1,this.m=s||7,_t(this,"complete"),_t(this,"abort"),Pr(this))},n.N=function(){this.g&&(this.h&&(this.h=!1,this.j=!0,this.g.abort(),this.j=!1),Pr(this,!0)),et.aa.N.call(this)},n.Ea=function(){this.s||(this.B||this.u||this.j?Pc(this):this.bb())},n.bb=function(){Pc(this)};function Pc(s){if(s.h&&typeof a!="undefined"&&(!s.v[1]||qt(s)!=4||s.Z()!=2)){if(s.u&&qt(s)==4)Xa(s.Ea,0,s);else if(_t(s,"readystatechange"),qt(s)==4){s.h=!1;try{let P=s.Z();t:switch(P){case 200:case 201:case 202:case 204:case 206:case 304:case 1223:var c=!0;break t;default:c=!1}var u;if(!(u=c)){var d;if(d=P===0){var I=String(s.D).match(vc)[1]||null;!I&&l.self&&l.self.location&&(I=l.self.location.protocol.slice(0,-1)),d=!Bd.test(I?I.toLowerCase():"")}u=d}if(u)_t(s,"complete"),_t(s,"success");else{s.m=6;try{var A=2<qt(s)?s.g.statusText:""}catch{A=""}s.l=A+" ["+s.Z()+"]",kc(s)}}finally{Pr(s)}}}}function Pr(s,c){if(s.g){Rc(s);let u=s.g,d=s.v[0]?()=>{}:null;s.g=null,s.v=null,c||_t(s,"ready");try{u.onreadystatechange=d}catch{}}}function Rc(s){s.I&&(l.clearTimeout(s.I),s.I=null)}n.isActive=function(){return!!this.g};function qt(s){return s.g?s.g.readyState:0}n.Z=function(){try{return 2<qt(this)?this.g.status:-1}catch{return-1}},n.oa=function(){try{return this.g?this.g.responseText:""}catch{return""}},n.Oa=function(s){if(this.g){var c=this.g.responseText;return s&&c.indexOf(s)==0&&(c=c.substring(s.length)),_d(c)}};function Cc(s){try{if(!s.g)return null;if("response"in s.g)return s.g.response;switch(s.H){case"":case"text":return s.g.responseText;case"arraybuffer":if("mozResponseArrayBuffer"in s.g)return s.g.mozResponseArrayBuffer}return null}catch{return null}}function $d(s){let c={};s=(s.g&&2<=qt(s)&&s.g.getAllResponseHeaders()||"").split("\r\n");for(let d=0;d<s.length;d++){if(k(s[d]))continue;var u=b(s[d]);let I=u[0];if(u=u[1],typeof u!="string")continue;u=u.trim();let A=c[I]||[];c[I]=A,A.push(u)}v(c,function(d){return d.join(", ")})}n.Ba=function(){return this.m},n.Ka=function(){return typeof this.l=="string"?this.l:String(this.l)};function Vn(s,c,u){return u&&u.internalChannelParams&&u.internalChannelParams[s]||c}function Vc(s){this.Aa=0,this.i=[],this.j=new Tn,this.ia=this.qa=this.I=this.W=this.g=this.ya=this.D=this.H=this.m=this.S=this.o=null,this.Ya=this.U=0,this.Va=Vn("failFast",!1,s),this.F=this.C=this.u=this.s=this.l=null,this.X=!0,this.za=this.T=-1,this.Y=this.v=this.B=0,this.Ta=Vn("baseRetryDelayMs",5e3,s),this.cb=Vn("retryDelaySeedMs",1e4,s),this.Wa=Vn("forwardChannelMaxRetries",2,s),this.wa=Vn("forwardChannelRequestTimeoutMs",2e4,s),this.pa=s&&s.xmlHttpFactory||void 0,this.Xa=s&&s.Tb||void 0,this.Ca=s&&s.useFetchStreams||!1,this.L=void 0,this.J=s&&s.supportsCrossDomainXhr||!1,this.K="",this.h=new fc(s&&s.concurrentRequestLimit),this.Da=new Fd,this.P=s&&s.fastHandshake||!1,this.O=s&&s.encodeInitMessageHeaders||!1,this.P&&this.O&&(this.O=!1),this.Ua=s&&s.Rb||!1,s&&s.xa&&this.j.xa(),s&&s.forceLongPolling&&(this.X=!1),this.ba=!this.P&&this.X&&s&&s.detectBufferingProxy||!1,this.ja=void 0,s&&s.longPollingTimeout&&0<s.longPollingTimeout&&(this.ja=s.longPollingTimeout),this.ca=void 0,this.R=0,this.M=!1,this.ka=this.A=null}n=Vc.prototype,n.la=8,n.G=1,n.connect=function(s,c,u,d){vt(0),this.W=s,this.H=c||{},u&&d!==void 0&&(this.H.OSID=u,this.H.OAID=d),this.F=this.X,this.I=$c(this,null,this.W),Cr(this)};function rs(s){if(Dc(s),s.G==3){var c=s.U++,u=$t(s.I);if(Y(u,"SID",s.K),Y(u,"RID",c),Y(u,"TYPE","terminate"),Dn(s,u),c=new re(s,s.j,c),c.L=2,c.v=Sr($t(u)),u=!1,l.navigator&&l.navigator.sendBeacon)try{u=l.navigator.sendBeacon(c.v.toString(),"")}catch{}!u&&l.Image&&(new Image().src=c.v,u=!0),u||(c.g=qc(c.j,null),c.g.ea(c.v)),c.F=Date.now(),Tr(c)}Uc(s)}function Rr(s){s.g&&(ss(s),s.g.cancel(),s.g=null)}function Dc(s){Rr(s),s.u&&(l.clearTimeout(s.u),s.u=null),Vr(s),s.h.cancel(),s.s&&(typeof s.s=="number"&&l.clearTimeout(s.s),s.s=null)}function Cr(s){if(!pc(s.h)&&!s.s){s.s=!0;var c=s.Ga;ee||bt(),Ut||(ee(),Ut=!0),Pe.add(c,s),s.B=0}}function qd(s,c){return mc(s.h)>=s.h.j-(s.s?1:0)?!1:s.s?(s.i=c.D.concat(s.i),!0):s.G==1||s.G==2||s.B>=(s.Va?0:s.Wa)?!1:(s.s=In(E(s.Ga,s,c),Bc(s,s.B)),s.B++,!0)}n.Ga=function(s){if(this.s)if(this.s=null,this.G==1){if(!s){this.U=Math.floor(1e5*Math.random()),s=this.U++;let I=new re(this,this.j,s),A=this.o;if(this.S&&(A?(A=p(A),_(A,this.S)):A=this.S),this.m!==null||this.O||(I.H=A,A=null),this.P)t:{for(var c=0,u=0;u<this.i.length;u++){e:{var d=this.i[u];if("__data__"in d.map&&(d=d.map.__data__,typeof d=="string")){d=d.length;break e}d=void 0}if(d===void 0)break;if(c+=d,4096<c){c=u;break t}if(c===4096||u===this.i.length-1){c=u+1;break t}}c=1e3}else c=1e3;c=Oc(this,I,c),u=$t(this.I),Y(u,"RID",s),Y(u,"CVER",22),this.D&&Y(u,"X-HTTP-Session-Id",this.D),Dn(this,u),A&&(this.O?c="headers="+encodeURIComponent(String(xc(A)))+"&"+c:this.m&&ns(u,this.m,A)),es(this.h,I),this.Ua&&Y(u,"TYPE","init"),this.P?(Y(u,"$req",c),Y(u,"SID","null"),I.T=!0,Xi(I,u,null)):Xi(I,u,c),this.G=2}}else this.G==3&&(s?Nc(this,s):this.i.length==0||pc(this.h)||Nc(this))};function Nc(s,c){var u;c?u=c.l:u=s.U++;let d=$t(s.I);Y(d,"SID",s.K),Y(d,"RID",u),Y(d,"AID",s.T),Dn(s,d),s.m&&s.o&&ns(d,s.m,s.o),u=new re(s,s.j,u,s.B+1),s.m===null&&(u.H=s.o),c&&(s.i=c.D.concat(s.i)),c=Oc(s,u,1e3),u.I=Math.round(.5*s.wa)+Math.round(.5*s.wa*Math.random()),es(s.h,u),Xi(u,d,c)}function Dn(s,c){s.H&&F(s.H,function(u,d){Y(c,d,u)}),s.l&&_c({},function(u,d){Y(c,d,u)})}function Oc(s,c,u){u=Math.min(s.i.length,u);var d=s.l?E(s.l.Na,s.l,s):null;t:{var I=s.i;let A=-1;for(;;){let P=["count="+u];A==-1?0<u?(A=I[0].g,P.push("ofs="+A)):A=0:P.push("ofs="+A);let X=!0;for(let ht=0;ht<u;ht++){let Q=I[ht].g,pt=I[ht].map;if(Q-=A,0>Q)A=Math.max(0,I[ht].g-100),X=!1;else try{Md(pt,P,"req"+Q+"_")}catch{d&&d(pt)}}if(X){d=P.join("&");break t}}}return s=s.i.splice(0,u),c.D=s,d}function Lc(s){if(!s.g&&!s.u){s.Y=1;var c=s.Fa;ee||bt(),Ut||(ee(),Ut=!0),Pe.add(c,s),s.v=0}}function is(s){return s.g||s.u||3<=s.v?!1:(s.Y++,s.u=In(E(s.Fa,s),Bc(s,s.v)),s.v++,!0)}n.Fa=function(){if(this.u=null,Fc(this),this.ba&&!(this.M||this.g==null||0>=this.R)){var s=2*this.R;this.j.info("BP detection timer enabled: "+s),this.A=In(E(this.ab,this),s)}},n.ab=function(){this.A&&(this.A=null,this.j.info("BP detection timeout reached."),this.j.info("Buffering proxy detected and switch to long-polling!"),this.F=!1,this.M=!0,vt(10),Rr(this),Fc(this))};function ss(s){s.A!=null&&(l.clearTimeout(s.A),s.A=null)}function Fc(s){s.g=new re(s,s.j,"rpc",s.Y),s.m===null&&(s.g.H=s.o),s.g.O=0;var c=$t(s.qa);Y(c,"RID","rpc"),Y(c,"SID",s.K),Y(c,"AID",s.T),Y(c,"CI",s.F?"0":"1"),!s.F&&s.ja&&Y(c,"TO",s.ja),Y(c,"TYPE","xmlhttp"),Dn(s,c),s.m&&s.o&&ns(c,s.m,s.o),s.L&&(s.g.I=s.L);var u=s.g;s=s.ia,u.L=1,u.v=Sr($t(c)),u.m=null,u.P=!0,lc(u,s)}n.Za=function(){this.C!=null&&(this.C=null,Rr(this),is(this),vt(19))};function Vr(s){s.C!=null&&(l.clearTimeout(s.C),s.C=null)}function Mc(s,c){var u=null;if(s.g==c){Vr(s),ss(s),s.g=null;var d=2}else if(ts(s.h,c))u=c.D,gc(s.h,c),d=1;else return;if(s.G!=0){if(c.o)if(d==1){u=c.m?c.m.length:0,c=Date.now()-c.F;var I=s.B;d=br(),_t(d,new oc(d,u)),Cr(s)}else Lc(s);else if(I=c.s,I==3||I==0&&0<c.X||!(d==1&&qd(s,c)||d==2&&is(s)))switch(u&&0<u.length&&(c=s.h,c.i=c.i.concat(u)),I){case 1:ve(s,5);break;case 4:ve(s,10);break;case 3:ve(s,6);break;default:ve(s,2)}}}function Bc(s,c){let u=s.Ta+Math.floor(Math.random()*s.cb);return s.isActive()||(u*=2),u*c}function ve(s,c){if(s.j.info("Error code "+c),c==2){var u=E(s.fb,s),d=s.Xa;let I=!d;d=new _e(d||"//www.google.com/images/cleardot.gif"),l.location&&l.location.protocol=="http"||Ar(d,"https"),Sr(d),I?Od(d.toString(),u):Ld(d.toString(),u)}else vt(2);s.G=0,s.l&&s.l.sa(c),Uc(s),Dc(s)}n.fb=function(s){s?(this.j.info("Successfully pinged google.com"),vt(2)):(this.j.info("Failed to ping google.com"),vt(1))};function Uc(s){if(s.G=0,s.ka=[],s.l){let c=yc(s.h);(c.length!=0||s.i.length!=0)&&(V(s.ka,c),V(s.ka,s.i),s.h.i.length=0,N(s.i),s.i.length=0),s.l.ra()}}function $c(s,c,u){var d=u instanceof _e?$t(u):new _e(u);if(d.g!="")c&&(d.g=c+"."+d.g),xr(d,d.s);else{var I=l.location;d=I.protocol,c=c?c+"."+I.hostname:I.hostname,I=+I.port;var A=new _e(null);d&&Ar(A,d),c&&(A.g=c),I&&xr(A,I),u&&(A.l=u),d=A}return u=s.D,c=s.ya,u&&c&&Y(d,u,c),Y(d,"VER",s.la),Dn(s,d),d}function qc(s,c,u){if(c&&!s.J)throw Error("Can't create secondary domain capable XhrIo object.");return c=s.Ca&&!s.pa?new et(new Pn({eb:u})):new et(s.pa),c.Ha(s.J),c}n.isActive=function(){return!!this.l&&this.l.isActive(this)};function jc(){}n=jc.prototype,n.ua=function(){},n.ta=function(){},n.sa=function(){},n.ra=function(){},n.isActive=function(){return!0},n.Na=function(){};function Dr(){}Dr.prototype.g=function(s,c){return new Et(s,c)};function Et(s,c){ft.call(this),this.g=new Vc(c),this.l=s,this.h=c&&c.messageUrlParams||null,s=c&&c.messageHeaders||null,c&&c.clientProtocolHeaderRequired&&(s?s["X-Client-Protocol"]="webchannel":s={"X-Client-Protocol":"webchannel"}),this.g.o=s,s=c&&c.initMessageHeaders||null,c&&c.messageContentType&&(s?s["X-WebChannel-Content-Type"]=c.messageContentType:s={"X-WebChannel-Content-Type":c.messageContentType}),c&&c.va&&(s?s["X-WebChannel-Client-Profile"]=c.va:s={"X-WebChannel-Client-Profile":c.va}),this.g.S=s,(s=c&&c.Sb)&&!k(s)&&(this.g.m=s),this.v=c&&c.supportsCrossDomainXhr||!1,this.u=c&&c.sendRawJson||!1,(c=c&&c.httpSessionIdParam)&&!k(c)&&(this.g.D=c,s=this.h,s!==null&&c in s&&(s=this.h,c in s&&delete s[c])),this.j=new De(this)}C(Et,ft),Et.prototype.m=function(){this.g.l=this.j,this.v&&(this.g.J=!0),this.g.connect(this.l,this.h||void 0)},Et.prototype.close=function(){rs(this.g)},Et.prototype.o=function(s){var c=this.g;if(typeof s=="string"){var u={};u.__data__=s,s=u}else this.u&&(u={},u.__data__=Gi(s),s=u);c.i.push(new Ad(c.Ya++,s)),c.G==3&&Cr(c)},Et.prototype.N=function(){this.g.l=null,delete this.j,rs(this.g),delete this.g,Et.aa.N.call(this)};function zc(s){Hi.call(this),s.__headers__&&(this.headers=s.__headers__,this.statusCode=s.__status__,delete s.__headers__,delete s.__status__);var c=s.__sm__;if(c){t:{for(let u in c){s=u;break t}s=void 0}(this.i=s)&&(s=this.i,c=c!==null&&s in c?c[s]:void 0),this.data=c}else this.data=s}C(zc,Hi);function Gc(){Wi.call(this),this.status=1}C(Gc,Wi);function De(s){this.g=s}C(De,jc),De.prototype.ua=function(){_t(this.g,"a")},De.prototype.ta=function(s){_t(this.g,new zc(s))},De.prototype.sa=function(s){_t(this.g,new Gc)},De.prototype.ra=function(){_t(this.g,"b")},Dr.prototype.createWebChannel=Dr.prototype.g,Et.prototype.send=Et.prototype.o,Et.prototype.open=Et.prototype.m,Et.prototype.close=Et.prototype.close,Vs=Ht.createWebChannelTransport=function(){return new Dr},Cs=Ht.getStatEventTarget=function(){return br()},Rs=Ht.Event=ge,$r=Ht.Stat={mb:0,pb:1,qb:2,Jb:3,Ob:4,Lb:5,Mb:6,Kb:7,Ib:8,Nb:9,PROXY:10,NOPROXY:11,Gb:12,Cb:13,Db:14,Bb:15,Eb:16,Fb:17,ib:18,hb:19,jb:20},Er.NO_ERROR=0,Er.TIMEOUT=8,Er.HTTP_ERROR=6,Bn=Ht.ErrorCode=Er,ac.COMPLETE="complete",Ps=Ht.EventType=ac,nc.EventType=bn,bn.OPEN="a",bn.CLOSE="b",bn.ERROR="c",bn.MESSAGE="d",ft.prototype.listen=ft.prototype.K,Fe=Ht.WebChannel=nc,op=Ht.FetchXmlHttpFactory=Pn,et.prototype.listenOnce=et.prototype.L,et.prototype.getLastError=et.prototype.Ka,et.prototype.getLastErrorCode=et.prototype.Ba,et.prototype.getStatus=et.prototype.Z,et.prototype.getResponseJson=et.prototype.Oa,et.prototype.getResponseText=et.prototype.oa,et.prototype.send=et.prototype.ea,et.prototype.setWithCredentials=et.prototype.Ha,ks=Ht.XhrIo=et}).apply(typeof Ur!="undefined"?Ur:typeof self!="undefined"?self:typeof window!="undefined"?window:{});var xu="@firebase/firestore",Su="4.8.0";var ut=class{constructor(t){this.uid=t}isAuthenticated(){return this.uid!=null}toKey(){return this.isAuthenticated()?"uid:"+this.uid:"anonymous-user"}isEqual(t){return t.uid===this.uid}};ut.UNAUTHENTICATED=new ut(null),ut.GOOGLE_CREDENTIALS=new ut("google-credentials-uid"),ut.FIRST_PARTY=new ut("first-party-uid"),ut.MOCK_USER=new ut("mock-user");var hn="11.10.0";var xe=new Le("@firebase/firestore");function Me(){return xe.logLevel}function L(n,...t){if(xe.logLevel<=G.DEBUG){let e=t.map(fa);xe.debug("Firestore (".concat(hn,"): ").concat(n),...e)}}function Qt(n,...t){if(xe.logLevel<=G.ERROR){let e=t.map(fa);xe.error("Firestore (".concat(hn,"): ").concat(n),...e)}}function le(n,...t){if(xe.logLevel<=G.WARN){let e=t.map(fa);xe.warn("Firestore (".concat(hn,"): ").concat(n),...e)}}function fa(n){if(typeof n=="string")return n;try{return function(e){return JSON.stringify(e)}(n)}catch{return n}}function $(n,t,e){let r="Unexpected state";typeof t=="string"?r=t:e=t,_l(n,r,e)}function _l(n,t,e){let r="FIRESTORE (".concat(hn,") INTERNAL ASSERTION FAILED: ").concat(t," (ID: ").concat(n.toString(16),")");if(e!==void 0)try{r+=" CONTEXT: "+JSON.stringify(e)}catch{r+=" CONTEXT: "+e}throw Qt(r),new Error(r)}function tt(n,t,e,r){let i="Unexpected state";typeof e=="string"?i=e:r=e,n||_l(t,i,r)}function H(n,t){return n}var R={OK:"ok",CANCELLED:"cancelled",UNKNOWN:"unknown",INVALID_ARGUMENT:"invalid-argument",DEADLINE_EXCEEDED:"deadline-exceeded",NOT_FOUND:"not-found",ALREADY_EXISTS:"already-exists",PERMISSION_DENIED:"permission-denied",UNAUTHENTICATED:"unauthenticated",RESOURCE_EXHAUSTED:"resource-exhausted",FAILED_PRECONDITION:"failed-precondition",ABORTED:"aborted",OUT_OF_RANGE:"out-of-range",UNIMPLEMENTED:"unimplemented",INTERNAL:"internal",UNAVAILABLE:"unavailable",DATA_LOSS:"data-loss"},M=class extends jt{constructor(t,e){super(t,e),this.code=t,this.message=e,this.toString=()=>"".concat(this.name,": [code=").concat(this.code,"]: ").concat(this.message)}};var ue=class{constructor(){this.promise=new Promise((t,e)=>{this.resolve=t,this.reject=e})}};var Wr=class{constructor(t,e){this.user=e,this.type="OAuth",this.headers=new Map,this.headers.set("Authorization","Bearer ".concat(t))}},Ms=class{getToken(){return Promise.resolve(null)}invalidateToken(){}start(t,e){t.enqueueRetryable(()=>e(ut.UNAUTHENTICATED))}shutdown(){}},Bs=class{constructor(t){this.token=t,this.changeListener=null}getToken(){return Promise.resolve(this.token)}invalidateToken(){}start(t,e){this.changeListener=e,t.enqueueRetryable(()=>e(this.token.user))}shutdown(){this.changeListener=null}},Us=class{constructor(t){this.t=t,this.currentUser=ut.UNAUTHENTICATED,this.i=0,this.forceRefresh=!1,this.auth=null}start(t,e){tt(this.o===void 0,42304);let r=this.i,i=h=>this.i!==r?(r=this.i,e(h)):Promise.resolve(),o=new ue;this.o=()=>{this.i++,this.currentUser=this.u(),o.resolve(),o=new ue,t.enqueueRetryable(()=>i(this.currentUser))};let a=()=>{let h=o;t.enqueueRetryable(async()=>{await h.promise,await i(this.currentUser)})},l=h=>{L("FirebaseAuthCredentialsProvider","Auth detected"),this.auth=h,this.o&&(this.auth.addAuthTokenListener(this.o),a())};this.t.onInit(h=>l(h)),setTimeout(()=>{if(!this.auth){let h=this.t.getImmediate({optional:!0});h?l(h):(L("FirebaseAuthCredentialsProvider","Auth not yet detected"),o.resolve(),o=new ue)}},0),a()}getToken(){let t=this.i,e=this.forceRefresh;return this.forceRefresh=!1,this.auth?this.auth.getToken(e).then(r=>this.i!==t?(L("FirebaseAuthCredentialsProvider","getToken aborted due to token change."),this.getToken()):r?(tt(typeof r.accessToken=="string",31837,{l:r}),new Wr(r.accessToken,this.currentUser)):null):Promise.resolve(null)}invalidateToken(){this.forceRefresh=!0}shutdown(){this.auth&&this.o&&this.auth.removeAuthTokenListener(this.o),this.o=void 0}u(){let t=this.auth&&this.auth.getUid();return tt(t===null||typeof t=="string",2055,{h:t}),new ut(t)}},$s=class{constructor(t,e,r){this.P=t,this.T=e,this.I=r,this.type="FirstParty",this.user=ut.FIRST_PARTY,this.A=new Map}R(){return this.I?this.I():null}get headers(){this.A.set("X-Goog-AuthUser",this.P);let t=this.R();return t&&this.A.set("Authorization",t),this.T&&this.A.set("X-Goog-Iam-Authorization-Token",this.T),this.A}},qs=class{constructor(t,e,r){this.P=t,this.T=e,this.I=r}getToken(){return Promise.resolve(new $s(this.P,this.T,this.I))}start(t,e){t.enqueueRetryable(()=>e(ut.FIRST_PARTY))}shutdown(){}invalidateToken(){}},Qr=class{constructor(t){this.value=t,this.type="AppCheck",this.headers=new Map,t&&t.length>0&&this.headers.set("x-firebase-appcheck",this.value)}},js=class{constructor(t,e){this.V=e,this.forceRefresh=!1,this.appCheck=null,this.m=null,this.p=null,vu(t)&&t.settings.appCheckToken&&(this.p=t.settings.appCheckToken)}start(t,e){tt(this.o===void 0,3512);let r=o=>{o.error!=null&&L("FirebaseAppCheckTokenProvider","Error getting App Check token; using placeholder token instead. Error: ".concat(o.error.message));let a=o.token!==this.m;return this.m=o.token,L("FirebaseAppCheckTokenProvider","Received ".concat(a?"new":"existing"," token.")),a?e(o.token):Promise.resolve()};this.o=o=>{t.enqueueRetryable(()=>r(o))};let i=o=>{L("FirebaseAppCheckTokenProvider","AppCheck detected"),this.appCheck=o,this.o&&this.appCheck.addTokenListener(this.o)};this.V.onInit(o=>i(o)),setTimeout(()=>{if(!this.appCheck){let o=this.V.getImmediate({optional:!0});o?i(o):L("FirebaseAppCheckTokenProvider","AppCheck not yet detected")}},0)}getToken(){if(this.p)return Promise.resolve(new Qr(this.p));let t=this.forceRefresh;return this.forceRefresh=!1,this.appCheck?this.appCheck.getToken(t).then(e=>e?(tt(typeof e.token=="string",44558,{tokenResult:e}),this.m=e.token,new Qr(e.token)):null):Promise.resolve(null)}invalidateToken(){this.forceRefresh=!0}shutdown(){this.appCheck&&this.o&&this.appCheck.removeTokenListener(this.o),this.o=void 0}};function ap(n){let t=typeof self!="undefined"&&(self.crypto||self.msCrypto),e=new Uint8Array(n);if(t&&typeof t.getRandomValues=="function")t.getRandomValues(e);else for(let r=0;r<n;r++)e[r]=Math.floor(256*Math.random());return e}function vl(){return new TextEncoder}var Kn=class{static newId(){let t="ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789",e=62*Math.floor(4.129032258064516),r="";for(;r.length<20;){let i=ap(40);for(let o=0;o<i.length;++o)r.length<20&&i[o]<e&&(r+=t.charAt(i[o]%62))}return r}};function z(n,t){return n<t?-1:n>t?1:0}function zs(n,t){let e=0;for(;e<n.length&&e<t.length;){let r=n.codePointAt(e),i=t.codePointAt(e);if(r!==i){if(r<128&&i<128)return z(r,i);{let o=vl(),a=cp(o.encode(ku(n,e)),o.encode(ku(t,e)));return a!==0?a:z(r,i)}}e+=r>65535?2:1}return z(n.length,t.length)}function ku(n,t){return n.codePointAt(t)>65535?n.substring(t,t+2):n.substring(t,t+1)}function cp(n,t){for(let e=0;e<n.length&&e<t.length;++e)if(n[e]!==t[e])return z(n[e],t[e]);return z(n.length,t.length)}function Je(n,t,e){return n.length===t.length&&n.every((r,i)=>e(r,t[i]))}var Pu="__name__",Jr=class n{constructor(t,e,r){e===void 0?e=0:e>t.length&&$(637,{offset:e,range:t.length}),r===void 0?r=t.length-e:r>t.length-e&&$(1746,{length:r,range:t.length-e}),this.segments=t,this.offset=e,this.len=r}get length(){return this.len}isEqual(t){return n.comparator(this,t)===0}child(t){let e=this.segments.slice(this.offset,this.limit());return t instanceof n?t.forEach(r=>{e.push(r)}):e.push(t),this.construct(e)}limit(){return this.offset+this.length}popFirst(t){return t=t===void 0?1:t,this.construct(this.segments,this.offset+t,this.length-t)}popLast(){return this.construct(this.segments,this.offset,this.length-1)}firstSegment(){return this.segments[this.offset]}lastSegment(){return this.get(this.length-1)}get(t){return this.segments[this.offset+t]}isEmpty(){return this.length===0}isPrefixOf(t){if(t.length<this.length)return!1;for(let e=0;e<this.length;e++)if(this.get(e)!==t.get(e))return!1;return!0}isImmediateParentOf(t){if(this.length+1!==t.length)return!1;for(let e=0;e<this.length;e++)if(this.get(e)!==t.get(e))return!1;return!0}forEach(t){for(let e=this.offset,r=this.limit();e<r;e++)t(this.segments[e])}toArray(){return this.segments.slice(this.offset,this.limit())}static comparator(t,e){let r=Math.min(t.length,e.length);for(let i=0;i<r;i++){let o=n.compareSegments(t.get(i),e.get(i));if(o!==0)return o}return z(t.length,e.length)}static compareSegments(t,e){let r=n.isNumericId(t),i=n.isNumericId(e);return r&&!i?-1:!r&&i?1:r&&i?n.extractNumericId(t).compare(n.extractNumericId(e)):zs(t,e)}static isNumericId(t){return t.startsWith("__id")&&t.endsWith("__")}static extractNumericId(t){return Kt.fromString(t.substring(4,t.length-2))}},nt=class n extends Jr{construct(t,e,r){return new n(t,e,r)}canonicalString(){return this.toArray().join("/")}toString(){return this.canonicalString()}toUriEncodedString(){return this.toArray().map(encodeURIComponent).join("/")}static fromString(...t){let e=[];for(let r of t){if(r.indexOf("//")>=0)throw new M(R.INVALID_ARGUMENT,"Invalid segment (".concat(r,"). Paths must not contain // in them."));e.push(...r.split("/").filter(i=>i.length>0))}return new n(e)}static emptyPath(){return new n([])}},up=/^[_a-zA-Z][_a-zA-Z0-9]*$/,Ct=class n extends Jr{construct(t,e,r){return new n(t,e,r)}static isValidIdentifier(t){return up.test(t)}canonicalString(){return this.toArray().map(t=>(t=t.replace(/\\/g,"\\\\").replace(/`/g,"\\`"),n.isValidIdentifier(t)||(t="`"+t+"`"),t)).join(".")}toString(){return this.canonicalString()}isKeyField(){return this.length===1&&this.get(0)===Pu}static keyField(){return new n([Pu])}static fromServerFormat(t){let e=[],r="",i=0,o=()=>{if(r.length===0)throw new M(R.INVALID_ARGUMENT,"Invalid field path (".concat(t,"). Paths must not be empty, begin with '.', end with '.', or contain '..'"));e.push(r),r=""},a=!1;for(;i<t.length;){let l=t[i];if(l==="\\"){if(i+1===t.length)throw new M(R.INVALID_ARGUMENT,"Path has trailing escape character: "+t);let h=t[i+1];if(h!=="\\"&&h!=="."&&h!=="`")throw new M(R.INVALID_ARGUMENT,"Path has invalid escape sequence: "+t);r+=h,i+=2}else l==="`"?(a=!a,i++):l!=="."||a?(r+=l,i++):(o(),i++)}if(o(),a)throw new M(R.INVALID_ARGUMENT,"Unterminated ` in path: "+t);return new n(e)}static emptyPath(){return new n([])}};var U=class n{constructor(t){this.path=t}static fromPath(t){return new n(nt.fromString(t))}static fromName(t){return new n(nt.fromString(t).popFirst(5))}static empty(){return new n(nt.emptyPath())}get collectionGroup(){return this.path.popLast().lastSegment()}hasCollectionId(t){return this.path.length>=2&&this.path.get(this.path.length-2)===t}getCollectionGroup(){return this.path.get(this.path.length-2)}getCollectionPath(){return this.path.popLast()}isEqual(t){return t!==null&&nt.comparator(this.path,t.path)===0}toString(){return this.path.toString()}static comparator(t,e){return nt.comparator(t.path,e.path)}static isDocumentKey(t){return t.length%2==0}static fromSegments(t){return new n(new nt(t.slice()))}};function lp(n,t,e){if(!e)throw new M(R.INVALID_ARGUMENT,"Function ".concat(n,"() cannot be called with an empty ").concat(t,"."))}function hp(n,t,e,r){if(t===!0&&r===!0)throw new M(R.INVALID_ARGUMENT,"".concat(n," and ").concat(e," cannot be used together."))}function Ru(n){if(!U.isDocumentKey(n))throw new M(R.INVALID_ARGUMENT,"Invalid document reference. Document references must have an even number of segments, but ".concat(n," has ").concat(n.length,"."))}function dp(n){return typeof n=="object"&&n!==null&&(Object.getPrototypeOf(n)===Object.prototype||Object.getPrototypeOf(n)===null)}function fp(n){if(n===void 0)return"undefined";if(n===null)return"null";if(typeof n=="string")return n.length>20&&(n="".concat(n.substring(0,20),"...")),JSON.stringify(n);if(typeof n=="number"||typeof n=="boolean")return""+n;if(typeof n=="object"){if(n instanceof Array)return"an array";{let t=function(r){return r.constructor?r.constructor.name:null}(n);return t?"a custom ".concat(t," object"):"an object"}}return typeof n=="function"?"a function":$(12329,{type:typeof n})}function Gr(n,t){if("_delegate"in n&&(n=n._delegate),!(n instanceof t)){if(t.name===n.constructor.name)throw new M(R.INVALID_ARGUMENT,"Type does not match the expected instance. Did you pass a reference from a different Firestore SDK?");{let e=fp(n);throw new M(R.INVALID_ARGUMENT,"Expected type '".concat(t.name,"', but it was: ").concat(e))}}return n}function at(n,t){let e={typeString:n};return t&&(e.value=t),e}function ur(n,t){if(!dp(n))throw new M(R.INVALID_ARGUMENT,"JSON must be an object");let e;for(let r in t)if(t[r]){let i=t[r].typeString,o="value"in t[r]?{value:t[r].value}:void 0;if(!(r in n)){e="JSON missing required field: '".concat(r,"'");break}let a=n[r];if(i&&typeof a!==i){e="JSON field '".concat(r,"' must be a ").concat(i,".");break}if(o!==void 0&&a!==o.value){e="Expected '".concat(r,"' field to equal '").concat(o.value,"'");break}}if(e)throw new M(R.INVALID_ARGUMENT,e);return!0}var Cu=-62135596800,Vu=1e6,wt=class n{static now(){return n.fromMillis(Date.now())}static fromDate(t){return n.fromMillis(t.getTime())}static fromMillis(t){let e=Math.floor(t/1e3),r=Math.floor((t-1e3*e)*Vu);return new n(e,r)}constructor(t,e){if(this.seconds=t,this.nanoseconds=e,e<0)throw new M(R.INVALID_ARGUMENT,"Timestamp nanoseconds out of range: "+e);if(e>=1e9)throw new M(R.INVALID_ARGUMENT,"Timestamp nanoseconds out of range: "+e);if(t<Cu)throw new M(R.INVALID_ARGUMENT,"Timestamp seconds out of range: "+t);if(t>=253402300800)throw new M(R.INVALID_ARGUMENT,"Timestamp seconds out of range: "+t)}toDate(){return new Date(this.toMillis())}toMillis(){return 1e3*this.seconds+this.nanoseconds/Vu}_compareTo(t){return this.seconds===t.seconds?z(this.nanoseconds,t.nanoseconds):z(this.seconds,t.seconds)}isEqual(t){return t.seconds===this.seconds&&t.nanoseconds===this.nanoseconds}toString(){return"Timestamp(seconds="+this.seconds+", nanoseconds="+this.nanoseconds+")"}toJSON(){return{type:n._jsonSchemaVersion,seconds:this.seconds,nanoseconds:this.nanoseconds}}static fromJSON(t){if(ur(t,n._jsonSchema))return new n(t.seconds,t.nanoseconds)}valueOf(){let t=this.seconds-Cu;return String(t).padStart(12,"0")+"."+String(this.nanoseconds).padStart(9,"0")}};wt._jsonSchemaVersion="firestore/timestamp/1.0",wt._jsonSchema={type:at("string",wt._jsonSchemaVersion),seconds:at("number"),nanoseconds:at("number")};var q=class n{static fromTimestamp(t){return new n(t)}static min(){return new n(new wt(0,0))}static max(){return new n(new wt(253402300799,999999999))}constructor(t){this.timestamp=t}compareTo(t){return this.timestamp._compareTo(t.timestamp)}isEqual(t){return this.timestamp.isEqual(t.timestamp)}toMicroseconds(){return 1e6*this.timestamp.seconds+this.timestamp.nanoseconds/1e3}toString(){return"SnapshotVersion("+this.timestamp.toString()+")"}toTimestamp(){return this.timestamp}};var Hn=-1,Gs=class{constructor(t,e,r,i){this.indexId=t,this.collectionGroup=e,this.fields=r,this.indexState=i}};Gs.UNKNOWN_ID=-1;function pp(n,t){let e=n.toTimestamp().seconds,r=n.toTimestamp().nanoseconds+1,i=q.fromTimestamp(r===1e9?new wt(e+1,0):new wt(e,r));return new Se(i,U.empty(),t)}function mp(n){return new Se(n.readTime,n.key,Hn)}var Se=class n{constructor(t,e,r){this.readTime=t,this.documentKey=e,this.largestBatchId=r}static min(){return new n(q.min(),U.empty(),Hn)}static max(){return new n(q.max(),U.empty(),Hn)}};function gp(n,t){let e=n.readTime.compareTo(t.readTime);return e!==0?e:(e=U.comparator(n.documentKey,t.documentKey),e!==0?e:z(n.largestBatchId,t.largestBatchId))}var yp="The current tab is not in the required state to perform this operation. It might be necessary to refresh the browser tab.",Ks=class{constructor(){this.onCommittedListeners=[]}addOnCommittedListener(t){this.onCommittedListeners.push(t)}raiseOnCommittedEvent(){this.onCommittedListeners.forEach(t=>t())}};async function Ii(n){if(n.code!==R.FAILED_PRECONDITION||n.message!==yp)throw n;L("LocalStore","Unexpectedly lost primary lease")}var S=class n{constructor(t){this.nextCallback=null,this.catchCallback=null,this.result=void 0,this.error=void 0,this.isDone=!1,this.callbackAttached=!1,t(e=>{this.isDone=!0,this.result=e,this.nextCallback&&this.nextCallback(e)},e=>{this.isDone=!0,this.error=e,this.catchCallback&&this.catchCallback(e)})}catch(t){return this.next(void 0,t)}next(t,e){return this.callbackAttached&&$(59440),this.callbackAttached=!0,this.isDone?this.error?this.wrapFailure(e,this.error):this.wrapSuccess(t,this.result):new n((r,i)=>{this.nextCallback=o=>{this.wrapSuccess(t,o).next(r,i)},this.catchCallback=o=>{this.wrapFailure(e,o).next(r,i)}})}toPromise(){return new Promise((t,e)=>{this.next(t,e)})}wrapUserFunction(t){try{let e=t();return e instanceof n?e:n.resolve(e)}catch(e){return n.reject(e)}}wrapSuccess(t,e){return t?this.wrapUserFunction(()=>t(e)):n.resolve(e)}wrapFailure(t,e){return t?this.wrapUserFunction(()=>t(e)):n.reject(e)}static resolve(t){return new n((e,r)=>{e(t)})}static reject(t){return new n((e,r)=>{r(t)})}static waitFor(t){return new n((e,r)=>{let i=0,o=0,a=!1;t.forEach(l=>{++i,l.next(()=>{++o,a&&o===i&&e()},h=>r(h))}),a=!0,o===i&&e()})}static or(t){let e=n.resolve(!1);for(let r of t)e=e.next(i=>i?n.resolve(i):r());return e}static forEach(t,e){let r=[];return t.forEach((i,o)=>{r.push(e.call(this,i,o))}),this.waitFor(r)}static mapArray(t,e){return new n((r,i)=>{let o=t.length,a=new Array(o),l=0;for(let h=0;h<o;h++){let f=h;e(t[f]).next(y=>{a[f]=y,++l,l===o&&r(a)},y=>i(y))}})}static doWhile(t,e){return new n((r,i)=>{let o=()=>{t()===!0?e().next(()=>{o()},i):r()};o()})}};function _p(n){let t=n.match(/Android ([\d.]+)/i),e=t?t[1].split(".").slice(0,2).join("."):"-1";return Number(e)}function dn(n){return n.name==="IndexedDbTransactionError"}var Xe=class{constructor(t,e){this.previousValue=t,e&&(e.sequenceNumberHandler=r=>this._e(r),this.ae=r=>e.writeSequenceNumber(r))}_e(t){return this.previousValue=Math.max(t,this.previousValue),this.previousValue}next(){let t=++this.previousValue;return this.ae&&this.ae(t),t}};Xe.ue=-1;var vp=-1;function Ti(n){return n==null}function Xr(n){return n===0&&1/n==-1/0}var wl="";function wp(n){let t="";for(let e=0;e<n.length;e++)t.length>0&&(t=Du(t)),t=bp(n.get(e),t);return Du(t)}function bp(n,t){let e=t,r=n.length;for(let i=0;i<r;i++){let o=n.charAt(i);switch(o){case"\0":e+="";break;case wl:e+="";break;default:e+=o}}return e}function Du(n){return n+wl+""}var Ep="remoteDocuments",bl="owner";var El="mutationQueues";var Il="mutations";var Tl="documentMutations",Ip="remoteDocumentsV14";var Al="remoteDocumentGlobal";var xl="targets";var Sl="targetDocuments";var kl="targetGlobal",Pl="collectionParents";var Rl="clientMetadata";var Cl="bundles";var Vl="namedQueries";var Tp="indexConfiguration";var Ap="indexState";var xp="indexEntries";var Dl="documentOverlays";var Sp="globals";var kp=[El,Il,Tl,Ep,xl,bl,kl,Sl,Rl,Al,Pl,Cl,Vl],ay=[...kp,Dl],Pp=[El,Il,Tl,Ip,xl,bl,kl,Sl,Rl,Al,Pl,Cl,Vl,Dl],Rp=Pp,Cp=[...Rp,Tp,Ap,xp];var cy=[...Cp,Sp];function Nu(n){let t=0;for(let e in n)Object.prototype.hasOwnProperty.call(n,e)&&t++;return t}function lr(n,t){for(let e in n)Object.prototype.hasOwnProperty.call(n,e)&&t(e,n[e])}function Vp(n){for(let t in n)if(Object.prototype.hasOwnProperty.call(n,t))return!1;return!0}var rt=class n{constructor(t,e){this.comparator=t,this.root=e||Ot.EMPTY}insert(t,e){return new n(this.comparator,this.root.insert(t,e,this.comparator).copy(null,null,Ot.BLACK,null,null))}remove(t){return new n(this.comparator,this.root.remove(t,this.comparator).copy(null,null,Ot.BLACK,null,null))}get(t){let e=this.root;for(;!e.isEmpty();){let r=this.comparator(t,e.key);if(r===0)return e.value;r<0?e=e.left:r>0&&(e=e.right)}return null}indexOf(t){let e=0,r=this.root;for(;!r.isEmpty();){let i=this.comparator(t,r.key);if(i===0)return e+r.left.size;i<0?r=r.left:(e+=r.left.size+1,r=r.right)}return-1}isEmpty(){return this.root.isEmpty()}get size(){return this.root.size}minKey(){return this.root.minKey()}maxKey(){return this.root.maxKey()}inorderTraversal(t){return this.root.inorderTraversal(t)}forEach(t){this.inorderTraversal((e,r)=>(t(e,r),!1))}toString(){let t=[];return this.inorderTraversal((e,r)=>(t.push("".concat(e,":").concat(r)),!1)),"{".concat(t.join(", "),"}")}reverseTraversal(t){return this.root.reverseTraversal(t)}getIterator(){return new qe(this.root,null,this.comparator,!1)}getIteratorFrom(t){return new qe(this.root,t,this.comparator,!1)}getReverseIterator(){return new qe(this.root,null,this.comparator,!0)}getReverseIteratorFrom(t){return new qe(this.root,t,this.comparator,!0)}},qe=class{constructor(t,e,r,i){this.isReverse=i,this.nodeStack=[];let o=1;for(;!t.isEmpty();)if(o=e?r(t.key,e):1,e&&i&&(o*=-1),o<0)t=this.isReverse?t.left:t.right;else{if(o===0){this.nodeStack.push(t);break}this.nodeStack.push(t),t=this.isReverse?t.right:t.left}}getNext(){let t=this.nodeStack.pop(),e={key:t.key,value:t.value};if(this.isReverse)for(t=t.left;!t.isEmpty();)this.nodeStack.push(t),t=t.right;else for(t=t.right;!t.isEmpty();)this.nodeStack.push(t),t=t.left;return e}hasNext(){return this.nodeStack.length>0}peek(){if(this.nodeStack.length===0)return null;let t=this.nodeStack[this.nodeStack.length-1];return{key:t.key,value:t.value}}},Ot=class n{constructor(t,e,r,i,o){this.key=t,this.value=e,this.color=r!=null?r:n.RED,this.left=i!=null?i:n.EMPTY,this.right=o!=null?o:n.EMPTY,this.size=this.left.size+1+this.right.size}copy(t,e,r,i,o){return new n(t!=null?t:this.key,e!=null?e:this.value,r!=null?r:this.color,i!=null?i:this.left,o!=null?o:this.right)}isEmpty(){return!1}inorderTraversal(t){return this.left.inorderTraversal(t)||t(this.key,this.value)||this.right.inorderTraversal(t)}reverseTraversal(t){return this.right.reverseTraversal(t)||t(this.key,this.value)||this.left.reverseTraversal(t)}min(){return this.left.isEmpty()?this:this.left.min()}minKey(){return this.min().key}maxKey(){return this.right.isEmpty()?this.key:this.right.maxKey()}insert(t,e,r){let i=this,o=r(t,i.key);return i=o<0?i.copy(null,null,null,i.left.insert(t,e,r),null):o===0?i.copy(null,e,null,null,null):i.copy(null,null,null,null,i.right.insert(t,e,r)),i.fixUp()}removeMin(){if(this.left.isEmpty())return n.EMPTY;let t=this;return t.left.isRed()||t.left.left.isRed()||(t=t.moveRedLeft()),t=t.copy(null,null,null,t.left.removeMin(),null),t.fixUp()}remove(t,e){let r,i=this;if(e(t,i.key)<0)i.left.isEmpty()||i.left.isRed()||i.left.left.isRed()||(i=i.moveRedLeft()),i=i.copy(null,null,null,i.left.remove(t,e),null);else{if(i.left.isRed()&&(i=i.rotateRight()),i.right.isEmpty()||i.right.isRed()||i.right.left.isRed()||(i=i.moveRedRight()),e(t,i.key)===0){if(i.right.isEmpty())return n.EMPTY;r=i.right.min(),i=i.copy(r.key,r.value,null,null,i.right.removeMin())}i=i.copy(null,null,null,null,i.right.remove(t,e))}return i.fixUp()}isRed(){return this.color}fixUp(){let t=this;return t.right.isRed()&&!t.left.isRed()&&(t=t.rotateLeft()),t.left.isRed()&&t.left.left.isRed()&&(t=t.rotateRight()),t.left.isRed()&&t.right.isRed()&&(t=t.colorFlip()),t}moveRedLeft(){let t=this.colorFlip();return t.right.left.isRed()&&(t=t.copy(null,null,null,null,t.right.rotateRight()),t=t.rotateLeft(),t=t.colorFlip()),t}moveRedRight(){let t=this.colorFlip();return t.left.left.isRed()&&(t=t.rotateRight(),t=t.colorFlip()),t}rotateLeft(){let t=this.copy(null,null,n.RED,null,this.right.left);return this.right.copy(null,null,this.color,t,null)}rotateRight(){let t=this.copy(null,null,n.RED,this.left.right,null);return this.left.copy(null,null,this.color,null,t)}colorFlip(){let t=this.left.copy(null,null,!this.left.color,null,null),e=this.right.copy(null,null,!this.right.color,null,null);return this.copy(null,null,!this.color,t,e)}checkMaxDepth(){let t=this.check();return Math.pow(2,t)<=this.size+1}check(){if(this.isRed()&&this.left.isRed())throw $(43730,{key:this.key,value:this.value});if(this.right.isRed())throw $(14113,{key:this.key,value:this.value});let t=this.left.check();if(t!==this.right.check())throw $(27949);return t+(this.isRed()?0:1)}};Ot.EMPTY=null,Ot.RED=!0,Ot.BLACK=!1;Ot.EMPTY=new class{constructor(){this.size=0}get key(){throw $(57766)}get value(){throw $(16141)}get color(){throw $(16727)}get left(){throw $(29726)}get right(){throw $(36894)}copy(t,e,r,i,o){return this}insert(t,e,r){return new Ot(t,e)}remove(t,e){return this}isEmpty(){return!0}inorderTraversal(t){return!1}reverseTraversal(t){return!1}minKey(){return null}maxKey(){return null}isRed(){return!1}checkMaxDepth(){return!0}check(){return 0}};var lt=class n{constructor(t){this.comparator=t,this.data=new rt(this.comparator)}has(t){return this.data.get(t)!==null}first(){return this.data.minKey()}last(){return this.data.maxKey()}get size(){return this.data.size}indexOf(t){return this.data.indexOf(t)}forEach(t){this.data.inorderTraversal((e,r)=>(t(e),!1))}forEachInRange(t,e){let r=this.data.getIteratorFrom(t[0]);for(;r.hasNext();){let i=r.getNext();if(this.comparator(i.key,t[1])>=0)return;e(i.key)}}forEachWhile(t,e){let r;for(r=e!==void 0?this.data.getIteratorFrom(e):this.data.getIterator();r.hasNext();)if(!t(r.getNext().key))return}firstAfterOrEqual(t){let e=this.data.getIteratorFrom(t);return e.hasNext()?e.getNext().key:null}getIterator(){return new Yr(this.data.getIterator())}getIteratorFrom(t){return new Yr(this.data.getIteratorFrom(t))}add(t){return this.copy(this.data.remove(t).insert(t,!0))}delete(t){return this.has(t)?this.copy(this.data.remove(t)):this}isEmpty(){return this.data.isEmpty()}unionWith(t){let e=this;return e.size<t.size&&(e=t,t=this),t.forEach(r=>{e=e.add(r)}),e}isEqual(t){if(!(t instanceof n)||this.size!==t.size)return!1;let e=this.data.getIterator(),r=t.data.getIterator();for(;e.hasNext();){let i=e.getNext().key,o=r.getNext().key;if(this.comparator(i,o)!==0)return!1}return!0}toArray(){let t=[];return this.forEach(e=>{t.push(e)}),t}toString(){let t=[];return this.forEach(e=>t.push(e)),"SortedSet("+t.toString()+")"}copy(t){let e=new n(this.comparator);return e.data=t,e}},Yr=class{constructor(t){this.iter=t}getNext(){return this.iter.getNext().key}hasNext(){return this.iter.hasNext()}};var be=class n{constructor(t){this.fields=t,t.sort(Ct.comparator)}static empty(){return new n([])}unionWith(t){let e=new lt(Ct.comparator);for(let r of this.fields)e=e.add(r);for(let r of t)e=e.add(r);return new n(e.toArray())}covers(t){for(let e of this.fields)if(e.isPrefixOf(t))return!0;return!1}isEqual(t){return Je(this.fields,t.fields,(e,r)=>e.isEqual(r))}};var Zr=class extends Error{constructor(){super(...arguments),this.name="Base64DecodeError"}};var yt=class n{constructor(t){this.binaryString=t}static fromBase64String(t){let e=function(i){try{return atob(i)}catch(o){throw typeof DOMException!="undefined"&&o instanceof DOMException?new Zr("Invalid base64 string: "+o):o}}(t);return new n(e)}static fromUint8Array(t){let e=function(i){let o="";for(let a=0;a<i.length;++a)o+=String.fromCharCode(i[a]);return o}(t);return new n(e)}[Symbol.iterator](){let t=0;return{next:()=>t<this.binaryString.length?{value:this.binaryString.charCodeAt(t++),done:!1}:{value:void 0,done:!0}}}toBase64(){return function(e){return btoa(e)}(this.binaryString)}toUint8Array(){return function(e){let r=new Uint8Array(e.length);for(let i=0;i<e.length;i++)r[i]=e.charCodeAt(i);return r}(this.binaryString)}approximateByteSize(){return 2*this.binaryString.length}compareTo(t){return z(this.binaryString,t.binaryString)}isEqual(t){return this.binaryString===t.binaryString}};yt.EMPTY_BYTE_STRING=new yt("");var Dp=new RegExp(/^\d{4}-\d\d-\d\dT\d\d:\d\d:\d\d(?:\.(\d+))?Z$/);function Jt(n){if(tt(!!n,39018),typeof n=="string"){let t=0,e=Dp.exec(n);if(tt(!!e,46558,{timestamp:n}),e[1]){let i=e[1];i=(i+"000000000").substr(0,9),t=Number(i)}let r=new Date(n);return{seconds:Math.floor(r.getTime()/1e3),nanos:t}}return{seconds:Z(n.seconds),nanos:Z(n.nanos)}}function Z(n){return typeof n=="number"?n:typeof n=="string"?Number(n):0}function Xt(n){return typeof n=="string"?yt.fromBase64String(n):yt.fromUint8Array(n)}var Nl="server_timestamp",Ol="__type__",Ll="__previous_value__",Fl="__local_write_time__";function pa(n){var t,e;return((e=(((t=n==null?void 0:n.mapValue)===null||t===void 0?void 0:t.fields)||{})[Ol])===null||e===void 0?void 0:e.stringValue)===Nl}function Ai(n){let t=n.mapValue.fields[Ll];return pa(t)?Ai(t):t}function Wn(n){let t=Jt(n.mapValue.fields[Fl].timestampValue);return new wt(t.seconds,t.nanos)}var Hs=class{constructor(t,e,r,i,o,a,l,h,f,y){this.databaseId=t,this.appId=e,this.persistenceKey=r,this.host=i,this.ssl=o,this.forceLongPolling=a,this.autoDetectLongPolling=l,this.longPollingOptions=h,this.useFetchStreams=f,this.isUsingEmulator=y}},ti="(default)",ei=class n{constructor(t,e){this.projectId=t,this.database=e||ti}static empty(){return new n("","")}get isDefaultDatabase(){return this.database===ti}isEqual(t){return t instanceof n&&t.projectId===this.projectId&&t.database===this.database}};var Ml="__type__",Bl="__max__",qr={mapValue:{fields:{__type__:{stringValue:Bl}}}},Ul="__vector__",Qn="value";function he(n){return"nullValue"in n?0:"booleanValue"in n?1:"integerValue"in n||"doubleValue"in n?2:"timestampValue"in n?3:"stringValue"in n?5:"bytesValue"in n?6:"referenceValue"in n?7:"geoPointValue"in n?8:"arrayValue"in n?9:"mapValue"in n?pa(n)?4:ql(n)?9007199254740991:$l(n)?10:11:$(28295,{value:n})}function Ft(n,t){if(n===t)return!0;let e=he(n);if(e!==he(t))return!1;switch(e){case 0:case 9007199254740991:return!0;case 1:return n.booleanValue===t.booleanValue;case 4:return Wn(n).isEqual(Wn(t));case 3:return function(i,o){if(typeof i.timestampValue=="string"&&typeof o.timestampValue=="string"&&i.timestampValue.length===o.timestampValue.length)return i.timestampValue===o.timestampValue;let a=Jt(i.timestampValue),l=Jt(o.timestampValue);return a.seconds===l.seconds&&a.nanos===l.nanos}(n,t);case 5:return n.stringValue===t.stringValue;case 6:return function(i,o){return Xt(i.bytesValue).isEqual(Xt(o.bytesValue))}(n,t);case 7:return n.referenceValue===t.referenceValue;case 8:return function(i,o){return Z(i.geoPointValue.latitude)===Z(o.geoPointValue.latitude)&&Z(i.geoPointValue.longitude)===Z(o.geoPointValue.longitude)}(n,t);case 2:return function(i,o){if("integerValue"in i&&"integerValue"in o)return Z(i.integerValue)===Z(o.integerValue);if("doubleValue"in i&&"doubleValue"in o){let a=Z(i.doubleValue),l=Z(o.doubleValue);return a===l?Xr(a)===Xr(l):isNaN(a)&&isNaN(l)}return!1}(n,t);case 9:return Je(n.arrayValue.values||[],t.arrayValue.values||[],Ft);case 10:case 11:return function(i,o){let a=i.mapValue.fields||{},l=o.mapValue.fields||{};if(Nu(a)!==Nu(l))return!1;for(let h in a)if(a.hasOwnProperty(h)&&(l[h]===void 0||!Ft(a[h],l[h])))return!1;return!0}(n,t);default:return $(52216,{left:n})}}function Jn(n,t){return(n.values||[]).find(e=>Ft(e,t))!==void 0}function Ye(n,t){if(n===t)return 0;let e=he(n),r=he(t);if(e!==r)return z(e,r);switch(e){case 0:case 9007199254740991:return 0;case 1:return z(n.booleanValue,t.booleanValue);case 2:return function(o,a){let l=Z(o.integerValue||o.doubleValue),h=Z(a.integerValue||a.doubleValue);return l<h?-1:l>h?1:l===h?0:isNaN(l)?isNaN(h)?0:-1:1}(n,t);case 3:return Ou(n.timestampValue,t.timestampValue);case 4:return Ou(Wn(n),Wn(t));case 5:return zs(n.stringValue,t.stringValue);case 6:return function(o,a){let l=Xt(o),h=Xt(a);return l.compareTo(h)}(n.bytesValue,t.bytesValue);case 7:return function(o,a){let l=o.split("/"),h=a.split("/");for(let f=0;f<l.length&&f<h.length;f++){let y=z(l[f],h[f]);if(y!==0)return y}return z(l.length,h.length)}(n.referenceValue,t.referenceValue);case 8:return function(o,a){let l=z(Z(o.latitude),Z(a.latitude));return l!==0?l:z(Z(o.longitude),Z(a.longitude))}(n.geoPointValue,t.geoPointValue);case 9:return Lu(n.arrayValue,t.arrayValue);case 10:return function(o,a){var l,h,f,y;let w=o.fields||{},E=a.fields||{},x=(l=w[Qn])===null||l===void 0?void 0:l.arrayValue,C=(h=E[Qn])===null||h===void 0?void 0:h.arrayValue,N=z(((f=x==null?void 0:x.values)===null||f===void 0?void 0:f.length)||0,((y=C==null?void 0:C.values)===null||y===void 0?void 0:y.length)||0);return N!==0?N:Lu(x,C)}(n.mapValue,t.mapValue);case 11:return function(o,a){if(o===qr.mapValue&&a===qr.mapValue)return 0;if(o===qr.mapValue)return 1;if(a===qr.mapValue)return-1;let l=o.fields||{},h=Object.keys(l),f=a.fields||{},y=Object.keys(f);h.sort(),y.sort();for(let w=0;w<h.length&&w<y.length;++w){let E=zs(h[w],y[w]);if(E!==0)return E;let x=Ye(l[h[w]],f[y[w]]);if(x!==0)return x}return z(h.length,y.length)}(n.mapValue,t.mapValue);default:throw $(23264,{le:e})}}function Ou(n,t){if(typeof n=="string"&&typeof t=="string"&&n.length===t.length)return z(n,t);let e=Jt(n),r=Jt(t),i=z(e.seconds,r.seconds);return i!==0?i:z(e.nanos,r.nanos)}function Lu(n,t){let e=n.values||[],r=t.values||[];for(let i=0;i<e.length&&i<r.length;++i){let o=Ye(e[i],r[i]);if(o)return o}return z(e.length,r.length)}function Ze(n){return Ws(n)}function Ws(n){return"nullValue"in n?"null":"booleanValue"in n?""+n.booleanValue:"integerValue"in n?""+n.integerValue:"doubleValue"in n?""+n.doubleValue:"timestampValue"in n?function(e){let r=Jt(e);return"time(".concat(r.seconds,",").concat(r.nanos,")")}(n.timestampValue):"stringValue"in n?n.stringValue:"bytesValue"in n?function(e){return Xt(e).toBase64()}(n.bytesValue):"referenceValue"in n?function(e){return U.fromName(e).toString()}(n.referenceValue):"geoPointValue"in n?function(e){return"geo(".concat(e.latitude,",").concat(e.longitude,")")}(n.geoPointValue):"arrayValue"in n?function(e){let r="[",i=!0;for(let o of e.values||[])i?i=!1:r+=",",r+=Ws(o);return r+"]"}(n.arrayValue):"mapValue"in n?function(e){let r=Object.keys(e.fields||{}).sort(),i="{",o=!0;for(let a of r)o?o=!1:i+=",",i+="".concat(a,":").concat(Ws(e.fields[a]));return i+"}"}(n.mapValue):$(61005,{value:n})}function Kr(n){switch(he(n)){case 0:case 1:return 4;case 2:return 8;case 3:case 8:return 16;case 4:let t=Ai(n);return t?16+Kr(t):16;case 5:return 2*n.stringValue.length;case 6:return Xt(n.bytesValue).approximateByteSize();case 7:return n.referenceValue.length;case 9:return function(r){return(r.values||[]).reduce((i,o)=>i+Kr(o),0)}(n.arrayValue);case 10:case 11:return function(r){let i=0;return lr(r.fields,(o,a)=>{i+=o.length+Kr(a)}),i}(n.mapValue);default:throw $(13486,{value:n})}}function Qs(n){return!!n&&"integerValue"in n}function ma(n){return!!n&&"arrayValue"in n}function Fu(n){return!!n&&"nullValue"in n}function Mu(n){return!!n&&"doubleValue"in n&&isNaN(Number(n.doubleValue))}function Ds(n){return!!n&&"mapValue"in n}function $l(n){var t,e;return((e=(((t=n==null?void 0:n.mapValue)===null||t===void 0?void 0:t.fields)||{})[Ml])===null||e===void 0?void 0:e.stringValue)===Ul}function $n(n){if(n.geoPointValue)return{geoPointValue:Object.assign({},n.geoPointValue)};if(n.timestampValue&&typeof n.timestampValue=="object")return{timestampValue:Object.assign({},n.timestampValue)};if(n.mapValue){let t={mapValue:{fields:{}}};return lr(n.mapValue.fields,(e,r)=>t.mapValue.fields[e]=$n(r)),t}if(n.arrayValue){let t={arrayValue:{values:[]}};for(let e=0;e<(n.arrayValue.values||[]).length;++e)t.arrayValue.values[e]=$n(n.arrayValue.values[e]);return t}return Object.assign({},n)}function ql(n){return(((n.mapValue||{}).fields||{}).__type__||{}).stringValue===Bl}var ly={mapValue:{fields:{[Ml]:{stringValue:Ul},[Qn]:{arrayValue:{}}}}};var Wt=class n{constructor(t){this.value=t}static empty(){return new n({mapValue:{}})}field(t){if(t.isEmpty())return this.value;{let e=this.value;for(let r=0;r<t.length-1;++r)if(e=(e.mapValue.fields||{})[t.get(r)],!Ds(e))return null;return e=(e.mapValue.fields||{})[t.lastSegment()],e||null}}set(t,e){this.getFieldsMap(t.popLast())[t.lastSegment()]=$n(e)}setAll(t){let e=Ct.emptyPath(),r={},i=[];t.forEach((a,l)=>{if(!e.isImmediateParentOf(l)){let h=this.getFieldsMap(e);this.applyChanges(h,r,i),r={},i=[],e=l.popLast()}a?r[l.lastSegment()]=$n(a):i.push(l.lastSegment())});let o=this.getFieldsMap(e);this.applyChanges(o,r,i)}delete(t){let e=this.field(t.popLast());Ds(e)&&e.mapValue.fields&&delete e.mapValue.fields[t.lastSegment()]}isEqual(t){return Ft(this.value,t.value)}getFieldsMap(t){let e=this.value;e.mapValue.fields||(e.mapValue={fields:{}});for(let r=0;r<t.length;++r){let i=e.mapValue.fields[t.get(r)];Ds(i)&&i.mapValue.fields||(i={mapValue:{fields:{}}},e.mapValue.fields[t.get(r)]=i),e=i}return e.mapValue.fields}applyChanges(t,e,r){lr(e,(i,o)=>t[i]=o);for(let i of r)delete t[i]}clone(){return new n($n(this.value))}};var Vt=class n{constructor(t,e,r,i,o,a,l){this.key=t,this.documentType=e,this.version=r,this.readTime=i,this.createTime=o,this.data=a,this.documentState=l}static newInvalidDocument(t){return new n(t,0,q.min(),q.min(),q.min(),Wt.empty(),0)}static newFoundDocument(t,e,r,i){return new n(t,1,e,q.min(),r,i,0)}static newNoDocument(t,e){return new n(t,2,e,q.min(),q.min(),Wt.empty(),0)}static newUnknownDocument(t,e){return new n(t,3,e,q.min(),q.min(),Wt.empty(),2)}convertToFoundDocument(t,e){return!this.createTime.isEqual(q.min())||this.documentType!==2&&this.documentType!==0||(this.createTime=t),this.version=t,this.documentType=1,this.data=e,this.documentState=0,this}convertToNoDocument(t){return this.version=t,this.documentType=2,this.data=Wt.empty(),this.documentState=0,this}convertToUnknownDocument(t){return this.version=t,this.documentType=3,this.data=Wt.empty(),this.documentState=2,this}setHasCommittedMutations(){return this.documentState=2,this}setHasLocalMutations(){return this.documentState=1,this.version=q.min(),this}setReadTime(t){return this.readTime=t,this}get hasLocalMutations(){return this.documentState===1}get hasCommittedMutations(){return this.documentState===2}get hasPendingWrites(){return this.hasLocalMutations||this.hasCommittedMutations}isValidDocument(){return this.documentType!==0}isFoundDocument(){return this.documentType===1}isNoDocument(){return this.documentType===2}isUnknownDocument(){return this.documentType===3}isEqual(t){return t instanceof n&&this.key.isEqual(t.key)&&this.version.isEqual(t.version)&&this.documentType===t.documentType&&this.documentState===t.documentState&&this.data.isEqual(t.data)}mutableCopy(){return new n(this.key,this.documentType,this.version,this.readTime,this.createTime,this.data.clone(),this.documentState)}toString(){return"Document(".concat(this.key,", ").concat(this.version,", ").concat(JSON.stringify(this.data.value),", {createTime: ").concat(this.createTime,"}), {documentType: ").concat(this.documentType,"}), {documentState: ").concat(this.documentState,"})")}};var tn=class{constructor(t,e){this.position=t,this.inclusive=e}};function Bu(n,t,e){let r=0;for(let i=0;i<n.position.length;i++){let o=t[i],a=n.position[i];if(o.field.isKeyField()?r=U.comparator(U.fromName(a.referenceValue),e.key):r=Ye(a,e.data.field(o.field)),o.dir==="desc"&&(r*=-1),r!==0)break}return r}function Uu(n,t){if(n===null)return t===null;if(t===null||n.inclusive!==t.inclusive||n.position.length!==t.position.length)return!1;for(let e=0;e<n.position.length;e++)if(!Ft(n.position[e],t.position[e]))return!1;return!0}var en=class{constructor(t,e="asc"){this.field=t,this.dir=e}};function Np(n,t){return n.dir===t.dir&&n.field.isEqual(t.field)}var ni=class{},ct=class n extends ni{constructor(t,e,r){super(),this.field=t,this.op=e,this.value=r}static create(t,e,r){return t.isKeyField()?e==="in"||e==="not-in"?this.createKeyFieldInFilter(t,e,r):new Xs(t,e,r):e==="array-contains"?new to(t,r):e==="in"?new eo(t,r):e==="not-in"?new no(t,r):e==="array-contains-any"?new ro(t,r):new n(t,e,r)}static createKeyFieldInFilter(t,e,r){return e==="in"?new Ys(t,r):new Zs(t,r)}matches(t){let e=t.data.field(this.field);return this.op==="!="?e!==null&&e.nullValue===void 0&&this.matchesComparison(Ye(e,this.value)):e!==null&&he(this.value)===he(e)&&this.matchesComparison(Ye(e,this.value))}matchesComparison(t){switch(this.op){case"<":return t<0;case"<=":return t<=0;case"==":return t===0;case"!=":return t!==0;case">":return t>0;case">=":return t>=0;default:return $(47266,{operator:this.op})}}isInequality(){return["<","<=",">",">=","!=","not-in"].indexOf(this.op)>=0}getFlattenedFilters(){return[this]}getFilters(){return[this]}},Mt=class n extends ni{constructor(t,e){super(),this.filters=t,this.op=e,this.he=null}static create(t,e){return new n(t,e)}matches(t){return jl(this)?this.filters.find(e=>!e.matches(t))===void 0:this.filters.find(e=>e.matches(t))!==void 0}getFlattenedFilters(){return this.he!==null||(this.he=this.filters.reduce((t,e)=>t.concat(e.getFlattenedFilters()),[])),this.he}getFilters(){return Object.assign([],this.filters)}};function jl(n){return n.op==="and"}function zl(n){return Op(n)&&jl(n)}function Op(n){for(let t of n.filters)if(t instanceof Mt)return!1;return!0}function Js(n){if(n instanceof ct)return n.field.canonicalString()+n.op.toString()+Ze(n.value);if(zl(n))return n.filters.map(t=>Js(t)).join(",");{let t=n.filters.map(e=>Js(e)).join(",");return"".concat(n.op,"(").concat(t,")")}}function Gl(n,t){return n instanceof ct?function(r,i){return i instanceof ct&&r.op===i.op&&r.field.isEqual(i.field)&&Ft(r.value,i.value)}(n,t):n instanceof Mt?function(r,i){return i instanceof Mt&&r.op===i.op&&r.filters.length===i.filters.length?r.filters.reduce((o,a,l)=>o&&Gl(a,i.filters[l]),!0):!1}(n,t):void $(19439)}function Kl(n){return n instanceof ct?function(e){return"".concat(e.field.canonicalString()," ").concat(e.op," ").concat(Ze(e.value))}(n):n instanceof Mt?function(e){return e.op.toString()+" {"+e.getFilters().map(Kl).join(" ,")+"}"}(n):"Filter"}var Xs=class extends ct{constructor(t,e,r){super(t,e,r),this.key=U.fromName(r.referenceValue)}matches(t){let e=U.comparator(t.key,this.key);return this.matchesComparison(e)}},Ys=class extends ct{constructor(t,e){super(t,"in",e),this.keys=Hl("in",e)}matches(t){return this.keys.some(e=>e.isEqual(t.key))}},Zs=class extends ct{constructor(t,e){super(t,"not-in",e),this.keys=Hl("not-in",e)}matches(t){return!this.keys.some(e=>e.isEqual(t.key))}};function Hl(n,t){var e;return(((e=t.arrayValue)===null||e===void 0?void 0:e.values)||[]).map(r=>U.fromName(r.referenceValue))}var to=class extends ct{constructor(t,e){super(t,"array-contains",e)}matches(t){let e=t.data.field(this.field);return ma(e)&&Jn(e.arrayValue,this.value)}},eo=class extends ct{constructor(t,e){super(t,"in",e)}matches(t){let e=t.data.field(this.field);return e!==null&&Jn(this.value.arrayValue,e)}},no=class extends ct{constructor(t,e){super(t,"not-in",e)}matches(t){if(Jn(this.value.arrayValue,{nullValue:"NULL_VALUE"}))return!1;let e=t.data.field(this.field);return e!==null&&e.nullValue===void 0&&!Jn(this.value.arrayValue,e)}},ro=class extends ct{constructor(t,e){super(t,"array-contains-any",e)}matches(t){let e=t.data.field(this.field);return!(!ma(e)||!e.arrayValue.values)&&e.arrayValue.values.some(r=>Jn(this.value.arrayValue,r))}};var io=class{constructor(t,e=null,r=[],i=[],o=null,a=null,l=null){this.path=t,this.collectionGroup=e,this.orderBy=r,this.filters=i,this.limit=o,this.startAt=a,this.endAt=l,this.Pe=null}};function $u(n,t=null,e=[],r=[],i=null,o=null,a=null){return new io(n,t,e,r,i,o,a)}function ga(n){let t=H(n);if(t.Pe===null){let e=t.path.canonicalString();t.collectionGroup!==null&&(e+="|cg:"+t.collectionGroup),e+="|f:",e+=t.filters.map(r=>Js(r)).join(","),e+="|ob:",e+=t.orderBy.map(r=>function(o){return o.field.canonicalString()+o.dir}(r)).join(","),Ti(t.limit)||(e+="|l:",e+=t.limit),t.startAt&&(e+="|lb:",e+=t.startAt.inclusive?"b:":"a:",e+=t.startAt.position.map(r=>Ze(r)).join(",")),t.endAt&&(e+="|ub:",e+=t.endAt.inclusive?"a:":"b:",e+=t.endAt.position.map(r=>Ze(r)).join(",")),t.Pe=e}return t.Pe}function ya(n,t){if(n.limit!==t.limit||n.orderBy.length!==t.orderBy.length)return!1;for(let e=0;e<n.orderBy.length;e++)if(!Np(n.orderBy[e],t.orderBy[e]))return!1;if(n.filters.length!==t.filters.length)return!1;for(let e=0;e<n.filters.length;e++)if(!Gl(n.filters[e],t.filters[e]))return!1;return n.collectionGroup===t.collectionGroup&&!!n.path.isEqual(t.path)&&!!Uu(n.startAt,t.startAt)&&Uu(n.endAt,t.endAt)}function so(n){return U.isDocumentKey(n.path)&&n.collectionGroup===null&&n.filters.length===0}var nn=class{constructor(t,e=null,r=[],i=[],o=null,a="F",l=null,h=null){this.path=t,this.collectionGroup=e,this.explicitOrderBy=r,this.filters=i,this.limit=o,this.limitType=a,this.startAt=l,this.endAt=h,this.Te=null,this.Ie=null,this.de=null,this.startAt,this.endAt}};function Lp(n,t,e,r,i,o,a,l){return new nn(n,t,e,r,i,o,a,l)}function _a(n){return new nn(n)}function qu(n){return n.filters.length===0&&n.limit===null&&n.startAt==null&&n.endAt==null&&(n.explicitOrderBy.length===0||n.explicitOrderBy.length===1&&n.explicitOrderBy[0].field.isKeyField())}function Fp(n){return n.collectionGroup!==null}function qn(n){let t=H(n);if(t.Te===null){t.Te=[];let e=new Set;for(let o of t.explicitOrderBy)t.Te.push(o),e.add(o.field.canonicalString());let r=t.explicitOrderBy.length>0?t.explicitOrderBy[t.explicitOrderBy.length-1].dir:"asc";(function(a){let l=new lt(Ct.comparator);return a.filters.forEach(h=>{h.getFlattenedFilters().forEach(f=>{f.isInequality()&&(l=l.add(f.field))})}),l})(t).forEach(o=>{e.has(o.canonicalString())||o.isKeyField()||t.Te.push(new en(o,r))}),e.has(Ct.keyField().canonicalString())||t.Te.push(new en(Ct.keyField(),r))}return t.Te}function Lt(n){let t=H(n);return t.Ie||(t.Ie=Mp(t,qn(n))),t.Ie}function Mp(n,t){if(n.limitType==="F")return $u(n.path,n.collectionGroup,t,n.filters,n.limit,n.startAt,n.endAt);{t=t.map(i=>{let o=i.dir==="desc"?"asc":"desc";return new en(i.field,o)});let e=n.endAt?new tn(n.endAt.position,n.endAt.inclusive):null,r=n.startAt?new tn(n.startAt.position,n.startAt.inclusive):null;return $u(n.path,n.collectionGroup,t,n.filters,n.limit,e,r)}}function oo(n,t,e){return new nn(n.path,n.collectionGroup,n.explicitOrderBy.slice(),n.filters.slice(),t,e,n.startAt,n.endAt)}function xi(n,t){return ya(Lt(n),Lt(t))&&n.limitType===t.limitType}function Wl(n){return"".concat(ga(Lt(n)),"|lt:").concat(n.limitType)}function Be(n){return"Query(target=".concat(function(e){let r=e.path.canonicalString();return e.collectionGroup!==null&&(r+=" collectionGroup="+e.collectionGroup),e.filters.length>0&&(r+=", filters: [".concat(e.filters.map(i=>Kl(i)).join(", "),"]")),Ti(e.limit)||(r+=", limit: "+e.limit),e.orderBy.length>0&&(r+=", orderBy: [".concat(e.orderBy.map(i=>function(a){return"".concat(a.field.canonicalString()," (").concat(a.dir,")")}(i)).join(", "),"]")),e.startAt&&(r+=", startAt: ",r+=e.startAt.inclusive?"b:":"a:",r+=e.startAt.position.map(i=>Ze(i)).join(",")),e.endAt&&(r+=", endAt: ",r+=e.endAt.inclusive?"a:":"b:",r+=e.endAt.position.map(i=>Ze(i)).join(",")),"Target(".concat(r,")")}(Lt(n)),"; limitType=").concat(n.limitType,")")}function Si(n,t){return t.isFoundDocument()&&function(r,i){let o=i.key.path;return r.collectionGroup!==null?i.key.hasCollectionId(r.collectionGroup)&&r.path.isPrefixOf(o):U.isDocumentKey(r.path)?r.path.isEqual(o):r.path.isImmediateParentOf(o)}(n,t)&&function(r,i){for(let o of qn(r))if(!o.field.isKeyField()&&i.data.field(o.field)===null)return!1;return!0}(n,t)&&function(r,i){for(let o of r.filters)if(!o.matches(i))return!1;return!0}(n,t)&&function(r,i){return!(r.startAt&&!function(a,l,h){let f=Bu(a,l,h);return a.inclusive?f<=0:f<0}(r.startAt,qn(r),i)||r.endAt&&!function(a,l,h){let f=Bu(a,l,h);return a.inclusive?f>=0:f>0}(r.endAt,qn(r),i))}(n,t)}function Bp(n){return n.collectionGroup||(n.path.length%2==1?n.path.lastSegment():n.path.get(n.path.length-2))}function Ql(n){return(t,e)=>{let r=!1;for(let i of qn(n)){let o=Up(i,t,e);if(o!==0)return o;r=r||i.field.isKeyField()}return 0}}function Up(n,t,e){let r=n.field.isKeyField()?U.comparator(t.key,e.key):function(o,a,l){let h=a.data.field(o),f=l.data.field(o);return h!==null&&f!==null?Ye(h,f):$(42886)}(n.field,t,e);switch(n.dir){case"asc":return r;case"desc":return-1*r;default:return $(19790,{direction:n.dir})}}var Yt=class{constructor(t,e){this.mapKeyFn=t,this.equalsFn=e,this.inner={},this.innerSize=0}get(t){let e=this.mapKeyFn(t),r=this.inner[e];if(r!==void 0){for(let[i,o]of r)if(this.equalsFn(i,t))return o}}has(t){return this.get(t)!==void 0}set(t,e){let r=this.mapKeyFn(t),i=this.inner[r];if(i===void 0)return this.inner[r]=[[t,e]],void this.innerSize++;for(let o=0;o<i.length;o++)if(this.equalsFn(i[o][0],t))return void(i[o]=[t,e]);i.push([t,e]),this.innerSize++}delete(t){let e=this.mapKeyFn(t),r=this.inner[e];if(r===void 0)return!1;for(let i=0;i<r.length;i++)if(this.equalsFn(r[i][0],t))return r.length===1?delete this.inner[e]:r.splice(i,1),this.innerSize--,!0;return!1}forEach(t){lr(this.inner,(e,r)=>{for(let[i,o]of r)t(i,o)})}isEmpty(){return Vp(this.inner)}size(){return this.innerSize}};var $p=new rt(U.comparator);function de(){return $p}var Jl=new rt(U.comparator);function Un(...n){let t=Jl;for(let e of n)t=t.insert(e.key,e);return t}function qp(n){let t=Jl;return n.forEach((e,r)=>t=t.insert(e,r.overlayedDocument)),t}function Ee(){return jn()}function Xl(){return jn()}function jn(){return new Yt(n=>n.toString(),(n,t)=>n.isEqual(t))}var hy=new rt(U.comparator),jp=new lt(U.comparator);function W(...n){let t=jp;for(let e of n)t=t.add(e);return t}var zp=new lt(z);function Gp(){return zp}function Kp(n,t){if(n.useProto3Json){if(isNaN(t))return{doubleValue:"NaN"};if(t===1/0)return{doubleValue:"Infinity"};if(t===-1/0)return{doubleValue:"-Infinity"}}return{doubleValue:Xr(t)?"-0":t}}function Hp(n){return{integerValue:""+n}}var rn=class{constructor(){this._=void 0}};function Wp(n,t,e){return n instanceof Xn?function(i,o){let a={fields:{[Ol]:{stringValue:Nl},[Fl]:{timestampValue:{seconds:i.seconds,nanos:i.nanoseconds}}}};return o&&pa(o)&&(o=Ai(o)),o&&(a.fields[Ll]=o),{mapValue:a}}(e,t):n instanceof sn?Yl(n,t):n instanceof on?Zl(n,t):function(i,o){let a=Jp(i,o),l=ju(a)+ju(i.Ee);return Qs(a)&&Qs(i.Ee)?Hp(l):Kp(i.serializer,l)}(n,t)}function Qp(n,t,e){return n instanceof sn?Yl(n,t):n instanceof on?Zl(n,t):e}function Jp(n,t){return n instanceof Yn?function(r){return Qs(r)||function(o){return!!o&&"doubleValue"in o}(r)}(t)?t:{integerValue:0}:null}var Xn=class extends rn{},sn=class extends rn{constructor(t){super(),this.elements=t}};function Yl(n,t){let e=th(t);for(let r of n.elements)e.some(i=>Ft(i,r))||e.push(r);return{arrayValue:{values:e}}}var on=class extends rn{constructor(t){super(),this.elements=t}};function Zl(n,t){let e=th(t);for(let r of n.elements)e=e.filter(i=>!Ft(i,r));return{arrayValue:{values:e}}}var Yn=class extends rn{constructor(t,e){super(),this.serializer=t,this.Ee=e}};function ju(n){return Z(n.integerValue||n.doubleValue)}function th(n){return ma(n)&&n.arrayValue.values?n.arrayValue.values.slice():[]}function Xp(n,t){return n.field.isEqual(t.field)&&function(r,i){return r instanceof sn&&i instanceof sn||r instanceof on&&i instanceof on?Je(r.elements,i.elements,Ft):r instanceof Yn&&i instanceof Yn?Ft(r.Ee,i.Ee):r instanceof Xn&&i instanceof Xn}(n.transform,t.transform)}var zn=class n{constructor(t,e){this.updateTime=t,this.exists=e}static none(){return new n}static exists(t){return new n(void 0,t)}static updateTime(t){return new n(t)}get isNone(){return this.updateTime===void 0&&this.exists===void 0}isEqual(t){return this.exists===t.exists&&(this.updateTime?!!t.updateTime&&this.updateTime.isEqual(t.updateTime):!t.updateTime)}};function Hr(n,t){return n.updateTime!==void 0?t.isFoundDocument()&&t.version.isEqual(n.updateTime):n.exists===void 0||n.exists===t.isFoundDocument()}var Zn=class{};function eh(n,t){if(!n.hasLocalMutations||t&&t.fields.length===0)return null;if(t===null)return n.isNoDocument()?new ao(n.key,zn.none()):new tr(n.key,n.data,zn.none());{let e=n.data,r=Wt.empty(),i=new lt(Ct.comparator);for(let o of t.fields)if(!i.has(o)){let a=e.field(o);a===null&&o.length>1&&(o=o.popLast(),a=e.field(o)),a===null?r.delete(o):r.set(o,a),i=i.add(o)}return new an(n.key,r,new be(i.toArray()),zn.none())}}function Yp(n,t,e){n instanceof tr?function(i,o,a){let l=i.value.clone(),h=Gu(i.fieldTransforms,o,a.transformResults);l.setAll(h),o.convertToFoundDocument(a.version,l).setHasCommittedMutations()}(n,t,e):n instanceof an?function(i,o,a){if(!Hr(i.precondition,o))return void o.convertToUnknownDocument(a.version);let l=Gu(i.fieldTransforms,o,a.transformResults),h=o.data;h.setAll(nh(i)),h.setAll(l),o.convertToFoundDocument(a.version,h).setHasCommittedMutations()}(n,t,e):function(i,o,a){o.convertToNoDocument(a.version).setHasCommittedMutations()}(0,t,e)}function Gn(n,t,e,r){return n instanceof tr?function(o,a,l,h){if(!Hr(o.precondition,a))return l;let f=o.value.clone(),y=Ku(o.fieldTransforms,h,a);return f.setAll(y),a.convertToFoundDocument(a.version,f).setHasLocalMutations(),null}(n,t,e,r):n instanceof an?function(o,a,l,h){if(!Hr(o.precondition,a))return l;let f=Ku(o.fieldTransforms,h,a),y=a.data;return y.setAll(nh(o)),y.setAll(f),a.convertToFoundDocument(a.version,y).setHasLocalMutations(),l===null?null:l.unionWith(o.fieldMask.fields).unionWith(o.fieldTransforms.map(w=>w.field))}(n,t,e,r):function(o,a,l){return Hr(o.precondition,a)?(a.convertToNoDocument(a.version).setHasLocalMutations(),null):l}(n,t,e)}function zu(n,t){return n.type===t.type&&!!n.key.isEqual(t.key)&&!!n.precondition.isEqual(t.precondition)&&!!function(r,i){return r===void 0&&i===void 0||!(!r||!i)&&Je(r,i,(o,a)=>Xp(o,a))}(n.fieldTransforms,t.fieldTransforms)&&(n.type===0?n.value.isEqual(t.value):n.type!==1||n.data.isEqual(t.data)&&n.fieldMask.isEqual(t.fieldMask))}var tr=class extends Zn{constructor(t,e,r,i=[]){super(),this.key=t,this.value=e,this.precondition=r,this.fieldTransforms=i,this.type=0}getFieldMask(){return null}},an=class extends Zn{constructor(t,e,r,i,o=[]){super(),this.key=t,this.data=e,this.fieldMask=r,this.precondition=i,this.fieldTransforms=o,this.type=1}getFieldMask(){return this.fieldMask}};function nh(n){let t=new Map;return n.fieldMask.fields.forEach(e=>{if(!e.isEmpty()){let r=n.data.field(e);t.set(e,r)}}),t}function Gu(n,t,e){let r=new Map;tt(n.length===e.length,32656,{Ae:e.length,Re:n.length});for(let i=0;i<e.length;i++){let o=n[i],a=o.transform,l=t.data.field(o.field);r.set(o.field,Qp(a,l,e[i]))}return r}function Ku(n,t,e){let r=new Map;for(let i of n){let o=i.transform,a=e.data.field(i.field);r.set(i.field,Wp(o,a,t))}return r}var ao=class extends Zn{constructor(t,e){super(),this.key=t,this.precondition=e,this.type=2,this.fieldTransforms=[]}getFieldMask(){return null}};var co=class{constructor(t,e,r,i){this.batchId=t,this.localWriteTime=e,this.baseMutations=r,this.mutations=i}applyToRemoteDocument(t,e){let r=e.mutationResults;for(let i=0;i<this.mutations.length;i++){let o=this.mutations[i];o.key.isEqual(t.key)&&Yp(o,t,r[i])}}applyToLocalView(t,e){for(let r of this.baseMutations)r.key.isEqual(t.key)&&(e=Gn(r,t,e,this.localWriteTime));for(let r of this.mutations)r.key.isEqual(t.key)&&(e=Gn(r,t,e,this.localWriteTime));return e}applyToLocalDocumentSet(t,e){let r=Xl();return this.mutations.forEach(i=>{let o=t.get(i.key),a=o.overlayedDocument,l=this.applyToLocalView(a,o.mutatedFields);l=e.has(i.key)?null:l;let h=eh(a,l);h!==null&&r.set(i.key,h),a.isValidDocument()||a.convertToNoDocument(q.min())}),r}keys(){return this.mutations.reduce((t,e)=>t.add(e.key),W())}isEqual(t){return this.batchId===t.batchId&&Je(this.mutations,t.mutations,(e,r)=>zu(e,r))&&Je(this.baseMutations,t.baseMutations,(e,r)=>zu(e,r))}};var uo=class{constructor(t,e){this.largestBatchId=t,this.mutation=e}getKey(){return this.mutation.key}isEqual(t){return t!==null&&this.mutation===t.mutation}toString(){return"Overlay{\n      largestBatchId: ".concat(this.largestBatchId,",\n      mutation: ").concat(this.mutation.toString(),"\n    }")}};var lo=class{constructor(t,e){this.count=t,this.unchangedNames=e}};var st,K;function rh(n){if(n===void 0)return Qt("GRPC error has no .code"),R.UNKNOWN;switch(n){case st.OK:return R.OK;case st.CANCELLED:return R.CANCELLED;case st.UNKNOWN:return R.UNKNOWN;case st.DEADLINE_EXCEEDED:return R.DEADLINE_EXCEEDED;case st.RESOURCE_EXHAUSTED:return R.RESOURCE_EXHAUSTED;case st.INTERNAL:return R.INTERNAL;case st.UNAVAILABLE:return R.UNAVAILABLE;case st.UNAUTHENTICATED:return R.UNAUTHENTICATED;case st.INVALID_ARGUMENT:return R.INVALID_ARGUMENT;case st.NOT_FOUND:return R.NOT_FOUND;case st.ALREADY_EXISTS:return R.ALREADY_EXISTS;case st.PERMISSION_DENIED:return R.PERMISSION_DENIED;case st.FAILED_PRECONDITION:return R.FAILED_PRECONDITION;case st.ABORTED:return R.ABORTED;case st.OUT_OF_RANGE:return R.OUT_OF_RANGE;case st.UNIMPLEMENTED:return R.UNIMPLEMENTED;case st.DATA_LOSS:return R.DATA_LOSS;default:return $(39323,{code:n})}}(K=st||(st={}))[K.OK=0]="OK",K[K.CANCELLED=1]="CANCELLED",K[K.UNKNOWN=2]="UNKNOWN",K[K.INVALID_ARGUMENT=3]="INVALID_ARGUMENT",K[K.DEADLINE_EXCEEDED=4]="DEADLINE_EXCEEDED",K[K.NOT_FOUND=5]="NOT_FOUND",K[K.ALREADY_EXISTS=6]="ALREADY_EXISTS",K[K.PERMISSION_DENIED=7]="PERMISSION_DENIED",K[K.UNAUTHENTICATED=16]="UNAUTHENTICATED",K[K.RESOURCE_EXHAUSTED=8]="RESOURCE_EXHAUSTED",K[K.FAILED_PRECONDITION=9]="FAILED_PRECONDITION",K[K.ABORTED=10]="ABORTED",K[K.OUT_OF_RANGE=11]="OUT_OF_RANGE",K[K.UNIMPLEMENTED=12]="UNIMPLEMENTED",K[K.INTERNAL=13]="INTERNAL",K[K.UNAVAILABLE=14]="UNAVAILABLE",K[K.DATA_LOSS=15]="DATA_LOSS";var Hu=null;var Zp=new Kt([4294967295,4294967295],0);function Wu(n){let t=vl().encode(n),e=new Ss;return e.update(t),new Uint8Array(e.digest())}function Qu(n){let t=new DataView(n.buffer),e=t.getUint32(0,!0),r=t.getUint32(4,!0),i=t.getUint32(8,!0),o=t.getUint32(12,!0);return[new Kt([e,r],0),new Kt([i,o],0)]}var ho=class n{constructor(t,e,r){if(this.bitmap=t,this.padding=e,this.hashCount=r,e<0||e>=8)throw new Ie("Invalid padding: ".concat(e));if(r<0)throw new Ie("Invalid hash count: ".concat(r));if(t.length>0&&this.hashCount===0)throw new Ie("Invalid hash count: ".concat(r));if(t.length===0&&e!==0)throw new Ie("Invalid padding when bitmap length is 0: ".concat(e));this.fe=8*t.length-e,this.ge=Kt.fromNumber(this.fe)}pe(t,e,r){let i=t.add(e.multiply(Kt.fromNumber(r)));return i.compare(Zp)===1&&(i=new Kt([i.getBits(0),i.getBits(1)],0)),i.modulo(this.ge).toNumber()}ye(t){return!!(this.bitmap[Math.floor(t/8)]&1<<t%8)}mightContain(t){if(this.fe===0)return!1;let e=Wu(t),[r,i]=Qu(e);for(let o=0;o<this.hashCount;o++){let a=this.pe(r,i,o);if(!this.ye(a))return!1}return!0}static create(t,e,r){let i=t%8==0?0:8-t%8,o=new Uint8Array(Math.ceil(t/8)),a=new n(o,i,e);return r.forEach(l=>a.insert(l)),a}insert(t){if(this.fe===0)return;let e=Wu(t),[r,i]=Qu(e);for(let o=0;o<this.hashCount;o++){let a=this.pe(r,i,o);this.we(a)}}we(t){let e=Math.floor(t/8),r=t%8;this.bitmap[e]|=1<<r}},Ie=class extends Error{constructor(){super(...arguments),this.name="BloomFilterError"}};var ri=class n{constructor(t,e,r,i,o){this.snapshotVersion=t,this.targetChanges=e,this.targetMismatches=r,this.documentUpdates=i,this.resolvedLimboDocuments=o}static createSynthesizedRemoteEventForCurrentChange(t,e,r){let i=new Map;return i.set(t,er.createSynthesizedTargetChangeForCurrentChange(t,e,r)),new n(q.min(),i,new rt(z),de(),W())}},er=class n{constructor(t,e,r,i,o){this.resumeToken=t,this.current=e,this.addedDocuments=r,this.modifiedDocuments=i,this.removedDocuments=o}static createSynthesizedTargetChangeForCurrentChange(t,e,r){return new n(r,e,W(),W(),W())}};var je=class{constructor(t,e,r,i){this.Se=t,this.removedTargetIds=e,this.key=r,this.be=i}},ii=class{constructor(t,e){this.targetId=t,this.De=e}},si=class{constructor(t,e,r=yt.EMPTY_BYTE_STRING,i=null){this.state=t,this.targetIds=e,this.resumeToken=r,this.cause=i}},oi=class{constructor(){this.ve=0,this.Ce=Ju(),this.Fe=yt.EMPTY_BYTE_STRING,this.Me=!1,this.xe=!0}get current(){return this.Me}get resumeToken(){return this.Fe}get Oe(){return this.ve!==0}get Ne(){return this.xe}Be(t){t.approximateByteSize()>0&&(this.xe=!0,this.Fe=t)}Le(){let t=W(),e=W(),r=W();return this.Ce.forEach((i,o)=>{switch(o){case 0:t=t.add(i);break;case 2:e=e.add(i);break;case 1:r=r.add(i);break;default:$(38017,{changeType:o})}}),new er(this.Fe,this.Me,t,e,r)}ke(){this.xe=!1,this.Ce=Ju()}qe(t,e){this.xe=!0,this.Ce=this.Ce.insert(t,e)}Qe(t){this.xe=!0,this.Ce=this.Ce.remove(t)}$e(){this.ve+=1}Ue(){this.ve-=1,tt(this.ve>=0,3241,{ve:this.ve})}Ke(){this.xe=!0,this.Me=!0}},fo=class{constructor(t){this.We=t,this.Ge=new Map,this.ze=de(),this.je=jr(),this.Je=jr(),this.He=new rt(z)}Ye(t){for(let e of t.Se)t.be&&t.be.isFoundDocument()?this.Ze(e,t.be):this.Xe(e,t.key,t.be);for(let e of t.removedTargetIds)this.Xe(e,t.key,t.be)}et(t){this.forEachTarget(t,e=>{let r=this.tt(e);switch(t.state){case 0:this.nt(e)&&r.Be(t.resumeToken);break;case 1:r.Ue(),r.Oe||r.ke(),r.Be(t.resumeToken);break;case 2:r.Ue(),r.Oe||this.removeTarget(e);break;case 3:this.nt(e)&&(r.Ke(),r.Be(t.resumeToken));break;case 4:this.nt(e)&&(this.rt(e),r.Be(t.resumeToken));break;default:$(56790,{state:t.state})}})}forEachTarget(t,e){t.targetIds.length>0?t.targetIds.forEach(e):this.Ge.forEach((r,i)=>{this.nt(i)&&e(i)})}it(t){let e=t.targetId,r=t.De.count,i=this.st(e);if(i){let o=i.target;if(so(o))if(r===0){let a=new U(o.path);this.Xe(e,a,Vt.newNoDocument(a,q.min()))}else tt(r===1,20013,{expectedCount:r});else{let a=this.ot(e);if(a!==r){let l=this._t(t),h=l?this.ut(l,t,a):1;if(h!==0){this.rt(e);let f=h===2?"TargetPurposeExistenceFilterMismatchBloom":"TargetPurposeExistenceFilterMismatch";this.He=this.He.insert(e,f)}Hu==null||Hu.ct(function(y,w,E,x,C){var N,V,B,k,O,D;let j={localCacheCount:y,existenceFilterCount:w.count,databaseId:E.database,projectId:E.projectId},F=w.unchangedNames;return F&&(j.bloomFilter={applied:C===0,hashCount:(N=F==null?void 0:F.hashCount)!==null&&N!==void 0?N:0,bitmapLength:(k=(B=(V=F==null?void 0:F.bits)===null||V===void 0?void 0:V.bitmap)===null||B===void 0?void 0:B.length)!==null&&k!==void 0?k:0,padding:(D=(O=F==null?void 0:F.bits)===null||O===void 0?void 0:O.padding)!==null&&D!==void 0?D:0,mightContain:v=>{var p;return(p=x==null?void 0:x.mightContain(v))!==null&&p!==void 0&&p}}),j}(a,t.De,this.We.lt(),l,h))}}}}_t(t){let e=t.De.unchangedNames;if(!e||!e.bits)return null;let{bits:{bitmap:r="",padding:i=0},hashCount:o=0}=e,a,l;try{a=Xt(r).toUint8Array()}catch(h){if(h instanceof Zr)return le("Decoding the base64 bloom filter in existence filter failed ("+h.message+"); ignoring the bloom filter and falling back to full re-query."),null;throw h}try{l=new ho(a,i,o)}catch(h){return le(h instanceof Ie?"BloomFilter error: ":"Applying bloom filter failed: ",h),null}return l.fe===0?null:l}ut(t,e,r){return e.De.count===r-this.ht(t,e.targetId)?0:2}ht(t,e){let r=this.We.getRemoteKeysForTarget(e),i=0;return r.forEach(o=>{let a=this.We.lt(),l="projects/".concat(a.projectId,"/databases/").concat(a.database,"/documents/").concat(o.path.canonicalString());t.mightContain(l)||(this.Xe(e,o,null),i++)}),i}Pt(t){let e=new Map;this.Ge.forEach((o,a)=>{let l=this.st(a);if(l){if(o.current&&so(l.target)){let h=new U(l.target.path);this.Tt(h).has(a)||this.It(a,h)||this.Xe(a,h,Vt.newNoDocument(h,t))}o.Ne&&(e.set(a,o.Le()),o.ke())}});let r=W();this.Je.forEach((o,a)=>{let l=!0;a.forEachWhile(h=>{let f=this.st(h);return!f||f.purpose==="TargetPurposeLimboResolution"||(l=!1,!1)}),l&&(r=r.add(o))}),this.ze.forEach((o,a)=>a.setReadTime(t));let i=new ri(t,e,this.He,this.ze,r);return this.ze=de(),this.je=jr(),this.Je=jr(),this.He=new rt(z),i}Ze(t,e){if(!this.nt(t))return;let r=this.It(t,e.key)?2:0;this.tt(t).qe(e.key,r),this.ze=this.ze.insert(e.key,e),this.je=this.je.insert(e.key,this.Tt(e.key).add(t)),this.Je=this.Je.insert(e.key,this.dt(e.key).add(t))}Xe(t,e,r){if(!this.nt(t))return;let i=this.tt(t);this.It(t,e)?i.qe(e,1):i.Qe(e),this.Je=this.Je.insert(e,this.dt(e).delete(t)),this.Je=this.Je.insert(e,this.dt(e).add(t)),r&&(this.ze=this.ze.insert(e,r))}removeTarget(t){this.Ge.delete(t)}ot(t){let e=this.tt(t).Le();return this.We.getRemoteKeysForTarget(t).size+e.addedDocuments.size-e.removedDocuments.size}$e(t){this.tt(t).$e()}tt(t){let e=this.Ge.get(t);return e||(e=new oi,this.Ge.set(t,e)),e}dt(t){let e=this.Je.get(t);return e||(e=new lt(z),this.Je=this.Je.insert(t,e)),e}Tt(t){let e=this.je.get(t);return e||(e=new lt(z),this.je=this.je.insert(t,e)),e}nt(t){let e=this.st(t)!==null;return e||L("WatchChangeAggregator","Detected inactive target",t),e}st(t){let e=this.Ge.get(t);return e&&e.Oe?null:this.We.Et(t)}rt(t){this.Ge.set(t,new oi),this.We.getRemoteKeysForTarget(t).forEach(e=>{this.Xe(t,e,null)})}It(t,e){return this.We.getRemoteKeysForTarget(t).has(e)}};function jr(){return new rt(U.comparator)}function Ju(){return new rt(U.comparator)}var tm={asc:"ASCENDING",desc:"DESCENDING"},em={"<":"LESS_THAN","<=":"LESS_THAN_OR_EQUAL",">":"GREATER_THAN",">=":"GREATER_THAN_OR_EQUAL","==":"EQUAL","!=":"NOT_EQUAL","array-contains":"ARRAY_CONTAINS",in:"IN","not-in":"NOT_IN","array-contains-any":"ARRAY_CONTAINS_ANY"},nm={and:"AND",or:"OR"},po=class{constructor(t,e){this.databaseId=t,this.useProto3Json=e}};function mo(n,t){return n.useProto3Json||Ti(t)?t:{value:t}}function rm(n,t){return n.useProto3Json?"".concat(new Date(1e3*t.seconds).toISOString().replace(/\.\d*/,"").replace("Z",""),".").concat(("000000000"+t.nanoseconds).slice(-9),"Z"):{seconds:""+t.seconds,nanos:t.nanoseconds}}function im(n,t){return n.useProto3Json?t.toBase64():t.toUint8Array()}function ze(n){return tt(!!n,49232),q.fromTimestamp(function(e){let r=Jt(e);return new wt(r.seconds,r.nanos)}(n))}function sm(n,t){return go(n,t).canonicalString()}function go(n,t){let e=function(i){return new nt(["projects",i.projectId,"databases",i.database])}(n).child("documents");return t===void 0?e:e.child(t)}function ih(n){let t=nt.fromString(n);return tt(uh(t),10190,{key:t.toString()}),t}function Ns(n,t){let e=ih(t);if(e.get(1)!==n.databaseId.projectId)throw new M(R.INVALID_ARGUMENT,"Tried to deserialize key from different project: "+e.get(1)+" vs "+n.databaseId.projectId);if(e.get(3)!==n.databaseId.database)throw new M(R.INVALID_ARGUMENT,"Tried to deserialize key from different database: "+e.get(3)+" vs "+n.databaseId.database);return new U(oh(e))}function sh(n,t){return sm(n.databaseId,t)}function om(n){let t=ih(n);return t.length===4?nt.emptyPath():oh(t)}function Xu(n){return new nt(["projects",n.databaseId.projectId,"databases",n.databaseId.database]).canonicalString()}function oh(n){return tt(n.length>4&&n.get(4)==="documents",29091,{key:n.toString()}),n.popFirst(5)}function am(n,t){let e;if("targetChange"in t){t.targetChange;let r=function(f){return f==="NO_CHANGE"?0:f==="ADD"?1:f==="REMOVE"?2:f==="CURRENT"?3:f==="RESET"?4:$(39313,{state:f})}(t.targetChange.targetChangeType||"NO_CHANGE"),i=t.targetChange.targetIds||[],o=function(f,y){return f.useProto3Json?(tt(y===void 0||typeof y=="string",58123),yt.fromBase64String(y||"")):(tt(y===void 0||y instanceof Buffer||y instanceof Uint8Array,16193),yt.fromUint8Array(y||new Uint8Array))}(n,t.targetChange.resumeToken),a=t.targetChange.cause,l=a&&function(f){let y=f.code===void 0?R.UNKNOWN:rh(f.code);return new M(y,f.message||"")}(a);e=new si(r,i,o,l||null)}else if("documentChange"in t){t.documentChange;let r=t.documentChange;r.document,r.document.name,r.document.updateTime;let i=Ns(n,r.document.name),o=ze(r.document.updateTime),a=r.document.createTime?ze(r.document.createTime):q.min(),l=new Wt({mapValue:{fields:r.document.fields}}),h=Vt.newFoundDocument(i,o,a,l),f=r.targetIds||[],y=r.removedTargetIds||[];e=new je(f,y,h.key,h)}else if("documentDelete"in t){t.documentDelete;let r=t.documentDelete;r.document;let i=Ns(n,r.document),o=r.readTime?ze(r.readTime):q.min(),a=Vt.newNoDocument(i,o),l=r.removedTargetIds||[];e=new je([],l,a.key,a)}else if("documentRemove"in t){t.documentRemove;let r=t.documentRemove;r.document;let i=Ns(n,r.document),o=r.removedTargetIds||[];e=new je([],o,i,null)}else{if(!("filter"in t))return $(11601,{At:t});{t.filter;let r=t.filter;r.targetId;let{count:i=0,unchangedNames:o}=r,a=new lo(i,o),l=r.targetId;e=new ii(l,a)}}return e}function cm(n,t){return{documents:[sh(n,t.path)]}}function um(n,t){let e={structuredQuery:{}},r=t.path,i;t.collectionGroup!==null?(i=r,e.structuredQuery.from=[{collectionId:t.collectionGroup,allDescendants:!0}]):(i=r.popLast(),e.structuredQuery.from=[{collectionId:r.lastSegment()}]),e.parent=sh(n,i);let o=function(f){if(f.length!==0)return ch(Mt.create(f,"and"))}(t.filters);o&&(e.structuredQuery.where=o);let a=function(f){if(f.length!==0)return f.map(y=>function(E){return{field:Ue(E.field),direction:dm(E.dir)}}(y))}(t.orderBy);a&&(e.structuredQuery.orderBy=a);let l=mo(n,t.limit);return l!==null&&(e.structuredQuery.limit=l),t.startAt&&(e.structuredQuery.startAt=function(f){return{before:f.inclusive,values:f.position}}(t.startAt)),t.endAt&&(e.structuredQuery.endAt=function(f){return{before:!f.inclusive,values:f.position}}(t.endAt)),{Vt:e,parent:i}}function lm(n){let t=om(n.parent),e=n.structuredQuery,r=e.from?e.from.length:0,i=null;if(r>0){tt(r===1,65062);let y=e.from[0];y.allDescendants?i=y.collectionId:t=t.child(y.collectionId)}let o=[];e.where&&(o=function(w){let E=ah(w);return E instanceof Mt&&zl(E)?E.getFilters():[E]}(e.where));let a=[];e.orderBy&&(a=function(w){return w.map(E=>function(C){return new en($e(C.field),function(V){switch(V){case"ASCENDING":return"asc";case"DESCENDING":return"desc";default:return}}(C.direction))}(E))}(e.orderBy));let l=null;e.limit&&(l=function(w){let E;return E=typeof w=="object"?w.value:w,Ti(E)?null:E}(e.limit));let h=null;e.startAt&&(h=function(w){let E=!!w.before,x=w.values||[];return new tn(x,E)}(e.startAt));let f=null;return e.endAt&&(f=function(w){let E=!w.before,x=w.values||[];return new tn(x,E)}(e.endAt)),Lp(t,i,a,o,l,"F",h,f)}function hm(n,t){let e=function(i){switch(i){case"TargetPurposeListen":return null;case"TargetPurposeExistenceFilterMismatch":return"existence-filter-mismatch";case"TargetPurposeExistenceFilterMismatchBloom":return"existence-filter-mismatch-bloom";case"TargetPurposeLimboResolution":return"limbo-document";default:return $(28987,{purpose:i})}}(t.purpose);return e==null?null:{"goog-listen-tags":e}}function ah(n){return n.unaryFilter!==void 0?function(e){switch(e.unaryFilter.op){case"IS_NAN":let r=$e(e.unaryFilter.field);return ct.create(r,"==",{doubleValue:NaN});case"IS_NULL":let i=$e(e.unaryFilter.field);return ct.create(i,"==",{nullValue:"NULL_VALUE"});case"IS_NOT_NAN":let o=$e(e.unaryFilter.field);return ct.create(o,"!=",{doubleValue:NaN});case"IS_NOT_NULL":let a=$e(e.unaryFilter.field);return ct.create(a,"!=",{nullValue:"NULL_VALUE"});case"OPERATOR_UNSPECIFIED":return $(61313);default:return $(60726)}}(n):n.fieldFilter!==void 0?function(e){return ct.create($e(e.fieldFilter.field),function(i){switch(i){case"EQUAL":return"==";case"NOT_EQUAL":return"!=";case"GREATER_THAN":return">";case"GREATER_THAN_OR_EQUAL":return">=";case"LESS_THAN":return"<";case"LESS_THAN_OR_EQUAL":return"<=";case"ARRAY_CONTAINS":return"array-contains";case"IN":return"in";case"NOT_IN":return"not-in";case"ARRAY_CONTAINS_ANY":return"array-contains-any";case"OPERATOR_UNSPECIFIED":return $(58110);default:return $(50506)}}(e.fieldFilter.op),e.fieldFilter.value)}(n):n.compositeFilter!==void 0?function(e){return Mt.create(e.compositeFilter.filters.map(r=>ah(r)),function(i){switch(i){case"AND":return"and";case"OR":return"or";default:return $(1026)}}(e.compositeFilter.op))}(n):$(30097,{filter:n})}function dm(n){return tm[n]}function fm(n){return em[n]}function pm(n){return nm[n]}function Ue(n){return{fieldPath:n.canonicalString()}}function $e(n){return Ct.fromServerFormat(n.fieldPath)}function ch(n){return n instanceof ct?function(e){if(e.op==="=="){if(Mu(e.value))return{unaryFilter:{field:Ue(e.field),op:"IS_NAN"}};if(Fu(e.value))return{unaryFilter:{field:Ue(e.field),op:"IS_NULL"}}}else if(e.op==="!="){if(Mu(e.value))return{unaryFilter:{field:Ue(e.field),op:"IS_NOT_NAN"}};if(Fu(e.value))return{unaryFilter:{field:Ue(e.field),op:"IS_NOT_NULL"}}}return{fieldFilter:{field:Ue(e.field),op:fm(e.op),value:e.value}}}(n):n instanceof Mt?function(e){let r=e.getFilters().map(i=>ch(i));return r.length===1?r[0]:{compositeFilter:{op:pm(e.op),filters:r}}}(n):$(54877,{filter:n})}function uh(n){return n.length>=4&&n.get(0)==="projects"&&n.get(2)==="databases"}var nr=class n{constructor(t,e,r,i,o=q.min(),a=q.min(),l=yt.EMPTY_BYTE_STRING,h=null){this.target=t,this.targetId=e,this.purpose=r,this.sequenceNumber=i,this.snapshotVersion=o,this.lastLimboFreeSnapshotVersion=a,this.resumeToken=l,this.expectedCount=h}withSequenceNumber(t){return new n(this.target,this.targetId,this.purpose,t,this.snapshotVersion,this.lastLimboFreeSnapshotVersion,this.resumeToken,this.expectedCount)}withResumeToken(t,e){return new n(this.target,this.targetId,this.purpose,this.sequenceNumber,e,this.lastLimboFreeSnapshotVersion,t,null)}withExpectedCount(t){return new n(this.target,this.targetId,this.purpose,this.sequenceNumber,this.snapshotVersion,this.lastLimboFreeSnapshotVersion,this.resumeToken,t)}withLastLimboFreeSnapshotVersion(t){return new n(this.target,this.targetId,this.purpose,this.sequenceNumber,this.snapshotVersion,t,this.resumeToken,this.expectedCount)}};var yo=class{constructor(t){this.gt=t}};function mm(n){let t=lm({parent:n.parent,structuredQuery:n.structuredQuery});return n.limitType==="LAST"?oo(t,t.limit,"L"):t}var ai=class{constructor(){}bt(t,e){this.Dt(t,e),e.vt()}Dt(t,e){if("nullValue"in t)this.Ct(e,5);else if("booleanValue"in t)this.Ct(e,10),e.Ft(t.booleanValue?1:0);else if("integerValue"in t)this.Ct(e,15),e.Ft(Z(t.integerValue));else if("doubleValue"in t){let r=Z(t.doubleValue);isNaN(r)?this.Ct(e,13):(this.Ct(e,15),Xr(r)?e.Ft(0):e.Ft(r))}else if("timestampValue"in t){let r=t.timestampValue;this.Ct(e,20),typeof r=="string"&&(r=Jt(r)),e.Mt("".concat(r.seconds||"")),e.Ft(r.nanos||0)}else if("stringValue"in t)this.xt(t.stringValue,e),this.Ot(e);else if("bytesValue"in t)this.Ct(e,30),e.Nt(Xt(t.bytesValue)),this.Ot(e);else if("referenceValue"in t)this.Bt(t.referenceValue,e);else if("geoPointValue"in t){let r=t.geoPointValue;this.Ct(e,45),e.Ft(r.latitude||0),e.Ft(r.longitude||0)}else"mapValue"in t?ql(t)?this.Ct(e,Number.MAX_SAFE_INTEGER):$l(t)?this.Lt(t.mapValue,e):(this.kt(t.mapValue,e),this.Ot(e)):"arrayValue"in t?(this.qt(t.arrayValue,e),this.Ot(e)):$(19022,{Qt:t})}xt(t,e){this.Ct(e,25),this.$t(t,e)}$t(t,e){e.Mt(t)}kt(t,e){let r=t.fields||{};this.Ct(e,55);for(let i of Object.keys(r))this.xt(i,e),this.Dt(r[i],e)}Lt(t,e){var r,i;let o=t.fields||{};this.Ct(e,53);let a=Qn,l=((i=(r=o[a].arrayValue)===null||r===void 0?void 0:r.values)===null||i===void 0?void 0:i.length)||0;this.Ct(e,15),e.Ft(Z(l)),this.xt(a,e),this.Dt(o[a],e)}qt(t,e){let r=t.values||[];this.Ct(e,50);for(let i of r)this.Dt(i,e)}Bt(t,e){this.Ct(e,37),U.fromName(t).path.forEach(r=>{this.Ct(e,60),this.$t(r,e)})}Ct(t,e){t.Ft(e)}Ot(t){t.Ft(2)}};ai.Ut=new ai;var _o=class{constructor(){this.Dn=new vo}addToCollectionParentIndex(t,e){return this.Dn.add(e),S.resolve()}getCollectionParents(t,e){return S.resolve(this.Dn.getEntries(e))}addFieldIndex(t,e){return S.resolve()}deleteFieldIndex(t,e){return S.resolve()}deleteAllFieldIndexes(t){return S.resolve()}createTargetIndexes(t,e){return S.resolve()}getDocumentsMatchingTarget(t,e){return S.resolve(null)}getIndexType(t,e){return S.resolve(0)}getFieldIndexes(t,e){return S.resolve([])}getNextCollectionGroupToUpdate(t){return S.resolve(null)}getMinOffset(t,e){return S.resolve(Se.min())}getMinOffsetFromCollectionGroup(t,e){return S.resolve(Se.min())}updateCollectionGroup(t,e,r){return S.resolve()}updateIndexEntries(t,e){return S.resolve()}},vo=class{constructor(){this.index={}}add(t){let e=t.lastSegment(),r=t.popLast(),i=this.index[e]||new lt(nt.comparator),o=!i.has(r);return this.index[e]=i.add(r),o}has(t){let e=t.lastSegment(),r=t.popLast(),i=this.index[e];return i&&i.has(r)}getEntries(t){return(this.index[t]||new lt(nt.comparator)).toArray()}};var dy=new Uint8Array(0);var Yu={didRun:!1,sequenceNumbersCollected:0,targetsRemoved:0,documentsRemoved:0},lh=41943040,kt=class n{static withCacheSize(t){return new n(t,n.DEFAULT_COLLECTION_PERCENTILE,n.DEFAULT_MAX_SEQUENCE_NUMBERS_TO_COLLECT)}constructor(t,e,r){this.cacheSizeCollectionThreshold=t,this.percentileToCollect=e,this.maximumSequenceNumbersToCollect=r}};kt.DEFAULT_COLLECTION_PERCENTILE=10,kt.DEFAULT_MAX_SEQUENCE_NUMBERS_TO_COLLECT=1e3,kt.DEFAULT=new kt(lh,kt.DEFAULT_COLLECTION_PERCENTILE,kt.DEFAULT_MAX_SEQUENCE_NUMBERS_TO_COLLECT),kt.DISABLED=new kt(-1,0,0);var rr=class n{constructor(t){this._r=t}next(){return this._r+=2,this._r}static ar(){return new n(0)}static ur(){return new n(-1)}};var Zu="LruGarbageCollector",gm=1048576;function tl([n,t],[e,r]){let i=z(n,e);return i===0?z(t,r):i}var wo=class{constructor(t){this.Tr=t,this.buffer=new lt(tl),this.Ir=0}dr(){return++this.Ir}Er(t){let e=[t,this.dr()];if(this.buffer.size<this.Tr)this.buffer=this.buffer.add(e);else{let r=this.buffer.last();tl(e,r)<0&&(this.buffer=this.buffer.delete(r).add(e))}}get maxValue(){return this.buffer.last()[0]}},bo=class{constructor(t,e,r){this.garbageCollector=t,this.asyncQueue=e,this.localStore=r,this.Ar=null}start(){this.garbageCollector.params.cacheSizeCollectionThreshold!==-1&&this.Rr(6e4)}stop(){this.Ar&&(this.Ar.cancel(),this.Ar=null)}get started(){return this.Ar!==null}Rr(t){L(Zu,"Garbage collection scheduled in ".concat(t,"ms")),this.Ar=this.asyncQueue.enqueueAfterDelay("lru_garbage_collection",t,async()=>{this.Ar=null;try{await this.localStore.collectGarbage(this.garbageCollector)}catch(e){dn(e)?L(Zu,"Ignoring IndexedDB error during garbage collection: ",e):await Ii(e)}await this.Rr(3e5)})}},Eo=class{constructor(t,e){this.Vr=t,this.params=e}calculateTargetCount(t,e){return this.Vr.mr(t).next(r=>Math.floor(e/100*r))}nthSequenceNumber(t,e){if(e===0)return S.resolve(Xe.ue);let r=new wo(e);return this.Vr.forEachTarget(t,i=>r.Er(i.sequenceNumber)).next(()=>this.Vr.gr(t,i=>r.Er(i))).next(()=>r.maxValue)}removeTargets(t,e,r){return this.Vr.removeTargets(t,e,r)}removeOrphanedDocuments(t,e){return this.Vr.removeOrphanedDocuments(t,e)}collect(t,e){return this.params.cacheSizeCollectionThreshold===-1?(L("LruGarbageCollector","Garbage collection skipped; disabled"),S.resolve(Yu)):this.getCacheSize(t).next(r=>r<this.params.cacheSizeCollectionThreshold?(L("LruGarbageCollector","Garbage collection skipped; Cache size ".concat(r," is lower than threshold ").concat(this.params.cacheSizeCollectionThreshold)),Yu):this.pr(t,e))}getCacheSize(t){return this.Vr.getCacheSize(t)}pr(t,e){let r,i,o,a,l,h,f,y=Date.now();return this.calculateTargetCount(t,this.params.percentileToCollect).next(w=>(w>this.params.maximumSequenceNumbersToCollect?(L("LruGarbageCollector","Capping sequence numbers to collect down to the maximum of ".concat(this.params.maximumSequenceNumbersToCollect," from ").concat(w)),i=this.params.maximumSequenceNumbersToCollect):i=w,a=Date.now(),this.nthSequenceNumber(t,i))).next(w=>(r=w,l=Date.now(),this.removeTargets(t,r,e))).next(w=>(o=w,h=Date.now(),this.removeOrphanedDocuments(t,r))).next(w=>(f=Date.now(),Me()<=G.DEBUG&&L("LruGarbageCollector","LRU Garbage Collection\n	Counted targets in ".concat(a-y,"ms\n	Determined least recently used ").concat(i," in ")+(l-a)+"ms\n"+"	Removed ".concat(o," targets in ")+(h-l)+"ms\n"+"	Removed ".concat(w," documents in ")+(f-h)+"ms\n"+"Total Duration: ".concat(f-y,"ms")),S.resolve({didRun:!0,sequenceNumbersCollected:i,targetsRemoved:o,documentsRemoved:w})))}};function ym(n,t){return new Eo(n,t)}var Io=class{constructor(){this.changes=new Yt(t=>t.toString(),(t,e)=>t.isEqual(e)),this.changesApplied=!1}addEntry(t){this.assertNotApplied(),this.changes.set(t.key,t)}removeEntry(t,e){this.assertNotApplied(),this.changes.set(t,Vt.newInvalidDocument(t).setReadTime(e))}getEntry(t,e){this.assertNotApplied();let r=this.changes.get(e);return r!==void 0?S.resolve(r):this.getFromCache(t,e)}getEntries(t,e){return this.getAllFromCache(t,e)}apply(t){return this.assertNotApplied(),this.changesApplied=!0,this.applyChanges(t)}assertNotApplied(){}};var To=class{constructor(t,e){this.overlayedDocument=t,this.mutatedFields=e}};var Ao=class{constructor(t,e,r,i){this.remoteDocumentCache=t,this.mutationQueue=e,this.documentOverlayCache=r,this.indexManager=i}getDocument(t,e){let r=null;return this.documentOverlayCache.getOverlay(t,e).next(i=>(r=i,this.remoteDocumentCache.getEntry(t,e))).next(i=>(r!==null&&Gn(r.mutation,i,be.empty(),wt.now()),i))}getDocuments(t,e){return this.remoteDocumentCache.getEntries(t,e).next(r=>this.getLocalViewOfDocuments(t,r,W()).next(()=>r))}getLocalViewOfDocuments(t,e,r=W()){let i=Ee();return this.populateOverlays(t,i,e).next(()=>this.computeViews(t,e,i,r).next(o=>{let a=Un();return o.forEach((l,h)=>{a=a.insert(l,h.overlayedDocument)}),a}))}getOverlayedDocuments(t,e){let r=Ee();return this.populateOverlays(t,r,e).next(()=>this.computeViews(t,e,r,W()))}populateOverlays(t,e,r){let i=[];return r.forEach(o=>{e.has(o)||i.push(o)}),this.documentOverlayCache.getOverlays(t,i).next(o=>{o.forEach((a,l)=>{e.set(a,l)})})}computeViews(t,e,r,i){let o=de(),a=jn(),l=function(){return jn()}();return e.forEach((h,f)=>{let y=r.get(f.key);i.has(f.key)&&(y===void 0||y.mutation instanceof an)?o=o.insert(f.key,f):y!==void 0?(a.set(f.key,y.mutation.getFieldMask()),Gn(y.mutation,f,y.mutation.getFieldMask(),wt.now())):a.set(f.key,be.empty())}),this.recalculateAndSaveOverlays(t,o).next(h=>(h.forEach((f,y)=>a.set(f,y)),e.forEach((f,y)=>{var w;return l.set(f,new To(y,(w=a.get(f))!==null&&w!==void 0?w:null))}),l))}recalculateAndSaveOverlays(t,e){let r=jn(),i=new rt((a,l)=>a-l),o=W();return this.mutationQueue.getAllMutationBatchesAffectingDocumentKeys(t,e).next(a=>{for(let l of a)l.keys().forEach(h=>{let f=e.get(h);if(f===null)return;let y=r.get(h)||be.empty();y=l.applyToLocalView(f,y),r.set(h,y);let w=(i.get(l.batchId)||W()).add(h);i=i.insert(l.batchId,w)})}).next(()=>{let a=[],l=i.getReverseIterator();for(;l.hasNext();){let h=l.getNext(),f=h.key,y=h.value,w=Xl();y.forEach(E=>{if(!o.has(E)){let x=eh(e.get(E),r.get(E));x!==null&&w.set(E,x),o=o.add(E)}}),a.push(this.documentOverlayCache.saveOverlays(t,f,w))}return S.waitFor(a)}).next(()=>r)}recalculateAndSaveOverlaysForDocumentKeys(t,e){return this.remoteDocumentCache.getEntries(t,e).next(r=>this.recalculateAndSaveOverlays(t,r))}getDocumentsMatchingQuery(t,e,r,i){return function(a){return U.isDocumentKey(a.path)&&a.collectionGroup===null&&a.filters.length===0}(e)?this.getDocumentsMatchingDocumentQuery(t,e.path):Fp(e)?this.getDocumentsMatchingCollectionGroupQuery(t,e,r,i):this.getDocumentsMatchingCollectionQuery(t,e,r,i)}getNextDocuments(t,e,r,i){return this.remoteDocumentCache.getAllFromCollectionGroup(t,e,r,i).next(o=>{let a=i-o.size>0?this.documentOverlayCache.getOverlaysForCollectionGroup(t,e,r.largestBatchId,i-o.size):S.resolve(Ee()),l=Hn,h=o;return a.next(f=>S.forEach(f,(y,w)=>(l<w.largestBatchId&&(l=w.largestBatchId),o.get(y)?S.resolve():this.remoteDocumentCache.getEntry(t,y).next(E=>{h=h.insert(y,E)}))).next(()=>this.populateOverlays(t,f,o)).next(()=>this.computeViews(t,h,f,W())).next(y=>({batchId:l,changes:qp(y)})))})}getDocumentsMatchingDocumentQuery(t,e){return this.getDocument(t,new U(e)).next(r=>{let i=Un();return r.isFoundDocument()&&(i=i.insert(r.key,r)),i})}getDocumentsMatchingCollectionGroupQuery(t,e,r,i){let o=e.collectionGroup,a=Un();return this.indexManager.getCollectionParents(t,o).next(l=>S.forEach(l,h=>{let f=function(w,E){return new nn(E,null,w.explicitOrderBy.slice(),w.filters.slice(),w.limit,w.limitType,w.startAt,w.endAt)}(e,h.child(o));return this.getDocumentsMatchingCollectionQuery(t,f,r,i).next(y=>{y.forEach((w,E)=>{a=a.insert(w,E)})})}).next(()=>a))}getDocumentsMatchingCollectionQuery(t,e,r,i){let o;return this.documentOverlayCache.getOverlaysForCollection(t,e.path,r.largestBatchId).next(a=>(o=a,this.remoteDocumentCache.getDocumentsMatchingQuery(t,e,r,o,i))).next(a=>{o.forEach((h,f)=>{let y=f.getKey();a.get(y)===null&&(a=a.insert(y,Vt.newInvalidDocument(y)))});let l=Un();return a.forEach((h,f)=>{let y=o.get(h);y!==void 0&&Gn(y.mutation,f,be.empty(),wt.now()),Si(e,f)&&(l=l.insert(h,f))}),l})}};var xo=class{constructor(t){this.serializer=t,this.Br=new Map,this.Lr=new Map}getBundleMetadata(t,e){return S.resolve(this.Br.get(e))}saveBundleMetadata(t,e){return this.Br.set(e.id,function(i){return{id:i.id,version:i.version,createTime:ze(i.createTime)}}(e)),S.resolve()}getNamedQuery(t,e){return S.resolve(this.Lr.get(e))}saveNamedQuery(t,e){return this.Lr.set(e.name,function(i){return{name:i.name,query:mm(i.bundledQuery),readTime:ze(i.readTime)}}(e)),S.resolve()}};var So=class{constructor(){this.overlays=new rt(U.comparator),this.kr=new Map}getOverlay(t,e){return S.resolve(this.overlays.get(e))}getOverlays(t,e){let r=Ee();return S.forEach(e,i=>this.getOverlay(t,i).next(o=>{o!==null&&r.set(i,o)})).next(()=>r)}saveOverlays(t,e,r){return r.forEach((i,o)=>{this.wt(t,e,o)}),S.resolve()}removeOverlaysForBatchId(t,e,r){let i=this.kr.get(r);return i!==void 0&&(i.forEach(o=>this.overlays=this.overlays.remove(o)),this.kr.delete(r)),S.resolve()}getOverlaysForCollection(t,e,r){let i=Ee(),o=e.length+1,a=new U(e.child("")),l=this.overlays.getIteratorFrom(a);for(;l.hasNext();){let h=l.getNext().value,f=h.getKey();if(!e.isPrefixOf(f.path))break;f.path.length===o&&h.largestBatchId>r&&i.set(h.getKey(),h)}return S.resolve(i)}getOverlaysForCollectionGroup(t,e,r,i){let o=new rt((f,y)=>f-y),a=this.overlays.getIterator();for(;a.hasNext();){let f=a.getNext().value;if(f.getKey().getCollectionGroup()===e&&f.largestBatchId>r){let y=o.get(f.largestBatchId);y===null&&(y=Ee(),o=o.insert(f.largestBatchId,y)),y.set(f.getKey(),f)}}let l=Ee(),h=o.getIterator();for(;h.hasNext()&&(h.getNext().value.forEach((f,y)=>l.set(f,y)),!(l.size()>=i)););return S.resolve(l)}wt(t,e,r){let i=this.overlays.get(r.key);if(i!==null){let a=this.kr.get(i.largestBatchId).delete(r.key);this.kr.set(i.largestBatchId,a)}this.overlays=this.overlays.insert(r.key,new uo(e,r));let o=this.kr.get(e);o===void 0&&(o=W(),this.kr.set(e,o)),this.kr.set(e,o.add(r.key))}};var ko=class{constructor(){this.sessionToken=yt.EMPTY_BYTE_STRING}getSessionToken(t){return S.resolve(this.sessionToken)}setSessionToken(t,e){return this.sessionToken=e,S.resolve()}};var ir=class{constructor(){this.qr=new lt(ot.Qr),this.$r=new lt(ot.Ur)}isEmpty(){return this.qr.isEmpty()}addReference(t,e){let r=new ot(t,e);this.qr=this.qr.add(r),this.$r=this.$r.add(r)}Kr(t,e){t.forEach(r=>this.addReference(r,e))}removeReference(t,e){this.Wr(new ot(t,e))}Gr(t,e){t.forEach(r=>this.removeReference(r,e))}zr(t){let e=new U(new nt([])),r=new ot(e,t),i=new ot(e,t+1),o=[];return this.$r.forEachInRange([r,i],a=>{this.Wr(a),o.push(a.key)}),o}jr(){this.qr.forEach(t=>this.Wr(t))}Wr(t){this.qr=this.qr.delete(t),this.$r=this.$r.delete(t)}Jr(t){let e=new U(new nt([])),r=new ot(e,t),i=new ot(e,t+1),o=W();return this.$r.forEachInRange([r,i],a=>{o=o.add(a.key)}),o}containsKey(t){let e=new ot(t,0),r=this.qr.firstAfterOrEqual(e);return r!==null&&t.isEqual(r.key)}},ot=class{constructor(t,e){this.key=t,this.Hr=e}static Qr(t,e){return U.comparator(t.key,e.key)||z(t.Hr,e.Hr)}static Ur(t,e){return z(t.Hr,e.Hr)||U.comparator(t.key,e.key)}};var Po=class{constructor(t,e){this.indexManager=t,this.referenceDelegate=e,this.mutationQueue=[],this.er=1,this.Yr=new lt(ot.Qr)}checkEmpty(t){return S.resolve(this.mutationQueue.length===0)}addMutationBatch(t,e,r,i){let o=this.er;this.er++,this.mutationQueue.length>0&&this.mutationQueue[this.mutationQueue.length-1];let a=new co(o,e,r,i);this.mutationQueue.push(a);for(let l of i)this.Yr=this.Yr.add(new ot(l.key,o)),this.indexManager.addToCollectionParentIndex(t,l.key.path.popLast());return S.resolve(a)}lookupMutationBatch(t,e){return S.resolve(this.Zr(e))}getNextMutationBatchAfterBatchId(t,e){let r=e+1,i=this.Xr(r),o=i<0?0:i;return S.resolve(this.mutationQueue.length>o?this.mutationQueue[o]:null)}getHighestUnacknowledgedBatchId(){return S.resolve(this.mutationQueue.length===0?vp:this.er-1)}getAllMutationBatches(t){return S.resolve(this.mutationQueue.slice())}getAllMutationBatchesAffectingDocumentKey(t,e){let r=new ot(e,0),i=new ot(e,Number.POSITIVE_INFINITY),o=[];return this.Yr.forEachInRange([r,i],a=>{let l=this.Zr(a.Hr);o.push(l)}),S.resolve(o)}getAllMutationBatchesAffectingDocumentKeys(t,e){let r=new lt(z);return e.forEach(i=>{let o=new ot(i,0),a=new ot(i,Number.POSITIVE_INFINITY);this.Yr.forEachInRange([o,a],l=>{r=r.add(l.Hr)})}),S.resolve(this.ei(r))}getAllMutationBatchesAffectingQuery(t,e){let r=e.path,i=r.length+1,o=r;U.isDocumentKey(o)||(o=o.child(""));let a=new ot(new U(o),0),l=new lt(z);return this.Yr.forEachWhile(h=>{let f=h.key.path;return!!r.isPrefixOf(f)&&(f.length===i&&(l=l.add(h.Hr)),!0)},a),S.resolve(this.ei(l))}ei(t){let e=[];return t.forEach(r=>{let i=this.Zr(r);i!==null&&e.push(i)}),e}removeMutationBatch(t,e){tt(this.ti(e.batchId,"removed")===0,55003),this.mutationQueue.shift();let r=this.Yr;return S.forEach(e.mutations,i=>{let o=new ot(i.key,e.batchId);return r=r.delete(o),this.referenceDelegate.markPotentiallyOrphaned(t,i.key)}).next(()=>{this.Yr=r})}rr(t){}containsKey(t,e){let r=new ot(e,0),i=this.Yr.firstAfterOrEqual(r);return S.resolve(e.isEqual(i&&i.key))}performConsistencyCheck(t){return this.mutationQueue.length,S.resolve()}ti(t,e){return this.Xr(t)}Xr(t){return this.mutationQueue.length===0?0:t-this.mutationQueue[0].batchId}Zr(t){let e=this.Xr(t);return e<0||e>=this.mutationQueue.length?null:this.mutationQueue[e]}};var Ro=class{constructor(t){this.ni=t,this.docs=function(){return new rt(U.comparator)}(),this.size=0}setIndexManager(t){this.indexManager=t}addEntry(t,e){let r=e.key,i=this.docs.get(r),o=i?i.size:0,a=this.ni(e);return this.docs=this.docs.insert(r,{document:e.mutableCopy(),size:a}),this.size+=a-o,this.indexManager.addToCollectionParentIndex(t,r.path.popLast())}removeEntry(t){let e=this.docs.get(t);e&&(this.docs=this.docs.remove(t),this.size-=e.size)}getEntry(t,e){let r=this.docs.get(e);return S.resolve(r?r.document.mutableCopy():Vt.newInvalidDocument(e))}getEntries(t,e){let r=de();return e.forEach(i=>{let o=this.docs.get(i);r=r.insert(i,o?o.document.mutableCopy():Vt.newInvalidDocument(i))}),S.resolve(r)}getDocumentsMatchingQuery(t,e,r,i){let o=de(),a=e.path,l=new U(a.child("__id-9223372036854775808__")),h=this.docs.getIteratorFrom(l);for(;h.hasNext();){let{key:f,value:{document:y}}=h.getNext();if(!a.isPrefixOf(f.path))break;f.path.length>a.length+1||gp(mp(y),r)<=0||(i.has(y.key)||Si(e,y))&&(o=o.insert(y.key,y.mutableCopy()))}return S.resolve(o)}getAllFromCollectionGroup(t,e,r,i){$(9500)}ri(t,e){return S.forEach(this.docs,r=>e(r))}newChangeBuffer(t){return new Co(this)}getSize(t){return S.resolve(this.size)}},Co=class extends Io{constructor(t){super(),this.Or=t}applyChanges(t){let e=[];return this.changes.forEach((r,i)=>{i.isValidDocument()?e.push(this.Or.addEntry(t,i)):this.Or.removeEntry(r)}),S.waitFor(e)}getFromCache(t,e){return this.Or.getEntry(t,e)}getAllFromCache(t,e){return this.Or.getEntries(t,e)}};var Vo=class{constructor(t){this.persistence=t,this.ii=new Yt(e=>ga(e),ya),this.lastRemoteSnapshotVersion=q.min(),this.highestTargetId=0,this.si=0,this.oi=new ir,this.targetCount=0,this._i=rr.ar()}forEachTarget(t,e){return this.ii.forEach((r,i)=>e(i)),S.resolve()}getLastRemoteSnapshotVersion(t){return S.resolve(this.lastRemoteSnapshotVersion)}getHighestSequenceNumber(t){return S.resolve(this.si)}allocateTargetId(t){return this.highestTargetId=this._i.next(),S.resolve(this.highestTargetId)}setTargetsMetadata(t,e,r){return r&&(this.lastRemoteSnapshotVersion=r),e>this.si&&(this.si=e),S.resolve()}hr(t){this.ii.set(t.target,t);let e=t.targetId;e>this.highestTargetId&&(this._i=new rr(e),this.highestTargetId=e),t.sequenceNumber>this.si&&(this.si=t.sequenceNumber)}addTargetData(t,e){return this.hr(e),this.targetCount+=1,S.resolve()}updateTargetData(t,e){return this.hr(e),S.resolve()}removeTargetData(t,e){return this.ii.delete(e.target),this.oi.zr(e.targetId),this.targetCount-=1,S.resolve()}removeTargets(t,e,r){let i=0,o=[];return this.ii.forEach((a,l)=>{l.sequenceNumber<=e&&r.get(l.targetId)===null&&(this.ii.delete(a),o.push(this.removeMatchingKeysForTargetId(t,l.targetId)),i++)}),S.waitFor(o).next(()=>i)}getTargetCount(t){return S.resolve(this.targetCount)}getTargetData(t,e){let r=this.ii.get(e)||null;return S.resolve(r)}addMatchingKeys(t,e,r){return this.oi.Kr(e,r),S.resolve()}removeMatchingKeys(t,e,r){this.oi.Gr(e,r);let i=this.persistence.referenceDelegate,o=[];return i&&e.forEach(a=>{o.push(i.markPotentiallyOrphaned(t,a))}),S.waitFor(o)}removeMatchingKeysForTargetId(t,e){return this.oi.zr(e),S.resolve()}getMatchingKeysForTargetId(t,e){let r=this.oi.Jr(e);return S.resolve(r)}containsKey(t,e){return S.resolve(this.oi.containsKey(e))}};var ci=class{constructor(t,e){this.ai={},this.overlays={},this.ui=new Xe(0),this.ci=!1,this.ci=!0,this.li=new ko,this.referenceDelegate=t(this),this.hi=new Vo(this),this.indexManager=new _o,this.remoteDocumentCache=function(i){return new Ro(i)}(r=>this.referenceDelegate.Pi(r)),this.serializer=new yo(e),this.Ti=new xo(this.serializer)}start(){return Promise.resolve()}shutdown(){return this.ci=!1,Promise.resolve()}get started(){return this.ci}setDatabaseDeletedListener(){}setNetworkEnabled(){}getIndexManager(t){return this.indexManager}getDocumentOverlayCache(t){let e=this.overlays[t.toKey()];return e||(e=new So,this.overlays[t.toKey()]=e),e}getMutationQueue(t,e){let r=this.ai[t.toKey()];return r||(r=new Po(e,this.referenceDelegate),this.ai[t.toKey()]=r),r}getGlobalsCache(){return this.li}getTargetCache(){return this.hi}getRemoteDocumentCache(){return this.remoteDocumentCache}getBundleCache(){return this.Ti}runTransaction(t,e,r){L("MemoryPersistence","Starting transaction:",t);let i=new Do(this.ui.next());return this.referenceDelegate.Ii(),r(i).next(o=>this.referenceDelegate.di(i).next(()=>o)).toPromise().then(o=>(i.raiseOnCommittedEvent(),o))}Ei(t,e){return S.or(Object.values(this.ai).map(r=>()=>r.containsKey(t,e)))}},Do=class extends Ks{constructor(t){super(),this.currentSequenceNumber=t}},No=class n{constructor(t){this.persistence=t,this.Ai=new ir,this.Ri=null}static Vi(t){return new n(t)}get mi(){if(this.Ri)return this.Ri;throw $(60996)}addReference(t,e,r){return this.Ai.addReference(r,e),this.mi.delete(r.toString()),S.resolve()}removeReference(t,e,r){return this.Ai.removeReference(r,e),this.mi.add(r.toString()),S.resolve()}markPotentiallyOrphaned(t,e){return this.mi.add(e.toString()),S.resolve()}removeTarget(t,e){this.Ai.zr(e.targetId).forEach(i=>this.mi.add(i.toString()));let r=this.persistence.getTargetCache();return r.getMatchingKeysForTargetId(t,e.targetId).next(i=>{i.forEach(o=>this.mi.add(o.toString()))}).next(()=>r.removeTargetData(t,e))}Ii(){this.Ri=new Set}di(t){let e=this.persistence.getRemoteDocumentCache().newChangeBuffer();return S.forEach(this.mi,r=>{let i=U.fromPath(r);return this.fi(t,i).next(o=>{o||e.removeEntry(i,q.min())})}).next(()=>(this.Ri=null,e.apply(t)))}updateLimboDocument(t,e){return this.fi(t,e).next(r=>{r?this.mi.delete(e.toString()):this.mi.add(e.toString())})}Pi(t){return 0}fi(t,e){return S.or([()=>S.resolve(this.Ai.containsKey(e)),()=>this.persistence.getTargetCache().containsKey(t,e),()=>this.persistence.Ei(t,e)])}},ui=class n{constructor(t,e){this.persistence=t,this.gi=new Yt(r=>wp(r.path),(r,i)=>r.isEqual(i)),this.garbageCollector=ym(this,e)}static Vi(t,e){return new n(t,e)}Ii(){}di(t){return S.resolve()}forEachTarget(t,e){return this.persistence.getTargetCache().forEachTarget(t,e)}mr(t){let e=this.yr(t);return this.persistence.getTargetCache().getTargetCount(t).next(r=>e.next(i=>r+i))}yr(t){let e=0;return this.gr(t,r=>{e++}).next(()=>e)}gr(t,e){return S.forEach(this.gi,(r,i)=>this.Sr(t,r,i).next(o=>o?S.resolve():e(i)))}removeTargets(t,e,r){return this.persistence.getTargetCache().removeTargets(t,e,r)}removeOrphanedDocuments(t,e){let r=0,i=this.persistence.getRemoteDocumentCache(),o=i.newChangeBuffer();return i.ri(t,a=>this.Sr(t,a,e).next(l=>{l||(r++,o.removeEntry(a,q.min()))})).next(()=>o.apply(t)).next(()=>r)}markPotentiallyOrphaned(t,e){return this.gi.set(e,t.currentSequenceNumber),S.resolve()}removeTarget(t,e){let r=e.withSequenceNumber(t.currentSequenceNumber);return this.persistence.getTargetCache().updateTargetData(t,r)}addReference(t,e,r){return this.gi.set(r,t.currentSequenceNumber),S.resolve()}removeReference(t,e,r){return this.gi.set(r,t.currentSequenceNumber),S.resolve()}updateLimboDocument(t,e){return this.gi.set(e,t.currentSequenceNumber),S.resolve()}Pi(t){let e=t.key.toString().length;return t.isFoundDocument()&&(e+=Kr(t.data.value)),e}Sr(t,e,r){return S.or([()=>this.persistence.Ei(t,e),()=>this.persistence.getTargetCache().containsKey(t,e),()=>{let i=this.gi.get(e);return S.resolve(i!==void 0&&i>r)}])}getCacheSize(t){return this.persistence.getRemoteDocumentCache().getSize(t)}};var Oo=class n{constructor(t,e,r,i){this.targetId=t,this.fromCache=e,this.Is=r,this.ds=i}static Es(t,e){let r=W(),i=W();for(let o of e.docChanges)switch(o.type){case 0:r=r.add(o.doc.key);break;case 1:i=i.add(o.doc.key)}return new n(t,e.fromCache,r,i)}};var Lo=class{constructor(){this._documentReadCount=0}get documentReadCount(){return this._documentReadCount}incrementDocumentReadCount(t){this._documentReadCount+=t}};var Fo=class{constructor(){this.As=!1,this.Rs=!1,this.Vs=100,this.fs=function(){return iu()?8:_p(ru())>0?6:4}()}initialize(t,e){this.gs=t,this.indexManager=e,this.As=!0}getDocumentsMatchingQuery(t,e,r,i){let o={result:null};return this.ps(t,e).next(a=>{o.result=a}).next(()=>{if(!o.result)return this.ys(t,e,i,r).next(a=>{o.result=a})}).next(()=>{if(o.result)return;let a=new Lo;return this.ws(t,e,a).next(l=>{if(o.result=l,this.Rs)return this.Ss(t,e,a,l.size)})}).next(()=>o.result)}Ss(t,e,r,i){return r.documentReadCount<this.Vs?(Me()<=G.DEBUG&&L("QueryEngine","SDK will not create cache indexes for query:",Be(e),"since it only creates cache indexes for collection contains","more than or equal to",this.Vs,"documents"),S.resolve()):(Me()<=G.DEBUG&&L("QueryEngine","Query:",Be(e),"scans",r.documentReadCount,"local documents and returns",i,"documents as results."),r.documentReadCount>this.fs*i?(Me()<=G.DEBUG&&L("QueryEngine","The SDK decides to create cache indexes for query:",Be(e),"as using cache indexes may help improve performance."),this.indexManager.createTargetIndexes(t,Lt(e))):S.resolve())}ps(t,e){if(qu(e))return S.resolve(null);let r=Lt(e);return this.indexManager.getIndexType(t,r).next(i=>i===0?null:(e.limit!==null&&i===1&&(e=oo(e,null,"F"),r=Lt(e)),this.indexManager.getDocumentsMatchingTarget(t,r).next(o=>{let a=W(...o);return this.gs.getDocuments(t,a).next(l=>this.indexManager.getMinOffset(t,r).next(h=>{let f=this.bs(e,l);return this.Ds(e,f,a,h.readTime)?this.ps(t,oo(e,null,"F")):this.vs(t,f,e,h)}))})))}ys(t,e,r,i){return qu(e)||i.isEqual(q.min())?S.resolve(null):this.gs.getDocuments(t,r).next(o=>{let a=this.bs(e,o);return this.Ds(e,a,r,i)?S.resolve(null):(Me()<=G.DEBUG&&L("QueryEngine","Re-using previous result from %s to execute query: %s",i.toString(),Be(e)),this.vs(t,a,e,pp(i,Hn)).next(l=>l))})}bs(t,e){let r=new lt(Ql(t));return e.forEach((i,o)=>{Si(t,o)&&(r=r.add(o))}),r}Ds(t,e,r,i){if(t.limit===null)return!1;if(r.size!==e.size)return!0;let o=t.limitType==="F"?e.last():e.first();return!!o&&(o.hasPendingWrites||o.version.compareTo(i)>0)}ws(t,e,r){return Me()<=G.DEBUG&&L("QueryEngine","Using full collection scan to execute query:",Be(e)),this.gs.getDocumentsMatchingQuery(t,e,Se.min(),r)}vs(t,e,r,i){return this.gs.getDocumentsMatchingQuery(t,r,i).next(o=>(e.forEach(a=>{o=o.insert(a.key,a)}),o))}};var va="LocalStore",_m=3e8,Mo=class{constructor(t,e,r,i){this.persistence=t,this.Cs=e,this.serializer=i,this.Fs=new rt(z),this.Ms=new Yt(o=>ga(o),ya),this.xs=new Map,this.Os=t.getRemoteDocumentCache(),this.hi=t.getTargetCache(),this.Ti=t.getBundleCache(),this.Ns(r)}Ns(t){this.documentOverlayCache=this.persistence.getDocumentOverlayCache(t),this.indexManager=this.persistence.getIndexManager(t),this.mutationQueue=this.persistence.getMutationQueue(t,this.indexManager),this.localDocuments=new Ao(this.Os,this.mutationQueue,this.documentOverlayCache,this.indexManager),this.Os.setIndexManager(this.indexManager),this.Cs.initialize(this.localDocuments,this.indexManager)}collectGarbage(t){return this.persistence.runTransaction("Collect garbage","readwrite-primary",e=>t.collect(e,this.Fs))}};function vm(n,t,e,r){return new Mo(n,t,e,r)}async function hh(n,t){let e=H(n);return await e.persistence.runTransaction("Handle user change","readonly",r=>{let i;return e.mutationQueue.getAllMutationBatches(r).next(o=>(i=o,e.Ns(t),e.mutationQueue.getAllMutationBatches(r))).next(o=>{let a=[],l=[],h=W();for(let f of i){a.push(f.batchId);for(let y of f.mutations)h=h.add(y.key)}for(let f of o){l.push(f.batchId);for(let y of f.mutations)h=h.add(y.key)}return e.localDocuments.getDocuments(r,h).next(f=>({Bs:f,removedBatchIds:a,addedBatchIds:l}))})})}function dh(n){let t=H(n);return t.persistence.runTransaction("Get last remote snapshot version","readonly",e=>t.hi.getLastRemoteSnapshotVersion(e))}function wm(n,t){let e=H(n),r=t.snapshotVersion,i=e.Fs;return e.persistence.runTransaction("Apply remote event","readwrite-primary",o=>{let a=e.Os.newChangeBuffer({trackRemovals:!0});i=e.Fs;let l=[];t.targetChanges.forEach((y,w)=>{let E=i.get(w);if(!E)return;l.push(e.hi.removeMatchingKeys(o,y.removedDocuments,w).next(()=>e.hi.addMatchingKeys(o,y.addedDocuments,w)));let x=E.withSequenceNumber(o.currentSequenceNumber);t.targetMismatches.get(w)!==null?x=x.withResumeToken(yt.EMPTY_BYTE_STRING,q.min()).withLastLimboFreeSnapshotVersion(q.min()):y.resumeToken.approximateByteSize()>0&&(x=x.withResumeToken(y.resumeToken,r)),i=i.insert(w,x),function(N,V,B){return N.resumeToken.approximateByteSize()===0||V.snapshotVersion.toMicroseconds()-N.snapshotVersion.toMicroseconds()>=_m?!0:B.addedDocuments.size+B.modifiedDocuments.size+B.removedDocuments.size>0}(E,x,y)&&l.push(e.hi.updateTargetData(o,x))});let h=de(),f=W();if(t.documentUpdates.forEach(y=>{t.resolvedLimboDocuments.has(y)&&l.push(e.persistence.referenceDelegate.updateLimboDocument(o,y))}),l.push(bm(o,a,t.documentUpdates).next(y=>{h=y.Ls,f=y.ks})),!r.isEqual(q.min())){let y=e.hi.getLastRemoteSnapshotVersion(o).next(w=>e.hi.setTargetsMetadata(o,o.currentSequenceNumber,r));l.push(y)}return S.waitFor(l).next(()=>a.apply(o)).next(()=>e.localDocuments.getLocalViewOfDocuments(o,h,f)).next(()=>h)}).then(o=>(e.Fs=i,o))}function bm(n,t,e){let r=W(),i=W();return e.forEach(o=>r=r.add(o)),t.getEntries(n,r).next(o=>{let a=de();return e.forEach((l,h)=>{let f=o.get(l);h.isFoundDocument()!==f.isFoundDocument()&&(i=i.add(l)),h.isNoDocument()&&h.version.isEqual(q.min())?(t.removeEntry(l,h.readTime),a=a.insert(l,h)):!f.isValidDocument()||h.version.compareTo(f.version)>0||h.version.compareTo(f.version)===0&&f.hasPendingWrites?(t.addEntry(h),a=a.insert(l,h)):L(va,"Ignoring outdated watch update for ",l,". Current version:",f.version," Watch version:",h.version)}),{Ls:a,ks:i}})}function Em(n,t){let e=H(n);return e.persistence.runTransaction("Allocate target","readwrite",r=>{let i;return e.hi.getTargetData(r,t).next(o=>o?(i=o,S.resolve(i)):e.hi.allocateTargetId(r).next(a=>(i=new nr(t,a,"TargetPurposeListen",r.currentSequenceNumber),e.hi.addTargetData(r,i).next(()=>i))))}).then(r=>{let i=e.Fs.get(r.targetId);return(i===null||r.snapshotVersion.compareTo(i.snapshotVersion)>0)&&(e.Fs=e.Fs.insert(r.targetId,r),e.Ms.set(t,r.targetId)),r})}async function Bo(n,t,e){let r=H(n),i=r.Fs.get(t),o=e?"readwrite":"readwrite-primary";try{e||await r.persistence.runTransaction("Release target",o,a=>r.persistence.referenceDelegate.removeTarget(a,i))}catch(a){if(!dn(a))throw a;L(va,"Failed to update sequence numbers for target ".concat(t,": ").concat(a))}r.Fs=r.Fs.remove(t),r.Ms.delete(i.target)}function el(n,t,e){let r=H(n),i=q.min(),o=W();return r.persistence.runTransaction("Execute query","readwrite",a=>function(h,f,y){let w=H(h),E=w.Ms.get(y);return E!==void 0?S.resolve(w.Fs.get(E)):w.hi.getTargetData(f,y)}(r,a,Lt(t)).next(l=>{if(l)return i=l.lastLimboFreeSnapshotVersion,r.hi.getMatchingKeysForTargetId(a,l.targetId).next(h=>{o=h})}).next(()=>r.Cs.getDocumentsMatchingQuery(a,t,e?i:q.min(),e?o:W())).next(l=>(Im(r,Bp(t),l),{documents:l,qs:o})))}function Im(n,t,e){let r=n.xs.get(t)||q.min();e.forEach((i,o)=>{o.readTime.compareTo(r)>0&&(r=o.readTime)}),n.xs.set(t,r)}var li=class{constructor(){this.activeTargetIds=Gp()}Gs(t){this.activeTargetIds=this.activeTargetIds.add(t)}zs(t){this.activeTargetIds=this.activeTargetIds.delete(t)}Ws(){let t={activeTargetIds:this.activeTargetIds.toArray(),updateTimeMs:Date.now()};return JSON.stringify(t)}};var Uo=class{constructor(){this.Fo=new li,this.Mo={},this.onlineStateHandler=null,this.sequenceNumberHandler=null}addPendingMutation(t){}updateMutationState(t,e,r){}addLocalQueryTarget(t,e=!0){return e&&this.Fo.Gs(t),this.Mo[t]||"not-current"}updateQueryState(t,e,r){this.Mo[t]=e}removeLocalQueryTarget(t){this.Fo.zs(t)}isLocalQueryTarget(t){return this.Fo.activeTargetIds.has(t)}clearQueryState(t){delete this.Mo[t]}getAllActiveQueryTargets(){return this.Fo.activeTargetIds}isActiveQueryTarget(t){return this.Fo.activeTargetIds.has(t)}start(){return this.Fo=new li,Promise.resolve()}handleUserChange(t,e,r){}setOnlineState(t){}shutdown(){}writeSequenceNumber(t){}notifyBundleLoaded(t){}};var $o=class{xo(t){}shutdown(){}};var nl="ConnectivityMonitor",hi=class{constructor(){this.Oo=()=>this.No(),this.Bo=()=>this.Lo(),this.ko=[],this.qo()}xo(t){this.ko.push(t)}shutdown(){window.removeEventListener("online",this.Oo),window.removeEventListener("offline",this.Bo)}qo(){window.addEventListener("online",this.Oo),window.addEventListener("offline",this.Bo)}No(){L(nl,"Network connectivity changed: AVAILABLE");for(let t of this.ko)t(0)}Lo(){L(nl,"Network connectivity changed: UNAVAILABLE");for(let t of this.ko)t(1)}static C(){return typeof window!="undefined"&&window.addEventListener!==void 0&&window.removeEventListener!==void 0}};var zr=null;function qo(){return zr===null?zr=function(){return 268435456+Math.round(2147483648*Math.random())}():zr++,"0x"+zr.toString(16)}var Os="RestConnection",Tm={BatchGetDocuments:"batchGet",Commit:"commit",RunQuery:"runQuery",RunAggregationQuery:"runAggregationQuery"},jo=class{get Qo(){return!1}constructor(t){this.databaseInfo=t,this.databaseId=t.databaseId;let e=t.ssl?"https":"http",r=encodeURIComponent(this.databaseId.projectId),i=encodeURIComponent(this.databaseId.database);this.$o=e+"://"+t.host,this.Uo="projects/".concat(r,"/databases/").concat(i),this.Ko=this.databaseId.database===ti?"project_id=".concat(r):"project_id=".concat(r,"&database_id=").concat(i)}Wo(t,e,r,i,o){let a=qo(),l=this.Go(t,e.toUriEncodedString());L(Os,"Sending RPC '".concat(t,"' ").concat(a,":"),l,r);let h={"google-cloud-resource-prefix":this.Uo,"x-goog-request-params":this.Ko};this.zo(h,i,o);let{host:f}=new URL(l),y=Lr(f);return this.jo(t,l,h,r,y).then(w=>(L(Os,"Received RPC '".concat(t,"' ").concat(a,": "),w),w),w=>{throw le(Os,"RPC '".concat(t,"' ").concat(a," failed with error: "),w,"url: ",l,"request:",r),w})}Jo(t,e,r,i,o,a){return this.Wo(t,e,r,i,o)}zo(t,e,r){t["X-Goog-Api-Client"]=function(){return"gl-js/ fire/"+hn}(),t["Content-Type"]="text/plain",this.databaseInfo.appId&&(t["X-Firebase-GMPID"]=this.databaseInfo.appId),e&&e.headers.forEach((i,o)=>t[o]=i),r&&r.headers.forEach((i,o)=>t[o]=i)}Go(t,e){let r=Tm[t];return"".concat(this.$o,"/v1/").concat(e,":").concat(r)}terminate(){}};var zo=class{constructor(t){this.Ho=t.Ho,this.Yo=t.Yo}Zo(t){this.Xo=t}e_(t){this.t_=t}n_(t){this.r_=t}onMessage(t){this.i_=t}close(){this.Yo()}send(t){this.Ho(t)}s_(){this.Xo()}o_(){this.t_()}__(t){this.r_(t)}a_(t){this.i_(t)}};var gt="WebChannelConnection",Go=class extends jo{constructor(t){super(t),this.u_=[],this.forceLongPolling=t.forceLongPolling,this.autoDetectLongPolling=t.autoDetectLongPolling,this.useFetchStreams=t.useFetchStreams,this.longPollingOptions=t.longPollingOptions}jo(t,e,r,i,o){let a=qo();return new Promise((l,h)=>{let f=new ks;f.setWithCredentials(!0),f.listenOnce(Ps.COMPLETE,()=>{try{switch(f.getLastErrorCode()){case Bn.NO_ERROR:let w=f.getResponseJson();L(gt,"XHR for RPC '".concat(t,"' ").concat(a," received:"),JSON.stringify(w)),l(w);break;case Bn.TIMEOUT:L(gt,"RPC '".concat(t,"' ").concat(a," timed out")),h(new M(R.DEADLINE_EXCEEDED,"Request time out"));break;case Bn.HTTP_ERROR:let E=f.getStatus();if(L(gt,"RPC '".concat(t,"' ").concat(a," failed with status:"),E,"response text:",f.getResponseText()),E>0){let x=f.getResponseJson();Array.isArray(x)&&(x=x[0]);let C=x==null?void 0:x.error;if(C&&C.status&&C.message){let N=function(B){let k=B.toLowerCase().replace(/_/g,"-");return Object.values(R).indexOf(k)>=0?k:R.UNKNOWN}(C.status);h(new M(N,C.message))}else h(new M(R.UNKNOWN,"Server responded with status "+f.getStatus()))}else h(new M(R.UNAVAILABLE,"Connection failed."));break;default:$(9055,{c_:t,streamId:a,l_:f.getLastErrorCode(),h_:f.getLastError()})}}finally{L(gt,"RPC '".concat(t,"' ").concat(a," completed."))}});let y=JSON.stringify(i);L(gt,"RPC '".concat(t,"' ").concat(a," sending request:"),i),f.send(e,"POST",y,r,15)})}P_(t,e,r){let i=qo(),o=[this.$o,"/","google.firestore.v1.Firestore","/",t,"/channel"],a=Vs(),l=Cs(),h={httpSessionIdParam:"gsessionid",initMessageHeaders:{},messageUrlParams:{database:"projects/".concat(this.databaseId.projectId,"/databases/").concat(this.databaseId.database)},sendRawJson:!0,supportsCrossDomainXhr:!0,internalChannelParams:{forwardChannelRequestTimeoutMs:6e5},forceLongPolling:this.forceLongPolling,detectBufferingProxy:this.autoDetectLongPolling},f=this.longPollingOptions.timeoutSeconds;f!==void 0&&(h.longPollingTimeout=Math.round(1e3*f)),this.useFetchStreams&&(h.useFetchStreams=!0),this.zo(h.initMessageHeaders,e,r),h.encodeInitMessageHeaders=!0;let y=o.join("");L(gt,"Creating RPC '".concat(t,"' stream ").concat(i,": ").concat(y),h);let w=a.createWebChannel(y,h);this.T_(w);let E=!1,x=!1,C=new zo({Ho:V=>{x?L(gt,"Not sending because RPC '".concat(t,"' stream ").concat(i," is closed:"),V):(E||(L(gt,"Opening RPC '".concat(t,"' stream ").concat(i," transport.")),w.open(),E=!0),L(gt,"RPC '".concat(t,"' stream ").concat(i," sending:"),V),w.send(V))},Yo:()=>w.close()}),N=(V,B,k)=>{V.listen(B,O=>{try{k(O)}catch(D){setTimeout(()=>{throw D},0)}})};return N(w,Fe.EventType.OPEN,()=>{x||(L(gt,"RPC '".concat(t,"' stream ").concat(i," transport opened.")),C.s_())}),N(w,Fe.EventType.CLOSE,()=>{x||(x=!0,L(gt,"RPC '".concat(t,"' stream ").concat(i," transport closed")),C.__(),this.I_(w))}),N(w,Fe.EventType.ERROR,V=>{x||(x=!0,le(gt,"RPC '".concat(t,"' stream ").concat(i," transport errored. Name:"),V.name,"Message:",V.message),C.__(new M(R.UNAVAILABLE,"The operation could not be completed")))}),N(w,Fe.EventType.MESSAGE,V=>{var B;if(!x){let k=V.data[0];tt(!!k,16349);let O=k,D=(O==null?void 0:O.error)||((B=O[0])===null||B===void 0?void 0:B.error);if(D){L(gt,"RPC '".concat(t,"' stream ").concat(i," received error:"),D);let j=D.status,F=function(g){let _=st[g];if(_!==void 0)return rh(_)}(j),v=D.message;F===void 0&&(F=R.INTERNAL,v="Unknown error status: "+j+" with message "+D.message),x=!0,C.__(new M(F,v)),w.close()}else L(gt,"RPC '".concat(t,"' stream ").concat(i," received:"),k),C.a_(k)}}),N(l,Rs.STAT_EVENT,V=>{V.stat===$r.PROXY?L(gt,"RPC '".concat(t,"' stream ").concat(i," detected buffering proxy")):V.stat===$r.NOPROXY&&L(gt,"RPC '".concat(t,"' stream ").concat(i," detected no buffering proxy"))}),setTimeout(()=>{C.o_()},0),C}terminate(){this.u_.forEach(t=>t.close()),this.u_=[]}T_(t){this.u_.push(t)}I_(t){this.u_=this.u_.filter(e=>e===t)}};function Ls(){return typeof document!="undefined"?document:null}function fh(n){return new po(n,!0)}var di=class{constructor(t,e,r=1e3,i=1.5,o=6e4){this.Fi=t,this.timerId=e,this.d_=r,this.E_=i,this.A_=o,this.R_=0,this.V_=null,this.m_=Date.now(),this.reset()}reset(){this.R_=0}f_(){this.R_=this.A_}g_(t){this.cancel();let e=Math.floor(this.R_+this.p_()),r=Math.max(0,Date.now()-this.m_),i=Math.max(0,e-r);i>0&&L("ExponentialBackoff","Backing off for ".concat(i," ms (base delay: ").concat(this.R_," ms, delay with jitter: ").concat(e," ms, last attempt: ").concat(r," ms ago)")),this.V_=this.Fi.enqueueAfterDelay(this.timerId,i,()=>(this.m_=Date.now(),t())),this.R_*=this.E_,this.R_<this.d_&&(this.R_=this.d_),this.R_>this.A_&&(this.R_=this.A_)}y_(){this.V_!==null&&(this.V_.skipDelay(),this.V_=null)}cancel(){this.V_!==null&&(this.V_.cancel(),this.V_=null)}p_(){return(Math.random()-.5)*this.R_}};var rl="PersistentStream",Ko=class{constructor(t,e,r,i,o,a,l,h){this.Fi=t,this.w_=r,this.S_=i,this.connection=o,this.authCredentialsProvider=a,this.appCheckCredentialsProvider=l,this.listener=h,this.state=0,this.b_=0,this.D_=null,this.v_=null,this.stream=null,this.C_=0,this.F_=new di(t,e)}M_(){return this.state===1||this.state===5||this.x_()}x_(){return this.state===2||this.state===3}start(){this.C_=0,this.state!==4?this.auth():this.O_()}async stop(){this.M_()&&await this.close(0)}N_(){this.state=0,this.F_.reset()}B_(){this.x_()&&this.D_===null&&(this.D_=this.Fi.enqueueAfterDelay(this.w_,6e4,()=>this.L_()))}k_(t){this.q_(),this.stream.send(t)}async L_(){if(this.x_())return this.close(0)}q_(){this.D_&&(this.D_.cancel(),this.D_=null)}Q_(){this.v_&&(this.v_.cancel(),this.v_=null)}async close(t,e){this.q_(),this.Q_(),this.F_.cancel(),this.b_++,t!==4?this.F_.reset():e&&e.code===R.RESOURCE_EXHAUSTED?(Qt(e.toString()),Qt("Using maximum backoff delay to prevent overloading the backend."),this.F_.f_()):e&&e.code===R.UNAUTHENTICATED&&this.state!==3&&(this.authCredentialsProvider.invalidateToken(),this.appCheckCredentialsProvider.invalidateToken()),this.stream!==null&&(this.U_(),this.stream.close(),this.stream=null),this.state=t,await this.listener.n_(e)}U_(){}auth(){this.state=1;let t=this.K_(this.b_),e=this.b_;Promise.all([this.authCredentialsProvider.getToken(),this.appCheckCredentialsProvider.getToken()]).then(([r,i])=>{this.b_===e&&this.W_(r,i)},r=>{t(()=>{let i=new M(R.UNKNOWN,"Fetching auth token failed: "+r.message);return this.G_(i)})})}W_(t,e){let r=this.K_(this.b_);this.stream=this.z_(t,e),this.stream.Zo(()=>{r(()=>this.listener.Zo())}),this.stream.e_(()=>{r(()=>(this.state=2,this.v_=this.Fi.enqueueAfterDelay(this.S_,1e4,()=>(this.x_()&&(this.state=3),Promise.resolve())),this.listener.e_()))}),this.stream.n_(i=>{r(()=>this.G_(i))}),this.stream.onMessage(i=>{r(()=>++this.C_==1?this.j_(i):this.onNext(i))})}O_(){this.state=5,this.F_.g_(async()=>{this.state=0,this.start()})}G_(t){return L(rl,"close with error: ".concat(t)),this.stream=null,this.close(4,t)}K_(t){return e=>{this.Fi.enqueueAndForget(()=>this.b_===t?e():(L(rl,"stream callback skipped by getCloseGuardedDispatcher."),Promise.resolve()))}}},Ho=class extends Ko{constructor(t,e,r,i,o,a){super(t,"listen_stream_connection_backoff","listen_stream_idle","health_check_timeout",e,r,i,a),this.serializer=o}z_(t,e){return this.connection.P_("Listen",t,e)}j_(t){return this.onNext(t)}onNext(t){this.F_.reset();let e=am(this.serializer,t),r=function(o){if(!("targetChange"in o))return q.min();let a=o.targetChange;return a.targetIds&&a.targetIds.length?q.min():a.readTime?ze(a.readTime):q.min()}(t);return this.listener.J_(e,r)}H_(t){let e={};e.database=Xu(this.serializer),e.addTarget=function(o,a){let l,h=a.target;if(l=so(h)?{documents:cm(o,h)}:{query:um(o,h).Vt},l.targetId=a.targetId,a.resumeToken.approximateByteSize()>0){l.resumeToken=im(o,a.resumeToken);let f=mo(o,a.expectedCount);f!==null&&(l.expectedCount=f)}else if(a.snapshotVersion.compareTo(q.min())>0){l.readTime=rm(o,a.snapshotVersion.toTimestamp());let f=mo(o,a.expectedCount);f!==null&&(l.expectedCount=f)}return l}(this.serializer,t);let r=hm(this.serializer,t);r&&(e.labels=r),this.k_(e)}Y_(t){let e={};e.database=Xu(this.serializer),e.removeTarget=t,this.k_(e)}};var Wo=class{},Qo=class extends Wo{constructor(t,e,r,i){super(),this.authCredentials=t,this.appCheckCredentials=e,this.connection=r,this.serializer=i,this.ra=!1}ia(){if(this.ra)throw new M(R.FAILED_PRECONDITION,"The client has already been terminated.")}Wo(t,e,r,i){return this.ia(),Promise.all([this.authCredentials.getToken(),this.appCheckCredentials.getToken()]).then(([o,a])=>this.connection.Wo(t,go(e,r),i,o,a)).catch(o=>{throw o.name==="FirebaseError"?(o.code===R.UNAUTHENTICATED&&(this.authCredentials.invalidateToken(),this.appCheckCredentials.invalidateToken()),o):new M(R.UNKNOWN,o.toString())})}Jo(t,e,r,i,o){return this.ia(),Promise.all([this.authCredentials.getToken(),this.appCheckCredentials.getToken()]).then(([a,l])=>this.connection.Jo(t,go(e,r),i,a,l,o)).catch(a=>{throw a.name==="FirebaseError"?(a.code===R.UNAUTHENTICATED&&(this.authCredentials.invalidateToken(),this.appCheckCredentials.invalidateToken()),a):new M(R.UNKNOWN,a.toString())})}terminate(){this.ra=!0,this.connection.terminate()}},Jo=class{constructor(t,e){this.asyncQueue=t,this.onlineStateHandler=e,this.state="Unknown",this.sa=0,this.oa=null,this._a=!0}aa(){this.sa===0&&(this.ua("Unknown"),this.oa=this.asyncQueue.enqueueAfterDelay("online_state_timeout",1e4,()=>(this.oa=null,this.ca("Backend didn't respond within 10 seconds."),this.ua("Offline"),Promise.resolve())))}la(t){this.state==="Online"?this.ua("Unknown"):(this.sa++,this.sa>=1&&(this.ha(),this.ca("Connection failed 1 times. Most recent error: ".concat(t.toString())),this.ua("Offline")))}set(t){this.ha(),this.sa=0,t==="Online"&&(this._a=!1),this.ua(t)}ua(t){t!==this.state&&(this.state=t,this.onlineStateHandler(t))}ca(t){let e="Could not reach Cloud Firestore backend. ".concat(t,"\nThis typically indicates that your device does not have a healthy Internet connection at the moment. The client will operate in offline mode until it is able to successfully connect to the backend.");this._a?(Qt(e),this._a=!1):L("OnlineStateTracker",e)}ha(){this.oa!==null&&(this.oa.cancel(),this.oa=null)}};var cn="RemoteStore",Xo=class{constructor(t,e,r,i,o){this.localStore=t,this.datastore=e,this.asyncQueue=r,this.remoteSyncer={},this.Pa=[],this.Ta=new Map,this.Ia=new Set,this.da=[],this.Ea=o,this.Ea.xo(a=>{r.enqueueAndForget(async()=>{dr(this)&&(L(cn,"Restarting streams for network reachability change."),await async function(h){let f=H(h);f.Ia.add(4),await hr(f),f.Aa.set("Unknown"),f.Ia.delete(4),await ki(f)}(this))})}),this.Aa=new Jo(r,i)}};async function ki(n){if(dr(n))for(let t of n.da)await t(!0)}async function hr(n){for(let t of n.da)await t(!1)}function ph(n,t){let e=H(n);e.Ta.has(t.targetId)||(e.Ta.set(t.targetId,t),Ia(e)?Ea(e):fn(e).x_()&&ba(e,t))}function wa(n,t){let e=H(n),r=fn(e);e.Ta.delete(t),r.x_()&&mh(e,t),e.Ta.size===0&&(r.x_()?r.B_():dr(e)&&e.Aa.set("Unknown"))}function ba(n,t){if(n.Ra.$e(t.targetId),t.resumeToken.approximateByteSize()>0||t.snapshotVersion.compareTo(q.min())>0){let e=n.remoteSyncer.getRemoteKeysForTarget(t.targetId).size;t=t.withExpectedCount(e)}fn(n).H_(t)}function mh(n,t){n.Ra.$e(t),fn(n).Y_(t)}function Ea(n){n.Ra=new fo({getRemoteKeysForTarget:t=>n.remoteSyncer.getRemoteKeysForTarget(t),Et:t=>n.Ta.get(t)||null,lt:()=>n.datastore.serializer.databaseId}),fn(n).start(),n.Aa.aa()}function Ia(n){return dr(n)&&!fn(n).M_()&&n.Ta.size>0}function dr(n){return H(n).Ia.size===0}function gh(n){n.Ra=void 0}async function Am(n){n.Aa.set("Online")}async function xm(n){n.Ta.forEach((t,e)=>{ba(n,t)})}async function Sm(n,t){gh(n),Ia(n)?(n.Aa.la(t),Ea(n)):n.Aa.set("Unknown")}async function km(n,t,e){if(n.Aa.set("Online"),t instanceof si&&t.state===2&&t.cause)try{await async function(i,o){let a=o.cause;for(let l of o.targetIds)i.Ta.has(l)&&(await i.remoteSyncer.rejectListen(l,a),i.Ta.delete(l),i.Ra.removeTarget(l))}(n,t)}catch(r){L(cn,"Failed to remove targets %s: %s ",t.targetIds.join(","),r),await il(n,r)}else if(t instanceof je?n.Ra.Ye(t):t instanceof ii?n.Ra.it(t):n.Ra.et(t),!e.isEqual(q.min()))try{let r=await dh(n.localStore);e.compareTo(r)>=0&&await function(o,a){let l=o.Ra.Pt(a);return l.targetChanges.forEach((h,f)=>{if(h.resumeToken.approximateByteSize()>0){let y=o.Ta.get(f);y&&o.Ta.set(f,y.withResumeToken(h.resumeToken,a))}}),l.targetMismatches.forEach((h,f)=>{let y=o.Ta.get(h);if(!y)return;o.Ta.set(h,y.withResumeToken(yt.EMPTY_BYTE_STRING,y.snapshotVersion)),mh(o,h);let w=new nr(y.target,h,f,y.sequenceNumber);ba(o,w)}),o.remoteSyncer.applyRemoteEvent(l)}(n,e)}catch(r){L(cn,"Failed to raise snapshot:",r),await il(n,r)}}async function il(n,t,e){if(!dn(t))throw t;n.Ia.add(1),await hr(n),n.Aa.set("Offline"),e||(e=()=>dh(n.localStore)),n.asyncQueue.enqueueRetryable(async()=>{L(cn,"Retrying IndexedDB access"),await e(),n.Ia.delete(1),await ki(n)})}async function sl(n,t){let e=H(n);e.asyncQueue.verifyOperationInProgress(),L(cn,"RemoteStore received new credentials");let r=dr(e);e.Ia.add(3),await hr(e),r&&e.Aa.set("Unknown"),await e.remoteSyncer.handleCredentialChange(t),e.Ia.delete(3),await ki(e)}async function Pm(n,t){let e=H(n);t?(e.Ia.delete(2),await ki(e)):t||(e.Ia.add(2),await hr(e),e.Aa.set("Unknown"))}function fn(n){return n.Va||(n.Va=function(e,r,i){let o=H(e);return o.ia(),new Ho(r,o.connection,o.authCredentials,o.appCheckCredentials,o.serializer,i)}(n.datastore,n.asyncQueue,{Zo:Am.bind(null,n),e_:xm.bind(null,n),n_:Sm.bind(null,n),J_:km.bind(null,n)}),n.da.push(async t=>{t?(n.Va.N_(),Ia(n)?Ea(n):n.Aa.set("Unknown")):(await n.Va.stop(),gh(n))})),n.Va}var Yo=class n{constructor(t,e,r,i,o){this.asyncQueue=t,this.timerId=e,this.targetTimeMs=r,this.op=i,this.removalCallback=o,this.deferred=new ue,this.then=this.deferred.promise.then.bind(this.deferred.promise),this.deferred.promise.catch(a=>{})}get promise(){return this.deferred.promise}static createAndSchedule(t,e,r,i,o){let a=Date.now()+r,l=new n(t,e,a,i,o);return l.start(r),l}start(t){this.timerHandle=setTimeout(()=>this.handleDelayElapsed(),t)}skipDelay(){return this.handleDelayElapsed()}cancel(t){this.timerHandle!==null&&(this.clearTimeout(),this.deferred.reject(new M(R.CANCELLED,"Operation cancelled"+(t?": "+t:""))))}handleDelayElapsed(){this.asyncQueue.enqueueAndForget(()=>this.timerHandle!==null?(this.clearTimeout(),this.op().then(t=>this.deferred.resolve(t))):Promise.resolve())}clearTimeout(){this.timerHandle!==null&&(this.removalCallback(this),clearTimeout(this.timerHandle),this.timerHandle=null)}};function yh(n,t){if(Qt("AsyncQueue","".concat(t,": ").concat(n)),dn(n))return new M(R.UNAVAILABLE,"".concat(t,": ").concat(n));throw n}var fi=class n{static emptySet(t){return new n(t.comparator)}constructor(t){this.comparator=t?(e,r)=>t(e,r)||U.comparator(e.key,r.key):(e,r)=>U.comparator(e.key,r.key),this.keyedMap=Un(),this.sortedSet=new rt(this.comparator)}has(t){return this.keyedMap.get(t)!=null}get(t){return this.keyedMap.get(t)}first(){return this.sortedSet.minKey()}last(){return this.sortedSet.maxKey()}isEmpty(){return this.sortedSet.isEmpty()}indexOf(t){let e=this.keyedMap.get(t);return e?this.sortedSet.indexOf(e):-1}get size(){return this.sortedSet.size}forEach(t){this.sortedSet.inorderTraversal((e,r)=>(t(e),!1))}add(t){let e=this.delete(t.key);return e.copy(e.keyedMap.insert(t.key,t),e.sortedSet.insert(t,null))}delete(t){let e=this.get(t);return e?this.copy(this.keyedMap.remove(t),this.sortedSet.remove(e)):this}isEqual(t){if(!(t instanceof n)||this.size!==t.size)return!1;let e=this.sortedSet.getIterator(),r=t.sortedSet.getIterator();for(;e.hasNext();){let i=e.getNext().key,o=r.getNext().key;if(!i.isEqual(o))return!1}return!0}toString(){let t=[];return this.forEach(e=>{t.push(e.toString())}),t.length===0?"DocumentSet ()":"DocumentSet (\n  "+t.join("  \n")+"\n)"}copy(t,e){let r=new n;return r.comparator=this.comparator,r.keyedMap=t,r.sortedSet=e,r}};var pi=class{constructor(){this.fa=new rt(U.comparator)}track(t){let e=t.doc.key,r=this.fa.get(e);r?t.type!==0&&r.type===3?this.fa=this.fa.insert(e,t):t.type===3&&r.type!==1?this.fa=this.fa.insert(e,{type:r.type,doc:t.doc}):t.type===2&&r.type===2?this.fa=this.fa.insert(e,{type:2,doc:t.doc}):t.type===2&&r.type===0?this.fa=this.fa.insert(e,{type:0,doc:t.doc}):t.type===1&&r.type===0?this.fa=this.fa.remove(e):t.type===1&&r.type===2?this.fa=this.fa.insert(e,{type:1,doc:r.doc}):t.type===0&&r.type===1?this.fa=this.fa.insert(e,{type:2,doc:t.doc}):$(63341,{At:t,ga:r}):this.fa=this.fa.insert(e,t)}pa(){let t=[];return this.fa.inorderTraversal((e,r)=>{t.push(r)}),t}},un=class n{constructor(t,e,r,i,o,a,l,h,f){this.query=t,this.docs=e,this.oldDocs=r,this.docChanges=i,this.mutatedKeys=o,this.fromCache=a,this.syncStateChanged=l,this.excludesMetadataChanges=h,this.hasCachedResults=f}static fromInitialDocuments(t,e,r,i,o){let a=[];return e.forEach(l=>{a.push({type:0,doc:l})}),new n(t,e,fi.emptySet(e),a,r,i,!0,!1,o)}get hasPendingWrites(){return!this.mutatedKeys.isEmpty()}isEqual(t){if(!(this.fromCache===t.fromCache&&this.hasCachedResults===t.hasCachedResults&&this.syncStateChanged===t.syncStateChanged&&this.mutatedKeys.isEqual(t.mutatedKeys)&&xi(this.query,t.query)&&this.docs.isEqual(t.docs)&&this.oldDocs.isEqual(t.oldDocs)))return!1;let e=this.docChanges,r=t.docChanges;if(e.length!==r.length)return!1;for(let i=0;i<e.length;i++)if(e[i].type!==r[i].type||!e[i].doc.isEqual(r[i].doc))return!1;return!0}};var Zo=class{constructor(){this.ya=void 0,this.wa=[]}Sa(){return this.wa.some(t=>t.ba())}},ta=class{constructor(){this.queries=ol(),this.onlineState="Unknown",this.Da=new Set}terminate(){(function(e,r){let i=H(e),o=i.queries;i.queries=ol(),o.forEach((a,l)=>{for(let h of l.wa)h.onError(r)})})(this,new M(R.ABORTED,"Firestore shutting down"))}};function ol(){return new Yt(n=>Wl(n),xi)}async function Rm(n,t){let e=H(n),r=3,i=t.query,o=e.queries.get(i);o?!o.Sa()&&t.ba()&&(r=2):(o=new Zo,r=t.ba()?0:1);try{switch(r){case 0:o.ya=await e.onListen(i,!0);break;case 1:o.ya=await e.onListen(i,!1);break;case 2:await e.onFirstRemoteStoreListen(i)}}catch(a){let l=yh(a,"Initialization of query '".concat(Be(t.query),"' failed"));return void t.onError(l)}e.queries.set(i,o),o.wa.push(t),t.va(e.onlineState),o.ya&&t.Ca(o.ya)&&Ta(e)}async function Cm(n,t){let e=H(n),r=t.query,i=3,o=e.queries.get(r);if(o){let a=o.wa.indexOf(t);a>=0&&(o.wa.splice(a,1),o.wa.length===0?i=t.ba()?0:1:!o.Sa()&&t.ba()&&(i=2))}switch(i){case 0:return e.queries.delete(r),e.onUnlisten(r,!0);case 1:return e.queries.delete(r),e.onUnlisten(r,!1);case 2:return e.onLastRemoteStoreUnlisten(r);default:return}}function Vm(n,t){let e=H(n),r=!1;for(let i of t){let o=i.query,a=e.queries.get(o);if(a){for(let l of a.wa)l.Ca(i)&&(r=!0);a.ya=i}}r&&Ta(e)}function Dm(n,t,e){let r=H(n),i=r.queries.get(t);if(i)for(let o of i.wa)o.onError(e);r.queries.delete(t)}function Ta(n){n.Da.forEach(t=>{t.next()})}var ea,al;(al=ea||(ea={})).Fa="default",al.Cache="cache";var na=class{constructor(t,e,r){this.query=t,this.Ma=e,this.xa=!1,this.Oa=null,this.onlineState="Unknown",this.options=r||{}}Ca(t){if(!this.options.includeMetadataChanges){let r=[];for(let i of t.docChanges)i.type!==3&&r.push(i);t=new un(t.query,t.docs,t.oldDocs,r,t.mutatedKeys,t.fromCache,t.syncStateChanged,!0,t.hasCachedResults)}let e=!1;return this.xa?this.Na(t)&&(this.Ma.next(t),e=!0):this.Ba(t,this.onlineState)&&(this.La(t),e=!0),this.Oa=t,e}onError(t){this.Ma.error(t)}va(t){this.onlineState=t;let e=!1;return this.Oa&&!this.xa&&this.Ba(this.Oa,t)&&(this.La(this.Oa),e=!0),e}Ba(t,e){if(!t.fromCache||!this.ba())return!0;let r=e!=="Offline";return(!this.options.ka||!r)&&(!t.docs.isEmpty()||t.hasCachedResults||e==="Offline")}Na(t){if(t.docChanges.length>0)return!0;let e=this.Oa&&this.Oa.hasPendingWrites!==t.hasPendingWrites;return!(!t.syncStateChanged&&!e)&&this.options.includeMetadataChanges===!0}La(t){t=un.fromInitialDocuments(t.query,t.docs,t.mutatedKeys,t.fromCache,t.hasCachedResults),this.xa=!0,this.Ma.next(t)}ba(){return this.options.source!==ea.Cache}};var mi=class{constructor(t){this.key=t}},gi=class{constructor(t){this.key=t}},ra=class{constructor(t,e){this.query=t,this.Ha=e,this.Ya=null,this.hasCachedResults=!1,this.current=!1,this.Za=W(),this.mutatedKeys=W(),this.Xa=Ql(t),this.eu=new fi(this.Xa)}get tu(){return this.Ha}nu(t,e){let r=e?e.ru:new pi,i=e?e.eu:this.eu,o=e?e.mutatedKeys:this.mutatedKeys,a=i,l=!1,h=this.query.limitType==="F"&&i.size===this.query.limit?i.last():null,f=this.query.limitType==="L"&&i.size===this.query.limit?i.first():null;if(t.inorderTraversal((y,w)=>{let E=i.get(y),x=Si(this.query,w)?w:null,C=!!E&&this.mutatedKeys.has(E.key),N=!!x&&(x.hasLocalMutations||this.mutatedKeys.has(x.key)&&x.hasCommittedMutations),V=!1;E&&x?E.data.isEqual(x.data)?C!==N&&(r.track({type:3,doc:x}),V=!0):this.iu(E,x)||(r.track({type:2,doc:x}),V=!0,(h&&this.Xa(x,h)>0||f&&this.Xa(x,f)<0)&&(l=!0)):!E&&x?(r.track({type:0,doc:x}),V=!0):E&&!x&&(r.track({type:1,doc:E}),V=!0,(h||f)&&(l=!0)),V&&(x?(a=a.add(x),o=N?o.add(y):o.delete(y)):(a=a.delete(y),o=o.delete(y)))}),this.query.limit!==null)for(;a.size>this.query.limit;){let y=this.query.limitType==="F"?a.last():a.first();a=a.delete(y.key),o=o.delete(y.key),r.track({type:1,doc:y})}return{eu:a,ru:r,Ds:l,mutatedKeys:o}}iu(t,e){return t.hasLocalMutations&&e.hasCommittedMutations&&!e.hasLocalMutations}applyChanges(t,e,r,i){let o=this.eu;this.eu=t.eu,this.mutatedKeys=t.mutatedKeys;let a=t.ru.pa();a.sort((y,w)=>function(x,C){let N=V=>{switch(V){case 0:return 1;case 2:case 3:return 2;case 1:return 0;default:return $(20277,{At:V})}};return N(x)-N(C)}(y.type,w.type)||this.Xa(y.doc,w.doc)),this.su(r),i=i!=null&&i;let l=e&&!i?this.ou():[],h=this.Za.size===0&&this.current&&!i?1:0,f=h!==this.Ya;return this.Ya=h,a.length!==0||f?{snapshot:new un(this.query,t.eu,o,a,t.mutatedKeys,h===0,f,!1,!!r&&r.resumeToken.approximateByteSize()>0),_u:l}:{_u:l}}va(t){return this.current&&t==="Offline"?(this.current=!1,this.applyChanges({eu:this.eu,ru:new pi,mutatedKeys:this.mutatedKeys,Ds:!1},!1)):{_u:[]}}au(t){return!this.Ha.has(t)&&!!this.eu.has(t)&&!this.eu.get(t).hasLocalMutations}su(t){t&&(t.addedDocuments.forEach(e=>this.Ha=this.Ha.add(e)),t.modifiedDocuments.forEach(e=>{}),t.removedDocuments.forEach(e=>this.Ha=this.Ha.delete(e)),this.current=t.current)}ou(){if(!this.current)return[];let t=this.Za;this.Za=W(),this.eu.forEach(r=>{this.au(r.key)&&(this.Za=this.Za.add(r.key))});let e=[];return t.forEach(r=>{this.Za.has(r)||e.push(new gi(r))}),this.Za.forEach(r=>{t.has(r)||e.push(new mi(r))}),e}uu(t){this.Ha=t.qs,this.Za=W();let e=this.nu(t.documents);return this.applyChanges(e,!0)}cu(){return un.fromInitialDocuments(this.query,this.eu,this.mutatedKeys,this.Ya===0,this.hasCachedResults)}},Aa="SyncEngine",ia=class{constructor(t,e,r){this.query=t,this.targetId=e,this.view=r}},sa=class{constructor(t){this.key=t,this.lu=!1}},oa=class{constructor(t,e,r,i,o,a){this.localStore=t,this.remoteStore=e,this.eventManager=r,this.sharedClientState=i,this.currentUser=o,this.maxConcurrentLimboResolutions=a,this.hu={},this.Pu=new Yt(l=>Wl(l),xi),this.Tu=new Map,this.Iu=new Set,this.du=new rt(U.comparator),this.Eu=new Map,this.Au=new ir,this.Ru={},this.Vu=new Map,this.mu=rr.ur(),this.onlineState="Unknown",this.fu=void 0}get isPrimaryClient(){return this.fu===!0}};async function Nm(n,t,e=!0){let r=Eh(n),i,o=r.Pu.get(t);return o?(r.sharedClientState.addLocalQueryTarget(o.targetId),i=o.view.cu()):i=await _h(r,t,e,!0),i}async function Om(n,t){let e=Eh(n);await _h(e,t,!0,!1)}async function _h(n,t,e,r){let i=await Em(n.localStore,Lt(t)),o=i.targetId,a=n.sharedClientState.addLocalQueryTarget(o,e),l;return r&&(l=await Lm(n,t,o,a==="current",i.resumeToken)),n.isPrimaryClient&&e&&ph(n.remoteStore,i),l}async function Lm(n,t,e,r,i){n.gu=(w,E,x)=>async function(N,V,B,k){let O=V.view.nu(B);O.Ds&&(O=await el(N.localStore,V.query,!1).then(({documents:v})=>V.view.nu(v,O)));let D=k&&k.targetChanges.get(V.targetId),j=k&&k.targetMismatches.get(V.targetId)!=null,F=V.view.applyChanges(O,N.isPrimaryClient,D,j);return ul(N,V.targetId,F._u),F.snapshot}(n,w,E,x);let o=await el(n.localStore,t,!0),a=new ra(t,o.qs),l=a.nu(o.documents),h=er.createSynthesizedTargetChangeForCurrentChange(e,r&&n.onlineState!=="Offline",i),f=a.applyChanges(l,n.isPrimaryClient,h);ul(n,e,f._u);let y=new ia(t,e,a);return n.Pu.set(t,y),n.Tu.has(e)?n.Tu.get(e).push(t):n.Tu.set(e,[t]),f.snapshot}async function Fm(n,t,e){let r=H(n),i=r.Pu.get(t),o=r.Tu.get(i.targetId);if(o.length>1)return r.Tu.set(i.targetId,o.filter(a=>!xi(a,t))),void r.Pu.delete(t);r.isPrimaryClient?(r.sharedClientState.removeLocalQueryTarget(i.targetId),r.sharedClientState.isActiveQueryTarget(i.targetId)||await Bo(r.localStore,i.targetId,!1).then(()=>{r.sharedClientState.clearQueryState(i.targetId),e&&wa(r.remoteStore,i.targetId),aa(r,i.targetId)}).catch(Ii)):(aa(r,i.targetId),await Bo(r.localStore,i.targetId,!0))}async function Mm(n,t){let e=H(n),r=e.Pu.get(t),i=e.Tu.get(r.targetId);e.isPrimaryClient&&i.length===1&&(e.sharedClientState.removeLocalQueryTarget(r.targetId),wa(e.remoteStore,r.targetId))}async function vh(n,t){let e=H(n);try{let r=await wm(e.localStore,t);t.targetChanges.forEach((i,o)=>{let a=e.Eu.get(o);a&&(tt(i.addedDocuments.size+i.modifiedDocuments.size+i.removedDocuments.size<=1,22616),i.addedDocuments.size>0?a.lu=!0:i.modifiedDocuments.size>0?tt(a.lu,14607):i.removedDocuments.size>0&&(tt(a.lu,42227),a.lu=!1))}),await bh(e,r,t)}catch(r){await Ii(r)}}function cl(n,t,e){let r=H(n);if(r.isPrimaryClient&&e===0||!r.isPrimaryClient&&e===1){let i=[];r.Pu.forEach((o,a)=>{let l=a.view.va(t);l.snapshot&&i.push(l.snapshot)}),function(a,l){let h=H(a);h.onlineState=l;let f=!1;h.queries.forEach((y,w)=>{for(let E of w.wa)E.va(l)&&(f=!0)}),f&&Ta(h)}(r.eventManager,t),i.length&&r.hu.J_(i),r.onlineState=t,r.isPrimaryClient&&r.sharedClientState.setOnlineState(t)}}async function Bm(n,t,e){let r=H(n);r.sharedClientState.updateQueryState(t,"rejected",e);let i=r.Eu.get(t),o=i&&i.key;if(o){let a=new rt(U.comparator);a=a.insert(o,Vt.newNoDocument(o,q.min()));let l=W().add(o),h=new ri(q.min(),new Map,new rt(z),a,l);await vh(r,h),r.du=r.du.remove(o),r.Eu.delete(t),xa(r)}else await Bo(r.localStore,t,!1).then(()=>aa(r,t,e)).catch(Ii)}function aa(n,t,e=null){n.sharedClientState.removeLocalQueryTarget(t);for(let r of n.Tu.get(t))n.Pu.delete(r),e&&n.hu.pu(r,e);n.Tu.delete(t),n.isPrimaryClient&&n.Au.zr(t).forEach(r=>{n.Au.containsKey(r)||wh(n,r)})}function wh(n,t){n.Iu.delete(t.path.canonicalString());let e=n.du.get(t);e!==null&&(wa(n.remoteStore,e),n.du=n.du.remove(t),n.Eu.delete(e),xa(n))}function ul(n,t,e){for(let r of e)r instanceof mi?(n.Au.addReference(r.key,t),Um(n,r)):r instanceof gi?(L(Aa,"Document no longer in limbo: "+r.key),n.Au.removeReference(r.key,t),n.Au.containsKey(r.key)||wh(n,r.key)):$(19791,{yu:r})}function Um(n,t){let e=t.key,r=e.path.canonicalString();n.du.get(e)||n.Iu.has(r)||(L(Aa,"New document in limbo: "+e),n.Iu.add(r),xa(n))}function xa(n){for(;n.Iu.size>0&&n.du.size<n.maxConcurrentLimboResolutions;){let t=n.Iu.values().next().value;n.Iu.delete(t);let e=new U(nt.fromString(t)),r=n.mu.next();n.Eu.set(r,new sa(e)),n.du=n.du.insert(e,r),ph(n.remoteStore,new nr(Lt(_a(e.path)),r,"TargetPurposeLimboResolution",Xe.ue))}}async function bh(n,t,e){let r=H(n),i=[],o=[],a=[];r.Pu.isEmpty()||(r.Pu.forEach((l,h)=>{a.push(r.gu(h,t,e).then(f=>{var y;if((f||e)&&r.isPrimaryClient){let w=f?!f.fromCache:(y=e==null?void 0:e.targetChanges.get(h.targetId))===null||y===void 0?void 0:y.current;r.sharedClientState.updateQueryState(h.targetId,w?"current":"not-current")}if(f){i.push(f);let w=Oo.Es(h.targetId,f);o.push(w)}}))}),await Promise.all(a),r.hu.J_(i),await async function(h,f){let y=H(h);try{await y.persistence.runTransaction("notifyLocalViewChanges","readwrite",w=>S.forEach(f,E=>S.forEach(E.Is,x=>y.persistence.referenceDelegate.addReference(w,E.targetId,x)).next(()=>S.forEach(E.ds,x=>y.persistence.referenceDelegate.removeReference(w,E.targetId,x)))))}catch(w){if(!dn(w))throw w;L(va,"Failed to update sequence numbers: "+w)}for(let w of f){let E=w.targetId;if(!w.fromCache){let x=y.Fs.get(E),C=x.snapshotVersion,N=x.withLastLimboFreeSnapshotVersion(C);y.Fs=y.Fs.insert(E,N)}}}(r.localStore,o))}async function $m(n,t){let e=H(n);if(!e.currentUser.isEqual(t)){L(Aa,"User change. New user:",t.toKey());let r=await hh(e.localStore,t);e.currentUser=t,function(o,a){o.Vu.forEach(l=>{l.forEach(h=>{h.reject(new M(R.CANCELLED,a))})}),o.Vu.clear()}(e,"'waitForPendingWrites' promise is rejected due to a user change."),e.sharedClientState.handleUserChange(t,r.removedBatchIds,r.addedBatchIds),await bh(e,r.Bs)}}function qm(n,t){let e=H(n),r=e.Eu.get(t);if(r&&r.lu)return W().add(r.key);{let i=W(),o=e.Tu.get(t);if(!o)return i;for(let a of o){let l=e.Pu.get(a);i=i.unionWith(l.view.tu)}return i}}function Eh(n){let t=H(n);return t.remoteStore.remoteSyncer.applyRemoteEvent=vh.bind(null,t),t.remoteStore.remoteSyncer.getRemoteKeysForTarget=qm.bind(null,t),t.remoteStore.remoteSyncer.rejectListen=Bm.bind(null,t),t.hu.J_=Vm.bind(null,t.eventManager),t.hu.pu=Dm.bind(null,t.eventManager),t}var ln=class{constructor(){this.kind="memory",this.synchronizeTabs=!1}async initialize(t){this.serializer=fh(t.databaseInfo.databaseId),this.sharedClientState=this.bu(t),this.persistence=this.Du(t),await this.persistence.start(),this.localStore=this.vu(t),this.gcScheduler=this.Cu(t,this.localStore),this.indexBackfillerScheduler=this.Fu(t,this.localStore)}Cu(t,e){return null}Fu(t,e){return null}vu(t){return vm(this.persistence,new Fo,t.initialUser,this.serializer)}Du(t){return new ci(No.Vi,this.serializer)}bu(t){return new Uo}async terminate(){var t,e;(t=this.gcScheduler)===null||t===void 0||t.stop(),(e=this.indexBackfillerScheduler)===null||e===void 0||e.stop(),this.sharedClientState.shutdown(),await this.persistence.shutdown()}};ln.provider={build:()=>new ln};var ca=class extends ln{constructor(t){super(),this.cacheSizeBytes=t}Cu(t,e){tt(this.persistence.referenceDelegate instanceof ui,46915);let r=this.persistence.referenceDelegate.garbageCollector;return new bo(r,t.asyncQueue,e)}Du(t){let e=this.cacheSizeBytes!==void 0?kt.withCacheSize(this.cacheSizeBytes):kt.DEFAULT;return new ci(r=>ui.Vi(r,e),this.serializer)}};var sr=class{async initialize(t,e){this.localStore||(this.localStore=t.localStore,this.sharedClientState=t.sharedClientState,this.datastore=this.createDatastore(e),this.remoteStore=this.createRemoteStore(e),this.eventManager=this.createEventManager(e),this.syncEngine=this.createSyncEngine(e,!t.synchronizeTabs),this.sharedClientState.onlineStateHandler=r=>cl(this.syncEngine,r,1),this.remoteStore.remoteSyncer.handleCredentialChange=$m.bind(null,this.syncEngine),await Pm(this.remoteStore,this.syncEngine.isPrimaryClient))}createEventManager(t){return function(){return new ta}()}createDatastore(t){let e=fh(t.databaseInfo.databaseId),r=function(o){return new Go(o)}(t.databaseInfo);return function(o,a,l,h){return new Qo(o,a,l,h)}(t.authCredentials,t.appCheckCredentials,r,e)}createRemoteStore(t){return function(r,i,o,a,l){return new Xo(r,i,o,a,l)}(this.localStore,this.datastore,t.asyncQueue,e=>cl(this.syncEngine,e,0),function(){return hi.C()?new hi:new $o}())}createSyncEngine(t,e){return function(i,o,a,l,h,f,y){let w=new oa(i,o,a,l,h,f);return y&&(w.fu=!0),w}(this.localStore,this.remoteStore,this.eventManager,this.sharedClientState,t.initialUser,t.maxConcurrentLimboResolutions,e)}async terminate(){var t,e;await async function(i){let o=H(i);L(cn,"RemoteStore shutting down."),o.Ia.add(5),await hr(o),o.Ea.shutdown(),o.Aa.set("Unknown")}(this.remoteStore),(t=this.datastore)===null||t===void 0||t.terminate(),(e=this.eventManager)===null||e===void 0||e.terminate()}};sr.provider={build:()=>new sr};var ua=class{constructor(t){this.observer=t,this.muted=!1}next(t){this.muted||this.observer.next&&this.xu(this.observer.next,t)}error(t){this.muted||(this.observer.error?this.xu(this.observer.error,t):Qt("Uncaught Error in snapshot listener:",t.toString()))}Ou(){this.muted=!0}xu(t,e){setTimeout(()=>{this.muted||t(e)},0)}};var fe="FirestoreClient",la=class{constructor(t,e,r,i,o){this.authCredentials=t,this.appCheckCredentials=e,this.asyncQueue=r,this.databaseInfo=i,this.user=ut.UNAUTHENTICATED,this.clientId=Kn.newId(),this.authCredentialListener=()=>Promise.resolve(),this.appCheckCredentialListener=()=>Promise.resolve(),this._uninitializedComponentsProvider=o,this.authCredentials.start(r,async a=>{L(fe,"Received user=",a.uid),await this.authCredentialListener(a),this.user=a}),this.appCheckCredentials.start(r,a=>(L(fe,"Received new app check token=",a),this.appCheckCredentialListener(a,this.user)))}get configuration(){return{asyncQueue:this.asyncQueue,databaseInfo:this.databaseInfo,clientId:this.clientId,authCredentials:this.authCredentials,appCheckCredentials:this.appCheckCredentials,initialUser:this.user,maxConcurrentLimboResolutions:100}}setCredentialChangeListener(t){this.authCredentialListener=t}setAppCheckTokenChangeListener(t){this.appCheckCredentialListener=t}terminate(){this.asyncQueue.enterRestrictedMode();let t=new ue;return this.asyncQueue.enqueueAndForgetEvenWhileRestricted(async()=>{try{this._onlineComponents&&await this._onlineComponents.terminate(),this._offlineComponents&&await this._offlineComponents.terminate(),this.authCredentials.shutdown(),this.appCheckCredentials.shutdown(),t.resolve()}catch(e){let r=yh(e,"Failed to shutdown persistence");t.reject(r)}}),t.promise}};async function Fs(n,t){n.asyncQueue.verifyOperationInProgress(),L(fe,"Initializing OfflineComponentProvider");let e=n.configuration;await t.initialize(e);let r=e.initialUser;n.setCredentialChangeListener(async i=>{r.isEqual(i)||(await hh(t.localStore,i),r=i)}),t.persistence.setDatabaseDeletedListener(()=>{le("Terminating Firestore due to IndexedDb database deletion"),n.terminate().then(()=>{L("Terminating Firestore due to IndexedDb database deletion completed successfully")}).catch(i=>{le("Terminating Firestore due to IndexedDb database deletion failed",i)})}),n._offlineComponents=t}async function ll(n,t){n.asyncQueue.verifyOperationInProgress();let e=await jm(n);L(fe,"Initializing OnlineComponentProvider"),await t.initialize(e,n.configuration),n.setCredentialChangeListener(r=>sl(t.remoteStore,r)),n.setAppCheckTokenChangeListener((r,i)=>sl(t.remoteStore,i)),n._onlineComponents=t}async function jm(n){if(!n._offlineComponents)if(n._uninitializedComponentsProvider){L(fe,"Using user provided OfflineComponentProvider");try{await Fs(n,n._uninitializedComponentsProvider._offline)}catch(t){let e=t;if(!function(i){return i.name==="FirebaseError"?i.code===R.FAILED_PRECONDITION||i.code===R.UNIMPLEMENTED:!(typeof DOMException!="undefined"&&i instanceof DOMException)||i.code===22||i.code===20||i.code===11}(e))throw e;le("Error using user provided cache. Falling back to memory cache: "+e),await Fs(n,new ln)}}else L(fe,"Using default OfflineComponentProvider"),await Fs(n,new ca(void 0));return n._offlineComponents}async function zm(n){return n._onlineComponents||(n._uninitializedComponentsProvider?(L(fe,"Using user provided OnlineComponentProvider"),await ll(n,n._uninitializedComponentsProvider._online)):(L(fe,"Using default OnlineComponentProvider"),await ll(n,new sr))),n._onlineComponents}async function hl(n){let t=await zm(n),e=t.eventManager;return e.onListen=Nm.bind(null,t.syncEngine),e.onUnlisten=Fm.bind(null,t.syncEngine),e.onFirstRemoteStoreListen=Om.bind(null,t.syncEngine),e.onLastRemoteStoreUnlisten=Mm.bind(null,t.syncEngine),e}function Ih(n){let t={};return n.timeoutSeconds!==void 0&&(t.timeoutSeconds=n.timeoutSeconds),t}var dl=new Map;var Th="firestore.googleapis.com",fl=!0,yi=class{constructor(t){var e,r;if(t.host===void 0){if(t.ssl!==void 0)throw new M(R.INVALID_ARGUMENT,"Can't provide ssl option if host option is not set");this.host=Th,this.ssl=fl}else this.host=t.host,this.ssl=(e=t.ssl)!==null&&e!==void 0?e:fl;if(this.isUsingEmulator=t.emulatorOptions!==void 0,this.credentials=t.credentials,this.ignoreUndefinedProperties=!!t.ignoreUndefinedProperties,this.localCache=t.localCache,t.cacheSizeBytes===void 0)this.cacheSizeBytes=lh;else{if(t.cacheSizeBytes!==-1&&t.cacheSizeBytes<gm)throw new M(R.INVALID_ARGUMENT,"cacheSizeBytes must be at least 1048576");this.cacheSizeBytes=t.cacheSizeBytes}hp("experimentalForceLongPolling",t.experimentalForceLongPolling,"experimentalAutoDetectLongPolling",t.experimentalAutoDetectLongPolling),this.experimentalForceLongPolling=!!t.experimentalForceLongPolling,this.experimentalForceLongPolling?this.experimentalAutoDetectLongPolling=!1:t.experimentalAutoDetectLongPolling===void 0?this.experimentalAutoDetectLongPolling=!0:this.experimentalAutoDetectLongPolling=!!t.experimentalAutoDetectLongPolling,this.experimentalLongPollingOptions=Ih((r=t.experimentalLongPollingOptions)!==null&&r!==void 0?r:{}),function(o){if(o.timeoutSeconds!==void 0){if(isNaN(o.timeoutSeconds))throw new M(R.INVALID_ARGUMENT,"invalid long polling timeout: ".concat(o.timeoutSeconds," (must not be NaN)"));if(o.timeoutSeconds<5)throw new M(R.INVALID_ARGUMENT,"invalid long polling timeout: ".concat(o.timeoutSeconds," (minimum allowed value is 5)"));if(o.timeoutSeconds>30)throw new M(R.INVALID_ARGUMENT,"invalid long polling timeout: ".concat(o.timeoutSeconds," (maximum allowed value is 30)"))}}(this.experimentalLongPollingOptions),this.useFetchStreams=!!t.useFetchStreams}isEqual(t){return this.host===t.host&&this.ssl===t.ssl&&this.credentials===t.credentials&&this.cacheSizeBytes===t.cacheSizeBytes&&this.experimentalForceLongPolling===t.experimentalForceLongPolling&&this.experimentalAutoDetectLongPolling===t.experimentalAutoDetectLongPolling&&function(r,i){return r.timeoutSeconds===i.timeoutSeconds}(this.experimentalLongPollingOptions,t.experimentalLongPollingOptions)&&this.ignoreUndefinedProperties===t.ignoreUndefinedProperties&&this.useFetchStreams===t.useFetchStreams}},or=class{constructor(t,e,r,i){this._authCredentials=t,this._appCheckCredentials=e,this._databaseId=r,this._app=i,this.type="firestore-lite",this._persistenceKey="(lite)",this._settings=new yi({}),this._settingsFrozen=!1,this._emulatorOptions={},this._terminateTask="notTerminated"}get app(){if(!this._app)throw new M(R.FAILED_PRECONDITION,"Firestore was not initialized using the Firebase SDK. 'app' is not available");return this._app}get _initialized(){return this._settingsFrozen}get _terminated(){return this._terminateTask!=="notTerminated"}_setSettings(t){if(this._settingsFrozen)throw new M(R.FAILED_PRECONDITION,"Firestore has already been started and its settings can no longer be changed. You can only modify settings before calling any other methods on a Firestore object.");this._settings=new yi(t),this._emulatorOptions=t.emulatorOptions||{},t.credentials!==void 0&&(this._authCredentials=function(r){if(!r)return new Ms;switch(r.type){case"firstParty":return new qs(r.sessionIndex||"0",r.iamToken||null,r.authTokenFactory||null);case"provider":return r.client;default:throw new M(R.INVALID_ARGUMENT,"makeAuthCredentialsProvider failed due to invalid credential type")}}(t.credentials))}_getSettings(){return this._settings}_getEmulatorOptions(){return this._emulatorOptions}_freezeSettings(){return this._settingsFrozen=!0,this._settings}_delete(){return this._terminateTask==="notTerminated"&&(this._terminateTask=this._terminate()),this._terminateTask}async _restart(){this._terminateTask==="notTerminated"?await this._terminate():this._terminateTask="notTerminated"}toJSON(){return{app:this._app,databaseId:this._databaseId,settings:this._settings}}_terminate(){return function(e){let r=dl.get(e);r&&(L("ComponentProvider","Removing Datastore"),dl.delete(e),r.terminate())}(this),Promise.resolve()}};function Gm(n,t,e,r={}){var i;n=Gr(n,or);let o=Lr(t),a=n._getSettings(),l=Object.assign(Object.assign({},a),{emulatorOptions:n._getEmulatorOptions()}),h="".concat(t,":").concat(e);o&&(tu("https://".concat(h)),nu("Firestore",!0)),a.host!==Th&&a.host!==h&&le("Host has been set in both settings() and connectFirestoreEmulator(), emulator host will be used.");let f=Object.assign(Object.assign({},a),{host:h,ssl:o,emulatorOptions:r});if(!Oe(f,l)&&(n._setSettings(f),r.mockUserToken)){let y,w;if(typeof r.mockUserToken=="string")y=r.mockUserToken,w=ut.MOCK_USER;else{y=eu(r.mockUserToken,(i=n._app)===null||i===void 0?void 0:i.options.projectId);let E=r.mockUserToken.sub||r.mockUserToken.user_id;if(!E)throw new M(R.INVALID_ARGUMENT,"mockUserToken must contain 'sub' or 'user_id' field!");w=new ut(E)}n._authCredentials=new Bs(new Wr(y,w))}}var _i=class n{constructor(t,e,r){this.converter=e,this._query=r,this.type="query",this.firestore=t}withConverter(t){return new n(this.firestore,t,this._query)}},Pt=class n{constructor(t,e,r){this.converter=e,this._key=r,this.type="document",this.firestore=t}get _path(){return this._key.path}get id(){return this._key.path.lastSegment()}get path(){return this._key.path.canonicalString()}get parent(){return new ar(this.firestore,this.converter,this._key.path.popLast())}withConverter(t){return new n(this.firestore,t,this._key)}toJSON(){return{type:n._jsonSchemaVersion,referencePath:this._key.toString()}}static fromJSON(t,e,r){if(ur(e,n._jsonSchema))return new n(t,r||null,new U(nt.fromString(e.referencePath)))}};Pt._jsonSchemaVersion="firestore/documentReference/1.0",Pt._jsonSchema={type:at("string",Pt._jsonSchemaVersion),referencePath:at("string")};var ar=class n extends _i{constructor(t,e,r){super(t,e,_a(r)),this._path=r,this.type="collection"}get id(){return this._query.path.lastSegment()}get path(){return this._query.path.canonicalString()}get parent(){let t=this._path.popLast();return t.isEmpty()?null:new Pt(this.firestore,null,new U(t))}withConverter(t){return new n(this.firestore,t,this._path)}};function Ah(n,t,...e){if(n=hs(n),arguments.length===1&&(t=Kn.newId()),lp("doc","path",t),n instanceof or){let r=nt.fromString(t,...e);return Ru(r),new Pt(n,null,new U(r))}{if(!(n instanceof Pt||n instanceof ar))throw new M(R.INVALID_ARGUMENT,"Expected first argument to collection() to be a CollectionReference, a DocumentReference or FirebaseFirestore");let r=n._path.child(nt.fromString(t,...e));return Ru(r),new Pt(n.firestore,n instanceof ar?n.converter:null,new U(r))}}var pl="AsyncQueue",vi=class{constructor(t=Promise.resolve()){this.Zu=[],this.Xu=!1,this.ec=[],this.tc=null,this.nc=!1,this.rc=!1,this.sc=[],this.F_=new di(this,"async_queue_retry"),this.oc=()=>{let r=Ls();r&&L(pl,"Visibility state changed to "+r.visibilityState),this.F_.y_()},this._c=t;let e=Ls();e&&typeof e.addEventListener=="function"&&e.addEventListener("visibilitychange",this.oc)}get isShuttingDown(){return this.Xu}enqueueAndForget(t){this.enqueue(t)}enqueueAndForgetEvenWhileRestricted(t){this.ac(),this.uc(t)}enterRestrictedMode(t){if(!this.Xu){this.Xu=!0,this.rc=t||!1;let e=Ls();e&&typeof e.removeEventListener=="function"&&e.removeEventListener("visibilitychange",this.oc)}}enqueue(t){if(this.ac(),this.Xu)return new Promise(()=>{});let e=new ue;return this.uc(()=>this.Xu&&this.rc?Promise.resolve():(t().then(e.resolve,e.reject),e.promise)).then(()=>e.promise)}enqueueRetryable(t){this.enqueueAndForget(()=>(this.Zu.push(t),this.cc()))}async cc(){if(this.Zu.length!==0){try{await this.Zu[0](),this.Zu.shift(),this.F_.reset()}catch(t){if(!dn(t))throw t;L(pl,"Operation failed with retryable error: "+t)}this.Zu.length>0&&this.F_.g_(()=>this.cc())}}uc(t){let e=this._c.then(()=>(this.nc=!0,t().catch(r=>{throw this.tc=r,this.nc=!1,Qt("INTERNAL UNHANDLED ERROR: ",ml(r)),r}).then(r=>(this.nc=!1,r))));return this._c=e,e}enqueueAfterDelay(t,e,r){this.ac(),this.sc.indexOf(t)>-1&&(e=0);let i=Yo.createAndSchedule(this,t,e,r,o=>this.lc(o));return this.ec.push(i),i}ac(){this.tc&&$(47125,{hc:ml(this.tc)})}verifyOperationInProgress(){}async Pc(){let t;do t=this._c,await t;while(t!==this._c)}Tc(t){for(let e of this.ec)if(e.timerId===t)return!0;return!1}Ic(t){return this.Pc().then(()=>{this.ec.sort((e,r)=>e.targetTimeMs-r.targetTimeMs);for(let e of this.ec)if(e.skipDelay(),t!=="all"&&e.timerId===t)break;return this.Pc()})}dc(t){this.sc.push(t)}lc(t){let e=this.ec.indexOf(t);this.ec.splice(e,1)}};function ml(n){let t=n.message||"";return n.stack&&(t=n.stack.includes(n.message)?n.stack:n.message+"\n"+n.stack),t}function gl(n){return function(e,r){if(typeof e!="object"||e===null)return!1;let i=e;for(let o of r)if(o in i&&typeof i[o]=="function")return!0;return!1}(n,["next","error","complete"])}var cr=class extends or{constructor(t,e,r,i){super(t,e,r,i),this.type="firestore",this._queue=new vi,this._persistenceKey=(i==null?void 0:i.name)||"[DEFAULT]"}async _terminate(){if(this._firestoreClient){let t=this._firestoreClient.terminate();this._queue=new vi(t),this._firestoreClient=void 0,await t}}};function xh(n,t){let e=typeof n=="object"?n:bu(),r=typeof n=="string"?n:t||ti,i=_u(e,"firestore").getImmediate({identifier:r});if(!i._initialized){let o=Zc("firestore");o&&Gm(i,...o)}return i}function Km(n){if(n._terminated)throw new M(R.FAILED_PRECONDITION,"The client has already been terminated.");return n._firestoreClient||Hm(n),n._firestoreClient}function Hm(n){var t,e,r;let i=n._freezeSettings(),o=function(l,h,f,y){return new Hs(l,h,f,y.host,y.ssl,y.experimentalForceLongPolling,y.experimentalAutoDetectLongPolling,Ih(y.experimentalLongPollingOptions),y.useFetchStreams,y.isUsingEmulator)}(n._databaseId,((t=n._app)===null||t===void 0?void 0:t.options.appId)||"",n._persistenceKey,i);n._componentsProvider||!((e=i.localCache)===null||e===void 0)&&e._offlineComponentProvider&&(!((r=i.localCache)===null||r===void 0)&&r._onlineComponentProvider)&&(n._componentsProvider={_offline:i.localCache._offlineComponentProvider,_online:i.localCache._onlineComponentProvider}),n._firestoreClient=new la(n._authCredentials,n._appCheckCredentials,n._queue,o,n._componentsProvider&&function(l){let h=l==null?void 0:l._online.build();return{_offline:l==null?void 0:l._offline.build(h),_online:h}}(n._componentsProvider))}var Ge=class n{constructor(t){this._byteString=t}static fromBase64String(t){try{return new n(yt.fromBase64String(t))}catch(e){throw new M(R.INVALID_ARGUMENT,"Failed to construct data from Base64 string: "+e)}}static fromUint8Array(t){return new n(yt.fromUint8Array(t))}toBase64(){return this._byteString.toBase64()}toUint8Array(){return this._byteString.toUint8Array()}toString(){return"Bytes(base64: "+this.toBase64()+")"}isEqual(t){return this._byteString.isEqual(t._byteString)}toJSON(){return{type:n._jsonSchemaVersion,bytes:this.toBase64()}}static fromJSON(t){if(ur(t,n._jsonSchema))return n.fromBase64String(t.bytes)}};Ge._jsonSchemaVersion="firestore/bytes/1.0",Ge._jsonSchema={type:at("string",Ge._jsonSchemaVersion),bytes:at("string")};var wi=class{constructor(...t){for(let e=0;e<t.length;++e)if(t[e].length===0)throw new M(R.INVALID_ARGUMENT,"Invalid field name at argument $(i + 1). Field names must not be empty.");this._internalPath=new Ct(t)}isEqual(t){return this._internalPath.isEqual(t._internalPath)}};var Ke=class n{constructor(t,e){if(!isFinite(t)||t<-90||t>90)throw new M(R.INVALID_ARGUMENT,"Latitude must be a number between -90 and 90, but was: "+t);if(!isFinite(e)||e<-180||e>180)throw new M(R.INVALID_ARGUMENT,"Longitude must be a number between -180 and 180, but was: "+e);this._lat=t,this._long=e}get latitude(){return this._lat}get longitude(){return this._long}isEqual(t){return this._lat===t._lat&&this._long===t._long}_compareTo(t){return z(this._lat,t._lat)||z(this._long,t._long)}toJSON(){return{latitude:this._lat,longitude:this._long,type:n._jsonSchemaVersion}}static fromJSON(t){if(ur(t,n._jsonSchema))return new n(t.latitude,t.longitude)}};Ke._jsonSchemaVersion="firestore/geoPoint/1.0",Ke._jsonSchema={type:at("string",Ke._jsonSchemaVersion),latitude:at("number"),longitude:at("number")};var He=class n{constructor(t){this._values=(t||[]).map(e=>e)}toArray(){return this._values.map(t=>t)}isEqual(t){return function(r,i){if(r.length!==i.length)return!1;for(let o=0;o<r.length;++o)if(r[o]!==i[o])return!1;return!0}(this._values,t._values)}toJSON(){return{type:n._jsonSchemaVersion,vectorValues:this._values}}static fromJSON(t){if(ur(t,n._jsonSchema)){if(Array.isArray(t.vectorValues)&&t.vectorValues.every(e=>typeof e=="number"))return new n(t.vectorValues);throw new M(R.INVALID_ARGUMENT,"Expected 'vectorValues' field to be a number array")}}};He._jsonSchemaVersion="firestore/vectorValue/1.0",He._jsonSchema={type:at("string",He._jsonSchemaVersion),vectorValues:at("object")};var Wm=new RegExp("[~\\*/\\[\\]]");function Qm(n,t,e){if(t.search(Wm)>=0)throw yl("Invalid field path (".concat(t,"). Paths must not contain '~', '*', '/', '[', or ']'"),n,!1,void 0,e);try{return new wi(...t.split("."))._internalPath}catch{throw yl("Invalid field path (".concat(t,"). Paths must not be empty, begin with '.', end with '.', or contain '..'"),n,!1,void 0,e)}}function yl(n,t,e,r,i){let o=r&&!r.isEmpty(),a=i!==void 0,l="Function ".concat(t,"() called with invalid data");e&&(l+=" (via `toFirestore()`)"),l+=". ";let h="";return(o||a)&&(h+=" (found",o&&(h+=" in field ".concat(r)),a&&(h+=" in document ".concat(i)),h+=")"),new M(R.INVALID_ARGUMENT,l+n+h)}var bi=class{constructor(t,e,r,i,o){this._firestore=t,this._userDataWriter=e,this._key=r,this._document=i,this._converter=o}get id(){return this._key.path.lastSegment()}get ref(){return new Pt(this._firestore,this._converter,this._key)}exists(){return this._document!==null}data(){if(this._document){if(this._converter){let t=new ha(this._firestore,this._userDataWriter,this._key,this._document,null);return this._converter.fromFirestore(t)}return this._userDataWriter.convertValue(this._document.data.value)}}get(t){if(this._document){let e=this._document.data.field(Sh("DocumentSnapshot.get",t));if(e!==null)return this._userDataWriter.convertValue(e)}}},ha=class extends bi{data(){return super.data()}};function Sh(n,t){return typeof t=="string"?Qm(n,t):t instanceof wi?t._internalPath:t._delegate._internalPath}function Jm(n){if(n.limitType==="L"&&n.explicitOrderBy.length===0)throw new M(R.UNIMPLEMENTED,"limitToLast() queries require specifying at least one orderBy() clause")}var da=class{convertValue(t,e="none"){switch(he(t)){case 0:return null;case 1:return t.booleanValue;case 2:return Z(t.integerValue||t.doubleValue);case 3:return this.convertTimestamp(t.timestampValue);case 4:return this.convertServerTimestamp(t,e);case 5:return t.stringValue;case 6:return this.convertBytes(Xt(t.bytesValue));case 7:return this.convertReference(t.referenceValue);case 8:return this.convertGeoPoint(t.geoPointValue);case 9:return this.convertArray(t.arrayValue,e);case 11:return this.convertObject(t.mapValue,e);case 10:return this.convertVectorValue(t.mapValue);default:throw $(62114,{value:t})}}convertObject(t,e){return this.convertObjectMap(t.fields,e)}convertObjectMap(t,e="none"){let r={};return lr(t,(i,o)=>{r[i]=this.convertValue(o,e)}),r}convertVectorValue(t){var e,r,i;let o=(i=(r=(e=t.fields)===null||e===void 0?void 0:e[Qn].arrayValue)===null||r===void 0?void 0:r.values)===null||i===void 0?void 0:i.map(a=>Z(a.doubleValue));return new He(o)}convertGeoPoint(t){return new Ke(Z(t.latitude),Z(t.longitude))}convertArray(t,e){return(t.values||[]).map(r=>this.convertValue(r,e))}convertServerTimestamp(t,e){switch(e){case"previous":let r=Ai(t);return r==null?null:this.convertValue(r,e);case"estimate":return this.convertTimestamp(Wn(t));default:return null}}convertTimestamp(t){let e=Jt(t);return new wt(e.seconds,e.nanos)}convertDocumentKey(t,e){let r=nt.fromString(t);tt(uh(r),9688,{name:t});let i=new ei(r.get(1),r.get(3)),o=new U(r.popFirst(5));return i.isEqual(e)||Qt("Document ".concat(o," contains a document reference within a different database (").concat(i.projectId,"/").concat(i.database,") which is not supported. It will be treated as a reference in the current database (").concat(e.projectId,"/").concat(e.database,") instead.")),o}};var Te=class{constructor(t,e){this.hasPendingWrites=t,this.fromCache=e}isEqual(t){return this.hasPendingWrites===t.hasPendingWrites&&this.fromCache===t.fromCache}},Ae=class n extends bi{constructor(t,e,r,i,o,a){super(t,e,r,i,a),this._firestore=t,this._firestoreImpl=t,this.metadata=o}exists(){return super.exists()}data(t={}){if(this._document){if(this._converter){let e=new We(this._firestore,this._userDataWriter,this._key,this._document,this.metadata,null);return this._converter.fromFirestore(e,t)}return this._userDataWriter.convertValue(this._document.data.value,t.serverTimestamps)}}get(t,e={}){if(this._document){let r=this._document.data.field(Sh("DocumentSnapshot.get",t));if(r!==null)return this._userDataWriter.convertValue(r,e.serverTimestamps)}}toJSON(){if(this.metadata.hasPendingWrites)throw new M(R.FAILED_PRECONDITION,"DocumentSnapshot.toJSON() attempted to serialize a document with pending writes. Await waitForPendingWrites() before invoking toJSON().");let t=this._document,e={};return e.type=n._jsonSchemaVersion,e.bundle="",e.bundleSource="DocumentSnapshot",e.bundleName=this._key.toString(),!t||!t.isValidDocument()||!t.isFoundDocument()?e:(this._userDataWriter.convertObjectMap(t.data.value.mapValue.fields,"previous"),e.bundle=(this._firestore,this.ref.path,"NOT SUPPORTED"),e)}};Ae._jsonSchemaVersion="firestore/documentSnapshot/1.0",Ae._jsonSchema={type:at("string",Ae._jsonSchemaVersion),bundleSource:at("string","DocumentSnapshot"),bundleName:at("string"),bundle:at("string")};var We=class extends Ae{data(t={}){return super.data(t)}},Qe=class n{constructor(t,e,r,i){this._firestore=t,this._userDataWriter=e,this._snapshot=i,this.metadata=new Te(i.hasPendingWrites,i.fromCache),this.query=r}get docs(){let t=[];return this.forEach(e=>t.push(e)),t}get size(){return this._snapshot.docs.size}get empty(){return this.size===0}forEach(t,e){this._snapshot.docs.forEach(r=>{t.call(e,new We(this._firestore,this._userDataWriter,r.key,r,new Te(this._snapshot.mutatedKeys.has(r.key),this._snapshot.fromCache),this.query.converter))})}docChanges(t={}){let e=!!t.includeMetadataChanges;if(e&&this._snapshot.excludesMetadataChanges)throw new M(R.INVALID_ARGUMENT,"To include metadata changes with your document changes, you must also pass { includeMetadataChanges:true } to onSnapshot().");return this._cachedChanges&&this._cachedChangesIncludeMetadataChanges===e||(this._cachedChanges=function(i,o){if(i._snapshot.oldDocs.isEmpty()){let a=0;return i._snapshot.docChanges.map(l=>{let h=new We(i._firestore,i._userDataWriter,l.doc.key,l.doc,new Te(i._snapshot.mutatedKeys.has(l.doc.key),i._snapshot.fromCache),i.query.converter);return l.doc,{type:"added",doc:h,oldIndex:-1,newIndex:a++}})}{let a=i._snapshot.oldDocs;return i._snapshot.docChanges.filter(l=>o||l.type!==3).map(l=>{let h=new We(i._firestore,i._userDataWriter,l.doc.key,l.doc,new Te(i._snapshot.mutatedKeys.has(l.doc.key),i._snapshot.fromCache),i.query.converter),f=-1,y=-1;return l.type!==0&&(f=a.indexOf(l.doc.key),a=a.delete(l.doc.key)),l.type!==1&&(a=a.add(l.doc),y=a.indexOf(l.doc.key)),{type:Xm(l.type),doc:h,oldIndex:f,newIndex:y}})}}(this,e),this._cachedChangesIncludeMetadataChanges=e),this._cachedChanges}toJSON(){if(this.metadata.hasPendingWrites)throw new M(R.FAILED_PRECONDITION,"QuerySnapshot.toJSON() attempted to serialize a document with pending writes. Await waitForPendingWrites() before invoking toJSON().");let t={};t.type=n._jsonSchemaVersion,t.bundleSource="QuerySnapshot",t.bundleName=Kn.newId(),this._firestore._databaseId.database,this._firestore._databaseId.projectId;let e=[],r=[],i=[];return this.docs.forEach(o=>{o._document!==null&&(e.push(o._document),r.push(this._userDataWriter.convertObjectMap(o._document.data.value.mapValue.fields,"previous")),i.push(o.ref.path))}),t.bundle=(this._firestore,this.query._query,t.bundleName,"NOT SUPPORTED"),t}};function Xm(n){switch(n){case 0:return"added";case 2:case 3:return"modified";case 1:return"removed";default:return $(61501,{type:n})}}Qe._jsonSchemaVersion="firestore/querySnapshot/1.0",Qe._jsonSchema={type:at("string",Qe._jsonSchemaVersion),bundleSource:at("string","QuerySnapshot"),bundleName:at("string"),bundle:at("string")};var Ei=class extends da{constructor(t){super(),this.firestore=t}convertBytes(t){return new Ge(t)}convertReference(t){let e=this.convertDocumentKey(t,this.firestore._databaseId);return new Pt(this.firestore,null,e)}};function kh(n,...t){var e,r,i;n=hs(n);let o={includeMetadataChanges:!1,source:"default"},a=0;typeof t[a]!="object"||gl(t[a])||(o=t[a++]);let l={includeMetadataChanges:o.includeMetadataChanges,source:o.source};if(gl(t[a])){let w=t[a];t[a]=(e=w.next)===null||e===void 0?void 0:e.bind(w),t[a+1]=(r=w.error)===null||r===void 0?void 0:r.bind(w),t[a+2]=(i=w.complete)===null||i===void 0?void 0:i.bind(w)}let h,f,y;if(n instanceof Pt)f=Gr(n.firestore,cr),y=_a(n._key.path),h={next:w=>{t[a]&&t[a](Ym(f,n,w))},error:t[a+1],complete:t[a+2]};else{let w=Gr(n,_i);f=Gr(w.firestore,cr),y=w._query;let E=new Ei(f);h={next:x=>{t[a]&&t[a](new Qe(f,E,w,x))},error:t[a+1],complete:t[a+2]},Jm(n._query)}return function(E,x,C,N){let V=new ua(N),B=new na(x,V,C);return E.asyncQueue.enqueueAndForget(async()=>Rm(await hl(E),B)),()=>{V.Ou(),E.asyncQueue.enqueueAndForget(async()=>Cm(await hl(E),B))}}(Km(f),y,l,h)}function Ym(n,t,e){let r=e.docs.get(t._key),i=new Ei(n);return new Ae(n,i,t._key,r,new Te(e.hasPendingWrites,e.fromCache),t.converter)}(function(t,e=!0){(function(i){hn=i})(wu),Fn(new zt("firestore",(r,{instanceIdentifier:i,options:o})=>{let a=r.getProvider("app").getImmediate(),l=new cr(new Us(r.getProvider("auth-internal")),new js(a,r.getProvider("app-check-internal")),function(f,y){if(!Object.prototype.hasOwnProperty.apply(f.options,["projectId"]))throw new M(R.INVALID_ARGUMENT,'"projectId" not provided in firebase.initializeApp.');return new ei(f.options.projectId,y)}(a,i),a);return o=Object.assign({useFetchStreams:e},o),l._setSettings(o),l},"PUBLIC").setMultipleInstances(!0)),ce(xu,Su,t),ce(xu,Su,"esm2017")})();var Ph={apiKey:"AIzaSyC0nxTdkHSBrTBsUaXWeD9zBCDMnFMyQ5I",authDomain:"level-up-poker.firebaseapp.com",projectId:"level-up-poker",storageBucket:"level-up-poker.firebasestorage.app",messagingSenderId:"1080972857976",appId:"1:1080972857976:web:4f549cd78eee127e25d38d",measurementId:"G-TK6ZHLT7N0"};Bt();var Ba=At("LupClock"),pr=n=>String(n==null?"":n).replace(/[&<>"']/g,t=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[t]),J=n=>{let t=Number(String(n==null?"":n).replace(/[^0-9.]/g,""));return isFinite(t)?t:0},Dt=n=>(n=Math.round(n),n>=1e6?(n/1e6).toFixed(n%1e6?1:0)+"M":n>=1e4?(n/1e3).toFixed(n%1e3?1:0)+"K":n.toLocaleString());var La=n=>"$"+Math.round(n).toLocaleString();function ja(n,t=Date.now()){return(n.base||0)+(n.run&&n.at?Math.max(0,t-n.at):0)}function mn(n,t=Date.now()){let e=n.levels||[],r=ja(n,t),i=0,o=0;for(let a=0;a<e.length;a++){let l=Math.max(1,J(e[a].min))*6e4;if(e[a].brk||o++,r<i+l||a===e.length-1){let h=Math.max(0,i+l-r),f=null,y=h;for(let w=a+1;w<e.length;w++){if(e[w].brk){f=y;break}y+=Math.max(1,J(e[w].min))*6e4}return{i:a,cur:e[a],next:e[a+1]||null,start:i,end:i+l,dur:l,rem:h,el:r,lv:o,toBreak:e[a].brk?null:f,over:r>=i+l&&a===e.length-1}}i+=l}return{i:0,cur:null,next:null,start:0,end:0,dur:1,rem:0,el:r,lv:0,toBreak:null,over:!0}}var od=(n,t)=>(n.levels||[]).slice(0,t).reduce((e,r)=>e+Math.max(1,J(r.min))*6e4,0),td=n=>{let t=Math.ceil(n/1e3),e=Math.floor(t/3600),r=Math.floor(t%3600/60),i=t%60;return(e?e+":"+String(r).padStart(2,"0"):r)+":"+String(i).padStart(2,"0")},ed=n=>n?"".concat(Dt(n.sb)," / ").concat(Dt(n.bb)):"",lg=n=>n&&J(n.ante)?"Ante ".concat(Dt(n.ante)):"No ante";var te=null,pe=()=>{try{return localStorage.getItem("lup.clock.sound")!=="0"}catch{return!0}},mr=()=>{try{return localStorage.getItem("lup.clock.voice")!=="0"}catch{return!0}};function ke(){try{te||(te=new(window.AudioContext||window.webkitAudioContext)),te.state==="suspended"&&te.resume()}catch{}return te}function Vi(n,t=.15,e=.35,r=0,i="sine"){if(!pe())return;let o=ke();if(!o||o.state!=="running")return;let a=o.createOscillator(),l=o.createGain(),h=o.currentTime+r;a.type=i,a.frequency.value=n,a.connect(l),l.connect(o.destination),l.gain.setValueAtTime(1e-4,h),l.gain.exponentialRampToValueAtTime(e,h+.01),l.gain.exponentialRampToValueAtTime(1e-4,h+t),a.start(h),a.stop(h+t+.05)}var Fa=()=>{Vi(880,.35,.3),Vi(1175,.45,.3,.18),Vi(1568,.6,.25,.36)},hg=()=>{pe()&&gn("zero").then(n=>{let t=ke();if(!n||!t||t.state!=="running")return;let e=t.createBufferSource();e.buffer=n,e.connect(t.destination),e.start()})},dg=()=>Vi(990,.12,.4,0,"square");async function ad(n){if(!(!pe()||!mr()))try{if(Zt.isNativePlatform()){let{TextToSpeech:t}=await Promise.resolve().then(()=>(Mh(),Fh));await t.speak({text:n,lang:"en-US",rate:.95,volume:1});return}if(window.speechSynthesis){let t=new SpeechSynthesisUtterance(n);t.rate=.95,window.speechSynthesis.speak(t)}}catch{}}var Pi={},nd=new Set;async function gn(n){if(Pi[n]||nd.has(n))return Pi[n];try{let t=await fetch("sfx/"+n+".mp3");if(!t.ok)throw 0;let e=ke();Pi[n]=await e.decodeAudioData(await t.arrayBuffer())}catch{nd.add(n)}return Pi[n]}async function Di(n,t,e=[]){if(!pe()||!mr())return;let r=ke();if(!r||r.state!=="running")return;let i=await Promise.all(n.map(gn));if(i.some(a=>!a))return ad(t);let o=r.currentTime+.05;i.forEach((a,l)=>{let h=r.createBufferSource();h.buffer=a,h.connect(r.destination),h.start(o),o+=a.duration+(e[l]!=null?e[l]:.12)})}function fg(n,t,e){if(!n)return;if(n.brk){let f=Math.round(J(n.min));return Di(["brk".concat(f)],"Break. ".concat(f," minutes.").concat(n.note?" "+n.note+".":""))}let r=J(n.sb),i=J(n.bb),o=J(n.ante),a="Level ".concat(t,". ").concat(r,", ").concat(i).concat(o?", ante ".concat(o):"","."),l="b".concat(r,"_").concat(i,"_").concat(o),h=e?["brkover"]:[];gn(l).then(f=>f?Di([...h,"lv".concat(t),l],a,[.25,.22]):Di([...h,"lv".concat(t),"n".concat(r),o?"n".concat(i):"f".concat(i),...o?["a".concat(o)]:[]],a,[.25,.22,.08,.1]))}function pg(n){try{let t=mn(n);[t.cur,t.next].forEach(e=>{e&&!e.brk&&gn("b".concat(J(e.sb),"_").concat(J(e.bb),"_").concat(J(e.ante)))}),gn("lv"+(t.lv+1)),gn("min1")}catch{}}var Ri=null;async function rd(n){try{if(Zt.isNativePlatform()){let{KeepAwake:t}=await Promise.resolve().then(()=>(jh(),qh));n?await t.keepAwake():await t.allowSleep();return}n&&navigator.wakeLock?Ri=await navigator.wakeLock.request("screen"):Ri&&(Ri.release(),Ri=null)}catch{}}var Ci=null,Ma=async n=>{if(!Ci)try{Ci=new Set(await(await fetch("sfx/index.json")).json())}catch{Ci=new Set}return Ci.has(n)};async function mg(n,t,e){if(!n)return[];if(n.brk){let h=Math.round(J(n.min));return await Ma("brk"+h)?["brk"+h]:[]}let r=J(n.sb),i=J(n.bb),o=J(n.ante),a=e?["brkover"]:[];if(await Ma("b".concat(r,"_").concat(i,"_").concat(o)))return[...a,"lv".concat(t),"b".concat(r,"_").concat(i,"_").concat(o)];let l=["lv".concat(t),"n".concat(r),o?"n".concat(i):"f".concat(i),...o?["a".concat(o)]:[]];for(let h of l)if(!await Ma(h))return["lv".concat(t)].filter(()=>!1);return[...a,...l]}var gg=(n,t)=>n.brk?"Break \xB7 ".concat(J(n.min)," min"):"Level ".concat(t," \xB7 ").concat(Dt(n.sb),"/").concat(Dt(n.bb)).concat(J(n.ante)?" \xB7 ante ".concat(Dt(n.ante)):"");async function yg(n,t){let e=n.levels||[],r=Date.now(),i=ja(n,r),o=mn(n,r),a=[],l=[],h=e.slice(0,o.i).filter(f=>!f.brk).length;for(let f=o.i;f<e.length;f++){let y=e[f];y.brk||h++;let w=r+(od(n,f)-i),E=w+Math.max(1,J(y.min))*6e4,x=e[f+1];if(a.push({start:w,end:E,title:gg(y,h),text:x?"Next: ".concat(x.brk?"break \xB7 ".concat(J(x.min)," min"):"".concat(Dt(x.sb),"/").concat(Dt(x.bb)).concat(J(x.ante)?" ante ".concat(Dt(x.ante)):"")):"Final level"}),!x)break;E-w>7e4&&l.push({at:E-6e4,clips:["chime",y.brk?"min1b":"min1"],gaps:[.25]});for(let N=10;N>=1;N--)l.push({at:E-N*1e3,clips:["tick"]});let C=h+(x.brk?0:1);l.push({at:E,clips:["zero",...await mg(x,C,!!y.brk)],gaps:[.45,.25,.22,.08,.1]})}return{title:t,levels:a,cues:l.filter(f=>f.at>r-200)}}var id="",sd=!1;async function _g(n,t){if(!Zt.isNativePlatform()||!n)return;let e="".concat(n.run,"|").concat(n.base,"|").concat(n.at,"|").concat((n.levels||[]).length,"|").concat(t);if(e!==id){id=e;try{if(!n.run){await Ba.stop();return}if(!sd){sd=!0;try{let{LocalNotifications:r}=await Promise.resolve().then(()=>(Wh(),Hh));await r.requestPermissions()}catch{}}await Ba.start({plan:JSON.stringify(await yg(n,t))})}catch{}}}var Ua=n=>{Zt.isNativePlatform()&&Ba.setForeground({active:n}).catch(()=>{})},$a=!0;Zt.isNativePlatform()&&Promise.resolve().then(()=>(Zh(),Yh)).then(({App:n})=>n.addListener("appStateChange",t=>{$a=t.isActive,Ua($a&&!!document.getElementById("clockView"))})).catch(()=>{});var vg="\n#clockView{position:fixed;inset:0;height:100vh;height:100dvh;box-sizing:border-box;z-index:9500;background:radial-gradient(120% 90% at 50% 0%,#1b6a45 0%,#0e1d17 62%);color:#fff;display:flex;flex-direction:column;font-family:inherit;overflow:hidden;-webkit-user-select:none;user-select:none}\n#clockView .ck-top{display:flex;align-items:center;gap:8px;padding:calc(env(safe-area-inset-top,0px) + 8px) 14px 2px}\n#clockView .ck-top h2{margin:0;font:800 17px/1.15 inherit;flex:1;min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}\n#clockView .ck-top small{display:block;font-weight:600;color:#bcd3c5;font-size:12px}\n#clockView .ck-ib{background:rgba(255,255,255,.1);border:1px solid rgba(255,255,255,.18);color:#fff;border-radius:12px;min-width:42px;height:40px;font-size:18px;padding:0 10px}\n#clockView .ck-tv{background:#D9A93A;border-color:#D9A93A;color:#1a1400;font-weight:800;font-size:15px}\n#clockView .ck-main{flex:1;display:flex;flex-direction:column;align-items:center;justify-content:center;padding:2px 16px;text-align:center}\n#clockView .ck-lv{font:800 15px/1 inherit;letter-spacing:.14em;color:#D9A93A;text-transform:uppercase}\n#clockView .ck-time{font:700 calc(min(27vw,20vh,220px)*var(--k,1))/1 'Barlow Condensed',sans-serif;letter-spacing:.01em;margin:calc(6px*var(--k,1)) 0 0;font-variant-numeric:tabular-nums}\n#clockView .ck-bl{font:700 calc(min(10vw,7.5vh,84px)*var(--k,1))/1.05 'Barlow Condensed',sans-serif}\n#clockView .ck-an{font:600 calc(clamp(16px,4.4vw,30px)*var(--k,1))/1.2 Inter,system-ui,sans-serif;color:#d7e6dc;margin-top:2px}\n#clockView .ck-bar{width:100%;max-width:640px;height:8px;border-radius:6px;background:rgba(255,255,255,.12);margin:calc(12px*var(--k,1)) 0 calc(8px*var(--k,1));overflow:hidden;flex:none}\n#clockView .ck-bar i{display:block;height:100%;background:linear-gradient(90deg,#D9A93A,#f5d06b);border-radius:6px}\n#clockView .ck-nx{font-size:clamp(14px,3.8vw,22px);color:#cfe0d5}\n#clockView .ck-nx b{color:#fff}\n#clockView .ck-stats{display:grid;grid-template-columns:repeat(2,1fr);gap:calc(8px*var(--k,1));padding:calc(8px*var(--k,1)) 14px}\n#clockView .ck-st{background:rgba(0,0,0,.25);border:1px solid rgba(255,255,255,.1);border-radius:14px;padding:calc(8px*var(--k,1)) 12px;text-align:left}\n#clockView .ck-st small{display:block;font-size:11.5px;letter-spacing:.08em;text-transform:uppercase;color:#a9c3b4;font-weight:700}\n#clockView .ck-st b{font:700 calc(24px*max(.75,var(--k,1)))/1.15 'Barlow Condensed',sans-serif}\n#clockView .ck-st em{font-style:normal;font-size:12.5px;color:#cfe0d5;margin-left:4px}\n#clockView .ck-pay{padding:0 14px 6px;font-size:13.5px;color:#d7e6dc;text-align:center}\n#clockView .ck-pay span{display:inline-block;background:rgba(217,169,58,.16);border:1px solid rgba(217,169,58,.4);border-radius:10px;padding:3px 8px;margin:2px}\n#clockView .ck-ctl{display:grid;grid-template-columns:repeat(5,1fr);gap:8px;padding:0 14px 8px}\n#clockView .ck-ctl button{height:calc(52px*max(.77,var(--k,1)));border-radius:14px;border:1px solid rgba(255,255,255,.18);background:rgba(255,255,255,.1);color:#fff;font:700 15px inherit}\n#clockView .ck-ctl .go{background:#D9A93A;border-color:#D9A93A;color:#1a1400;font-size:22px}\n#clockView .ck-row2{display:grid;grid-template-columns:1fr 1fr 1fr;gap:8px;padding:0 14px 8px}\n#clockView .ck-row2 button{height:calc(48px*max(.84,var(--k,1)));padding:0 4px;border-radius:12px;border:1px solid rgba(255,255,255,.2);background:rgba(0,0,0,.24);color:#fff;font:600 14.5px/1.1 Inter,system-ui,sans-serif}#clockView .ck-row2 small{display:block;margin-top:2px;font-size:12px;font-weight:600;color:#d9e8df}\n#clockView .ck-snd{margin:4px auto 0;display:block;background:#D9A93A;color:#1a1400;border:0;border-radius:20px;padding:8px 16px;font-weight:800}\n#clockView.warn .ck-time{color:#f5d06b}\n#clockView:after{content:\"\";position:fixed;inset:0;background:#D9A93A;opacity:0;pointer-events:none}\n#clockView.flash:after{animation:ckf .5s ease-in-out 2}\n#clockView.last .ck-time{animation:ckp 1s ease-in-out infinite}\n#clockView[data-bg=blue]{background:radial-gradient(120% 90% at 50% 0%,#294b8b 0%,#080f21 72%)}#clockView[data-bg=red]{background:radial-gradient(120% 90% at 50% 0%,#8f2138 0%,#1f070d 62%)}#clockView[data-bg=purple]{background:radial-gradient(120% 90% at 50% 0%,#5b3a9e 0%,#140c26 62%)}#clockView[data-bg=black]{background:#0a0b0c}\n#clockView.brk{background:radial-gradient(120% 90% at 50% 0%,#127873 0%,#0b1f22 62%)}\n#clockView.paused .ck-time{opacity:.55}\n@keyframes ckf{50%{opacity:.55}}\n@keyframes ckp{50%{transform:scale(1.04);color:#fff3c4}}\n@media (orientation:landscape){\n #clockView{display:grid;grid-template-columns:1.5fr 1fr;grid-template-rows:auto 1fr auto auto;}\n #clockView .ck-top{grid-column:1/3}\n #clockView .ck-main{grid-row:2/5}\n #clockView .ck-time{font-size:calc(min(19vw,42vh)*var(--k,1))}\n #clockView .ck-bl{font-size:calc(min(6.5vw,15vh)*var(--k,1))}\n #clockView .ck-stats{grid-column:2;grid-row:2;align-content:center}\n #clockView .ck-pay{grid-column:2;grid-row:3}\n #clockView .ck-side{grid-column:2;grid-row:4}\n}\n@media (orientation:landscape) and (max-height:420px){#clockView .ck-row2 button{height:36px}#clockView .ck-ctl button{height:38px}#clockView .ck-stats{gap:6px;padding:2px 14px 4px}#clockView .ck-st{padding:4px 10px}#clockView .ck-row2 small{margin-top:0;font-size:11.5px}#clockView .ck-row2,#clockView .ck-ctl{padding-bottom:6px;gap:6px}#clockView .ck-top{padding-bottom:0}#clockView .ck-pay{padding-bottom:4px}}\n#clockView.tv .ck-top h2{font-size:clamp(20px,2.4vw,40px)}#clockView.tv .ck-lv{font-size:clamp(18px,2.4vw,40px)}#clockView.tv .ck-bar{max-width:none;height:14px}#clockView.tv .ck-nx{font-size:clamp(18px,2.3vw,38px)}#clockView.tv .ck-snd{font-size:20px;padding:12px 24px;margin-top:14px}\n#clockView.tv .ck-st{padding:clamp(12px,1.6vw,30px)}#clockView.tv .ck-st small{font-size:clamp(14px,1.4vw,24px)}#clockView.tv .ck-st b,#clockView.tv .ck-st b[style]{font-size:clamp(32px,4vw,76px)!important}#clockView.tv .ck-st em{display:block;margin:0;font-size:clamp(15px,1.5vw,26px)}#clockView.tv .ck-pay{font-size:clamp(16px,1.6vw,28px)}\n@media (orientation:landscape){#clockView.tv{grid-template-columns:1.7fr 1fr}#clockView.tv .ck-stats{gap:12px}#clockView.tv .ck-time{font-size:calc(min(23vw,46vh)*var(--k,1))}#clockView.tv .ck-bl{font-size:min(9vw,18vh)}#clockView.tv .ck-an{font-size:min(3.2vw,7vh)}}\n.ck-mini{display:flex;align-items:center;gap:10px;width:100%;border:0;border-radius:14px;padding:10px 14px;margin:0 0 10px;background:linear-gradient(135deg,#14613d,#0e1d17);color:#fff;text-align:left}.ck-mini span{font-size:22px}.ck-mini b{font:700 20px/1.1 'Barlow Condensed',sans-serif}.ck-mini small{margin-left:auto;color:#D9A93A;font-weight:700;font-size:12.5px}\n.cks h3{margin:18px 0 8px;font:700 21px/1.1 'Barlow Condensed',sans-serif;color:#11502f;text-transform:none;letter-spacing:0}.cks .chips{display:flex;flex-wrap:wrap;gap:8px}.cks .chip{flex:1 0 auto;min-height:48px;min-width:44px;padding:0 10px;border-radius:14px;border:1.5px solid #d8cfbb;background:#fff;color:#1a1a1a;font:700 16px Inter,system-ui,sans-serif}.cks .chip.on{background:#14613d;border-color:#14613d;color:#fff}\n.ck-step{display:grid;grid-template-columns:64px 1fr 64px;gap:10px}.ck-step button{height:60px;border-radius:16px;border:1.5px solid #d8cfbb;background:#fff;color:#11502f;font:700 30px/1 Inter,sans-serif}.cks .ck-step input{height:60px;margin:0;text-align:center;font:800 30px Inter,system-ui,sans-serif;border-radius:16px;border:1.5px solid #d8cfbb;background:#fff;color:#1a1a1a;width:100%;box-sizing:border-box}\n.ck-two{display:grid;grid-template-columns:1fr 1fr;gap:8px}.ck-two .go,.ck-save .go{margin:0!important}.ck-save{display:grid;grid-template-columns:1fr 92px;gap:8px;margin-top:12px}.ck-save input{min-height:48px;margin:0!important;border-radius:12px;border:1.5px solid #d8cfbb;background:#fff;color:#1a1a1a;padding:0 12px;font-size:16px;width:100%;box-sizing:border-box}\n.ck-bg{display:grid;grid-template-columns:repeat(5,1fr);gap:8px}.ck-bg button{display:grid;justify-items:center;gap:6px;padding:8px 2px;border-radius:14px;border:2px solid transparent;background:none;color:#1a1a1a;font:700 14px Inter,system-ui,sans-serif}.ck-bg i{width:44px;height:44px;border-radius:50%}.ck-bg .on{border-color:#14613d;background:#e9f2ec}\n.ck-sum{margin:18px 0 10px!important;padding:14px 16px;border-radius:14px;background:#e9f2ec;color:#1a1a1a;font-size:16px;line-height:1.5}.cks .ck-go{min-height:64px;font-size:21px}.ck-on{display:grid;gap:8px;padding:14px;border-radius:16px;background:#e9f2ec;box-shadow:inset 0 0 0 2px #14613d}.ck-on b{font-size:17px}.ck-on .go{margin:0}\n.ck-tvb{margin-top:18px;padding:16px;border-radius:16px;background:#0e1d17;color:#fff;text-align:center}.ck-tvb b{font:700 24px/1.1 'Barlow Condensed',sans-serif}.ck-tvb p{margin:8px 0 0;color:#dbe8df;font-size:15.5px;line-height:1.45}.ck-tvb .ad{color:#ffe2a6;font-weight:800;font-size:clamp(13px,4.1vw,18px);white-space:nowrap}\n.cke .ckr{display:flex;flex-direction:column;gap:8px;background:#fff;border:1px solid #e3dccb;border-radius:14px;padding:10px 12px;margin:8px 0}.cke .ckr b{font-size:16px}.cke .ckr small{display:block;color:#6a6a60;font-size:13px}.cke .ckb{display:flex;gap:6px;flex-wrap:wrap}.cke .ckb button{flex:1;color:#1a1a1a;min-height:36px;border-radius:10px;border:1px solid #d8cfbb;background:#f3ecdc;font-weight:700;font-size:13.5px;padding:0 8px}.cke .ckb .b-gold{background:#D9A93A;border-color:#D9A93A}.cke .ckb .del{background:#f7e3df;color:#a3241a;border-color:#ecc9c2}\n.chips.ck-pd{display:grid;grid-template-columns:repeat(4,1fr) 1.9fr;gap:8px}.ck-pd .chip{padding:0;margin:0;width:100%}#ckPz{display:grid;gap:8px;margin-top:12px}.cks #ckPz label.ck-pz{display:grid;grid-template-columns:44px 12px 1fr;gap:8px;align-items:center;margin:0;font-size:17px;font-weight:700;color:#1a1a1a}.ck-pz i{font-style:normal;color:#5a5a52}.cks #ckPz input{margin:0;height:50px;width:100%;min-width:0;box-sizing:border-box;padding:0 14px;border:1.5px solid #d8cfbb;border-radius:12px;background:#fff;color:#1a1a1a;font:700 18px Inter,system-ui,sans-serif}.cks #ckPz input::placeholder{color:#6b6b62;opacity:1;font-weight:500}\n#clockView .ck-fin{margin:auto;grid-column:1/-1;grid-row:1/-1;place-self:center;text-align:center;padding:4vw}.ck-fin div{font-size:14vh;line-height:1.1}#clockView .ck-fin h2{margin:0;font:700 9vh/1.1 'Barlow Condensed',sans-serif;color:#D9A93A}.ck-fin p{margin:3vh 0 0;font-size:3.4vh}.ck-fin b{display:block;font:700 15vh/1.1 'Barlow Condensed',sans-serif;overflow-wrap:anywhere}.ck-fin strong{display:block;font-size:6vh}#clockView .ck-fin .ck-ib{margin-top:4vh}\n.ck-nm{display:flex;align-items:center;gap:14px;margin-top:12px;min-height:60px;padding:10px 14px;border-radius:14px;border:1.5px solid #d8cfbb;background:#fff;color:#1a1a1a;cursor:pointer}.cks .ck-nm input{appearance:auto;width:26px;height:26px;min-height:0;margin:0;flex:none;accent-color:#14613d}.ck-nm b{display:block;font-size:17px}.ck-nm small{display:block;margin-top:2px;font-size:14px;color:#4a4a43}\n.ck-ppl{display:grid;gap:8px;margin-top:10px}.ck-add{display:grid;grid-template-columns:1fr 84px;gap:8px}.cks .ck-add input,.ck-dlg input{margin:0;min-height:52px;width:100%;box-sizing:border-box;padding:0 14px;border:1.5px solid #d8cfbb;border-radius:12px;background:#fff;color:#1a1a1a;font:600 17px Inter,system-ui,sans-serif}.ck-add .go{margin:0!important}.ck-tags{display:flex;flex-wrap:wrap;gap:8px}.ck-tags span{display:inline-flex;align-items:center;background:#e9f2ec;color:#1a1a1a;border-radius:12px;padding-left:12px;font-weight:600;font-size:16px}.ck-tags button{min-width:44px;min-height:44px;background:none;border:0;color:#4a4a43;font-size:20px}\n.ck-dlg{position:fixed;inset:0;z-index:9600;background:rgba(0,0,0,.6);display:flex;align-items:center;justify-content:center;padding:16px;font-family:Inter,system-ui,sans-serif}.ck-dlg>div{background:#fbf8f1;color:#1a1a1a;border-radius:20px;padding:18px;max-width:420px;width:100%;max-height:calc(100dvh - 48px);box-sizing:border-box;display:flex;flex-direction:column;gap:10px}.ck-dlg h2{margin:0;font:700 30px/1.1 'Barlow Condensed',sans-serif;color:#11502f}.ck-dlg p{margin:0;font-size:15.5px;line-height:1.4;color:#4a4a43}.ck-dlg .ls{overflow-y:auto;display:grid;gap:8px;min-height:0}.ck-dlg .ls button{display:flex;justify-content:space-between;align-items:center;gap:10px;min-height:54px;padding:8px 14px;border:1.5px solid #d8cfbb;border-radius:12px;background:#fff;color:#1a1a1a;font:700 17px Inter,system-ui,sans-serif;text-align:left}.ck-dlg .ls small{font-weight:500;font-size:14px;color:#4a4a43;flex:none}.ck-dlg h3{margin:6px 0 0;font:700 19px/1.1 'Barlow Condensed',sans-serif;color:#11502f}.ck-dlg .go{margin:0;width:100%;min-height:52px}.ck-dlg .go.ghost{background:#ece5d6;color:#1a1a1a;border-color:transparent}\n#ckEnd>div>*{flex:none}#ckEnd>div{overflow-y:auto;text-align:center;gap:12px}#ckEnd .cup{font-size:52px;line-height:1}#ckEnd h2{font-size:36px}#ckEnd input{text-align:center;font-size:20px;font-weight:700}#ckEnd label{font-size:15px;font-weight:600;display:grid;gap:6px}.ck-fx{display:grid;grid-template-columns:1fr 1fr;gap:8px;text-align:left}.ck-fx div{background:#e9f2ec;border-radius:12px;padding:9px 12px}.ck-fx small{display:block;font-size:13.5px;color:#4a4a43}.ck-fx b{font-size:17px}.ck-rs{text-align:left;background:#fff;border:1.5px solid #d8cfbb;border-radius:12px;overflow:hidden}.ck-rs div{display:grid;grid-template-columns:48px 1fr auto;gap:8px;padding:10px 12px;font-size:16px}.ck-rs div+div{border-top:1px solid #e8e0cf}.ck-rs b{color:#11502f}.ck-rs strong{color:#1a1a1a}.ck-rs small{color:#4a4a43}\n#ckUndo{position:fixed;left:16px;right:16px;bottom:calc(env(safe-area-inset-bottom,0px) + 20px);z-index:9550;margin:auto;max-width:400px;display:flex;justify-content:space-between;align-items:center;background:#fbf8f1;color:#1a1a1a;border-radius:14px;padding:6px 8px 6px 16px;font:600 16px Inter,system-ui,sans-serif;box-shadow:0 6px 24px rgba(0,0,0,.5)}#ckUndo button{min-height:44px;padding:0 16px;border:0;border-radius:10px;background:#d9a93a;color:#1a1400;font-weight:700;font-size:16px}\n.ck-rd{display:grid;grid-template-columns:repeat(3,1fr);gap:8px}.ck-rd button{display:grid;gap:3px;align-content:center;justify-items:center;min-height:82px;padding:8px 4px;border-radius:14px;border:1.5px solid #d8cfbb;background:#fff;color:#1a1a1a;font:400 14px/1.25 Inter,system-ui,sans-serif}.ck-rd b{font:700 22px/1.05 'Barlow Condensed',sans-serif;color:#11502f}.ck-rd .on{background:#14613d;border-color:#14613d;color:#e2efe7}.ck-rd .on b{color:#fff}\n.ck-mine{max-height:300px;overflow-y:auto;background:#fff;border:1.5px solid #d8cfbb;border-radius:14px}.ck-mine>div{display:grid;grid-template-columns:1fr auto;align-items:center}.ck-mine>div+div{border-top:1px solid #e8e0cf}.ck-mine button{background:none;border:0;border-radius:0;color:#1a1a1a;text-align:left;font-family:inherit}.ck-mine .use{min-height:62px;padding:9px 14px}.ck-mine .use b{display:block;font-size:17px;overflow-wrap:anywhere}.ck-mine .use small{display:block;margin-top:2px;font-size:14px;font-weight:400;color:#4a4a43}.ck-mine .rm{min-width:56px;min-height:62px;padding:0 14px;font-size:22px;color:#6b6b62;text-align:center}.ck-mine .rm.sure{font-size:15px;font-weight:700;color:#a3241a}.ck-mine .on{background:#e9f2ec}.ck-mine .on b:after{content:' \u2713';color:#14613d}\n.ck-keep{display:grid;gap:8px;margin-top:14px;padding:14px;border-radius:16px;background:#f0e9da}.ck-keep b{font-size:17px}.cks .ck-keep input{margin:0;min-height:50px;width:100%;box-sizing:border-box;padding:0 14px;border:1.5px solid #d8cfbb;border-radius:12px;background:#fff;color:#1a1a1a;font-size:16px}.ck-keep .go.ghost{background:#fff;color:#1a1a1a;border:1.5px solid #cfc6b0}.ck-keep .msg:empty{display:none}.ck-keep .msg{margin:0}\n.cke .ckl{display:grid;grid-template-columns:28px 1fr 1fr 1fr 58px 30px;gap:5px;align-items:center;margin:4px 0}\n.cke .ckl input{min-height:38px;padding:6px;font-size:15px;text-align:center;background:#fff;color:#1a1a1a;border:1px solid #d8cfbb;border-radius:10px;width:100%;box-sizing:border-box}\n.cke .ckl.b{grid-template-columns:28px 1fr 52px 32px 32px 30px;background:#eef6f1;border-radius:10px;padding:4px 0}.cke .ckl .mv{background:#e3f3e8;color:#11502f}\n.cke .ckl span{font-weight:700;color:#5a5a52;font-size:13px;text-align:center}\n.cke .ckl button{border:0;background:#f2e6e4;color:#a3241a;border-radius:8px;height:34px;font-weight:800}\n.cke .ckh{display:grid;grid-template-columns:28px 1fr 1fr 1fr 58px 30px;gap:5px;font-size:11px;font-weight:700;color:#7a7a70;text-transform:uppercase;text-align:center}\n.cke .ckp{display:flex;gap:6px;flex-wrap:wrap;margin:6px 0}\n.cke .ckp button{flex:1;min-width:90px;font-size:13.5px;padding:8px 4px}.cke .ckp button.on{background:#14613d;color:#fff}\n";typeof document!="undefined"&&setTimeout(()=>cd(),0);function cd(){if(!document.getElementById("ckCss")){let n=document.createElement("style");n.id="ckCss",n.textContent=vg,document.head.appendChild(n)}}var qa=()=>!!(document.fullscreenElement||document.webkitFullscreenElement),wg=()=>!!(document.fullscreenEnabled||document.webkitFullscreenEnabled);function bg(){let n=document,t=n.documentElement;try{let e=qa()?(n.exitFullscreen||n.webkitExitFullscreen).call(n):(t.requestFullscreen||t.webkitRequestFullscreen).call(t);e&&e.catch&&e.catch(()=>{})}catch{}}function ud(n){cd(),za();let t=document.createElement("div");t.id="clockView",n.screen&&(t.className="tv"),document.body.appendChild(t);let e=null,r=!1,i=new Set,o=null,a="";rd(!0),Ua($a);let l=B=>(typeof n.title=="function"?n.title(B):n.title)||"Game Clock",h=()=>{clearInterval(o),rd(!1),Ua(!1),t.remove(),n.onClose&&n.onClose()};t._close=h;let f=async B=>{ke();let k=n.get();if(!k)return;let O=Date.now(),D=ja(k,O),j=B(k,D,O);j&&(await n.save(j),x(!0))},y=(B,k,O)=>({...B,base:Math.max(0,k),at:B.run?O:null}),w=0;t.addEventListener("pointerdown",()=>{w=Date.now()+900}),["pointerup","pointercancel"].forEach(B=>t.addEventListener(B,()=>{w=Date.now()+80})),t.onclick=B=>{ke();let k=B.target.closest("[data-c]");if(!k)return;let O=k.dataset.c;if(O==="x")return h();if(O==="full")return bg();if(O==="snd"){try{localStorage.setItem("lup.clock.sound",pe()?"0":"1")}catch{}return pe()&&Fa(),x(!0)}if(O==="voice"){try{localStorage.setItem("lup.clock.voice",mr()?"0":"1")}catch{}return mr()&&ad("Voice on."),x(!0)}if(O==="tv"&&n.onTv)return n.onTv();if(O==="enable")return ke(),Fa(),x(!0);if(n.canControl){if(O==="play")return f((D,j,F)=>D.run?{...D,run:!1,base:j,at:null}:{...D,run:!0,base:j,at:F});if(O==="plus")return f((D,j,F)=>{let v=mn(D,F);return y(D,Math.max(v.start,j-6e4),F)});if(O==="minus")return f((D,j,F)=>y(D,j+6e4,F));if(O==="next")return f((D,j,F)=>{let v=mn(D,F);return v.i<D.levels.length-1?y(D,v.end,F):null});if(O==="prev")return f((D,j,F)=>{let v=mn(D,F);return y(D,j-v.start>5e3||v.i===0?v.start:od(D,v.i-1),F)});if(O==="edit"&&n.editStructure)return n.editStructure();if(!(O==="reset"&&Eg(t,"Reset the clock to level 1?",()=>f(D=>({...D,base:0,at:null,run:!1}))))&&!(n.onPick&&["pl-","en+","rb","ad"].includes(O)&&n.onPick(O,()=>x(!0)))){if(O==="pl-"&&n.onPlayers)return n.onPlayers(-1).then(()=>x(!0));if(O==="pl+"&&n.onPlayers)return n.onPlayers(1).then(()=>x(!0));if(O==="en+"&&n.onPlayers)return n.onPlayers(0,1).then(()=>x(!0));if(O==="rb"&&n.onExtra)return n.onExtra("rebuys").then(()=>x(!0));if(O==="ad"&&n.onExtra)return n.onExtra("addons").then(()=>x(!0))}}};function E(B,k){if(!B.run||!k.cur){e=k.cur?k.i:e;return}if(e!=null&&k.i!==e){t.classList.remove("flash"),t.offsetWidth,t.classList.add("flash"),hg();let j=k.cur,F=k.lv,v=r;setTimeout(()=>fg(j,F,v),750),i=new Set}r=!!k.cur.brk,e=k.i;let O=k.i+":";k.rem<=6e4&&k.rem>58500&&!i.has(O+"m")&&(i.add(O+"m"),Fa(),k.next&&setTimeout(()=>Di([k.cur.brk?"min1b":"min1"],k.cur.brk?"One minute left in the break.":"One minute left in this level."),1300));let D=Math.ceil(k.rem/1e3);D>=1&&D<=10&&!i.has(O+D)&&(i.add(O+D),dg())}function x(B){let k=n.get();if(!k){t.innerHTML='<div class="ck-top"><h2>Clock</h2><button class="ck-ib" data-c="x">\u2715</button></div><p style="padding:20px">Loading\u2026</p>';return}let O=Date.now(),D=mn(k,O),j=n.info?n.info(k):{};if(te&&te.state==="running"&&!t._pre&&(t._pre=1,pg(k)),n.canControl&&_g(k,l(k)),E(k,D),t.dataset.bg=k.bg||"",t.classList.toggle("brk",!!(D.cur&&D.cur.brk)),t.classList.toggle("paused",!k.run),t.classList.toggle("warn",k.run&&D.rem<=6e4&&D.rem>0),t.classList.toggle("last",k.run&&D.rem<=1e4&&D.rem>0),n.screen&&k.done){let bt='<div class="ck-fin"><div aria-hidden="true">\u{1F3C6}</div><h2>Tournament over</h2>'.concat(k.done.winner?"<p>Winner</p><b>".concat(pr(k.done.winner),"</b>"):"").concat((j.payouts||[])[0]?"<strong>".concat(La(J(j.payouts[0])),"</strong>"):"",'<button class="ck-ib" data-c="x">Close</button></div>');bt!==a&&(a=bt,t.innerHTML=bt);return}let F=D.cur,v=D.next,p=Math.min(100,(D.el-D.start)/D.dur*100),g=(k.levels||[]).filter(bt=>!bt.brk).length,_=j.left||0,b=j.entries||0,T=b*J(k.stack)+J(k.addons)*J(k.addonChips||k.stack)+J(k.rebuys)*J(k.stack),m=_?T/_:0,it=J(k.late),St=it&&D.lv<=it&&!(F&&F.brk&&D.lv===it),me=(j.payouts||[]).map((bt,Re)=>[J(bt),Re+1]).filter(bt=>bt[0]>0),ee=!te||te.state!=="running",Ut='<div class="ck-top"><div style="flex:1;min-width:0"><h2>'.concat(pr((typeof n.title=="function"?n.title(k):n.title)||"Game Clock"),"</h2><small>").concat(pr(n.sub||"")).concat(k.run?"":" \xB7 Paused","</small></div>\n        ").concat(n.screen&&wg()?'<button class="ck-ib ck-tv" data-c="full" aria-label="'.concat(qa()?"Exit full screen":"Full screen",'"').concat(t.clientWidth<520?">\u26F6":' style="white-space:nowrap;width:auto;padding:0 16px">'.concat(qa()?"Exit full screen":"Full screen"),"</button>"):"").concat(n.onTv?'<button class="ck-ib ck-tv" data-c="tv" aria-label="Show it on a TV">TV</button>':"",'<button class="ck-ib" data-c="snd" aria-label="Sound">').concat(pe()?"\u{1F514}":"\u{1F515}",'</button><button class="ck-ib" data-c="voice" aria-label="Voice">').concat(mr()?"\u{1F5E3}\uFE0F":"\u{1F910}",'</button><button class="ck-ib" data-c="x" aria-label="Close">\u2715</button></div>\n      <div class="ck-main">\n        <div class="ck-lv">').concat(F?F.brk?"Break":"Level ".concat(D.lv," of ").concat(g):"Clock").concat(D.over?" \xB7 final level":"",'</div>\n        <div class="ck-time">').concat(td(D.rem),"</div>\n        ").concat(F&&F.brk?'<div class="ck-bl">On break</div><div class="ck-an">'.concat(pr(F.note||"Back soon"),"</div>"):'<div class="ck-bl">'.concat(ed(F),'</div><div class="ck-an">').concat(lg(F),"</div>"),'\n        <div class="ck-bar"><i style="width:').concat(p.toFixed(1),'%"></i></div>\n        <div class="ck-nx">').concat(v?v.brk?"Next: <b>Break \xB7 ".concat(v.min," min</b>"):"Next: <b>".concat(ed(v),"</b>").concat(J(v.ante)?" \xB7 ante ".concat(Dt(v.ante)):""):"Final level").concat(D.toBreak!=null?" &nbsp;\xB7&nbsp; Break in <b>".concat(td(D.toBreak),"</b>"):"","</div>\n        ").concat(pe()&&ee?'<button class="ck-snd" data-c="enable">\u{1F508} Tap to turn on sound</button>':"",'\n      </div>\n      <div class="ck-stats">\n        <div class="ck-st"><small>Players</small><b>').concat(_,"</b><em>of ").concat(b,'</em></div>\n        <div class="ck-st"><small>Avg stack</small><b>').concat(m?Dt(m):"\u2013","</b>").concat(m&&F&&!F.brk&&J(F.bb)?"<em>".concat(Math.round(m/J(F.bb))," BB</em>"):"",'</div>\n        <div class="ck-st"><small>Prize pool</small><b>').concat(j.pool?La(j.pool):"\u2013",'</b></div>\n        <div class="ck-st"><small>Late reg</small><b style="font-size:18px">').concat(it?St?"Open to Lv ".concat(it):"Closed":"None","</b></div>\n      </div>\n      ").concat(me.length?'<div class="ck-pay">'.concat(me.slice(0,8).map(([bt,Re])=>"<span>".concat(["1st","2nd","3rd"][Re-1]||Re+"th"," ").concat(La(bt),"</span>")).join("")).concat(me.length>8?"<span>+".concat(me.length-8," more paid</span>"):"","</div>"):"",'\n      <div class="ck-side">').concat(n.canControl?"".concat(n.onPlayers||n.onExtra?'<div class="ck-row2">'.concat(n.onPlayers?'<button data-c="pl-">\u2212 Player Out</button><button data-c="en+" aria-label="Add a new player">+ Player<small>New</small></button>':"").concat(n.onExtra?'<button data-c="rb">+ Rebuy</button>':"").concat(n.onExtra&&!n.onPlayers?'<button data-c="ad">+ Add-on</button><button data-c="edit">Structure</button>':"").concat((n.onPlayers,""),"</div>"):"",'\n        <div class="ck-ctl"><button data-c="prev" aria-label="Previous level">\u23EE</button><button data-c="plus" aria-label="Add a minute">+1m</button><button class="go" data-c="play" aria-label="').concat(k.run?"Pause":"Start",'">').concat(k.run?"\u23F8":"\u25B6",'</button><button data-c="minus" aria-label="Take a minute">\u22121m</button><button data-c="next" aria-label="Next level">\u23ED</button></div>\n        <div class="ck-row2" style="padding-bottom:calc(env(safe-area-inset-bottom,0px) + 12px)">').concat(n.onPlayers?'<button data-c="edit">Settings</button><button data-c="ad">+ Add-on</button>':"<span></span><span></span>",'<button data-c="reset">Reset</button></div>'):n.screen?"":'<p style="text-align:center;color:#a9c3b4;font-size:13px;padding:0 0 calc(env(safe-area-inset-bottom,0px) + 14px)">The admin and dealers run the clock. It updates live here.</p>',"</div>");(B||Ut!==a&&Date.now()>w)&&(a=Ut,t.innerHTML=Ut);let Pe=[t.clientWidth,t.clientHeight,me.length,!!(F&&F.brk),ee].join();for(Pe!==C&&(C=Pe,N=1,t.style.setProperty("--k",1),t.style.overflow="");t.scrollHeight>t.clientHeight+1&&N>.42;)N=Math.round((N-.04)*100)/100,t.style.setProperty("--k",N);N<=.42&&t.scrollHeight>t.clientHeight+1&&(t.style.overflow="auto")}let C="",N=1,V=()=>{if(!document.body.contains(t)){["fullscreenchange","webkitfullscreenchange"].forEach(B=>document.removeEventListener(B,V));return}C="",x(!0)};return n.screen&&["fullscreenchange","webkitfullscreenchange"].forEach(B=>document.addEventListener(B,V)),x(!0),o=setInterval(()=>{if(!document.body.contains(t))return clearInterval(o);x()},250),{close:h,redraw:()=>x(!0)}}function za(){let n=document.getElementById("clockView");n&&(n._close?n._close():n.remove())}function Eg(n,t,e){let r=document.createElement("div");return r.style.cssText="position:fixed;inset:0;z-index:9600;background:rgba(0,0,0,.55);display:flex;align-items:center;justify-content:center;padding:24px",r.innerHTML='<div style="background:#faf6ec;color:#1a1a1a;border-radius:18px;padding:18px;max-width:340px;width:100%"><p style="font-weight:700;font-size:17px;margin:0 0 14px">'.concat(pr(t),'</p><div style="display:flex;gap:8px"><button class="go ghost" style="flex:1" data-n>Cancel</button><button class="b-gold go" style="flex:1" data-y>Yes</button></div></div>'),document.body.appendChild(r),r.onclick=i=>{i.target.closest("[data-y]")?(r.remove(),e()):(i.target.closest("[data-n]")||i.target===r)&&r.remove()},!0}var Ig=xh(xs(Ph)),yn=n=>document.querySelector(n),xt=null,yr=null,Oi=null,gr="",Li=n=>{yn("#m").textContent=n||""};function Ni(n){yr&&yr(),yr=null,xt=null,gr="",za(),Oi=null,yn("#ask").hidden=!1,Li(n)}function ld(n){Li("Looking for the clock\u2026"),yr=kh(Ah(Ig,"screens",n),t=>{if(!t.exists()){Ni(gr?"The clock was turned off. Type a new code to show another.":"That code doesn't match a clock. Check it and try again.");return}if(xt=t.data(),xt.over&&!gr){Ni("That tournament is finished.");return}try{history.replaceState(null,"","?c="+n)}catch{}gr?Oi&&Oi.redraw():(gr=n,yn("#ask").hidden=!0,Li(""),Oi=ud({title:()=>xt?xt.title:"",sub:"",screen:!0,get:()=>xt&&xt.clock&&xt.clock.levels?xt.clock:null,save:async()=>{},canControl:!1,info:()=>({entries:xt.entries,left:xt.left,pool:xt.pool,payouts:xt.payouts||[]}),onClose:()=>{if(yr){try{history.replaceState(null,"",location.pathname)}catch{}Ni("")}}}))},()=>Ni("Could not connect. Check the internet and try again."))}yn("#f").onsubmit=n=>{n.preventDefault();let t=yn("#c").value.toUpperCase().replace(/[^A-Z0-9]/g,"");if(t.length!==5){Li("The code is 5 letters and numbers.");return}ld(t)};var Ga=(new URLSearchParams(location.search).get("c")||"").toUpperCase().replace(/[^A-Z0-9]/g,"");Ga.length===5&&(yn("#c").value=Ga,ld(Ga));})();
/*! Bundled license information:

@capacitor/core/dist/index.js:
  (*! Capacitor: https://capacitorjs.com/ - MIT License *)

@firebase/util/dist/postinstall.mjs:
  (**
   * @license
   * Copyright 2025 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)

@firebase/util/dist/index.esm2017.js:
  (**
   * @license
   * Copyright 2017 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)

@firebase/util/dist/index.esm2017.js:
  (**
   * @license
   * Copyright 2017 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)

@firebase/util/dist/index.esm2017.js:
  (**
   * @license
   * Copyright 2017 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)

@firebase/util/dist/index.esm2017.js:
  (**
   * @license
   * Copyright 2022 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)

@firebase/util/dist/index.esm2017.js:
  (**
   * @license
   * Copyright 2017 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)
  (**
   * @license
   * Copyright 2025 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)
  (**
   * @license
   * Copyright 2021 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)

@firebase/util/dist/index.esm2017.js:
  (**
   * @license
   * Copyright 2017 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)

@firebase/util/dist/index.esm2017.js:
  (**
   * @license
   * Copyright 2017 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)

@firebase/util/dist/index.esm2017.js:
  (**
   * @license
   * Copyright 2017 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)

@firebase/util/dist/index.esm2017.js:
  (**
   * @license
   * Copyright 2022 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)

@firebase/util/dist/index.esm2017.js:
  (**
   * @license
   * Copyright 2017 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)

@firebase/util/dist/index.esm2017.js:
  (**
   * @license
   * Copyright 2017 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)

@firebase/util/dist/index.esm2017.js:
  (**
   * @license
   * Copyright 2017 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)

@firebase/util/dist/index.esm2017.js:
  (**
   * @license
   * Copyright 2017 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)

@firebase/util/dist/index.esm2017.js:
  (**
   * @license
   * Copyright 2019 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)

@firebase/util/dist/index.esm2017.js:
  (**
   * @license
   * Copyright 2020 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)

@firebase/util/dist/index.esm2017.js:
  (**
   * @license
   * Copyright 2021 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)

@firebase/component/dist/esm/index.esm2017.js:
  (**
   * @license
   * Copyright 2019 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)

@firebase/logger/dist/esm/index.esm2017.js:
  (**
   * @license
   * Copyright 2017 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)

@firebase/app/dist/esm/index.esm2017.js:
  (**
   * @license
   * Copyright 2019 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)

@firebase/app/dist/esm/index.esm2017.js:
  (**
   * @license
   * Copyright 2019 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)
  (**
   * @license
   * Copyright 2023 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)

@firebase/app/dist/esm/index.esm2017.js:
  (**
   * @license
   * Copyright 2019 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)

@firebase/app/dist/esm/index.esm2017.js:
  (**
   * @license
   * Copyright 2021 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)
  (**
   * @license
   * Copyright 2019 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)

firebase/app/dist/esm/index.esm.js:
  (**
   * @license
   * Copyright 2020 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)

@firebase/webchannel-wrapper/dist/bloom-blob/esm/bloom_blob_es2018.js:
  (** @license
  Copyright The Closure Library Authors.
  SPDX-License-Identifier: Apache-2.0
  *)
  (** @license
  
   Copyright The Closure Library Authors.
   SPDX-License-Identifier: Apache-2.0
  *)

@firebase/webchannel-wrapper/dist/webchannel-blob/esm/webchannel_blob_es2018.js:
  (** @license
  Copyright The Closure Library Authors.
  SPDX-License-Identifier: Apache-2.0
  *)
  (** @license
  
   Copyright The Closure Library Authors.
   SPDX-License-Identifier: Apache-2.0
  *)

@firebase/firestore/dist/index.esm2017.js:
  (**
   * @license
   * Copyright 2017 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)

@firebase/firestore/dist/index.esm2017.js:
  (**
  * @license
  * Copyright 2020 Google LLC
  *
  * Licensed under the Apache License, Version 2.0 (the "License");
  * you may not use this file except in compliance with the License.
  * You may obtain a copy of the License at
  *
  *   http://www.apache.org/licenses/LICENSE-2.0
  *
  * Unless required by applicable law or agreed to in writing, software
  * distributed under the License is distributed on an "AS IS" BASIS,
  * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
  * See the License for the specific language governing permissions and
  * limitations under the License.
  *)
  (**
   * @license
   * Copyright 2017 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)

@firebase/firestore/dist/index.esm2017.js:
  (**
   * @license
   * Copyright 2017 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)

@firebase/firestore/dist/index.esm2017.js:
  (**
   * @license
   * Copyright 2020 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)
  (**
   * @license
   * Copyright 2023 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)
  (**
   * @license
   * Copyright 2017 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)

@firebase/firestore/dist/index.esm2017.js:
  (**
   * @license
   * Copyright 2017 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)

@firebase/firestore/dist/index.esm2017.js:
  (**
   * @license
   * Copyright 2025 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)
  (**
   * @license
   * Copyright 2017 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)
  (**
   * @license
   * Copyright 2021 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)

@firebase/firestore/dist/index.esm2017.js:
  (**
   * @license
   * Copyright 2020 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)
  (**
   * @license
   * Copyright 2017 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)

@firebase/firestore/dist/index.esm2017.js:
  (**
   * @license
   * Copyright 2018 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)
  (**
   * @license
   * Copyright 2017 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)

@firebase/firestore/dist/index.esm2017.js:
  (**
   * @license
   * Copyright 2017 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)

@firebase/firestore/dist/index.esm2017.js:
  (**
   * @license
   * Copyright 2022 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)

@firebase/firestore/dist/index.esm2017.js:
  (**
   * @license
   * Copyright 2022 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)

@firebase/firestore/dist/index.esm2017.js:
  (**
   * @license
   * Copyright 2020 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)

@firebase/firestore/dist/index.esm2017.js:
  (**
   * @license
   * Copyright 2017 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)

@firebase/firestore/dist/index.esm2017.js:
  (**
   * @license
   * Copyright 2017 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)

@firebase/firestore/dist/index.esm2017.js:
  (**
   * @license
   * Copyright 2020 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)
  (**
   * @license
   * Copyright 2023 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)

@firebase/firestore/dist/index.esm2017.js:
  (**
   * @license
   * Copyright 2020 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)
  (**
   * @license
   * Copyright 2017 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)

@firebase/firestore/dist/index.esm2017.js:
  (**
   * @license
   * Copyright 2017 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)

@firebase/firestore/dist/index.esm2017.js:
  (**
   * @license
   * Copyright 2017 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)
  (**
   * @license
   * Copyright 2022 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)

@firebase/firestore/dist/index.esm2017.js:
  (**
   * @license
   * Copyright 2019 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)

@firebase/firestore/dist/index.esm2017.js:
  (**
   * @license
   * Copyright 2017 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)

@firebase/firestore/dist/index.esm2017.js:
  (**
   * @license
   * Copyright 2017 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)
  (**
   * @license
   * Copyright 2020 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)

@firebase/firestore/dist/index.esm2017.js:
  (**
   * @license
   * Copyright 2018 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)
  (**
   * @license
   * Copyright 2017 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)

@firebase/firestore/dist/index.esm2017.js:
  (**
   * @license
   * Copyright 2017 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)

@firebase/firestore/dist/index.esm2017.js:
  (**
   * @license
   * Copyright 2022 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)
  (**
   * @license
   * Copyright 2023 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)

@firebase/firestore/dist/index.esm2017.js:
  (**
   * @license
   * Copyright 2017 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)

@firebase/firestore/dist/index.esm2017.js:
  (**
   * @license
   * Copyright 2023 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)
  (**
   * @license
   * Copyright 2022 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)
  (**
   * @license
   * Copyright 2017 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)

@firebase/firestore/dist/index.esm2017.js:
  (**
   * @license
   * Copyright 2017 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)

@firebase/firestore/dist/index.esm2017.js:
  (**
   * @license
   * Copyright 2020 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)

@firebase/firestore/dist/index.esm2017.js:
  (**
   * @license
   * Copyright 2022 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)

@firebase/firestore/dist/index.esm2017.js:
  (**
   * @license
   * Copyright 2024 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)

@firebase/firestore/dist/index.esm2017.js:
  (**
   * @license
   * Copyright 2021 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)
  (**
   * @license
   * Copyright 2021 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law | agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES | CONDITIONS OF ANY KIND, either express | implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)

@firebase/firestore/dist/index.esm2017.js:
  (**
   * @license
   * Copyright 2022 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)

@firebase/firestore/dist/index.esm2017.js:
  (**
   * @license
   * Copyright 2022 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)

@firebase/firestore/dist/index.esm2017.js:
  (**
   * @license
   * Copyright 2019 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)

@firebase/firestore/dist/index.esm2017.js:
  (**
   * @license
   * Copyright 2018 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)
  (**
   * @license
   * Copyright 2020 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)

@firebase/firestore/dist/index.esm2017.js:
  (**
   * @license
   * Copyright 2017 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)

@firebase/firestore/dist/index.esm2017.js:
  (**
   * @license
   * Copyright 2017 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)

@firebase/firestore/dist/index.esm2017.js:
  (**
   * @license
   * Copyright 2020 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)

@firebase/firestore/dist/index.esm2017.js:
  (**
   * @license
   * Copyright 2017 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)

@firebase/firestore/dist/index.esm2017.js:
  (**
   * @license
   * Copyright 2017 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)
  (**
   * @license
   * Copyright 2022 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)
  (**
   * @license
   * Copyright 2020 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)
  (**
   * @license
   * Copyright 2024 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)

@firebase/firestore/dist/index.esm2017.js:
  (**
   * @license
   * Copyright 2017 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)
  (**
   * @license
   * Copyright 2023 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)
  (**
   * @license
   * Copyright 2019 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)
  (**
   * @license
   * Copyright 2020 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)

@firebase/firestore/dist/index.esm2017.js:
  (**
   * @license
   * Copyright 2019 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)

@firebase/firestore/dist/index.esm2017.js:
  (**
   * @license
   * Copyright 2018 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)

@firebase/firestore/dist/index.esm2017.js:
  (**
   * @license
   * Copyright 2019 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)
  (**
   * @license
   * Copyright 2023 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)
  (**
   * @license
   * Copyright 2020 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)
  (**
   * @license
   * Copyright 2017 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)

@firebase/firestore/dist/index.esm2017.js:
  (**
   * @license
   * Copyright 2020 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)
  (**
   * @license
   * Copyright 2017 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)

@firebase/firestore/dist/index.esm2017.js:
  (**
   * @license
   * Copyright 2017 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)

@firebase/firestore/dist/index.esm2017.js:
  (**
   * @license
   * Copyright 2017 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)
  (**
   * @license
   * Copyright 2020 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)

@firebase/firestore/dist/index.esm2017.js:
  (**
   * @license
   * Copyright 2020 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)

@firebase/firestore/dist/index.esm2017.js:
  (**
   * @license
   * Copyright 2017 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)

@firebase/firestore/dist/index.esm2017.js:
  (**
   * @license
   * Copyright 2020 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)
  (**
   * @license
   * Copyright 2017 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)

@firebase/firestore/dist/index.esm2017.js:
  (**
   * @license
   * Copyright 2025 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)

@firebase/firestore/dist/index.esm2017.js:
  (**
   * @license
   * Copyright 2017 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)

@firebase/firestore/dist/index.esm2017.js:
  (**
   * @license
   * Copyright 2019 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)

@firebase/firestore/dist/index.esm2017.js:
  (**
   * @license
   * Copyright 2017 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)

@firebase/firestore/dist/index.esm2017.js:
  (**
   * @license
   * Copyright 2023 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)
  (**
   * @license
   * Copyright 2020 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)

@firebase/firestore/dist/index.esm2017.js:
  (**
   * @license
   * Copyright 2020 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)
  (**
   * @license
   * Copyright 2017 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)

@firebase/firestore/dist/index.esm2017.js:
  (**
   * @license
   * Copyright 2020 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)

@firebase/firestore/dist/index.esm2017.js:
  (**
   * @license
   * Copyright 2020 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)
  (**
   * @license
   * Copyright 2022 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)

@firebase/firestore/dist/index.esm2017.js:
  (**
   * @license
   * Copyright 2020 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)

@firebase/firestore/dist/index.esm2017.js:
  (**
   * @license
   * Copyright 2020 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)

@firebase/firestore/dist/index.esm2017.js:
  (**
   * @license
   * Copyright 2017 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)
  (**
   * @license
   * Copyright 2024 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)

@firebase/firestore/dist/index.esm2017.js:
  (**
   * @license
   * Copyright 2020 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)

@firebase/firestore/dist/index.esm2017.js:
  (**
   * @license
   * Copyright 2020 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)

@firebase/firestore/dist/index.esm2017.js:
  (**
   * @license
   * Copyright 2022 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)

@firebase/firestore/dist/index.esm2017.js:
  (**
   * @license
   * Copyright 2025 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)
  (**
   * @license
   * Copyright 2020 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)

@firebase/firestore/dist/index.esm2017.js:
  (**
   * @license
   * Copyright 2020 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)

@firebase/firestore/dist/index.esm2017.js:
  (**
   * @license
   * Copyright 2022 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)

@firebase/firestore/dist/index.esm2017.js:
  (**
   * @license
   * Copyright 2020 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)

@firebase/firestore/dist/index.esm2017.js:
  (**
   * @license
   * Copyright 2020 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)

@firebase/firestore/dist/index.esm2017.js:
  (**
   * @license
   * Copyright 2020 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)

@firebase/firestore/dist/index.esm2017.js:
  (**
   * @license
   * Copyright 2020 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)

@firebase/firestore/dist/index.esm2017.js:
  (**
   * @license
   * Copyright 2020 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)

@firebase/firestore/dist/index.esm2017.js:
  (**
   * @license
   * Copyright 2021 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)

@firebase/firestore/dist/index.esm2017.js:
  (**
   * @license
   * Copyright 2023 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)

@firebase/firestore/dist/index.esm2017.js:
  (**
   * @license
   * Copyright 2017 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)

@firebase/firestore/dist/index.esm2017.js:
  (**
   * @license
   * Copyright 2023 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)
*/
