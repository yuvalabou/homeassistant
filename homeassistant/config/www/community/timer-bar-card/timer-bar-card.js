/*! *****************************************************************************
Copyright (c) Microsoft Corporation.

Permission to use, copy, modify, and/or distribute this software for any
purpose with or without fee is hereby granted.

THE SOFTWARE IS PROVIDED "AS IS" AND THE AUTHOR DISCLAIMS ALL WARRANTIES WITH
REGARD TO THIS SOFTWARE INCLUDING ALL IMPLIED WARRANTIES OF MERCHANTABILITY
AND FITNESS. IN NO EVENT SHALL THE AUTHOR BE LIABLE FOR ANY SPECIAL, DIRECT,
INDIRECT, OR CONSEQUENTIAL DAMAGES OR ANY DAMAGES WHATSOEVER RESULTING FROM
LOSS OF USE, DATA OR PROFITS, WHETHER IN AN ACTION OF CONTRACT, NEGLIGENCE OR
OTHER TORTIOUS ACTION, ARISING OUT OF OR IN CONNECTION WITH THE USE OR
PERFORMANCE OF THIS SOFTWARE.
***************************************************************************** */
function t(t,e,i,n){var r,s=arguments.length,o=s<3?e:n;if("object"==typeof Reflect&&"function"==typeof Reflect.decorate)o=Reflect.decorate(t,e,i,n);else for(var a=t.length-1;a>=0;a--)(r=t[a])&&(o=(s<3?r(o):s>3?r(e,i,o):r(e,i))||o);return s>3&&o&&Object.defineProperty(e,i,o),o
/**
 * @license
 * Copyright 2019 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */}const e=window,i=e.ShadowRoot&&(void 0===e.ShadyCSS||e.ShadyCSS.nativeShadow)&&"adoptedStyleSheets"in Document.prototype&&"replace"in CSSStyleSheet.prototype,n=Symbol(),r=new WeakMap;let s=class{constructor(t,e,i){if(this._$cssResult$=!0,i!==n)throw Error("CSSResult is not constructable. Use `unsafeCSS` or `css` instead.");this.cssText=t,this.t=e}get styleSheet(){let t=this.o;const e=this.t;if(i&&void 0===t){const i=void 0!==e&&1===e.length;i&&(t=r.get(e)),void 0===t&&((this.o=t=new CSSStyleSheet).replaceSync(this.cssText),i&&r.set(e,t))}return t}toString(){return this.cssText}};const o=(t,...e)=>{const i=1===t.length?t[0]:e.reduce((e,i,n)=>e+(t=>{if(!0===t._$cssResult$)return t.cssText;if("number"==typeof t)return t;throw Error("Value passed to 'css' function must be a 'css' function result: "+t+". Use 'unsafeCSS' to pass non-literal values, but take care to ensure page security.")})(i)+t[n+1],t[0]);return new s(i,t,n)},a=i?t=>t:t=>t instanceof CSSStyleSheet?(t=>{let e="";for(const i of t.cssRules)e+=i.cssText;return(t=>new s("string"==typeof t?t:t+"",void 0,n))(e)})(t):t;
