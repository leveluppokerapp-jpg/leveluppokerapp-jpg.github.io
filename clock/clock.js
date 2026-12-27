(()=>{var qd=Object.defineProperty;var Tt=(n,t)=>()=>(n&&(t=n(n=0)),t);var oe=(n,t)=>{for(var e in t)qd(n,e,{get:t[e],enumerable:!0})};var dn,hr,Ym,Zm,tg,Zt,xt,At,kh,Ph,xa,py,eg,ng,rg,ig,Sa,my,Rh,Ch,ka,gy,Bt=Tt(()=>{(function(n){n.Unimplemented="UNIMPLEMENTED",n.Unavailable="UNAVAILABLE"})(dn||(dn={}));hr=class extends Error{constructor(t,e,r){super(t),this.message=t,this.code=e,this.data=r}},Ym=n=>{var t,e;return n!=null&&n.androidBridge?"android":!((e=(t=n==null?void 0:n.webkit)===null||t===void 0?void 0:t.messageHandlers)===null||e===void 0)&&e.bridge?"ios":"web"},Zm=n=>{let t=n.CapacitorCustomPlatform||null,e=n.Capacitor||{},r=e.Plugins=e.Plugins||{},i=()=>t!==null?t.name:Ym(n),o=()=>i()!=="web",a=v=>{let E=f.get(v);return!!(E!=null&&E.platforms.has(i())||l(v))},l=v=>{var E;return(E=e.PluginHeaders)===null||E===void 0?void 0:E.find(x=>x.name===v)},h=v=>n.console.error(v),f=new Map,y=(v,E={})=>{let x=f.get(v);if(x)return console.warn('Capacitor plugin "'.concat(v,'" already registered. Cannot register plugins twice.')),x.proxy;let D=i(),N=l(v),k,P=async()=>(!k&&D in E?k=typeof E[D]=="function"?k=await E[D]():k=E[D]:t!==null&&!k&&"web"in E&&(k=typeof E.web=="function"?k=await E.web():k=E.web),k),O=(p,g)=>{var _,w;if(N){let I=N==null?void 0:N.methods.find(m=>g===m.name);if(I)return I.rtype==="promise"?m=>e.nativePromise(v,g.toString(),m):(m,ht)=>e.nativeCallback(v,g.toString(),m,ht);if(p)return(_=p[g])===null||_===void 0?void 0:_.bind(p)}else{if(p)return(w=p[g])===null||w===void 0?void 0:w.bind(p);throw new hr('"'.concat(v,'" plugin is not implemented on ').concat(D),dn.Unimplemented)}},R=p=>{let g,_=(...w)=>{let I=P().then(m=>{let ht=O(m,p);if(ht){let dt=ht(...w);return g=dt==null?void 0:dt.remove,dt}else throw new hr('"'.concat(v,".").concat(p,'()" is not implemented on ').concat(D),dn.Unimplemented)});return p==="addListener"&&(I.remove=async()=>g()),I};return _.toString=()=>"".concat(p.toString(),"() { [capacitor code] }"),Object.defineProperty(_,"name",{value:p,writable:!1,configurable:!1}),_},M=R("addListener"),U=R("removeListener"),$=(p,g)=>{let _=M({eventName:p},g).then(m=>m),w=async()=>{let m=await _;await U({eventName:p,callbackId:m})},I=new Promise(m=>_.then(()=>m({remove:w})));return I.remove=async()=>{console.warn("Using addListener() without 'await' is deprecated."),await w()},I},b=new Proxy({},{get(p,g){switch(g){case"$$typeof":return;case"toJSON":return()=>({});case"addListener":return N?$:M;case"removeListener":return U;default:return R(g)}}});return r[v]=b,f.set(v,{name:v,proxy:b,platforms:new Set([...Object.keys(E),...N?[D]:[]])}),b};return e.convertFileSrc||(e.convertFileSrc=v=>v),e.getPlatform=i,e.handleError=h,e.isNativePlatform=o,e.isPluginAvailable=a,e.registerPlugin=y,e.Exception=hr,e.DEBUG=!!e.DEBUG,e.isLoggingEnabled=!!e.isLoggingEnabled,e},tg=n=>n.Capacitor=Zm(n),Zt=tg(typeof globalThis!="undefined"?globalThis:typeof self!="undefined"?self:typeof window!="undefined"?window:typeof global!="undefined"?global:{}),xt=Zt.registerPlugin,At=class{constructor(){this.listeners={},this.retainedEventArguments={},this.windowListeners={}}addListener(t,e){let r=!1;this.listeners[t]||(this.listeners[t]=[],r=!0),this.listeners[t].push(e);let o=this.windowListeners[t];o&&!o.registered&&this.addWindowListener(o),r&&this.sendRetainedArgumentsForEvent(t);let a=async()=>this.removeListener(t,e);return Promise.resolve({remove:a})}async removeAllListeners(){this.listeners={};for(let t in this.windowListeners)this.removeWindowListener(this.windowListeners[t]);this.windowListeners={}}notifyListeners(t,e,r){let i=this.listeners[t];if(!i){if(r){let o=this.retainedEventArguments[t];o||(o=[]),o.push(e),this.retainedEventArguments[t]=o}return}i.forEach(o=>o(e))}hasListeners(t){var e;return!!(!((e=this.listeners[t])===null||e===void 0)&&e.length)}registerWindowListener(t,e){this.windowListeners[e]={registered:!1,windowEventName:t,pluginEventName:e,handler:r=>{this.notifyListeners(e,r)}}}unimplemented(t="not implemented"){return new Zt.Exception(t,dn.Unimplemented)}unavailable(t="not available"){return new Zt.Exception(t,dn.Unavailable)}async removeListener(t,e){let r=this.listeners[t];if(!r)return;let i=r.indexOf(e);i!==-1&&this.listeners[t].splice(i,1),this.listeners[t].length||this.removeWindowListener(this.windowListeners[t])}addWindowListener(t){window.addEventListener(t.windowEventName,t.handler),t.registered=!0}removeWindowListener(t){t&&(window.removeEventListener(t.windowEventName,t.handler),t.registered=!1)}sendRetainedArgumentsForEvent(t){let e=this.retainedEventArguments[t];e&&(delete this.retainedEventArguments[t],e.forEach(r=>{this.notifyListeners(t,r)}))}},kh=n=>encodeURIComponent(n).replace(/%(2[346B]|5E|60|7C)/g,decodeURIComponent).replace(/[()]/g,escape),Ph=n=>n.replace(/(%[\dA-F]{2})+/gi,decodeURIComponent),xa=class extends At{async getCookies(){let t=document.cookie,e={};return t.split(";").forEach(r=>{if(r.length<=0)return;let[i,o]=r.replace(/=/,"CAP_COOKIE").split("CAP_COOKIE");i=Ph(i).trim(),o=Ph(o).trim(),e[i]=o}),e}async setCookie(t){try{let e=kh(t.key),r=kh(t.value),i=t.expires?"; expires=".concat(t.expires.replace("expires=","")):"",o=(t.path||"/").replace("path=",""),a=t.url!=null&&t.url.length>0?"domain=".concat(t.url):"";document.cookie="".concat(e,"=").concat(r||"").concat(i,"; path=").concat(o,"; ").concat(a,";")}catch(e){return Promise.reject(e)}}async deleteCookie(t){try{document.cookie="".concat(t.key,"=; Max-Age=0")}catch(e){return Promise.reject(e)}}async clearCookies(){try{let t=document.cookie.split(";")||[];for(let e of t)document.cookie=e.replace(/^ +/,"").replace(/=.*/,"=;expires=".concat(new Date().toUTCString(),";path=/"))}catch(t){return Promise.reject(t)}}async clearAllCookies(){try{await this.clearCookies()}catch(t){return Promise.reject(t)}}},py=xt("CapacitorCookies",{web:()=>new xa}),eg=async n=>new Promise((t,e)=>{let r=new FileReader;r.onload=()=>{let i=r.result;t(i.indexOf(",")>=0?i.split(",")[1]:i)},r.onerror=i=>e(i),r.readAsDataURL(n)}),ng=(n={})=>{let t=Object.keys(n);return Object.keys(n).map(i=>i.toLocaleLowerCase()).reduce((i,o,a)=>(i[o]=n[t[a]],i),{})},rg=(n,t=!0)=>n?Object.entries(n).reduce((r,i)=>{let[o,a]=i,l,h;return Array.isArray(a)?(h="",a.forEach(f=>{l=t?encodeURIComponent(f):f,h+="".concat(o,"=").concat(l,"&")}),h.slice(0,-1)):(l=t?encodeURIComponent(a):a,h="".concat(o,"=").concat(l)),"".concat(r,"&").concat(h)},"").substr(1):null,ig=(n,t={})=>{let e=Object.assign({method:n.method||"GET",headers:n.headers},t),i=ng(n.headers)["content-type"]||"";if(typeof n.data=="string")e.body=n.data;else if(i.includes("application/x-www-form-urlencoded")){let o=new URLSearchParams;for(let[a,l]of Object.entries(n.data||{}))o.set(a,l);e.body=o.toString()}else if(i.includes("multipart/form-data")||n.data instanceof FormData){let o=new FormData;if(n.data instanceof FormData)n.data.forEach((l,h)=>{o.append(h,l)});else for(let l of Object.keys(n.data))o.append(l,n.data[l]);e.body=o;let a=new Headers(e.headers);a.delete("content-type"),e.headers=a}else(i.includes("application/json")||typeof n.data=="object")&&(e.body=JSON.stringify(n.data));return e},Sa=class extends At{async request(t){let e=ig(t,t.webFetchExtra),r=rg(t.params,t.shouldEncodeUrlParams),i=r?"".concat(t.url,"?").concat(r):t.url,o=await fetch(i,e),a=o.headers.get("content-type")||"",{responseType:l="text"}=o.ok?t:{};a.includes("application/json")&&(l="json");let h,f;switch(l){case"arraybuffer":case"blob":f=await o.blob(),h=await eg(f);break;case"json":h=await o.json();break;case"document":case"text":default:h=await o.text()}let y={};return o.headers.forEach((v,E)=>{y[E]=v}),{data:h,headers:y,status:o.status,url:o.url}}async get(t){return this.request(Object.assign(Object.assign({},t),{method:"GET"}))}async post(t){return this.request(Object.assign(Object.assign({},t),{method:"POST"}))}async put(t){return this.request(Object.assign(Object.assign({},t),{method:"PUT"}))}async patch(t){return this.request(Object.assign(Object.assign({},t),{method:"PATCH"}))}async delete(t){return this.request(Object.assign(Object.assign({},t),{method:"DELETE"}))}},my=xt("CapacitorHttp",{web:()=>new Sa});(function(n){n.Dark="DARK",n.Light="LIGHT",n.Default="DEFAULT"})(Rh||(Rh={}));(function(n){n.StatusBar="StatusBar",n.NavigationBar="NavigationBar"})(Ch||(Ch={}));ka=class extends At{async setStyle(){this.unavailable("not available for web")}async setAnimation(){this.unavailable("not available for web")}async show(){this.unavailable("not available for web")}async hide(){this.unavailable("not available for web")}},gy=xt("SystemBars",{web:()=>new ka})});var Pa,Vh=Tt(()=>{(function(n){n[n.Flush=0]="Flush",n[n.Add=1]="Add"})(Pa||(Pa={}))});var Dh={};oe(Dh,{TextToSpeechWeb:()=>Ra});var Ra,Nh=Tt(()=>{Bt();Ra=class extends At{constructor(){super(),this.speechSynthesis=null,"speechSynthesis"in window&&(this.speechSynthesis=window.speechSynthesis,window.addEventListener("beforeunload",()=>{this.stop()}))}async speak(t){this.speechSynthesis||this.throwUnsupportedError(),await this.stop();let e=this.speechSynthesis,r=this.createSpeechSynthesisUtterance(t);return new Promise((i,o)=>{r.onend=()=>{i()},r.onerror=a=>{o(a)},e.speak(r)})}async stop(){this.speechSynthesis||this.throwUnsupportedError(),this.speechSynthesis.cancel()}async getSupportedLanguages(){return{languages:this.getSpeechSynthesisVoices().map(i=>i.lang).filter((i,o,a)=>a.indexOf(i)==o)}}async getSupportedVoices(){return{voices:this.getSpeechSynthesisVoices()}}async isLanguageSupported(t){return{supported:(await this.getSupportedLanguages()).languages.includes(t.lang)}}async openInstall(){this.throwUnimplementedError()}createSpeechSynthesisUtterance(t){let e=this.getSpeechSynthesisVoices(),r=new SpeechSynthesisUtterance,{text:i,lang:o,rate:a,pitch:l,volume:h,voice:f}=t;return f!==void 0&&(r.voice=e[f]),h!==void 0&&(r.volume=h>=0&&h<=1?h:1),a!==void 0&&(r.rate=a>=.1&&a<=10?a:1),l!==void 0&&(r.pitch=l>=0&&l<=2?l:2),o&&(r.lang=o),r.text=i,r}getSpeechSynthesisVoices(){return this.speechSynthesis||this.throwUnsupportedError(),(!this.supportedVoices||this.supportedVoices.length<1)&&(this.supportedVoices=this.speechSynthesis.getVoices()),this.supportedVoices}throwUnsupportedError(){throw this.unavailable("SpeechSynthesis API not available in this browser.")}throwUnimplementedError(){throw this.unimplemented("Not implemented on web.")}}});var Oh={};oe(Oh,{QueueStrategy:()=>Pa,TextToSpeech:()=>sg});var sg,Lh=Tt(()=>{Bt();Vh();sg=xt("TextToSpeech",{web:()=>Promise.resolve().then(()=>(Nh(),Dh)).then(n=>new n.TextToSpeechWeb)});"speechSynthesis"in window&&window.speechSynthesis});var Fh=Tt(()=>{});var Mh={};oe(Mh,{KeepAwakeWeb:()=>Ca});var Ca,Bh=Tt(()=>{Bt();Ca=class extends At{constructor(){super(...arguments),this.wakeLock=null,this._isSupported=typeof navigator!="undefined"&&"wakeLock"in navigator,this.handleVisibilityChange=()=>{document.visibilityState==="visible"&&this.keepAwake()}}async keepAwake(){this._isSupported||this.throwUnsupportedError(),this.wakeLock&&await this.allowSleep(),this.wakeLock=await navigator.wakeLock.request("screen"),document.addEventListener("visibilitychange",this.handleVisibilityChange),document.addEventListener("fullscreenchange",this.handleVisibilityChange)}async allowSleep(){var t;this._isSupported||this.throwUnsupportedError(),(t=this.wakeLock)===null||t===void 0||t.release(),this.wakeLock=null,document.removeEventListener("visibilitychange",this.handleVisibilityChange),document.removeEventListener("fullscreenchange",this.handleVisibilityChange)}async isSupported(){return{isSupported:this._isSupported}}async isKeptAwake(){return this._isSupported||this.throwUnsupportedError(),{isKeptAwake:!!this.wakeLock}}throwUnsupportedError(){throw this.unavailable("Screen Wake Lock API not available in this browser.")}}});var Uh={};oe(Uh,{KeepAwake:()=>og});var og,$h=Tt(()=>{Bt();Fh();og=xt("KeepAwake",{web:()=>Promise.resolve().then(()=>(Bh(),Mh)).then(n=>new n.KeepAwakeWeb)})});var Va,qh=Tt(()=>{(function(n){n[n.Sunday=1]="Sunday",n[n.Monday=2]="Monday",n[n.Tuesday=3]="Tuesday",n[n.Wednesday=4]="Wednesday",n[n.Thursday=5]="Thursday",n[n.Friday=6]="Friday",n[n.Saturday=7]="Saturday"})(Va||(Va={}))});var jh={};oe(jh,{LocalNotificationsWeb:()=>Da});var Da,zh=Tt(()=>{Bt();Da=class extends At{constructor(){super(...arguments),this.pending=[],this.deliveredNotifications=[],this.hasNotificationSupport=()=>{if(!("Notification"in window)||!Notification.requestPermission)return!1;if(Notification.permission!=="granted")try{new Notification("")}catch(t){if(t instanceof Error&&t.name==="TypeError")return!1}return!0}}async getDeliveredNotifications(){let t=[];for(let e of this.deliveredNotifications){let r={title:e.title,id:parseInt(e.tag),body:e.body};t.push(r)}return{notifications:t}}async removeDeliveredNotifications(t){for(let e of t.notifications){let r=this.deliveredNotifications.find(i=>i.tag===String(e.id));r==null||r.close(),this.deliveredNotifications=this.deliveredNotifications.filter(()=>!r)}}async removeDeliveredNotificationsById(t){for(let e of t.ids){let r=this.deliveredNotifications.find(i=>i.tag===String(e));r==null||r.close(),this.deliveredNotifications=this.deliveredNotifications.filter(i=>i!==r)}}async removeAllDeliveredNotifications(){for(let t of this.deliveredNotifications)t.close();this.deliveredNotifications=[]}async getByIds(t){let e=t.ids.map(o=>String(o)),r=this.pending.filter(o=>e.includes(String(o.id))),i=this.deliveredNotifications.filter(o=>e.includes(o.tag)).map(o=>this.deliveredToSchema(o));return{notifications:[...r,...i]}}async getAll(t){let e=[...this.pending],r=this.deliveredNotifications.map(i=>this.deliveredToSchema(i));return(t==null?void 0:t.state)==="SCHEDULED"?{notifications:e}:(t==null?void 0:t.state)==="TRIGGERED"?{notifications:r}:{notifications:[...e,...r]}}deliveredToSchema(t){return{title:t.title,id:parseInt(t.tag),body:t.body}}async createChannel(){throw this.unimplemented("Not implemented on web.")}async deleteChannel(){throw this.unimplemented("Not implemented on web.")}async listChannels(){throw this.unimplemented("Not implemented on web.")}async schedule(t){if(!this.hasNotificationSupport())throw this.unavailable("Notifications not supported in this browser.");for(let e of t.notifications)this.sendNotification(e);return{notifications:t.notifications.map(e=>({id:e.id}))}}async update(t){if(!this.hasNotificationSupport())throw this.unavailable("Notifications not supported in this browser.");let e=[];for(let r of t.notifications){let i=this.pending.findIndex(o=>o.id===r.id);i!==-1&&(this.pending.splice(i,1),this.sendNotification(r),e.push(r))}return{notifications:e.map(r=>({id:r.id}))}}async getPending(){return{notifications:this.pending}}async cancelAll(){this.pending=[]}async registerActionTypes(){throw this.unimplemented("Not implemented on web.")}async cancel(t){this.pending=this.pending.filter(e=>!t.notifications.find(r=>r.id===e.id))}async areEnabled(){let{display:t}=await this.checkPermissions();return{value:t==="granted"}}async changeExactNotificationSetting(){throw this.unimplemented("Not implemented on web.")}async checkExactNotificationSetting(){throw this.unimplemented("Not implemented on web.")}async requestPermissions(){if(!this.hasNotificationSupport())throw this.unavailable("Notifications not supported in this browser.");return{display:this.transformNotificationPermission(await Notification.requestPermission())}}async checkPermissions(){if(!this.hasNotificationSupport())throw this.unavailable("Notifications not supported in this browser.");return{display:this.transformNotificationPermission(Notification.permission)}}transformNotificationPermission(t){switch(t){case"granted":return"granted";case"denied":return"denied";default:return"prompt"}}sendPending(){var t;let e=[],r=new Date().getTime();for(let i of this.pending)!((t=i.schedule)===null||t===void 0)&&t.at&&i.schedule.at.getTime()<=r&&(this.buildNotification(i),e.push(i));this.pending=this.pending.filter(i=>!e.find(o=>o===i))}sendNotification(t){var e;if(!((e=t.schedule)===null||e===void 0)&&e.at){let r=t.schedule.at.getTime()-new Date().getTime();this.pending.push(t),setTimeout(()=>{this.sendPending()},r);return}this.buildNotification(t)}buildNotification(t){let e=new Notification(t.title,{body:t.body,tag:String(t.id)});return e.addEventListener("click",this.onClick.bind(this,t),!1),e.addEventListener("show",this.onShow.bind(this,t),!1),e.addEventListener("close",()=>{this.deliveredNotifications=this.deliveredNotifications.filter(()=>!this)},!1),this.deliveredNotifications.push(e),e}onClick(t){let e={actionId:"tap",notification:t};this.notifyListeners("localNotificationActionPerformed",e)}onShow(t){this.notifyListeners("localNotificationReceived",t)}}});var Gh={};oe(Gh,{LocalNotifications:()=>ag,Weekday:()=>Va});var ag,Kh=Tt(()=>{Bt();qh();ag=xt("LocalNotifications",{web:()=>Promise.resolve().then(()=>(zh(),jh)).then(n=>new n.LocalNotificationsWeb)})});var Hh=Tt(()=>{});var Wh={};oe(Wh,{AppWeb:()=>Na});var Na,Qh=Tt(()=>{Bt();Na=class extends At{constructor(){super(),this.handleVisibilityChange=()=>{let t={isActive:document.hidden!==!0};this.notifyListeners("appStateChange",t),document.hidden?this.notifyListeners("pause",null):this.notifyListeners("resume",null)},document.addEventListener("visibilitychange",this.handleVisibilityChange,!1)}exitApp(){throw this.unimplemented("Not implemented on web.")}async getInfo(){throw this.unimplemented("Not implemented on web.")}async getLaunchUrl(){return{url:""}}async getState(){return{isActive:document.hidden!==!0}}async minimizeApp(){throw this.unimplemented("Not implemented on web.")}async toggleBackButtonHandler(){throw this.unimplemented("Not implemented on web.")}async getAppLanguage(){return{value:navigator.language.split("-")[0].toLowerCase()}}}});var Jh={};oe(Jh,{App:()=>cg});var cg,Xh=Tt(()=>{Bt();Hh();cg=xt("App",{web:()=>Promise.resolve().then(()=>(Qh(),Wh)).then(n=>new n.AppWeb)})});var zc=()=>{};var Hc=function(n){let t=[],e=0;for(let r=0;r<n.length;r++){let i=n.charCodeAt(r);i<128?t[e++]=i:i<2048?(t[e++]=i>>6|192,t[e++]=i&63|128):(i&64512)===55296&&r+1<n.length&&(n.charCodeAt(r+1)&64512)===56320?(i=65536+((i&1023)<<10)+(n.charCodeAt(++r)&1023),t[e++]=i>>18|240,t[e++]=i>>12&63|128,t[e++]=i>>6&63|128,t[e++]=i&63|128):(t[e++]=i>>12|224,t[e++]=i>>6&63|128,t[e++]=i&63|128)}return t},jd=function(n){let t=[],e=0,r=0;for(;e<n.length;){let i=n[e++];if(i<128)t[r++]=String.fromCharCode(i);else if(i>191&&i<224){let o=n[e++];t[r++]=String.fromCharCode((i&31)<<6|o&63)}else if(i>239&&i<365){let o=n[e++],a=n[e++],l=n[e++],h=((i&7)<<18|(o&63)<<12|(a&63)<<6|l&63)-65536;t[r++]=String.fromCharCode(55296+(h>>10)),t[r++]=String.fromCharCode(56320+(h&1023))}else{let o=n[e++],a=n[e++];t[r++]=String.fromCharCode((i&15)<<12|(o&63)<<6|a&63)}}return t.join("")},Wc={byteToCharMap_:null,charToByteMap_:null,byteToCharMapWebSafe_:null,charToByteMapWebSafe_:null,ENCODED_VALS_BASE:"ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789",get ENCODED_VALS(){return this.ENCODED_VALS_BASE+"+/="},get ENCODED_VALS_WEBSAFE(){return this.ENCODED_VALS_BASE+"-_."},HAS_NATIVE_SUPPORT:typeof atob=="function",encodeByteArray(n,t){if(!Array.isArray(n))throw Error("encodeByteArray takes an array as a parameter");this.init_();let e=t?this.byteToCharMapWebSafe_:this.byteToCharMap_,r=[];for(let i=0;i<n.length;i+=3){let o=n[i],a=i+1<n.length,l=a?n[i+1]:0,h=i+2<n.length,f=h?n[i+2]:0,y=o>>2,v=(o&3)<<4|l>>4,E=(l&15)<<2|f>>6,x=f&63;h||(x=64,a||(E=64)),r.push(e[y],e[v],e[E],e[x])}return r.join("")},encodeString(n,t){return this.HAS_NATIVE_SUPPORT&&!t?btoa(n):this.encodeByteArray(Hc(n),t)},decodeString(n,t){return this.HAS_NATIVE_SUPPORT&&!t?atob(n):jd(this.decodeStringToByteArray(n,t))},decodeStringToByteArray(n,t){this.init_();let e=t?this.charToByteMapWebSafe_:this.charToByteMap_,r=[];for(let i=0;i<n.length;){let o=e[n.charAt(i++)],l=i<n.length?e[n.charAt(i)]:0;++i;let f=i<n.length?e[n.charAt(i)]:64;++i;let v=i<n.length?e[n.charAt(i)]:64;if(++i,o==null||l==null||f==null||v==null)throw new os;let E=o<<2|l>>4;if(r.push(E),f!==64){let x=l<<4&240|f>>2;if(r.push(x),v!==64){let D=f<<6&192|v;r.push(D)}}}return r},init_(){if(!this.byteToCharMap_){this.byteToCharMap_={},this.charToByteMap_={},this.byteToCharMapWebSafe_={},this.charToByteMapWebSafe_={};for(let n=0;n<this.ENCODED_VALS.length;n++)this.byteToCharMap_[n]=this.ENCODED_VALS.charAt(n),this.charToByteMap_[this.byteToCharMap_[n]]=n,this.byteToCharMapWebSafe_[n]=this.ENCODED_VALS_WEBSAFE.charAt(n),this.charToByteMapWebSafe_[this.byteToCharMapWebSafe_[n]]=n,n>=this.ENCODED_VALS_BASE.length&&(this.charToByteMap_[this.ENCODED_VALS_WEBSAFE.charAt(n)]=n,this.charToByteMapWebSafe_[this.ENCODED_VALS.charAt(n)]=n)}}},os=class extends Error{constructor(){super(...arguments),this.name="DecodeBase64StringError"}},zd=function(n){let t=Hc(n);return Wc.encodeByteArray(t,!0)},Dn=function(n){return zd(n).replace(/\./g,"")},Qc=function(n){try{return Wc.decodeString(n,!0)}catch(t){console.error("base64Decode failed: ",t)}return null};function Jc(){if(typeof self!="undefined")return self;if(typeof window!="undefined")return window;if(typeof global!="undefined")return global;throw new Error("Unable to locate global object.")}var Gd=()=>Jc().__FIREBASE_DEFAULTS__,Kd=()=>{if(typeof process=="undefined"||typeof process.env=="undefined")return;let n=process.env.__FIREBASE_DEFAULTS__;if(n)return JSON.parse(n)},Hd=()=>{if(typeof document=="undefined")return;let n;try{n=document.cookie.match(/__FIREBASE_DEFAULTS__=([^;]+)/)}catch{return}let t=n&&Qc(n[1]);return t&&JSON.parse(t)},as=()=>{try{return zc()||Gd()||Kd()||Hd()}catch(n){console.info("Unable to get __FIREBASE_DEFAULTS__ due to: ".concat(n));return}},Wd=n=>{var t,e;return(e=(t=as())===null||t===void 0?void 0:t.emulatorHosts)===null||e===void 0?void 0:e[n]},Xc=n=>{let t=Wd(n);if(!t)return;let e=t.lastIndexOf(":");if(e<=0||e+1===t.length)throw new Error("Invalid host ".concat(t," with no separate hostname and port!"));let r=parseInt(t.substring(e+1),10);return t[0]==="["?[t.substring(1,e-1),r]:[t.substring(0,e),r]},cs=()=>{var n;return(n=as())===null||n===void 0?void 0:n.config};var Nr=class{constructor(){this.reject=()=>{},this.resolve=()=>{},this.promise=new Promise((t,e)=>{this.resolve=t,this.reject=e})}wrapCallback(t){return(e,r)=>{e?this.reject(e):this.resolve(r),typeof t=="function"&&(this.promise.catch(()=>{}),t.length===1?t(e):t(e,r))}}};function Or(n){try{return(n.startsWith("http://")||n.startsWith("https://")?new URL(n).hostname:n).endsWith(".cloudworkstations.dev")}catch{return!1}}async function Yc(n){return(await fetch(n,{credentials:"include"})).ok}function Zc(n,t){if(n.uid)throw new Error('The "uid" field is no longer supported by mockUserToken. Please use "sub" instead for Firebase Auth User ID.');let e={alg:"none",type:"JWT"},r=t||"demo-project",i=n.iat||0,o=n.sub||n.user_id;if(!o)throw new Error("mockUserToken must contain 'sub' or 'user_id' field!");let a=Object.assign({iss:"https://securetoken.google.com/".concat(r),aud:r,iat:i,exp:i+3600,auth_time:i,sub:o,user_id:o,firebase:{sign_in_provider:"custom",identities:{}}},n);return[Dn(JSON.stringify(e)),Dn(JSON.stringify(a)),""].join(".")}var Vn={};function Qd(){let n={prod:[],emulator:[]};for(let t of Object.keys(Vn))Vn[t]?n.emulator.push(t):n.prod.push(t);return n}function Jd(n){let t=document.getElementById(n),e=!1;return t||(t=document.createElement("div"),t.setAttribute("id",n),e=!0),{created:e,element:t}}var Gc=!1;function tu(n,t){if(typeof window=="undefined"||typeof document=="undefined"||!Or(window.location.host)||Vn[n]===t||Vn[n]||Gc)return;Vn[n]=t;function e(E){return"__firebase__banner__".concat(E)}let r="__firebase__banner",o=Qd().prod.length>0;function a(){let E=document.getElementById(r);E&&E.remove()}function l(E){E.style.display="flex",E.style.background="#7faaf0",E.style.position="fixed",E.style.bottom="5px",E.style.left="5px",E.style.padding=".5em",E.style.borderRadius="5px",E.style.alignItems="center"}function h(E,x){E.setAttribute("width","24"),E.setAttribute("id",x),E.setAttribute("height","24"),E.setAttribute("viewBox","0 0 24 24"),E.setAttribute("fill","none"),E.style.marginLeft="-6px"}function f(){let E=document.createElement("span");return E.style.cursor="pointer",E.style.marginLeft="16px",E.style.fontSize="24px",E.innerHTML=" &times;",E.onclick=()=>{Gc=!0,a()},E}function y(E,x){E.setAttribute("id",x),E.innerText="Learn more",E.href="https://firebase.google.com/docs/studio/preview-apps#preview-backend",E.setAttribute("target","__blank"),E.style.paddingLeft="5px",E.style.textDecoration="underline"}function v(){let E=Jd(r),x=e("text"),D=document.getElementById(x)||document.createElement("span"),N=e("learnmore"),k=document.getElementById(N)||document.createElement("a"),P=e("preprendIcon"),O=document.getElementById(P)||document.createElementNS("http://www.w3.org/2000/svg","svg");if(E.created){let R=E.element;l(R),y(k,N);let M=f();h(O,P),R.append(O,D,k,M),document.body.appendChild(R)}o?(D.innerText="Preview backend disconnected.",O.innerHTML='<g clip-path="url(#clip0_6013_33858)">\n<path d="M4.8 17.6L12 5.6L19.2 17.6H4.8ZM6.91667 16.4H17.0833L12 7.93333L6.91667 16.4ZM12 15.6C12.1667 15.6 12.3056 15.5444 12.4167 15.4333C12.5389 15.3111 12.6 15.1667 12.6 15C12.6 14.8333 12.5389 14.6944 12.4167 14.5833C12.3056 14.4611 12.1667 14.4 12 14.4C11.8333 14.4 11.6889 14.4611 11.5667 14.5833C11.4556 14.6944 11.4 14.8333 11.4 15C11.4 15.1667 11.4556 15.3111 11.5667 15.4333C11.6889 15.5444 11.8333 15.6 12 15.6ZM11.4 13.6H12.6V10.4H11.4V13.6Z" fill="#212121"/>\n</g>\n<defs>\n<clipPath id="clip0_6013_33858">\n<rect width="24" height="24" fill="white"/>\n</clipPath>\n</defs>'):(O.innerHTML='<g clip-path="url(#clip0_6083_34804)">\n<path d="M11.4 15.2H12.6V11.2H11.4V15.2ZM12 10C12.1667 10 12.3056 9.94444 12.4167 9.83333C12.5389 9.71111 12.6 9.56667 12.6 9.4C12.6 9.23333 12.5389 9.09444 12.4167 8.98333C12.3056 8.86111 12.1667 8.8 12 8.8C11.8333 8.8 11.6889 8.86111 11.5667 8.98333C11.4556 9.09444 11.4 9.23333 11.4 9.4C11.4 9.56667 11.4556 9.71111 11.5667 9.83333C11.6889 9.94444 11.8333 10 12 10ZM12 18.4C11.1222 18.4 10.2944 18.2333 9.51667 17.9C8.73889 17.5667 8.05556 17.1111 7.46667 16.5333C6.88889 15.9444 6.43333 15.2611 6.1 14.4833C5.76667 13.7056 5.6 12.8778 5.6 12C5.6 11.1111 5.76667 10.2833 6.1 9.51667C6.43333 8.73889 6.88889 8.06111 7.46667 7.48333C8.05556 6.89444 8.73889 6.43333 9.51667 6.1C10.2944 5.76667 11.1222 5.6 12 5.6C12.8889 5.6 13.7167 5.76667 14.4833 6.1C15.2611 6.43333 15.9389 6.89444 16.5167 7.48333C17.1056 8.06111 17.5667 8.73889 17.9 9.51667C18.2333 10.2833 18.4 11.1111 18.4 12C18.4 12.8778 18.2333 13.7056 17.9 14.4833C17.5667 15.2611 17.1056 15.9444 16.5167 16.5333C15.9389 17.1111 15.2611 17.5667 14.4833 17.9C13.7167 18.2333 12.8889 18.4 12 18.4ZM12 17.2C13.4444 17.2 14.6722 16.6944 15.6833 15.6833C16.6944 14.6722 17.2 13.4444 17.2 12C17.2 10.5556 16.6944 9.32778 15.6833 8.31667C14.6722 7.30555 13.4444 6.8 12 6.8C10.5556 6.8 9.32778 7.30555 8.31667 8.31667C7.30556 9.32778 6.8 10.5556 6.8 12C6.8 13.4444 7.30556 14.6722 8.31667 15.6833C9.32778 16.6944 10.5556 17.2 12 17.2Z" fill="#212121"/>\n</g>\n<defs>\n<clipPath id="clip0_6083_34804">\n<rect width="24" height="24" fill="white"/>\n</clipPath>\n</defs>',D.innerText="Preview backend running in this workspace."),D.setAttribute("id",x)}document.readyState==="loading"?window.addEventListener("DOMContentLoaded",v):v()}function eu(){return typeof navigator!="undefined"&&typeof navigator.userAgent=="string"?navigator.userAgent:""}function Xd(){var n;let t=(n=as())===null||n===void 0?void 0:n.forceEnvironment;if(t==="node")return!0;if(t==="browser")return!1;try{return Object.prototype.toString.call(global.process)==="[object process]"}catch{return!1}}function nu(){return!Xd()&&!!navigator.userAgent&&navigator.userAgent.includes("Safari")&&!navigator.userAgent.includes("Chrome")}function us(){try{return typeof indexedDB=="object"}catch{return!1}}function ru(){return new Promise((n,t)=>{try{let e=!0,r="validate-browser-context-for-indexeddb-analytics-module",i=self.indexedDB.open(r);i.onsuccess=()=>{i.result.close(),e||self.indexedDB.deleteDatabase(r),n(!0)},i.onupgradeneeded=()=>{e=!1},i.onerror=()=>{var o;t(((o=i.error)===null||o===void 0?void 0:o.message)||"")}}catch(e){t(e)}})}var Yd="FirebaseError",jt=class n extends Error{constructor(t,e,r){super(e),this.code=t,this.customData=r,this.name=Yd,Object.setPrototypeOf(this,n.prototype),Error.captureStackTrace&&Error.captureStackTrace(this,Nn.prototype.create)}},Nn=class{constructor(t,e,r){this.service=t,this.serviceName=e,this.errors=r}create(t,...e){let r=e[0]||{},i="".concat(this.service,"/").concat(t),o=this.errors[t],a=o?Zd(o,r):"Error",l="".concat(this.serviceName,": ").concat(a," (").concat(i,").");return new jt(i,l,r)}};function Zd(n,t){return n.replace(tf,(e,r)=>{let i=t[r];return i!=null?String(i):"<".concat(r,"?>")})}var tf=/\{\$([^}]+)}/g;function De(n,t){if(n===t)return!0;let e=Object.keys(n),r=Object.keys(t);for(let i of e){if(!r.includes(i))return!1;let o=n[i],a=t[i];if(Kc(o)&&Kc(a)){if(!De(o,a))return!1}else if(o!==a)return!1}for(let i of r)if(!e.includes(i))return!1;return!0}function Kc(n){return n!==null&&typeof n=="object"}var Tg=4*60*60*1e3;function ls(n){return n&&n._delegate?n._delegate:n}var zt=class{constructor(t,e,r){this.name=t,this.instanceFactory=e,this.type=r,this.multipleInstances=!1,this.serviceProps={},this.instantiationMode="LAZY",this.onInstanceCreated=null}setInstantiationMode(t){return this.instantiationMode=t,this}setMultipleInstances(t){return this.multipleInstances=t,this}setServiceProps(t){return this.serviceProps=t,this}setInstanceCreatedCallback(t){return this.onInstanceCreated=t,this}};var we="[DEFAULT]";var hs=class{constructor(t,e){this.name=t,this.container=e,this.component=null,this.instances=new Map,this.instancesDeferred=new Map,this.instancesOptions=new Map,this.onInitCallbacks=new Map}get(t){let e=this.normalizeInstanceIdentifier(t);if(!this.instancesDeferred.has(e)){let r=new Nr;if(this.instancesDeferred.set(e,r),this.isInitialized(e)||this.shouldAutoInitialize())try{let i=this.getOrInitializeService({instanceIdentifier:e});i&&r.resolve(i)}catch{}}return this.instancesDeferred.get(e).promise}getImmediate(t){var e;let r=this.normalizeInstanceIdentifier(t==null?void 0:t.identifier),i=(e=t==null?void 0:t.optional)!==null&&e!==void 0?e:!1;if(this.isInitialized(r)||this.shouldAutoInitialize())try{return this.getOrInitializeService({instanceIdentifier:r})}catch(o){if(i)return null;throw o}else{if(i)return null;throw Error("Service ".concat(this.name," is not available"))}}getComponent(){return this.component}setComponent(t){if(t.name!==this.name)throw Error("Mismatching Component ".concat(t.name," for Provider ").concat(this.name,"."));if(this.component)throw Error("Component for ".concat(this.name," has already been provided"));if(this.component=t,!!this.shouldAutoInitialize()){if(nf(t))try{this.getOrInitializeService({instanceIdentifier:we})}catch{}for(let[e,r]of this.instancesDeferred.entries()){let i=this.normalizeInstanceIdentifier(e);try{let o=this.getOrInitializeService({instanceIdentifier:i});r.resolve(o)}catch{}}}}clearInstance(t=we){this.instancesDeferred.delete(t),this.instancesOptions.delete(t),this.instances.delete(t)}async delete(){let t=Array.from(this.instances.values());await Promise.all([...t.filter(e=>"INTERNAL"in e).map(e=>e.INTERNAL.delete()),...t.filter(e=>"_delete"in e).map(e=>e._delete())])}isComponentSet(){return this.component!=null}isInitialized(t=we){return this.instances.has(t)}getOptions(t=we){return this.instancesOptions.get(t)||{}}initialize(t={}){let{options:e={}}=t,r=this.normalizeInstanceIdentifier(t.instanceIdentifier);if(this.isInitialized(r))throw Error("".concat(this.name,"(").concat(r,") has already been initialized"));if(!this.isComponentSet())throw Error("Component ".concat(this.name," has not been registered yet"));let i=this.getOrInitializeService({instanceIdentifier:r,options:e});for(let[o,a]of this.instancesDeferred.entries()){let l=this.normalizeInstanceIdentifier(o);r===l&&a.resolve(i)}return i}onInit(t,e){var r;let i=this.normalizeInstanceIdentifier(e),o=(r=this.onInitCallbacks.get(i))!==null&&r!==void 0?r:new Set;o.add(t),this.onInitCallbacks.set(i,o);let a=this.instances.get(i);return a&&t(a,i),()=>{o.delete(t)}}invokeOnInitCallbacks(t,e){let r=this.onInitCallbacks.get(e);if(r)for(let i of r)try{i(t,e)}catch{}}getOrInitializeService({instanceIdentifier:t,options:e={}}){let r=this.instances.get(t);if(!r&&this.component&&(r=this.component.instanceFactory(this.container,{instanceIdentifier:ef(t),options:e}),this.instances.set(t,r),this.instancesOptions.set(t,e),this.invokeOnInitCallbacks(r,t),this.component.onInstanceCreated))try{this.component.onInstanceCreated(this.container,t,r)}catch{}return r||null}normalizeInstanceIdentifier(t=we){return this.component?this.component.multipleInstances?t:we:t}shouldAutoInitialize(){return!!this.component&&this.component.instantiationMode!=="EXPLICIT"}};function ef(n){return n===we?void 0:n}function nf(n){return n.instantiationMode==="EAGER"}var Lr=class{constructor(t){this.name=t,this.providers=new Map}addComponent(t){let e=this.getProvider(t.name);if(e.isComponentSet())throw new Error("Component ".concat(t.name," has already been registered with ").concat(this.name));e.setComponent(t)}addOrOverwriteComponent(t){this.getProvider(t.name).isComponentSet()&&this.providers.delete(t.name),this.addComponent(t)}getProvider(t){if(this.providers.has(t))return this.providers.get(t);let e=new hs(t,this);return this.providers.set(t,e),e}getProviders(){return Array.from(this.providers.values())}};var rf=[],G;(function(n){n[n.DEBUG=0]="DEBUG",n[n.VERBOSE=1]="VERBOSE",n[n.INFO=2]="INFO",n[n.WARN=3]="WARN",n[n.ERROR=4]="ERROR",n[n.SILENT=5]="SILENT"})(G||(G={}));var sf={debug:G.DEBUG,verbose:G.VERBOSE,info:G.INFO,warn:G.WARN,error:G.ERROR,silent:G.SILENT},of=G.INFO,af={[G.DEBUG]:"log",[G.VERBOSE]:"log",[G.INFO]:"info",[G.WARN]:"warn",[G.ERROR]:"error"},cf=(n,t,...e)=>{if(t<n.logLevel)return;let r=new Date().toISOString(),i=af[t];if(i)console[i]("[".concat(r,"]  ").concat(n.name,":"),...e);else throw new Error("Attempted to log a message with an invalid logType (value: ".concat(t,")"))},Ne=class{constructor(t){this.name=t,this._logLevel=of,this._logHandler=cf,this._userLogHandler=null,rf.push(this)}get logLevel(){return this._logLevel}set logLevel(t){if(!(t in G))throw new TypeError('Invalid value "'.concat(t,'" assigned to `logLevel`'));this._logLevel=t}setLogLevel(t){this._logLevel=typeof t=="string"?sf[t]:t}get logHandler(){return this._logHandler}set logHandler(t){if(typeof t!="function")throw new TypeError("Value assigned to `logHandler` must be a function");this._logHandler=t}get userLogHandler(){return this._userLogHandler}set userLogHandler(t){this._userLogHandler=t}debug(...t){this._userLogHandler&&this._userLogHandler(this,G.DEBUG,...t),this._logHandler(this,G.DEBUG,...t)}log(...t){this._userLogHandler&&this._userLogHandler(this,G.VERBOSE,...t),this._logHandler(this,G.VERBOSE,...t)}info(...t){this._userLogHandler&&this._userLogHandler(this,G.INFO,...t),this._logHandler(this,G.INFO,...t)}warn(...t){this._userLogHandler&&this._userLogHandler(this,G.WARN,...t),this._logHandler(this,G.WARN,...t)}error(...t){this._userLogHandler&&this._userLogHandler(this,G.ERROR,...t),this._logHandler(this,G.ERROR,...t)}};var uf=(n,t)=>t.some(e=>n instanceof e),iu,su;function lf(){return iu||(iu=[IDBDatabase,IDBObjectStore,IDBIndex,IDBCursor,IDBTransaction])}function hf(){return su||(su=[IDBCursor.prototype.advance,IDBCursor.prototype.continue,IDBCursor.prototype.continuePrimaryKey])}var ou=new WeakMap,fs=new WeakMap,au=new WeakMap,ds=new WeakMap,ms=new WeakMap;function df(n){let t=new Promise((e,r)=>{let i=()=>{n.removeEventListener("success",o),n.removeEventListener("error",a)},o=()=>{e(Nt(n.result)),i()},a=()=>{r(n.error),i()};n.addEventListener("success",o),n.addEventListener("error",a)});return t.then(e=>{e instanceof IDBCursor&&ou.set(e,n)}).catch(()=>{}),ms.set(t,n),t}function ff(n){if(fs.has(n))return;let t=new Promise((e,r)=>{let i=()=>{n.removeEventListener("complete",o),n.removeEventListener("error",a),n.removeEventListener("abort",a)},o=()=>{e(),i()},a=()=>{r(n.error||new DOMException("AbortError","AbortError")),i()};n.addEventListener("complete",o),n.addEventListener("error",a),n.addEventListener("abort",a)});fs.set(n,t)}var ps={get(n,t,e){if(n instanceof IDBTransaction){if(t==="done")return fs.get(n);if(t==="objectStoreNames")return n.objectStoreNames||au.get(n);if(t==="store")return e.objectStoreNames[1]?void 0:e.objectStore(e.objectStoreNames[0])}return Nt(n[t])},set(n,t,e){return n[t]=e,!0},has(n,t){return n instanceof IDBTransaction&&(t==="done"||t==="store")?!0:t in n}};function cu(n){ps=n(ps)}function pf(n){return n===IDBDatabase.prototype.transaction&&!("objectStoreNames"in IDBTransaction.prototype)?function(t,...e){let r=n.call(Fr(this),t,...e);return au.set(r,t.sort?t.sort():[t]),Nt(r)}:hf().includes(n)?function(...t){return n.apply(Fr(this),t),Nt(ou.get(this))}:function(...t){return Nt(n.apply(Fr(this),t))}}function mf(n){return typeof n=="function"?pf(n):(n instanceof IDBTransaction&&ff(n),uf(n,lf())?new Proxy(n,ps):n)}function Nt(n){if(n instanceof IDBRequest)return df(n);if(ds.has(n))return ds.get(n);let t=mf(n);return t!==n&&(ds.set(n,t),ms.set(t,n)),t}var Fr=n=>ms.get(n);function lu(n,t,{blocked:e,upgrade:r,blocking:i,terminated:o}={}){let a=indexedDB.open(n,t),l=Nt(a);return r&&a.addEventListener("upgradeneeded",h=>{r(Nt(a.result),h.oldVersion,h.newVersion,Nt(a.transaction),h)}),e&&a.addEventListener("blocked",h=>e(h.oldVersion,h.newVersion,h)),l.then(h=>{o&&h.addEventListener("close",()=>o()),i&&h.addEventListener("versionchange",f=>i(f.oldVersion,f.newVersion,f))}).catch(()=>{}),l}var gf=["get","getKey","getAll","getAllKeys","count"],yf=["put","add","delete","clear"],gs=new Map;function uu(n,t){if(!(n instanceof IDBDatabase&&!(t in n)&&typeof t=="string"))return;if(gs.get(t))return gs.get(t);let e=t.replace(/FromIndex$/,""),r=t!==e,i=yf.includes(e);if(!(e in(r?IDBIndex:IDBObjectStore).prototype)||!(i||gf.includes(e)))return;let o=async function(a,...l){let h=this.transaction(a,i?"readwrite":"readonly"),f=h.store;return r&&(f=f.index(l.shift())),(await Promise.all([f[e](...l),i&&h.done]))[0]};return gs.set(t,o),o}cu(n=>({...n,get:(t,e,r)=>uu(t,e)||n.get(t,e,r),has:(t,e)=>!!uu(t,e)||n.has(t,e)}));var _s=class{constructor(t){this.container=t}getPlatformInfoString(){return this.container.getProviders().map(e=>{if(_f(e)){let r=e.getImmediate();return"".concat(r.library,"/").concat(r.version)}else return null}).filter(e=>e).join(" ")}};function _f(n){let t=n.getComponent();return(t==null?void 0:t.type)==="VERSION"}var vs="@firebase/app",hu="0.13.2";var Gt=new Ne("@firebase/app"),vf="@firebase/app-compat",wf="@firebase/analytics-compat",bf="@firebase/analytics",Ef="@firebase/app-check-compat",If="@firebase/app-check",Tf="@firebase/auth",Af="@firebase/auth-compat",xf="@firebase/database",Sf="@firebase/data-connect",kf="@firebase/database-compat",Pf="@firebase/functions",Rf="@firebase/functions-compat",Cf="@firebase/installations",Vf="@firebase/installations-compat",Df="@firebase/messaging",Nf="@firebase/messaging-compat",Of="@firebase/performance",Lf="@firebase/performance-compat",Ff="@firebase/remote-config",Mf="@firebase/remote-config-compat",Bf="@firebase/storage",Uf="@firebase/storage-compat",$f="@firebase/firestore",qf="@firebase/ai",jf="@firebase/firestore-compat",zf="firebase",Gf="11.10.0";var ws="[DEFAULT]",Kf={[vs]:"fire-core",[vf]:"fire-core-compat",[bf]:"fire-analytics",[wf]:"fire-analytics-compat",[If]:"fire-app-check",[Ef]:"fire-app-check-compat",[Tf]:"fire-auth",[Af]:"fire-auth-compat",[xf]:"fire-rtdb",[Sf]:"fire-data-connect",[kf]:"fire-rtdb-compat",[Pf]:"fire-fn",[Rf]:"fire-fn-compat",[Cf]:"fire-iid",[Vf]:"fire-iid-compat",[Df]:"fire-fcm",[Nf]:"fire-fcm-compat",[Of]:"fire-perf",[Lf]:"fire-perf-compat",[Ff]:"fire-rc",[Mf]:"fire-rc-compat",[Bf]:"fire-gcs",[Uf]:"fire-gcs-compat",[$f]:"fire-fst",[jf]:"fire-fst-compat",[qf]:"fire-vertex","fire-js":"fire-js",[zf]:"fire-js-all"};var Mr=new Map,Hf=new Map,bs=new Map;function du(n,t){try{n.container.addComponent(t)}catch(e){Gt.debug("Component ".concat(t.name," failed to register with FirebaseApp ").concat(n.name),e)}}function On(n){let t=n.name;if(bs.has(t))return Gt.debug("There were multiple attempts to register component ".concat(t,".")),!1;bs.set(t,n);for(let e of Mr.values())du(e,n);for(let e of Hf.values())du(e,n);return!0}function gu(n,t){let e=n.container.getProvider("heartbeat").getImmediate({optional:!0});return e&&e.triggerHeartbeat(),n.container.getProvider(t)}function yu(n){return n==null?!1:n.settings!==void 0}var Wf={"no-app":"No Firebase App '{$appName}' has been created - call initializeApp() first","bad-app-name":"Illegal App name: '{$appName}'","duplicate-app":"Firebase App named '{$appName}' already exists with different options or config","app-deleted":"Firebase App named '{$appName}' already deleted","server-app-deleted":"Firebase Server App has been deleted","no-options":"Need to provide options, when not being deployed to hosting via source.","invalid-app-argument":"firebase.{$appName}() takes either no argument or a Firebase App instance.","invalid-log-argument":"First argument to `onLog` must be null or a function.","idb-open":"Error thrown when opening IndexedDB. Original error: {$originalErrorMessage}.","idb-get":"Error thrown when reading from IndexedDB. Original error: {$originalErrorMessage}.","idb-set":"Error thrown when writing to IndexedDB. Original error: {$originalErrorMessage}.","idb-delete":"Error thrown when deleting from IndexedDB. Original error: {$originalErrorMessage}.","finalization-registry-not-supported":"FirebaseServerApp deleteOnDeref field defined but the JS runtime does not support FinalizationRegistry.","invalid-server-app-environment":"FirebaseServerApp is not for use in browser environments."},ae=new Nn("app","Firebase",Wf);var Es=class{constructor(t,e,r){this._isDeleted=!1,this._options=Object.assign({},t),this._config=Object.assign({},e),this._name=e.name,this._automaticDataCollectionEnabled=e.automaticDataCollectionEnabled,this._container=r,this.container.addComponent(new zt("app",()=>this,"PUBLIC"))}get automaticDataCollectionEnabled(){return this.checkDestroyed(),this._automaticDataCollectionEnabled}set automaticDataCollectionEnabled(t){this.checkDestroyed(),this._automaticDataCollectionEnabled=t}get name(){return this.checkDestroyed(),this._name}get options(){return this.checkDestroyed(),this._options}get config(){return this.checkDestroyed(),this._config}get container(){return this._container}get isDeleted(){return this._isDeleted}set isDeleted(t){this._isDeleted=t}checkDestroyed(){if(this.isDeleted)throw ae.create("app-deleted",{appName:this._name})}};var _u=Gf;function As(n,t={}){let e=n;typeof t!="object"&&(t={name:t});let r=Object.assign({name:ws,automaticDataCollectionEnabled:!0},t),i=r.name;if(typeof i!="string"||!i)throw ae.create("bad-app-name",{appName:String(i)});if(e||(e=cs()),!e)throw ae.create("no-options");let o=Mr.get(i);if(o){if(De(e,o.options)&&De(r,o.config))return o;throw ae.create("duplicate-app",{appName:i})}let a=new Lr(i);for(let h of bs.values())a.addComponent(h);let l=new Es(e,r,a);return Mr.set(i,l),l}function vu(n=ws){let t=Mr.get(n);if(!t&&n===ws&&cs())return As();if(!t)throw ae.create("no-app",{appName:n});return t}function ce(n,t,e){var r;let i=(r=Kf[n])!==null&&r!==void 0?r:n;e&&(i+="-".concat(e));let o=i.match(/\s|\//),a=t.match(/\s|\//);if(o||a){let l=['Unable to register library "'.concat(i,'" with version "').concat(t,'":')];o&&l.push('library name "'.concat(i,'" contains illegal characters (whitespace or "/")')),o&&a&&l.push("and"),a&&l.push('version name "'.concat(t,'" contains illegal characters (whitespace or "/")')),Gt.warn(l.join(" "));return}On(new zt("".concat(i,"-version"),()=>({library:i,version:t}),"VERSION"))}var Qf="firebase-heartbeat-database",Jf=1,Ln="firebase-heartbeat-store",ys=null;function wu(){return ys||(ys=lu(Qf,Jf,{upgrade:(n,t)=>{switch(t){case 0:try{n.createObjectStore(Ln)}catch(e){console.warn(e)}}}}).catch(n=>{throw ae.create("idb-open",{originalErrorMessage:n.message})})),ys}async function Xf(n){try{let e=(await wu()).transaction(Ln),r=await e.objectStore(Ln).get(bu(n));return await e.done,r}catch(t){if(t instanceof jt)Gt.warn(t.message);else{let e=ae.create("idb-get",{originalErrorMessage:t==null?void 0:t.message});Gt.warn(e.message)}}}async function fu(n,t){try{let r=(await wu()).transaction(Ln,"readwrite");await r.objectStore(Ln).put(t,bu(n)),await r.done}catch(e){if(e instanceof jt)Gt.warn(e.message);else{let r=ae.create("idb-set",{originalErrorMessage:e==null?void 0:e.message});Gt.warn(r.message)}}}function bu(n){return"".concat(n.name,"!").concat(n.options.appId)}var Yf=1024,Zf=30,Is=class{constructor(t){this.container=t,this._heartbeatsCache=null;let e=this.container.getProvider("app").getImmediate();this._storage=new Ts(e),this._heartbeatsCachePromise=this._storage.read().then(r=>(this._heartbeatsCache=r,r))}async triggerHeartbeat(){var t,e;try{let i=this.container.getProvider("platform-logger").getImmediate().getPlatformInfoString(),o=pu();if(((t=this._heartbeatsCache)===null||t===void 0?void 0:t.heartbeats)==null&&(this._heartbeatsCache=await this._heartbeatsCachePromise,((e=this._heartbeatsCache)===null||e===void 0?void 0:e.heartbeats)==null)||this._heartbeatsCache.lastSentHeartbeatDate===o||this._heartbeatsCache.heartbeats.some(a=>a.date===o))return;if(this._heartbeatsCache.heartbeats.push({date:o,agent:i}),this._heartbeatsCache.heartbeats.length>Zf){let a=ep(this._heartbeatsCache.heartbeats);this._heartbeatsCache.heartbeats.splice(a,1)}return this._storage.overwrite(this._heartbeatsCache)}catch(r){Gt.warn(r)}}async getHeartbeatsHeader(){var t;try{if(this._heartbeatsCache===null&&await this._heartbeatsCachePromise,((t=this._heartbeatsCache)===null||t===void 0?void 0:t.heartbeats)==null||this._heartbeatsCache.heartbeats.length===0)return"";let e=pu(),{heartbeatsToSend:r,unsentEntries:i}=tp(this._heartbeatsCache.heartbeats),o=Dn(JSON.stringify({version:2,heartbeats:r}));return this._heartbeatsCache.lastSentHeartbeatDate=e,i.length>0?(this._heartbeatsCache.heartbeats=i,await this._storage.overwrite(this._heartbeatsCache)):(this._heartbeatsCache.heartbeats=[],this._storage.overwrite(this._heartbeatsCache)),o}catch(e){return Gt.warn(e),""}}};function pu(){return new Date().toISOString().substring(0,10)}function tp(n,t=Yf){let e=[],r=n.slice();for(let i of n){let o=e.find(a=>a.agent===i.agent);if(o){if(o.dates.push(i.date),mu(e)>t){o.dates.pop();break}}else if(e.push({agent:i.agent,dates:[i.date]}),mu(e)>t){e.pop();break}r=r.slice(1)}return{heartbeatsToSend:e,unsentEntries:r}}var Ts=class{constructor(t){this.app=t,this._canUseIndexedDBPromise=this.runIndexedDBEnvironmentCheck()}async runIndexedDBEnvironmentCheck(){return us()?ru().then(()=>!0).catch(()=>!1):!1}async read(){if(await this._canUseIndexedDBPromise){let e=await Xf(this.app);return e!=null&&e.heartbeats?e:{heartbeats:[]}}else return{heartbeats:[]}}async overwrite(t){var e;if(await this._canUseIndexedDBPromise){let i=await this.read();return fu(this.app,{lastSentHeartbeatDate:(e=t.lastSentHeartbeatDate)!==null&&e!==void 0?e:i.lastSentHeartbeatDate,heartbeats:t.heartbeats})}else return}async add(t){var e;if(await this._canUseIndexedDBPromise){let i=await this.read();return fu(this.app,{lastSentHeartbeatDate:(e=t.lastSentHeartbeatDate)!==null&&e!==void 0?e:i.lastSentHeartbeatDate,heartbeats:[...i.heartbeats,...t.heartbeats]})}else return}};function mu(n){return Dn(JSON.stringify({version:2,heartbeats:n})).length}function ep(n){if(n.length===0)return-1;let t=0,e=n[0].date;for(let r=1;r<n.length;r++)n[r].date<e&&(e=n[r].date,t=r);return t}function np(n){On(new zt("platform-logger",t=>new _s(t),"PRIVATE")),On(new zt("heartbeat",t=>new Is(t),"PRIVATE")),ce(vs,hu,n),ce(vs,hu,"esm2017"),ce("fire-js","")}np("");var rp="firebase",ip="11.10.0";ce(rp,ip,"app");var Eu=typeof globalThis!="undefined"?globalThis:typeof window!="undefined"?window:typeof global!="undefined"?global:typeof self!="undefined"?self:{},Iu={};var Kt,xs;(function(){var n;function t(b,p){function g(){}g.prototype=p.prototype,b.D=p.prototype,b.prototype=new g,b.prototype.constructor=b,b.C=function(_,w,I){for(var m=Array(arguments.length-2),ht=2;ht<arguments.length;ht++)m[ht-2]=arguments[ht];return p.prototype[w].apply(_,m)}}function e(){this.blockSize=-1}function r(){this.blockSize=-1,this.blockSize=64,this.g=Array(4),this.B=Array(this.blockSize),this.o=this.h=0,this.s()}t(r,e),r.prototype.s=function(){this.g[0]=1732584193,this.g[1]=4023233417,this.g[2]=2562383102,this.g[3]=271733878,this.o=this.h=0};function i(b,p,g){g||(g=0);var _=Array(16);if(typeof p=="string")for(var w=0;16>w;++w)_[w]=p.charCodeAt(g++)|p.charCodeAt(g++)<<8|p.charCodeAt(g++)<<16|p.charCodeAt(g++)<<24;else for(w=0;16>w;++w)_[w]=p[g++]|p[g++]<<8|p[g++]<<16|p[g++]<<24;p=b.g[0],g=b.g[1],w=b.g[2];var I=b.g[3],m=p+(I^g&(w^I))+_[0]+3614090360&4294967295;p=g+(m<<7&4294967295|m>>>25),m=I+(w^p&(g^w))+_[1]+3905402710&4294967295,I=p+(m<<12&4294967295|m>>>20),m=w+(g^I&(p^g))+_[2]+606105819&4294967295,w=I+(m<<17&4294967295|m>>>15),m=g+(p^w&(I^p))+_[3]+3250441966&4294967295,g=w+(m<<22&4294967295|m>>>10),m=p+(I^g&(w^I))+_[4]+4118548399&4294967295,p=g+(m<<7&4294967295|m>>>25),m=I+(w^p&(g^w))+_[5]+1200080426&4294967295,I=p+(m<<12&4294967295|m>>>20),m=w+(g^I&(p^g))+_[6]+2821735955&4294967295,w=I+(m<<17&4294967295|m>>>15),m=g+(p^w&(I^p))+_[7]+4249261313&4294967295,g=w+(m<<22&4294967295|m>>>10),m=p+(I^g&(w^I))+_[8]+1770035416&4294967295,p=g+(m<<7&4294967295|m>>>25),m=I+(w^p&(g^w))+_[9]+2336552879&4294967295,I=p+(m<<12&4294967295|m>>>20),m=w+(g^I&(p^g))+_[10]+4294925233&4294967295,w=I+(m<<17&4294967295|m>>>15),m=g+(p^w&(I^p))+_[11]+2304563134&4294967295,g=w+(m<<22&4294967295|m>>>10),m=p+(I^g&(w^I))+_[12]+1804603682&4294967295,p=g+(m<<7&4294967295|m>>>25),m=I+(w^p&(g^w))+_[13]+4254626195&4294967295,I=p+(m<<12&4294967295|m>>>20),m=w+(g^I&(p^g))+_[14]+2792965006&4294967295,w=I+(m<<17&4294967295|m>>>15),m=g+(p^w&(I^p))+_[15]+1236535329&4294967295,g=w+(m<<22&4294967295|m>>>10),m=p+(w^I&(g^w))+_[1]+4129170786&4294967295,p=g+(m<<5&4294967295|m>>>27),m=I+(g^w&(p^g))+_[6]+3225465664&4294967295,I=p+(m<<9&4294967295|m>>>23),m=w+(p^g&(I^p))+_[11]+643717713&4294967295,w=I+(m<<14&4294967295|m>>>18),m=g+(I^p&(w^I))+_[0]+3921069994&4294967295,g=w+(m<<20&4294967295|m>>>12),m=p+(w^I&(g^w))+_[5]+3593408605&4294967295,p=g+(m<<5&4294967295|m>>>27),m=I+(g^w&(p^g))+_[10]+38016083&4294967295,I=p+(m<<9&4294967295|m>>>23),m=w+(p^g&(I^p))+_[15]+3634488961&4294967295,w=I+(m<<14&4294967295|m>>>18),m=g+(I^p&(w^I))+_[4]+3889429448&4294967295,g=w+(m<<20&4294967295|m>>>12),m=p+(w^I&(g^w))+_[9]+568446438&4294967295,p=g+(m<<5&4294967295|m>>>27),m=I+(g^w&(p^g))+_[14]+3275163606&4294967295,I=p+(m<<9&4294967295|m>>>23),m=w+(p^g&(I^p))+_[3]+4107603335&4294967295,w=I+(m<<14&4294967295|m>>>18),m=g+(I^p&(w^I))+_[8]+1163531501&4294967295,g=w+(m<<20&4294967295|m>>>12),m=p+(w^I&(g^w))+_[13]+2850285829&4294967295,p=g+(m<<5&4294967295|m>>>27),m=I+(g^w&(p^g))+_[2]+4243563512&4294967295,I=p+(m<<9&4294967295|m>>>23),m=w+(p^g&(I^p))+_[7]+1735328473&4294967295,w=I+(m<<14&4294967295|m>>>18),m=g+(I^p&(w^I))+_[12]+2368359562&4294967295,g=w+(m<<20&4294967295|m>>>12),m=p+(g^w^I)+_[5]+4294588738&4294967295,p=g+(m<<4&4294967295|m>>>28),m=I+(p^g^w)+_[8]+2272392833&4294967295,I=p+(m<<11&4294967295|m>>>21),m=w+(I^p^g)+_[11]+1839030562&4294967295,w=I+(m<<16&4294967295|m>>>16),m=g+(w^I^p)+_[14]+4259657740&4294967295,g=w+(m<<23&4294967295|m>>>9),m=p+(g^w^I)+_[1]+2763975236&4294967295,p=g+(m<<4&4294967295|m>>>28),m=I+(p^g^w)+_[4]+1272893353&4294967295,I=p+(m<<11&4294967295|m>>>21),m=w+(I^p^g)+_[7]+4139469664&4294967295,w=I+(m<<16&4294967295|m>>>16),m=g+(w^I^p)+_[10]+3200236656&4294967295,g=w+(m<<23&4294967295|m>>>9),m=p+(g^w^I)+_[13]+681279174&4294967295,p=g+(m<<4&4294967295|m>>>28),m=I+(p^g^w)+_[0]+3936430074&4294967295,I=p+(m<<11&4294967295|m>>>21),m=w+(I^p^g)+_[3]+3572445317&4294967295,w=I+(m<<16&4294967295|m>>>16),m=g+(w^I^p)+_[6]+76029189&4294967295,g=w+(m<<23&4294967295|m>>>9),m=p+(g^w^I)+_[9]+3654602809&4294967295,p=g+(m<<4&4294967295|m>>>28),m=I+(p^g^w)+_[12]+3873151461&4294967295,I=p+(m<<11&4294967295|m>>>21),m=w+(I^p^g)+_[15]+530742520&4294967295,w=I+(m<<16&4294967295|m>>>16),m=g+(w^I^p)+_[2]+3299628645&4294967295,g=w+(m<<23&4294967295|m>>>9),m=p+(w^(g|~I))+_[0]+4096336452&4294967295,p=g+(m<<6&4294967295|m>>>26),m=I+(g^(p|~w))+_[7]+1126891415&4294967295,I=p+(m<<10&4294967295|m>>>22),m=w+(p^(I|~g))+_[14]+2878612391&4294967295,w=I+(m<<15&4294967295|m>>>17),m=g+(I^(w|~p))+_[5]+4237533241&4294967295,g=w+(m<<21&4294967295|m>>>11),m=p+(w^(g|~I))+_[12]+1700485571&4294967295,p=g+(m<<6&4294967295|m>>>26),m=I+(g^(p|~w))+_[3]+2399980690&4294967295,I=p+(m<<10&4294967295|m>>>22),m=w+(p^(I|~g))+_[10]+4293915773&4294967295,w=I+(m<<15&4294967295|m>>>17),m=g+(I^(w|~p))+_[1]+2240044497&4294967295,g=w+(m<<21&4294967295|m>>>11),m=p+(w^(g|~I))+_[8]+1873313359&4294967295,p=g+(m<<6&4294967295|m>>>26),m=I+(g^(p|~w))+_[15]+4264355552&4294967295,I=p+(m<<10&4294967295|m>>>22),m=w+(p^(I|~g))+_[6]+2734768916&4294967295,w=I+(m<<15&4294967295|m>>>17),m=g+(I^(w|~p))+_[13]+1309151649&4294967295,g=w+(m<<21&4294967295|m>>>11),m=p+(w^(g|~I))+_[4]+4149444226&4294967295,p=g+(m<<6&4294967295|m>>>26),m=I+(g^(p|~w))+_[11]+3174756917&4294967295,I=p+(m<<10&4294967295|m>>>22),m=w+(p^(I|~g))+_[2]+718787259&4294967295,w=I+(m<<15&4294967295|m>>>17),m=g+(I^(w|~p))+_[9]+3951481745&4294967295,b.g[0]=b.g[0]+p&4294967295,b.g[1]=b.g[1]+(w+(m<<21&4294967295|m>>>11))&4294967295,b.g[2]=b.g[2]+w&4294967295,b.g[3]=b.g[3]+I&4294967295}r.prototype.u=function(b,p){p===void 0&&(p=b.length);for(var g=p-this.blockSize,_=this.B,w=this.h,I=0;I<p;){if(w==0)for(;I<=g;)i(this,b,I),I+=this.blockSize;if(typeof b=="string"){for(;I<p;)if(_[w++]=b.charCodeAt(I++),w==this.blockSize){i(this,_),w=0;break}}else for(;I<p;)if(_[w++]=b[I++],w==this.blockSize){i(this,_),w=0;break}}this.h=w,this.o+=p},r.prototype.v=function(){var b=Array((56>this.h?this.blockSize:2*this.blockSize)-this.h);b[0]=128;for(var p=1;p<b.length-8;++p)b[p]=0;var g=8*this.o;for(p=b.length-8;p<b.length;++p)b[p]=g&255,g/=256;for(this.u(b),b=Array(16),p=g=0;4>p;++p)for(var _=0;32>_;_+=8)b[g++]=this.g[p]>>>_&255;return b};function o(b,p){var g=l;return Object.prototype.hasOwnProperty.call(g,b)?g[b]:g[b]=p(b)}function a(b,p){this.h=p;for(var g=[],_=!0,w=b.length-1;0<=w;w--){var I=b[w]|0;_&&I==p||(g[w]=I,_=!1)}this.g=g}var l={};function h(b){return-128<=b&&128>b?o(b,function(p){return new a([p|0],0>p?-1:0)}):new a([b|0],0>b?-1:0)}function f(b){if(isNaN(b)||!isFinite(b))return v;if(0>b)return k(f(-b));for(var p=[],g=1,_=0;b>=g;_++)p[_]=b/g|0,g*=4294967296;return new a(p,0)}function y(b,p){if(b.length==0)throw Error("number format error: empty string");if(p=p||10,2>p||36<p)throw Error("radix out of range: "+p);if(b.charAt(0)=="-")return k(y(b.substring(1),p));if(0<=b.indexOf("-"))throw Error('number format error: interior "-" character');for(var g=f(Math.pow(p,8)),_=v,w=0;w<b.length;w+=8){var I=Math.min(8,b.length-w),m=parseInt(b.substring(w,w+I),p);8>I?(I=f(Math.pow(p,I)),_=_.j(I).add(f(m))):(_=_.j(g),_=_.add(f(m)))}return _}var v=h(0),E=h(1),x=h(16777216);n=a.prototype,n.m=function(){if(N(this))return-k(this).m();for(var b=0,p=1,g=0;g<this.g.length;g++){var _=this.i(g);b+=(0<=_?_:4294967296+_)*p,p*=4294967296}return b},n.toString=function(b){if(b=b||10,2>b||36<b)throw Error("radix out of range: "+b);if(D(this))return"0";if(N(this))return"-"+k(this).toString(b);for(var p=f(Math.pow(b,6)),g=this,_="";;){var w=M(g,p).g;g=P(g,w.j(p));var I=((0<g.g.length?g.g[0]:g.h)>>>0).toString(b);if(g=w,D(g))return I+_;for(;6>I.length;)I="0"+I;_=I+_}},n.i=function(b){return 0>b?0:b<this.g.length?this.g[b]:this.h};function D(b){if(b.h!=0)return!1;for(var p=0;p<b.g.length;p++)if(b.g[p]!=0)return!1;return!0}function N(b){return b.h==-1}n.l=function(b){return b=P(this,b),N(b)?-1:D(b)?0:1};function k(b){for(var p=b.g.length,g=[],_=0;_<p;_++)g[_]=~b.g[_];return new a(g,~b.h).add(E)}n.abs=function(){return N(this)?k(this):this},n.add=function(b){for(var p=Math.max(this.g.length,b.g.length),g=[],_=0,w=0;w<=p;w++){var I=_+(this.i(w)&65535)+(b.i(w)&65535),m=(I>>>16)+(this.i(w)>>>16)+(b.i(w)>>>16);_=m>>>16,I&=65535,m&=65535,g[w]=m<<16|I}return new a(g,g[g.length-1]&-2147483648?-1:0)};function P(b,p){return b.add(k(p))}n.j=function(b){if(D(this)||D(b))return v;if(N(this))return N(b)?k(this).j(k(b)):k(k(this).j(b));if(N(b))return k(this.j(k(b)));if(0>this.l(x)&&0>b.l(x))return f(this.m()*b.m());for(var p=this.g.length+b.g.length,g=[],_=0;_<2*p;_++)g[_]=0;for(_=0;_<this.g.length;_++)for(var w=0;w<b.g.length;w++){var I=this.i(_)>>>16,m=this.i(_)&65535,ht=b.i(w)>>>16,dt=b.i(w)&65535;g[2*_+2*w]+=m*dt,O(g,2*_+2*w),g[2*_+2*w+1]+=I*dt,O(g,2*_+2*w+1),g[2*_+2*w+1]+=m*ht,O(g,2*_+2*w+1),g[2*_+2*w+2]+=I*ht,O(g,2*_+2*w+2)}for(_=0;_<p;_++)g[_]=g[2*_+1]<<16|g[2*_];for(_=p;_<2*p;_++)g[_]=0;return new a(g,0)};function O(b,p){for(;(b[p]&65535)!=b[p];)b[p+1]+=b[p]>>>16,b[p]&=65535,p++}function R(b,p){this.g=b,this.h=p}function M(b,p){if(D(p))throw Error("division by zero");if(D(b))return new R(v,v);if(N(b))return p=M(k(b),p),new R(k(p.g),k(p.h));if(N(p))return p=M(b,k(p)),new R(k(p.g),p.h);if(30<b.g.length){if(N(b)||N(p))throw Error("slowDivide_ only works with positive integers.");for(var g=E,_=p;0>=_.l(b);)g=U(g),_=U(_);var w=$(g,1),I=$(_,1);for(_=$(_,2),g=$(g,2);!D(_);){var m=I.add(_);0>=m.l(b)&&(w=w.add(g),I=m),_=$(_,1),g=$(g,1)}return p=P(b,w.j(p)),new R(w,p)}for(w=v;0<=b.l(p);){for(g=Math.max(1,Math.floor(b.m()/p.m())),_=Math.ceil(Math.log(g)/Math.LN2),_=48>=_?1:Math.pow(2,_-48),I=f(g),m=I.j(p);N(m)||0<m.l(b);)g-=_,I=f(g),m=I.j(p);D(I)&&(I=E),w=w.add(I),b=P(b,m)}return new R(w,b)}n.A=function(b){return M(this,b).h},n.and=function(b){for(var p=Math.max(this.g.length,b.g.length),g=[],_=0;_<p;_++)g[_]=this.i(_)&b.i(_);return new a(g,this.h&b.h)},n.or=function(b){for(var p=Math.max(this.g.length,b.g.length),g=[],_=0;_<p;_++)g[_]=this.i(_)|b.i(_);return new a(g,this.h|b.h)},n.xor=function(b){for(var p=Math.max(this.g.length,b.g.length),g=[],_=0;_<p;_++)g[_]=this.i(_)^b.i(_);return new a(g,this.h^b.h)};function U(b){for(var p=b.g.length+1,g=[],_=0;_<p;_++)g[_]=b.i(_)<<1|b.i(_-1)>>>31;return new a(g,b.h)}function $(b,p){var g=p>>5;p%=32;for(var _=b.g.length-g,w=[],I=0;I<_;I++)w[I]=0<p?b.i(I+g)>>>p|b.i(I+g+1)<<32-p:b.i(I+g);return new a(w,b.h)}r.prototype.digest=r.prototype.v,r.prototype.reset=r.prototype.s,r.prototype.update=r.prototype.u,xs=Iu.Md5=r,a.prototype.add=a.prototype.add,a.prototype.multiply=a.prototype.j,a.prototype.modulo=a.prototype.A,a.prototype.compare=a.prototype.l,a.prototype.toNumber=a.prototype.m,a.prototype.toString=a.prototype.toString,a.prototype.getBits=a.prototype.i,a.fromNumber=f,a.fromString=y,Kt=Iu.Integer=a}).apply(typeof Eu!="undefined"?Eu:typeof self!="undefined"?self:typeof window!="undefined"?window:{});var Br=typeof globalThis!="undefined"?globalThis:typeof window!="undefined"?window:typeof global!="undefined"?global:typeof self!="undefined"?self:{},Ht={};var Ss,sp,Oe,ks,Fn,Ur,Ps,Rs,Cs;(function(){var n,t=typeof Object.defineProperties=="function"?Object.defineProperty:function(s,c,u){return s==Array.prototype||s==Object.prototype||(s[c]=u.value),s};function e(s){s=[typeof globalThis=="object"&&globalThis,s,typeof window=="object"&&window,typeof self=="object"&&self,typeof Br=="object"&&Br];for(var c=0;c<s.length;++c){var u=s[c];if(u&&u.Math==Math)return u}throw Error("Cannot find global object")}var r=e(this);function i(s,c){if(c)t:{var u=r;s=s.split(".");for(var d=0;d<s.length-1;d++){var T=s[d];if(!(T in u))break t;u=u[T]}s=s[s.length-1],d=u[s],c=c(d),c!=d&&c!=null&&t(u,s,{configurable:!0,writable:!0,value:c})}}function o(s,c){s instanceof String&&(s+="");var u=0,d=!1,T={next:function(){if(!d&&u<s.length){var A=u++;return{value:c(A,s[A]),done:!1}}return d=!0,{done:!0,value:void 0}}};return T[Symbol.iterator]=function(){return T},T}i("Array.prototype.values",function(s){return s||function(){return o(this,function(c,u){return u})}});var a=a||{},l=this||self;function h(s){var c=typeof s;return c=c!="object"?c:s?Array.isArray(s)?"array":c:"null",c=="array"||c=="object"&&typeof s.length=="number"}function f(s){var c=typeof s;return c=="object"&&s!=null||c=="function"}function y(s,c,u){return s.call.apply(s.bind,arguments)}function v(s,c,u){if(!s)throw Error();if(2<arguments.length){var d=Array.prototype.slice.call(arguments,2);return function(){var T=Array.prototype.slice.call(arguments);return Array.prototype.unshift.apply(T,d),s.apply(c,T)}}return function(){return s.apply(c,arguments)}}function E(s,c,u){return E=Function.prototype.bind&&Function.prototype.bind.toString().indexOf("native code")!=-1?y:v,E.apply(null,arguments)}function x(s,c){var u=Array.prototype.slice.call(arguments,1);return function(){var d=u.slice();return d.push.apply(d,arguments),s.apply(this,d)}}function D(s,c){function u(){}u.prototype=c.prototype,s.aa=c.prototype,s.prototype=new u,s.prototype.constructor=s,s.Qb=function(d,T,A){for(var C=Array(arguments.length-2),X=2;X<arguments.length;X++)C[X-2]=arguments[X];return c.prototype[T].apply(d,C)}}function N(s){let c=s.length;if(0<c){let u=Array(c);for(let d=0;d<c;d++)u[d]=s[d];return u}return[]}function k(s,c){for(let u=1;u<arguments.length;u++){let d=arguments[u];if(h(d)){let T=s.length||0,A=d.length||0;s.length=T+A;for(let C=0;C<A;C++)s[T+C]=d[C]}else s.push(d)}}class P{constructor(c,u){this.i=c,this.j=u,this.h=0,this.g=null}get(){let c;return 0<this.h?(this.h--,c=this.g,this.g=c.next,c.next=null):c=this.i(),c}}function O(s){return/^[\s\xa0]*$/.test(s)}function R(){var s=l.navigator;return s&&(s=s.userAgent)?s:""}function M(s){return M[" "](s),s}M[" "]=function(){};var U=R().indexOf("Gecko")!=-1&&!(R().toLowerCase().indexOf("webkit")!=-1&&R().indexOf("Edge")==-1)&&!(R().indexOf("Trident")!=-1||R().indexOf("MSIE")!=-1)&&R().indexOf("Edge")==-1;function $(s,c,u){for(let d in s)c.call(u,s[d],d,s)}function b(s,c){for(let u in s)c.call(void 0,s[u],u,s)}function p(s){let c={};for(let u in s)c[u]=s[u];return c}let g="constructor hasOwnProperty isPrototypeOf propertyIsEnumerable toLocaleString toString valueOf".split(" ");function _(s,c){let u,d;for(let T=1;T<arguments.length;T++){d=arguments[T];for(u in d)s[u]=d[u];for(let A=0;A<g.length;A++)u=g[A],Object.prototype.hasOwnProperty.call(d,u)&&(s[u]=d[u])}}function w(s){var c=1;s=s.split(":");let u=[];for(;0<c&&s.length;)u.push(s.shift()),c--;return s.length&&u.push(s.join(":")),u}function I(s){l.setTimeout(()=>{throw s},0)}function m(){var s=vt;let c=null;return s.g&&(c=s.g,s.g=s.g.next,s.g||(s.h=null),c.next=null),c}class ht{constructor(){this.h=this.g=null}add(c,u){let d=dt.get();d.set(c,u),this.h?this.h.next=d:this.g=d,this.h=d}}var dt=new P(()=>new gr,s=>s.reset());class gr{constructor(){this.next=this.g=this.h=null}set(c,u){this.h=c,this.g=u,this.next=null}reset(){this.next=this.g=this.h=null}}let Ut,ee=!1,vt=new ht,me=()=>{let s=l.Promise.resolve(void 0);Ut=()=>{s.then(ud)}};var ud=()=>{for(var s;s=m();){try{s.h.call(s.g)}catch(u){I(u)}var c=dt;c.j(s),100>c.h&&(c.h++,s.next=c.g,c.g=s)}ee=!1};function ne(){this.s=this.s,this.C=this.C}ne.prototype.s=!1,ne.prototype.ma=function(){this.s||(this.s=!0,this.N())},ne.prototype.N=function(){if(this.C)for(;this.C.length;)this.C.shift()()};function ft(s,c){this.type=s,this.g=this.target=c,this.defaultPrevented=!1}ft.prototype.h=function(){this.defaultPrevented=!0};var ld=function(){if(!l.addEventListener||!Object.defineProperty)return!1;var s=!1,c=Object.defineProperty({},"passive",{get:function(){s=!0}});try{let u=()=>{};l.addEventListener("test",u,c),l.removeEventListener("test",u,c)}catch{}return s}();function gn(s,c){if(ft.call(this,s?s.type:""),this.relatedTarget=this.g=this.target=null,this.button=this.screenY=this.screenX=this.clientY=this.clientX=0,this.key="",this.metaKey=this.shiftKey=this.altKey=this.ctrlKey=!1,this.state=null,this.pointerId=0,this.pointerType="",this.i=null,s){var u=this.type=s.type,d=s.changedTouches&&s.changedTouches.length?s.changedTouches[0]:null;if(this.target=s.target||s.srcElement,this.g=c,c=s.relatedTarget){if(U){t:{try{M(c.nodeName);var T=!0;break t}catch{}T=!1}T||(c=null)}}else u=="mouseover"?c=s.fromElement:u=="mouseout"&&(c=s.toElement);this.relatedTarget=c,d?(this.clientX=d.clientX!==void 0?d.clientX:d.pageX,this.clientY=d.clientY!==void 0?d.clientY:d.pageY,this.screenX=d.screenX||0,this.screenY=d.screenY||0):(this.clientX=s.clientX!==void 0?s.clientX:s.pageX,this.clientY=s.clientY!==void 0?s.clientY:s.pageY,this.screenX=s.screenX||0,this.screenY=s.screenY||0),this.button=s.button,this.key=s.key||"",this.ctrlKey=s.ctrlKey,this.altKey=s.altKey,this.shiftKey=s.shiftKey,this.metaKey=s.metaKey,this.pointerId=s.pointerId||0,this.pointerType=typeof s.pointerType=="string"?s.pointerType:hd[s.pointerType]||"",this.state=s.state,this.i=s,s.defaultPrevented&&gn.aa.h.call(this)}}D(gn,ft);var hd={2:"touch",3:"pen",4:"mouse"};gn.prototype.h=function(){gn.aa.h.call(this);var s=this.i;s.preventDefault?s.preventDefault():s.returnValue=!1};var yn="closure_listenable_"+(1e6*Math.random()|0),dd=0;function fd(s,c,u,d,T){this.listener=s,this.proxy=null,this.src=c,this.type=u,this.capture=!!d,this.ha=T,this.key=++dd,this.da=this.fa=!1}function yr(s){s.da=!0,s.listener=null,s.proxy=null,s.src=null,s.ha=null}function _r(s){this.src=s,this.g={},this.h=0}_r.prototype.add=function(s,c,u,d,T){var A=s.toString();s=this.g[A],s||(s=this.g[A]=[],this.h++);var C=Fi(s,c,d,T);return-1<C?(c=s[C],u||(c.fa=!1)):(c=new fd(c,this.src,A,!!d,T),c.fa=u,s.push(c)),c};function Li(s,c){var u=c.type;if(u in s.g){var d=s.g[u],T=Array.prototype.indexOf.call(d,c,void 0),A;(A=0<=T)&&Array.prototype.splice.call(d,T,1),A&&(yr(c),s.g[u].length==0&&(delete s.g[u],s.h--))}}function Fi(s,c,u,d){for(var T=0;T<s.length;++T){var A=s[T];if(!A.da&&A.listener==c&&A.capture==!!u&&A.ha==d)return T}return-1}var Mi="closure_lm_"+(1e6*Math.random()|0),Bi={};function za(s,c,u,d,T){if(d&&d.once)return Ka(s,c,u,d,T);if(Array.isArray(c)){for(var A=0;A<c.length;A++)za(s,c[A],u,d,T);return null}return u=ji(u),s&&s[yn]?s.K(c,u,f(d)?!!d.capture:!!d,T):Ga(s,c,u,!1,d,T)}function Ga(s,c,u,d,T,A){if(!c)throw Error("Invalid event type");var C=f(T)?!!T.capture:!!T,X=$i(s);if(X||(s[Mi]=X=new _r(s)),u=X.add(c,u,d,C,A),u.proxy)return u;if(d=pd(),u.proxy=d,d.src=s,d.listener=u,s.addEventListener)ld||(T=C),T===void 0&&(T=!1),s.addEventListener(c.toString(),d,T);else if(s.attachEvent)s.attachEvent(Wa(c.toString()),d);else if(s.addListener&&s.removeListener)s.addListener(d);else throw Error("addEventListener and attachEvent are unavailable.");return u}function pd(){function s(u){return c.call(s.src,s.listener,u)}let c=md;return s}function Ka(s,c,u,d,T){if(Array.isArray(c)){for(var A=0;A<c.length;A++)Ka(s,c[A],u,d,T);return null}return u=ji(u),s&&s[yn]?s.L(c,u,f(d)?!!d.capture:!!d,T):Ga(s,c,u,!0,d,T)}function Ha(s,c,u,d,T){if(Array.isArray(c))for(var A=0;A<c.length;A++)Ha(s,c[A],u,d,T);else d=f(d)?!!d.capture:!!d,u=ji(u),s&&s[yn]?(s=s.i,c=String(c).toString(),c in s.g&&(A=s.g[c],u=Fi(A,u,d,T),-1<u&&(yr(A[u]),Array.prototype.splice.call(A,u,1),A.length==0&&(delete s.g[c],s.h--)))):s&&(s=$i(s))&&(c=s.g[c.toString()],s=-1,c&&(s=Fi(c,u,d,T)),(u=-1<s?c[s]:null)&&Ui(u))}function Ui(s){if(typeof s!="number"&&s&&!s.da){var c=s.src;if(c&&c[yn])Li(c.i,s);else{var u=s.type,d=s.proxy;c.removeEventListener?c.removeEventListener(u,d,s.capture):c.detachEvent?c.detachEvent(Wa(u),d):c.addListener&&c.removeListener&&c.removeListener(d),(u=$i(c))?(Li(u,s),u.h==0&&(u.src=null,c[Mi]=null)):yr(s)}}}function Wa(s){return s in Bi?Bi[s]:Bi[s]="on"+s}function md(s,c){if(s.da)s=!0;else{c=new gn(c,this);var u=s.listener,d=s.ha||s.src;s.fa&&Ui(s),s=u.call(d,c)}return s}function $i(s){return s=s[Mi],s instanceof _r?s:null}var qi="__closure_events_fn_"+(1e9*Math.random()>>>0);function ji(s){return typeof s=="function"?s:(s[qi]||(s[qi]=function(c){return s.handleEvent(c)}),s[qi])}function pt(){ne.call(this),this.i=new _r(this),this.M=this,this.F=null}D(pt,ne),pt.prototype[yn]=!0,pt.prototype.removeEventListener=function(s,c,u,d){Ha(this,s,c,u,d)};function wt(s,c){var u,d=s.F;if(d)for(u=[];d;d=d.F)u.push(d);if(s=s.M,d=c.type||c,typeof c=="string")c=new ft(c,s);else if(c instanceof ft)c.target=c.target||s;else{var T=c;c=new ft(d,s),_(c,T)}if(T=!0,u)for(var A=u.length-1;0<=A;A--){var C=c.g=u[A];T=vr(C,d,!0,c)&&T}if(C=c.g=s,T=vr(C,d,!0,c)&&T,T=vr(C,d,!1,c)&&T,u)for(A=0;A<u.length;A++)C=c.g=u[A],T=vr(C,d,!1,c)&&T}pt.prototype.N=function(){if(pt.aa.N.call(this),this.i){var s=this.i,c;for(c in s.g){for(var u=s.g[c],d=0;d<u.length;d++)yr(u[d]);delete s.g[c],s.h--}}this.F=null},pt.prototype.K=function(s,c,u,d){return this.i.add(String(s),c,!1,u,d)},pt.prototype.L=function(s,c,u,d){return this.i.add(String(s),c,!0,u,d)};function vr(s,c,u,d){if(c=s.i.g[String(c)],!c)return!0;c=c.concat();for(var T=!0,A=0;A<c.length;++A){var C=c[A];if(C&&!C.da&&C.capture==u){var X=C.listener,lt=C.ha||C.src;C.fa&&Li(s.i,C),T=X.call(lt,d)!==!1&&T}}return T&&!d.defaultPrevented}function Qa(s,c,u){if(typeof s=="function")u&&(s=E(s,u));else if(s&&typeof s.handleEvent=="function")s=E(s.handleEvent,s);else throw Error("Invalid listener argument");return 2147483647<Number(c)?-1:l.setTimeout(s,c||0)}function Ja(s){s.g=Qa(()=>{s.g=null,s.i&&(s.i=!1,Ja(s))},s.l);let c=s.h;s.h=null,s.m.apply(null,c)}class gd extends ne{constructor(c,u){super(),this.m=c,this.l=u,this.h=null,this.i=!1,this.g=null}j(c){this.h=arguments,this.g?this.i=!0:Ja(this)}N(){super.N(),this.g&&(l.clearTimeout(this.g),this.g=null,this.i=!1,this.h=null)}}function _n(s){ne.call(this),this.h=s,this.g={}}D(_n,ne);var Xa=[];function Ya(s){$(s.g,function(c,u){this.g.hasOwnProperty(u)&&Ui(c)},s),s.g={}}_n.prototype.N=function(){_n.aa.N.call(this),Ya(this)},_n.prototype.handleEvent=function(){throw Error("EventHandler.handleEvent not implemented")};var zi=l.JSON.stringify,yd=l.JSON.parse,_d=class{stringify(s){return l.JSON.stringify(s,void 0)}parse(s){return l.JSON.parse(s,void 0)}};function Gi(){}Gi.prototype.h=null;function Za(s){return s.h||(s.h=s.i())}function tc(){}var vn={OPEN:"a",kb:"b",Ja:"c",wb:"d"};function Ki(){ft.call(this,"d")}D(Ki,ft);function Hi(){ft.call(this,"c")}D(Hi,ft);var ge={},ec=null;function wr(){return ec=ec||new pt}ge.La="serverreachability";function nc(s){ft.call(this,ge.La,s)}D(nc,ft);function wn(s){let c=wr();wt(c,new nc(c))}ge.STAT_EVENT="statevent";function rc(s,c){ft.call(this,ge.STAT_EVENT,s),this.stat=c}D(rc,ft);function bt(s){let c=wr();wt(c,new rc(c,s))}ge.Ma="timingevent";function ic(s,c){ft.call(this,ge.Ma,s),this.size=c}D(ic,ft);function bn(s,c){if(typeof s!="function")throw Error("Fn must not be null and must be a function");return l.setTimeout(function(){s()},c)}function En(){this.g=!0}En.prototype.xa=function(){this.g=!1};function vd(s,c,u,d,T,A){s.info(function(){if(s.g)if(A)for(var C="",X=A.split("&"),lt=0;lt<X.length;lt++){var Q=X[lt].split("=");if(1<Q.length){var mt=Q[0];Q=Q[1];var gt=mt.split("_");C=2<=gt.length&&gt[1]=="type"?C+(mt+"="+Q+"&"):C+(mt+"=redacted&")}}else C=null;else C=A;return"XMLHTTP REQ ("+d+") [attempt "+T+"]: "+c+"\n"+u+"\n"+C})}function wd(s,c,u,d,T,A,C){s.info(function(){return"XMLHTTP RESP ("+d+") [ attempt "+T+"]: "+c+"\n"+u+"\n"+A+" "+C})}function Pe(s,c,u,d){s.info(function(){return"XMLHTTP TEXT ("+c+"): "+Ed(s,u)+(d?" "+d:"")})}function bd(s,c){s.info(function(){return"TIMEOUT: "+c})}En.prototype.info=function(){};function Ed(s,c){if(!s.g)return c;if(!c)return null;try{var u=JSON.parse(c);if(u){for(s=0;s<u.length;s++)if(Array.isArray(u[s])){var d=u[s];if(!(2>d.length)){var T=d[1];if(Array.isArray(T)&&!(1>T.length)){var A=T[0];if(A!="noop"&&A!="stop"&&A!="close")for(var C=1;C<T.length;C++)T[C]=""}}}}return zi(u)}catch{return c}}var br={NO_ERROR:0,gb:1,tb:2,sb:3,nb:4,rb:5,ub:6,Ia:7,TIMEOUT:8,xb:9},sc={lb:"complete",Hb:"success",Ja:"error",Ia:"abort",zb:"ready",Ab:"readystatechange",TIMEOUT:"timeout",vb:"incrementaldata",yb:"progress",ob:"downloadprogress",Pb:"uploadprogress"},Wi;function Er(){}D(Er,Gi),Er.prototype.g=function(){return new XMLHttpRequest},Er.prototype.i=function(){return{}},Wi=new Er;function re(s,c,u,d){this.j=s,this.i=c,this.l=u,this.R=d||1,this.U=new _n(this),this.I=45e3,this.H=null,this.o=!1,this.m=this.A=this.v=this.L=this.F=this.S=this.B=null,this.D=[],this.g=null,this.C=0,this.s=this.u=null,this.X=-1,this.J=!1,this.O=0,this.M=null,this.W=this.K=this.T=this.P=!1,this.h=new oc}function oc(){this.i=null,this.g="",this.h=!1}var ac={},Qi={};function Ji(s,c,u){s.L=1,s.v=xr($t(c)),s.m=u,s.P=!0,cc(s,null)}function cc(s,c){s.F=Date.now(),Ir(s),s.A=$t(s.v);var u=s.A,d=s.R;Array.isArray(d)||(d=[String(d)]),Ec(u.i,"t",d),s.C=0,u=s.j.J,s.h=new oc,s.g=Uc(s.j,u?c:null,!s.m),0<s.O&&(s.M=new gd(E(s.Y,s,s.g),s.O)),c=s.U,u=s.g,d=s.ca;var T="readystatechange";Array.isArray(T)||(T&&(Xa[0]=T.toString()),T=Xa);for(var A=0;A<T.length;A++){var C=za(u,T[A],d||c.handleEvent,!1,c.h||c);if(!C)break;c.g[C.key]=C}c=s.H?p(s.H):{},s.m?(s.u||(s.u="POST"),c["Content-Type"]="application/x-www-form-urlencoded",s.g.ea(s.A,s.u,s.m,c)):(s.u="GET",s.g.ea(s.A,s.u,null,c)),wn(),vd(s.i,s.u,s.A,s.l,s.R,s.m)}re.prototype.ca=function(s){s=s.target;let c=this.M;c&&qt(s)==3?c.j():this.Y(s)},re.prototype.Y=function(s){try{if(s==this.g)t:{let gt=qt(this.g);var c=this.g.Ba();let Ve=this.g.Z();if(!(3>gt)&&(gt!=3||this.g&&(this.h.h||this.g.oa()||Pc(this.g)))){this.J||gt!=4||c==7||(c==8||0>=Ve?wn(3):wn(2)),Xi(this);var u=this.g.Z();this.X=u;e:if(uc(this)){var d=Pc(this.g);s="";var T=d.length,A=qt(this.g)==4;if(!this.h.i){if(typeof TextDecoder=="undefined"){ye(this),In(this);var C="";break e}this.h.i=new l.TextDecoder}for(c=0;c<T;c++)this.h.h=!0,s+=this.h.i.decode(d[c],{stream:!(A&&c==T-1)});d.length=0,this.h.g+=s,this.C=0,C=this.h.g}else C=this.g.oa();if(this.o=u==200,wd(this.i,this.u,this.A,this.l,this.R,gt,u),this.o){if(this.T&&!this.K){e:{if(this.g){var X,lt=this.g;if((X=lt.g?lt.g.getResponseHeader("X-HTTP-Initial-Response"):null)&&!O(X)){var Q=X;break e}}Q=null}if(u=Q)Pe(this.i,this.l,u,"Initial handshake response via X-HTTP-Initial-Response"),this.K=!0,Yi(this,u);else{this.o=!1,this.s=3,bt(12),ye(this),In(this);break t}}if(this.P){u=!0;let Rt;for(;!this.J&&this.C<C.length;)if(Rt=Id(this,C),Rt==Qi){gt==4&&(this.s=4,bt(14),u=!1),Pe(this.i,this.l,null,"[Incomplete Response]");break}else if(Rt==ac){this.s=4,bt(15),Pe(this.i,this.l,C,"[Invalid Chunk]"),u=!1;break}else Pe(this.i,this.l,Rt,null),Yi(this,Rt);if(uc(this)&&this.C!=0&&(this.h.g=this.h.g.slice(this.C),this.C=0),gt!=4||C.length!=0||this.h.h||(this.s=1,bt(16),u=!1),this.o=this.o&&u,!u)Pe(this.i,this.l,C,"[Invalid Chunked Response]"),ye(this),In(this);else if(0<C.length&&!this.W){this.W=!0;var mt=this.j;mt.g==this&&mt.ba&&!mt.M&&(mt.j.info("Great, no buffering proxy detected. Bytes received: "+C.length),is(mt),mt.M=!0,bt(11))}}else Pe(this.i,this.l,C,null),Yi(this,C);gt==4&&ye(this),this.o&&!this.J&&(gt==4?Lc(this.j,this):(this.o=!1,Ir(this)))}else Ud(this.g),u==400&&0<C.indexOf("Unknown SID")?(this.s=3,bt(12)):(this.s=0,bt(13)),ye(this),In(this)}}}catch{}finally{}};function uc(s){return s.g?s.u=="GET"&&s.L!=2&&s.j.Ca:!1}function Id(s,c){var u=s.C,d=c.indexOf("\n",u);return d==-1?Qi:(u=Number(c.substring(u,d)),isNaN(u)?ac:(d+=1,d+u>c.length?Qi:(c=c.slice(d,d+u),s.C=d+u,c)))}re.prototype.cancel=function(){this.J=!0,ye(this)};function Ir(s){s.S=Date.now()+s.I,lc(s,s.I)}function lc(s,c){if(s.B!=null)throw Error("WatchDog timer not null");s.B=bn(E(s.ba,s),c)}function Xi(s){s.B&&(l.clearTimeout(s.B),s.B=null)}re.prototype.ba=function(){this.B=null;let s=Date.now();0<=s-this.S?(bd(this.i,this.A),this.L!=2&&(wn(),bt(17)),ye(this),this.s=2,In(this)):lc(this,this.S-s)};function In(s){s.j.G==0||s.J||Lc(s.j,s)}function ye(s){Xi(s);var c=s.M;c&&typeof c.ma=="function"&&c.ma(),s.M=null,Ya(s.U),s.g&&(c=s.g,s.g=null,c.abort(),c.ma())}function Yi(s,c){try{var u=s.j;if(u.G!=0&&(u.g==s||Zi(u.h,s))){if(!s.K&&Zi(u.h,s)&&u.G==3){try{var d=u.Da.g.parse(c)}catch{d=null}if(Array.isArray(d)&&d.length==3){var T=d;if(T[0]==0){t:if(!u.u){if(u.g)if(u.g.F+3e3<s.F)Cr(u),Pr(u);else break t;rs(u),bt(18)}}else u.za=T[1],0<u.za-u.T&&37500>T[2]&&u.F&&u.v==0&&!u.C&&(u.C=bn(E(u.Za,u),6e3));if(1>=fc(u.h)&&u.ca){try{u.ca()}catch{}u.ca=void 0}}else ve(u,11)}else if((s.K||u.g==s)&&Cr(u),!O(c))for(T=u.Da.g.parse(c),c=0;c<T.length;c++){let Q=T[c];if(u.T=Q[0],Q=Q[1],u.G==2)if(Q[0]=="c"){u.K=Q[1],u.ia=Q[2];let mt=Q[3];mt!=null&&(u.la=mt,u.j.info("VER="+u.la));let gt=Q[4];gt!=null&&(u.Aa=gt,u.j.info("SVER="+u.Aa));let Ve=Q[5];Ve!=null&&typeof Ve=="number"&&0<Ve&&(d=1.5*Ve,u.L=d,u.j.info("backChannelRequestTimeoutMs_="+d)),d=u;let Rt=s.g;if(Rt){let Dr=Rt.g?Rt.g.getResponseHeader("X-Client-Wire-Protocol"):null;if(Dr){var A=d.h;A.g||Dr.indexOf("spdy")==-1&&Dr.indexOf("quic")==-1&&Dr.indexOf("h2")==-1||(A.j=A.l,A.g=new Set,A.h&&(ts(A,A.h),A.h=null))}if(d.D){let ss=Rt.g?Rt.g.getResponseHeader("X-HTTP-Session-Id"):null;ss&&(d.ya=ss,Y(d.I,d.D,ss))}}u.G=3,u.l&&u.l.ua(),u.ba&&(u.R=Date.now()-s.F,u.j.info("Handshake RTT: "+u.R+"ms")),d=u;var C=s;if(d.qa=Bc(d,d.J?d.ia:null,d.W),C.K){pc(d.h,C);var X=C,lt=d.L;lt&&(X.I=lt),X.B&&(Xi(X),Ir(X)),d.g=C}else Nc(d);0<u.i.length&&Rr(u)}else Q[0]!="stop"&&Q[0]!="close"||ve(u,7);else u.G==3&&(Q[0]=="stop"||Q[0]=="close"?Q[0]=="stop"?ve(u,7):ns(u):Q[0]!="noop"&&u.l&&u.l.ta(Q),u.v=0)}}wn(4)}catch{}}var Td=class{constructor(s,c){this.g=s,this.map=c}};function hc(s){this.l=s||10,l.PerformanceNavigationTiming?(s=l.performance.getEntriesByType("navigation"),s=0<s.length&&(s[0].nextHopProtocol=="hq"||s[0].nextHopProtocol=="h2")):s=!!(l.chrome&&l.chrome.loadTimes&&l.chrome.loadTimes()&&l.chrome.loadTimes().wasFetchedViaSpdy),this.j=s?this.l:1,this.g=null,1<this.j&&(this.g=new Set),this.h=null,this.i=[]}function dc(s){return s.h?!0:s.g?s.g.size>=s.j:!1}function fc(s){return s.h?1:s.g?s.g.size:0}function Zi(s,c){return s.h?s.h==c:s.g?s.g.has(c):!1}function ts(s,c){s.g?s.g.add(c):s.h=c}function pc(s,c){s.h&&s.h==c?s.h=null:s.g&&s.g.has(c)&&s.g.delete(c)}hc.prototype.cancel=function(){if(this.i=mc(this),this.h)this.h.cancel(),this.h=null;else if(this.g&&this.g.size!==0){for(let s of this.g.values())s.cancel();this.g.clear()}};function mc(s){if(s.h!=null)return s.i.concat(s.h.D);if(s.g!=null&&s.g.size!==0){let c=s.i;for(let u of s.g.values())c=c.concat(u.D);return c}return N(s.i)}function Ad(s){if(s.V&&typeof s.V=="function")return s.V();if(typeof Map!="undefined"&&s instanceof Map||typeof Set!="undefined"&&s instanceof Set)return Array.from(s.values());if(typeof s=="string")return s.split("");if(h(s)){for(var c=[],u=s.length,d=0;d<u;d++)c.push(s[d]);return c}c=[],u=0;for(d in s)c[u++]=s[d];return c}function xd(s){if(s.na&&typeof s.na=="function")return s.na();if(!s.V||typeof s.V!="function"){if(typeof Map!="undefined"&&s instanceof Map)return Array.from(s.keys());if(!(typeof Set!="undefined"&&s instanceof Set)){if(h(s)||typeof s=="string"){var c=[];s=s.length;for(var u=0;u<s;u++)c.push(u);return c}c=[],u=0;for(let d in s)c[u++]=d;return c}}}function gc(s,c){if(s.forEach&&typeof s.forEach=="function")s.forEach(c,void 0);else if(h(s)||typeof s=="string")Array.prototype.forEach.call(s,c,void 0);else for(var u=xd(s),d=Ad(s),T=d.length,A=0;A<T;A++)c.call(void 0,d[A],u&&u[A],s)}var yc=RegExp("^(?:([^:/?#.]+):)?(?://(?:([^\\\\/?#]*)@)?([^\\\\/?#]*?)(?::([0-9]+))?(?=[\\\\/?#]|$))?([^?#]+)?(?:\\?([^#]*))?(?:#([\\s\\S]*))?$");function Sd(s,c){if(s){s=s.split("&");for(var u=0;u<s.length;u++){var d=s[u].indexOf("="),T=null;if(0<=d){var A=s[u].substring(0,d);T=s[u].substring(d+1)}else A=s[u];c(A,T?decodeURIComponent(T.replace(/\+/g," ")):"")}}}function _e(s){if(this.g=this.o=this.j="",this.s=null,this.m=this.l="",this.h=!1,s instanceof _e){this.h=s.h,Tr(this,s.j),this.o=s.o,this.g=s.g,Ar(this,s.s),this.l=s.l;var c=s.i,u=new xn;u.i=c.i,c.g&&(u.g=new Map(c.g),u.h=c.h),_c(this,u),this.m=s.m}else s&&(c=String(s).match(yc))?(this.h=!1,Tr(this,c[1]||"",!0),this.o=Tn(c[2]||""),this.g=Tn(c[3]||"",!0),Ar(this,c[4]),this.l=Tn(c[5]||"",!0),_c(this,c[6]||"",!0),this.m=Tn(c[7]||"")):(this.h=!1,this.i=new xn(null,this.h))}_e.prototype.toString=function(){var s=[],c=this.j;c&&s.push(An(c,vc,!0),":");var u=this.g;return(u||c=="file")&&(s.push("//"),(c=this.o)&&s.push(An(c,vc,!0),"@"),s.push(encodeURIComponent(String(u)).replace(/%25([0-9a-fA-F]{2})/g,"%$1")),u=this.s,u!=null&&s.push(":",String(u))),(u=this.l)&&(this.g&&u.charAt(0)!="/"&&s.push("/"),s.push(An(u,u.charAt(0)=="/"?Rd:Pd,!0))),(u=this.i.toString())&&s.push("?",u),(u=this.m)&&s.push("#",An(u,Vd)),s.join("")};function $t(s){return new _e(s)}function Tr(s,c,u){s.j=u?Tn(c,!0):c,s.j&&(s.j=s.j.replace(/:$/,""))}function Ar(s,c){if(c){if(c=Number(c),isNaN(c)||0>c)throw Error("Bad port number "+c);s.s=c}else s.s=null}function _c(s,c,u){c instanceof xn?(s.i=c,Dd(s.i,s.h)):(u||(c=An(c,Cd)),s.i=new xn(c,s.h))}function Y(s,c,u){s.i.set(c,u)}function xr(s){return Y(s,"zx",Math.floor(2147483648*Math.random()).toString(36)+Math.abs(Math.floor(2147483648*Math.random())^Date.now()).toString(36)),s}function Tn(s,c){return s?c?decodeURI(s.replace(/%25/g,"%2525")):decodeURIComponent(s):""}function An(s,c,u){return typeof s=="string"?(s=encodeURI(s).replace(c,kd),u&&(s=s.replace(/%25([0-9a-fA-F]{2})/g,"%$1")),s):null}function kd(s){return s=s.charCodeAt(0),"%"+(s>>4&15).toString(16)+(s&15).toString(16)}var vc=/[#\/\?@]/g,Pd=/[#\?:]/g,Rd=/[#\?]/g,Cd=/[#\?@]/g,Vd=/#/g;function xn(s,c){this.h=this.g=null,this.i=s||null,this.j=!!c}function ie(s){s.g||(s.g=new Map,s.h=0,s.i&&Sd(s.i,function(c,u){s.add(decodeURIComponent(c.replace(/\+/g," ")),u)}))}n=xn.prototype,n.add=function(s,c){ie(this),this.i=null,s=Re(this,s);var u=this.g.get(s);return u||this.g.set(s,u=[]),u.push(c),this.h+=1,this};function wc(s,c){ie(s),c=Re(s,c),s.g.has(c)&&(s.i=null,s.h-=s.g.get(c).length,s.g.delete(c))}function bc(s,c){return ie(s),c=Re(s,c),s.g.has(c)}n.forEach=function(s,c){ie(this),this.g.forEach(function(u,d){u.forEach(function(T){s.call(c,T,d,this)},this)},this)},n.na=function(){ie(this);let s=Array.from(this.g.values()),c=Array.from(this.g.keys()),u=[];for(let d=0;d<c.length;d++){let T=s[d];for(let A=0;A<T.length;A++)u.push(c[d])}return u},n.V=function(s){ie(this);let c=[];if(typeof s=="string")bc(this,s)&&(c=c.concat(this.g.get(Re(this,s))));else{s=Array.from(this.g.values());for(let u=0;u<s.length;u++)c=c.concat(s[u])}return c},n.set=function(s,c){return ie(this),this.i=null,s=Re(this,s),bc(this,s)&&(this.h-=this.g.get(s).length),this.g.set(s,[c]),this.h+=1,this},n.get=function(s,c){return s?(s=this.V(s),0<s.length?String(s[0]):c):c};function Ec(s,c,u){wc(s,c),0<u.length&&(s.i=null,s.g.set(Re(s,c),N(u)),s.h+=u.length)}n.toString=function(){if(this.i)return this.i;if(!this.g)return"";let s=[],c=Array.from(this.g.keys());for(var u=0;u<c.length;u++){var d=c[u];let A=encodeURIComponent(String(d)),C=this.V(d);for(d=0;d<C.length;d++){var T=A;C[d]!==""&&(T+="="+encodeURIComponent(String(C[d]))),s.push(T)}}return this.i=s.join("&")};function Re(s,c){return c=String(c),s.j&&(c=c.toLowerCase()),c}function Dd(s,c){c&&!s.j&&(ie(s),s.i=null,s.g.forEach(function(u,d){var T=d.toLowerCase();d!=T&&(wc(this,d),Ec(this,T,u))},s)),s.j=c}function Nd(s,c){let u=new En;if(l.Image){let d=new Image;d.onload=x(se,u,"TestLoadImage: loaded",!0,c,d),d.onerror=x(se,u,"TestLoadImage: error",!1,c,d),d.onabort=x(se,u,"TestLoadImage: abort",!1,c,d),d.ontimeout=x(se,u,"TestLoadImage: timeout",!1,c,d),l.setTimeout(function(){d.ontimeout&&d.ontimeout()},1e4),d.src=s}else c(!1)}function Od(s,c){let u=new En,d=new AbortController,T=setTimeout(()=>{d.abort(),se(u,"TestPingServer: timeout",!1,c)},1e4);fetch(s,{signal:d.signal}).then(A=>{clearTimeout(T),A.ok?se(u,"TestPingServer: ok",!0,c):se(u,"TestPingServer: server error",!1,c)}).catch(()=>{clearTimeout(T),se(u,"TestPingServer: error",!1,c)})}function se(s,c,u,d,T){try{T&&(T.onload=null,T.onerror=null,T.onabort=null,T.ontimeout=null),d(u)}catch{}}function Ld(){this.g=new _d}function Fd(s,c,u){let d=u||"";try{gc(s,function(T,A){let C=T;f(T)&&(C=zi(T)),c.push(d+A+"="+encodeURIComponent(C))})}catch(T){throw c.push(d+"type="+encodeURIComponent("_badmap")),T}}function Sn(s){this.l=s.Ub||null,this.j=s.eb||!1}D(Sn,Gi),Sn.prototype.g=function(){return new Sr(this.l,this.j)},Sn.prototype.i=function(s){return function(){return s}}({});function Sr(s,c){pt.call(this),this.D=s,this.o=c,this.m=void 0,this.status=this.readyState=0,this.responseType=this.responseText=this.response=this.statusText="",this.onreadystatechange=null,this.u=new Headers,this.h=null,this.B="GET",this.A="",this.g=!1,this.v=this.j=this.l=null}D(Sr,pt),n=Sr.prototype,n.open=function(s,c){if(this.readyState!=0)throw this.abort(),Error("Error reopening a connection");this.B=s,this.A=c,this.readyState=1,Pn(this)},n.send=function(s){if(this.readyState!=1)throw this.abort(),Error("need to call open() first. ");this.g=!0;let c={headers:this.u,method:this.B,credentials:this.m,cache:void 0};s&&(c.body=s),(this.D||l).fetch(new Request(this.A,c)).then(this.Sa.bind(this),this.ga.bind(this))},n.abort=function(){this.response=this.responseText="",this.u=new Headers,this.status=0,this.j&&this.j.cancel("Request was aborted.").catch(()=>{}),1<=this.readyState&&this.g&&this.readyState!=4&&(this.g=!1,kn(this)),this.readyState=0},n.Sa=function(s){if(this.g&&(this.l=s,this.h||(this.status=this.l.status,this.statusText=this.l.statusText,this.h=s.headers,this.readyState=2,Pn(this)),this.g&&(this.readyState=3,Pn(this),this.g)))if(this.responseType==="arraybuffer")s.arrayBuffer().then(this.Qa.bind(this),this.ga.bind(this));else if(typeof l.ReadableStream!="undefined"&&"body"in s){if(this.j=s.body.getReader(),this.o){if(this.responseType)throw Error('responseType must be empty for "streamBinaryChunks" mode responses.');this.response=[]}else this.response=this.responseText="",this.v=new TextDecoder;Ic(this)}else s.text().then(this.Ra.bind(this),this.ga.bind(this))};function Ic(s){s.j.read().then(s.Pa.bind(s)).catch(s.ga.bind(s))}n.Pa=function(s){if(this.g){if(this.o&&s.value)this.response.push(s.value);else if(!this.o){var c=s.value?s.value:new Uint8Array(0);(c=this.v.decode(c,{stream:!s.done}))&&(this.response=this.responseText+=c)}s.done?kn(this):Pn(this),this.readyState==3&&Ic(this)}},n.Ra=function(s){this.g&&(this.response=this.responseText=s,kn(this))},n.Qa=function(s){this.g&&(this.response=s,kn(this))},n.ga=function(){this.g&&kn(this)};function kn(s){s.readyState=4,s.l=null,s.j=null,s.v=null,Pn(s)}n.setRequestHeader=function(s,c){this.u.append(s,c)},n.getResponseHeader=function(s){return this.h&&this.h.get(s.toLowerCase())||""},n.getAllResponseHeaders=function(){if(!this.h)return"";let s=[],c=this.h.entries();for(var u=c.next();!u.done;)u=u.value,s.push(u[0]+": "+u[1]),u=c.next();return s.join("\r\n")};function Pn(s){s.onreadystatechange&&s.onreadystatechange.call(s)}Object.defineProperty(Sr.prototype,"withCredentials",{get:function(){return this.m==="include"},set:function(s){this.m=s?"include":"same-origin"}});function Tc(s){let c="";return $(s,function(u,d){c+=d,c+=":",c+=u,c+="\r\n"}),c}function es(s,c,u){t:{for(d in u){var d=!1;break t}d=!0}d||(u=Tc(u),typeof s=="string"?u!=null&&encodeURIComponent(String(u)):Y(s,c,u))}function et(s){pt.call(this),this.headers=new Map,this.o=s||null,this.h=!1,this.v=this.g=null,this.D="",this.m=0,this.l="",this.j=this.B=this.u=this.A=!1,this.I=null,this.H="",this.J=!1}D(et,pt);var Md=/^https?$/i,Bd=["POST","PUT"];n=et.prototype,n.Ha=function(s){this.J=s},n.ea=function(s,c,u,d){if(this.g)throw Error("[goog.net.XhrIo] Object is active with another request="+this.D+"; newUri="+s);c=c?c.toUpperCase():"GET",this.D=s,this.l="",this.m=0,this.A=!1,this.h=!0,this.g=this.o?this.o.g():Wi.g(),this.v=this.o?Za(this.o):Za(Wi),this.g.onreadystatechange=E(this.Ea,this);try{this.B=!0,this.g.open(c,String(s),!0),this.B=!1}catch(A){Ac(this,A);return}if(s=u||"",u=new Map(this.headers),d)if(Object.getPrototypeOf(d)===Object.prototype)for(var T in d)u.set(T,d[T]);else if(typeof d.keys=="function"&&typeof d.get=="function")for(let A of d.keys())u.set(A,d.get(A));else throw Error("Unknown input type for opt_headers: "+String(d));d=Array.from(u.keys()).find(A=>A.toLowerCase()=="content-type"),T=l.FormData&&s instanceof l.FormData,!(0<=Array.prototype.indexOf.call(Bd,c,void 0))||d||T||u.set("Content-Type","application/x-www-form-urlencoded;charset=utf-8");for(let[A,C]of u)this.g.setRequestHeader(A,C);this.H&&(this.g.responseType=this.H),"withCredentials"in this.g&&this.g.withCredentials!==this.J&&(this.g.withCredentials=this.J);try{kc(this),this.u=!0,this.g.send(s),this.u=!1}catch(A){Ac(this,A)}};function Ac(s,c){s.h=!1,s.g&&(s.j=!0,s.g.abort(),s.j=!1),s.l=c,s.m=5,xc(s),kr(s)}function xc(s){s.A||(s.A=!0,wt(s,"complete"),wt(s,"error"))}n.abort=function(s){this.g&&this.h&&(this.h=!1,this.j=!0,this.g.abort(),this.j=!1,this.m=s||7,wt(this,"complete"),wt(this,"abort"),kr(this))},n.N=function(){this.g&&(this.h&&(this.h=!1,this.j=!0,this.g.abort(),this.j=!1),kr(this,!0)),et.aa.N.call(this)},n.Ea=function(){this.s||(this.B||this.u||this.j?Sc(this):this.bb())},n.bb=function(){Sc(this)};function Sc(s){if(s.h&&typeof a!="undefined"&&(!s.v[1]||qt(s)!=4||s.Z()!=2)){if(s.u&&qt(s)==4)Qa(s.Ea,0,s);else if(wt(s,"readystatechange"),qt(s)==4){s.h=!1;try{let C=s.Z();t:switch(C){case 200:case 201:case 202:case 204:case 206:case 304:case 1223:var c=!0;break t;default:c=!1}var u;if(!(u=c)){var d;if(d=C===0){var T=String(s.D).match(yc)[1]||null;!T&&l.self&&l.self.location&&(T=l.self.location.protocol.slice(0,-1)),d=!Md.test(T?T.toLowerCase():"")}u=d}if(u)wt(s,"complete"),wt(s,"success");else{s.m=6;try{var A=2<qt(s)?s.g.statusText:""}catch{A=""}s.l=A+" ["+s.Z()+"]",xc(s)}}finally{kr(s)}}}}function kr(s,c){if(s.g){kc(s);let u=s.g,d=s.v[0]?()=>{}:null;s.g=null,s.v=null,c||wt(s,"ready");try{u.onreadystatechange=d}catch{}}}function kc(s){s.I&&(l.clearTimeout(s.I),s.I=null)}n.isActive=function(){return!!this.g};function qt(s){return s.g?s.g.readyState:0}n.Z=function(){try{return 2<qt(this)?this.g.status:-1}catch{return-1}},n.oa=function(){try{return this.g?this.g.responseText:""}catch{return""}},n.Oa=function(s){if(this.g){var c=this.g.responseText;return s&&c.indexOf(s)==0&&(c=c.substring(s.length)),yd(c)}};function Pc(s){try{if(!s.g)return null;if("response"in s.g)return s.g.response;switch(s.H){case"":case"text":return s.g.responseText;case"arraybuffer":if("mozResponseArrayBuffer"in s.g)return s.g.mozResponseArrayBuffer}return null}catch{return null}}function Ud(s){let c={};s=(s.g&&2<=qt(s)&&s.g.getAllResponseHeaders()||"").split("\r\n");for(let d=0;d<s.length;d++){if(O(s[d]))continue;var u=w(s[d]);let T=u[0];if(u=u[1],typeof u!="string")continue;u=u.trim();let A=c[T]||[];c[T]=A,A.push(u)}b(c,function(d){return d.join(", ")})}n.Ba=function(){return this.m},n.Ka=function(){return typeof this.l=="string"?this.l:String(this.l)};function Rn(s,c,u){return u&&u.internalChannelParams&&u.internalChannelParams[s]||c}function Rc(s){this.Aa=0,this.i=[],this.j=new En,this.ia=this.qa=this.I=this.W=this.g=this.ya=this.D=this.H=this.m=this.S=this.o=null,this.Ya=this.U=0,this.Va=Rn("failFast",!1,s),this.F=this.C=this.u=this.s=this.l=null,this.X=!0,this.za=this.T=-1,this.Y=this.v=this.B=0,this.Ta=Rn("baseRetryDelayMs",5e3,s),this.cb=Rn("retryDelaySeedMs",1e4,s),this.Wa=Rn("forwardChannelMaxRetries",2,s),this.wa=Rn("forwardChannelRequestTimeoutMs",2e4,s),this.pa=s&&s.xmlHttpFactory||void 0,this.Xa=s&&s.Tb||void 0,this.Ca=s&&s.useFetchStreams||!1,this.L=void 0,this.J=s&&s.supportsCrossDomainXhr||!1,this.K="",this.h=new hc(s&&s.concurrentRequestLimit),this.Da=new Ld,this.P=s&&s.fastHandshake||!1,this.O=s&&s.encodeInitMessageHeaders||!1,this.P&&this.O&&(this.O=!1),this.Ua=s&&s.Rb||!1,s&&s.xa&&this.j.xa(),s&&s.forceLongPolling&&(this.X=!1),this.ba=!this.P&&this.X&&s&&s.detectBufferingProxy||!1,this.ja=void 0,s&&s.longPollingTimeout&&0<s.longPollingTimeout&&(this.ja=s.longPollingTimeout),this.ca=void 0,this.R=0,this.M=!1,this.ka=this.A=null}n=Rc.prototype,n.la=8,n.G=1,n.connect=function(s,c,u,d){bt(0),this.W=s,this.H=c||{},u&&d!==void 0&&(this.H.OSID=u,this.H.OAID=d),this.F=this.X,this.I=Bc(this,null,this.W),Rr(this)};function ns(s){if(Cc(s),s.G==3){var c=s.U++,u=$t(s.I);if(Y(u,"SID",s.K),Y(u,"RID",c),Y(u,"TYPE","terminate"),Cn(s,u),c=new re(s,s.j,c),c.L=2,c.v=xr($t(u)),u=!1,l.navigator&&l.navigator.sendBeacon)try{u=l.navigator.sendBeacon(c.v.toString(),"")}catch{}!u&&l.Image&&(new Image().src=c.v,u=!0),u||(c.g=Uc(c.j,null),c.g.ea(c.v)),c.F=Date.now(),Ir(c)}Mc(s)}function Pr(s){s.g&&(is(s),s.g.cancel(),s.g=null)}function Cc(s){Pr(s),s.u&&(l.clearTimeout(s.u),s.u=null),Cr(s),s.h.cancel(),s.s&&(typeof s.s=="number"&&l.clearTimeout(s.s),s.s=null)}function Rr(s){if(!dc(s.h)&&!s.s){s.s=!0;var c=s.Ga;Ut||me(),ee||(Ut(),ee=!0),vt.add(c,s),s.B=0}}function $d(s,c){return fc(s.h)>=s.h.j-(s.s?1:0)?!1:s.s?(s.i=c.D.concat(s.i),!0):s.G==1||s.G==2||s.B>=(s.Va?0:s.Wa)?!1:(s.s=bn(E(s.Ga,s,c),Fc(s,s.B)),s.B++,!0)}n.Ga=function(s){if(this.s)if(this.s=null,this.G==1){if(!s){this.U=Math.floor(1e5*Math.random()),s=this.U++;let T=new re(this,this.j,s),A=this.o;if(this.S&&(A?(A=p(A),_(A,this.S)):A=this.S),this.m!==null||this.O||(T.H=A,A=null),this.P)t:{for(var c=0,u=0;u<this.i.length;u++){e:{var d=this.i[u];if("__data__"in d.map&&(d=d.map.__data__,typeof d=="string")){d=d.length;break e}d=void 0}if(d===void 0)break;if(c+=d,4096<c){c=u;break t}if(c===4096||u===this.i.length-1){c=u+1;break t}}c=1e3}else c=1e3;c=Dc(this,T,c),u=$t(this.I),Y(u,"RID",s),Y(u,"CVER",22),this.D&&Y(u,"X-HTTP-Session-Id",this.D),Cn(this,u),A&&(this.O?c="headers="+encodeURIComponent(String(Tc(A)))+"&"+c:this.m&&es(u,this.m,A)),ts(this.h,T),this.Ua&&Y(u,"TYPE","init"),this.P?(Y(u,"$req",c),Y(u,"SID","null"),T.T=!0,Ji(T,u,null)):Ji(T,u,c),this.G=2}}else this.G==3&&(s?Vc(this,s):this.i.length==0||dc(this.h)||Vc(this))};function Vc(s,c){var u;c?u=c.l:u=s.U++;let d=$t(s.I);Y(d,"SID",s.K),Y(d,"RID",u),Y(d,"AID",s.T),Cn(s,d),s.m&&s.o&&es(d,s.m,s.o),u=new re(s,s.j,u,s.B+1),s.m===null&&(u.H=s.o),c&&(s.i=c.D.concat(s.i)),c=Dc(s,u,1e3),u.I=Math.round(.5*s.wa)+Math.round(.5*s.wa*Math.random()),ts(s.h,u),Ji(u,d,c)}function Cn(s,c){s.H&&$(s.H,function(u,d){Y(c,d,u)}),s.l&&gc({},function(u,d){Y(c,d,u)})}function Dc(s,c,u){u=Math.min(s.i.length,u);var d=s.l?E(s.l.Na,s.l,s):null;t:{var T=s.i;let A=-1;for(;;){let C=["count="+u];A==-1?0<u?(A=T[0].g,C.push("ofs="+A)):A=0:C.push("ofs="+A);let X=!0;for(let lt=0;lt<u;lt++){let Q=T[lt].g,mt=T[lt].map;if(Q-=A,0>Q)A=Math.max(0,T[lt].g-100),X=!1;else try{Fd(mt,C,"req"+Q+"_")}catch{d&&d(mt)}}if(X){d=C.join("&");break t}}}return s=s.i.splice(0,u),c.D=s,d}function Nc(s){if(!s.g&&!s.u){s.Y=1;var c=s.Fa;Ut||me(),ee||(Ut(),ee=!0),vt.add(c,s),s.v=0}}function rs(s){return s.g||s.u||3<=s.v?!1:(s.Y++,s.u=bn(E(s.Fa,s),Fc(s,s.v)),s.v++,!0)}n.Fa=function(){if(this.u=null,Oc(this),this.ba&&!(this.M||this.g==null||0>=this.R)){var s=2*this.R;this.j.info("BP detection timer enabled: "+s),this.A=bn(E(this.ab,this),s)}},n.ab=function(){this.A&&(this.A=null,this.j.info("BP detection timeout reached."),this.j.info("Buffering proxy detected and switch to long-polling!"),this.F=!1,this.M=!0,bt(10),Pr(this),Oc(this))};function is(s){s.A!=null&&(l.clearTimeout(s.A),s.A=null)}function Oc(s){s.g=new re(s,s.j,"rpc",s.Y),s.m===null&&(s.g.H=s.o),s.g.O=0;var c=$t(s.qa);Y(c,"RID","rpc"),Y(c,"SID",s.K),Y(c,"AID",s.T),Y(c,"CI",s.F?"0":"1"),!s.F&&s.ja&&Y(c,"TO",s.ja),Y(c,"TYPE","xmlhttp"),Cn(s,c),s.m&&s.o&&es(c,s.m,s.o),s.L&&(s.g.I=s.L);var u=s.g;s=s.ia,u.L=1,u.v=xr($t(c)),u.m=null,u.P=!0,cc(u,s)}n.Za=function(){this.C!=null&&(this.C=null,Pr(this),rs(this),bt(19))};function Cr(s){s.C!=null&&(l.clearTimeout(s.C),s.C=null)}function Lc(s,c){var u=null;if(s.g==c){Cr(s),is(s),s.g=null;var d=2}else if(Zi(s.h,c))u=c.D,pc(s.h,c),d=1;else return;if(s.G!=0){if(c.o)if(d==1){u=c.m?c.m.length:0,c=Date.now()-c.F;var T=s.B;d=wr(),wt(d,new ic(d,u)),Rr(s)}else Nc(s);else if(T=c.s,T==3||T==0&&0<c.X||!(d==1&&$d(s,c)||d==2&&rs(s)))switch(u&&0<u.length&&(c=s.h,c.i=c.i.concat(u)),T){case 1:ve(s,5);break;case 4:ve(s,10);break;case 3:ve(s,6);break;default:ve(s,2)}}}function Fc(s,c){let u=s.Ta+Math.floor(Math.random()*s.cb);return s.isActive()||(u*=2),u*c}function ve(s,c){if(s.j.info("Error code "+c),c==2){var u=E(s.fb,s),d=s.Xa;let T=!d;d=new _e(d||"//www.google.com/images/cleardot.gif"),l.location&&l.location.protocol=="http"||Tr(d,"https"),xr(d),T?Nd(d.toString(),u):Od(d.toString(),u)}else bt(2);s.G=0,s.l&&s.l.sa(c),Mc(s),Cc(s)}n.fb=function(s){s?(this.j.info("Successfully pinged google.com"),bt(2)):(this.j.info("Failed to ping google.com"),bt(1))};function Mc(s){if(s.G=0,s.ka=[],s.l){let c=mc(s.h);(c.length!=0||s.i.length!=0)&&(k(s.ka,c),k(s.ka,s.i),s.h.i.length=0,N(s.i),s.i.length=0),s.l.ra()}}function Bc(s,c,u){var d=u instanceof _e?$t(u):new _e(u);if(d.g!="")c&&(d.g=c+"."+d.g),Ar(d,d.s);else{var T=l.location;d=T.protocol,c=c?c+"."+T.hostname:T.hostname,T=+T.port;var A=new _e(null);d&&Tr(A,d),c&&(A.g=c),T&&Ar(A,T),u&&(A.l=u),d=A}return u=s.D,c=s.ya,u&&c&&Y(d,u,c),Y(d,"VER",s.la),Cn(s,d),d}function Uc(s,c,u){if(c&&!s.J)throw Error("Can't create secondary domain capable XhrIo object.");return c=s.Ca&&!s.pa?new et(new Sn({eb:u})):new et(s.pa),c.Ha(s.J),c}n.isActive=function(){return!!this.l&&this.l.isActive(this)};function $c(){}n=$c.prototype,n.ua=function(){},n.ta=function(){},n.sa=function(){},n.ra=function(){},n.isActive=function(){return!0},n.Na=function(){};function Vr(){}Vr.prototype.g=function(s,c){return new It(s,c)};function It(s,c){pt.call(this),this.g=new Rc(c),this.l=s,this.h=c&&c.messageUrlParams||null,s=c&&c.messageHeaders||null,c&&c.clientProtocolHeaderRequired&&(s?s["X-Client-Protocol"]="webchannel":s={"X-Client-Protocol":"webchannel"}),this.g.o=s,s=c&&c.initMessageHeaders||null,c&&c.messageContentType&&(s?s["X-WebChannel-Content-Type"]=c.messageContentType:s={"X-WebChannel-Content-Type":c.messageContentType}),c&&c.va&&(s?s["X-WebChannel-Client-Profile"]=c.va:s={"X-WebChannel-Client-Profile":c.va}),this.g.S=s,(s=c&&c.Sb)&&!O(s)&&(this.g.m=s),this.v=c&&c.supportsCrossDomainXhr||!1,this.u=c&&c.sendRawJson||!1,(c=c&&c.httpSessionIdParam)&&!O(c)&&(this.g.D=c,s=this.h,s!==null&&c in s&&(s=this.h,c in s&&delete s[c])),this.j=new Ce(this)}D(It,pt),It.prototype.m=function(){this.g.l=this.j,this.v&&(this.g.J=!0),this.g.connect(this.l,this.h||void 0)},It.prototype.close=function(){ns(this.g)},It.prototype.o=function(s){var c=this.g;if(typeof s=="string"){var u={};u.__data__=s,s=u}else this.u&&(u={},u.__data__=zi(s),s=u);c.i.push(new Td(c.Ya++,s)),c.G==3&&Rr(c)},It.prototype.N=function(){this.g.l=null,delete this.j,ns(this.g),delete this.g,It.aa.N.call(this)};function qc(s){Ki.call(this),s.__headers__&&(this.headers=s.__headers__,this.statusCode=s.__status__,delete s.__headers__,delete s.__status__);var c=s.__sm__;if(c){t:{for(let u in c){s=u;break t}s=void 0}(this.i=s)&&(s=this.i,c=c!==null&&s in c?c[s]:void 0),this.data=c}else this.data=s}D(qc,Ki);function jc(){Hi.call(this),this.status=1}D(jc,Hi);function Ce(s){this.g=s}D(Ce,$c),Ce.prototype.ua=function(){wt(this.g,"a")},Ce.prototype.ta=function(s){wt(this.g,new qc(s))},Ce.prototype.sa=function(s){wt(this.g,new jc)},Ce.prototype.ra=function(){wt(this.g,"b")},Vr.prototype.createWebChannel=Vr.prototype.g,It.prototype.send=It.prototype.o,It.prototype.open=It.prototype.m,It.prototype.close=It.prototype.close,Cs=Ht.createWebChannelTransport=function(){return new Vr},Rs=Ht.getStatEventTarget=function(){return wr()},Ps=Ht.Event=ge,Ur=Ht.Stat={mb:0,pb:1,qb:2,Jb:3,Ob:4,Lb:5,Mb:6,Kb:7,Ib:8,Nb:9,PROXY:10,NOPROXY:11,Gb:12,Cb:13,Db:14,Bb:15,Eb:16,Fb:17,ib:18,hb:19,jb:20},br.NO_ERROR=0,br.TIMEOUT=8,br.HTTP_ERROR=6,Fn=Ht.ErrorCode=br,sc.COMPLETE="complete",ks=Ht.EventType=sc,tc.EventType=vn,vn.OPEN="a",vn.CLOSE="b",vn.ERROR="c",vn.MESSAGE="d",pt.prototype.listen=pt.prototype.K,Oe=Ht.WebChannel=tc,sp=Ht.FetchXmlHttpFactory=Sn,et.prototype.listenOnce=et.prototype.L,et.prototype.getLastError=et.prototype.Ka,et.prototype.getLastErrorCode=et.prototype.Ba,et.prototype.getStatus=et.prototype.Z,et.prototype.getResponseJson=et.prototype.Oa,et.prototype.getResponseText=et.prototype.oa,et.prototype.send=et.prototype.ea,et.prototype.setWithCredentials=et.prototype.Ha,Ss=Ht.XhrIo=et}).apply(typeof Br!="undefined"?Br:typeof self!="undefined"?self:typeof window!="undefined"?window:{});var Tu="@firebase/firestore",Au="4.8.0";var ct=class{constructor(t){this.uid=t}isAuthenticated(){return this.uid!=null}toKey(){return this.isAuthenticated()?"uid:"+this.uid:"anonymous-user"}isEqual(t){return t.uid===this.uid}};ct.UNAUTHENTICATED=new ct(null),ct.GOOGLE_CREDENTIALS=new ct("google-credentials-uid"),ct.FIRST_PARTY=new ct("first-party-uid"),ct.MOCK_USER=new ct("mock-user");var un="11.10.0";var xe=new Ne("@firebase/firestore");function Le(){return xe.logLevel}function L(n,...t){if(xe.logLevel<=G.DEBUG){let e=t.map(da);xe.debug("Firestore (".concat(un,"): ").concat(n),...e)}}function Qt(n,...t){if(xe.logLevel<=G.ERROR){let e=t.map(da);xe.error("Firestore (".concat(un,"): ").concat(n),...e)}}function le(n,...t){if(xe.logLevel<=G.WARN){let e=t.map(da);xe.warn("Firestore (".concat(un,"): ").concat(n),...e)}}function da(n){if(typeof n=="string")return n;try{return function(e){return JSON.stringify(e)}(n)}catch{return n}}function q(n,t,e){let r="Unexpected state";typeof t=="string"?r=t:e=t,gl(n,r,e)}function gl(n,t,e){let r="FIRESTORE (".concat(un,") INTERNAL ASSERTION FAILED: ").concat(t," (ID: ").concat(n.toString(16),")");if(e!==void 0)try{r+=" CONTEXT: "+JSON.stringify(e)}catch{r+=" CONTEXT: "+e}throw Qt(r),new Error(r)}function tt(n,t,e,r){let i="Unexpected state";typeof e=="string"?i=e:r=e,n||gl(t,i,r)}function H(n,t){return n}var V={OK:"ok",CANCELLED:"cancelled",UNKNOWN:"unknown",INVALID_ARGUMENT:"invalid-argument",DEADLINE_EXCEEDED:"deadline-exceeded",NOT_FOUND:"not-found",ALREADY_EXISTS:"already-exists",PERMISSION_DENIED:"permission-denied",UNAUTHENTICATED:"unauthenticated",RESOURCE_EXHAUSTED:"resource-exhausted",FAILED_PRECONDITION:"failed-precondition",ABORTED:"aborted",OUT_OF_RANGE:"out-of-range",UNIMPLEMENTED:"unimplemented",INTERNAL:"internal",UNAVAILABLE:"unavailable",DATA_LOSS:"data-loss"},F=class extends jt{constructor(t,e){super(t,e),this.code=t,this.message=e,this.toString=()=>"".concat(this.name,": [code=").concat(this.code,"]: ").concat(this.message)}};var ue=class{constructor(){this.promise=new Promise((t,e)=>{this.resolve=t,this.reject=e})}};var Hr=class{constructor(t,e){this.user=e,this.type="OAuth",this.headers=new Map,this.headers.set("Authorization","Bearer ".concat(t))}},Fs=class{getToken(){return Promise.resolve(null)}invalidateToken(){}start(t,e){t.enqueueRetryable(()=>e(ct.UNAUTHENTICATED))}shutdown(){}},Ms=class{constructor(t){this.token=t,this.changeListener=null}getToken(){return Promise.resolve(this.token)}invalidateToken(){}start(t,e){this.changeListener=e,t.enqueueRetryable(()=>e(this.token.user))}shutdown(){this.changeListener=null}},Bs=class{constructor(t){this.t=t,this.currentUser=ct.UNAUTHENTICATED,this.i=0,this.forceRefresh=!1,this.auth=null}start(t,e){tt(this.o===void 0,42304);let r=this.i,i=h=>this.i!==r?(r=this.i,e(h)):Promise.resolve(),o=new ue;this.o=()=>{this.i++,this.currentUser=this.u(),o.resolve(),o=new ue,t.enqueueRetryable(()=>i(this.currentUser))};let a=()=>{let h=o;t.enqueueRetryable(async()=>{await h.promise,await i(this.currentUser)})},l=h=>{L("FirebaseAuthCredentialsProvider","Auth detected"),this.auth=h,this.o&&(this.auth.addAuthTokenListener(this.o),a())};this.t.onInit(h=>l(h)),setTimeout(()=>{if(!this.auth){let h=this.t.getImmediate({optional:!0});h?l(h):(L("FirebaseAuthCredentialsProvider","Auth not yet detected"),o.resolve(),o=new ue)}},0),a()}getToken(){let t=this.i,e=this.forceRefresh;return this.forceRefresh=!1,this.auth?this.auth.getToken(e).then(r=>this.i!==t?(L("FirebaseAuthCredentialsProvider","getToken aborted due to token change."),this.getToken()):r?(tt(typeof r.accessToken=="string",31837,{l:r}),new Hr(r.accessToken,this.currentUser)):null):Promise.resolve(null)}invalidateToken(){this.forceRefresh=!0}shutdown(){this.auth&&this.o&&this.auth.removeAuthTokenListener(this.o),this.o=void 0}u(){let t=this.auth&&this.auth.getUid();return tt(t===null||typeof t=="string",2055,{h:t}),new ct(t)}},Us=class{constructor(t,e,r){this.P=t,this.T=e,this.I=r,this.type="FirstParty",this.user=ct.FIRST_PARTY,this.A=new Map}R(){return this.I?this.I():null}get headers(){this.A.set("X-Goog-AuthUser",this.P);let t=this.R();return t&&this.A.set("Authorization",t),this.T&&this.A.set("X-Goog-Iam-Authorization-Token",this.T),this.A}},$s=class{constructor(t,e,r){this.P=t,this.T=e,this.I=r}getToken(){return Promise.resolve(new Us(this.P,this.T,this.I))}start(t,e){t.enqueueRetryable(()=>e(ct.FIRST_PARTY))}shutdown(){}invalidateToken(){}},Wr=class{constructor(t){this.value=t,this.type="AppCheck",this.headers=new Map,t&&t.length>0&&this.headers.set("x-firebase-appcheck",this.value)}},qs=class{constructor(t,e){this.V=e,this.forceRefresh=!1,this.appCheck=null,this.m=null,this.p=null,yu(t)&&t.settings.appCheckToken&&(this.p=t.settings.appCheckToken)}start(t,e){tt(this.o===void 0,3512);let r=o=>{o.error!=null&&L("FirebaseAppCheckTokenProvider","Error getting App Check token; using placeholder token instead. Error: ".concat(o.error.message));let a=o.token!==this.m;return this.m=o.token,L("FirebaseAppCheckTokenProvider","Received ".concat(a?"new":"existing"," token.")),a?e(o.token):Promise.resolve()};this.o=o=>{t.enqueueRetryable(()=>r(o))};let i=o=>{L("FirebaseAppCheckTokenProvider","AppCheck detected"),this.appCheck=o,this.o&&this.appCheck.addTokenListener(this.o)};this.V.onInit(o=>i(o)),setTimeout(()=>{if(!this.appCheck){let o=this.V.getImmediate({optional:!0});o?i(o):L("FirebaseAppCheckTokenProvider","AppCheck not yet detected")}},0)}getToken(){if(this.p)return Promise.resolve(new Wr(this.p));let t=this.forceRefresh;return this.forceRefresh=!1,this.appCheck?this.appCheck.getToken(t).then(e=>e?(tt(typeof e.token=="string",44558,{tokenResult:e}),this.m=e.token,new Wr(e.token)):null):Promise.resolve(null)}invalidateToken(){this.forceRefresh=!0}shutdown(){this.appCheck&&this.o&&this.appCheck.removeTokenListener(this.o),this.o=void 0}};function op(n){let t=typeof self!="undefined"&&(self.crypto||self.msCrypto),e=new Uint8Array(n);if(t&&typeof t.getRandomValues=="function")t.getRandomValues(e);else for(let r=0;r<n;r++)e[r]=Math.floor(256*Math.random());return e}function yl(){return new TextEncoder}var zn=class{static newId(){let t="ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789",e=62*Math.floor(4.129032258064516),r="";for(;r.length<20;){let i=op(40);for(let o=0;o<i.length;++o)r.length<20&&i[o]<e&&(r+=t.charAt(i[o]%62))}return r}};function z(n,t){return n<t?-1:n>t?1:0}function js(n,t){let e=0;for(;e<n.length&&e<t.length;){let r=n.codePointAt(e),i=t.codePointAt(e);if(r!==i){if(r<128&&i<128)return z(r,i);{let o=yl(),a=ap(o.encode(xu(n,e)),o.encode(xu(t,e)));return a!==0?a:z(r,i)}}e+=r>65535?2:1}return z(n.length,t.length)}function xu(n,t){return n.codePointAt(t)>65535?n.substring(t,t+2):n.substring(t,t+1)}function ap(n,t){for(let e=0;e<n.length&&e<t.length;++e)if(n[e]!==t[e])return z(n[e],t[e]);return z(n.length,t.length)}function We(n,t,e){return n.length===t.length&&n.every((r,i)=>e(r,t[i]))}var Su="__name__",Qr=class n{constructor(t,e,r){e===void 0?e=0:e>t.length&&q(637,{offset:e,range:t.length}),r===void 0?r=t.length-e:r>t.length-e&&q(1746,{length:r,range:t.length-e}),this.segments=t,this.offset=e,this.len=r}get length(){return this.len}isEqual(t){return n.comparator(this,t)===0}child(t){let e=this.segments.slice(this.offset,this.limit());return t instanceof n?t.forEach(r=>{e.push(r)}):e.push(t),this.construct(e)}limit(){return this.offset+this.length}popFirst(t){return t=t===void 0?1:t,this.construct(this.segments,this.offset+t,this.length-t)}popLast(){return this.construct(this.segments,this.offset,this.length-1)}firstSegment(){return this.segments[this.offset]}lastSegment(){return this.get(this.length-1)}get(t){return this.segments[this.offset+t]}isEmpty(){return this.length===0}isPrefixOf(t){if(t.length<this.length)return!1;for(let e=0;e<this.length;e++)if(this.get(e)!==t.get(e))return!1;return!0}isImmediateParentOf(t){if(this.length+1!==t.length)return!1;for(let e=0;e<this.length;e++)if(this.get(e)!==t.get(e))return!1;return!0}forEach(t){for(let e=this.offset,r=this.limit();e<r;e++)t(this.segments[e])}toArray(){return this.segments.slice(this.offset,this.limit())}static comparator(t,e){let r=Math.min(t.length,e.length);for(let i=0;i<r;i++){let o=n.compareSegments(t.get(i),e.get(i));if(o!==0)return o}return z(t.length,e.length)}static compareSegments(t,e){let r=n.isNumericId(t),i=n.isNumericId(e);return r&&!i?-1:!r&&i?1:r&&i?n.extractNumericId(t).compare(n.extractNumericId(e)):js(t,e)}static isNumericId(t){return t.startsWith("__id")&&t.endsWith("__")}static extractNumericId(t){return Kt.fromString(t.substring(4,t.length-2))}},nt=class n extends Qr{construct(t,e,r){return new n(t,e,r)}canonicalString(){return this.toArray().join("/")}toString(){return this.canonicalString()}toUriEncodedString(){return this.toArray().map(encodeURIComponent).join("/")}static fromString(...t){let e=[];for(let r of t){if(r.indexOf("//")>=0)throw new F(V.INVALID_ARGUMENT,"Invalid segment (".concat(r,"). Paths must not contain // in them."));e.push(...r.split("/").filter(i=>i.length>0))}return new n(e)}static emptyPath(){return new n([])}},cp=/^[_a-zA-Z][_a-zA-Z0-9]*$/,Ct=class n extends Qr{construct(t,e,r){return new n(t,e,r)}static isValidIdentifier(t){return cp.test(t)}canonicalString(){return this.toArray().map(t=>(t=t.replace(/\\/g,"\\\\").replace(/`/g,"\\`"),n.isValidIdentifier(t)||(t="`"+t+"`"),t)).join(".")}toString(){return this.canonicalString()}isKeyField(){return this.length===1&&this.get(0)===Su}static keyField(){return new n([Su])}static fromServerFormat(t){let e=[],r="",i=0,o=()=>{if(r.length===0)throw new F(V.INVALID_ARGUMENT,"Invalid field path (".concat(t,"). Paths must not be empty, begin with '.', end with '.', or contain '..'"));e.push(r),r=""},a=!1;for(;i<t.length;){let l=t[i];if(l==="\\"){if(i+1===t.length)throw new F(V.INVALID_ARGUMENT,"Path has trailing escape character: "+t);let h=t[i+1];if(h!=="\\"&&h!=="."&&h!=="`")throw new F(V.INVALID_ARGUMENT,"Path has invalid escape sequence: "+t);r+=h,i+=2}else l==="`"?(a=!a,i++):l!=="."||a?(r+=l,i++):(o(),i++)}if(o(),a)throw new F(V.INVALID_ARGUMENT,"Unterminated ` in path: "+t);return new n(e)}static emptyPath(){return new n([])}};var B=class n{constructor(t){this.path=t}static fromPath(t){return new n(nt.fromString(t))}static fromName(t){return new n(nt.fromString(t).popFirst(5))}static empty(){return new n(nt.emptyPath())}get collectionGroup(){return this.path.popLast().lastSegment()}hasCollectionId(t){return this.path.length>=2&&this.path.get(this.path.length-2)===t}getCollectionGroup(){return this.path.get(this.path.length-2)}getCollectionPath(){return this.path.popLast()}isEqual(t){return t!==null&&nt.comparator(this.path,t.path)===0}toString(){return this.path.toString()}static comparator(t,e){return nt.comparator(t.path,e.path)}static isDocumentKey(t){return t.length%2==0}static fromSegments(t){return new n(new nt(t.slice()))}};function up(n,t,e){if(!e)throw new F(V.INVALID_ARGUMENT,"Function ".concat(n,"() cannot be called with an empty ").concat(t,"."))}function lp(n,t,e,r){if(t===!0&&r===!0)throw new F(V.INVALID_ARGUMENT,"".concat(n," and ").concat(e," cannot be used together."))}function ku(n){if(!B.isDocumentKey(n))throw new F(V.INVALID_ARGUMENT,"Invalid document reference. Document references must have an even number of segments, but ".concat(n," has ").concat(n.length,"."))}function hp(n){return typeof n=="object"&&n!==null&&(Object.getPrototypeOf(n)===Object.prototype||Object.getPrototypeOf(n)===null)}function dp(n){if(n===void 0)return"undefined";if(n===null)return"null";if(typeof n=="string")return n.length>20&&(n="".concat(n.substring(0,20),"...")),JSON.stringify(n);if(typeof n=="number"||typeof n=="boolean")return""+n;if(typeof n=="object"){if(n instanceof Array)return"an array";{let t=function(r){return r.constructor?r.constructor.name:null}(n);return t?"a custom ".concat(t," object"):"an object"}}return typeof n=="function"?"a function":q(12329,{type:typeof n})}function zr(n,t){if("_delegate"in n&&(n=n._delegate),!(n instanceof t)){if(t.name===n.constructor.name)throw new F(V.INVALID_ARGUMENT,"Type does not match the expected instance. Did you pass a reference from a different Firestore SDK?");{let e=dp(n);throw new F(V.INVALID_ARGUMENT,"Expected type '".concat(t.name,"', but it was: ").concat(e))}}return n}function ot(n,t){let e={typeString:n};return t&&(e.value=t),e}function ar(n,t){if(!hp(n))throw new F(V.INVALID_ARGUMENT,"JSON must be an object");let e;for(let r in t)if(t[r]){let i=t[r].typeString,o="value"in t[r]?{value:t[r].value}:void 0;if(!(r in n)){e="JSON missing required field: '".concat(r,"'");break}let a=n[r];if(i&&typeof a!==i){e="JSON field '".concat(r,"' must be a ").concat(i,".");break}if(o!==void 0&&a!==o.value){e="Expected '".concat(r,"' field to equal '").concat(o.value,"'");break}}if(e)throw new F(V.INVALID_ARGUMENT,e);return!0}var Pu=-62135596800,Ru=1e6,Et=class n{static now(){return n.fromMillis(Date.now())}static fromDate(t){return n.fromMillis(t.getTime())}static fromMillis(t){let e=Math.floor(t/1e3),r=Math.floor((t-1e3*e)*Ru);return new n(e,r)}constructor(t,e){if(this.seconds=t,this.nanoseconds=e,e<0)throw new F(V.INVALID_ARGUMENT,"Timestamp nanoseconds out of range: "+e);if(e>=1e9)throw new F(V.INVALID_ARGUMENT,"Timestamp nanoseconds out of range: "+e);if(t<Pu)throw new F(V.INVALID_ARGUMENT,"Timestamp seconds out of range: "+t);if(t>=253402300800)throw new F(V.INVALID_ARGUMENT,"Timestamp seconds out of range: "+t)}toDate(){return new Date(this.toMillis())}toMillis(){return 1e3*this.seconds+this.nanoseconds/Ru}_compareTo(t){return this.seconds===t.seconds?z(this.nanoseconds,t.nanoseconds):z(this.seconds,t.seconds)}isEqual(t){return t.seconds===this.seconds&&t.nanoseconds===this.nanoseconds}toString(){return"Timestamp(seconds="+this.seconds+", nanoseconds="+this.nanoseconds+")"}toJSON(){return{type:n._jsonSchemaVersion,seconds:this.seconds,nanoseconds:this.nanoseconds}}static fromJSON(t){if(ar(t,n._jsonSchema))return new n(t.seconds,t.nanoseconds)}valueOf(){let t=this.seconds-Pu;return String(t).padStart(12,"0")+"."+String(this.nanoseconds).padStart(9,"0")}};Et._jsonSchemaVersion="firestore/timestamp/1.0",Et._jsonSchema={type:ot("string",Et._jsonSchemaVersion),seconds:ot("number"),nanoseconds:ot("number")};var j=class n{static fromTimestamp(t){return new n(t)}static min(){return new n(new Et(0,0))}static max(){return new n(new Et(253402300799,999999999))}constructor(t){this.timestamp=t}compareTo(t){return this.timestamp._compareTo(t.timestamp)}isEqual(t){return this.timestamp.isEqual(t.timestamp)}toMicroseconds(){return 1e6*this.timestamp.seconds+this.timestamp.nanoseconds/1e3}toString(){return"SnapshotVersion("+this.timestamp.toString()+")"}toTimestamp(){return this.timestamp}};var Gn=-1,zs=class{constructor(t,e,r,i){this.indexId=t,this.collectionGroup=e,this.fields=r,this.indexState=i}};zs.UNKNOWN_ID=-1;function fp(n,t){let e=n.toTimestamp().seconds,r=n.toTimestamp().nanoseconds+1,i=j.fromTimestamp(r===1e9?new Et(e+1,0):new Et(e,r));return new Se(i,B.empty(),t)}function pp(n){return new Se(n.readTime,n.key,Gn)}var Se=class n{constructor(t,e,r){this.readTime=t,this.documentKey=e,this.largestBatchId=r}static min(){return new n(j.min(),B.empty(),Gn)}static max(){return new n(j.max(),B.empty(),Gn)}};function mp(n,t){let e=n.readTime.compareTo(t.readTime);return e!==0?e:(e=B.comparator(n.documentKey,t.documentKey),e!==0?e:z(n.largestBatchId,t.largestBatchId))}var gp="The current tab is not in the required state to perform this operation. It might be necessary to refresh the browser tab.",Gs=class{constructor(){this.onCommittedListeners=[]}addOnCommittedListener(t){this.onCommittedListeners.push(t)}raiseOnCommittedEvent(){this.onCommittedListeners.forEach(t=>t())}};async function Ei(n){if(n.code!==V.FAILED_PRECONDITION||n.message!==gp)throw n;L("LocalStore","Unexpectedly lost primary lease")}var S=class n{constructor(t){this.nextCallback=null,this.catchCallback=null,this.result=void 0,this.error=void 0,this.isDone=!1,this.callbackAttached=!1,t(e=>{this.isDone=!0,this.result=e,this.nextCallback&&this.nextCallback(e)},e=>{this.isDone=!0,this.error=e,this.catchCallback&&this.catchCallback(e)})}catch(t){return this.next(void 0,t)}next(t,e){return this.callbackAttached&&q(59440),this.callbackAttached=!0,this.isDone?this.error?this.wrapFailure(e,this.error):this.wrapSuccess(t,this.result):new n((r,i)=>{this.nextCallback=o=>{this.wrapSuccess(t,o).next(r,i)},this.catchCallback=o=>{this.wrapFailure(e,o).next(r,i)}})}toPromise(){return new Promise((t,e)=>{this.next(t,e)})}wrapUserFunction(t){try{let e=t();return e instanceof n?e:n.resolve(e)}catch(e){return n.reject(e)}}wrapSuccess(t,e){return t?this.wrapUserFunction(()=>t(e)):n.resolve(e)}wrapFailure(t,e){return t?this.wrapUserFunction(()=>t(e)):n.reject(e)}static resolve(t){return new n((e,r)=>{e(t)})}static reject(t){return new n((e,r)=>{r(t)})}static waitFor(t){return new n((e,r)=>{let i=0,o=0,a=!1;t.forEach(l=>{++i,l.next(()=>{++o,a&&o===i&&e()},h=>r(h))}),a=!0,o===i&&e()})}static or(t){let e=n.resolve(!1);for(let r of t)e=e.next(i=>i?n.resolve(i):r());return e}static forEach(t,e){let r=[];return t.forEach((i,o)=>{r.push(e.call(this,i,o))}),this.waitFor(r)}static mapArray(t,e){return new n((r,i)=>{let o=t.length,a=new Array(o),l=0;for(let h=0;h<o;h++){let f=h;e(t[f]).next(y=>{a[f]=y,++l,l===o&&r(a)},y=>i(y))}})}static doWhile(t,e){return new n((r,i)=>{let o=()=>{t()===!0?e().next(()=>{o()},i):r()};o()})}};function yp(n){let t=n.match(/Android ([\d.]+)/i),e=t?t[1].split(".").slice(0,2).join("."):"-1";return Number(e)}function ln(n){return n.name==="IndexedDbTransactionError"}var Qe=class{constructor(t,e){this.previousValue=t,e&&(e.sequenceNumberHandler=r=>this._e(r),this.ae=r=>e.writeSequenceNumber(r))}_e(t){return this.previousValue=Math.max(t,this.previousValue),this.previousValue}next(){let t=++this.previousValue;return this.ae&&this.ae(t),t}};Qe.ue=-1;var _p=-1;function Ii(n){return n==null}function Jr(n){return n===0&&1/n==-1/0}var _l="";function vp(n){let t="";for(let e=0;e<n.length;e++)t.length>0&&(t=Cu(t)),t=wp(n.get(e),t);return Cu(t)}function wp(n,t){let e=t,r=n.length;for(let i=0;i<r;i++){let o=n.charAt(i);switch(o){case"\0":e+="";break;case _l:e+="";break;default:e+=o}}return e}function Cu(n){return n+_l+""}var bp="remoteDocuments",vl="owner";var wl="mutationQueues";var bl="mutations";var El="documentMutations",Ep="remoteDocumentsV14";var Il="remoteDocumentGlobal";var Tl="targets";var Al="targetDocuments";var xl="targetGlobal",Sl="collectionParents";var kl="clientMetadata";var Pl="bundles";var Rl="namedQueries";var Ip="indexConfiguration";var Tp="indexState";var Ap="indexEntries";var Cl="documentOverlays";var xp="globals";var Sp=[wl,bl,El,bp,Tl,vl,xl,Al,kl,Il,Sl,Pl,Rl],iy=[...Sp,Cl],kp=[wl,bl,El,Ep,Tl,vl,xl,Al,kl,Il,Sl,Pl,Rl,Cl],Pp=kp,Rp=[...Pp,Ip,Tp,Ap];var sy=[...Rp,xp];function Vu(n){let t=0;for(let e in n)Object.prototype.hasOwnProperty.call(n,e)&&t++;return t}function cr(n,t){for(let e in n)Object.prototype.hasOwnProperty.call(n,e)&&t(e,n[e])}function Cp(n){for(let t in n)if(Object.prototype.hasOwnProperty.call(n,t))return!1;return!0}var rt=class n{constructor(t,e){this.comparator=t,this.root=e||Ot.EMPTY}insert(t,e){return new n(this.comparator,this.root.insert(t,e,this.comparator).copy(null,null,Ot.BLACK,null,null))}remove(t){return new n(this.comparator,this.root.remove(t,this.comparator).copy(null,null,Ot.BLACK,null,null))}get(t){let e=this.root;for(;!e.isEmpty();){let r=this.comparator(t,e.key);if(r===0)return e.value;r<0?e=e.left:r>0&&(e=e.right)}return null}indexOf(t){let e=0,r=this.root;for(;!r.isEmpty();){let i=this.comparator(t,r.key);if(i===0)return e+r.left.size;i<0?r=r.left:(e+=r.left.size+1,r=r.right)}return-1}isEmpty(){return this.root.isEmpty()}get size(){return this.root.size}minKey(){return this.root.minKey()}maxKey(){return this.root.maxKey()}inorderTraversal(t){return this.root.inorderTraversal(t)}forEach(t){this.inorderTraversal((e,r)=>(t(e,r),!1))}toString(){let t=[];return this.inorderTraversal((e,r)=>(t.push("".concat(e,":").concat(r)),!1)),"{".concat(t.join(", "),"}")}reverseTraversal(t){return this.root.reverseTraversal(t)}getIterator(){return new Ue(this.root,null,this.comparator,!1)}getIteratorFrom(t){return new Ue(this.root,t,this.comparator,!1)}getReverseIterator(){return new Ue(this.root,null,this.comparator,!0)}getReverseIteratorFrom(t){return new Ue(this.root,t,this.comparator,!0)}},Ue=class{constructor(t,e,r,i){this.isReverse=i,this.nodeStack=[];let o=1;for(;!t.isEmpty();)if(o=e?r(t.key,e):1,e&&i&&(o*=-1),o<0)t=this.isReverse?t.left:t.right;else{if(o===0){this.nodeStack.push(t);break}this.nodeStack.push(t),t=this.isReverse?t.right:t.left}}getNext(){let t=this.nodeStack.pop(),e={key:t.key,value:t.value};if(this.isReverse)for(t=t.left;!t.isEmpty();)this.nodeStack.push(t),t=t.right;else for(t=t.right;!t.isEmpty();)this.nodeStack.push(t),t=t.left;return e}hasNext(){return this.nodeStack.length>0}peek(){if(this.nodeStack.length===0)return null;let t=this.nodeStack[this.nodeStack.length-1];return{key:t.key,value:t.value}}},Ot=class n{constructor(t,e,r,i,o){this.key=t,this.value=e,this.color=r!=null?r:n.RED,this.left=i!=null?i:n.EMPTY,this.right=o!=null?o:n.EMPTY,this.size=this.left.size+1+this.right.size}copy(t,e,r,i,o){return new n(t!=null?t:this.key,e!=null?e:this.value,r!=null?r:this.color,i!=null?i:this.left,o!=null?o:this.right)}isEmpty(){return!1}inorderTraversal(t){return this.left.inorderTraversal(t)||t(this.key,this.value)||this.right.inorderTraversal(t)}reverseTraversal(t){return this.right.reverseTraversal(t)||t(this.key,this.value)||this.left.reverseTraversal(t)}min(){return this.left.isEmpty()?this:this.left.min()}minKey(){return this.min().key}maxKey(){return this.right.isEmpty()?this.key:this.right.maxKey()}insert(t,e,r){let i=this,o=r(t,i.key);return i=o<0?i.copy(null,null,null,i.left.insert(t,e,r),null):o===0?i.copy(null,e,null,null,null):i.copy(null,null,null,null,i.right.insert(t,e,r)),i.fixUp()}removeMin(){if(this.left.isEmpty())return n.EMPTY;let t=this;return t.left.isRed()||t.left.left.isRed()||(t=t.moveRedLeft()),t=t.copy(null,null,null,t.left.removeMin(),null),t.fixUp()}remove(t,e){let r,i=this;if(e(t,i.key)<0)i.left.isEmpty()||i.left.isRed()||i.left.left.isRed()||(i=i.moveRedLeft()),i=i.copy(null,null,null,i.left.remove(t,e),null);else{if(i.left.isRed()&&(i=i.rotateRight()),i.right.isEmpty()||i.right.isRed()||i.right.left.isRed()||(i=i.moveRedRight()),e(t,i.key)===0){if(i.right.isEmpty())return n.EMPTY;r=i.right.min(),i=i.copy(r.key,r.value,null,null,i.right.removeMin())}i=i.copy(null,null,null,null,i.right.remove(t,e))}return i.fixUp()}isRed(){return this.color}fixUp(){let t=this;return t.right.isRed()&&!t.left.isRed()&&(t=t.rotateLeft()),t.left.isRed()&&t.left.left.isRed()&&(t=t.rotateRight()),t.left.isRed()&&t.right.isRed()&&(t=t.colorFlip()),t}moveRedLeft(){let t=this.colorFlip();return t.right.left.isRed()&&(t=t.copy(null,null,null,null,t.right.rotateRight()),t=t.rotateLeft(),t=t.colorFlip()),t}moveRedRight(){let t=this.colorFlip();return t.left.left.isRed()&&(t=t.rotateRight(),t=t.colorFlip()),t}rotateLeft(){let t=this.copy(null,null,n.RED,null,this.right.left);return this.right.copy(null,null,this.color,t,null)}rotateRight(){let t=this.copy(null,null,n.RED,this.left.right,null);return this.left.copy(null,null,this.color,null,t)}colorFlip(){let t=this.left.copy(null,null,!this.left.color,null,null),e=this.right.copy(null,null,!this.right.color,null,null);return this.copy(null,null,!this.color,t,e)}checkMaxDepth(){let t=this.check();return Math.pow(2,t)<=this.size+1}check(){if(this.isRed()&&this.left.isRed())throw q(43730,{key:this.key,value:this.value});if(this.right.isRed())throw q(14113,{key:this.key,value:this.value});let t=this.left.check();if(t!==this.right.check())throw q(27949);return t+(this.isRed()?0:1)}};Ot.EMPTY=null,Ot.RED=!0,Ot.BLACK=!1;Ot.EMPTY=new class{constructor(){this.size=0}get key(){throw q(57766)}get value(){throw q(16141)}get color(){throw q(16727)}get left(){throw q(29726)}get right(){throw q(36894)}copy(t,e,r,i,o){return this}insert(t,e,r){return new Ot(t,e)}remove(t,e){return this}isEmpty(){return!0}inorderTraversal(t){return!1}reverseTraversal(t){return!1}minKey(){return null}maxKey(){return null}isRed(){return!1}checkMaxDepth(){return!0}check(){return 0}};var ut=class n{constructor(t){this.comparator=t,this.data=new rt(this.comparator)}has(t){return this.data.get(t)!==null}first(){return this.data.minKey()}last(){return this.data.maxKey()}get size(){return this.data.size}indexOf(t){return this.data.indexOf(t)}forEach(t){this.data.inorderTraversal((e,r)=>(t(e),!1))}forEachInRange(t,e){let r=this.data.getIteratorFrom(t[0]);for(;r.hasNext();){let i=r.getNext();if(this.comparator(i.key,t[1])>=0)return;e(i.key)}}forEachWhile(t,e){let r;for(r=e!==void 0?this.data.getIteratorFrom(e):this.data.getIterator();r.hasNext();)if(!t(r.getNext().key))return}firstAfterOrEqual(t){let e=this.data.getIteratorFrom(t);return e.hasNext()?e.getNext().key:null}getIterator(){return new Xr(this.data.getIterator())}getIteratorFrom(t){return new Xr(this.data.getIteratorFrom(t))}add(t){return this.copy(this.data.remove(t).insert(t,!0))}delete(t){return this.has(t)?this.copy(this.data.remove(t)):this}isEmpty(){return this.data.isEmpty()}unionWith(t){let e=this;return e.size<t.size&&(e=t,t=this),t.forEach(r=>{e=e.add(r)}),e}isEqual(t){if(!(t instanceof n)||this.size!==t.size)return!1;let e=this.data.getIterator(),r=t.data.getIterator();for(;e.hasNext();){let i=e.getNext().key,o=r.getNext().key;if(this.comparator(i,o)!==0)return!1}return!0}toArray(){let t=[];return this.forEach(e=>{t.push(e)}),t}toString(){let t=[];return this.forEach(e=>t.push(e)),"SortedSet("+t.toString()+")"}copy(t){let e=new n(this.comparator);return e.data=t,e}},Xr=class{constructor(t){this.iter=t}getNext(){return this.iter.getNext().key}hasNext(){return this.iter.hasNext()}};var be=class n{constructor(t){this.fields=t,t.sort(Ct.comparator)}static empty(){return new n([])}unionWith(t){let e=new ut(Ct.comparator);for(let r of this.fields)e=e.add(r);for(let r of t)e=e.add(r);return new n(e.toArray())}covers(t){for(let e of this.fields)if(e.isPrefixOf(t))return!0;return!1}isEqual(t){return We(this.fields,t.fields,(e,r)=>e.isEqual(r))}};var Yr=class extends Error{constructor(){super(...arguments),this.name="Base64DecodeError"}};var _t=class n{constructor(t){this.binaryString=t}static fromBase64String(t){let e=function(i){try{return atob(i)}catch(o){throw typeof DOMException!="undefined"&&o instanceof DOMException?new Yr("Invalid base64 string: "+o):o}}(t);return new n(e)}static fromUint8Array(t){let e=function(i){let o="";for(let a=0;a<i.length;++a)o+=String.fromCharCode(i[a]);return o}(t);return new n(e)}[Symbol.iterator](){let t=0;return{next:()=>t<this.binaryString.length?{value:this.binaryString.charCodeAt(t++),done:!1}:{value:void 0,done:!0}}}toBase64(){return function(e){return btoa(e)}(this.binaryString)}toUint8Array(){return function(e){let r=new Uint8Array(e.length);for(let i=0;i<e.length;i++)r[i]=e.charCodeAt(i);return r}(this.binaryString)}approximateByteSize(){return 2*this.binaryString.length}compareTo(t){return z(this.binaryString,t.binaryString)}isEqual(t){return this.binaryString===t.binaryString}};_t.EMPTY_BYTE_STRING=new _t("");var Vp=new RegExp(/^\d{4}-\d\d-\d\dT\d\d:\d\d:\d\d(?:\.(\d+))?Z$/);function Jt(n){if(tt(!!n,39018),typeof n=="string"){let t=0,e=Vp.exec(n);if(tt(!!e,46558,{timestamp:n}),e[1]){let i=e[1];i=(i+"000000000").substr(0,9),t=Number(i)}let r=new Date(n);return{seconds:Math.floor(r.getTime()/1e3),nanos:t}}return{seconds:Z(n.seconds),nanos:Z(n.nanos)}}function Z(n){return typeof n=="number"?n:typeof n=="string"?Number(n):0}function Xt(n){return typeof n=="string"?_t.fromBase64String(n):_t.fromUint8Array(n)}var Vl="server_timestamp",Dl="__type__",Nl="__previous_value__",Ol="__local_write_time__";function fa(n){var t,e;return((e=(((t=n==null?void 0:n.mapValue)===null||t===void 0?void 0:t.fields)||{})[Dl])===null||e===void 0?void 0:e.stringValue)===Vl}function Ti(n){let t=n.mapValue.fields[Nl];return fa(t)?Ti(t):t}function Kn(n){let t=Jt(n.mapValue.fields[Ol].timestampValue);return new Et(t.seconds,t.nanos)}var Ks=class{constructor(t,e,r,i,o,a,l,h,f,y){this.databaseId=t,this.appId=e,this.persistenceKey=r,this.host=i,this.ssl=o,this.forceLongPolling=a,this.autoDetectLongPolling=l,this.longPollingOptions=h,this.useFetchStreams=f,this.isUsingEmulator=y}},Zr="(default)",ti=class n{constructor(t,e){this.projectId=t,this.database=e||Zr}static empty(){return new n("","")}get isDefaultDatabase(){return this.database===Zr}isEqual(t){return t instanceof n&&t.projectId===this.projectId&&t.database===this.database}};var Ll="__type__",Fl="__max__",$r={mapValue:{fields:{__type__:{stringValue:Fl}}}},Ml="__vector__",Hn="value";function he(n){return"nullValue"in n?0:"booleanValue"in n?1:"integerValue"in n||"doubleValue"in n?2:"timestampValue"in n?3:"stringValue"in n?5:"bytesValue"in n?6:"referenceValue"in n?7:"geoPointValue"in n?8:"arrayValue"in n?9:"mapValue"in n?fa(n)?4:Ul(n)?9007199254740991:Bl(n)?10:11:q(28295,{value:n})}function Ft(n,t){if(n===t)return!0;let e=he(n);if(e!==he(t))return!1;switch(e){case 0:case 9007199254740991:return!0;case 1:return n.booleanValue===t.booleanValue;case 4:return Kn(n).isEqual(Kn(t));case 3:return function(i,o){if(typeof i.timestampValue=="string"&&typeof o.timestampValue=="string"&&i.timestampValue.length===o.timestampValue.length)return i.timestampValue===o.timestampValue;let a=Jt(i.timestampValue),l=Jt(o.timestampValue);return a.seconds===l.seconds&&a.nanos===l.nanos}(n,t);case 5:return n.stringValue===t.stringValue;case 6:return function(i,o){return Xt(i.bytesValue).isEqual(Xt(o.bytesValue))}(n,t);case 7:return n.referenceValue===t.referenceValue;case 8:return function(i,o){return Z(i.geoPointValue.latitude)===Z(o.geoPointValue.latitude)&&Z(i.geoPointValue.longitude)===Z(o.geoPointValue.longitude)}(n,t);case 2:return function(i,o){if("integerValue"in i&&"integerValue"in o)return Z(i.integerValue)===Z(o.integerValue);if("doubleValue"in i&&"doubleValue"in o){let a=Z(i.doubleValue),l=Z(o.doubleValue);return a===l?Jr(a)===Jr(l):isNaN(a)&&isNaN(l)}return!1}(n,t);case 9:return We(n.arrayValue.values||[],t.arrayValue.values||[],Ft);case 10:case 11:return function(i,o){let a=i.mapValue.fields||{},l=o.mapValue.fields||{};if(Vu(a)!==Vu(l))return!1;for(let h in a)if(a.hasOwnProperty(h)&&(l[h]===void 0||!Ft(a[h],l[h])))return!1;return!0}(n,t);default:return q(52216,{left:n})}}function Wn(n,t){return(n.values||[]).find(e=>Ft(e,t))!==void 0}function Je(n,t){if(n===t)return 0;let e=he(n),r=he(t);if(e!==r)return z(e,r);switch(e){case 0:case 9007199254740991:return 0;case 1:return z(n.booleanValue,t.booleanValue);case 2:return function(o,a){let l=Z(o.integerValue||o.doubleValue),h=Z(a.integerValue||a.doubleValue);return l<h?-1:l>h?1:l===h?0:isNaN(l)?isNaN(h)?0:-1:1}(n,t);case 3:return Du(n.timestampValue,t.timestampValue);case 4:return Du(Kn(n),Kn(t));case 5:return js(n.stringValue,t.stringValue);case 6:return function(o,a){let l=Xt(o),h=Xt(a);return l.compareTo(h)}(n.bytesValue,t.bytesValue);case 7:return function(o,a){let l=o.split("/"),h=a.split("/");for(let f=0;f<l.length&&f<h.length;f++){let y=z(l[f],h[f]);if(y!==0)return y}return z(l.length,h.length)}(n.referenceValue,t.referenceValue);case 8:return function(o,a){let l=z(Z(o.latitude),Z(a.latitude));return l!==0?l:z(Z(o.longitude),Z(a.longitude))}(n.geoPointValue,t.geoPointValue);case 9:return Nu(n.arrayValue,t.arrayValue);case 10:return function(o,a){var l,h,f,y;let v=o.fields||{},E=a.fields||{},x=(l=v[Hn])===null||l===void 0?void 0:l.arrayValue,D=(h=E[Hn])===null||h===void 0?void 0:h.arrayValue,N=z(((f=x==null?void 0:x.values)===null||f===void 0?void 0:f.length)||0,((y=D==null?void 0:D.values)===null||y===void 0?void 0:y.length)||0);return N!==0?N:Nu(x,D)}(n.mapValue,t.mapValue);case 11:return function(o,a){if(o===$r.mapValue&&a===$r.mapValue)return 0;if(o===$r.mapValue)return 1;if(a===$r.mapValue)return-1;let l=o.fields||{},h=Object.keys(l),f=a.fields||{},y=Object.keys(f);h.sort(),y.sort();for(let v=0;v<h.length&&v<y.length;++v){let E=js(h[v],y[v]);if(E!==0)return E;let x=Je(l[h[v]],f[y[v]]);if(x!==0)return x}return z(h.length,y.length)}(n.mapValue,t.mapValue);default:throw q(23264,{le:e})}}function Du(n,t){if(typeof n=="string"&&typeof t=="string"&&n.length===t.length)return z(n,t);let e=Jt(n),r=Jt(t),i=z(e.seconds,r.seconds);return i!==0?i:z(e.nanos,r.nanos)}function Nu(n,t){let e=n.values||[],r=t.values||[];for(let i=0;i<e.length&&i<r.length;++i){let o=Je(e[i],r[i]);if(o)return o}return z(e.length,r.length)}function Xe(n){return Hs(n)}function Hs(n){return"nullValue"in n?"null":"booleanValue"in n?""+n.booleanValue:"integerValue"in n?""+n.integerValue:"doubleValue"in n?""+n.doubleValue:"timestampValue"in n?function(e){let r=Jt(e);return"time(".concat(r.seconds,",").concat(r.nanos,")")}(n.timestampValue):"stringValue"in n?n.stringValue:"bytesValue"in n?function(e){return Xt(e).toBase64()}(n.bytesValue):"referenceValue"in n?function(e){return B.fromName(e).toString()}(n.referenceValue):"geoPointValue"in n?function(e){return"geo(".concat(e.latitude,",").concat(e.longitude,")")}(n.geoPointValue):"arrayValue"in n?function(e){let r="[",i=!0;for(let o of e.values||[])i?i=!1:r+=",",r+=Hs(o);return r+"]"}(n.arrayValue):"mapValue"in n?function(e){let r=Object.keys(e.fields||{}).sort(),i="{",o=!0;for(let a of r)o?o=!1:i+=",",i+="".concat(a,":").concat(Hs(e.fields[a]));return i+"}"}(n.mapValue):q(61005,{value:n})}function Gr(n){switch(he(n)){case 0:case 1:return 4;case 2:return 8;case 3:case 8:return 16;case 4:let t=Ti(n);return t?16+Gr(t):16;case 5:return 2*n.stringValue.length;case 6:return Xt(n.bytesValue).approximateByteSize();case 7:return n.referenceValue.length;case 9:return function(r){return(r.values||[]).reduce((i,o)=>i+Gr(o),0)}(n.arrayValue);case 10:case 11:return function(r){let i=0;return cr(r.fields,(o,a)=>{i+=o.length+Gr(a)}),i}(n.mapValue);default:throw q(13486,{value:n})}}function Ws(n){return!!n&&"integerValue"in n}function pa(n){return!!n&&"arrayValue"in n}function Ou(n){return!!n&&"nullValue"in n}function Lu(n){return!!n&&"doubleValue"in n&&isNaN(Number(n.doubleValue))}function Vs(n){return!!n&&"mapValue"in n}function Bl(n){var t,e;return((e=(((t=n==null?void 0:n.mapValue)===null||t===void 0?void 0:t.fields)||{})[Ll])===null||e===void 0?void 0:e.stringValue)===Ml}function Bn(n){if(n.geoPointValue)return{geoPointValue:Object.assign({},n.geoPointValue)};if(n.timestampValue&&typeof n.timestampValue=="object")return{timestampValue:Object.assign({},n.timestampValue)};if(n.mapValue){let t={mapValue:{fields:{}}};return cr(n.mapValue.fields,(e,r)=>t.mapValue.fields[e]=Bn(r)),t}if(n.arrayValue){let t={arrayValue:{values:[]}};for(let e=0;e<(n.arrayValue.values||[]).length;++e)t.arrayValue.values[e]=Bn(n.arrayValue.values[e]);return t}return Object.assign({},n)}function Ul(n){return(((n.mapValue||{}).fields||{}).__type__||{}).stringValue===Fl}var ay={mapValue:{fields:{[Ll]:{stringValue:Ml},[Hn]:{arrayValue:{}}}}};var Wt=class n{constructor(t){this.value=t}static empty(){return new n({mapValue:{}})}field(t){if(t.isEmpty())return this.value;{let e=this.value;for(let r=0;r<t.length-1;++r)if(e=(e.mapValue.fields||{})[t.get(r)],!Vs(e))return null;return e=(e.mapValue.fields||{})[t.lastSegment()],e||null}}set(t,e){this.getFieldsMap(t.popLast())[t.lastSegment()]=Bn(e)}setAll(t){let e=Ct.emptyPath(),r={},i=[];t.forEach((a,l)=>{if(!e.isImmediateParentOf(l)){let h=this.getFieldsMap(e);this.applyChanges(h,r,i),r={},i=[],e=l.popLast()}a?r[l.lastSegment()]=Bn(a):i.push(l.lastSegment())});let o=this.getFieldsMap(e);this.applyChanges(o,r,i)}delete(t){let e=this.field(t.popLast());Vs(e)&&e.mapValue.fields&&delete e.mapValue.fields[t.lastSegment()]}isEqual(t){return Ft(this.value,t.value)}getFieldsMap(t){let e=this.value;e.mapValue.fields||(e.mapValue={fields:{}});for(let r=0;r<t.length;++r){let i=e.mapValue.fields[t.get(r)];Vs(i)&&i.mapValue.fields||(i={mapValue:{fields:{}}},e.mapValue.fields[t.get(r)]=i),e=i}return e.mapValue.fields}applyChanges(t,e,r){cr(e,(i,o)=>t[i]=o);for(let i of r)delete t[i]}clone(){return new n(Bn(this.value))}};var Vt=class n{constructor(t,e,r,i,o,a,l){this.key=t,this.documentType=e,this.version=r,this.readTime=i,this.createTime=o,this.data=a,this.documentState=l}static newInvalidDocument(t){return new n(t,0,j.min(),j.min(),j.min(),Wt.empty(),0)}static newFoundDocument(t,e,r,i){return new n(t,1,e,j.min(),r,i,0)}static newNoDocument(t,e){return new n(t,2,e,j.min(),j.min(),Wt.empty(),0)}static newUnknownDocument(t,e){return new n(t,3,e,j.min(),j.min(),Wt.empty(),2)}convertToFoundDocument(t,e){return!this.createTime.isEqual(j.min())||this.documentType!==2&&this.documentType!==0||(this.createTime=t),this.version=t,this.documentType=1,this.data=e,this.documentState=0,this}convertToNoDocument(t){return this.version=t,this.documentType=2,this.data=Wt.empty(),this.documentState=0,this}convertToUnknownDocument(t){return this.version=t,this.documentType=3,this.data=Wt.empty(),this.documentState=2,this}setHasCommittedMutations(){return this.documentState=2,this}setHasLocalMutations(){return this.documentState=1,this.version=j.min(),this}setReadTime(t){return this.readTime=t,this}get hasLocalMutations(){return this.documentState===1}get hasCommittedMutations(){return this.documentState===2}get hasPendingWrites(){return this.hasLocalMutations||this.hasCommittedMutations}isValidDocument(){return this.documentType!==0}isFoundDocument(){return this.documentType===1}isNoDocument(){return this.documentType===2}isUnknownDocument(){return this.documentType===3}isEqual(t){return t instanceof n&&this.key.isEqual(t.key)&&this.version.isEqual(t.version)&&this.documentType===t.documentType&&this.documentState===t.documentState&&this.data.isEqual(t.data)}mutableCopy(){return new n(this.key,this.documentType,this.version,this.readTime,this.createTime,this.data.clone(),this.documentState)}toString(){return"Document(".concat(this.key,", ").concat(this.version,", ").concat(JSON.stringify(this.data.value),", {createTime: ").concat(this.createTime,"}), {documentType: ").concat(this.documentType,"}), {documentState: ").concat(this.documentState,"})")}};var Ye=class{constructor(t,e){this.position=t,this.inclusive=e}};function Fu(n,t,e){let r=0;for(let i=0;i<n.position.length;i++){let o=t[i],a=n.position[i];if(o.field.isKeyField()?r=B.comparator(B.fromName(a.referenceValue),e.key):r=Je(a,e.data.field(o.field)),o.dir==="desc"&&(r*=-1),r!==0)break}return r}function Mu(n,t){if(n===null)return t===null;if(t===null||n.inclusive!==t.inclusive||n.position.length!==t.position.length)return!1;for(let e=0;e<n.position.length;e++)if(!Ft(n.position[e],t.position[e]))return!1;return!0}var Ze=class{constructor(t,e="asc"){this.field=t,this.dir=e}};function Dp(n,t){return n.dir===t.dir&&n.field.isEqual(t.field)}var ei=class{},at=class n extends ei{constructor(t,e,r){super(),this.field=t,this.op=e,this.value=r}static create(t,e,r){return t.isKeyField()?e==="in"||e==="not-in"?this.createKeyFieldInFilter(t,e,r):new Js(t,e,r):e==="array-contains"?new Zs(t,r):e==="in"?new to(t,r):e==="not-in"?new eo(t,r):e==="array-contains-any"?new no(t,r):new n(t,e,r)}static createKeyFieldInFilter(t,e,r){return e==="in"?new Xs(t,r):new Ys(t,r)}matches(t){let e=t.data.field(this.field);return this.op==="!="?e!==null&&e.nullValue===void 0&&this.matchesComparison(Je(e,this.value)):e!==null&&he(this.value)===he(e)&&this.matchesComparison(Je(e,this.value))}matchesComparison(t){switch(this.op){case"<":return t<0;case"<=":return t<=0;case"==":return t===0;case"!=":return t!==0;case">":return t>0;case">=":return t>=0;default:return q(47266,{operator:this.op})}}isInequality(){return["<","<=",">",">=","!=","not-in"].indexOf(this.op)>=0}getFlattenedFilters(){return[this]}getFilters(){return[this]}},Mt=class n extends ei{constructor(t,e){super(),this.filters=t,this.op=e,this.he=null}static create(t,e){return new n(t,e)}matches(t){return $l(this)?this.filters.find(e=>!e.matches(t))===void 0:this.filters.find(e=>e.matches(t))!==void 0}getFlattenedFilters(){return this.he!==null||(this.he=this.filters.reduce((t,e)=>t.concat(e.getFlattenedFilters()),[])),this.he}getFilters(){return Object.assign([],this.filters)}};function $l(n){return n.op==="and"}function ql(n){return Np(n)&&$l(n)}function Np(n){for(let t of n.filters)if(t instanceof Mt)return!1;return!0}function Qs(n){if(n instanceof at)return n.field.canonicalString()+n.op.toString()+Xe(n.value);if(ql(n))return n.filters.map(t=>Qs(t)).join(",");{let t=n.filters.map(e=>Qs(e)).join(",");return"".concat(n.op,"(").concat(t,")")}}function jl(n,t){return n instanceof at?function(r,i){return i instanceof at&&r.op===i.op&&r.field.isEqual(i.field)&&Ft(r.value,i.value)}(n,t):n instanceof Mt?function(r,i){return i instanceof Mt&&r.op===i.op&&r.filters.length===i.filters.length?r.filters.reduce((o,a,l)=>o&&jl(a,i.filters[l]),!0):!1}(n,t):void q(19439)}function zl(n){return n instanceof at?function(e){return"".concat(e.field.canonicalString()," ").concat(e.op," ").concat(Xe(e.value))}(n):n instanceof Mt?function(e){return e.op.toString()+" {"+e.getFilters().map(zl).join(" ,")+"}"}(n):"Filter"}var Js=class extends at{constructor(t,e,r){super(t,e,r),this.key=B.fromName(r.referenceValue)}matches(t){let e=B.comparator(t.key,this.key);return this.matchesComparison(e)}},Xs=class extends at{constructor(t,e){super(t,"in",e),this.keys=Gl("in",e)}matches(t){return this.keys.some(e=>e.isEqual(t.key))}},Ys=class extends at{constructor(t,e){super(t,"not-in",e),this.keys=Gl("not-in",e)}matches(t){return!this.keys.some(e=>e.isEqual(t.key))}};function Gl(n,t){var e;return(((e=t.arrayValue)===null||e===void 0?void 0:e.values)||[]).map(r=>B.fromName(r.referenceValue))}var Zs=class extends at{constructor(t,e){super(t,"array-contains",e)}matches(t){let e=t.data.field(this.field);return pa(e)&&Wn(e.arrayValue,this.value)}},to=class extends at{constructor(t,e){super(t,"in",e)}matches(t){let e=t.data.field(this.field);return e!==null&&Wn(this.value.arrayValue,e)}},eo=class extends at{constructor(t,e){super(t,"not-in",e)}matches(t){if(Wn(this.value.arrayValue,{nullValue:"NULL_VALUE"}))return!1;let e=t.data.field(this.field);return e!==null&&e.nullValue===void 0&&!Wn(this.value.arrayValue,e)}},no=class extends at{constructor(t,e){super(t,"array-contains-any",e)}matches(t){let e=t.data.field(this.field);return!(!pa(e)||!e.arrayValue.values)&&e.arrayValue.values.some(r=>Wn(this.value.arrayValue,r))}};var ro=class{constructor(t,e=null,r=[],i=[],o=null,a=null,l=null){this.path=t,this.collectionGroup=e,this.orderBy=r,this.filters=i,this.limit=o,this.startAt=a,this.endAt=l,this.Pe=null}};function Bu(n,t=null,e=[],r=[],i=null,o=null,a=null){return new ro(n,t,e,r,i,o,a)}function ma(n){let t=H(n);if(t.Pe===null){let e=t.path.canonicalString();t.collectionGroup!==null&&(e+="|cg:"+t.collectionGroup),e+="|f:",e+=t.filters.map(r=>Qs(r)).join(","),e+="|ob:",e+=t.orderBy.map(r=>function(o){return o.field.canonicalString()+o.dir}(r)).join(","),Ii(t.limit)||(e+="|l:",e+=t.limit),t.startAt&&(e+="|lb:",e+=t.startAt.inclusive?"b:":"a:",e+=t.startAt.position.map(r=>Xe(r)).join(",")),t.endAt&&(e+="|ub:",e+=t.endAt.inclusive?"a:":"b:",e+=t.endAt.position.map(r=>Xe(r)).join(",")),t.Pe=e}return t.Pe}function ga(n,t){if(n.limit!==t.limit||n.orderBy.length!==t.orderBy.length)return!1;for(let e=0;e<n.orderBy.length;e++)if(!Dp(n.orderBy[e],t.orderBy[e]))return!1;if(n.filters.length!==t.filters.length)return!1;for(let e=0;e<n.filters.length;e++)if(!jl(n.filters[e],t.filters[e]))return!1;return n.collectionGroup===t.collectionGroup&&!!n.path.isEqual(t.path)&&!!Mu(n.startAt,t.startAt)&&Mu(n.endAt,t.endAt)}function io(n){return B.isDocumentKey(n.path)&&n.collectionGroup===null&&n.filters.length===0}var tn=class{constructor(t,e=null,r=[],i=[],o=null,a="F",l=null,h=null){this.path=t,this.collectionGroup=e,this.explicitOrderBy=r,this.filters=i,this.limit=o,this.limitType=a,this.startAt=l,this.endAt=h,this.Te=null,this.Ie=null,this.de=null,this.startAt,this.endAt}};function Op(n,t,e,r,i,o,a,l){return new tn(n,t,e,r,i,o,a,l)}function ya(n){return new tn(n)}function Uu(n){return n.filters.length===0&&n.limit===null&&n.startAt==null&&n.endAt==null&&(n.explicitOrderBy.length===0||n.explicitOrderBy.length===1&&n.explicitOrderBy[0].field.isKeyField())}function Lp(n){return n.collectionGroup!==null}function Un(n){let t=H(n);if(t.Te===null){t.Te=[];let e=new Set;for(let o of t.explicitOrderBy)t.Te.push(o),e.add(o.field.canonicalString());let r=t.explicitOrderBy.length>0?t.explicitOrderBy[t.explicitOrderBy.length-1].dir:"asc";(function(a){let l=new ut(Ct.comparator);return a.filters.forEach(h=>{h.getFlattenedFilters().forEach(f=>{f.isInequality()&&(l=l.add(f.field))})}),l})(t).forEach(o=>{e.has(o.canonicalString())||o.isKeyField()||t.Te.push(new Ze(o,r))}),e.has(Ct.keyField().canonicalString())||t.Te.push(new Ze(Ct.keyField(),r))}return t.Te}function Lt(n){let t=H(n);return t.Ie||(t.Ie=Fp(t,Un(n))),t.Ie}function Fp(n,t){if(n.limitType==="F")return Bu(n.path,n.collectionGroup,t,n.filters,n.limit,n.startAt,n.endAt);{t=t.map(i=>{let o=i.dir==="desc"?"asc":"desc";return new Ze(i.field,o)});let e=n.endAt?new Ye(n.endAt.position,n.endAt.inclusive):null,r=n.startAt?new Ye(n.startAt.position,n.startAt.inclusive):null;return Bu(n.path,n.collectionGroup,t,n.filters,n.limit,e,r)}}function so(n,t,e){return new tn(n.path,n.collectionGroup,n.explicitOrderBy.slice(),n.filters.slice(),t,e,n.startAt,n.endAt)}function Ai(n,t){return ga(Lt(n),Lt(t))&&n.limitType===t.limitType}function Kl(n){return"".concat(ma(Lt(n)),"|lt:").concat(n.limitType)}function Fe(n){return"Query(target=".concat(function(e){let r=e.path.canonicalString();return e.collectionGroup!==null&&(r+=" collectionGroup="+e.collectionGroup),e.filters.length>0&&(r+=", filters: [".concat(e.filters.map(i=>zl(i)).join(", "),"]")),Ii(e.limit)||(r+=", limit: "+e.limit),e.orderBy.length>0&&(r+=", orderBy: [".concat(e.orderBy.map(i=>function(a){return"".concat(a.field.canonicalString()," (").concat(a.dir,")")}(i)).join(", "),"]")),e.startAt&&(r+=", startAt: ",r+=e.startAt.inclusive?"b:":"a:",r+=e.startAt.position.map(i=>Xe(i)).join(",")),e.endAt&&(r+=", endAt: ",r+=e.endAt.inclusive?"a:":"b:",r+=e.endAt.position.map(i=>Xe(i)).join(",")),"Target(".concat(r,")")}(Lt(n)),"; limitType=").concat(n.limitType,")")}function xi(n,t){return t.isFoundDocument()&&function(r,i){let o=i.key.path;return r.collectionGroup!==null?i.key.hasCollectionId(r.collectionGroup)&&r.path.isPrefixOf(o):B.isDocumentKey(r.path)?r.path.isEqual(o):r.path.isImmediateParentOf(o)}(n,t)&&function(r,i){for(let o of Un(r))if(!o.field.isKeyField()&&i.data.field(o.field)===null)return!1;return!0}(n,t)&&function(r,i){for(let o of r.filters)if(!o.matches(i))return!1;return!0}(n,t)&&function(r,i){return!(r.startAt&&!function(a,l,h){let f=Fu(a,l,h);return a.inclusive?f<=0:f<0}(r.startAt,Un(r),i)||r.endAt&&!function(a,l,h){let f=Fu(a,l,h);return a.inclusive?f>=0:f>0}(r.endAt,Un(r),i))}(n,t)}function Mp(n){return n.collectionGroup||(n.path.length%2==1?n.path.lastSegment():n.path.get(n.path.length-2))}function Hl(n){return(t,e)=>{let r=!1;for(let i of Un(n)){let o=Bp(i,t,e);if(o!==0)return o;r=r||i.field.isKeyField()}return 0}}function Bp(n,t,e){let r=n.field.isKeyField()?B.comparator(t.key,e.key):function(o,a,l){let h=a.data.field(o),f=l.data.field(o);return h!==null&&f!==null?Je(h,f):q(42886)}(n.field,t,e);switch(n.dir){case"asc":return r;case"desc":return-1*r;default:return q(19790,{direction:n.dir})}}var Yt=class{constructor(t,e){this.mapKeyFn=t,this.equalsFn=e,this.inner={},this.innerSize=0}get(t){let e=this.mapKeyFn(t),r=this.inner[e];if(r!==void 0){for(let[i,o]of r)if(this.equalsFn(i,t))return o}}has(t){return this.get(t)!==void 0}set(t,e){let r=this.mapKeyFn(t),i=this.inner[r];if(i===void 0)return this.inner[r]=[[t,e]],void this.innerSize++;for(let o=0;o<i.length;o++)if(this.equalsFn(i[o][0],t))return void(i[o]=[t,e]);i.push([t,e]),this.innerSize++}delete(t){let e=this.mapKeyFn(t),r=this.inner[e];if(r===void 0)return!1;for(let i=0;i<r.length;i++)if(this.equalsFn(r[i][0],t))return r.length===1?delete this.inner[e]:r.splice(i,1),this.innerSize--,!0;return!1}forEach(t){cr(this.inner,(e,r)=>{for(let[i,o]of r)t(i,o)})}isEmpty(){return Cp(this.inner)}size(){return this.innerSize}};var Up=new rt(B.comparator);function de(){return Up}var Wl=new rt(B.comparator);function Mn(...n){let t=Wl;for(let e of n)t=t.insert(e.key,e);return t}function $p(n){let t=Wl;return n.forEach((e,r)=>t=t.insert(e,r.overlayedDocument)),t}function Ee(){return $n()}function Ql(){return $n()}function $n(){return new Yt(n=>n.toString(),(n,t)=>n.isEqual(t))}var cy=new rt(B.comparator),qp=new ut(B.comparator);function W(...n){let t=qp;for(let e of n)t=t.add(e);return t}var jp=new ut(z);function zp(){return jp}function Gp(n,t){if(n.useProto3Json){if(isNaN(t))return{doubleValue:"NaN"};if(t===1/0)return{doubleValue:"Infinity"};if(t===-1/0)return{doubleValue:"-Infinity"}}return{doubleValue:Jr(t)?"-0":t}}function Kp(n){return{integerValue:""+n}}var en=class{constructor(){this._=void 0}};function Hp(n,t,e){return n instanceof Qn?function(i,o){let a={fields:{[Dl]:{stringValue:Vl},[Ol]:{timestampValue:{seconds:i.seconds,nanos:i.nanoseconds}}}};return o&&fa(o)&&(o=Ti(o)),o&&(a.fields[Nl]=o),{mapValue:a}}(e,t):n instanceof nn?Jl(n,t):n instanceof rn?Xl(n,t):function(i,o){let a=Qp(i,o),l=$u(a)+$u(i.Ee);return Ws(a)&&Ws(i.Ee)?Kp(l):Gp(i.serializer,l)}(n,t)}function Wp(n,t,e){return n instanceof nn?Jl(n,t):n instanceof rn?Xl(n,t):e}function Qp(n,t){return n instanceof Jn?function(r){return Ws(r)||function(o){return!!o&&"doubleValue"in o}(r)}(t)?t:{integerValue:0}:null}var Qn=class extends en{},nn=class extends en{constructor(t){super(),this.elements=t}};function Jl(n,t){let e=Yl(t);for(let r of n.elements)e.some(i=>Ft(i,r))||e.push(r);return{arrayValue:{values:e}}}var rn=class extends en{constructor(t){super(),this.elements=t}};function Xl(n,t){let e=Yl(t);for(let r of n.elements)e=e.filter(i=>!Ft(i,r));return{arrayValue:{values:e}}}var Jn=class extends en{constructor(t,e){super(),this.serializer=t,this.Ee=e}};function $u(n){return Z(n.integerValue||n.doubleValue)}function Yl(n){return pa(n)&&n.arrayValue.values?n.arrayValue.values.slice():[]}function Jp(n,t){return n.field.isEqual(t.field)&&function(r,i){return r instanceof nn&&i instanceof nn||r instanceof rn&&i instanceof rn?We(r.elements,i.elements,Ft):r instanceof Jn&&i instanceof Jn?Ft(r.Ee,i.Ee):r instanceof Qn&&i instanceof Qn}(n.transform,t.transform)}var qn=class n{constructor(t,e){this.updateTime=t,this.exists=e}static none(){return new n}static exists(t){return new n(void 0,t)}static updateTime(t){return new n(t)}get isNone(){return this.updateTime===void 0&&this.exists===void 0}isEqual(t){return this.exists===t.exists&&(this.updateTime?!!t.updateTime&&this.updateTime.isEqual(t.updateTime):!t.updateTime)}};function Kr(n,t){return n.updateTime!==void 0?t.isFoundDocument()&&t.version.isEqual(n.updateTime):n.exists===void 0||n.exists===t.isFoundDocument()}var Xn=class{};function Zl(n,t){if(!n.hasLocalMutations||t&&t.fields.length===0)return null;if(t===null)return n.isNoDocument()?new oo(n.key,qn.none()):new Yn(n.key,n.data,qn.none());{let e=n.data,r=Wt.empty(),i=new ut(Ct.comparator);for(let o of t.fields)if(!i.has(o)){let a=e.field(o);a===null&&o.length>1&&(o=o.popLast(),a=e.field(o)),a===null?r.delete(o):r.set(o,a),i=i.add(o)}return new sn(n.key,r,new be(i.toArray()),qn.none())}}function Xp(n,t,e){n instanceof Yn?function(i,o,a){let l=i.value.clone(),h=ju(i.fieldTransforms,o,a.transformResults);l.setAll(h),o.convertToFoundDocument(a.version,l).setHasCommittedMutations()}(n,t,e):n instanceof sn?function(i,o,a){if(!Kr(i.precondition,o))return void o.convertToUnknownDocument(a.version);let l=ju(i.fieldTransforms,o,a.transformResults),h=o.data;h.setAll(th(i)),h.setAll(l),o.convertToFoundDocument(a.version,h).setHasCommittedMutations()}(n,t,e):function(i,o,a){o.convertToNoDocument(a.version).setHasCommittedMutations()}(0,t,e)}function jn(n,t,e,r){return n instanceof Yn?function(o,a,l,h){if(!Kr(o.precondition,a))return l;let f=o.value.clone(),y=zu(o.fieldTransforms,h,a);return f.setAll(y),a.convertToFoundDocument(a.version,f).setHasLocalMutations(),null}(n,t,e,r):n instanceof sn?function(o,a,l,h){if(!Kr(o.precondition,a))return l;let f=zu(o.fieldTransforms,h,a),y=a.data;return y.setAll(th(o)),y.setAll(f),a.convertToFoundDocument(a.version,y).setHasLocalMutations(),l===null?null:l.unionWith(o.fieldMask.fields).unionWith(o.fieldTransforms.map(v=>v.field))}(n,t,e,r):function(o,a,l){return Kr(o.precondition,a)?(a.convertToNoDocument(a.version).setHasLocalMutations(),null):l}(n,t,e)}function qu(n,t){return n.type===t.type&&!!n.key.isEqual(t.key)&&!!n.precondition.isEqual(t.precondition)&&!!function(r,i){return r===void 0&&i===void 0||!(!r||!i)&&We(r,i,(o,a)=>Jp(o,a))}(n.fieldTransforms,t.fieldTransforms)&&(n.type===0?n.value.isEqual(t.value):n.type!==1||n.data.isEqual(t.data)&&n.fieldMask.isEqual(t.fieldMask))}var Yn=class extends Xn{constructor(t,e,r,i=[]){super(),this.key=t,this.value=e,this.precondition=r,this.fieldTransforms=i,this.type=0}getFieldMask(){return null}},sn=class extends Xn{constructor(t,e,r,i,o=[]){super(),this.key=t,this.data=e,this.fieldMask=r,this.precondition=i,this.fieldTransforms=o,this.type=1}getFieldMask(){return this.fieldMask}};function th(n){let t=new Map;return n.fieldMask.fields.forEach(e=>{if(!e.isEmpty()){let r=n.data.field(e);t.set(e,r)}}),t}function ju(n,t,e){let r=new Map;tt(n.length===e.length,32656,{Ae:e.length,Re:n.length});for(let i=0;i<e.length;i++){let o=n[i],a=o.transform,l=t.data.field(o.field);r.set(o.field,Wp(a,l,e[i]))}return r}function zu(n,t,e){let r=new Map;for(let i of n){let o=i.transform,a=e.data.field(i.field);r.set(i.field,Hp(o,a,t))}return r}var oo=class extends Xn{constructor(t,e){super(),this.key=t,this.precondition=e,this.type=2,this.fieldTransforms=[]}getFieldMask(){return null}};var ao=class{constructor(t,e,r,i){this.batchId=t,this.localWriteTime=e,this.baseMutations=r,this.mutations=i}applyToRemoteDocument(t,e){let r=e.mutationResults;for(let i=0;i<this.mutations.length;i++){let o=this.mutations[i];o.key.isEqual(t.key)&&Xp(o,t,r[i])}}applyToLocalView(t,e){for(let r of this.baseMutations)r.key.isEqual(t.key)&&(e=jn(r,t,e,this.localWriteTime));for(let r of this.mutations)r.key.isEqual(t.key)&&(e=jn(r,t,e,this.localWriteTime));return e}applyToLocalDocumentSet(t,e){let r=Ql();return this.mutations.forEach(i=>{let o=t.get(i.key),a=o.overlayedDocument,l=this.applyToLocalView(a,o.mutatedFields);l=e.has(i.key)?null:l;let h=Zl(a,l);h!==null&&r.set(i.key,h),a.isValidDocument()||a.convertToNoDocument(j.min())}),r}keys(){return this.mutations.reduce((t,e)=>t.add(e.key),W())}isEqual(t){return this.batchId===t.batchId&&We(this.mutations,t.mutations,(e,r)=>qu(e,r))&&We(this.baseMutations,t.baseMutations,(e,r)=>qu(e,r))}};var co=class{constructor(t,e){this.largestBatchId=t,this.mutation=e}getKey(){return this.mutation.key}isEqual(t){return t!==null&&this.mutation===t.mutation}toString(){return"Overlay{\n      largestBatchId: ".concat(this.largestBatchId,",\n      mutation: ").concat(this.mutation.toString(),"\n    }")}};var uo=class{constructor(t,e){this.count=t,this.unchangedNames=e}};var it,K;function eh(n){if(n===void 0)return Qt("GRPC error has no .code"),V.UNKNOWN;switch(n){case it.OK:return V.OK;case it.CANCELLED:return V.CANCELLED;case it.UNKNOWN:return V.UNKNOWN;case it.DEADLINE_EXCEEDED:return V.DEADLINE_EXCEEDED;case it.RESOURCE_EXHAUSTED:return V.RESOURCE_EXHAUSTED;case it.INTERNAL:return V.INTERNAL;case it.UNAVAILABLE:return V.UNAVAILABLE;case it.UNAUTHENTICATED:return V.UNAUTHENTICATED;case it.INVALID_ARGUMENT:return V.INVALID_ARGUMENT;case it.NOT_FOUND:return V.NOT_FOUND;case it.ALREADY_EXISTS:return V.ALREADY_EXISTS;case it.PERMISSION_DENIED:return V.PERMISSION_DENIED;case it.FAILED_PRECONDITION:return V.FAILED_PRECONDITION;case it.ABORTED:return V.ABORTED;case it.OUT_OF_RANGE:return V.OUT_OF_RANGE;case it.UNIMPLEMENTED:return V.UNIMPLEMENTED;case it.DATA_LOSS:return V.DATA_LOSS;default:return q(39323,{code:n})}}(K=it||(it={}))[K.OK=0]="OK",K[K.CANCELLED=1]="CANCELLED",K[K.UNKNOWN=2]="UNKNOWN",K[K.INVALID_ARGUMENT=3]="INVALID_ARGUMENT",K[K.DEADLINE_EXCEEDED=4]="DEADLINE_EXCEEDED",K[K.NOT_FOUND=5]="NOT_FOUND",K[K.ALREADY_EXISTS=6]="ALREADY_EXISTS",K[K.PERMISSION_DENIED=7]="PERMISSION_DENIED",K[K.UNAUTHENTICATED=16]="UNAUTHENTICATED",K[K.RESOURCE_EXHAUSTED=8]="RESOURCE_EXHAUSTED",K[K.FAILED_PRECONDITION=9]="FAILED_PRECONDITION",K[K.ABORTED=10]="ABORTED",K[K.OUT_OF_RANGE=11]="OUT_OF_RANGE",K[K.UNIMPLEMENTED=12]="UNIMPLEMENTED",K[K.INTERNAL=13]="INTERNAL",K[K.UNAVAILABLE=14]="UNAVAILABLE",K[K.DATA_LOSS=15]="DATA_LOSS";var Gu=null;var Yp=new Kt([4294967295,4294967295],0);function Ku(n){let t=yl().encode(n),e=new xs;return e.update(t),new Uint8Array(e.digest())}function Hu(n){let t=new DataView(n.buffer),e=t.getUint32(0,!0),r=t.getUint32(4,!0),i=t.getUint32(8,!0),o=t.getUint32(12,!0);return[new Kt([e,r],0),new Kt([i,o],0)]}var lo=class n{constructor(t,e,r){if(this.bitmap=t,this.padding=e,this.hashCount=r,e<0||e>=8)throw new Ie("Invalid padding: ".concat(e));if(r<0)throw new Ie("Invalid hash count: ".concat(r));if(t.length>0&&this.hashCount===0)throw new Ie("Invalid hash count: ".concat(r));if(t.length===0&&e!==0)throw new Ie("Invalid padding when bitmap length is 0: ".concat(e));this.fe=8*t.length-e,this.ge=Kt.fromNumber(this.fe)}pe(t,e,r){let i=t.add(e.multiply(Kt.fromNumber(r)));return i.compare(Yp)===1&&(i=new Kt([i.getBits(0),i.getBits(1)],0)),i.modulo(this.ge).toNumber()}ye(t){return!!(this.bitmap[Math.floor(t/8)]&1<<t%8)}mightContain(t){if(this.fe===0)return!1;let e=Ku(t),[r,i]=Hu(e);for(let o=0;o<this.hashCount;o++){let a=this.pe(r,i,o);if(!this.ye(a))return!1}return!0}static create(t,e,r){let i=t%8==0?0:8-t%8,o=new Uint8Array(Math.ceil(t/8)),a=new n(o,i,e);return r.forEach(l=>a.insert(l)),a}insert(t){if(this.fe===0)return;let e=Ku(t),[r,i]=Hu(e);for(let o=0;o<this.hashCount;o++){let a=this.pe(r,i,o);this.we(a)}}we(t){let e=Math.floor(t/8),r=t%8;this.bitmap[e]|=1<<r}},Ie=class extends Error{constructor(){super(...arguments),this.name="BloomFilterError"}};var ni=class n{constructor(t,e,r,i,o){this.snapshotVersion=t,this.targetChanges=e,this.targetMismatches=r,this.documentUpdates=i,this.resolvedLimboDocuments=o}static createSynthesizedRemoteEventForCurrentChange(t,e,r){let i=new Map;return i.set(t,Zn.createSynthesizedTargetChangeForCurrentChange(t,e,r)),new n(j.min(),i,new rt(z),de(),W())}},Zn=class n{constructor(t,e,r,i,o){this.resumeToken=t,this.current=e,this.addedDocuments=r,this.modifiedDocuments=i,this.removedDocuments=o}static createSynthesizedTargetChangeForCurrentChange(t,e,r){return new n(r,e,W(),W(),W())}};var $e=class{constructor(t,e,r,i){this.Se=t,this.removedTargetIds=e,this.key=r,this.be=i}},ri=class{constructor(t,e){this.targetId=t,this.De=e}},ii=class{constructor(t,e,r=_t.EMPTY_BYTE_STRING,i=null){this.state=t,this.targetIds=e,this.resumeToken=r,this.cause=i}},si=class{constructor(){this.ve=0,this.Ce=Wu(),this.Fe=_t.EMPTY_BYTE_STRING,this.Me=!1,this.xe=!0}get current(){return this.Me}get resumeToken(){return this.Fe}get Oe(){return this.ve!==0}get Ne(){return this.xe}Be(t){t.approximateByteSize()>0&&(this.xe=!0,this.Fe=t)}Le(){let t=W(),e=W(),r=W();return this.Ce.forEach((i,o)=>{switch(o){case 0:t=t.add(i);break;case 2:e=e.add(i);break;case 1:r=r.add(i);break;default:q(38017,{changeType:o})}}),new Zn(this.Fe,this.Me,t,e,r)}ke(){this.xe=!1,this.Ce=Wu()}qe(t,e){this.xe=!0,this.Ce=this.Ce.insert(t,e)}Qe(t){this.xe=!0,this.Ce=this.Ce.remove(t)}$e(){this.ve+=1}Ue(){this.ve-=1,tt(this.ve>=0,3241,{ve:this.ve})}Ke(){this.xe=!0,this.Me=!0}},ho=class{constructor(t){this.We=t,this.Ge=new Map,this.ze=de(),this.je=qr(),this.Je=qr(),this.He=new rt(z)}Ye(t){for(let e of t.Se)t.be&&t.be.isFoundDocument()?this.Ze(e,t.be):this.Xe(e,t.key,t.be);for(let e of t.removedTargetIds)this.Xe(e,t.key,t.be)}et(t){this.forEachTarget(t,e=>{let r=this.tt(e);switch(t.state){case 0:this.nt(e)&&r.Be(t.resumeToken);break;case 1:r.Ue(),r.Oe||r.ke(),r.Be(t.resumeToken);break;case 2:r.Ue(),r.Oe||this.removeTarget(e);break;case 3:this.nt(e)&&(r.Ke(),r.Be(t.resumeToken));break;case 4:this.nt(e)&&(this.rt(e),r.Be(t.resumeToken));break;default:q(56790,{state:t.state})}})}forEachTarget(t,e){t.targetIds.length>0?t.targetIds.forEach(e):this.Ge.forEach((r,i)=>{this.nt(i)&&e(i)})}it(t){let e=t.targetId,r=t.De.count,i=this.st(e);if(i){let o=i.target;if(io(o))if(r===0){let a=new B(o.path);this.Xe(e,a,Vt.newNoDocument(a,j.min()))}else tt(r===1,20013,{expectedCount:r});else{let a=this.ot(e);if(a!==r){let l=this._t(t),h=l?this.ut(l,t,a):1;if(h!==0){this.rt(e);let f=h===2?"TargetPurposeExistenceFilterMismatchBloom":"TargetPurposeExistenceFilterMismatch";this.He=this.He.insert(e,f)}Gu==null||Gu.ct(function(y,v,E,x,D){var N,k,P,O,R,M;let U={localCacheCount:y,existenceFilterCount:v.count,databaseId:E.database,projectId:E.projectId},$=v.unchangedNames;return $&&(U.bloomFilter={applied:D===0,hashCount:(N=$==null?void 0:$.hashCount)!==null&&N!==void 0?N:0,bitmapLength:(O=(P=(k=$==null?void 0:$.bits)===null||k===void 0?void 0:k.bitmap)===null||P===void 0?void 0:P.length)!==null&&O!==void 0?O:0,padding:(M=(R=$==null?void 0:$.bits)===null||R===void 0?void 0:R.padding)!==null&&M!==void 0?M:0,mightContain:b=>{var p;return(p=x==null?void 0:x.mightContain(b))!==null&&p!==void 0&&p}}),U}(a,t.De,this.We.lt(),l,h))}}}}_t(t){let e=t.De.unchangedNames;if(!e||!e.bits)return null;let{bits:{bitmap:r="",padding:i=0},hashCount:o=0}=e,a,l;try{a=Xt(r).toUint8Array()}catch(h){if(h instanceof Yr)return le("Decoding the base64 bloom filter in existence filter failed ("+h.message+"); ignoring the bloom filter and falling back to full re-query."),null;throw h}try{l=new lo(a,i,o)}catch(h){return le(h instanceof Ie?"BloomFilter error: ":"Applying bloom filter failed: ",h),null}return l.fe===0?null:l}ut(t,e,r){return e.De.count===r-this.ht(t,e.targetId)?0:2}ht(t,e){let r=this.We.getRemoteKeysForTarget(e),i=0;return r.forEach(o=>{let a=this.We.lt(),l="projects/".concat(a.projectId,"/databases/").concat(a.database,"/documents/").concat(o.path.canonicalString());t.mightContain(l)||(this.Xe(e,o,null),i++)}),i}Pt(t){let e=new Map;this.Ge.forEach((o,a)=>{let l=this.st(a);if(l){if(o.current&&io(l.target)){let h=new B(l.target.path);this.Tt(h).has(a)||this.It(a,h)||this.Xe(a,h,Vt.newNoDocument(h,t))}o.Ne&&(e.set(a,o.Le()),o.ke())}});let r=W();this.Je.forEach((o,a)=>{let l=!0;a.forEachWhile(h=>{let f=this.st(h);return!f||f.purpose==="TargetPurposeLimboResolution"||(l=!1,!1)}),l&&(r=r.add(o))}),this.ze.forEach((o,a)=>a.setReadTime(t));let i=new ni(t,e,this.He,this.ze,r);return this.ze=de(),this.je=qr(),this.Je=qr(),this.He=new rt(z),i}Ze(t,e){if(!this.nt(t))return;let r=this.It(t,e.key)?2:0;this.tt(t).qe(e.key,r),this.ze=this.ze.insert(e.key,e),this.je=this.je.insert(e.key,this.Tt(e.key).add(t)),this.Je=this.Je.insert(e.key,this.dt(e.key).add(t))}Xe(t,e,r){if(!this.nt(t))return;let i=this.tt(t);this.It(t,e)?i.qe(e,1):i.Qe(e),this.Je=this.Je.insert(e,this.dt(e).delete(t)),this.Je=this.Je.insert(e,this.dt(e).add(t)),r&&(this.ze=this.ze.insert(e,r))}removeTarget(t){this.Ge.delete(t)}ot(t){let e=this.tt(t).Le();return this.We.getRemoteKeysForTarget(t).size+e.addedDocuments.size-e.removedDocuments.size}$e(t){this.tt(t).$e()}tt(t){let e=this.Ge.get(t);return e||(e=new si,this.Ge.set(t,e)),e}dt(t){let e=this.Je.get(t);return e||(e=new ut(z),this.Je=this.Je.insert(t,e)),e}Tt(t){let e=this.je.get(t);return e||(e=new ut(z),this.je=this.je.insert(t,e)),e}nt(t){let e=this.st(t)!==null;return e||L("WatchChangeAggregator","Detected inactive target",t),e}st(t){let e=this.Ge.get(t);return e&&e.Oe?null:this.We.Et(t)}rt(t){this.Ge.set(t,new si),this.We.getRemoteKeysForTarget(t).forEach(e=>{this.Xe(t,e,null)})}It(t,e){return this.We.getRemoteKeysForTarget(t).has(e)}};function qr(){return new rt(B.comparator)}function Wu(){return new rt(B.comparator)}var Zp={asc:"ASCENDING",desc:"DESCENDING"},tm={"<":"LESS_THAN","<=":"LESS_THAN_OR_EQUAL",">":"GREATER_THAN",">=":"GREATER_THAN_OR_EQUAL","==":"EQUAL","!=":"NOT_EQUAL","array-contains":"ARRAY_CONTAINS",in:"IN","not-in":"NOT_IN","array-contains-any":"ARRAY_CONTAINS_ANY"},em={and:"AND",or:"OR"},fo=class{constructor(t,e){this.databaseId=t,this.useProto3Json=e}};function po(n,t){return n.useProto3Json||Ii(t)?t:{value:t}}function nm(n,t){return n.useProto3Json?"".concat(new Date(1e3*t.seconds).toISOString().replace(/\.\d*/,"").replace("Z",""),".").concat(("000000000"+t.nanoseconds).slice(-9),"Z"):{seconds:""+t.seconds,nanos:t.nanoseconds}}function rm(n,t){return n.useProto3Json?t.toBase64():t.toUint8Array()}function qe(n){return tt(!!n,49232),j.fromTimestamp(function(e){let r=Jt(e);return new Et(r.seconds,r.nanos)}(n))}function im(n,t){return mo(n,t).canonicalString()}function mo(n,t){let e=function(i){return new nt(["projects",i.projectId,"databases",i.database])}(n).child("documents");return t===void 0?e:e.child(t)}function nh(n){let t=nt.fromString(n);return tt(ah(t),10190,{key:t.toString()}),t}function Ds(n,t){let e=nh(t);if(e.get(1)!==n.databaseId.projectId)throw new F(V.INVALID_ARGUMENT,"Tried to deserialize key from different project: "+e.get(1)+" vs "+n.databaseId.projectId);if(e.get(3)!==n.databaseId.database)throw new F(V.INVALID_ARGUMENT,"Tried to deserialize key from different database: "+e.get(3)+" vs "+n.databaseId.database);return new B(ih(e))}function rh(n,t){return im(n.databaseId,t)}function sm(n){let t=nh(n);return t.length===4?nt.emptyPath():ih(t)}function Qu(n){return new nt(["projects",n.databaseId.projectId,"databases",n.databaseId.database]).canonicalString()}function ih(n){return tt(n.length>4&&n.get(4)==="documents",29091,{key:n.toString()}),n.popFirst(5)}function om(n,t){let e;if("targetChange"in t){t.targetChange;let r=function(f){return f==="NO_CHANGE"?0:f==="ADD"?1:f==="REMOVE"?2:f==="CURRENT"?3:f==="RESET"?4:q(39313,{state:f})}(t.targetChange.targetChangeType||"NO_CHANGE"),i=t.targetChange.targetIds||[],o=function(f,y){return f.useProto3Json?(tt(y===void 0||typeof y=="string",58123),_t.fromBase64String(y||"")):(tt(y===void 0||y instanceof Buffer||y instanceof Uint8Array,16193),_t.fromUint8Array(y||new Uint8Array))}(n,t.targetChange.resumeToken),a=t.targetChange.cause,l=a&&function(f){let y=f.code===void 0?V.UNKNOWN:eh(f.code);return new F(y,f.message||"")}(a);e=new ii(r,i,o,l||null)}else if("documentChange"in t){t.documentChange;let r=t.documentChange;r.document,r.document.name,r.document.updateTime;let i=Ds(n,r.document.name),o=qe(r.document.updateTime),a=r.document.createTime?qe(r.document.createTime):j.min(),l=new Wt({mapValue:{fields:r.document.fields}}),h=Vt.newFoundDocument(i,o,a,l),f=r.targetIds||[],y=r.removedTargetIds||[];e=new $e(f,y,h.key,h)}else if("documentDelete"in t){t.documentDelete;let r=t.documentDelete;r.document;let i=Ds(n,r.document),o=r.readTime?qe(r.readTime):j.min(),a=Vt.newNoDocument(i,o),l=r.removedTargetIds||[];e=new $e([],l,a.key,a)}else if("documentRemove"in t){t.documentRemove;let r=t.documentRemove;r.document;let i=Ds(n,r.document),o=r.removedTargetIds||[];e=new $e([],o,i,null)}else{if(!("filter"in t))return q(11601,{At:t});{t.filter;let r=t.filter;r.targetId;let{count:i=0,unchangedNames:o}=r,a=new uo(i,o),l=r.targetId;e=new ri(l,a)}}return e}function am(n,t){return{documents:[rh(n,t.path)]}}function cm(n,t){let e={structuredQuery:{}},r=t.path,i;t.collectionGroup!==null?(i=r,e.structuredQuery.from=[{collectionId:t.collectionGroup,allDescendants:!0}]):(i=r.popLast(),e.structuredQuery.from=[{collectionId:r.lastSegment()}]),e.parent=rh(n,i);let o=function(f){if(f.length!==0)return oh(Mt.create(f,"and"))}(t.filters);o&&(e.structuredQuery.where=o);let a=function(f){if(f.length!==0)return f.map(y=>function(E){return{field:Me(E.field),direction:hm(E.dir)}}(y))}(t.orderBy);a&&(e.structuredQuery.orderBy=a);let l=po(n,t.limit);return l!==null&&(e.structuredQuery.limit=l),t.startAt&&(e.structuredQuery.startAt=function(f){return{before:f.inclusive,values:f.position}}(t.startAt)),t.endAt&&(e.structuredQuery.endAt=function(f){return{before:!f.inclusive,values:f.position}}(t.endAt)),{Vt:e,parent:i}}function um(n){let t=sm(n.parent),e=n.structuredQuery,r=e.from?e.from.length:0,i=null;if(r>0){tt(r===1,65062);let y=e.from[0];y.allDescendants?i=y.collectionId:t=t.child(y.collectionId)}let o=[];e.where&&(o=function(v){let E=sh(v);return E instanceof Mt&&ql(E)?E.getFilters():[E]}(e.where));let a=[];e.orderBy&&(a=function(v){return v.map(E=>function(D){return new Ze(Be(D.field),function(k){switch(k){case"ASCENDING":return"asc";case"DESCENDING":return"desc";default:return}}(D.direction))}(E))}(e.orderBy));let l=null;e.limit&&(l=function(v){let E;return E=typeof v=="object"?v.value:v,Ii(E)?null:E}(e.limit));let h=null;e.startAt&&(h=function(v){let E=!!v.before,x=v.values||[];return new Ye(x,E)}(e.startAt));let f=null;return e.endAt&&(f=function(v){let E=!v.before,x=v.values||[];return new Ye(x,E)}(e.endAt)),Op(t,i,a,o,l,"F",h,f)}function lm(n,t){let e=function(i){switch(i){case"TargetPurposeListen":return null;case"TargetPurposeExistenceFilterMismatch":return"existence-filter-mismatch";case"TargetPurposeExistenceFilterMismatchBloom":return"existence-filter-mismatch-bloom";case"TargetPurposeLimboResolution":return"limbo-document";default:return q(28987,{purpose:i})}}(t.purpose);return e==null?null:{"goog-listen-tags":e}}function sh(n){return n.unaryFilter!==void 0?function(e){switch(e.unaryFilter.op){case"IS_NAN":let r=Be(e.unaryFilter.field);return at.create(r,"==",{doubleValue:NaN});case"IS_NULL":let i=Be(e.unaryFilter.field);return at.create(i,"==",{nullValue:"NULL_VALUE"});case"IS_NOT_NAN":let o=Be(e.unaryFilter.field);return at.create(o,"!=",{doubleValue:NaN});case"IS_NOT_NULL":let a=Be(e.unaryFilter.field);return at.create(a,"!=",{nullValue:"NULL_VALUE"});case"OPERATOR_UNSPECIFIED":return q(61313);default:return q(60726)}}(n):n.fieldFilter!==void 0?function(e){return at.create(Be(e.fieldFilter.field),function(i){switch(i){case"EQUAL":return"==";case"NOT_EQUAL":return"!=";case"GREATER_THAN":return">";case"GREATER_THAN_OR_EQUAL":return">=";case"LESS_THAN":return"<";case"LESS_THAN_OR_EQUAL":return"<=";case"ARRAY_CONTAINS":return"array-contains";case"IN":return"in";case"NOT_IN":return"not-in";case"ARRAY_CONTAINS_ANY":return"array-contains-any";case"OPERATOR_UNSPECIFIED":return q(58110);default:return q(50506)}}(e.fieldFilter.op),e.fieldFilter.value)}(n):n.compositeFilter!==void 0?function(e){return Mt.create(e.compositeFilter.filters.map(r=>sh(r)),function(i){switch(i){case"AND":return"and";case"OR":return"or";default:return q(1026)}}(e.compositeFilter.op))}(n):q(30097,{filter:n})}function hm(n){return Zp[n]}function dm(n){return tm[n]}function fm(n){return em[n]}function Me(n){return{fieldPath:n.canonicalString()}}function Be(n){return Ct.fromServerFormat(n.fieldPath)}function oh(n){return n instanceof at?function(e){if(e.op==="=="){if(Lu(e.value))return{unaryFilter:{field:Me(e.field),op:"IS_NAN"}};if(Ou(e.value))return{unaryFilter:{field:Me(e.field),op:"IS_NULL"}}}else if(e.op==="!="){if(Lu(e.value))return{unaryFilter:{field:Me(e.field),op:"IS_NOT_NAN"}};if(Ou(e.value))return{unaryFilter:{field:Me(e.field),op:"IS_NOT_NULL"}}}return{fieldFilter:{field:Me(e.field),op:dm(e.op),value:e.value}}}(n):n instanceof Mt?function(e){let r=e.getFilters().map(i=>oh(i));return r.length===1?r[0]:{compositeFilter:{op:fm(e.op),filters:r}}}(n):q(54877,{filter:n})}function ah(n){return n.length>=4&&n.get(0)==="projects"&&n.get(2)==="databases"}var tr=class n{constructor(t,e,r,i,o=j.min(),a=j.min(),l=_t.EMPTY_BYTE_STRING,h=null){this.target=t,this.targetId=e,this.purpose=r,this.sequenceNumber=i,this.snapshotVersion=o,this.lastLimboFreeSnapshotVersion=a,this.resumeToken=l,this.expectedCount=h}withSequenceNumber(t){return new n(this.target,this.targetId,this.purpose,t,this.snapshotVersion,this.lastLimboFreeSnapshotVersion,this.resumeToken,this.expectedCount)}withResumeToken(t,e){return new n(this.target,this.targetId,this.purpose,this.sequenceNumber,e,this.lastLimboFreeSnapshotVersion,t,null)}withExpectedCount(t){return new n(this.target,this.targetId,this.purpose,this.sequenceNumber,this.snapshotVersion,this.lastLimboFreeSnapshotVersion,this.resumeToken,t)}withLastLimboFreeSnapshotVersion(t){return new n(this.target,this.targetId,this.purpose,this.sequenceNumber,this.snapshotVersion,t,this.resumeToken,this.expectedCount)}};var go=class{constructor(t){this.gt=t}};function pm(n){let t=um({parent:n.parent,structuredQuery:n.structuredQuery});return n.limitType==="LAST"?so(t,t.limit,"L"):t}var oi=class{constructor(){}bt(t,e){this.Dt(t,e),e.vt()}Dt(t,e){if("nullValue"in t)this.Ct(e,5);else if("booleanValue"in t)this.Ct(e,10),e.Ft(t.booleanValue?1:0);else if("integerValue"in t)this.Ct(e,15),e.Ft(Z(t.integerValue));else if("doubleValue"in t){let r=Z(t.doubleValue);isNaN(r)?this.Ct(e,13):(this.Ct(e,15),Jr(r)?e.Ft(0):e.Ft(r))}else if("timestampValue"in t){let r=t.timestampValue;this.Ct(e,20),typeof r=="string"&&(r=Jt(r)),e.Mt("".concat(r.seconds||"")),e.Ft(r.nanos||0)}else if("stringValue"in t)this.xt(t.stringValue,e),this.Ot(e);else if("bytesValue"in t)this.Ct(e,30),e.Nt(Xt(t.bytesValue)),this.Ot(e);else if("referenceValue"in t)this.Bt(t.referenceValue,e);else if("geoPointValue"in t){let r=t.geoPointValue;this.Ct(e,45),e.Ft(r.latitude||0),e.Ft(r.longitude||0)}else"mapValue"in t?Ul(t)?this.Ct(e,Number.MAX_SAFE_INTEGER):Bl(t)?this.Lt(t.mapValue,e):(this.kt(t.mapValue,e),this.Ot(e)):"arrayValue"in t?(this.qt(t.arrayValue,e),this.Ot(e)):q(19022,{Qt:t})}xt(t,e){this.Ct(e,25),this.$t(t,e)}$t(t,e){e.Mt(t)}kt(t,e){let r=t.fields||{};this.Ct(e,55);for(let i of Object.keys(r))this.xt(i,e),this.Dt(r[i],e)}Lt(t,e){var r,i;let o=t.fields||{};this.Ct(e,53);let a=Hn,l=((i=(r=o[a].arrayValue)===null||r===void 0?void 0:r.values)===null||i===void 0?void 0:i.length)||0;this.Ct(e,15),e.Ft(Z(l)),this.xt(a,e),this.Dt(o[a],e)}qt(t,e){let r=t.values||[];this.Ct(e,50);for(let i of r)this.Dt(i,e)}Bt(t,e){this.Ct(e,37),B.fromName(t).path.forEach(r=>{this.Ct(e,60),this.$t(r,e)})}Ct(t,e){t.Ft(e)}Ot(t){t.Ft(2)}};oi.Ut=new oi;var yo=class{constructor(){this.Dn=new _o}addToCollectionParentIndex(t,e){return this.Dn.add(e),S.resolve()}getCollectionParents(t,e){return S.resolve(this.Dn.getEntries(e))}addFieldIndex(t,e){return S.resolve()}deleteFieldIndex(t,e){return S.resolve()}deleteAllFieldIndexes(t){return S.resolve()}createTargetIndexes(t,e){return S.resolve()}getDocumentsMatchingTarget(t,e){return S.resolve(null)}getIndexType(t,e){return S.resolve(0)}getFieldIndexes(t,e){return S.resolve([])}getNextCollectionGroupToUpdate(t){return S.resolve(null)}getMinOffset(t,e){return S.resolve(Se.min())}getMinOffsetFromCollectionGroup(t,e){return S.resolve(Se.min())}updateCollectionGroup(t,e,r){return S.resolve()}updateIndexEntries(t,e){return S.resolve()}},_o=class{constructor(){this.index={}}add(t){let e=t.lastSegment(),r=t.popLast(),i=this.index[e]||new ut(nt.comparator),o=!i.has(r);return this.index[e]=i.add(r),o}has(t){let e=t.lastSegment(),r=t.popLast(),i=this.index[e];return i&&i.has(r)}getEntries(t){return(this.index[t]||new ut(nt.comparator)).toArray()}};var uy=new Uint8Array(0);var Ju={didRun:!1,sequenceNumbersCollected:0,targetsRemoved:0,documentsRemoved:0},ch=41943040,kt=class n{static withCacheSize(t){return new n(t,n.DEFAULT_COLLECTION_PERCENTILE,n.DEFAULT_MAX_SEQUENCE_NUMBERS_TO_COLLECT)}constructor(t,e,r){this.cacheSizeCollectionThreshold=t,this.percentileToCollect=e,this.maximumSequenceNumbersToCollect=r}};kt.DEFAULT_COLLECTION_PERCENTILE=10,kt.DEFAULT_MAX_SEQUENCE_NUMBERS_TO_COLLECT=1e3,kt.DEFAULT=new kt(ch,kt.DEFAULT_COLLECTION_PERCENTILE,kt.DEFAULT_MAX_SEQUENCE_NUMBERS_TO_COLLECT),kt.DISABLED=new kt(-1,0,0);var er=class n{constructor(t){this._r=t}next(){return this._r+=2,this._r}static ar(){return new n(0)}static ur(){return new n(-1)}};var Xu="LruGarbageCollector",mm=1048576;function Yu([n,t],[e,r]){let i=z(n,e);return i===0?z(t,r):i}var vo=class{constructor(t){this.Tr=t,this.buffer=new ut(Yu),this.Ir=0}dr(){return++this.Ir}Er(t){let e=[t,this.dr()];if(this.buffer.size<this.Tr)this.buffer=this.buffer.add(e);else{let r=this.buffer.last();Yu(e,r)<0&&(this.buffer=this.buffer.delete(r).add(e))}}get maxValue(){return this.buffer.last()[0]}},wo=class{constructor(t,e,r){this.garbageCollector=t,this.asyncQueue=e,this.localStore=r,this.Ar=null}start(){this.garbageCollector.params.cacheSizeCollectionThreshold!==-1&&this.Rr(6e4)}stop(){this.Ar&&(this.Ar.cancel(),this.Ar=null)}get started(){return this.Ar!==null}Rr(t){L(Xu,"Garbage collection scheduled in ".concat(t,"ms")),this.Ar=this.asyncQueue.enqueueAfterDelay("lru_garbage_collection",t,async()=>{this.Ar=null;try{await this.localStore.collectGarbage(this.garbageCollector)}catch(e){ln(e)?L(Xu,"Ignoring IndexedDB error during garbage collection: ",e):await Ei(e)}await this.Rr(3e5)})}},bo=class{constructor(t,e){this.Vr=t,this.params=e}calculateTargetCount(t,e){return this.Vr.mr(t).next(r=>Math.floor(e/100*r))}nthSequenceNumber(t,e){if(e===0)return S.resolve(Qe.ue);let r=new vo(e);return this.Vr.forEachTarget(t,i=>r.Er(i.sequenceNumber)).next(()=>this.Vr.gr(t,i=>r.Er(i))).next(()=>r.maxValue)}removeTargets(t,e,r){return this.Vr.removeTargets(t,e,r)}removeOrphanedDocuments(t,e){return this.Vr.removeOrphanedDocuments(t,e)}collect(t,e){return this.params.cacheSizeCollectionThreshold===-1?(L("LruGarbageCollector","Garbage collection skipped; disabled"),S.resolve(Ju)):this.getCacheSize(t).next(r=>r<this.params.cacheSizeCollectionThreshold?(L("LruGarbageCollector","Garbage collection skipped; Cache size ".concat(r," is lower than threshold ").concat(this.params.cacheSizeCollectionThreshold)),Ju):this.pr(t,e))}getCacheSize(t){return this.Vr.getCacheSize(t)}pr(t,e){let r,i,o,a,l,h,f,y=Date.now();return this.calculateTargetCount(t,this.params.percentileToCollect).next(v=>(v>this.params.maximumSequenceNumbersToCollect?(L("LruGarbageCollector","Capping sequence numbers to collect down to the maximum of ".concat(this.params.maximumSequenceNumbersToCollect," from ").concat(v)),i=this.params.maximumSequenceNumbersToCollect):i=v,a=Date.now(),this.nthSequenceNumber(t,i))).next(v=>(r=v,l=Date.now(),this.removeTargets(t,r,e))).next(v=>(o=v,h=Date.now(),this.removeOrphanedDocuments(t,r))).next(v=>(f=Date.now(),Le()<=G.DEBUG&&L("LruGarbageCollector","LRU Garbage Collection\n	Counted targets in ".concat(a-y,"ms\n	Determined least recently used ").concat(i," in ")+(l-a)+"ms\n"+"	Removed ".concat(o," targets in ")+(h-l)+"ms\n"+"	Removed ".concat(v," documents in ")+(f-h)+"ms\n"+"Total Duration: ".concat(f-y,"ms")),S.resolve({didRun:!0,sequenceNumbersCollected:i,targetsRemoved:o,documentsRemoved:v})))}};function gm(n,t){return new bo(n,t)}var Eo=class{constructor(){this.changes=new Yt(t=>t.toString(),(t,e)=>t.isEqual(e)),this.changesApplied=!1}addEntry(t){this.assertNotApplied(),this.changes.set(t.key,t)}removeEntry(t,e){this.assertNotApplied(),this.changes.set(t,Vt.newInvalidDocument(t).setReadTime(e))}getEntry(t,e){this.assertNotApplied();let r=this.changes.get(e);return r!==void 0?S.resolve(r):this.getFromCache(t,e)}getEntries(t,e){return this.getAllFromCache(t,e)}apply(t){return this.assertNotApplied(),this.changesApplied=!0,this.applyChanges(t)}assertNotApplied(){}};var Io=class{constructor(t,e){this.overlayedDocument=t,this.mutatedFields=e}};var To=class{constructor(t,e,r,i){this.remoteDocumentCache=t,this.mutationQueue=e,this.documentOverlayCache=r,this.indexManager=i}getDocument(t,e){let r=null;return this.documentOverlayCache.getOverlay(t,e).next(i=>(r=i,this.remoteDocumentCache.getEntry(t,e))).next(i=>(r!==null&&jn(r.mutation,i,be.empty(),Et.now()),i))}getDocuments(t,e){return this.remoteDocumentCache.getEntries(t,e).next(r=>this.getLocalViewOfDocuments(t,r,W()).next(()=>r))}getLocalViewOfDocuments(t,e,r=W()){let i=Ee();return this.populateOverlays(t,i,e).next(()=>this.computeViews(t,e,i,r).next(o=>{let a=Mn();return o.forEach((l,h)=>{a=a.insert(l,h.overlayedDocument)}),a}))}getOverlayedDocuments(t,e){let r=Ee();return this.populateOverlays(t,r,e).next(()=>this.computeViews(t,e,r,W()))}populateOverlays(t,e,r){let i=[];return r.forEach(o=>{e.has(o)||i.push(o)}),this.documentOverlayCache.getOverlays(t,i).next(o=>{o.forEach((a,l)=>{e.set(a,l)})})}computeViews(t,e,r,i){let o=de(),a=$n(),l=function(){return $n()}();return e.forEach((h,f)=>{let y=r.get(f.key);i.has(f.key)&&(y===void 0||y.mutation instanceof sn)?o=o.insert(f.key,f):y!==void 0?(a.set(f.key,y.mutation.getFieldMask()),jn(y.mutation,f,y.mutation.getFieldMask(),Et.now())):a.set(f.key,be.empty())}),this.recalculateAndSaveOverlays(t,o).next(h=>(h.forEach((f,y)=>a.set(f,y)),e.forEach((f,y)=>{var v;return l.set(f,new Io(y,(v=a.get(f))!==null&&v!==void 0?v:null))}),l))}recalculateAndSaveOverlays(t,e){let r=$n(),i=new rt((a,l)=>a-l),o=W();return this.mutationQueue.getAllMutationBatchesAffectingDocumentKeys(t,e).next(a=>{for(let l of a)l.keys().forEach(h=>{let f=e.get(h);if(f===null)return;let y=r.get(h)||be.empty();y=l.applyToLocalView(f,y),r.set(h,y);let v=(i.get(l.batchId)||W()).add(h);i=i.insert(l.batchId,v)})}).next(()=>{let a=[],l=i.getReverseIterator();for(;l.hasNext();){let h=l.getNext(),f=h.key,y=h.value,v=Ql();y.forEach(E=>{if(!o.has(E)){let x=Zl(e.get(E),r.get(E));x!==null&&v.set(E,x),o=o.add(E)}}),a.push(this.documentOverlayCache.saveOverlays(t,f,v))}return S.waitFor(a)}).next(()=>r)}recalculateAndSaveOverlaysForDocumentKeys(t,e){return this.remoteDocumentCache.getEntries(t,e).next(r=>this.recalculateAndSaveOverlays(t,r))}getDocumentsMatchingQuery(t,e,r,i){return function(a){return B.isDocumentKey(a.path)&&a.collectionGroup===null&&a.filters.length===0}(e)?this.getDocumentsMatchingDocumentQuery(t,e.path):Lp(e)?this.getDocumentsMatchingCollectionGroupQuery(t,e,r,i):this.getDocumentsMatchingCollectionQuery(t,e,r,i)}getNextDocuments(t,e,r,i){return this.remoteDocumentCache.getAllFromCollectionGroup(t,e,r,i).next(o=>{let a=i-o.size>0?this.documentOverlayCache.getOverlaysForCollectionGroup(t,e,r.largestBatchId,i-o.size):S.resolve(Ee()),l=Gn,h=o;return a.next(f=>S.forEach(f,(y,v)=>(l<v.largestBatchId&&(l=v.largestBatchId),o.get(y)?S.resolve():this.remoteDocumentCache.getEntry(t,y).next(E=>{h=h.insert(y,E)}))).next(()=>this.populateOverlays(t,f,o)).next(()=>this.computeViews(t,h,f,W())).next(y=>({batchId:l,changes:$p(y)})))})}getDocumentsMatchingDocumentQuery(t,e){return this.getDocument(t,new B(e)).next(r=>{let i=Mn();return r.isFoundDocument()&&(i=i.insert(r.key,r)),i})}getDocumentsMatchingCollectionGroupQuery(t,e,r,i){let o=e.collectionGroup,a=Mn();return this.indexManager.getCollectionParents(t,o).next(l=>S.forEach(l,h=>{let f=function(v,E){return new tn(E,null,v.explicitOrderBy.slice(),v.filters.slice(),v.limit,v.limitType,v.startAt,v.endAt)}(e,h.child(o));return this.getDocumentsMatchingCollectionQuery(t,f,r,i).next(y=>{y.forEach((v,E)=>{a=a.insert(v,E)})})}).next(()=>a))}getDocumentsMatchingCollectionQuery(t,e,r,i){let o;return this.documentOverlayCache.getOverlaysForCollection(t,e.path,r.largestBatchId).next(a=>(o=a,this.remoteDocumentCache.getDocumentsMatchingQuery(t,e,r,o,i))).next(a=>{o.forEach((h,f)=>{let y=f.getKey();a.get(y)===null&&(a=a.insert(y,Vt.newInvalidDocument(y)))});let l=Mn();return a.forEach((h,f)=>{let y=o.get(h);y!==void 0&&jn(y.mutation,f,be.empty(),Et.now()),xi(e,f)&&(l=l.insert(h,f))}),l})}};var Ao=class{constructor(t){this.serializer=t,this.Br=new Map,this.Lr=new Map}getBundleMetadata(t,e){return S.resolve(this.Br.get(e))}saveBundleMetadata(t,e){return this.Br.set(e.id,function(i){return{id:i.id,version:i.version,createTime:qe(i.createTime)}}(e)),S.resolve()}getNamedQuery(t,e){return S.resolve(this.Lr.get(e))}saveNamedQuery(t,e){return this.Lr.set(e.name,function(i){return{name:i.name,query:pm(i.bundledQuery),readTime:qe(i.readTime)}}(e)),S.resolve()}};var xo=class{constructor(){this.overlays=new rt(B.comparator),this.kr=new Map}getOverlay(t,e){return S.resolve(this.overlays.get(e))}getOverlays(t,e){let r=Ee();return S.forEach(e,i=>this.getOverlay(t,i).next(o=>{o!==null&&r.set(i,o)})).next(()=>r)}saveOverlays(t,e,r){return r.forEach((i,o)=>{this.wt(t,e,o)}),S.resolve()}removeOverlaysForBatchId(t,e,r){let i=this.kr.get(r);return i!==void 0&&(i.forEach(o=>this.overlays=this.overlays.remove(o)),this.kr.delete(r)),S.resolve()}getOverlaysForCollection(t,e,r){let i=Ee(),o=e.length+1,a=new B(e.child("")),l=this.overlays.getIteratorFrom(a);for(;l.hasNext();){let h=l.getNext().value,f=h.getKey();if(!e.isPrefixOf(f.path))break;f.path.length===o&&h.largestBatchId>r&&i.set(h.getKey(),h)}return S.resolve(i)}getOverlaysForCollectionGroup(t,e,r,i){let o=new rt((f,y)=>f-y),a=this.overlays.getIterator();for(;a.hasNext();){let f=a.getNext().value;if(f.getKey().getCollectionGroup()===e&&f.largestBatchId>r){let y=o.get(f.largestBatchId);y===null&&(y=Ee(),o=o.insert(f.largestBatchId,y)),y.set(f.getKey(),f)}}let l=Ee(),h=o.getIterator();for(;h.hasNext()&&(h.getNext().value.forEach((f,y)=>l.set(f,y)),!(l.size()>=i)););return S.resolve(l)}wt(t,e,r){let i=this.overlays.get(r.key);if(i!==null){let a=this.kr.get(i.largestBatchId).delete(r.key);this.kr.set(i.largestBatchId,a)}this.overlays=this.overlays.insert(r.key,new co(e,r));let o=this.kr.get(e);o===void 0&&(o=W(),this.kr.set(e,o)),this.kr.set(e,o.add(r.key))}};var So=class{constructor(){this.sessionToken=_t.EMPTY_BYTE_STRING}getSessionToken(t){return S.resolve(this.sessionToken)}setSessionToken(t,e){return this.sessionToken=e,S.resolve()}};var nr=class{constructor(){this.qr=new ut(st.Qr),this.$r=new ut(st.Ur)}isEmpty(){return this.qr.isEmpty()}addReference(t,e){let r=new st(t,e);this.qr=this.qr.add(r),this.$r=this.$r.add(r)}Kr(t,e){t.forEach(r=>this.addReference(r,e))}removeReference(t,e){this.Wr(new st(t,e))}Gr(t,e){t.forEach(r=>this.removeReference(r,e))}zr(t){let e=new B(new nt([])),r=new st(e,t),i=new st(e,t+1),o=[];return this.$r.forEachInRange([r,i],a=>{this.Wr(a),o.push(a.key)}),o}jr(){this.qr.forEach(t=>this.Wr(t))}Wr(t){this.qr=this.qr.delete(t),this.$r=this.$r.delete(t)}Jr(t){let e=new B(new nt([])),r=new st(e,t),i=new st(e,t+1),o=W();return this.$r.forEachInRange([r,i],a=>{o=o.add(a.key)}),o}containsKey(t){let e=new st(t,0),r=this.qr.firstAfterOrEqual(e);return r!==null&&t.isEqual(r.key)}},st=class{constructor(t,e){this.key=t,this.Hr=e}static Qr(t,e){return B.comparator(t.key,e.key)||z(t.Hr,e.Hr)}static Ur(t,e){return z(t.Hr,e.Hr)||B.comparator(t.key,e.key)}};var ko=class{constructor(t,e){this.indexManager=t,this.referenceDelegate=e,this.mutationQueue=[],this.er=1,this.Yr=new ut(st.Qr)}checkEmpty(t){return S.resolve(this.mutationQueue.length===0)}addMutationBatch(t,e,r,i){let o=this.er;this.er++,this.mutationQueue.length>0&&this.mutationQueue[this.mutationQueue.length-1];let a=new ao(o,e,r,i);this.mutationQueue.push(a);for(let l of i)this.Yr=this.Yr.add(new st(l.key,o)),this.indexManager.addToCollectionParentIndex(t,l.key.path.popLast());return S.resolve(a)}lookupMutationBatch(t,e){return S.resolve(this.Zr(e))}getNextMutationBatchAfterBatchId(t,e){let r=e+1,i=this.Xr(r),o=i<0?0:i;return S.resolve(this.mutationQueue.length>o?this.mutationQueue[o]:null)}getHighestUnacknowledgedBatchId(){return S.resolve(this.mutationQueue.length===0?_p:this.er-1)}getAllMutationBatches(t){return S.resolve(this.mutationQueue.slice())}getAllMutationBatchesAffectingDocumentKey(t,e){let r=new st(e,0),i=new st(e,Number.POSITIVE_INFINITY),o=[];return this.Yr.forEachInRange([r,i],a=>{let l=this.Zr(a.Hr);o.push(l)}),S.resolve(o)}getAllMutationBatchesAffectingDocumentKeys(t,e){let r=new ut(z);return e.forEach(i=>{let o=new st(i,0),a=new st(i,Number.POSITIVE_INFINITY);this.Yr.forEachInRange([o,a],l=>{r=r.add(l.Hr)})}),S.resolve(this.ei(r))}getAllMutationBatchesAffectingQuery(t,e){let r=e.path,i=r.length+1,o=r;B.isDocumentKey(o)||(o=o.child(""));let a=new st(new B(o),0),l=new ut(z);return this.Yr.forEachWhile(h=>{let f=h.key.path;return!!r.isPrefixOf(f)&&(f.length===i&&(l=l.add(h.Hr)),!0)},a),S.resolve(this.ei(l))}ei(t){let e=[];return t.forEach(r=>{let i=this.Zr(r);i!==null&&e.push(i)}),e}removeMutationBatch(t,e){tt(this.ti(e.batchId,"removed")===0,55003),this.mutationQueue.shift();let r=this.Yr;return S.forEach(e.mutations,i=>{let o=new st(i.key,e.batchId);return r=r.delete(o),this.referenceDelegate.markPotentiallyOrphaned(t,i.key)}).next(()=>{this.Yr=r})}rr(t){}containsKey(t,e){let r=new st(e,0),i=this.Yr.firstAfterOrEqual(r);return S.resolve(e.isEqual(i&&i.key))}performConsistencyCheck(t){return this.mutationQueue.length,S.resolve()}ti(t,e){return this.Xr(t)}Xr(t){return this.mutationQueue.length===0?0:t-this.mutationQueue[0].batchId}Zr(t){let e=this.Xr(t);return e<0||e>=this.mutationQueue.length?null:this.mutationQueue[e]}};var Po=class{constructor(t){this.ni=t,this.docs=function(){return new rt(B.comparator)}(),this.size=0}setIndexManager(t){this.indexManager=t}addEntry(t,e){let r=e.key,i=this.docs.get(r),o=i?i.size:0,a=this.ni(e);return this.docs=this.docs.insert(r,{document:e.mutableCopy(),size:a}),this.size+=a-o,this.indexManager.addToCollectionParentIndex(t,r.path.popLast())}removeEntry(t){let e=this.docs.get(t);e&&(this.docs=this.docs.remove(t),this.size-=e.size)}getEntry(t,e){let r=this.docs.get(e);return S.resolve(r?r.document.mutableCopy():Vt.newInvalidDocument(e))}getEntries(t,e){let r=de();return e.forEach(i=>{let o=this.docs.get(i);r=r.insert(i,o?o.document.mutableCopy():Vt.newInvalidDocument(i))}),S.resolve(r)}getDocumentsMatchingQuery(t,e,r,i){let o=de(),a=e.path,l=new B(a.child("__id-9223372036854775808__")),h=this.docs.getIteratorFrom(l);for(;h.hasNext();){let{key:f,value:{document:y}}=h.getNext();if(!a.isPrefixOf(f.path))break;f.path.length>a.length+1||mp(pp(y),r)<=0||(i.has(y.key)||xi(e,y))&&(o=o.insert(y.key,y.mutableCopy()))}return S.resolve(o)}getAllFromCollectionGroup(t,e,r,i){q(9500)}ri(t,e){return S.forEach(this.docs,r=>e(r))}newChangeBuffer(t){return new Ro(this)}getSize(t){return S.resolve(this.size)}},Ro=class extends Eo{constructor(t){super(),this.Or=t}applyChanges(t){let e=[];return this.changes.forEach((r,i)=>{i.isValidDocument()?e.push(this.Or.addEntry(t,i)):this.Or.removeEntry(r)}),S.waitFor(e)}getFromCache(t,e){return this.Or.getEntry(t,e)}getAllFromCache(t,e){return this.Or.getEntries(t,e)}};var Co=class{constructor(t){this.persistence=t,this.ii=new Yt(e=>ma(e),ga),this.lastRemoteSnapshotVersion=j.min(),this.highestTargetId=0,this.si=0,this.oi=new nr,this.targetCount=0,this._i=er.ar()}forEachTarget(t,e){return this.ii.forEach((r,i)=>e(i)),S.resolve()}getLastRemoteSnapshotVersion(t){return S.resolve(this.lastRemoteSnapshotVersion)}getHighestSequenceNumber(t){return S.resolve(this.si)}allocateTargetId(t){return this.highestTargetId=this._i.next(),S.resolve(this.highestTargetId)}setTargetsMetadata(t,e,r){return r&&(this.lastRemoteSnapshotVersion=r),e>this.si&&(this.si=e),S.resolve()}hr(t){this.ii.set(t.target,t);let e=t.targetId;e>this.highestTargetId&&(this._i=new er(e),this.highestTargetId=e),t.sequenceNumber>this.si&&(this.si=t.sequenceNumber)}addTargetData(t,e){return this.hr(e),this.targetCount+=1,S.resolve()}updateTargetData(t,e){return this.hr(e),S.resolve()}removeTargetData(t,e){return this.ii.delete(e.target),this.oi.zr(e.targetId),this.targetCount-=1,S.resolve()}removeTargets(t,e,r){let i=0,o=[];return this.ii.forEach((a,l)=>{l.sequenceNumber<=e&&r.get(l.targetId)===null&&(this.ii.delete(a),o.push(this.removeMatchingKeysForTargetId(t,l.targetId)),i++)}),S.waitFor(o).next(()=>i)}getTargetCount(t){return S.resolve(this.targetCount)}getTargetData(t,e){let r=this.ii.get(e)||null;return S.resolve(r)}addMatchingKeys(t,e,r){return this.oi.Kr(e,r),S.resolve()}removeMatchingKeys(t,e,r){this.oi.Gr(e,r);let i=this.persistence.referenceDelegate,o=[];return i&&e.forEach(a=>{o.push(i.markPotentiallyOrphaned(t,a))}),S.waitFor(o)}removeMatchingKeysForTargetId(t,e){return this.oi.zr(e),S.resolve()}getMatchingKeysForTargetId(t,e){let r=this.oi.Jr(e);return S.resolve(r)}containsKey(t,e){return S.resolve(this.oi.containsKey(e))}};var ai=class{constructor(t,e){this.ai={},this.overlays={},this.ui=new Qe(0),this.ci=!1,this.ci=!0,this.li=new So,this.referenceDelegate=t(this),this.hi=new Co(this),this.indexManager=new yo,this.remoteDocumentCache=function(i){return new Po(i)}(r=>this.referenceDelegate.Pi(r)),this.serializer=new go(e),this.Ti=new Ao(this.serializer)}start(){return Promise.resolve()}shutdown(){return this.ci=!1,Promise.resolve()}get started(){return this.ci}setDatabaseDeletedListener(){}setNetworkEnabled(){}getIndexManager(t){return this.indexManager}getDocumentOverlayCache(t){let e=this.overlays[t.toKey()];return e||(e=new xo,this.overlays[t.toKey()]=e),e}getMutationQueue(t,e){let r=this.ai[t.toKey()];return r||(r=new ko(e,this.referenceDelegate),this.ai[t.toKey()]=r),r}getGlobalsCache(){return this.li}getTargetCache(){return this.hi}getRemoteDocumentCache(){return this.remoteDocumentCache}getBundleCache(){return this.Ti}runTransaction(t,e,r){L("MemoryPersistence","Starting transaction:",t);let i=new Vo(this.ui.next());return this.referenceDelegate.Ii(),r(i).next(o=>this.referenceDelegate.di(i).next(()=>o)).toPromise().then(o=>(i.raiseOnCommittedEvent(),o))}Ei(t,e){return S.or(Object.values(this.ai).map(r=>()=>r.containsKey(t,e)))}},Vo=class extends Gs{constructor(t){super(),this.currentSequenceNumber=t}},Do=class n{constructor(t){this.persistence=t,this.Ai=new nr,this.Ri=null}static Vi(t){return new n(t)}get mi(){if(this.Ri)return this.Ri;throw q(60996)}addReference(t,e,r){return this.Ai.addReference(r,e),this.mi.delete(r.toString()),S.resolve()}removeReference(t,e,r){return this.Ai.removeReference(r,e),this.mi.add(r.toString()),S.resolve()}markPotentiallyOrphaned(t,e){return this.mi.add(e.toString()),S.resolve()}removeTarget(t,e){this.Ai.zr(e.targetId).forEach(i=>this.mi.add(i.toString()));let r=this.persistence.getTargetCache();return r.getMatchingKeysForTargetId(t,e.targetId).next(i=>{i.forEach(o=>this.mi.add(o.toString()))}).next(()=>r.removeTargetData(t,e))}Ii(){this.Ri=new Set}di(t){let e=this.persistence.getRemoteDocumentCache().newChangeBuffer();return S.forEach(this.mi,r=>{let i=B.fromPath(r);return this.fi(t,i).next(o=>{o||e.removeEntry(i,j.min())})}).next(()=>(this.Ri=null,e.apply(t)))}updateLimboDocument(t,e){return this.fi(t,e).next(r=>{r?this.mi.delete(e.toString()):this.mi.add(e.toString())})}Pi(t){return 0}fi(t,e){return S.or([()=>S.resolve(this.Ai.containsKey(e)),()=>this.persistence.getTargetCache().containsKey(t,e),()=>this.persistence.Ei(t,e)])}},ci=class n{constructor(t,e){this.persistence=t,this.gi=new Yt(r=>vp(r.path),(r,i)=>r.isEqual(i)),this.garbageCollector=gm(this,e)}static Vi(t,e){return new n(t,e)}Ii(){}di(t){return S.resolve()}forEachTarget(t,e){return this.persistence.getTargetCache().forEachTarget(t,e)}mr(t){let e=this.yr(t);return this.persistence.getTargetCache().getTargetCount(t).next(r=>e.next(i=>r+i))}yr(t){let e=0;return this.gr(t,r=>{e++}).next(()=>e)}gr(t,e){return S.forEach(this.gi,(r,i)=>this.Sr(t,r,i).next(o=>o?S.resolve():e(i)))}removeTargets(t,e,r){return this.persistence.getTargetCache().removeTargets(t,e,r)}removeOrphanedDocuments(t,e){let r=0,i=this.persistence.getRemoteDocumentCache(),o=i.newChangeBuffer();return i.ri(t,a=>this.Sr(t,a,e).next(l=>{l||(r++,o.removeEntry(a,j.min()))})).next(()=>o.apply(t)).next(()=>r)}markPotentiallyOrphaned(t,e){return this.gi.set(e,t.currentSequenceNumber),S.resolve()}removeTarget(t,e){let r=e.withSequenceNumber(t.currentSequenceNumber);return this.persistence.getTargetCache().updateTargetData(t,r)}addReference(t,e,r){return this.gi.set(r,t.currentSequenceNumber),S.resolve()}removeReference(t,e,r){return this.gi.set(r,t.currentSequenceNumber),S.resolve()}updateLimboDocument(t,e){return this.gi.set(e,t.currentSequenceNumber),S.resolve()}Pi(t){let e=t.key.toString().length;return t.isFoundDocument()&&(e+=Gr(t.data.value)),e}Sr(t,e,r){return S.or([()=>this.persistence.Ei(t,e),()=>this.persistence.getTargetCache().containsKey(t,e),()=>{let i=this.gi.get(e);return S.resolve(i!==void 0&&i>r)}])}getCacheSize(t){return this.persistence.getRemoteDocumentCache().getSize(t)}};var No=class n{constructor(t,e,r,i){this.targetId=t,this.fromCache=e,this.Is=r,this.ds=i}static Es(t,e){let r=W(),i=W();for(let o of e.docChanges)switch(o.type){case 0:r=r.add(o.doc.key);break;case 1:i=i.add(o.doc.key)}return new n(t,e.fromCache,r,i)}};var Oo=class{constructor(){this._documentReadCount=0}get documentReadCount(){return this._documentReadCount}incrementDocumentReadCount(t){this._documentReadCount+=t}};var Lo=class{constructor(){this.As=!1,this.Rs=!1,this.Vs=100,this.fs=function(){return nu()?8:yp(eu())>0?6:4}()}initialize(t,e){this.gs=t,this.indexManager=e,this.As=!0}getDocumentsMatchingQuery(t,e,r,i){let o={result:null};return this.ps(t,e).next(a=>{o.result=a}).next(()=>{if(!o.result)return this.ys(t,e,i,r).next(a=>{o.result=a})}).next(()=>{if(o.result)return;let a=new Oo;return this.ws(t,e,a).next(l=>{if(o.result=l,this.Rs)return this.Ss(t,e,a,l.size)})}).next(()=>o.result)}Ss(t,e,r,i){return r.documentReadCount<this.Vs?(Le()<=G.DEBUG&&L("QueryEngine","SDK will not create cache indexes for query:",Fe(e),"since it only creates cache indexes for collection contains","more than or equal to",this.Vs,"documents"),S.resolve()):(Le()<=G.DEBUG&&L("QueryEngine","Query:",Fe(e),"scans",r.documentReadCount,"local documents and returns",i,"documents as results."),r.documentReadCount>this.fs*i?(Le()<=G.DEBUG&&L("QueryEngine","The SDK decides to create cache indexes for query:",Fe(e),"as using cache indexes may help improve performance."),this.indexManager.createTargetIndexes(t,Lt(e))):S.resolve())}ps(t,e){if(Uu(e))return S.resolve(null);let r=Lt(e);return this.indexManager.getIndexType(t,r).next(i=>i===0?null:(e.limit!==null&&i===1&&(e=so(e,null,"F"),r=Lt(e)),this.indexManager.getDocumentsMatchingTarget(t,r).next(o=>{let a=W(...o);return this.gs.getDocuments(t,a).next(l=>this.indexManager.getMinOffset(t,r).next(h=>{let f=this.bs(e,l);return this.Ds(e,f,a,h.readTime)?this.ps(t,so(e,null,"F")):this.vs(t,f,e,h)}))})))}ys(t,e,r,i){return Uu(e)||i.isEqual(j.min())?S.resolve(null):this.gs.getDocuments(t,r).next(o=>{let a=this.bs(e,o);return this.Ds(e,a,r,i)?S.resolve(null):(Le()<=G.DEBUG&&L("QueryEngine","Re-using previous result from %s to execute query: %s",i.toString(),Fe(e)),this.vs(t,a,e,fp(i,Gn)).next(l=>l))})}bs(t,e){let r=new ut(Hl(t));return e.forEach((i,o)=>{xi(t,o)&&(r=r.add(o))}),r}Ds(t,e,r,i){if(t.limit===null)return!1;if(r.size!==e.size)return!0;let o=t.limitType==="F"?e.last():e.first();return!!o&&(o.hasPendingWrites||o.version.compareTo(i)>0)}ws(t,e,r){return Le()<=G.DEBUG&&L("QueryEngine","Using full collection scan to execute query:",Fe(e)),this.gs.getDocumentsMatchingQuery(t,e,Se.min(),r)}vs(t,e,r,i){return this.gs.getDocumentsMatchingQuery(t,r,i).next(o=>(e.forEach(a=>{o=o.insert(a.key,a)}),o))}};var _a="LocalStore",ym=3e8,Fo=class{constructor(t,e,r,i){this.persistence=t,this.Cs=e,this.serializer=i,this.Fs=new rt(z),this.Ms=new Yt(o=>ma(o),ga),this.xs=new Map,this.Os=t.getRemoteDocumentCache(),this.hi=t.getTargetCache(),this.Ti=t.getBundleCache(),this.Ns(r)}Ns(t){this.documentOverlayCache=this.persistence.getDocumentOverlayCache(t),this.indexManager=this.persistence.getIndexManager(t),this.mutationQueue=this.persistence.getMutationQueue(t,this.indexManager),this.localDocuments=new To(this.Os,this.mutationQueue,this.documentOverlayCache,this.indexManager),this.Os.setIndexManager(this.indexManager),this.Cs.initialize(this.localDocuments,this.indexManager)}collectGarbage(t){return this.persistence.runTransaction("Collect garbage","readwrite-primary",e=>t.collect(e,this.Fs))}};function _m(n,t,e,r){return new Fo(n,t,e,r)}async function uh(n,t){let e=H(n);return await e.persistence.runTransaction("Handle user change","readonly",r=>{let i;return e.mutationQueue.getAllMutationBatches(r).next(o=>(i=o,e.Ns(t),e.mutationQueue.getAllMutationBatches(r))).next(o=>{let a=[],l=[],h=W();for(let f of i){a.push(f.batchId);for(let y of f.mutations)h=h.add(y.key)}for(let f of o){l.push(f.batchId);for(let y of f.mutations)h=h.add(y.key)}return e.localDocuments.getDocuments(r,h).next(f=>({Bs:f,removedBatchIds:a,addedBatchIds:l}))})})}function lh(n){let t=H(n);return t.persistence.runTransaction("Get last remote snapshot version","readonly",e=>t.hi.getLastRemoteSnapshotVersion(e))}function vm(n,t){let e=H(n),r=t.snapshotVersion,i=e.Fs;return e.persistence.runTransaction("Apply remote event","readwrite-primary",o=>{let a=e.Os.newChangeBuffer({trackRemovals:!0});i=e.Fs;let l=[];t.targetChanges.forEach((y,v)=>{let E=i.get(v);if(!E)return;l.push(e.hi.removeMatchingKeys(o,y.removedDocuments,v).next(()=>e.hi.addMatchingKeys(o,y.addedDocuments,v)));let x=E.withSequenceNumber(o.currentSequenceNumber);t.targetMismatches.get(v)!==null?x=x.withResumeToken(_t.EMPTY_BYTE_STRING,j.min()).withLastLimboFreeSnapshotVersion(j.min()):y.resumeToken.approximateByteSize()>0&&(x=x.withResumeToken(y.resumeToken,r)),i=i.insert(v,x),function(N,k,P){return N.resumeToken.approximateByteSize()===0||k.snapshotVersion.toMicroseconds()-N.snapshotVersion.toMicroseconds()>=ym?!0:P.addedDocuments.size+P.modifiedDocuments.size+P.removedDocuments.size>0}(E,x,y)&&l.push(e.hi.updateTargetData(o,x))});let h=de(),f=W();if(t.documentUpdates.forEach(y=>{t.resolvedLimboDocuments.has(y)&&l.push(e.persistence.referenceDelegate.updateLimboDocument(o,y))}),l.push(wm(o,a,t.documentUpdates).next(y=>{h=y.Ls,f=y.ks})),!r.isEqual(j.min())){let y=e.hi.getLastRemoteSnapshotVersion(o).next(v=>e.hi.setTargetsMetadata(o,o.currentSequenceNumber,r));l.push(y)}return S.waitFor(l).next(()=>a.apply(o)).next(()=>e.localDocuments.getLocalViewOfDocuments(o,h,f)).next(()=>h)}).then(o=>(e.Fs=i,o))}function wm(n,t,e){let r=W(),i=W();return e.forEach(o=>r=r.add(o)),t.getEntries(n,r).next(o=>{let a=de();return e.forEach((l,h)=>{let f=o.get(l);h.isFoundDocument()!==f.isFoundDocument()&&(i=i.add(l)),h.isNoDocument()&&h.version.isEqual(j.min())?(t.removeEntry(l,h.readTime),a=a.insert(l,h)):!f.isValidDocument()||h.version.compareTo(f.version)>0||h.version.compareTo(f.version)===0&&f.hasPendingWrites?(t.addEntry(h),a=a.insert(l,h)):L(_a,"Ignoring outdated watch update for ",l,". Current version:",f.version," Watch version:",h.version)}),{Ls:a,ks:i}})}function bm(n,t){let e=H(n);return e.persistence.runTransaction("Allocate target","readwrite",r=>{let i;return e.hi.getTargetData(r,t).next(o=>o?(i=o,S.resolve(i)):e.hi.allocateTargetId(r).next(a=>(i=new tr(t,a,"TargetPurposeListen",r.currentSequenceNumber),e.hi.addTargetData(r,i).next(()=>i))))}).then(r=>{let i=e.Fs.get(r.targetId);return(i===null||r.snapshotVersion.compareTo(i.snapshotVersion)>0)&&(e.Fs=e.Fs.insert(r.targetId,r),e.Ms.set(t,r.targetId)),r})}async function Mo(n,t,e){let r=H(n),i=r.Fs.get(t),o=e?"readwrite":"readwrite-primary";try{e||await r.persistence.runTransaction("Release target",o,a=>r.persistence.referenceDelegate.removeTarget(a,i))}catch(a){if(!ln(a))throw a;L(_a,"Failed to update sequence numbers for target ".concat(t,": ").concat(a))}r.Fs=r.Fs.remove(t),r.Ms.delete(i.target)}function Zu(n,t,e){let r=H(n),i=j.min(),o=W();return r.persistence.runTransaction("Execute query","readwrite",a=>function(h,f,y){let v=H(h),E=v.Ms.get(y);return E!==void 0?S.resolve(v.Fs.get(E)):v.hi.getTargetData(f,y)}(r,a,Lt(t)).next(l=>{if(l)return i=l.lastLimboFreeSnapshotVersion,r.hi.getMatchingKeysForTargetId(a,l.targetId).next(h=>{o=h})}).next(()=>r.Cs.getDocumentsMatchingQuery(a,t,e?i:j.min(),e?o:W())).next(l=>(Em(r,Mp(t),l),{documents:l,qs:o})))}function Em(n,t,e){let r=n.xs.get(t)||j.min();e.forEach((i,o)=>{o.readTime.compareTo(r)>0&&(r=o.readTime)}),n.xs.set(t,r)}var ui=class{constructor(){this.activeTargetIds=zp()}Gs(t){this.activeTargetIds=this.activeTargetIds.add(t)}zs(t){this.activeTargetIds=this.activeTargetIds.delete(t)}Ws(){let t={activeTargetIds:this.activeTargetIds.toArray(),updateTimeMs:Date.now()};return JSON.stringify(t)}};var Bo=class{constructor(){this.Fo=new ui,this.Mo={},this.onlineStateHandler=null,this.sequenceNumberHandler=null}addPendingMutation(t){}updateMutationState(t,e,r){}addLocalQueryTarget(t,e=!0){return e&&this.Fo.Gs(t),this.Mo[t]||"not-current"}updateQueryState(t,e,r){this.Mo[t]=e}removeLocalQueryTarget(t){this.Fo.zs(t)}isLocalQueryTarget(t){return this.Fo.activeTargetIds.has(t)}clearQueryState(t){delete this.Mo[t]}getAllActiveQueryTargets(){return this.Fo.activeTargetIds}isActiveQueryTarget(t){return this.Fo.activeTargetIds.has(t)}start(){return this.Fo=new ui,Promise.resolve()}handleUserChange(t,e,r){}setOnlineState(t){}shutdown(){}writeSequenceNumber(t){}notifyBundleLoaded(t){}};var Uo=class{xo(t){}shutdown(){}};var tl="ConnectivityMonitor",li=class{constructor(){this.Oo=()=>this.No(),this.Bo=()=>this.Lo(),this.ko=[],this.qo()}xo(t){this.ko.push(t)}shutdown(){window.removeEventListener("online",this.Oo),window.removeEventListener("offline",this.Bo)}qo(){window.addEventListener("online",this.Oo),window.addEventListener("offline",this.Bo)}No(){L(tl,"Network connectivity changed: AVAILABLE");for(let t of this.ko)t(0)}Lo(){L(tl,"Network connectivity changed: UNAVAILABLE");for(let t of this.ko)t(1)}static C(){return typeof window!="undefined"&&window.addEventListener!==void 0&&window.removeEventListener!==void 0}};var jr=null;function $o(){return jr===null?jr=function(){return 268435456+Math.round(2147483648*Math.random())}():jr++,"0x"+jr.toString(16)}var Ns="RestConnection",Im={BatchGetDocuments:"batchGet",Commit:"commit",RunQuery:"runQuery",RunAggregationQuery:"runAggregationQuery"},qo=class{get Qo(){return!1}constructor(t){this.databaseInfo=t,this.databaseId=t.databaseId;let e=t.ssl?"https":"http",r=encodeURIComponent(this.databaseId.projectId),i=encodeURIComponent(this.databaseId.database);this.$o=e+"://"+t.host,this.Uo="projects/".concat(r,"/databases/").concat(i),this.Ko=this.databaseId.database===Zr?"project_id=".concat(r):"project_id=".concat(r,"&database_id=").concat(i)}Wo(t,e,r,i,o){let a=$o(),l=this.Go(t,e.toUriEncodedString());L(Ns,"Sending RPC '".concat(t,"' ").concat(a,":"),l,r);let h={"google-cloud-resource-prefix":this.Uo,"x-goog-request-params":this.Ko};this.zo(h,i,o);let{host:f}=new URL(l),y=Or(f);return this.jo(t,l,h,r,y).then(v=>(L(Ns,"Received RPC '".concat(t,"' ").concat(a,": "),v),v),v=>{throw le(Ns,"RPC '".concat(t,"' ").concat(a," failed with error: "),v,"url: ",l,"request:",r),v})}Jo(t,e,r,i,o,a){return this.Wo(t,e,r,i,o)}zo(t,e,r){t["X-Goog-Api-Client"]=function(){return"gl-js/ fire/"+un}(),t["Content-Type"]="text/plain",this.databaseInfo.appId&&(t["X-Firebase-GMPID"]=this.databaseInfo.appId),e&&e.headers.forEach((i,o)=>t[o]=i),r&&r.headers.forEach((i,o)=>t[o]=i)}Go(t,e){let r=Im[t];return"".concat(this.$o,"/v1/").concat(e,":").concat(r)}terminate(){}};var jo=class{constructor(t){this.Ho=t.Ho,this.Yo=t.Yo}Zo(t){this.Xo=t}e_(t){this.t_=t}n_(t){this.r_=t}onMessage(t){this.i_=t}close(){this.Yo()}send(t){this.Ho(t)}s_(){this.Xo()}o_(){this.t_()}__(t){this.r_(t)}a_(t){this.i_(t)}};var yt="WebChannelConnection",zo=class extends qo{constructor(t){super(t),this.u_=[],this.forceLongPolling=t.forceLongPolling,this.autoDetectLongPolling=t.autoDetectLongPolling,this.useFetchStreams=t.useFetchStreams,this.longPollingOptions=t.longPollingOptions}jo(t,e,r,i,o){let a=$o();return new Promise((l,h)=>{let f=new Ss;f.setWithCredentials(!0),f.listenOnce(ks.COMPLETE,()=>{try{switch(f.getLastErrorCode()){case Fn.NO_ERROR:let v=f.getResponseJson();L(yt,"XHR for RPC '".concat(t,"' ").concat(a," received:"),JSON.stringify(v)),l(v);break;case Fn.TIMEOUT:L(yt,"RPC '".concat(t,"' ").concat(a," timed out")),h(new F(V.DEADLINE_EXCEEDED,"Request time out"));break;case Fn.HTTP_ERROR:let E=f.getStatus();if(L(yt,"RPC '".concat(t,"' ").concat(a," failed with status:"),E,"response text:",f.getResponseText()),E>0){let x=f.getResponseJson();Array.isArray(x)&&(x=x[0]);let D=x==null?void 0:x.error;if(D&&D.status&&D.message){let N=function(P){let O=P.toLowerCase().replace(/_/g,"-");return Object.values(V).indexOf(O)>=0?O:V.UNKNOWN}(D.status);h(new F(N,D.message))}else h(new F(V.UNKNOWN,"Server responded with status "+f.getStatus()))}else h(new F(V.UNAVAILABLE,"Connection failed."));break;default:q(9055,{c_:t,streamId:a,l_:f.getLastErrorCode(),h_:f.getLastError()})}}finally{L(yt,"RPC '".concat(t,"' ").concat(a," completed."))}});let y=JSON.stringify(i);L(yt,"RPC '".concat(t,"' ").concat(a," sending request:"),i),f.send(e,"POST",y,r,15)})}P_(t,e,r){let i=$o(),o=[this.$o,"/","google.firestore.v1.Firestore","/",t,"/channel"],a=Cs(),l=Rs(),h={httpSessionIdParam:"gsessionid",initMessageHeaders:{},messageUrlParams:{database:"projects/".concat(this.databaseId.projectId,"/databases/").concat(this.databaseId.database)},sendRawJson:!0,supportsCrossDomainXhr:!0,internalChannelParams:{forwardChannelRequestTimeoutMs:6e5},forceLongPolling:this.forceLongPolling,detectBufferingProxy:this.autoDetectLongPolling},f=this.longPollingOptions.timeoutSeconds;f!==void 0&&(h.longPollingTimeout=Math.round(1e3*f)),this.useFetchStreams&&(h.useFetchStreams=!0),this.zo(h.initMessageHeaders,e,r),h.encodeInitMessageHeaders=!0;let y=o.join("");L(yt,"Creating RPC '".concat(t,"' stream ").concat(i,": ").concat(y),h);let v=a.createWebChannel(y,h);this.T_(v);let E=!1,x=!1,D=new jo({Ho:k=>{x?L(yt,"Not sending because RPC '".concat(t,"' stream ").concat(i," is closed:"),k):(E||(L(yt,"Opening RPC '".concat(t,"' stream ").concat(i," transport.")),v.open(),E=!0),L(yt,"RPC '".concat(t,"' stream ").concat(i," sending:"),k),v.send(k))},Yo:()=>v.close()}),N=(k,P,O)=>{k.listen(P,R=>{try{O(R)}catch(M){setTimeout(()=>{throw M},0)}})};return N(v,Oe.EventType.OPEN,()=>{x||(L(yt,"RPC '".concat(t,"' stream ").concat(i," transport opened.")),D.s_())}),N(v,Oe.EventType.CLOSE,()=>{x||(x=!0,L(yt,"RPC '".concat(t,"' stream ").concat(i," transport closed")),D.__(),this.I_(v))}),N(v,Oe.EventType.ERROR,k=>{x||(x=!0,le(yt,"RPC '".concat(t,"' stream ").concat(i," transport errored. Name:"),k.name,"Message:",k.message),D.__(new F(V.UNAVAILABLE,"The operation could not be completed")))}),N(v,Oe.EventType.MESSAGE,k=>{var P;if(!x){let O=k.data[0];tt(!!O,16349);let R=O,M=(R==null?void 0:R.error)||((P=R[0])===null||P===void 0?void 0:P.error);if(M){L(yt,"RPC '".concat(t,"' stream ").concat(i," received error:"),M);let U=M.status,$=function(g){let _=it[g];if(_!==void 0)return eh(_)}(U),b=M.message;$===void 0&&($=V.INTERNAL,b="Unknown error status: "+U+" with message "+M.message),x=!0,D.__(new F($,b)),v.close()}else L(yt,"RPC '".concat(t,"' stream ").concat(i," received:"),O),D.a_(O)}}),N(l,Ps.STAT_EVENT,k=>{k.stat===Ur.PROXY?L(yt,"RPC '".concat(t,"' stream ").concat(i," detected buffering proxy")):k.stat===Ur.NOPROXY&&L(yt,"RPC '".concat(t,"' stream ").concat(i," detected no buffering proxy"))}),setTimeout(()=>{D.o_()},0),D}terminate(){this.u_.forEach(t=>t.close()),this.u_=[]}T_(t){this.u_.push(t)}I_(t){this.u_=this.u_.filter(e=>e===t)}};function Os(){return typeof document!="undefined"?document:null}function hh(n){return new fo(n,!0)}var hi=class{constructor(t,e,r=1e3,i=1.5,o=6e4){this.Fi=t,this.timerId=e,this.d_=r,this.E_=i,this.A_=o,this.R_=0,this.V_=null,this.m_=Date.now(),this.reset()}reset(){this.R_=0}f_(){this.R_=this.A_}g_(t){this.cancel();let e=Math.floor(this.R_+this.p_()),r=Math.max(0,Date.now()-this.m_),i=Math.max(0,e-r);i>0&&L("ExponentialBackoff","Backing off for ".concat(i," ms (base delay: ").concat(this.R_," ms, delay with jitter: ").concat(e," ms, last attempt: ").concat(r," ms ago)")),this.V_=this.Fi.enqueueAfterDelay(this.timerId,i,()=>(this.m_=Date.now(),t())),this.R_*=this.E_,this.R_<this.d_&&(this.R_=this.d_),this.R_>this.A_&&(this.R_=this.A_)}y_(){this.V_!==null&&(this.V_.skipDelay(),this.V_=null)}cancel(){this.V_!==null&&(this.V_.cancel(),this.V_=null)}p_(){return(Math.random()-.5)*this.R_}};var el="PersistentStream",Go=class{constructor(t,e,r,i,o,a,l,h){this.Fi=t,this.w_=r,this.S_=i,this.connection=o,this.authCredentialsProvider=a,this.appCheckCredentialsProvider=l,this.listener=h,this.state=0,this.b_=0,this.D_=null,this.v_=null,this.stream=null,this.C_=0,this.F_=new hi(t,e)}M_(){return this.state===1||this.state===5||this.x_()}x_(){return this.state===2||this.state===3}start(){this.C_=0,this.state!==4?this.auth():this.O_()}async stop(){this.M_()&&await this.close(0)}N_(){this.state=0,this.F_.reset()}B_(){this.x_()&&this.D_===null&&(this.D_=this.Fi.enqueueAfterDelay(this.w_,6e4,()=>this.L_()))}k_(t){this.q_(),this.stream.send(t)}async L_(){if(this.x_())return this.close(0)}q_(){this.D_&&(this.D_.cancel(),this.D_=null)}Q_(){this.v_&&(this.v_.cancel(),this.v_=null)}async close(t,e){this.q_(),this.Q_(),this.F_.cancel(),this.b_++,t!==4?this.F_.reset():e&&e.code===V.RESOURCE_EXHAUSTED?(Qt(e.toString()),Qt("Using maximum backoff delay to prevent overloading the backend."),this.F_.f_()):e&&e.code===V.UNAUTHENTICATED&&this.state!==3&&(this.authCredentialsProvider.invalidateToken(),this.appCheckCredentialsProvider.invalidateToken()),this.stream!==null&&(this.U_(),this.stream.close(),this.stream=null),this.state=t,await this.listener.n_(e)}U_(){}auth(){this.state=1;let t=this.K_(this.b_),e=this.b_;Promise.all([this.authCredentialsProvider.getToken(),this.appCheckCredentialsProvider.getToken()]).then(([r,i])=>{this.b_===e&&this.W_(r,i)},r=>{t(()=>{let i=new F(V.UNKNOWN,"Fetching auth token failed: "+r.message);return this.G_(i)})})}W_(t,e){let r=this.K_(this.b_);this.stream=this.z_(t,e),this.stream.Zo(()=>{r(()=>this.listener.Zo())}),this.stream.e_(()=>{r(()=>(this.state=2,this.v_=this.Fi.enqueueAfterDelay(this.S_,1e4,()=>(this.x_()&&(this.state=3),Promise.resolve())),this.listener.e_()))}),this.stream.n_(i=>{r(()=>this.G_(i))}),this.stream.onMessage(i=>{r(()=>++this.C_==1?this.j_(i):this.onNext(i))})}O_(){this.state=5,this.F_.g_(async()=>{this.state=0,this.start()})}G_(t){return L(el,"close with error: ".concat(t)),this.stream=null,this.close(4,t)}K_(t){return e=>{this.Fi.enqueueAndForget(()=>this.b_===t?e():(L(el,"stream callback skipped by getCloseGuardedDispatcher."),Promise.resolve()))}}},Ko=class extends Go{constructor(t,e,r,i,o,a){super(t,"listen_stream_connection_backoff","listen_stream_idle","health_check_timeout",e,r,i,a),this.serializer=o}z_(t,e){return this.connection.P_("Listen",t,e)}j_(t){return this.onNext(t)}onNext(t){this.F_.reset();let e=om(this.serializer,t),r=function(o){if(!("targetChange"in o))return j.min();let a=o.targetChange;return a.targetIds&&a.targetIds.length?j.min():a.readTime?qe(a.readTime):j.min()}(t);return this.listener.J_(e,r)}H_(t){let e={};e.database=Qu(this.serializer),e.addTarget=function(o,a){let l,h=a.target;if(l=io(h)?{documents:am(o,h)}:{query:cm(o,h).Vt},l.targetId=a.targetId,a.resumeToken.approximateByteSize()>0){l.resumeToken=rm(o,a.resumeToken);let f=po(o,a.expectedCount);f!==null&&(l.expectedCount=f)}else if(a.snapshotVersion.compareTo(j.min())>0){l.readTime=nm(o,a.snapshotVersion.toTimestamp());let f=po(o,a.expectedCount);f!==null&&(l.expectedCount=f)}return l}(this.serializer,t);let r=lm(this.serializer,t);r&&(e.labels=r),this.k_(e)}Y_(t){let e={};e.database=Qu(this.serializer),e.removeTarget=t,this.k_(e)}};var Ho=class{},Wo=class extends Ho{constructor(t,e,r,i){super(),this.authCredentials=t,this.appCheckCredentials=e,this.connection=r,this.serializer=i,this.ra=!1}ia(){if(this.ra)throw new F(V.FAILED_PRECONDITION,"The client has already been terminated.")}Wo(t,e,r,i){return this.ia(),Promise.all([this.authCredentials.getToken(),this.appCheckCredentials.getToken()]).then(([o,a])=>this.connection.Wo(t,mo(e,r),i,o,a)).catch(o=>{throw o.name==="FirebaseError"?(o.code===V.UNAUTHENTICATED&&(this.authCredentials.invalidateToken(),this.appCheckCredentials.invalidateToken()),o):new F(V.UNKNOWN,o.toString())})}Jo(t,e,r,i,o){return this.ia(),Promise.all([this.authCredentials.getToken(),this.appCheckCredentials.getToken()]).then(([a,l])=>this.connection.Jo(t,mo(e,r),i,a,l,o)).catch(a=>{throw a.name==="FirebaseError"?(a.code===V.UNAUTHENTICATED&&(this.authCredentials.invalidateToken(),this.appCheckCredentials.invalidateToken()),a):new F(V.UNKNOWN,a.toString())})}terminate(){this.ra=!0,this.connection.terminate()}},Qo=class{constructor(t,e){this.asyncQueue=t,this.onlineStateHandler=e,this.state="Unknown",this.sa=0,this.oa=null,this._a=!0}aa(){this.sa===0&&(this.ua("Unknown"),this.oa=this.asyncQueue.enqueueAfterDelay("online_state_timeout",1e4,()=>(this.oa=null,this.ca("Backend didn't respond within 10 seconds."),this.ua("Offline"),Promise.resolve())))}la(t){this.state==="Online"?this.ua("Unknown"):(this.sa++,this.sa>=1&&(this.ha(),this.ca("Connection failed 1 times. Most recent error: ".concat(t.toString())),this.ua("Offline")))}set(t){this.ha(),this.sa=0,t==="Online"&&(this._a=!1),this.ua(t)}ua(t){t!==this.state&&(this.state=t,this.onlineStateHandler(t))}ca(t){let e="Could not reach Cloud Firestore backend. ".concat(t,"\nThis typically indicates that your device does not have a healthy Internet connection at the moment. The client will operate in offline mode until it is able to successfully connect to the backend.");this._a?(Qt(e),this._a=!1):L("OnlineStateTracker",e)}ha(){this.oa!==null&&(this.oa.cancel(),this.oa=null)}};var on="RemoteStore",Jo=class{constructor(t,e,r,i,o){this.localStore=t,this.datastore=e,this.asyncQueue=r,this.remoteSyncer={},this.Pa=[],this.Ta=new Map,this.Ia=new Set,this.da=[],this.Ea=o,this.Ea.xo(a=>{r.enqueueAndForget(async()=>{lr(this)&&(L(on,"Restarting streams for network reachability change."),await async function(h){let f=H(h);f.Ia.add(4),await ur(f),f.Aa.set("Unknown"),f.Ia.delete(4),await Si(f)}(this))})}),this.Aa=new Qo(r,i)}};async function Si(n){if(lr(n))for(let t of n.da)await t(!0)}async function ur(n){for(let t of n.da)await t(!1)}function dh(n,t){let e=H(n);e.Ta.has(t.targetId)||(e.Ta.set(t.targetId,t),Ea(e)?ba(e):hn(e).x_()&&wa(e,t))}function va(n,t){let e=H(n),r=hn(e);e.Ta.delete(t),r.x_()&&fh(e,t),e.Ta.size===0&&(r.x_()?r.B_():lr(e)&&e.Aa.set("Unknown"))}function wa(n,t){if(n.Ra.$e(t.targetId),t.resumeToken.approximateByteSize()>0||t.snapshotVersion.compareTo(j.min())>0){let e=n.remoteSyncer.getRemoteKeysForTarget(t.targetId).size;t=t.withExpectedCount(e)}hn(n).H_(t)}function fh(n,t){n.Ra.$e(t),hn(n).Y_(t)}function ba(n){n.Ra=new ho({getRemoteKeysForTarget:t=>n.remoteSyncer.getRemoteKeysForTarget(t),Et:t=>n.Ta.get(t)||null,lt:()=>n.datastore.serializer.databaseId}),hn(n).start(),n.Aa.aa()}function Ea(n){return lr(n)&&!hn(n).M_()&&n.Ta.size>0}function lr(n){return H(n).Ia.size===0}function ph(n){n.Ra=void 0}async function Tm(n){n.Aa.set("Online")}async function Am(n){n.Ta.forEach((t,e)=>{wa(n,t)})}async function xm(n,t){ph(n),Ea(n)?(n.Aa.la(t),ba(n)):n.Aa.set("Unknown")}async function Sm(n,t,e){if(n.Aa.set("Online"),t instanceof ii&&t.state===2&&t.cause)try{await async function(i,o){let a=o.cause;for(let l of o.targetIds)i.Ta.has(l)&&(await i.remoteSyncer.rejectListen(l,a),i.Ta.delete(l),i.Ra.removeTarget(l))}(n,t)}catch(r){L(on,"Failed to remove targets %s: %s ",t.targetIds.join(","),r),await nl(n,r)}else if(t instanceof $e?n.Ra.Ye(t):t instanceof ri?n.Ra.it(t):n.Ra.et(t),!e.isEqual(j.min()))try{let r=await lh(n.localStore);e.compareTo(r)>=0&&await function(o,a){let l=o.Ra.Pt(a);return l.targetChanges.forEach((h,f)=>{if(h.resumeToken.approximateByteSize()>0){let y=o.Ta.get(f);y&&o.Ta.set(f,y.withResumeToken(h.resumeToken,a))}}),l.targetMismatches.forEach((h,f)=>{let y=o.Ta.get(h);if(!y)return;o.Ta.set(h,y.withResumeToken(_t.EMPTY_BYTE_STRING,y.snapshotVersion)),fh(o,h);let v=new tr(y.target,h,f,y.sequenceNumber);wa(o,v)}),o.remoteSyncer.applyRemoteEvent(l)}(n,e)}catch(r){L(on,"Failed to raise snapshot:",r),await nl(n,r)}}async function nl(n,t,e){if(!ln(t))throw t;n.Ia.add(1),await ur(n),n.Aa.set("Offline"),e||(e=()=>lh(n.localStore)),n.asyncQueue.enqueueRetryable(async()=>{L(on,"Retrying IndexedDB access"),await e(),n.Ia.delete(1),await Si(n)})}async function rl(n,t){let e=H(n);e.asyncQueue.verifyOperationInProgress(),L(on,"RemoteStore received new credentials");let r=lr(e);e.Ia.add(3),await ur(e),r&&e.Aa.set("Unknown"),await e.remoteSyncer.handleCredentialChange(t),e.Ia.delete(3),await Si(e)}async function km(n,t){let e=H(n);t?(e.Ia.delete(2),await Si(e)):t||(e.Ia.add(2),await ur(e),e.Aa.set("Unknown"))}function hn(n){return n.Va||(n.Va=function(e,r,i){let o=H(e);return o.ia(),new Ko(r,o.connection,o.authCredentials,o.appCheckCredentials,o.serializer,i)}(n.datastore,n.asyncQueue,{Zo:Tm.bind(null,n),e_:Am.bind(null,n),n_:xm.bind(null,n),J_:Sm.bind(null,n)}),n.da.push(async t=>{t?(n.Va.N_(),Ea(n)?ba(n):n.Aa.set("Unknown")):(await n.Va.stop(),ph(n))})),n.Va}var Xo=class n{constructor(t,e,r,i,o){this.asyncQueue=t,this.timerId=e,this.targetTimeMs=r,this.op=i,this.removalCallback=o,this.deferred=new ue,this.then=this.deferred.promise.then.bind(this.deferred.promise),this.deferred.promise.catch(a=>{})}get promise(){return this.deferred.promise}static createAndSchedule(t,e,r,i,o){let a=Date.now()+r,l=new n(t,e,a,i,o);return l.start(r),l}start(t){this.timerHandle=setTimeout(()=>this.handleDelayElapsed(),t)}skipDelay(){return this.handleDelayElapsed()}cancel(t){this.timerHandle!==null&&(this.clearTimeout(),this.deferred.reject(new F(V.CANCELLED,"Operation cancelled"+(t?": "+t:""))))}handleDelayElapsed(){this.asyncQueue.enqueueAndForget(()=>this.timerHandle!==null?(this.clearTimeout(),this.op().then(t=>this.deferred.resolve(t))):Promise.resolve())}clearTimeout(){this.timerHandle!==null&&(this.removalCallback(this),clearTimeout(this.timerHandle),this.timerHandle=null)}};function mh(n,t){if(Qt("AsyncQueue","".concat(t,": ").concat(n)),ln(n))return new F(V.UNAVAILABLE,"".concat(t,": ").concat(n));throw n}var di=class n{static emptySet(t){return new n(t.comparator)}constructor(t){this.comparator=t?(e,r)=>t(e,r)||B.comparator(e.key,r.key):(e,r)=>B.comparator(e.key,r.key),this.keyedMap=Mn(),this.sortedSet=new rt(this.comparator)}has(t){return this.keyedMap.get(t)!=null}get(t){return this.keyedMap.get(t)}first(){return this.sortedSet.minKey()}last(){return this.sortedSet.maxKey()}isEmpty(){return this.sortedSet.isEmpty()}indexOf(t){let e=this.keyedMap.get(t);return e?this.sortedSet.indexOf(e):-1}get size(){return this.sortedSet.size}forEach(t){this.sortedSet.inorderTraversal((e,r)=>(t(e),!1))}add(t){let e=this.delete(t.key);return e.copy(e.keyedMap.insert(t.key,t),e.sortedSet.insert(t,null))}delete(t){let e=this.get(t);return e?this.copy(this.keyedMap.remove(t),this.sortedSet.remove(e)):this}isEqual(t){if(!(t instanceof n)||this.size!==t.size)return!1;let e=this.sortedSet.getIterator(),r=t.sortedSet.getIterator();for(;e.hasNext();){let i=e.getNext().key,o=r.getNext().key;if(!i.isEqual(o))return!1}return!0}toString(){let t=[];return this.forEach(e=>{t.push(e.toString())}),t.length===0?"DocumentSet ()":"DocumentSet (\n  "+t.join("  \n")+"\n)"}copy(t,e){let r=new n;return r.comparator=this.comparator,r.keyedMap=t,r.sortedSet=e,r}};var fi=class{constructor(){this.fa=new rt(B.comparator)}track(t){let e=t.doc.key,r=this.fa.get(e);r?t.type!==0&&r.type===3?this.fa=this.fa.insert(e,t):t.type===3&&r.type!==1?this.fa=this.fa.insert(e,{type:r.type,doc:t.doc}):t.type===2&&r.type===2?this.fa=this.fa.insert(e,{type:2,doc:t.doc}):t.type===2&&r.type===0?this.fa=this.fa.insert(e,{type:0,doc:t.doc}):t.type===1&&r.type===0?this.fa=this.fa.remove(e):t.type===1&&r.type===2?this.fa=this.fa.insert(e,{type:1,doc:r.doc}):t.type===0&&r.type===1?this.fa=this.fa.insert(e,{type:2,doc:t.doc}):q(63341,{At:t,ga:r}):this.fa=this.fa.insert(e,t)}pa(){let t=[];return this.fa.inorderTraversal((e,r)=>{t.push(r)}),t}},an=class n{constructor(t,e,r,i,o,a,l,h,f){this.query=t,this.docs=e,this.oldDocs=r,this.docChanges=i,this.mutatedKeys=o,this.fromCache=a,this.syncStateChanged=l,this.excludesMetadataChanges=h,this.hasCachedResults=f}static fromInitialDocuments(t,e,r,i,o){let a=[];return e.forEach(l=>{a.push({type:0,doc:l})}),new n(t,e,di.emptySet(e),a,r,i,!0,!1,o)}get hasPendingWrites(){return!this.mutatedKeys.isEmpty()}isEqual(t){if(!(this.fromCache===t.fromCache&&this.hasCachedResults===t.hasCachedResults&&this.syncStateChanged===t.syncStateChanged&&this.mutatedKeys.isEqual(t.mutatedKeys)&&Ai(this.query,t.query)&&this.docs.isEqual(t.docs)&&this.oldDocs.isEqual(t.oldDocs)))return!1;let e=this.docChanges,r=t.docChanges;if(e.length!==r.length)return!1;for(let i=0;i<e.length;i++)if(e[i].type!==r[i].type||!e[i].doc.isEqual(r[i].doc))return!1;return!0}};var Yo=class{constructor(){this.ya=void 0,this.wa=[]}Sa(){return this.wa.some(t=>t.ba())}},Zo=class{constructor(){this.queries=il(),this.onlineState="Unknown",this.Da=new Set}terminate(){(function(e,r){let i=H(e),o=i.queries;i.queries=il(),o.forEach((a,l)=>{for(let h of l.wa)h.onError(r)})})(this,new F(V.ABORTED,"Firestore shutting down"))}};function il(){return new Yt(n=>Kl(n),Ai)}async function Pm(n,t){let e=H(n),r=3,i=t.query,o=e.queries.get(i);o?!o.Sa()&&t.ba()&&(r=2):(o=new Yo,r=t.ba()?0:1);try{switch(r){case 0:o.ya=await e.onListen(i,!0);break;case 1:o.ya=await e.onListen(i,!1);break;case 2:await e.onFirstRemoteStoreListen(i)}}catch(a){let l=mh(a,"Initialization of query '".concat(Fe(t.query),"' failed"));return void t.onError(l)}e.queries.set(i,o),o.wa.push(t),t.va(e.onlineState),o.ya&&t.Ca(o.ya)&&Ia(e)}async function Rm(n,t){let e=H(n),r=t.query,i=3,o=e.queries.get(r);if(o){let a=o.wa.indexOf(t);a>=0&&(o.wa.splice(a,1),o.wa.length===0?i=t.ba()?0:1:!o.Sa()&&t.ba()&&(i=2))}switch(i){case 0:return e.queries.delete(r),e.onUnlisten(r,!0);case 1:return e.queries.delete(r),e.onUnlisten(r,!1);case 2:return e.onLastRemoteStoreUnlisten(r);default:return}}function Cm(n,t){let e=H(n),r=!1;for(let i of t){let o=i.query,a=e.queries.get(o);if(a){for(let l of a.wa)l.Ca(i)&&(r=!0);a.ya=i}}r&&Ia(e)}function Vm(n,t,e){let r=H(n),i=r.queries.get(t);if(i)for(let o of i.wa)o.onError(e);r.queries.delete(t)}function Ia(n){n.Da.forEach(t=>{t.next()})}var ta,sl;(sl=ta||(ta={})).Fa="default",sl.Cache="cache";var ea=class{constructor(t,e,r){this.query=t,this.Ma=e,this.xa=!1,this.Oa=null,this.onlineState="Unknown",this.options=r||{}}Ca(t){if(!this.options.includeMetadataChanges){let r=[];for(let i of t.docChanges)i.type!==3&&r.push(i);t=new an(t.query,t.docs,t.oldDocs,r,t.mutatedKeys,t.fromCache,t.syncStateChanged,!0,t.hasCachedResults)}let e=!1;return this.xa?this.Na(t)&&(this.Ma.next(t),e=!0):this.Ba(t,this.onlineState)&&(this.La(t),e=!0),this.Oa=t,e}onError(t){this.Ma.error(t)}va(t){this.onlineState=t;let e=!1;return this.Oa&&!this.xa&&this.Ba(this.Oa,t)&&(this.La(this.Oa),e=!0),e}Ba(t,e){if(!t.fromCache||!this.ba())return!0;let r=e!=="Offline";return(!this.options.ka||!r)&&(!t.docs.isEmpty()||t.hasCachedResults||e==="Offline")}Na(t){if(t.docChanges.length>0)return!0;let e=this.Oa&&this.Oa.hasPendingWrites!==t.hasPendingWrites;return!(!t.syncStateChanged&&!e)&&this.options.includeMetadataChanges===!0}La(t){t=an.fromInitialDocuments(t.query,t.docs,t.mutatedKeys,t.fromCache,t.hasCachedResults),this.xa=!0,this.Ma.next(t)}ba(){return this.options.source!==ta.Cache}};var pi=class{constructor(t){this.key=t}},mi=class{constructor(t){this.key=t}},na=class{constructor(t,e){this.query=t,this.Ha=e,this.Ya=null,this.hasCachedResults=!1,this.current=!1,this.Za=W(),this.mutatedKeys=W(),this.Xa=Hl(t),this.eu=new di(this.Xa)}get tu(){return this.Ha}nu(t,e){let r=e?e.ru:new fi,i=e?e.eu:this.eu,o=e?e.mutatedKeys:this.mutatedKeys,a=i,l=!1,h=this.query.limitType==="F"&&i.size===this.query.limit?i.last():null,f=this.query.limitType==="L"&&i.size===this.query.limit?i.first():null;if(t.inorderTraversal((y,v)=>{let E=i.get(y),x=xi(this.query,v)?v:null,D=!!E&&this.mutatedKeys.has(E.key),N=!!x&&(x.hasLocalMutations||this.mutatedKeys.has(x.key)&&x.hasCommittedMutations),k=!1;E&&x?E.data.isEqual(x.data)?D!==N&&(r.track({type:3,doc:x}),k=!0):this.iu(E,x)||(r.track({type:2,doc:x}),k=!0,(h&&this.Xa(x,h)>0||f&&this.Xa(x,f)<0)&&(l=!0)):!E&&x?(r.track({type:0,doc:x}),k=!0):E&&!x&&(r.track({type:1,doc:E}),k=!0,(h||f)&&(l=!0)),k&&(x?(a=a.add(x),o=N?o.add(y):o.delete(y)):(a=a.delete(y),o=o.delete(y)))}),this.query.limit!==null)for(;a.size>this.query.limit;){let y=this.query.limitType==="F"?a.last():a.first();a=a.delete(y.key),o=o.delete(y.key),r.track({type:1,doc:y})}return{eu:a,ru:r,Ds:l,mutatedKeys:o}}iu(t,e){return t.hasLocalMutations&&e.hasCommittedMutations&&!e.hasLocalMutations}applyChanges(t,e,r,i){let o=this.eu;this.eu=t.eu,this.mutatedKeys=t.mutatedKeys;let a=t.ru.pa();a.sort((y,v)=>function(x,D){let N=k=>{switch(k){case 0:return 1;case 2:case 3:return 2;case 1:return 0;default:return q(20277,{At:k})}};return N(x)-N(D)}(y.type,v.type)||this.Xa(y.doc,v.doc)),this.su(r),i=i!=null&&i;let l=e&&!i?this.ou():[],h=this.Za.size===0&&this.current&&!i?1:0,f=h!==this.Ya;return this.Ya=h,a.length!==0||f?{snapshot:new an(this.query,t.eu,o,a,t.mutatedKeys,h===0,f,!1,!!r&&r.resumeToken.approximateByteSize()>0),_u:l}:{_u:l}}va(t){return this.current&&t==="Offline"?(this.current=!1,this.applyChanges({eu:this.eu,ru:new fi,mutatedKeys:this.mutatedKeys,Ds:!1},!1)):{_u:[]}}au(t){return!this.Ha.has(t)&&!!this.eu.has(t)&&!this.eu.get(t).hasLocalMutations}su(t){t&&(t.addedDocuments.forEach(e=>this.Ha=this.Ha.add(e)),t.modifiedDocuments.forEach(e=>{}),t.removedDocuments.forEach(e=>this.Ha=this.Ha.delete(e)),this.current=t.current)}ou(){if(!this.current)return[];let t=this.Za;this.Za=W(),this.eu.forEach(r=>{this.au(r.key)&&(this.Za=this.Za.add(r.key))});let e=[];return t.forEach(r=>{this.Za.has(r)||e.push(new mi(r))}),this.Za.forEach(r=>{t.has(r)||e.push(new pi(r))}),e}uu(t){this.Ha=t.qs,this.Za=W();let e=this.nu(t.documents);return this.applyChanges(e,!0)}cu(){return an.fromInitialDocuments(this.query,this.eu,this.mutatedKeys,this.Ya===0,this.hasCachedResults)}},Ta="SyncEngine",ra=class{constructor(t,e,r){this.query=t,this.targetId=e,this.view=r}},ia=class{constructor(t){this.key=t,this.lu=!1}},sa=class{constructor(t,e,r,i,o,a){this.localStore=t,this.remoteStore=e,this.eventManager=r,this.sharedClientState=i,this.currentUser=o,this.maxConcurrentLimboResolutions=a,this.hu={},this.Pu=new Yt(l=>Kl(l),Ai),this.Tu=new Map,this.Iu=new Set,this.du=new rt(B.comparator),this.Eu=new Map,this.Au=new nr,this.Ru={},this.Vu=new Map,this.mu=er.ur(),this.onlineState="Unknown",this.fu=void 0}get isPrimaryClient(){return this.fu===!0}};async function Dm(n,t,e=!0){let r=wh(n),i,o=r.Pu.get(t);return o?(r.sharedClientState.addLocalQueryTarget(o.targetId),i=o.view.cu()):i=await gh(r,t,e,!0),i}async function Nm(n,t){let e=wh(n);await gh(e,t,!0,!1)}async function gh(n,t,e,r){let i=await bm(n.localStore,Lt(t)),o=i.targetId,a=n.sharedClientState.addLocalQueryTarget(o,e),l;return r&&(l=await Om(n,t,o,a==="current",i.resumeToken)),n.isPrimaryClient&&e&&dh(n.remoteStore,i),l}async function Om(n,t,e,r,i){n.gu=(v,E,x)=>async function(N,k,P,O){let R=k.view.nu(P);R.Ds&&(R=await Zu(N.localStore,k.query,!1).then(({documents:b})=>k.view.nu(b,R)));let M=O&&O.targetChanges.get(k.targetId),U=O&&O.targetMismatches.get(k.targetId)!=null,$=k.view.applyChanges(R,N.isPrimaryClient,M,U);return al(N,k.targetId,$._u),$.snapshot}(n,v,E,x);let o=await Zu(n.localStore,t,!0),a=new na(t,o.qs),l=a.nu(o.documents),h=Zn.createSynthesizedTargetChangeForCurrentChange(e,r&&n.onlineState!=="Offline",i),f=a.applyChanges(l,n.isPrimaryClient,h);al(n,e,f._u);let y=new ra(t,e,a);return n.Pu.set(t,y),n.Tu.has(e)?n.Tu.get(e).push(t):n.Tu.set(e,[t]),f.snapshot}async function Lm(n,t,e){let r=H(n),i=r.Pu.get(t),o=r.Tu.get(i.targetId);if(o.length>1)return r.Tu.set(i.targetId,o.filter(a=>!Ai(a,t))),void r.Pu.delete(t);r.isPrimaryClient?(r.sharedClientState.removeLocalQueryTarget(i.targetId),r.sharedClientState.isActiveQueryTarget(i.targetId)||await Mo(r.localStore,i.targetId,!1).then(()=>{r.sharedClientState.clearQueryState(i.targetId),e&&va(r.remoteStore,i.targetId),oa(r,i.targetId)}).catch(Ei)):(oa(r,i.targetId),await Mo(r.localStore,i.targetId,!0))}async function Fm(n,t){let e=H(n),r=e.Pu.get(t),i=e.Tu.get(r.targetId);e.isPrimaryClient&&i.length===1&&(e.sharedClientState.removeLocalQueryTarget(r.targetId),va(e.remoteStore,r.targetId))}async function yh(n,t){let e=H(n);try{let r=await vm(e.localStore,t);t.targetChanges.forEach((i,o)=>{let a=e.Eu.get(o);a&&(tt(i.addedDocuments.size+i.modifiedDocuments.size+i.removedDocuments.size<=1,22616),i.addedDocuments.size>0?a.lu=!0:i.modifiedDocuments.size>0?tt(a.lu,14607):i.removedDocuments.size>0&&(tt(a.lu,42227),a.lu=!1))}),await vh(e,r,t)}catch(r){await Ei(r)}}function ol(n,t,e){let r=H(n);if(r.isPrimaryClient&&e===0||!r.isPrimaryClient&&e===1){let i=[];r.Pu.forEach((o,a)=>{let l=a.view.va(t);l.snapshot&&i.push(l.snapshot)}),function(a,l){let h=H(a);h.onlineState=l;let f=!1;h.queries.forEach((y,v)=>{for(let E of v.wa)E.va(l)&&(f=!0)}),f&&Ia(h)}(r.eventManager,t),i.length&&r.hu.J_(i),r.onlineState=t,r.isPrimaryClient&&r.sharedClientState.setOnlineState(t)}}async function Mm(n,t,e){let r=H(n);r.sharedClientState.updateQueryState(t,"rejected",e);let i=r.Eu.get(t),o=i&&i.key;if(o){let a=new rt(B.comparator);a=a.insert(o,Vt.newNoDocument(o,j.min()));let l=W().add(o),h=new ni(j.min(),new Map,new rt(z),a,l);await yh(r,h),r.du=r.du.remove(o),r.Eu.delete(t),Aa(r)}else await Mo(r.localStore,t,!1).then(()=>oa(r,t,e)).catch(Ei)}function oa(n,t,e=null){n.sharedClientState.removeLocalQueryTarget(t);for(let r of n.Tu.get(t))n.Pu.delete(r),e&&n.hu.pu(r,e);n.Tu.delete(t),n.isPrimaryClient&&n.Au.zr(t).forEach(r=>{n.Au.containsKey(r)||_h(n,r)})}function _h(n,t){n.Iu.delete(t.path.canonicalString());let e=n.du.get(t);e!==null&&(va(n.remoteStore,e),n.du=n.du.remove(t),n.Eu.delete(e),Aa(n))}function al(n,t,e){for(let r of e)r instanceof pi?(n.Au.addReference(r.key,t),Bm(n,r)):r instanceof mi?(L(Ta,"Document no longer in limbo: "+r.key),n.Au.removeReference(r.key,t),n.Au.containsKey(r.key)||_h(n,r.key)):q(19791,{yu:r})}function Bm(n,t){let e=t.key,r=e.path.canonicalString();n.du.get(e)||n.Iu.has(r)||(L(Ta,"New document in limbo: "+e),n.Iu.add(r),Aa(n))}function Aa(n){for(;n.Iu.size>0&&n.du.size<n.maxConcurrentLimboResolutions;){let t=n.Iu.values().next().value;n.Iu.delete(t);let e=new B(nt.fromString(t)),r=n.mu.next();n.Eu.set(r,new ia(e)),n.du=n.du.insert(e,r),dh(n.remoteStore,new tr(Lt(ya(e.path)),r,"TargetPurposeLimboResolution",Qe.ue))}}async function vh(n,t,e){let r=H(n),i=[],o=[],a=[];r.Pu.isEmpty()||(r.Pu.forEach((l,h)=>{a.push(r.gu(h,t,e).then(f=>{var y;if((f||e)&&r.isPrimaryClient){let v=f?!f.fromCache:(y=e==null?void 0:e.targetChanges.get(h.targetId))===null||y===void 0?void 0:y.current;r.sharedClientState.updateQueryState(h.targetId,v?"current":"not-current")}if(f){i.push(f);let v=No.Es(h.targetId,f);o.push(v)}}))}),await Promise.all(a),r.hu.J_(i),await async function(h,f){let y=H(h);try{await y.persistence.runTransaction("notifyLocalViewChanges","readwrite",v=>S.forEach(f,E=>S.forEach(E.Is,x=>y.persistence.referenceDelegate.addReference(v,E.targetId,x)).next(()=>S.forEach(E.ds,x=>y.persistence.referenceDelegate.removeReference(v,E.targetId,x)))))}catch(v){if(!ln(v))throw v;L(_a,"Failed to update sequence numbers: "+v)}for(let v of f){let E=v.targetId;if(!v.fromCache){let x=y.Fs.get(E),D=x.snapshotVersion,N=x.withLastLimboFreeSnapshotVersion(D);y.Fs=y.Fs.insert(E,N)}}}(r.localStore,o))}async function Um(n,t){let e=H(n);if(!e.currentUser.isEqual(t)){L(Ta,"User change. New user:",t.toKey());let r=await uh(e.localStore,t);e.currentUser=t,function(o,a){o.Vu.forEach(l=>{l.forEach(h=>{h.reject(new F(V.CANCELLED,a))})}),o.Vu.clear()}(e,"'waitForPendingWrites' promise is rejected due to a user change."),e.sharedClientState.handleUserChange(t,r.removedBatchIds,r.addedBatchIds),await vh(e,r.Bs)}}function $m(n,t){let e=H(n),r=e.Eu.get(t);if(r&&r.lu)return W().add(r.key);{let i=W(),o=e.Tu.get(t);if(!o)return i;for(let a of o){let l=e.Pu.get(a);i=i.unionWith(l.view.tu)}return i}}function wh(n){let t=H(n);return t.remoteStore.remoteSyncer.applyRemoteEvent=yh.bind(null,t),t.remoteStore.remoteSyncer.getRemoteKeysForTarget=$m.bind(null,t),t.remoteStore.remoteSyncer.rejectListen=Mm.bind(null,t),t.hu.J_=Cm.bind(null,t.eventManager),t.hu.pu=Vm.bind(null,t.eventManager),t}var cn=class{constructor(){this.kind="memory",this.synchronizeTabs=!1}async initialize(t){this.serializer=hh(t.databaseInfo.databaseId),this.sharedClientState=this.bu(t),this.persistence=this.Du(t),await this.persistence.start(),this.localStore=this.vu(t),this.gcScheduler=this.Cu(t,this.localStore),this.indexBackfillerScheduler=this.Fu(t,this.localStore)}Cu(t,e){return null}Fu(t,e){return null}vu(t){return _m(this.persistence,new Lo,t.initialUser,this.serializer)}Du(t){return new ai(Do.Vi,this.serializer)}bu(t){return new Bo}async terminate(){var t,e;(t=this.gcScheduler)===null||t===void 0||t.stop(),(e=this.indexBackfillerScheduler)===null||e===void 0||e.stop(),this.sharedClientState.shutdown(),await this.persistence.shutdown()}};cn.provider={build:()=>new cn};var aa=class extends cn{constructor(t){super(),this.cacheSizeBytes=t}Cu(t,e){tt(this.persistence.referenceDelegate instanceof ci,46915);let r=this.persistence.referenceDelegate.garbageCollector;return new wo(r,t.asyncQueue,e)}Du(t){let e=this.cacheSizeBytes!==void 0?kt.withCacheSize(this.cacheSizeBytes):kt.DEFAULT;return new ai(r=>ci.Vi(r,e),this.serializer)}};var rr=class{async initialize(t,e){this.localStore||(this.localStore=t.localStore,this.sharedClientState=t.sharedClientState,this.datastore=this.createDatastore(e),this.remoteStore=this.createRemoteStore(e),this.eventManager=this.createEventManager(e),this.syncEngine=this.createSyncEngine(e,!t.synchronizeTabs),this.sharedClientState.onlineStateHandler=r=>ol(this.syncEngine,r,1),this.remoteStore.remoteSyncer.handleCredentialChange=Um.bind(null,this.syncEngine),await km(this.remoteStore,this.syncEngine.isPrimaryClient))}createEventManager(t){return function(){return new Zo}()}createDatastore(t){let e=hh(t.databaseInfo.databaseId),r=function(o){return new zo(o)}(t.databaseInfo);return function(o,a,l,h){return new Wo(o,a,l,h)}(t.authCredentials,t.appCheckCredentials,r,e)}createRemoteStore(t){return function(r,i,o,a,l){return new Jo(r,i,o,a,l)}(this.localStore,this.datastore,t.asyncQueue,e=>ol(this.syncEngine,e,0),function(){return li.C()?new li:new Uo}())}createSyncEngine(t,e){return function(i,o,a,l,h,f,y){let v=new sa(i,o,a,l,h,f);return y&&(v.fu=!0),v}(this.localStore,this.remoteStore,this.eventManager,this.sharedClientState,t.initialUser,t.maxConcurrentLimboResolutions,e)}async terminate(){var t,e;await async function(i){let o=H(i);L(on,"RemoteStore shutting down."),o.Ia.add(5),await ur(o),o.Ea.shutdown(),o.Aa.set("Unknown")}(this.remoteStore),(t=this.datastore)===null||t===void 0||t.terminate(),(e=this.eventManager)===null||e===void 0||e.terminate()}};rr.provider={build:()=>new rr};var ca=class{constructor(t){this.observer=t,this.muted=!1}next(t){this.muted||this.observer.next&&this.xu(this.observer.next,t)}error(t){this.muted||(this.observer.error?this.xu(this.observer.error,t):Qt("Uncaught Error in snapshot listener:",t.toString()))}Ou(){this.muted=!0}xu(t,e){setTimeout(()=>{this.muted||t(e)},0)}};var fe="FirestoreClient",ua=class{constructor(t,e,r,i,o){this.authCredentials=t,this.appCheckCredentials=e,this.asyncQueue=r,this.databaseInfo=i,this.user=ct.UNAUTHENTICATED,this.clientId=zn.newId(),this.authCredentialListener=()=>Promise.resolve(),this.appCheckCredentialListener=()=>Promise.resolve(),this._uninitializedComponentsProvider=o,this.authCredentials.start(r,async a=>{L(fe,"Received user=",a.uid),await this.authCredentialListener(a),this.user=a}),this.appCheckCredentials.start(r,a=>(L(fe,"Received new app check token=",a),this.appCheckCredentialListener(a,this.user)))}get configuration(){return{asyncQueue:this.asyncQueue,databaseInfo:this.databaseInfo,clientId:this.clientId,authCredentials:this.authCredentials,appCheckCredentials:this.appCheckCredentials,initialUser:this.user,maxConcurrentLimboResolutions:100}}setCredentialChangeListener(t){this.authCredentialListener=t}setAppCheckTokenChangeListener(t){this.appCheckCredentialListener=t}terminate(){this.asyncQueue.enterRestrictedMode();let t=new ue;return this.asyncQueue.enqueueAndForgetEvenWhileRestricted(async()=>{try{this._onlineComponents&&await this._onlineComponents.terminate(),this._offlineComponents&&await this._offlineComponents.terminate(),this.authCredentials.shutdown(),this.appCheckCredentials.shutdown(),t.resolve()}catch(e){let r=mh(e,"Failed to shutdown persistence");t.reject(r)}}),t.promise}};async function Ls(n,t){n.asyncQueue.verifyOperationInProgress(),L(fe,"Initializing OfflineComponentProvider");let e=n.configuration;await t.initialize(e);let r=e.initialUser;n.setCredentialChangeListener(async i=>{r.isEqual(i)||(await uh(t.localStore,i),r=i)}),t.persistence.setDatabaseDeletedListener(()=>{le("Terminating Firestore due to IndexedDb database deletion"),n.terminate().then(()=>{L("Terminating Firestore due to IndexedDb database deletion completed successfully")}).catch(i=>{le("Terminating Firestore due to IndexedDb database deletion failed",i)})}),n._offlineComponents=t}async function cl(n,t){n.asyncQueue.verifyOperationInProgress();let e=await qm(n);L(fe,"Initializing OnlineComponentProvider"),await t.initialize(e,n.configuration),n.setCredentialChangeListener(r=>rl(t.remoteStore,r)),n.setAppCheckTokenChangeListener((r,i)=>rl(t.remoteStore,i)),n._onlineComponents=t}async function qm(n){if(!n._offlineComponents)if(n._uninitializedComponentsProvider){L(fe,"Using user provided OfflineComponentProvider");try{await Ls(n,n._uninitializedComponentsProvider._offline)}catch(t){let e=t;if(!function(i){return i.name==="FirebaseError"?i.code===V.FAILED_PRECONDITION||i.code===V.UNIMPLEMENTED:!(typeof DOMException!="undefined"&&i instanceof DOMException)||i.code===22||i.code===20||i.code===11}(e))throw e;le("Error using user provided cache. Falling back to memory cache: "+e),await Ls(n,new cn)}}else L(fe,"Using default OfflineComponentProvider"),await Ls(n,new aa(void 0));return n._offlineComponents}async function jm(n){return n._onlineComponents||(n._uninitializedComponentsProvider?(L(fe,"Using user provided OnlineComponentProvider"),await cl(n,n._uninitializedComponentsProvider._online)):(L(fe,"Using default OnlineComponentProvider"),await cl(n,new rr))),n._onlineComponents}async function ul(n){let t=await jm(n),e=t.eventManager;return e.onListen=Dm.bind(null,t.syncEngine),e.onUnlisten=Lm.bind(null,t.syncEngine),e.onFirstRemoteStoreListen=Nm.bind(null,t.syncEngine),e.onLastRemoteStoreUnlisten=Fm.bind(null,t.syncEngine),e}function bh(n){let t={};return n.timeoutSeconds!==void 0&&(t.timeoutSeconds=n.timeoutSeconds),t}var ll=new Map;var Eh="firestore.googleapis.com",hl=!0,gi=class{constructor(t){var e,r;if(t.host===void 0){if(t.ssl!==void 0)throw new F(V.INVALID_ARGUMENT,"Can't provide ssl option if host option is not set");this.host=Eh,this.ssl=hl}else this.host=t.host,this.ssl=(e=t.ssl)!==null&&e!==void 0?e:hl;if(this.isUsingEmulator=t.emulatorOptions!==void 0,this.credentials=t.credentials,this.ignoreUndefinedProperties=!!t.ignoreUndefinedProperties,this.localCache=t.localCache,t.cacheSizeBytes===void 0)this.cacheSizeBytes=ch;else{if(t.cacheSizeBytes!==-1&&t.cacheSizeBytes<mm)throw new F(V.INVALID_ARGUMENT,"cacheSizeBytes must be at least 1048576");this.cacheSizeBytes=t.cacheSizeBytes}lp("experimentalForceLongPolling",t.experimentalForceLongPolling,"experimentalAutoDetectLongPolling",t.experimentalAutoDetectLongPolling),this.experimentalForceLongPolling=!!t.experimentalForceLongPolling,this.experimentalForceLongPolling?this.experimentalAutoDetectLongPolling=!1:t.experimentalAutoDetectLongPolling===void 0?this.experimentalAutoDetectLongPolling=!0:this.experimentalAutoDetectLongPolling=!!t.experimentalAutoDetectLongPolling,this.experimentalLongPollingOptions=bh((r=t.experimentalLongPollingOptions)!==null&&r!==void 0?r:{}),function(o){if(o.timeoutSeconds!==void 0){if(isNaN(o.timeoutSeconds))throw new F(V.INVALID_ARGUMENT,"invalid long polling timeout: ".concat(o.timeoutSeconds," (must not be NaN)"));if(o.timeoutSeconds<5)throw new F(V.INVALID_ARGUMENT,"invalid long polling timeout: ".concat(o.timeoutSeconds," (minimum allowed value is 5)"));if(o.timeoutSeconds>30)throw new F(V.INVALID_ARGUMENT,"invalid long polling timeout: ".concat(o.timeoutSeconds," (maximum allowed value is 30)"))}}(this.experimentalLongPollingOptions),this.useFetchStreams=!!t.useFetchStreams}isEqual(t){return this.host===t.host&&this.ssl===t.ssl&&this.credentials===t.credentials&&this.cacheSizeBytes===t.cacheSizeBytes&&this.experimentalForceLongPolling===t.experimentalForceLongPolling&&this.experimentalAutoDetectLongPolling===t.experimentalAutoDetectLongPolling&&function(r,i){return r.timeoutSeconds===i.timeoutSeconds}(this.experimentalLongPollingOptions,t.experimentalLongPollingOptions)&&this.ignoreUndefinedProperties===t.ignoreUndefinedProperties&&this.useFetchStreams===t.useFetchStreams}},ir=class{constructor(t,e,r,i){this._authCredentials=t,this._appCheckCredentials=e,this._databaseId=r,this._app=i,this.type="firestore-lite",this._persistenceKey="(lite)",this._settings=new gi({}),this._settingsFrozen=!1,this._emulatorOptions={},this._terminateTask="notTerminated"}get app(){if(!this._app)throw new F(V.FAILED_PRECONDITION,"Firestore was not initialized using the Firebase SDK. 'app' is not available");return this._app}get _initialized(){return this._settingsFrozen}get _terminated(){return this._terminateTask!=="notTerminated"}_setSettings(t){if(this._settingsFrozen)throw new F(V.FAILED_PRECONDITION,"Firestore has already been started and its settings can no longer be changed. You can only modify settings before calling any other methods on a Firestore object.");this._settings=new gi(t),this._emulatorOptions=t.emulatorOptions||{},t.credentials!==void 0&&(this._authCredentials=function(r){if(!r)return new Fs;switch(r.type){case"firstParty":return new $s(r.sessionIndex||"0",r.iamToken||null,r.authTokenFactory||null);case"provider":return r.client;default:throw new F(V.INVALID_ARGUMENT,"makeAuthCredentialsProvider failed due to invalid credential type")}}(t.credentials))}_getSettings(){return this._settings}_getEmulatorOptions(){return this._emulatorOptions}_freezeSettings(){return this._settingsFrozen=!0,this._settings}_delete(){return this._terminateTask==="notTerminated"&&(this._terminateTask=this._terminate()),this._terminateTask}async _restart(){this._terminateTask==="notTerminated"?await this._terminate():this._terminateTask="notTerminated"}toJSON(){return{app:this._app,databaseId:this._databaseId,settings:this._settings}}_terminate(){return function(e){let r=ll.get(e);r&&(L("ComponentProvider","Removing Datastore"),ll.delete(e),r.terminate())}(this),Promise.resolve()}};function zm(n,t,e,r={}){var i;n=zr(n,ir);let o=Or(t),a=n._getSettings(),l=Object.assign(Object.assign({},a),{emulatorOptions:n._getEmulatorOptions()}),h="".concat(t,":").concat(e);o&&(Yc("https://".concat(h)),tu("Firestore",!0)),a.host!==Eh&&a.host!==h&&le("Host has been set in both settings() and connectFirestoreEmulator(), emulator host will be used.");let f=Object.assign(Object.assign({},a),{host:h,ssl:o,emulatorOptions:r});if(!De(f,l)&&(n._setSettings(f),r.mockUserToken)){let y,v;if(typeof r.mockUserToken=="string")y=r.mockUserToken,v=ct.MOCK_USER;else{y=Zc(r.mockUserToken,(i=n._app)===null||i===void 0?void 0:i.options.projectId);let E=r.mockUserToken.sub||r.mockUserToken.user_id;if(!E)throw new F(V.INVALID_ARGUMENT,"mockUserToken must contain 'sub' or 'user_id' field!");v=new ct(E)}n._authCredentials=new Ms(new Hr(y,v))}}var yi=class n{constructor(t,e,r){this.converter=e,this._query=r,this.type="query",this.firestore=t}withConverter(t){return new n(this.firestore,t,this._query)}},Pt=class n{constructor(t,e,r){this.converter=e,this._key=r,this.type="document",this.firestore=t}get _path(){return this._key.path}get id(){return this._key.path.lastSegment()}get path(){return this._key.path.canonicalString()}get parent(){return new sr(this.firestore,this.converter,this._key.path.popLast())}withConverter(t){return new n(this.firestore,t,this._key)}toJSON(){return{type:n._jsonSchemaVersion,referencePath:this._key.toString()}}static fromJSON(t,e,r){if(ar(e,n._jsonSchema))return new n(t,r||null,new B(nt.fromString(e.referencePath)))}};Pt._jsonSchemaVersion="firestore/documentReference/1.0",Pt._jsonSchema={type:ot("string",Pt._jsonSchemaVersion),referencePath:ot("string")};var sr=class n extends yi{constructor(t,e,r){super(t,e,ya(r)),this._path=r,this.type="collection"}get id(){return this._query.path.lastSegment()}get path(){return this._query.path.canonicalString()}get parent(){let t=this._path.popLast();return t.isEmpty()?null:new Pt(this.firestore,null,new B(t))}withConverter(t){return new n(this.firestore,t,this._path)}};function Ih(n,t,...e){if(n=ls(n),arguments.length===1&&(t=zn.newId()),up("doc","path",t),n instanceof ir){let r=nt.fromString(t,...e);return ku(r),new Pt(n,null,new B(r))}{if(!(n instanceof Pt||n instanceof sr))throw new F(V.INVALID_ARGUMENT,"Expected first argument to collection() to be a CollectionReference, a DocumentReference or FirebaseFirestore");let r=n._path.child(nt.fromString(t,...e));return ku(r),new Pt(n.firestore,n instanceof sr?n.converter:null,new B(r))}}var dl="AsyncQueue",_i=class{constructor(t=Promise.resolve()){this.Zu=[],this.Xu=!1,this.ec=[],this.tc=null,this.nc=!1,this.rc=!1,this.sc=[],this.F_=new hi(this,"async_queue_retry"),this.oc=()=>{let r=Os();r&&L(dl,"Visibility state changed to "+r.visibilityState),this.F_.y_()},this._c=t;let e=Os();e&&typeof e.addEventListener=="function"&&e.addEventListener("visibilitychange",this.oc)}get isShuttingDown(){return this.Xu}enqueueAndForget(t){this.enqueue(t)}enqueueAndForgetEvenWhileRestricted(t){this.ac(),this.uc(t)}enterRestrictedMode(t){if(!this.Xu){this.Xu=!0,this.rc=t||!1;let e=Os();e&&typeof e.removeEventListener=="function"&&e.removeEventListener("visibilitychange",this.oc)}}enqueue(t){if(this.ac(),this.Xu)return new Promise(()=>{});let e=new ue;return this.uc(()=>this.Xu&&this.rc?Promise.resolve():(t().then(e.resolve,e.reject),e.promise)).then(()=>e.promise)}enqueueRetryable(t){this.enqueueAndForget(()=>(this.Zu.push(t),this.cc()))}async cc(){if(this.Zu.length!==0){try{await this.Zu[0](),this.Zu.shift(),this.F_.reset()}catch(t){if(!ln(t))throw t;L(dl,"Operation failed with retryable error: "+t)}this.Zu.length>0&&this.F_.g_(()=>this.cc())}}uc(t){let e=this._c.then(()=>(this.nc=!0,t().catch(r=>{throw this.tc=r,this.nc=!1,Qt("INTERNAL UNHANDLED ERROR: ",fl(r)),r}).then(r=>(this.nc=!1,r))));return this._c=e,e}enqueueAfterDelay(t,e,r){this.ac(),this.sc.indexOf(t)>-1&&(e=0);let i=Xo.createAndSchedule(this,t,e,r,o=>this.lc(o));return this.ec.push(i),i}ac(){this.tc&&q(47125,{hc:fl(this.tc)})}verifyOperationInProgress(){}async Pc(){let t;do t=this._c,await t;while(t!==this._c)}Tc(t){for(let e of this.ec)if(e.timerId===t)return!0;return!1}Ic(t){return this.Pc().then(()=>{this.ec.sort((e,r)=>e.targetTimeMs-r.targetTimeMs);for(let e of this.ec)if(e.skipDelay(),t!=="all"&&e.timerId===t)break;return this.Pc()})}dc(t){this.sc.push(t)}lc(t){let e=this.ec.indexOf(t);this.ec.splice(e,1)}};function fl(n){let t=n.message||"";return n.stack&&(t=n.stack.includes(n.message)?n.stack:n.message+"\n"+n.stack),t}function pl(n){return function(e,r){if(typeof e!="object"||e===null)return!1;let i=e;for(let o of r)if(o in i&&typeof i[o]=="function")return!0;return!1}(n,["next","error","complete"])}var or=class extends ir{constructor(t,e,r,i){super(t,e,r,i),this.type="firestore",this._queue=new _i,this._persistenceKey=(i==null?void 0:i.name)||"[DEFAULT]"}async _terminate(){if(this._firestoreClient){let t=this._firestoreClient.terminate();this._queue=new _i(t),this._firestoreClient=void 0,await t}}};function Th(n,t){let e=typeof n=="object"?n:vu(),r=typeof n=="string"?n:t||Zr,i=gu(e,"firestore").getImmediate({identifier:r});if(!i._initialized){let o=Xc("firestore");o&&zm(i,...o)}return i}function Gm(n){if(n._terminated)throw new F(V.FAILED_PRECONDITION,"The client has already been terminated.");return n._firestoreClient||Km(n),n._firestoreClient}function Km(n){var t,e,r;let i=n._freezeSettings(),o=function(l,h,f,y){return new Ks(l,h,f,y.host,y.ssl,y.experimentalForceLongPolling,y.experimentalAutoDetectLongPolling,bh(y.experimentalLongPollingOptions),y.useFetchStreams,y.isUsingEmulator)}(n._databaseId,((t=n._app)===null||t===void 0?void 0:t.options.appId)||"",n._persistenceKey,i);n._componentsProvider||!((e=i.localCache)===null||e===void 0)&&e._offlineComponentProvider&&(!((r=i.localCache)===null||r===void 0)&&r._onlineComponentProvider)&&(n._componentsProvider={_offline:i.localCache._offlineComponentProvider,_online:i.localCache._onlineComponentProvider}),n._firestoreClient=new ua(n._authCredentials,n._appCheckCredentials,n._queue,o,n._componentsProvider&&function(l){let h=l==null?void 0:l._online.build();return{_offline:l==null?void 0:l._offline.build(h),_online:h}}(n._componentsProvider))}var je=class n{constructor(t){this._byteString=t}static fromBase64String(t){try{return new n(_t.fromBase64String(t))}catch(e){throw new F(V.INVALID_ARGUMENT,"Failed to construct data from Base64 string: "+e)}}static fromUint8Array(t){return new n(_t.fromUint8Array(t))}toBase64(){return this._byteString.toBase64()}toUint8Array(){return this._byteString.toUint8Array()}toString(){return"Bytes(base64: "+this.toBase64()+")"}isEqual(t){return this._byteString.isEqual(t._byteString)}toJSON(){return{type:n._jsonSchemaVersion,bytes:this.toBase64()}}static fromJSON(t){if(ar(t,n._jsonSchema))return n.fromBase64String(t.bytes)}};je._jsonSchemaVersion="firestore/bytes/1.0",je._jsonSchema={type:ot("string",je._jsonSchemaVersion),bytes:ot("string")};var vi=class{constructor(...t){for(let e=0;e<t.length;++e)if(t[e].length===0)throw new F(V.INVALID_ARGUMENT,"Invalid field name at argument $(i + 1). Field names must not be empty.");this._internalPath=new Ct(t)}isEqual(t){return this._internalPath.isEqual(t._internalPath)}};var ze=class n{constructor(t,e){if(!isFinite(t)||t<-90||t>90)throw new F(V.INVALID_ARGUMENT,"Latitude must be a number between -90 and 90, but was: "+t);if(!isFinite(e)||e<-180||e>180)throw new F(V.INVALID_ARGUMENT,"Longitude must be a number between -180 and 180, but was: "+e);this._lat=t,this._long=e}get latitude(){return this._lat}get longitude(){return this._long}isEqual(t){return this._lat===t._lat&&this._long===t._long}_compareTo(t){return z(this._lat,t._lat)||z(this._long,t._long)}toJSON(){return{latitude:this._lat,longitude:this._long,type:n._jsonSchemaVersion}}static fromJSON(t){if(ar(t,n._jsonSchema))return new n(t.latitude,t.longitude)}};ze._jsonSchemaVersion="firestore/geoPoint/1.0",ze._jsonSchema={type:ot("string",ze._jsonSchemaVersion),latitude:ot("number"),longitude:ot("number")};var Ge=class n{constructor(t){this._values=(t||[]).map(e=>e)}toArray(){return this._values.map(t=>t)}isEqual(t){return function(r,i){if(r.length!==i.length)return!1;for(let o=0;o<r.length;++o)if(r[o]!==i[o])return!1;return!0}(this._values,t._values)}toJSON(){return{type:n._jsonSchemaVersion,vectorValues:this._values}}static fromJSON(t){if(ar(t,n._jsonSchema)){if(Array.isArray(t.vectorValues)&&t.vectorValues.every(e=>typeof e=="number"))return new n(t.vectorValues);throw new F(V.INVALID_ARGUMENT,"Expected 'vectorValues' field to be a number array")}}};Ge._jsonSchemaVersion="firestore/vectorValue/1.0",Ge._jsonSchema={type:ot("string",Ge._jsonSchemaVersion),vectorValues:ot("object")};var Hm=new RegExp("[~\\*/\\[\\]]");function Wm(n,t,e){if(t.search(Hm)>=0)throw ml("Invalid field path (".concat(t,"). Paths must not contain '~', '*', '/', '[', or ']'"),n,!1,void 0,e);try{return new vi(...t.split("."))._internalPath}catch{throw ml("Invalid field path (".concat(t,"). Paths must not be empty, begin with '.', end with '.', or contain '..'"),n,!1,void 0,e)}}function ml(n,t,e,r,i){let o=r&&!r.isEmpty(),a=i!==void 0,l="Function ".concat(t,"() called with invalid data");e&&(l+=" (via `toFirestore()`)"),l+=". ";let h="";return(o||a)&&(h+=" (found",o&&(h+=" in field ".concat(r)),a&&(h+=" in document ".concat(i)),h+=")"),new F(V.INVALID_ARGUMENT,l+n+h)}var wi=class{constructor(t,e,r,i,o){this._firestore=t,this._userDataWriter=e,this._key=r,this._document=i,this._converter=o}get id(){return this._key.path.lastSegment()}get ref(){return new Pt(this._firestore,this._converter,this._key)}exists(){return this._document!==null}data(){if(this._document){if(this._converter){let t=new la(this._firestore,this._userDataWriter,this._key,this._document,null);return this._converter.fromFirestore(t)}return this._userDataWriter.convertValue(this._document.data.value)}}get(t){if(this._document){let e=this._document.data.field(Ah("DocumentSnapshot.get",t));if(e!==null)return this._userDataWriter.convertValue(e)}}},la=class extends wi{data(){return super.data()}};function Ah(n,t){return typeof t=="string"?Wm(n,t):t instanceof vi?t._internalPath:t._delegate._internalPath}function Qm(n){if(n.limitType==="L"&&n.explicitOrderBy.length===0)throw new F(V.UNIMPLEMENTED,"limitToLast() queries require specifying at least one orderBy() clause")}var ha=class{convertValue(t,e="none"){switch(he(t)){case 0:return null;case 1:return t.booleanValue;case 2:return Z(t.integerValue||t.doubleValue);case 3:return this.convertTimestamp(t.timestampValue);case 4:return this.convertServerTimestamp(t,e);case 5:return t.stringValue;case 6:return this.convertBytes(Xt(t.bytesValue));case 7:return this.convertReference(t.referenceValue);case 8:return this.convertGeoPoint(t.geoPointValue);case 9:return this.convertArray(t.arrayValue,e);case 11:return this.convertObject(t.mapValue,e);case 10:return this.convertVectorValue(t.mapValue);default:throw q(62114,{value:t})}}convertObject(t,e){return this.convertObjectMap(t.fields,e)}convertObjectMap(t,e="none"){let r={};return cr(t,(i,o)=>{r[i]=this.convertValue(o,e)}),r}convertVectorValue(t){var e,r,i;let o=(i=(r=(e=t.fields)===null||e===void 0?void 0:e[Hn].arrayValue)===null||r===void 0?void 0:r.values)===null||i===void 0?void 0:i.map(a=>Z(a.doubleValue));return new Ge(o)}convertGeoPoint(t){return new ze(Z(t.latitude),Z(t.longitude))}convertArray(t,e){return(t.values||[]).map(r=>this.convertValue(r,e))}convertServerTimestamp(t,e){switch(e){case"previous":let r=Ti(t);return r==null?null:this.convertValue(r,e);case"estimate":return this.convertTimestamp(Kn(t));default:return null}}convertTimestamp(t){let e=Jt(t);return new Et(e.seconds,e.nanos)}convertDocumentKey(t,e){let r=nt.fromString(t);tt(ah(r),9688,{name:t});let i=new ti(r.get(1),r.get(3)),o=new B(r.popFirst(5));return i.isEqual(e)||Qt("Document ".concat(o," contains a document reference within a different database (").concat(i.projectId,"/").concat(i.database,") which is not supported. It will be treated as a reference in the current database (").concat(e.projectId,"/").concat(e.database,") instead.")),o}};var Te=class{constructor(t,e){this.hasPendingWrites=t,this.fromCache=e}isEqual(t){return this.hasPendingWrites===t.hasPendingWrites&&this.fromCache===t.fromCache}},Ae=class n extends wi{constructor(t,e,r,i,o,a){super(t,e,r,i,a),this._firestore=t,this._firestoreImpl=t,this.metadata=o}exists(){return super.exists()}data(t={}){if(this._document){if(this._converter){let e=new Ke(this._firestore,this._userDataWriter,this._key,this._document,this.metadata,null);return this._converter.fromFirestore(e,t)}return this._userDataWriter.convertValue(this._document.data.value,t.serverTimestamps)}}get(t,e={}){if(this._document){let r=this._document.data.field(Ah("DocumentSnapshot.get",t));if(r!==null)return this._userDataWriter.convertValue(r,e.serverTimestamps)}}toJSON(){if(this.metadata.hasPendingWrites)throw new F(V.FAILED_PRECONDITION,"DocumentSnapshot.toJSON() attempted to serialize a document with pending writes. Await waitForPendingWrites() before invoking toJSON().");let t=this._document,e={};return e.type=n._jsonSchemaVersion,e.bundle="",e.bundleSource="DocumentSnapshot",e.bundleName=this._key.toString(),!t||!t.isValidDocument()||!t.isFoundDocument()?e:(this._userDataWriter.convertObjectMap(t.data.value.mapValue.fields,"previous"),e.bundle=(this._firestore,this.ref.path,"NOT SUPPORTED"),e)}};Ae._jsonSchemaVersion="firestore/documentSnapshot/1.0",Ae._jsonSchema={type:ot("string",Ae._jsonSchemaVersion),bundleSource:ot("string","DocumentSnapshot"),bundleName:ot("string"),bundle:ot("string")};var Ke=class extends Ae{data(t={}){return super.data(t)}},He=class n{constructor(t,e,r,i){this._firestore=t,this._userDataWriter=e,this._snapshot=i,this.metadata=new Te(i.hasPendingWrites,i.fromCache),this.query=r}get docs(){let t=[];return this.forEach(e=>t.push(e)),t}get size(){return this._snapshot.docs.size}get empty(){return this.size===0}forEach(t,e){this._snapshot.docs.forEach(r=>{t.call(e,new Ke(this._firestore,this._userDataWriter,r.key,r,new Te(this._snapshot.mutatedKeys.has(r.key),this._snapshot.fromCache),this.query.converter))})}docChanges(t={}){let e=!!t.includeMetadataChanges;if(e&&this._snapshot.excludesMetadataChanges)throw new F(V.INVALID_ARGUMENT,"To include metadata changes with your document changes, you must also pass { includeMetadataChanges:true } to onSnapshot().");return this._cachedChanges&&this._cachedChangesIncludeMetadataChanges===e||(this._cachedChanges=function(i,o){if(i._snapshot.oldDocs.isEmpty()){let a=0;return i._snapshot.docChanges.map(l=>{let h=new Ke(i._firestore,i._userDataWriter,l.doc.key,l.doc,new Te(i._snapshot.mutatedKeys.has(l.doc.key),i._snapshot.fromCache),i.query.converter);return l.doc,{type:"added",doc:h,oldIndex:-1,newIndex:a++}})}{let a=i._snapshot.oldDocs;return i._snapshot.docChanges.filter(l=>o||l.type!==3).map(l=>{let h=new Ke(i._firestore,i._userDataWriter,l.doc.key,l.doc,new Te(i._snapshot.mutatedKeys.has(l.doc.key),i._snapshot.fromCache),i.query.converter),f=-1,y=-1;return l.type!==0&&(f=a.indexOf(l.doc.key),a=a.delete(l.doc.key)),l.type!==1&&(a=a.add(l.doc),y=a.indexOf(l.doc.key)),{type:Jm(l.type),doc:h,oldIndex:f,newIndex:y}})}}(this,e),this._cachedChangesIncludeMetadataChanges=e),this._cachedChanges}toJSON(){if(this.metadata.hasPendingWrites)throw new F(V.FAILED_PRECONDITION,"QuerySnapshot.toJSON() attempted to serialize a document with pending writes. Await waitForPendingWrites() before invoking toJSON().");let t={};t.type=n._jsonSchemaVersion,t.bundleSource="QuerySnapshot",t.bundleName=zn.newId(),this._firestore._databaseId.database,this._firestore._databaseId.projectId;let e=[],r=[],i=[];return this.docs.forEach(o=>{o._document!==null&&(e.push(o._document),r.push(this._userDataWriter.convertObjectMap(o._document.data.value.mapValue.fields,"previous")),i.push(o.ref.path))}),t.bundle=(this._firestore,this.query._query,t.bundleName,"NOT SUPPORTED"),t}};function Jm(n){switch(n){case 0:return"added";case 2:case 3:return"modified";case 1:return"removed";default:return q(61501,{type:n})}}He._jsonSchemaVersion="firestore/querySnapshot/1.0",He._jsonSchema={type:ot("string",He._jsonSchemaVersion),bundleSource:ot("string","QuerySnapshot"),bundleName:ot("string"),bundle:ot("string")};var bi=class extends ha{constructor(t){super(),this.firestore=t}convertBytes(t){return new je(t)}convertReference(t){let e=this.convertDocumentKey(t,this.firestore._databaseId);return new Pt(this.firestore,null,e)}};function xh(n,...t){var e,r,i;n=ls(n);let o={includeMetadataChanges:!1,source:"default"},a=0;typeof t[a]!="object"||pl(t[a])||(o=t[a++]);let l={includeMetadataChanges:o.includeMetadataChanges,source:o.source};if(pl(t[a])){let v=t[a];t[a]=(e=v.next)===null||e===void 0?void 0:e.bind(v),t[a+1]=(r=v.error)===null||r===void 0?void 0:r.bind(v),t[a+2]=(i=v.complete)===null||i===void 0?void 0:i.bind(v)}let h,f,y;if(n instanceof Pt)f=zr(n.firestore,or),y=ya(n._key.path),h={next:v=>{t[a]&&t[a](Xm(f,n,v))},error:t[a+1],complete:t[a+2]};else{let v=zr(n,yi);f=zr(v.firestore,or),y=v._query;let E=new bi(f);h={next:x=>{t[a]&&t[a](new He(f,E,v,x))},error:t[a+1],complete:t[a+2]},Qm(n._query)}return function(E,x,D,N){let k=new ca(N),P=new ea(x,k,D);return E.asyncQueue.enqueueAndForget(async()=>Pm(await ul(E),P)),()=>{k.Ou(),E.asyncQueue.enqueueAndForget(async()=>Rm(await ul(E),P))}}(Gm(f),y,l,h)}function Xm(n,t,e){let r=e.docs.get(t._key),i=new bi(n);return new Ae(n,i,t._key,r,new Te(e.hasPendingWrites,e.fromCache),t.converter)}(function(t,e=!0){(function(i){un=i})(_u),On(new zt("firestore",(r,{instanceIdentifier:i,options:o})=>{let a=r.getProvider("app").getImmediate(),l=new or(new Bs(r.getProvider("auth-internal")),new qs(a,r.getProvider("app-check-internal")),function(f,y){if(!Object.prototype.hasOwnProperty.apply(f.options,["projectId"]))throw new F(V.INVALID_ARGUMENT,'"projectId" not provided in firebase.initializeApp.');return new ti(f.options.projectId,y)}(a,i),a);return o=Object.assign({useFetchStreams:e},o),l._setSettings(o),l},"PUBLIC").setMultipleInstances(!0)),ce(Tu,Au,t),ce(Tu,Au,"esm2017")})();var Sh={apiKey:"AIzaSyC0nxTdkHSBrTBsUaXWeD9zBCDMnFMyQ5I",authDomain:"level-up-poker.firebaseapp.com",projectId:"level-up-poker",storageBucket:"level-up-poker.firebasestorage.app",messagingSenderId:"1080972857976",appId:"1:1080972857976:web:4f549cd78eee127e25d38d",measurementId:"G-TK6ZHLT7N0"};Bt();var Ma=xt("LupClock"),dr=n=>String(n==null?"":n).replace(/[&<>"']/g,t=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[t]),J=n=>{let t=Number(String(n==null?"":n).replace(/[^0-9.]/g,""));return isFinite(t)?t:0},Dt=n=>(n=Math.round(n),n>=1e6?(n/1e6).toFixed(n%1e6?1:0)+"M":n>=1e4?(n/1e3).toFixed(n%1e3?1:0)+"K":n.toLocaleString());var Oa=n=>"$"+Math.round(n).toLocaleString();function $a(n,t=Date.now()){return(n.base||0)+(n.run&&n.at?Math.max(0,t-n.at):0)}function fn(n,t=Date.now()){let e=n.levels||[],r=$a(n,t),i=0,o=0;for(let a=0;a<e.length;a++){let l=Math.max(1,J(e[a].min))*6e4;if(e[a].brk||o++,r<i+l||a===e.length-1){let h=Math.max(0,i+l-r),f=null,y=h;for(let v=a+1;v<e.length;v++){if(e[v].brk){f=y;break}y+=Math.max(1,J(e[v].min))*6e4}return{i:a,cur:e[a],next:e[a+1]||null,start:i,end:i+l,dur:l,rem:h,el:r,lv:o,toBreak:e[a].brk?null:f,over:r>=i+l&&a===e.length-1}}i+=l}return{i:0,cur:null,next:null,start:0,end:0,dur:1,rem:0,el:r,lv:0,toBreak:null,over:!0}}var id=(n,t)=>(n.levels||[]).slice(0,t).reduce((e,r)=>e+Math.max(1,J(r.min))*6e4,0),Yh=n=>{let t=Math.ceil(n/1e3),e=Math.floor(t/3600),r=Math.floor(t%3600/60),i=t%60;return(e?e+":"+String(r).padStart(2,"0"):r)+":"+String(i).padStart(2,"0")},Zh=n=>n?"".concat(Dt(n.sb)," / ").concat(Dt(n.bb)):"",ug=n=>n&&J(n.ante)?"Ante ".concat(Dt(n.ante)):"No ante";var te=null,pe=()=>{try{return localStorage.getItem("lup.clock.sound")!=="0"}catch{return!0}},fr=()=>{try{return localStorage.getItem("lup.clock.voice")!=="0"}catch{return!0}};function ke(){try{te||(te=new(window.AudioContext||window.webkitAudioContext)),te.state==="suspended"&&te.resume()}catch{}return te}function Ci(n,t=.15,e=.35,r=0,i="sine"){if(!pe())return;let o=ke();if(!o||o.state!=="running")return;let a=o.createOscillator(),l=o.createGain(),h=o.currentTime+r;a.type=i,a.frequency.value=n,a.connect(l),l.connect(o.destination),l.gain.setValueAtTime(1e-4,h),l.gain.exponentialRampToValueAtTime(e,h+.01),l.gain.exponentialRampToValueAtTime(1e-4,h+t),a.start(h),a.stop(h+t+.05)}var La=()=>{Ci(880,.35,.3),Ci(1175,.45,.3,.18),Ci(1568,.6,.25,.36)},lg=()=>{pe()&&pn("zero").then(n=>{let t=ke();if(!n||!t||t.state!=="running")return;let e=t.createBufferSource();e.buffer=n,e.connect(t.destination),e.start()})},hg=()=>Ci(990,.12,.4,0,"square");async function sd(n){if(!(!pe()||!fr()))try{if(Zt.isNativePlatform()){let{TextToSpeech:t}=await Promise.resolve().then(()=>(Lh(),Oh));await t.speak({text:n,lang:"en-US",rate:.95,volume:1});return}if(window.speechSynthesis){let t=new SpeechSynthesisUtterance(n);t.rate=.95,window.speechSynthesis.speak(t)}}catch{}}var ki={},td=new Set;async function pn(n){if(ki[n]||td.has(n))return ki[n];try{let t=await fetch("sfx/"+n+".mp3");if(!t.ok)throw 0;let e=ke();ki[n]=await e.decodeAudioData(await t.arrayBuffer())}catch{td.add(n)}return ki[n]}async function Vi(n,t,e=[]){if(!pe()||!fr())return;let r=ke();if(!r||r.state!=="running")return;let i=await Promise.all(n.map(pn));if(i.some(a=>!a))return sd(t);let o=r.currentTime+.05;i.forEach((a,l)=>{let h=r.createBufferSource();h.buffer=a,h.connect(r.destination),h.start(o),o+=a.duration+(e[l]!=null?e[l]:.12)})}function dg(n,t,e){if(!n)return;if(n.brk){let f=Math.round(J(n.min));return Vi(["brk".concat(f)],"Break. ".concat(f," minutes.").concat(n.note?" "+n.note+".":""))}let r=J(n.sb),i=J(n.bb),o=J(n.ante),a="Level ".concat(t,". ").concat(r,", ").concat(i).concat(o?", ante ".concat(o):"","."),l="b".concat(r,"_").concat(i,"_").concat(o),h=e?["brkover"]:[];pn(l).then(f=>f?Vi([...h,"lv".concat(t),l],a,[.25,.22]):Vi([...h,"lv".concat(t),"n".concat(r),o?"n".concat(i):"f".concat(i),...o?["a".concat(o)]:[]],a,[.25,.22,.08,.1]))}function fg(n){try{let t=fn(n);[t.cur,t.next].forEach(e=>{e&&!e.brk&&pn("b".concat(J(e.sb),"_").concat(J(e.bb),"_").concat(J(e.ante)))}),pn("lv"+(t.lv+1)),pn("min1")}catch{}}var Pi=null;async function ed(n){try{if(Zt.isNativePlatform()){let{KeepAwake:t}=await Promise.resolve().then(()=>($h(),Uh));n?await t.keepAwake():await t.allowSleep();return}n&&navigator.wakeLock?Pi=await navigator.wakeLock.request("screen"):Pi&&(Pi.release(),Pi=null)}catch{}}var Ri=null,Fa=async n=>{if(!Ri)try{Ri=new Set(await(await fetch("sfx/index.json")).json())}catch{Ri=new Set}return Ri.has(n)};async function pg(n,t,e){if(!n)return[];if(n.brk){let h=Math.round(J(n.min));return await Fa("brk"+h)?["brk"+h]:[]}let r=J(n.sb),i=J(n.bb),o=J(n.ante),a=e?["brkover"]:[];if(await Fa("b".concat(r,"_").concat(i,"_").concat(o)))return[...a,"lv".concat(t),"b".concat(r,"_").concat(i,"_").concat(o)];let l=["lv".concat(t),"n".concat(r),o?"n".concat(i):"f".concat(i),...o?["a".concat(o)]:[]];for(let h of l)if(!await Fa(h))return["lv".concat(t)].filter(()=>!1);return[...a,...l]}var mg=(n,t)=>n.brk?"Break \xB7 ".concat(J(n.min)," min"):"Level ".concat(t," \xB7 ").concat(Dt(n.sb),"/").concat(Dt(n.bb)).concat(J(n.ante)?" \xB7 ante ".concat(Dt(n.ante)):"");async function gg(n,t){let e=n.levels||[],r=Date.now(),i=$a(n,r),o=fn(n,r),a=[],l=[],h=e.slice(0,o.i).filter(f=>!f.brk).length;for(let f=o.i;f<e.length;f++){let y=e[f];y.brk||h++;let v=r+(id(n,f)-i),E=v+Math.max(1,J(y.min))*6e4,x=e[f+1];if(a.push({start:v,end:E,title:mg(y,h),text:x?"Next: ".concat(x.brk?"break \xB7 ".concat(J(x.min)," min"):"".concat(Dt(x.sb),"/").concat(Dt(x.bb)).concat(J(x.ante)?" ante ".concat(Dt(x.ante)):"")):"Final level"}),!x)break;E-v>7e4&&l.push({at:E-6e4,clips:["chime",y.brk?"min1b":"min1"],gaps:[.25]});for(let N=10;N>=1;N--)l.push({at:E-N*1e3,clips:["tick"]});let D=h+(x.brk?0:1);l.push({at:E,clips:["zero",...await pg(x,D,!!y.brk)],gaps:[.45,.25,.22,.08,.1]})}return{title:t,levels:a,cues:l.filter(f=>f.at>r-200)}}var nd="",rd=!1;async function yg(n,t){if(!Zt.isNativePlatform()||!n)return;let e="".concat(n.run,"|").concat(n.base,"|").concat(n.at,"|").concat((n.levels||[]).length,"|").concat(t);if(e!==nd){nd=e;try{if(!n.run){await Ma.stop();return}if(!rd){rd=!0;try{let{LocalNotifications:r}=await Promise.resolve().then(()=>(Kh(),Gh));await r.requestPermissions()}catch{}}await Ma.start({plan:JSON.stringify(await gg(n,t))})}catch{}}}var Ba=n=>{Zt.isNativePlatform()&&Ma.setForeground({active:n}).catch(()=>{})},Ua=!0;Zt.isNativePlatform()&&Promise.resolve().then(()=>(Xh(),Jh)).then(({App:n})=>n.addListener("appStateChange",t=>{Ua=t.isActive,Ba(Ua&&!!document.getElementById("clockView"))})).catch(()=>{});var _g="\n#clockView{position:fixed;inset:0;height:100vh;height:100dvh;box-sizing:border-box;z-index:9500;background:radial-gradient(120% 90% at 50% 0%,#1b6a45 0%,#0e1d17 62%);color:#fff;display:flex;flex-direction:column;font-family:inherit;overflow:hidden;-webkit-user-select:none;user-select:none}\n#clockView .ck-top{display:flex;align-items:center;gap:8px;padding:calc(env(safe-area-inset-top,0px) + 8px) 14px 2px}\n#clockView .ck-top h2{margin:0;font:800 17px/1.15 inherit;flex:1;min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}\n#clockView .ck-top small{display:block;font-weight:600;color:#bcd3c5;font-size:12px}\n#clockView .ck-ib{background:rgba(255,255,255,.1);border:1px solid rgba(255,255,255,.18);color:#fff;border-radius:12px;min-width:42px;height:40px;font-size:18px;padding:0 10px}\n#clockView .ck-tv{background:#D9A93A;border-color:#D9A93A;color:#1a1400;font-weight:800;font-size:15px}\n#clockView .ck-main{flex:1;display:flex;flex-direction:column;align-items:center;justify-content:center;padding:2px 16px;text-align:center}\n#clockView .ck-lv{font:800 15px/1 inherit;letter-spacing:.14em;color:#D9A93A;text-transform:uppercase}\n#clockView .ck-time{font:700 calc(min(27vw,20vh,220px)*var(--k,1))/1 'Barlow Condensed',sans-serif;letter-spacing:.01em;margin:calc(6px*var(--k,1)) 0 0;font-variant-numeric:tabular-nums}\n#clockView .ck-bl{font:700 calc(min(10vw,7.5vh,84px)*var(--k,1))/1.05 'Barlow Condensed',sans-serif}\n#clockView .ck-an{font:600 calc(clamp(16px,4.4vw,30px)*var(--k,1))/1.2 Inter,system-ui,sans-serif;color:#d7e6dc;margin-top:2px}\n#clockView .ck-bar{width:100%;max-width:640px;height:8px;border-radius:6px;background:rgba(255,255,255,.12);margin:calc(12px*var(--k,1)) 0 calc(8px*var(--k,1));overflow:hidden;flex:none}\n#clockView .ck-bar i{display:block;height:100%;background:linear-gradient(90deg,#D9A93A,#f5d06b);border-radius:6px}\n#clockView .ck-nx{font-size:clamp(14px,3.8vw,22px);color:#cfe0d5}\n#clockView .ck-nx b{color:#fff}\n#clockView .ck-stats{display:grid;grid-template-columns:repeat(2,1fr);gap:calc(8px*var(--k,1));padding:calc(8px*var(--k,1)) 14px}\n#clockView .ck-st{background:rgba(0,0,0,.25);border:1px solid rgba(255,255,255,.1);border-radius:14px;padding:calc(8px*var(--k,1)) 12px;text-align:left}\n#clockView .ck-st small{display:block;font-size:11.5px;letter-spacing:.08em;text-transform:uppercase;color:#a9c3b4;font-weight:700}\n#clockView .ck-st b{font:700 calc(24px*max(.75,var(--k,1)))/1.15 'Barlow Condensed',sans-serif}\n#clockView .ck-st em{font-style:normal;font-size:12.5px;color:#cfe0d5;margin-left:4px}\n#clockView .ck-pay{padding:0 14px 6px;font-size:13.5px;color:#d7e6dc;text-align:center}\n#clockView .ck-pay span{display:inline-block;background:rgba(217,169,58,.16);border:1px solid rgba(217,169,58,.4);border-radius:10px;padding:3px 8px;margin:2px}\n#clockView .ck-ctl{display:grid;grid-template-columns:repeat(5,1fr);gap:8px;padding:0 14px 8px}\n#clockView .ck-ctl button{height:calc(52px*max(.77,var(--k,1)));border-radius:14px;border:1px solid rgba(255,255,255,.18);background:rgba(255,255,255,.1);color:#fff;font:700 15px inherit}\n#clockView .ck-ctl .go{background:#D9A93A;border-color:#D9A93A;color:#1a1400;font-size:22px}\n#clockView .ck-row2{display:grid;grid-template-columns:1fr 1fr 1fr;gap:8px;padding:0 14px 8px}\n#clockView .ck-row2 button{height:calc(48px*max(.84,var(--k,1)));padding:0 4px;border-radius:12px;border:1px solid rgba(255,255,255,.2);background:rgba(0,0,0,.24);color:#fff;font:600 14.5px/1.1 Inter,system-ui,sans-serif}#clockView .ck-row2 small{display:block;margin-top:2px;font-size:12px;font-weight:600;color:#d9e8df}\n#clockView .ck-snd{margin:4px auto 0;display:block;background:#D9A93A;color:#1a1400;border:0;border-radius:20px;padding:8px 16px;font-weight:800}\n#clockView.warn .ck-time{color:#f5d06b}\n#clockView:after{content:\"\";position:fixed;inset:0;background:#D9A93A;opacity:0;pointer-events:none}\n#clockView.flash:after{animation:ckf .5s ease-in-out 2}\n#clockView.last .ck-time{animation:ckp 1s ease-in-out infinite}\n#clockView[data-bg=blue]{background:radial-gradient(120% 90% at 50% 0%,#294b8b 0%,#080f21 72%)}#clockView[data-bg=red]{background:radial-gradient(120% 90% at 50% 0%,#8f2138 0%,#1f070d 62%)}#clockView[data-bg=purple]{background:radial-gradient(120% 90% at 50% 0%,#5b3a9e 0%,#140c26 62%)}#clockView[data-bg=black]{background:#0a0b0c}\n#clockView.brk{background:radial-gradient(120% 90% at 50% 0%,#127873 0%,#0b1f22 62%)}\n#clockView.paused .ck-time{opacity:.55}\n@keyframes ckf{50%{opacity:.55}}\n@keyframes ckp{50%{transform:scale(1.04);color:#fff3c4}}\n@media (orientation:landscape){\n #clockView{display:grid;grid-template-columns:1.5fr 1fr;grid-template-rows:auto 1fr auto auto;}\n #clockView .ck-top{grid-column:1/3}\n #clockView .ck-main{grid-row:2/5}\n #clockView .ck-time{font-size:calc(min(19vw,42vh)*var(--k,1))}\n #clockView .ck-bl{font-size:calc(min(6.5vw,15vh)*var(--k,1))}\n #clockView .ck-stats{grid-column:2;grid-row:2;align-content:center}\n #clockView .ck-pay{grid-column:2;grid-row:3}\n #clockView .ck-side{grid-column:2;grid-row:4}\n}\n@media (orientation:landscape) and (max-height:420px){#clockView .ck-row2 button{height:36px}#clockView .ck-ctl button{height:38px}#clockView .ck-stats{gap:6px;padding:2px 14px 4px}#clockView .ck-st{padding:4px 10px}#clockView .ck-row2 small{margin-top:0;font-size:11.5px}#clockView .ck-row2,#clockView .ck-ctl{padding-bottom:6px;gap:6px}#clockView .ck-top{padding-bottom:0}#clockView .ck-pay{padding-bottom:4px}}\n#clockView.tv .ck-top h2{font-size:clamp(20px,2.4vw,40px)}#clockView.tv .ck-lv{font-size:clamp(18px,2.4vw,40px)}#clockView.tv .ck-bar{max-width:none;height:14px}#clockView.tv .ck-nx{font-size:clamp(18px,2.3vw,38px)}#clockView.tv .ck-snd{font-size:20px;padding:12px 24px;margin-top:14px}\n#clockView.tv .ck-st{padding:clamp(12px,1.6vw,30px)}#clockView.tv .ck-st small{font-size:clamp(14px,1.4vw,24px)}#clockView.tv .ck-st b,#clockView.tv .ck-st b[style]{font-size:clamp(32px,4vw,76px)!important}#clockView.tv .ck-st em{display:block;margin:0;font-size:clamp(15px,1.5vw,26px)}#clockView.tv .ck-pay{font-size:clamp(16px,1.6vw,28px)}\n@media (orientation:landscape){#clockView.tv{grid-template-columns:1.7fr 1fr}#clockView.tv .ck-stats{gap:12px}#clockView.tv .ck-time{font-size:calc(min(23vw,46vh)*var(--k,1))}#clockView.tv .ck-bl{font-size:min(9vw,18vh)}#clockView.tv .ck-an{font-size:min(3.2vw,7vh)}}\n.ck-mini{display:flex;align-items:center;gap:10px;width:100%;border:0;border-radius:14px;padding:10px 14px;margin:0 0 10px;background:linear-gradient(135deg,#14613d,#0e1d17);color:#fff;text-align:left}.ck-mini span{font-size:22px}.ck-mini b{font:700 20px/1.1 'Barlow Condensed',sans-serif}.ck-mini small{margin-left:auto;color:#D9A93A;font-weight:700;font-size:12.5px}\n.cks h3{margin:18px 0 8px;font:700 21px/1.1 'Barlow Condensed',sans-serif;color:#11502f;text-transform:none;letter-spacing:0}.cks .chips{display:flex;flex-wrap:wrap;gap:8px}.cks .chip{flex:1 0 auto;min-height:48px;min-width:44px;padding:0 10px;border-radius:14px;border:1.5px solid #d8cfbb;background:#fff;color:#1a1a1a;font:700 16px Inter,system-ui,sans-serif}.cks .chip.on{background:#14613d;border-color:#14613d;color:#fff}\n.ck-step{display:grid;grid-template-columns:64px 1fr 64px;gap:10px}.ck-step button{height:60px;border-radius:16px;border:1.5px solid #d8cfbb;background:#fff;color:#11502f;font:700 30px/1 Inter,sans-serif}.cks .ck-step input{height:60px;margin:0;text-align:center;font:800 30px Inter,system-ui,sans-serif;border-radius:16px;border:1.5px solid #d8cfbb;background:#fff;color:#1a1a1a;width:100%;box-sizing:border-box}\n.ck-two{display:grid;grid-template-columns:1fr 1fr;gap:8px}.ck-two .go,.ck-save .go{margin:0!important}.ck-save{display:grid;grid-template-columns:1fr 92px;gap:8px;margin-top:12px}.ck-save input{min-height:48px;margin:0!important;border-radius:12px;border:1.5px solid #d8cfbb;background:#fff;color:#1a1a1a;padding:0 12px;font-size:16px;width:100%;box-sizing:border-box}\n.ck-bg{display:grid;grid-template-columns:repeat(5,1fr);gap:8px}.ck-bg button{display:grid;justify-items:center;gap:6px;padding:8px 2px;border-radius:14px;border:2px solid transparent;background:none;color:#1a1a1a;font:700 14px Inter,system-ui,sans-serif}.ck-bg i{width:44px;height:44px;border-radius:50%}.ck-bg .on{border-color:#14613d;background:#e9f2ec}\n.ck-sum{margin:18px 0 10px!important;padding:14px 16px;border-radius:14px;background:#e9f2ec;color:#1a1a1a;font-size:16px;line-height:1.5}.cks .ck-go{min-height:64px;font-size:21px}.ck-on{display:grid;gap:8px;padding:14px;border-radius:16px;background:#e9f2ec;box-shadow:inset 0 0 0 2px #14613d}.ck-on b{font-size:17px}.ck-on .go{margin:0}\n.ck-tvb{margin-top:18px;padding:16px;border-radius:16px;background:#0e1d17;color:#fff;text-align:center}.ck-tvb b{font:700 24px/1.1 'Barlow Condensed',sans-serif}.ck-tvb p{margin:8px 0 0;color:#dbe8df;font-size:15.5px;line-height:1.45}.ck-tvb .ad{color:#ffe2a6;font-weight:800;font-size:clamp(13px,4.1vw,18px);white-space:nowrap}\n.cke .ckr{display:flex;flex-direction:column;gap:8px;background:#fff;border:1px solid #e3dccb;border-radius:14px;padding:10px 12px;margin:8px 0}.cke .ckr b{font-size:16px}.cke .ckr small{display:block;color:#6a6a60;font-size:13px}.cke .ckb{display:flex;gap:6px;flex-wrap:wrap}.cke .ckb button{flex:1;color:#1a1a1a;min-height:36px;border-radius:10px;border:1px solid #d8cfbb;background:#f3ecdc;font-weight:700;font-size:13.5px;padding:0 8px}.cke .ckb .b-gold{background:#D9A93A;border-color:#D9A93A}.cke .ckb .del{background:#f7e3df;color:#a3241a;border-color:#ecc9c2}\n.chips.ck-pd{display:grid;grid-template-columns:repeat(4,1fr) 1.9fr;gap:8px}.ck-pd .chip{padding:0;margin:0;width:100%}#ckPz{display:grid;gap:8px;margin-top:12px}.cks #ckPz label.ck-pz{display:grid;grid-template-columns:44px 12px 1fr;gap:8px;align-items:center;margin:0;font-size:17px;font-weight:700;color:#1a1a1a}.ck-pz i{font-style:normal;color:#5a5a52}.cks #ckPz input{margin:0;height:50px;width:100%;min-width:0;box-sizing:border-box;padding:0 14px;border:1.5px solid #d8cfbb;border-radius:12px;background:#fff;color:#1a1a1a;font:700 18px Inter,system-ui,sans-serif}.cks #ckPz input::placeholder{color:#6b6b62;opacity:1;font-weight:500}\n#clockView .ck-fin{margin:auto;grid-column:1/-1;grid-row:1/-1;place-self:center;text-align:center;padding:4vw}.ck-fin div{font-size:14vh;line-height:1.1}#clockView .ck-fin h2{margin:0;font:700 9vh/1.1 'Barlow Condensed',sans-serif;color:#D9A93A}.ck-fin p{margin:3vh 0 0;font-size:3.4vh}.ck-fin b{display:block;font:700 15vh/1.1 'Barlow Condensed',sans-serif;overflow-wrap:anywhere}.ck-fin strong{display:block;font-size:6vh}#clockView .ck-fin .ck-ib{margin-top:4vh}\n.ck-nm{display:flex;align-items:center;gap:14px;margin-top:12px;min-height:60px;padding:10px 14px;border-radius:14px;border:1.5px solid #d8cfbb;background:#fff;color:#1a1a1a;cursor:pointer}.cks .ck-nm input{appearance:auto;width:26px;height:26px;min-height:0;margin:0;flex:none;accent-color:#14613d}.ck-nm b{display:block;font-size:17px}.ck-nm small{display:block;margin-top:2px;font-size:14px;color:#4a4a43}\n.ck-ppl{display:grid;gap:8px;margin-top:10px}.ck-add{display:grid;grid-template-columns:1fr 84px;gap:8px}.cks .ck-add input,.ck-dlg input{margin:0;min-height:52px;width:100%;box-sizing:border-box;padding:0 14px;border:1.5px solid #d8cfbb;border-radius:12px;background:#fff;color:#1a1a1a;font:600 17px Inter,system-ui,sans-serif}.ck-add .go{margin:0!important}.ck-tags{display:flex;flex-wrap:wrap;gap:8px}.ck-tags span{display:inline-flex;align-items:center;background:#e9f2ec;color:#1a1a1a;border-radius:12px;padding-left:12px;font-weight:600;font-size:16px}.ck-tags button{min-width:44px;min-height:44px;background:none;border:0;color:#4a4a43;font-size:20px}\n.ck-dlg{position:fixed;inset:0;z-index:9600;background:rgba(0,0,0,.6);display:flex;align-items:center;justify-content:center;padding:16px;font-family:Inter,system-ui,sans-serif}.ck-dlg>div{background:#fbf8f1;color:#1a1a1a;border-radius:20px;padding:18px;max-width:420px;width:100%;max-height:calc(100dvh - 48px);box-sizing:border-box;display:flex;flex-direction:column;gap:10px}.ck-dlg h2{margin:0;font:700 30px/1.1 'Barlow Condensed',sans-serif;color:#11502f}.ck-dlg p{margin:0;font-size:15.5px;line-height:1.4;color:#4a4a43}.ck-dlg .ls{overflow-y:auto;display:grid;gap:8px;min-height:0}.ck-dlg .ls button{display:flex;justify-content:space-between;align-items:center;gap:10px;min-height:54px;padding:8px 14px;border:1.5px solid #d8cfbb;border-radius:12px;background:#fff;color:#1a1a1a;font:700 17px Inter,system-ui,sans-serif;text-align:left}.ck-dlg .ls small{font-weight:500;font-size:14px;color:#4a4a43;flex:none}.ck-dlg h3{margin:6px 0 0;font:700 19px/1.1 'Barlow Condensed',sans-serif;color:#11502f}.ck-dlg .go{margin:0;width:100%;min-height:52px}.ck-dlg .go.ghost{background:#ece5d6;color:#1a1a1a;border-color:transparent}\n#ckEnd>div>*{flex:none}#ckEnd>div{overflow-y:auto;text-align:center;gap:12px}#ckEnd .cup{font-size:52px;line-height:1}#ckEnd h2{font-size:36px}#ckEnd input{text-align:center;font-size:20px;font-weight:700}#ckEnd label{font-size:15px;font-weight:600;display:grid;gap:6px}.ck-fx{display:grid;grid-template-columns:1fr 1fr;gap:8px;text-align:left}.ck-fx div{background:#e9f2ec;border-radius:12px;padding:9px 12px}.ck-fx small{display:block;font-size:13.5px;color:#4a4a43}.ck-fx b{font-size:17px}.ck-rs{text-align:left;background:#fff;border:1.5px solid #d8cfbb;border-radius:12px;overflow:hidden}.ck-rs div{display:grid;grid-template-columns:48px 1fr auto;gap:8px;padding:10px 12px;font-size:16px}.ck-rs div+div{border-top:1px solid #e8e0cf}.ck-rs b{color:#11502f}.ck-rs strong{color:#1a1a1a}.ck-rs small{color:#4a4a43}\n#ckUndo{position:fixed;left:16px;right:16px;bottom:calc(env(safe-area-inset-bottom,0px) + 20px);z-index:9550;margin:auto;max-width:400px;display:flex;justify-content:space-between;align-items:center;background:#fbf8f1;color:#1a1a1a;border-radius:14px;padding:6px 8px 6px 16px;font:600 16px Inter,system-ui,sans-serif;box-shadow:0 6px 24px rgba(0,0,0,.5)}#ckUndo button{min-height:44px;padding:0 16px;border:0;border-radius:10px;background:#d9a93a;color:#1a1400;font-weight:700;font-size:16px}\n.ck-rd{display:grid;grid-template-columns:repeat(3,1fr);gap:8px}.ck-rd button{display:grid;gap:3px;align-content:center;justify-items:center;min-height:82px;padding:8px 4px;border-radius:14px;border:1.5px solid #d8cfbb;background:#fff;color:#1a1a1a;font:400 14px/1.25 Inter,system-ui,sans-serif}.ck-rd b{font:700 22px/1.05 'Barlow Condensed',sans-serif;color:#11502f}.ck-rd .on{background:#14613d;border-color:#14613d;color:#e2efe7}.ck-rd .on b{color:#fff}\n.ck-mine{max-height:300px;overflow-y:auto;background:#fff;border:1.5px solid #d8cfbb;border-radius:14px}.ck-mine>div{display:grid;grid-template-columns:1fr auto;align-items:center}.ck-mine>div+div{border-top:1px solid #e8e0cf}.ck-mine button{background:none;border:0;border-radius:0;color:#1a1a1a;text-align:left;font-family:inherit}.ck-mine .use{min-height:62px;padding:9px 14px}.ck-mine .use b{display:block;font-size:17px;overflow-wrap:anywhere}.ck-mine .use small{display:block;margin-top:2px;font-size:14px;font-weight:400;color:#4a4a43}.ck-mine .rm{min-width:56px;min-height:62px;padding:0 14px;font-size:22px;color:#6b6b62;text-align:center}.ck-mine .rm.sure{font-size:15px;font-weight:700;color:#a3241a}.ck-mine .on{background:#e9f2ec}.ck-mine .on b:after{content:' \u2713';color:#14613d}\n.ck-keep{display:grid;gap:8px;margin-top:14px;padding:14px;border-radius:16px;background:#f0e9da}.ck-keep b{font-size:17px}.cks .ck-keep input{margin:0;min-height:50px;width:100%;box-sizing:border-box;padding:0 14px;border:1.5px solid #d8cfbb;border-radius:12px;background:#fff;color:#1a1a1a;font-size:16px}.ck-keep .go.ghost{background:#fff;color:#1a1a1a;border:1.5px solid #cfc6b0}.ck-keep .msg:empty{display:none}.ck-keep .msg{margin:0}\n.cke .ckl{display:grid;grid-template-columns:28px 1fr 1fr 1fr 58px 30px;gap:5px;align-items:center;margin:4px 0}\n.cke .ckl input{min-height:38px;padding:6px;font-size:15px;text-align:center;background:#fff;color:#1a1a1a;border:1px solid #d8cfbb;border-radius:10px;width:100%;box-sizing:border-box}\n.cke .ckl.b{grid-template-columns:28px 1fr 52px 32px 32px 30px;background:#eef6f1;border-radius:10px;padding:4px 0}.cke .ckl .mv{background:#e3f3e8;color:#11502f}\n.cke .ckl span{font-weight:700;color:#5a5a52;font-size:13px;text-align:center}\n.cke .ckl button{border:0;background:#f2e6e4;color:#a3241a;border-radius:8px;height:34px;font-weight:800}\n.cke .ckh{display:grid;grid-template-columns:28px 1fr 1fr 1fr 58px 30px;gap:5px;font-size:11px;font-weight:700;color:#7a7a70;text-transform:uppercase;text-align:center}\n.cke .ckp{display:flex;gap:6px;flex-wrap:wrap;margin:6px 0}\n.cke .ckp button{flex:1;min-width:90px;font-size:13.5px;padding:8px 4px}.cke .ckp button.on{background:#14613d;color:#fff}\n";typeof document!="undefined"&&setTimeout(()=>od(),0);function od(){if(!document.getElementById("ckCss")){let n=document.createElement("style");n.id="ckCss",n.textContent=_g,document.head.appendChild(n)}}function ad(n){od(),qa();let t=document.createElement("div");t.id="clockView",n.screen&&(t.className="tv"),document.body.appendChild(t);let e=null,r=!1,i=new Set,o=null,a="";ed(!0),Ba(Ua);let l=k=>(typeof n.title=="function"?n.title(k):n.title)||"Game Clock",h=()=>{clearInterval(o),ed(!1),Ba(!1),t.remove(),n.onClose&&n.onClose()};t._close=h;let f=async k=>{ke();let P=n.get();if(!P)return;let O=Date.now(),R=$a(P,O),M=k(P,R,O);M&&(await n.save(M),x(!0))},y=(k,P,O)=>({...k,base:Math.max(0,P),at:k.run?O:null}),v=0;t.addEventListener("pointerdown",()=>{v=Date.now()+900}),["pointerup","pointercancel"].forEach(k=>t.addEventListener(k,()=>{v=Date.now()+80})),t.onclick=k=>{ke();let P=k.target.closest("[data-c]");if(!P)return;let O=P.dataset.c;if(O==="x")return h();if(O==="snd"){try{localStorage.setItem("lup.clock.sound",pe()?"0":"1")}catch{}return pe()&&La(),x(!0)}if(O==="voice"){try{localStorage.setItem("lup.clock.voice",fr()?"0":"1")}catch{}return fr()&&sd("Voice on."),x(!0)}if(O==="tv"&&n.onTv)return n.onTv();if(O==="enable")return ke(),La(),x(!0);if(n.canControl){if(O==="play")return f((R,M,U)=>R.run?{...R,run:!1,base:M,at:null}:{...R,run:!0,base:M,at:U});if(O==="plus")return f((R,M,U)=>{let $=fn(R,U);return y(R,Math.max($.start,M-6e4),U)});if(O==="minus")return f((R,M,U)=>y(R,M+6e4,U));if(O==="next")return f((R,M,U)=>{let $=fn(R,U);return $.i<R.levels.length-1?y(R,$.end,U):null});if(O==="prev")return f((R,M,U)=>{let $=fn(R,U);return y(R,M-$.start>5e3||$.i===0?$.start:id(R,$.i-1),U)});if(O==="edit"&&n.editStructure)return n.editStructure();if(!(O==="reset"&&vg(t,"Reset the clock to level 1?",()=>f(R=>({...R,base:0,at:null,run:!1}))))&&!(n.onPick&&["pl-","en+","rb","ad"].includes(O)&&n.onPick(O,()=>x(!0)))){if(O==="pl-"&&n.onPlayers)return n.onPlayers(-1).then(()=>x(!0));if(O==="pl+"&&n.onPlayers)return n.onPlayers(1).then(()=>x(!0));if(O==="en+"&&n.onPlayers)return n.onPlayers(0,1).then(()=>x(!0));if(O==="rb"&&n.onExtra)return n.onExtra("rebuys").then(()=>x(!0));if(O==="ad"&&n.onExtra)return n.onExtra("addons").then(()=>x(!0))}}};function E(k,P){if(!k.run||!P.cur){e=P.cur?P.i:e;return}if(e!=null&&P.i!==e){t.classList.remove("flash"),t.offsetWidth,t.classList.add("flash"),lg();let M=P.cur,U=P.lv,$=r;setTimeout(()=>dg(M,U,$),750),i=new Set}r=!!P.cur.brk,e=P.i;let O=P.i+":";P.rem<=6e4&&P.rem>58500&&!i.has(O+"m")&&(i.add(O+"m"),La(),P.next&&setTimeout(()=>Vi([P.cur.brk?"min1b":"min1"],P.cur.brk?"One minute left in the break.":"One minute left in this level."),1300));let R=Math.ceil(P.rem/1e3);R>=1&&R<=10&&!i.has(O+R)&&(i.add(O+R),hg())}function x(k){let P=n.get();if(!P){t.innerHTML='<div class="ck-top"><h2>Clock</h2><button class="ck-ib" data-c="x">\u2715</button></div><p style="padding:20px">Loading\u2026</p>';return}let O=Date.now(),R=fn(P,O),M=n.info?n.info(P):{};if(te&&te.state==="running"&&!t._pre&&(t._pre=1,fg(P)),n.canControl&&yg(P,l(P)),E(P,R),t.dataset.bg=P.bg||"",t.classList.toggle("brk",!!(R.cur&&R.cur.brk)),t.classList.toggle("paused",!P.run),t.classList.toggle("warn",P.run&&R.rem<=6e4&&R.rem>0),t.classList.toggle("last",P.run&&R.rem<=1e4&&R.rem>0),n.screen&&P.done){let vt='<div class="ck-fin"><div aria-hidden="true">\u{1F3C6}</div><h2>Tournament over</h2>'.concat(P.done.winner?"<p>Winner</p><b>".concat(dr(P.done.winner),"</b>"):"").concat((M.payouts||[])[0]?"<strong>".concat(Oa(J(M.payouts[0])),"</strong>"):"",'<button class="ck-ib" data-c="x">Close</button></div>');vt!==a&&(a=vt,t.innerHTML=vt);return}let U=R.cur,$=R.next,b=Math.min(100,(R.el-R.start)/R.dur*100),p=(P.levels||[]).filter(vt=>!vt.brk).length,g=M.left||0,_=M.entries||0,w=_*J(P.stack)+J(P.addons)*J(P.addonChips||P.stack)+J(P.rebuys)*J(P.stack),I=g?w/g:0,m=J(P.late),ht=m&&R.lv<=m&&!(U&&U.brk&&R.lv===m),dt=(M.payouts||[]).map((vt,me)=>[J(vt),me+1]).filter(vt=>vt[0]>0),gr=!te||te.state!=="running",Ut='<div class="ck-top"><div style="flex:1;min-width:0"><h2>'.concat(dr((typeof n.title=="function"?n.title(P):n.title)||"Game Clock"),"</h2><small>").concat(dr(n.sub||"")).concat(P.run?"":" \xB7 Paused","</small></div>\n        ").concat(n.onTv?'<button class="ck-ib ck-tv" data-c="tv" aria-label="Show it on a TV">TV</button>':"",'<button class="ck-ib" data-c="snd" aria-label="Sound">').concat(pe()?"\u{1F514}":"\u{1F515}",'</button><button class="ck-ib" data-c="voice" aria-label="Voice">').concat(fr()?"\u{1F5E3}\uFE0F":"\u{1F910}",'</button><button class="ck-ib" data-c="x" aria-label="Close">\u2715</button></div>\n      <div class="ck-main">\n        <div class="ck-lv">').concat(U?U.brk?"Break":"Level ".concat(R.lv," of ").concat(p):"Clock").concat(R.over?" \xB7 final level":"",'</div>\n        <div class="ck-time">').concat(Yh(R.rem),"</div>\n        ").concat(U&&U.brk?'<div class="ck-bl">On break</div><div class="ck-an">'.concat(dr(U.note||"Back soon"),"</div>"):'<div class="ck-bl">'.concat(Zh(U),'</div><div class="ck-an">').concat(ug(U),"</div>"),'\n        <div class="ck-bar"><i style="width:').concat(b.toFixed(1),'%"></i></div>\n        <div class="ck-nx">').concat($?$.brk?"Next: <b>Break \xB7 ".concat($.min," min</b>"):"Next: <b>".concat(Zh($),"</b>").concat(J($.ante)?" \xB7 ante ".concat(Dt($.ante)):""):"Final level").concat(R.toBreak!=null?" &nbsp;\xB7&nbsp; Break in <b>".concat(Yh(R.toBreak),"</b>"):"","</div>\n        ").concat(pe()&&gr?'<button class="ck-snd" data-c="enable">\u{1F508} Tap to turn on sound</button>':"",'\n      </div>\n      <div class="ck-stats">\n        <div class="ck-st"><small>Players</small><b>').concat(g,"</b><em>of ").concat(_,'</em></div>\n        <div class="ck-st"><small>Avg stack</small><b>').concat(I?Dt(I):"\u2013","</b>").concat(I&&U&&!U.brk&&J(U.bb)?"<em>".concat(Math.round(I/J(U.bb))," BB</em>"):"",'</div>\n        <div class="ck-st"><small>Prize pool</small><b>').concat(M.pool?Oa(M.pool):"\u2013",'</b></div>\n        <div class="ck-st"><small>Late reg</small><b style="font-size:18px">').concat(m?ht?"Open to Lv ".concat(m):"Closed":"None","</b></div>\n      </div>\n      ").concat(dt.length?'<div class="ck-pay">'.concat(dt.slice(0,8).map(([vt,me])=>"<span>".concat(["1st","2nd","3rd"][me-1]||me+"th"," ").concat(Oa(vt),"</span>")).join("")).concat(dt.length>8?"<span>+".concat(dt.length-8," more paid</span>"):"","</div>"):"",'\n      <div class="ck-side">').concat(n.canControl?"".concat(n.onPlayers||n.onExtra?'<div class="ck-row2">'.concat(n.onPlayers?'<button data-c="pl-">\u2212 Player Out</button><button data-c="en+" aria-label="Add a new player">+ Player<small>New</small></button>':"").concat(n.onExtra?'<button data-c="rb">+ Rebuy</button>':"").concat(n.onExtra&&!n.onPlayers?'<button data-c="ad">+ Add-on</button><button data-c="edit">Structure</button>':"").concat((n.onPlayers,""),"</div>"):"",'\n        <div class="ck-ctl"><button data-c="prev" aria-label="Previous level">\u23EE</button><button data-c="plus" aria-label="Add a minute">+1m</button><button class="go" data-c="play" aria-label="').concat(P.run?"Pause":"Start",'">').concat(P.run?"\u23F8":"\u25B6",'</button><button data-c="minus" aria-label="Take a minute">\u22121m</button><button data-c="next" aria-label="Next level">\u23ED</button></div>\n        <div class="ck-row2" style="padding-bottom:calc(env(safe-area-inset-bottom,0px) + 12px)">').concat(n.onPlayers?'<button data-c="edit">Settings</button><button data-c="ad">+ Add-on</button>':"<span></span><span></span>",'<button data-c="reset">Reset</button></div>'):n.screen?"":'<p style="text-align:center;color:#a9c3b4;font-size:13px;padding:0 0 calc(env(safe-area-inset-bottom,0px) + 14px)">The admin and dealers run the clock. It updates live here.</p>',"</div>");(k||Ut!==a&&Date.now()>v)&&(a=Ut,t.innerHTML=Ut);let ee=[t.clientWidth,t.clientHeight,dt.length,!!(U&&U.brk),gr].join();for(ee!==D&&(D=ee,N=1,t.style.setProperty("--k",1),t.style.overflow="");t.scrollHeight>t.clientHeight+1&&N>.42;)N=Math.round((N-.04)*100)/100,t.style.setProperty("--k",N);N<=.42&&t.scrollHeight>t.clientHeight+1&&(t.style.overflow="auto")}let D="",N=1;return x(!0),o=setInterval(()=>{if(!document.body.contains(t))return clearInterval(o);x()},250),{close:h,redraw:()=>x(!0)}}function qa(){let n=document.getElementById("clockView");n&&(n._close?n._close():n.remove())}function vg(n,t,e){let r=document.createElement("div");return r.style.cssText="position:fixed;inset:0;z-index:9600;background:rgba(0,0,0,.55);display:flex;align-items:center;justify-content:center;padding:24px",r.innerHTML='<div style="background:#faf6ec;color:#1a1a1a;border-radius:18px;padding:18px;max-width:340px;width:100%"><p style="font-weight:700;font-size:17px;margin:0 0 14px">'.concat(dr(t),'</p><div style="display:flex;gap:8px"><button class="go ghost" style="flex:1" data-n>Cancel</button><button class="b-gold go" style="flex:1" data-y>Yes</button></div></div>'),document.body.appendChild(r),r.onclick=i=>{i.target.closest("[data-y]")?(r.remove(),e()):(i.target.closest("[data-n]")||i.target===r)&&r.remove()},!0}var wg=Th(As(Sh)),mn=n=>document.querySelector(n),St=null,mr=null,Ni=null,pr="",Oi=n=>{mn("#m").textContent=n||""};function Di(n){mr&&mr(),mr=null,St=null,pr="",qa(),Ni=null,mn("#ask").hidden=!1,Oi(n)}function cd(n){Oi("Looking for the clock\u2026"),mr=xh(Ih(wg,"screens",n),t=>{if(!t.exists()){Di(pr?"The clock was turned off. Type a new code to show another.":"That code doesn't match a clock. Check it and try again.");return}if(St=t.data(),St.over&&!pr){Di("That tournament is finished.");return}try{history.replaceState(null,"","?c="+n)}catch{}pr?Ni&&Ni.redraw():(pr=n,mn("#ask").hidden=!0,Oi(""),Ni=ad({title:()=>St?St.title:"",sub:"",screen:!0,get:()=>St&&St.clock&&St.clock.levels?St.clock:null,save:async()=>{},canControl:!1,info:()=>({entries:St.entries,left:St.left,pool:St.pool,payouts:St.payouts||[]}),onClose:()=>{if(mr){try{history.replaceState(null,"",location.pathname)}catch{}Di("")}}}))},()=>Di("Could not connect. Check the internet and try again."))}mn("#f").onsubmit=n=>{n.preventDefault();let t=mn("#c").value.toUpperCase().replace(/[^A-Z0-9]/g,"");if(t.length!==5){Oi("The code is 5 letters and numbers.");return}cd(t)};var ja=(new URLSearchParams(location.search).get("c")||"").toUpperCase().replace(/[^A-Z0-9]/g,"");ja.length===5&&(mn("#c").value=ja,cd(ja));})();
/*! Bundled license information:

@capacitor/core/dist/index.js:
  (*! Capacitor: https://capacitorjs.com/ - MIT License *)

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
