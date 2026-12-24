function t(t,e,i,o){var s,r=arguments.length,n=r<3?e:null===o?o=Object.getOwnPropertyDescriptor(e,i):o;if("object"==typeof Reflect&&"function"==typeof Reflect.decorate)n=Reflect.decorate(t,e,i,o);else for(var a=t.length-1;a>=0;a--)(s=t[a])&&(n=(r<3?s(n):r>3?s(e,i,n):s(e,i))||n);return r>3&&n&&Object.defineProperty(e,i,n),n}"function"==typeof SuppressedError&&SuppressedError;const e=globalThis,i=e.ShadowRoot&&(void 0===e.ShadyCSS||e.ShadyCSS.nativeShadow)&&"adoptedStyleSheets"in Document.prototype&&"replace"in CSSStyleSheet.prototype,o=Symbol(),s=new WeakMap;let r=class{constructor(t,e,i){if(this._$cssResult$=!0,i!==o)throw Error("CSSResult is not constructable. Use `unsafeCSS` or `css` instead.");this.cssText=t,this.t=e}get styleSheet(){let t=this.o;const e=this.t;if(i&&void 0===t){const i=void 0!==e&&1===e.length;i&&(t=s.get(e)),void 0===t&&((this.o=t=new CSSStyleSheet).replaceSync(this.cssText),i&&s.set(e,t))}return t}toString(){return this.cssText}};const n=t=>new r("string"==typeof t?t:t+"",void 0,o),a=(t,...e)=>{const i=1===t.length?t[0]:e.reduce((e,i,o)=>e+(t=>{if(!0===t._$cssResult$)return t.cssText;if("number"==typeof t)return t;throw Error("Value passed to 'css' function must be a 'css' function result: "+t+". Use 'unsafeCSS' to pass non-literal values, but take care to ensure page security.")})(i)+t[o+1],t[0]);return new r(i,t,o)},c=i?t=>t:t=>t instanceof CSSStyleSheet?(t=>{let e="";for(const i of t.cssRules)e+=i.cssText;return n(e)})(t):t,{is:l,defineProperty:d,getOwnPropertyDescriptor:h,getOwnPropertyNames:p,getOwnPropertySymbols:u,getPrototypeOf:m}=Object,g=globalThis,_=g.trustedTypes,f=_?_.emptyScript:"",v=g.reactiveElementPolyfillSupport,b=(t,e)=>t,$={toAttribute(t,e){switch(e){case Boolean:t=t?f:null;break;case Object:case Array:t=null==t?t:JSON.stringify(t)}return t},fromAttribute(t,e){let i=t;switch(e){case Boolean:i=null!==t;break;case Number:i=null===t?null:Number(t);break;case Object:case Array:try{i=JSON.parse(t)}catch(t){i=null}}return i}},x=(t,e)=>!l(t,e),y={attribute:!0,type:String,converter:$,reflect:!1,useDefault:!1,hasChanged:x};Symbol.metadata??=Symbol("metadata"),g.litPropertyMetadata??=new WeakMap;let w=class extends HTMLElement{static addInitializer(t){this._$Ei(),(this.l??=[]).push(t)}static get observedAttributes(){return this.finalize(),this._$Eh&&[...this._$Eh.keys()]}static createProperty(t,e=y){if(e.state&&(e.attribute=!1),this._$Ei(),this.prototype.hasOwnProperty(t)&&((e=Object.create(e)).wrapped=!0),this.elementProperties.set(t,e),!e.noAccessor){const i=Symbol(),o=this.getPropertyDescriptor(t,i,e);void 0!==o&&d(this.prototype,t,o)}}static getPropertyDescriptor(t,e,i){const{get:o,set:s}=h(this.prototype,t)??{get(){return this[e]},set(t){this[e]=t}};return{get:o,set(e){const r=o?.call(this);s?.call(this,e),this.requestUpdate(t,r,i)},configurable:!0,enumerable:!0}}static getPropertyOptions(t){return this.elementProperties.get(t)??y}static _$Ei(){if(this.hasOwnProperty(b("elementProperties")))return;const t=m(this);t.finalize(),void 0!==t.l&&(this.l=[...t.l]),this.elementProperties=new Map(t.elementProperties)}static finalize(){if(this.hasOwnProperty(b("finalized")))return;if(this.finalized=!0,this._$Ei(),this.hasOwnProperty(b("properties"))){const t=this.properties,e=[...p(t),...u(t)];for(const i of e)this.createProperty(i,t[i])}const t=this[Symbol.metadata];if(null!==t){const e=litPropertyMetadata.get(t);if(void 0!==e)for(const[t,i]of e)this.elementProperties.set(t,i)}this._$Eh=new Map;for(const[t,e]of this.elementProperties){const i=this._$Eu(t,e);void 0!==i&&this._$Eh.set(i,t)}this.elementStyles=this.finalizeStyles(this.styles)}static finalizeStyles(t){const e=[];if(Array.isArray(t)){const i=new Set(t.flat(1/0).reverse());for(const t of i)e.unshift(c(t))}else void 0!==t&&e.push(c(t));return e}static _$Eu(t,e){const i=e.attribute;return!1===i?void 0:"string"==typeof i?i:"string"==typeof t?t.toLowerCase():void 0}constructor(){super(),this._$Ep=void 0,this.isUpdatePending=!1,this.hasUpdated=!1,this._$Em=null,this._$Ev()}_$Ev(){this._$ES=new Promise(t=>this.enableUpdating=t),this._$AL=new Map,this._$E_(),this.requestUpdate(),this.constructor.l?.forEach(t=>t(this))}addController(t){(this._$EO??=new Set).add(t),void 0!==this.renderRoot&&this.isConnected&&t.hostConnected?.()}removeController(t){this._$EO?.delete(t)}_$E_(){const t=new Map,e=this.constructor.elementProperties;for(const i of e.keys())this.hasOwnProperty(i)&&(t.set(i,this[i]),delete this[i]);t.size>0&&(this._$Ep=t)}createRenderRoot(){const t=this.shadowRoot??this.attachShadow(this.constructor.shadowRootOptions);return((t,o)=>{if(i)t.adoptedStyleSheets=o.map(t=>t instanceof CSSStyleSheet?t:t.styleSheet);else for(const i of o){const o=document.createElement("style"),s=e.litNonce;void 0!==s&&o.setAttribute("nonce",s),o.textContent=i.cssText,t.appendChild(o)}})(t,this.constructor.elementStyles),t}connectedCallback(){this.renderRoot??=this.createRenderRoot(),this.enableUpdating(!0),this._$EO?.forEach(t=>t.hostConnected?.())}enableUpdating(t){}disconnectedCallback(){this._$EO?.forEach(t=>t.hostDisconnected?.())}attributeChangedCallback(t,e,i){this._$AK(t,i)}_$ET(t,e){const i=this.constructor.elementProperties.get(t),o=this.constructor._$Eu(t,i);if(void 0!==o&&!0===i.reflect){const s=(void 0!==i.converter?.toAttribute?i.converter:$).toAttribute(e,i.type);this._$Em=t,null==s?this.removeAttribute(o):this.setAttribute(o,s),this._$Em=null}}_$AK(t,e){const i=this.constructor,o=i._$Eh.get(t);if(void 0!==o&&this._$Em!==o){const t=i.getPropertyOptions(o),s="function"==typeof t.converter?{fromAttribute:t.converter}:void 0!==t.converter?.fromAttribute?t.converter:$;this._$Em=o;const r=s.fromAttribute(e,t.type);this[o]=r??this._$Ej?.get(o)??r,this._$Em=null}}requestUpdate(t,e,i,o=!1,s){if(void 0!==t){const r=this.constructor;if(!1===o&&(s=this[t]),i??=r.getPropertyOptions(t),!((i.hasChanged??x)(s,e)||i.useDefault&&i.reflect&&s===this._$Ej?.get(t)&&!this.hasAttribute(r._$Eu(t,i))))return;this.C(t,e,i)}!1===this.isUpdatePending&&(this._$ES=this._$EP())}C(t,e,{useDefault:i,reflect:o,wrapped:s},r){i&&!(this._$Ej??=new Map).has(t)&&(this._$Ej.set(t,r??e??this[t]),!0!==s||void 0!==r)||(this._$AL.has(t)||(this.hasUpdated||i||(e=void 0),this._$AL.set(t,e)),!0===o&&this._$Em!==t&&(this._$Eq??=new Set).add(t))}async _$EP(){this.isUpdatePending=!0;try{await this._$ES}catch(t){Promise.reject(t)}const t=this.scheduleUpdate();return null!=t&&await t,!this.isUpdatePending}scheduleUpdate(){return this.performUpdate()}performUpdate(){if(!this.isUpdatePending)return;if(!this.hasUpdated){if(this.renderRoot??=this.createRenderRoot(),this._$Ep){for(const[t,e]of this._$Ep)this[t]=e;this._$Ep=void 0}const t=this.constructor.elementProperties;if(t.size>0)for(const[e,i]of t){const{wrapped:t}=i,o=this[e];!0!==t||this._$AL.has(e)||void 0===o||this.C(e,void 0,i,o)}}let t=!1;const e=this._$AL;try{t=this.shouldUpdate(e),t?(this.willUpdate(e),this._$EO?.forEach(t=>t.hostUpdate?.()),this.update(e)):this._$EM()}catch(e){throw t=!1,this._$EM(),e}t&&this._$AE(e)}willUpdate(t){}_$AE(t){this._$EO?.forEach(t=>t.hostUpdated?.()),this.hasUpdated||(this.hasUpdated=!0,this.firstUpdated(t)),this.updated(t)}_$EM(){this._$AL=new Map,this.isUpdatePending=!1}get updateComplete(){return this.getUpdateComplete()}getUpdateComplete(){return this._$ES}shouldUpdate(t){return!0}update(t){this._$Eq&&=this._$Eq.forEach(t=>this._$ET(t,this[t])),this._$EM()}updated(t){}firstUpdated(t){}};w.elementStyles=[],w.shadowRootOptions={mode:"open"},w[b("elementProperties")]=new Map,w[b("finalized")]=new Map,v?.({ReactiveElement:w}),(g.reactiveElementVersions??=[]).push("2.1.2");const k=globalThis,A=t=>t,S=k.trustedTypes,E=S?S.createPolicy("lit-html",{createHTML:t=>t}):void 0,M="$lit$",C=`lit$${Math.random().toFixed(9).slice(2)}$`,P="?"+C,U=`<${P}>`,O=document,z=()=>O.createComment(""),T=t=>null===t||"object"!=typeof t&&"function"!=typeof t,D=Array.isArray,R="[ \t\n\f\r]",N=/<(?:(!--|\/[^a-zA-Z])|(\/?[a-zA-Z][^>\s]*)|(\/?$))/g,j=/-->/g,H=/>/g,L=RegExp(`>|${R}(?:([^\\s"'>=/]+)(${R}*=${R}*(?:[^ \t\n\f\r"'\`<>=]|("|')|))|$)`,"g"),I=/'/g,F=/"/g,B=/^(?:script|style|textarea|title)$/i,q=t=>(e,...i)=>({_$litType$:t,strings:e,values:i}),W=q(1),V=q(2),G=Symbol.for("lit-noChange"),X=Symbol.for("lit-nothing"),K=new WeakMap,Z=O.createTreeWalker(O,129);function Y(t,e){if(!D(t)||!t.hasOwnProperty("raw"))throw Error("invalid template strings array");return void 0!==E?E.createHTML(e):e}const J=(t,e)=>{const i=t.length-1,o=[];let s,r=2===e?"<svg>":3===e?"<math>":"",n=N;for(let e=0;e<i;e++){const i=t[e];let a,c,l=-1,d=0;for(;d<i.length&&(n.lastIndex=d,c=n.exec(i),null!==c);)d=n.lastIndex,n===N?"!--"===c[1]?n=j:void 0!==c[1]?n=H:void 0!==c[2]?(B.test(c[2])&&(s=RegExp("</"+c[2],"g")),n=L):void 0!==c[3]&&(n=L):n===L?">"===c[0]?(n=s??N,l=-1):void 0===c[1]?l=-2:(l=n.lastIndex-c[2].length,a=c[1],n=void 0===c[3]?L:'"'===c[3]?F:I):n===F||n===I?n=L:n===j||n===H?n=N:(n=L,s=void 0);const h=n===L&&t[e+1].startsWith("/>")?" ":"";r+=n===N?i+U:l>=0?(o.push(a),i.slice(0,l)+M+i.slice(l)+C+h):i+C+(-2===l?e:h)}return[Y(t,r+(t[i]||"<?>")+(2===e?"</svg>":3===e?"</math>":"")),o]};class Q{constructor({strings:t,_$litType$:e},i){let o;this.parts=[];let s=0,r=0;const n=t.length-1,a=this.parts,[c,l]=J(t,e);if(this.el=Q.createElement(c,i),Z.currentNode=this.el.content,2===e||3===e){const t=this.el.content.firstChild;t.replaceWith(...t.childNodes)}for(;null!==(o=Z.nextNode())&&a.length<n;){if(1===o.nodeType){if(o.hasAttributes())for(const t of o.getAttributeNames())if(t.endsWith(M)){const e=l[r++],i=o.getAttribute(t).split(C),n=/([.?@])?(.*)/.exec(e);a.push({type:1,index:s,name:n[2],strings:i,ctor:"."===n[1]?st:"?"===n[1]?rt:"@"===n[1]?nt:ot}),o.removeAttribute(t)}else t.startsWith(C)&&(a.push({type:6,index:s}),o.removeAttribute(t));if(B.test(o.tagName)){const t=o.textContent.split(C),e=t.length-1;if(e>0){o.textContent=S?S.emptyScript:"";for(let i=0;i<e;i++)o.append(t[i],z()),Z.nextNode(),a.push({type:2,index:++s});o.append(t[e],z())}}}else if(8===o.nodeType)if(o.data===P)a.push({type:2,index:s});else{let t=-1;for(;-1!==(t=o.data.indexOf(C,t+1));)a.push({type:7,index:s}),t+=C.length-1}s++}}static createElement(t,e){const i=O.createElement("template");return i.innerHTML=t,i}}function tt(t,e,i=t,o){if(e===G)return e;let s=void 0!==o?i._$Co?.[o]:i._$Cl;const r=T(e)?void 0:e._$litDirective$;return s?.constructor!==r&&(s?._$AO?.(!1),void 0===r?s=void 0:(s=new r(t),s._$AT(t,i,o)),void 0!==o?(i._$Co??=[])[o]=s:i._$Cl=s),void 0!==s&&(e=tt(t,s._$AS(t,e.values),s,o)),e}class et{constructor(t,e){this._$AV=[],this._$AN=void 0,this._$AD=t,this._$AM=e}get parentNode(){return this._$AM.parentNode}get _$AU(){return this._$AM._$AU}u(t){const{el:{content:e},parts:i}=this._$AD,o=(t?.creationScope??O).importNode(e,!0);Z.currentNode=o;let s=Z.nextNode(),r=0,n=0,a=i[0];for(;void 0!==a;){if(r===a.index){let e;2===a.type?e=new it(s,s.nextSibling,this,t):1===a.type?e=new a.ctor(s,a.name,a.strings,this,t):6===a.type&&(e=new at(s,this,t)),this._$AV.push(e),a=i[++n]}r!==a?.index&&(s=Z.nextNode(),r++)}return Z.currentNode=O,o}p(t){let e=0;for(const i of this._$AV)void 0!==i&&(void 0!==i.strings?(i._$AI(t,i,e),e+=i.strings.length-2):i._$AI(t[e])),e++}}class it{get _$AU(){return this._$AM?._$AU??this._$Cv}constructor(t,e,i,o){this.type=2,this._$AH=X,this._$AN=void 0,this._$AA=t,this._$AB=e,this._$AM=i,this.options=o,this._$Cv=o?.isConnected??!0}get parentNode(){let t=this._$AA.parentNode;const e=this._$AM;return void 0!==e&&11===t?.nodeType&&(t=e.parentNode),t}get startNode(){return this._$AA}get endNode(){return this._$AB}_$AI(t,e=this){t=tt(this,t,e),T(t)?t===X||null==t||""===t?(this._$AH!==X&&this._$AR(),this._$AH=X):t!==this._$AH&&t!==G&&this._(t):void 0!==t._$litType$?this.$(t):void 0!==t.nodeType?this.T(t):(t=>D(t)||"function"==typeof t?.[Symbol.iterator])(t)?this.k(t):this._(t)}O(t){return this._$AA.parentNode.insertBefore(t,this._$AB)}T(t){this._$AH!==t&&(this._$AR(),this._$AH=this.O(t))}_(t){this._$AH!==X&&T(this._$AH)?this._$AA.nextSibling.data=t:this.T(O.createTextNode(t)),this._$AH=t}$(t){const{values:e,_$litType$:i}=t,o="number"==typeof i?this._$AC(t):(void 0===i.el&&(i.el=Q.createElement(Y(i.h,i.h[0]),this.options)),i);if(this._$AH?._$AD===o)this._$AH.p(e);else{const t=new et(o,this),i=t.u(this.options);t.p(e),this.T(i),this._$AH=t}}_$AC(t){let e=K.get(t.strings);return void 0===e&&K.set(t.strings,e=new Q(t)),e}k(t){D(this._$AH)||(this._$AH=[],this._$AR());const e=this._$AH;let i,o=0;for(const s of t)o===e.length?e.push(i=new it(this.O(z()),this.O(z()),this,this.options)):i=e[o],i._$AI(s),o++;o<e.length&&(this._$AR(i&&i._$AB.nextSibling,o),e.length=o)}_$AR(t=this._$AA.nextSibling,e){for(this._$AP?.(!1,!0,e);t!==this._$AB;){const e=A(t).nextSibling;A(t).remove(),t=e}}setConnected(t){void 0===this._$AM&&(this._$Cv=t,this._$AP?.(t))}}class ot{get tagName(){return this.element.tagName}get _$AU(){return this._$AM._$AU}constructor(t,e,i,o,s){this.type=1,this._$AH=X,this._$AN=void 0,this.element=t,this.name=e,this._$AM=o,this.options=s,i.length>2||""!==i[0]||""!==i[1]?(this._$AH=Array(i.length-1).fill(new String),this.strings=i):this._$AH=X}_$AI(t,e=this,i,o){const s=this.strings;let r=!1;if(void 0===s)t=tt(this,t,e,0),r=!T(t)||t!==this._$AH&&t!==G,r&&(this._$AH=t);else{const o=t;let n,a;for(t=s[0],n=0;n<s.length-1;n++)a=tt(this,o[i+n],e,n),a===G&&(a=this._$AH[n]),r||=!T(a)||a!==this._$AH[n],a===X?t=X:t!==X&&(t+=(a??"")+s[n+1]),this._$AH[n]=a}r&&!o&&this.j(t)}j(t){t===X?this.element.removeAttribute(this.name):this.element.setAttribute(this.name,t??"")}}class st extends ot{constructor(){super(...arguments),this.type=3}j(t){this.element[this.name]=t===X?void 0:t}}class rt extends ot{constructor(){super(...arguments),this.type=4}j(t){this.element.toggleAttribute(this.name,!!t&&t!==X)}}class nt extends ot{constructor(t,e,i,o,s){super(t,e,i,o,s),this.type=5}_$AI(t,e=this){if((t=tt(this,t,e,0)??X)===G)return;const i=this._$AH,o=t===X&&i!==X||t.capture!==i.capture||t.once!==i.once||t.passive!==i.passive,s=t!==X&&(i===X||o);o&&this.element.removeEventListener(this.name,this,i),s&&this.element.addEventListener(this.name,this,t),this._$AH=t}handleEvent(t){"function"==typeof this._$AH?this._$AH.call(this.options?.host??this.element,t):this._$AH.handleEvent(t)}}class at{constructor(t,e,i){this.element=t,this.type=6,this._$AN=void 0,this._$AM=e,this.options=i}get _$AU(){return this._$AM._$AU}_$AI(t){tt(this,t)}}const ct=k.litHtmlPolyfillSupport;ct?.(Q,it),(k.litHtmlVersions??=[]).push("3.3.3");const lt=globalThis;let dt=class extends w{constructor(){super(...arguments),this.renderOptions={host:this},this._$Do=void 0}createRenderRoot(){const t=super.createRenderRoot();return this.renderOptions.renderBefore??=t.firstChild,t}update(t){const e=this.render();this.hasUpdated||(this.renderOptions.isConnected=this.isConnected),super.update(t),this._$Do=((t,e,i)=>{const o=i?.renderBefore??e;let s=o._$litPart$;if(void 0===s){const t=i?.renderBefore??null;o._$litPart$=s=new it(e.insertBefore(z(),t),t,void 0,i??{})}return s._$AI(t),s})(e,this.renderRoot,this.renderOptions)}connectedCallback(){super.connectedCallback(),this._$Do?.setConnected(!0)}disconnectedCallback(){super.disconnectedCallback(),this._$Do?.setConnected(!1)}render(){return G}};dt._$litElement$=!0,dt.finalized=!0,lt.litElementHydrateSupport?.({LitElement:dt});const ht=lt.litElementPolyfillSupport;ht?.({LitElement:dt}),(lt.litElementVersions??=[]).push("4.2.2");const pt=t=>(e,i)=>{void 0!==i?i.addInitializer(()=>{customElements.define(t,e)}):customElements.define(t,e)},ut={attribute:!0,type:String,converter:$,reflect:!1,hasChanged:x},mt=(t=ut,e,i)=>{const{kind:o,metadata:s}=i;let r=globalThis.litPropertyMetadata.get(s);if(void 0===r&&globalThis.litPropertyMetadata.set(s,r=new Map),"setter"===o&&((t=Object.create(t)).wrapped=!0),r.set(i.name,t),"accessor"===o){const{name:o}=i;return{set(i){const s=e.get.call(this);e.set.call(this,i),this.requestUpdate(o,s,t,!0,i)},init(e){return void 0!==e&&this.C(o,void 0,t,e),e}}}if("setter"===o){const{name:o}=i;return function(i){const s=this[o];e.call(this,i),this.requestUpdate(o,s,t,!0,i)}}throw Error("Unsupported decorator location: "+o)};function gt(t){return(e,i)=>"object"==typeof i?mt(t,e,i):((t,e,i)=>{const o=e.hasOwnProperty(i);return e.constructor.createProperty(i,t),o?Object.getOwnPropertyDescriptor(e,i):void 0})(t,e,i)}function _t(t){return gt({...t,state:!0,attribute:!1})}const ft=1,vt=t=>(...e)=>({_$litDirective$:t,values:e});let bt=class{constructor(t){}get _$AU(){return this._$AM._$AU}_$AT(t,e,i){this._$Ct=t,this._$AM=e,this._$Ci=i}_$AS(t,e){return this.update(t,e)}update(t,e){return this.render(...e)}};const $t=vt(class extends bt{constructor(t){if(super(t),t.type!==ft||"class"!==t.name||t.strings?.length>2)throw Error("`classMap()` can only be used in the `class` attribute and must be the only part in the attribute.")}render(t){return" "+Object.keys(t).filter(e=>t[e]).join(" ")+" "}update(t,[e]){if(void 0===this.st){this.st=new Set,void 0!==t.strings&&(this.nt=new Set(t.strings.join(" ").split(/\s/).filter(t=>""!==t)));for(const t in e)e[t]&&!this.nt?.has(t)&&this.st.add(t);return this.render(e)}const i=t.element.classList;for(const t of this.st)t in e||(i.remove(t),this.st.delete(t));for(const t in e){const o=!!e[t];o===this.st.has(t)||this.nt?.has(t)||(o?(i.add(t),this.st.add(t)):(i.remove(t),this.st.delete(t)))}return G}}),xt={},yt=vt(class extends bt{constructor(){super(...arguments),this.key=X}render(t,e){return this.key=t,e}update(t,[e,i]){return e!==this.key&&(((t,e=xt)=>{t._$AH=e})(t),this.key=e),i}}),wt="important",kt=" !"+wt,At=vt(class extends bt{constructor(t){if(super(t),t.type!==ft||"style"!==t.name||t.strings?.length>2)throw Error("The `styleMap` directive must be used in the `style` attribute and must be the only part in the attribute.")}render(t){return Object.keys(t).reduce((e,i)=>{const o=t[i];return null==o?e:e+`${i=i.includes("-")?i:i.replace(/(?:^(webkit|moz|ms|o)|)(?=[A-Z])/g,"-$&").toLowerCase()}:${o};`},"")}update(t,[e]){const{style:i}=t.element;if(void 0===this.ft)return this.ft=new Set(Object.keys(e)),this.render(e);for(const t of this.ft)null==e[t]&&(this.ft.delete(t),t.includes("-")?i.removeProperty(t):i[t]=null);for(const t in e){const o=e[t];if(null!=o){this.ft.add(t);const e="string"==typeof o&&o.endsWith(kt);t.includes("-")||e?i.setProperty(t,e?o.slice(0,-11):o,e?wt:""):i[t]=o}}return G}});var St="0.3.1";const Et="compact-thermostat-card",Mt="compact-thermostat-card-editor",Ct=1e4,Pt="var(--state-inactive-color, var(--disabled-color, #bdbdbd))",Ut={off:Pt,heat:"var(--state-climate-heat-color, #ff8100)",cool:"var(--state-climate-cool-color, #2b9af9)",heat_cool:"var(--state-climate-heat_cool-color, #ffc107)",auto:"var(--state-climate-auto-color, #4caf50)",dry:"var(--state-climate-dry-color, #ff9800)",fan_only:"var(--state-climate-fan_only-color, #00bcd4)"},Ot={heating:Ut.heat,preheating:Ut.heat,defrosting:Ut.heat,cooling:Ut.cool,drying:Ut.dry,fan:Ut.fan_only,idle:Pt,off:Pt},zt=Pt,Tt=new Set(["heating","preheating","cooling","drying"]),Dt={off:"mdi:power",heat:"mdi:fire",cool:"mdi:snowflake",heat_cool:"mdi:sun-snowflake-variant",auto:"mdi:thermostat-auto",dry:"mdi:water-percent",fan_only:"mdi:fan"},Rt={heating:"mdi:fire",preheating:"mdi:heat-wave",defrosting:"mdi:snowflake-melt",cooling:"mdi:snowflake",drying:"mdi:water-percent",fan:"mdi:fan",idle:"mdi:clock-outline",off:"mdi:power"},Nt={none:"mdi:circle-medium",eco:"mdi:leaf",away:"mdi:account-arrow-right",boost:"mdi:rocket-launch",comfort:"mdi:sofa",home:"mdi:home",sleep:"mdi:bed",activity:"mdi:motion-sensor"},jt={off:"Spento",heat:"Riscaldamento",cool:"Raffrescamento",heat_cool:"Caldo/Freddo",auto:"Automatico",dry:"Deumidifica",fan_only:"Ventilazione",heating:"Scalda",preheating:"Preriscaldamento",defrosting:"Sbrinamento",cooling:"Raffresca",drying:"Deumidifica",fan:"Ventila",idle:"Inattivo",unavailable:"Non disponibile",unknown:"Sconosciuto"},Ht=new Set(["off","unavailable","unknown"]),Lt=t=>{if(null==t||""===t)return;const e=Number(t);return Number.isFinite(e)?e:void 0},It=t=>({t:Lt(t.temperature),lo:Lt(t.target_temp_low),hi:Lt(t.target_temp_high)});function Ft(t,e){let i;for(const[o,s]of t){if(o>e)break;i=s}return i}const Bt={title:"Titolo (opzionale)",show_mode_button:"Pulsante modo",show_setpoint_buttons:"Pulsanti − / +",compact:"Modalità compatta",entity:"Termostato",name:"Nome",icon:"Icona",current_sensor:"Sensore temperatura attuale (opzionale)",bar_min:"Barra: minimo °",bar_max:"Barra: massimo °",show_graph:"Grafico storico sotto le righe",graph_hours:"Periodo del grafico (ore)",graph:"Grafico storico",add:"Aggiungi termostato"},qt=[{name:"title",selector:{text:{}}},{type:"grid",name:"",schema:[{name:"show_mode_button",selector:{boolean:{}}},{name:"show_setpoint_buttons",selector:{boolean:{}}},{name:"compact",selector:{boolean:{}}}]},{type:"grid",name:"",schema:[{name:"show_graph",selector:{boolean:{}}},{name:"graph_hours",selector:{number:{min:1,max:336,step:1,mode:"box",unit_of_measurement:"h"}}}]}],Wt=[{name:"entity",required:!0,selector:{entity:{domain:"climate"}}},{type:"grid",name:"",schema:[{name:"name",selector:{text:{}}},{name:"icon",selector:{icon:{}}}]},{name:"current_sensor",selector:{entity:{domain:"sensor",device_class:"temperature"}}},{type:"grid",name:"",schema:[{name:"bar_min",selector:{number:{mode:"box",step:.5}}},{name:"bar_max",selector:{number:{mode:"box",step:.5}}}]},{name:"graph",selector:{boolean:{}}}],Vt=[{name:"add",selector:{entity:{domain:"climate"}}}];let Gt=class extends dt{constructor(){super(...arguments),this._open=-1,this._label=t=>Bt[t.name]??t.name}setConfig(t){const e=(t.entities??[]).map(t=>"string"==typeof t?{entity:t}:t);this._config={...t,entities:e}}connectedCallback(){super.connectedCallback(),customElements.get("ha-form")||customElements.get("hui-tile-card")?.getConfigElement?.()}_emit(t){this._config=t,this.dispatchEvent(new CustomEvent("config-changed",{detail:{config:t},bubbles:!0,composed:!0}))}_globalChanged(t){const e=t.detail.value,i={...this._config,...e};i.title||delete i.title,!1!==i.show_mode_button&&delete i.show_mode_button,!1!==i.show_setpoint_buttons&&delete i.show_setpoint_buttons,i.compact||delete i.compact,!1!==i.show_graph&&delete i.show_graph,i.graph_hours&&24!==Number(i.graph_hours)||delete i.graph_hours,this._emit(i)}_entityChanged(t,e){const i=[...this._config.entities],o=(s=e.detail.value,Object.fromEntries(Object.entries(s).filter(([,t])=>null!=t&&""!==t)));var s;!1!==o.graph&&delete o.graph,i[t]=o,this._emit({...this._config,entities:i})}_add(t){const e=t.detail.value?.add;if(!e)return;const i=[...this._config.entities,{entity:e}];this._emit({...this._config,entities:i}),this.requestUpdate()}_move(t,e){const i=[...this._config.entities],o=t+e;o<0||o>=i.length||([i[t],i[o]]=[i[o],i[t]],this._open===t&&(this._open=o),this._emit({...this._config,entities:i}))}_remove(t){const e=this._config.entities.filter((e,i)=>i!==t);this._open=-1,this._emit({...this._config,entities:e})}render(){if(!this._config||!this.hass)return X;const t=this._config,e={title:t.title??"",show_mode_button:!1!==t.show_mode_button,show_setpoint_buttons:!1!==t.show_setpoint_buttons,compact:!!t.compact,show_graph:!1!==t.show_graph,graph_hours:t.graph_hours??24};return W`
      <ha-form
        .hass=${this.hass}
        .data=${e}
        .schema=${qt}
        .computeLabel=${this._label}
        @value-changed=${this._globalChanged}
      ></ha-form>

      <div class="heading">Termostati</div>
      <div class="list">
        ${t.entities.map((e,i)=>{const o=this.hass.states[e.entity],s=e.name??o?.attributes.friendly_name??e.entity,r=this._open===i;return W`
            <div class="item">
              <div class="head">
                <button class="expand" @click=${()=>this._open=r?-1:i}>
                  <ha-icon .icon=${r?"mdi:chevron-down":"mdi:chevron-right"}></ha-icon>
                  <span class="t">${s}</span>
                  <span class="id">${e.entity}</span>
                </button>
                <button class="ib" title="Su" ?disabled=${0===i} @click=${()=>this._move(i,-1)}>
                  <ha-icon .icon=${"mdi:arrow-up"}></ha-icon>
                </button>
                <button class="ib" title="Giù" ?disabled=${i===t.entities.length-1} @click=${()=>this._move(i,1)}>
                  <ha-icon .icon=${"mdi:arrow-down"}></ha-icon>
                </button>
                <button class="ib" title="Rimuovi" @click=${()=>this._remove(i)}>
                  <ha-icon .icon=${"mdi:delete-outline"}></ha-icon>
                </button>
              </div>
              ${r?W`<div class="body">
                    <ha-form
                      .hass=${this.hass}
                      .data=${{...e,graph:!1!==e.graph}}
                      .schema=${Wt}
                      .computeLabel=${this._label}
                      @value-changed=${t=>this._entityChanged(i,t)}
                    ></ha-form>
                  </div>`:X}
            </div>
          `})}
      </div>
      <ha-form
        .hass=${this.hass}
        .data=${{add:""}}
        .schema=${Vt}
        .computeLabel=${this._label}
        @value-changed=${this._add}
      ></ha-form>
    `}};Gt.styles=a`
    :host {
      display: block;
    }
    .heading {
      margin: 20px 0 8px;
      font-weight: 500;
    }
    .list {
      display: flex;
      flex-direction: column;
      gap: 8px;
      margin-bottom: 12px;
    }
    .item {
      border: 1px solid var(--divider-color);
      border-radius: 10px;
      overflow: hidden;
    }
    .head {
      display: flex;
      align-items: center;
      gap: 2px;
      padding-right: 4px;
    }
    button {
      border: 0;
      background: none;
      color: var(--primary-text-color);
      font: inherit;
      cursor: pointer;
    }
    .expand {
      flex: 1;
      min-width: 0;
      display: flex;
      align-items: center;
      gap: 8px;
      padding: 10px 8px;
      text-align: left;
    }
    .t {
      font-weight: 500;
      white-space: nowrap;
      overflow: hidden;
      text-overflow: ellipsis;
    }
    .id {
      color: var(--secondary-text-color);
      font-size: 12px;
      white-space: nowrap;
      overflow: hidden;
      text-overflow: ellipsis;
    }
    .ib {
      width: 36px;
      height: 36px;
      border-radius: 50%;
      display: grid;
      place-items: center;
      --mdc-icon-size: 20px;
    }
    .ib:hover {
      background: color-mix(in srgb, var(--primary-text-color) 8%, transparent);
    }
    .ib:disabled {
      opacity: 0.3;
      cursor: default;
    }
    .body {
      padding: 4px 12px 12px;
      border-top: 1px solid var(--divider-color);
    }
  `,t([gt({attribute:!1})],Gt.prototype,"hass",void 0),t([_t()],Gt.prototype,"_config",void 0),t([_t()],Gt.prototype,"_open",void 0),Gt=t([pt(Mt)],Gt);const Xt=(t,e)=>void 0!==t&&void 0!==e&&Math.abs(t-e)<.01,Kt=t=>{if(null==t||""===t)return;const e=Number(t);return Number.isFinite(e)?e:void 0};let Zt=class extends dt{constructor(){super(...arguments),this._sel={},this._width=0,this._pending=new Map,this._modePending=new Map,this._formatters=new Map,this._history=new Map,this._histAt=0,this._histLoading=!1,this._onDocumentClick=t=>{if(!this._menu)return;const e=t.composedPath().some(t=>t instanceof HTMLElement&&(t.classList.contains("menu")||t.classList.contains("mode")));e||(this._menu=void 0)}}static getConfigElement(){return document.createElement(Mt)}static getStubConfig(t){return{entities:Object.keys(t.states).filter(t=>t.startsWith("climate.")).slice(0,3).map(t=>({entity:t}))}}setConfig(t){if(!t||!Array.isArray(t.entities)||0===t.entities.length)throw new Error('Specifica almeno un\'entità in "entities"');const e=t.entities.map(t=>"string"==typeof t?{entity:t}:{...t});for(const t of e)if(!t.entity||!t.entity.startsWith("climate."))throw new Error(`Entità non valida: ${t.entity??"(vuota)"} — serve un'entità climate.*`);this._config={...t,entities:e}}get _height(){const t=this._config;if(!t)return 92;const e=t.compact?68:92,i=t.entities.filter(t=>this._graphOn(t)).length;return(t.title?40:0)+t.entities.length*e+96*i}getCardSize(){return Math.ceil(this._height/50)}getGridOptions(){return{columns:12,rows:"auto",min_columns:6}}connectedCallback(){super.connectedCallback(),document.addEventListener("click",this._onDocumentClick,!0)}disconnectedCallback(){super.disconnectedCallback(),document.removeEventListener("click",this._onDocumentClick,!0);for(const t of this._pending.values())clearTimeout(t.timer);clearTimeout(this._undo?.timer),this._undo=void 0,this._resize?.disconnect(),this._resize=void 0}updated(){if(!this._resize){const t=this.shadowRoot?.querySelector(".rows");t&&(this._resize=new ResizeObserver(t=>{const e=Math.round(t[0].contentRect.width);e!==this._width&&(this._width=e)}),this._resize.observe(t))}if(!this._width){const t=Math.round(this.shadowRoot?.querySelector(".rows")?.clientWidth??0);t&&(this._width=t)}this._loadHistory()}_graphOn(t){return!1!==this._config?.show_graph&&!1!==t.graph}get _hours(){const t=Number(this._config?.graph_hours);return Number.isFinite(t)&&t>0?Math.min(t,336):24}_loadHistory(){if(!this.hass?.callWS||!this._config||this._histLoading)return;const t=new Set;for(const e of this._config.entities)this._graphOn(e)&&(t.add(e.entity),e.current_sensor&&t.add(e.current_sensor));if(!t.size)return;const e=`${[...t].sort().join(",")}|${this._hours}`;if(e===this._histKey&&Date.now()-this._histAt<3e5)return;this._histLoading=!0,this._histKey=e;const i=new Date,o=new Date(i.getTime()-36e5*this._hours);this.hass.callWS({type:"history/history_during_period",start_time:o.toISOString(),end_time:i.toISOString(),entity_ids:[...t],include_start_time_state:!0,significant_changes_only:!1,minimal_response:!1,no_attributes:!1}).then(t=>{this._history=new Map(Object.entries(t??{}))}).catch(t=>console.warn(`${Et}: storico non disponibile`,t)).finally(()=>{this._histLoading=!1,this._histAt=Date.now(),this.requestUpdate()})}_onGraphPointer(t,e){const i=t.currentTarget.getBoundingClientRect(),o=i.width-32;if(o<=0)return;const s=Math.min(1,Math.max(0,(t.clientX-i.left)/o)),r=36e5*this._hours;this._hover={entity:e,t:Date.now()-r+s*r}}_renderGraph(t){if(!this._graphOn(t.conf))return X;const e=this._config?.compact?44:60;let i;if(this._histAt&&this._width){const o=Date.now(),s=t.conf.current_sensor?this._history.get(t.conf.current_sensor):void 0,r=function(t,e,i,o,s){const r=t=>Math.min(o,Math.max(i,1e3*t.lu)),n=[];let a={};for(const e of t??[])e.a&&(a=e.a),n.push({t:r(e),s:e.s,a:a});const c=e?e.map(t=>[r(t),Lt(t.s)]):n.map(t=>[t.t,Ht.has(t.s)&&"off"!==t.s?void 0:Lt(t.a.current_temperature)]);c.push([o,s.temp]);const l=n.map(t=>[t.t,Ht.has(t.s)?{}:It(t.a)]);l.push([o,s.off?{}:s.sp]);const d=[],h=(t,e)=>!Ht.has(t)&&"string"==typeof e&&Tt.has(e),p=n.map(t=>({t:t.t,action:h(t.s,t.a.hvac_action)?t.a.hvac_action:void 0}));p.push({t:o,action:!s.off&&s.action&&Tt.has(s.action)?s.action:void 0});for(let t=0;t<p.length-1;t++){const e=p[t].action;if(!e)continue;const i=d[d.length-1];i&&i.action===e&&Math.abs(i.to-p[t].t)<1?i.to=p[t+1].t:d.push({from:p[t].t,to:p[t+1].t,action:e})}return{start:i,end:o,temp:c,sp:l,bands:d}}(this._history.get(t.id),s,o-36e5*this._hours,o,{temp:t.current,sp:t.dual?{lo:t.low,hi:t.high}:{t:t.target},action:t.action,off:t.locked});i=function(t,e){const i=Math.max(60,e.width),o=e.height,s=i-32,r=Math.max(1,t.end-t.start),n=new Intl.NumberFormat(e.lang,{minimumFractionDigits:1,maximumFractionDigits:1}),a=new Intl.NumberFormat(e.lang,{minimumFractionDigits:e.digits,maximumFractionDigits:e.digits}),c=r>864e5,l=new Intl.DateTimeFormat(e.lang,{...c?{weekday:"short",hour:"2-digit"}:{hour:"2-digit",minute:"2-digit"},...e.time}),d=[];for(const[,e]of t.temp)void 0!==e&&d.push(e);for(const[,e]of t.sp)for(const t of[e.t,e.lo,e.hi])void 0!==t&&d.push(t);if(d.length<2)return W`<div class="graph empty">${e.lang.startsWith("it")?"Nessun dato storico":"No history"}</div>`;const h=Math.floor(Math.min(...d)-.3),p=Math.ceil(Math.max(...d)+.3),u=e=>(e-t.start)/r*s,m=t=>o-(t-h)/Math.max(.5,p-h)*o;let g="",_=!1;for(const[e,i]of t.temp)void 0!==i?(g+=`${_?"L":"M"}${u(e).toFixed(1)} ${m(i).toFixed(1)}`,_=!0):_=!1;const f=e=>{let i,o="";for(let s=0;s<t.sp.length-1;s++){const r=t.sp[s][1][e];void 0!==r?(o+=void 0===i?`M${u(t.sp[s][0]).toFixed(1)} ${m(r).toFixed(1)}`:`V${m(r).toFixed(1)}`,o+=`H${u(t.sp[s+1][0]).toFixed(1)}`,i=r):i=void 0}return o},v=f("t"),b=f("lo"),$=f("hi"),x=[0,1/3,2/3,1].map((i,n)=>{const a=0===n?"start":3===n?"end":"middle",c=3===n?e.lang.startsWith("it")?"ora":"now":l.format(new Date(t.start+i*r));return V`<text class="tick" x=${(i*s).toFixed(1)} y=${o+12} text-anchor=${a}>${c}</text>`});let y=X,w=X;if(void 0!==e.hover){const s=Math.min(t.end,Math.max(t.start,e.hover)),r=u(s),c=Ft(t.temp,s),d=Ft(t.sp,s)??{},h=t.bands.find(t=>t.from<=s&&s<=t.to),p=void 0!==d.lo&&void 0!==d.hi&&void 0===d.t?`${a.format(d.lo)}–${a.format(d.hi)}°`:void 0!==d.t?`${a.format(d.t)}°`:"—";y=V`<line class="cursor" x1=${r} x2=${r} y1="0" y2=${o}></line>`;const m=Math.min(i-80,Math.max(80,r));w=W`<div class="gtip" style="left:${m}px">
      ${l.format(new Date(s))} · <b>${void 0===c?"—":`${n.format(c)}°`}</b> ·
      ${e.lang.startsWith("it")?"setpoint":"target"} ${p}${h?W` · <span style="color:${Ot[h.action]}">●</span>`:X}
    </div>`}const k=e.lang.startsWith("it");return W`<div class="graph">
    <svg width="100%" height=${o+16} viewBox="0 0 ${i} ${o+16}" preserveAspectRatio="none">
      ${t.bands.map(t=>{const e=u(t.from),i=Math.max(1.5,u(t.to)-e),s=Ot[t.action];return V`<rect class="band" x=${e} y="0" width=${i} height=${o} style="fill:${s}"></rect>
          <rect class="strip" x=${e} y=${o-3} width=${i} height="3" rx="1.5" style="fill:${s}"></rect>`})}
      <line class="grid" x1="0" x2=${s} y1=${m(p)} y2=${m(p)}></line>
      <line class="grid" x1="0" x2=${s} y1=${m(h)} y2=${m(h)}></line>
      ${v?V`<path class="sp" d=${v}></path>`:X}
      ${b?V`<path class="sp" d=${b} style="stroke:${e.dualColors.lo}"></path>`:X}
      ${$?V`<path class="sp" d=${$} style="stroke:${e.dualColors.hi}"></path>`:X}
      <path class="temp" d=${g}></path>
      <text class="tick" x=${s+6} y=${m(p)+4}>${p}°</text>
      <text class="tick" x=${s+6} y=${m(h)}>${h}°</text>
      ${x} ${y}
    </svg>
    ${w}
    <div class="legend">
      <span><i class="l-temp"></i>${k?"Temperatura":"Temperature"}</span>
      ${v||b||$?W`<span><i class="l-sp"></i>Setpoint</span>`:X}
      ${t.bands.length?W`<span><i class="l-band"></i>${k?"In funzione":"Running"}</span>`:X}
    </div>
  </div>`}(r,{width:this._width-24,height:e,lang:this._lang,time:this._timeOptions,digits:t.step<1?1:0,hover:this._hover?.entity===t.id?this._hover.t:void 0,dualColors:{lo:Ut.heat,hi:Ut.cool}})}else i=W`<div class="graph empty" style="height:${e+30}px"></div>`;return W`<div
      class="gwrap"
      @pointermove=${e=>this._onGraphPointer(e,t.id)}
      @pointerdown=${e=>this._onGraphPointer(e,t.id)}
      @pointerleave=${()=>this._hover=void 0}
    >
      ${i}
    </div>`}willUpdate(t){t.has("hass")&&this.hass&&this._reconcile()}_reconcile(){const t=Date.now();for(const[e,i]of this._pending){if(i.timer||void 0===i.sentAt||this._drag?.entity===e)continue;const o=this.hass.states[e]?.attributes??{},s=Object.entries(i.values).every(([t,e])=>Xt(Kt(o[t]),e));(s||t-i.sentAt>Ct)&&this._pending.delete(e)}for(const[e,i]of this._modePending){const o=this.hass.states[e];(("hvac_mode"===i.kind?o?.state===i.value:o?.attributes.preset_mode===i.value)||t-i.at>Ct)&&this._modePending.delete(e)}}get _lang(){return this.hass?.locale?.language??this.hass?.language??"it"}get _timeOptions(){const t=this.hass?.locale,e="server"===t?.time_zone?this.hass?.config?.time_zone:void 0;let i;if("am_pm"===t?.time_format)i=!0;else if("24"===t?.time_format)i=!1;else if("system"===t?.time_format){const t=new Intl.DateTimeFormat(void 0,{hour:"numeric"}).resolvedOptions().hourCycle;i="h11"===t||"h12"===t}const o={};if(e)try{new Intl.DateTimeFormat(void 0,{timeZone:e}),o.timeZone=e}catch{}return void 0!==i&&(o.hour12=i),o}get _unit(){return this.hass?.config?.unit_system?.temperature??"°C"}_fmt(t,e){const i=`${this._lang}|${e}`;let o=this._formatters.get(i);return o||(o=new Intl.NumberFormat(this._lang,{minimumFractionDigits:e,maximumFractionDigits:e}),this._formatters.set(i,o)),o.format(t)}_label(t,e){if(this._lang.startsWith("it")&&jt[t])return jt[t];try{const i=e();if(i&&i!==t)return i}catch{}return jt[t]??t.charAt(0).toUpperCase()+t.slice(1).replace(/_/g," ")}_modeLabel(t,e){return this._label(e,()=>this.hass.formatEntityState?.(t,e))}_presetLabel(t,e){try{const i=this.hass.formatEntityAttributeValue?.(t,"preset_mode",e);if(i&&i!==e)return i}catch{}return e.charAt(0).toUpperCase()+e.slice(1).replace(/_/g," ")}_statusLabel(t){if(t.unavailable)return jt.unavailable;const e=t.stateObj;let i=t.action?this._label(t.action,()=>this.hass.formatEntityAttributeValue?.(e,"hvac_action",t.action)):this._modeLabel(e,t.mode);const o=e.attributes.preset_mode;return o&&"none"!==o&&(i+=` · ${this._presetLabel(e,o)}`),i}_model(t){const e=t.entity,i=this.hass.states[e],o=i?.attributes??{},s=!i||"unavailable"===i.state||"unknown"===i.state,r=this._pending.get(e),n=this._modePending.get(e),a=i?.state??"unavailable",c=s?void 0:o.hvac_action??void 0;let l=Kt(o.current_temperature);if(t.current_sensor){const e=Kt(this.hass.states[t.current_sensor]?.state);void 0!==e&&(l=e)}const d=t=>r?.values[t]??Kt(o[t]),h=d("target_temp_low"),p=d("target_temp_high"),u=d("temperature"),m=void 0!==h&&void 0!==p&&("heat_cool"===a||void 0===u),g=Kt(o.min_temp)??7,_=Kt(o.max_temp)??35;let f=t.bar_min??g,v=t.bar_max??_;v<=f&&([f,v]=[g,_]);let b=zt;return s||(b=c&&Ot[c]||Ut[a]||zt),{id:e,conf:t,stateObj:i,name:t.name??o.friendly_name??e,icon:t.icon??o.icon??"mdi:thermostat",unavailable:s,locked:s||"off"===a,mode:a,action:c,color:b,current:l,dual:m,hasSetpoint:!s&&(m||void 0!==u),target:u,low:h,high:p,step:Kt(o.target_temp_step)??("°F"===this._unit?1:.5),min:g,max:_,barMin:f,barMax:v,pending:r,modePending:n,offset:s?void 0:this._offset(a,l,u,h,p,m,Kt(o.target_temp_step)??.5)}}_offset(t,e,i,o,s,r,n){if(void 0===e)return;const a=n/2;return r&&void 0!==o&&void 0!==s?e>s+a?{ref:s,delta:e-s}:e<o-a?{ref:o,delta:e-o}:void 0:void 0!==i&&("heat"===t&&e>i+a||"cool"===t&&e<i-a)?{ref:i,delta:e-i}:void 0}_keyFor(t){return t.dual?this._sel[t.id]??"target_temp_low":"temperature"}_setValue(t,e,i){let o=Math.round(i/t.step)*t.step;o=Math.min(t.max,Math.max(t.min,Math.round(100*o)/100)),"target_temp_low"===e&&void 0!==t.high&&(o=Math.min(o,t.high-t.step)),"target_temp_high"===e&&void 0!==t.low&&(o=Math.max(o,t.low+t.step));let s=this._pending.get(t.id);if(!s){const e=t.stateObj?.attributes??{};s={values:{},prev:{temperature:Kt(e.temperature),target_temp_low:Kt(e.target_temp_low),target_temp_high:Kt(e.target_temp_high)}},this._pending.set(t.id,s)}const r="temperature"===e?t.target:"target_temp_low"===e?t.low:t.high;void 0===r||Xt(r,o)||this._haptic(),s.values[e]=o,t.dual&&(s.values.target_temp_low??=t.low,s.values.target_temp_high??=t.high)}_schedule(t){const e=this._pending.get(t);e&&(clearTimeout(e.timer),e.sentAt=void 0,e.timer=window.setTimeout(()=>this._send(t),1500),this.requestUpdate())}_send(t,e=!0){const i=this._pending.get(t);if(!i||!this.hass)return;i.timer=void 0,i.sentAt=Date.now();const o={entity_id:t};void 0!==i.values.temperature&&(o.temperature=i.values.temperature),void 0!==i.values.target_temp_low&&(o.target_temp_low=i.values.target_temp_low),void 0!==i.values.target_temp_high&&(o.target_temp_high=i.values.target_temp_high),e?this._offerUndo(t,i):this._undo?.entity===t&&this._clearUndo(),this.hass.callService("climate","set_temperature",o).catch(e=>{console.error(`${Et}: set_temperature fallito`,e),this._pending.delete(t),this.requestUpdate()}),window.setTimeout(()=>{this._pending.get(t)===i&&void 0!==i.sentAt&&(this._pending.delete(t),this.requestUpdate())},Ct),this.requestUpdate()}_haptic(){window.dispatchEvent(new CustomEvent("haptic",{detail:"selection"}))}_offerUndo(t,e){const i=this._undo?.entity===t?this._undo.prev:void 0,o={};for(const t of Object.keys(e.values)){const s=i?.[t]??e.prev?.[t];void 0!==s&&(o[t]=s)}const s=Object.keys(o).some(t=>!Xt(o[t],e.values[t]));if(clearTimeout(this._undo?.timer),!s||Object.keys(o).length!==Object.keys(e.values).length)return void(this._undo=void 0);const r={entity:t,prev:o,values:{...e.values}};r.timer=window.setTimeout(()=>{this._undo===r&&(this._undo=void 0)},5e3),this._undo=r}_clearUndo(){clearTimeout(this._undo?.timer),this._undo=void 0}_doUndo(){const t=this._undo;if(!t)return;this._clearUndo();const e=this._pending.get(t.entity);e&&clearTimeout(e.timer),this._pending.set(t.entity,{values:{...t.prev}}),this._haptic(),this._send(t.entity,!1)}_step(t,e){const i=this._model(t.conf);if(i.locked||!i.hasSetpoint)return;const o=this._keyFor(i),s="temperature"===o?i.target:"target_temp_low"===o?i.low:i.high;void 0!==s&&(this._setValue(i,o,s+e*i.step),this._schedule(i.id))}_valueAt(t,e,i){const o=t.getBoundingClientRect(),s=o.width>0?Math.min(1,Math.max(0,(e-o.left)/o.width)):0;return i.barMin+s*(i.barMax-i.barMin)}_onBarDown(t,e){if(!(e.locked||!e.hasSetpoint||t.button>0))return"mouse"===t.pointerType?(t.preventDefault(),void this._startDrag(t,e)):void(this._press={entity:e.id,pointerId:t.pointerId,x:t.clientX,y:t.clientY})}_startDrag(t,e){const i=t.currentTarget,o=this._valueAt(i,t.clientX,e);let s="temperature";e.dual&&(s=Math.abs(o-e.low)<=Math.abs(o-e.high)?"target_temp_low":"target_temp_high",this._sel={...this._sel,[e.id]:s});const r=this._pending.get(e.id);r&&clearTimeout(r.timer),r&&(r.timer=void 0);try{i.setPointerCapture(t.pointerId)}catch{}this._drag={entity:e.id,key:s},this._setValue(e,s,o),this.requestUpdate()}_onBarMove(t,e){const i=this._press;if(i?.entity===e.id&&i.pointerId===t.pointerId){const o=Math.abs(t.clientX-i.x),s=Math.abs(t.clientY-i.y);return void(s>8&&s>=o?this._press=void 0:o>8&&o>s&&(this._press=void 0,t.preventDefault(),this._startDrag(t,e)))}this._drag?.entity===e.id&&(this._setValue(this._model(e.conf),this._drag.key,this._valueAt(t.currentTarget,t.clientX,e)),this.requestUpdate())}_onBarUp(t){this._press?.entity===t.id&&(this._press=void 0),this._drag?.entity===t.id&&(this._drag=void 0,this._schedule(t.id))}_onBarKey(t,e){const i="ArrowRight"===t.key||"ArrowUp"===t.key?1:"ArrowLeft"===t.key||"ArrowDown"===t.key?-1:0;i&&(t.preventDefault(),this._step(e,i))}_moreInfo(t){this.dispatchEvent(new CustomEvent("hass-more-info",{detail:{entityId:t},bubbles:!0,composed:!0}))}_toggleMenu(t){t.unavailable||t.modePending||(this._menu=this._menu===t.id?void 0:t.id)}_choose(t,e,i){this._menu=void 0;const o=t.stateObj;if("hvac_mode"===e&&o.state===i||"preset_mode"===e&&o.attributes.preset_mode===i)return;const s={kind:e,value:i,at:Date.now()};this._modePending.set(t.id,s);const r="hvac_mode"===e?"set_hvac_mode":"set_preset_mode";this.hass.callService("climate",r,{entity_id:t.id,[e]:i}).catch(e=>{console.error(`${Et}: ${r} fallito`,e),this._modePending.delete(t.id),this.requestUpdate()}),window.setTimeout(()=>{this._modePending.get(t.id)===s&&(this._modePending.delete(t.id),this.requestUpdate())},Ct),this.requestUpdate()}render(){if(!this._config||!this.hass)return X;const t=this._config,e=t.entities.map(t=>this._model(t));return W`
      <ha-card class=${$t({compact:!!t.compact})}>
        ${t.title?W`<div class="title">${t.title}</div>`:X}
        <div class="rows">${e.map((t,i)=>this._renderRow(t,i===e.length-1&&e.length>1))}</div>
        ${this._renderUndo(e)}
      </ha-card>
    `}_renderUndo(t){const e=this._undo,i=e&&t.find(t=>t.id===e.entity);if(!e||!i)return X;const o=i.step<1?1:0,s=t=>void 0===t?"—":`${this._fmt(t,o)}°`,r=t=>void 0!==t.temperature?s(t.temperature):`${s(t.target_temp_low)}–${s(t.target_temp_high)}`,n=this.hass?.localize?.("ui.common.undo")||"Annulla";return W`<div class="undo" role="status">
      ${yt(e.timer,W`<span class="undo-t"></span>`)}
      <span class="undo-msg">${i.name}: ${r(e.prev)} → <b>${r(e.values)}</b></span>
      <button @click=${()=>this._doUndo()}>${n}</button>
    </div>`}_renderRow(t,e){const i=!1!==this._config.show_mode_button,o="hvac_mode"===t.modePending?.kind?t.modePending.value:t.mode,s=t.unavailable?zt:Ut[o]??zt,r=void 0===t.current||t.unavailable?"—":this._fmt(t.current,1);return W`
      <div
        class=${$t({row:!0,unavailable:t.unavailable,"no-mode":!i})}
        style=${At({"--row-color":t.color,"--mode-color":s})}
      >
        <button class="badge" @click=${()=>this._moreInfo(t.id)} aria-label=${t.name}>
          <ha-icon .icon=${t.icon}></ha-icon>
        </button>
        <div class="info" @click=${()=>this._moreInfo(t.id)}>
          <div class="name">${t.name}</div>
          <div class="status">
            <ha-icon .icon=${t.unavailable?"mdi:alert-circle-outline":t.action&&Rt[t.action]||Dt[t.mode]||"mdi:thermostat"}></ha-icon>
            <span>${this._statusLabel(t)}</span>
          </div>
        </div>
        <div class="cur">
          ${r}<sup>${this._unit}</sup>${t.offset?W`<span class="delta">${t.offset.delta>0?"+":"−"}${this._fmt(Math.abs(t.offset.delta),1)}°</span>`:X}
        </div>
        ${this._renderSetpoint(t)} ${i?this._renderModeButton(t,o,e):X}
        ${this._renderBar(t)} ${this._renderGraph(t)}
      </div>
    `}_renderSetpoint(t){if(!t.hasSetpoint&&!t.unavailable)return W`<div class="sp"></div>`;const e=!1!==this._config.show_setpoint_buttons,i=t.step<1?1:0,o=this._drag?.entity===t.id,s=!!t.pending?.timer,r={tv:!0,dim:t.locked,pending:s||o},n=s?yt(t.pending.timer,W`<span class="deb"></span>`):X;let a;if(t.unavailable)a=W`<div class="tv dim">—</div>`;else if(t.dual){const e=this._keyFor(t),o=e=>{this._sel={...this._sel,[t.id]:e}};a=W`<div class=${$t({...r,dual:!0})}>
        <span class=${$t({hi:!0,on:"target_temp_high"===e})} @click=${()=>o("target_temp_high")}
          >${this._fmt(t.high,i)}°</span
        >
        <span class=${$t({lo:!0,on:"target_temp_low"===e})} @click=${()=>o("target_temp_low")}
          >${this._fmt(t.low,i)}°</span
        >
        ${n}
      </div>`}else a=W`<div class=${$t(r)}>${this._fmt(t.target,i)}°${n}</div>`;return e?W`<div class="sp">
      <button class="pm" ?disabled=${t.locked} @click=${()=>this._step(t,-1)} aria-label="−">−</button>
      ${a}
      <button class="pm" ?disabled=${t.locked} @click=${()=>this._step(t,1)} aria-label="+">+</button>
    </div>`:W`<div class="sp">${a}</div>`}_renderModeButton(t,e,i){const o=this._menu===t.id;return W`
      <button
        class=${$t({mode:!0,pending:!!t.modePending})}
        ?disabled=${t.unavailable}
        aria-haspopup="menu"
        aria-expanded=${o?"true":"false"}
        @click=${()=>this._toggleMenu(t)}
      >
        <ha-icon .icon=${Dt[e]??"mdi:thermostat"}></ha-icon>
      </button>
      ${o?this._renderMenu(t,i):X}
    `}_renderMenu(t,e){const i=t.stateObj,o=i.attributes.hvac_modes??[],s=16&(i.attributes.supported_features??0)?i.attributes.preset_modes??[]:[],r=(e,i,o,s,r,n)=>W`
      <button
        role="menuitemradio"
        aria-checked=${n?"true":"false"}
        class=${$t({on:n})}
        style=${At({"--c":r})}
        @click=${()=>this._choose(t,e,i)}
      >
        <ha-icon .icon=${s}></ha-icon><span>${o}</span>
        ${n?W`<ha-icon class="chk" .icon=${"mdi:check"}></ha-icon>`:X}
      </button>
    `;return W`<div class=${$t({menu:!0,up:e})} role="menu">
      ${o.map(t=>r("hvac_mode",t,this._modeLabel(i,t),Dt[t]??"mdi:thermostat",Ut[t]??zt,i.state===t))}
      ${s.length?W`<div class="sep"></div>
            ${s.map(t=>r("preset_mode",t,this._presetLabel(i,t),Nt[t]??"mdi:tune-variant","var(--primary-color)",i.attributes.preset_mode===t))}`:X}
    </div>`}_renderBar(t){const e=e=>`${(100*Math.min(1,Math.max(0,(e-t.barMin)/(t.barMax-t.barMin)))).toFixed(2)}%`,i=(t,i,o)=>{const s=Math.min(t,i),r=Math.max(t,i);return W`<div class=${o} style=${At({left:e(s),width:`calc(${e(r)} - ${e(s)})`})}></div>`},o=this._drag?.entity===t.id?this._drag.key:void 0,s=t.step<1?1:0,r=(t,i,s)=>W`<div
        class=${$t({dot:!0,t:!0,active:o===t})}
        style=${At({left:e(i),"--dot":s??null})}
      ></div>`,n=!!t.action&&Tt.has(t.action),a=[];if(!t.unavailable&&(t.dual&&a.push(i(t.low,t.high,"range")),t.offset&&void 0!==t.current?a.push(i(t.offset.ref,t.current,"over")):t.dual?n&&void 0!==t.current&&a.push(i("cooling"===t.action?t.high:t.low,t.current,"fill")):n&&void 0!==t.current&&void 0!==t.target&&a.push(i(t.target,t.current,"fill")),t.dual?a.push(r("target_temp_low",t.low,Ut.heat),r("target_temp_high",t.high,Ut.cool)):void 0!==t.target&&a.push(r("temperature",t.target)),void 0!==t.current&&a.push(W`<div class=${$t({dot:!0,c:!0,off:!!t.offset})} style=${At({left:e(t.current)})}></div>`),o)){const i="target_temp_low"===o?t.low:"target_temp_high"===o?t.high:t.target;a.push(W`<div class="bubble" style=${At({left:e(i)})}>${this._fmt(i,s)}°</div>`)}const c=!t.locked&&t.hasSetpoint,l="temperature"===this._keyFor(t)?t.target:"target_temp_low"===this._keyFor(t)?t.low:t.high;return W`<div class="scale">
      <span>${this._fmt(t.barMin,0)}°</span>
      <div
        class=${$t({bar:!0,locked:!c})}
        role="slider"
        tabindex=${c?0:-1}
        aria-label=${t.name}
        aria-valuemin=${t.min}
        aria-valuemax=${t.max}
        aria-valuenow=${l??X}
        aria-disabled=${c?"false":"true"}
        @pointerdown=${e=>this._onBarDown(e,t)}
        @pointermove=${e=>this._onBarMove(e,t)}
        @pointerup=${()=>this._onBarUp(t)}
        @pointercancel=${()=>this._onBarUp(t)}
        @keydown=${e=>this._onBarKey(e,t)}
      >
        <div class="track"></div>
        ${a}
      </div>
      <span>${this._fmt(t.barMax,0)}°</span>
    </div>`}};Zt.styles=a`
    :host {
      --ctc-disabled: var(--state-inactive-color, var(--disabled-color, #bdbdbd));
      --ctc-warning: var(--warning-color, #ffa600);
    }
    ha-card {
      position: relative;
      height: 100%;
      overflow: visible;
      display: flex;
      flex-direction: column;
      container-type: inline-size;
    }
    .undo {
      position: absolute;
      left: 8px;
      right: 8px;
      bottom: 8px;
      z-index: 5;
      display: flex;
      align-items: center;
      gap: 8px;
      padding: 6px 6px 6px 12px;
      border-radius: 10px;
      overflow: hidden;
      background: var(--primary-text-color);
      color: var(--card-background-color, var(--ha-card-background, #fff));
      font-size: 13px;
      box-shadow: 0 2px 8px rgba(0, 0, 0, 0.3);
      animation: undo-in 0.15s ease-out;
    }
    .undo-msg {
      flex: 1;
      min-width: 0;
      overflow: hidden;
      text-overflow: ellipsis;
      white-space: nowrap;
    }
    .undo button {
      flex: none;
      border: none;
      background: color-mix(in srgb, currentColor 14%, transparent);
      color: inherit;
      font: inherit;
      font-weight: 700;
      text-transform: uppercase;
      padding: 6px 10px;
      border-radius: 6px;
      cursor: pointer;
    }
    .undo-t {
      position: absolute;
      left: 0;
      bottom: 0;
      height: 2px;
      width: 100%;
      background: currentColor;
      opacity: 0.4;
      transform-origin: left;
      animation: undo-t ${5e3}ms linear forwards;
    }
    @keyframes undo-t {
      to {
        transform: scaleX(0);
      }
    }
    @keyframes undo-in {
      from {
        opacity: 0;
        transform: translateY(6px);
      }
    }
    .title {
      height: ${40}px;
      box-sizing: border-box;
      display: flex;
      align-items: flex-end;
      padding: 0 16px 4px;
      font-size: 16px;
      font-weight: 500;
      color: var(--primary-text-color);
    }
    .rows {
      flex: 1;
      display: flex;
      flex-direction: column;
    }
    .row {
      position: relative;
      flex: 1 0 auto;
      box-sizing: border-box;
      min-height: ${92}px;
      display: grid;
      padding: 12px 12px 8px;
      grid-template-columns: 40px minmax(0, 1fr) auto auto 36px;
      grid-template-areas: 'icon info cur sp mode' 'scale scale scale scale scale';
      column-gap: 10px;
      row-gap: 4px;
      align-content: center;
      align-items: center;
      color: var(--primary-text-color);
    }
    .row.no-mode {
      grid-template-columns: 40px minmax(0, 1fr) auto auto;
      grid-template-areas: 'icon info cur sp' 'scale scale scale scale';
    }
    .row + .row {
      border-top: 1px solid var(--divider-color);
    }
    .compact .row {
      min-height: ${68}px;
      padding: 6px 12px 2px;
      row-gap: 0;
    }
    .compact .status {
      display: none;
    }
    button {
      font: inherit;
      -webkit-tap-highlight-color: transparent;
    }
    .badge {
      grid-area: icon;
      width: 40px;
      height: 40px;
      border-radius: 50%;
      border: 0;
      padding: 0;
      cursor: pointer;
      display: grid;
      place-items: center;
      color: var(--row-color);
      background: color-mix(in srgb, var(--row-color) 18%, transparent);
      --mdc-icon-size: 22px;
    }
    .compact .badge {
      width: 34px;
      height: 34px;
      --mdc-icon-size: 19px;
    }
    .info {
      grid-area: info;
      min-width: 0;
      cursor: pointer;
    }
    .name {
      font-size: 15px;
      font-weight: 500;
      white-space: nowrap;
      overflow: hidden;
      text-overflow: ellipsis;
    }
    .status {
      display: flex;
      align-items: center;
      gap: 4px;
      margin-top: 2px;
      font-size: 12.5px;
      color: var(--secondary-text-color);
      white-space: nowrap;
      overflow: hidden;
      --mdc-icon-size: 14px;
    }
    .status ha-icon {
      color: var(--row-color);
      display: flex;
      flex: none;
    }
    .status span {
      overflow: hidden;
      text-overflow: ellipsis;
    }
    .cur {
      grid-area: cur;
      font-size: 26px;
      line-height: 1;
      letter-spacing: -0.5px;
      font-variant-numeric: tabular-nums;
      white-space: nowrap;
    }
    .cur sup {
      font-size: 13px;
      color: var(--secondary-text-color);
      margin-left: 1px;
    }
    .compact .cur {
      font-size: 21px;
    }
    .sp {
      grid-area: sp;
      display: flex;
      align-items: center;
      gap: 2px;
    }
    .pm {
      width: 32px;
      height: 32px;
      border-radius: 50%;
      border: 0;
      cursor: pointer;
      padding: 0;
      background: color-mix(in srgb, var(--primary-text-color) 9%, transparent);
      color: var(--primary-text-color);
      font-size: 18px;
      line-height: 1;
    }
    .pm:disabled {
      opacity: 0.35;
      cursor: default;
    }
    .tv {
      position: relative;
      min-width: 48px;
      text-align: center;
      font-size: 17px;
      font-weight: 500;
      color: var(--row-color);
      font-variant-numeric: tabular-nums;
    }
    .tv.dim {
      color: var(--ctc-disabled);
    }
    .tv.pending {
      color: var(--primary-color);
    }
    .deb {
      position: absolute;
      left: 6px;
      bottom: -5px;
      height: 2px;
      border-radius: 2px;
      background: var(--primary-color);
      animation: deb ${1500}ms linear forwards;
    }
    @keyframes deb {
      from {
        width: 0;
      }
      to {
        width: calc(100% - 12px);
      }
    }
    .tv.dual {
      display: flex;
      flex-direction: column;
      gap: 1px;
      font-size: 14px;
      line-height: 1.15;
    }
    .tv.dual span {
      cursor: pointer;
      border-radius: 4px;
      padding: 0 3px;
      opacity: 0.55;
    }
    .tv.dual span.on {
      opacity: 1;
      background: color-mix(in srgb, var(--primary-text-color) 9%, transparent);
    }
    .tv.dual .lo {
      color: ${n(Ut.heat)};
    }
    .tv.dual .hi {
      color: ${n(Ut.cool)};
    }
    .tv.dual.pending span {
      color: var(--primary-color);
    }
    .tv.dual .deb {
      opacity: 1;
      padding: 0;
    }
    .mode {
      grid-area: mode;
      position: relative;
      width: 36px;
      height: 36px;
      border-radius: 50%;
      border: 0;
      padding: 0;
      cursor: pointer;
      display: grid;
      place-items: center;
      background: color-mix(in srgb, var(--mode-color) 18%, transparent);
      color: var(--mode-color);
      --mdc-icon-size: 19px;
    }
    .mode ha-icon {
      display: flex;
    }
    .mode.pending {
      background: color-mix(in srgb, var(--primary-color) 14%, transparent);
    }
    .mode.pending::after {
      content: '';
      position: absolute;
      inset: -3px;
      border-radius: 50%;
      border: 2px solid transparent;
      border-top-color: var(--primary-color);
      border-right-color: var(--primary-color);
      animation: spin 0.8s linear infinite;
    }
    @keyframes spin {
      to {
        transform: rotate(360deg);
      }
    }
    .menu {
      position: absolute;
      z-index: 5;
      right: 8px;
      top: calc(12px + 40px);
      min-width: 200px;
      padding: 6px;
      border-radius: 12px;
      background: var(--card-background-color, var(--ha-card-background, #fff));
      border: 1px solid var(--divider-color);
      box-shadow: 0 8px 28px rgba(0, 0, 0, 0.35);
    }
    .menu.up {
      top: auto;
      bottom: calc(100% - 8px);
    }
    .menu button {
      display: flex;
      align-items: center;
      gap: 10px;
      width: 100%;
      padding: 9px 10px;
      border: 0;
      border-radius: 8px;
      background: none;
      color: var(--primary-text-color);
      font-size: 14px;
      text-align: left;
      cursor: pointer;
      --mdc-icon-size: 20px;
    }
    .menu button:hover {
      background: color-mix(in srgb, var(--primary-text-color) 8%, transparent);
    }
    .menu button.on {
      background: color-mix(in srgb, var(--c) 16%, transparent);
    }
    .menu button ha-icon {
      color: var(--c);
      display: flex;
    }
    .menu button .chk {
      margin-left: auto;
      color: var(--primary-text-color);
      --mdc-icon-size: 16px;
    }
    .menu .sep {
      height: 1px;
      margin: 4px 6px;
      background: var(--divider-color);
    }
    .scale {
      grid-area: scale;
      display: flex;
      align-items: center;
      gap: 8px;
      font-size: 11px;
      color: var(--secondary-text-color);
      font-variant-numeric: tabular-nums;
    }
    .scale > span {
      flex: none;
      min-width: 22px;
    }
    .scale > span:last-child {
      text-align: right;
    }
    .bar {
      position: relative;
      flex: 1;
      height: 28px;
      cursor: pointer;
      touch-action: pan-y;
      user-select: none;
      outline: none;
    }
    .compact .bar {
      height: 24px;
    }
    .bar.locked {
      cursor: default;
    }
    .bar:focus-visible .dot.t {
      box-shadow:
        0 0 0 3px var(--card-background-color, var(--ha-card-background, #fff)),
        0 0 0 5px var(--primary-color);
    }
    .track,
    .fill,
    .range,
    .over {
      position: absolute;
      top: 50%;
      height: 6px;
      margin-top: -3px;
      border-radius: 3px;
    }
    .track {
      left: 0;
      right: 0;
      background: var(--row-color);
      opacity: 0.22;
    }
    .range {
      background: var(--secondary-text-color);
      opacity: 0.35;
    }
    .fill {
      background: var(--row-color);
    }
    .dot {
      position: absolute;
      top: 50%;
      border-radius: 50%;
      transform: translate(-50%, -50%);
      transition:
        width 0.12s,
        height 0.12s;
    }
    .dot.t {
      width: 18px;
      height: 18px;
      background: var(--dot, var(--row-color));
      box-shadow: 0 0 0 3px var(--card-background-color, var(--ha-card-background, #fff));
    }
    .dot.t.active {
      width: 24px;
      height: 24px;
      box-shadow:
        0 0 0 3px var(--card-background-color, var(--ha-card-background, #fff)),
        0 0 0 9px color-mix(in srgb, var(--dot, var(--row-color)) 25%, transparent);
    }
    .bar.locked .dot.t {
      background: var(--ctc-disabled);
    }
    .dot.c {
      width: 12px;
      height: 12px;
      box-sizing: border-box;
      border: 3px solid var(--primary-text-color);
      background: var(--card-background-color, var(--ha-card-background, #fff));
      box-shadow: 0 0 0 2px var(--card-background-color, var(--ha-card-background, #fff));
    }
    .dot.c.off {
      border-color: var(--ctc-warning);
    }
    .over {
      background: repeating-linear-gradient(135deg, var(--row-color) 0 3px, transparent 3px 6px);
    }
    .delta {
      display: inline-block;
      margin-left: 6px;
      padding: 1px 6px;
      border-radius: 6px;
      font-size: 12px;
      font-weight: 500;
      letter-spacing: 0;
      vertical-align: 5px;
      color: color-mix(in srgb, var(--ctc-warning) 65%, var(--primary-text-color));
      background: color-mix(in srgb, var(--ctc-warning) 18%, transparent);
    }
    .bubble {
      position: absolute;
      bottom: calc(100% + 4px);
      transform: translateX(-50%);
      padding: 2px 7px;
      border-radius: 6px;
      background: var(--primary-color);
      color: var(--text-primary-color, #fff);
      font-size: 12px;
      font-weight: 500;
      white-space: nowrap;
      pointer-events: none;
      z-index: 2;
    }
    .gwrap {
      grid-column: 1 / -1;
      position: relative;
      margin-top: 6px;
      touch-action: pan-y;
    }
    .graph svg {
      display: block;
      overflow: visible;
    }
    .graph.empty {
      display: grid;
      place-items: center;
      min-height: 40px;
      font-size: 12px;
      color: var(--secondary-text-color);
    }
    .graph .band {
      opacity: 0.13;
    }
    .graph .strip {
      opacity: 0.9;
    }
    .graph .grid {
      stroke: var(--divider-color);
      stroke-width: 1;
    }
    .graph .sp {
      fill: none;
      stroke: var(--mode-color);
      stroke-width: 1.6;
      stroke-dasharray: 4 3;
    }
    .graph .temp {
      fill: none;
      stroke: var(--primary-text-color);
      stroke-width: 1.8;
      stroke-linejoin: round;
      stroke-linecap: round;
    }
    .graph .tick {
      font-size: 10px;
      fill: var(--secondary-text-color);
    }
    .graph .cursor {
      stroke: var(--secondary-text-color);
      stroke-width: 1;
    }
    .gtip {
      position: absolute;
      top: -4px;
      transform: translate(-50%, -100%);
      padding: 3px 8px;
      border-radius: 8px;
      background: var(--card-background-color, var(--ha-card-background, #fff));
      border: 1px solid var(--divider-color);
      box-shadow: 0 4px 12px rgba(0, 0, 0, 0.25);
      font-size: 11.5px;
      white-space: nowrap;
      pointer-events: none;
      z-index: 3;
    }
    .gtip b {
      font-weight: 500;
    }
    .legend {
      display: flex;
      gap: 14px;
      margin-top: 2px;
      font-size: 11px;
      color: var(--secondary-text-color);
    }
    .legend i {
      display: inline-block;
      width: 14px;
      margin-right: 4px;
      vertical-align: middle;
    }
    .l-temp {
      border-top: 2px solid var(--primary-text-color);
    }
    .l-sp {
      border-top: 2px dashed var(--mode-color);
    }
    .l-band {
      height: 8px;
      border-radius: 2px;
      background: var(--mode-color);
      opacity: 0.35;
    }
    .compact .legend {
      display: none;
    }
    .unavailable {
      opacity: 0.5;
    }
    .unavailable .info,
    .unavailable .badge {
      cursor: default;
    }
    .unavailable button {
      cursor: not-allowed;
    }
    @container (max-width: 420px) {
      .row {
        column-gap: 6px;
        padding-left: 10px;
        padding-right: 8px;
        grid-template-columns: 34px minmax(0, 1fr) auto auto 32px;
      }
      .row.no-mode {
        grid-template-columns: 34px minmax(0, 1fr) auto auto;
      }
      .badge,
      .compact .badge {
        width: 34px;
        height: 34px;
        --mdc-icon-size: 19px;
      }
      .cur,
      .compact .cur {
        font-size: 20px;
      }
      .delta {
        margin-left: 3px;
        padding: 0 4px;
        font-size: 11px;
      }
      .pm {
        width: 28px;
        height: 28px;
      }
      .tv {
        min-width: 42px;
        font-size: 15px;
      }
      .mode {
        width: 32px;
        height: 32px;
      }
    }
  `,t([gt({attribute:!1})],Zt.prototype,"hass",void 0),t([_t()],Zt.prototype,"_config",void 0),t([_t()],Zt.prototype,"_menu",void 0),t([_t()],Zt.prototype,"_drag",void 0),t([_t()],Zt.prototype,"_sel",void 0),t([_t()],Zt.prototype,"_width",void 0),t([_t()],Zt.prototype,"_hover",void 0),t([_t()],Zt.prototype,"_undo",void 0),Zt=t([pt(Et)],Zt),window.customCards=window.customCards??[],window.customCards.some(t=>t.type===Et)||window.customCards.push({type:Et,name:"Compact Thermostat Card",description:"Più termostati in righe compatte con barra del setpoint trascinabile.",preview:!0,documentationURL:"https://github.com/arozoire/compact-thermostat-card"}),console.info(`%c COMPACT-THERMOSTAT-CARD %c ${St} `,"color:#fff;background:#fe640b;font-weight:600","color:#fe640b;background:transparent");export{Zt as CompactThermostatCard};