/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */var c;const h=window,l=h.trustedTypes,u=l?l.emptyScript:"",d=h.reactiveElementPolyfillSupport,m={toAttribute(t,e){switch(e){case Boolean:t=t?u:null;break;case Object:case Array:t=null==t?t:JSON.stringify(t)}return t},fromAttribute(t,e){let i=t;switch(e){case Boolean:i=null!==t;break;case Number:i=null===t?null:Number(t);break;case Object:case Array:try{i=JSON.parse(t)}catch(t){i=null}}return i}},f=(t,e)=>e!==t&&(e==e||t==t),p={attribute:!0,type:String,converter:m,reflect:!1,hasChanged:f};let g=class extends HTMLElement{constructor(){super(),this._$Ei=new Map,this.isUpdatePending=!1,this.hasUpdated=!1,this._$El=null,this.u()}static addInitializer(t){var e;this.finalize(),(null!==(e=this.h)&&void 0!==e?e:this.h=[]).push(t)}static get observedAttributes(){this.finalize();const t=[];return this.elementProperties.forEach((e,i)=>{const n=this._$Ep(i,e);void 0!==n&&(this._$Ev.set(n,i),t.push(n))}),t}static createProperty(t,e=p){if(e.state&&(e.attribute=!1),this.finalize(),this.elementProperties.set(t,e),!e.noAccessor&&!this.prototype.hasOwnProperty(t)){const i="symbol"==typeof t?Symbol():"__"+t,n=this.getPropertyDescriptor(t,i,e);void 0!==n&&Object.defineProperty(this.prototype,t,n)}}static getPropertyDescriptor(t,e,i){return{get(){return this[e]},set(n){const r=this[t];this[e]=n,this.requestUpdate(t,r,i)},configurable:!0,enumerable:!0}}static getPropertyOptions(t){return this.elementProperties.get(t)||p}static finalize(){if(this.hasOwnProperty("finalized"))return!1;this.finalized=!0;const t=Object.getPrototypeOf(this);if(t.finalize(),void 0!==t.h&&(this.h=[...t.h]),this.elementProperties=new Map(t.elementProperties),this._$Ev=new Map,this.hasOwnProperty("properties")){const t=this.properties,e=[...Object.getOwnPropertyNames(t),...Object.getOwnPropertySymbols(t)];for(const i of e)this.createProperty(i,t[i])}return this.elementStyles=this.finalizeStyles(this.styles),!0}static finalizeStyles(t){const e=[];if(Array.isArray(t)){const i=new Set(t.flat(1/0).reverse());for(const t of i)e.unshift(a(t))}else void 0!==t&&e.push(a(t));return e}static _$Ep(t,e){const i=e.attribute;return!1===i?void 0:"string"==typeof i?i:"string"==typeof t?t.toLowerCase():void 0}u(){var t;this._$E_=new Promise(t=>this.enableUpdating=t),this._$AL=new Map,this._$Eg(),this.requestUpdate(),null===(t=this.constructor.h)||void 0===t||t.forEach(t=>t(this))}addController(t){var e,i;(null!==(e=this._$ES)&&void 0!==e?e:this._$ES=[]).push(t),void 0!==this.renderRoot&&this.isConnected&&(null===(i=t.hostConnected)||void 0===i||i.call(t))}removeController(t){var e;null===(e=this._$ES)||void 0===e||e.splice(this._$ES.indexOf(t)>>>0,1)}_$Eg(){this.constructor.elementProperties.forEach((t,e)=>{this.hasOwnProperty(e)&&(this._$Ei.set(e,this[e]),delete this[e])})}createRenderRoot(){var t;const n=null!==(t=this.shadowRoot)&&void 0!==t?t:this.attachShadow(this.constructor.shadowRootOptions);return((t,n)=>{i?t.adoptedStyleSheets=n.map(t=>t instanceof CSSStyleSheet?t:t.styleSheet):n.forEach(i=>{const n=document.createElement("style"),r=e.litNonce;void 0!==r&&n.setAttribute("nonce",r),n.textContent=i.cssText,t.appendChild(n)})})(n,this.constructor.elementStyles),n}connectedCallback(){var t;void 0===this.renderRoot&&(this.renderRoot=this.createRenderRoot()),this.enableUpdating(!0),null===(t=this._$ES)||void 0===t||t.forEach(t=>{var e;return null===(e=t.hostConnected)||void 0===e?void 0:e.call(t)})}enableUpdating(t){}disconnectedCallback(){var t;null===(t=this._$ES)||void 0===t||t.forEach(t=>{var e;return null===(e=t.hostDisconnected)||void 0===e?void 0:e.call(t)})}attributeChangedCallback(t,e,i){this._$AK(t,i)}_$EO(t,e,i=p){var n;const r=this.constructor._$Ep(t,i);if(void 0!==r&&!0===i.reflect){const s=(void 0!==(null===(n=i.converter)||void 0===n?void 0:n.toAttribute)?i.converter:m).toAttribute(e,i.type);this._$El=t,null==s?this.removeAttribute(r):this.setAttribute(r,s),this._$El=null}}_$AK(t,e){var i;const n=this.constructor,r=n._$Ev.get(t);if(void 0!==r&&this._$El!==r){const t=n.getPropertyOptions(r),s="function"==typeof t.converter?{fromAttribute:t.converter}:void 0!==(null===(i=t.converter)||void 0===i?void 0:i.fromAttribute)?t.converter:m;this._$El=r,this[r]=s.fromAttribute(e,t.type),this._$El=null}}requestUpdate(t,e,i){let n=!0;void 0!==t&&(((i=i||this.constructor.getPropertyOptions(t)).hasChanged||f)(this[t],e)?(this._$AL.has(t)||this._$AL.set(t,e),!0===i.reflect&&this._$El!==t&&(void 0===this._$EC&&(this._$EC=new Map),this._$EC.set(t,i))):n=!1),!this.isUpdatePending&&n&&(this._$E_=this._$Ej())}async _$Ej(){this.isUpdatePending=!0;try{await this._$E_}catch(t){Promise.reject(t)}const t=this.scheduleUpdate();return null!=t&&await t,!this.isUpdatePending}scheduleUpdate(){return this.performUpdate()}performUpdate(){var t;if(!this.isUpdatePending)return;this.hasUpdated,this._$Ei&&(this._$Ei.forEach((t,e)=>this[e]=t),this._$Ei=void 0);let e=!1;const i=this._$AL;try{e=this.shouldUpdate(i),e?(this.willUpdate(i),null===(t=this._$ES)||void 0===t||t.forEach(t=>{var e;return null===(e=t.hostUpdate)||void 0===e?void 0:e.call(t)}),this.update(i)):this._$Ek()}catch(t){throw e=!1,this._$Ek(),t}e&&this._$AE(i)}willUpdate(t){}_$AE(t){var e;null===(e=this._$ES)||void 0===e||e.forEach(t=>{var e;return null===(e=t.hostUpdated)||void 0===e?void 0:e.call(t)}),this.hasUpdated||(this.hasUpdated=!0,this.firstUpdated(t)),this.updated(t)}_$Ek(){this._$AL=new Map,this.isUpdatePending=!1}get updateComplete(){return this.getUpdateComplete()}getUpdateComplete(){return this._$E_}shouldUpdate(t){return!0}update(t){void 0!==this._$EC&&(this._$EC.forEach((t,e)=>this._$EO(e,this[e],t)),this._$EC=void 0),this._$Ek()}updated(t){}firstUpdated(t){}};
/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */
var _;g.finalized=!0,g.elementProperties=new Map,g.elementStyles=[],g.shadowRootOptions={mode:"open"},null==d||d({ReactiveElement:g}),(null!==(c=h.reactiveElementVersions)&&void 0!==c?c:h.reactiveElementVersions=[]).push("1.5.0");const v=window,y=v.trustedTypes,b=y?y.createPolicy("lit-html",{createHTML:t=>t}):void 0,$=`lit$${(Math.random()+"").slice(9)}$`,w="?"+$,S=`<${w}>`,C=document,x=(t="")=>C.createComment(t),A=t=>null===t||"object"!=typeof t&&"function"!=typeof t,E=Array.isArray,M=/<(?:(!--|\/[^a-zA-Z])|(\/?[a-zA-Z][^>\s]*)|(\/?$))/g,k=/-->/g,O=/>/g,D=RegExp(">|[ \t\n\f\r](?:([^\\s\"'>=/]+)([ \t\n\f\r]*=[ \t\n\f\r]*(?:[^ \t\n\f\r\"'`<>=]|(\"|')|))|$)","g"),N=/'/g,T=/"/g,H=/^(?:script|style|textarea|title)$/i,R=(t=>(e,...i)=>({_$litType$:t,strings:e,values:i}))(1),j=Symbol.for("lit-noChange"),P=Symbol.for("lit-nothing"),U=new WeakMap,z=C.createTreeWalker(C,129,null,!1);class I{constructor({strings:t,_$litType$:e},i){let n;this.parts=[];let r=0,s=0;const o=t.length-1,a=this.parts,[c,h]=((t,e)=>{const i=t.length-1,n=[];let r,s=2===e?"<svg>":"",o=M;for(let e=0;e<i;e++){const i=t[e];let a,c,h=-1,l=0;for(;l<i.length&&(o.lastIndex=l,c=o.exec(i),null!==c);)l=o.lastIndex,o===M?"!--"===c[1]?o=k:void 0!==c[1]?o=O:void 0!==c[2]?(H.test(c[2])&&(r=RegExp("</"+c[2],"g")),o=D):void 0!==c[3]&&(o=D):o===D?">"===c[0]?(o=null!=r?r:M,h=-1):void 0===c[1]?h=-2:(h=o.lastIndex-c[2].length,a=c[1],o=void 0===c[3]?D:'"'===c[3]?T:N):o===T||o===N?o=D:o===k||o===O?o=M:(o=D,r=void 0);const u=o===D&&t[e+1].startsWith("/>")?" ":"";s+=o===M?i+S:h>=0?(n.push(a),i.slice(0,h)+"$lit$"+i.slice(h)+$+u):i+$+(-2===h?(n.push(void 0),e):u)}const a=s+(t[i]||"<?>")+(2===e?"</svg>":"");if(!Array.isArray(t)||!t.hasOwnProperty("raw"))throw Error("invalid template strings array");return[void 0!==b?b.createHTML(a):a,n]})(t,e);if(this.el=I.createElement(c,i),z.currentNode=this.el.content,2===e){const t=this.el.content,e=t.firstChild;e.remove(),t.append(...e.childNodes)}for(;null!==(n=z.nextNode())&&a.length<o;){if(1===n.nodeType){if(n.hasAttributes()){const t=[];for(const e of n.getAttributeNames())if(e.endsWith("$lit$")||e.startsWith($)){const i=h[s++];if(t.push(e),void 0!==i){const t=n.getAttribute(i.toLowerCase()+"$lit$").split($),e=/([.?@])?(.*)/.exec(i);a.push({type:1,index:r,name:e[2],strings:t,ctor:"."===e[1]?F:"?"===e[1]?V:"@"===e[1]?Z:q})}else a.push({type:6,index:r})}for(const e of t)n.removeAttribute(e)}if(H.test(n.tagName)){const t=n.textContent.split($),e=t.length-1;if(e>0){n.textContent=y?y.emptyScript:"";for(let i=0;i<e;i++)n.append(t[i],x()),z.nextNode(),a.push({type:2,index:++r});n.append(t[e],x())}}}else if(8===n.nodeType)if(n.data===w)a.push({type:2,index:r});else{let t=-1;for(;-1!==(t=n.data.indexOf($,t+1));)a.push({type:7,index:r}),t+=$.length-1}r++}}static createElement(t,e){const i=C.createElement("template");return i.innerHTML=t,i}}function Y(t,e,i=t,n){var r,s,o,a;if(e===j)return e;let c=void 0!==n?null===(r=i._$Co)||void 0===r?void 0:r[n]:i._$Cl;const h=A(e)?void 0:e._$litDirective$;return(null==c?void 0:c.constructor)!==h&&(null===(s=null==c?void 0:c._$AO)||void 0===s||s.call(c,!1),void 0===h?c=void 0:(c=new h(t),c._$AT(t,i,n)),void 0!==n?(null!==(o=(a=i)._$Co)&&void 0!==o?o:a._$Co=[])[n]=c:i._$Cl=c),void 0!==c&&(e=Y(t,c._$AS(t,e.values),c,n)),e}class W{constructor(t,e){this.u=[],this._$AN=void 0,this._$AD=t,this._$AM=e}get parentNode(){return this._$AM.parentNode}get _$AU(){return this._$AM._$AU}v(t){var e;const{el:{content:i},parts:n}=this._$AD,r=(null!==(e=null==t?void 0:t.creationScope)&&void 0!==e?e:C).importNode(i,!0);z.currentNode=r;let s=z.nextNode(),o=0,a=0,c=n[0];for(;void 0!==c;){if(o===c.index){let e;2===c.type?e=new L(s,s.nextSibling,this,t):1===c.type?e=new c.ctor(s,c.name,c.strings,this,t):6===c.type&&(e=new J(s,this,t)),this.u.push(e),c=n[++a]}o!==(null==c?void 0:c.index)&&(s=z.nextNode(),o++)}return r}p(t){let e=0;for(const i of this.u)void 0!==i&&(void 0!==i.strings?(i._$AI(t,i,e),e+=i.strings.length-2):i._$AI(t[e])),e++}}class L{constructor(t,e,i,n){var r;this.type=2,this._$AH=P,this._$AN=void 0,this._$AA=t,this._$AB=e,this._$AM=i,this.options=n,this._$Cm=null===(r=null==n?void 0:n.isConnected)||void 0===r||r}get _$AU(){var t,e;return null!==(e=null===(t=this._$AM)||void 0===t?void 0:t._$AU)&&void 0!==e?e:this._$Cm}get parentNode(){let t=this._$AA.parentNode;const e=this._$AM;return void 0!==e&&11===t.nodeType&&(t=e.parentNode),t}get startNode(){return this._$AA}get endNode(){return this._$AB}_$AI(t,e=this){t=Y(this,t,e),A(t)?t===P||null==t||""===t?(this._$AH!==P&&this._$AR(),this._$AH=P):t!==this._$AH&&t!==j&&this.g(t):void 0!==t._$litType$?this.$(t):void 0!==t.nodeType?this.T(t):(t=>E(t)||"function"==typeof(null==t?void 0:t[Symbol.iterator]))(t)?this.k(t):this.g(t)}O(t,e=this._$AB){return this._$AA.parentNode.insertBefore(t,e)}T(t){this._$AH!==t&&(this._$AR(),this._$AH=this.O(t))}g(t){this._$AH!==P&&A(this._$AH)?this._$AA.nextSibling.data=t:this.T(C.createTextNode(t)),this._$AH=t}$(t){var e;const{values:i,_$litType$:n}=t,r="number"==typeof n?this._$AC(t):(void 0===n.el&&(n.el=I.createElement(n.h,this.options)),n);if((null===(e=this._$AH)||void 0===e?void 0:e._$AD)===r)this._$AH.p(i);else{const t=new W(r,this),e=t.v(this.options);t.p(i),this.T(e),this._$AH=t}}_$AC(t){let e=U.get(t.strings);return void 0===e&&U.set(t.strings,e=new I(t)),e}k(t){E(this._$AH)||(this._$AH=[],this._$AR());const e=this._$AH;let i,n=0;for(const r of t)n===e.length?e.push(i=new L(this.O(x()),this.O(x()),this,this.options)):i=e[n],i._$AI(r),n++;n<e.length&&(this._$AR(i&&i._$AB.nextSibling,n),e.length=n)}_$AR(t=this._$AA.nextSibling,e){var i;for(null===(i=this._$AP)||void 0===i||i.call(this,!1,!0,e);t&&t!==this._$AB;){const e=t.nextSibling;t.remove(),t=e}}setConnected(t){var e;void 0===this._$AM&&(this._$Cm=t,null===(e=this._$AP)||void 0===e||e.call(this,t))}}let q=class{constructor(t,e,i,n,r){this.type=1,this._$AH=P,this._$AN=void 0,this.element=t,this.name=e,this._$AM=n,this.options=r,i.length>2||""!==i[0]||""!==i[1]?(this._$AH=Array(i.length-1).fill(new String),this.strings=i):this._$AH=P}get tagName(){return this.element.tagName}get _$AU(){return this._$AM._$AU}_$AI(t,e=this,i,n){const r=this.strings;let s=!1;if(void 0===r)t=Y(this,t,e,0),s=!A(t)||t!==this._$AH&&t!==j,s&&(this._$AH=t);else{const n=t;let o,a;for(t=r[0],o=0;o<r.length-1;o++)a=Y(this,n[i+o],e,o),a===j&&(a=this._$AH[o]),s||(s=!A(a)||a!==this._$AH[o]),a===P?t=P:t!==P&&(t+=(null!=a?a:"")+r[o+1]),this._$AH[o]=a}s&&!n&&this.j(t)}j(t){t===P?this.element.removeAttribute(this.name):this.element.setAttribute(this.name,null!=t?t:"")}};class F extends q{constructor(){super(...arguments),this.type=3}j(t){this.element[this.name]=t===P?void 0:t}}const B=y?y.emptyScript:"";let V=class extends q{constructor(){super(...arguments),this.type=4}j(t){t&&t!==P?this.element.setAttribute(this.name,B):this.element.removeAttribute(this.name)}};class Z extends q{constructor(t,e,i,n,r){super(t,e,i,n,r),this.type=5}_$AI(t,e=this){var i;if((t=null!==(i=Y(this,t,e,0))&&void 0!==i?i:P)===j)return;const n=this._$AH,r=t===P&&n!==P||t.capture!==n.capture||t.once!==n.once||t.passive!==n.passive,s=t!==P&&(n===P||r);r&&this.element.removeEventListener(this.name,this,n),s&&this.element.addEventListener(this.name,this,t),this._$AH=t}handleEvent(t){var e,i;"function"==typeof this._$AH?this._$AH.call(null!==(i=null===(e=this.options)||void 0===e?void 0:e.host)&&void 0!==i?i:this.element,t):this._$AH.handleEvent(t)}}class J{constructor(t,e,i){this.element=t,this.type=6,this._$AN=void 0,this._$AM=e,this.options=i}get _$AU(){return this._$AM._$AU}_$AI(t){Y(this,t)}}const K=v.litHtmlPolyfillSupport;null==K||K(I,L),(null!==(_=v.litHtmlVersions)&&void 0!==_?_:v.litHtmlVersions=[]).push("2.5.0");
/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */
var G,X;class Q extends g{constructor(){super(...arguments),this.renderOptions={host:this},this._$Dt=void 0}createRenderRoot(){var t,e;const i=super.createRenderRoot();return null!==(t=(e=this.renderOptions).renderBefore)&&void 0!==t||(e.renderBefore=i.firstChild),i}update(t){const e=this.render();this.hasUpdated||(this.renderOptions.isConnected=this.isConnected),super.update(t),this._$Dt=((t,e,i)=>{var n,r;const s=null!==(n=null==i?void 0:i.renderBefore)&&void 0!==n?n:e;let o=s._$litPart$;if(void 0===o){const t=null!==(r=null==i?void 0:i.renderBefore)&&void 0!==r?r:null;s._$litPart$=o=new L(e.insertBefore(x(),t),t,void 0,null!=i?i:{})}return o._$AI(t),o})(e,this.renderRoot,this.renderOptions)}connectedCallback(){var t;super.connectedCallback(),null===(t=this._$Dt)||void 0===t||t.setConnected(!0)}disconnectedCallback(){var t;super.disconnectedCallback(),null===(t=this._$Dt)||void 0===t||t.setConnected(!1)}render(){return j}}Q.finalized=!0,Q._$litElement$=!0,null===(G=globalThis.litElementHydrateSupport)||void 0===G||G.call(globalThis,{LitElement:Q});const tt=globalThis.litElementPolyfillSupport;null==tt||tt({LitElement:Q}),(null!==(X=globalThis.litElementVersions)&&void 0!==X?X:globalThis.litElementVersions=[]).push("3.2.0");
/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */
const et=t=>e=>"function"==typeof e?((t,e)=>(customElements.define(t,e),e))(t,e):((t,e)=>{const{kind:i,elements:n}=e;return{kind:i,elements:n,finisher(e){customElements.define(t,e)}}})(t,e),it=(t,e)=>"method"===e.kind&&e.descriptor&&!("value"in e.descriptor)?{...e,finisher(i){i.createProperty(e.key,t)}}:{kind:"field",key:Symbol(),placement:"own",descriptor:{},originalKey:e.key,initializer(){"function"==typeof e.initializer&&(this[e.key]=e.initializer.call(this))},finisher(i){i.createProperty(e.key,t)}};
/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */function nt(t){return(e,i)=>void 0!==i?((t,e,i)=>{e.constructor.createProperty(i,t)})(t,e,i):it(t,e)}
/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */function rt(t){return nt({...t,state:!0})}
/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */
/**
 * @license
 * Copyright 2021 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */
