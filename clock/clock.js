(()=>{var qd=Object.defineProperty;var It=(n,t)=>()=>(n&&(t=n(n=0)),t);var re=(n,t)=>{for(var e in t)qd(n,e,{get:t[e],enumerable:!0})};var cn,ur,Ym,Zm,tg,Xt,At,Tt,xh,kh,Aa,py,eg,ng,rg,ig,Sa,my,Ph,Rh,xa,gy,Mt=It(()=>{(function(n){n.Unimplemented="UNIMPLEMENTED",n.Unavailable="UNAVAILABLE"})(cn||(cn={}));ur=class extends Error{constructor(t,e,r){super(t),this.message=t,this.code=e,this.data=r}},Ym=n=>{var t,e;return n!=null&&n.androidBridge?"android":!((e=(t=n==null?void 0:n.webkit)===null||t===void 0?void 0:t.messageHandlers)===null||e===void 0)&&e.bridge?"ios":"web"},Zm=n=>{let t=n.CapacitorCustomPlatform||null,e=n.Capacitor||{},r=e.Plugins=e.Plugins||{},i=()=>t!==null?t.name:Ym(n),o=()=>i()!=="web",a=v=>{let b=f.get(v);return!!(b!=null&&b.platforms.has(i())||l(v))},l=v=>{var b;return(b=e.PluginHeaders)===null||b===void 0?void 0:b.find(k=>k.name===v)},h=v=>n.console.error(v),f=new Map,y=(v,b={})=>{let k=f.get(v);if(k)return console.warn('Capacitor plugin "'.concat(v,'" already registered. Cannot register plugins twice.')),k.proxy;let S=i(),R=l(v),x,F=async()=>(!x&&S in b?x=typeof b[S]=="function"?x=await b[S]():x=b[S]:t!==null&&!x&&"web"in b&&(x=typeof b.web=="function"?x=await b.web():x=b.web),x),N=(p,g)=>{var _,w;if(R){let T=R==null?void 0:R.methods.find(m=>g===m.name);if(T)return T.rtype==="promise"?m=>e.nativePromise(v,g.toString(),m):(m,at)=>e.nativeCallback(v,g.toString(),m,at);if(p)return(_=p[g])===null||_===void 0?void 0:_.bind(p)}else{if(p)return(w=p[g])===null||w===void 0?void 0:w.bind(p);throw new ur('"'.concat(v,'" plugin is not implemented on ').concat(S),cn.Unimplemented)}},L=p=>{let g,_=(...w)=>{let T=F().then(m=>{let at=N(m,p);if(at){let dt=at(...w);return g=dt==null?void 0:dt.remove,dt}else throw new ur('"'.concat(v,".").concat(p,'()" is not implemented on ').concat(S),cn.Unimplemented)});return p==="addListener"&&(T.remove=async()=>g()),T};return _.toString=()=>"".concat(p.toString(),"() { [capacitor code] }"),Object.defineProperty(_,"name",{value:p,writable:!1,configurable:!1}),_},Q=L("addListener"),lt=L("removeListener"),H=(p,g)=>{let _=Q({eventName:p},g).then(m=>m),w=async()=>{let m=await _;await lt({eventName:p,callbackId:m})},T=new Promise(m=>_.then(()=>m({remove:w})));return T.remove=async()=>{console.warn("Using addListener() without 'await' is deprecated."),await w()},T},E=new Proxy({},{get(p,g){switch(g){case"$$typeof":return;case"toJSON":return()=>({});case"addListener":return R?H:Q;case"removeListener":return lt;default:return L(g)}}});return r[v]=E,f.set(v,{name:v,proxy:E,platforms:new Set([...Object.keys(b),...R?[S]:[]])}),E};return e.convertFileSrc||(e.convertFileSrc=v=>v),e.getPlatform=i,e.handleError=h,e.isNativePlatform=o,e.isPluginAvailable=a,e.registerPlugin=y,e.Exception=ur,e.DEBUG=!!e.DEBUG,e.isLoggingEnabled=!!e.isLoggingEnabled,e},tg=n=>n.Capacitor=Zm(n),Xt=tg(typeof globalThis!="undefined"?globalThis:typeof self!="undefined"?self:typeof window!="undefined"?window:typeof global!="undefined"?global:{}),At=Xt.registerPlugin,Tt=class{constructor(){this.listeners={},this.retainedEventArguments={},this.windowListeners={}}addListener(t,e){let r=!1;this.listeners[t]||(this.listeners[t]=[],r=!0),this.listeners[t].push(e);let o=this.windowListeners[t];o&&!o.registered&&this.addWindowListener(o),r&&this.sendRetainedArgumentsForEvent(t);let a=async()=>this.removeListener(t,e);return Promise.resolve({remove:a})}async removeAllListeners(){this.listeners={};for(let t in this.windowListeners)this.removeWindowListener(this.windowListeners[t]);this.windowListeners={}}notifyListeners(t,e,r){let i=this.listeners[t];if(!i){if(r){let o=this.retainedEventArguments[t];o||(o=[]),o.push(e),this.retainedEventArguments[t]=o}return}i.forEach(o=>o(e))}hasListeners(t){var e;return!!(!((e=this.listeners[t])===null||e===void 0)&&e.length)}registerWindowListener(t,e){this.windowListeners[e]={registered:!1,windowEventName:t,pluginEventName:e,handler:r=>{this.notifyListeners(e,r)}}}unimplemented(t="not implemented"){return new Xt.Exception(t,cn.Unimplemented)}unavailable(t="not available"){return new Xt.Exception(t,cn.Unavailable)}async removeListener(t,e){let r=this.listeners[t];if(!r)return;let i=r.indexOf(e);i!==-1&&this.listeners[t].splice(i,1),this.listeners[t].length||this.removeWindowListener(this.windowListeners[t])}addWindowListener(t){window.addEventListener(t.windowEventName,t.handler),t.registered=!0}removeWindowListener(t){t&&(window.removeEventListener(t.windowEventName,t.handler),t.registered=!1)}sendRetainedArgumentsForEvent(t){let e=this.retainedEventArguments[t];e&&(delete this.retainedEventArguments[t],e.forEach(r=>{this.notifyListeners(t,r)}))}},xh=n=>encodeURIComponent(n).replace(/%(2[346B]|5E|60|7C)/g,decodeURIComponent).replace(/[()]/g,escape),kh=n=>n.replace(/(%[\dA-F]{2})+/gi,decodeURIComponent),Aa=class extends Tt{async getCookies(){let t=document.cookie,e={};return t.split(";").forEach(r=>{if(r.length<=0)return;let[i,o]=r.replace(/=/,"CAP_COOKIE").split("CAP_COOKIE");i=kh(i).trim(),o=kh(o).trim(),e[i]=o}),e}async setCookie(t){try{let e=xh(t.key),r=xh(t.value),i=t.expires?"; expires=".concat(t.expires.replace("expires=","")):"",o=(t.path||"/").replace("path=",""),a=t.url!=null&&t.url.length>0?"domain=".concat(t.url):"";document.cookie="".concat(e,"=").concat(r||"").concat(i,"; path=").concat(o,"; ").concat(a,";")}catch(e){return Promise.reject(e)}}async deleteCookie(t){try{document.cookie="".concat(t.key,"=; Max-Age=0")}catch(e){return Promise.reject(e)}}async clearCookies(){try{let t=document.cookie.split(";")||[];for(let e of t)document.cookie=e.replace(/^ +/,"").replace(/=.*/,"=;expires=".concat(new Date().toUTCString(),";path=/"))}catch(t){return Promise.reject(t)}}async clearAllCookies(){try{await this.clearCookies()}catch(t){return Promise.reject(t)}}},py=At("CapacitorCookies",{web:()=>new Aa}),eg=async n=>new Promise((t,e)=>{let r=new FileReader;r.onload=()=>{let i=r.result;t(i.indexOf(",")>=0?i.split(",")[1]:i)},r.onerror=i=>e(i),r.readAsDataURL(n)}),ng=(n={})=>{let t=Object.keys(n);return Object.keys(n).map(i=>i.toLocaleLowerCase()).reduce((i,o,a)=>(i[o]=n[t[a]],i),{})},rg=(n,t=!0)=>n?Object.entries(n).reduce((r,i)=>{let[o,a]=i,l,h;return Array.isArray(a)?(h="",a.forEach(f=>{l=t?encodeURIComponent(f):f,h+="".concat(o,"=").concat(l,"&")}),h.slice(0,-1)):(l=t?encodeURIComponent(a):a,h="".concat(o,"=").concat(l)),"".concat(r,"&").concat(h)},"").substr(1):null,ig=(n,t={})=>{let e=Object.assign({method:n.method||"GET",headers:n.headers},t),i=ng(n.headers)["content-type"]||"";if(typeof n.data=="string")e.body=n.data;else if(i.includes("application/x-www-form-urlencoded")){let o=new URLSearchParams;for(let[a,l]of Object.entries(n.data||{}))o.set(a,l);e.body=o.toString()}else if(i.includes("multipart/form-data")||n.data instanceof FormData){let o=new FormData;if(n.data instanceof FormData)n.data.forEach((l,h)=>{o.append(h,l)});else for(let l of Object.keys(n.data))o.append(l,n.data[l]);e.body=o;let a=new Headers(e.headers);a.delete("content-type"),e.headers=a}else(i.includes("application/json")||typeof n.data=="object")&&(e.body=JSON.stringify(n.data));return e},Sa=class extends Tt{async request(t){let e=ig(t,t.webFetchExtra),r=rg(t.params,t.shouldEncodeUrlParams),i=r?"".concat(t.url,"?").concat(r):t.url,o=await fetch(i,e),a=o.headers.get("content-type")||"",{responseType:l="text"}=o.ok?t:{};a.includes("application/json")&&(l="json");let h,f;switch(l){case"arraybuffer":case"blob":f=await o.blob(),h=await eg(f);break;case"json":h=await o.json();break;case"document":case"text":default:h=await o.text()}let y={};return o.headers.forEach((v,b)=>{y[b]=v}),{data:h,headers:y,status:o.status,url:o.url}}async get(t){return this.request(Object.assign(Object.assign({},t),{method:"GET"}))}async post(t){return this.request(Object.assign(Object.assign({},t),{method:"POST"}))}async put(t){return this.request(Object.assign(Object.assign({},t),{method:"PUT"}))}async patch(t){return this.request(Object.assign(Object.assign({},t),{method:"PATCH"}))}async delete(t){return this.request(Object.assign(Object.assign({},t),{method:"DELETE"}))}},my=At("CapacitorHttp",{web:()=>new Sa});(function(n){n.Dark="DARK",n.Light="LIGHT",n.Default="DEFAULT"})(Ph||(Ph={}));(function(n){n.StatusBar="StatusBar",n.NavigationBar="NavigationBar"})(Rh||(Rh={}));xa=class extends Tt{async setStyle(){this.unavailable("not available for web")}async setAnimation(){this.unavailable("not available for web")}async show(){this.unavailable("not available for web")}async hide(){this.unavailable("not available for web")}},gy=At("SystemBars",{web:()=>new xa})});var ka,Ch=It(()=>{(function(n){n[n.Flush=0]="Flush",n[n.Add=1]="Add"})(ka||(ka={}))});var Vh={};re(Vh,{TextToSpeechWeb:()=>Pa});var Pa,Dh=It(()=>{Mt();Pa=class extends Tt{constructor(){super(),this.speechSynthesis=null,"speechSynthesis"in window&&(this.speechSynthesis=window.speechSynthesis,window.addEventListener("beforeunload",()=>{this.stop()}))}async speak(t){this.speechSynthesis||this.throwUnsupportedError(),await this.stop();let e=this.speechSynthesis,r=this.createSpeechSynthesisUtterance(t);return new Promise((i,o)=>{r.onend=()=>{i()},r.onerror=a=>{o(a)},e.speak(r)})}async stop(){this.speechSynthesis||this.throwUnsupportedError(),this.speechSynthesis.cancel()}async getSupportedLanguages(){return{languages:this.getSpeechSynthesisVoices().map(i=>i.lang).filter((i,o,a)=>a.indexOf(i)==o)}}async getSupportedVoices(){return{voices:this.getSpeechSynthesisVoices()}}async isLanguageSupported(t){return{supported:(await this.getSupportedLanguages()).languages.includes(t.lang)}}async openInstall(){this.throwUnimplementedError()}createSpeechSynthesisUtterance(t){let e=this.getSpeechSynthesisVoices(),r=new SpeechSynthesisUtterance,{text:i,lang:o,rate:a,pitch:l,volume:h,voice:f}=t;return f!==void 0&&(r.voice=e[f]),h!==void 0&&(r.volume=h>=0&&h<=1?h:1),a!==void 0&&(r.rate=a>=.1&&a<=10?a:1),l!==void 0&&(r.pitch=l>=0&&l<=2?l:2),o&&(r.lang=o),r.text=i,r}getSpeechSynthesisVoices(){return this.speechSynthesis||this.throwUnsupportedError(),(!this.supportedVoices||this.supportedVoices.length<1)&&(this.supportedVoices=this.speechSynthesis.getVoices()),this.supportedVoices}throwUnsupportedError(){throw this.unavailable("SpeechSynthesis API not available in this browser.")}throwUnimplementedError(){throw this.unimplemented("Not implemented on web.")}}});var Nh={};re(Nh,{QueueStrategy:()=>ka,TextToSpeech:()=>sg});var sg,Oh=It(()=>{Mt();Ch();sg=At("TextToSpeech",{web:()=>Promise.resolve().then(()=>(Dh(),Vh)).then(n=>new n.TextToSpeechWeb)});"speechSynthesis"in window&&window.speechSynthesis});var Lh=It(()=>{});var Fh={};re(Fh,{KeepAwakeWeb:()=>Ra});var Ra,Mh=It(()=>{Mt();Ra=class extends Tt{constructor(){super(...arguments),this.wakeLock=null,this._isSupported=typeof navigator!="undefined"&&"wakeLock"in navigator,this.handleVisibilityChange=()=>{document.visibilityState==="visible"&&this.keepAwake()}}async keepAwake(){this._isSupported||this.throwUnsupportedError(),this.wakeLock&&await this.allowSleep(),this.wakeLock=await navigator.wakeLock.request("screen"),document.addEventListener("visibilitychange",this.handleVisibilityChange),document.addEventListener("fullscreenchange",this.handleVisibilityChange)}async allowSleep(){var t;this._isSupported||this.throwUnsupportedError(),(t=this.wakeLock)===null||t===void 0||t.release(),this.wakeLock=null,document.removeEventListener("visibilitychange",this.handleVisibilityChange),document.removeEventListener("fullscreenchange",this.handleVisibilityChange)}async isSupported(){return{isSupported:this._isSupported}}async isKeptAwake(){return this._isSupported||this.throwUnsupportedError(),{isKeptAwake:!!this.wakeLock}}throwUnsupportedError(){throw this.unavailable("Screen Wake Lock API not available in this browser.")}}});var Bh={};re(Bh,{KeepAwake:()=>og});var og,Uh=It(()=>{Mt();Lh();og=At("KeepAwake",{web:()=>Promise.resolve().then(()=>(Mh(),Fh)).then(n=>new n.KeepAwakeWeb)})});var Ca,$h=It(()=>{(function(n){n[n.Sunday=1]="Sunday",n[n.Monday=2]="Monday",n[n.Tuesday=3]="Tuesday",n[n.Wednesday=4]="Wednesday",n[n.Thursday=5]="Thursday",n[n.Friday=6]="Friday",n[n.Saturday=7]="Saturday"})(Ca||(Ca={}))});var qh={};re(qh,{LocalNotificationsWeb:()=>Va});var Va,jh=It(()=>{Mt();Va=class extends Tt{constructor(){super(...arguments),this.pending=[],this.deliveredNotifications=[],this.hasNotificationSupport=()=>{if(!("Notification"in window)||!Notification.requestPermission)return!1;if(Notification.permission!=="granted")try{new Notification("")}catch(t){if(t instanceof Error&&t.name==="TypeError")return!1}return!0}}async getDeliveredNotifications(){let t=[];for(let e of this.deliveredNotifications){let r={title:e.title,id:parseInt(e.tag),body:e.body};t.push(r)}return{notifications:t}}async removeDeliveredNotifications(t){for(let e of t.notifications){let r=this.deliveredNotifications.find(i=>i.tag===String(e.id));r==null||r.close(),this.deliveredNotifications=this.deliveredNotifications.filter(()=>!r)}}async removeDeliveredNotificationsById(t){for(let e of t.ids){let r=this.deliveredNotifications.find(i=>i.tag===String(e));r==null||r.close(),this.deliveredNotifications=this.deliveredNotifications.filter(i=>i!==r)}}async removeAllDeliveredNotifications(){for(let t of this.deliveredNotifications)t.close();this.deliveredNotifications=[]}async getByIds(t){let e=t.ids.map(o=>String(o)),r=this.pending.filter(o=>e.includes(String(o.id))),i=this.deliveredNotifications.filter(o=>e.includes(o.tag)).map(o=>this.deliveredToSchema(o));return{notifications:[...r,...i]}}async getAll(t){let e=[...this.pending],r=this.deliveredNotifications.map(i=>this.deliveredToSchema(i));return(t==null?void 0:t.state)==="SCHEDULED"?{notifications:e}:(t==null?void 0:t.state)==="TRIGGERED"?{notifications:r}:{notifications:[...e,...r]}}deliveredToSchema(t){return{title:t.title,id:parseInt(t.tag),body:t.body}}async createChannel(){throw this.unimplemented("Not implemented on web.")}async deleteChannel(){throw this.unimplemented("Not implemented on web.")}async listChannels(){throw this.unimplemented("Not implemented on web.")}async schedule(t){if(!this.hasNotificationSupport())throw this.unavailable("Notifications not supported in this browser.");for(let e of t.notifications)this.sendNotification(e);return{notifications:t.notifications.map(e=>({id:e.id}))}}async update(t){if(!this.hasNotificationSupport())throw this.unavailable("Notifications not supported in this browser.");let e=[];for(let r of t.notifications){let i=this.pending.findIndex(o=>o.id===r.id);i!==-1&&(this.pending.splice(i,1),this.sendNotification(r),e.push(r))}return{notifications:e.map(r=>({id:r.id}))}}async getPending(){return{notifications:this.pending}}async cancelAll(){this.pending=[]}async registerActionTypes(){throw this.unimplemented("Not implemented on web.")}async cancel(t){this.pending=this.pending.filter(e=>!t.notifications.find(r=>r.id===e.id))}async areEnabled(){let{display:t}=await this.checkPermissions();return{value:t==="granted"}}async changeExactNotificationSetting(){throw this.unimplemented("Not implemented on web.")}async checkExactNotificationSetting(){throw this.unimplemented("Not implemented on web.")}async requestPermissions(){if(!this.hasNotificationSupport())throw this.unavailable("Notifications not supported in this browser.");return{display:this.transformNotificationPermission(await Notification.requestPermission())}}async checkPermissions(){if(!this.hasNotificationSupport())throw this.unavailable("Notifications not supported in this browser.");return{display:this.transformNotificationPermission(Notification.permission)}}transformNotificationPermission(t){switch(t){case"granted":return"granted";case"denied":return"denied";default:return"prompt"}}sendPending(){var t;let e=[],r=new Date().getTime();for(let i of this.pending)!((t=i.schedule)===null||t===void 0)&&t.at&&i.schedule.at.getTime()<=r&&(this.buildNotification(i),e.push(i));this.pending=this.pending.filter(i=>!e.find(o=>o===i))}sendNotification(t){var e;if(!((e=t.schedule)===null||e===void 0)&&e.at){let r=t.schedule.at.getTime()-new Date().getTime();this.pending.push(t),setTimeout(()=>{this.sendPending()},r);return}this.buildNotification(t)}buildNotification(t){let e=new Notification(t.title,{body:t.body,tag:String(t.id)});return e.addEventListener("click",this.onClick.bind(this,t),!1),e.addEventListener("show",this.onShow.bind(this,t),!1),e.addEventListener("close",()=>{this.deliveredNotifications=this.deliveredNotifications.filter(()=>!this)},!1),this.deliveredNotifications.push(e),e}onClick(t){let e={actionId:"tap",notification:t};this.notifyListeners("localNotificationActionPerformed",e)}onShow(t){this.notifyListeners("localNotificationReceived",t)}}});var zh={};re(zh,{LocalNotifications:()=>ag,Weekday:()=>Ca});var ag,Gh=It(()=>{Mt();$h();ag=At("LocalNotifications",{web:()=>Promise.resolve().then(()=>(jh(),qh)).then(n=>new n.LocalNotificationsWeb)})});var Kh=It(()=>{});var Hh={};re(Hh,{AppWeb:()=>Da});var Da,Wh=It(()=>{Mt();Da=class extends Tt{constructor(){super(),this.handleVisibilityChange=()=>{let t={isActive:document.hidden!==!0};this.notifyListeners("appStateChange",t),document.hidden?this.notifyListeners("pause",null):this.notifyListeners("resume",null)},document.addEventListener("visibilitychange",this.handleVisibilityChange,!1)}exitApp(){throw this.unimplemented("Not implemented on web.")}async getInfo(){throw this.unimplemented("Not implemented on web.")}async getLaunchUrl(){return{url:""}}async getState(){return{isActive:document.hidden!==!0}}async minimizeApp(){throw this.unimplemented("Not implemented on web.")}async toggleBackButtonHandler(){throw this.unimplemented("Not implemented on web.")}async getAppLanguage(){return{value:navigator.language.split("-")[0].toLowerCase()}}}});var Qh={};re(Qh,{App:()=>cg});var cg,Jh=It(()=>{Mt();Kh();cg=At("App",{web:()=>Promise.resolve().then(()=>(Wh(),Hh)).then(n=>new n.AppWeb)})});var jc=()=>{};var Kc=function(n){let t=[],e=0;for(let r=0;r<n.length;r++){let i=n.charCodeAt(r);i<128?t[e++]=i:i<2048?(t[e++]=i>>6|192,t[e++]=i&63|128):(i&64512)===55296&&r+1<n.length&&(n.charCodeAt(r+1)&64512)===56320?(i=65536+((i&1023)<<10)+(n.charCodeAt(++r)&1023),t[e++]=i>>18|240,t[e++]=i>>12&63|128,t[e++]=i>>6&63|128,t[e++]=i&63|128):(t[e++]=i>>12|224,t[e++]=i>>6&63|128,t[e++]=i&63|128)}return t},jd=function(n){let t=[],e=0,r=0;for(;e<n.length;){let i=n[e++];if(i<128)t[r++]=String.fromCharCode(i);else if(i>191&&i<224){let o=n[e++];t[r++]=String.fromCharCode((i&31)<<6|o&63)}else if(i>239&&i<365){let o=n[e++],a=n[e++],l=n[e++],h=((i&7)<<18|(o&63)<<12|(a&63)<<6|l&63)-65536;t[r++]=String.fromCharCode(55296+(h>>10)),t[r++]=String.fromCharCode(56320+(h&1023))}else{let o=n[e++],a=n[e++];t[r++]=String.fromCharCode((i&15)<<12|(o&63)<<6|a&63)}}return t.join("")},Hc={byteToCharMap_:null,charToByteMap_:null,byteToCharMapWebSafe_:null,charToByteMapWebSafe_:null,ENCODED_VALS_BASE:"ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789",get ENCODED_VALS(){return this.ENCODED_VALS_BASE+"+/="},get ENCODED_VALS_WEBSAFE(){return this.ENCODED_VALS_BASE+"-_."},HAS_NATIVE_SUPPORT:typeof atob=="function",encodeByteArray(n,t){if(!Array.isArray(n))throw Error("encodeByteArray takes an array as a parameter");this.init_();let e=t?this.byteToCharMapWebSafe_:this.byteToCharMap_,r=[];for(let i=0;i<n.length;i+=3){let o=n[i],a=i+1<n.length,l=a?n[i+1]:0,h=i+2<n.length,f=h?n[i+2]:0,y=o>>2,v=(o&3)<<4|l>>4,b=(l&15)<<2|f>>6,k=f&63;h||(k=64,a||(b=64)),r.push(e[y],e[v],e[b],e[k])}return r.join("")},encodeString(n,t){return this.HAS_NATIVE_SUPPORT&&!t?btoa(n):this.encodeByteArray(Kc(n),t)},decodeString(n,t){return this.HAS_NATIVE_SUPPORT&&!t?atob(n):jd(this.decodeStringToByteArray(n,t))},decodeStringToByteArray(n,t){this.init_();let e=t?this.charToByteMapWebSafe_:this.charToByteMap_,r=[];for(let i=0;i<n.length;){let o=e[n.charAt(i++)],l=i<n.length?e[n.charAt(i)]:0;++i;let f=i<n.length?e[n.charAt(i)]:64;++i;let v=i<n.length?e[n.charAt(i)]:64;if(++i,o==null||l==null||f==null||v==null)throw new ss;let b=o<<2|l>>4;if(r.push(b),f!==64){let k=l<<4&240|f>>2;if(r.push(k),v!==64){let S=f<<6&192|v;r.push(S)}}}return r},init_(){if(!this.byteToCharMap_){this.byteToCharMap_={},this.charToByteMap_={},this.byteToCharMapWebSafe_={},this.charToByteMapWebSafe_={};for(let n=0;n<this.ENCODED_VALS.length;n++)this.byteToCharMap_[n]=this.ENCODED_VALS.charAt(n),this.charToByteMap_[this.byteToCharMap_[n]]=n,this.byteToCharMapWebSafe_[n]=this.ENCODED_VALS_WEBSAFE.charAt(n),this.charToByteMapWebSafe_[this.byteToCharMapWebSafe_[n]]=n,n>=this.ENCODED_VALS_BASE.length&&(this.charToByteMap_[this.ENCODED_VALS_WEBSAFE.charAt(n)]=n,this.charToByteMapWebSafe_[this.ENCODED_VALS.charAt(n)]=n)}}},ss=class extends Error{constructor(){super(...arguments),this.name="DecodeBase64StringError"}},zd=function(n){let t=Kc(n);return Hc.encodeByteArray(t,!0)},Cn=function(n){return zd(n).replace(/\./g,"")},Wc=function(n){try{return Hc.decodeString(n,!0)}catch(t){console.error("base64Decode failed: ",t)}return null};function Qc(){if(typeof self!="undefined")return self;if(typeof window!="undefined")return window;if(typeof global!="undefined")return global;throw new Error("Unable to locate global object.")}var Gd=()=>Qc().__FIREBASE_DEFAULTS__,Kd=()=>{if(typeof process=="undefined"||typeof process.env=="undefined")return;let n=process.env.__FIREBASE_DEFAULTS__;if(n)return JSON.parse(n)},Hd=()=>{if(typeof document=="undefined")return;let n;try{n=document.cookie.match(/__FIREBASE_DEFAULTS__=([^;]+)/)}catch{return}let t=n&&Wc(n[1]);return t&&JSON.parse(t)},os=()=>{try{return jc()||Gd()||Kd()||Hd()}catch(n){console.info("Unable to get __FIREBASE_DEFAULTS__ due to: ".concat(n));return}},Wd=n=>{var t,e;return(e=(t=os())===null||t===void 0?void 0:t.emulatorHosts)===null||e===void 0?void 0:e[n]},Jc=n=>{let t=Wd(n);if(!t)return;let e=t.lastIndexOf(":");if(e<=0||e+1===t.length)throw new Error("Invalid host ".concat(t," with no separate hostname and port!"));let r=parseInt(t.substring(e+1),10);return t[0]==="["?[t.substring(1,e-1),r]:[t.substring(0,e),r]},as=()=>{var n;return(n=os())===null||n===void 0?void 0:n.config};var Cr=class{constructor(){this.reject=()=>{},this.resolve=()=>{},this.promise=new Promise((t,e)=>{this.resolve=t,this.reject=e})}wrapCallback(t){return(e,r)=>{e?this.reject(e):this.resolve(r),typeof t=="function"&&(this.promise.catch(()=>{}),t.length===1?t(e):t(e,r))}}};function Vr(n){try{return(n.startsWith("http://")||n.startsWith("https://")?new URL(n).hostname:n).endsWith(".cloudworkstations.dev")}catch{return!1}}async function Xc(n){return(await fetch(n,{credentials:"include"})).ok}function Yc(n,t){if(n.uid)throw new Error('The "uid" field is no longer supported by mockUserToken. Please use "sub" instead for Firebase Auth User ID.');let e={alg:"none",type:"JWT"},r=t||"demo-project",i=n.iat||0,o=n.sub||n.user_id;if(!o)throw new Error("mockUserToken must contain 'sub' or 'user_id' field!");let a=Object.assign({iss:"https://securetoken.google.com/".concat(r),aud:r,iat:i,exp:i+3600,auth_time:i,sub:o,user_id:o,firebase:{sign_in_provider:"custom",identities:{}}},n);return[Cn(JSON.stringify(e)),Cn(JSON.stringify(a)),""].join(".")}var Rn={};function Qd(){let n={prod:[],emulator:[]};for(let t of Object.keys(Rn))Rn[t]?n.emulator.push(t):n.prod.push(t);return n}function Jd(n){let t=document.getElementById(n),e=!1;return t||(t=document.createElement("div"),t.setAttribute("id",n),e=!0),{created:e,element:t}}var zc=!1;function Zc(n,t){if(typeof window=="undefined"||typeof document=="undefined"||!Vr(window.location.host)||Rn[n]===t||Rn[n]||zc)return;Rn[n]=t;function e(b){return"__firebase__banner__".concat(b)}let r="__firebase__banner",o=Qd().prod.length>0;function a(){let b=document.getElementById(r);b&&b.remove()}function l(b){b.style.display="flex",b.style.background="#7faaf0",b.style.position="fixed",b.style.bottom="5px",b.style.left="5px",b.style.padding=".5em",b.style.borderRadius="5px",b.style.alignItems="center"}function h(b,k){b.setAttribute("width","24"),b.setAttribute("id",k),b.setAttribute("height","24"),b.setAttribute("viewBox","0 0 24 24"),b.setAttribute("fill","none"),b.style.marginLeft="-6px"}function f(){let b=document.createElement("span");return b.style.cursor="pointer",b.style.marginLeft="16px",b.style.fontSize="24px",b.innerHTML=" &times;",b.onclick=()=>{zc=!0,a()},b}function y(b,k){b.setAttribute("id",k),b.innerText="Learn more",b.href="https://firebase.google.com/docs/studio/preview-apps#preview-backend",b.setAttribute("target","__blank"),b.style.paddingLeft="5px",b.style.textDecoration="underline"}function v(){let b=Jd(r),k=e("text"),S=document.getElementById(k)||document.createElement("span"),R=e("learnmore"),x=document.getElementById(R)||document.createElement("a"),F=e("preprendIcon"),N=document.getElementById(F)||document.createElementNS("http://www.w3.org/2000/svg","svg");if(b.created){let L=b.element;l(L),y(x,R);let Q=f();h(N,F),L.append(N,S,x,Q),document.body.appendChild(L)}o?(S.innerText="Preview backend disconnected.",N.innerHTML='<g clip-path="url(#clip0_6013_33858)">\n<path d="M4.8 17.6L12 5.6L19.2 17.6H4.8ZM6.91667 16.4H17.0833L12 7.93333L6.91667 16.4ZM12 15.6C12.1667 15.6 12.3056 15.5444 12.4167 15.4333C12.5389 15.3111 12.6 15.1667 12.6 15C12.6 14.8333 12.5389 14.6944 12.4167 14.5833C12.3056 14.4611 12.1667 14.4 12 14.4C11.8333 14.4 11.6889 14.4611 11.5667 14.5833C11.4556 14.6944 11.4 14.8333 11.4 15C11.4 15.1667 11.4556 15.3111 11.5667 15.4333C11.6889 15.5444 11.8333 15.6 12 15.6ZM11.4 13.6H12.6V10.4H11.4V13.6Z" fill="#212121"/>\n</g>\n<defs>\n<clipPath id="clip0_6013_33858">\n<rect width="24" height="24" fill="white"/>\n</clipPath>\n</defs>'):(N.innerHTML='<g clip-path="url(#clip0_6083_34804)">\n<path d="M11.4 15.2H12.6V11.2H11.4V15.2ZM12 10C12.1667 10 12.3056 9.94444 12.4167 9.83333C12.5389 9.71111 12.6 9.56667 12.6 9.4C12.6 9.23333 12.5389 9.09444 12.4167 8.98333C12.3056 8.86111 12.1667 8.8 12 8.8C11.8333 8.8 11.6889 8.86111 11.5667 8.98333C11.4556 9.09444 11.4 9.23333 11.4 9.4C11.4 9.56667 11.4556 9.71111 11.5667 9.83333C11.6889 9.94444 11.8333 10 12 10ZM12 18.4C11.1222 18.4 10.2944 18.2333 9.51667 17.9C8.73889 17.5667 8.05556 17.1111 7.46667 16.5333C6.88889 15.9444 6.43333 15.2611 6.1 14.4833C5.76667 13.7056 5.6 12.8778 5.6 12C5.6 11.1111 5.76667 10.2833 6.1 9.51667C6.43333 8.73889 6.88889 8.06111 7.46667 7.48333C8.05556 6.89444 8.73889 6.43333 9.51667 6.1C10.2944 5.76667 11.1222 5.6 12 5.6C12.8889 5.6 13.7167 5.76667 14.4833 6.1C15.2611 6.43333 15.9389 6.89444 16.5167 7.48333C17.1056 8.06111 17.5667 8.73889 17.9 9.51667C18.2333 10.2833 18.4 11.1111 18.4 12C18.4 12.8778 18.2333 13.7056 17.9 14.4833C17.5667 15.2611 17.1056 15.9444 16.5167 16.5333C15.9389 17.1111 15.2611 17.5667 14.4833 17.9C13.7167 18.2333 12.8889 18.4 12 18.4ZM12 17.2C13.4444 17.2 14.6722 16.6944 15.6833 15.6833C16.6944 14.6722 17.2 13.4444 17.2 12C17.2 10.5556 16.6944 9.32778 15.6833 8.31667C14.6722 7.30555 13.4444 6.8 12 6.8C10.5556 6.8 9.32778 7.30555 8.31667 8.31667C7.30556 9.32778 6.8 10.5556 6.8 12C6.8 13.4444 7.30556 14.6722 8.31667 15.6833C9.32778 16.6944 10.5556 17.2 12 17.2Z" fill="#212121"/>\n</g>\n<defs>\n<clipPath id="clip0_6083_34804">\n<rect width="24" height="24" fill="white"/>\n</clipPath>\n</defs>',S.innerText="Preview backend running in this workspace."),S.setAttribute("id",k)}document.readyState==="loading"?window.addEventListener("DOMContentLoaded",v):v()}function tu(){return typeof navigator!="undefined"&&typeof navigator.userAgent=="string"?navigator.userAgent:""}function Xd(){var n;let t=(n=os())===null||n===void 0?void 0:n.forceEnvironment;if(t==="node")return!0;if(t==="browser")return!1;try{return Object.prototype.toString.call(global.process)==="[object process]"}catch{return!1}}function eu(){return!Xd()&&!!navigator.userAgent&&navigator.userAgent.includes("Safari")&&!navigator.userAgent.includes("Chrome")}function cs(){try{return typeof indexedDB=="object"}catch{return!1}}function nu(){return new Promise((n,t)=>{try{let e=!0,r="validate-browser-context-for-indexeddb-analytics-module",i=self.indexedDB.open(r);i.onsuccess=()=>{i.result.close(),e||self.indexedDB.deleteDatabase(r),n(!0)},i.onupgradeneeded=()=>{e=!1},i.onerror=()=>{var o;t(((o=i.error)===null||o===void 0?void 0:o.message)||"")}}catch(e){t(e)}})}var Yd="FirebaseError",$t=class n extends Error{constructor(t,e,r){super(e),this.code=t,this.customData=r,this.name=Yd,Object.setPrototypeOf(this,n.prototype),Error.captureStackTrace&&Error.captureStackTrace(this,Vn.prototype.create)}},Vn=class{constructor(t,e,r){this.service=t,this.serviceName=e,this.errors=r}create(t,...e){let r=e[0]||{},i="".concat(this.service,"/").concat(t),o=this.errors[t],a=o?Zd(o,r):"Error",l="".concat(this.serviceName,": ").concat(a," (").concat(i,").");return new $t(i,l,r)}};function Zd(n,t){return n.replace(tf,(e,r)=>{let i=t[r];return i!=null?String(i):"<".concat(r,"?>")})}var tf=/\{\$([^}]+)}/g;function Pe(n,t){if(n===t)return!0;let e=Object.keys(n),r=Object.keys(t);for(let i of e){if(!r.includes(i))return!1;let o=n[i],a=t[i];if(Gc(o)&&Gc(a)){if(!Pe(o,a))return!1}else if(o!==a)return!1}for(let i of r)if(!e.includes(i))return!1;return!0}function Gc(n){return n!==null&&typeof n=="object"}var Tg=4*60*60*1e3;function us(n){return n&&n._delegate?n._delegate:n}var qt=class{constructor(t,e,r){this.name=t,this.instanceFactory=e,this.type=r,this.multipleInstances=!1,this.serviceProps={},this.instantiationMode="LAZY",this.onInstanceCreated=null}setInstantiationMode(t){return this.instantiationMode=t,this}setMultipleInstances(t){return this.multipleInstances=t,this}setServiceProps(t){return this.serviceProps=t,this}setInstanceCreatedCallback(t){return this.onInstanceCreated=t,this}};var ge="[DEFAULT]";var ls=class{constructor(t,e){this.name=t,this.container=e,this.component=null,this.instances=new Map,this.instancesDeferred=new Map,this.instancesOptions=new Map,this.onInitCallbacks=new Map}get(t){let e=this.normalizeInstanceIdentifier(t);if(!this.instancesDeferred.has(e)){let r=new Cr;if(this.instancesDeferred.set(e,r),this.isInitialized(e)||this.shouldAutoInitialize())try{let i=this.getOrInitializeService({instanceIdentifier:e});i&&r.resolve(i)}catch{}}return this.instancesDeferred.get(e).promise}getImmediate(t){var e;let r=this.normalizeInstanceIdentifier(t==null?void 0:t.identifier),i=(e=t==null?void 0:t.optional)!==null&&e!==void 0?e:!1;if(this.isInitialized(r)||this.shouldAutoInitialize())try{return this.getOrInitializeService({instanceIdentifier:r})}catch(o){if(i)return null;throw o}else{if(i)return null;throw Error("Service ".concat(this.name," is not available"))}}getComponent(){return this.component}setComponent(t){if(t.name!==this.name)throw Error("Mismatching Component ".concat(t.name," for Provider ").concat(this.name,"."));if(this.component)throw Error("Component for ".concat(this.name," has already been provided"));if(this.component=t,!!this.shouldAutoInitialize()){if(nf(t))try{this.getOrInitializeService({instanceIdentifier:ge})}catch{}for(let[e,r]of this.instancesDeferred.entries()){let i=this.normalizeInstanceIdentifier(e);try{let o=this.getOrInitializeService({instanceIdentifier:i});r.resolve(o)}catch{}}}}clearInstance(t=ge){this.instancesDeferred.delete(t),this.instancesOptions.delete(t),this.instances.delete(t)}async delete(){let t=Array.from(this.instances.values());await Promise.all([...t.filter(e=>"INTERNAL"in e).map(e=>e.INTERNAL.delete()),...t.filter(e=>"_delete"in e).map(e=>e._delete())])}isComponentSet(){return this.component!=null}isInitialized(t=ge){return this.instances.has(t)}getOptions(t=ge){return this.instancesOptions.get(t)||{}}initialize(t={}){let{options:e={}}=t,r=this.normalizeInstanceIdentifier(t.instanceIdentifier);if(this.isInitialized(r))throw Error("".concat(this.name,"(").concat(r,") has already been initialized"));if(!this.isComponentSet())throw Error("Component ".concat(this.name," has not been registered yet"));let i=this.getOrInitializeService({instanceIdentifier:r,options:e});for(let[o,a]of this.instancesDeferred.entries()){let l=this.normalizeInstanceIdentifier(o);r===l&&a.resolve(i)}return i}onInit(t,e){var r;let i=this.normalizeInstanceIdentifier(e),o=(r=this.onInitCallbacks.get(i))!==null&&r!==void 0?r:new Set;o.add(t),this.onInitCallbacks.set(i,o);let a=this.instances.get(i);return a&&t(a,i),()=>{o.delete(t)}}invokeOnInitCallbacks(t,e){let r=this.onInitCallbacks.get(e);if(r)for(let i of r)try{i(t,e)}catch{}}getOrInitializeService({instanceIdentifier:t,options:e={}}){let r=this.instances.get(t);if(!r&&this.component&&(r=this.component.instanceFactory(this.container,{instanceIdentifier:ef(t),options:e}),this.instances.set(t,r),this.instancesOptions.set(t,e),this.invokeOnInitCallbacks(r,t),this.component.onInstanceCreated))try{this.component.onInstanceCreated(this.container,t,r)}catch{}return r||null}normalizeInstanceIdentifier(t=ge){return this.component?this.component.multipleInstances?t:ge:t}shouldAutoInitialize(){return!!this.component&&this.component.instantiationMode!=="EXPLICIT"}};function ef(n){return n===ge?void 0:n}function nf(n){return n.instantiationMode==="EAGER"}var Dr=class{constructor(t){this.name=t,this.providers=new Map}addComponent(t){let e=this.getProvider(t.name);if(e.isComponentSet())throw new Error("Component ".concat(t.name," has already been registered with ").concat(this.name));e.setComponent(t)}addOrOverwriteComponent(t){this.getProvider(t.name).isComponentSet()&&this.providers.delete(t.name),this.addComponent(t)}getProvider(t){if(this.providers.has(t))return this.providers.get(t);let e=new ls(t,this);return this.providers.set(t,e),e}getProviders(){return Array.from(this.providers.values())}};var rf=[],q;(function(n){n[n.DEBUG=0]="DEBUG",n[n.VERBOSE=1]="VERBOSE",n[n.INFO=2]="INFO",n[n.WARN=3]="WARN",n[n.ERROR=4]="ERROR",n[n.SILENT=5]="SILENT"})(q||(q={}));var sf={debug:q.DEBUG,verbose:q.VERBOSE,info:q.INFO,warn:q.WARN,error:q.ERROR,silent:q.SILENT},of=q.INFO,af={[q.DEBUG]:"log",[q.VERBOSE]:"log",[q.INFO]:"info",[q.WARN]:"warn",[q.ERROR]:"error"},cf=(n,t,...e)=>{if(t<n.logLevel)return;let r=new Date().toISOString(),i=af[t];if(i)console[i]("[".concat(r,"]  ").concat(n.name,":"),...e);else throw new Error("Attempted to log a message with an invalid logType (value: ".concat(t,")"))},Re=class{constructor(t){this.name=t,this._logLevel=of,this._logHandler=cf,this._userLogHandler=null,rf.push(this)}get logLevel(){return this._logLevel}set logLevel(t){if(!(t in q))throw new TypeError('Invalid value "'.concat(t,'" assigned to `logLevel`'));this._logLevel=t}setLogLevel(t){this._logLevel=typeof t=="string"?sf[t]:t}get logHandler(){return this._logHandler}set logHandler(t){if(typeof t!="function")throw new TypeError("Value assigned to `logHandler` must be a function");this._logHandler=t}get userLogHandler(){return this._userLogHandler}set userLogHandler(t){this._userLogHandler=t}debug(...t){this._userLogHandler&&this._userLogHandler(this,q.DEBUG,...t),this._logHandler(this,q.DEBUG,...t)}log(...t){this._userLogHandler&&this._userLogHandler(this,q.VERBOSE,...t),this._logHandler(this,q.VERBOSE,...t)}info(...t){this._userLogHandler&&this._userLogHandler(this,q.INFO,...t),this._logHandler(this,q.INFO,...t)}warn(...t){this._userLogHandler&&this._userLogHandler(this,q.WARN,...t),this._logHandler(this,q.WARN,...t)}error(...t){this._userLogHandler&&this._userLogHandler(this,q.ERROR,...t),this._logHandler(this,q.ERROR,...t)}};var uf=(n,t)=>t.some(e=>n instanceof e),ru,iu;function lf(){return ru||(ru=[IDBDatabase,IDBObjectStore,IDBIndex,IDBCursor,IDBTransaction])}function hf(){return iu||(iu=[IDBCursor.prototype.advance,IDBCursor.prototype.continue,IDBCursor.prototype.continuePrimaryKey])}var su=new WeakMap,ds=new WeakMap,ou=new WeakMap,hs=new WeakMap,ps=new WeakMap;function df(n){let t=new Promise((e,r)=>{let i=()=>{n.removeEventListener("success",o),n.removeEventListener("error",a)},o=()=>{e(Dt(n.result)),i()},a=()=>{r(n.error),i()};n.addEventListener("success",o),n.addEventListener("error",a)});return t.then(e=>{e instanceof IDBCursor&&su.set(e,n)}).catch(()=>{}),ps.set(t,n),t}function ff(n){if(ds.has(n))return;let t=new Promise((e,r)=>{let i=()=>{n.removeEventListener("complete",o),n.removeEventListener("error",a),n.removeEventListener("abort",a)},o=()=>{e(),i()},a=()=>{r(n.error||new DOMException("AbortError","AbortError")),i()};n.addEventListener("complete",o),n.addEventListener("error",a),n.addEventListener("abort",a)});ds.set(n,t)}var fs={get(n,t,e){if(n instanceof IDBTransaction){if(t==="done")return ds.get(n);if(t==="objectStoreNames")return n.objectStoreNames||ou.get(n);if(t==="store")return e.objectStoreNames[1]?void 0:e.objectStore(e.objectStoreNames[0])}return Dt(n[t])},set(n,t,e){return n[t]=e,!0},has(n,t){return n instanceof IDBTransaction&&(t==="done"||t==="store")?!0:t in n}};function au(n){fs=n(fs)}function pf(n){return n===IDBDatabase.prototype.transaction&&!("objectStoreNames"in IDBTransaction.prototype)?function(t,...e){let r=n.call(Nr(this),t,...e);return ou.set(r,t.sort?t.sort():[t]),Dt(r)}:hf().includes(n)?function(...t){return n.apply(Nr(this),t),Dt(su.get(this))}:function(...t){return Dt(n.apply(Nr(this),t))}}function mf(n){return typeof n=="function"?pf(n):(n instanceof IDBTransaction&&ff(n),uf(n,lf())?new Proxy(n,fs):n)}function Dt(n){if(n instanceof IDBRequest)return df(n);if(hs.has(n))return hs.get(n);let t=mf(n);return t!==n&&(hs.set(n,t),ps.set(t,n)),t}var Nr=n=>ps.get(n);function uu(n,t,{blocked:e,upgrade:r,blocking:i,terminated:o}={}){let a=indexedDB.open(n,t),l=Dt(a);return r&&a.addEventListener("upgradeneeded",h=>{r(Dt(a.result),h.oldVersion,h.newVersion,Dt(a.transaction),h)}),e&&a.addEventListener("blocked",h=>e(h.oldVersion,h.newVersion,h)),l.then(h=>{o&&h.addEventListener("close",()=>o()),i&&h.addEventListener("versionchange",f=>i(f.oldVersion,f.newVersion,f))}).catch(()=>{}),l}var gf=["get","getKey","getAll","getAllKeys","count"],yf=["put","add","delete","clear"],ms=new Map;function cu(n,t){if(!(n instanceof IDBDatabase&&!(t in n)&&typeof t=="string"))return;if(ms.get(t))return ms.get(t);let e=t.replace(/FromIndex$/,""),r=t!==e,i=yf.includes(e);if(!(e in(r?IDBIndex:IDBObjectStore).prototype)||!(i||gf.includes(e)))return;let o=async function(a,...l){let h=this.transaction(a,i?"readwrite":"readonly"),f=h.store;return r&&(f=f.index(l.shift())),(await Promise.all([f[e](...l),i&&h.done]))[0]};return ms.set(t,o),o}au(n=>({...n,get:(t,e,r)=>cu(t,e)||n.get(t,e,r),has:(t,e)=>!!cu(t,e)||n.has(t,e)}));var ys=class{constructor(t){this.container=t}getPlatformInfoString(){return this.container.getProviders().map(e=>{if(_f(e)){let r=e.getImmediate();return"".concat(r.library,"/").concat(r.version)}else return null}).filter(e=>e).join(" ")}};function _f(n){let t=n.getComponent();return(t==null?void 0:t.type)==="VERSION"}var _s="@firebase/app",lu="0.13.2";var jt=new Re("@firebase/app"),vf="@firebase/app-compat",wf="@firebase/analytics-compat",bf="@firebase/analytics",Ef="@firebase/app-check-compat",If="@firebase/app-check",Tf="@firebase/auth",Af="@firebase/auth-compat",Sf="@firebase/database",xf="@firebase/data-connect",kf="@firebase/database-compat",Pf="@firebase/functions",Rf="@firebase/functions-compat",Cf="@firebase/installations",Vf="@firebase/installations-compat",Df="@firebase/messaging",Nf="@firebase/messaging-compat",Of="@firebase/performance",Lf="@firebase/performance-compat",Ff="@firebase/remote-config",Mf="@firebase/remote-config-compat",Bf="@firebase/storage",Uf="@firebase/storage-compat",$f="@firebase/firestore",qf="@firebase/ai",jf="@firebase/firestore-compat",zf="firebase",Gf="11.10.0";var vs="[DEFAULT]",Kf={[_s]:"fire-core",[vf]:"fire-core-compat",[bf]:"fire-analytics",[wf]:"fire-analytics-compat",[If]:"fire-app-check",[Ef]:"fire-app-check-compat",[Tf]:"fire-auth",[Af]:"fire-auth-compat",[Sf]:"fire-rtdb",[xf]:"fire-data-connect",[kf]:"fire-rtdb-compat",[Pf]:"fire-fn",[Rf]:"fire-fn-compat",[Cf]:"fire-iid",[Vf]:"fire-iid-compat",[Df]:"fire-fcm",[Nf]:"fire-fcm-compat",[Of]:"fire-perf",[Lf]:"fire-perf-compat",[Ff]:"fire-rc",[Mf]:"fire-rc-compat",[Bf]:"fire-gcs",[Uf]:"fire-gcs-compat",[$f]:"fire-fst",[jf]:"fire-fst-compat",[qf]:"fire-vertex","fire-js":"fire-js",[zf]:"fire-js-all"};var Or=new Map,Hf=new Map,ws=new Map;function hu(n,t){try{n.container.addComponent(t)}catch(e){jt.debug("Component ".concat(t.name," failed to register with FirebaseApp ").concat(n.name),e)}}function Dn(n){let t=n.name;if(ws.has(t))return jt.debug("There were multiple attempts to register component ".concat(t,".")),!1;ws.set(t,n);for(let e of Or.values())hu(e,n);for(let e of Hf.values())hu(e,n);return!0}function mu(n,t){let e=n.container.getProvider("heartbeat").getImmediate({optional:!0});return e&&e.triggerHeartbeat(),n.container.getProvider(t)}function gu(n){return n==null?!1:n.settings!==void 0}var Wf={"no-app":"No Firebase App '{$appName}' has been created - call initializeApp() first","bad-app-name":"Illegal App name: '{$appName}'","duplicate-app":"Firebase App named '{$appName}' already exists with different options or config","app-deleted":"Firebase App named '{$appName}' already deleted","server-app-deleted":"Firebase Server App has been deleted","no-options":"Need to provide options, when not being deployed to hosting via source.","invalid-app-argument":"firebase.{$appName}() takes either no argument or a Firebase App instance.","invalid-log-argument":"First argument to `onLog` must be null or a function.","idb-open":"Error thrown when opening IndexedDB. Original error: {$originalErrorMessage}.","idb-get":"Error thrown when reading from IndexedDB. Original error: {$originalErrorMessage}.","idb-set":"Error thrown when writing to IndexedDB. Original error: {$originalErrorMessage}.","idb-delete":"Error thrown when deleting from IndexedDB. Original error: {$originalErrorMessage}.","finalization-registry-not-supported":"FirebaseServerApp deleteOnDeref field defined but the JS runtime does not support FinalizationRegistry.","invalid-server-app-environment":"FirebaseServerApp is not for use in browser environments."},ie=new Vn("app","Firebase",Wf);var bs=class{constructor(t,e,r){this._isDeleted=!1,this._options=Object.assign({},t),this._config=Object.assign({},e),this._name=e.name,this._automaticDataCollectionEnabled=e.automaticDataCollectionEnabled,this._container=r,this.container.addComponent(new qt("app",()=>this,"PUBLIC"))}get automaticDataCollectionEnabled(){return this.checkDestroyed(),this._automaticDataCollectionEnabled}set automaticDataCollectionEnabled(t){this.checkDestroyed(),this._automaticDataCollectionEnabled=t}get name(){return this.checkDestroyed(),this._name}get options(){return this.checkDestroyed(),this._options}get config(){return this.checkDestroyed(),this._config}get container(){return this._container}get isDeleted(){return this._isDeleted}set isDeleted(t){this._isDeleted=t}checkDestroyed(){if(this.isDeleted)throw ie.create("app-deleted",{appName:this._name})}};var yu=Gf;function Ts(n,t={}){let e=n;typeof t!="object"&&(t={name:t});let r=Object.assign({name:vs,automaticDataCollectionEnabled:!0},t),i=r.name;if(typeof i!="string"||!i)throw ie.create("bad-app-name",{appName:String(i)});if(e||(e=as()),!e)throw ie.create("no-options");let o=Or.get(i);if(o){if(Pe(e,o.options)&&Pe(r,o.config))return o;throw ie.create("duplicate-app",{appName:i})}let a=new Dr(i);for(let h of ws.values())a.addComponent(h);let l=new bs(e,r,a);return Or.set(i,l),l}function _u(n=vs){let t=Or.get(n);if(!t&&n===vs&&as())return Ts();if(!t)throw ie.create("no-app",{appName:n});return t}function se(n,t,e){var r;let i=(r=Kf[n])!==null&&r!==void 0?r:n;e&&(i+="-".concat(e));let o=i.match(/\s|\//),a=t.match(/\s|\//);if(o||a){let l=['Unable to register library "'.concat(i,'" with version "').concat(t,'":')];o&&l.push('library name "'.concat(i,'" contains illegal characters (whitespace or "/")')),o&&a&&l.push("and"),a&&l.push('version name "'.concat(t,'" contains illegal characters (whitespace or "/")')),jt.warn(l.join(" "));return}Dn(new qt("".concat(i,"-version"),()=>({library:i,version:t}),"VERSION"))}var Qf="firebase-heartbeat-database",Jf=1,Nn="firebase-heartbeat-store",gs=null;function vu(){return gs||(gs=uu(Qf,Jf,{upgrade:(n,t)=>{switch(t){case 0:try{n.createObjectStore(Nn)}catch(e){console.warn(e)}}}}).catch(n=>{throw ie.create("idb-open",{originalErrorMessage:n.message})})),gs}async function Xf(n){try{let e=(await vu()).transaction(Nn),r=await e.objectStore(Nn).get(wu(n));return await e.done,r}catch(t){if(t instanceof $t)jt.warn(t.message);else{let e=ie.create("idb-get",{originalErrorMessage:t==null?void 0:t.message});jt.warn(e.message)}}}async function du(n,t){try{let r=(await vu()).transaction(Nn,"readwrite");await r.objectStore(Nn).put(t,wu(n)),await r.done}catch(e){if(e instanceof $t)jt.warn(e.message);else{let r=ie.create("idb-set",{originalErrorMessage:e==null?void 0:e.message});jt.warn(r.message)}}}function wu(n){return"".concat(n.name,"!").concat(n.options.appId)}var Yf=1024,Zf=30,Es=class{constructor(t){this.container=t,this._heartbeatsCache=null;let e=this.container.getProvider("app").getImmediate();this._storage=new Is(e),this._heartbeatsCachePromise=this._storage.read().then(r=>(this._heartbeatsCache=r,r))}async triggerHeartbeat(){var t,e;try{let i=this.container.getProvider("platform-logger").getImmediate().getPlatformInfoString(),o=fu();if(((t=this._heartbeatsCache)===null||t===void 0?void 0:t.heartbeats)==null&&(this._heartbeatsCache=await this._heartbeatsCachePromise,((e=this._heartbeatsCache)===null||e===void 0?void 0:e.heartbeats)==null)||this._heartbeatsCache.lastSentHeartbeatDate===o||this._heartbeatsCache.heartbeats.some(a=>a.date===o))return;if(this._heartbeatsCache.heartbeats.push({date:o,agent:i}),this._heartbeatsCache.heartbeats.length>Zf){let a=ep(this._heartbeatsCache.heartbeats);this._heartbeatsCache.heartbeats.splice(a,1)}return this._storage.overwrite(this._heartbeatsCache)}catch(r){jt.warn(r)}}async getHeartbeatsHeader(){var t;try{if(this._heartbeatsCache===null&&await this._heartbeatsCachePromise,((t=this._heartbeatsCache)===null||t===void 0?void 0:t.heartbeats)==null||this._heartbeatsCache.heartbeats.length===0)return"";let e=fu(),{heartbeatsToSend:r,unsentEntries:i}=tp(this._heartbeatsCache.heartbeats),o=Cn(JSON.stringify({version:2,heartbeats:r}));return this._heartbeatsCache.lastSentHeartbeatDate=e,i.length>0?(this._heartbeatsCache.heartbeats=i,await this._storage.overwrite(this._heartbeatsCache)):(this._heartbeatsCache.heartbeats=[],this._storage.overwrite(this._heartbeatsCache)),o}catch(e){return jt.warn(e),""}}};function fu(){return new Date().toISOString().substring(0,10)}function tp(n,t=Yf){let e=[],r=n.slice();for(let i of n){let o=e.find(a=>a.agent===i.agent);if(o){if(o.dates.push(i.date),pu(e)>t){o.dates.pop();break}}else if(e.push({agent:i.agent,dates:[i.date]}),pu(e)>t){e.pop();break}r=r.slice(1)}return{heartbeatsToSend:e,unsentEntries:r}}var Is=class{constructor(t){this.app=t,this._canUseIndexedDBPromise=this.runIndexedDBEnvironmentCheck()}async runIndexedDBEnvironmentCheck(){return cs()?nu().then(()=>!0).catch(()=>!1):!1}async read(){if(await this._canUseIndexedDBPromise){let e=await Xf(this.app);return e!=null&&e.heartbeats?e:{heartbeats:[]}}else return{heartbeats:[]}}async overwrite(t){var e;if(await this._canUseIndexedDBPromise){let i=await this.read();return du(this.app,{lastSentHeartbeatDate:(e=t.lastSentHeartbeatDate)!==null&&e!==void 0?e:i.lastSentHeartbeatDate,heartbeats:t.heartbeats})}else return}async add(t){var e;if(await this._canUseIndexedDBPromise){let i=await this.read();return du(this.app,{lastSentHeartbeatDate:(e=t.lastSentHeartbeatDate)!==null&&e!==void 0?e:i.lastSentHeartbeatDate,heartbeats:[...i.heartbeats,...t.heartbeats]})}else return}};function pu(n){return Cn(JSON.stringify({version:2,heartbeats:n})).length}function ep(n){if(n.length===0)return-1;let t=0,e=n[0].date;for(let r=1;r<n.length;r++)n[r].date<e&&(e=n[r].date,t=r);return t}function np(n){Dn(new qt("platform-logger",t=>new ys(t),"PRIVATE")),Dn(new qt("heartbeat",t=>new Es(t),"PRIVATE")),se(_s,lu,n),se(_s,lu,"esm2017"),se("fire-js","")}np("");var rp="firebase",ip="11.10.0";se(rp,ip,"app");var bu=typeof globalThis!="undefined"?globalThis:typeof window!="undefined"?window:typeof global!="undefined"?global:typeof self!="undefined"?self:{},Eu={};var zt,As;(function(){var n;function t(E,p){function g(){}g.prototype=p.prototype,E.D=p.prototype,E.prototype=new g,E.prototype.constructor=E,E.C=function(_,w,T){for(var m=Array(arguments.length-2),at=2;at<arguments.length;at++)m[at-2]=arguments[at];return p.prototype[w].apply(_,m)}}function e(){this.blockSize=-1}function r(){this.blockSize=-1,this.blockSize=64,this.g=Array(4),this.B=Array(this.blockSize),this.o=this.h=0,this.s()}t(r,e),r.prototype.s=function(){this.g[0]=1732584193,this.g[1]=4023233417,this.g[2]=2562383102,this.g[3]=271733878,this.o=this.h=0};function i(E,p,g){g||(g=0);var _=Array(16);if(typeof p=="string")for(var w=0;16>w;++w)_[w]=p.charCodeAt(g++)|p.charCodeAt(g++)<<8|p.charCodeAt(g++)<<16|p.charCodeAt(g++)<<24;else for(w=0;16>w;++w)_[w]=p[g++]|p[g++]<<8|p[g++]<<16|p[g++]<<24;p=E.g[0],g=E.g[1],w=E.g[2];var T=E.g[3],m=p+(T^g&(w^T))+_[0]+3614090360&4294967295;p=g+(m<<7&4294967295|m>>>25),m=T+(w^p&(g^w))+_[1]+3905402710&4294967295,T=p+(m<<12&4294967295|m>>>20),m=w+(g^T&(p^g))+_[2]+606105819&4294967295,w=T+(m<<17&4294967295|m>>>15),m=g+(p^w&(T^p))+_[3]+3250441966&4294967295,g=w+(m<<22&4294967295|m>>>10),m=p+(T^g&(w^T))+_[4]+4118548399&4294967295,p=g+(m<<7&4294967295|m>>>25),m=T+(w^p&(g^w))+_[5]+1200080426&4294967295,T=p+(m<<12&4294967295|m>>>20),m=w+(g^T&(p^g))+_[6]+2821735955&4294967295,w=T+(m<<17&4294967295|m>>>15),m=g+(p^w&(T^p))+_[7]+4249261313&4294967295,g=w+(m<<22&4294967295|m>>>10),m=p+(T^g&(w^T))+_[8]+1770035416&4294967295,p=g+(m<<7&4294967295|m>>>25),m=T+(w^p&(g^w))+_[9]+2336552879&4294967295,T=p+(m<<12&4294967295|m>>>20),m=w+(g^T&(p^g))+_[10]+4294925233&4294967295,w=T+(m<<17&4294967295|m>>>15),m=g+(p^w&(T^p))+_[11]+2304563134&4294967295,g=w+(m<<22&4294967295|m>>>10),m=p+(T^g&(w^T))+_[12]+1804603682&4294967295,p=g+(m<<7&4294967295|m>>>25),m=T+(w^p&(g^w))+_[13]+4254626195&4294967295,T=p+(m<<12&4294967295|m>>>20),m=w+(g^T&(p^g))+_[14]+2792965006&4294967295,w=T+(m<<17&4294967295|m>>>15),m=g+(p^w&(T^p))+_[15]+1236535329&4294967295,g=w+(m<<22&4294967295|m>>>10),m=p+(w^T&(g^w))+_[1]+4129170786&4294967295,p=g+(m<<5&4294967295|m>>>27),m=T+(g^w&(p^g))+_[6]+3225465664&4294967295,T=p+(m<<9&4294967295|m>>>23),m=w+(p^g&(T^p))+_[11]+643717713&4294967295,w=T+(m<<14&4294967295|m>>>18),m=g+(T^p&(w^T))+_[0]+3921069994&4294967295,g=w+(m<<20&4294967295|m>>>12),m=p+(w^T&(g^w))+_[5]+3593408605&4294967295,p=g+(m<<5&4294967295|m>>>27),m=T+(g^w&(p^g))+_[10]+38016083&4294967295,T=p+(m<<9&4294967295|m>>>23),m=w+(p^g&(T^p))+_[15]+3634488961&4294967295,w=T+(m<<14&4294967295|m>>>18),m=g+(T^p&(w^T))+_[4]+3889429448&4294967295,g=w+(m<<20&4294967295|m>>>12),m=p+(w^T&(g^w))+_[9]+568446438&4294967295,p=g+(m<<5&4294967295|m>>>27),m=T+(g^w&(p^g))+_[14]+3275163606&4294967295,T=p+(m<<9&4294967295|m>>>23),m=w+(p^g&(T^p))+_[3]+4107603335&4294967295,w=T+(m<<14&4294967295|m>>>18),m=g+(T^p&(w^T))+_[8]+1163531501&4294967295,g=w+(m<<20&4294967295|m>>>12),m=p+(w^T&(g^w))+_[13]+2850285829&4294967295,p=g+(m<<5&4294967295|m>>>27),m=T+(g^w&(p^g))+_[2]+4243563512&4294967295,T=p+(m<<9&4294967295|m>>>23),m=w+(p^g&(T^p))+_[7]+1735328473&4294967295,w=T+(m<<14&4294967295|m>>>18),m=g+(T^p&(w^T))+_[12]+2368359562&4294967295,g=w+(m<<20&4294967295|m>>>12),m=p+(g^w^T)+_[5]+4294588738&4294967295,p=g+(m<<4&4294967295|m>>>28),m=T+(p^g^w)+_[8]+2272392833&4294967295,T=p+(m<<11&4294967295|m>>>21),m=w+(T^p^g)+_[11]+1839030562&4294967295,w=T+(m<<16&4294967295|m>>>16),m=g+(w^T^p)+_[14]+4259657740&4294967295,g=w+(m<<23&4294967295|m>>>9),m=p+(g^w^T)+_[1]+2763975236&4294967295,p=g+(m<<4&4294967295|m>>>28),m=T+(p^g^w)+_[4]+1272893353&4294967295,T=p+(m<<11&4294967295|m>>>21),m=w+(T^p^g)+_[7]+4139469664&4294967295,w=T+(m<<16&4294967295|m>>>16),m=g+(w^T^p)+_[10]+3200236656&4294967295,g=w+(m<<23&4294967295|m>>>9),m=p+(g^w^T)+_[13]+681279174&4294967295,p=g+(m<<4&4294967295|m>>>28),m=T+(p^g^w)+_[0]+3936430074&4294967295,T=p+(m<<11&4294967295|m>>>21),m=w+(T^p^g)+_[3]+3572445317&4294967295,w=T+(m<<16&4294967295|m>>>16),m=g+(w^T^p)+_[6]+76029189&4294967295,g=w+(m<<23&4294967295|m>>>9),m=p+(g^w^T)+_[9]+3654602809&4294967295,p=g+(m<<4&4294967295|m>>>28),m=T+(p^g^w)+_[12]+3873151461&4294967295,T=p+(m<<11&4294967295|m>>>21),m=w+(T^p^g)+_[15]+530742520&4294967295,w=T+(m<<16&4294967295|m>>>16),m=g+(w^T^p)+_[2]+3299628645&4294967295,g=w+(m<<23&4294967295|m>>>9),m=p+(w^(g|~T))+_[0]+4096336452&4294967295,p=g+(m<<6&4294967295|m>>>26),m=T+(g^(p|~w))+_[7]+1126891415&4294967295,T=p+(m<<10&4294967295|m>>>22),m=w+(p^(T|~g))+_[14]+2878612391&4294967295,w=T+(m<<15&4294967295|m>>>17),m=g+(T^(w|~p))+_[5]+4237533241&4294967295,g=w+(m<<21&4294967295|m>>>11),m=p+(w^(g|~T))+_[12]+1700485571&4294967295,p=g+(m<<6&4294967295|m>>>26),m=T+(g^(p|~w))+_[3]+2399980690&4294967295,T=p+(m<<10&4294967295|m>>>22),m=w+(p^(T|~g))+_[10]+4293915773&4294967295,w=T+(m<<15&4294967295|m>>>17),m=g+(T^(w|~p))+_[1]+2240044497&4294967295,g=w+(m<<21&4294967295|m>>>11),m=p+(w^(g|~T))+_[8]+1873313359&4294967295,p=g+(m<<6&4294967295|m>>>26),m=T+(g^(p|~w))+_[15]+4264355552&4294967295,T=p+(m<<10&4294967295|m>>>22),m=w+(p^(T|~g))+_[6]+2734768916&4294967295,w=T+(m<<15&4294967295|m>>>17),m=g+(T^(w|~p))+_[13]+1309151649&4294967295,g=w+(m<<21&4294967295|m>>>11),m=p+(w^(g|~T))+_[4]+4149444226&4294967295,p=g+(m<<6&4294967295|m>>>26),m=T+(g^(p|~w))+_[11]+3174756917&4294967295,T=p+(m<<10&4294967295|m>>>22),m=w+(p^(T|~g))+_[2]+718787259&4294967295,w=T+(m<<15&4294967295|m>>>17),m=g+(T^(w|~p))+_[9]+3951481745&4294967295,E.g[0]=E.g[0]+p&4294967295,E.g[1]=E.g[1]+(w+(m<<21&4294967295|m>>>11))&4294967295,E.g[2]=E.g[2]+w&4294967295,E.g[3]=E.g[3]+T&4294967295}r.prototype.u=function(E,p){p===void 0&&(p=E.length);for(var g=p-this.blockSize,_=this.B,w=this.h,T=0;T<p;){if(w==0)for(;T<=g;)i(this,E,T),T+=this.blockSize;if(typeof E=="string"){for(;T<p;)if(_[w++]=E.charCodeAt(T++),w==this.blockSize){i(this,_),w=0;break}}else for(;T<p;)if(_[w++]=E[T++],w==this.blockSize){i(this,_),w=0;break}}this.h=w,this.o+=p},r.prototype.v=function(){var E=Array((56>this.h?this.blockSize:2*this.blockSize)-this.h);E[0]=128;for(var p=1;p<E.length-8;++p)E[p]=0;var g=8*this.o;for(p=E.length-8;p<E.length;++p)E[p]=g&255,g/=256;for(this.u(E),E=Array(16),p=g=0;4>p;++p)for(var _=0;32>_;_+=8)E[g++]=this.g[p]>>>_&255;return E};function o(E,p){var g=l;return Object.prototype.hasOwnProperty.call(g,E)?g[E]:g[E]=p(E)}function a(E,p){this.h=p;for(var g=[],_=!0,w=E.length-1;0<=w;w--){var T=E[w]|0;_&&T==p||(g[w]=T,_=!1)}this.g=g}var l={};function h(E){return-128<=E&&128>E?o(E,function(p){return new a([p|0],0>p?-1:0)}):new a([E|0],0>E?-1:0)}function f(E){if(isNaN(E)||!isFinite(E))return v;if(0>E)return x(f(-E));for(var p=[],g=1,_=0;E>=g;_++)p[_]=E/g|0,g*=4294967296;return new a(p,0)}function y(E,p){if(E.length==0)throw Error("number format error: empty string");if(p=p||10,2>p||36<p)throw Error("radix out of range: "+p);if(E.charAt(0)=="-")return x(y(E.substring(1),p));if(0<=E.indexOf("-"))throw Error('number format error: interior "-" character');for(var g=f(Math.pow(p,8)),_=v,w=0;w<E.length;w+=8){var T=Math.min(8,E.length-w),m=parseInt(E.substring(w,w+T),p);8>T?(T=f(Math.pow(p,T)),_=_.j(T).add(f(m))):(_=_.j(g),_=_.add(f(m)))}return _}var v=h(0),b=h(1),k=h(16777216);n=a.prototype,n.m=function(){if(R(this))return-x(this).m();for(var E=0,p=1,g=0;g<this.g.length;g++){var _=this.i(g);E+=(0<=_?_:4294967296+_)*p,p*=4294967296}return E},n.toString=function(E){if(E=E||10,2>E||36<E)throw Error("radix out of range: "+E);if(S(this))return"0";if(R(this))return"-"+x(this).toString(E);for(var p=f(Math.pow(E,6)),g=this,_="";;){var w=Q(g,p).g;g=F(g,w.j(p));var T=((0<g.g.length?g.g[0]:g.h)>>>0).toString(E);if(g=w,S(g))return T+_;for(;6>T.length;)T="0"+T;_=T+_}},n.i=function(E){return 0>E?0:E<this.g.length?this.g[E]:this.h};function S(E){if(E.h!=0)return!1;for(var p=0;p<E.g.length;p++)if(E.g[p]!=0)return!1;return!0}function R(E){return E.h==-1}n.l=function(E){return E=F(this,E),R(E)?-1:S(E)?0:1};function x(E){for(var p=E.g.length,g=[],_=0;_<p;_++)g[_]=~E.g[_];return new a(g,~E.h).add(b)}n.abs=function(){return R(this)?x(this):this},n.add=function(E){for(var p=Math.max(this.g.length,E.g.length),g=[],_=0,w=0;w<=p;w++){var T=_+(this.i(w)&65535)+(E.i(w)&65535),m=(T>>>16)+(this.i(w)>>>16)+(E.i(w)>>>16);_=m>>>16,T&=65535,m&=65535,g[w]=m<<16|T}return new a(g,g[g.length-1]&-2147483648?-1:0)};function F(E,p){return E.add(x(p))}n.j=function(E){if(S(this)||S(E))return v;if(R(this))return R(E)?x(this).j(x(E)):x(x(this).j(E));if(R(E))return x(this.j(x(E)));if(0>this.l(k)&&0>E.l(k))return f(this.m()*E.m());for(var p=this.g.length+E.g.length,g=[],_=0;_<2*p;_++)g[_]=0;for(_=0;_<this.g.length;_++)for(var w=0;w<E.g.length;w++){var T=this.i(_)>>>16,m=this.i(_)&65535,at=E.i(w)>>>16,dt=E.i(w)&65535;g[2*_+2*w]+=m*dt,N(g,2*_+2*w),g[2*_+2*w+1]+=T*dt,N(g,2*_+2*w+1),g[2*_+2*w+1]+=m*at,N(g,2*_+2*w+1),g[2*_+2*w+2]+=T*at,N(g,2*_+2*w+2)}for(_=0;_<p;_++)g[_]=g[2*_+1]<<16|g[2*_];for(_=p;_<2*p;_++)g[_]=0;return new a(g,0)};function N(E,p){for(;(E[p]&65535)!=E[p];)E[p+1]+=E[p]>>>16,E[p]&=65535,p++}function L(E,p){this.g=E,this.h=p}function Q(E,p){if(S(p))throw Error("division by zero");if(S(E))return new L(v,v);if(R(E))return p=Q(x(E),p),new L(x(p.g),x(p.h));if(R(p))return p=Q(E,x(p)),new L(x(p.g),p.h);if(30<E.g.length){if(R(E)||R(p))throw Error("slowDivide_ only works with positive integers.");for(var g=b,_=p;0>=_.l(E);)g=lt(g),_=lt(_);var w=H(g,1),T=H(_,1);for(_=H(_,2),g=H(g,2);!S(_);){var m=T.add(_);0>=m.l(E)&&(w=w.add(g),T=m),_=H(_,1),g=H(g,1)}return p=F(E,w.j(p)),new L(w,p)}for(w=v;0<=E.l(p);){for(g=Math.max(1,Math.floor(E.m()/p.m())),_=Math.ceil(Math.log(g)/Math.LN2),_=48>=_?1:Math.pow(2,_-48),T=f(g),m=T.j(p);R(m)||0<m.l(E);)g-=_,T=f(g),m=T.j(p);S(T)&&(T=b),w=w.add(T),E=F(E,m)}return new L(w,E)}n.A=function(E){return Q(this,E).h},n.and=function(E){for(var p=Math.max(this.g.length,E.g.length),g=[],_=0;_<p;_++)g[_]=this.i(_)&E.i(_);return new a(g,this.h&E.h)},n.or=function(E){for(var p=Math.max(this.g.length,E.g.length),g=[],_=0;_<p;_++)g[_]=this.i(_)|E.i(_);return new a(g,this.h|E.h)},n.xor=function(E){for(var p=Math.max(this.g.length,E.g.length),g=[],_=0;_<p;_++)g[_]=this.i(_)^E.i(_);return new a(g,this.h^E.h)};function lt(E){for(var p=E.g.length+1,g=[],_=0;_<p;_++)g[_]=E.i(_)<<1|E.i(_-1)>>>31;return new a(g,E.h)}function H(E,p){var g=p>>5;p%=32;for(var _=E.g.length-g,w=[],T=0;T<_;T++)w[T]=0<p?E.i(T+g)>>>p|E.i(T+g+1)<<32-p:E.i(T+g);return new a(w,E.h)}r.prototype.digest=r.prototype.v,r.prototype.reset=r.prototype.s,r.prototype.update=r.prototype.u,As=Eu.Md5=r,a.prototype.add=a.prototype.add,a.prototype.multiply=a.prototype.j,a.prototype.modulo=a.prototype.A,a.prototype.compare=a.prototype.l,a.prototype.toNumber=a.prototype.m,a.prototype.toString=a.prototype.toString,a.prototype.getBits=a.prototype.i,a.fromNumber=f,a.fromString=y,zt=Eu.Integer=a}).apply(typeof bu!="undefined"?bu:typeof self!="undefined"?self:typeof window!="undefined"?window:{});var Lr=typeof globalThis!="undefined"?globalThis:typeof window!="undefined"?window:typeof global!="undefined"?global:typeof self!="undefined"?self:{},Gt={};var Ss,sp,Ce,xs,On,Fr,ks,Ps,Rs;(function(){var n,t=typeof Object.defineProperties=="function"?Object.defineProperty:function(s,c,u){return s==Array.prototype||s==Object.prototype||(s[c]=u.value),s};function e(s){s=[typeof globalThis=="object"&&globalThis,s,typeof window=="object"&&window,typeof self=="object"&&self,typeof Lr=="object"&&Lr];for(var c=0;c<s.length;++c){var u=s[c];if(u&&u.Math==Math)return u}throw Error("Cannot find global object")}var r=e(this);function i(s,c){if(c)t:{var u=r;s=s.split(".");for(var d=0;d<s.length-1;d++){var I=s[d];if(!(I in u))break t;u=u[I]}s=s[s.length-1],d=u[s],c=c(d),c!=d&&c!=null&&t(u,s,{configurable:!0,writable:!0,value:c})}}function o(s,c){s instanceof String&&(s+="");var u=0,d=!1,I={next:function(){if(!d&&u<s.length){var A=u++;return{value:c(A,s[A]),done:!1}}return d=!0,{done:!0,value:void 0}}};return I[Symbol.iterator]=function(){return I},I}i("Array.prototype.values",function(s){return s||function(){return o(this,function(c,u){return u})}});var a=a||{},l=this||self;function h(s){var c=typeof s;return c=c!="object"?c:s?Array.isArray(s)?"array":c:"null",c=="array"||c=="object"&&typeof s.length=="number"}function f(s){var c=typeof s;return c=="object"&&s!=null||c=="function"}function y(s,c,u){return s.call.apply(s.bind,arguments)}function v(s,c,u){if(!s)throw Error();if(2<arguments.length){var d=Array.prototype.slice.call(arguments,2);return function(){var I=Array.prototype.slice.call(arguments);return Array.prototype.unshift.apply(I,d),s.apply(c,I)}}return function(){return s.apply(c,arguments)}}function b(s,c,u){return b=Function.prototype.bind&&Function.prototype.bind.toString().indexOf("native code")!=-1?y:v,b.apply(null,arguments)}function k(s,c){var u=Array.prototype.slice.call(arguments,1);return function(){var d=u.slice();return d.push.apply(d,arguments),s.apply(this,d)}}function S(s,c){function u(){}u.prototype=c.prototype,s.aa=c.prototype,s.prototype=new u,s.prototype.constructor=s,s.Qb=function(d,I,A){for(var C=Array(arguments.length-2),J=2;J<arguments.length;J++)C[J-2]=arguments[J];return c.prototype[I].apply(d,C)}}function R(s){let c=s.length;if(0<c){let u=Array(c);for(let d=0;d<c;d++)u[d]=s[d];return u}return[]}function x(s,c){for(let u=1;u<arguments.length;u++){let d=arguments[u];if(h(d)){let I=s.length||0,A=d.length||0;s.length=I+A;for(let C=0;C<A;C++)s[I+C]=d[C]}else s.push(d)}}class F{constructor(c,u){this.i=c,this.j=u,this.h=0,this.g=null}get(){let c;return 0<this.h?(this.h--,c=this.g,this.g=c.next,c.next=null):c=this.i(),c}}function N(s){return/^[\s\xa0]*$/.test(s)}function L(){var s=l.navigator;return s&&(s=s.userAgent)?s:""}function Q(s){return Q[" "](s),s}Q[" "]=function(){};var lt=L().indexOf("Gecko")!=-1&&!(L().toLowerCase().indexOf("webkit")!=-1&&L().indexOf("Edge")==-1)&&!(L().indexOf("Trident")!=-1||L().indexOf("MSIE")!=-1)&&L().indexOf("Edge")==-1;function H(s,c,u){for(let d in s)c.call(u,s[d],d,s)}function E(s,c){for(let u in s)c.call(void 0,s[u],u,s)}function p(s){let c={};for(let u in s)c[u]=s[u];return c}let g="constructor hasOwnProperty isPrototypeOf propertyIsEnumerable toLocaleString toString valueOf".split(" ");function _(s,c){let u,d;for(let I=1;I<arguments.length;I++){d=arguments[I];for(u in d)s[u]=d[u];for(let A=0;A<g.length;A++)u=g[A],Object.prototype.hasOwnProperty.call(d,u)&&(s[u]=d[u])}}function w(s){var c=1;s=s.split(":");let u=[];for(;0<c&&s.length;)u.push(s.shift()),c--;return s.length&&u.push(s.join(":")),u}function T(s){l.setTimeout(()=>{throw s},0)}function m(){var s=Ni;let c=null;return s.g&&(c=s.g,s.g=s.g.next,s.g||(s.h=null),c.next=null),c}class at{constructor(){this.h=this.g=null}add(c,u){let d=dt.get();d.set(c,u),this.h?this.h.next=d:this.g=d,this.h=d}}var dt=new F(()=>new fr,s=>s.reset());class fr{constructor(){this.next=this.g=this.h=null}set(c,u){this.h=c,this.g=u,this.next=null}reset(){this.next=this.g=this.h=null}}let dn,fn=!1,Ni=new at,qa=()=>{let s=l.Promise.resolve(void 0);dn=()=>{s.then(ud)}};var ud=()=>{for(var s;s=m();){try{s.h.call(s.g)}catch(u){T(u)}var c=dt;c.j(s),100>c.h&&(c.h++,s.next=c.g,c.g=s)}fn=!1};function Zt(){this.s=this.s,this.C=this.C}Zt.prototype.s=!1,Zt.prototype.ma=function(){this.s||(this.s=!0,this.N())},Zt.prototype.N=function(){if(this.C)for(;this.C.length;)this.C.shift()()};function ft(s,c){this.type=s,this.g=this.target=c,this.defaultPrevented=!1}ft.prototype.h=function(){this.defaultPrevented=!0};var ld=function(){if(!l.addEventListener||!Object.defineProperty)return!1;var s=!1,c=Object.defineProperty({},"passive",{get:function(){s=!0}});try{let u=()=>{};l.addEventListener("test",u,c),l.removeEventListener("test",u,c)}catch{}return s}();function pn(s,c){if(ft.call(this,s?s.type:""),this.relatedTarget=this.g=this.target=null,this.button=this.screenY=this.screenX=this.clientY=this.clientX=0,this.key="",this.metaKey=this.shiftKey=this.altKey=this.ctrlKey=!1,this.state=null,this.pointerId=0,this.pointerType="",this.i=null,s){var u=this.type=s.type,d=s.changedTouches&&s.changedTouches.length?s.changedTouches[0]:null;if(this.target=s.target||s.srcElement,this.g=c,c=s.relatedTarget){if(lt){t:{try{Q(c.nodeName);var I=!0;break t}catch{}I=!1}I||(c=null)}}else u=="mouseover"?c=s.fromElement:u=="mouseout"&&(c=s.toElement);this.relatedTarget=c,d?(this.clientX=d.clientX!==void 0?d.clientX:d.pageX,this.clientY=d.clientY!==void 0?d.clientY:d.pageY,this.screenX=d.screenX||0,this.screenY=d.screenY||0):(this.clientX=s.clientX!==void 0?s.clientX:s.pageX,this.clientY=s.clientY!==void 0?s.clientY:s.pageY,this.screenX=s.screenX||0,this.screenY=s.screenY||0),this.button=s.button,this.key=s.key||"",this.ctrlKey=s.ctrlKey,this.altKey=s.altKey,this.shiftKey=s.shiftKey,this.metaKey=s.metaKey,this.pointerId=s.pointerId||0,this.pointerType=typeof s.pointerType=="string"?s.pointerType:hd[s.pointerType]||"",this.state=s.state,this.i=s,s.defaultPrevented&&pn.aa.h.call(this)}}S(pn,ft);var hd={2:"touch",3:"pen",4:"mouse"};pn.prototype.h=function(){pn.aa.h.call(this);var s=this.i;s.preventDefault?s.preventDefault():s.returnValue=!1};var mn="closure_listenable_"+(1e6*Math.random()|0),dd=0;function fd(s,c,u,d,I){this.listener=s,this.proxy=null,this.src=c,this.type=u,this.capture=!!d,this.ha=I,this.key=++dd,this.da=this.fa=!1}function pr(s){s.da=!0,s.listener=null,s.proxy=null,s.src=null,s.ha=null}function mr(s){this.src=s,this.g={},this.h=0}mr.prototype.add=function(s,c,u,d,I){var A=s.toString();s=this.g[A],s||(s=this.g[A]=[],this.h++);var C=Li(s,c,d,I);return-1<C?(c=s[C],u||(c.fa=!1)):(c=new fd(c,this.src,A,!!d,I),c.fa=u,s.push(c)),c};function Oi(s,c){var u=c.type;if(u in s.g){var d=s.g[u],I=Array.prototype.indexOf.call(d,c,void 0),A;(A=0<=I)&&Array.prototype.splice.call(d,I,1),A&&(pr(c),s.g[u].length==0&&(delete s.g[u],s.h--))}}function Li(s,c,u,d){for(var I=0;I<s.length;++I){var A=s[I];if(!A.da&&A.listener==c&&A.capture==!!u&&A.ha==d)return I}return-1}var Fi="closure_lm_"+(1e6*Math.random()|0),Mi={};function ja(s,c,u,d,I){if(d&&d.once)return Ga(s,c,u,d,I);if(Array.isArray(c)){for(var A=0;A<c.length;A++)ja(s,c[A],u,d,I);return null}return u=qi(u),s&&s[mn]?s.K(c,u,f(d)?!!d.capture:!!d,I):za(s,c,u,!1,d,I)}function za(s,c,u,d,I,A){if(!c)throw Error("Invalid event type");var C=f(I)?!!I.capture:!!I,J=Ui(s);if(J||(s[Fi]=J=new mr(s)),u=J.add(c,u,d,C,A),u.proxy)return u;if(d=pd(),u.proxy=d,d.src=s,d.listener=u,s.addEventListener)ld||(I=C),I===void 0&&(I=!1),s.addEventListener(c.toString(),d,I);else if(s.attachEvent)s.attachEvent(Ha(c.toString()),d);else if(s.addListener&&s.removeListener)s.addListener(d);else throw Error("addEventListener and attachEvent are unavailable.");return u}function pd(){function s(u){return c.call(s.src,s.listener,u)}let c=md;return s}function Ga(s,c,u,d,I){if(Array.isArray(c)){for(var A=0;A<c.length;A++)Ga(s,c[A],u,d,I);return null}return u=qi(u),s&&s[mn]?s.L(c,u,f(d)?!!d.capture:!!d,I):za(s,c,u,!0,d,I)}function Ka(s,c,u,d,I){if(Array.isArray(c))for(var A=0;A<c.length;A++)Ka(s,c[A],u,d,I);else d=f(d)?!!d.capture:!!d,u=qi(u),s&&s[mn]?(s=s.i,c=String(c).toString(),c in s.g&&(A=s.g[c],u=Li(A,u,d,I),-1<u&&(pr(A[u]),Array.prototype.splice.call(A,u,1),A.length==0&&(delete s.g[c],s.h--)))):s&&(s=Ui(s))&&(c=s.g[c.toString()],s=-1,c&&(s=Li(c,u,d,I)),(u=-1<s?c[s]:null)&&Bi(u))}function Bi(s){if(typeof s!="number"&&s&&!s.da){var c=s.src;if(c&&c[mn])Oi(c.i,s);else{var u=s.type,d=s.proxy;c.removeEventListener?c.removeEventListener(u,d,s.capture):c.detachEvent?c.detachEvent(Ha(u),d):c.addListener&&c.removeListener&&c.removeListener(d),(u=Ui(c))?(Oi(u,s),u.h==0&&(u.src=null,c[Fi]=null)):pr(s)}}}function Ha(s){return s in Mi?Mi[s]:Mi[s]="on"+s}function md(s,c){if(s.da)s=!0;else{c=new pn(c,this);var u=s.listener,d=s.ha||s.src;s.fa&&Bi(s),s=u.call(d,c)}return s}function Ui(s){return s=s[Fi],s instanceof mr?s:null}var $i="__closure_events_fn_"+(1e9*Math.random()>>>0);function qi(s){return typeof s=="function"?s:(s[$i]||(s[$i]=function(c){return s.handleEvent(c)}),s[$i])}function pt(){Zt.call(this),this.i=new mr(this),this.M=this,this.F=null}S(pt,Zt),pt.prototype[mn]=!0,pt.prototype.removeEventListener=function(s,c,u,d){Ka(this,s,c,u,d)};function vt(s,c){var u,d=s.F;if(d)for(u=[];d;d=d.F)u.push(d);if(s=s.M,d=c.type||c,typeof c=="string")c=new ft(c,s);else if(c instanceof ft)c.target=c.target||s;else{var I=c;c=new ft(d,s),_(c,I)}if(I=!0,u)for(var A=u.length-1;0<=A;A--){var C=c.g=u[A];I=gr(C,d,!0,c)&&I}if(C=c.g=s,I=gr(C,d,!0,c)&&I,I=gr(C,d,!1,c)&&I,u)for(A=0;A<u.length;A++)C=c.g=u[A],I=gr(C,d,!1,c)&&I}pt.prototype.N=function(){if(pt.aa.N.call(this),this.i){var s=this.i,c;for(c in s.g){for(var u=s.g[c],d=0;d<u.length;d++)pr(u[d]);delete s.g[c],s.h--}}this.F=null},pt.prototype.K=function(s,c,u,d){return this.i.add(String(s),c,!1,u,d)},pt.prototype.L=function(s,c,u,d){return this.i.add(String(s),c,!0,u,d)};function gr(s,c,u,d){if(c=s.i.g[String(c)],!c)return!0;c=c.concat();for(var I=!0,A=0;A<c.length;++A){var C=c[A];if(C&&!C.da&&C.capture==u){var J=C.listener,ht=C.ha||C.src;C.fa&&Oi(s.i,C),I=J.call(ht,d)!==!1&&I}}return I&&!d.defaultPrevented}function Wa(s,c,u){if(typeof s=="function")u&&(s=b(s,u));else if(s&&typeof s.handleEvent=="function")s=b(s.handleEvent,s);else throw Error("Invalid listener argument");return 2147483647<Number(c)?-1:l.setTimeout(s,c||0)}function Qa(s){s.g=Wa(()=>{s.g=null,s.i&&(s.i=!1,Qa(s))},s.l);let c=s.h;s.h=null,s.m.apply(null,c)}class gd extends Zt{constructor(c,u){super(),this.m=c,this.l=u,this.h=null,this.i=!1,this.g=null}j(c){this.h=arguments,this.g?this.i=!0:Qa(this)}N(){super.N(),this.g&&(l.clearTimeout(this.g),this.g=null,this.i=!1,this.h=null)}}function gn(s){Zt.call(this),this.h=s,this.g={}}S(gn,Zt);var Ja=[];function Xa(s){H(s.g,function(c,u){this.g.hasOwnProperty(u)&&Bi(c)},s),s.g={}}gn.prototype.N=function(){gn.aa.N.call(this),Xa(this)},gn.prototype.handleEvent=function(){throw Error("EventHandler.handleEvent not implemented")};var ji=l.JSON.stringify,yd=l.JSON.parse,_d=class{stringify(s){return l.JSON.stringify(s,void 0)}parse(s){return l.JSON.parse(s,void 0)}};function zi(){}zi.prototype.h=null;function Ya(s){return s.h||(s.h=s.i())}function Za(){}var yn={OPEN:"a",kb:"b",Ja:"c",wb:"d"};function Gi(){ft.call(this,"d")}S(Gi,ft);function Ki(){ft.call(this,"c")}S(Ki,ft);var de={},tc=null;function yr(){return tc=tc||new pt}de.La="serverreachability";function ec(s){ft.call(this,de.La,s)}S(ec,ft);function _n(s){let c=yr();vt(c,new ec(c))}de.STAT_EVENT="statevent";function nc(s,c){ft.call(this,de.STAT_EVENT,s),this.stat=c}S(nc,ft);function wt(s){let c=yr();vt(c,new nc(c,s))}de.Ma="timingevent";function rc(s,c){ft.call(this,de.Ma,s),this.size=c}S(rc,ft);function vn(s,c){if(typeof s!="function")throw Error("Fn must not be null and must be a function");return l.setTimeout(function(){s()},c)}function wn(){this.g=!0}wn.prototype.xa=function(){this.g=!1};function vd(s,c,u,d,I,A){s.info(function(){if(s.g)if(A)for(var C="",J=A.split("&"),ht=0;ht<J.length;ht++){var K=J[ht].split("=");if(1<K.length){var mt=K[0];K=K[1];var gt=mt.split("_");C=2<=gt.length&&gt[1]=="type"?C+(mt+"="+K+"&"):C+(mt+"=redacted&")}}else C=null;else C=A;return"XMLHTTP REQ ("+d+") [attempt "+I+"]: "+c+"\n"+u+"\n"+C})}function wd(s,c,u,d,I,A,C){s.info(function(){return"XMLHTTP RESP ("+d+") [ attempt "+I+"]: "+c+"\n"+u+"\n"+A+" "+C})}function Ae(s,c,u,d){s.info(function(){return"XMLHTTP TEXT ("+c+"): "+Ed(s,u)+(d?" "+d:"")})}function bd(s,c){s.info(function(){return"TIMEOUT: "+c})}wn.prototype.info=function(){};function Ed(s,c){if(!s.g)return c;if(!c)return null;try{var u=JSON.parse(c);if(u){for(s=0;s<u.length;s++)if(Array.isArray(u[s])){var d=u[s];if(!(2>d.length)){var I=d[1];if(Array.isArray(I)&&!(1>I.length)){var A=I[0];if(A!="noop"&&A!="stop"&&A!="close")for(var C=1;C<I.length;C++)I[C]=""}}}}return ji(u)}catch{return c}}var _r={NO_ERROR:0,gb:1,tb:2,sb:3,nb:4,rb:5,ub:6,Ia:7,TIMEOUT:8,xb:9},ic={lb:"complete",Hb:"success",Ja:"error",Ia:"abort",zb:"ready",Ab:"readystatechange",TIMEOUT:"timeout",vb:"incrementaldata",yb:"progress",ob:"downloadprogress",Pb:"uploadprogress"},Hi;function vr(){}S(vr,zi),vr.prototype.g=function(){return new XMLHttpRequest},vr.prototype.i=function(){return{}},Hi=new vr;function te(s,c,u,d){this.j=s,this.i=c,this.l=u,this.R=d||1,this.U=new gn(this),this.I=45e3,this.H=null,this.o=!1,this.m=this.A=this.v=this.L=this.F=this.S=this.B=null,this.D=[],this.g=null,this.C=0,this.s=this.u=null,this.X=-1,this.J=!1,this.O=0,this.M=null,this.W=this.K=this.T=this.P=!1,this.h=new sc}function sc(){this.i=null,this.g="",this.h=!1}var oc={},Wi={};function Qi(s,c,u){s.L=1,s.v=Ir(Bt(c)),s.m=u,s.P=!0,ac(s,null)}function ac(s,c){s.F=Date.now(),wr(s),s.A=Bt(s.v);var u=s.A,d=s.R;Array.isArray(d)||(d=[String(d)]),bc(u.i,"t",d),s.C=0,u=s.j.J,s.h=new sc,s.g=Bc(s.j,u?c:null,!s.m),0<s.O&&(s.M=new gd(b(s.Y,s,s.g),s.O)),c=s.U,u=s.g,d=s.ca;var I="readystatechange";Array.isArray(I)||(I&&(Ja[0]=I.toString()),I=Ja);for(var A=0;A<I.length;A++){var C=ja(u,I[A],d||c.handleEvent,!1,c.h||c);if(!C)break;c.g[C.key]=C}c=s.H?p(s.H):{},s.m?(s.u||(s.u="POST"),c["Content-Type"]="application/x-www-form-urlencoded",s.g.ea(s.A,s.u,s.m,c)):(s.u="GET",s.g.ea(s.A,s.u,null,c)),_n(),vd(s.i,s.u,s.A,s.l,s.R,s.m)}te.prototype.ca=function(s){s=s.target;let c=this.M;c&&Ut(s)==3?c.j():this.Y(s)},te.prototype.Y=function(s){try{if(s==this.g)t:{let gt=Ut(this.g);var c=this.g.Ba();let ke=this.g.Z();if(!(3>gt)&&(gt!=3||this.g&&(this.h.h||this.g.oa()||kc(this.g)))){this.J||gt!=4||c==7||(c==8||0>=ke?_n(3):_n(2)),Ji(this);var u=this.g.Z();this.X=u;e:if(cc(this)){var d=kc(this.g);s="";var I=d.length,A=Ut(this.g)==4;if(!this.h.i){if(typeof TextDecoder=="undefined"){fe(this),bn(this);var C="";break e}this.h.i=new l.TextDecoder}for(c=0;c<I;c++)this.h.h=!0,s+=this.h.i.decode(d[c],{stream:!(A&&c==I-1)});d.length=0,this.h.g+=s,this.C=0,C=this.h.g}else C=this.g.oa();if(this.o=u==200,wd(this.i,this.u,this.A,this.l,this.R,gt,u),this.o){if(this.T&&!this.K){e:{if(this.g){var J,ht=this.g;if((J=ht.g?ht.g.getResponseHeader("X-HTTP-Initial-Response"):null)&&!N(J)){var K=J;break e}}K=null}if(u=K)Ae(this.i,this.l,u,"Initial handshake response via X-HTTP-Initial-Response"),this.K=!0,Xi(this,u);else{this.o=!1,this.s=3,wt(12),fe(this),bn(this);break t}}if(this.P){u=!0;let Pt;for(;!this.J&&this.C<C.length;)if(Pt=Id(this,C),Pt==Wi){gt==4&&(this.s=4,wt(14),u=!1),Ae(this.i,this.l,null,"[Incomplete Response]");break}else if(Pt==oc){this.s=4,wt(15),Ae(this.i,this.l,C,"[Invalid Chunk]"),u=!1;break}else Ae(this.i,this.l,Pt,null),Xi(this,Pt);if(cc(this)&&this.C!=0&&(this.h.g=this.h.g.slice(this.C),this.C=0),gt!=4||C.length!=0||this.h.h||(this.s=1,wt(16),u=!1),this.o=this.o&&u,!u)Ae(this.i,this.l,C,"[Invalid Chunked Response]"),fe(this),bn(this);else if(0<C.length&&!this.W){this.W=!0;var mt=this.j;mt.g==this&&mt.ba&&!mt.M&&(mt.j.info("Great, no buffering proxy detected. Bytes received: "+C.length),rs(mt),mt.M=!0,wt(11))}}else Ae(this.i,this.l,C,null),Xi(this,C);gt==4&&fe(this),this.o&&!this.J&&(gt==4?Oc(this.j,this):(this.o=!1,wr(this)))}else Ud(this.g),u==400&&0<C.indexOf("Unknown SID")?(this.s=3,wt(12)):(this.s=0,wt(13)),fe(this),bn(this)}}}catch{}finally{}};function cc(s){return s.g?s.u=="GET"&&s.L!=2&&s.j.Ca:!1}function Id(s,c){var u=s.C,d=c.indexOf("\n",u);return d==-1?Wi:(u=Number(c.substring(u,d)),isNaN(u)?oc:(d+=1,d+u>c.length?Wi:(c=c.slice(d,d+u),s.C=d+u,c)))}te.prototype.cancel=function(){this.J=!0,fe(this)};function wr(s){s.S=Date.now()+s.I,uc(s,s.I)}function uc(s,c){if(s.B!=null)throw Error("WatchDog timer not null");s.B=vn(b(s.ba,s),c)}function Ji(s){s.B&&(l.clearTimeout(s.B),s.B=null)}te.prototype.ba=function(){this.B=null;let s=Date.now();0<=s-this.S?(bd(this.i,this.A),this.L!=2&&(_n(),wt(17)),fe(this),this.s=2,bn(this)):uc(this,this.S-s)};function bn(s){s.j.G==0||s.J||Oc(s.j,s)}function fe(s){Ji(s);var c=s.M;c&&typeof c.ma=="function"&&c.ma(),s.M=null,Xa(s.U),s.g&&(c=s.g,s.g=null,c.abort(),c.ma())}function Xi(s,c){try{var u=s.j;if(u.G!=0&&(u.g==s||Yi(u.h,s))){if(!s.K&&Yi(u.h,s)&&u.G==3){try{var d=u.Da.g.parse(c)}catch{d=null}if(Array.isArray(d)&&d.length==3){var I=d;if(I[0]==0){t:if(!u.u){if(u.g)if(u.g.F+3e3<s.F)kr(u),Sr(u);else break t;ns(u),wt(18)}}else u.za=I[1],0<u.za-u.T&&37500>I[2]&&u.F&&u.v==0&&!u.C&&(u.C=vn(b(u.Za,u),6e3));if(1>=dc(u.h)&&u.ca){try{u.ca()}catch{}u.ca=void 0}}else me(u,11)}else if((s.K||u.g==s)&&kr(u),!N(c))for(I=u.Da.g.parse(c),c=0;c<I.length;c++){let K=I[c];if(u.T=K[0],K=K[1],u.G==2)if(K[0]=="c"){u.K=K[1],u.ia=K[2];let mt=K[3];mt!=null&&(u.la=mt,u.j.info("VER="+u.la));let gt=K[4];gt!=null&&(u.Aa=gt,u.j.info("SVER="+u.Aa));let ke=K[5];ke!=null&&typeof ke=="number"&&0<ke&&(d=1.5*ke,u.L=d,u.j.info("backChannelRequestTimeoutMs_="+d)),d=u;let Pt=s.g;if(Pt){let Rr=Pt.g?Pt.g.getResponseHeader("X-Client-Wire-Protocol"):null;if(Rr){var A=d.h;A.g||Rr.indexOf("spdy")==-1&&Rr.indexOf("quic")==-1&&Rr.indexOf("h2")==-1||(A.j=A.l,A.g=new Set,A.h&&(Zi(A,A.h),A.h=null))}if(d.D){let is=Pt.g?Pt.g.getResponseHeader("X-HTTP-Session-Id"):null;is&&(d.ya=is,X(d.I,d.D,is))}}u.G=3,u.l&&u.l.ua(),u.ba&&(u.R=Date.now()-s.F,u.j.info("Handshake RTT: "+u.R+"ms")),d=u;var C=s;if(d.qa=Mc(d,d.J?d.ia:null,d.W),C.K){fc(d.h,C);var J=C,ht=d.L;ht&&(J.I=ht),J.B&&(Ji(J),wr(J)),d.g=C}else Dc(d);0<u.i.length&&xr(u)}else K[0]!="stop"&&K[0]!="close"||me(u,7);else u.G==3&&(K[0]=="stop"||K[0]=="close"?K[0]=="stop"?me(u,7):es(u):K[0]!="noop"&&u.l&&u.l.ta(K),u.v=0)}}_n(4)}catch{}}var Td=class{constructor(s,c){this.g=s,this.map=c}};function lc(s){this.l=s||10,l.PerformanceNavigationTiming?(s=l.performance.getEntriesByType("navigation"),s=0<s.length&&(s[0].nextHopProtocol=="hq"||s[0].nextHopProtocol=="h2")):s=!!(l.chrome&&l.chrome.loadTimes&&l.chrome.loadTimes()&&l.chrome.loadTimes().wasFetchedViaSpdy),this.j=s?this.l:1,this.g=null,1<this.j&&(this.g=new Set),this.h=null,this.i=[]}function hc(s){return s.h?!0:s.g?s.g.size>=s.j:!1}function dc(s){return s.h?1:s.g?s.g.size:0}function Yi(s,c){return s.h?s.h==c:s.g?s.g.has(c):!1}function Zi(s,c){s.g?s.g.add(c):s.h=c}function fc(s,c){s.h&&s.h==c?s.h=null:s.g&&s.g.has(c)&&s.g.delete(c)}lc.prototype.cancel=function(){if(this.i=pc(this),this.h)this.h.cancel(),this.h=null;else if(this.g&&this.g.size!==0){for(let s of this.g.values())s.cancel();this.g.clear()}};function pc(s){if(s.h!=null)return s.i.concat(s.h.D);if(s.g!=null&&s.g.size!==0){let c=s.i;for(let u of s.g.values())c=c.concat(u.D);return c}return R(s.i)}function Ad(s){if(s.V&&typeof s.V=="function")return s.V();if(typeof Map!="undefined"&&s instanceof Map||typeof Set!="undefined"&&s instanceof Set)return Array.from(s.values());if(typeof s=="string")return s.split("");if(h(s)){for(var c=[],u=s.length,d=0;d<u;d++)c.push(s[d]);return c}c=[],u=0;for(d in s)c[u++]=s[d];return c}function Sd(s){if(s.na&&typeof s.na=="function")return s.na();if(!s.V||typeof s.V!="function"){if(typeof Map!="undefined"&&s instanceof Map)return Array.from(s.keys());if(!(typeof Set!="undefined"&&s instanceof Set)){if(h(s)||typeof s=="string"){var c=[];s=s.length;for(var u=0;u<s;u++)c.push(u);return c}c=[],u=0;for(let d in s)c[u++]=d;return c}}}function mc(s,c){if(s.forEach&&typeof s.forEach=="function")s.forEach(c,void 0);else if(h(s)||typeof s=="string")Array.prototype.forEach.call(s,c,void 0);else for(var u=Sd(s),d=Ad(s),I=d.length,A=0;A<I;A++)c.call(void 0,d[A],u&&u[A],s)}var gc=RegExp("^(?:([^:/?#.]+):)?(?://(?:([^\\\\/?#]*)@)?([^\\\\/?#]*?)(?::([0-9]+))?(?=[\\\\/?#]|$))?([^?#]+)?(?:\\?([^#]*))?(?:#([\\s\\S]*))?$");function xd(s,c){if(s){s=s.split("&");for(var u=0;u<s.length;u++){var d=s[u].indexOf("="),I=null;if(0<=d){var A=s[u].substring(0,d);I=s[u].substring(d+1)}else A=s[u];c(A,I?decodeURIComponent(I.replace(/\+/g," ")):"")}}}function pe(s){if(this.g=this.o=this.j="",this.s=null,this.m=this.l="",this.h=!1,s instanceof pe){this.h=s.h,br(this,s.j),this.o=s.o,this.g=s.g,Er(this,s.s),this.l=s.l;var c=s.i,u=new Tn;u.i=c.i,c.g&&(u.g=new Map(c.g),u.h=c.h),yc(this,u),this.m=s.m}else s&&(c=String(s).match(gc))?(this.h=!1,br(this,c[1]||"",!0),this.o=En(c[2]||""),this.g=En(c[3]||"",!0),Er(this,c[4]),this.l=En(c[5]||"",!0),yc(this,c[6]||"",!0),this.m=En(c[7]||"")):(this.h=!1,this.i=new Tn(null,this.h))}pe.prototype.toString=function(){var s=[],c=this.j;c&&s.push(In(c,_c,!0),":");var u=this.g;return(u||c=="file")&&(s.push("//"),(c=this.o)&&s.push(In(c,_c,!0),"@"),s.push(encodeURIComponent(String(u)).replace(/%25([0-9a-fA-F]{2})/g,"%$1")),u=this.s,u!=null&&s.push(":",String(u))),(u=this.l)&&(this.g&&u.charAt(0)!="/"&&s.push("/"),s.push(In(u,u.charAt(0)=="/"?Rd:Pd,!0))),(u=this.i.toString())&&s.push("?",u),(u=this.m)&&s.push("#",In(u,Vd)),s.join("")};function Bt(s){return new pe(s)}function br(s,c,u){s.j=u?En(c,!0):c,s.j&&(s.j=s.j.replace(/:$/,""))}function Er(s,c){if(c){if(c=Number(c),isNaN(c)||0>c)throw Error("Bad port number "+c);s.s=c}else s.s=null}function yc(s,c,u){c instanceof Tn?(s.i=c,Dd(s.i,s.h)):(u||(c=In(c,Cd)),s.i=new Tn(c,s.h))}function X(s,c,u){s.i.set(c,u)}function Ir(s){return X(s,"zx",Math.floor(2147483648*Math.random()).toString(36)+Math.abs(Math.floor(2147483648*Math.random())^Date.now()).toString(36)),s}function En(s,c){return s?c?decodeURI(s.replace(/%25/g,"%2525")):decodeURIComponent(s):""}function In(s,c,u){return typeof s=="string"?(s=encodeURI(s).replace(c,kd),u&&(s=s.replace(/%25([0-9a-fA-F]{2})/g,"%$1")),s):null}function kd(s){return s=s.charCodeAt(0),"%"+(s>>4&15).toString(16)+(s&15).toString(16)}var _c=/[#\/\?@]/g,Pd=/[#\?:]/g,Rd=/[#\?]/g,Cd=/[#\?@]/g,Vd=/#/g;function Tn(s,c){this.h=this.g=null,this.i=s||null,this.j=!!c}function ee(s){s.g||(s.g=new Map,s.h=0,s.i&&xd(s.i,function(c,u){s.add(decodeURIComponent(c.replace(/\+/g," ")),u)}))}n=Tn.prototype,n.add=function(s,c){ee(this),this.i=null,s=Se(this,s);var u=this.g.get(s);return u||this.g.set(s,u=[]),u.push(c),this.h+=1,this};function vc(s,c){ee(s),c=Se(s,c),s.g.has(c)&&(s.i=null,s.h-=s.g.get(c).length,s.g.delete(c))}function wc(s,c){return ee(s),c=Se(s,c),s.g.has(c)}n.forEach=function(s,c){ee(this),this.g.forEach(function(u,d){u.forEach(function(I){s.call(c,I,d,this)},this)},this)},n.na=function(){ee(this);let s=Array.from(this.g.values()),c=Array.from(this.g.keys()),u=[];for(let d=0;d<c.length;d++){let I=s[d];for(let A=0;A<I.length;A++)u.push(c[d])}return u},n.V=function(s){ee(this);let c=[];if(typeof s=="string")wc(this,s)&&(c=c.concat(this.g.get(Se(this,s))));else{s=Array.from(this.g.values());for(let u=0;u<s.length;u++)c=c.concat(s[u])}return c},n.set=function(s,c){return ee(this),this.i=null,s=Se(this,s),wc(this,s)&&(this.h-=this.g.get(s).length),this.g.set(s,[c]),this.h+=1,this},n.get=function(s,c){return s?(s=this.V(s),0<s.length?String(s[0]):c):c};function bc(s,c,u){vc(s,c),0<u.length&&(s.i=null,s.g.set(Se(s,c),R(u)),s.h+=u.length)}n.toString=function(){if(this.i)return this.i;if(!this.g)return"";let s=[],c=Array.from(this.g.keys());for(var u=0;u<c.length;u++){var d=c[u];let A=encodeURIComponent(String(d)),C=this.V(d);for(d=0;d<C.length;d++){var I=A;C[d]!==""&&(I+="="+encodeURIComponent(String(C[d]))),s.push(I)}}return this.i=s.join("&")};function Se(s,c){return c=String(c),s.j&&(c=c.toLowerCase()),c}function Dd(s,c){c&&!s.j&&(ee(s),s.i=null,s.g.forEach(function(u,d){var I=d.toLowerCase();d!=I&&(vc(this,d),bc(this,I,u))},s)),s.j=c}function Nd(s,c){let u=new wn;if(l.Image){let d=new Image;d.onload=k(ne,u,"TestLoadImage: loaded",!0,c,d),d.onerror=k(ne,u,"TestLoadImage: error",!1,c,d),d.onabort=k(ne,u,"TestLoadImage: abort",!1,c,d),d.ontimeout=k(ne,u,"TestLoadImage: timeout",!1,c,d),l.setTimeout(function(){d.ontimeout&&d.ontimeout()},1e4),d.src=s}else c(!1)}function Od(s,c){let u=new wn,d=new AbortController,I=setTimeout(()=>{d.abort(),ne(u,"TestPingServer: timeout",!1,c)},1e4);fetch(s,{signal:d.signal}).then(A=>{clearTimeout(I),A.ok?ne(u,"TestPingServer: ok",!0,c):ne(u,"TestPingServer: server error",!1,c)}).catch(()=>{clearTimeout(I),ne(u,"TestPingServer: error",!1,c)})}function ne(s,c,u,d,I){try{I&&(I.onload=null,I.onerror=null,I.onabort=null,I.ontimeout=null),d(u)}catch{}}function Ld(){this.g=new _d}function Fd(s,c,u){let d=u||"";try{mc(s,function(I,A){let C=I;f(I)&&(C=ji(I)),c.push(d+A+"="+encodeURIComponent(C))})}catch(I){throw c.push(d+"type="+encodeURIComponent("_badmap")),I}}function An(s){this.l=s.Ub||null,this.j=s.eb||!1}S(An,zi),An.prototype.g=function(){return new Tr(this.l,this.j)},An.prototype.i=function(s){return function(){return s}}({});function Tr(s,c){pt.call(this),this.D=s,this.o=c,this.m=void 0,this.status=this.readyState=0,this.responseType=this.responseText=this.response=this.statusText="",this.onreadystatechange=null,this.u=new Headers,this.h=null,this.B="GET",this.A="",this.g=!1,this.v=this.j=this.l=null}S(Tr,pt),n=Tr.prototype,n.open=function(s,c){if(this.readyState!=0)throw this.abort(),Error("Error reopening a connection");this.B=s,this.A=c,this.readyState=1,xn(this)},n.send=function(s){if(this.readyState!=1)throw this.abort(),Error("need to call open() first. ");this.g=!0;let c={headers:this.u,method:this.B,credentials:this.m,cache:void 0};s&&(c.body=s),(this.D||l).fetch(new Request(this.A,c)).then(this.Sa.bind(this),this.ga.bind(this))},n.abort=function(){this.response=this.responseText="",this.u=new Headers,this.status=0,this.j&&this.j.cancel("Request was aborted.").catch(()=>{}),1<=this.readyState&&this.g&&this.readyState!=4&&(this.g=!1,Sn(this)),this.readyState=0},n.Sa=function(s){if(this.g&&(this.l=s,this.h||(this.status=this.l.status,this.statusText=this.l.statusText,this.h=s.headers,this.readyState=2,xn(this)),this.g&&(this.readyState=3,xn(this),this.g)))if(this.responseType==="arraybuffer")s.arrayBuffer().then(this.Qa.bind(this),this.ga.bind(this));else if(typeof l.ReadableStream!="undefined"&&"body"in s){if(this.j=s.body.getReader(),this.o){if(this.responseType)throw Error('responseType must be empty for "streamBinaryChunks" mode responses.');this.response=[]}else this.response=this.responseText="",this.v=new TextDecoder;Ec(this)}else s.text().then(this.Ra.bind(this),this.ga.bind(this))};function Ec(s){s.j.read().then(s.Pa.bind(s)).catch(s.ga.bind(s))}n.Pa=function(s){if(this.g){if(this.o&&s.value)this.response.push(s.value);else if(!this.o){var c=s.value?s.value:new Uint8Array(0);(c=this.v.decode(c,{stream:!s.done}))&&(this.response=this.responseText+=c)}s.done?Sn(this):xn(this),this.readyState==3&&Ec(this)}},n.Ra=function(s){this.g&&(this.response=this.responseText=s,Sn(this))},n.Qa=function(s){this.g&&(this.response=s,Sn(this))},n.ga=function(){this.g&&Sn(this)};function Sn(s){s.readyState=4,s.l=null,s.j=null,s.v=null,xn(s)}n.setRequestHeader=function(s,c){this.u.append(s,c)},n.getResponseHeader=function(s){return this.h&&this.h.get(s.toLowerCase())||""},n.getAllResponseHeaders=function(){if(!this.h)return"";let s=[],c=this.h.entries();for(var u=c.next();!u.done;)u=u.value,s.push(u[0]+": "+u[1]),u=c.next();return s.join("\r\n")};function xn(s){s.onreadystatechange&&s.onreadystatechange.call(s)}Object.defineProperty(Tr.prototype,"withCredentials",{get:function(){return this.m==="include"},set:function(s){this.m=s?"include":"same-origin"}});function Ic(s){let c="";return H(s,function(u,d){c+=d,c+=":",c+=u,c+="\r\n"}),c}function ts(s,c,u){t:{for(d in u){var d=!1;break t}d=!0}d||(u=Ic(u),typeof s=="string"?u!=null&&encodeURIComponent(String(u)):X(s,c,u))}function tt(s){pt.call(this),this.headers=new Map,this.o=s||null,this.h=!1,this.v=this.g=null,this.D="",this.m=0,this.l="",this.j=this.B=this.u=this.A=!1,this.I=null,this.H="",this.J=!1}S(tt,pt);var Md=/^https?$/i,Bd=["POST","PUT"];n=tt.prototype,n.Ha=function(s){this.J=s},n.ea=function(s,c,u,d){if(this.g)throw Error("[goog.net.XhrIo] Object is active with another request="+this.D+"; newUri="+s);c=c?c.toUpperCase():"GET",this.D=s,this.l="",this.m=0,this.A=!1,this.h=!0,this.g=this.o?this.o.g():Hi.g(),this.v=this.o?Ya(this.o):Ya(Hi),this.g.onreadystatechange=b(this.Ea,this);try{this.B=!0,this.g.open(c,String(s),!0),this.B=!1}catch(A){Tc(this,A);return}if(s=u||"",u=new Map(this.headers),d)if(Object.getPrototypeOf(d)===Object.prototype)for(var I in d)u.set(I,d[I]);else if(typeof d.keys=="function"&&typeof d.get=="function")for(let A of d.keys())u.set(A,d.get(A));else throw Error("Unknown input type for opt_headers: "+String(d));d=Array.from(u.keys()).find(A=>A.toLowerCase()=="content-type"),I=l.FormData&&s instanceof l.FormData,!(0<=Array.prototype.indexOf.call(Bd,c,void 0))||d||I||u.set("Content-Type","application/x-www-form-urlencoded;charset=utf-8");for(let[A,C]of u)this.g.setRequestHeader(A,C);this.H&&(this.g.responseType=this.H),"withCredentials"in this.g&&this.g.withCredentials!==this.J&&(this.g.withCredentials=this.J);try{xc(this),this.u=!0,this.g.send(s),this.u=!1}catch(A){Tc(this,A)}};function Tc(s,c){s.h=!1,s.g&&(s.j=!0,s.g.abort(),s.j=!1),s.l=c,s.m=5,Ac(s),Ar(s)}function Ac(s){s.A||(s.A=!0,vt(s,"complete"),vt(s,"error"))}n.abort=function(s){this.g&&this.h&&(this.h=!1,this.j=!0,this.g.abort(),this.j=!1,this.m=s||7,vt(this,"complete"),vt(this,"abort"),Ar(this))},n.N=function(){this.g&&(this.h&&(this.h=!1,this.j=!0,this.g.abort(),this.j=!1),Ar(this,!0)),tt.aa.N.call(this)},n.Ea=function(){this.s||(this.B||this.u||this.j?Sc(this):this.bb())},n.bb=function(){Sc(this)};function Sc(s){if(s.h&&typeof a!="undefined"&&(!s.v[1]||Ut(s)!=4||s.Z()!=2)){if(s.u&&Ut(s)==4)Wa(s.Ea,0,s);else if(vt(s,"readystatechange"),Ut(s)==4){s.h=!1;try{let C=s.Z();t:switch(C){case 200:case 201:case 202:case 204:case 206:case 304:case 1223:var c=!0;break t;default:c=!1}var u;if(!(u=c)){var d;if(d=C===0){var I=String(s.D).match(gc)[1]||null;!I&&l.self&&l.self.location&&(I=l.self.location.protocol.slice(0,-1)),d=!Md.test(I?I.toLowerCase():"")}u=d}if(u)vt(s,"complete"),vt(s,"success");else{s.m=6;try{var A=2<Ut(s)?s.g.statusText:""}catch{A=""}s.l=A+" ["+s.Z()+"]",Ac(s)}}finally{Ar(s)}}}}function Ar(s,c){if(s.g){xc(s);let u=s.g,d=s.v[0]?()=>{}:null;s.g=null,s.v=null,c||vt(s,"ready");try{u.onreadystatechange=d}catch{}}}function xc(s){s.I&&(l.clearTimeout(s.I),s.I=null)}n.isActive=function(){return!!this.g};function Ut(s){return s.g?s.g.readyState:0}n.Z=function(){try{return 2<Ut(this)?this.g.status:-1}catch{return-1}},n.oa=function(){try{return this.g?this.g.responseText:""}catch{return""}},n.Oa=function(s){if(this.g){var c=this.g.responseText;return s&&c.indexOf(s)==0&&(c=c.substring(s.length)),yd(c)}};function kc(s){try{if(!s.g)return null;if("response"in s.g)return s.g.response;switch(s.H){case"":case"text":return s.g.responseText;case"arraybuffer":if("mozResponseArrayBuffer"in s.g)return s.g.mozResponseArrayBuffer}return null}catch{return null}}function Ud(s){let c={};s=(s.g&&2<=Ut(s)&&s.g.getAllResponseHeaders()||"").split("\r\n");for(let d=0;d<s.length;d++){if(N(s[d]))continue;var u=w(s[d]);let I=u[0];if(u=u[1],typeof u!="string")continue;u=u.trim();let A=c[I]||[];c[I]=A,A.push(u)}E(c,function(d){return d.join(", ")})}n.Ba=function(){return this.m},n.Ka=function(){return typeof this.l=="string"?this.l:String(this.l)};function kn(s,c,u){return u&&u.internalChannelParams&&u.internalChannelParams[s]||c}function Pc(s){this.Aa=0,this.i=[],this.j=new wn,this.ia=this.qa=this.I=this.W=this.g=this.ya=this.D=this.H=this.m=this.S=this.o=null,this.Ya=this.U=0,this.Va=kn("failFast",!1,s),this.F=this.C=this.u=this.s=this.l=null,this.X=!0,this.za=this.T=-1,this.Y=this.v=this.B=0,this.Ta=kn("baseRetryDelayMs",5e3,s),this.cb=kn("retryDelaySeedMs",1e4,s),this.Wa=kn("forwardChannelMaxRetries",2,s),this.wa=kn("forwardChannelRequestTimeoutMs",2e4,s),this.pa=s&&s.xmlHttpFactory||void 0,this.Xa=s&&s.Tb||void 0,this.Ca=s&&s.useFetchStreams||!1,this.L=void 0,this.J=s&&s.supportsCrossDomainXhr||!1,this.K="",this.h=new lc(s&&s.concurrentRequestLimit),this.Da=new Ld,this.P=s&&s.fastHandshake||!1,this.O=s&&s.encodeInitMessageHeaders||!1,this.P&&this.O&&(this.O=!1),this.Ua=s&&s.Rb||!1,s&&s.xa&&this.j.xa(),s&&s.forceLongPolling&&(this.X=!1),this.ba=!this.P&&this.X&&s&&s.detectBufferingProxy||!1,this.ja=void 0,s&&s.longPollingTimeout&&0<s.longPollingTimeout&&(this.ja=s.longPollingTimeout),this.ca=void 0,this.R=0,this.M=!1,this.ka=this.A=null}n=Pc.prototype,n.la=8,n.G=1,n.connect=function(s,c,u,d){wt(0),this.W=s,this.H=c||{},u&&d!==void 0&&(this.H.OSID=u,this.H.OAID=d),this.F=this.X,this.I=Mc(this,null,this.W),xr(this)};function es(s){if(Rc(s),s.G==3){var c=s.U++,u=Bt(s.I);if(X(u,"SID",s.K),X(u,"RID",c),X(u,"TYPE","terminate"),Pn(s,u),c=new te(s,s.j,c),c.L=2,c.v=Ir(Bt(u)),u=!1,l.navigator&&l.navigator.sendBeacon)try{u=l.navigator.sendBeacon(c.v.toString(),"")}catch{}!u&&l.Image&&(new Image().src=c.v,u=!0),u||(c.g=Bc(c.j,null),c.g.ea(c.v)),c.F=Date.now(),wr(c)}Fc(s)}function Sr(s){s.g&&(rs(s),s.g.cancel(),s.g=null)}function Rc(s){Sr(s),s.u&&(l.clearTimeout(s.u),s.u=null),kr(s),s.h.cancel(),s.s&&(typeof s.s=="number"&&l.clearTimeout(s.s),s.s=null)}function xr(s){if(!hc(s.h)&&!s.s){s.s=!0;var c=s.Ga;dn||qa(),fn||(dn(),fn=!0),Ni.add(c,s),s.B=0}}function $d(s,c){return dc(s.h)>=s.h.j-(s.s?1:0)?!1:s.s?(s.i=c.D.concat(s.i),!0):s.G==1||s.G==2||s.B>=(s.Va?0:s.Wa)?!1:(s.s=vn(b(s.Ga,s,c),Lc(s,s.B)),s.B++,!0)}n.Ga=function(s){if(this.s)if(this.s=null,this.G==1){if(!s){this.U=Math.floor(1e5*Math.random()),s=this.U++;let I=new te(this,this.j,s),A=this.o;if(this.S&&(A?(A=p(A),_(A,this.S)):A=this.S),this.m!==null||this.O||(I.H=A,A=null),this.P)t:{for(var c=0,u=0;u<this.i.length;u++){e:{var d=this.i[u];if("__data__"in d.map&&(d=d.map.__data__,typeof d=="string")){d=d.length;break e}d=void 0}if(d===void 0)break;if(c+=d,4096<c){c=u;break t}if(c===4096||u===this.i.length-1){c=u+1;break t}}c=1e3}else c=1e3;c=Vc(this,I,c),u=Bt(this.I),X(u,"RID",s),X(u,"CVER",22),this.D&&X(u,"X-HTTP-Session-Id",this.D),Pn(this,u),A&&(this.O?c="headers="+encodeURIComponent(String(Ic(A)))+"&"+c:this.m&&ts(u,this.m,A)),Zi(this.h,I),this.Ua&&X(u,"TYPE","init"),this.P?(X(u,"$req",c),X(u,"SID","null"),I.T=!0,Qi(I,u,null)):Qi(I,u,c),this.G=2}}else this.G==3&&(s?Cc(this,s):this.i.length==0||hc(this.h)||Cc(this))};function Cc(s,c){var u;c?u=c.l:u=s.U++;let d=Bt(s.I);X(d,"SID",s.K),X(d,"RID",u),X(d,"AID",s.T),Pn(s,d),s.m&&s.o&&ts(d,s.m,s.o),u=new te(s,s.j,u,s.B+1),s.m===null&&(u.H=s.o),c&&(s.i=c.D.concat(s.i)),c=Vc(s,u,1e3),u.I=Math.round(.5*s.wa)+Math.round(.5*s.wa*Math.random()),Zi(s.h,u),Qi(u,d,c)}function Pn(s,c){s.H&&H(s.H,function(u,d){X(c,d,u)}),s.l&&mc({},function(u,d){X(c,d,u)})}function Vc(s,c,u){u=Math.min(s.i.length,u);var d=s.l?b(s.l.Na,s.l,s):null;t:{var I=s.i;let A=-1;for(;;){let C=["count="+u];A==-1?0<u?(A=I[0].g,C.push("ofs="+A)):A=0:C.push("ofs="+A);let J=!0;for(let ht=0;ht<u;ht++){let K=I[ht].g,mt=I[ht].map;if(K-=A,0>K)A=Math.max(0,I[ht].g-100),J=!1;else try{Fd(mt,C,"req"+K+"_")}catch{d&&d(mt)}}if(J){d=C.join("&");break t}}}return s=s.i.splice(0,u),c.D=s,d}function Dc(s){if(!s.g&&!s.u){s.Y=1;var c=s.Fa;dn||qa(),fn||(dn(),fn=!0),Ni.add(c,s),s.v=0}}function ns(s){return s.g||s.u||3<=s.v?!1:(s.Y++,s.u=vn(b(s.Fa,s),Lc(s,s.v)),s.v++,!0)}n.Fa=function(){if(this.u=null,Nc(this),this.ba&&!(this.M||this.g==null||0>=this.R)){var s=2*this.R;this.j.info("BP detection timer enabled: "+s),this.A=vn(b(this.ab,this),s)}},n.ab=function(){this.A&&(this.A=null,this.j.info("BP detection timeout reached."),this.j.info("Buffering proxy detected and switch to long-polling!"),this.F=!1,this.M=!0,wt(10),Sr(this),Nc(this))};function rs(s){s.A!=null&&(l.clearTimeout(s.A),s.A=null)}function Nc(s){s.g=new te(s,s.j,"rpc",s.Y),s.m===null&&(s.g.H=s.o),s.g.O=0;var c=Bt(s.qa);X(c,"RID","rpc"),X(c,"SID",s.K),X(c,"AID",s.T),X(c,"CI",s.F?"0":"1"),!s.F&&s.ja&&X(c,"TO",s.ja),X(c,"TYPE","xmlhttp"),Pn(s,c),s.m&&s.o&&ts(c,s.m,s.o),s.L&&(s.g.I=s.L);var u=s.g;s=s.ia,u.L=1,u.v=Ir(Bt(c)),u.m=null,u.P=!0,ac(u,s)}n.Za=function(){this.C!=null&&(this.C=null,Sr(this),ns(this),wt(19))};function kr(s){s.C!=null&&(l.clearTimeout(s.C),s.C=null)}function Oc(s,c){var u=null;if(s.g==c){kr(s),rs(s),s.g=null;var d=2}else if(Yi(s.h,c))u=c.D,fc(s.h,c),d=1;else return;if(s.G!=0){if(c.o)if(d==1){u=c.m?c.m.length:0,c=Date.now()-c.F;var I=s.B;d=yr(),vt(d,new rc(d,u)),xr(s)}else Dc(s);else if(I=c.s,I==3||I==0&&0<c.X||!(d==1&&$d(s,c)||d==2&&ns(s)))switch(u&&0<u.length&&(c=s.h,c.i=c.i.concat(u)),I){case 1:me(s,5);break;case 4:me(s,10);break;case 3:me(s,6);break;default:me(s,2)}}}function Lc(s,c){let u=s.Ta+Math.floor(Math.random()*s.cb);return s.isActive()||(u*=2),u*c}function me(s,c){if(s.j.info("Error code "+c),c==2){var u=b(s.fb,s),d=s.Xa;let I=!d;d=new pe(d||"//www.google.com/images/cleardot.gif"),l.location&&l.location.protocol=="http"||br(d,"https"),Ir(d),I?Nd(d.toString(),u):Od(d.toString(),u)}else wt(2);s.G=0,s.l&&s.l.sa(c),Fc(s),Rc(s)}n.fb=function(s){s?(this.j.info("Successfully pinged google.com"),wt(2)):(this.j.info("Failed to ping google.com"),wt(1))};function Fc(s){if(s.G=0,s.ka=[],s.l){let c=pc(s.h);(c.length!=0||s.i.length!=0)&&(x(s.ka,c),x(s.ka,s.i),s.h.i.length=0,R(s.i),s.i.length=0),s.l.ra()}}function Mc(s,c,u){var d=u instanceof pe?Bt(u):new pe(u);if(d.g!="")c&&(d.g=c+"."+d.g),Er(d,d.s);else{var I=l.location;d=I.protocol,c=c?c+"."+I.hostname:I.hostname,I=+I.port;var A=new pe(null);d&&br(A,d),c&&(A.g=c),I&&Er(A,I),u&&(A.l=u),d=A}return u=s.D,c=s.ya,u&&c&&X(d,u,c),X(d,"VER",s.la),Pn(s,d),d}function Bc(s,c,u){if(c&&!s.J)throw Error("Can't create secondary domain capable XhrIo object.");return c=s.Ca&&!s.pa?new tt(new An({eb:u})):new tt(s.pa),c.Ha(s.J),c}n.isActive=function(){return!!this.l&&this.l.isActive(this)};function Uc(){}n=Uc.prototype,n.ua=function(){},n.ta=function(){},n.sa=function(){},n.ra=function(){},n.isActive=function(){return!0},n.Na=function(){};function Pr(){}Pr.prototype.g=function(s,c){return new Et(s,c)};function Et(s,c){pt.call(this),this.g=new Pc(c),this.l=s,this.h=c&&c.messageUrlParams||null,s=c&&c.messageHeaders||null,c&&c.clientProtocolHeaderRequired&&(s?s["X-Client-Protocol"]="webchannel":s={"X-Client-Protocol":"webchannel"}),this.g.o=s,s=c&&c.initMessageHeaders||null,c&&c.messageContentType&&(s?s["X-WebChannel-Content-Type"]=c.messageContentType:s={"X-WebChannel-Content-Type":c.messageContentType}),c&&c.va&&(s?s["X-WebChannel-Client-Profile"]=c.va:s={"X-WebChannel-Client-Profile":c.va}),this.g.S=s,(s=c&&c.Sb)&&!N(s)&&(this.g.m=s),this.v=c&&c.supportsCrossDomainXhr||!1,this.u=c&&c.sendRawJson||!1,(c=c&&c.httpSessionIdParam)&&!N(c)&&(this.g.D=c,s=this.h,s!==null&&c in s&&(s=this.h,c in s&&delete s[c])),this.j=new xe(this)}S(Et,pt),Et.prototype.m=function(){this.g.l=this.j,this.v&&(this.g.J=!0),this.g.connect(this.l,this.h||void 0)},Et.prototype.close=function(){es(this.g)},Et.prototype.o=function(s){var c=this.g;if(typeof s=="string"){var u={};u.__data__=s,s=u}else this.u&&(u={},u.__data__=ji(s),s=u);c.i.push(new Td(c.Ya++,s)),c.G==3&&xr(c)},Et.prototype.N=function(){this.g.l=null,delete this.j,es(this.g),delete this.g,Et.aa.N.call(this)};function $c(s){Gi.call(this),s.__headers__&&(this.headers=s.__headers__,this.statusCode=s.__status__,delete s.__headers__,delete s.__status__);var c=s.__sm__;if(c){t:{for(let u in c){s=u;break t}s=void 0}(this.i=s)&&(s=this.i,c=c!==null&&s in c?c[s]:void 0),this.data=c}else this.data=s}S($c,Gi);function qc(){Ki.call(this),this.status=1}S(qc,Ki);function xe(s){this.g=s}S(xe,Uc),xe.prototype.ua=function(){vt(this.g,"a")},xe.prototype.ta=function(s){vt(this.g,new $c(s))},xe.prototype.sa=function(s){vt(this.g,new qc)},xe.prototype.ra=function(){vt(this.g,"b")},Pr.prototype.createWebChannel=Pr.prototype.g,Et.prototype.send=Et.prototype.o,Et.prototype.open=Et.prototype.m,Et.prototype.close=Et.prototype.close,Rs=Gt.createWebChannelTransport=function(){return new Pr},Ps=Gt.getStatEventTarget=function(){return yr()},ks=Gt.Event=de,Fr=Gt.Stat={mb:0,pb:1,qb:2,Jb:3,Ob:4,Lb:5,Mb:6,Kb:7,Ib:8,Nb:9,PROXY:10,NOPROXY:11,Gb:12,Cb:13,Db:14,Bb:15,Eb:16,Fb:17,ib:18,hb:19,jb:20},_r.NO_ERROR=0,_r.TIMEOUT=8,_r.HTTP_ERROR=6,On=Gt.ErrorCode=_r,ic.COMPLETE="complete",xs=Gt.EventType=ic,Za.EventType=yn,yn.OPEN="a",yn.CLOSE="b",yn.ERROR="c",yn.MESSAGE="d",pt.prototype.listen=pt.prototype.K,Ce=Gt.WebChannel=Za,sp=Gt.FetchXmlHttpFactory=An,tt.prototype.listenOnce=tt.prototype.L,tt.prototype.getLastError=tt.prototype.Ka,tt.prototype.getLastErrorCode=tt.prototype.Ba,tt.prototype.getStatus=tt.prototype.Z,tt.prototype.getResponseJson=tt.prototype.Oa,tt.prototype.getResponseText=tt.prototype.oa,tt.prototype.send=tt.prototype.ea,tt.prototype.setWithCredentials=tt.prototype.Ha,Ss=Gt.XhrIo=tt}).apply(typeof Lr!="undefined"?Lr:typeof self!="undefined"?self:typeof window!="undefined"?window:{});var Iu="@firebase/firestore",Tu="4.8.0";var ct=class{constructor(t){this.uid=t}isAuthenticated(){return this.uid!=null}toKey(){return this.isAuthenticated()?"uid:"+this.uid:"anonymous-user"}isEqual(t){return t.uid===this.uid}};ct.UNAUTHENTICATED=new ct(null),ct.GOOGLE_CREDENTIALS=new ct("google-credentials-uid"),ct.FIRST_PARTY=new ct("first-party-uid"),ct.MOCK_USER=new ct("mock-user");var sn="11.10.0";var Ee=new Re("@firebase/firestore");function Ve(){return Ee.logLevel}function D(n,...t){if(Ee.logLevel<=q.DEBUG){let e=t.map(ha);Ee.debug("Firestore (".concat(sn,"): ").concat(n),...e)}}function Ht(n,...t){if(Ee.logLevel<=q.ERROR){let e=t.map(ha);Ee.error("Firestore (".concat(sn,"): ").concat(n),...e)}}function ae(n,...t){if(Ee.logLevel<=q.WARN){let e=t.map(ha);Ee.warn("Firestore (".concat(sn,"): ").concat(n),...e)}}function ha(n){if(typeof n=="string")return n;try{return function(e){return JSON.stringify(e)}(n)}catch{return n}}function B(n,t,e){let r="Unexpected state";typeof t=="string"?r=t:e=t,ml(n,r,e)}function ml(n,t,e){let r="FIRESTORE (".concat(sn,") INTERNAL ASSERTION FAILED: ").concat(t," (ID: ").concat(n.toString(16),")");if(e!==void 0)try{r+=" CONTEXT: "+JSON.stringify(e)}catch{r+=" CONTEXT: "+e}throw Ht(r),new Error(r)}function Z(n,t,e,r){let i="Unexpected state";typeof e=="string"?i=e:r=e,n||ml(t,i,r)}function z(n,t){return n}var V={OK:"ok",CANCELLED:"cancelled",UNKNOWN:"unknown",INVALID_ARGUMENT:"invalid-argument",DEADLINE_EXCEEDED:"deadline-exceeded",NOT_FOUND:"not-found",ALREADY_EXISTS:"already-exists",PERMISSION_DENIED:"permission-denied",UNAUTHENTICATED:"unauthenticated",RESOURCE_EXHAUSTED:"resource-exhausted",FAILED_PRECONDITION:"failed-precondition",ABORTED:"aborted",OUT_OF_RANGE:"out-of-range",UNIMPLEMENTED:"unimplemented",INTERNAL:"internal",UNAVAILABLE:"unavailable",DATA_LOSS:"data-loss"},O=class extends $t{constructor(t,e){super(t,e),this.code=t,this.message=e,this.toString=()=>"".concat(this.name,": [code=").concat(this.code,"]: ").concat(this.message)}};var oe=class{constructor(){this.promise=new Promise((t,e)=>{this.resolve=t,this.reject=e})}};var zr=class{constructor(t,e){this.user=e,this.type="OAuth",this.headers=new Map,this.headers.set("Authorization","Bearer ".concat(t))}},Ls=class{getToken(){return Promise.resolve(null)}invalidateToken(){}start(t,e){t.enqueueRetryable(()=>e(ct.UNAUTHENTICATED))}shutdown(){}},Fs=class{constructor(t){this.token=t,this.changeListener=null}getToken(){return Promise.resolve(this.token)}invalidateToken(){}start(t,e){this.changeListener=e,t.enqueueRetryable(()=>e(this.token.user))}shutdown(){this.changeListener=null}},Ms=class{constructor(t){this.t=t,this.currentUser=ct.UNAUTHENTICATED,this.i=0,this.forceRefresh=!1,this.auth=null}start(t,e){Z(this.o===void 0,42304);let r=this.i,i=h=>this.i!==r?(r=this.i,e(h)):Promise.resolve(),o=new oe;this.o=()=>{this.i++,this.currentUser=this.u(),o.resolve(),o=new oe,t.enqueueRetryable(()=>i(this.currentUser))};let a=()=>{let h=o;t.enqueueRetryable(async()=>{await h.promise,await i(this.currentUser)})},l=h=>{D("FirebaseAuthCredentialsProvider","Auth detected"),this.auth=h,this.o&&(this.auth.addAuthTokenListener(this.o),a())};this.t.onInit(h=>l(h)),setTimeout(()=>{if(!this.auth){let h=this.t.getImmediate({optional:!0});h?l(h):(D("FirebaseAuthCredentialsProvider","Auth not yet detected"),o.resolve(),o=new oe)}},0),a()}getToken(){let t=this.i,e=this.forceRefresh;return this.forceRefresh=!1,this.auth?this.auth.getToken(e).then(r=>this.i!==t?(D("FirebaseAuthCredentialsProvider","getToken aborted due to token change."),this.getToken()):r?(Z(typeof r.accessToken=="string",31837,{l:r}),new zr(r.accessToken,this.currentUser)):null):Promise.resolve(null)}invalidateToken(){this.forceRefresh=!0}shutdown(){this.auth&&this.o&&this.auth.removeAuthTokenListener(this.o),this.o=void 0}u(){let t=this.auth&&this.auth.getUid();return Z(t===null||typeof t=="string",2055,{h:t}),new ct(t)}},Bs=class{constructor(t,e,r){this.P=t,this.T=e,this.I=r,this.type="FirstParty",this.user=ct.FIRST_PARTY,this.A=new Map}R(){return this.I?this.I():null}get headers(){this.A.set("X-Goog-AuthUser",this.P);let t=this.R();return t&&this.A.set("Authorization",t),this.T&&this.A.set("X-Goog-Iam-Authorization-Token",this.T),this.A}},Us=class{constructor(t,e,r){this.P=t,this.T=e,this.I=r}getToken(){return Promise.resolve(new Bs(this.P,this.T,this.I))}start(t,e){t.enqueueRetryable(()=>e(ct.FIRST_PARTY))}shutdown(){}invalidateToken(){}},Gr=class{constructor(t){this.value=t,this.type="AppCheck",this.headers=new Map,t&&t.length>0&&this.headers.set("x-firebase-appcheck",this.value)}},$s=class{constructor(t,e){this.V=e,this.forceRefresh=!1,this.appCheck=null,this.m=null,this.p=null,gu(t)&&t.settings.appCheckToken&&(this.p=t.settings.appCheckToken)}start(t,e){Z(this.o===void 0,3512);let r=o=>{o.error!=null&&D("FirebaseAppCheckTokenProvider","Error getting App Check token; using placeholder token instead. Error: ".concat(o.error.message));let a=o.token!==this.m;return this.m=o.token,D("FirebaseAppCheckTokenProvider","Received ".concat(a?"new":"existing"," token.")),a?e(o.token):Promise.resolve()};this.o=o=>{t.enqueueRetryable(()=>r(o))};let i=o=>{D("FirebaseAppCheckTokenProvider","AppCheck detected"),this.appCheck=o,this.o&&this.appCheck.addTokenListener(this.o)};this.V.onInit(o=>i(o)),setTimeout(()=>{if(!this.appCheck){let o=this.V.getImmediate({optional:!0});o?i(o):D("FirebaseAppCheckTokenProvider","AppCheck not yet detected")}},0)}getToken(){if(this.p)return Promise.resolve(new Gr(this.p));let t=this.forceRefresh;return this.forceRefresh=!1,this.appCheck?this.appCheck.getToken(t).then(e=>e?(Z(typeof e.token=="string",44558,{tokenResult:e}),this.m=e.token,new Gr(e.token)):null):Promise.resolve(null)}invalidateToken(){this.forceRefresh=!0}shutdown(){this.appCheck&&this.o&&this.appCheck.removeTokenListener(this.o),this.o=void 0}};function op(n){let t=typeof self!="undefined"&&(self.crypto||self.msCrypto),e=new Uint8Array(n);if(t&&typeof t.getRandomValues=="function")t.getRandomValues(e);else for(let r=0;r<n;r++)e[r]=Math.floor(256*Math.random());return e}function gl(){return new TextEncoder}var qn=class{static newId(){let t="ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789",e=62*Math.floor(4.129032258064516),r="";for(;r.length<20;){let i=op(40);for(let o=0;o<i.length;++o)r.length<20&&i[o]<e&&(r+=t.charAt(i[o]%62))}return r}};function $(n,t){return n<t?-1:n>t?1:0}function qs(n,t){let e=0;for(;e<n.length&&e<t.length;){let r=n.codePointAt(e),i=t.codePointAt(e);if(r!==i){if(r<128&&i<128)return $(r,i);{let o=gl(),a=ap(o.encode(Au(n,e)),o.encode(Au(t,e)));return a!==0?a:$(r,i)}}e+=r>65535?2:1}return $(n.length,t.length)}function Au(n,t){return n.codePointAt(t)>65535?n.substring(t,t+2):n.substring(t,t+1)}function ap(n,t){for(let e=0;e<n.length&&e<t.length;++e)if(n[e]!==t[e])return $(n[e],t[e]);return $(n.length,t.length)}function ze(n,t,e){return n.length===t.length&&n.every((r,i)=>e(r,t[i]))}var Su="__name__",Kr=class n{constructor(t,e,r){e===void 0?e=0:e>t.length&&B(637,{offset:e,range:t.length}),r===void 0?r=t.length-e:r>t.length-e&&B(1746,{length:r,range:t.length-e}),this.segments=t,this.offset=e,this.len=r}get length(){return this.len}isEqual(t){return n.comparator(this,t)===0}child(t){let e=this.segments.slice(this.offset,this.limit());return t instanceof n?t.forEach(r=>{e.push(r)}):e.push(t),this.construct(e)}limit(){return this.offset+this.length}popFirst(t){return t=t===void 0?1:t,this.construct(this.segments,this.offset+t,this.length-t)}popLast(){return this.construct(this.segments,this.offset,this.length-1)}firstSegment(){return this.segments[this.offset]}lastSegment(){return this.get(this.length-1)}get(t){return this.segments[this.offset+t]}isEmpty(){return this.length===0}isPrefixOf(t){if(t.length<this.length)return!1;for(let e=0;e<this.length;e++)if(this.get(e)!==t.get(e))return!1;return!0}isImmediateParentOf(t){if(this.length+1!==t.length)return!1;for(let e=0;e<this.length;e++)if(this.get(e)!==t.get(e))return!1;return!0}forEach(t){for(let e=this.offset,r=this.limit();e<r;e++)t(this.segments[e])}toArray(){return this.segments.slice(this.offset,this.limit())}static comparator(t,e){let r=Math.min(t.length,e.length);for(let i=0;i<r;i++){let o=n.compareSegments(t.get(i),e.get(i));if(o!==0)return o}return $(t.length,e.length)}static compareSegments(t,e){let r=n.isNumericId(t),i=n.isNumericId(e);return r&&!i?-1:!r&&i?1:r&&i?n.extractNumericId(t).compare(n.extractNumericId(e)):qs(t,e)}static isNumericId(t){return t.startsWith("__id")&&t.endsWith("__")}static extractNumericId(t){return zt.fromString(t.substring(4,t.length-2))}},et=class n extends Kr{construct(t,e,r){return new n(t,e,r)}canonicalString(){return this.toArray().join("/")}toString(){return this.canonicalString()}toUriEncodedString(){return this.toArray().map(encodeURIComponent).join("/")}static fromString(...t){let e=[];for(let r of t){if(r.indexOf("//")>=0)throw new O(V.INVALID_ARGUMENT,"Invalid segment (".concat(r,"). Paths must not contain // in them."));e.push(...r.split("/").filter(i=>i.length>0))}return new n(e)}static emptyPath(){return new n([])}},cp=/^[_a-zA-Z][_a-zA-Z0-9]*$/,Rt=class n extends Kr{construct(t,e,r){return new n(t,e,r)}static isValidIdentifier(t){return cp.test(t)}canonicalString(){return this.toArray().map(t=>(t=t.replace(/\\/g,"\\\\").replace(/`/g,"\\`"),n.isValidIdentifier(t)||(t="`"+t+"`"),t)).join(".")}toString(){return this.canonicalString()}isKeyField(){return this.length===1&&this.get(0)===Su}static keyField(){return new n([Su])}static fromServerFormat(t){let e=[],r="",i=0,o=()=>{if(r.length===0)throw new O(V.INVALID_ARGUMENT,"Invalid field path (".concat(t,"). Paths must not be empty, begin with '.', end with '.', or contain '..'"));e.push(r),r=""},a=!1;for(;i<t.length;){let l=t[i];if(l==="\\"){if(i+1===t.length)throw new O(V.INVALID_ARGUMENT,"Path has trailing escape character: "+t);let h=t[i+1];if(h!=="\\"&&h!=="."&&h!=="`")throw new O(V.INVALID_ARGUMENT,"Path has invalid escape sequence: "+t);r+=h,i+=2}else l==="`"?(a=!a,i++):l!=="."||a?(r+=l,i++):(o(),i++)}if(o(),a)throw new O(V.INVALID_ARGUMENT,"Unterminated ` in path: "+t);return new n(e)}static emptyPath(){return new n([])}};var M=class n{constructor(t){this.path=t}static fromPath(t){return new n(et.fromString(t))}static fromName(t){return new n(et.fromString(t).popFirst(5))}static empty(){return new n(et.emptyPath())}get collectionGroup(){return this.path.popLast().lastSegment()}hasCollectionId(t){return this.path.length>=2&&this.path.get(this.path.length-2)===t}getCollectionGroup(){return this.path.get(this.path.length-2)}getCollectionPath(){return this.path.popLast()}isEqual(t){return t!==null&&et.comparator(this.path,t.path)===0}toString(){return this.path.toString()}static comparator(t,e){return et.comparator(t.path,e.path)}static isDocumentKey(t){return t.length%2==0}static fromSegments(t){return new n(new et(t.slice()))}};function up(n,t,e){if(!e)throw new O(V.INVALID_ARGUMENT,"Function ".concat(n,"() cannot be called with an empty ").concat(t,"."))}function lp(n,t,e,r){if(t===!0&&r===!0)throw new O(V.INVALID_ARGUMENT,"".concat(n," and ").concat(e," cannot be used together."))}function xu(n){if(!M.isDocumentKey(n))throw new O(V.INVALID_ARGUMENT,"Invalid document reference. Document references must have an even number of segments, but ".concat(n," has ").concat(n.length,"."))}function hp(n){return typeof n=="object"&&n!==null&&(Object.getPrototypeOf(n)===Object.prototype||Object.getPrototypeOf(n)===null)}function dp(n){if(n===void 0)return"undefined";if(n===null)return"null";if(typeof n=="string")return n.length>20&&(n="".concat(n.substring(0,20),"...")),JSON.stringify(n);if(typeof n=="number"||typeof n=="boolean")return""+n;if(typeof n=="object"){if(n instanceof Array)return"an array";{let t=function(r){return r.constructor?r.constructor.name:null}(n);return t?"a custom ".concat(t," object"):"an object"}}return typeof n=="function"?"a function":B(12329,{type:typeof n})}function $r(n,t){if("_delegate"in n&&(n=n._delegate),!(n instanceof t)){if(t.name===n.constructor.name)throw new O(V.INVALID_ARGUMENT,"Type does not match the expected instance. Did you pass a reference from a different Firestore SDK?");{let e=dp(n);throw new O(V.INVALID_ARGUMENT,"Expected type '".concat(t.name,"', but it was: ").concat(e))}}return n}function st(n,t){let e={typeString:n};return t&&(e.value=t),e}function sr(n,t){if(!hp(n))throw new O(V.INVALID_ARGUMENT,"JSON must be an object");let e;for(let r in t)if(t[r]){let i=t[r].typeString,o="value"in t[r]?{value:t[r].value}:void 0;if(!(r in n)){e="JSON missing required field: '".concat(r,"'");break}let a=n[r];if(i&&typeof a!==i){e="JSON field '".concat(r,"' must be a ").concat(i,".");break}if(o!==void 0&&a!==o.value){e="Expected '".concat(r,"' field to equal '").concat(o.value,"'");break}}if(e)throw new O(V.INVALID_ARGUMENT,e);return!0}var ku=-62135596800,Pu=1e6,bt=class n{static now(){return n.fromMillis(Date.now())}static fromDate(t){return n.fromMillis(t.getTime())}static fromMillis(t){let e=Math.floor(t/1e3),r=Math.floor((t-1e3*e)*Pu);return new n(e,r)}constructor(t,e){if(this.seconds=t,this.nanoseconds=e,e<0)throw new O(V.INVALID_ARGUMENT,"Timestamp nanoseconds out of range: "+e);if(e>=1e9)throw new O(V.INVALID_ARGUMENT,"Timestamp nanoseconds out of range: "+e);if(t<ku)throw new O(V.INVALID_ARGUMENT,"Timestamp seconds out of range: "+t);if(t>=253402300800)throw new O(V.INVALID_ARGUMENT,"Timestamp seconds out of range: "+t)}toDate(){return new Date(this.toMillis())}toMillis(){return 1e3*this.seconds+this.nanoseconds/Pu}_compareTo(t){return this.seconds===t.seconds?$(this.nanoseconds,t.nanoseconds):$(this.seconds,t.seconds)}isEqual(t){return t.seconds===this.seconds&&t.nanoseconds===this.nanoseconds}toString(){return"Timestamp(seconds="+this.seconds+", nanoseconds="+this.nanoseconds+")"}toJSON(){return{type:n._jsonSchemaVersion,seconds:this.seconds,nanoseconds:this.nanoseconds}}static fromJSON(t){if(sr(t,n._jsonSchema))return new n(t.seconds,t.nanoseconds)}valueOf(){let t=this.seconds-ku;return String(t).padStart(12,"0")+"."+String(this.nanoseconds).padStart(9,"0")}};bt._jsonSchemaVersion="firestore/timestamp/1.0",bt._jsonSchema={type:st("string",bt._jsonSchemaVersion),seconds:st("number"),nanoseconds:st("number")};var U=class n{static fromTimestamp(t){return new n(t)}static min(){return new n(new bt(0,0))}static max(){return new n(new bt(253402300799,999999999))}constructor(t){this.timestamp=t}compareTo(t){return this.timestamp._compareTo(t.timestamp)}isEqual(t){return this.timestamp.isEqual(t.timestamp)}toMicroseconds(){return 1e6*this.timestamp.seconds+this.timestamp.nanoseconds/1e3}toString(){return"SnapshotVersion("+this.timestamp.toString()+")"}toTimestamp(){return this.timestamp}};var jn=-1,js=class{constructor(t,e,r,i){this.indexId=t,this.collectionGroup=e,this.fields=r,this.indexState=i}};js.UNKNOWN_ID=-1;function fp(n,t){let e=n.toTimestamp().seconds,r=n.toTimestamp().nanoseconds+1,i=U.fromTimestamp(r===1e9?new bt(e+1,0):new bt(e,r));return new Ie(i,M.empty(),t)}function pp(n){return new Ie(n.readTime,n.key,jn)}var Ie=class n{constructor(t,e,r){this.readTime=t,this.documentKey=e,this.largestBatchId=r}static min(){return new n(U.min(),M.empty(),jn)}static max(){return new n(U.max(),M.empty(),jn)}};function mp(n,t){let e=n.readTime.compareTo(t.readTime);return e!==0?e:(e=M.comparator(n.documentKey,t.documentKey),e!==0?e:$(n.largestBatchId,t.largestBatchId))}var gp="The current tab is not in the required state to perform this operation. It might be necessary to refresh the browser tab.",zs=class{constructor(){this.onCommittedListeners=[]}addOnCommittedListener(t){this.onCommittedListeners.push(t)}raiseOnCommittedEvent(){this.onCommittedListeners.forEach(t=>t())}};async function vi(n){if(n.code!==V.FAILED_PRECONDITION||n.message!==gp)throw n;D("LocalStore","Unexpectedly lost primary lease")}var P=class n{constructor(t){this.nextCallback=null,this.catchCallback=null,this.result=void 0,this.error=void 0,this.isDone=!1,this.callbackAttached=!1,t(e=>{this.isDone=!0,this.result=e,this.nextCallback&&this.nextCallback(e)},e=>{this.isDone=!0,this.error=e,this.catchCallback&&this.catchCallback(e)})}catch(t){return this.next(void 0,t)}next(t,e){return this.callbackAttached&&B(59440),this.callbackAttached=!0,this.isDone?this.error?this.wrapFailure(e,this.error):this.wrapSuccess(t,this.result):new n((r,i)=>{this.nextCallback=o=>{this.wrapSuccess(t,o).next(r,i)},this.catchCallback=o=>{this.wrapFailure(e,o).next(r,i)}})}toPromise(){return new Promise((t,e)=>{this.next(t,e)})}wrapUserFunction(t){try{let e=t();return e instanceof n?e:n.resolve(e)}catch(e){return n.reject(e)}}wrapSuccess(t,e){return t?this.wrapUserFunction(()=>t(e)):n.resolve(e)}wrapFailure(t,e){return t?this.wrapUserFunction(()=>t(e)):n.reject(e)}static resolve(t){return new n((e,r)=>{e(t)})}static reject(t){return new n((e,r)=>{r(t)})}static waitFor(t){return new n((e,r)=>{let i=0,o=0,a=!1;t.forEach(l=>{++i,l.next(()=>{++o,a&&o===i&&e()},h=>r(h))}),a=!0,o===i&&e()})}static or(t){let e=n.resolve(!1);for(let r of t)e=e.next(i=>i?n.resolve(i):r());return e}static forEach(t,e){let r=[];return t.forEach((i,o)=>{r.push(e.call(this,i,o))}),this.waitFor(r)}static mapArray(t,e){return new n((r,i)=>{let o=t.length,a=new Array(o),l=0;for(let h=0;h<o;h++){let f=h;e(t[f]).next(y=>{a[f]=y,++l,l===o&&r(a)},y=>i(y))}})}static doWhile(t,e){return new n((r,i)=>{let o=()=>{t()===!0?e().next(()=>{o()},i):r()};o()})}};function yp(n){let t=n.match(/Android ([\d.]+)/i),e=t?t[1].split(".").slice(0,2).join("."):"-1";return Number(e)}function on(n){return n.name==="IndexedDbTransactionError"}var Ge=class{constructor(t,e){this.previousValue=t,e&&(e.sequenceNumberHandler=r=>this._e(r),this.ae=r=>e.writeSequenceNumber(r))}_e(t){return this.previousValue=Math.max(t,this.previousValue),this.previousValue}next(){let t=++this.previousValue;return this.ae&&this.ae(t),t}};Ge.ue=-1;var _p=-1;function wi(n){return n==null}function Hr(n){return n===0&&1/n==-1/0}var yl="";function vp(n){let t="";for(let e=0;e<n.length;e++)t.length>0&&(t=Ru(t)),t=wp(n.get(e),t);return Ru(t)}function wp(n,t){let e=t,r=n.length;for(let i=0;i<r;i++){let o=n.charAt(i);switch(o){case"\0":e+="";break;case yl:e+="";break;default:e+=o}}return e}function Ru(n){return n+yl+""}var bp="remoteDocuments",_l="owner";var vl="mutationQueues";var wl="mutations";var bl="documentMutations",Ep="remoteDocumentsV14";var El="remoteDocumentGlobal";var Il="targets";var Tl="targetDocuments";var Al="targetGlobal",Sl="collectionParents";var xl="clientMetadata";var kl="bundles";var Pl="namedQueries";var Ip="indexConfiguration";var Tp="indexState";var Ap="indexEntries";var Rl="documentOverlays";var Sp="globals";var xp=[vl,wl,bl,bp,Il,_l,Al,Tl,xl,El,Sl,kl,Pl],iy=[...xp,Rl],kp=[vl,wl,bl,Ep,Il,_l,Al,Tl,xl,El,Sl,kl,Pl,Rl],Pp=kp,Rp=[...Pp,Ip,Tp,Ap];var sy=[...Rp,Sp];function Cu(n){let t=0;for(let e in n)Object.prototype.hasOwnProperty.call(n,e)&&t++;return t}function or(n,t){for(let e in n)Object.prototype.hasOwnProperty.call(n,e)&&t(e,n[e])}function Cp(n){for(let t in n)if(Object.prototype.hasOwnProperty.call(n,t))return!1;return!0}var nt=class n{constructor(t,e){this.comparator=t,this.root=e||Nt.EMPTY}insert(t,e){return new n(this.comparator,this.root.insert(t,e,this.comparator).copy(null,null,Nt.BLACK,null,null))}remove(t){return new n(this.comparator,this.root.remove(t,this.comparator).copy(null,null,Nt.BLACK,null,null))}get(t){let e=this.root;for(;!e.isEmpty();){let r=this.comparator(t,e.key);if(r===0)return e.value;r<0?e=e.left:r>0&&(e=e.right)}return null}indexOf(t){let e=0,r=this.root;for(;!r.isEmpty();){let i=this.comparator(t,r.key);if(i===0)return e+r.left.size;i<0?r=r.left:(e+=r.left.size+1,r=r.right)}return-1}isEmpty(){return this.root.isEmpty()}get size(){return this.root.size}minKey(){return this.root.minKey()}maxKey(){return this.root.maxKey()}inorderTraversal(t){return this.root.inorderTraversal(t)}forEach(t){this.inorderTraversal((e,r)=>(t(e,r),!1))}toString(){let t=[];return this.inorderTraversal((e,r)=>(t.push("".concat(e,":").concat(r)),!1)),"{".concat(t.join(", "),"}")}reverseTraversal(t){return this.root.reverseTraversal(t)}getIterator(){return new Le(this.root,null,this.comparator,!1)}getIteratorFrom(t){return new Le(this.root,t,this.comparator,!1)}getReverseIterator(){return new Le(this.root,null,this.comparator,!0)}getReverseIteratorFrom(t){return new Le(this.root,t,this.comparator,!0)}},Le=class{constructor(t,e,r,i){this.isReverse=i,this.nodeStack=[];let o=1;for(;!t.isEmpty();)if(o=e?r(t.key,e):1,e&&i&&(o*=-1),o<0)t=this.isReverse?t.left:t.right;else{if(o===0){this.nodeStack.push(t);break}this.nodeStack.push(t),t=this.isReverse?t.right:t.left}}getNext(){let t=this.nodeStack.pop(),e={key:t.key,value:t.value};if(this.isReverse)for(t=t.left;!t.isEmpty();)this.nodeStack.push(t),t=t.right;else for(t=t.right;!t.isEmpty();)this.nodeStack.push(t),t=t.left;return e}hasNext(){return this.nodeStack.length>0}peek(){if(this.nodeStack.length===0)return null;let t=this.nodeStack[this.nodeStack.length-1];return{key:t.key,value:t.value}}},Nt=class n{constructor(t,e,r,i,o){this.key=t,this.value=e,this.color=r!=null?r:n.RED,this.left=i!=null?i:n.EMPTY,this.right=o!=null?o:n.EMPTY,this.size=this.left.size+1+this.right.size}copy(t,e,r,i,o){return new n(t!=null?t:this.key,e!=null?e:this.value,r!=null?r:this.color,i!=null?i:this.left,o!=null?o:this.right)}isEmpty(){return!1}inorderTraversal(t){return this.left.inorderTraversal(t)||t(this.key,this.value)||this.right.inorderTraversal(t)}reverseTraversal(t){return this.right.reverseTraversal(t)||t(this.key,this.value)||this.left.reverseTraversal(t)}min(){return this.left.isEmpty()?this:this.left.min()}minKey(){return this.min().key}maxKey(){return this.right.isEmpty()?this.key:this.right.maxKey()}insert(t,e,r){let i=this,o=r(t,i.key);return i=o<0?i.copy(null,null,null,i.left.insert(t,e,r),null):o===0?i.copy(null,e,null,null,null):i.copy(null,null,null,null,i.right.insert(t,e,r)),i.fixUp()}removeMin(){if(this.left.isEmpty())return n.EMPTY;let t=this;return t.left.isRed()||t.left.left.isRed()||(t=t.moveRedLeft()),t=t.copy(null,null,null,t.left.removeMin(),null),t.fixUp()}remove(t,e){let r,i=this;if(e(t,i.key)<0)i.left.isEmpty()||i.left.isRed()||i.left.left.isRed()||(i=i.moveRedLeft()),i=i.copy(null,null,null,i.left.remove(t,e),null);else{if(i.left.isRed()&&(i=i.rotateRight()),i.right.isEmpty()||i.right.isRed()||i.right.left.isRed()||(i=i.moveRedRight()),e(t,i.key)===0){if(i.right.isEmpty())return n.EMPTY;r=i.right.min(),i=i.copy(r.key,r.value,null,null,i.right.removeMin())}i=i.copy(null,null,null,null,i.right.remove(t,e))}return i.fixUp()}isRed(){return this.color}fixUp(){let t=this;return t.right.isRed()&&!t.left.isRed()&&(t=t.rotateLeft()),t.left.isRed()&&t.left.left.isRed()&&(t=t.rotateRight()),t.left.isRed()&&t.right.isRed()&&(t=t.colorFlip()),t}moveRedLeft(){let t=this.colorFlip();return t.right.left.isRed()&&(t=t.copy(null,null,null,null,t.right.rotateRight()),t=t.rotateLeft(),t=t.colorFlip()),t}moveRedRight(){let t=this.colorFlip();return t.left.left.isRed()&&(t=t.rotateRight(),t=t.colorFlip()),t}rotateLeft(){let t=this.copy(null,null,n.RED,null,this.right.left);return this.right.copy(null,null,this.color,t,null)}rotateRight(){let t=this.copy(null,null,n.RED,this.left.right,null);return this.left.copy(null,null,this.color,null,t)}colorFlip(){let t=this.left.copy(null,null,!this.left.color,null,null),e=this.right.copy(null,null,!this.right.color,null,null);return this.copy(null,null,!this.color,t,e)}checkMaxDepth(){let t=this.check();return Math.pow(2,t)<=this.size+1}check(){if(this.isRed()&&this.left.isRed())throw B(43730,{key:this.key,value:this.value});if(this.right.isRed())throw B(14113,{key:this.key,value:this.value});let t=this.left.check();if(t!==this.right.check())throw B(27949);return t+(this.isRed()?0:1)}};Nt.EMPTY=null,Nt.RED=!0,Nt.BLACK=!1;Nt.EMPTY=new class{constructor(){this.size=0}get key(){throw B(57766)}get value(){throw B(16141)}get color(){throw B(16727)}get left(){throw B(29726)}get right(){throw B(36894)}copy(t,e,r,i,o){return this}insert(t,e,r){return new Nt(t,e)}remove(t,e){return this}isEmpty(){return!0}inorderTraversal(t){return!1}reverseTraversal(t){return!1}minKey(){return null}maxKey(){return null}isRed(){return!1}checkMaxDepth(){return!0}check(){return 0}};var ut=class n{constructor(t){this.comparator=t,this.data=new nt(this.comparator)}has(t){return this.data.get(t)!==null}first(){return this.data.minKey()}last(){return this.data.maxKey()}get size(){return this.data.size}indexOf(t){return this.data.indexOf(t)}forEach(t){this.data.inorderTraversal((e,r)=>(t(e),!1))}forEachInRange(t,e){let r=this.data.getIteratorFrom(t[0]);for(;r.hasNext();){let i=r.getNext();if(this.comparator(i.key,t[1])>=0)return;e(i.key)}}forEachWhile(t,e){let r;for(r=e!==void 0?this.data.getIteratorFrom(e):this.data.getIterator();r.hasNext();)if(!t(r.getNext().key))return}firstAfterOrEqual(t){let e=this.data.getIteratorFrom(t);return e.hasNext()?e.getNext().key:null}getIterator(){return new Wr(this.data.getIterator())}getIteratorFrom(t){return new Wr(this.data.getIteratorFrom(t))}add(t){return this.copy(this.data.remove(t).insert(t,!0))}delete(t){return this.has(t)?this.copy(this.data.remove(t)):this}isEmpty(){return this.data.isEmpty()}unionWith(t){let e=this;return e.size<t.size&&(e=t,t=this),t.forEach(r=>{e=e.add(r)}),e}isEqual(t){if(!(t instanceof n)||this.size!==t.size)return!1;let e=this.data.getIterator(),r=t.data.getIterator();for(;e.hasNext();){let i=e.getNext().key,o=r.getNext().key;if(this.comparator(i,o)!==0)return!1}return!0}toArray(){let t=[];return this.forEach(e=>{t.push(e)}),t}toString(){let t=[];return this.forEach(e=>t.push(e)),"SortedSet("+t.toString()+")"}copy(t){let e=new n(this.comparator);return e.data=t,e}},Wr=class{constructor(t){this.iter=t}getNext(){return this.iter.getNext().key}hasNext(){return this.iter.hasNext()}};var ye=class n{constructor(t){this.fields=t,t.sort(Rt.comparator)}static empty(){return new n([])}unionWith(t){let e=new ut(Rt.comparator);for(let r of this.fields)e=e.add(r);for(let r of t)e=e.add(r);return new n(e.toArray())}covers(t){for(let e of this.fields)if(e.isPrefixOf(t))return!0;return!1}isEqual(t){return ze(this.fields,t.fields,(e,r)=>e.isEqual(r))}};var Qr=class extends Error{constructor(){super(...arguments),this.name="Base64DecodeError"}};var _t=class n{constructor(t){this.binaryString=t}static fromBase64String(t){let e=function(i){try{return atob(i)}catch(o){throw typeof DOMException!="undefined"&&o instanceof DOMException?new Qr("Invalid base64 string: "+o):o}}(t);return new n(e)}static fromUint8Array(t){let e=function(i){let o="";for(let a=0;a<i.length;++a)o+=String.fromCharCode(i[a]);return o}(t);return new n(e)}[Symbol.iterator](){let t=0;return{next:()=>t<this.binaryString.length?{value:this.binaryString.charCodeAt(t++),done:!1}:{value:void 0,done:!0}}}toBase64(){return function(e){return btoa(e)}(this.binaryString)}toUint8Array(){return function(e){let r=new Uint8Array(e.length);for(let i=0;i<e.length;i++)r[i]=e.charCodeAt(i);return r}(this.binaryString)}approximateByteSize(){return 2*this.binaryString.length}compareTo(t){return $(this.binaryString,t.binaryString)}isEqual(t){return this.binaryString===t.binaryString}};_t.EMPTY_BYTE_STRING=new _t("");var Vp=new RegExp(/^\d{4}-\d\d-\d\dT\d\d:\d\d:\d\d(?:\.(\d+))?Z$/);function Wt(n){if(Z(!!n,39018),typeof n=="string"){let t=0,e=Vp.exec(n);if(Z(!!e,46558,{timestamp:n}),e[1]){let i=e[1];i=(i+"000000000").substr(0,9),t=Number(i)}let r=new Date(n);return{seconds:Math.floor(r.getTime()/1e3),nanos:t}}return{seconds:Y(n.seconds),nanos:Y(n.nanos)}}function Y(n){return typeof n=="number"?n:typeof n=="string"?Number(n):0}function Qt(n){return typeof n=="string"?_t.fromBase64String(n):_t.fromUint8Array(n)}var Cl="server_timestamp",Vl="__type__",Dl="__previous_value__",Nl="__local_write_time__";function da(n){var t,e;return((e=(((t=n==null?void 0:n.mapValue)===null||t===void 0?void 0:t.fields)||{})[Vl])===null||e===void 0?void 0:e.stringValue)===Cl}function bi(n){let t=n.mapValue.fields[Dl];return da(t)?bi(t):t}function zn(n){let t=Wt(n.mapValue.fields[Nl].timestampValue);return new bt(t.seconds,t.nanos)}var Gs=class{constructor(t,e,r,i,o,a,l,h,f,y){this.databaseId=t,this.appId=e,this.persistenceKey=r,this.host=i,this.ssl=o,this.forceLongPolling=a,this.autoDetectLongPolling=l,this.longPollingOptions=h,this.useFetchStreams=f,this.isUsingEmulator=y}},Jr="(default)",Xr=class n{constructor(t,e){this.projectId=t,this.database=e||Jr}static empty(){return new n("","")}get isDefaultDatabase(){return this.database===Jr}isEqual(t){return t instanceof n&&t.projectId===this.projectId&&t.database===this.database}};var Ol="__type__",Ll="__max__",Mr={mapValue:{fields:{__type__:{stringValue:Ll}}}},Fl="__vector__",Gn="value";function ce(n){return"nullValue"in n?0:"booleanValue"in n?1:"integerValue"in n||"doubleValue"in n?2:"timestampValue"in n?3:"stringValue"in n?5:"bytesValue"in n?6:"referenceValue"in n?7:"geoPointValue"in n?8:"arrayValue"in n?9:"mapValue"in n?da(n)?4:Bl(n)?9007199254740991:Ml(n)?10:11:B(28295,{value:n})}function Lt(n,t){if(n===t)return!0;let e=ce(n);if(e!==ce(t))return!1;switch(e){case 0:case 9007199254740991:return!0;case 1:return n.booleanValue===t.booleanValue;case 4:return zn(n).isEqual(zn(t));case 3:return function(i,o){if(typeof i.timestampValue=="string"&&typeof o.timestampValue=="string"&&i.timestampValue.length===o.timestampValue.length)return i.timestampValue===o.timestampValue;let a=Wt(i.timestampValue),l=Wt(o.timestampValue);return a.seconds===l.seconds&&a.nanos===l.nanos}(n,t);case 5:return n.stringValue===t.stringValue;case 6:return function(i,o){return Qt(i.bytesValue).isEqual(Qt(o.bytesValue))}(n,t);case 7:return n.referenceValue===t.referenceValue;case 8:return function(i,o){return Y(i.geoPointValue.latitude)===Y(o.geoPointValue.latitude)&&Y(i.geoPointValue.longitude)===Y(o.geoPointValue.longitude)}(n,t);case 2:return function(i,o){if("integerValue"in i&&"integerValue"in o)return Y(i.integerValue)===Y(o.integerValue);if("doubleValue"in i&&"doubleValue"in o){let a=Y(i.doubleValue),l=Y(o.doubleValue);return a===l?Hr(a)===Hr(l):isNaN(a)&&isNaN(l)}return!1}(n,t);case 9:return ze(n.arrayValue.values||[],t.arrayValue.values||[],Lt);case 10:case 11:return function(i,o){let a=i.mapValue.fields||{},l=o.mapValue.fields||{};if(Cu(a)!==Cu(l))return!1;for(let h in a)if(a.hasOwnProperty(h)&&(l[h]===void 0||!Lt(a[h],l[h])))return!1;return!0}(n,t);default:return B(52216,{left:n})}}function Kn(n,t){return(n.values||[]).find(e=>Lt(e,t))!==void 0}function Ke(n,t){if(n===t)return 0;let e=ce(n),r=ce(t);if(e!==r)return $(e,r);switch(e){case 0:case 9007199254740991:return 0;case 1:return $(n.booleanValue,t.booleanValue);case 2:return function(o,a){let l=Y(o.integerValue||o.doubleValue),h=Y(a.integerValue||a.doubleValue);return l<h?-1:l>h?1:l===h?0:isNaN(l)?isNaN(h)?0:-1:1}(n,t);case 3:return Vu(n.timestampValue,t.timestampValue);case 4:return Vu(zn(n),zn(t));case 5:return qs(n.stringValue,t.stringValue);case 6:return function(o,a){let l=Qt(o),h=Qt(a);return l.compareTo(h)}(n.bytesValue,t.bytesValue);case 7:return function(o,a){let l=o.split("/"),h=a.split("/");for(let f=0;f<l.length&&f<h.length;f++){let y=$(l[f],h[f]);if(y!==0)return y}return $(l.length,h.length)}(n.referenceValue,t.referenceValue);case 8:return function(o,a){let l=$(Y(o.latitude),Y(a.latitude));return l!==0?l:$(Y(o.longitude),Y(a.longitude))}(n.geoPointValue,t.geoPointValue);case 9:return Du(n.arrayValue,t.arrayValue);case 10:return function(o,a){var l,h,f,y;let v=o.fields||{},b=a.fields||{},k=(l=v[Gn])===null||l===void 0?void 0:l.arrayValue,S=(h=b[Gn])===null||h===void 0?void 0:h.arrayValue,R=$(((f=k==null?void 0:k.values)===null||f===void 0?void 0:f.length)||0,((y=S==null?void 0:S.values)===null||y===void 0?void 0:y.length)||0);return R!==0?R:Du(k,S)}(n.mapValue,t.mapValue);case 11:return function(o,a){if(o===Mr.mapValue&&a===Mr.mapValue)return 0;if(o===Mr.mapValue)return 1;if(a===Mr.mapValue)return-1;let l=o.fields||{},h=Object.keys(l),f=a.fields||{},y=Object.keys(f);h.sort(),y.sort();for(let v=0;v<h.length&&v<y.length;++v){let b=qs(h[v],y[v]);if(b!==0)return b;let k=Ke(l[h[v]],f[y[v]]);if(k!==0)return k}return $(h.length,y.length)}(n.mapValue,t.mapValue);default:throw B(23264,{le:e})}}function Vu(n,t){if(typeof n=="string"&&typeof t=="string"&&n.length===t.length)return $(n,t);let e=Wt(n),r=Wt(t),i=$(e.seconds,r.seconds);return i!==0?i:$(e.nanos,r.nanos)}function Du(n,t){let e=n.values||[],r=t.values||[];for(let i=0;i<e.length&&i<r.length;++i){let o=Ke(e[i],r[i]);if(o)return o}return $(e.length,r.length)}function He(n){return Ks(n)}function Ks(n){return"nullValue"in n?"null":"booleanValue"in n?""+n.booleanValue:"integerValue"in n?""+n.integerValue:"doubleValue"in n?""+n.doubleValue:"timestampValue"in n?function(e){let r=Wt(e);return"time(".concat(r.seconds,",").concat(r.nanos,")")}(n.timestampValue):"stringValue"in n?n.stringValue:"bytesValue"in n?function(e){return Qt(e).toBase64()}(n.bytesValue):"referenceValue"in n?function(e){return M.fromName(e).toString()}(n.referenceValue):"geoPointValue"in n?function(e){return"geo(".concat(e.latitude,",").concat(e.longitude,")")}(n.geoPointValue):"arrayValue"in n?function(e){let r="[",i=!0;for(let o of e.values||[])i?i=!1:r+=",",r+=Ks(o);return r+"]"}(n.arrayValue):"mapValue"in n?function(e){let r=Object.keys(e.fields||{}).sort(),i="{",o=!0;for(let a of r)o?o=!1:i+=",",i+="".concat(a,":").concat(Ks(e.fields[a]));return i+"}"}(n.mapValue):B(61005,{value:n})}function qr(n){switch(ce(n)){case 0:case 1:return 4;case 2:return 8;case 3:case 8:return 16;case 4:let t=bi(n);return t?16+qr(t):16;case 5:return 2*n.stringValue.length;case 6:return Qt(n.bytesValue).approximateByteSize();case 7:return n.referenceValue.length;case 9:return function(r){return(r.values||[]).reduce((i,o)=>i+qr(o),0)}(n.arrayValue);case 10:case 11:return function(r){let i=0;return or(r.fields,(o,a)=>{i+=o.length+qr(a)}),i}(n.mapValue);default:throw B(13486,{value:n})}}function Hs(n){return!!n&&"integerValue"in n}function fa(n){return!!n&&"arrayValue"in n}function Nu(n){return!!n&&"nullValue"in n}function Ou(n){return!!n&&"doubleValue"in n&&isNaN(Number(n.doubleValue))}function Cs(n){return!!n&&"mapValue"in n}function Ml(n){var t,e;return((e=(((t=n==null?void 0:n.mapValue)===null||t===void 0?void 0:t.fields)||{})[Ol])===null||e===void 0?void 0:e.stringValue)===Fl}function Fn(n){if(n.geoPointValue)return{geoPointValue:Object.assign({},n.geoPointValue)};if(n.timestampValue&&typeof n.timestampValue=="object")return{timestampValue:Object.assign({},n.timestampValue)};if(n.mapValue){let t={mapValue:{fields:{}}};return or(n.mapValue.fields,(e,r)=>t.mapValue.fields[e]=Fn(r)),t}if(n.arrayValue){let t={arrayValue:{values:[]}};for(let e=0;e<(n.arrayValue.values||[]).length;++e)t.arrayValue.values[e]=Fn(n.arrayValue.values[e]);return t}return Object.assign({},n)}function Bl(n){return(((n.mapValue||{}).fields||{}).__type__||{}).stringValue===Ll}var ay={mapValue:{fields:{[Ol]:{stringValue:Fl},[Gn]:{arrayValue:{}}}}};var Kt=class n{constructor(t){this.value=t}static empty(){return new n({mapValue:{}})}field(t){if(t.isEmpty())return this.value;{let e=this.value;for(let r=0;r<t.length-1;++r)if(e=(e.mapValue.fields||{})[t.get(r)],!Cs(e))return null;return e=(e.mapValue.fields||{})[t.lastSegment()],e||null}}set(t,e){this.getFieldsMap(t.popLast())[t.lastSegment()]=Fn(e)}setAll(t){let e=Rt.emptyPath(),r={},i=[];t.forEach((a,l)=>{if(!e.isImmediateParentOf(l)){let h=this.getFieldsMap(e);this.applyChanges(h,r,i),r={},i=[],e=l.popLast()}a?r[l.lastSegment()]=Fn(a):i.push(l.lastSegment())});let o=this.getFieldsMap(e);this.applyChanges(o,r,i)}delete(t){let e=this.field(t.popLast());Cs(e)&&e.mapValue.fields&&delete e.mapValue.fields[t.lastSegment()]}isEqual(t){return Lt(this.value,t.value)}getFieldsMap(t){let e=this.value;e.mapValue.fields||(e.mapValue={fields:{}});for(let r=0;r<t.length;++r){let i=e.mapValue.fields[t.get(r)];Cs(i)&&i.mapValue.fields||(i={mapValue:{fields:{}}},e.mapValue.fields[t.get(r)]=i),e=i}return e.mapValue.fields}applyChanges(t,e,r){or(e,(i,o)=>t[i]=o);for(let i of r)delete t[i]}clone(){return new n(Fn(this.value))}};var Ct=class n{constructor(t,e,r,i,o,a,l){this.key=t,this.documentType=e,this.version=r,this.readTime=i,this.createTime=o,this.data=a,this.documentState=l}static newInvalidDocument(t){return new n(t,0,U.min(),U.min(),U.min(),Kt.empty(),0)}static newFoundDocument(t,e,r,i){return new n(t,1,e,U.min(),r,i,0)}static newNoDocument(t,e){return new n(t,2,e,U.min(),U.min(),Kt.empty(),0)}static newUnknownDocument(t,e){return new n(t,3,e,U.min(),U.min(),Kt.empty(),2)}convertToFoundDocument(t,e){return!this.createTime.isEqual(U.min())||this.documentType!==2&&this.documentType!==0||(this.createTime=t),this.version=t,this.documentType=1,this.data=e,this.documentState=0,this}convertToNoDocument(t){return this.version=t,this.documentType=2,this.data=Kt.empty(),this.documentState=0,this}convertToUnknownDocument(t){return this.version=t,this.documentType=3,this.data=Kt.empty(),this.documentState=2,this}setHasCommittedMutations(){return this.documentState=2,this}setHasLocalMutations(){return this.documentState=1,this.version=U.min(),this}setReadTime(t){return this.readTime=t,this}get hasLocalMutations(){return this.documentState===1}get hasCommittedMutations(){return this.documentState===2}get hasPendingWrites(){return this.hasLocalMutations||this.hasCommittedMutations}isValidDocument(){return this.documentType!==0}isFoundDocument(){return this.documentType===1}isNoDocument(){return this.documentType===2}isUnknownDocument(){return this.documentType===3}isEqual(t){return t instanceof n&&this.key.isEqual(t.key)&&this.version.isEqual(t.version)&&this.documentType===t.documentType&&this.documentState===t.documentState&&this.data.isEqual(t.data)}mutableCopy(){return new n(this.key,this.documentType,this.version,this.readTime,this.createTime,this.data.clone(),this.documentState)}toString(){return"Document(".concat(this.key,", ").concat(this.version,", ").concat(JSON.stringify(this.data.value),", {createTime: ").concat(this.createTime,"}), {documentType: ").concat(this.documentType,"}), {documentState: ").concat(this.documentState,"})")}};var We=class{constructor(t,e){this.position=t,this.inclusive=e}};function Lu(n,t,e){let r=0;for(let i=0;i<n.position.length;i++){let o=t[i],a=n.position[i];if(o.field.isKeyField()?r=M.comparator(M.fromName(a.referenceValue),e.key):r=Ke(a,e.data.field(o.field)),o.dir==="desc"&&(r*=-1),r!==0)break}return r}function Fu(n,t){if(n===null)return t===null;if(t===null||n.inclusive!==t.inclusive||n.position.length!==t.position.length)return!1;for(let e=0;e<n.position.length;e++)if(!Lt(n.position[e],t.position[e]))return!1;return!0}var Qe=class{constructor(t,e="asc"){this.field=t,this.dir=e}};function Dp(n,t){return n.dir===t.dir&&n.field.isEqual(t.field)}var Yr=class{},ot=class n extends Yr{constructor(t,e,r){super(),this.field=t,this.op=e,this.value=r}static create(t,e,r){return t.isKeyField()?e==="in"||e==="not-in"?this.createKeyFieldInFilter(t,e,r):new Qs(t,e,r):e==="array-contains"?new Ys(t,r):e==="in"?new Zs(t,r):e==="not-in"?new to(t,r):e==="array-contains-any"?new eo(t,r):new n(t,e,r)}static createKeyFieldInFilter(t,e,r){return e==="in"?new Js(t,r):new Xs(t,r)}matches(t){let e=t.data.field(this.field);return this.op==="!="?e!==null&&e.nullValue===void 0&&this.matchesComparison(Ke(e,this.value)):e!==null&&ce(this.value)===ce(e)&&this.matchesComparison(Ke(e,this.value))}matchesComparison(t){switch(this.op){case"<":return t<0;case"<=":return t<=0;case"==":return t===0;case"!=":return t!==0;case">":return t>0;case">=":return t>=0;default:return B(47266,{operator:this.op})}}isInequality(){return["<","<=",">",">=","!=","not-in"].indexOf(this.op)>=0}getFlattenedFilters(){return[this]}getFilters(){return[this]}},Ft=class n extends Yr{constructor(t,e){super(),this.filters=t,this.op=e,this.he=null}static create(t,e){return new n(t,e)}matches(t){return Ul(this)?this.filters.find(e=>!e.matches(t))===void 0:this.filters.find(e=>e.matches(t))!==void 0}getFlattenedFilters(){return this.he!==null||(this.he=this.filters.reduce((t,e)=>t.concat(e.getFlattenedFilters()),[])),this.he}getFilters(){return Object.assign([],this.filters)}};function Ul(n){return n.op==="and"}function $l(n){return Np(n)&&Ul(n)}function Np(n){for(let t of n.filters)if(t instanceof Ft)return!1;return!0}function Ws(n){if(n instanceof ot)return n.field.canonicalString()+n.op.toString()+He(n.value);if($l(n))return n.filters.map(t=>Ws(t)).join(",");{let t=n.filters.map(e=>Ws(e)).join(",");return"".concat(n.op,"(").concat(t,")")}}function ql(n,t){return n instanceof ot?function(r,i){return i instanceof ot&&r.op===i.op&&r.field.isEqual(i.field)&&Lt(r.value,i.value)}(n,t):n instanceof Ft?function(r,i){return i instanceof Ft&&r.op===i.op&&r.filters.length===i.filters.length?r.filters.reduce((o,a,l)=>o&&ql(a,i.filters[l]),!0):!1}(n,t):void B(19439)}function jl(n){return n instanceof ot?function(e){return"".concat(e.field.canonicalString()," ").concat(e.op," ").concat(He(e.value))}(n):n instanceof Ft?function(e){return e.op.toString()+" {"+e.getFilters().map(jl).join(" ,")+"}"}(n):"Filter"}var Qs=class extends ot{constructor(t,e,r){super(t,e,r),this.key=M.fromName(r.referenceValue)}matches(t){let e=M.comparator(t.key,this.key);return this.matchesComparison(e)}},Js=class extends ot{constructor(t,e){super(t,"in",e),this.keys=zl("in",e)}matches(t){return this.keys.some(e=>e.isEqual(t.key))}},Xs=class extends ot{constructor(t,e){super(t,"not-in",e),this.keys=zl("not-in",e)}matches(t){return!this.keys.some(e=>e.isEqual(t.key))}};function zl(n,t){var e;return(((e=t.arrayValue)===null||e===void 0?void 0:e.values)||[]).map(r=>M.fromName(r.referenceValue))}var Ys=class extends ot{constructor(t,e){super(t,"array-contains",e)}matches(t){let e=t.data.field(this.field);return fa(e)&&Kn(e.arrayValue,this.value)}},Zs=class extends ot{constructor(t,e){super(t,"in",e)}matches(t){let e=t.data.field(this.field);return e!==null&&Kn(this.value.arrayValue,e)}},to=class extends ot{constructor(t,e){super(t,"not-in",e)}matches(t){if(Kn(this.value.arrayValue,{nullValue:"NULL_VALUE"}))return!1;let e=t.data.field(this.field);return e!==null&&e.nullValue===void 0&&!Kn(this.value.arrayValue,e)}},eo=class extends ot{constructor(t,e){super(t,"array-contains-any",e)}matches(t){let e=t.data.field(this.field);return!(!fa(e)||!e.arrayValue.values)&&e.arrayValue.values.some(r=>Kn(this.value.arrayValue,r))}};var no=class{constructor(t,e=null,r=[],i=[],o=null,a=null,l=null){this.path=t,this.collectionGroup=e,this.orderBy=r,this.filters=i,this.limit=o,this.startAt=a,this.endAt=l,this.Pe=null}};function Mu(n,t=null,e=[],r=[],i=null,o=null,a=null){return new no(n,t,e,r,i,o,a)}function pa(n){let t=z(n);if(t.Pe===null){let e=t.path.canonicalString();t.collectionGroup!==null&&(e+="|cg:"+t.collectionGroup),e+="|f:",e+=t.filters.map(r=>Ws(r)).join(","),e+="|ob:",e+=t.orderBy.map(r=>function(o){return o.field.canonicalString()+o.dir}(r)).join(","),wi(t.limit)||(e+="|l:",e+=t.limit),t.startAt&&(e+="|lb:",e+=t.startAt.inclusive?"b:":"a:",e+=t.startAt.position.map(r=>He(r)).join(",")),t.endAt&&(e+="|ub:",e+=t.endAt.inclusive?"a:":"b:",e+=t.endAt.position.map(r=>He(r)).join(",")),t.Pe=e}return t.Pe}function ma(n,t){if(n.limit!==t.limit||n.orderBy.length!==t.orderBy.length)return!1;for(let e=0;e<n.orderBy.length;e++)if(!Dp(n.orderBy[e],t.orderBy[e]))return!1;if(n.filters.length!==t.filters.length)return!1;for(let e=0;e<n.filters.length;e++)if(!ql(n.filters[e],t.filters[e]))return!1;return n.collectionGroup===t.collectionGroup&&!!n.path.isEqual(t.path)&&!!Fu(n.startAt,t.startAt)&&Fu(n.endAt,t.endAt)}function ro(n){return M.isDocumentKey(n.path)&&n.collectionGroup===null&&n.filters.length===0}var Je=class{constructor(t,e=null,r=[],i=[],o=null,a="F",l=null,h=null){this.path=t,this.collectionGroup=e,this.explicitOrderBy=r,this.filters=i,this.limit=o,this.limitType=a,this.startAt=l,this.endAt=h,this.Te=null,this.Ie=null,this.de=null,this.startAt,this.endAt}};function Op(n,t,e,r,i,o,a,l){return new Je(n,t,e,r,i,o,a,l)}function ga(n){return new Je(n)}function Bu(n){return n.filters.length===0&&n.limit===null&&n.startAt==null&&n.endAt==null&&(n.explicitOrderBy.length===0||n.explicitOrderBy.length===1&&n.explicitOrderBy[0].field.isKeyField())}function Lp(n){return n.collectionGroup!==null}function Mn(n){let t=z(n);if(t.Te===null){t.Te=[];let e=new Set;for(let o of t.explicitOrderBy)t.Te.push(o),e.add(o.field.canonicalString());let r=t.explicitOrderBy.length>0?t.explicitOrderBy[t.explicitOrderBy.length-1].dir:"asc";(function(a){let l=new ut(Rt.comparator);return a.filters.forEach(h=>{h.getFlattenedFilters().forEach(f=>{f.isInequality()&&(l=l.add(f.field))})}),l})(t).forEach(o=>{e.has(o.canonicalString())||o.isKeyField()||t.Te.push(new Qe(o,r))}),e.has(Rt.keyField().canonicalString())||t.Te.push(new Qe(Rt.keyField(),r))}return t.Te}function Ot(n){let t=z(n);return t.Ie||(t.Ie=Fp(t,Mn(n))),t.Ie}function Fp(n,t){if(n.limitType==="F")return Mu(n.path,n.collectionGroup,t,n.filters,n.limit,n.startAt,n.endAt);{t=t.map(i=>{let o=i.dir==="desc"?"asc":"desc";return new Qe(i.field,o)});let e=n.endAt?new We(n.endAt.position,n.endAt.inclusive):null,r=n.startAt?new We(n.startAt.position,n.startAt.inclusive):null;return Mu(n.path,n.collectionGroup,t,n.filters,n.limit,e,r)}}function io(n,t,e){return new Je(n.path,n.collectionGroup,n.explicitOrderBy.slice(),n.filters.slice(),t,e,n.startAt,n.endAt)}function Ei(n,t){return ma(Ot(n),Ot(t))&&n.limitType===t.limitType}function Gl(n){return"".concat(pa(Ot(n)),"|lt:").concat(n.limitType)}function De(n){return"Query(target=".concat(function(e){let r=e.path.canonicalString();return e.collectionGroup!==null&&(r+=" collectionGroup="+e.collectionGroup),e.filters.length>0&&(r+=", filters: [".concat(e.filters.map(i=>jl(i)).join(", "),"]")),wi(e.limit)||(r+=", limit: "+e.limit),e.orderBy.length>0&&(r+=", orderBy: [".concat(e.orderBy.map(i=>function(a){return"".concat(a.field.canonicalString()," (").concat(a.dir,")")}(i)).join(", "),"]")),e.startAt&&(r+=", startAt: ",r+=e.startAt.inclusive?"b:":"a:",r+=e.startAt.position.map(i=>He(i)).join(",")),e.endAt&&(r+=", endAt: ",r+=e.endAt.inclusive?"a:":"b:",r+=e.endAt.position.map(i=>He(i)).join(",")),"Target(".concat(r,")")}(Ot(n)),"; limitType=").concat(n.limitType,")")}function Ii(n,t){return t.isFoundDocument()&&function(r,i){let o=i.key.path;return r.collectionGroup!==null?i.key.hasCollectionId(r.collectionGroup)&&r.path.isPrefixOf(o):M.isDocumentKey(r.path)?r.path.isEqual(o):r.path.isImmediateParentOf(o)}(n,t)&&function(r,i){for(let o of Mn(r))if(!o.field.isKeyField()&&i.data.field(o.field)===null)return!1;return!0}(n,t)&&function(r,i){for(let o of r.filters)if(!o.matches(i))return!1;return!0}(n,t)&&function(r,i){return!(r.startAt&&!function(a,l,h){let f=Lu(a,l,h);return a.inclusive?f<=0:f<0}(r.startAt,Mn(r),i)||r.endAt&&!function(a,l,h){let f=Lu(a,l,h);return a.inclusive?f>=0:f>0}(r.endAt,Mn(r),i))}(n,t)}function Mp(n){return n.collectionGroup||(n.path.length%2==1?n.path.lastSegment():n.path.get(n.path.length-2))}function Kl(n){return(t,e)=>{let r=!1;for(let i of Mn(n)){let o=Bp(i,t,e);if(o!==0)return o;r=r||i.field.isKeyField()}return 0}}function Bp(n,t,e){let r=n.field.isKeyField()?M.comparator(t.key,e.key):function(o,a,l){let h=a.data.field(o),f=l.data.field(o);return h!==null&&f!==null?Ke(h,f):B(42886)}(n.field,t,e);switch(n.dir){case"asc":return r;case"desc":return-1*r;default:return B(19790,{direction:n.dir})}}var Jt=class{constructor(t,e){this.mapKeyFn=t,this.equalsFn=e,this.inner={},this.innerSize=0}get(t){let e=this.mapKeyFn(t),r=this.inner[e];if(r!==void 0){for(let[i,o]of r)if(this.equalsFn(i,t))return o}}has(t){return this.get(t)!==void 0}set(t,e){let r=this.mapKeyFn(t),i=this.inner[r];if(i===void 0)return this.inner[r]=[[t,e]],void this.innerSize++;for(let o=0;o<i.length;o++)if(this.equalsFn(i[o][0],t))return void(i[o]=[t,e]);i.push([t,e]),this.innerSize++}delete(t){let e=this.mapKeyFn(t),r=this.inner[e];if(r===void 0)return!1;for(let i=0;i<r.length;i++)if(this.equalsFn(r[i][0],t))return r.length===1?delete this.inner[e]:r.splice(i,1),this.innerSize--,!0;return!1}forEach(t){or(this.inner,(e,r)=>{for(let[i,o]of r)t(i,o)})}isEmpty(){return Cp(this.inner)}size(){return this.innerSize}};var Up=new nt(M.comparator);function ue(){return Up}var Hl=new nt(M.comparator);function Ln(...n){let t=Hl;for(let e of n)t=t.insert(e.key,e);return t}function $p(n){let t=Hl;return n.forEach((e,r)=>t=t.insert(e,r.overlayedDocument)),t}function _e(){return Bn()}function Wl(){return Bn()}function Bn(){return new Jt(n=>n.toString(),(n,t)=>n.isEqual(t))}var cy=new nt(M.comparator),qp=new ut(M.comparator);function G(...n){let t=qp;for(let e of n)t=t.add(e);return t}var jp=new ut($);function zp(){return jp}function Gp(n,t){if(n.useProto3Json){if(isNaN(t))return{doubleValue:"NaN"};if(t===1/0)return{doubleValue:"Infinity"};if(t===-1/0)return{doubleValue:"-Infinity"}}return{doubleValue:Hr(t)?"-0":t}}function Kp(n){return{integerValue:""+n}}var Xe=class{constructor(){this._=void 0}};function Hp(n,t,e){return n instanceof Hn?function(i,o){let a={fields:{[Vl]:{stringValue:Cl},[Nl]:{timestampValue:{seconds:i.seconds,nanos:i.nanoseconds}}}};return o&&da(o)&&(o=bi(o)),o&&(a.fields[Dl]=o),{mapValue:a}}(e,t):n instanceof Ye?Ql(n,t):n instanceof Ze?Jl(n,t):function(i,o){let a=Qp(i,o),l=Uu(a)+Uu(i.Ee);return Hs(a)&&Hs(i.Ee)?Kp(l):Gp(i.serializer,l)}(n,t)}function Wp(n,t,e){return n instanceof Ye?Ql(n,t):n instanceof Ze?Jl(n,t):e}function Qp(n,t){return n instanceof Wn?function(r){return Hs(r)||function(o){return!!o&&"doubleValue"in o}(r)}(t)?t:{integerValue:0}:null}var Hn=class extends Xe{},Ye=class extends Xe{constructor(t){super(),this.elements=t}};function Ql(n,t){let e=Xl(t);for(let r of n.elements)e.some(i=>Lt(i,r))||e.push(r);return{arrayValue:{values:e}}}var Ze=class extends Xe{constructor(t){super(),this.elements=t}};function Jl(n,t){let e=Xl(t);for(let r of n.elements)e=e.filter(i=>!Lt(i,r));return{arrayValue:{values:e}}}var Wn=class extends Xe{constructor(t,e){super(),this.serializer=t,this.Ee=e}};function Uu(n){return Y(n.integerValue||n.doubleValue)}function Xl(n){return fa(n)&&n.arrayValue.values?n.arrayValue.values.slice():[]}function Jp(n,t){return n.field.isEqual(t.field)&&function(r,i){return r instanceof Ye&&i instanceof Ye||r instanceof Ze&&i instanceof Ze?ze(r.elements,i.elements,Lt):r instanceof Wn&&i instanceof Wn?Lt(r.Ee,i.Ee):r instanceof Hn&&i instanceof Hn}(n.transform,t.transform)}var Un=class n{constructor(t,e){this.updateTime=t,this.exists=e}static none(){return new n}static exists(t){return new n(void 0,t)}static updateTime(t){return new n(t)}get isNone(){return this.updateTime===void 0&&this.exists===void 0}isEqual(t){return this.exists===t.exists&&(this.updateTime?!!t.updateTime&&this.updateTime.isEqual(t.updateTime):!t.updateTime)}};function jr(n,t){return n.updateTime!==void 0?t.isFoundDocument()&&t.version.isEqual(n.updateTime):n.exists===void 0||n.exists===t.isFoundDocument()}var Qn=class{};function Yl(n,t){if(!n.hasLocalMutations||t&&t.fields.length===0)return null;if(t===null)return n.isNoDocument()?new so(n.key,Un.none()):new Jn(n.key,n.data,Un.none());{let e=n.data,r=Kt.empty(),i=new ut(Rt.comparator);for(let o of t.fields)if(!i.has(o)){let a=e.field(o);a===null&&o.length>1&&(o=o.popLast(),a=e.field(o)),a===null?r.delete(o):r.set(o,a),i=i.add(o)}return new tn(n.key,r,new ye(i.toArray()),Un.none())}}function Xp(n,t,e){n instanceof Jn?function(i,o,a){let l=i.value.clone(),h=qu(i.fieldTransforms,o,a.transformResults);l.setAll(h),o.convertToFoundDocument(a.version,l).setHasCommittedMutations()}(n,t,e):n instanceof tn?function(i,o,a){if(!jr(i.precondition,o))return void o.convertToUnknownDocument(a.version);let l=qu(i.fieldTransforms,o,a.transformResults),h=o.data;h.setAll(Zl(i)),h.setAll(l),o.convertToFoundDocument(a.version,h).setHasCommittedMutations()}(n,t,e):function(i,o,a){o.convertToNoDocument(a.version).setHasCommittedMutations()}(0,t,e)}function $n(n,t,e,r){return n instanceof Jn?function(o,a,l,h){if(!jr(o.precondition,a))return l;let f=o.value.clone(),y=ju(o.fieldTransforms,h,a);return f.setAll(y),a.convertToFoundDocument(a.version,f).setHasLocalMutations(),null}(n,t,e,r):n instanceof tn?function(o,a,l,h){if(!jr(o.precondition,a))return l;let f=ju(o.fieldTransforms,h,a),y=a.data;return y.setAll(Zl(o)),y.setAll(f),a.convertToFoundDocument(a.version,y).setHasLocalMutations(),l===null?null:l.unionWith(o.fieldMask.fields).unionWith(o.fieldTransforms.map(v=>v.field))}(n,t,e,r):function(o,a,l){return jr(o.precondition,a)?(a.convertToNoDocument(a.version).setHasLocalMutations(),null):l}(n,t,e)}function $u(n,t){return n.type===t.type&&!!n.key.isEqual(t.key)&&!!n.precondition.isEqual(t.precondition)&&!!function(r,i){return r===void 0&&i===void 0||!(!r||!i)&&ze(r,i,(o,a)=>Jp(o,a))}(n.fieldTransforms,t.fieldTransforms)&&(n.type===0?n.value.isEqual(t.value):n.type!==1||n.data.isEqual(t.data)&&n.fieldMask.isEqual(t.fieldMask))}var Jn=class extends Qn{constructor(t,e,r,i=[]){super(),this.key=t,this.value=e,this.precondition=r,this.fieldTransforms=i,this.type=0}getFieldMask(){return null}},tn=class extends Qn{constructor(t,e,r,i,o=[]){super(),this.key=t,this.data=e,this.fieldMask=r,this.precondition=i,this.fieldTransforms=o,this.type=1}getFieldMask(){return this.fieldMask}};function Zl(n){let t=new Map;return n.fieldMask.fields.forEach(e=>{if(!e.isEmpty()){let r=n.data.field(e);t.set(e,r)}}),t}function qu(n,t,e){let r=new Map;Z(n.length===e.length,32656,{Ae:e.length,Re:n.length});for(let i=0;i<e.length;i++){let o=n[i],a=o.transform,l=t.data.field(o.field);r.set(o.field,Wp(a,l,e[i]))}return r}function ju(n,t,e){let r=new Map;for(let i of n){let o=i.transform,a=e.data.field(i.field);r.set(i.field,Hp(o,a,t))}return r}var so=class extends Qn{constructor(t,e){super(),this.key=t,this.precondition=e,this.type=2,this.fieldTransforms=[]}getFieldMask(){return null}};var oo=class{constructor(t,e,r,i){this.batchId=t,this.localWriteTime=e,this.baseMutations=r,this.mutations=i}applyToRemoteDocument(t,e){let r=e.mutationResults;for(let i=0;i<this.mutations.length;i++){let o=this.mutations[i];o.key.isEqual(t.key)&&Xp(o,t,r[i])}}applyToLocalView(t,e){for(let r of this.baseMutations)r.key.isEqual(t.key)&&(e=$n(r,t,e,this.localWriteTime));for(let r of this.mutations)r.key.isEqual(t.key)&&(e=$n(r,t,e,this.localWriteTime));return e}applyToLocalDocumentSet(t,e){let r=Wl();return this.mutations.forEach(i=>{let o=t.get(i.key),a=o.overlayedDocument,l=this.applyToLocalView(a,o.mutatedFields);l=e.has(i.key)?null:l;let h=Yl(a,l);h!==null&&r.set(i.key,h),a.isValidDocument()||a.convertToNoDocument(U.min())}),r}keys(){return this.mutations.reduce((t,e)=>t.add(e.key),G())}isEqual(t){return this.batchId===t.batchId&&ze(this.mutations,t.mutations,(e,r)=>$u(e,r))&&ze(this.baseMutations,t.baseMutations,(e,r)=>$u(e,r))}};var ao=class{constructor(t,e){this.largestBatchId=t,this.mutation=e}getKey(){return this.mutation.key}isEqual(t){return t!==null&&this.mutation===t.mutation}toString(){return"Overlay{\n      largestBatchId: ".concat(this.largestBatchId,",\n      mutation: ").concat(this.mutation.toString(),"\n    }")}};var co=class{constructor(t,e){this.count=t,this.unchangedNames=e}};var rt,j;function th(n){if(n===void 0)return Ht("GRPC error has no .code"),V.UNKNOWN;switch(n){case rt.OK:return V.OK;case rt.CANCELLED:return V.CANCELLED;case rt.UNKNOWN:return V.UNKNOWN;case rt.DEADLINE_EXCEEDED:return V.DEADLINE_EXCEEDED;case rt.RESOURCE_EXHAUSTED:return V.RESOURCE_EXHAUSTED;case rt.INTERNAL:return V.INTERNAL;case rt.UNAVAILABLE:return V.UNAVAILABLE;case rt.UNAUTHENTICATED:return V.UNAUTHENTICATED;case rt.INVALID_ARGUMENT:return V.INVALID_ARGUMENT;case rt.NOT_FOUND:return V.NOT_FOUND;case rt.ALREADY_EXISTS:return V.ALREADY_EXISTS;case rt.PERMISSION_DENIED:return V.PERMISSION_DENIED;case rt.FAILED_PRECONDITION:return V.FAILED_PRECONDITION;case rt.ABORTED:return V.ABORTED;case rt.OUT_OF_RANGE:return V.OUT_OF_RANGE;case rt.UNIMPLEMENTED:return V.UNIMPLEMENTED;case rt.DATA_LOSS:return V.DATA_LOSS;default:return B(39323,{code:n})}}(j=rt||(rt={}))[j.OK=0]="OK",j[j.CANCELLED=1]="CANCELLED",j[j.UNKNOWN=2]="UNKNOWN",j[j.INVALID_ARGUMENT=3]="INVALID_ARGUMENT",j[j.DEADLINE_EXCEEDED=4]="DEADLINE_EXCEEDED",j[j.NOT_FOUND=5]="NOT_FOUND",j[j.ALREADY_EXISTS=6]="ALREADY_EXISTS",j[j.PERMISSION_DENIED=7]="PERMISSION_DENIED",j[j.UNAUTHENTICATED=16]="UNAUTHENTICATED",j[j.RESOURCE_EXHAUSTED=8]="RESOURCE_EXHAUSTED",j[j.FAILED_PRECONDITION=9]="FAILED_PRECONDITION",j[j.ABORTED=10]="ABORTED",j[j.OUT_OF_RANGE=11]="OUT_OF_RANGE",j[j.UNIMPLEMENTED=12]="UNIMPLEMENTED",j[j.INTERNAL=13]="INTERNAL",j[j.UNAVAILABLE=14]="UNAVAILABLE",j[j.DATA_LOSS=15]="DATA_LOSS";var zu=null;var Yp=new zt([4294967295,4294967295],0);function Gu(n){let t=gl().encode(n),e=new As;return e.update(t),new Uint8Array(e.digest())}function Ku(n){let t=new DataView(n.buffer),e=t.getUint32(0,!0),r=t.getUint32(4,!0),i=t.getUint32(8,!0),o=t.getUint32(12,!0);return[new zt([e,r],0),new zt([i,o],0)]}var uo=class n{constructor(t,e,r){if(this.bitmap=t,this.padding=e,this.hashCount=r,e<0||e>=8)throw new ve("Invalid padding: ".concat(e));if(r<0)throw new ve("Invalid hash count: ".concat(r));if(t.length>0&&this.hashCount===0)throw new ve("Invalid hash count: ".concat(r));if(t.length===0&&e!==0)throw new ve("Invalid padding when bitmap length is 0: ".concat(e));this.fe=8*t.length-e,this.ge=zt.fromNumber(this.fe)}pe(t,e,r){let i=t.add(e.multiply(zt.fromNumber(r)));return i.compare(Yp)===1&&(i=new zt([i.getBits(0),i.getBits(1)],0)),i.modulo(this.ge).toNumber()}ye(t){return!!(this.bitmap[Math.floor(t/8)]&1<<t%8)}mightContain(t){if(this.fe===0)return!1;let e=Gu(t),[r,i]=Ku(e);for(let o=0;o<this.hashCount;o++){let a=this.pe(r,i,o);if(!this.ye(a))return!1}return!0}static create(t,e,r){let i=t%8==0?0:8-t%8,o=new Uint8Array(Math.ceil(t/8)),a=new n(o,i,e);return r.forEach(l=>a.insert(l)),a}insert(t){if(this.fe===0)return;let e=Gu(t),[r,i]=Ku(e);for(let o=0;o<this.hashCount;o++){let a=this.pe(r,i,o);this.we(a)}}we(t){let e=Math.floor(t/8),r=t%8;this.bitmap[e]|=1<<r}},ve=class extends Error{constructor(){super(...arguments),this.name="BloomFilterError"}};var Zr=class n{constructor(t,e,r,i,o){this.snapshotVersion=t,this.targetChanges=e,this.targetMismatches=r,this.documentUpdates=i,this.resolvedLimboDocuments=o}static createSynthesizedRemoteEventForCurrentChange(t,e,r){let i=new Map;return i.set(t,Xn.createSynthesizedTargetChangeForCurrentChange(t,e,r)),new n(U.min(),i,new nt($),ue(),G())}},Xn=class n{constructor(t,e,r,i,o){this.resumeToken=t,this.current=e,this.addedDocuments=r,this.modifiedDocuments=i,this.removedDocuments=o}static createSynthesizedTargetChangeForCurrentChange(t,e,r){return new n(r,e,G(),G(),G())}};var Fe=class{constructor(t,e,r,i){this.Se=t,this.removedTargetIds=e,this.key=r,this.be=i}},ti=class{constructor(t,e){this.targetId=t,this.De=e}},ei=class{constructor(t,e,r=_t.EMPTY_BYTE_STRING,i=null){this.state=t,this.targetIds=e,this.resumeToken=r,this.cause=i}},ni=class{constructor(){this.ve=0,this.Ce=Hu(),this.Fe=_t.EMPTY_BYTE_STRING,this.Me=!1,this.xe=!0}get current(){return this.Me}get resumeToken(){return this.Fe}get Oe(){return this.ve!==0}get Ne(){return this.xe}Be(t){t.approximateByteSize()>0&&(this.xe=!0,this.Fe=t)}Le(){let t=G(),e=G(),r=G();return this.Ce.forEach((i,o)=>{switch(o){case 0:t=t.add(i);break;case 2:e=e.add(i);break;case 1:r=r.add(i);break;default:B(38017,{changeType:o})}}),new Xn(this.Fe,this.Me,t,e,r)}ke(){this.xe=!1,this.Ce=Hu()}qe(t,e){this.xe=!0,this.Ce=this.Ce.insert(t,e)}Qe(t){this.xe=!0,this.Ce=this.Ce.remove(t)}$e(){this.ve+=1}Ue(){this.ve-=1,Z(this.ve>=0,3241,{ve:this.ve})}Ke(){this.xe=!0,this.Me=!0}},lo=class{constructor(t){this.We=t,this.Ge=new Map,this.ze=ue(),this.je=Br(),this.Je=Br(),this.He=new nt($)}Ye(t){for(let e of t.Se)t.be&&t.be.isFoundDocument()?this.Ze(e,t.be):this.Xe(e,t.key,t.be);for(let e of t.removedTargetIds)this.Xe(e,t.key,t.be)}et(t){this.forEachTarget(t,e=>{let r=this.tt(e);switch(t.state){case 0:this.nt(e)&&r.Be(t.resumeToken);break;case 1:r.Ue(),r.Oe||r.ke(),r.Be(t.resumeToken);break;case 2:r.Ue(),r.Oe||this.removeTarget(e);break;case 3:this.nt(e)&&(r.Ke(),r.Be(t.resumeToken));break;case 4:this.nt(e)&&(this.rt(e),r.Be(t.resumeToken));break;default:B(56790,{state:t.state})}})}forEachTarget(t,e){t.targetIds.length>0?t.targetIds.forEach(e):this.Ge.forEach((r,i)=>{this.nt(i)&&e(i)})}it(t){let e=t.targetId,r=t.De.count,i=this.st(e);if(i){let o=i.target;if(ro(o))if(r===0){let a=new M(o.path);this.Xe(e,a,Ct.newNoDocument(a,U.min()))}else Z(r===1,20013,{expectedCount:r});else{let a=this.ot(e);if(a!==r){let l=this._t(t),h=l?this.ut(l,t,a):1;if(h!==0){this.rt(e);let f=h===2?"TargetPurposeExistenceFilterMismatchBloom":"TargetPurposeExistenceFilterMismatch";this.He=this.He.insert(e,f)}zu==null||zu.ct(function(y,v,b,k,S){var R,x,F,N,L,Q;let lt={localCacheCount:y,existenceFilterCount:v.count,databaseId:b.database,projectId:b.projectId},H=v.unchangedNames;return H&&(lt.bloomFilter={applied:S===0,hashCount:(R=H==null?void 0:H.hashCount)!==null&&R!==void 0?R:0,bitmapLength:(N=(F=(x=H==null?void 0:H.bits)===null||x===void 0?void 0:x.bitmap)===null||F===void 0?void 0:F.length)!==null&&N!==void 0?N:0,padding:(Q=(L=H==null?void 0:H.bits)===null||L===void 0?void 0:L.padding)!==null&&Q!==void 0?Q:0,mightContain:E=>{var p;return(p=k==null?void 0:k.mightContain(E))!==null&&p!==void 0&&p}}),lt}(a,t.De,this.We.lt(),l,h))}}}}_t(t){let e=t.De.unchangedNames;if(!e||!e.bits)return null;let{bits:{bitmap:r="",padding:i=0},hashCount:o=0}=e,a,l;try{a=Qt(r).toUint8Array()}catch(h){if(h instanceof Qr)return ae("Decoding the base64 bloom filter in existence filter failed ("+h.message+"); ignoring the bloom filter and falling back to full re-query."),null;throw h}try{l=new uo(a,i,o)}catch(h){return ae(h instanceof ve?"BloomFilter error: ":"Applying bloom filter failed: ",h),null}return l.fe===0?null:l}ut(t,e,r){return e.De.count===r-this.ht(t,e.targetId)?0:2}ht(t,e){let r=this.We.getRemoteKeysForTarget(e),i=0;return r.forEach(o=>{let a=this.We.lt(),l="projects/".concat(a.projectId,"/databases/").concat(a.database,"/documents/").concat(o.path.canonicalString());t.mightContain(l)||(this.Xe(e,o,null),i++)}),i}Pt(t){let e=new Map;this.Ge.forEach((o,a)=>{let l=this.st(a);if(l){if(o.current&&ro(l.target)){let h=new M(l.target.path);this.Tt(h).has(a)||this.It(a,h)||this.Xe(a,h,Ct.newNoDocument(h,t))}o.Ne&&(e.set(a,o.Le()),o.ke())}});let r=G();this.Je.forEach((o,a)=>{let l=!0;a.forEachWhile(h=>{let f=this.st(h);return!f||f.purpose==="TargetPurposeLimboResolution"||(l=!1,!1)}),l&&(r=r.add(o))}),this.ze.forEach((o,a)=>a.setReadTime(t));let i=new Zr(t,e,this.He,this.ze,r);return this.ze=ue(),this.je=Br(),this.Je=Br(),this.He=new nt($),i}Ze(t,e){if(!this.nt(t))return;let r=this.It(t,e.key)?2:0;this.tt(t).qe(e.key,r),this.ze=this.ze.insert(e.key,e),this.je=this.je.insert(e.key,this.Tt(e.key).add(t)),this.Je=this.Je.insert(e.key,this.dt(e.key).add(t))}Xe(t,e,r){if(!this.nt(t))return;let i=this.tt(t);this.It(t,e)?i.qe(e,1):i.Qe(e),this.Je=this.Je.insert(e,this.dt(e).delete(t)),this.Je=this.Je.insert(e,this.dt(e).add(t)),r&&(this.ze=this.ze.insert(e,r))}removeTarget(t){this.Ge.delete(t)}ot(t){let e=this.tt(t).Le();return this.We.getRemoteKeysForTarget(t).size+e.addedDocuments.size-e.removedDocuments.size}$e(t){this.tt(t).$e()}tt(t){let e=this.Ge.get(t);return e||(e=new ni,this.Ge.set(t,e)),e}dt(t){let e=this.Je.get(t);return e||(e=new ut($),this.Je=this.Je.insert(t,e)),e}Tt(t){let e=this.je.get(t);return e||(e=new ut($),this.je=this.je.insert(t,e)),e}nt(t){let e=this.st(t)!==null;return e||D("WatchChangeAggregator","Detected inactive target",t),e}st(t){let e=this.Ge.get(t);return e&&e.Oe?null:this.We.Et(t)}rt(t){this.Ge.set(t,new ni),this.We.getRemoteKeysForTarget(t).forEach(e=>{this.Xe(t,e,null)})}It(t,e){return this.We.getRemoteKeysForTarget(t).has(e)}};function Br(){return new nt(M.comparator)}function Hu(){return new nt(M.comparator)}var Zp={asc:"ASCENDING",desc:"DESCENDING"},tm={"<":"LESS_THAN","<=":"LESS_THAN_OR_EQUAL",">":"GREATER_THAN",">=":"GREATER_THAN_OR_EQUAL","==":"EQUAL","!=":"NOT_EQUAL","array-contains":"ARRAY_CONTAINS",in:"IN","not-in":"NOT_IN","array-contains-any":"ARRAY_CONTAINS_ANY"},em={and:"AND",or:"OR"},ho=class{constructor(t,e){this.databaseId=t,this.useProto3Json=e}};function fo(n,t){return n.useProto3Json||wi(t)?t:{value:t}}function nm(n,t){return n.useProto3Json?"".concat(new Date(1e3*t.seconds).toISOString().replace(/\.\d*/,"").replace("Z",""),".").concat(("000000000"+t.nanoseconds).slice(-9),"Z"):{seconds:""+t.seconds,nanos:t.nanoseconds}}function rm(n,t){return n.useProto3Json?t.toBase64():t.toUint8Array()}function Me(n){return Z(!!n,49232),U.fromTimestamp(function(e){let r=Wt(e);return new bt(r.seconds,r.nanos)}(n))}function im(n,t){return po(n,t).canonicalString()}function po(n,t){let e=function(i){return new et(["projects",i.projectId,"databases",i.database])}(n).child("documents");return t===void 0?e:e.child(t)}function eh(n){let t=et.fromString(n);return Z(oh(t),10190,{key:t.toString()}),t}function Vs(n,t){let e=eh(t);if(e.get(1)!==n.databaseId.projectId)throw new O(V.INVALID_ARGUMENT,"Tried to deserialize key from different project: "+e.get(1)+" vs "+n.databaseId.projectId);if(e.get(3)!==n.databaseId.database)throw new O(V.INVALID_ARGUMENT,"Tried to deserialize key from different database: "+e.get(3)+" vs "+n.databaseId.database);return new M(rh(e))}function nh(n,t){return im(n.databaseId,t)}function sm(n){let t=eh(n);return t.length===4?et.emptyPath():rh(t)}function Wu(n){return new et(["projects",n.databaseId.projectId,"databases",n.databaseId.database]).canonicalString()}function rh(n){return Z(n.length>4&&n.get(4)==="documents",29091,{key:n.toString()}),n.popFirst(5)}function om(n,t){let e;if("targetChange"in t){t.targetChange;let r=function(f){return f==="NO_CHANGE"?0:f==="ADD"?1:f==="REMOVE"?2:f==="CURRENT"?3:f==="RESET"?4:B(39313,{state:f})}(t.targetChange.targetChangeType||"NO_CHANGE"),i=t.targetChange.targetIds||[],o=function(f,y){return f.useProto3Json?(Z(y===void 0||typeof y=="string",58123),_t.fromBase64String(y||"")):(Z(y===void 0||y instanceof Buffer||y instanceof Uint8Array,16193),_t.fromUint8Array(y||new Uint8Array))}(n,t.targetChange.resumeToken),a=t.targetChange.cause,l=a&&function(f){let y=f.code===void 0?V.UNKNOWN:th(f.code);return new O(y,f.message||"")}(a);e=new ei(r,i,o,l||null)}else if("documentChange"in t){t.documentChange;let r=t.documentChange;r.document,r.document.name,r.document.updateTime;let i=Vs(n,r.document.name),o=Me(r.document.updateTime),a=r.document.createTime?Me(r.document.createTime):U.min(),l=new Kt({mapValue:{fields:r.document.fields}}),h=Ct.newFoundDocument(i,o,a,l),f=r.targetIds||[],y=r.removedTargetIds||[];e=new Fe(f,y,h.key,h)}else if("documentDelete"in t){t.documentDelete;let r=t.documentDelete;r.document;let i=Vs(n,r.document),o=r.readTime?Me(r.readTime):U.min(),a=Ct.newNoDocument(i,o),l=r.removedTargetIds||[];e=new Fe([],l,a.key,a)}else if("documentRemove"in t){t.documentRemove;let r=t.documentRemove;r.document;let i=Vs(n,r.document),o=r.removedTargetIds||[];e=new Fe([],o,i,null)}else{if(!("filter"in t))return B(11601,{At:t});{t.filter;let r=t.filter;r.targetId;let{count:i=0,unchangedNames:o}=r,a=new co(i,o),l=r.targetId;e=new ti(l,a)}}return e}function am(n,t){return{documents:[nh(n,t.path)]}}function cm(n,t){let e={structuredQuery:{}},r=t.path,i;t.collectionGroup!==null?(i=r,e.structuredQuery.from=[{collectionId:t.collectionGroup,allDescendants:!0}]):(i=r.popLast(),e.structuredQuery.from=[{collectionId:r.lastSegment()}]),e.parent=nh(n,i);let o=function(f){if(f.length!==0)return sh(Ft.create(f,"and"))}(t.filters);o&&(e.structuredQuery.where=o);let a=function(f){if(f.length!==0)return f.map(y=>function(b){return{field:Ne(b.field),direction:hm(b.dir)}}(y))}(t.orderBy);a&&(e.structuredQuery.orderBy=a);let l=fo(n,t.limit);return l!==null&&(e.structuredQuery.limit=l),t.startAt&&(e.structuredQuery.startAt=function(f){return{before:f.inclusive,values:f.position}}(t.startAt)),t.endAt&&(e.structuredQuery.endAt=function(f){return{before:!f.inclusive,values:f.position}}(t.endAt)),{Vt:e,parent:i}}function um(n){let t=sm(n.parent),e=n.structuredQuery,r=e.from?e.from.length:0,i=null;if(r>0){Z(r===1,65062);let y=e.from[0];y.allDescendants?i=y.collectionId:t=t.child(y.collectionId)}let o=[];e.where&&(o=function(v){let b=ih(v);return b instanceof Ft&&$l(b)?b.getFilters():[b]}(e.where));let a=[];e.orderBy&&(a=function(v){return v.map(b=>function(S){return new Qe(Oe(S.field),function(x){switch(x){case"ASCENDING":return"asc";case"DESCENDING":return"desc";default:return}}(S.direction))}(b))}(e.orderBy));let l=null;e.limit&&(l=function(v){let b;return b=typeof v=="object"?v.value:v,wi(b)?null:b}(e.limit));let h=null;e.startAt&&(h=function(v){let b=!!v.before,k=v.values||[];return new We(k,b)}(e.startAt));let f=null;return e.endAt&&(f=function(v){let b=!v.before,k=v.values||[];return new We(k,b)}(e.endAt)),Op(t,i,a,o,l,"F",h,f)}function lm(n,t){let e=function(i){switch(i){case"TargetPurposeListen":return null;case"TargetPurposeExistenceFilterMismatch":return"existence-filter-mismatch";case"TargetPurposeExistenceFilterMismatchBloom":return"existence-filter-mismatch-bloom";case"TargetPurposeLimboResolution":return"limbo-document";default:return B(28987,{purpose:i})}}(t.purpose);return e==null?null:{"goog-listen-tags":e}}function ih(n){return n.unaryFilter!==void 0?function(e){switch(e.unaryFilter.op){case"IS_NAN":let r=Oe(e.unaryFilter.field);return ot.create(r,"==",{doubleValue:NaN});case"IS_NULL":let i=Oe(e.unaryFilter.field);return ot.create(i,"==",{nullValue:"NULL_VALUE"});case"IS_NOT_NAN":let o=Oe(e.unaryFilter.field);return ot.create(o,"!=",{doubleValue:NaN});case"IS_NOT_NULL":let a=Oe(e.unaryFilter.field);return ot.create(a,"!=",{nullValue:"NULL_VALUE"});case"OPERATOR_UNSPECIFIED":return B(61313);default:return B(60726)}}(n):n.fieldFilter!==void 0?function(e){return ot.create(Oe(e.fieldFilter.field),function(i){switch(i){case"EQUAL":return"==";case"NOT_EQUAL":return"!=";case"GREATER_THAN":return">";case"GREATER_THAN_OR_EQUAL":return">=";case"LESS_THAN":return"<";case"LESS_THAN_OR_EQUAL":return"<=";case"ARRAY_CONTAINS":return"array-contains";case"IN":return"in";case"NOT_IN":return"not-in";case"ARRAY_CONTAINS_ANY":return"array-contains-any";case"OPERATOR_UNSPECIFIED":return B(58110);default:return B(50506)}}(e.fieldFilter.op),e.fieldFilter.value)}(n):n.compositeFilter!==void 0?function(e){return Ft.create(e.compositeFilter.filters.map(r=>ih(r)),function(i){switch(i){case"AND":return"and";case"OR":return"or";default:return B(1026)}}(e.compositeFilter.op))}(n):B(30097,{filter:n})}function hm(n){return Zp[n]}function dm(n){return tm[n]}function fm(n){return em[n]}function Ne(n){return{fieldPath:n.canonicalString()}}function Oe(n){return Rt.fromServerFormat(n.fieldPath)}function sh(n){return n instanceof ot?function(e){if(e.op==="=="){if(Ou(e.value))return{unaryFilter:{field:Ne(e.field),op:"IS_NAN"}};if(Nu(e.value))return{unaryFilter:{field:Ne(e.field),op:"IS_NULL"}}}else if(e.op==="!="){if(Ou(e.value))return{unaryFilter:{field:Ne(e.field),op:"IS_NOT_NAN"}};if(Nu(e.value))return{unaryFilter:{field:Ne(e.field),op:"IS_NOT_NULL"}}}return{fieldFilter:{field:Ne(e.field),op:dm(e.op),value:e.value}}}(n):n instanceof Ft?function(e){let r=e.getFilters().map(i=>sh(i));return r.length===1?r[0]:{compositeFilter:{op:fm(e.op),filters:r}}}(n):B(54877,{filter:n})}function oh(n){return n.length>=4&&n.get(0)==="projects"&&n.get(2)==="databases"}var Yn=class n{constructor(t,e,r,i,o=U.min(),a=U.min(),l=_t.EMPTY_BYTE_STRING,h=null){this.target=t,this.targetId=e,this.purpose=r,this.sequenceNumber=i,this.snapshotVersion=o,this.lastLimboFreeSnapshotVersion=a,this.resumeToken=l,this.expectedCount=h}withSequenceNumber(t){return new n(this.target,this.targetId,this.purpose,t,this.snapshotVersion,this.lastLimboFreeSnapshotVersion,this.resumeToken,this.expectedCount)}withResumeToken(t,e){return new n(this.target,this.targetId,this.purpose,this.sequenceNumber,e,this.lastLimboFreeSnapshotVersion,t,null)}withExpectedCount(t){return new n(this.target,this.targetId,this.purpose,this.sequenceNumber,this.snapshotVersion,this.lastLimboFreeSnapshotVersion,this.resumeToken,t)}withLastLimboFreeSnapshotVersion(t){return new n(this.target,this.targetId,this.purpose,this.sequenceNumber,this.snapshotVersion,t,this.resumeToken,this.expectedCount)}};var mo=class{constructor(t){this.gt=t}};function pm(n){let t=um({parent:n.parent,structuredQuery:n.structuredQuery});return n.limitType==="LAST"?io(t,t.limit,"L"):t}var ri=class{constructor(){}bt(t,e){this.Dt(t,e),e.vt()}Dt(t,e){if("nullValue"in t)this.Ct(e,5);else if("booleanValue"in t)this.Ct(e,10),e.Ft(t.booleanValue?1:0);else if("integerValue"in t)this.Ct(e,15),e.Ft(Y(t.integerValue));else if("doubleValue"in t){let r=Y(t.doubleValue);isNaN(r)?this.Ct(e,13):(this.Ct(e,15),Hr(r)?e.Ft(0):e.Ft(r))}else if("timestampValue"in t){let r=t.timestampValue;this.Ct(e,20),typeof r=="string"&&(r=Wt(r)),e.Mt("".concat(r.seconds||"")),e.Ft(r.nanos||0)}else if("stringValue"in t)this.xt(t.stringValue,e),this.Ot(e);else if("bytesValue"in t)this.Ct(e,30),e.Nt(Qt(t.bytesValue)),this.Ot(e);else if("referenceValue"in t)this.Bt(t.referenceValue,e);else if("geoPointValue"in t){let r=t.geoPointValue;this.Ct(e,45),e.Ft(r.latitude||0),e.Ft(r.longitude||0)}else"mapValue"in t?Bl(t)?this.Ct(e,Number.MAX_SAFE_INTEGER):Ml(t)?this.Lt(t.mapValue,e):(this.kt(t.mapValue,e),this.Ot(e)):"arrayValue"in t?(this.qt(t.arrayValue,e),this.Ot(e)):B(19022,{Qt:t})}xt(t,e){this.Ct(e,25),this.$t(t,e)}$t(t,e){e.Mt(t)}kt(t,e){let r=t.fields||{};this.Ct(e,55);for(let i of Object.keys(r))this.xt(i,e),this.Dt(r[i],e)}Lt(t,e){var r,i;let o=t.fields||{};this.Ct(e,53);let a=Gn,l=((i=(r=o[a].arrayValue)===null||r===void 0?void 0:r.values)===null||i===void 0?void 0:i.length)||0;this.Ct(e,15),e.Ft(Y(l)),this.xt(a,e),this.Dt(o[a],e)}qt(t,e){let r=t.values||[];this.Ct(e,50);for(let i of r)this.Dt(i,e)}Bt(t,e){this.Ct(e,37),M.fromName(t).path.forEach(r=>{this.Ct(e,60),this.$t(r,e)})}Ct(t,e){t.Ft(e)}Ot(t){t.Ft(2)}};ri.Ut=new ri;var go=class{constructor(){this.Dn=new yo}addToCollectionParentIndex(t,e){return this.Dn.add(e),P.resolve()}getCollectionParents(t,e){return P.resolve(this.Dn.getEntries(e))}addFieldIndex(t,e){return P.resolve()}deleteFieldIndex(t,e){return P.resolve()}deleteAllFieldIndexes(t){return P.resolve()}createTargetIndexes(t,e){return P.resolve()}getDocumentsMatchingTarget(t,e){return P.resolve(null)}getIndexType(t,e){return P.resolve(0)}getFieldIndexes(t,e){return P.resolve([])}getNextCollectionGroupToUpdate(t){return P.resolve(null)}getMinOffset(t,e){return P.resolve(Ie.min())}getMinOffsetFromCollectionGroup(t,e){return P.resolve(Ie.min())}updateCollectionGroup(t,e,r){return P.resolve()}updateIndexEntries(t,e){return P.resolve()}},yo=class{constructor(){this.index={}}add(t){let e=t.lastSegment(),r=t.popLast(),i=this.index[e]||new ut(et.comparator),o=!i.has(r);return this.index[e]=i.add(r),o}has(t){let e=t.lastSegment(),r=t.popLast(),i=this.index[e];return i&&i.has(r)}getEntries(t){return(this.index[t]||new ut(et.comparator)).toArray()}};var uy=new Uint8Array(0);var Qu={didRun:!1,sequenceNumbersCollected:0,targetsRemoved:0,documentsRemoved:0},ah=41943040,xt=class n{static withCacheSize(t){return new n(t,n.DEFAULT_COLLECTION_PERCENTILE,n.DEFAULT_MAX_SEQUENCE_NUMBERS_TO_COLLECT)}constructor(t,e,r){this.cacheSizeCollectionThreshold=t,this.percentileToCollect=e,this.maximumSequenceNumbersToCollect=r}};xt.DEFAULT_COLLECTION_PERCENTILE=10,xt.DEFAULT_MAX_SEQUENCE_NUMBERS_TO_COLLECT=1e3,xt.DEFAULT=new xt(ah,xt.DEFAULT_COLLECTION_PERCENTILE,xt.DEFAULT_MAX_SEQUENCE_NUMBERS_TO_COLLECT),xt.DISABLED=new xt(-1,0,0);var Zn=class n{constructor(t){this._r=t}next(){return this._r+=2,this._r}static ar(){return new n(0)}static ur(){return new n(-1)}};var Ju="LruGarbageCollector",mm=1048576;function Xu([n,t],[e,r]){let i=$(n,e);return i===0?$(t,r):i}var _o=class{constructor(t){this.Tr=t,this.buffer=new ut(Xu),this.Ir=0}dr(){return++this.Ir}Er(t){let e=[t,this.dr()];if(this.buffer.size<this.Tr)this.buffer=this.buffer.add(e);else{let r=this.buffer.last();Xu(e,r)<0&&(this.buffer=this.buffer.delete(r).add(e))}}get maxValue(){return this.buffer.last()[0]}},vo=class{constructor(t,e,r){this.garbageCollector=t,this.asyncQueue=e,this.localStore=r,this.Ar=null}start(){this.garbageCollector.params.cacheSizeCollectionThreshold!==-1&&this.Rr(6e4)}stop(){this.Ar&&(this.Ar.cancel(),this.Ar=null)}get started(){return this.Ar!==null}Rr(t){D(Ju,"Garbage collection scheduled in ".concat(t,"ms")),this.Ar=this.asyncQueue.enqueueAfterDelay("lru_garbage_collection",t,async()=>{this.Ar=null;try{await this.localStore.collectGarbage(this.garbageCollector)}catch(e){on(e)?D(Ju,"Ignoring IndexedDB error during garbage collection: ",e):await vi(e)}await this.Rr(3e5)})}},wo=class{constructor(t,e){this.Vr=t,this.params=e}calculateTargetCount(t,e){return this.Vr.mr(t).next(r=>Math.floor(e/100*r))}nthSequenceNumber(t,e){if(e===0)return P.resolve(Ge.ue);let r=new _o(e);return this.Vr.forEachTarget(t,i=>r.Er(i.sequenceNumber)).next(()=>this.Vr.gr(t,i=>r.Er(i))).next(()=>r.maxValue)}removeTargets(t,e,r){return this.Vr.removeTargets(t,e,r)}removeOrphanedDocuments(t,e){return this.Vr.removeOrphanedDocuments(t,e)}collect(t,e){return this.params.cacheSizeCollectionThreshold===-1?(D("LruGarbageCollector","Garbage collection skipped; disabled"),P.resolve(Qu)):this.getCacheSize(t).next(r=>r<this.params.cacheSizeCollectionThreshold?(D("LruGarbageCollector","Garbage collection skipped; Cache size ".concat(r," is lower than threshold ").concat(this.params.cacheSizeCollectionThreshold)),Qu):this.pr(t,e))}getCacheSize(t){return this.Vr.getCacheSize(t)}pr(t,e){let r,i,o,a,l,h,f,y=Date.now();return this.calculateTargetCount(t,this.params.percentileToCollect).next(v=>(v>this.params.maximumSequenceNumbersToCollect?(D("LruGarbageCollector","Capping sequence numbers to collect down to the maximum of ".concat(this.params.maximumSequenceNumbersToCollect," from ").concat(v)),i=this.params.maximumSequenceNumbersToCollect):i=v,a=Date.now(),this.nthSequenceNumber(t,i))).next(v=>(r=v,l=Date.now(),this.removeTargets(t,r,e))).next(v=>(o=v,h=Date.now(),this.removeOrphanedDocuments(t,r))).next(v=>(f=Date.now(),Ve()<=q.DEBUG&&D("LruGarbageCollector","LRU Garbage Collection\n	Counted targets in ".concat(a-y,"ms\n	Determined least recently used ").concat(i," in ")+(l-a)+"ms\n"+"	Removed ".concat(o," targets in ")+(h-l)+"ms\n"+"	Removed ".concat(v," documents in ")+(f-h)+"ms\n"+"Total Duration: ".concat(f-y,"ms")),P.resolve({didRun:!0,sequenceNumbersCollected:i,targetsRemoved:o,documentsRemoved:v})))}};function gm(n,t){return new wo(n,t)}var bo=class{constructor(){this.changes=new Jt(t=>t.toString(),(t,e)=>t.isEqual(e)),this.changesApplied=!1}addEntry(t){this.assertNotApplied(),this.changes.set(t.key,t)}removeEntry(t,e){this.assertNotApplied(),this.changes.set(t,Ct.newInvalidDocument(t).setReadTime(e))}getEntry(t,e){this.assertNotApplied();let r=this.changes.get(e);return r!==void 0?P.resolve(r):this.getFromCache(t,e)}getEntries(t,e){return this.getAllFromCache(t,e)}apply(t){return this.assertNotApplied(),this.changesApplied=!0,this.applyChanges(t)}assertNotApplied(){}};var Eo=class{constructor(t,e){this.overlayedDocument=t,this.mutatedFields=e}};var Io=class{constructor(t,e,r,i){this.remoteDocumentCache=t,this.mutationQueue=e,this.documentOverlayCache=r,this.indexManager=i}getDocument(t,e){let r=null;return this.documentOverlayCache.getOverlay(t,e).next(i=>(r=i,this.remoteDocumentCache.getEntry(t,e))).next(i=>(r!==null&&$n(r.mutation,i,ye.empty(),bt.now()),i))}getDocuments(t,e){return this.remoteDocumentCache.getEntries(t,e).next(r=>this.getLocalViewOfDocuments(t,r,G()).next(()=>r))}getLocalViewOfDocuments(t,e,r=G()){let i=_e();return this.populateOverlays(t,i,e).next(()=>this.computeViews(t,e,i,r).next(o=>{let a=Ln();return o.forEach((l,h)=>{a=a.insert(l,h.overlayedDocument)}),a}))}getOverlayedDocuments(t,e){let r=_e();return this.populateOverlays(t,r,e).next(()=>this.computeViews(t,e,r,G()))}populateOverlays(t,e,r){let i=[];return r.forEach(o=>{e.has(o)||i.push(o)}),this.documentOverlayCache.getOverlays(t,i).next(o=>{o.forEach((a,l)=>{e.set(a,l)})})}computeViews(t,e,r,i){let o=ue(),a=Bn(),l=function(){return Bn()}();return e.forEach((h,f)=>{let y=r.get(f.key);i.has(f.key)&&(y===void 0||y.mutation instanceof tn)?o=o.insert(f.key,f):y!==void 0?(a.set(f.key,y.mutation.getFieldMask()),$n(y.mutation,f,y.mutation.getFieldMask(),bt.now())):a.set(f.key,ye.empty())}),this.recalculateAndSaveOverlays(t,o).next(h=>(h.forEach((f,y)=>a.set(f,y)),e.forEach((f,y)=>{var v;return l.set(f,new Eo(y,(v=a.get(f))!==null&&v!==void 0?v:null))}),l))}recalculateAndSaveOverlays(t,e){let r=Bn(),i=new nt((a,l)=>a-l),o=G();return this.mutationQueue.getAllMutationBatchesAffectingDocumentKeys(t,e).next(a=>{for(let l of a)l.keys().forEach(h=>{let f=e.get(h);if(f===null)return;let y=r.get(h)||ye.empty();y=l.applyToLocalView(f,y),r.set(h,y);let v=(i.get(l.batchId)||G()).add(h);i=i.insert(l.batchId,v)})}).next(()=>{let a=[],l=i.getReverseIterator();for(;l.hasNext();){let h=l.getNext(),f=h.key,y=h.value,v=Wl();y.forEach(b=>{if(!o.has(b)){let k=Yl(e.get(b),r.get(b));k!==null&&v.set(b,k),o=o.add(b)}}),a.push(this.documentOverlayCache.saveOverlays(t,f,v))}return P.waitFor(a)}).next(()=>r)}recalculateAndSaveOverlaysForDocumentKeys(t,e){return this.remoteDocumentCache.getEntries(t,e).next(r=>this.recalculateAndSaveOverlays(t,r))}getDocumentsMatchingQuery(t,e,r,i){return function(a){return M.isDocumentKey(a.path)&&a.collectionGroup===null&&a.filters.length===0}(e)?this.getDocumentsMatchingDocumentQuery(t,e.path):Lp(e)?this.getDocumentsMatchingCollectionGroupQuery(t,e,r,i):this.getDocumentsMatchingCollectionQuery(t,e,r,i)}getNextDocuments(t,e,r,i){return this.remoteDocumentCache.getAllFromCollectionGroup(t,e,r,i).next(o=>{let a=i-o.size>0?this.documentOverlayCache.getOverlaysForCollectionGroup(t,e,r.largestBatchId,i-o.size):P.resolve(_e()),l=jn,h=o;return a.next(f=>P.forEach(f,(y,v)=>(l<v.largestBatchId&&(l=v.largestBatchId),o.get(y)?P.resolve():this.remoteDocumentCache.getEntry(t,y).next(b=>{h=h.insert(y,b)}))).next(()=>this.populateOverlays(t,f,o)).next(()=>this.computeViews(t,h,f,G())).next(y=>({batchId:l,changes:$p(y)})))})}getDocumentsMatchingDocumentQuery(t,e){return this.getDocument(t,new M(e)).next(r=>{let i=Ln();return r.isFoundDocument()&&(i=i.insert(r.key,r)),i})}getDocumentsMatchingCollectionGroupQuery(t,e,r,i){let o=e.collectionGroup,a=Ln();return this.indexManager.getCollectionParents(t,o).next(l=>P.forEach(l,h=>{let f=function(v,b){return new Je(b,null,v.explicitOrderBy.slice(),v.filters.slice(),v.limit,v.limitType,v.startAt,v.endAt)}(e,h.child(o));return this.getDocumentsMatchingCollectionQuery(t,f,r,i).next(y=>{y.forEach((v,b)=>{a=a.insert(v,b)})})}).next(()=>a))}getDocumentsMatchingCollectionQuery(t,e,r,i){let o;return this.documentOverlayCache.getOverlaysForCollection(t,e.path,r.largestBatchId).next(a=>(o=a,this.remoteDocumentCache.getDocumentsMatchingQuery(t,e,r,o,i))).next(a=>{o.forEach((h,f)=>{let y=f.getKey();a.get(y)===null&&(a=a.insert(y,Ct.newInvalidDocument(y)))});let l=Ln();return a.forEach((h,f)=>{let y=o.get(h);y!==void 0&&$n(y.mutation,f,ye.empty(),bt.now()),Ii(e,f)&&(l=l.insert(h,f))}),l})}};var To=class{constructor(t){this.serializer=t,this.Br=new Map,this.Lr=new Map}getBundleMetadata(t,e){return P.resolve(this.Br.get(e))}saveBundleMetadata(t,e){return this.Br.set(e.id,function(i){return{id:i.id,version:i.version,createTime:Me(i.createTime)}}(e)),P.resolve()}getNamedQuery(t,e){return P.resolve(this.Lr.get(e))}saveNamedQuery(t,e){return this.Lr.set(e.name,function(i){return{name:i.name,query:pm(i.bundledQuery),readTime:Me(i.readTime)}}(e)),P.resolve()}};var Ao=class{constructor(){this.overlays=new nt(M.comparator),this.kr=new Map}getOverlay(t,e){return P.resolve(this.overlays.get(e))}getOverlays(t,e){let r=_e();return P.forEach(e,i=>this.getOverlay(t,i).next(o=>{o!==null&&r.set(i,o)})).next(()=>r)}saveOverlays(t,e,r){return r.forEach((i,o)=>{this.wt(t,e,o)}),P.resolve()}removeOverlaysForBatchId(t,e,r){let i=this.kr.get(r);return i!==void 0&&(i.forEach(o=>this.overlays=this.overlays.remove(o)),this.kr.delete(r)),P.resolve()}getOverlaysForCollection(t,e,r){let i=_e(),o=e.length+1,a=new M(e.child("")),l=this.overlays.getIteratorFrom(a);for(;l.hasNext();){let h=l.getNext().value,f=h.getKey();if(!e.isPrefixOf(f.path))break;f.path.length===o&&h.largestBatchId>r&&i.set(h.getKey(),h)}return P.resolve(i)}getOverlaysForCollectionGroup(t,e,r,i){let o=new nt((f,y)=>f-y),a=this.overlays.getIterator();for(;a.hasNext();){let f=a.getNext().value;if(f.getKey().getCollectionGroup()===e&&f.largestBatchId>r){let y=o.get(f.largestBatchId);y===null&&(y=_e(),o=o.insert(f.largestBatchId,y)),y.set(f.getKey(),f)}}let l=_e(),h=o.getIterator();for(;h.hasNext()&&(h.getNext().value.forEach((f,y)=>l.set(f,y)),!(l.size()>=i)););return P.resolve(l)}wt(t,e,r){let i=this.overlays.get(r.key);if(i!==null){let a=this.kr.get(i.largestBatchId).delete(r.key);this.kr.set(i.largestBatchId,a)}this.overlays=this.overlays.insert(r.key,new ao(e,r));let o=this.kr.get(e);o===void 0&&(o=G(),this.kr.set(e,o)),this.kr.set(e,o.add(r.key))}};var So=class{constructor(){this.sessionToken=_t.EMPTY_BYTE_STRING}getSessionToken(t){return P.resolve(this.sessionToken)}setSessionToken(t,e){return this.sessionToken=e,P.resolve()}};var tr=class{constructor(){this.qr=new ut(it.Qr),this.$r=new ut(it.Ur)}isEmpty(){return this.qr.isEmpty()}addReference(t,e){let r=new it(t,e);this.qr=this.qr.add(r),this.$r=this.$r.add(r)}Kr(t,e){t.forEach(r=>this.addReference(r,e))}removeReference(t,e){this.Wr(new it(t,e))}Gr(t,e){t.forEach(r=>this.removeReference(r,e))}zr(t){let e=new M(new et([])),r=new it(e,t),i=new it(e,t+1),o=[];return this.$r.forEachInRange([r,i],a=>{this.Wr(a),o.push(a.key)}),o}jr(){this.qr.forEach(t=>this.Wr(t))}Wr(t){this.qr=this.qr.delete(t),this.$r=this.$r.delete(t)}Jr(t){let e=new M(new et([])),r=new it(e,t),i=new it(e,t+1),o=G();return this.$r.forEachInRange([r,i],a=>{o=o.add(a.key)}),o}containsKey(t){let e=new it(t,0),r=this.qr.firstAfterOrEqual(e);return r!==null&&t.isEqual(r.key)}},it=class{constructor(t,e){this.key=t,this.Hr=e}static Qr(t,e){return M.comparator(t.key,e.key)||$(t.Hr,e.Hr)}static Ur(t,e){return $(t.Hr,e.Hr)||M.comparator(t.key,e.key)}};var xo=class{constructor(t,e){this.indexManager=t,this.referenceDelegate=e,this.mutationQueue=[],this.er=1,this.Yr=new ut(it.Qr)}checkEmpty(t){return P.resolve(this.mutationQueue.length===0)}addMutationBatch(t,e,r,i){let o=this.er;this.er++,this.mutationQueue.length>0&&this.mutationQueue[this.mutationQueue.length-1];let a=new oo(o,e,r,i);this.mutationQueue.push(a);for(let l of i)this.Yr=this.Yr.add(new it(l.key,o)),this.indexManager.addToCollectionParentIndex(t,l.key.path.popLast());return P.resolve(a)}lookupMutationBatch(t,e){return P.resolve(this.Zr(e))}getNextMutationBatchAfterBatchId(t,e){let r=e+1,i=this.Xr(r),o=i<0?0:i;return P.resolve(this.mutationQueue.length>o?this.mutationQueue[o]:null)}getHighestUnacknowledgedBatchId(){return P.resolve(this.mutationQueue.length===0?_p:this.er-1)}getAllMutationBatches(t){return P.resolve(this.mutationQueue.slice())}getAllMutationBatchesAffectingDocumentKey(t,e){let r=new it(e,0),i=new it(e,Number.POSITIVE_INFINITY),o=[];return this.Yr.forEachInRange([r,i],a=>{let l=this.Zr(a.Hr);o.push(l)}),P.resolve(o)}getAllMutationBatchesAffectingDocumentKeys(t,e){let r=new ut($);return e.forEach(i=>{let o=new it(i,0),a=new it(i,Number.POSITIVE_INFINITY);this.Yr.forEachInRange([o,a],l=>{r=r.add(l.Hr)})}),P.resolve(this.ei(r))}getAllMutationBatchesAffectingQuery(t,e){let r=e.path,i=r.length+1,o=r;M.isDocumentKey(o)||(o=o.child(""));let a=new it(new M(o),0),l=new ut($);return this.Yr.forEachWhile(h=>{let f=h.key.path;return!!r.isPrefixOf(f)&&(f.length===i&&(l=l.add(h.Hr)),!0)},a),P.resolve(this.ei(l))}ei(t){let e=[];return t.forEach(r=>{let i=this.Zr(r);i!==null&&e.push(i)}),e}removeMutationBatch(t,e){Z(this.ti(e.batchId,"removed")===0,55003),this.mutationQueue.shift();let r=this.Yr;return P.forEach(e.mutations,i=>{let o=new it(i.key,e.batchId);return r=r.delete(o),this.referenceDelegate.markPotentiallyOrphaned(t,i.key)}).next(()=>{this.Yr=r})}rr(t){}containsKey(t,e){let r=new it(e,0),i=this.Yr.firstAfterOrEqual(r);return P.resolve(e.isEqual(i&&i.key))}performConsistencyCheck(t){return this.mutationQueue.length,P.resolve()}ti(t,e){return this.Xr(t)}Xr(t){return this.mutationQueue.length===0?0:t-this.mutationQueue[0].batchId}Zr(t){let e=this.Xr(t);return e<0||e>=this.mutationQueue.length?null:this.mutationQueue[e]}};var ko=class{constructor(t){this.ni=t,this.docs=function(){return new nt(M.comparator)}(),this.size=0}setIndexManager(t){this.indexManager=t}addEntry(t,e){let r=e.key,i=this.docs.get(r),o=i?i.size:0,a=this.ni(e);return this.docs=this.docs.insert(r,{document:e.mutableCopy(),size:a}),this.size+=a-o,this.indexManager.addToCollectionParentIndex(t,r.path.popLast())}removeEntry(t){let e=this.docs.get(t);e&&(this.docs=this.docs.remove(t),this.size-=e.size)}getEntry(t,e){let r=this.docs.get(e);return P.resolve(r?r.document.mutableCopy():Ct.newInvalidDocument(e))}getEntries(t,e){let r=ue();return e.forEach(i=>{let o=this.docs.get(i);r=r.insert(i,o?o.document.mutableCopy():Ct.newInvalidDocument(i))}),P.resolve(r)}getDocumentsMatchingQuery(t,e,r,i){let o=ue(),a=e.path,l=new M(a.child("__id-9223372036854775808__")),h=this.docs.getIteratorFrom(l);for(;h.hasNext();){let{key:f,value:{document:y}}=h.getNext();if(!a.isPrefixOf(f.path))break;f.path.length>a.length+1||mp(pp(y),r)<=0||(i.has(y.key)||Ii(e,y))&&(o=o.insert(y.key,y.mutableCopy()))}return P.resolve(o)}getAllFromCollectionGroup(t,e,r,i){B(9500)}ri(t,e){return P.forEach(this.docs,r=>e(r))}newChangeBuffer(t){return new Po(this)}getSize(t){return P.resolve(this.size)}},Po=class extends bo{constructor(t){super(),this.Or=t}applyChanges(t){let e=[];return this.changes.forEach((r,i)=>{i.isValidDocument()?e.push(this.Or.addEntry(t,i)):this.Or.removeEntry(r)}),P.waitFor(e)}getFromCache(t,e){return this.Or.getEntry(t,e)}getAllFromCache(t,e){return this.Or.getEntries(t,e)}};var Ro=class{constructor(t){this.persistence=t,this.ii=new Jt(e=>pa(e),ma),this.lastRemoteSnapshotVersion=U.min(),this.highestTargetId=0,this.si=0,this.oi=new tr,this.targetCount=0,this._i=Zn.ar()}forEachTarget(t,e){return this.ii.forEach((r,i)=>e(i)),P.resolve()}getLastRemoteSnapshotVersion(t){return P.resolve(this.lastRemoteSnapshotVersion)}getHighestSequenceNumber(t){return P.resolve(this.si)}allocateTargetId(t){return this.highestTargetId=this._i.next(),P.resolve(this.highestTargetId)}setTargetsMetadata(t,e,r){return r&&(this.lastRemoteSnapshotVersion=r),e>this.si&&(this.si=e),P.resolve()}hr(t){this.ii.set(t.target,t);let e=t.targetId;e>this.highestTargetId&&(this._i=new Zn(e),this.highestTargetId=e),t.sequenceNumber>this.si&&(this.si=t.sequenceNumber)}addTargetData(t,e){return this.hr(e),this.targetCount+=1,P.resolve()}updateTargetData(t,e){return this.hr(e),P.resolve()}removeTargetData(t,e){return this.ii.delete(e.target),this.oi.zr(e.targetId),this.targetCount-=1,P.resolve()}removeTargets(t,e,r){let i=0,o=[];return this.ii.forEach((a,l)=>{l.sequenceNumber<=e&&r.get(l.targetId)===null&&(this.ii.delete(a),o.push(this.removeMatchingKeysForTargetId(t,l.targetId)),i++)}),P.waitFor(o).next(()=>i)}getTargetCount(t){return P.resolve(this.targetCount)}getTargetData(t,e){let r=this.ii.get(e)||null;return P.resolve(r)}addMatchingKeys(t,e,r){return this.oi.Kr(e,r),P.resolve()}removeMatchingKeys(t,e,r){this.oi.Gr(e,r);let i=this.persistence.referenceDelegate,o=[];return i&&e.forEach(a=>{o.push(i.markPotentiallyOrphaned(t,a))}),P.waitFor(o)}removeMatchingKeysForTargetId(t,e){return this.oi.zr(e),P.resolve()}getMatchingKeysForTargetId(t,e){let r=this.oi.Jr(e);return P.resolve(r)}containsKey(t,e){return P.resolve(this.oi.containsKey(e))}};var ii=class{constructor(t,e){this.ai={},this.overlays={},this.ui=new Ge(0),this.ci=!1,this.ci=!0,this.li=new So,this.referenceDelegate=t(this),this.hi=new Ro(this),this.indexManager=new go,this.remoteDocumentCache=function(i){return new ko(i)}(r=>this.referenceDelegate.Pi(r)),this.serializer=new mo(e),this.Ti=new To(this.serializer)}start(){return Promise.resolve()}shutdown(){return this.ci=!1,Promise.resolve()}get started(){return this.ci}setDatabaseDeletedListener(){}setNetworkEnabled(){}getIndexManager(t){return this.indexManager}getDocumentOverlayCache(t){let e=this.overlays[t.toKey()];return e||(e=new Ao,this.overlays[t.toKey()]=e),e}getMutationQueue(t,e){let r=this.ai[t.toKey()];return r||(r=new xo(e,this.referenceDelegate),this.ai[t.toKey()]=r),r}getGlobalsCache(){return this.li}getTargetCache(){return this.hi}getRemoteDocumentCache(){return this.remoteDocumentCache}getBundleCache(){return this.Ti}runTransaction(t,e,r){D("MemoryPersistence","Starting transaction:",t);let i=new Co(this.ui.next());return this.referenceDelegate.Ii(),r(i).next(o=>this.referenceDelegate.di(i).next(()=>o)).toPromise().then(o=>(i.raiseOnCommittedEvent(),o))}Ei(t,e){return P.or(Object.values(this.ai).map(r=>()=>r.containsKey(t,e)))}},Co=class extends zs{constructor(t){super(),this.currentSequenceNumber=t}},Vo=class n{constructor(t){this.persistence=t,this.Ai=new tr,this.Ri=null}static Vi(t){return new n(t)}get mi(){if(this.Ri)return this.Ri;throw B(60996)}addReference(t,e,r){return this.Ai.addReference(r,e),this.mi.delete(r.toString()),P.resolve()}removeReference(t,e,r){return this.Ai.removeReference(r,e),this.mi.add(r.toString()),P.resolve()}markPotentiallyOrphaned(t,e){return this.mi.add(e.toString()),P.resolve()}removeTarget(t,e){this.Ai.zr(e.targetId).forEach(i=>this.mi.add(i.toString()));let r=this.persistence.getTargetCache();return r.getMatchingKeysForTargetId(t,e.targetId).next(i=>{i.forEach(o=>this.mi.add(o.toString()))}).next(()=>r.removeTargetData(t,e))}Ii(){this.Ri=new Set}di(t){let e=this.persistence.getRemoteDocumentCache().newChangeBuffer();return P.forEach(this.mi,r=>{let i=M.fromPath(r);return this.fi(t,i).next(o=>{o||e.removeEntry(i,U.min())})}).next(()=>(this.Ri=null,e.apply(t)))}updateLimboDocument(t,e){return this.fi(t,e).next(r=>{r?this.mi.delete(e.toString()):this.mi.add(e.toString())})}Pi(t){return 0}fi(t,e){return P.or([()=>P.resolve(this.Ai.containsKey(e)),()=>this.persistence.getTargetCache().containsKey(t,e),()=>this.persistence.Ei(t,e)])}},si=class n{constructor(t,e){this.persistence=t,this.gi=new Jt(r=>vp(r.path),(r,i)=>r.isEqual(i)),this.garbageCollector=gm(this,e)}static Vi(t,e){return new n(t,e)}Ii(){}di(t){return P.resolve()}forEachTarget(t,e){return this.persistence.getTargetCache().forEachTarget(t,e)}mr(t){let e=this.yr(t);return this.persistence.getTargetCache().getTargetCount(t).next(r=>e.next(i=>r+i))}yr(t){let e=0;return this.gr(t,r=>{e++}).next(()=>e)}gr(t,e){return P.forEach(this.gi,(r,i)=>this.Sr(t,r,i).next(o=>o?P.resolve():e(i)))}removeTargets(t,e,r){return this.persistence.getTargetCache().removeTargets(t,e,r)}removeOrphanedDocuments(t,e){let r=0,i=this.persistence.getRemoteDocumentCache(),o=i.newChangeBuffer();return i.ri(t,a=>this.Sr(t,a,e).next(l=>{l||(r++,o.removeEntry(a,U.min()))})).next(()=>o.apply(t)).next(()=>r)}markPotentiallyOrphaned(t,e){return this.gi.set(e,t.currentSequenceNumber),P.resolve()}removeTarget(t,e){let r=e.withSequenceNumber(t.currentSequenceNumber);return this.persistence.getTargetCache().updateTargetData(t,r)}addReference(t,e,r){return this.gi.set(r,t.currentSequenceNumber),P.resolve()}removeReference(t,e,r){return this.gi.set(r,t.currentSequenceNumber),P.resolve()}updateLimboDocument(t,e){return this.gi.set(e,t.currentSequenceNumber),P.resolve()}Pi(t){let e=t.key.toString().length;return t.isFoundDocument()&&(e+=qr(t.data.value)),e}Sr(t,e,r){return P.or([()=>this.persistence.Ei(t,e),()=>this.persistence.getTargetCache().containsKey(t,e),()=>{let i=this.gi.get(e);return P.resolve(i!==void 0&&i>r)}])}getCacheSize(t){return this.persistence.getRemoteDocumentCache().getSize(t)}};var Do=class n{constructor(t,e,r,i){this.targetId=t,this.fromCache=e,this.Is=r,this.ds=i}static Es(t,e){let r=G(),i=G();for(let o of e.docChanges)switch(o.type){case 0:r=r.add(o.doc.key);break;case 1:i=i.add(o.doc.key)}return new n(t,e.fromCache,r,i)}};var No=class{constructor(){this._documentReadCount=0}get documentReadCount(){return this._documentReadCount}incrementDocumentReadCount(t){this._documentReadCount+=t}};var Oo=class{constructor(){this.As=!1,this.Rs=!1,this.Vs=100,this.fs=function(){return eu()?8:yp(tu())>0?6:4}()}initialize(t,e){this.gs=t,this.indexManager=e,this.As=!0}getDocumentsMatchingQuery(t,e,r,i){let o={result:null};return this.ps(t,e).next(a=>{o.result=a}).next(()=>{if(!o.result)return this.ys(t,e,i,r).next(a=>{o.result=a})}).next(()=>{if(o.result)return;let a=new No;return this.ws(t,e,a).next(l=>{if(o.result=l,this.Rs)return this.Ss(t,e,a,l.size)})}).next(()=>o.result)}Ss(t,e,r,i){return r.documentReadCount<this.Vs?(Ve()<=q.DEBUG&&D("QueryEngine","SDK will not create cache indexes for query:",De(e),"since it only creates cache indexes for collection contains","more than or equal to",this.Vs,"documents"),P.resolve()):(Ve()<=q.DEBUG&&D("QueryEngine","Query:",De(e),"scans",r.documentReadCount,"local documents and returns",i,"documents as results."),r.documentReadCount>this.fs*i?(Ve()<=q.DEBUG&&D("QueryEngine","The SDK decides to create cache indexes for query:",De(e),"as using cache indexes may help improve performance."),this.indexManager.createTargetIndexes(t,Ot(e))):P.resolve())}ps(t,e){if(Bu(e))return P.resolve(null);let r=Ot(e);return this.indexManager.getIndexType(t,r).next(i=>i===0?null:(e.limit!==null&&i===1&&(e=io(e,null,"F"),r=Ot(e)),this.indexManager.getDocumentsMatchingTarget(t,r).next(o=>{let a=G(...o);return this.gs.getDocuments(t,a).next(l=>this.indexManager.getMinOffset(t,r).next(h=>{let f=this.bs(e,l);return this.Ds(e,f,a,h.readTime)?this.ps(t,io(e,null,"F")):this.vs(t,f,e,h)}))})))}ys(t,e,r,i){return Bu(e)||i.isEqual(U.min())?P.resolve(null):this.gs.getDocuments(t,r).next(o=>{let a=this.bs(e,o);return this.Ds(e,a,r,i)?P.resolve(null):(Ve()<=q.DEBUG&&D("QueryEngine","Re-using previous result from %s to execute query: %s",i.toString(),De(e)),this.vs(t,a,e,fp(i,jn)).next(l=>l))})}bs(t,e){let r=new ut(Kl(t));return e.forEach((i,o)=>{Ii(t,o)&&(r=r.add(o))}),r}Ds(t,e,r,i){if(t.limit===null)return!1;if(r.size!==e.size)return!0;let o=t.limitType==="F"?e.last():e.first();return!!o&&(o.hasPendingWrites||o.version.compareTo(i)>0)}ws(t,e,r){return Ve()<=q.DEBUG&&D("QueryEngine","Using full collection scan to execute query:",De(e)),this.gs.getDocumentsMatchingQuery(t,e,Ie.min(),r)}vs(t,e,r,i){return this.gs.getDocumentsMatchingQuery(t,r,i).next(o=>(e.forEach(a=>{o=o.insert(a.key,a)}),o))}};var ya="LocalStore",ym=3e8,Lo=class{constructor(t,e,r,i){this.persistence=t,this.Cs=e,this.serializer=i,this.Fs=new nt($),this.Ms=new Jt(o=>pa(o),ma),this.xs=new Map,this.Os=t.getRemoteDocumentCache(),this.hi=t.getTargetCache(),this.Ti=t.getBundleCache(),this.Ns(r)}Ns(t){this.documentOverlayCache=this.persistence.getDocumentOverlayCache(t),this.indexManager=this.persistence.getIndexManager(t),this.mutationQueue=this.persistence.getMutationQueue(t,this.indexManager),this.localDocuments=new Io(this.Os,this.mutationQueue,this.documentOverlayCache,this.indexManager),this.Os.setIndexManager(this.indexManager),this.Cs.initialize(this.localDocuments,this.indexManager)}collectGarbage(t){return this.persistence.runTransaction("Collect garbage","readwrite-primary",e=>t.collect(e,this.Fs))}};function _m(n,t,e,r){return new Lo(n,t,e,r)}async function ch(n,t){let e=z(n);return await e.persistence.runTransaction("Handle user change","readonly",r=>{let i;return e.mutationQueue.getAllMutationBatches(r).next(o=>(i=o,e.Ns(t),e.mutationQueue.getAllMutationBatches(r))).next(o=>{let a=[],l=[],h=G();for(let f of i){a.push(f.batchId);for(let y of f.mutations)h=h.add(y.key)}for(let f of o){l.push(f.batchId);for(let y of f.mutations)h=h.add(y.key)}return e.localDocuments.getDocuments(r,h).next(f=>({Bs:f,removedBatchIds:a,addedBatchIds:l}))})})}function uh(n){let t=z(n);return t.persistence.runTransaction("Get last remote snapshot version","readonly",e=>t.hi.getLastRemoteSnapshotVersion(e))}function vm(n,t){let e=z(n),r=t.snapshotVersion,i=e.Fs;return e.persistence.runTransaction("Apply remote event","readwrite-primary",o=>{let a=e.Os.newChangeBuffer({trackRemovals:!0});i=e.Fs;let l=[];t.targetChanges.forEach((y,v)=>{let b=i.get(v);if(!b)return;l.push(e.hi.removeMatchingKeys(o,y.removedDocuments,v).next(()=>e.hi.addMatchingKeys(o,y.addedDocuments,v)));let k=b.withSequenceNumber(o.currentSequenceNumber);t.targetMismatches.get(v)!==null?k=k.withResumeToken(_t.EMPTY_BYTE_STRING,U.min()).withLastLimboFreeSnapshotVersion(U.min()):y.resumeToken.approximateByteSize()>0&&(k=k.withResumeToken(y.resumeToken,r)),i=i.insert(v,k),function(R,x,F){return R.resumeToken.approximateByteSize()===0||x.snapshotVersion.toMicroseconds()-R.snapshotVersion.toMicroseconds()>=ym?!0:F.addedDocuments.size+F.modifiedDocuments.size+F.removedDocuments.size>0}(b,k,y)&&l.push(e.hi.updateTargetData(o,k))});let h=ue(),f=G();if(t.documentUpdates.forEach(y=>{t.resolvedLimboDocuments.has(y)&&l.push(e.persistence.referenceDelegate.updateLimboDocument(o,y))}),l.push(wm(o,a,t.documentUpdates).next(y=>{h=y.Ls,f=y.ks})),!r.isEqual(U.min())){let y=e.hi.getLastRemoteSnapshotVersion(o).next(v=>e.hi.setTargetsMetadata(o,o.currentSequenceNumber,r));l.push(y)}return P.waitFor(l).next(()=>a.apply(o)).next(()=>e.localDocuments.getLocalViewOfDocuments(o,h,f)).next(()=>h)}).then(o=>(e.Fs=i,o))}function wm(n,t,e){let r=G(),i=G();return e.forEach(o=>r=r.add(o)),t.getEntries(n,r).next(o=>{let a=ue();return e.forEach((l,h)=>{let f=o.get(l);h.isFoundDocument()!==f.isFoundDocument()&&(i=i.add(l)),h.isNoDocument()&&h.version.isEqual(U.min())?(t.removeEntry(l,h.readTime),a=a.insert(l,h)):!f.isValidDocument()||h.version.compareTo(f.version)>0||h.version.compareTo(f.version)===0&&f.hasPendingWrites?(t.addEntry(h),a=a.insert(l,h)):D(ya,"Ignoring outdated watch update for ",l,". Current version:",f.version," Watch version:",h.version)}),{Ls:a,ks:i}})}function bm(n,t){let e=z(n);return e.persistence.runTransaction("Allocate target","readwrite",r=>{let i;return e.hi.getTargetData(r,t).next(o=>o?(i=o,P.resolve(i)):e.hi.allocateTargetId(r).next(a=>(i=new Yn(t,a,"TargetPurposeListen",r.currentSequenceNumber),e.hi.addTargetData(r,i).next(()=>i))))}).then(r=>{let i=e.Fs.get(r.targetId);return(i===null||r.snapshotVersion.compareTo(i.snapshotVersion)>0)&&(e.Fs=e.Fs.insert(r.targetId,r),e.Ms.set(t,r.targetId)),r})}async function Fo(n,t,e){let r=z(n),i=r.Fs.get(t),o=e?"readwrite":"readwrite-primary";try{e||await r.persistence.runTransaction("Release target",o,a=>r.persistence.referenceDelegate.removeTarget(a,i))}catch(a){if(!on(a))throw a;D(ya,"Failed to update sequence numbers for target ".concat(t,": ").concat(a))}r.Fs=r.Fs.remove(t),r.Ms.delete(i.target)}function Yu(n,t,e){let r=z(n),i=U.min(),o=G();return r.persistence.runTransaction("Execute query","readwrite",a=>function(h,f,y){let v=z(h),b=v.Ms.get(y);return b!==void 0?P.resolve(v.Fs.get(b)):v.hi.getTargetData(f,y)}(r,a,Ot(t)).next(l=>{if(l)return i=l.lastLimboFreeSnapshotVersion,r.hi.getMatchingKeysForTargetId(a,l.targetId).next(h=>{o=h})}).next(()=>r.Cs.getDocumentsMatchingQuery(a,t,e?i:U.min(),e?o:G())).next(l=>(Em(r,Mp(t),l),{documents:l,qs:o})))}function Em(n,t,e){let r=n.xs.get(t)||U.min();e.forEach((i,o)=>{o.readTime.compareTo(r)>0&&(r=o.readTime)}),n.xs.set(t,r)}var oi=class{constructor(){this.activeTargetIds=zp()}Gs(t){this.activeTargetIds=this.activeTargetIds.add(t)}zs(t){this.activeTargetIds=this.activeTargetIds.delete(t)}Ws(){let t={activeTargetIds:this.activeTargetIds.toArray(),updateTimeMs:Date.now()};return JSON.stringify(t)}};var Mo=class{constructor(){this.Fo=new oi,this.Mo={},this.onlineStateHandler=null,this.sequenceNumberHandler=null}addPendingMutation(t){}updateMutationState(t,e,r){}addLocalQueryTarget(t,e=!0){return e&&this.Fo.Gs(t),this.Mo[t]||"not-current"}updateQueryState(t,e,r){this.Mo[t]=e}removeLocalQueryTarget(t){this.Fo.zs(t)}isLocalQueryTarget(t){return this.Fo.activeTargetIds.has(t)}clearQueryState(t){delete this.Mo[t]}getAllActiveQueryTargets(){return this.Fo.activeTargetIds}isActiveQueryTarget(t){return this.Fo.activeTargetIds.has(t)}start(){return this.Fo=new oi,Promise.resolve()}handleUserChange(t,e,r){}setOnlineState(t){}shutdown(){}writeSequenceNumber(t){}notifyBundleLoaded(t){}};var Bo=class{xo(t){}shutdown(){}};var Zu="ConnectivityMonitor",ai=class{constructor(){this.Oo=()=>this.No(),this.Bo=()=>this.Lo(),this.ko=[],this.qo()}xo(t){this.ko.push(t)}shutdown(){window.removeEventListener("online",this.Oo),window.removeEventListener("offline",this.Bo)}qo(){window.addEventListener("online",this.Oo),window.addEventListener("offline",this.Bo)}No(){D(Zu,"Network connectivity changed: AVAILABLE");for(let t of this.ko)t(0)}Lo(){D(Zu,"Network connectivity changed: UNAVAILABLE");for(let t of this.ko)t(1)}static C(){return typeof window!="undefined"&&window.addEventListener!==void 0&&window.removeEventListener!==void 0}};var Ur=null;function Uo(){return Ur===null?Ur=function(){return 268435456+Math.round(2147483648*Math.random())}():Ur++,"0x"+Ur.toString(16)}var Ds="RestConnection",Im={BatchGetDocuments:"batchGet",Commit:"commit",RunQuery:"runQuery",RunAggregationQuery:"runAggregationQuery"},$o=class{get Qo(){return!1}constructor(t){this.databaseInfo=t,this.databaseId=t.databaseId;let e=t.ssl?"https":"http",r=encodeURIComponent(this.databaseId.projectId),i=encodeURIComponent(this.databaseId.database);this.$o=e+"://"+t.host,this.Uo="projects/".concat(r,"/databases/").concat(i),this.Ko=this.databaseId.database===Jr?"project_id=".concat(r):"project_id=".concat(r,"&database_id=").concat(i)}Wo(t,e,r,i,o){let a=Uo(),l=this.Go(t,e.toUriEncodedString());D(Ds,"Sending RPC '".concat(t,"' ").concat(a,":"),l,r);let h={"google-cloud-resource-prefix":this.Uo,"x-goog-request-params":this.Ko};this.zo(h,i,o);let{host:f}=new URL(l),y=Vr(f);return this.jo(t,l,h,r,y).then(v=>(D(Ds,"Received RPC '".concat(t,"' ").concat(a,": "),v),v),v=>{throw ae(Ds,"RPC '".concat(t,"' ").concat(a," failed with error: "),v,"url: ",l,"request:",r),v})}Jo(t,e,r,i,o,a){return this.Wo(t,e,r,i,o)}zo(t,e,r){t["X-Goog-Api-Client"]=function(){return"gl-js/ fire/"+sn}(),t["Content-Type"]="text/plain",this.databaseInfo.appId&&(t["X-Firebase-GMPID"]=this.databaseInfo.appId),e&&e.headers.forEach((i,o)=>t[o]=i),r&&r.headers.forEach((i,o)=>t[o]=i)}Go(t,e){let r=Im[t];return"".concat(this.$o,"/v1/").concat(e,":").concat(r)}terminate(){}};var qo=class{constructor(t){this.Ho=t.Ho,this.Yo=t.Yo}Zo(t){this.Xo=t}e_(t){this.t_=t}n_(t){this.r_=t}onMessage(t){this.i_=t}close(){this.Yo()}send(t){this.Ho(t)}s_(){this.Xo()}o_(){this.t_()}__(t){this.r_(t)}a_(t){this.i_(t)}};var yt="WebChannelConnection",jo=class extends $o{constructor(t){super(t),this.u_=[],this.forceLongPolling=t.forceLongPolling,this.autoDetectLongPolling=t.autoDetectLongPolling,this.useFetchStreams=t.useFetchStreams,this.longPollingOptions=t.longPollingOptions}jo(t,e,r,i,o){let a=Uo();return new Promise((l,h)=>{let f=new Ss;f.setWithCredentials(!0),f.listenOnce(xs.COMPLETE,()=>{try{switch(f.getLastErrorCode()){case On.NO_ERROR:let v=f.getResponseJson();D(yt,"XHR for RPC '".concat(t,"' ").concat(a," received:"),JSON.stringify(v)),l(v);break;case On.TIMEOUT:D(yt,"RPC '".concat(t,"' ").concat(a," timed out")),h(new O(V.DEADLINE_EXCEEDED,"Request time out"));break;case On.HTTP_ERROR:let b=f.getStatus();if(D(yt,"RPC '".concat(t,"' ").concat(a," failed with status:"),b,"response text:",f.getResponseText()),b>0){let k=f.getResponseJson();Array.isArray(k)&&(k=k[0]);let S=k==null?void 0:k.error;if(S&&S.status&&S.message){let R=function(F){let N=F.toLowerCase().replace(/_/g,"-");return Object.values(V).indexOf(N)>=0?N:V.UNKNOWN}(S.status);h(new O(R,S.message))}else h(new O(V.UNKNOWN,"Server responded with status "+f.getStatus()))}else h(new O(V.UNAVAILABLE,"Connection failed."));break;default:B(9055,{c_:t,streamId:a,l_:f.getLastErrorCode(),h_:f.getLastError()})}}finally{D(yt,"RPC '".concat(t,"' ").concat(a," completed."))}});let y=JSON.stringify(i);D(yt,"RPC '".concat(t,"' ").concat(a," sending request:"),i),f.send(e,"POST",y,r,15)})}P_(t,e,r){let i=Uo(),o=[this.$o,"/","google.firestore.v1.Firestore","/",t,"/channel"],a=Rs(),l=Ps(),h={httpSessionIdParam:"gsessionid",initMessageHeaders:{},messageUrlParams:{database:"projects/".concat(this.databaseId.projectId,"/databases/").concat(this.databaseId.database)},sendRawJson:!0,supportsCrossDomainXhr:!0,internalChannelParams:{forwardChannelRequestTimeoutMs:6e5},forceLongPolling:this.forceLongPolling,detectBufferingProxy:this.autoDetectLongPolling},f=this.longPollingOptions.timeoutSeconds;f!==void 0&&(h.longPollingTimeout=Math.round(1e3*f)),this.useFetchStreams&&(h.useFetchStreams=!0),this.zo(h.initMessageHeaders,e,r),h.encodeInitMessageHeaders=!0;let y=o.join("");D(yt,"Creating RPC '".concat(t,"' stream ").concat(i,": ").concat(y),h);let v=a.createWebChannel(y,h);this.T_(v);let b=!1,k=!1,S=new qo({Ho:x=>{k?D(yt,"Not sending because RPC '".concat(t,"' stream ").concat(i," is closed:"),x):(b||(D(yt,"Opening RPC '".concat(t,"' stream ").concat(i," transport.")),v.open(),b=!0),D(yt,"RPC '".concat(t,"' stream ").concat(i," sending:"),x),v.send(x))},Yo:()=>v.close()}),R=(x,F,N)=>{x.listen(F,L=>{try{N(L)}catch(Q){setTimeout(()=>{throw Q},0)}})};return R(v,Ce.EventType.OPEN,()=>{k||(D(yt,"RPC '".concat(t,"' stream ").concat(i," transport opened.")),S.s_())}),R(v,Ce.EventType.CLOSE,()=>{k||(k=!0,D(yt,"RPC '".concat(t,"' stream ").concat(i," transport closed")),S.__(),this.I_(v))}),R(v,Ce.EventType.ERROR,x=>{k||(k=!0,ae(yt,"RPC '".concat(t,"' stream ").concat(i," transport errored. Name:"),x.name,"Message:",x.message),S.__(new O(V.UNAVAILABLE,"The operation could not be completed")))}),R(v,Ce.EventType.MESSAGE,x=>{var F;if(!k){let N=x.data[0];Z(!!N,16349);let L=N,Q=(L==null?void 0:L.error)||((F=L[0])===null||F===void 0?void 0:F.error);if(Q){D(yt,"RPC '".concat(t,"' stream ").concat(i," received error:"),Q);let lt=Q.status,H=function(g){let _=rt[g];if(_!==void 0)return th(_)}(lt),E=Q.message;H===void 0&&(H=V.INTERNAL,E="Unknown error status: "+lt+" with message "+Q.message),k=!0,S.__(new O(H,E)),v.close()}else D(yt,"RPC '".concat(t,"' stream ").concat(i," received:"),N),S.a_(N)}}),R(l,ks.STAT_EVENT,x=>{x.stat===Fr.PROXY?D(yt,"RPC '".concat(t,"' stream ").concat(i," detected buffering proxy")):x.stat===Fr.NOPROXY&&D(yt,"RPC '".concat(t,"' stream ").concat(i," detected no buffering proxy"))}),setTimeout(()=>{S.o_()},0),S}terminate(){this.u_.forEach(t=>t.close()),this.u_=[]}T_(t){this.u_.push(t)}I_(t){this.u_=this.u_.filter(e=>e===t)}};function Ns(){return typeof document!="undefined"?document:null}function lh(n){return new ho(n,!0)}var ci=class{constructor(t,e,r=1e3,i=1.5,o=6e4){this.Fi=t,this.timerId=e,this.d_=r,this.E_=i,this.A_=o,this.R_=0,this.V_=null,this.m_=Date.now(),this.reset()}reset(){this.R_=0}f_(){this.R_=this.A_}g_(t){this.cancel();let e=Math.floor(this.R_+this.p_()),r=Math.max(0,Date.now()-this.m_),i=Math.max(0,e-r);i>0&&D("ExponentialBackoff","Backing off for ".concat(i," ms (base delay: ").concat(this.R_," ms, delay with jitter: ").concat(e," ms, last attempt: ").concat(r," ms ago)")),this.V_=this.Fi.enqueueAfterDelay(this.timerId,i,()=>(this.m_=Date.now(),t())),this.R_*=this.E_,this.R_<this.d_&&(this.R_=this.d_),this.R_>this.A_&&(this.R_=this.A_)}y_(){this.V_!==null&&(this.V_.skipDelay(),this.V_=null)}cancel(){this.V_!==null&&(this.V_.cancel(),this.V_=null)}p_(){return(Math.random()-.5)*this.R_}};var tl="PersistentStream",zo=class{constructor(t,e,r,i,o,a,l,h){this.Fi=t,this.w_=r,this.S_=i,this.connection=o,this.authCredentialsProvider=a,this.appCheckCredentialsProvider=l,this.listener=h,this.state=0,this.b_=0,this.D_=null,this.v_=null,this.stream=null,this.C_=0,this.F_=new ci(t,e)}M_(){return this.state===1||this.state===5||this.x_()}x_(){return this.state===2||this.state===3}start(){this.C_=0,this.state!==4?this.auth():this.O_()}async stop(){this.M_()&&await this.close(0)}N_(){this.state=0,this.F_.reset()}B_(){this.x_()&&this.D_===null&&(this.D_=this.Fi.enqueueAfterDelay(this.w_,6e4,()=>this.L_()))}k_(t){this.q_(),this.stream.send(t)}async L_(){if(this.x_())return this.close(0)}q_(){this.D_&&(this.D_.cancel(),this.D_=null)}Q_(){this.v_&&(this.v_.cancel(),this.v_=null)}async close(t,e){this.q_(),this.Q_(),this.F_.cancel(),this.b_++,t!==4?this.F_.reset():e&&e.code===V.RESOURCE_EXHAUSTED?(Ht(e.toString()),Ht("Using maximum backoff delay to prevent overloading the backend."),this.F_.f_()):e&&e.code===V.UNAUTHENTICATED&&this.state!==3&&(this.authCredentialsProvider.invalidateToken(),this.appCheckCredentialsProvider.invalidateToken()),this.stream!==null&&(this.U_(),this.stream.close(),this.stream=null),this.state=t,await this.listener.n_(e)}U_(){}auth(){this.state=1;let t=this.K_(this.b_),e=this.b_;Promise.all([this.authCredentialsProvider.getToken(),this.appCheckCredentialsProvider.getToken()]).then(([r,i])=>{this.b_===e&&this.W_(r,i)},r=>{t(()=>{let i=new O(V.UNKNOWN,"Fetching auth token failed: "+r.message);return this.G_(i)})})}W_(t,e){let r=this.K_(this.b_);this.stream=this.z_(t,e),this.stream.Zo(()=>{r(()=>this.listener.Zo())}),this.stream.e_(()=>{r(()=>(this.state=2,this.v_=this.Fi.enqueueAfterDelay(this.S_,1e4,()=>(this.x_()&&(this.state=3),Promise.resolve())),this.listener.e_()))}),this.stream.n_(i=>{r(()=>this.G_(i))}),this.stream.onMessage(i=>{r(()=>++this.C_==1?this.j_(i):this.onNext(i))})}O_(){this.state=5,this.F_.g_(async()=>{this.state=0,this.start()})}G_(t){return D(tl,"close with error: ".concat(t)),this.stream=null,this.close(4,t)}K_(t){return e=>{this.Fi.enqueueAndForget(()=>this.b_===t?e():(D(tl,"stream callback skipped by getCloseGuardedDispatcher."),Promise.resolve()))}}},Go=class extends zo{constructor(t,e,r,i,o,a){super(t,"listen_stream_connection_backoff","listen_stream_idle","health_check_timeout",e,r,i,a),this.serializer=o}z_(t,e){return this.connection.P_("Listen",t,e)}j_(t){return this.onNext(t)}onNext(t){this.F_.reset();let e=om(this.serializer,t),r=function(o){if(!("targetChange"in o))return U.min();let a=o.targetChange;return a.targetIds&&a.targetIds.length?U.min():a.readTime?Me(a.readTime):U.min()}(t);return this.listener.J_(e,r)}H_(t){let e={};e.database=Wu(this.serializer),e.addTarget=function(o,a){let l,h=a.target;if(l=ro(h)?{documents:am(o,h)}:{query:cm(o,h).Vt},l.targetId=a.targetId,a.resumeToken.approximateByteSize()>0){l.resumeToken=rm(o,a.resumeToken);let f=fo(o,a.expectedCount);f!==null&&(l.expectedCount=f)}else if(a.snapshotVersion.compareTo(U.min())>0){l.readTime=nm(o,a.snapshotVersion.toTimestamp());let f=fo(o,a.expectedCount);f!==null&&(l.expectedCount=f)}return l}(this.serializer,t);let r=lm(this.serializer,t);r&&(e.labels=r),this.k_(e)}Y_(t){let e={};e.database=Wu(this.serializer),e.removeTarget=t,this.k_(e)}};var Ko=class{},Ho=class extends Ko{constructor(t,e,r,i){super(),this.authCredentials=t,this.appCheckCredentials=e,this.connection=r,this.serializer=i,this.ra=!1}ia(){if(this.ra)throw new O(V.FAILED_PRECONDITION,"The client has already been terminated.")}Wo(t,e,r,i){return this.ia(),Promise.all([this.authCredentials.getToken(),this.appCheckCredentials.getToken()]).then(([o,a])=>this.connection.Wo(t,po(e,r),i,o,a)).catch(o=>{throw o.name==="FirebaseError"?(o.code===V.UNAUTHENTICATED&&(this.authCredentials.invalidateToken(),this.appCheckCredentials.invalidateToken()),o):new O(V.UNKNOWN,o.toString())})}Jo(t,e,r,i,o){return this.ia(),Promise.all([this.authCredentials.getToken(),this.appCheckCredentials.getToken()]).then(([a,l])=>this.connection.Jo(t,po(e,r),i,a,l,o)).catch(a=>{throw a.name==="FirebaseError"?(a.code===V.UNAUTHENTICATED&&(this.authCredentials.invalidateToken(),this.appCheckCredentials.invalidateToken()),a):new O(V.UNKNOWN,a.toString())})}terminate(){this.ra=!0,this.connection.terminate()}},Wo=class{constructor(t,e){this.asyncQueue=t,this.onlineStateHandler=e,this.state="Unknown",this.sa=0,this.oa=null,this._a=!0}aa(){this.sa===0&&(this.ua("Unknown"),this.oa=this.asyncQueue.enqueueAfterDelay("online_state_timeout",1e4,()=>(this.oa=null,this.ca("Backend didn't respond within 10 seconds."),this.ua("Offline"),Promise.resolve())))}la(t){this.state==="Online"?this.ua("Unknown"):(this.sa++,this.sa>=1&&(this.ha(),this.ca("Connection failed 1 times. Most recent error: ".concat(t.toString())),this.ua("Offline")))}set(t){this.ha(),this.sa=0,t==="Online"&&(this._a=!1),this.ua(t)}ua(t){t!==this.state&&(this.state=t,this.onlineStateHandler(t))}ca(t){let e="Could not reach Cloud Firestore backend. ".concat(t,"\nThis typically indicates that your device does not have a healthy Internet connection at the moment. The client will operate in offline mode until it is able to successfully connect to the backend.");this._a?(Ht(e),this._a=!1):D("OnlineStateTracker",e)}ha(){this.oa!==null&&(this.oa.cancel(),this.oa=null)}};var en="RemoteStore",Qo=class{constructor(t,e,r,i,o){this.localStore=t,this.datastore=e,this.asyncQueue=r,this.remoteSyncer={},this.Pa=[],this.Ta=new Map,this.Ia=new Set,this.da=[],this.Ea=o,this.Ea.xo(a=>{r.enqueueAndForget(async()=>{cr(this)&&(D(en,"Restarting streams for network reachability change."),await async function(h){let f=z(h);f.Ia.add(4),await ar(f),f.Aa.set("Unknown"),f.Ia.delete(4),await Ti(f)}(this))})}),this.Aa=new Wo(r,i)}};async function Ti(n){if(cr(n))for(let t of n.da)await t(!0)}async function ar(n){for(let t of n.da)await t(!1)}function hh(n,t){let e=z(n);e.Ta.has(t.targetId)||(e.Ta.set(t.targetId,t),ba(e)?wa(e):an(e).x_()&&va(e,t))}function _a(n,t){let e=z(n),r=an(e);e.Ta.delete(t),r.x_()&&dh(e,t),e.Ta.size===0&&(r.x_()?r.B_():cr(e)&&e.Aa.set("Unknown"))}function va(n,t){if(n.Ra.$e(t.targetId),t.resumeToken.approximateByteSize()>0||t.snapshotVersion.compareTo(U.min())>0){let e=n.remoteSyncer.getRemoteKeysForTarget(t.targetId).size;t=t.withExpectedCount(e)}an(n).H_(t)}function dh(n,t){n.Ra.$e(t),an(n).Y_(t)}function wa(n){n.Ra=new lo({getRemoteKeysForTarget:t=>n.remoteSyncer.getRemoteKeysForTarget(t),Et:t=>n.Ta.get(t)||null,lt:()=>n.datastore.serializer.databaseId}),an(n).start(),n.Aa.aa()}function ba(n){return cr(n)&&!an(n).M_()&&n.Ta.size>0}function cr(n){return z(n).Ia.size===0}function fh(n){n.Ra=void 0}async function Tm(n){n.Aa.set("Online")}async function Am(n){n.Ta.forEach((t,e)=>{va(n,t)})}async function Sm(n,t){fh(n),ba(n)?(n.Aa.la(t),wa(n)):n.Aa.set("Unknown")}async function xm(n,t,e){if(n.Aa.set("Online"),t instanceof ei&&t.state===2&&t.cause)try{await async function(i,o){let a=o.cause;for(let l of o.targetIds)i.Ta.has(l)&&(await i.remoteSyncer.rejectListen(l,a),i.Ta.delete(l),i.Ra.removeTarget(l))}(n,t)}catch(r){D(en,"Failed to remove targets %s: %s ",t.targetIds.join(","),r),await el(n,r)}else if(t instanceof Fe?n.Ra.Ye(t):t instanceof ti?n.Ra.it(t):n.Ra.et(t),!e.isEqual(U.min()))try{let r=await uh(n.localStore);e.compareTo(r)>=0&&await function(o,a){let l=o.Ra.Pt(a);return l.targetChanges.forEach((h,f)=>{if(h.resumeToken.approximateByteSize()>0){let y=o.Ta.get(f);y&&o.Ta.set(f,y.withResumeToken(h.resumeToken,a))}}),l.targetMismatches.forEach((h,f)=>{let y=o.Ta.get(h);if(!y)return;o.Ta.set(h,y.withResumeToken(_t.EMPTY_BYTE_STRING,y.snapshotVersion)),dh(o,h);let v=new Yn(y.target,h,f,y.sequenceNumber);va(o,v)}),o.remoteSyncer.applyRemoteEvent(l)}(n,e)}catch(r){D(en,"Failed to raise snapshot:",r),await el(n,r)}}async function el(n,t,e){if(!on(t))throw t;n.Ia.add(1),await ar(n),n.Aa.set("Offline"),e||(e=()=>uh(n.localStore)),n.asyncQueue.enqueueRetryable(async()=>{D(en,"Retrying IndexedDB access"),await e(),n.Ia.delete(1),await Ti(n)})}async function nl(n,t){let e=z(n);e.asyncQueue.verifyOperationInProgress(),D(en,"RemoteStore received new credentials");let r=cr(e);e.Ia.add(3),await ar(e),r&&e.Aa.set("Unknown"),await e.remoteSyncer.handleCredentialChange(t),e.Ia.delete(3),await Ti(e)}async function km(n,t){let e=z(n);t?(e.Ia.delete(2),await Ti(e)):t||(e.Ia.add(2),await ar(e),e.Aa.set("Unknown"))}function an(n){return n.Va||(n.Va=function(e,r,i){let o=z(e);return o.ia(),new Go(r,o.connection,o.authCredentials,o.appCheckCredentials,o.serializer,i)}(n.datastore,n.asyncQueue,{Zo:Tm.bind(null,n),e_:Am.bind(null,n),n_:Sm.bind(null,n),J_:xm.bind(null,n)}),n.da.push(async t=>{t?(n.Va.N_(),ba(n)?wa(n):n.Aa.set("Unknown")):(await n.Va.stop(),fh(n))})),n.Va}var Jo=class n{constructor(t,e,r,i,o){this.asyncQueue=t,this.timerId=e,this.targetTimeMs=r,this.op=i,this.removalCallback=o,this.deferred=new oe,this.then=this.deferred.promise.then.bind(this.deferred.promise),this.deferred.promise.catch(a=>{})}get promise(){return this.deferred.promise}static createAndSchedule(t,e,r,i,o){let a=Date.now()+r,l=new n(t,e,a,i,o);return l.start(r),l}start(t){this.timerHandle=setTimeout(()=>this.handleDelayElapsed(),t)}skipDelay(){return this.handleDelayElapsed()}cancel(t){this.timerHandle!==null&&(this.clearTimeout(),this.deferred.reject(new O(V.CANCELLED,"Operation cancelled"+(t?": "+t:""))))}handleDelayElapsed(){this.asyncQueue.enqueueAndForget(()=>this.timerHandle!==null?(this.clearTimeout(),this.op().then(t=>this.deferred.resolve(t))):Promise.resolve())}clearTimeout(){this.timerHandle!==null&&(this.removalCallback(this),clearTimeout(this.timerHandle),this.timerHandle=null)}};function ph(n,t){if(Ht("AsyncQueue","".concat(t,": ").concat(n)),on(n))return new O(V.UNAVAILABLE,"".concat(t,": ").concat(n));throw n}var ui=class n{static emptySet(t){return new n(t.comparator)}constructor(t){this.comparator=t?(e,r)=>t(e,r)||M.comparator(e.key,r.key):(e,r)=>M.comparator(e.key,r.key),this.keyedMap=Ln(),this.sortedSet=new nt(this.comparator)}has(t){return this.keyedMap.get(t)!=null}get(t){return this.keyedMap.get(t)}first(){return this.sortedSet.minKey()}last(){return this.sortedSet.maxKey()}isEmpty(){return this.sortedSet.isEmpty()}indexOf(t){let e=this.keyedMap.get(t);return e?this.sortedSet.indexOf(e):-1}get size(){return this.sortedSet.size}forEach(t){this.sortedSet.inorderTraversal((e,r)=>(t(e),!1))}add(t){let e=this.delete(t.key);return e.copy(e.keyedMap.insert(t.key,t),e.sortedSet.insert(t,null))}delete(t){let e=this.get(t);return e?this.copy(this.keyedMap.remove(t),this.sortedSet.remove(e)):this}isEqual(t){if(!(t instanceof n)||this.size!==t.size)return!1;let e=this.sortedSet.getIterator(),r=t.sortedSet.getIterator();for(;e.hasNext();){let i=e.getNext().key,o=r.getNext().key;if(!i.isEqual(o))return!1}return!0}toString(){let t=[];return this.forEach(e=>{t.push(e.toString())}),t.length===0?"DocumentSet ()":"DocumentSet (\n  "+t.join("  \n")+"\n)"}copy(t,e){let r=new n;return r.comparator=this.comparator,r.keyedMap=t,r.sortedSet=e,r}};var li=class{constructor(){this.fa=new nt(M.comparator)}track(t){let e=t.doc.key,r=this.fa.get(e);r?t.type!==0&&r.type===3?this.fa=this.fa.insert(e,t):t.type===3&&r.type!==1?this.fa=this.fa.insert(e,{type:r.type,doc:t.doc}):t.type===2&&r.type===2?this.fa=this.fa.insert(e,{type:2,doc:t.doc}):t.type===2&&r.type===0?this.fa=this.fa.insert(e,{type:0,doc:t.doc}):t.type===1&&r.type===0?this.fa=this.fa.remove(e):t.type===1&&r.type===2?this.fa=this.fa.insert(e,{type:1,doc:r.doc}):t.type===0&&r.type===1?this.fa=this.fa.insert(e,{type:2,doc:t.doc}):B(63341,{At:t,ga:r}):this.fa=this.fa.insert(e,t)}pa(){let t=[];return this.fa.inorderTraversal((e,r)=>{t.push(r)}),t}},nn=class n{constructor(t,e,r,i,o,a,l,h,f){this.query=t,this.docs=e,this.oldDocs=r,this.docChanges=i,this.mutatedKeys=o,this.fromCache=a,this.syncStateChanged=l,this.excludesMetadataChanges=h,this.hasCachedResults=f}static fromInitialDocuments(t,e,r,i,o){let a=[];return e.forEach(l=>{a.push({type:0,doc:l})}),new n(t,e,ui.emptySet(e),a,r,i,!0,!1,o)}get hasPendingWrites(){return!this.mutatedKeys.isEmpty()}isEqual(t){if(!(this.fromCache===t.fromCache&&this.hasCachedResults===t.hasCachedResults&&this.syncStateChanged===t.syncStateChanged&&this.mutatedKeys.isEqual(t.mutatedKeys)&&Ei(this.query,t.query)&&this.docs.isEqual(t.docs)&&this.oldDocs.isEqual(t.oldDocs)))return!1;let e=this.docChanges,r=t.docChanges;if(e.length!==r.length)return!1;for(let i=0;i<e.length;i++)if(e[i].type!==r[i].type||!e[i].doc.isEqual(r[i].doc))return!1;return!0}};var Xo=class{constructor(){this.ya=void 0,this.wa=[]}Sa(){return this.wa.some(t=>t.ba())}},Yo=class{constructor(){this.queries=rl(),this.onlineState="Unknown",this.Da=new Set}terminate(){(function(e,r){let i=z(e),o=i.queries;i.queries=rl(),o.forEach((a,l)=>{for(let h of l.wa)h.onError(r)})})(this,new O(V.ABORTED,"Firestore shutting down"))}};function rl(){return new Jt(n=>Gl(n),Ei)}async function Pm(n,t){let e=z(n),r=3,i=t.query,o=e.queries.get(i);o?!o.Sa()&&t.ba()&&(r=2):(o=new Xo,r=t.ba()?0:1);try{switch(r){case 0:o.ya=await e.onListen(i,!0);break;case 1:o.ya=await e.onListen(i,!1);break;case 2:await e.onFirstRemoteStoreListen(i)}}catch(a){let l=ph(a,"Initialization of query '".concat(De(t.query),"' failed"));return void t.onError(l)}e.queries.set(i,o),o.wa.push(t),t.va(e.onlineState),o.ya&&t.Ca(o.ya)&&Ea(e)}async function Rm(n,t){let e=z(n),r=t.query,i=3,o=e.queries.get(r);if(o){let a=o.wa.indexOf(t);a>=0&&(o.wa.splice(a,1),o.wa.length===0?i=t.ba()?0:1:!o.Sa()&&t.ba()&&(i=2))}switch(i){case 0:return e.queries.delete(r),e.onUnlisten(r,!0);case 1:return e.queries.delete(r),e.onUnlisten(r,!1);case 2:return e.onLastRemoteStoreUnlisten(r);default:return}}function Cm(n,t){let e=z(n),r=!1;for(let i of t){let o=i.query,a=e.queries.get(o);if(a){for(let l of a.wa)l.Ca(i)&&(r=!0);a.ya=i}}r&&Ea(e)}function Vm(n,t,e){let r=z(n),i=r.queries.get(t);if(i)for(let o of i.wa)o.onError(e);r.queries.delete(t)}function Ea(n){n.Da.forEach(t=>{t.next()})}var Zo,il;(il=Zo||(Zo={})).Fa="default",il.Cache="cache";var ta=class{constructor(t,e,r){this.query=t,this.Ma=e,this.xa=!1,this.Oa=null,this.onlineState="Unknown",this.options=r||{}}Ca(t){if(!this.options.includeMetadataChanges){let r=[];for(let i of t.docChanges)i.type!==3&&r.push(i);t=new nn(t.query,t.docs,t.oldDocs,r,t.mutatedKeys,t.fromCache,t.syncStateChanged,!0,t.hasCachedResults)}let e=!1;return this.xa?this.Na(t)&&(this.Ma.next(t),e=!0):this.Ba(t,this.onlineState)&&(this.La(t),e=!0),this.Oa=t,e}onError(t){this.Ma.error(t)}va(t){this.onlineState=t;let e=!1;return this.Oa&&!this.xa&&this.Ba(this.Oa,t)&&(this.La(this.Oa),e=!0),e}Ba(t,e){if(!t.fromCache||!this.ba())return!0;let r=e!=="Offline";return(!this.options.ka||!r)&&(!t.docs.isEmpty()||t.hasCachedResults||e==="Offline")}Na(t){if(t.docChanges.length>0)return!0;let e=this.Oa&&this.Oa.hasPendingWrites!==t.hasPendingWrites;return!(!t.syncStateChanged&&!e)&&this.options.includeMetadataChanges===!0}La(t){t=nn.fromInitialDocuments(t.query,t.docs,t.mutatedKeys,t.fromCache,t.hasCachedResults),this.xa=!0,this.Ma.next(t)}ba(){return this.options.source!==Zo.Cache}};var hi=class{constructor(t){this.key=t}},di=class{constructor(t){this.key=t}},ea=class{constructor(t,e){this.query=t,this.Ha=e,this.Ya=null,this.hasCachedResults=!1,this.current=!1,this.Za=G(),this.mutatedKeys=G(),this.Xa=Kl(t),this.eu=new ui(this.Xa)}get tu(){return this.Ha}nu(t,e){let r=e?e.ru:new li,i=e?e.eu:this.eu,o=e?e.mutatedKeys:this.mutatedKeys,a=i,l=!1,h=this.query.limitType==="F"&&i.size===this.query.limit?i.last():null,f=this.query.limitType==="L"&&i.size===this.query.limit?i.first():null;if(t.inorderTraversal((y,v)=>{let b=i.get(y),k=Ii(this.query,v)?v:null,S=!!b&&this.mutatedKeys.has(b.key),R=!!k&&(k.hasLocalMutations||this.mutatedKeys.has(k.key)&&k.hasCommittedMutations),x=!1;b&&k?b.data.isEqual(k.data)?S!==R&&(r.track({type:3,doc:k}),x=!0):this.iu(b,k)||(r.track({type:2,doc:k}),x=!0,(h&&this.Xa(k,h)>0||f&&this.Xa(k,f)<0)&&(l=!0)):!b&&k?(r.track({type:0,doc:k}),x=!0):b&&!k&&(r.track({type:1,doc:b}),x=!0,(h||f)&&(l=!0)),x&&(k?(a=a.add(k),o=R?o.add(y):o.delete(y)):(a=a.delete(y),o=o.delete(y)))}),this.query.limit!==null)for(;a.size>this.query.limit;){let y=this.query.limitType==="F"?a.last():a.first();a=a.delete(y.key),o=o.delete(y.key),r.track({type:1,doc:y})}return{eu:a,ru:r,Ds:l,mutatedKeys:o}}iu(t,e){return t.hasLocalMutations&&e.hasCommittedMutations&&!e.hasLocalMutations}applyChanges(t,e,r,i){let o=this.eu;this.eu=t.eu,this.mutatedKeys=t.mutatedKeys;let a=t.ru.pa();a.sort((y,v)=>function(k,S){let R=x=>{switch(x){case 0:return 1;case 2:case 3:return 2;case 1:return 0;default:return B(20277,{At:x})}};return R(k)-R(S)}(y.type,v.type)||this.Xa(y.doc,v.doc)),this.su(r),i=i!=null&&i;let l=e&&!i?this.ou():[],h=this.Za.size===0&&this.current&&!i?1:0,f=h!==this.Ya;return this.Ya=h,a.length!==0||f?{snapshot:new nn(this.query,t.eu,o,a,t.mutatedKeys,h===0,f,!1,!!r&&r.resumeToken.approximateByteSize()>0),_u:l}:{_u:l}}va(t){return this.current&&t==="Offline"?(this.current=!1,this.applyChanges({eu:this.eu,ru:new li,mutatedKeys:this.mutatedKeys,Ds:!1},!1)):{_u:[]}}au(t){return!this.Ha.has(t)&&!!this.eu.has(t)&&!this.eu.get(t).hasLocalMutations}su(t){t&&(t.addedDocuments.forEach(e=>this.Ha=this.Ha.add(e)),t.modifiedDocuments.forEach(e=>{}),t.removedDocuments.forEach(e=>this.Ha=this.Ha.delete(e)),this.current=t.current)}ou(){if(!this.current)return[];let t=this.Za;this.Za=G(),this.eu.forEach(r=>{this.au(r.key)&&(this.Za=this.Za.add(r.key))});let e=[];return t.forEach(r=>{this.Za.has(r)||e.push(new di(r))}),this.Za.forEach(r=>{t.has(r)||e.push(new hi(r))}),e}uu(t){this.Ha=t.qs,this.Za=G();let e=this.nu(t.documents);return this.applyChanges(e,!0)}cu(){return nn.fromInitialDocuments(this.query,this.eu,this.mutatedKeys,this.Ya===0,this.hasCachedResults)}},Ia="SyncEngine",na=class{constructor(t,e,r){this.query=t,this.targetId=e,this.view=r}},ra=class{constructor(t){this.key=t,this.lu=!1}},ia=class{constructor(t,e,r,i,o,a){this.localStore=t,this.remoteStore=e,this.eventManager=r,this.sharedClientState=i,this.currentUser=o,this.maxConcurrentLimboResolutions=a,this.hu={},this.Pu=new Jt(l=>Gl(l),Ei),this.Tu=new Map,this.Iu=new Set,this.du=new nt(M.comparator),this.Eu=new Map,this.Au=new tr,this.Ru={},this.Vu=new Map,this.mu=Zn.ur(),this.onlineState="Unknown",this.fu=void 0}get isPrimaryClient(){return this.fu===!0}};async function Dm(n,t,e=!0){let r=vh(n),i,o=r.Pu.get(t);return o?(r.sharedClientState.addLocalQueryTarget(o.targetId),i=o.view.cu()):i=await mh(r,t,e,!0),i}async function Nm(n,t){let e=vh(n);await mh(e,t,!0,!1)}async function mh(n,t,e,r){let i=await bm(n.localStore,Ot(t)),o=i.targetId,a=n.sharedClientState.addLocalQueryTarget(o,e),l;return r&&(l=await Om(n,t,o,a==="current",i.resumeToken)),n.isPrimaryClient&&e&&hh(n.remoteStore,i),l}async function Om(n,t,e,r,i){n.gu=(v,b,k)=>async function(R,x,F,N){let L=x.view.nu(F);L.Ds&&(L=await Yu(R.localStore,x.query,!1).then(({documents:E})=>x.view.nu(E,L)));let Q=N&&N.targetChanges.get(x.targetId),lt=N&&N.targetMismatches.get(x.targetId)!=null,H=x.view.applyChanges(L,R.isPrimaryClient,Q,lt);return ol(R,x.targetId,H._u),H.snapshot}(n,v,b,k);let o=await Yu(n.localStore,t,!0),a=new ea(t,o.qs),l=a.nu(o.documents),h=Xn.createSynthesizedTargetChangeForCurrentChange(e,r&&n.onlineState!=="Offline",i),f=a.applyChanges(l,n.isPrimaryClient,h);ol(n,e,f._u);let y=new na(t,e,a);return n.Pu.set(t,y),n.Tu.has(e)?n.Tu.get(e).push(t):n.Tu.set(e,[t]),f.snapshot}async function Lm(n,t,e){let r=z(n),i=r.Pu.get(t),o=r.Tu.get(i.targetId);if(o.length>1)return r.Tu.set(i.targetId,o.filter(a=>!Ei(a,t))),void r.Pu.delete(t);r.isPrimaryClient?(r.sharedClientState.removeLocalQueryTarget(i.targetId),r.sharedClientState.isActiveQueryTarget(i.targetId)||await Fo(r.localStore,i.targetId,!1).then(()=>{r.sharedClientState.clearQueryState(i.targetId),e&&_a(r.remoteStore,i.targetId),sa(r,i.targetId)}).catch(vi)):(sa(r,i.targetId),await Fo(r.localStore,i.targetId,!0))}async function Fm(n,t){let e=z(n),r=e.Pu.get(t),i=e.Tu.get(r.targetId);e.isPrimaryClient&&i.length===1&&(e.sharedClientState.removeLocalQueryTarget(r.targetId),_a(e.remoteStore,r.targetId))}async function gh(n,t){let e=z(n);try{let r=await vm(e.localStore,t);t.targetChanges.forEach((i,o)=>{let a=e.Eu.get(o);a&&(Z(i.addedDocuments.size+i.modifiedDocuments.size+i.removedDocuments.size<=1,22616),i.addedDocuments.size>0?a.lu=!0:i.modifiedDocuments.size>0?Z(a.lu,14607):i.removedDocuments.size>0&&(Z(a.lu,42227),a.lu=!1))}),await _h(e,r,t)}catch(r){await vi(r)}}function sl(n,t,e){let r=z(n);if(r.isPrimaryClient&&e===0||!r.isPrimaryClient&&e===1){let i=[];r.Pu.forEach((o,a)=>{let l=a.view.va(t);l.snapshot&&i.push(l.snapshot)}),function(a,l){let h=z(a);h.onlineState=l;let f=!1;h.queries.forEach((y,v)=>{for(let b of v.wa)b.va(l)&&(f=!0)}),f&&Ea(h)}(r.eventManager,t),i.length&&r.hu.J_(i),r.onlineState=t,r.isPrimaryClient&&r.sharedClientState.setOnlineState(t)}}async function Mm(n,t,e){let r=z(n);r.sharedClientState.updateQueryState(t,"rejected",e);let i=r.Eu.get(t),o=i&&i.key;if(o){let a=new nt(M.comparator);a=a.insert(o,Ct.newNoDocument(o,U.min()));let l=G().add(o),h=new Zr(U.min(),new Map,new nt($),a,l);await gh(r,h),r.du=r.du.remove(o),r.Eu.delete(t),Ta(r)}else await Fo(r.localStore,t,!1).then(()=>sa(r,t,e)).catch(vi)}function sa(n,t,e=null){n.sharedClientState.removeLocalQueryTarget(t);for(let r of n.Tu.get(t))n.Pu.delete(r),e&&n.hu.pu(r,e);n.Tu.delete(t),n.isPrimaryClient&&n.Au.zr(t).forEach(r=>{n.Au.containsKey(r)||yh(n,r)})}function yh(n,t){n.Iu.delete(t.path.canonicalString());let e=n.du.get(t);e!==null&&(_a(n.remoteStore,e),n.du=n.du.remove(t),n.Eu.delete(e),Ta(n))}function ol(n,t,e){for(let r of e)r instanceof hi?(n.Au.addReference(r.key,t),Bm(n,r)):r instanceof di?(D(Ia,"Document no longer in limbo: "+r.key),n.Au.removeReference(r.key,t),n.Au.containsKey(r.key)||yh(n,r.key)):B(19791,{yu:r})}function Bm(n,t){let e=t.key,r=e.path.canonicalString();n.du.get(e)||n.Iu.has(r)||(D(Ia,"New document in limbo: "+e),n.Iu.add(r),Ta(n))}function Ta(n){for(;n.Iu.size>0&&n.du.size<n.maxConcurrentLimboResolutions;){let t=n.Iu.values().next().value;n.Iu.delete(t);let e=new M(et.fromString(t)),r=n.mu.next();n.Eu.set(r,new ra(e)),n.du=n.du.insert(e,r),hh(n.remoteStore,new Yn(Ot(ga(e.path)),r,"TargetPurposeLimboResolution",Ge.ue))}}async function _h(n,t,e){let r=z(n),i=[],o=[],a=[];r.Pu.isEmpty()||(r.Pu.forEach((l,h)=>{a.push(r.gu(h,t,e).then(f=>{var y;if((f||e)&&r.isPrimaryClient){let v=f?!f.fromCache:(y=e==null?void 0:e.targetChanges.get(h.targetId))===null||y===void 0?void 0:y.current;r.sharedClientState.updateQueryState(h.targetId,v?"current":"not-current")}if(f){i.push(f);let v=Do.Es(h.targetId,f);o.push(v)}}))}),await Promise.all(a),r.hu.J_(i),await async function(h,f){let y=z(h);try{await y.persistence.runTransaction("notifyLocalViewChanges","readwrite",v=>P.forEach(f,b=>P.forEach(b.Is,k=>y.persistence.referenceDelegate.addReference(v,b.targetId,k)).next(()=>P.forEach(b.ds,k=>y.persistence.referenceDelegate.removeReference(v,b.targetId,k)))))}catch(v){if(!on(v))throw v;D(ya,"Failed to update sequence numbers: "+v)}for(let v of f){let b=v.targetId;if(!v.fromCache){let k=y.Fs.get(b),S=k.snapshotVersion,R=k.withLastLimboFreeSnapshotVersion(S);y.Fs=y.Fs.insert(b,R)}}}(r.localStore,o))}async function Um(n,t){let e=z(n);if(!e.currentUser.isEqual(t)){D(Ia,"User change. New user:",t.toKey());let r=await ch(e.localStore,t);e.currentUser=t,function(o,a){o.Vu.forEach(l=>{l.forEach(h=>{h.reject(new O(V.CANCELLED,a))})}),o.Vu.clear()}(e,"'waitForPendingWrites' promise is rejected due to a user change."),e.sharedClientState.handleUserChange(t,r.removedBatchIds,r.addedBatchIds),await _h(e,r.Bs)}}function $m(n,t){let e=z(n),r=e.Eu.get(t);if(r&&r.lu)return G().add(r.key);{let i=G(),o=e.Tu.get(t);if(!o)return i;for(let a of o){let l=e.Pu.get(a);i=i.unionWith(l.view.tu)}return i}}function vh(n){let t=z(n);return t.remoteStore.remoteSyncer.applyRemoteEvent=gh.bind(null,t),t.remoteStore.remoteSyncer.getRemoteKeysForTarget=$m.bind(null,t),t.remoteStore.remoteSyncer.rejectListen=Mm.bind(null,t),t.hu.J_=Cm.bind(null,t.eventManager),t.hu.pu=Vm.bind(null,t.eventManager),t}var rn=class{constructor(){this.kind="memory",this.synchronizeTabs=!1}async initialize(t){this.serializer=lh(t.databaseInfo.databaseId),this.sharedClientState=this.bu(t),this.persistence=this.Du(t),await this.persistence.start(),this.localStore=this.vu(t),this.gcScheduler=this.Cu(t,this.localStore),this.indexBackfillerScheduler=this.Fu(t,this.localStore)}Cu(t,e){return null}Fu(t,e){return null}vu(t){return _m(this.persistence,new Oo,t.initialUser,this.serializer)}Du(t){return new ii(Vo.Vi,this.serializer)}bu(t){return new Mo}async terminate(){var t,e;(t=this.gcScheduler)===null||t===void 0||t.stop(),(e=this.indexBackfillerScheduler)===null||e===void 0||e.stop(),this.sharedClientState.shutdown(),await this.persistence.shutdown()}};rn.provider={build:()=>new rn};var oa=class extends rn{constructor(t){super(),this.cacheSizeBytes=t}Cu(t,e){Z(this.persistence.referenceDelegate instanceof si,46915);let r=this.persistence.referenceDelegate.garbageCollector;return new vo(r,t.asyncQueue,e)}Du(t){let e=this.cacheSizeBytes!==void 0?xt.withCacheSize(this.cacheSizeBytes):xt.DEFAULT;return new ii(r=>si.Vi(r,e),this.serializer)}};var er=class{async initialize(t,e){this.localStore||(this.localStore=t.localStore,this.sharedClientState=t.sharedClientState,this.datastore=this.createDatastore(e),this.remoteStore=this.createRemoteStore(e),this.eventManager=this.createEventManager(e),this.syncEngine=this.createSyncEngine(e,!t.synchronizeTabs),this.sharedClientState.onlineStateHandler=r=>sl(this.syncEngine,r,1),this.remoteStore.remoteSyncer.handleCredentialChange=Um.bind(null,this.syncEngine),await km(this.remoteStore,this.syncEngine.isPrimaryClient))}createEventManager(t){return function(){return new Yo}()}createDatastore(t){let e=lh(t.databaseInfo.databaseId),r=function(o){return new jo(o)}(t.databaseInfo);return function(o,a,l,h){return new Ho(o,a,l,h)}(t.authCredentials,t.appCheckCredentials,r,e)}createRemoteStore(t){return function(r,i,o,a,l){return new Qo(r,i,o,a,l)}(this.localStore,this.datastore,t.asyncQueue,e=>sl(this.syncEngine,e,0),function(){return ai.C()?new ai:new Bo}())}createSyncEngine(t,e){return function(i,o,a,l,h,f,y){let v=new ia(i,o,a,l,h,f);return y&&(v.fu=!0),v}(this.localStore,this.remoteStore,this.eventManager,this.sharedClientState,t.initialUser,t.maxConcurrentLimboResolutions,e)}async terminate(){var t,e;await async function(i){let o=z(i);D(en,"RemoteStore shutting down."),o.Ia.add(5),await ar(o),o.Ea.shutdown(),o.Aa.set("Unknown")}(this.remoteStore),(t=this.datastore)===null||t===void 0||t.terminate(),(e=this.eventManager)===null||e===void 0||e.terminate()}};er.provider={build:()=>new er};var aa=class{constructor(t){this.observer=t,this.muted=!1}next(t){this.muted||this.observer.next&&this.xu(this.observer.next,t)}error(t){this.muted||(this.observer.error?this.xu(this.observer.error,t):Ht("Uncaught Error in snapshot listener:",t.toString()))}Ou(){this.muted=!0}xu(t,e){setTimeout(()=>{this.muted||t(e)},0)}};var le="FirestoreClient",ca=class{constructor(t,e,r,i,o){this.authCredentials=t,this.appCheckCredentials=e,this.asyncQueue=r,this.databaseInfo=i,this.user=ct.UNAUTHENTICATED,this.clientId=qn.newId(),this.authCredentialListener=()=>Promise.resolve(),this.appCheckCredentialListener=()=>Promise.resolve(),this._uninitializedComponentsProvider=o,this.authCredentials.start(r,async a=>{D(le,"Received user=",a.uid),await this.authCredentialListener(a),this.user=a}),this.appCheckCredentials.start(r,a=>(D(le,"Received new app check token=",a),this.appCheckCredentialListener(a,this.user)))}get configuration(){return{asyncQueue:this.asyncQueue,databaseInfo:this.databaseInfo,clientId:this.clientId,authCredentials:this.authCredentials,appCheckCredentials:this.appCheckCredentials,initialUser:this.user,maxConcurrentLimboResolutions:100}}setCredentialChangeListener(t){this.authCredentialListener=t}setAppCheckTokenChangeListener(t){this.appCheckCredentialListener=t}terminate(){this.asyncQueue.enterRestrictedMode();let t=new oe;return this.asyncQueue.enqueueAndForgetEvenWhileRestricted(async()=>{try{this._onlineComponents&&await this._onlineComponents.terminate(),this._offlineComponents&&await this._offlineComponents.terminate(),this.authCredentials.shutdown(),this.appCheckCredentials.shutdown(),t.resolve()}catch(e){let r=ph(e,"Failed to shutdown persistence");t.reject(r)}}),t.promise}};async function Os(n,t){n.asyncQueue.verifyOperationInProgress(),D(le,"Initializing OfflineComponentProvider");let e=n.configuration;await t.initialize(e);let r=e.initialUser;n.setCredentialChangeListener(async i=>{r.isEqual(i)||(await ch(t.localStore,i),r=i)}),t.persistence.setDatabaseDeletedListener(()=>{ae("Terminating Firestore due to IndexedDb database deletion"),n.terminate().then(()=>{D("Terminating Firestore due to IndexedDb database deletion completed successfully")}).catch(i=>{ae("Terminating Firestore due to IndexedDb database deletion failed",i)})}),n._offlineComponents=t}async function al(n,t){n.asyncQueue.verifyOperationInProgress();let e=await qm(n);D(le,"Initializing OnlineComponentProvider"),await t.initialize(e,n.configuration),n.setCredentialChangeListener(r=>nl(t.remoteStore,r)),n.setAppCheckTokenChangeListener((r,i)=>nl(t.remoteStore,i)),n._onlineComponents=t}async function qm(n){if(!n._offlineComponents)if(n._uninitializedComponentsProvider){D(le,"Using user provided OfflineComponentProvider");try{await Os(n,n._uninitializedComponentsProvider._offline)}catch(t){let e=t;if(!function(i){return i.name==="FirebaseError"?i.code===V.FAILED_PRECONDITION||i.code===V.UNIMPLEMENTED:!(typeof DOMException!="undefined"&&i instanceof DOMException)||i.code===22||i.code===20||i.code===11}(e))throw e;ae("Error using user provided cache. Falling back to memory cache: "+e),await Os(n,new rn)}}else D(le,"Using default OfflineComponentProvider"),await Os(n,new oa(void 0));return n._offlineComponents}async function jm(n){return n._onlineComponents||(n._uninitializedComponentsProvider?(D(le,"Using user provided OnlineComponentProvider"),await al(n,n._uninitializedComponentsProvider._online)):(D(le,"Using default OnlineComponentProvider"),await al(n,new er))),n._onlineComponents}async function cl(n){let t=await jm(n),e=t.eventManager;return e.onListen=Dm.bind(null,t.syncEngine),e.onUnlisten=Lm.bind(null,t.syncEngine),e.onFirstRemoteStoreListen=Nm.bind(null,t.syncEngine),e.onLastRemoteStoreUnlisten=Fm.bind(null,t.syncEngine),e}function wh(n){let t={};return n.timeoutSeconds!==void 0&&(t.timeoutSeconds=n.timeoutSeconds),t}var ul=new Map;var bh="firestore.googleapis.com",ll=!0,fi=class{constructor(t){var e,r;if(t.host===void 0){if(t.ssl!==void 0)throw new O(V.INVALID_ARGUMENT,"Can't provide ssl option if host option is not set");this.host=bh,this.ssl=ll}else this.host=t.host,this.ssl=(e=t.ssl)!==null&&e!==void 0?e:ll;if(this.isUsingEmulator=t.emulatorOptions!==void 0,this.credentials=t.credentials,this.ignoreUndefinedProperties=!!t.ignoreUndefinedProperties,this.localCache=t.localCache,t.cacheSizeBytes===void 0)this.cacheSizeBytes=ah;else{if(t.cacheSizeBytes!==-1&&t.cacheSizeBytes<mm)throw new O(V.INVALID_ARGUMENT,"cacheSizeBytes must be at least 1048576");this.cacheSizeBytes=t.cacheSizeBytes}lp("experimentalForceLongPolling",t.experimentalForceLongPolling,"experimentalAutoDetectLongPolling",t.experimentalAutoDetectLongPolling),this.experimentalForceLongPolling=!!t.experimentalForceLongPolling,this.experimentalForceLongPolling?this.experimentalAutoDetectLongPolling=!1:t.experimentalAutoDetectLongPolling===void 0?this.experimentalAutoDetectLongPolling=!0:this.experimentalAutoDetectLongPolling=!!t.experimentalAutoDetectLongPolling,this.experimentalLongPollingOptions=wh((r=t.experimentalLongPollingOptions)!==null&&r!==void 0?r:{}),function(o){if(o.timeoutSeconds!==void 0){if(isNaN(o.timeoutSeconds))throw new O(V.INVALID_ARGUMENT,"invalid long polling timeout: ".concat(o.timeoutSeconds," (must not be NaN)"));if(o.timeoutSeconds<5)throw new O(V.INVALID_ARGUMENT,"invalid long polling timeout: ".concat(o.timeoutSeconds," (minimum allowed value is 5)"));if(o.timeoutSeconds>30)throw new O(V.INVALID_ARGUMENT,"invalid long polling timeout: ".concat(o.timeoutSeconds," (maximum allowed value is 30)"))}}(this.experimentalLongPollingOptions),this.useFetchStreams=!!t.useFetchStreams}isEqual(t){return this.host===t.host&&this.ssl===t.ssl&&this.credentials===t.credentials&&this.cacheSizeBytes===t.cacheSizeBytes&&this.experimentalForceLongPolling===t.experimentalForceLongPolling&&this.experimentalAutoDetectLongPolling===t.experimentalAutoDetectLongPolling&&function(r,i){return r.timeoutSeconds===i.timeoutSeconds}(this.experimentalLongPollingOptions,t.experimentalLongPollingOptions)&&this.ignoreUndefinedProperties===t.ignoreUndefinedProperties&&this.useFetchStreams===t.useFetchStreams}},nr=class{constructor(t,e,r,i){this._authCredentials=t,this._appCheckCredentials=e,this._databaseId=r,this._app=i,this.type="firestore-lite",this._persistenceKey="(lite)",this._settings=new fi({}),this._settingsFrozen=!1,this._emulatorOptions={},this._terminateTask="notTerminated"}get app(){if(!this._app)throw new O(V.FAILED_PRECONDITION,"Firestore was not initialized using the Firebase SDK. 'app' is not available");return this._app}get _initialized(){return this._settingsFrozen}get _terminated(){return this._terminateTask!=="notTerminated"}_setSettings(t){if(this._settingsFrozen)throw new O(V.FAILED_PRECONDITION,"Firestore has already been started and its settings can no longer be changed. You can only modify settings before calling any other methods on a Firestore object.");this._settings=new fi(t),this._emulatorOptions=t.emulatorOptions||{},t.credentials!==void 0&&(this._authCredentials=function(r){if(!r)return new Ls;switch(r.type){case"firstParty":return new Us(r.sessionIndex||"0",r.iamToken||null,r.authTokenFactory||null);case"provider":return r.client;default:throw new O(V.INVALID_ARGUMENT,"makeAuthCredentialsProvider failed due to invalid credential type")}}(t.credentials))}_getSettings(){return this._settings}_getEmulatorOptions(){return this._emulatorOptions}_freezeSettings(){return this._settingsFrozen=!0,this._settings}_delete(){return this._terminateTask==="notTerminated"&&(this._terminateTask=this._terminate()),this._terminateTask}async _restart(){this._terminateTask==="notTerminated"?await this._terminate():this._terminateTask="notTerminated"}toJSON(){return{app:this._app,databaseId:this._databaseId,settings:this._settings}}_terminate(){return function(e){let r=ul.get(e);r&&(D("ComponentProvider","Removing Datastore"),ul.delete(e),r.terminate())}(this),Promise.resolve()}};function zm(n,t,e,r={}){var i;n=$r(n,nr);let o=Vr(t),a=n._getSettings(),l=Object.assign(Object.assign({},a),{emulatorOptions:n._getEmulatorOptions()}),h="".concat(t,":").concat(e);o&&(Xc("https://".concat(h)),Zc("Firestore",!0)),a.host!==bh&&a.host!==h&&ae("Host has been set in both settings() and connectFirestoreEmulator(), emulator host will be used.");let f=Object.assign(Object.assign({},a),{host:h,ssl:o,emulatorOptions:r});if(!Pe(f,l)&&(n._setSettings(f),r.mockUserToken)){let y,v;if(typeof r.mockUserToken=="string")y=r.mockUserToken,v=ct.MOCK_USER;else{y=Yc(r.mockUserToken,(i=n._app)===null||i===void 0?void 0:i.options.projectId);let b=r.mockUserToken.sub||r.mockUserToken.user_id;if(!b)throw new O(V.INVALID_ARGUMENT,"mockUserToken must contain 'sub' or 'user_id' field!");v=new ct(b)}n._authCredentials=new Fs(new zr(y,v))}}var pi=class n{constructor(t,e,r){this.converter=e,this._query=r,this.type="query",this.firestore=t}withConverter(t){return new n(this.firestore,t,this._query)}},kt=class n{constructor(t,e,r){this.converter=e,this._key=r,this.type="document",this.firestore=t}get _path(){return this._key.path}get id(){return this._key.path.lastSegment()}get path(){return this._key.path.canonicalString()}get parent(){return new rr(this.firestore,this.converter,this._key.path.popLast())}withConverter(t){return new n(this.firestore,t,this._key)}toJSON(){return{type:n._jsonSchemaVersion,referencePath:this._key.toString()}}static fromJSON(t,e,r){if(sr(e,n._jsonSchema))return new n(t,r||null,new M(et.fromString(e.referencePath)))}};kt._jsonSchemaVersion="firestore/documentReference/1.0",kt._jsonSchema={type:st("string",kt._jsonSchemaVersion),referencePath:st("string")};var rr=class n extends pi{constructor(t,e,r){super(t,e,ga(r)),this._path=r,this.type="collection"}get id(){return this._query.path.lastSegment()}get path(){return this._query.path.canonicalString()}get parent(){let t=this._path.popLast();return t.isEmpty()?null:new kt(this.firestore,null,new M(t))}withConverter(t){return new n(this.firestore,t,this._path)}};function Eh(n,t,...e){if(n=us(n),arguments.length===1&&(t=qn.newId()),up("doc","path",t),n instanceof nr){let r=et.fromString(t,...e);return xu(r),new kt(n,null,new M(r))}{if(!(n instanceof kt||n instanceof rr))throw new O(V.INVALID_ARGUMENT,"Expected first argument to collection() to be a CollectionReference, a DocumentReference or FirebaseFirestore");let r=n._path.child(et.fromString(t,...e));return xu(r),new kt(n.firestore,n instanceof rr?n.converter:null,new M(r))}}var hl="AsyncQueue",mi=class{constructor(t=Promise.resolve()){this.Zu=[],this.Xu=!1,this.ec=[],this.tc=null,this.nc=!1,this.rc=!1,this.sc=[],this.F_=new ci(this,"async_queue_retry"),this.oc=()=>{let r=Ns();r&&D(hl,"Visibility state changed to "+r.visibilityState),this.F_.y_()},this._c=t;let e=Ns();e&&typeof e.addEventListener=="function"&&e.addEventListener("visibilitychange",this.oc)}get isShuttingDown(){return this.Xu}enqueueAndForget(t){this.enqueue(t)}enqueueAndForgetEvenWhileRestricted(t){this.ac(),this.uc(t)}enterRestrictedMode(t){if(!this.Xu){this.Xu=!0,this.rc=t||!1;let e=Ns();e&&typeof e.removeEventListener=="function"&&e.removeEventListener("visibilitychange",this.oc)}}enqueue(t){if(this.ac(),this.Xu)return new Promise(()=>{});let e=new oe;return this.uc(()=>this.Xu&&this.rc?Promise.resolve():(t().then(e.resolve,e.reject),e.promise)).then(()=>e.promise)}enqueueRetryable(t){this.enqueueAndForget(()=>(this.Zu.push(t),this.cc()))}async cc(){if(this.Zu.length!==0){try{await this.Zu[0](),this.Zu.shift(),this.F_.reset()}catch(t){if(!on(t))throw t;D(hl,"Operation failed with retryable error: "+t)}this.Zu.length>0&&this.F_.g_(()=>this.cc())}}uc(t){let e=this._c.then(()=>(this.nc=!0,t().catch(r=>{throw this.tc=r,this.nc=!1,Ht("INTERNAL UNHANDLED ERROR: ",dl(r)),r}).then(r=>(this.nc=!1,r))));return this._c=e,e}enqueueAfterDelay(t,e,r){this.ac(),this.sc.indexOf(t)>-1&&(e=0);let i=Jo.createAndSchedule(this,t,e,r,o=>this.lc(o));return this.ec.push(i),i}ac(){this.tc&&B(47125,{hc:dl(this.tc)})}verifyOperationInProgress(){}async Pc(){let t;do t=this._c,await t;while(t!==this._c)}Tc(t){for(let e of this.ec)if(e.timerId===t)return!0;return!1}Ic(t){return this.Pc().then(()=>{this.ec.sort((e,r)=>e.targetTimeMs-r.targetTimeMs);for(let e of this.ec)if(e.skipDelay(),t!=="all"&&e.timerId===t)break;return this.Pc()})}dc(t){this.sc.push(t)}lc(t){let e=this.ec.indexOf(t);this.ec.splice(e,1)}};function dl(n){let t=n.message||"";return n.stack&&(t=n.stack.includes(n.message)?n.stack:n.message+"\n"+n.stack),t}function fl(n){return function(e,r){if(typeof e!="object"||e===null)return!1;let i=e;for(let o of r)if(o in i&&typeof i[o]=="function")return!0;return!1}(n,["next","error","complete"])}var ir=class extends nr{constructor(t,e,r,i){super(t,e,r,i),this.type="firestore",this._queue=new mi,this._persistenceKey=(i==null?void 0:i.name)||"[DEFAULT]"}async _terminate(){if(this._firestoreClient){let t=this._firestoreClient.terminate();this._queue=new mi(t),this._firestoreClient=void 0,await t}}};function Ih(n,t){let e=typeof n=="object"?n:_u(),r=typeof n=="string"?n:t||Jr,i=mu(e,"firestore").getImmediate({identifier:r});if(!i._initialized){let o=Jc("firestore");o&&zm(i,...o)}return i}function Gm(n){if(n._terminated)throw new O(V.FAILED_PRECONDITION,"The client has already been terminated.");return n._firestoreClient||Km(n),n._firestoreClient}function Km(n){var t,e,r;let i=n._freezeSettings(),o=function(l,h,f,y){return new Gs(l,h,f,y.host,y.ssl,y.experimentalForceLongPolling,y.experimentalAutoDetectLongPolling,wh(y.experimentalLongPollingOptions),y.useFetchStreams,y.isUsingEmulator)}(n._databaseId,((t=n._app)===null||t===void 0?void 0:t.options.appId)||"",n._persistenceKey,i);n._componentsProvider||!((e=i.localCache)===null||e===void 0)&&e._offlineComponentProvider&&(!((r=i.localCache)===null||r===void 0)&&r._onlineComponentProvider)&&(n._componentsProvider={_offline:i.localCache._offlineComponentProvider,_online:i.localCache._onlineComponentProvider}),n._firestoreClient=new ca(n._authCredentials,n._appCheckCredentials,n._queue,o,n._componentsProvider&&function(l){let h=l==null?void 0:l._online.build();return{_offline:l==null?void 0:l._offline.build(h),_online:h}}(n._componentsProvider))}var Be=class n{constructor(t){this._byteString=t}static fromBase64String(t){try{return new n(_t.fromBase64String(t))}catch(e){throw new O(V.INVALID_ARGUMENT,"Failed to construct data from Base64 string: "+e)}}static fromUint8Array(t){return new n(_t.fromUint8Array(t))}toBase64(){return this._byteString.toBase64()}toUint8Array(){return this._byteString.toUint8Array()}toString(){return"Bytes(base64: "+this.toBase64()+")"}isEqual(t){return this._byteString.isEqual(t._byteString)}toJSON(){return{type:n._jsonSchemaVersion,bytes:this.toBase64()}}static fromJSON(t){if(sr(t,n._jsonSchema))return n.fromBase64String(t.bytes)}};Be._jsonSchemaVersion="firestore/bytes/1.0",Be._jsonSchema={type:st("string",Be._jsonSchemaVersion),bytes:st("string")};var gi=class{constructor(...t){for(let e=0;e<t.length;++e)if(t[e].length===0)throw new O(V.INVALID_ARGUMENT,"Invalid field name at argument $(i + 1). Field names must not be empty.");this._internalPath=new Rt(t)}isEqual(t){return this._internalPath.isEqual(t._internalPath)}};var Ue=class n{constructor(t,e){if(!isFinite(t)||t<-90||t>90)throw new O(V.INVALID_ARGUMENT,"Latitude must be a number between -90 and 90, but was: "+t);if(!isFinite(e)||e<-180||e>180)throw new O(V.INVALID_ARGUMENT,"Longitude must be a number between -180 and 180, but was: "+e);this._lat=t,this._long=e}get latitude(){return this._lat}get longitude(){return this._long}isEqual(t){return this._lat===t._lat&&this._long===t._long}_compareTo(t){return $(this._lat,t._lat)||$(this._long,t._long)}toJSON(){return{latitude:this._lat,longitude:this._long,type:n._jsonSchemaVersion}}static fromJSON(t){if(sr(t,n._jsonSchema))return new n(t.latitude,t.longitude)}};Ue._jsonSchemaVersion="firestore/geoPoint/1.0",Ue._jsonSchema={type:st("string",Ue._jsonSchemaVersion),latitude:st("number"),longitude:st("number")};var $e=class n{constructor(t){this._values=(t||[]).map(e=>e)}toArray(){return this._values.map(t=>t)}isEqual(t){return function(r,i){if(r.length!==i.length)return!1;for(let o=0;o<r.length;++o)if(r[o]!==i[o])return!1;return!0}(this._values,t._values)}toJSON(){return{type:n._jsonSchemaVersion,vectorValues:this._values}}static fromJSON(t){if(sr(t,n._jsonSchema)){if(Array.isArray(t.vectorValues)&&t.vectorValues.every(e=>typeof e=="number"))return new n(t.vectorValues);throw new O(V.INVALID_ARGUMENT,"Expected 'vectorValues' field to be a number array")}}};$e._jsonSchemaVersion="firestore/vectorValue/1.0",$e._jsonSchema={type:st("string",$e._jsonSchemaVersion),vectorValues:st("object")};var Hm=new RegExp("[~\\*/\\[\\]]");function Wm(n,t,e){if(t.search(Hm)>=0)throw pl("Invalid field path (".concat(t,"). Paths must not contain '~', '*', '/', '[', or ']'"),n,!1,void 0,e);try{return new gi(...t.split("."))._internalPath}catch{throw pl("Invalid field path (".concat(t,"). Paths must not be empty, begin with '.', end with '.', or contain '..'"),n,!1,void 0,e)}}function pl(n,t,e,r,i){let o=r&&!r.isEmpty(),a=i!==void 0,l="Function ".concat(t,"() called with invalid data");e&&(l+=" (via `toFirestore()`)"),l+=". ";let h="";return(o||a)&&(h+=" (found",o&&(h+=" in field ".concat(r)),a&&(h+=" in document ".concat(i)),h+=")"),new O(V.INVALID_ARGUMENT,l+n+h)}var yi=class{constructor(t,e,r,i,o){this._firestore=t,this._userDataWriter=e,this._key=r,this._document=i,this._converter=o}get id(){return this._key.path.lastSegment()}get ref(){return new kt(this._firestore,this._converter,this._key)}exists(){return this._document!==null}data(){if(this._document){if(this._converter){let t=new ua(this._firestore,this._userDataWriter,this._key,this._document,null);return this._converter.fromFirestore(t)}return this._userDataWriter.convertValue(this._document.data.value)}}get(t){if(this._document){let e=this._document.data.field(Th("DocumentSnapshot.get",t));if(e!==null)return this._userDataWriter.convertValue(e)}}},ua=class extends yi{data(){return super.data()}};function Th(n,t){return typeof t=="string"?Wm(n,t):t instanceof gi?t._internalPath:t._delegate._internalPath}function Qm(n){if(n.limitType==="L"&&n.explicitOrderBy.length===0)throw new O(V.UNIMPLEMENTED,"limitToLast() queries require specifying at least one orderBy() clause")}var la=class{convertValue(t,e="none"){switch(ce(t)){case 0:return null;case 1:return t.booleanValue;case 2:return Y(t.integerValue||t.doubleValue);case 3:return this.convertTimestamp(t.timestampValue);case 4:return this.convertServerTimestamp(t,e);case 5:return t.stringValue;case 6:return this.convertBytes(Qt(t.bytesValue));case 7:return this.convertReference(t.referenceValue);case 8:return this.convertGeoPoint(t.geoPointValue);case 9:return this.convertArray(t.arrayValue,e);case 11:return this.convertObject(t.mapValue,e);case 10:return this.convertVectorValue(t.mapValue);default:throw B(62114,{value:t})}}convertObject(t,e){return this.convertObjectMap(t.fields,e)}convertObjectMap(t,e="none"){let r={};return or(t,(i,o)=>{r[i]=this.convertValue(o,e)}),r}convertVectorValue(t){var e,r,i;let o=(i=(r=(e=t.fields)===null||e===void 0?void 0:e[Gn].arrayValue)===null||r===void 0?void 0:r.values)===null||i===void 0?void 0:i.map(a=>Y(a.doubleValue));return new $e(o)}convertGeoPoint(t){return new Ue(Y(t.latitude),Y(t.longitude))}convertArray(t,e){return(t.values||[]).map(r=>this.convertValue(r,e))}convertServerTimestamp(t,e){switch(e){case"previous":let r=bi(t);return r==null?null:this.convertValue(r,e);case"estimate":return this.convertTimestamp(zn(t));default:return null}}convertTimestamp(t){let e=Wt(t);return new bt(e.seconds,e.nanos)}convertDocumentKey(t,e){let r=et.fromString(t);Z(oh(r),9688,{name:t});let i=new Xr(r.get(1),r.get(3)),o=new M(r.popFirst(5));return i.isEqual(e)||Ht("Document ".concat(o," contains a document reference within a different database (").concat(i.projectId,"/").concat(i.database,") which is not supported. It will be treated as a reference in the current database (").concat(e.projectId,"/").concat(e.database,") instead.")),o}};var we=class{constructor(t,e){this.hasPendingWrites=t,this.fromCache=e}isEqual(t){return this.hasPendingWrites===t.hasPendingWrites&&this.fromCache===t.fromCache}},be=class n extends yi{constructor(t,e,r,i,o,a){super(t,e,r,i,a),this._firestore=t,this._firestoreImpl=t,this.metadata=o}exists(){return super.exists()}data(t={}){if(this._document){if(this._converter){let e=new qe(this._firestore,this._userDataWriter,this._key,this._document,this.metadata,null);return this._converter.fromFirestore(e,t)}return this._userDataWriter.convertValue(this._document.data.value,t.serverTimestamps)}}get(t,e={}){if(this._document){let r=this._document.data.field(Th("DocumentSnapshot.get",t));if(r!==null)return this._userDataWriter.convertValue(r,e.serverTimestamps)}}toJSON(){if(this.metadata.hasPendingWrites)throw new O(V.FAILED_PRECONDITION,"DocumentSnapshot.toJSON() attempted to serialize a document with pending writes. Await waitForPendingWrites() before invoking toJSON().");let t=this._document,e={};return e.type=n._jsonSchemaVersion,e.bundle="",e.bundleSource="DocumentSnapshot",e.bundleName=this._key.toString(),!t||!t.isValidDocument()||!t.isFoundDocument()?e:(this._userDataWriter.convertObjectMap(t.data.value.mapValue.fields,"previous"),e.bundle=(this._firestore,this.ref.path,"NOT SUPPORTED"),e)}};be._jsonSchemaVersion="firestore/documentSnapshot/1.0",be._jsonSchema={type:st("string",be._jsonSchemaVersion),bundleSource:st("string","DocumentSnapshot"),bundleName:st("string"),bundle:st("string")};var qe=class extends be{data(t={}){return super.data(t)}},je=class n{constructor(t,e,r,i){this._firestore=t,this._userDataWriter=e,this._snapshot=i,this.metadata=new we(i.hasPendingWrites,i.fromCache),this.query=r}get docs(){let t=[];return this.forEach(e=>t.push(e)),t}get size(){return this._snapshot.docs.size}get empty(){return this.size===0}forEach(t,e){this._snapshot.docs.forEach(r=>{t.call(e,new qe(this._firestore,this._userDataWriter,r.key,r,new we(this._snapshot.mutatedKeys.has(r.key),this._snapshot.fromCache),this.query.converter))})}docChanges(t={}){let e=!!t.includeMetadataChanges;if(e&&this._snapshot.excludesMetadataChanges)throw new O(V.INVALID_ARGUMENT,"To include metadata changes with your document changes, you must also pass { includeMetadataChanges:true } to onSnapshot().");return this._cachedChanges&&this._cachedChangesIncludeMetadataChanges===e||(this._cachedChanges=function(i,o){if(i._snapshot.oldDocs.isEmpty()){let a=0;return i._snapshot.docChanges.map(l=>{let h=new qe(i._firestore,i._userDataWriter,l.doc.key,l.doc,new we(i._snapshot.mutatedKeys.has(l.doc.key),i._snapshot.fromCache),i.query.converter);return l.doc,{type:"added",doc:h,oldIndex:-1,newIndex:a++}})}{let a=i._snapshot.oldDocs;return i._snapshot.docChanges.filter(l=>o||l.type!==3).map(l=>{let h=new qe(i._firestore,i._userDataWriter,l.doc.key,l.doc,new we(i._snapshot.mutatedKeys.has(l.doc.key),i._snapshot.fromCache),i.query.converter),f=-1,y=-1;return l.type!==0&&(f=a.indexOf(l.doc.key),a=a.delete(l.doc.key)),l.type!==1&&(a=a.add(l.doc),y=a.indexOf(l.doc.key)),{type:Jm(l.type),doc:h,oldIndex:f,newIndex:y}})}}(this,e),this._cachedChangesIncludeMetadataChanges=e),this._cachedChanges}toJSON(){if(this.metadata.hasPendingWrites)throw new O(V.FAILED_PRECONDITION,"QuerySnapshot.toJSON() attempted to serialize a document with pending writes. Await waitForPendingWrites() before invoking toJSON().");let t={};t.type=n._jsonSchemaVersion,t.bundleSource="QuerySnapshot",t.bundleName=qn.newId(),this._firestore._databaseId.database,this._firestore._databaseId.projectId;let e=[],r=[],i=[];return this.docs.forEach(o=>{o._document!==null&&(e.push(o._document),r.push(this._userDataWriter.convertObjectMap(o._document.data.value.mapValue.fields,"previous")),i.push(o.ref.path))}),t.bundle=(this._firestore,this.query._query,t.bundleName,"NOT SUPPORTED"),t}};function Jm(n){switch(n){case 0:return"added";case 2:case 3:return"modified";case 1:return"removed";default:return B(61501,{type:n})}}je._jsonSchemaVersion="firestore/querySnapshot/1.0",je._jsonSchema={type:st("string",je._jsonSchemaVersion),bundleSource:st("string","QuerySnapshot"),bundleName:st("string"),bundle:st("string")};var _i=class extends la{constructor(t){super(),this.firestore=t}convertBytes(t){return new Be(t)}convertReference(t){let e=this.convertDocumentKey(t,this.firestore._databaseId);return new kt(this.firestore,null,e)}};function Ah(n,...t){var e,r,i;n=us(n);let o={includeMetadataChanges:!1,source:"default"},a=0;typeof t[a]!="object"||fl(t[a])||(o=t[a++]);let l={includeMetadataChanges:o.includeMetadataChanges,source:o.source};if(fl(t[a])){let v=t[a];t[a]=(e=v.next)===null||e===void 0?void 0:e.bind(v),t[a+1]=(r=v.error)===null||r===void 0?void 0:r.bind(v),t[a+2]=(i=v.complete)===null||i===void 0?void 0:i.bind(v)}let h,f,y;if(n instanceof kt)f=$r(n.firestore,ir),y=ga(n._key.path),h={next:v=>{t[a]&&t[a](Xm(f,n,v))},error:t[a+1],complete:t[a+2]};else{let v=$r(n,pi);f=$r(v.firestore,ir),y=v._query;let b=new _i(f);h={next:k=>{t[a]&&t[a](new je(f,b,v,k))},error:t[a+1],complete:t[a+2]},Qm(n._query)}return function(b,k,S,R){let x=new aa(R),F=new ta(k,x,S);return b.asyncQueue.enqueueAndForget(async()=>Pm(await cl(b),F)),()=>{x.Ou(),b.asyncQueue.enqueueAndForget(async()=>Rm(await cl(b),F))}}(Gm(f),y,l,h)}function Xm(n,t,e){let r=e.docs.get(t._key),i=new _i(n);return new be(n,i,t._key,r,new we(e.hasPendingWrites,e.fromCache),t.converter)}(function(t,e=!0){(function(i){sn=i})(yu),Dn(new qt("firestore",(r,{instanceIdentifier:i,options:o})=>{let a=r.getProvider("app").getImmediate(),l=new ir(new Ms(r.getProvider("auth-internal")),new $s(a,r.getProvider("app-check-internal")),function(f,y){if(!Object.prototype.hasOwnProperty.apply(f.options,["projectId"]))throw new O(V.INVALID_ARGUMENT,'"projectId" not provided in firebase.initializeApp.');return new Xr(f.options.projectId,y)}(a,i),a);return o=Object.assign({useFetchStreams:e},o),l._setSettings(o),l},"PUBLIC").setMultipleInstances(!0)),se(Iu,Tu,t),se(Iu,Tu,"esm2017")})();var Sh={apiKey:"AIzaSyC0nxTdkHSBrTBsUaXWeD9zBCDMnFMyQ5I",authDomain:"level-up-poker.firebaseapp.com",projectId:"level-up-poker",storageBucket:"level-up-poker.firebasestorage.app",messagingSenderId:"1080972857976",appId:"1:1080972857976:web:4f549cd78eee127e25d38d",measurementId:"G-TK6ZHLT7N0"};Mt();var La=At("LupClock"),ki=n=>String(n==null?"":n).replace(/[&<>"']/g,t=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[t]),W=n=>{let t=Number(String(n==null?"":n).replace(/[^0-9.]/g,""));return isFinite(t)?t:0},Vt=n=>(n=Math.round(n),n>=1e6?(n/1e6).toFixed(n%1e6?1:0)+"M":n>=1e4?(n/1e3).toFixed(n%1e3?1:0)+"K":n.toLocaleString());var Xh=n=>"$"+Math.round(n).toLocaleString();function Ba(n,t=Date.now()){return(n.base||0)+(n.run&&n.at?Math.max(0,t-n.at):0)}function un(n,t=Date.now()){let e=n.levels||[],r=Ba(n,t),i=0,o=0;for(let a=0;a<e.length;a++){let l=Math.max(1,W(e[a].min))*6e4;if(e[a].brk||o++,r<i+l||a===e.length-1){let h=Math.max(0,i+l-r),f=null,y=h;for(let v=a+1;v<e.length;v++){if(e[v].brk){f=y;break}y+=Math.max(1,W(e[v].min))*6e4}return{i:a,cur:e[a],next:e[a+1]||null,start:i,end:i+l,dur:l,rem:h,el:r,lv:o,toBreak:e[a].brk?null:f,over:r>=i+l&&a===e.length-1}}i+=l}return{i:0,cur:null,next:null,start:0,end:0,dur:1,rem:0,el:r,lv:0,toBreak:null,over:!0}}var id=(n,t)=>(n.levels||[]).slice(0,t).reduce((e,r)=>e+Math.max(1,W(r.min))*6e4,0),Yh=n=>{let t=Math.ceil(n/1e3),e=Math.floor(t/3600),r=Math.floor(t%3600/60),i=t%60;return(e?e+":"+String(r).padStart(2,"0"):r)+":"+String(i).padStart(2,"0")},Zh=n=>n?"".concat(Vt(n.sb)," / ").concat(Vt(n.bb)):"",ug=n=>n&&W(n.ante)?"Ante ".concat(Vt(n.ante)):"No ante";var Yt=null,he=()=>{try{return localStorage.getItem("lup.clock.sound")!=="0"}catch{return!0}},lr=()=>{try{return localStorage.getItem("lup.clock.voice")!=="0"}catch{return!0}};function Te(){try{Yt||(Yt=new(window.AudioContext||window.webkitAudioContext)),Yt.state==="suspended"&&Yt.resume()}catch{}return Yt}function Pi(n,t=.15,e=.35,r=0,i="sine"){if(!he())return;let o=Te();if(!o||o.state!=="running")return;let a=o.createOscillator(),l=o.createGain(),h=o.currentTime+r;a.type=i,a.frequency.value=n,a.connect(l),l.connect(o.destination),l.gain.setValueAtTime(1e-4,h),l.gain.exponentialRampToValueAtTime(e,h+.01),l.gain.exponentialRampToValueAtTime(1e-4,h+t),a.start(h),a.stop(h+t+.05)}var Na=()=>{Pi(880,.35,.3),Pi(1175,.45,.3,.18),Pi(1568,.6,.25,.36)},lg=()=>{he()&&ln("zero").then(n=>{let t=Te();if(!n||!t||t.state!=="running")return;let e=t.createBufferSource();e.buffer=n,e.connect(t.destination),e.start()})},hg=()=>Pi(990,.12,.4,0,"square");async function sd(n){if(!(!he()||!lr()))try{if(Xt.isNativePlatform()){let{TextToSpeech:t}=await Promise.resolve().then(()=>(Oh(),Nh));await t.speak({text:n,lang:"en-US",rate:.95,volume:1});return}if(window.speechSynthesis){let t=new SpeechSynthesisUtterance(n);t.rate=.95,window.speechSynthesis.speak(t)}}catch{}}var Ai={},td=new Set;async function ln(n){if(Ai[n]||td.has(n))return Ai[n];try{let t=await fetch("sfx/"+n+".mp3");if(!t.ok)throw 0;let e=Te();Ai[n]=await e.decodeAudioData(await t.arrayBuffer())}catch{td.add(n)}return Ai[n]}async function Ri(n,t,e=[]){if(!he()||!lr())return;let r=Te();if(!r||r.state!=="running")return;let i=await Promise.all(n.map(ln));if(i.some(a=>!a))return sd(t);let o=r.currentTime+.05;i.forEach((a,l)=>{let h=r.createBufferSource();h.buffer=a,h.connect(r.destination),h.start(o),o+=a.duration+(e[l]!=null?e[l]:.12)})}function dg(n,t,e){if(!n)return;if(n.brk){let f=Math.round(W(n.min));return Ri(["brk".concat(f)],"Break. ".concat(f," minutes.").concat(n.note?" "+n.note+".":""))}let r=W(n.sb),i=W(n.bb),o=W(n.ante),a="Level ".concat(t,". ").concat(r,", ").concat(i).concat(o?", ante ".concat(o):"","."),l="b".concat(r,"_").concat(i,"_").concat(o),h=e?["brkover"]:[];ln(l).then(f=>f?Ri([...h,"lv".concat(t),l],a,[.25,.22]):Ri([...h,"lv".concat(t),"n".concat(r),o?"n".concat(i):"f".concat(i),...o?["a".concat(o)]:[]],a,[.25,.22,.08,.1]))}function fg(n){try{let t=un(n);[t.cur,t.next].forEach(e=>{e&&!e.brk&&ln("b".concat(W(e.sb),"_").concat(W(e.bb),"_").concat(W(e.ante)))}),ln("lv"+(t.lv+1)),ln("min1")}catch{}}var Si=null;async function ed(n){try{if(Xt.isNativePlatform()){let{KeepAwake:t}=await Promise.resolve().then(()=>(Uh(),Bh));n?await t.keepAwake():await t.allowSleep();return}n&&navigator.wakeLock?Si=await navigator.wakeLock.request("screen"):Si&&(Si.release(),Si=null)}catch{}}var xi=null,Oa=async n=>{if(!xi)try{xi=new Set(await(await fetch("sfx/index.json")).json())}catch{xi=new Set}return xi.has(n)};async function pg(n,t,e){if(!n)return[];if(n.brk){let h=Math.round(W(n.min));return await Oa("brk"+h)?["brk"+h]:[]}let r=W(n.sb),i=W(n.bb),o=W(n.ante),a=e?["brkover"]:[];if(await Oa("b".concat(r,"_").concat(i,"_").concat(o)))return[...a,"lv".concat(t),"b".concat(r,"_").concat(i,"_").concat(o)];let l=["lv".concat(t),"n".concat(r),o?"n".concat(i):"f".concat(i),...o?["a".concat(o)]:[]];for(let h of l)if(!await Oa(h))return["lv".concat(t)].filter(()=>!1);return[...a,...l]}var mg=(n,t)=>n.brk?"Break \xB7 ".concat(W(n.min)," min"):"Level ".concat(t," \xB7 ").concat(Vt(n.sb),"/").concat(Vt(n.bb)).concat(W(n.ante)?" \xB7 ante ".concat(Vt(n.ante)):"");async function gg(n,t){let e=n.levels||[],r=Date.now(),i=Ba(n,r),o=un(n,r),a=[],l=[],h=e.slice(0,o.i).filter(f=>!f.brk).length;for(let f=o.i;f<e.length;f++){let y=e[f];y.brk||h++;let v=r+(id(n,f)-i),b=v+Math.max(1,W(y.min))*6e4,k=e[f+1];if(a.push({start:v,end:b,title:mg(y,h),text:k?"Next: ".concat(k.brk?"break \xB7 ".concat(W(k.min)," min"):"".concat(Vt(k.sb),"/").concat(Vt(k.bb)).concat(W(k.ante)?" ante ".concat(Vt(k.ante)):"")):"Final level"}),!k)break;b-v>7e4&&l.push({at:b-6e4,clips:["chime",y.brk?"min1b":"min1"],gaps:[.25]});for(let R=10;R>=1;R--)l.push({at:b-R*1e3,clips:["tick"]});let S=h+(k.brk?0:1);l.push({at:b,clips:["zero",...await pg(k,S,!!y.brk)],gaps:[.45,.25,.22,.08,.1]})}return{title:t,levels:a,cues:l.filter(f=>f.at>r-200)}}var nd="",rd=!1;async function yg(n,t){if(!Xt.isNativePlatform()||!n)return;let e="".concat(n.run,"|").concat(n.base,"|").concat(n.at,"|").concat((n.levels||[]).length,"|").concat(t);if(e!==nd){nd=e;try{if(!n.run){await La.stop();return}if(!rd){rd=!0;try{let{LocalNotifications:r}=await Promise.resolve().then(()=>(Gh(),zh));await r.requestPermissions()}catch{}}await La.start({plan:JSON.stringify(await gg(n,t))})}catch{}}}var Fa=n=>{Xt.isNativePlatform()&&La.setForeground({active:n}).catch(()=>{})},Ma=!0;Xt.isNativePlatform()&&Promise.resolve().then(()=>(Jh(),Qh)).then(({App:n})=>n.addListener("appStateChange",t=>{Ma=t.isActive,Fa(Ma&&!!document.getElementById("clockView"))})).catch(()=>{});var _g="\n#clockView{position:fixed;inset:0;z-index:9500;background:radial-gradient(120% 90% at 50% 0%,#1b6a45 0%,#0e1d17 62%);color:#fff;display:flex;flex-direction:column;font-family:inherit;overflow:auto;-webkit-user-select:none;user-select:none}\n#clockView .ck-top{display:flex;align-items:center;gap:8px;padding:calc(env(safe-area-inset-top,0px) + 12px) 14px 6px}\n#clockView .ck-top h2{margin:0;font:800 17px/1.15 inherit;flex:1;min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}\n#clockView .ck-top small{display:block;font-weight:600;color:#bcd3c5;font-size:12px}\n#clockView .ck-ib{background:rgba(255,255,255,.1);border:1px solid rgba(255,255,255,.18);color:#fff;border-radius:12px;min-width:42px;height:40px;font-size:18px;padding:0 10px}\n#clockView .ck-main{flex:1;display:flex;flex-direction:column;align-items:center;justify-content:center;padding:6px 16px;text-align:center}\n#clockView .ck-lv{font:800 15px/1 inherit;letter-spacing:.14em;color:#D9A93A;text-transform:uppercase}\n#clockView .ck-time{font:700 clamp(84px,27vw,220px)/1 'Barlow Condensed',sans-serif;letter-spacing:.01em;margin:6px 0 2px;font-variant-numeric:tabular-nums}\n#clockView .ck-bl{font:700 clamp(34px,10vw,84px)/1.05 'Barlow Condensed',sans-serif}\n#clockView .ck-an{font:600 clamp(18px,4.6vw,34px)/1.2 inherit;color:#d7e6dc;margin-top:4px}\n#clockView .ck-bar{width:100%;max-width:640px;height:8px;border-radius:6px;background:rgba(255,255,255,.12);margin:14px 0 10px;overflow:hidden}\n#clockView .ck-bar i{display:block;height:100%;background:linear-gradient(90deg,#D9A93A,#f5d06b);border-radius:6px}\n#clockView .ck-nx{font-size:clamp(15px,3.8vw,24px);color:#cfe0d5}\n#clockView .ck-nx b{color:#fff}\n#clockView .ck-stats{display:grid;grid-template-columns:repeat(2,1fr);gap:8px;padding:8px 14px}\n#clockView .ck-st{background:rgba(0,0,0,.25);border:1px solid rgba(255,255,255,.1);border-radius:14px;padding:9px 12px;text-align:left}\n#clockView .ck-st small{display:block;font-size:11.5px;letter-spacing:.08em;text-transform:uppercase;color:#a9c3b4;font-weight:700}\n#clockView .ck-st b{font:700 24px/1.15 'Barlow Condensed',sans-serif}\n#clockView .ck-st em{font-style:normal;font-size:12.5px;color:#cfe0d5;margin-left:4px}\n#clockView .ck-pay{padding:0 14px 6px;font-size:13.5px;color:#d7e6dc;text-align:center}\n#clockView .ck-pay span{display:inline-block;background:rgba(217,169,58,.16);border:1px solid rgba(217,169,58,.4);border-radius:10px;padding:3px 8px;margin:2px}\n#clockView .ck-ctl{display:grid;grid-template-columns:repeat(5,1fr);gap:8px;padding:8px 14px calc(env(safe-area-inset-bottom,0px) + 14px)}\n#clockView .ck-ctl button{height:52px;border-radius:14px;border:1px solid rgba(255,255,255,.18);background:rgba(255,255,255,.1);color:#fff;font:700 15px inherit}\n#clockView .ck-ctl .go{background:#D9A93A;border-color:#D9A93A;color:#1a1400;font-size:22px}\n#clockView .ck-row2{display:grid;grid-template-columns:1fr 1fr 1fr;gap:8px;padding:0 14px 8px}\n#clockView .ck-row2 button{height:40px;border-radius:12px;border:1px solid rgba(255,255,255,.16);background:rgba(0,0,0,.2);color:#fff;font:600 13.5px inherit}\n#clockView .ck-snd{margin:4px auto 0;display:block;background:#D9A93A;color:#1a1400;border:0;border-radius:20px;padding:8px 16px;font-weight:800}\n#clockView.warn .ck-time{color:#f5d06b}\n#clockView:after{content:\"\";position:fixed;inset:0;background:#D9A93A;opacity:0;pointer-events:none}\n#clockView.flash:after{animation:ckf .5s ease-in-out 2}\n#clockView.last .ck-time{animation:ckp 1s ease-in-out infinite}\n#clockView.brk{background:radial-gradient(120% 90% at 50% 0%,#127873 0%,#0b1f22 62%)}\n#clockView.paused .ck-time{opacity:.55}\n@keyframes ckf{50%{opacity:.55}}\n@keyframes ckp{50%{transform:scale(1.04);color:#fff3c4}}\n@media (orientation:landscape){\n #clockView{display:grid;grid-template-columns:1.5fr 1fr;grid-template-rows:auto 1fr auto auto;}\n #clockView .ck-top{grid-column:1/3}\n #clockView .ck-main{grid-row:2/5}\n #clockView .ck-time{font-size:clamp(90px,19vw,300px)}\n #clockView .ck-bl{font-size:clamp(36px,6.5vw,110px)}\n #clockView .ck-stats{grid-column:2;grid-row:2;align-content:center}\n #clockView .ck-pay{grid-column:2;grid-row:3}\n #clockView .ck-side{grid-column:2;grid-row:4}\n}\n#clockView.tv .ck-top h2{font-size:clamp(20px,2.4vw,40px)}#clockView.tv .ck-lv{font-size:clamp(18px,2.4vw,40px)}#clockView.tv .ck-bar{max-width:none;height:14px}#clockView.tv .ck-nx{font-size:clamp(18px,2.3vw,38px)}#clockView.tv .ck-snd{font-size:20px;padding:12px 24px;margin-top:14px}\n#clockView.tv .ck-st{padding:clamp(12px,1.6vw,30px)}#clockView.tv .ck-st small{font-size:clamp(14px,1.4vw,24px)}#clockView.tv .ck-st b,#clockView.tv .ck-st b[style]{font-size:clamp(32px,4vw,76px)!important}#clockView.tv .ck-st em{display:block;margin:0;font-size:clamp(15px,1.5vw,26px)}#clockView.tv .ck-pay{font-size:clamp(16px,1.6vw,28px)}\n@media (orientation:landscape){#clockView.tv{grid-template-columns:1.7fr 1fr}#clockView.tv .ck-stats{gap:12px}#clockView.tv .ck-time{font-size:min(23vw,46vh)}#clockView.tv .ck-bl{font-size:min(9vw,18vh)}#clockView.tv .ck-an{font-size:min(3.2vw,7vh)}}\n.ck-mini{display:flex;align-items:center;gap:10px;width:100%;border:0;border-radius:14px;padding:10px 14px;margin:0 0 10px;background:linear-gradient(135deg,#14613d,#0e1d17);color:#fff;text-align:left}.ck-mini span{font-size:22px}.ck-mini b{font:700 20px/1.1 'Barlow Condensed',sans-serif}.ck-mini small{margin-left:auto;color:#D9A93A;font-weight:700;font-size:12.5px}\n.cke .ckr{display:flex;flex-direction:column;gap:8px;background:#fff;border:1px solid #e3dccb;border-radius:14px;padding:10px 12px;margin:8px 0}.cke .ckr b{font-size:16px}.cke .ckr small{display:block;color:#6a6a60;font-size:13px}.cke .ckb{display:flex;gap:6px;flex-wrap:wrap}.cke .ckb button{flex:1;color:#1a1a1a;min-height:36px;border-radius:10px;border:1px solid #d8cfbb;background:#f3ecdc;font-weight:700;font-size:13.5px;padding:0 8px}.cke .ckb .b-gold{background:#D9A93A;border-color:#D9A93A}.cke .ckb .del{background:#f7e3df;color:#a3241a;border-color:#ecc9c2}\n.cke .ckl{display:grid;grid-template-columns:28px 1fr 1fr 1fr 58px 30px;gap:5px;align-items:center;margin:4px 0}\n.cke .ckl input{min-height:38px;padding:6px;font-size:15px;text-align:center;background:#fff;color:#1a1a1a;border:1px solid #d8cfbb;border-radius:10px;width:100%;box-sizing:border-box}\n.cke .ckl.b{grid-template-columns:28px 1fr 52px 32px 32px 30px;background:#eef6f1;border-radius:10px;padding:4px 0}.cke .ckl .mv{background:#e3f3e8;color:#11502f}\n.cke .ckl span{font-weight:700;color:#5a5a52;font-size:13px;text-align:center}\n.cke .ckl button{border:0;background:#f2e6e4;color:#a3241a;border-radius:8px;height:34px;font-weight:800}\n.cke .ckh{display:grid;grid-template-columns:28px 1fr 1fr 1fr 58px 30px;gap:5px;font-size:11px;font-weight:700;color:#7a7a70;text-transform:uppercase;text-align:center}\n.cke .ckp{display:flex;gap:6px;flex-wrap:wrap;margin:6px 0}\n.cke .ckp button{flex:1;min-width:90px;font-size:13.5px;padding:8px 4px}.cke .ckp button.on{background:#14613d;color:#fff}\n";typeof document!="undefined"&&setTimeout(()=>od(),0);function od(){if(!document.getElementById("ckCss")){let n=document.createElement("style");n.id="ckCss",n.textContent=_g,document.head.appendChild(n)}}function ad(n){od(),Ua();let t=document.createElement("div");t.id="clockView",n.screen&&(t.className="tv"),document.body.appendChild(t);let e=null,r=!1,i=new Set,o=null,a="";ed(!0),Fa(Ma);let l=k=>(typeof n.title=="function"?n.title(k):n.title)||"Game Clock",h=()=>{clearInterval(o),ed(!1),Fa(!1),t.remove(),n.onClose&&n.onClose()};t._close=h;let f=async k=>{Te();let S=n.get();if(!S)return;let R=Date.now(),x=Ba(S,R),F=k(S,x,R);F&&(await n.save(F),b(!0))},y=(k,S,R)=>({...k,base:Math.max(0,S),at:k.run?R:null});t.onclick=k=>{Te();let S=k.target.closest("[data-c]");if(!S)return;let R=S.dataset.c;if(R==="x")return h();if(R==="snd"){try{localStorage.setItem("lup.clock.sound",he()?"0":"1")}catch{}return he()&&Na(),b(!0)}if(R==="voice"){try{localStorage.setItem("lup.clock.voice",lr()?"0":"1")}catch{}return lr()&&sd("Voice on."),b(!0)}if(R==="enable")return Te(),Na(),b(!0);if(n.canControl){if(R==="play")return f((x,F,N)=>x.run?{...x,run:!1,base:F,at:null}:{...x,run:!0,base:F,at:N});if(R==="plus")return f((x,F,N)=>{let L=un(x,N);return y(x,Math.max(L.start,F-6e4),N)});if(R==="minus")return f((x,F,N)=>y(x,F+6e4,N));if(R==="next")return f((x,F,N)=>{let L=un(x,N);return L.i<x.levels.length-1?y(x,L.end,N):null});if(R==="prev")return f((x,F,N)=>{let L=un(x,N);return y(x,F-L.start>5e3||L.i===0?L.start:id(x,L.i-1),N)});if(R==="edit"&&n.editStructure)return n.editStructure();if(!(R==="reset"&&vg(t,"Reset the clock to level 1?",()=>f(x=>({...x,base:0,at:null,run:!1}))))){if(R==="pl-"&&n.onPlayers)return n.onPlayers(-1).then(()=>b(!0));if(R==="pl+"&&n.onPlayers)return n.onPlayers(1).then(()=>b(!0));if(R==="en+"&&n.onPlayers)return n.onPlayers(0,1).then(()=>b(!0));if(R==="rb"&&n.onExtra)return n.onExtra("rebuys").then(()=>b(!0));if(R==="ad"&&n.onExtra)return n.onExtra("addons").then(()=>b(!0))}}};function v(k,S){if(!k.run||!S.cur){e=S.cur?S.i:e;return}if(e!=null&&S.i!==e){t.classList.remove("flash"),t.offsetWidth,t.classList.add("flash"),lg();let F=S.cur,N=S.lv,L=r;setTimeout(()=>dg(F,N,L),750),i=new Set}r=!!S.cur.brk,e=S.i;let R=S.i+":";S.rem<=6e4&&S.rem>58500&&!i.has(R+"m")&&(i.add(R+"m"),Na(),S.next&&setTimeout(()=>Ri([S.cur.brk?"min1b":"min1"],S.cur.brk?"One minute left in the break.":"One minute left in this level."),1300));let x=Math.ceil(S.rem/1e3);x>=1&&x<=10&&!i.has(R+x)&&(i.add(R+x),hg())}function b(k){let S=n.get();if(!S){t.innerHTML='<div class="ck-top"><h2>Clock</h2><button class="ck-ib" data-c="x">\u2715</button></div><p style="padding:20px">Loading\u2026</p>';return}let R=Date.now(),x=un(S,R),F=n.info?n.info(S):{};Yt&&Yt.state==="running"&&!t._pre&&(t._pre=1,fg(S)),n.canControl&&yg(S,l(S)),v(S,x),t.classList.toggle("brk",!!(x.cur&&x.cur.brk)),t.classList.toggle("paused",!S.run),t.classList.toggle("warn",S.run&&x.rem<=6e4&&x.rem>0),t.classList.toggle("last",S.run&&x.rem<=1e4&&x.rem>0);let N=x.cur,L=x.next,Q=Math.min(100,(x.el-x.start)/x.dur*100),lt=(S.levels||[]).filter(dt=>!dt.brk).length,H=F.left||0,E=F.entries||0,p=E*W(S.stack)+W(S.addons)*W(S.addonChips||S.stack)+W(S.rebuys)*W(S.stack),g=H?p/H:0,_=W(S.late),w=_&&x.lv<=_&&!(N&&N.brk&&x.lv===_),T=(F.payouts||[]).filter(dt=>W(dt)>0),m=!Yt||Yt.state!=="running",at='<div class="ck-top"><div style="flex:1;min-width:0"><h2>'.concat(ki((typeof n.title=="function"?n.title(S):n.title)||"Game Clock"),"</h2><small>").concat(ki(n.sub||"")).concat(S.run?"":" \xB7 Paused",'</small></div>\n        <button class="ck-ib" data-c="snd" aria-label="Sound">').concat(he()?"\u{1F514}":"\u{1F515}",'</button><button class="ck-ib" data-c="voice" aria-label="Voice">').concat(lr()?"\u{1F5E3}\uFE0F":"\u{1F910}",'</button><button class="ck-ib" data-c="x" aria-label="Close">\u2715</button></div>\n      <div class="ck-main">\n        <div class="ck-lv">').concat(N?N.brk?"Break":"Level ".concat(x.lv," of ").concat(lt):"Clock").concat(x.over?" \xB7 final level":"",'</div>\n        <div class="ck-time">').concat(Yh(x.rem),"</div>\n        ").concat(N&&N.brk?'<div class="ck-bl">On break</div><div class="ck-an">'.concat(ki(N.note||"Back soon"),"</div>"):'<div class="ck-bl">'.concat(Zh(N),'</div><div class="ck-an">').concat(ug(N),"</div>"),'\n        <div class="ck-bar"><i style="width:').concat(Q.toFixed(1),'%"></i></div>\n        <div class="ck-nx">').concat(L?L.brk?"Next: <b>Break \xB7 ".concat(L.min," min</b>"):"Next: <b>".concat(Zh(L),"</b>").concat(W(L.ante)?" \xB7 ante ".concat(Vt(L.ante)):""):"Final level").concat(x.toBreak!=null?" &nbsp;\xB7&nbsp; Break in <b>".concat(Yh(x.toBreak),"</b>"):"","</div>\n        ").concat(he()&&m?'<button class="ck-snd" data-c="enable">\u{1F508} Tap to turn on sound</button>':"",'\n      </div>\n      <div class="ck-stats">\n        <div class="ck-st"><small>Players</small><b>').concat(H,"</b><em>of ").concat(E,'</em></div>\n        <div class="ck-st"><small>Avg stack</small><b>').concat(g?Vt(g):"\u2013","</b>").concat(g&&N&&!N.brk&&W(N.bb)?"<em>".concat(Math.round(g/W(N.bb))," BB</em>"):"",'</div>\n        <div class="ck-st"><small>Prize pool</small><b>').concat(F.pool?Xh(F.pool):"\u2013",'</b></div>\n        <div class="ck-st"><small>Late reg</small><b style="font-size:18px">').concat(_?w?"Open to Lv ".concat(_):"Closed":"None","</b></div>\n      </div>\n      ").concat(T.length?'<div class="ck-pay">'.concat(T.slice(0,8).map((dt,fr)=>"<span>".concat(["1st","2nd","3rd"][fr]||fr+1+"th"," ").concat(Xh(W(dt)),"</span>")).join(""),"</div>"):"",'\n      <div class="ck-side">').concat(n.canControl?"".concat(n.onPlayers||n.onExtra?'<div class="ck-row2">'.concat(n.onPlayers?'<button data-c="pl-">\u2212 Player out</button><button data-c="en+">+ Entry</button>':"").concat(n.onExtra?'<button data-c="rb">+ Rebuy</button>':"").concat(n.onExtra&&!n.onPlayers?'<button data-c="ad">+ Add-on</button><button data-c="edit">Structure</button>':"").concat((n.onPlayers,""),"</div>"):"",'\n        <div class="ck-ctl"><button data-c="prev" aria-label="Previous level">\u23EE</button><button data-c="plus" aria-label="Add a minute">+1m</button><button class="go" data-c="play" aria-label="').concat(S.run?"Pause":"Start",'">').concat(S.run?"\u23F8":"\u25B6",'</button><button data-c="minus" aria-label="Take a minute">\u22121m</button><button data-c="next" aria-label="Next level">\u23ED</button></div>\n        <div class="ck-row2" style="padding-bottom:calc(env(safe-area-inset-bottom,0px) + 12px)">').concat(n.onPlayers?'<button data-c="edit">Structure</button><button data-c="ad">+ Add-on</button>':"<span></span><span></span>",'<button data-c="reset">Reset</button></div>'):n.screen?"":'<p style="text-align:center;color:#a9c3b4;font-size:13px;padding:0 0 calc(env(safe-area-inset-bottom,0px) + 14px)">The admin and dealers run the clock. It updates live here.</p>',"</div>");(k||at!==a)&&(a=at,t.innerHTML=at)}return b(!0),o=setInterval(()=>{if(!document.body.contains(t))return clearInterval(o);b()},250),{close:h,redraw:()=>b(!0)}}function Ua(){let n=document.getElementById("clockView");n&&(n._close?n._close():n.remove())}function vg(n,t,e){let r=document.createElement("div");return r.style.cssText="position:fixed;inset:0;z-index:9600;background:rgba(0,0,0,.55);display:flex;align-items:center;justify-content:center;padding:24px",r.innerHTML='<div style="background:#faf6ec;color:#1a1a1a;border-radius:18px;padding:18px;max-width:340px;width:100%"><p style="font-weight:700;font-size:17px;margin:0 0 14px">'.concat(ki(t),'</p><div style="display:flex;gap:8px"><button class="go ghost" style="flex:1" data-n>Cancel</button><button class="b-gold go" style="flex:1" data-y>Yes</button></div></div>'),document.body.appendChild(r),r.onclick=i=>{i.target.closest("[data-y]")?(r.remove(),e()):(i.target.closest("[data-n]")||i.target===r)&&r.remove()},!0}var wg=Ih(Ts(Sh)),hn=n=>document.querySelector(n),St=null,dr=null,Vi=null,hr="",Di=n=>{hn("#m").textContent=n||""};function Ci(n){dr&&dr(),dr=null,St=null,hr="",Ua(),Vi=null,hn("#ask").hidden=!1,Di(n)}function cd(n){Di("Looking for the clock\u2026"),dr=Ah(Eh(wg,"screens",n),t=>{if(!t.exists()){Ci(hr?"The clock was turned off. Type a new code to show another.":"That code doesn't match a clock. Check it and try again.");return}if(St=t.data(),St.over&&!hr){Ci("That tournament is finished.");return}try{history.replaceState(null,"","?c="+n)}catch{}hr?Vi&&Vi.redraw():(hr=n,hn("#ask").hidden=!0,Di(""),Vi=ad({title:()=>St?St.title:"",sub:"",screen:!0,get:()=>St&&St.clock&&St.clock.levels?St.clock:null,save:async()=>{},canControl:!1,info:()=>({entries:St.entries,left:St.left,pool:St.pool,payouts:St.payouts||[]}),onClose:()=>{if(dr){try{history.replaceState(null,"",location.pathname)}catch{}Ci("")}}}))},()=>Ci("Could not connect. Check the internet and try again."))}hn("#f").onsubmit=n=>{n.preventDefault();let t=hn("#c").value.toUpperCase().replace(/[^A-Z0-9]/g,"");if(t.length!==5){Di("The code is 5 letters and numbers.");return}cd(t)};var $a=(new URLSearchParams(location.search).get("c")||"").toUpperCase().replace(/[^A-Z0-9]/g,"");$a.length===5&&(hn("#c").value=$a,cd($a));})();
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