var st;null===(st=window.HTMLSlotElement)||void 0===st||st.prototype.assignedElements;
/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */
const ot=1,at=t=>(...e)=>({_$litDirective$:t,values:e});let ct=class{constructor(t){}get _$AU(){return this._$AM._$AU}_$AT(t,e,i){this._$Ct=t,this._$AM=e,this._$Ci=i}_$AS(t,e){return this.update(t,e)}update(t,e){return this.render(...e)}};
/**
 * @license
 * Copyright 2018 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */const ht=at(class extends ct{constructor(t){var e;if(super(t),t.type!==ot||"style"!==t.name||(null===(e=t.strings)||void 0===e?void 0:e.length)>2)throw Error("The `styleMap` directive must be used in the `style` attribute and must be the only part in the attribute.")}render(t){return Object.keys(t).reduce((e,i)=>{const n=t[i];return null==n?e:e+`${i=i.replace(/(?:^(webkit|moz|ms|o)|)(?=[A-Z])/g,"-$&").toLowerCase()}:${n};`},"")}update(t,[e]){const{style:i}=t.element;if(void 0===this.vt){this.vt=new Set;for(const t in e)this.vt.add(t);return this.render(e)}this.vt.forEach(t=>{null==e[t]&&(this.vt.delete(t),t.includes("-")?i.removeProperty(t):i[t]="")});for(const t in e){const n=e[t];null!=n&&(this.vt.add(t),t.includes("-")?i.setProperty(t,n):i[t]=n)}return j}});var lt=/d{1,4}|M{1,4}|YY(?:YY)?|S{1,3}|Do|ZZ|Z|([HhMsDm])\1?|[aA]|"[^"]*"|'[^']*'/g,ut="[1-9]\\d?",dt="\\d\\d",mt="[^\\s]+",ft=/\[([^]*?)\]/gm;function pt(t,e){for(var i=[],n=0,r=t.length;n<r;n++)i.push(t[n].substr(0,e));return i}var gt=function(t){return function(e,i){var n=i[t].map(function(t){return t.toLowerCase()}),r=n.indexOf(e.toLowerCase());return r>-1?r:null}};function _t(t){for(var e=[],i=1;i<arguments.length;i++)e[i-1]=arguments[i];for(var n=0,r=e;n<r.length;n++){var s=r[n];for(var o in s)t[o]=s[o]}return t}var vt=["Sunday","Monday","Tuesday","Wednesday","Thursday","Friday","Saturday"],yt=["January","February","March","April","May","June","July","August","September","October","November","December"],bt=pt(yt,3),$t={dayNamesShort:pt(vt,3),dayNames:vt,monthNamesShort:bt,monthNames:yt,amPm:["am","pm"],DoFn:function(t){return t+["th","st","nd","rd"][t%10>3?0:(t-t%10!=10?1:0)*t%10]}},wt=_t({},$t),St=function(t,e){for(void 0===e&&(e=2),t=String(t);t.length<e;)t="0"+t;return t},Ct={D:function(t){return String(t.getDate())},DD:function(t){return St(t.getDate())},Do:function(t,e){return e.DoFn(t.getDate())},d:function(t){return String(t.getDay())},dd:function(t){return St(t.getDay())},ddd:function(t,e){return e.dayNamesShort[t.getDay()]},dddd:function(t,e){return e.dayNames[t.getDay()]},M:function(t){return String(t.getMonth()+1)},MM:function(t){return St(t.getMonth()+1)},MMM:function(t,e){return e.monthNamesShort[t.getMonth()]},MMMM:function(t,e){return e.monthNames[t.getMonth()]},YY:function(t){return St(String(t.getFullYear()),4).substr(2)},YYYY:function(t){return St(t.getFullYear(),4)},h:function(t){return String(t.getHours()%12||12)},hh:function(t){return St(t.getHours()%12||12)},H:function(t){return String(t.getHours())},HH:function(t){return St(t.getHours())},m:function(t){return String(t.getMinutes())},mm:function(t){return St(t.getMinutes())},s:function(t){return String(t.getSeconds())},ss:function(t){return St(t.getSeconds())},S:function(t){return String(Math.round(t.getMilliseconds()/100))},SS:function(t){return St(Math.round(t.getMilliseconds()/10),2)},SSS:function(t){return St(t.getMilliseconds(),3)},a:function(t,e){return t.getHours()<12?e.amPm[0]:e.amPm[1]},A:function(t,e){return t.getHours()<12?e.amPm[0].toUpperCase():e.amPm[1].toUpperCase()},ZZ:function(t){var e=t.getTimezoneOffset();return(e>0?"-":"+")+St(100*Math.floor(Math.abs(e)/60)+Math.abs(e)%60,4)},Z:function(t){var e=t.getTimezoneOffset();return(e>0?"-":"+")+St(Math.floor(Math.abs(e)/60),2)+":"+St(Math.abs(e)%60,2)}},xt=function(t){return+t-1},At=[null,ut],Et=[null,mt],Mt=["isPm",mt,function(t,e){var i=t.toLowerCase();return i===e.amPm[0]?0:i===e.amPm[1]?1:null}],kt=["timezoneOffset","[^\\s]*?[\\+\\-]\\d\\d:?\\d\\d|[^\\s]*?Z?",function(t){var e=(t+"").match(/([+-]|\d\d)/gi);if(e){var i=60*+e[1]+parseInt(e[2],10);return"+"===e[0]?i:-i}return 0}],Ot=(gt("monthNamesShort"),gt("monthNames"),{default:"ddd MMM DD YYYY HH:mm:ss",shortDate:"M/D/YY",mediumDate:"MMM D, YYYY",longDate:"MMMM D, YYYY",fullDate:"dddd, MMMM D, YYYY",isoDate:"YYYY-MM-DD",isoDateTime:"YYYY-MM-DDTHH:mm:ssZ",shortTime:"HH:mm",mediumTime:"HH:mm:ss",longTime:"HH:mm:ss.SSS"});var Dt=function(t,e,i){if(void 0===e&&(e=Ot.default),void 0===i&&(i={}),"number"==typeof t&&(t=new Date(t)),"[object Date]"!==Object.prototype.toString.call(t)||isNaN(t.getTime()))throw new Error("Invalid Date pass to format");var n=[];e=(e=Ot[e]||e).replace(ft,function(t,e){return n.push(e),"@@@"});var r=_t(_t({},wt),i);return(e=e.replace(lt,function(e){return Ct[e](t,r)})).replace(/@@@/g,function(){return n.shift()})};var Nt,Tt,Ht=function(){try{(new Date).toLocaleDateString("i")}catch(t){return"RangeError"===t.name}return!1}()?function(t,e){return t.toLocaleDateString(e.language,{year:"numeric",month:"long",day:"numeric"})}:function(t){return Dt(t,"mediumDate")},Rt=function(){try{(new Date).toLocaleString("i")}catch(t){return"RangeError"===t.name}return!1}()?function(t,e){return t.toLocaleString(e.language,{year:"numeric",month:"long",day:"numeric",hour:"numeric",minute:"2-digit"})}:function(t){return Dt(t,"haDateTime")},jt=function(){try{(new Date).toLocaleTimeString("i")}catch(t){return"RangeError"===t.name}return!1}()?function(t,e){return t.toLocaleTimeString(e.language,{hour:"numeric",minute:"2-digit"})}:function(t){return Dt(t,"shortTime")};!function(t){t.language="language",t.system="system",t.comma_decimal="comma_decimal",t.decimal_comma="decimal_comma",t.space_comma="space_comma",t.none="none"}(Nt||(Nt={})),function(t){t.language="language",t.system="system",t.am_pm="12",t.twenty_four="24"}(Tt||(Tt={}));var Pt=function(t,e,i){var n;switch(null==e?void 0:e.number_format){case Nt.comma_decimal:n=["en-US","en"];break;case Nt.decimal_comma:n=["de","es","it"];break;case Nt.space_comma:n=["fr","sv","cs"];break;case Nt.system:n=void 0;break;default:n=null==e?void 0:e.language}if(Number.isNaN=Number.isNaN||function t(e){return"number"==typeof e&&t(e)},!Number.isNaN(Number(t))&&Intl&&(null==e?void 0:e.number_format)!==Nt.none)try{return new Intl.NumberFormat(n,Ut(t,i)).format(Number(t))}catch(e){return console.error(e),new Intl.NumberFormat(void 0,Ut(t)).format(Number(t))}return t?t.toString():""},Ut=function(t,e){var i={};if("string"!=typeof t)return i;var n=t.indexOf(".")>-1?t.split(".")[1].length:0;return i.minimumFractionDigits=n,i.maximumFractionDigits=n,i};var zt=function(t,e,i,n){n=n||{},i=null==i?{}:i;var r=new Event(e,{bubbles:void 0===n.bubbles||n.bubbles,cancelable:Boolean(n.cancelable),composed:void 0===n.composed||n.composed});return r.detail=i,t.dispatchEvent(r),r};function It(t){return void 0!==t&&"none"!==t.action}function Yt(t){return Date.now()+t}function Wt(t){const e=Number(null!=t?t:NaN);if(!Number.isNaN(e))return 1e3*e;const i=String(t).replace(/^(\d{4}-\d\d-\d\d) /,"$1T");if("T"!=i[10]||19!=i.length&&26!=i.length)return Date.parse(i);const n=(t,e)=>+i.slice(t,e);return new Date(n(0,4),n(5,7)-1,n(8,10),n(11,13),n(14,16)).getTime()+1e3*n(17)}function Lt(t,e){try{const i=function(t){var e=t.split(":").map(Number);return 3600*e[0]+60*e[1]+e[2]}(t);if(isNaN(i))throw new Error(`Error parsing ${e} ${t}: check it matches the format 0:10:00`);return i}catch(i){throw new Error(`Could not convert ${e}: ${t} is not of format 0:10:00. If you are passing in a number, specify the units property.`)}}function qt(t,e,i){const n=Kt(t,i,e.duration);if(n)return n;const r=Jt(t,i,e.start_time),s=Jt(t,i,e.end_time);if(r&&s)return(Wt(s)-Wt(r))/1e3;if(!i)throw new Error("If there is neither a duration nor start and end times, an entity is required.");if(s)return(Wt(s)-Date.parse(i.last_changed))/1e3;const o=Kt(t,i,e.remain_time);return o?function(t,e,i,n,r){const s="entity"in i?t.states[i.entity]:e;return Math.round((Date.parse(s.last_updated)-n)/1e3)+r}(t,i,e.remain_time,Wt(r||i.last_changed),o):null}const Ft=(t,e,i,n)=>{const r=i&&Date.parse(i.last_changed);if(null==i?void 0:i.attributes.remaining){let t=Lt(i.attributes.remaining,"remaining");return Vt(i,e.active_state,e)&&(t=Math.max(t-(Yt(n)-r)/1e3,0)),t}const s=Jt(t,i,e.end_time);if(s)return(Wt(s)-Yt(n))/1e3;const o=Jt(t,i,e.start_time),a=Kt(t,i,e.duration);if(o&&a)return(Wt(o)-Yt(n))/1e3+a;const c=Kt(t,i,e.remain_time);if(null!=c)return c;if(!r)throw new Error("If you don't pass an entity, you must specify 2 time/duration properties");return a?(r-Yt(n))/1e3+a:void 0},Bt=(t,e,i,n)=>{const r=Ft(t,e,i,n),s=qt(t,e,i);if(s&&r)return(s-Math.floor(r))/s*100},Vt=(t,e,i)=>{if(!t)return!1;const n=i.state_attribute?t.attributes[i.state_attribute]:t.state;return"string"==typeof e?n===e:e.includes(n)};function Zt(t){return"unavailable"==t||"unknown"==t?null:t}const Jt=(t,e,i)=>{var n;if(!i)throw new Error("One of duration, remain_time, start_time, or end_time was not fully specified. Make sure you set entity, fixed, or attribute");if("fixed"in i)return i.fixed;if("script"in i){const e=null===(n=t.states[i.script].attributes.last_action)||void 0===n?void 0:n.match(/[\d:]+$/);return e?e[0]:void 0}return"entity"in i?"attribute"in i?t.states[i.entity].attributes[i.attribute]:Zt(t.states[i.entity].state):e?"state"in i?Zt(e.state):e.attributes[i.attribute]:void 0},Kt=(t,e,i)=>{const n=Jt(t,e,i);if(!n)return n;if("hours"===i.units||"minutes"===i.units||"seconds"===i.units){const t=parseFloat(n);if(isNaN(t))throw new Error(`Expected duration ${n} to be a number since units is ${i.units}`);if("hours"==i.units)return 3600*t;if("minutes"==i.units)return 60*t;if("seconds"==i.units)return 1*t}return Lt(n,"duration")};function Gt(t,e,i){const n=t.states[e.entity],r=Jt(t,n,e.end_time);if(function(t,e,i){const n=Kt(t,i,e.duration),r=Kt(t,i,e.remain_time),s=Jt(t,i,e.start_time),o=Jt(t,i,e.end_time);return!n&&!o||!n&&!s||!n&&!r||!o&&!s&&!r}(t,e,n)&&!r)return;const s=Xt(t,e,i);if("pause"===s||"waiting"===s)return;const o=qt(t,e,n),a=Ft(t,e,n,i);return o&&a&&a>=0&&a<=o+.5?"active":void 0}function Xt(t,e,i){var n,r;if(null===(n=e.state)||void 0===n?void 0:n.fixed)return null===(r=e.state)||void 0===r?void 0:r.fixed.replace("paused","pause");const s=t.states[e.entity];return Vt(s,e.active_state,e)&&(Ft(t,e,s,i)||0)>0?"active":Vt(s,e.pause_state,e)?"pause":Vt(s,e.waiting_state,e)?"waiting":"idle"}function Qt(t,e,i){return e.guess_mode&&Gt(t,e,i)||Xt(t,e,i)}function te(t){const e=[],i=t=>{t&&"entity"in t&&e.push(t.entity),t&&"script"in t&&e.push(t.script)};return(t=>{t&&e.push(t)})(t.entity),i(t.duration),i(t.remain_time),i(t.start_time),i(t.end_time),e}function ee(t,e,i){for(const n of t)if(e.states[n]!=i.states[n])return!0;return!1}function ie(t,e,i){return"string"==typeof i?i:e?function(t){var e,i;if("function"!=typeof(null==t?void 0:t.formatEntityName))return!1;const[n,r]=(null!==(i=null===(e=t.config)||void 0===e?void 0:e.version)&&void 0!==i?i:"").split(".").map(Number);return n>2026||2026===n&&r>=4}(t)?t.formatEntityName(e,i):void 0===e.attributes.friendly_name?(n=e.entity_id,n.substring(n.indexOf(".")+1)).replace(/_/g," "):e.attributes.friendly_name||"":"";var n}function ne(){return document.querySelector("hc-main")?document.querySelector("hc-main").hass:document.querySelector("home-assistant")?document.querySelector("home-assistant").hass:void 0}function re(t,e,i=null){if((t=new Event(t,{bubbles:!0,cancelable:!1,composed:!0})).detail=e||{},i)i.dispatchEvent(t);else{var n=function(){var t=document.querySelector("hc-main");return t?(t=(t=(t=t&&t.shadowRoot)&&t.querySelector("hc-lovelace"))&&t.shadowRoot)&&t.querySelector("hui-view")||t.querySelector("hui-panel-view"):(t=(t=(t=(t=(t=(t=(t=(t=(t=(t=(t=(t=document.querySelector("home-assistant"))&&t.shadowRoot)&&t.querySelector("home-assistant-main"))&&t.shadowRoot)&&t.querySelector("app-drawer-layout partial-panel-resolver"))&&t.shadowRoot||t)&&t.querySelector("ha-panel-lovelace"))&&t.shadowRoot)&&t.querySelector("hui-root"))&&t.shadowRoot)&&t.querySelector("ha-app-layout"))&&t.querySelector("#view"))&&t.firstElementChild}();n&&n.dispatchEvent(t)}}const se="custom:";let oe=window.cardHelpers;const ae=new Promise(async(t,e)=>{oe&&t();const i=async()=>{oe=await window.loadCardHelpers(),window.cardHelpers=oe,t()};window.loadCardHelpers?i():window.addEventListener("load",async()=>{!async function(){if(customElements.get("hui-view"))return!0;await customElements.whenDefined("partial-panel-resolver");const t=document.createElement("partial-panel-resolver");if(t.hass={panels:[{url_path:"tmp",component_name:"lovelace"}]},t._updateRoutes(),await t.routerOptions.routes.tmp.load(),!customElements.get("ha-panel-lovelace"))return!1;const e=document.createElement("ha-panel-lovelace");e.hass=ne(),void 0===e.hass&&(await new Promise(t=>{window.addEventListener("connection-status",e=>{console.log(e),t()},{once:!0})}),e.hass=ne()),e.panel={config:{mode:null}},e._fetchConfig()}(),window.loadCardHelpers&&i()})});function ce(t,e){const i={type:"error",error:t,origConfig:e},n=document.createElement("hui-error-card");return customElements.whenDefined("hui-error-card").then(()=>{const t=document.createElement("hui-error-card");t.setConfig(i),n.parentElement&&n.parentElement.replaceChild(t,n)}),ae.then(()=>{re("ll-rebuild",{},n)}),n}function he(t,e){if(!e||"object"!=typeof e||!e.type)return ce(`No ${t} type configured`,e);let i=e.type;if(i=i.startsWith(se)?i.substr(7):`hui-${i}-${t}`,customElements.get(i))return function(t,e){let i=document.createElement(t);try{i.setConfig(JSON.parse(JSON.stringify(e)))}catch(t){i=ce(t,e)}return ae.then(()=>{re("ll-rebuild",{},i)}),i}(i,e);const n=ce(`Custom element doesn't exist: ${i}.`,e);n.style.display="None";const r=setTimeout(()=>{n.style.display=""},2e3);return customElements.whenDefined(i).then(()=>{clearTimeout(r),re("ll-rebuild",{},n)}),n}const le=(t,e)=>{const i=(()=>{const t=document.body;if(t.querySelector("action-handler"))return t.querySelector("action-handler");const e=document.createElement("action-handler");return t.appendChild(e),e})();i&&i.bind(t,e)},ue=at(class extends ct{update(t,[e]){return le(t.element,e),j}render(t){}});function de(t){return ue({hasHold:It(t.hold_action),hasDoubleClick:It(t.double_tap_action)})}function me(t,e){return t=>{((t,e,i,n)=>{zt(t,"hass-action",{config:i,action:n})})(t.target,0,e,t.detail.action)}}const fe=new WeakMap;function pe(t,e,i){if(!e||e.position!=i)return"";const n=fe.get(t);if(n&&n.pbConfig===e)return n.paperButtons;const r=function(t){if(oe)return oe.createRowElement(t);const e=new Set(["call-service","cast","conditional","divider","section","select","weblink"]),i={alert:"toggle",automation:"toggle",climate:"climate",cover:"cover",fan:"toggle",group:"group",input_boolean:"toggle",input_number:"input-number",input_select:"input-select",input_text:"input-text",light:"toggle",lock:"lock",media_player:"media-player",remote:"toggle",scene:"scene",script:"script",sensor:"sensor",timer:"timer",switch:"toggle",vacuum:"toggle",water_heater:"climate",input_datetime:"input-datetime",none:void 0};if(!t)return ce("Invalid configuration given.",t);if("string"==typeof t&&(t={entity:t}),"object"!=typeof t||!t.entity&&!t.type)return ce("Invalid configuration given.",t);const n=t.type||"default";return e.has(n)||n.startsWith(se)?he("row",t):he("entity-row",{type:i[t.entity?t.entity.split(".",1)[0]:"none"]||"text",...t})}(Object.assign({type:"custom:paper-buttons-row"},e));var s;return s=r,document.querySelector("hc-main")?document.querySelector("hc-main").provideHass(s):document.querySelector("home-assistant")&&document.querySelector("home-assistant").provideHass(s),fe.set(t,{pbConfig:e,paperButtons:r}),customElements.get("paper-buttons-row")||customElements.whenDefined("paper-buttons-row").then(()=>{fe.delete(t),t.requestUpdate()}),r}const ge=o`
  .generic-entity-row {
    display: flex;
    align-items: center;
    flex-direction: row;
    justify-content: space-between;
  }
  .info {
    margin-left: 16px;
    margin-right: 8px;
    flex: 1 1 30%;
  }
  .info,
  .info > * {
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
  }
  state-badge {
    flex: 0 0 40px;
  }
`,_e=t=>(t=Math.abs(t))<10?`0${t}`:t;function ve(t,e,i){return t?`${t}:${_e(e)}:${_e(i)}`:e?`${e}:${_e(i)}`:""+i}const ye=t=>ve(Math.trunc(t/3600),Math.trunc(t%3600/60),Math.trunc(t%3600%60)),be=t=>{let e=Math.trunc(t/3600),i=Math.ceil(t%3600/60);return 60==i&&(e+=1,i=0),ve(0,e,i)};function $e(t){const e=Math.trunc(t);return t<0&&0===e?"-"+-e:e.toString()}function we(t,e,{duration:i,num:n=t=>t}={}){return"hms"==e?n(ye(t)):"hm"==e?n(be(t)):"d"==e?n(""+Math.ceil(t/24/3600)):"h"==e?n(""+Math.ceil(t/3600)):"m"==e?n(""+Math.ceil(t/60)):"s"==e?n(""+Math.ceil(t)):e.replace(/%(?:(ela|dur):)?(\w+)/g,(e,r,s)=>{var o;if(!r&&s.startsWith("perc")){if(!i)return e;const r=Math.min(Math.max((i-t)/i*100,0),100);return n(""+Math.floor(r))+s.substring(4)}let a=t;if(r){if(null==i)return e;a="dur"===r?i:Math.max(i-t,0)}return null!==(o=function(t,e,i){const n=e.toLowerCase();return n.startsWith("hms")?i(ye(t))+e.substring(3):n.startsWith("hm")?i(be(t))+e.substring(2):e.startsWith("d")?i(""+Math.ceil(t/24/3600))+e.substring(1):e.startsWith("h")?i(""+Math.ceil(t/3600))+e.substring(1):e.startsWith("m")?i(""+Math.ceil(t/60))+e.substring(1):e.startsWith("s")?i(""+Math.ceil(t))+e.substring(1):e.startsWith("HH")?i(""+_e(Math.trunc(t%86400/3600)))+e.substring(2):e.startsWith("MM")?i(""+_e(Math.trunc(t%3600/60)))+e.substring(2):e.startsWith("SS")?i(""+_e(Math.trunc(t%60)))+e.substring(2):e.startsWith("D")?i($e(t/24/3600))+e.substring(1):e.startsWith("H")?i($e(t%86400/3600))+e.substring(1):e.startsWith("M")?i($e(t%3600/60))+e.substring(1):e.startsWith("S")?i($e(t%60))+e.substring(1):void 0}(a,s,n))&&void 0!==o?o:e})}const Se=t=>t.replace(/\d/g,"4");function Ce(t){return Object.assign(Object.assign({active_state:["active","on","manual","program","once_program"],pause_state:"paused",waiting_state:"waiting",guess_mode:!1,end_time:{attribute:"end_time"},start_time:{attribute:"start_time"},duration:{attribute:"duration"},remain_time:{attribute:"remain_time"},sync_issues:"show",bar_width:"calc(70% - 7em)",bar_height:"8px",text_min_width:"3.5em",bar_background:"#eee",bar_foreground:"var(--mdc-theme-primary, #6200ee);",bar_radius:"0",layout:"normal",resolution:"seconds"},t),{translations:Object.assign({scheduled_for:"Scheduled for",once_program:"Once Program",program:"Program",manual:"Manual",waiting:"Waiting"},t.translations)})}function xe(t,e,i,n,r=!0){if(!e)return"";if(n&&n[e])return n[e];if(i){const n=function(t,e,i,n){var r=void 0!==n?n:e.state;if("unknown"===r||"unavailable"===r)return t("state.default."+r);if(e.attributes.unit_of_measurement)return Pt(r,i)+" "+e.attributes.unit_of_measurement;var s=function(t){return function(t){return t.substr(0,t.indexOf("."))}(t.entity_id)}(e);if("input_datetime"===s){var o;if(!e.attributes.has_time)return o=new Date(e.attributes.year,e.attributes.month-1,e.attributes.day),Ht(o,i);if(!e.attributes.has_date){var a=new Date;return o=new Date(a.getFullYear(),a.getMonth(),a.getDay(),e.attributes.hour,e.attributes.minute),jt(o,i)}return o=new Date(e.attributes.year,e.attributes.month-1,e.attributes.day,e.attributes.hour,e.attributes.minute),Rt(o,i)}return"humidifier"===s&&"on"===r&&e.attributes.humidity?e.attributes.humidity+" %":"counter"===s||"number"===s?Pt(r,i):e.attributes.device_class&&t("component."+s+".state."+e.attributes.device_class+"."+e.state)||t("component."+s+".state._."+e.state)||e.state}(t.localize,i,t.locale,e);if(n!==e)return r?n:n.toLowerCase()}const s=function(t,e){return"idle"===e?t.localize("component.timer.state._.idle"):"paused"===e?t.localize("component.timer.state._.paused"):"active"===e?t.localize("component.timer.state._.active"):"on"===e?t.localize("component.switch.state._.on"):void 0}(t,e);return s?r?s:s.toLowerCase():r?e[0].toUpperCase()+e.substring(1):e}class Ae extends Q{constructor(){super(...arguments),this.sharedShapes="",this._previousClockCorrection=0,this._browserClockCorrection=0,this._renderedShape="",this.textShape=""}disconnectedCallback(){super.disconnectedCallback(),this._clearInterval()}connectedCallback(){if(super.connectedCallback(),this.config&&this.hass){const t=this.hass.states[this.config.entity];this._startInterval(t)}}_mode(){return Qt(this.hass,this.config,this._browserClockCorrection)}render(){var t,e,i,n;this._renderedShape="";const r=this.hass.states[this.config.entity];if(this._error)return R`<hui-warning>${this._error.message}</hui-warning>`;let s,o=0;try{o=null!==(t=Bt(this.hass,this.config,r,this._browserClockCorrection))&&void 0!==t?t:0}catch(t){return R`<hui-warning>${t}</hui-warning>`}o>100&&(o=100);try{s=Object.assign(Object.assign({},this.modConfig),{icon:null!==(i={active:this.modConfig.active_icon,pause:null!==(e=this.modConfig.pause_icon)&&void 0!==e?e:this.modConfig.active_icon,waiting:this.modConfig.waiting_icon,idle:this.modConfig.idle_icon}[this._mode()])&&void 0!==i?i:this.modConfig.icon})}catch(t){return R`<div>${t}</div>`}const a="none"!==(null===(n=s.tap_action)||void 0===n?void 0:n.action)?"pointer":"";switch(this._mode()){case"active":return this._renderRow(s,R`
        ${this._renderBar(o)}
        ${this._renderTime(a)}
      `);case"pause":return this._renderRow(s,R`
        ${this._renderStatus(a,"")}
        ${this._renderTime(a)}
      `);case"waiting":return this._renderRow(s,R`
        ${this._renderStatus(a,((t,e,i)=>{const n=Jt(t,i,e.start_time),r=new Date(Wt(n)),s=JSON.parse(localStorage.getItem("selectedLanguage")||'"en"')||"en";return jt(r,s)})(this.hass,this.config,r))}
      `);default:const t=this.modConfig.text_width&&0===parseInt(this.modConfig.text_width)?"visibility: hidden":"";return this._renderRow(s,R`
        <div class="text-content value ${a}" style=${t}
        @action=${this._innerActions?me(this.hass,this.config):P}
       .actionHandler=${this._innerActions?de(this.config):P}
        >${this._renderState()}</div>
      `)}}_renderState(){var t,e;const i=this.hass.states[this.config.entity],n=null!==(e=null===(t=this.config.state)||void 0===t?void 0:t.fixed.replace(/^pause$/,"paused"))&&void 0!==e?e:i.state;return this.localize(n,i)}localize(t,e,i=!0){return xe(this.hass,t,e,this.config.translations,i)}_renderRow(t,e){const i=this._warning?R`<hui-warning>${this._warning}</hui-warning>`:"";return this.modConfig.full_row||"full_row"===this.modConfig.layout?R`${i}<div class="flex" @action=${me(this.hass,t)} .actionHandler=${de(t)}> ${e}</div>${this._renderDebug()}`:("hide_name"===this.modConfig.layout&&(t=Object.assign(Object.assign({},t),{name:""})),R`
      ${i}
      ${function(t,e,i,n){var r;if(!i||!n)return R``;const s=n.entity?i.states[n.entity]:void 0;if(!s&&!n.name&&!n.state)return R`<hui-warning>Entity ${n.entity} not found.  To use without an entity, specify name and state.</hui-warning>`;const o=ie(i,s,n.name),a="none"!==(null===(r=n.tap_action)||void 0===r?void 0:r.action)?"pointer":"";return R`<div class="generic-entity-row">
    <state-badge
      class="${a}"
      .hass=${i}
      .stateObj=${s}
      .overrideIcon=${n.icon}
      .overrideImage=${n.image}
      .stateColor=${n.state_color}
      tabindex="${a?"0":void 0}"
      @action=${me(0,n)}
      .actionHandler=${de(n)}
    ></state-badge>
    ${o?R`<div class="info ${a}" .title=${o}
        @action=${me(0,n)}
        .actionHandler=${de(n)}
        >${o}</div>`:""}
    ${pe(t,n.extend_paper_buttons_row,"center")}
    ${e}
    ${pe(t,n.extend_paper_buttons_row,"right")}
  </div>`}(this,e,this.hass,t)}
      ${this._renderDebug()}
    `)}_duration(){var t;try{const e=this.hass.states[this.config.entity];return null!==(t=qt(this.hass,this.config,e))&&void 0!==t?t:void 0}catch(t){return}}_renderTime(t){const e=this.modConfig.format?this.modConfig.format:function(t,e){switch("automatic"===e?function(t){return t>=3600?"minutes":"seconds"}(t):e){case"seconds":return"hms";case"minutes":return"hm"}}(this._timeRemaining||0,this.modConfig.resolution),i=this._timeRemaining||0,n=this._duration(),r=we(i,e,{duration:n}),s=this._autoTextWidth;return s&&(this._renderedShape=we(i,e,{duration:n,num:Se})),R`<div class="text-content value ${t} ${s?"auto-width":""}"
      style=${this._textStyle()}
      data-shape=${s?`${this._renderedShape}\n${this.sharedShapes}`:P}
      @action=${this._innerActions?me(this.hass,this.config):P}
      .actionHandler=${this._innerActions?de(this.config):P}>
      ${r}
    </div>`}_renderStatus(t,e){var i,n;const r=this.hass.states[this.config.entity];return null!==(n=null===(i=this.config.state)||void 0===i?void 0:i.fixed)&&void 0!==n||r.state,R`
      <div class="status ${t}" style=${this._statusStyle(!!e)}
        @action=${this._innerActions?me(this.hass,this.config):P}
        .actionHandler=${this._innerActions?de(this.config):P}>
      ${this._renderState()}
      ${e}
    </div>`}get _autoTextWidth(){return!this.modConfig.text_width||"auto"===this.modConfig.text_width}get _isFullRow(){return!(!this.modConfig.full_row&&"full_row"!==this.modConfig.layout)}get _innerActions(){return!this._isFullRow}get _bar_width(){return this._isFullRow?this._autoTextWidth?"auto":`calc(100% - ${this.modConfig.text_width})`:"hide_name"===this.modConfig.layout?"auto":this.modConfig.bar_width}_renderBar(t){var e;this.modConfig.invert&&(t=100-t);let i={width:this._bar_width,direction:this.modConfig.bar_direction};"hide_name"===this.modConfig.layout?i=Object.assign(Object.assign({},i),{"flex-grow":"1","margin-left":"8px"}):this._isFullRow&&this._autoTextWidth&&(i=Object.assign(Object.assign({},i),{"flex-grow":"1"}));const n=ht(i),r=this._barStyle("100%",this.modConfig.bar_background),s=this._barStyle(t+"%",this.modConfig.bar_foreground),o="none"!==(null===(e=this.config.tap_action)||void 0===e?void 0:e.action)?"pointer":"";return R`<div class="bar-container ${o}" style=${n}
      @action=${this._innerActions?me(this.hass,this.config):P}
      .actionHandler=${this._innerActions?de(this.config):P}>
      <div class="bar" style=${r}>
        <div style=${s}>
      </div>
      ${this.modConfig.bar_icon?this._renderBarIcon(t):P}
    </div>`}_renderBarIcon(t){const e=`max(${this.modConfig.bar_height}, 22px)`;return R`<ha-icon class="bar-icon" .icon=${this.modConfig.bar_icon} style=${ht({width:e,height:e,color:this.modConfig.bar_foreground.replace(/;\s*$/,""),"inset-inline-start":`calc(${t}% - ${t/100} * ${e})`})}></ha-icon>`}_renderDebug(){var t;if(!this.config.debug)return;const e=this.hass.states[this.config.entity];let i,n="err",r="err",s=!1,o="err",a="err",c="";try{r=this.config.guess_mode?"guessed":"explicit",i="idle"!=this._mode()?Ft(this.hass,this.config,e,this._browserClockCorrection):void 0,s=!!i&&i>0&&"active"!=this._mode(),n=Xt(this.hass,this.config,this._browserClockCorrection)||"N/A",o=Gt(this.hass,this.config,this._browserClockCorrection)||"N/A",a=qt(this.hass,this.config,e)}catch(t){c="Error calculating duration:"+t}return R`<code>
      State: ${null!==(t=null==e?void 0:e.state)&&void 0!==t?t:"No entity specified"} (state mode = ${n})<br>
      Mode: ${this._mode()} (${r}; guess mode produces ${o})<br>
      Duration: ${a} second<br>
      Time remaining: ${i}<br>
      Counter: ${this._timeRemaining}<br>
      ${s?R`<b>Did you set active_state?</b>`:""}
      ${c||""}
      ${e?R`<small>Attr: ${JSON.stringify(e.attributes)}</small>`:""}
    </code>`}_checkForSyncIssues(t){if(!t||!this.config.entity)return;const e=this.hass.states[this.config.entity];if(t.states[this.config.entity]==e)return;const i=Date.parse(e.last_updated)-Date.now();"show"==this.config.sync_issues&&Math.abs(i)>500?(Math.abs(i-this._previousClockCorrection)<500&&(this._warning=this._generateSyncWarning(i)),this._previousClockCorrection=i):"fix"==this.config.sync_issues&&Math.abs(i)<6e4&&(this._browserClockCorrection=i)}_generateSyncWarning(t){const e=t>0?"ahead of":"behind",i=Math.abs(t)/1e3;return R`${`Detected sync issues: Home Assistant clock is ${i}s ${e} app time.`} <a href="https://github.com/rianadon/timer-bar-card#sync-issues">Learn more.</a>`}shouldUpdate(t){if(!this.config)return!1;if(t.has("_timeRemaining"))return!0;const e=t.get("hass");if(this._checkForSyncIssues(e),!e||!this.hass)return!0;if(function(t,e){return["formatEntityName","entities","devices","areas","floors"].some(i=>t[i]!==e[i])}(e,this.hass))return!0;return ee(te(this.config),e,this.hass)}updated(t){if(super.updated(t),this._renderedShape!==this.textShape&&(this.textShape=this._renderedShape,this.dispatchEvent(new Event("timer-bar-text-shape",{bubbles:!0}))),t.has("hass")){const t=this.hass.states[this.config.entity];this._startInterval(t)}}_clearInterval(){this._interval&&(window.clearTimeout(this._interval),this._interval=void 0)}_startInterval(t){this._clearInterval(),this._calculateRemaining(t),"active"===this._mode()&&this._scheduleTick(t)}_scheduleTick(t){var e;const i=null!==(e=this._timeRemaining)&&void 0!==e?e:NaN,n=i-Math.floor(i),r=Number.isFinite(i)?1e3*n+30:1e3;this._interval=window.setTimeout(()=>{this._interval=void 0,this._calculateRemaining(t),"active"===this._mode()&&this._scheduleTick(t)},r)}_calculateRemaining(t){try{this._timeRemaining="idle"!=this._mode()?Ft(this.hass,this.config,t,this._browserClockCorrection):void 0,this._error=void 0}catch(t){console.error(t),this._error=t}}_barStyle(t,e){return ht({width:t,background:e,height:this.modConfig.bar_height,"border-radius":this.modConfig.bar_radius})}_textStyle(){return ht({width:this._autoTextWidth?void 0:this.modConfig.text_width,"min-width":this._autoTextWidth?this.modConfig.text_min_width:void 0,"flex-shrink":"0"})}_statusStyle(t){let e=this._bar_width;const i=this._autoTextWidth?this.modConfig.text_min_width:this.modConfig.text_width;t&&parseFloat(i)&&(e=`calc(${this._bar_width} + ${i})`);const n=this._isFullRow&&this._autoTextWidth?"1":void 0;return ht({width:e,"flex-grow":n,color:"var(--secondary-text-color, #eee)"})}static get styles(){return[o`
      :host {
        display: flex;
        flex-direction: column;
        justify-content: center;
      }
      .pointer { cursor: pointer; }
      .flex { display: flex; height: 40px; align-items: center; justify-content: flex-end; }
      .bar-container {
        position: relative;
        min-height: 1.5em;
        display: flex;
        flex-shrink: 0;
        align-items: center;
      }
      .bar { margin-top: 2px; overflow: hidden; }
      .bar-icon {
        position: absolute;
        inset-block: 2px 0; /* centered on the bar, which sits 2px down */
        margin-block: auto;
        display: flex;
        box-sizing: border-box;
        padding: 3px;
        --mdc-icon-size: 100%;
        background-color: var(--ha-card-background, var(--card-background-color, white));
        border-radius: 50%;
      }
      .status { line-height: 1.5em; flex-shrink: 0; }
      .text-content { text-align: right; text-align: end; overflow: hidden; }
      .text-content.auto-width {
        /* Spacing sits inside text_min_width so short times look as they did with a fixed width */
        box-sizing: border-box;
        padding-inline-start: 8px;
      }
      /* Invisible, zero-height lines that set the width: this row's shape, then the card's */
      .text-content.auto-width::before {
        content: attr(data-shape);
        white-space: pre;
        display: block;
        height: 0;
        visibility: hidden;
      }
      code {
        display: block;
        background-color: var(--secondary-background-color);
        margin: 0.5em 0 0 0;
        padding: 0.7rem;
        font-size: 0.9em;
        word-break: break-all;
      }
    `,ge]}get modConfig(){var t,e,i;if(!this.config.modifications)return this.config;const n=this.hass.states[this.config.entity],r=null!==(t="idle"!=this._mode()?Ft(this.hass,this.config,n,this._browserClockCorrection):void 0)&&void 0!==t?t:1/0,s=(null!==(e=qt(this.hass,this.config,n))&&void 0!==e?e:0)-r,o=null!==(i=Bt(this.hass,this.config,n,this._browserClockCorrection))&&void 0!==i?i:0,a=100-o;let c=this.config;for(const t of this.config.modifications){if(t.greater_than_eq||t.greater_than)throw new Error("Mod format has changed! See the release notes and readme for details");t.remaining&&"string"==typeof t.remaining&&t.remaining.endsWith("%")?a<=parseFloat(t.remaining)&&(c=Object.assign(Object.assign({},c),t)):t.remaining?r<=Lt(t.remaining,"remaining")&&(c=Object.assign(Object.assign({},c),t)):t.elapsed&&"string"==typeof t.elapsed&&t.elapsed.endsWith("%")?o>=parseFloat(t.elapsed)&&(c=Object.assign(Object.assign({},c),t)):t.elapsed&&s>=Lt(t.elapsed,"elapsed")&&(c=Object.assign(Object.assign({},c),t))}return c}}t([nt()],Ae.prototype,"hass",void 0),t([nt()],Ae.prototype,"config",void 0),t([nt()],Ae.prototype,"sharedShapes",void 0),t([rt()],Ae.prototype,"_interval",void 0),t([rt()],Ae.prototype,"_timeRemaining",void 0),t([rt()],Ae.prototype,"_previousClockCorrection",void 0),t([rt()],Ae.prototype,"_browserClockCorrection",void 0),t([rt()],Ae.prototype,"_error",void 0),t([rt()],Ae.prototype,"_warning",void 0);function Ee(t){if("primary"===t||"accent"===t)return`var(--rgb-${t}-color)`;if(/^[a-z-]+$/.test(t))return`var(--rgb-${t})`;if(t.startsWith("#")){const e=parseInt(t.substring(1),16);return isNaN(e)?"":[e>>16&255,e>>8&255,255&e].join(", ")}return t}const Me=["button","input_button","scene"];function ke(t,e,i,n,r){switch(t){case"name":return e;case"state":const t=n.entity_id.split(".")[0];return"timestamp"!==n.attributes.device_class&&!Me.includes(t)||!function(t){return"unavailable"!==t.state}(n)||function(t){return"unknown"===t.state}(n)?i:R`
          <ha-relative-time
            .hass=${r}
            .datetime=${n.state}
            capitalize
          ></ha-relative-time>
        `;case"last-changed":return R`
        <ha-relative-time
          .hass=${r}
          .datetime=${n.last_changed}
          capitalize
        ></ha-relative-time>
      `;case"last-updated":return R`
        <ha-relative-time
          .hass=${r}
          .datetime=${n.last_updated}
          capitalize
        ></ha-relative-time>
      `;case"none":return}}const Oe=t=>t&&!!t.themes.darkMode;function De(t){let e="var(--rgb-state-entity)";return t.icon_color&&(e=Ee(t.icon_color)),t.color&&(e=Ee(t.color)),{bar_background:`rgba(${e}, 0.2)`,bar_foreground:`rgb(${e})`}}class Ne extends Ae{constructor(){super(...arguments),this.mushroom={},this._waitedForMushroom=!1}updated(t){if(super.updated(t),t.has("hass")&&this.hass){const e=Oe(t.get("hass")),i=Oe(this.hass);e!==i&&this.toggleAttribute("dark-mode",i)}}createRenderRoot(){const t=super.createRenderRoot();return Promise.all(["mushroom-entity-card","mushroom-state-info"].map(t=>customElements.whenDefined(t))).then(e=>{const i=e.map(t=>t.elementStyles.map(t=>t.styleSheet));t.adoptedStyleSheets=[...[].concat(...i),...t.adoptedStyleSheets],this.requestUpdate()}),setTimeout(()=>this._waitedForMushroom=!0,2e3),t}get _innerActions(){return!1}_renderRow(t,e){if(!this.hass)return R``;if(this._waitedForMushroom&&!customElements.get("mushroom-entity-card"))return R`<hui-warning>The mushroom option requires the Mushroom cards to be installed.</hui-warning>`;const i=this._warning?R`<hui-warning>${this._warning}</hui-warning>`:"",n=function(t){var e=t.locale.language||"en";return t.translationMetadata.translations[e]&&t.translationMetadata.translations[e].isRTL||!1}(this.hass),r=this.hass.states[this.config.entity],s=ie(this.hass,r,t.name);"hide_name"===this.modConfig.layout&&(t=Object.assign(Object.assign({},t),{name:""}));const o=this.appearance(),a=ke(o.primary_info,s,super._renderState(),r,this.hass);return R` <ha-card
      class=${o.fill_container?"fill-container":""}
    >
      <mushroom-card ?rtl=${n} .appearance=${o}>
        <mushroom-state-item
          .appearance=${o}
          ?rtl=${n}
          @action=${me(this.hass,t)}
          .actionHandler=${de(t)}
        >
          ${i} ${this._renderIcon(r,t.icon)} ${this._renderBadge(r)}
          <div class="container" slot="info">
            <span class="primary">${a}</span>
            <span class="secondary ${this.appearance().layout}"
              >${e}</span
            >
          </div>
        </mushroom-state-item>
      </mushroom-card>
      ${this._renderDebug()}
    </ha-card>`}_renderState(){const t=this.hass.states[this.config.entity],e=ie(this.hass,t,this.config.name),i=this.appearance(),n=super._renderState();return ke(i.secondary_info,e,n,t,this.hass)}_renderIcon(t,e){var i;const n="active"==this._mode(),r=null!==(i=this.modConfig.mushroom)&&void 0!==i?i:this.mushroom;let s="";if(r.icon_color||r.color){const t=Ee(r.color||r.icon_color);s+=`--icon-color:rgb(${t});`,s+=`--shape-color:rgba(${t}, 0.2);`}return!1===r.icon_background&&(s+="--shape-color:transparent;--shape-color-disabled:transparent;--shape-outline-color:transparent;"),R`<mushroom-shape-icon
      slot="icon"
      .disabled=${!n}
      style=${s}
    >
      <ha-state-icon
        .hass=${this.hass}
        .stateObj=${t}
        .state=${t}
        .icon=${e}
      ></ha-state-icon>
    </mushroom-shape-icon>`}_renderBadge(t){return"unavailable"===t.state?R`<mushroom-badge-icon
          class="unavailable"
          slot="badge"
          icon="mdi:help"
        ></mushroom-badge-icon>`:P}appearance(){var t,e,i,n,r;return{layout:null!==(t=this.mushroom.layout)&&void 0!==t?t:"default",fill_container:null!==(e=this.mushroom.fill_container)&&void 0!==e&&e,primary_info:null!==(i=this.mushroom.primary_info)&&void 0!==i?i:"name",secondary_info:null!==(n=this.mushroom.secondary_info)&&void 0!==n?n:"state",icon_type:null!==(r=this.mushroom.icon_type)&&void 0!==r?r:"icon"}}static get styles(){return[super.styles,o`
        :host([layout="grid"]) {
          height: 100%;
        }
        .secondary {
          display: flex;
          flex-direction: row-reverse;
          justify-content: start;
          align-items: center;
        }
        .secondary.vertical {
          flex-direction: column-reverse;
          justify-content: center;
        }
        .secondary.vertical > .text-content {
          width: 100% !important;
          text-align: center;
        }
        .bar {
          margin-top: 0;
        }
        .bar-icon {
          inset-block: 0;
        }
        /* bar and status take bar_width (100%) but must leave room for the time */
        .bar-container,
        .status {
          flex-shrink: 1;
          min-width: 0;
        }
        .text-content {
          text-align: start;
        }
        .text-content.auto-width {
          /* the time sits left of the bar here (row-reverse), so pad the other side */
          padding-inline: 0 8px;
        }
        .secondary.vertical > .text-content.auto-width {
          padding: 0;
        }
      `]}}t([nt()],Ne.prototype,"mushroom",void 0),t([nt({reflect:!0,type:String})],Ne.prototype,"layout",void 0),t([rt()],Ne.prototype,"_waitedForMushroom",void 0);window.customCards=window.customCards||[],window.customCards.push({type:"timer-bar-card",name:"Timer Bar Card",description:"Display timer-related information as a progress bar"}),window.customElements.define("timer-bar-entity-row",Ae),window.customElements.define("timer-bar-mushroom-row",Ne),console.info("%c TIMER-BAR-CARD %c Version 1.32.0 ","font-weight: bold; color: #000; background: #aeb","font-weight: bold; color: #000; background: #ddd");let Te=class extends Q{constructor(){super(...arguments),this._sharedShapes=""}_updateSharedShapes(){const t=this.renderRoot.querySelectorAll("timer-bar-entity-row");this._sharedShapes=[...t].map(t=>t.textShape).join("\n")}updated(t){super.updated(t),this._updateSharedShapes();const e=!(this.config.entity||!this.config.entities||this._filteredEntities().length||this.editMode||this.config.show_empty);e!==this.hidden&&(this.hidden=e,zt(this,"card-visibility-changed",{value:!e}))}static async getConfigElement(){return await Promise.resolve().then(function(){return Re}),document.createElement("timer-bar-editor")}static getStubConfig(){return{}}setConfig(t){var e;if(!t)throw new Error("Invalid configuration");if(t.entities&&"mushroom"in t)throw new Error("The mushroom option requires entity, not entities");this.config="mushroom"in t?function(t,e){var i;return Object.assign(Object.assign(Object.assign(Object.assign(Object.assign(Object.assign(Object.assign({},Ce(t)),De(e)),{bar_radius:"2px"}),"vertical"===e.layout?{}:{bar_width:"100%"}),{translations:t.translations}),t),{modifications:null===(i=t.modifications)||void 0===i?void 0:i.map(t=>{if(!t.mushroom)return t;const i=Object.assign(Object.assign({},e),t.mushroom);return Object.assign(Object.assign(Object.assign({},De(i)),t),{mushroom:i})})})}(t,null!==(e=t.mushroom)&&void 0!==e?e:{}):Ce(t)}render(){var t,e;const i=this.config;if(i.entity&&i.entities)return R`<hui-warning>Both entity and entities cannot be defined</hui-warning>`;if(i.entity)return"mushroom"in i?R`<timer-bar-mushroom-row .layout=${this.layout} .config=${i} .mushroom=${null!==(t=i.mushroom)&&void 0!==t?t:{}} style=${function(t){if(t.fill_container)return"height: 100%"}(null!==(e=i.mushroom)&&void 0!==e?e:{})} .hass=${this.hass}></timer-bar-mushroom-row>`:R`<timer-bar-entity-row .config=${i} .hass=${this.hass}></timer-bar-entity-row>`;if(i.entities&&!this._filteredEntities().length){if(this.editMode||i.show_empty){const t=void 0===i.show_empty?"No entities match the filter. This card will disappear when you finish editing.":i.show_empty;return R`<ha-card>
          <h1 class="card-header">${i.name}</h1>
          <div class="card-content">${t}</div>
        </ha-card>`}return R``}return i.entities?R`<ha-card>
        ${i.name&&!i.header_entity?R`<h1 class="card-header">${this.config.name}</h1>`:""}
        <div class="card-content" @timer-bar-text-shape=${this._updateSharedShapes}>
          ${i.header_entity?this._renderTitle():""}
          ${this._renderContent()}
        </div>
      </ha-card>`:R`<hui-warning>Neither entity nor entities are defined</hui-warning>`}_hasEntityChanged(t,...e){for(const i of e)if(i)if("string"==typeof i){if(t.states[i]!==this.hass.states[i])return!0}else if("entity"in i){if(i.entity&&t.states[i.entity]!==this.hass.states[i.entity])return!0}else if("script"in i&&i.script&&t.states[i.script]!==this.hass.states[i.script])return!0;return!1}shouldUpdate(t){if(!this.config)return!1;if(t.has("config"))return!0;if(this.config.entity){const e=t.get("hass");return!e||!this.hass||ee(te(this.config),e,this.hass)}this.updateComplete.then(()=>this._patchFontSize());const e=t.get("hass");if(!e||!this.hass)return!0;const i=te(this.config);this.config.header_entity&&i.push(this.config.header_entity);for(const t of this.config.entities)"string"==typeof t?i.push(t):i.push(...te(t));return ee(i,e,this.hass)}_configFor(t){let e=Object.assign({},this.config);return delete e.name,"string"==typeof t?e.entity=t:e=Object.assign(Object.assign({},e),t),e}_renderContent(){return this._filteredEntities().map(t=>{const e=this.config.compressed?{height:"36px"}:{};return R`<timer-bar-entity-row
                    .config=${this._configFor(t)}
                    .sharedShapes=${this._sharedShapes}
                    .hass=${this.hass}
                    style=${ht(e)}
                  ></timer-bar-entity-row>`})}_renderTitle(){const t=this._filteredEntities().length>0?{"margin-bottom":"12px"}:{},e={entity:this.config.header_entity,secondary_info:this.config.header_secondary};return R`<hui-generic-entity-row
                  style=${ht(t)}
                  .config=${e}
                  .hass=${this.hass}
                ></generic-entity-header>`}_patchFontSize(){var t;const e=this.renderRoot.querySelector("hui-generic-entity-row"),i=null===(t=null==e?void 0:e.shadowRoot)||void 0===t?void 0:t.querySelector(".info");if(!i)return;const n=[...i.childNodes].filter(t=>t.nodeType===Node.TEXT_NODE&&t.textContent.trim());if(n[0]){const t=document.createElement("span");t.style.fontSize="1.1em",i.insertBefore(t,n[0]),i.removeChild(n[0]),t.appendChild(n[0])}}_entitiesOfMode(t,e){return t.filter(t=>Qt(this.hass,this._configFor(t),0)===e)}_filteredEntities(){return this.config.filter&&this.hass?this._entitiesOfMode(this.config.entities,"active").concat(this._entitiesOfMode(this.config.entities,"pause")).concat(this._entitiesOfMode(this.config.entities,"waiting")):this.config.entities}async getCardSize(){if(this.config.entity)return 1;let t=0;return this.config.header_entity?t+=1:this.config.name&&(t+=2),t+this._filteredEntities().length}getGridOptions(){var t;if(!("mushroom"in this.config))return{};const e={min_rows:1,min_columns:4,columns:6,rows:0},i=null!==(t=this.config.mushroom)&&void 0!==t?t:{};"collapsible_controls"in this.config&&Boolean(this.config.collapsible_controls);const n="none"!==i.primary_info||"none"!==i.secondary_info,r="none"!==i.icon_type;return"vertical"===i.layout&&(r&&(e.rows+=1),n&&(e.rows+=1),e.min_columns=2),"horizontal"===i.layout&&(e.rows=1,e.columns=12),"default"===i.layout&&(n||r)&&(e.rows+=1),n||(e.columns=3,e.rows=1,e.min_columns=2),e.rows=Math.max(e.rows,1),e.min_rows=e.rows,e}};Te.styles=o`
    .card-header {
      white-space: nowrap;
      overflow: hidden;
      text-overflow: ellipsis;
    }
  `,t([nt()],Te.prototype,"hass",void 0),t([nt({attribute:!1})],Te.prototype,"editMode",void 0),t([rt()],Te.prototype,"config",void 0),t([nt({reflect:!0,type:String})],Te.prototype,"layout",void 0),t([rt()],Te.prototype,"_sharedShapes",void 0),Te=t([et("timer-bar-card")],Te);let He=class extends Q{constructor(){super(...arguments),this.yamlChange=!1}setConfig(t){var e,i;(null===(e=this._cardModData)||void 0===e?void 0:e.card)&&(t=Object.assign(Object.assign({},t),{card_mod:this._cardModData.card})),this.config=t,this.yamlChange||null===(i=this._yamlEditor)||void 0===i||i.setValue(t),this.yamlChange=!1}render(){return this.config?R`
<div class="instructions">For instructions, visit the <a href="https://github.com/rianadon/timer-bar-card#timer-bar-card" target="_blank">Timer Bar Card Examples and Docs</a>.</div>
      <div class="yaml-editor">
        <ha-yaml-editor
          .defaultValue=${this.config}
          autofocus
          .hass=${this.hass}
          @value-changed=${this._handleYAMLChanged}
          @keydown=${this._ignoreKeydown}
          dir="ltr"
        ></ha-yaml-editor>
      </div>
    `:R`loading...`}_ignoreKeydown(t){t.stopPropagation()}_handleYAMLChanged(t){t.stopPropagation();const e=t.detail.value;t.detail.isValid&&(this.yamlChange=!0,this.config=e,this._cardModData&&(this._cardModData.card=e.card_mod),zt(this,"config-changed",{config:this.config}))}};He.styles=o`
  .instructions {
    margin-bottom: 8px;
  }
  .instructions a {
    color: var(--mdc-theme-primary,#6200ee);
  }
  `,t([nt({attribute:!1})],He.prototype,"hass",void 0),t([rt()],He.prototype,"config",void 0),t([
/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */
function(t){return(({finisher:t,descriptor:e})=>(i,n)=>{var r;if(void 0===n){const n=null!==(r=i.originalKey)&&void 0!==r?r:i.key,s=null!=e?{kind:"method",placement:"prototype",key:n,descriptor:e(i.key)}:{...i,key:n};return null!=t&&(s.finisher=function(e){t(e,n)}),s}{const r=i.constructor;void 0!==e&&Object.defineProperty(i,n,e(n)),null==t||t(r,n)}})({descriptor:e=>{const i={get(){var e,i;return null!==(i=null===(e=this.renderRoot)||void 0===e?void 0:e.querySelector(t))&&void 0!==i?i:null},enumerable:!0,configurable:!0};return i}})}("ha-yaml-editor")],He.prototype,"_yamlEditor",void 0),He=t([et("timer-bar-editor")],He);var Re=Object.freeze({__proto__:null,get TimerBarEditor(){return He}});export{Te as TimerBarCard};
