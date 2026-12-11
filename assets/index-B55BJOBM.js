function $w(t,e){for(var n=0;n<e.length;n++){const i=e[n];if(typeof i!="string"&&!Array.isArray(i)){for(const r in i)if(r!=="default"&&!(r in t)){const s=Object.getOwnPropertyDescriptor(i,r);s&&Object.defineProperty(t,r,s.get?s:{enumerable:!0,get:()=>i[r]})}}}return Object.freeze(Object.defineProperty(t,Symbol.toStringTag,{value:"Module"}))}(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const r of document.querySelectorAll('link[rel="modulepreload"]'))i(r);new MutationObserver(r=>{for(const s of r)if(s.type==="childList")for(const o of s.addedNodes)o.tagName==="LINK"&&o.rel==="modulepreload"&&i(o)}).observe(document,{childList:!0,subtree:!0});function n(r){const s={};return r.integrity&&(s.integrity=r.integrity),r.referrerPolicy&&(s.referrerPolicy=r.referrerPolicy),r.crossOrigin==="use-credentials"?s.credentials="include":r.crossOrigin==="anonymous"?s.credentials="omit":s.credentials="same-origin",s}function i(r){if(r.ep)return;r.ep=!0;const s=n(r);fetch(r.href,s)}})();function Yw(t){return t&&t.__esModule&&Object.prototype.hasOwnProperty.call(t,"default")?t.default:t}var Jx={exports:{}},fu={},ey={exports:{}},Ke={};/**
 * @license React
 * react.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var ja=Symbol.for("react.element"),Kw=Symbol.for("react.portal"),qw=Symbol.for("react.fragment"),Zw=Symbol.for("react.strict_mode"),Qw=Symbol.for("react.profiler"),Jw=Symbol.for("react.provider"),eE=Symbol.for("react.context"),tE=Symbol.for("react.forward_ref"),nE=Symbol.for("react.suspense"),iE=Symbol.for("react.memo"),rE=Symbol.for("react.lazy"),og=Symbol.iterator;function sE(t){return t===null||typeof t!="object"?null:(t=og&&t[og]||t["@@iterator"],typeof t=="function"?t:null)}var ty={isMounted:function(){return!1},enqueueForceUpdate:function(){},enqueueReplaceState:function(){},enqueueSetState:function(){}},ny=Object.assign,iy={};function bo(t,e,n){this.props=t,this.context=e,this.refs=iy,this.updater=n||ty}bo.prototype.isReactComponent={};bo.prototype.setState=function(t,e){if(typeof t!="object"&&typeof t!="function"&&t!=null)throw Error("setState(...): takes an object of state variables to update or a function which returns an object of state variables.");this.updater.enqueueSetState(this,t,e,"setState")};bo.prototype.forceUpdate=function(t){this.updater.enqueueForceUpdate(this,t,"forceUpdate")};function ry(){}ry.prototype=bo.prototype;function vp(t,e,n){this.props=t,this.context=e,this.refs=iy,this.updater=n||ty}var xp=vp.prototype=new ry;xp.constructor=vp;ny(xp,bo.prototype);xp.isPureReactComponent=!0;var ag=Array.isArray,sy=Object.prototype.hasOwnProperty,yp={current:null},oy={key:!0,ref:!0,__self:!0,__source:!0};function ay(t,e,n){var i,r={},s=null,o=null;if(e!=null)for(i in e.ref!==void 0&&(o=e.ref),e.key!==void 0&&(s=""+e.key),e)sy.call(e,i)&&!oy.hasOwnProperty(i)&&(r[i]=e[i]);var a=arguments.length-2;if(a===1)r.children=n;else if(1<a){for(var l=Array(a),c=0;c<a;c++)l[c]=arguments[c+2];r.children=l}if(t&&t.defaultProps)for(i in a=t.defaultProps,a)r[i]===void 0&&(r[i]=a[i]);return{$$typeof:ja,type:t,key:s,ref:o,props:r,_owner:yp.current}}function oE(t,e){return{$$typeof:ja,type:t.type,key:e,ref:t.ref,props:t.props,_owner:t._owner}}function _p(t){return typeof t=="object"&&t!==null&&t.$$typeof===ja}function aE(t){var e={"=":"=0",":":"=2"};return"$"+t.replace(/[=:]/g,function(n){return e[n]})}var lg=/\/+/g;function Ku(t,e){return typeof t=="object"&&t!==null&&t.key!=null?aE(""+t.key):e.toString(36)}function ac(t,e,n,i,r){var s=typeof t;(s==="undefined"||s==="boolean")&&(t=null);var o=!1;if(t===null)o=!0;else switch(s){case"string":case"number":o=!0;break;case"object":switch(t.$$typeof){case ja:case Kw:o=!0}}if(o)return o=t,r=r(o),t=i===""?"."+Ku(o,0):i,ag(r)?(n="",t!=null&&(n=t.replace(lg,"$&/")+"/"),ac(r,e,n,"",function(c){return c})):r!=null&&(_p(r)&&(r=oE(r,n+(!r.key||o&&o.key===r.key?"":(""+r.key).replace(lg,"$&/")+"/")+t)),e.push(r)),1;if(o=0,i=i===""?".":i+":",ag(t))for(var a=0;a<t.length;a++){s=t[a];var l=i+Ku(s,a);o+=ac(s,e,n,l,r)}else if(l=sE(t),typeof l=="function")for(t=l.call(t),a=0;!(s=t.next()).done;)s=s.value,l=i+Ku(s,a++),o+=ac(s,e,n,l,r);else if(s==="object")throw e=String(t),Error("Objects are not valid as a React child (found: "+(e==="[object Object]"?"object with keys {"+Object.keys(t).join(", ")+"}":e)+"). If you meant to render a collection of children, use an array instead.");return o}function cl(t,e,n){if(t==null)return t;var i=[],r=0;return ac(t,i,"","",function(s){return e.call(n,s,r++)}),i}function lE(t){if(t._status===-1){var e=t._result;e=e(),e.then(function(n){(t._status===0||t._status===-1)&&(t._status=1,t._result=n)},function(n){(t._status===0||t._status===-1)&&(t._status=2,t._result=n)}),t._status===-1&&(t._status=0,t._result=e)}if(t._status===1)return t._result.default;throw t._result}var rn={current:null},lc={transition:null},cE={ReactCurrentDispatcher:rn,ReactCurrentBatchConfig:lc,ReactCurrentOwner:yp};function ly(){throw Error("act(...) is not supported in production builds of React.")}Ke.Children={map:cl,forEach:function(t,e,n){cl(t,function(){e.apply(this,arguments)},n)},count:function(t){var e=0;return cl(t,function(){e++}),e},toArray:function(t){return cl(t,function(e){return e})||[]},only:function(t){if(!_p(t))throw Error("React.Children.only expected to receive a single React element child.");return t}};Ke.Component=bo;Ke.Fragment=qw;Ke.Profiler=Qw;Ke.PureComponent=vp;Ke.StrictMode=Zw;Ke.Suspense=nE;Ke.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED=cE;Ke.act=ly;Ke.cloneElement=function(t,e,n){if(t==null)throw Error("React.cloneElement(...): The argument must be a React element, but you passed "+t+".");var i=ny({},t.props),r=t.key,s=t.ref,o=t._owner;if(e!=null){if(e.ref!==void 0&&(s=e.ref,o=yp.current),e.key!==void 0&&(r=""+e.key),t.type&&t.type.defaultProps)var a=t.type.defaultProps;for(l in e)sy.call(e,l)&&!oy.hasOwnProperty(l)&&(i[l]=e[l]===void 0&&a!==void 0?a[l]:e[l])}var l=arguments.length-2;if(l===1)i.children=n;else if(1<l){a=Array(l);for(var c=0;c<l;c++)a[c]=arguments[c+2];i.children=a}return{$$typeof:ja,type:t.type,key:r,ref:s,props:i,_owner:o}};Ke.createContext=function(t){return t={$$typeof:eE,_currentValue:t,_currentValue2:t,_threadCount:0,Provider:null,Consumer:null,_defaultValue:null,_globalName:null},t.Provider={$$typeof:Jw,_context:t},t.Consumer=t};Ke.createElement=ay;Ke.createFactory=function(t){var e=ay.bind(null,t);return e.type=t,e};Ke.createRef=function(){return{current:null}};Ke.forwardRef=function(t){return{$$typeof:tE,render:t}};Ke.isValidElement=_p;Ke.lazy=function(t){return{$$typeof:rE,_payload:{_status:-1,_result:t},_init:lE}};Ke.memo=function(t,e){return{$$typeof:iE,type:t,compare:e===void 0?null:e}};Ke.startTransition=function(t){var e=lc.transition;lc.transition={};try{t()}finally{lc.transition=e}};Ke.unstable_act=ly;Ke.useCallback=function(t,e){return rn.current.useCallback(t,e)};Ke.useContext=function(t){return rn.current.useContext(t)};Ke.useDebugValue=function(){};Ke.useDeferredValue=function(t){return rn.current.useDeferredValue(t)};Ke.useEffect=function(t,e){return rn.current.useEffect(t,e)};Ke.useId=function(){return rn.current.useId()};Ke.useImperativeHandle=function(t,e,n){return rn.current.useImperativeHandle(t,e,n)};Ke.useInsertionEffect=function(t,e){return rn.current.useInsertionEffect(t,e)};Ke.useLayoutEffect=function(t,e){return rn.current.useLayoutEffect(t,e)};Ke.useMemo=function(t,e){return rn.current.useMemo(t,e)};Ke.useReducer=function(t,e,n){return rn.current.useReducer(t,e,n)};Ke.useRef=function(t){return rn.current.useRef(t)};Ke.useState=function(t){return rn.current.useState(t)};Ke.useSyncExternalStore=function(t,e,n){return rn.current.useSyncExternalStore(t,e,n)};Ke.useTransition=function(){return rn.current.useTransition()};Ke.version="18.3.1";ey.exports=Ke;var P=ey.exports;const hu=Yw(P),uE=$w({__proto__:null,default:hu},[P]);/**
 * @license React
 * react-jsx-runtime.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var dE=P,fE=Symbol.for("react.element"),hE=Symbol.for("react.fragment"),pE=Object.prototype.hasOwnProperty,mE=dE.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED.ReactCurrentOwner,gE={key:!0,ref:!0,__self:!0,__source:!0};function cy(t,e,n){var i,r={},s=null,o=null;n!==void 0&&(s=""+n),e.key!==void 0&&(s=""+e.key),e.ref!==void 0&&(o=e.ref);for(i in e)pE.call(e,i)&&!gE.hasOwnProperty(i)&&(r[i]=e[i]);if(t&&t.defaultProps)for(i in e=t.defaultProps,e)r[i]===void 0&&(r[i]=e[i]);return{$$typeof:fE,type:t,key:s,ref:o,props:r,_owner:mE.current}}fu.Fragment=hE;fu.jsx=cy;fu.jsxs=cy;Jx.exports=fu;var E=Jx.exports,pf={},uy={exports:{}},bn={},dy={exports:{}},fy={};/**
 * @license React
 * scheduler.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */(function(t){function e(U,j){var Y=U.length;U.push(j);e:for(;0<Y;){var $=Y-1>>>1,ae=U[$];if(0<r(ae,j))U[$]=j,U[Y]=ae,Y=$;else break e}}function n(U){return U.length===0?null:U[0]}function i(U){if(U.length===0)return null;var j=U[0],Y=U.pop();if(Y!==j){U[0]=Y;e:for(var $=0,ae=U.length,Ce=ae>>>1;$<Ce;){var Q=2*($+1)-1,re=U[Q],fe=Q+1,le=U[fe];if(0>r(re,Y))fe<ae&&0>r(le,re)?(U[$]=le,U[fe]=Y,$=fe):(U[$]=re,U[Q]=Y,$=Q);else if(fe<ae&&0>r(le,Y))U[$]=le,U[fe]=Y,$=fe;else break e}}return j}function r(U,j){var Y=U.sortIndex-j.sortIndex;return Y!==0?Y:U.id-j.id}if(typeof performance=="object"&&typeof performance.now=="function"){var s=performance;t.unstable_now=function(){return s.now()}}else{var o=Date,a=o.now();t.unstable_now=function(){return o.now()-a}}var l=[],c=[],u=1,d=null,f=3,p=!1,g=!1,y=!1,m=typeof setTimeout=="function"?setTimeout:null,h=typeof clearTimeout=="function"?clearTimeout:null,x=typeof setImmediate<"u"?setImmediate:null;typeof navigator<"u"&&navigator.scheduling!==void 0&&navigator.scheduling.isInputPending!==void 0&&navigator.scheduling.isInputPending.bind(navigator.scheduling);function v(U){for(var j=n(c);j!==null;){if(j.callback===null)i(c);else if(j.startTime<=U)i(c),j.sortIndex=j.expirationTime,e(l,j);else break;j=n(c)}}function _(U){if(y=!1,v(U),!g)if(n(l)!==null)g=!0,O(D);else{var j=n(c);j!==null&&k(_,j.startTime-U)}}function D(U,j){g=!1,y&&(y=!1,h(R),R=-1),p=!0;var Y=f;try{for(v(j),d=n(l);d!==null&&(!(d.expirationTime>j)||U&&!A());){var $=d.callback;if(typeof $=="function"){d.callback=null,f=d.priorityLevel;var ae=$(d.expirationTime<=j);j=t.unstable_now(),typeof ae=="function"?d.callback=ae:d===n(l)&&i(l),v(j)}else i(l);d=n(l)}if(d!==null)var Ce=!0;else{var Q=n(c);Q!==null&&k(_,Q.startTime-j),Ce=!1}return Ce}finally{d=null,f=Y,p=!1}}var M=!1,b=null,R=-1,S=5,w=-1;function A(){return!(t.unstable_now()-w<S)}function I(){if(b!==null){var U=t.unstable_now();w=U;var j=!0;try{j=b(!0,U)}finally{j?N():(M=!1,b=null)}}else M=!1}var N;if(typeof x=="function")N=function(){x(I)};else if(typeof MessageChannel<"u"){var z=new MessageChannel,G=z.port2;z.port1.onmessage=I,N=function(){G.postMessage(null)}}else N=function(){m(I,0)};function O(U){b=U,M||(M=!0,N())}function k(U,j){R=m(function(){U(t.unstable_now())},j)}t.unstable_IdlePriority=5,t.unstable_ImmediatePriority=1,t.unstable_LowPriority=4,t.unstable_NormalPriority=3,t.unstable_Profiling=null,t.unstable_UserBlockingPriority=2,t.unstable_cancelCallback=function(U){U.callback=null},t.unstable_continueExecution=function(){g||p||(g=!0,O(D))},t.unstable_forceFrameRate=function(U){0>U||125<U?console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"):S=0<U?Math.floor(1e3/U):5},t.unstable_getCurrentPriorityLevel=function(){return f},t.unstable_getFirstCallbackNode=function(){return n(l)},t.unstable_next=function(U){switch(f){case 1:case 2:case 3:var j=3;break;default:j=f}var Y=f;f=j;try{return U()}finally{f=Y}},t.unstable_pauseExecution=function(){},t.unstable_requestPaint=function(){},t.unstable_runWithPriority=function(U,j){switch(U){case 1:case 2:case 3:case 4:case 5:break;default:U=3}var Y=f;f=U;try{return j()}finally{f=Y}},t.unstable_scheduleCallback=function(U,j,Y){var $=t.unstable_now();switch(typeof Y=="object"&&Y!==null?(Y=Y.delay,Y=typeof Y=="number"&&0<Y?$+Y:$):Y=$,U){case 1:var ae=-1;break;case 2:ae=250;break;case 5:ae=1073741823;break;case 4:ae=1e4;break;default:ae=5e3}return ae=Y+ae,U={id:u++,callback:j,priorityLevel:U,startTime:Y,expirationTime:ae,sortIndex:-1},Y>$?(U.sortIndex=Y,e(c,U),n(l)===null&&U===n(c)&&(y?(h(R),R=-1):y=!0,k(_,Y-$))):(U.sortIndex=ae,e(l,U),g||p||(g=!0,O(D))),U},t.unstable_shouldYield=A,t.unstable_wrapCallback=function(U){var j=f;return function(){var Y=f;f=j;try{return U.apply(this,arguments)}finally{f=Y}}}})(fy);dy.exports=fy;var vE=dy.exports;/**
 * @license React
 * react-dom.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var xE=P,En=vE;function oe(t){for(var e="https://reactjs.org/docs/error-decoder.html?invariant="+t,n=1;n<arguments.length;n++)e+="&args[]="+encodeURIComponent(arguments[n]);return"Minified React error #"+t+"; visit "+e+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}var hy=new Set,Ea={};function gs(t,e){co(t,e),co(t+"Capture",e)}function co(t,e){for(Ea[t]=e,t=0;t<e.length;t++)hy.add(e[t])}var Fi=!(typeof window>"u"||typeof window.document>"u"||typeof window.document.createElement>"u"),mf=Object.prototype.hasOwnProperty,yE=/^[:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD][:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD\-.0-9\u00B7\u0300-\u036F\u203F-\u2040]*$/,cg={},ug={};function _E(t){return mf.call(ug,t)?!0:mf.call(cg,t)?!1:yE.test(t)?ug[t]=!0:(cg[t]=!0,!1)}function SE(t,e,n,i){if(n!==null&&n.type===0)return!1;switch(typeof e){case"function":case"symbol":return!0;case"boolean":return i?!1:n!==null?!n.acceptsBooleans:(t=t.toLowerCase().slice(0,5),t!=="data-"&&t!=="aria-");default:return!1}}function wE(t,e,n,i){if(e===null||typeof e>"u"||SE(t,e,n,i))return!0;if(i)return!1;if(n!==null)switch(n.type){case 3:return!e;case 4:return e===!1;case 5:return isNaN(e);case 6:return isNaN(e)||1>e}return!1}function sn(t,e,n,i,r,s,o){this.acceptsBooleans=e===2||e===3||e===4,this.attributeName=i,this.attributeNamespace=r,this.mustUseProperty=n,this.propertyName=t,this.type=e,this.sanitizeURL=s,this.removeEmptyString=o}var Ht={};"children dangerouslySetInnerHTML defaultValue defaultChecked innerHTML suppressContentEditableWarning suppressHydrationWarning style".split(" ").forEach(function(t){Ht[t]=new sn(t,0,!1,t,null,!1,!1)});[["acceptCharset","accept-charset"],["className","class"],["htmlFor","for"],["httpEquiv","http-equiv"]].forEach(function(t){var e=t[0];Ht[e]=new sn(e,1,!1,t[1],null,!1,!1)});["contentEditable","draggable","spellCheck","value"].forEach(function(t){Ht[t]=new sn(t,2,!1,t.toLowerCase(),null,!1,!1)});["autoReverse","externalResourcesRequired","focusable","preserveAlpha"].forEach(function(t){Ht[t]=new sn(t,2,!1,t,null,!1,!1)});"allowFullScreen async autoFocus autoPlay controls default defer disabled disablePictureInPicture disableRemotePlayback formNoValidate hidden loop noModule noValidate open playsInline readOnly required reversed scoped seamless itemScope".split(" ").forEach(function(t){Ht[t]=new sn(t,3,!1,t.toLowerCase(),null,!1,!1)});["checked","multiple","muted","selected"].forEach(function(t){Ht[t]=new sn(t,3,!0,t,null,!1,!1)});["capture","download"].forEach(function(t){Ht[t]=new sn(t,4,!1,t,null,!1,!1)});["cols","rows","size","span"].forEach(function(t){Ht[t]=new sn(t,6,!1,t,null,!1,!1)});["rowSpan","start"].forEach(function(t){Ht[t]=new sn(t,5,!1,t.toLowerCase(),null,!1,!1)});var Sp=/[\-:]([a-z])/g;function wp(t){return t[1].toUpperCase()}"accent-height alignment-baseline arabic-form baseline-shift cap-height clip-path clip-rule color-interpolation color-interpolation-filters color-profile color-rendering dominant-baseline enable-background fill-opacity fill-rule flood-color flood-opacity font-family font-size font-size-adjust font-stretch font-style font-variant font-weight glyph-name glyph-orientation-horizontal glyph-orientation-vertical horiz-adv-x horiz-origin-x image-rendering letter-spacing lighting-color marker-end marker-mid marker-start overline-position overline-thickness paint-order panose-1 pointer-events rendering-intent shape-rendering stop-color stop-opacity strikethrough-position strikethrough-thickness stroke-dasharray stroke-dashoffset stroke-linecap stroke-linejoin stroke-miterlimit stroke-opacity stroke-width text-anchor text-decoration text-rendering underline-position underline-thickness unicode-bidi unicode-range units-per-em v-alphabetic v-hanging v-ideographic v-mathematical vector-effect vert-adv-y vert-origin-x vert-origin-y word-spacing writing-mode xmlns:xlink x-height".split(" ").forEach(function(t){var e=t.replace(Sp,wp);Ht[e]=new sn(e,1,!1,t,null,!1,!1)});"xlink:actuate xlink:arcrole xlink:role xlink:show xlink:title xlink:type".split(" ").forEach(function(t){var e=t.replace(Sp,wp);Ht[e]=new sn(e,1,!1,t,"http://www.w3.org/1999/xlink",!1,!1)});["xml:base","xml:lang","xml:space"].forEach(function(t){var e=t.replace(Sp,wp);Ht[e]=new sn(e,1,!1,t,"http://www.w3.org/XML/1998/namespace",!1,!1)});["tabIndex","crossOrigin"].forEach(function(t){Ht[t]=new sn(t,1,!1,t.toLowerCase(),null,!1,!1)});Ht.xlinkHref=new sn("xlinkHref",1,!1,"xlink:href","http://www.w3.org/1999/xlink",!0,!1);["src","href","action","formAction"].forEach(function(t){Ht[t]=new sn(t,1,!1,t.toLowerCase(),null,!0,!0)});function Ep(t,e,n,i){var r=Ht.hasOwnProperty(e)?Ht[e]:null;(r!==null?r.type!==0:i||!(2<e.length)||e[0]!=="o"&&e[0]!=="O"||e[1]!=="n"&&e[1]!=="N")&&(wE(e,n,r,i)&&(n=null),i||r===null?_E(e)&&(n===null?t.removeAttribute(e):t.setAttribute(e,""+n)):r.mustUseProperty?t[r.propertyName]=n===null?r.type===3?!1:"":n:(e=r.attributeName,i=r.attributeNamespace,n===null?t.removeAttribute(e):(r=r.type,n=r===3||r===4&&n===!0?"":""+n,i?t.setAttributeNS(i,e,n):t.setAttribute(e,n))))}var ji=xE.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED,ul=Symbol.for("react.element"),Is=Symbol.for("react.portal"),Fs=Symbol.for("react.fragment"),Mp=Symbol.for("react.strict_mode"),gf=Symbol.for("react.profiler"),py=Symbol.for("react.provider"),my=Symbol.for("react.context"),bp=Symbol.for("react.forward_ref"),vf=Symbol.for("react.suspense"),xf=Symbol.for("react.suspense_list"),Tp=Symbol.for("react.memo"),rr=Symbol.for("react.lazy"),gy=Symbol.for("react.offscreen"),dg=Symbol.iterator;function No(t){return t===null||typeof t!="object"?null:(t=dg&&t[dg]||t["@@iterator"],typeof t=="function"?t:null)}var St=Object.assign,qu;function Jo(t){if(qu===void 0)try{throw Error()}catch(n){var e=n.stack.trim().match(/\n( *(at )?)/);qu=e&&e[1]||""}return`
`+qu+t}var Zu=!1;function Qu(t,e){if(!t||Zu)return"";Zu=!0;var n=Error.prepareStackTrace;Error.prepareStackTrace=void 0;try{if(e)if(e=function(){throw Error()},Object.defineProperty(e.prototype,"props",{set:function(){throw Error()}}),typeof Reflect=="object"&&Reflect.construct){try{Reflect.construct(e,[])}catch(c){var i=c}Reflect.construct(t,[],e)}else{try{e.call()}catch(c){i=c}t.call(e.prototype)}else{try{throw Error()}catch(c){i=c}t()}}catch(c){if(c&&i&&typeof c.stack=="string"){for(var r=c.stack.split(`
`),s=i.stack.split(`
`),o=r.length-1,a=s.length-1;1<=o&&0<=a&&r[o]!==s[a];)a--;for(;1<=o&&0<=a;o--,a--)if(r[o]!==s[a]){if(o!==1||a!==1)do if(o--,a--,0>a||r[o]!==s[a]){var l=`
`+r[o].replace(" at new "," at ");return t.displayName&&l.includes("<anonymous>")&&(l=l.replace("<anonymous>",t.displayName)),l}while(1<=o&&0<=a);break}}}finally{Zu=!1,Error.prepareStackTrace=n}return(t=t?t.displayName||t.name:"")?Jo(t):""}function EE(t){switch(t.tag){case 5:return Jo(t.type);case 16:return Jo("Lazy");case 13:return Jo("Suspense");case 19:return Jo("SuspenseList");case 0:case 2:case 15:return t=Qu(t.type,!1),t;case 11:return t=Qu(t.type.render,!1),t;case 1:return t=Qu(t.type,!0),t;default:return""}}function yf(t){if(t==null)return null;if(typeof t=="function")return t.displayName||t.name||null;if(typeof t=="string")return t;switch(t){case Fs:return"Fragment";case Is:return"Portal";case gf:return"Profiler";case Mp:return"StrictMode";case vf:return"Suspense";case xf:return"SuspenseList"}if(typeof t=="object")switch(t.$$typeof){case my:return(t.displayName||"Context")+".Consumer";case py:return(t._context.displayName||"Context")+".Provider";case bp:var e=t.render;return t=t.displayName,t||(t=e.displayName||e.name||"",t=t!==""?"ForwardRef("+t+")":"ForwardRef"),t;case Tp:return e=t.displayName||null,e!==null?e:yf(t.type)||"Memo";case rr:e=t._payload,t=t._init;try{return yf(t(e))}catch{}}return null}function ME(t){var e=t.type;switch(t.tag){case 24:return"Cache";case 9:return(e.displayName||"Context")+".Consumer";case 10:return(e._context.displayName||"Context")+".Provider";case 18:return"DehydratedFragment";case 11:return t=e.render,t=t.displayName||t.name||"",e.displayName||(t!==""?"ForwardRef("+t+")":"ForwardRef");case 7:return"Fragment";case 5:return e;case 4:return"Portal";case 3:return"Root";case 6:return"Text";case 16:return yf(e);case 8:return e===Mp?"StrictMode":"Mode";case 22:return"Offscreen";case 12:return"Profiler";case 21:return"Scope";case 13:return"Suspense";case 19:return"SuspenseList";case 25:return"TracingMarker";case 1:case 0:case 17:case 2:case 14:case 15:if(typeof e=="function")return e.displayName||e.name||null;if(typeof e=="string")return e}return null}function Ar(t){switch(typeof t){case"boolean":case"number":case"string":case"undefined":return t;case"object":return t;default:return""}}function vy(t){var e=t.type;return(t=t.nodeName)&&t.toLowerCase()==="input"&&(e==="checkbox"||e==="radio")}function bE(t){var e=vy(t)?"checked":"value",n=Object.getOwnPropertyDescriptor(t.constructor.prototype,e),i=""+t[e];if(!t.hasOwnProperty(e)&&typeof n<"u"&&typeof n.get=="function"&&typeof n.set=="function"){var r=n.get,s=n.set;return Object.defineProperty(t,e,{configurable:!0,get:function(){return r.call(this)},set:function(o){i=""+o,s.call(this,o)}}),Object.defineProperty(t,e,{enumerable:n.enumerable}),{getValue:function(){return i},setValue:function(o){i=""+o},stopTracking:function(){t._valueTracker=null,delete t[e]}}}}function dl(t){t._valueTracker||(t._valueTracker=bE(t))}function xy(t){if(!t)return!1;var e=t._valueTracker;if(!e)return!0;var n=e.getValue(),i="";return t&&(i=vy(t)?t.checked?"true":"false":t.value),t=i,t!==n?(e.setValue(t),!0):!1}function Ac(t){if(t=t||(typeof document<"u"?document:void 0),typeof t>"u")return null;try{return t.activeElement||t.body}catch{return t.body}}function _f(t,e){var n=e.checked;return St({},e,{defaultChecked:void 0,defaultValue:void 0,value:void 0,checked:n??t._wrapperState.initialChecked})}function fg(t,e){var n=e.defaultValue==null?"":e.defaultValue,i=e.checked!=null?e.checked:e.defaultChecked;n=Ar(e.value!=null?e.value:n),t._wrapperState={initialChecked:i,initialValue:n,controlled:e.type==="checkbox"||e.type==="radio"?e.checked!=null:e.value!=null}}function yy(t,e){e=e.checked,e!=null&&Ep(t,"checked",e,!1)}function Sf(t,e){yy(t,e);var n=Ar(e.value),i=e.type;if(n!=null)i==="number"?(n===0&&t.value===""||t.value!=n)&&(t.value=""+n):t.value!==""+n&&(t.value=""+n);else if(i==="submit"||i==="reset"){t.removeAttribute("value");return}e.hasOwnProperty("value")?wf(t,e.type,n):e.hasOwnProperty("defaultValue")&&wf(t,e.type,Ar(e.defaultValue)),e.checked==null&&e.defaultChecked!=null&&(t.defaultChecked=!!e.defaultChecked)}function hg(t,e,n){if(e.hasOwnProperty("value")||e.hasOwnProperty("defaultValue")){var i=e.type;if(!(i!=="submit"&&i!=="reset"||e.value!==void 0&&e.value!==null))return;e=""+t._wrapperState.initialValue,n||e===t.value||(t.value=e),t.defaultValue=e}n=t.name,n!==""&&(t.name=""),t.defaultChecked=!!t._wrapperState.initialChecked,n!==""&&(t.name=n)}function wf(t,e,n){(e!=="number"||Ac(t.ownerDocument)!==t)&&(n==null?t.defaultValue=""+t._wrapperState.initialValue:t.defaultValue!==""+n&&(t.defaultValue=""+n))}var ea=Array.isArray;function Js(t,e,n,i){if(t=t.options,e){e={};for(var r=0;r<n.length;r++)e["$"+n[r]]=!0;for(n=0;n<t.length;n++)r=e.hasOwnProperty("$"+t[n].value),t[n].selected!==r&&(t[n].selected=r),r&&i&&(t[n].defaultSelected=!0)}else{for(n=""+Ar(n),e=null,r=0;r<t.length;r++){if(t[r].value===n){t[r].selected=!0,i&&(t[r].defaultSelected=!0);return}e!==null||t[r].disabled||(e=t[r])}e!==null&&(e.selected=!0)}}function Ef(t,e){if(e.dangerouslySetInnerHTML!=null)throw Error(oe(91));return St({},e,{value:void 0,defaultValue:void 0,children:""+t._wrapperState.initialValue})}function pg(t,e){var n=e.value;if(n==null){if(n=e.children,e=e.defaultValue,n!=null){if(e!=null)throw Error(oe(92));if(ea(n)){if(1<n.length)throw Error(oe(93));n=n[0]}e=n}e==null&&(e=""),n=e}t._wrapperState={initialValue:Ar(n)}}function _y(t,e){var n=Ar(e.value),i=Ar(e.defaultValue);n!=null&&(n=""+n,n!==t.value&&(t.value=n),e.defaultValue==null&&t.defaultValue!==n&&(t.defaultValue=n)),i!=null&&(t.defaultValue=""+i)}function mg(t){var e=t.textContent;e===t._wrapperState.initialValue&&e!==""&&e!==null&&(t.value=e)}function Sy(t){switch(t){case"svg":return"http://www.w3.org/2000/svg";case"math":return"http://www.w3.org/1998/Math/MathML";default:return"http://www.w3.org/1999/xhtml"}}function Mf(t,e){return t==null||t==="http://www.w3.org/1999/xhtml"?Sy(e):t==="http://www.w3.org/2000/svg"&&e==="foreignObject"?"http://www.w3.org/1999/xhtml":t}var fl,wy=function(t){return typeof MSApp<"u"&&MSApp.execUnsafeLocalFunction?function(e,n,i,r){MSApp.execUnsafeLocalFunction(function(){return t(e,n,i,r)})}:t}(function(t,e){if(t.namespaceURI!=="http://www.w3.org/2000/svg"||"innerHTML"in t)t.innerHTML=e;else{for(fl=fl||document.createElement("div"),fl.innerHTML="<svg>"+e.valueOf().toString()+"</svg>",e=fl.firstChild;t.firstChild;)t.removeChild(t.firstChild);for(;e.firstChild;)t.appendChild(e.firstChild)}});function Ma(t,e){if(e){var n=t.firstChild;if(n&&n===t.lastChild&&n.nodeType===3){n.nodeValue=e;return}}t.textContent=e}var oa={animationIterationCount:!0,aspectRatio:!0,borderImageOutset:!0,borderImageSlice:!0,borderImageWidth:!0,boxFlex:!0,boxFlexGroup:!0,boxOrdinalGroup:!0,columnCount:!0,columns:!0,flex:!0,flexGrow:!0,flexPositive:!0,flexShrink:!0,flexNegative:!0,flexOrder:!0,gridArea:!0,gridRow:!0,gridRowEnd:!0,gridRowSpan:!0,gridRowStart:!0,gridColumn:!0,gridColumnEnd:!0,gridColumnSpan:!0,gridColumnStart:!0,fontWeight:!0,lineClamp:!0,lineHeight:!0,opacity:!0,order:!0,orphans:!0,tabSize:!0,widows:!0,zIndex:!0,zoom:!0,fillOpacity:!0,floodOpacity:!0,stopOpacity:!0,strokeDasharray:!0,strokeDashoffset:!0,strokeMiterlimit:!0,strokeOpacity:!0,strokeWidth:!0},TE=["Webkit","ms","Moz","O"];Object.keys(oa).forEach(function(t){TE.forEach(function(e){e=e+t.charAt(0).toUpperCase()+t.substring(1),oa[e]=oa[t]})});function Ey(t,e,n){return e==null||typeof e=="boolean"||e===""?"":n||typeof e!="number"||e===0||oa.hasOwnProperty(t)&&oa[t]?(""+e).trim():e+"px"}function My(t,e){t=t.style;for(var n in e)if(e.hasOwnProperty(n)){var i=n.indexOf("--")===0,r=Ey(n,e[n],i);n==="float"&&(n="cssFloat"),i?t.setProperty(n,r):t[n]=r}}var AE=St({menuitem:!0},{area:!0,base:!0,br:!0,col:!0,embed:!0,hr:!0,img:!0,input:!0,keygen:!0,link:!0,meta:!0,param:!0,source:!0,track:!0,wbr:!0});function bf(t,e){if(e){if(AE[t]&&(e.children!=null||e.dangerouslySetInnerHTML!=null))throw Error(oe(137,t));if(e.dangerouslySetInnerHTML!=null){if(e.children!=null)throw Error(oe(60));if(typeof e.dangerouslySetInnerHTML!="object"||!("__html"in e.dangerouslySetInnerHTML))throw Error(oe(61))}if(e.style!=null&&typeof e.style!="object")throw Error(oe(62))}}function Tf(t,e){if(t.indexOf("-")===-1)return typeof e.is=="string";switch(t){case"annotation-xml":case"color-profile":case"font-face":case"font-face-src":case"font-face-uri":case"font-face-format":case"font-face-name":case"missing-glyph":return!1;default:return!0}}var Af=null;function Ap(t){return t=t.target||t.srcElement||window,t.correspondingUseElement&&(t=t.correspondingUseElement),t.nodeType===3?t.parentNode:t}var Cf=null,eo=null,to=null;function gg(t){if(t=Ya(t)){if(typeof Cf!="function")throw Error(oe(280));var e=t.stateNode;e&&(e=xu(e),Cf(t.stateNode,t.type,e))}}function by(t){eo?to?to.push(t):to=[t]:eo=t}function Ty(){if(eo){var t=eo,e=to;if(to=eo=null,gg(t),e)for(t=0;t<e.length;t++)gg(e[t])}}function Ay(t,e){return t(e)}function Cy(){}var Ju=!1;function Ry(t,e,n){if(Ju)return t(e,n);Ju=!0;try{return Ay(t,e,n)}finally{Ju=!1,(eo!==null||to!==null)&&(Cy(),Ty())}}function ba(t,e){var n=t.stateNode;if(n===null)return null;var i=xu(n);if(i===null)return null;n=i[e];e:switch(e){case"onClick":case"onClickCapture":case"onDoubleClick":case"onDoubleClickCapture":case"onMouseDown":case"onMouseDownCapture":case"onMouseMove":case"onMouseMoveCapture":case"onMouseUp":case"onMouseUpCapture":case"onMouseEnter":(i=!i.disabled)||(t=t.type,i=!(t==="button"||t==="input"||t==="select"||t==="textarea")),t=!i;break e;default:t=!1}if(t)return null;if(n&&typeof n!="function")throw Error(oe(231,e,typeof n));return n}var Rf=!1;if(Fi)try{var Io={};Object.defineProperty(Io,"passive",{get:function(){Rf=!0}}),window.addEventListener("test",Io,Io),window.removeEventListener("test",Io,Io)}catch{Rf=!1}function CE(t,e,n,i,r,s,o,a,l){var c=Array.prototype.slice.call(arguments,3);try{e.apply(n,c)}catch(u){this.onError(u)}}var aa=!1,Cc=null,Rc=!1,Pf=null,RE={onError:function(t){aa=!0,Cc=t}};function PE(t,e,n,i,r,s,o,a,l){aa=!1,Cc=null,CE.apply(RE,arguments)}function DE(t,e,n,i,r,s,o,a,l){if(PE.apply(this,arguments),aa){if(aa){var c=Cc;aa=!1,Cc=null}else throw Error(oe(198));Rc||(Rc=!0,Pf=c)}}function vs(t){var e=t,n=t;if(t.alternate)for(;e.return;)e=e.return;else{t=e;do e=t,e.flags&4098&&(n=e.return),t=e.return;while(t)}return e.tag===3?n:null}function Py(t){if(t.tag===13){var e=t.memoizedState;if(e===null&&(t=t.alternate,t!==null&&(e=t.memoizedState)),e!==null)return e.dehydrated}return null}function vg(t){if(vs(t)!==t)throw Error(oe(188))}function LE(t){var e=t.alternate;if(!e){if(e=vs(t),e===null)throw Error(oe(188));return e!==t?null:t}for(var n=t,i=e;;){var r=n.return;if(r===null)break;var s=r.alternate;if(s===null){if(i=r.return,i!==null){n=i;continue}break}if(r.child===s.child){for(s=r.child;s;){if(s===n)return vg(r),t;if(s===i)return vg(r),e;s=s.sibling}throw Error(oe(188))}if(n.return!==i.return)n=r,i=s;else{for(var o=!1,a=r.child;a;){if(a===n){o=!0,n=r,i=s;break}if(a===i){o=!0,i=r,n=s;break}a=a.sibling}if(!o){for(a=s.child;a;){if(a===n){o=!0,n=s,i=r;break}if(a===i){o=!0,i=s,n=r;break}a=a.sibling}if(!o)throw Error(oe(189))}}if(n.alternate!==i)throw Error(oe(190))}if(n.tag!==3)throw Error(oe(188));return n.stateNode.current===n?t:e}function Dy(t){return t=LE(t),t!==null?Ly(t):null}function Ly(t){if(t.tag===5||t.tag===6)return t;for(t=t.child;t!==null;){var e=Ly(t);if(e!==null)return e;t=t.sibling}return null}var Uy=En.unstable_scheduleCallback,xg=En.unstable_cancelCallback,UE=En.unstable_shouldYield,kE=En.unstable_requestPaint,bt=En.unstable_now,NE=En.unstable_getCurrentPriorityLevel,Cp=En.unstable_ImmediatePriority,ky=En.unstable_UserBlockingPriority,Pc=En.unstable_NormalPriority,IE=En.unstable_LowPriority,Ny=En.unstable_IdlePriority,pu=null,ui=null;function FE(t){if(ui&&typeof ui.onCommitFiberRoot=="function")try{ui.onCommitFiberRoot(pu,t,void 0,(t.current.flags&128)===128)}catch{}}var Qn=Math.clz32?Math.clz32:BE,OE=Math.log,zE=Math.LN2;function BE(t){return t>>>=0,t===0?32:31-(OE(t)/zE|0)|0}var hl=64,pl=4194304;function ta(t){switch(t&-t){case 1:return 1;case 2:return 2;case 4:return 4;case 8:return 8;case 16:return 16;case 32:return 32;case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return t&4194240;case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:return t&130023424;case 134217728:return 134217728;case 268435456:return 268435456;case 536870912:return 536870912;case 1073741824:return 1073741824;default:return t}}function Dc(t,e){var n=t.pendingLanes;if(n===0)return 0;var i=0,r=t.suspendedLanes,s=t.pingedLanes,o=n&268435455;if(o!==0){var a=o&~r;a!==0?i=ta(a):(s&=o,s!==0&&(i=ta(s)))}else o=n&~r,o!==0?i=ta(o):s!==0&&(i=ta(s));if(i===0)return 0;if(e!==0&&e!==i&&!(e&r)&&(r=i&-i,s=e&-e,r>=s||r===16&&(s&4194240)!==0))return e;if(i&4&&(i|=n&16),e=t.entangledLanes,e!==0)for(t=t.entanglements,e&=i;0<e;)n=31-Qn(e),r=1<<n,i|=t[n],e&=~r;return i}function VE(t,e){switch(t){case 1:case 2:case 4:return e+250;case 8:case 16:case 32:case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return e+5e3;case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:return-1;case 134217728:case 268435456:case 536870912:case 1073741824:return-1;default:return-1}}function HE(t,e){for(var n=t.suspendedLanes,i=t.pingedLanes,r=t.expirationTimes,s=t.pendingLanes;0<s;){var o=31-Qn(s),a=1<<o,l=r[o];l===-1?(!(a&n)||a&i)&&(r[o]=VE(a,e)):l<=e&&(t.expiredLanes|=a),s&=~a}}function Df(t){return t=t.pendingLanes&-1073741825,t!==0?t:t&1073741824?1073741824:0}function Iy(){var t=hl;return hl<<=1,!(hl&4194240)&&(hl=64),t}function ed(t){for(var e=[],n=0;31>n;n++)e.push(t);return e}function Xa(t,e,n){t.pendingLanes|=e,e!==536870912&&(t.suspendedLanes=0,t.pingedLanes=0),t=t.eventTimes,e=31-Qn(e),t[e]=n}function GE(t,e){var n=t.pendingLanes&~e;t.pendingLanes=e,t.suspendedLanes=0,t.pingedLanes=0,t.expiredLanes&=e,t.mutableReadLanes&=e,t.entangledLanes&=e,e=t.entanglements;var i=t.eventTimes;for(t=t.expirationTimes;0<n;){var r=31-Qn(n),s=1<<r;e[r]=0,i[r]=-1,t[r]=-1,n&=~s}}function Rp(t,e){var n=t.entangledLanes|=e;for(t=t.entanglements;n;){var i=31-Qn(n),r=1<<i;r&e|t[i]&e&&(t[i]|=e),n&=~r}}var at=0;function Fy(t){return t&=-t,1<t?4<t?t&268435455?16:536870912:4:1}var Oy,Pp,zy,By,Vy,Lf=!1,ml=[],mr=null,gr=null,vr=null,Ta=new Map,Aa=new Map,lr=[],WE="mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset submit".split(" ");function yg(t,e){switch(t){case"focusin":case"focusout":mr=null;break;case"dragenter":case"dragleave":gr=null;break;case"mouseover":case"mouseout":vr=null;break;case"pointerover":case"pointerout":Ta.delete(e.pointerId);break;case"gotpointercapture":case"lostpointercapture":Aa.delete(e.pointerId)}}function Fo(t,e,n,i,r,s){return t===null||t.nativeEvent!==s?(t={blockedOn:e,domEventName:n,eventSystemFlags:i,nativeEvent:s,targetContainers:[r]},e!==null&&(e=Ya(e),e!==null&&Pp(e)),t):(t.eventSystemFlags|=i,e=t.targetContainers,r!==null&&e.indexOf(r)===-1&&e.push(r),t)}function jE(t,e,n,i,r){switch(e){case"focusin":return mr=Fo(mr,t,e,n,i,r),!0;case"dragenter":return gr=Fo(gr,t,e,n,i,r),!0;case"mouseover":return vr=Fo(vr,t,e,n,i,r),!0;case"pointerover":var s=r.pointerId;return Ta.set(s,Fo(Ta.get(s)||null,t,e,n,i,r)),!0;case"gotpointercapture":return s=r.pointerId,Aa.set(s,Fo(Aa.get(s)||null,t,e,n,i,r)),!0}return!1}function Hy(t){var e=Jr(t.target);if(e!==null){var n=vs(e);if(n!==null){if(e=n.tag,e===13){if(e=Py(n),e!==null){t.blockedOn=e,Vy(t.priority,function(){zy(n)});return}}else if(e===3&&n.stateNode.current.memoizedState.isDehydrated){t.blockedOn=n.tag===3?n.stateNode.containerInfo:null;return}}}t.blockedOn=null}function cc(t){if(t.blockedOn!==null)return!1;for(var e=t.targetContainers;0<e.length;){var n=Uf(t.domEventName,t.eventSystemFlags,e[0],t.nativeEvent);if(n===null){n=t.nativeEvent;var i=new n.constructor(n.type,n);Af=i,n.target.dispatchEvent(i),Af=null}else return e=Ya(n),e!==null&&Pp(e),t.blockedOn=n,!1;e.shift()}return!0}function _g(t,e,n){cc(t)&&n.delete(e)}function XE(){Lf=!1,mr!==null&&cc(mr)&&(mr=null),gr!==null&&cc(gr)&&(gr=null),vr!==null&&cc(vr)&&(vr=null),Ta.forEach(_g),Aa.forEach(_g)}function Oo(t,e){t.blockedOn===e&&(t.blockedOn=null,Lf||(Lf=!0,En.unstable_scheduleCallback(En.unstable_NormalPriority,XE)))}function Ca(t){function e(r){return Oo(r,t)}if(0<ml.length){Oo(ml[0],t);for(var n=1;n<ml.length;n++){var i=ml[n];i.blockedOn===t&&(i.blockedOn=null)}}for(mr!==null&&Oo(mr,t),gr!==null&&Oo(gr,t),vr!==null&&Oo(vr,t),Ta.forEach(e),Aa.forEach(e),n=0;n<lr.length;n++)i=lr[n],i.blockedOn===t&&(i.blockedOn=null);for(;0<lr.length&&(n=lr[0],n.blockedOn===null);)Hy(n),n.blockedOn===null&&lr.shift()}var no=ji.ReactCurrentBatchConfig,Lc=!0;function $E(t,e,n,i){var r=at,s=no.transition;no.transition=null;try{at=1,Dp(t,e,n,i)}finally{at=r,no.transition=s}}function YE(t,e,n,i){var r=at,s=no.transition;no.transition=null;try{at=4,Dp(t,e,n,i)}finally{at=r,no.transition=s}}function Dp(t,e,n,i){if(Lc){var r=Uf(t,e,n,i);if(r===null)ud(t,e,i,Uc,n),yg(t,i);else if(jE(r,t,e,n,i))i.stopPropagation();else if(yg(t,i),e&4&&-1<WE.indexOf(t)){for(;r!==null;){var s=Ya(r);if(s!==null&&Oy(s),s=Uf(t,e,n,i),s===null&&ud(t,e,i,Uc,n),s===r)break;r=s}r!==null&&i.stopPropagation()}else ud(t,e,i,null,n)}}var Uc=null;function Uf(t,e,n,i){if(Uc=null,t=Ap(i),t=Jr(t),t!==null)if(e=vs(t),e===null)t=null;else if(n=e.tag,n===13){if(t=Py(e),t!==null)return t;t=null}else if(n===3){if(e.stateNode.current.memoizedState.isDehydrated)return e.tag===3?e.stateNode.containerInfo:null;t=null}else e!==t&&(t=null);return Uc=t,null}function Gy(t){switch(t){case"cancel":case"click":case"close":case"contextmenu":case"copy":case"cut":case"auxclick":case"dblclick":case"dragend":case"dragstart":case"drop":case"focusin":case"focusout":case"input":case"invalid":case"keydown":case"keypress":case"keyup":case"mousedown":case"mouseup":case"paste":case"pause":case"play":case"pointercancel":case"pointerdown":case"pointerup":case"ratechange":case"reset":case"resize":case"seeked":case"submit":case"touchcancel":case"touchend":case"touchstart":case"volumechange":case"change":case"selectionchange":case"textInput":case"compositionstart":case"compositionend":case"compositionupdate":case"beforeblur":case"afterblur":case"beforeinput":case"blur":case"fullscreenchange":case"focus":case"hashchange":case"popstate":case"select":case"selectstart":return 1;case"drag":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"mousemove":case"mouseout":case"mouseover":case"pointermove":case"pointerout":case"pointerover":case"scroll":case"toggle":case"touchmove":case"wheel":case"mouseenter":case"mouseleave":case"pointerenter":case"pointerleave":return 4;case"message":switch(NE()){case Cp:return 1;case ky:return 4;case Pc:case IE:return 16;case Ny:return 536870912;default:return 16}default:return 16}}var dr=null,Lp=null,uc=null;function Wy(){if(uc)return uc;var t,e=Lp,n=e.length,i,r="value"in dr?dr.value:dr.textContent,s=r.length;for(t=0;t<n&&e[t]===r[t];t++);var o=n-t;for(i=1;i<=o&&e[n-i]===r[s-i];i++);return uc=r.slice(t,1<i?1-i:void 0)}function dc(t){var e=t.keyCode;return"charCode"in t?(t=t.charCode,t===0&&e===13&&(t=13)):t=e,t===10&&(t=13),32<=t||t===13?t:0}function gl(){return!0}function Sg(){return!1}function Tn(t){function e(n,i,r,s,o){this._reactName=n,this._targetInst=r,this.type=i,this.nativeEvent=s,this.target=o,this.currentTarget=null;for(var a in t)t.hasOwnProperty(a)&&(n=t[a],this[a]=n?n(s):s[a]);return this.isDefaultPrevented=(s.defaultPrevented!=null?s.defaultPrevented:s.returnValue===!1)?gl:Sg,this.isPropagationStopped=Sg,this}return St(e.prototype,{preventDefault:function(){this.defaultPrevented=!0;var n=this.nativeEvent;n&&(n.preventDefault?n.preventDefault():typeof n.returnValue!="unknown"&&(n.returnValue=!1),this.isDefaultPrevented=gl)},stopPropagation:function(){var n=this.nativeEvent;n&&(n.stopPropagation?n.stopPropagation():typeof n.cancelBubble!="unknown"&&(n.cancelBubble=!0),this.isPropagationStopped=gl)},persist:function(){},isPersistent:gl}),e}var To={eventPhase:0,bubbles:0,cancelable:0,timeStamp:function(t){return t.timeStamp||Date.now()},defaultPrevented:0,isTrusted:0},Up=Tn(To),$a=St({},To,{view:0,detail:0}),KE=Tn($a),td,nd,zo,mu=St({},$a,{screenX:0,screenY:0,clientX:0,clientY:0,pageX:0,pageY:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,getModifierState:kp,button:0,buttons:0,relatedTarget:function(t){return t.relatedTarget===void 0?t.fromElement===t.srcElement?t.toElement:t.fromElement:t.relatedTarget},movementX:function(t){return"movementX"in t?t.movementX:(t!==zo&&(zo&&t.type==="mousemove"?(td=t.screenX-zo.screenX,nd=t.screenY-zo.screenY):nd=td=0,zo=t),td)},movementY:function(t){return"movementY"in t?t.movementY:nd}}),wg=Tn(mu),qE=St({},mu,{dataTransfer:0}),ZE=Tn(qE),QE=St({},$a,{relatedTarget:0}),id=Tn(QE),JE=St({},To,{animationName:0,elapsedTime:0,pseudoElement:0}),eM=Tn(JE),tM=St({},To,{clipboardData:function(t){return"clipboardData"in t?t.clipboardData:window.clipboardData}}),nM=Tn(tM),iM=St({},To,{data:0}),Eg=Tn(iM),rM={Esc:"Escape",Spacebar:" ",Left:"ArrowLeft",Up:"ArrowUp",Right:"ArrowRight",Down:"ArrowDown",Del:"Delete",Win:"OS",Menu:"ContextMenu",Apps:"ContextMenu",Scroll:"ScrollLock",MozPrintableKey:"Unidentified"},sM={8:"Backspace",9:"Tab",12:"Clear",13:"Enter",16:"Shift",17:"Control",18:"Alt",19:"Pause",20:"CapsLock",27:"Escape",32:" ",33:"PageUp",34:"PageDown",35:"End",36:"Home",37:"ArrowLeft",38:"ArrowUp",39:"ArrowRight",40:"ArrowDown",45:"Insert",46:"Delete",112:"F1",113:"F2",114:"F3",115:"F4",116:"F5",117:"F6",118:"F7",119:"F8",120:"F9",121:"F10",122:"F11",123:"F12",144:"NumLock",145:"ScrollLock",224:"Meta"},oM={Alt:"altKey",Control:"ctrlKey",Meta:"metaKey",Shift:"shiftKey"};function aM(t){var e=this.nativeEvent;return e.getModifierState?e.getModifierState(t):(t=oM[t])?!!e[t]:!1}function kp(){return aM}var lM=St({},$a,{key:function(t){if(t.key){var e=rM[t.key]||t.key;if(e!=="Unidentified")return e}return t.type==="keypress"?(t=dc(t),t===13?"Enter":String.fromCharCode(t)):t.type==="keydown"||t.type==="keyup"?sM[t.keyCode]||"Unidentified":""},code:0,location:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,repeat:0,locale:0,getModifierState:kp,charCode:function(t){return t.type==="keypress"?dc(t):0},keyCode:function(t){return t.type==="keydown"||t.type==="keyup"?t.keyCode:0},which:function(t){return t.type==="keypress"?dc(t):t.type==="keydown"||t.type==="keyup"?t.keyCode:0}}),cM=Tn(lM),uM=St({},mu,{pointerId:0,width:0,height:0,pressure:0,tangentialPressure:0,tiltX:0,tiltY:0,twist:0,pointerType:0,isPrimary:0}),Mg=Tn(uM),dM=St({},$a,{touches:0,targetTouches:0,changedTouches:0,altKey:0,metaKey:0,ctrlKey:0,shiftKey:0,getModifierState:kp}),fM=Tn(dM),hM=St({},To,{propertyName:0,elapsedTime:0,pseudoElement:0}),pM=Tn(hM),mM=St({},mu,{deltaX:function(t){return"deltaX"in t?t.deltaX:"wheelDeltaX"in t?-t.wheelDeltaX:0},deltaY:function(t){return"deltaY"in t?t.deltaY:"wheelDeltaY"in t?-t.wheelDeltaY:"wheelDelta"in t?-t.wheelDelta:0},deltaZ:0,deltaMode:0}),gM=Tn(mM),vM=[9,13,27,32],Np=Fi&&"CompositionEvent"in window,la=null;Fi&&"documentMode"in document&&(la=document.documentMode);var xM=Fi&&"TextEvent"in window&&!la,jy=Fi&&(!Np||la&&8<la&&11>=la),bg=" ",Tg=!1;function Xy(t,e){switch(t){case"keyup":return vM.indexOf(e.keyCode)!==-1;case"keydown":return e.keyCode!==229;case"keypress":case"mousedown":case"focusout":return!0;default:return!1}}function $y(t){return t=t.detail,typeof t=="object"&&"data"in t?t.data:null}var Os=!1;function yM(t,e){switch(t){case"compositionend":return $y(e);case"keypress":return e.which!==32?null:(Tg=!0,bg);case"textInput":return t=e.data,t===bg&&Tg?null:t;default:return null}}function _M(t,e){if(Os)return t==="compositionend"||!Np&&Xy(t,e)?(t=Wy(),uc=Lp=dr=null,Os=!1,t):null;switch(t){case"paste":return null;case"keypress":if(!(e.ctrlKey||e.altKey||e.metaKey)||e.ctrlKey&&e.altKey){if(e.char&&1<e.char.length)return e.char;if(e.which)return String.fromCharCode(e.which)}return null;case"compositionend":return jy&&e.locale!=="ko"?null:e.data;default:return null}}var SM={color:!0,date:!0,datetime:!0,"datetime-local":!0,email:!0,month:!0,number:!0,password:!0,range:!0,search:!0,tel:!0,text:!0,time:!0,url:!0,week:!0};function Ag(t){var e=t&&t.nodeName&&t.nodeName.toLowerCase();return e==="input"?!!SM[t.type]:e==="textarea"}function Yy(t,e,n,i){by(i),e=kc(e,"onChange"),0<e.length&&(n=new Up("onChange","change",null,n,i),t.push({event:n,listeners:e}))}var ca=null,Ra=null;function wM(t){s_(t,0)}function gu(t){var e=Vs(t);if(xy(e))return t}function EM(t,e){if(t==="change")return e}var Ky=!1;if(Fi){var rd;if(Fi){var sd="oninput"in document;if(!sd){var Cg=document.createElement("div");Cg.setAttribute("oninput","return;"),sd=typeof Cg.oninput=="function"}rd=sd}else rd=!1;Ky=rd&&(!document.documentMode||9<document.documentMode)}function Rg(){ca&&(ca.detachEvent("onpropertychange",qy),Ra=ca=null)}function qy(t){if(t.propertyName==="value"&&gu(Ra)){var e=[];Yy(e,Ra,t,Ap(t)),Ry(wM,e)}}function MM(t,e,n){t==="focusin"?(Rg(),ca=e,Ra=n,ca.attachEvent("onpropertychange",qy)):t==="focusout"&&Rg()}function bM(t){if(t==="selectionchange"||t==="keyup"||t==="keydown")return gu(Ra)}function TM(t,e){if(t==="click")return gu(e)}function AM(t,e){if(t==="input"||t==="change")return gu(e)}function CM(t,e){return t===e&&(t!==0||1/t===1/e)||t!==t&&e!==e}var ni=typeof Object.is=="function"?Object.is:CM;function Pa(t,e){if(ni(t,e))return!0;if(typeof t!="object"||t===null||typeof e!="object"||e===null)return!1;var n=Object.keys(t),i=Object.keys(e);if(n.length!==i.length)return!1;for(i=0;i<n.length;i++){var r=n[i];if(!mf.call(e,r)||!ni(t[r],e[r]))return!1}return!0}function Pg(t){for(;t&&t.firstChild;)t=t.firstChild;return t}function Dg(t,e){var n=Pg(t);t=0;for(var i;n;){if(n.nodeType===3){if(i=t+n.textContent.length,t<=e&&i>=e)return{node:n,offset:e-t};t=i}e:{for(;n;){if(n.nextSibling){n=n.nextSibling;break e}n=n.parentNode}n=void 0}n=Pg(n)}}function Zy(t,e){return t&&e?t===e?!0:t&&t.nodeType===3?!1:e&&e.nodeType===3?Zy(t,e.parentNode):"contains"in t?t.contains(e):t.compareDocumentPosition?!!(t.compareDocumentPosition(e)&16):!1:!1}function Qy(){for(var t=window,e=Ac();e instanceof t.HTMLIFrameElement;){try{var n=typeof e.contentWindow.location.href=="string"}catch{n=!1}if(n)t=e.contentWindow;else break;e=Ac(t.document)}return e}function Ip(t){var e=t&&t.nodeName&&t.nodeName.toLowerCase();return e&&(e==="input"&&(t.type==="text"||t.type==="search"||t.type==="tel"||t.type==="url"||t.type==="password")||e==="textarea"||t.contentEditable==="true")}function RM(t){var e=Qy(),n=t.focusedElem,i=t.selectionRange;if(e!==n&&n&&n.ownerDocument&&Zy(n.ownerDocument.documentElement,n)){if(i!==null&&Ip(n)){if(e=i.start,t=i.end,t===void 0&&(t=e),"selectionStart"in n)n.selectionStart=e,n.selectionEnd=Math.min(t,n.value.length);else if(t=(e=n.ownerDocument||document)&&e.defaultView||window,t.getSelection){t=t.getSelection();var r=n.textContent.length,s=Math.min(i.start,r);i=i.end===void 0?s:Math.min(i.end,r),!t.extend&&s>i&&(r=i,i=s,s=r),r=Dg(n,s);var o=Dg(n,i);r&&o&&(t.rangeCount!==1||t.anchorNode!==r.node||t.anchorOffset!==r.offset||t.focusNode!==o.node||t.focusOffset!==o.offset)&&(e=e.createRange(),e.setStart(r.node,r.offset),t.removeAllRanges(),s>i?(t.addRange(e),t.extend(o.node,o.offset)):(e.setEnd(o.node,o.offset),t.addRange(e)))}}for(e=[],t=n;t=t.parentNode;)t.nodeType===1&&e.push({element:t,left:t.scrollLeft,top:t.scrollTop});for(typeof n.focus=="function"&&n.focus(),n=0;n<e.length;n++)t=e[n],t.element.scrollLeft=t.left,t.element.scrollTop=t.top}}var PM=Fi&&"documentMode"in document&&11>=document.documentMode,zs=null,kf=null,ua=null,Nf=!1;function Lg(t,e,n){var i=n.window===n?n.document:n.nodeType===9?n:n.ownerDocument;Nf||zs==null||zs!==Ac(i)||(i=zs,"selectionStart"in i&&Ip(i)?i={start:i.selectionStart,end:i.selectionEnd}:(i=(i.ownerDocument&&i.ownerDocument.defaultView||window).getSelection(),i={anchorNode:i.anchorNode,anchorOffset:i.anchorOffset,focusNode:i.focusNode,focusOffset:i.focusOffset}),ua&&Pa(ua,i)||(ua=i,i=kc(kf,"onSelect"),0<i.length&&(e=new Up("onSelect","select",null,e,n),t.push({event:e,listeners:i}),e.target=zs)))}function vl(t,e){var n={};return n[t.toLowerCase()]=e.toLowerCase(),n["Webkit"+t]="webkit"+e,n["Moz"+t]="moz"+e,n}var Bs={animationend:vl("Animation","AnimationEnd"),animationiteration:vl("Animation","AnimationIteration"),animationstart:vl("Animation","AnimationStart"),transitionend:vl("Transition","TransitionEnd")},od={},Jy={};Fi&&(Jy=document.createElement("div").style,"AnimationEvent"in window||(delete Bs.animationend.animation,delete Bs.animationiteration.animation,delete Bs.animationstart.animation),"TransitionEvent"in window||delete Bs.transitionend.transition);function vu(t){if(od[t])return od[t];if(!Bs[t])return t;var e=Bs[t],n;for(n in e)if(e.hasOwnProperty(n)&&n in Jy)return od[t]=e[n];return t}var e_=vu("animationend"),t_=vu("animationiteration"),n_=vu("animationstart"),i_=vu("transitionend"),r_=new Map,Ug="abort auxClick cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");function Lr(t,e){r_.set(t,e),gs(e,[t])}for(var ad=0;ad<Ug.length;ad++){var ld=Ug[ad],DM=ld.toLowerCase(),LM=ld[0].toUpperCase()+ld.slice(1);Lr(DM,"on"+LM)}Lr(e_,"onAnimationEnd");Lr(t_,"onAnimationIteration");Lr(n_,"onAnimationStart");Lr("dblclick","onDoubleClick");Lr("focusin","onFocus");Lr("focusout","onBlur");Lr(i_,"onTransitionEnd");co("onMouseEnter",["mouseout","mouseover"]);co("onMouseLeave",["mouseout","mouseover"]);co("onPointerEnter",["pointerout","pointerover"]);co("onPointerLeave",["pointerout","pointerover"]);gs("onChange","change click focusin focusout input keydown keyup selectionchange".split(" "));gs("onSelect","focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" "));gs("onBeforeInput",["compositionend","keypress","textInput","paste"]);gs("onCompositionEnd","compositionend focusout keydown keypress keyup mousedown".split(" "));gs("onCompositionStart","compositionstart focusout keydown keypress keyup mousedown".split(" "));gs("onCompositionUpdate","compositionupdate focusout keydown keypress keyup mousedown".split(" "));var na="abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "),UM=new Set("cancel close invalid load scroll toggle".split(" ").concat(na));function kg(t,e,n){var i=t.type||"unknown-event";t.currentTarget=n,DE(i,e,void 0,t),t.currentTarget=null}function s_(t,e){e=(e&4)!==0;for(var n=0;n<t.length;n++){var i=t[n],r=i.event;i=i.listeners;e:{var s=void 0;if(e)for(var o=i.length-1;0<=o;o--){var a=i[o],l=a.instance,c=a.currentTarget;if(a=a.listener,l!==s&&r.isPropagationStopped())break e;kg(r,a,c),s=l}else for(o=0;o<i.length;o++){if(a=i[o],l=a.instance,c=a.currentTarget,a=a.listener,l!==s&&r.isPropagationStopped())break e;kg(r,a,c),s=l}}}if(Rc)throw t=Pf,Rc=!1,Pf=null,t}function mt(t,e){var n=e[Bf];n===void 0&&(n=e[Bf]=new Set);var i=t+"__bubble";n.has(i)||(o_(e,t,2,!1),n.add(i))}function cd(t,e,n){var i=0;e&&(i|=4),o_(n,t,i,e)}var xl="_reactListening"+Math.random().toString(36).slice(2);function Da(t){if(!t[xl]){t[xl]=!0,hy.forEach(function(n){n!=="selectionchange"&&(UM.has(n)||cd(n,!1,t),cd(n,!0,t))});var e=t.nodeType===9?t:t.ownerDocument;e===null||e[xl]||(e[xl]=!0,cd("selectionchange",!1,e))}}function o_(t,e,n,i){switch(Gy(e)){case 1:var r=$E;break;case 4:r=YE;break;default:r=Dp}n=r.bind(null,e,n,t),r=void 0,!Rf||e!=="touchstart"&&e!=="touchmove"&&e!=="wheel"||(r=!0),i?r!==void 0?t.addEventListener(e,n,{capture:!0,passive:r}):t.addEventListener(e,n,!0):r!==void 0?t.addEventListener(e,n,{passive:r}):t.addEventListener(e,n,!1)}function ud(t,e,n,i,r){var s=i;if(!(e&1)&&!(e&2)&&i!==null)e:for(;;){if(i===null)return;var o=i.tag;if(o===3||o===4){var a=i.stateNode.containerInfo;if(a===r||a.nodeType===8&&a.parentNode===r)break;if(o===4)for(o=i.return;o!==null;){var l=o.tag;if((l===3||l===4)&&(l=o.stateNode.containerInfo,l===r||l.nodeType===8&&l.parentNode===r))return;o=o.return}for(;a!==null;){if(o=Jr(a),o===null)return;if(l=o.tag,l===5||l===6){i=s=o;continue e}a=a.parentNode}}i=i.return}Ry(function(){var c=s,u=Ap(n),d=[];e:{var f=r_.get(t);if(f!==void 0){var p=Up,g=t;switch(t){case"keypress":if(dc(n)===0)break e;case"keydown":case"keyup":p=cM;break;case"focusin":g="focus",p=id;break;case"focusout":g="blur",p=id;break;case"beforeblur":case"afterblur":p=id;break;case"click":if(n.button===2)break e;case"auxclick":case"dblclick":case"mousedown":case"mousemove":case"mouseup":case"mouseout":case"mouseover":case"contextmenu":p=wg;break;case"drag":case"dragend":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"dragstart":case"drop":p=ZE;break;case"touchcancel":case"touchend":case"touchmove":case"touchstart":p=fM;break;case e_:case t_:case n_:p=eM;break;case i_:p=pM;break;case"scroll":p=KE;break;case"wheel":p=gM;break;case"copy":case"cut":case"paste":p=nM;break;case"gotpointercapture":case"lostpointercapture":case"pointercancel":case"pointerdown":case"pointermove":case"pointerout":case"pointerover":case"pointerup":p=Mg}var y=(e&4)!==0,m=!y&&t==="scroll",h=y?f!==null?f+"Capture":null:f;y=[];for(var x=c,v;x!==null;){v=x;var _=v.stateNode;if(v.tag===5&&_!==null&&(v=_,h!==null&&(_=ba(x,h),_!=null&&y.push(La(x,_,v)))),m)break;x=x.return}0<y.length&&(f=new p(f,g,null,n,u),d.push({event:f,listeners:y}))}}if(!(e&7)){e:{if(f=t==="mouseover"||t==="pointerover",p=t==="mouseout"||t==="pointerout",f&&n!==Af&&(g=n.relatedTarget||n.fromElement)&&(Jr(g)||g[Oi]))break e;if((p||f)&&(f=u.window===u?u:(f=u.ownerDocument)?f.defaultView||f.parentWindow:window,p?(g=n.relatedTarget||n.toElement,p=c,g=g?Jr(g):null,g!==null&&(m=vs(g),g!==m||g.tag!==5&&g.tag!==6)&&(g=null)):(p=null,g=c),p!==g)){if(y=wg,_="onMouseLeave",h="onMouseEnter",x="mouse",(t==="pointerout"||t==="pointerover")&&(y=Mg,_="onPointerLeave",h="onPointerEnter",x="pointer"),m=p==null?f:Vs(p),v=g==null?f:Vs(g),f=new y(_,x+"leave",p,n,u),f.target=m,f.relatedTarget=v,_=null,Jr(u)===c&&(y=new y(h,x+"enter",g,n,u),y.target=v,y.relatedTarget=m,_=y),m=_,p&&g)t:{for(y=p,h=g,x=0,v=y;v;v=Ss(v))x++;for(v=0,_=h;_;_=Ss(_))v++;for(;0<x-v;)y=Ss(y),x--;for(;0<v-x;)h=Ss(h),v--;for(;x--;){if(y===h||h!==null&&y===h.alternate)break t;y=Ss(y),h=Ss(h)}y=null}else y=null;p!==null&&Ng(d,f,p,y,!1),g!==null&&m!==null&&Ng(d,m,g,y,!0)}}e:{if(f=c?Vs(c):window,p=f.nodeName&&f.nodeName.toLowerCase(),p==="select"||p==="input"&&f.type==="file")var D=EM;else if(Ag(f))if(Ky)D=AM;else{D=bM;var M=MM}else(p=f.nodeName)&&p.toLowerCase()==="input"&&(f.type==="checkbox"||f.type==="radio")&&(D=TM);if(D&&(D=D(t,c))){Yy(d,D,n,u);break e}M&&M(t,f,c),t==="focusout"&&(M=f._wrapperState)&&M.controlled&&f.type==="number"&&wf(f,"number",f.value)}switch(M=c?Vs(c):window,t){case"focusin":(Ag(M)||M.contentEditable==="true")&&(zs=M,kf=c,ua=null);break;case"focusout":ua=kf=zs=null;break;case"mousedown":Nf=!0;break;case"contextmenu":case"mouseup":case"dragend":Nf=!1,Lg(d,n,u);break;case"selectionchange":if(PM)break;case"keydown":case"keyup":Lg(d,n,u)}var b;if(Np)e:{switch(t){case"compositionstart":var R="onCompositionStart";break e;case"compositionend":R="onCompositionEnd";break e;case"compositionupdate":R="onCompositionUpdate";break e}R=void 0}else Os?Xy(t,n)&&(R="onCompositionEnd"):t==="keydown"&&n.keyCode===229&&(R="onCompositionStart");R&&(jy&&n.locale!=="ko"&&(Os||R!=="onCompositionStart"?R==="onCompositionEnd"&&Os&&(b=Wy()):(dr=u,Lp="value"in dr?dr.value:dr.textContent,Os=!0)),M=kc(c,R),0<M.length&&(R=new Eg(R,t,null,n,u),d.push({event:R,listeners:M}),b?R.data=b:(b=$y(n),b!==null&&(R.data=b)))),(b=xM?yM(t,n):_M(t,n))&&(c=kc(c,"onBeforeInput"),0<c.length&&(u=new Eg("onBeforeInput","beforeinput",null,n,u),d.push({event:u,listeners:c}),u.data=b))}s_(d,e)})}function La(t,e,n){return{instance:t,listener:e,currentTarget:n}}function kc(t,e){for(var n=e+"Capture",i=[];t!==null;){var r=t,s=r.stateNode;r.tag===5&&s!==null&&(r=s,s=ba(t,n),s!=null&&i.unshift(La(t,s,r)),s=ba(t,e),s!=null&&i.push(La(t,s,r))),t=t.return}return i}function Ss(t){if(t===null)return null;do t=t.return;while(t&&t.tag!==5);return t||null}function Ng(t,e,n,i,r){for(var s=e._reactName,o=[];n!==null&&n!==i;){var a=n,l=a.alternate,c=a.stateNode;if(l!==null&&l===i)break;a.tag===5&&c!==null&&(a=c,r?(l=ba(n,s),l!=null&&o.unshift(La(n,l,a))):r||(l=ba(n,s),l!=null&&o.push(La(n,l,a)))),n=n.return}o.length!==0&&t.push({event:e,listeners:o})}var kM=/\r\n?/g,NM=/\u0000|\uFFFD/g;function Ig(t){return(typeof t=="string"?t:""+t).replace(kM,`
`).replace(NM,"")}function yl(t,e,n){if(e=Ig(e),Ig(t)!==e&&n)throw Error(oe(425))}function Nc(){}var If=null,Ff=null;function Of(t,e){return t==="textarea"||t==="noscript"||typeof e.children=="string"||typeof e.children=="number"||typeof e.dangerouslySetInnerHTML=="object"&&e.dangerouslySetInnerHTML!==null&&e.dangerouslySetInnerHTML.__html!=null}var zf=typeof setTimeout=="function"?setTimeout:void 0,IM=typeof clearTimeout=="function"?clearTimeout:void 0,Fg=typeof Promise=="function"?Promise:void 0,FM=typeof queueMicrotask=="function"?queueMicrotask:typeof Fg<"u"?function(t){return Fg.resolve(null).then(t).catch(OM)}:zf;function OM(t){setTimeout(function(){throw t})}function dd(t,e){var n=e,i=0;do{var r=n.nextSibling;if(t.removeChild(n),r&&r.nodeType===8)if(n=r.data,n==="/$"){if(i===0){t.removeChild(r),Ca(e);return}i--}else n!=="$"&&n!=="$?"&&n!=="$!"||i++;n=r}while(n);Ca(e)}function xr(t){for(;t!=null;t=t.nextSibling){var e=t.nodeType;if(e===1||e===3)break;if(e===8){if(e=t.data,e==="$"||e==="$!"||e==="$?")break;if(e==="/$")return null}}return t}function Og(t){t=t.previousSibling;for(var e=0;t;){if(t.nodeType===8){var n=t.data;if(n==="$"||n==="$!"||n==="$?"){if(e===0)return t;e--}else n==="/$"&&e++}t=t.previousSibling}return null}var Ao=Math.random().toString(36).slice(2),ci="__reactFiber$"+Ao,Ua="__reactProps$"+Ao,Oi="__reactContainer$"+Ao,Bf="__reactEvents$"+Ao,zM="__reactListeners$"+Ao,BM="__reactHandles$"+Ao;function Jr(t){var e=t[ci];if(e)return e;for(var n=t.parentNode;n;){if(e=n[Oi]||n[ci]){if(n=e.alternate,e.child!==null||n!==null&&n.child!==null)for(t=Og(t);t!==null;){if(n=t[ci])return n;t=Og(t)}return e}t=n,n=t.parentNode}return null}function Ya(t){return t=t[ci]||t[Oi],!t||t.tag!==5&&t.tag!==6&&t.tag!==13&&t.tag!==3?null:t}function Vs(t){if(t.tag===5||t.tag===6)return t.stateNode;throw Error(oe(33))}function xu(t){return t[Ua]||null}var Vf=[],Hs=-1;function Ur(t){return{current:t}}function gt(t){0>Hs||(t.current=Vf[Hs],Vf[Hs]=null,Hs--)}function ft(t,e){Hs++,Vf[Hs]=t.current,t.current=e}var Cr={},qt=Ur(Cr),dn=Ur(!1),cs=Cr;function uo(t,e){var n=t.type.contextTypes;if(!n)return Cr;var i=t.stateNode;if(i&&i.__reactInternalMemoizedUnmaskedChildContext===e)return i.__reactInternalMemoizedMaskedChildContext;var r={},s;for(s in n)r[s]=e[s];return i&&(t=t.stateNode,t.__reactInternalMemoizedUnmaskedChildContext=e,t.__reactInternalMemoizedMaskedChildContext=r),r}function fn(t){return t=t.childContextTypes,t!=null}function Ic(){gt(dn),gt(qt)}function zg(t,e,n){if(qt.current!==Cr)throw Error(oe(168));ft(qt,e),ft(dn,n)}function a_(t,e,n){var i=t.stateNode;if(e=e.childContextTypes,typeof i.getChildContext!="function")return n;i=i.getChildContext();for(var r in i)if(!(r in e))throw Error(oe(108,ME(t)||"Unknown",r));return St({},n,i)}function Fc(t){return t=(t=t.stateNode)&&t.__reactInternalMemoizedMergedChildContext||Cr,cs=qt.current,ft(qt,t),ft(dn,dn.current),!0}function Bg(t,e,n){var i=t.stateNode;if(!i)throw Error(oe(169));n?(t=a_(t,e,cs),i.__reactInternalMemoizedMergedChildContext=t,gt(dn),gt(qt),ft(qt,t)):gt(dn),ft(dn,n)}var Ti=null,yu=!1,fd=!1;function l_(t){Ti===null?Ti=[t]:Ti.push(t)}function VM(t){yu=!0,l_(t)}function kr(){if(!fd&&Ti!==null){fd=!0;var t=0,e=at;try{var n=Ti;for(at=1;t<n.length;t++){var i=n[t];do i=i(!0);while(i!==null)}Ti=null,yu=!1}catch(r){throw Ti!==null&&(Ti=Ti.slice(t+1)),Uy(Cp,kr),r}finally{at=e,fd=!1}}return null}var Gs=[],Ws=0,Oc=null,zc=0,Ln=[],Un=0,us=null,Ci=1,Ri="";function jr(t,e){Gs[Ws++]=zc,Gs[Ws++]=Oc,Oc=t,zc=e}function c_(t,e,n){Ln[Un++]=Ci,Ln[Un++]=Ri,Ln[Un++]=us,us=t;var i=Ci;t=Ri;var r=32-Qn(i)-1;i&=~(1<<r),n+=1;var s=32-Qn(e)+r;if(30<s){var o=r-r%5;s=(i&(1<<o)-1).toString(32),i>>=o,r-=o,Ci=1<<32-Qn(e)+r|n<<r|i,Ri=s+t}else Ci=1<<s|n<<r|i,Ri=t}function Fp(t){t.return!==null&&(jr(t,1),c_(t,1,0))}function Op(t){for(;t===Oc;)Oc=Gs[--Ws],Gs[Ws]=null,zc=Gs[--Ws],Gs[Ws]=null;for(;t===us;)us=Ln[--Un],Ln[Un]=null,Ri=Ln[--Un],Ln[Un]=null,Ci=Ln[--Un],Ln[Un]=null}var wn=null,Sn=null,vt=!1,Yn=null;function u_(t,e){var n=Nn(5,null,null,0);n.elementType="DELETED",n.stateNode=e,n.return=t,e=t.deletions,e===null?(t.deletions=[n],t.flags|=16):e.push(n)}function Vg(t,e){switch(t.tag){case 5:var n=t.type;return e=e.nodeType!==1||n.toLowerCase()!==e.nodeName.toLowerCase()?null:e,e!==null?(t.stateNode=e,wn=t,Sn=xr(e.firstChild),!0):!1;case 6:return e=t.pendingProps===""||e.nodeType!==3?null:e,e!==null?(t.stateNode=e,wn=t,Sn=null,!0):!1;case 13:return e=e.nodeType!==8?null:e,e!==null?(n=us!==null?{id:Ci,overflow:Ri}:null,t.memoizedState={dehydrated:e,treeContext:n,retryLane:1073741824},n=Nn(18,null,null,0),n.stateNode=e,n.return=t,t.child=n,wn=t,Sn=null,!0):!1;default:return!1}}function Hf(t){return(t.mode&1)!==0&&(t.flags&128)===0}function Gf(t){if(vt){var e=Sn;if(e){var n=e;if(!Vg(t,e)){if(Hf(t))throw Error(oe(418));e=xr(n.nextSibling);var i=wn;e&&Vg(t,e)?u_(i,n):(t.flags=t.flags&-4097|2,vt=!1,wn=t)}}else{if(Hf(t))throw Error(oe(418));t.flags=t.flags&-4097|2,vt=!1,wn=t}}}function Hg(t){for(t=t.return;t!==null&&t.tag!==5&&t.tag!==3&&t.tag!==13;)t=t.return;wn=t}function _l(t){if(t!==wn)return!1;if(!vt)return Hg(t),vt=!0,!1;var e;if((e=t.tag!==3)&&!(e=t.tag!==5)&&(e=t.type,e=e!=="head"&&e!=="body"&&!Of(t.type,t.memoizedProps)),e&&(e=Sn)){if(Hf(t))throw d_(),Error(oe(418));for(;e;)u_(t,e),e=xr(e.nextSibling)}if(Hg(t),t.tag===13){if(t=t.memoizedState,t=t!==null?t.dehydrated:null,!t)throw Error(oe(317));e:{for(t=t.nextSibling,e=0;t;){if(t.nodeType===8){var n=t.data;if(n==="/$"){if(e===0){Sn=xr(t.nextSibling);break e}e--}else n!=="$"&&n!=="$!"&&n!=="$?"||e++}t=t.nextSibling}Sn=null}}else Sn=wn?xr(t.stateNode.nextSibling):null;return!0}function d_(){for(var t=Sn;t;)t=xr(t.nextSibling)}function fo(){Sn=wn=null,vt=!1}function zp(t){Yn===null?Yn=[t]:Yn.push(t)}var HM=ji.ReactCurrentBatchConfig;function Bo(t,e,n){if(t=n.ref,t!==null&&typeof t!="function"&&typeof t!="object"){if(n._owner){if(n=n._owner,n){if(n.tag!==1)throw Error(oe(309));var i=n.stateNode}if(!i)throw Error(oe(147,t));var r=i,s=""+t;return e!==null&&e.ref!==null&&typeof e.ref=="function"&&e.ref._stringRef===s?e.ref:(e=function(o){var a=r.refs;o===null?delete a[s]:a[s]=o},e._stringRef=s,e)}if(typeof t!="string")throw Error(oe(284));if(!n._owner)throw Error(oe(290,t))}return t}function Sl(t,e){throw t=Object.prototype.toString.call(e),Error(oe(31,t==="[object Object]"?"object with keys {"+Object.keys(e).join(", ")+"}":t))}function Gg(t){var e=t._init;return e(t._payload)}function f_(t){function e(h,x){if(t){var v=h.deletions;v===null?(h.deletions=[x],h.flags|=16):v.push(x)}}function n(h,x){if(!t)return null;for(;x!==null;)e(h,x),x=x.sibling;return null}function i(h,x){for(h=new Map;x!==null;)x.key!==null?h.set(x.key,x):h.set(x.index,x),x=x.sibling;return h}function r(h,x){return h=wr(h,x),h.index=0,h.sibling=null,h}function s(h,x,v){return h.index=v,t?(v=h.alternate,v!==null?(v=v.index,v<x?(h.flags|=2,x):v):(h.flags|=2,x)):(h.flags|=1048576,x)}function o(h){return t&&h.alternate===null&&(h.flags|=2),h}function a(h,x,v,_){return x===null||x.tag!==6?(x=yd(v,h.mode,_),x.return=h,x):(x=r(x,v),x.return=h,x)}function l(h,x,v,_){var D=v.type;return D===Fs?u(h,x,v.props.children,_,v.key):x!==null&&(x.elementType===D||typeof D=="object"&&D!==null&&D.$$typeof===rr&&Gg(D)===x.type)?(_=r(x,v.props),_.ref=Bo(h,x,v),_.return=h,_):(_=xc(v.type,v.key,v.props,null,h.mode,_),_.ref=Bo(h,x,v),_.return=h,_)}function c(h,x,v,_){return x===null||x.tag!==4||x.stateNode.containerInfo!==v.containerInfo||x.stateNode.implementation!==v.implementation?(x=_d(v,h.mode,_),x.return=h,x):(x=r(x,v.children||[]),x.return=h,x)}function u(h,x,v,_,D){return x===null||x.tag!==7?(x=os(v,h.mode,_,D),x.return=h,x):(x=r(x,v),x.return=h,x)}function d(h,x,v){if(typeof x=="string"&&x!==""||typeof x=="number")return x=yd(""+x,h.mode,v),x.return=h,x;if(typeof x=="object"&&x!==null){switch(x.$$typeof){case ul:return v=xc(x.type,x.key,x.props,null,h.mode,v),v.ref=Bo(h,null,x),v.return=h,v;case Is:return x=_d(x,h.mode,v),x.return=h,x;case rr:var _=x._init;return d(h,_(x._payload),v)}if(ea(x)||No(x))return x=os(x,h.mode,v,null),x.return=h,x;Sl(h,x)}return null}function f(h,x,v,_){var D=x!==null?x.key:null;if(typeof v=="string"&&v!==""||typeof v=="number")return D!==null?null:a(h,x,""+v,_);if(typeof v=="object"&&v!==null){switch(v.$$typeof){case ul:return v.key===D?l(h,x,v,_):null;case Is:return v.key===D?c(h,x,v,_):null;case rr:return D=v._init,f(h,x,D(v._payload),_)}if(ea(v)||No(v))return D!==null?null:u(h,x,v,_,null);Sl(h,v)}return null}function p(h,x,v,_,D){if(typeof _=="string"&&_!==""||typeof _=="number")return h=h.get(v)||null,a(x,h,""+_,D);if(typeof _=="object"&&_!==null){switch(_.$$typeof){case ul:return h=h.get(_.key===null?v:_.key)||null,l(x,h,_,D);case Is:return h=h.get(_.key===null?v:_.key)||null,c(x,h,_,D);case rr:var M=_._init;return p(h,x,v,M(_._payload),D)}if(ea(_)||No(_))return h=h.get(v)||null,u(x,h,_,D,null);Sl(x,_)}return null}function g(h,x,v,_){for(var D=null,M=null,b=x,R=x=0,S=null;b!==null&&R<v.length;R++){b.index>R?(S=b,b=null):S=b.sibling;var w=f(h,b,v[R],_);if(w===null){b===null&&(b=S);break}t&&b&&w.alternate===null&&e(h,b),x=s(w,x,R),M===null?D=w:M.sibling=w,M=w,b=S}if(R===v.length)return n(h,b),vt&&jr(h,R),D;if(b===null){for(;R<v.length;R++)b=d(h,v[R],_),b!==null&&(x=s(b,x,R),M===null?D=b:M.sibling=b,M=b);return vt&&jr(h,R),D}for(b=i(h,b);R<v.length;R++)S=p(b,h,R,v[R],_),S!==null&&(t&&S.alternate!==null&&b.delete(S.key===null?R:S.key),x=s(S,x,R),M===null?D=S:M.sibling=S,M=S);return t&&b.forEach(function(A){return e(h,A)}),vt&&jr(h,R),D}function y(h,x,v,_){var D=No(v);if(typeof D!="function")throw Error(oe(150));if(v=D.call(v),v==null)throw Error(oe(151));for(var M=D=null,b=x,R=x=0,S=null,w=v.next();b!==null&&!w.done;R++,w=v.next()){b.index>R?(S=b,b=null):S=b.sibling;var A=f(h,b,w.value,_);if(A===null){b===null&&(b=S);break}t&&b&&A.alternate===null&&e(h,b),x=s(A,x,R),M===null?D=A:M.sibling=A,M=A,b=S}if(w.done)return n(h,b),vt&&jr(h,R),D;if(b===null){for(;!w.done;R++,w=v.next())w=d(h,w.value,_),w!==null&&(x=s(w,x,R),M===null?D=w:M.sibling=w,M=w);return vt&&jr(h,R),D}for(b=i(h,b);!w.done;R++,w=v.next())w=p(b,h,R,w.value,_),w!==null&&(t&&w.alternate!==null&&b.delete(w.key===null?R:w.key),x=s(w,x,R),M===null?D=w:M.sibling=w,M=w);return t&&b.forEach(function(I){return e(h,I)}),vt&&jr(h,R),D}function m(h,x,v,_){if(typeof v=="object"&&v!==null&&v.type===Fs&&v.key===null&&(v=v.props.children),typeof v=="object"&&v!==null){switch(v.$$typeof){case ul:e:{for(var D=v.key,M=x;M!==null;){if(M.key===D){if(D=v.type,D===Fs){if(M.tag===7){n(h,M.sibling),x=r(M,v.props.children),x.return=h,h=x;break e}}else if(M.elementType===D||typeof D=="object"&&D!==null&&D.$$typeof===rr&&Gg(D)===M.type){n(h,M.sibling),x=r(M,v.props),x.ref=Bo(h,M,v),x.return=h,h=x;break e}n(h,M);break}else e(h,M);M=M.sibling}v.type===Fs?(x=os(v.props.children,h.mode,_,v.key),x.return=h,h=x):(_=xc(v.type,v.key,v.props,null,h.mode,_),_.ref=Bo(h,x,v),_.return=h,h=_)}return o(h);case Is:e:{for(M=v.key;x!==null;){if(x.key===M)if(x.tag===4&&x.stateNode.containerInfo===v.containerInfo&&x.stateNode.implementation===v.implementation){n(h,x.sibling),x=r(x,v.children||[]),x.return=h,h=x;break e}else{n(h,x);break}else e(h,x);x=x.sibling}x=_d(v,h.mode,_),x.return=h,h=x}return o(h);case rr:return M=v._init,m(h,x,M(v._payload),_)}if(ea(v))return g(h,x,v,_);if(No(v))return y(h,x,v,_);Sl(h,v)}return typeof v=="string"&&v!==""||typeof v=="number"?(v=""+v,x!==null&&x.tag===6?(n(h,x.sibling),x=r(x,v),x.return=h,h=x):(n(h,x),x=yd(v,h.mode,_),x.return=h,h=x),o(h)):n(h,x)}return m}var ho=f_(!0),h_=f_(!1),Bc=Ur(null),Vc=null,js=null,Bp=null;function Vp(){Bp=js=Vc=null}function Hp(t){var e=Bc.current;gt(Bc),t._currentValue=e}function Wf(t,e,n){for(;t!==null;){var i=t.alternate;if((t.childLanes&e)!==e?(t.childLanes|=e,i!==null&&(i.childLanes|=e)):i!==null&&(i.childLanes&e)!==e&&(i.childLanes|=e),t===n)break;t=t.return}}function io(t,e){Vc=t,Bp=js=null,t=t.dependencies,t!==null&&t.firstContext!==null&&(t.lanes&e&&(un=!0),t.firstContext=null)}function On(t){var e=t._currentValue;if(Bp!==t)if(t={context:t,memoizedValue:e,next:null},js===null){if(Vc===null)throw Error(oe(308));js=t,Vc.dependencies={lanes:0,firstContext:t}}else js=js.next=t;return e}var es=null;function Gp(t){es===null?es=[t]:es.push(t)}function p_(t,e,n,i){var r=e.interleaved;return r===null?(n.next=n,Gp(e)):(n.next=r.next,r.next=n),e.interleaved=n,zi(t,i)}function zi(t,e){t.lanes|=e;var n=t.alternate;for(n!==null&&(n.lanes|=e),n=t,t=t.return;t!==null;)t.childLanes|=e,n=t.alternate,n!==null&&(n.childLanes|=e),n=t,t=t.return;return n.tag===3?n.stateNode:null}var sr=!1;function Wp(t){t.updateQueue={baseState:t.memoizedState,firstBaseUpdate:null,lastBaseUpdate:null,shared:{pending:null,interleaved:null,lanes:0},effects:null}}function m_(t,e){t=t.updateQueue,e.updateQueue===t&&(e.updateQueue={baseState:t.baseState,firstBaseUpdate:t.firstBaseUpdate,lastBaseUpdate:t.lastBaseUpdate,shared:t.shared,effects:t.effects})}function ki(t,e){return{eventTime:t,lane:e,tag:0,payload:null,callback:null,next:null}}function yr(t,e,n){var i=t.updateQueue;if(i===null)return null;if(i=i.shared,et&2){var r=i.pending;return r===null?e.next=e:(e.next=r.next,r.next=e),i.pending=e,zi(t,n)}return r=i.interleaved,r===null?(e.next=e,Gp(i)):(e.next=r.next,r.next=e),i.interleaved=e,zi(t,n)}function fc(t,e,n){if(e=e.updateQueue,e!==null&&(e=e.shared,(n&4194240)!==0)){var i=e.lanes;i&=t.pendingLanes,n|=i,e.lanes=n,Rp(t,n)}}function Wg(t,e){var n=t.updateQueue,i=t.alternate;if(i!==null&&(i=i.updateQueue,n===i)){var r=null,s=null;if(n=n.firstBaseUpdate,n!==null){do{var o={eventTime:n.eventTime,lane:n.lane,tag:n.tag,payload:n.payload,callback:n.callback,next:null};s===null?r=s=o:s=s.next=o,n=n.next}while(n!==null);s===null?r=s=e:s=s.next=e}else r=s=e;n={baseState:i.baseState,firstBaseUpdate:r,lastBaseUpdate:s,shared:i.shared,effects:i.effects},t.updateQueue=n;return}t=n.lastBaseUpdate,t===null?n.firstBaseUpdate=e:t.next=e,n.lastBaseUpdate=e}function Hc(t,e,n,i){var r=t.updateQueue;sr=!1;var s=r.firstBaseUpdate,o=r.lastBaseUpdate,a=r.shared.pending;if(a!==null){r.shared.pending=null;var l=a,c=l.next;l.next=null,o===null?s=c:o.next=c,o=l;var u=t.alternate;u!==null&&(u=u.updateQueue,a=u.lastBaseUpdate,a!==o&&(a===null?u.firstBaseUpdate=c:a.next=c,u.lastBaseUpdate=l))}if(s!==null){var d=r.baseState;o=0,u=c=l=null,a=s;do{var f=a.lane,p=a.eventTime;if((i&f)===f){u!==null&&(u=u.next={eventTime:p,lane:0,tag:a.tag,payload:a.payload,callback:a.callback,next:null});e:{var g=t,y=a;switch(f=e,p=n,y.tag){case 1:if(g=y.payload,typeof g=="function"){d=g.call(p,d,f);break e}d=g;break e;case 3:g.flags=g.flags&-65537|128;case 0:if(g=y.payload,f=typeof g=="function"?g.call(p,d,f):g,f==null)break e;d=St({},d,f);break e;case 2:sr=!0}}a.callback!==null&&a.lane!==0&&(t.flags|=64,f=r.effects,f===null?r.effects=[a]:f.push(a))}else p={eventTime:p,lane:f,tag:a.tag,payload:a.payload,callback:a.callback,next:null},u===null?(c=u=p,l=d):u=u.next=p,o|=f;if(a=a.next,a===null){if(a=r.shared.pending,a===null)break;f=a,a=f.next,f.next=null,r.lastBaseUpdate=f,r.shared.pending=null}}while(!0);if(u===null&&(l=d),r.baseState=l,r.firstBaseUpdate=c,r.lastBaseUpdate=u,e=r.shared.interleaved,e!==null){r=e;do o|=r.lane,r=r.next;while(r!==e)}else s===null&&(r.shared.lanes=0);fs|=o,t.lanes=o,t.memoizedState=d}}function jg(t,e,n){if(t=e.effects,e.effects=null,t!==null)for(e=0;e<t.length;e++){var i=t[e],r=i.callback;if(r!==null){if(i.callback=null,i=n,typeof r!="function")throw Error(oe(191,r));r.call(i)}}}var Ka={},di=Ur(Ka),ka=Ur(Ka),Na=Ur(Ka);function ts(t){if(t===Ka)throw Error(oe(174));return t}function jp(t,e){switch(ft(Na,e),ft(ka,t),ft(di,Ka),t=e.nodeType,t){case 9:case 11:e=(e=e.documentElement)?e.namespaceURI:Mf(null,"");break;default:t=t===8?e.parentNode:e,e=t.namespaceURI||null,t=t.tagName,e=Mf(e,t)}gt(di),ft(di,e)}function po(){gt(di),gt(ka),gt(Na)}function g_(t){ts(Na.current);var e=ts(di.current),n=Mf(e,t.type);e!==n&&(ft(ka,t),ft(di,n))}function Xp(t){ka.current===t&&(gt(di),gt(ka))}var yt=Ur(0);function Gc(t){for(var e=t;e!==null;){if(e.tag===13){var n=e.memoizedState;if(n!==null&&(n=n.dehydrated,n===null||n.data==="$?"||n.data==="$!"))return e}else if(e.tag===19&&e.memoizedProps.revealOrder!==void 0){if(e.flags&128)return e}else if(e.child!==null){e.child.return=e,e=e.child;continue}if(e===t)break;for(;e.sibling===null;){if(e.return===null||e.return===t)return null;e=e.return}e.sibling.return=e.return,e=e.sibling}return null}var hd=[];function $p(){for(var t=0;t<hd.length;t++)hd[t]._workInProgressVersionPrimary=null;hd.length=0}var hc=ji.ReactCurrentDispatcher,pd=ji.ReactCurrentBatchConfig,ds=0,_t=null,Ut=null,Ot=null,Wc=!1,da=!1,Ia=0,GM=0;function Wt(){throw Error(oe(321))}function Yp(t,e){if(e===null)return!1;for(var n=0;n<e.length&&n<t.length;n++)if(!ni(t[n],e[n]))return!1;return!0}function Kp(t,e,n,i,r,s){if(ds=s,_t=e,e.memoizedState=null,e.updateQueue=null,e.lanes=0,hc.current=t===null||t.memoizedState===null?$M:YM,t=n(i,r),da){s=0;do{if(da=!1,Ia=0,25<=s)throw Error(oe(301));s+=1,Ot=Ut=null,e.updateQueue=null,hc.current=KM,t=n(i,r)}while(da)}if(hc.current=jc,e=Ut!==null&&Ut.next!==null,ds=0,Ot=Ut=_t=null,Wc=!1,e)throw Error(oe(300));return t}function qp(){var t=Ia!==0;return Ia=0,t}function ai(){var t={memoizedState:null,baseState:null,baseQueue:null,queue:null,next:null};return Ot===null?_t.memoizedState=Ot=t:Ot=Ot.next=t,Ot}function zn(){if(Ut===null){var t=_t.alternate;t=t!==null?t.memoizedState:null}else t=Ut.next;var e=Ot===null?_t.memoizedState:Ot.next;if(e!==null)Ot=e,Ut=t;else{if(t===null)throw Error(oe(310));Ut=t,t={memoizedState:Ut.memoizedState,baseState:Ut.baseState,baseQueue:Ut.baseQueue,queue:Ut.queue,next:null},Ot===null?_t.memoizedState=Ot=t:Ot=Ot.next=t}return Ot}function Fa(t,e){return typeof e=="function"?e(t):e}function md(t){var e=zn(),n=e.queue;if(n===null)throw Error(oe(311));n.lastRenderedReducer=t;var i=Ut,r=i.baseQueue,s=n.pending;if(s!==null){if(r!==null){var o=r.next;r.next=s.next,s.next=o}i.baseQueue=r=s,n.pending=null}if(r!==null){s=r.next,i=i.baseState;var a=o=null,l=null,c=s;do{var u=c.lane;if((ds&u)===u)l!==null&&(l=l.next={lane:0,action:c.action,hasEagerState:c.hasEagerState,eagerState:c.eagerState,next:null}),i=c.hasEagerState?c.eagerState:t(i,c.action);else{var d={lane:u,action:c.action,hasEagerState:c.hasEagerState,eagerState:c.eagerState,next:null};l===null?(a=l=d,o=i):l=l.next=d,_t.lanes|=u,fs|=u}c=c.next}while(c!==null&&c!==s);l===null?o=i:l.next=a,ni(i,e.memoizedState)||(un=!0),e.memoizedState=i,e.baseState=o,e.baseQueue=l,n.lastRenderedState=i}if(t=n.interleaved,t!==null){r=t;do s=r.lane,_t.lanes|=s,fs|=s,r=r.next;while(r!==t)}else r===null&&(n.lanes=0);return[e.memoizedState,n.dispatch]}function gd(t){var e=zn(),n=e.queue;if(n===null)throw Error(oe(311));n.lastRenderedReducer=t;var i=n.dispatch,r=n.pending,s=e.memoizedState;if(r!==null){n.pending=null;var o=r=r.next;do s=t(s,o.action),o=o.next;while(o!==r);ni(s,e.memoizedState)||(un=!0),e.memoizedState=s,e.baseQueue===null&&(e.baseState=s),n.lastRenderedState=s}return[s,i]}function v_(){}function x_(t,e){var n=_t,i=zn(),r=e(),s=!ni(i.memoizedState,r);if(s&&(i.memoizedState=r,un=!0),i=i.queue,Zp(S_.bind(null,n,i,t),[t]),i.getSnapshot!==e||s||Ot!==null&&Ot.memoizedState.tag&1){if(n.flags|=2048,Oa(9,__.bind(null,n,i,r,e),void 0,null),zt===null)throw Error(oe(349));ds&30||y_(n,e,r)}return r}function y_(t,e,n){t.flags|=16384,t={getSnapshot:e,value:n},e=_t.updateQueue,e===null?(e={lastEffect:null,stores:null},_t.updateQueue=e,e.stores=[t]):(n=e.stores,n===null?e.stores=[t]:n.push(t))}function __(t,e,n,i){e.value=n,e.getSnapshot=i,w_(e)&&E_(t)}function S_(t,e,n){return n(function(){w_(e)&&E_(t)})}function w_(t){var e=t.getSnapshot;t=t.value;try{var n=e();return!ni(t,n)}catch{return!0}}function E_(t){var e=zi(t,1);e!==null&&Jn(e,t,1,-1)}function Xg(t){var e=ai();return typeof t=="function"&&(t=t()),e.memoizedState=e.baseState=t,t={pending:null,interleaved:null,lanes:0,dispatch:null,lastRenderedReducer:Fa,lastRenderedState:t},e.queue=t,t=t.dispatch=XM.bind(null,_t,t),[e.memoizedState,t]}function Oa(t,e,n,i){return t={tag:t,create:e,destroy:n,deps:i,next:null},e=_t.updateQueue,e===null?(e={lastEffect:null,stores:null},_t.updateQueue=e,e.lastEffect=t.next=t):(n=e.lastEffect,n===null?e.lastEffect=t.next=t:(i=n.next,n.next=t,t.next=i,e.lastEffect=t)),t}function M_(){return zn().memoizedState}function pc(t,e,n,i){var r=ai();_t.flags|=t,r.memoizedState=Oa(1|e,n,void 0,i===void 0?null:i)}function _u(t,e,n,i){var r=zn();i=i===void 0?null:i;var s=void 0;if(Ut!==null){var o=Ut.memoizedState;if(s=o.destroy,i!==null&&Yp(i,o.deps)){r.memoizedState=Oa(e,n,s,i);return}}_t.flags|=t,r.memoizedState=Oa(1|e,n,s,i)}function $g(t,e){return pc(8390656,8,t,e)}function Zp(t,e){return _u(2048,8,t,e)}function b_(t,e){return _u(4,2,t,e)}function T_(t,e){return _u(4,4,t,e)}function A_(t,e){if(typeof e=="function")return t=t(),e(t),function(){e(null)};if(e!=null)return t=t(),e.current=t,function(){e.current=null}}function C_(t,e,n){return n=n!=null?n.concat([t]):null,_u(4,4,A_.bind(null,e,t),n)}function Qp(){}function R_(t,e){var n=zn();e=e===void 0?null:e;var i=n.memoizedState;return i!==null&&e!==null&&Yp(e,i[1])?i[0]:(n.memoizedState=[t,e],t)}function P_(t,e){var n=zn();e=e===void 0?null:e;var i=n.memoizedState;return i!==null&&e!==null&&Yp(e,i[1])?i[0]:(t=t(),n.memoizedState=[t,e],t)}function D_(t,e,n){return ds&21?(ni(n,e)||(n=Iy(),_t.lanes|=n,fs|=n,t.baseState=!0),e):(t.baseState&&(t.baseState=!1,un=!0),t.memoizedState=n)}function WM(t,e){var n=at;at=n!==0&&4>n?n:4,t(!0);var i=pd.transition;pd.transition={};try{t(!1),e()}finally{at=n,pd.transition=i}}function L_(){return zn().memoizedState}function jM(t,e,n){var i=Sr(t);if(n={lane:i,action:n,hasEagerState:!1,eagerState:null,next:null},U_(t))k_(e,n);else if(n=p_(t,e,n,i),n!==null){var r=tn();Jn(n,t,i,r),N_(n,e,i)}}function XM(t,e,n){var i=Sr(t),r={lane:i,action:n,hasEagerState:!1,eagerState:null,next:null};if(U_(t))k_(e,r);else{var s=t.alternate;if(t.lanes===0&&(s===null||s.lanes===0)&&(s=e.lastRenderedReducer,s!==null))try{var o=e.lastRenderedState,a=s(o,n);if(r.hasEagerState=!0,r.eagerState=a,ni(a,o)){var l=e.interleaved;l===null?(r.next=r,Gp(e)):(r.next=l.next,l.next=r),e.interleaved=r;return}}catch{}finally{}n=p_(t,e,r,i),n!==null&&(r=tn(),Jn(n,t,i,r),N_(n,e,i))}}function U_(t){var e=t.alternate;return t===_t||e!==null&&e===_t}function k_(t,e){da=Wc=!0;var n=t.pending;n===null?e.next=e:(e.next=n.next,n.next=e),t.pending=e}function N_(t,e,n){if(n&4194240){var i=e.lanes;i&=t.pendingLanes,n|=i,e.lanes=n,Rp(t,n)}}var jc={readContext:On,useCallback:Wt,useContext:Wt,useEffect:Wt,useImperativeHandle:Wt,useInsertionEffect:Wt,useLayoutEffect:Wt,useMemo:Wt,useReducer:Wt,useRef:Wt,useState:Wt,useDebugValue:Wt,useDeferredValue:Wt,useTransition:Wt,useMutableSource:Wt,useSyncExternalStore:Wt,useId:Wt,unstable_isNewReconciler:!1},$M={readContext:On,useCallback:function(t,e){return ai().memoizedState=[t,e===void 0?null:e],t},useContext:On,useEffect:$g,useImperativeHandle:function(t,e,n){return n=n!=null?n.concat([t]):null,pc(4194308,4,A_.bind(null,e,t),n)},useLayoutEffect:function(t,e){return pc(4194308,4,t,e)},useInsertionEffect:function(t,e){return pc(4,2,t,e)},useMemo:function(t,e){var n=ai();return e=e===void 0?null:e,t=t(),n.memoizedState=[t,e],t},useReducer:function(t,e,n){var i=ai();return e=n!==void 0?n(e):e,i.memoizedState=i.baseState=e,t={pending:null,interleaved:null,lanes:0,dispatch:null,lastRenderedReducer:t,lastRenderedState:e},i.queue=t,t=t.dispatch=jM.bind(null,_t,t),[i.memoizedState,t]},useRef:function(t){var e=ai();return t={current:t},e.memoizedState=t},useState:Xg,useDebugValue:Qp,useDeferredValue:function(t){return ai().memoizedState=t},useTransition:function(){var t=Xg(!1),e=t[0];return t=WM.bind(null,t[1]),ai().memoizedState=t,[e,t]},useMutableSource:function(){},useSyncExternalStore:function(t,e,n){var i=_t,r=ai();if(vt){if(n===void 0)throw Error(oe(407));n=n()}else{if(n=e(),zt===null)throw Error(oe(349));ds&30||y_(i,e,n)}r.memoizedState=n;var s={value:n,getSnapshot:e};return r.queue=s,$g(S_.bind(null,i,s,t),[t]),i.flags|=2048,Oa(9,__.bind(null,i,s,n,e),void 0,null),n},useId:function(){var t=ai(),e=zt.identifierPrefix;if(vt){var n=Ri,i=Ci;n=(i&~(1<<32-Qn(i)-1)).toString(32)+n,e=":"+e+"R"+n,n=Ia++,0<n&&(e+="H"+n.toString(32)),e+=":"}else n=GM++,e=":"+e+"r"+n.toString(32)+":";return t.memoizedState=e},unstable_isNewReconciler:!1},YM={readContext:On,useCallback:R_,useContext:On,useEffect:Zp,useImperativeHandle:C_,useInsertionEffect:b_,useLayoutEffect:T_,useMemo:P_,useReducer:md,useRef:M_,useState:function(){return md(Fa)},useDebugValue:Qp,useDeferredValue:function(t){var e=zn();return D_(e,Ut.memoizedState,t)},useTransition:function(){var t=md(Fa)[0],e=zn().memoizedState;return[t,e]},useMutableSource:v_,useSyncExternalStore:x_,useId:L_,unstable_isNewReconciler:!1},KM={readContext:On,useCallback:R_,useContext:On,useEffect:Zp,useImperativeHandle:C_,useInsertionEffect:b_,useLayoutEffect:T_,useMemo:P_,useReducer:gd,useRef:M_,useState:function(){return gd(Fa)},useDebugValue:Qp,useDeferredValue:function(t){var e=zn();return Ut===null?e.memoizedState=t:D_(e,Ut.memoizedState,t)},useTransition:function(){var t=gd(Fa)[0],e=zn().memoizedState;return[t,e]},useMutableSource:v_,useSyncExternalStore:x_,useId:L_,unstable_isNewReconciler:!1};function Xn(t,e){if(t&&t.defaultProps){e=St({},e),t=t.defaultProps;for(var n in t)e[n]===void 0&&(e[n]=t[n]);return e}return e}function jf(t,e,n,i){e=t.memoizedState,n=n(i,e),n=n==null?e:St({},e,n),t.memoizedState=n,t.lanes===0&&(t.updateQueue.baseState=n)}var Su={isMounted:function(t){return(t=t._reactInternals)?vs(t)===t:!1},enqueueSetState:function(t,e,n){t=t._reactInternals;var i=tn(),r=Sr(t),s=ki(i,r);s.payload=e,n!=null&&(s.callback=n),e=yr(t,s,r),e!==null&&(Jn(e,t,r,i),fc(e,t,r))},enqueueReplaceState:function(t,e,n){t=t._reactInternals;var i=tn(),r=Sr(t),s=ki(i,r);s.tag=1,s.payload=e,n!=null&&(s.callback=n),e=yr(t,s,r),e!==null&&(Jn(e,t,r,i),fc(e,t,r))},enqueueForceUpdate:function(t,e){t=t._reactInternals;var n=tn(),i=Sr(t),r=ki(n,i);r.tag=2,e!=null&&(r.callback=e),e=yr(t,r,i),e!==null&&(Jn(e,t,i,n),fc(e,t,i))}};function Yg(t,e,n,i,r,s,o){return t=t.stateNode,typeof t.shouldComponentUpdate=="function"?t.shouldComponentUpdate(i,s,o):e.prototype&&e.prototype.isPureReactComponent?!Pa(n,i)||!Pa(r,s):!0}function I_(t,e,n){var i=!1,r=Cr,s=e.contextType;return typeof s=="object"&&s!==null?s=On(s):(r=fn(e)?cs:qt.current,i=e.contextTypes,s=(i=i!=null)?uo(t,r):Cr),e=new e(n,s),t.memoizedState=e.state!==null&&e.state!==void 0?e.state:null,e.updater=Su,t.stateNode=e,e._reactInternals=t,i&&(t=t.stateNode,t.__reactInternalMemoizedUnmaskedChildContext=r,t.__reactInternalMemoizedMaskedChildContext=s),e}function Kg(t,e,n,i){t=e.state,typeof e.componentWillReceiveProps=="function"&&e.componentWillReceiveProps(n,i),typeof e.UNSAFE_componentWillReceiveProps=="function"&&e.UNSAFE_componentWillReceiveProps(n,i),e.state!==t&&Su.enqueueReplaceState(e,e.state,null)}function Xf(t,e,n,i){var r=t.stateNode;r.props=n,r.state=t.memoizedState,r.refs={},Wp(t);var s=e.contextType;typeof s=="object"&&s!==null?r.context=On(s):(s=fn(e)?cs:qt.current,r.context=uo(t,s)),r.state=t.memoizedState,s=e.getDerivedStateFromProps,typeof s=="function"&&(jf(t,e,s,n),r.state=t.memoizedState),typeof e.getDerivedStateFromProps=="function"||typeof r.getSnapshotBeforeUpdate=="function"||typeof r.UNSAFE_componentWillMount!="function"&&typeof r.componentWillMount!="function"||(e=r.state,typeof r.componentWillMount=="function"&&r.componentWillMount(),typeof r.UNSAFE_componentWillMount=="function"&&r.UNSAFE_componentWillMount(),e!==r.state&&Su.enqueueReplaceState(r,r.state,null),Hc(t,n,r,i),r.state=t.memoizedState),typeof r.componentDidMount=="function"&&(t.flags|=4194308)}function mo(t,e){try{var n="",i=e;do n+=EE(i),i=i.return;while(i);var r=n}catch(s){r=`
Error generating stack: `+s.message+`
`+s.stack}return{value:t,source:e,stack:r,digest:null}}function vd(t,e,n){return{value:t,source:null,stack:n??null,digest:e??null}}function $f(t,e){try{console.error(e.value)}catch(n){setTimeout(function(){throw n})}}var qM=typeof WeakMap=="function"?WeakMap:Map;function F_(t,e,n){n=ki(-1,n),n.tag=3,n.payload={element:null};var i=e.value;return n.callback=function(){$c||($c=!0,ih=i),$f(t,e)},n}function O_(t,e,n){n=ki(-1,n),n.tag=3;var i=t.type.getDerivedStateFromError;if(typeof i=="function"){var r=e.value;n.payload=function(){return i(r)},n.callback=function(){$f(t,e)}}var s=t.stateNode;return s!==null&&typeof s.componentDidCatch=="function"&&(n.callback=function(){$f(t,e),typeof i!="function"&&(_r===null?_r=new Set([this]):_r.add(this));var o=e.stack;this.componentDidCatch(e.value,{componentStack:o!==null?o:""})}),n}function qg(t,e,n){var i=t.pingCache;if(i===null){i=t.pingCache=new qM;var r=new Set;i.set(e,r)}else r=i.get(e),r===void 0&&(r=new Set,i.set(e,r));r.has(n)||(r.add(n),t=ub.bind(null,t,e,n),e.then(t,t))}function Zg(t){do{var e;if((e=t.tag===13)&&(e=t.memoizedState,e=e!==null?e.dehydrated!==null:!0),e)return t;t=t.return}while(t!==null);return null}function Qg(t,e,n,i,r){return t.mode&1?(t.flags|=65536,t.lanes=r,t):(t===e?t.flags|=65536:(t.flags|=128,n.flags|=131072,n.flags&=-52805,n.tag===1&&(n.alternate===null?n.tag=17:(e=ki(-1,1),e.tag=2,yr(n,e,1))),n.lanes|=1),t)}var ZM=ji.ReactCurrentOwner,un=!1;function en(t,e,n,i){e.child=t===null?h_(e,null,n,i):ho(e,t.child,n,i)}function Jg(t,e,n,i,r){n=n.render;var s=e.ref;return io(e,r),i=Kp(t,e,n,i,s,r),n=qp(),t!==null&&!un?(e.updateQueue=t.updateQueue,e.flags&=-2053,t.lanes&=~r,Bi(t,e,r)):(vt&&n&&Fp(e),e.flags|=1,en(t,e,i,r),e.child)}function ev(t,e,n,i,r){if(t===null){var s=n.type;return typeof s=="function"&&!om(s)&&s.defaultProps===void 0&&n.compare===null&&n.defaultProps===void 0?(e.tag=15,e.type=s,z_(t,e,s,i,r)):(t=xc(n.type,null,i,e,e.mode,r),t.ref=e.ref,t.return=e,e.child=t)}if(s=t.child,!(t.lanes&r)){var o=s.memoizedProps;if(n=n.compare,n=n!==null?n:Pa,n(o,i)&&t.ref===e.ref)return Bi(t,e,r)}return e.flags|=1,t=wr(s,i),t.ref=e.ref,t.return=e,e.child=t}function z_(t,e,n,i,r){if(t!==null){var s=t.memoizedProps;if(Pa(s,i)&&t.ref===e.ref)if(un=!1,e.pendingProps=i=s,(t.lanes&r)!==0)t.flags&131072&&(un=!0);else return e.lanes=t.lanes,Bi(t,e,r)}return Yf(t,e,n,i,r)}function B_(t,e,n){var i=e.pendingProps,r=i.children,s=t!==null?t.memoizedState:null;if(i.mode==="hidden")if(!(e.mode&1))e.memoizedState={baseLanes:0,cachePool:null,transitions:null},ft($s,_n),_n|=n;else{if(!(n&1073741824))return t=s!==null?s.baseLanes|n:n,e.lanes=e.childLanes=1073741824,e.memoizedState={baseLanes:t,cachePool:null,transitions:null},e.updateQueue=null,ft($s,_n),_n|=t,null;e.memoizedState={baseLanes:0,cachePool:null,transitions:null},i=s!==null?s.baseLanes:n,ft($s,_n),_n|=i}else s!==null?(i=s.baseLanes|n,e.memoizedState=null):i=n,ft($s,_n),_n|=i;return en(t,e,r,n),e.child}function V_(t,e){var n=e.ref;(t===null&&n!==null||t!==null&&t.ref!==n)&&(e.flags|=512,e.flags|=2097152)}function Yf(t,e,n,i,r){var s=fn(n)?cs:qt.current;return s=uo(e,s),io(e,r),n=Kp(t,e,n,i,s,r),i=qp(),t!==null&&!un?(e.updateQueue=t.updateQueue,e.flags&=-2053,t.lanes&=~r,Bi(t,e,r)):(vt&&i&&Fp(e),e.flags|=1,en(t,e,n,r),e.child)}function tv(t,e,n,i,r){if(fn(n)){var s=!0;Fc(e)}else s=!1;if(io(e,r),e.stateNode===null)mc(t,e),I_(e,n,i),Xf(e,n,i,r),i=!0;else if(t===null){var o=e.stateNode,a=e.memoizedProps;o.props=a;var l=o.context,c=n.contextType;typeof c=="object"&&c!==null?c=On(c):(c=fn(n)?cs:qt.current,c=uo(e,c));var u=n.getDerivedStateFromProps,d=typeof u=="function"||typeof o.getSnapshotBeforeUpdate=="function";d||typeof o.UNSAFE_componentWillReceiveProps!="function"&&typeof o.componentWillReceiveProps!="function"||(a!==i||l!==c)&&Kg(e,o,i,c),sr=!1;var f=e.memoizedState;o.state=f,Hc(e,i,o,r),l=e.memoizedState,a!==i||f!==l||dn.current||sr?(typeof u=="function"&&(jf(e,n,u,i),l=e.memoizedState),(a=sr||Yg(e,n,a,i,f,l,c))?(d||typeof o.UNSAFE_componentWillMount!="function"&&typeof o.componentWillMount!="function"||(typeof o.componentWillMount=="function"&&o.componentWillMount(),typeof o.UNSAFE_componentWillMount=="function"&&o.UNSAFE_componentWillMount()),typeof o.componentDidMount=="function"&&(e.flags|=4194308)):(typeof o.componentDidMount=="function"&&(e.flags|=4194308),e.memoizedProps=i,e.memoizedState=l),o.props=i,o.state=l,o.context=c,i=a):(typeof o.componentDidMount=="function"&&(e.flags|=4194308),i=!1)}else{o=e.stateNode,m_(t,e),a=e.memoizedProps,c=e.type===e.elementType?a:Xn(e.type,a),o.props=c,d=e.pendingProps,f=o.context,l=n.contextType,typeof l=="object"&&l!==null?l=On(l):(l=fn(n)?cs:qt.current,l=uo(e,l));var p=n.getDerivedStateFromProps;(u=typeof p=="function"||typeof o.getSnapshotBeforeUpdate=="function")||typeof o.UNSAFE_componentWillReceiveProps!="function"&&typeof o.componentWillReceiveProps!="function"||(a!==d||f!==l)&&Kg(e,o,i,l),sr=!1,f=e.memoizedState,o.state=f,Hc(e,i,o,r);var g=e.memoizedState;a!==d||f!==g||dn.current||sr?(typeof p=="function"&&(jf(e,n,p,i),g=e.memoizedState),(c=sr||Yg(e,n,c,i,f,g,l)||!1)?(u||typeof o.UNSAFE_componentWillUpdate!="function"&&typeof o.componentWillUpdate!="function"||(typeof o.componentWillUpdate=="function"&&o.componentWillUpdate(i,g,l),typeof o.UNSAFE_componentWillUpdate=="function"&&o.UNSAFE_componentWillUpdate(i,g,l)),typeof o.componentDidUpdate=="function"&&(e.flags|=4),typeof o.getSnapshotBeforeUpdate=="function"&&(e.flags|=1024)):(typeof o.componentDidUpdate!="function"||a===t.memoizedProps&&f===t.memoizedState||(e.flags|=4),typeof o.getSnapshotBeforeUpdate!="function"||a===t.memoizedProps&&f===t.memoizedState||(e.flags|=1024),e.memoizedProps=i,e.memoizedState=g),o.props=i,o.state=g,o.context=l,i=c):(typeof o.componentDidUpdate!="function"||a===t.memoizedProps&&f===t.memoizedState||(e.flags|=4),typeof o.getSnapshotBeforeUpdate!="function"||a===t.memoizedProps&&f===t.memoizedState||(e.flags|=1024),i=!1)}return Kf(t,e,n,i,s,r)}function Kf(t,e,n,i,r,s){V_(t,e);var o=(e.flags&128)!==0;if(!i&&!o)return r&&Bg(e,n,!1),Bi(t,e,s);i=e.stateNode,ZM.current=e;var a=o&&typeof n.getDerivedStateFromError!="function"?null:i.render();return e.flags|=1,t!==null&&o?(e.child=ho(e,t.child,null,s),e.child=ho(e,null,a,s)):en(t,e,a,s),e.memoizedState=i.state,r&&Bg(e,n,!0),e.child}function H_(t){var e=t.stateNode;e.pendingContext?zg(t,e.pendingContext,e.pendingContext!==e.context):e.context&&zg(t,e.context,!1),jp(t,e.containerInfo)}function nv(t,e,n,i,r){return fo(),zp(r),e.flags|=256,en(t,e,n,i),e.child}var qf={dehydrated:null,treeContext:null,retryLane:0};function Zf(t){return{baseLanes:t,cachePool:null,transitions:null}}function G_(t,e,n){var i=e.pendingProps,r=yt.current,s=!1,o=(e.flags&128)!==0,a;if((a=o)||(a=t!==null&&t.memoizedState===null?!1:(r&2)!==0),a?(s=!0,e.flags&=-129):(t===null||t.memoizedState!==null)&&(r|=1),ft(yt,r&1),t===null)return Gf(e),t=e.memoizedState,t!==null&&(t=t.dehydrated,t!==null)?(e.mode&1?t.data==="$!"?e.lanes=8:e.lanes=1073741824:e.lanes=1,null):(o=i.children,t=i.fallback,s?(i=e.mode,s=e.child,o={mode:"hidden",children:o},!(i&1)&&s!==null?(s.childLanes=0,s.pendingProps=o):s=Mu(o,i,0,null),t=os(t,i,n,null),s.return=e,t.return=e,s.sibling=t,e.child=s,e.child.memoizedState=Zf(n),e.memoizedState=qf,t):Jp(e,o));if(r=t.memoizedState,r!==null&&(a=r.dehydrated,a!==null))return QM(t,e,o,i,a,r,n);if(s){s=i.fallback,o=e.mode,r=t.child,a=r.sibling;var l={mode:"hidden",children:i.children};return!(o&1)&&e.child!==r?(i=e.child,i.childLanes=0,i.pendingProps=l,e.deletions=null):(i=wr(r,l),i.subtreeFlags=r.subtreeFlags&14680064),a!==null?s=wr(a,s):(s=os(s,o,n,null),s.flags|=2),s.return=e,i.return=e,i.sibling=s,e.child=i,i=s,s=e.child,o=t.child.memoizedState,o=o===null?Zf(n):{baseLanes:o.baseLanes|n,cachePool:null,transitions:o.transitions},s.memoizedState=o,s.childLanes=t.childLanes&~n,e.memoizedState=qf,i}return s=t.child,t=s.sibling,i=wr(s,{mode:"visible",children:i.children}),!(e.mode&1)&&(i.lanes=n),i.return=e,i.sibling=null,t!==null&&(n=e.deletions,n===null?(e.deletions=[t],e.flags|=16):n.push(t)),e.child=i,e.memoizedState=null,i}function Jp(t,e){return e=Mu({mode:"visible",children:e},t.mode,0,null),e.return=t,t.child=e}function wl(t,e,n,i){return i!==null&&zp(i),ho(e,t.child,null,n),t=Jp(e,e.pendingProps.children),t.flags|=2,e.memoizedState=null,t}function QM(t,e,n,i,r,s,o){if(n)return e.flags&256?(e.flags&=-257,i=vd(Error(oe(422))),wl(t,e,o,i)):e.memoizedState!==null?(e.child=t.child,e.flags|=128,null):(s=i.fallback,r=e.mode,i=Mu({mode:"visible",children:i.children},r,0,null),s=os(s,r,o,null),s.flags|=2,i.return=e,s.return=e,i.sibling=s,e.child=i,e.mode&1&&ho(e,t.child,null,o),e.child.memoizedState=Zf(o),e.memoizedState=qf,s);if(!(e.mode&1))return wl(t,e,o,null);if(r.data==="$!"){if(i=r.nextSibling&&r.nextSibling.dataset,i)var a=i.dgst;return i=a,s=Error(oe(419)),i=vd(s,i,void 0),wl(t,e,o,i)}if(a=(o&t.childLanes)!==0,un||a){if(i=zt,i!==null){switch(o&-o){case 4:r=2;break;case 16:r=8;break;case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:r=32;break;case 536870912:r=268435456;break;default:r=0}r=r&(i.suspendedLanes|o)?0:r,r!==0&&r!==s.retryLane&&(s.retryLane=r,zi(t,r),Jn(i,t,r,-1))}return sm(),i=vd(Error(oe(421))),wl(t,e,o,i)}return r.data==="$?"?(e.flags|=128,e.child=t.child,e=db.bind(null,t),r._reactRetry=e,null):(t=s.treeContext,Sn=xr(r.nextSibling),wn=e,vt=!0,Yn=null,t!==null&&(Ln[Un++]=Ci,Ln[Un++]=Ri,Ln[Un++]=us,Ci=t.id,Ri=t.overflow,us=e),e=Jp(e,i.children),e.flags|=4096,e)}function iv(t,e,n){t.lanes|=e;var i=t.alternate;i!==null&&(i.lanes|=e),Wf(t.return,e,n)}function xd(t,e,n,i,r){var s=t.memoizedState;s===null?t.memoizedState={isBackwards:e,rendering:null,renderingStartTime:0,last:i,tail:n,tailMode:r}:(s.isBackwards=e,s.rendering=null,s.renderingStartTime=0,s.last=i,s.tail=n,s.tailMode=r)}function W_(t,e,n){var i=e.pendingProps,r=i.revealOrder,s=i.tail;if(en(t,e,i.children,n),i=yt.current,i&2)i=i&1|2,e.flags|=128;else{if(t!==null&&t.flags&128)e:for(t=e.child;t!==null;){if(t.tag===13)t.memoizedState!==null&&iv(t,n,e);else if(t.tag===19)iv(t,n,e);else if(t.child!==null){t.child.return=t,t=t.child;continue}if(t===e)break e;for(;t.sibling===null;){if(t.return===null||t.return===e)break e;t=t.return}t.sibling.return=t.return,t=t.sibling}i&=1}if(ft(yt,i),!(e.mode&1))e.memoizedState=null;else switch(r){case"forwards":for(n=e.child,r=null;n!==null;)t=n.alternate,t!==null&&Gc(t)===null&&(r=n),n=n.sibling;n=r,n===null?(r=e.child,e.child=null):(r=n.sibling,n.sibling=null),xd(e,!1,r,n,s);break;case"backwards":for(n=null,r=e.child,e.child=null;r!==null;){if(t=r.alternate,t!==null&&Gc(t)===null){e.child=r;break}t=r.sibling,r.sibling=n,n=r,r=t}xd(e,!0,n,null,s);break;case"together":xd(e,!1,null,null,void 0);break;default:e.memoizedState=null}return e.child}function mc(t,e){!(e.mode&1)&&t!==null&&(t.alternate=null,e.alternate=null,e.flags|=2)}function Bi(t,e,n){if(t!==null&&(e.dependencies=t.dependencies),fs|=e.lanes,!(n&e.childLanes))return null;if(t!==null&&e.child!==t.child)throw Error(oe(153));if(e.child!==null){for(t=e.child,n=wr(t,t.pendingProps),e.child=n,n.return=e;t.sibling!==null;)t=t.sibling,n=n.sibling=wr(t,t.pendingProps),n.return=e;n.sibling=null}return e.child}function JM(t,e,n){switch(e.tag){case 3:H_(e),fo();break;case 5:g_(e);break;case 1:fn(e.type)&&Fc(e);break;case 4:jp(e,e.stateNode.containerInfo);break;case 10:var i=e.type._context,r=e.memoizedProps.value;ft(Bc,i._currentValue),i._currentValue=r;break;case 13:if(i=e.memoizedState,i!==null)return i.dehydrated!==null?(ft(yt,yt.current&1),e.flags|=128,null):n&e.child.childLanes?G_(t,e,n):(ft(yt,yt.current&1),t=Bi(t,e,n),t!==null?t.sibling:null);ft(yt,yt.current&1);break;case 19:if(i=(n&e.childLanes)!==0,t.flags&128){if(i)return W_(t,e,n);e.flags|=128}if(r=e.memoizedState,r!==null&&(r.rendering=null,r.tail=null,r.lastEffect=null),ft(yt,yt.current),i)break;return null;case 22:case 23:return e.lanes=0,B_(t,e,n)}return Bi(t,e,n)}var j_,Qf,X_,$_;j_=function(t,e){for(var n=e.child;n!==null;){if(n.tag===5||n.tag===6)t.appendChild(n.stateNode);else if(n.tag!==4&&n.child!==null){n.child.return=n,n=n.child;continue}if(n===e)break;for(;n.sibling===null;){if(n.return===null||n.return===e)return;n=n.return}n.sibling.return=n.return,n=n.sibling}};Qf=function(){};X_=function(t,e,n,i){var r=t.memoizedProps;if(r!==i){t=e.stateNode,ts(di.current);var s=null;switch(n){case"input":r=_f(t,r),i=_f(t,i),s=[];break;case"select":r=St({},r,{value:void 0}),i=St({},i,{value:void 0}),s=[];break;case"textarea":r=Ef(t,r),i=Ef(t,i),s=[];break;default:typeof r.onClick!="function"&&typeof i.onClick=="function"&&(t.onclick=Nc)}bf(n,i);var o;n=null;for(c in r)if(!i.hasOwnProperty(c)&&r.hasOwnProperty(c)&&r[c]!=null)if(c==="style"){var a=r[c];for(o in a)a.hasOwnProperty(o)&&(n||(n={}),n[o]="")}else c!=="dangerouslySetInnerHTML"&&c!=="children"&&c!=="suppressContentEditableWarning"&&c!=="suppressHydrationWarning"&&c!=="autoFocus"&&(Ea.hasOwnProperty(c)?s||(s=[]):(s=s||[]).push(c,null));for(c in i){var l=i[c];if(a=r!=null?r[c]:void 0,i.hasOwnProperty(c)&&l!==a&&(l!=null||a!=null))if(c==="style")if(a){for(o in a)!a.hasOwnProperty(o)||l&&l.hasOwnProperty(o)||(n||(n={}),n[o]="");for(o in l)l.hasOwnProperty(o)&&a[o]!==l[o]&&(n||(n={}),n[o]=l[o])}else n||(s||(s=[]),s.push(c,n)),n=l;else c==="dangerouslySetInnerHTML"?(l=l?l.__html:void 0,a=a?a.__html:void 0,l!=null&&a!==l&&(s=s||[]).push(c,l)):c==="children"?typeof l!="string"&&typeof l!="number"||(s=s||[]).push(c,""+l):c!=="suppressContentEditableWarning"&&c!=="suppressHydrationWarning"&&(Ea.hasOwnProperty(c)?(l!=null&&c==="onScroll"&&mt("scroll",t),s||a===l||(s=[])):(s=s||[]).push(c,l))}n&&(s=s||[]).push("style",n);var c=s;(e.updateQueue=c)&&(e.flags|=4)}};$_=function(t,e,n,i){n!==i&&(e.flags|=4)};function Vo(t,e){if(!vt)switch(t.tailMode){case"hidden":e=t.tail;for(var n=null;e!==null;)e.alternate!==null&&(n=e),e=e.sibling;n===null?t.tail=null:n.sibling=null;break;case"collapsed":n=t.tail;for(var i=null;n!==null;)n.alternate!==null&&(i=n),n=n.sibling;i===null?e||t.tail===null?t.tail=null:t.tail.sibling=null:i.sibling=null}}function jt(t){var e=t.alternate!==null&&t.alternate.child===t.child,n=0,i=0;if(e)for(var r=t.child;r!==null;)n|=r.lanes|r.childLanes,i|=r.subtreeFlags&14680064,i|=r.flags&14680064,r.return=t,r=r.sibling;else for(r=t.child;r!==null;)n|=r.lanes|r.childLanes,i|=r.subtreeFlags,i|=r.flags,r.return=t,r=r.sibling;return t.subtreeFlags|=i,t.childLanes=n,e}function eb(t,e,n){var i=e.pendingProps;switch(Op(e),e.tag){case 2:case 16:case 15:case 0:case 11:case 7:case 8:case 12:case 9:case 14:return jt(e),null;case 1:return fn(e.type)&&Ic(),jt(e),null;case 3:return i=e.stateNode,po(),gt(dn),gt(qt),$p(),i.pendingContext&&(i.context=i.pendingContext,i.pendingContext=null),(t===null||t.child===null)&&(_l(e)?e.flags|=4:t===null||t.memoizedState.isDehydrated&&!(e.flags&256)||(e.flags|=1024,Yn!==null&&(oh(Yn),Yn=null))),Qf(t,e),jt(e),null;case 5:Xp(e);var r=ts(Na.current);if(n=e.type,t!==null&&e.stateNode!=null)X_(t,e,n,i,r),t.ref!==e.ref&&(e.flags|=512,e.flags|=2097152);else{if(!i){if(e.stateNode===null)throw Error(oe(166));return jt(e),null}if(t=ts(di.current),_l(e)){i=e.stateNode,n=e.type;var s=e.memoizedProps;switch(i[ci]=e,i[Ua]=s,t=(e.mode&1)!==0,n){case"dialog":mt("cancel",i),mt("close",i);break;case"iframe":case"object":case"embed":mt("load",i);break;case"video":case"audio":for(r=0;r<na.length;r++)mt(na[r],i);break;case"source":mt("error",i);break;case"img":case"image":case"link":mt("error",i),mt("load",i);break;case"details":mt("toggle",i);break;case"input":fg(i,s),mt("invalid",i);break;case"select":i._wrapperState={wasMultiple:!!s.multiple},mt("invalid",i);break;case"textarea":pg(i,s),mt("invalid",i)}bf(n,s),r=null;for(var o in s)if(s.hasOwnProperty(o)){var a=s[o];o==="children"?typeof a=="string"?i.textContent!==a&&(s.suppressHydrationWarning!==!0&&yl(i.textContent,a,t),r=["children",a]):typeof a=="number"&&i.textContent!==""+a&&(s.suppressHydrationWarning!==!0&&yl(i.textContent,a,t),r=["children",""+a]):Ea.hasOwnProperty(o)&&a!=null&&o==="onScroll"&&mt("scroll",i)}switch(n){case"input":dl(i),hg(i,s,!0);break;case"textarea":dl(i),mg(i);break;case"select":case"option":break;default:typeof s.onClick=="function"&&(i.onclick=Nc)}i=r,e.updateQueue=i,i!==null&&(e.flags|=4)}else{o=r.nodeType===9?r:r.ownerDocument,t==="http://www.w3.org/1999/xhtml"&&(t=Sy(n)),t==="http://www.w3.org/1999/xhtml"?n==="script"?(t=o.createElement("div"),t.innerHTML="<script><\/script>",t=t.removeChild(t.firstChild)):typeof i.is=="string"?t=o.createElement(n,{is:i.is}):(t=o.createElement(n),n==="select"&&(o=t,i.multiple?o.multiple=!0:i.size&&(o.size=i.size))):t=o.createElementNS(t,n),t[ci]=e,t[Ua]=i,j_(t,e,!1,!1),e.stateNode=t;e:{switch(o=Tf(n,i),n){case"dialog":mt("cancel",t),mt("close",t),r=i;break;case"iframe":case"object":case"embed":mt("load",t),r=i;break;case"video":case"audio":for(r=0;r<na.length;r++)mt(na[r],t);r=i;break;case"source":mt("error",t),r=i;break;case"img":case"image":case"link":mt("error",t),mt("load",t),r=i;break;case"details":mt("toggle",t),r=i;break;case"input":fg(t,i),r=_f(t,i),mt("invalid",t);break;case"option":r=i;break;case"select":t._wrapperState={wasMultiple:!!i.multiple},r=St({},i,{value:void 0}),mt("invalid",t);break;case"textarea":pg(t,i),r=Ef(t,i),mt("invalid",t);break;default:r=i}bf(n,r),a=r;for(s in a)if(a.hasOwnProperty(s)){var l=a[s];s==="style"?My(t,l):s==="dangerouslySetInnerHTML"?(l=l?l.__html:void 0,l!=null&&wy(t,l)):s==="children"?typeof l=="string"?(n!=="textarea"||l!=="")&&Ma(t,l):typeof l=="number"&&Ma(t,""+l):s!=="suppressContentEditableWarning"&&s!=="suppressHydrationWarning"&&s!=="autoFocus"&&(Ea.hasOwnProperty(s)?l!=null&&s==="onScroll"&&mt("scroll",t):l!=null&&Ep(t,s,l,o))}switch(n){case"input":dl(t),hg(t,i,!1);break;case"textarea":dl(t),mg(t);break;case"option":i.value!=null&&t.setAttribute("value",""+Ar(i.value));break;case"select":t.multiple=!!i.multiple,s=i.value,s!=null?Js(t,!!i.multiple,s,!1):i.defaultValue!=null&&Js(t,!!i.multiple,i.defaultValue,!0);break;default:typeof r.onClick=="function"&&(t.onclick=Nc)}switch(n){case"button":case"input":case"select":case"textarea":i=!!i.autoFocus;break e;case"img":i=!0;break e;default:i=!1}}i&&(e.flags|=4)}e.ref!==null&&(e.flags|=512,e.flags|=2097152)}return jt(e),null;case 6:if(t&&e.stateNode!=null)$_(t,e,t.memoizedProps,i);else{if(typeof i!="string"&&e.stateNode===null)throw Error(oe(166));if(n=ts(Na.current),ts(di.current),_l(e)){if(i=e.stateNode,n=e.memoizedProps,i[ci]=e,(s=i.nodeValue!==n)&&(t=wn,t!==null))switch(t.tag){case 3:yl(i.nodeValue,n,(t.mode&1)!==0);break;case 5:t.memoizedProps.suppressHydrationWarning!==!0&&yl(i.nodeValue,n,(t.mode&1)!==0)}s&&(e.flags|=4)}else i=(n.nodeType===9?n:n.ownerDocument).createTextNode(i),i[ci]=e,e.stateNode=i}return jt(e),null;case 13:if(gt(yt),i=e.memoizedState,t===null||t.memoizedState!==null&&t.memoizedState.dehydrated!==null){if(vt&&Sn!==null&&e.mode&1&&!(e.flags&128))d_(),fo(),e.flags|=98560,s=!1;else if(s=_l(e),i!==null&&i.dehydrated!==null){if(t===null){if(!s)throw Error(oe(318));if(s=e.memoizedState,s=s!==null?s.dehydrated:null,!s)throw Error(oe(317));s[ci]=e}else fo(),!(e.flags&128)&&(e.memoizedState=null),e.flags|=4;jt(e),s=!1}else Yn!==null&&(oh(Yn),Yn=null),s=!0;if(!s)return e.flags&65536?e:null}return e.flags&128?(e.lanes=n,e):(i=i!==null,i!==(t!==null&&t.memoizedState!==null)&&i&&(e.child.flags|=8192,e.mode&1&&(t===null||yt.current&1?kt===0&&(kt=3):sm())),e.updateQueue!==null&&(e.flags|=4),jt(e),null);case 4:return po(),Qf(t,e),t===null&&Da(e.stateNode.containerInfo),jt(e),null;case 10:return Hp(e.type._context),jt(e),null;case 17:return fn(e.type)&&Ic(),jt(e),null;case 19:if(gt(yt),s=e.memoizedState,s===null)return jt(e),null;if(i=(e.flags&128)!==0,o=s.rendering,o===null)if(i)Vo(s,!1);else{if(kt!==0||t!==null&&t.flags&128)for(t=e.child;t!==null;){if(o=Gc(t),o!==null){for(e.flags|=128,Vo(s,!1),i=o.updateQueue,i!==null&&(e.updateQueue=i,e.flags|=4),e.subtreeFlags=0,i=n,n=e.child;n!==null;)s=n,t=i,s.flags&=14680066,o=s.alternate,o===null?(s.childLanes=0,s.lanes=t,s.child=null,s.subtreeFlags=0,s.memoizedProps=null,s.memoizedState=null,s.updateQueue=null,s.dependencies=null,s.stateNode=null):(s.childLanes=o.childLanes,s.lanes=o.lanes,s.child=o.child,s.subtreeFlags=0,s.deletions=null,s.memoizedProps=o.memoizedProps,s.memoizedState=o.memoizedState,s.updateQueue=o.updateQueue,s.type=o.type,t=o.dependencies,s.dependencies=t===null?null:{lanes:t.lanes,firstContext:t.firstContext}),n=n.sibling;return ft(yt,yt.current&1|2),e.child}t=t.sibling}s.tail!==null&&bt()>go&&(e.flags|=128,i=!0,Vo(s,!1),e.lanes=4194304)}else{if(!i)if(t=Gc(o),t!==null){if(e.flags|=128,i=!0,n=t.updateQueue,n!==null&&(e.updateQueue=n,e.flags|=4),Vo(s,!0),s.tail===null&&s.tailMode==="hidden"&&!o.alternate&&!vt)return jt(e),null}else 2*bt()-s.renderingStartTime>go&&n!==1073741824&&(e.flags|=128,i=!0,Vo(s,!1),e.lanes=4194304);s.isBackwards?(o.sibling=e.child,e.child=o):(n=s.last,n!==null?n.sibling=o:e.child=o,s.last=o)}return s.tail!==null?(e=s.tail,s.rendering=e,s.tail=e.sibling,s.renderingStartTime=bt(),e.sibling=null,n=yt.current,ft(yt,i?n&1|2:n&1),e):(jt(e),null);case 22:case 23:return rm(),i=e.memoizedState!==null,t!==null&&t.memoizedState!==null!==i&&(e.flags|=8192),i&&e.mode&1?_n&1073741824&&(jt(e),e.subtreeFlags&6&&(e.flags|=8192)):jt(e),null;case 24:return null;case 25:return null}throw Error(oe(156,e.tag))}function tb(t,e){switch(Op(e),e.tag){case 1:return fn(e.type)&&Ic(),t=e.flags,t&65536?(e.flags=t&-65537|128,e):null;case 3:return po(),gt(dn),gt(qt),$p(),t=e.flags,t&65536&&!(t&128)?(e.flags=t&-65537|128,e):null;case 5:return Xp(e),null;case 13:if(gt(yt),t=e.memoizedState,t!==null&&t.dehydrated!==null){if(e.alternate===null)throw Error(oe(340));fo()}return t=e.flags,t&65536?(e.flags=t&-65537|128,e):null;case 19:return gt(yt),null;case 4:return po(),null;case 10:return Hp(e.type._context),null;case 22:case 23:return rm(),null;case 24:return null;default:return null}}var El=!1,Kt=!1,nb=typeof WeakSet=="function"?WeakSet:Set,Se=null;function Xs(t,e){var n=t.ref;if(n!==null)if(typeof n=="function")try{n(null)}catch(i){Et(t,e,i)}else n.current=null}function Jf(t,e,n){try{n()}catch(i){Et(t,e,i)}}var rv=!1;function ib(t,e){if(If=Lc,t=Qy(),Ip(t)){if("selectionStart"in t)var n={start:t.selectionStart,end:t.selectionEnd};else e:{n=(n=t.ownerDocument)&&n.defaultView||window;var i=n.getSelection&&n.getSelection();if(i&&i.rangeCount!==0){n=i.anchorNode;var r=i.anchorOffset,s=i.focusNode;i=i.focusOffset;try{n.nodeType,s.nodeType}catch{n=null;break e}var o=0,a=-1,l=-1,c=0,u=0,d=t,f=null;t:for(;;){for(var p;d!==n||r!==0&&d.nodeType!==3||(a=o+r),d!==s||i!==0&&d.nodeType!==3||(l=o+i),d.nodeType===3&&(o+=d.nodeValue.length),(p=d.firstChild)!==null;)f=d,d=p;for(;;){if(d===t)break t;if(f===n&&++c===r&&(a=o),f===s&&++u===i&&(l=o),(p=d.nextSibling)!==null)break;d=f,f=d.parentNode}d=p}n=a===-1||l===-1?null:{start:a,end:l}}else n=null}n=n||{start:0,end:0}}else n=null;for(Ff={focusedElem:t,selectionRange:n},Lc=!1,Se=e;Se!==null;)if(e=Se,t=e.child,(e.subtreeFlags&1028)!==0&&t!==null)t.return=e,Se=t;else for(;Se!==null;){e=Se;try{var g=e.alternate;if(e.flags&1024)switch(e.tag){case 0:case 11:case 15:break;case 1:if(g!==null){var y=g.memoizedProps,m=g.memoizedState,h=e.stateNode,x=h.getSnapshotBeforeUpdate(e.elementType===e.type?y:Xn(e.type,y),m);h.__reactInternalSnapshotBeforeUpdate=x}break;case 3:var v=e.stateNode.containerInfo;v.nodeType===1?v.textContent="":v.nodeType===9&&v.documentElement&&v.removeChild(v.documentElement);break;case 5:case 6:case 4:case 17:break;default:throw Error(oe(163))}}catch(_){Et(e,e.return,_)}if(t=e.sibling,t!==null){t.return=e.return,Se=t;break}Se=e.return}return g=rv,rv=!1,g}function fa(t,e,n){var i=e.updateQueue;if(i=i!==null?i.lastEffect:null,i!==null){var r=i=i.next;do{if((r.tag&t)===t){var s=r.destroy;r.destroy=void 0,s!==void 0&&Jf(e,n,s)}r=r.next}while(r!==i)}}function wu(t,e){if(e=e.updateQueue,e=e!==null?e.lastEffect:null,e!==null){var n=e=e.next;do{if((n.tag&t)===t){var i=n.create;n.destroy=i()}n=n.next}while(n!==e)}}function eh(t){var e=t.ref;if(e!==null){var n=t.stateNode;switch(t.tag){case 5:t=n;break;default:t=n}typeof e=="function"?e(t):e.current=t}}function Y_(t){var e=t.alternate;e!==null&&(t.alternate=null,Y_(e)),t.child=null,t.deletions=null,t.sibling=null,t.tag===5&&(e=t.stateNode,e!==null&&(delete e[ci],delete e[Ua],delete e[Bf],delete e[zM],delete e[BM])),t.stateNode=null,t.return=null,t.dependencies=null,t.memoizedProps=null,t.memoizedState=null,t.pendingProps=null,t.stateNode=null,t.updateQueue=null}function K_(t){return t.tag===5||t.tag===3||t.tag===4}function sv(t){e:for(;;){for(;t.sibling===null;){if(t.return===null||K_(t.return))return null;t=t.return}for(t.sibling.return=t.return,t=t.sibling;t.tag!==5&&t.tag!==6&&t.tag!==18;){if(t.flags&2||t.child===null||t.tag===4)continue e;t.child.return=t,t=t.child}if(!(t.flags&2))return t.stateNode}}function th(t,e,n){var i=t.tag;if(i===5||i===6)t=t.stateNode,e?n.nodeType===8?n.parentNode.insertBefore(t,e):n.insertBefore(t,e):(n.nodeType===8?(e=n.parentNode,e.insertBefore(t,n)):(e=n,e.appendChild(t)),n=n._reactRootContainer,n!=null||e.onclick!==null||(e.onclick=Nc));else if(i!==4&&(t=t.child,t!==null))for(th(t,e,n),t=t.sibling;t!==null;)th(t,e,n),t=t.sibling}function nh(t,e,n){var i=t.tag;if(i===5||i===6)t=t.stateNode,e?n.insertBefore(t,e):n.appendChild(t);else if(i!==4&&(t=t.child,t!==null))for(nh(t,e,n),t=t.sibling;t!==null;)nh(t,e,n),t=t.sibling}var Bt=null,$n=!1;function Ki(t,e,n){for(n=n.child;n!==null;)q_(t,e,n),n=n.sibling}function q_(t,e,n){if(ui&&typeof ui.onCommitFiberUnmount=="function")try{ui.onCommitFiberUnmount(pu,n)}catch{}switch(n.tag){case 5:Kt||Xs(n,e);case 6:var i=Bt,r=$n;Bt=null,Ki(t,e,n),Bt=i,$n=r,Bt!==null&&($n?(t=Bt,n=n.stateNode,t.nodeType===8?t.parentNode.removeChild(n):t.removeChild(n)):Bt.removeChild(n.stateNode));break;case 18:Bt!==null&&($n?(t=Bt,n=n.stateNode,t.nodeType===8?dd(t.parentNode,n):t.nodeType===1&&dd(t,n),Ca(t)):dd(Bt,n.stateNode));break;case 4:i=Bt,r=$n,Bt=n.stateNode.containerInfo,$n=!0,Ki(t,e,n),Bt=i,$n=r;break;case 0:case 11:case 14:case 15:if(!Kt&&(i=n.updateQueue,i!==null&&(i=i.lastEffect,i!==null))){r=i=i.next;do{var s=r,o=s.destroy;s=s.tag,o!==void 0&&(s&2||s&4)&&Jf(n,e,o),r=r.next}while(r!==i)}Ki(t,e,n);break;case 1:if(!Kt&&(Xs(n,e),i=n.stateNode,typeof i.componentWillUnmount=="function"))try{i.props=n.memoizedProps,i.state=n.memoizedState,i.componentWillUnmount()}catch(a){Et(n,e,a)}Ki(t,e,n);break;case 21:Ki(t,e,n);break;case 22:n.mode&1?(Kt=(i=Kt)||n.memoizedState!==null,Ki(t,e,n),Kt=i):Ki(t,e,n);break;default:Ki(t,e,n)}}function ov(t){var e=t.updateQueue;if(e!==null){t.updateQueue=null;var n=t.stateNode;n===null&&(n=t.stateNode=new nb),e.forEach(function(i){var r=fb.bind(null,t,i);n.has(i)||(n.add(i),i.then(r,r))})}}function Hn(t,e){var n=e.deletions;if(n!==null)for(var i=0;i<n.length;i++){var r=n[i];try{var s=t,o=e,a=o;e:for(;a!==null;){switch(a.tag){case 5:Bt=a.stateNode,$n=!1;break e;case 3:Bt=a.stateNode.containerInfo,$n=!0;break e;case 4:Bt=a.stateNode.containerInfo,$n=!0;break e}a=a.return}if(Bt===null)throw Error(oe(160));q_(s,o,r),Bt=null,$n=!1;var l=r.alternate;l!==null&&(l.return=null),r.return=null}catch(c){Et(r,e,c)}}if(e.subtreeFlags&12854)for(e=e.child;e!==null;)Z_(e,t),e=e.sibling}function Z_(t,e){var n=t.alternate,i=t.flags;switch(t.tag){case 0:case 11:case 14:case 15:if(Hn(e,t),oi(t),i&4){try{fa(3,t,t.return),wu(3,t)}catch(y){Et(t,t.return,y)}try{fa(5,t,t.return)}catch(y){Et(t,t.return,y)}}break;case 1:Hn(e,t),oi(t),i&512&&n!==null&&Xs(n,n.return);break;case 5:if(Hn(e,t),oi(t),i&512&&n!==null&&Xs(n,n.return),t.flags&32){var r=t.stateNode;try{Ma(r,"")}catch(y){Et(t,t.return,y)}}if(i&4&&(r=t.stateNode,r!=null)){var s=t.memoizedProps,o=n!==null?n.memoizedProps:s,a=t.type,l=t.updateQueue;if(t.updateQueue=null,l!==null)try{a==="input"&&s.type==="radio"&&s.name!=null&&yy(r,s),Tf(a,o);var c=Tf(a,s);for(o=0;o<l.length;o+=2){var u=l[o],d=l[o+1];u==="style"?My(r,d):u==="dangerouslySetInnerHTML"?wy(r,d):u==="children"?Ma(r,d):Ep(r,u,d,c)}switch(a){case"input":Sf(r,s);break;case"textarea":_y(r,s);break;case"select":var f=r._wrapperState.wasMultiple;r._wrapperState.wasMultiple=!!s.multiple;var p=s.value;p!=null?Js(r,!!s.multiple,p,!1):f!==!!s.multiple&&(s.defaultValue!=null?Js(r,!!s.multiple,s.defaultValue,!0):Js(r,!!s.multiple,s.multiple?[]:"",!1))}r[Ua]=s}catch(y){Et(t,t.return,y)}}break;case 6:if(Hn(e,t),oi(t),i&4){if(t.stateNode===null)throw Error(oe(162));r=t.stateNode,s=t.memoizedProps;try{r.nodeValue=s}catch(y){Et(t,t.return,y)}}break;case 3:if(Hn(e,t),oi(t),i&4&&n!==null&&n.memoizedState.isDehydrated)try{Ca(e.containerInfo)}catch(y){Et(t,t.return,y)}break;case 4:Hn(e,t),oi(t);break;case 13:Hn(e,t),oi(t),r=t.child,r.flags&8192&&(s=r.memoizedState!==null,r.stateNode.isHidden=s,!s||r.alternate!==null&&r.alternate.memoizedState!==null||(nm=bt())),i&4&&ov(t);break;case 22:if(u=n!==null&&n.memoizedState!==null,t.mode&1?(Kt=(c=Kt)||u,Hn(e,t),Kt=c):Hn(e,t),oi(t),i&8192){if(c=t.memoizedState!==null,(t.stateNode.isHidden=c)&&!u&&t.mode&1)for(Se=t,u=t.child;u!==null;){for(d=Se=u;Se!==null;){switch(f=Se,p=f.child,f.tag){case 0:case 11:case 14:case 15:fa(4,f,f.return);break;case 1:Xs(f,f.return);var g=f.stateNode;if(typeof g.componentWillUnmount=="function"){i=f,n=f.return;try{e=i,g.props=e.memoizedProps,g.state=e.memoizedState,g.componentWillUnmount()}catch(y){Et(i,n,y)}}break;case 5:Xs(f,f.return);break;case 22:if(f.memoizedState!==null){lv(d);continue}}p!==null?(p.return=f,Se=p):lv(d)}u=u.sibling}e:for(u=null,d=t;;){if(d.tag===5){if(u===null){u=d;try{r=d.stateNode,c?(s=r.style,typeof s.setProperty=="function"?s.setProperty("display","none","important"):s.display="none"):(a=d.stateNode,l=d.memoizedProps.style,o=l!=null&&l.hasOwnProperty("display")?l.display:null,a.style.display=Ey("display",o))}catch(y){Et(t,t.return,y)}}}else if(d.tag===6){if(u===null)try{d.stateNode.nodeValue=c?"":d.memoizedProps}catch(y){Et(t,t.return,y)}}else if((d.tag!==22&&d.tag!==23||d.memoizedState===null||d===t)&&d.child!==null){d.child.return=d,d=d.child;continue}if(d===t)break e;for(;d.sibling===null;){if(d.return===null||d.return===t)break e;u===d&&(u=null),d=d.return}u===d&&(u=null),d.sibling.return=d.return,d=d.sibling}}break;case 19:Hn(e,t),oi(t),i&4&&ov(t);break;case 21:break;default:Hn(e,t),oi(t)}}function oi(t){var e=t.flags;if(e&2){try{e:{for(var n=t.return;n!==null;){if(K_(n)){var i=n;break e}n=n.return}throw Error(oe(160))}switch(i.tag){case 5:var r=i.stateNode;i.flags&32&&(Ma(r,""),i.flags&=-33);var s=sv(t);nh(t,s,r);break;case 3:case 4:var o=i.stateNode.containerInfo,a=sv(t);th(t,a,o);break;default:throw Error(oe(161))}}catch(l){Et(t,t.return,l)}t.flags&=-3}e&4096&&(t.flags&=-4097)}function rb(t,e,n){Se=t,Q_(t)}function Q_(t,e,n){for(var i=(t.mode&1)!==0;Se!==null;){var r=Se,s=r.child;if(r.tag===22&&i){var o=r.memoizedState!==null||El;if(!o){var a=r.alternate,l=a!==null&&a.memoizedState!==null||Kt;a=El;var c=Kt;if(El=o,(Kt=l)&&!c)for(Se=r;Se!==null;)o=Se,l=o.child,o.tag===22&&o.memoizedState!==null?cv(r):l!==null?(l.return=o,Se=l):cv(r);for(;s!==null;)Se=s,Q_(s),s=s.sibling;Se=r,El=a,Kt=c}av(t)}else r.subtreeFlags&8772&&s!==null?(s.return=r,Se=s):av(t)}}function av(t){for(;Se!==null;){var e=Se;if(e.flags&8772){var n=e.alternate;try{if(e.flags&8772)switch(e.tag){case 0:case 11:case 15:Kt||wu(5,e);break;case 1:var i=e.stateNode;if(e.flags&4&&!Kt)if(n===null)i.componentDidMount();else{var r=e.elementType===e.type?n.memoizedProps:Xn(e.type,n.memoizedProps);i.componentDidUpdate(r,n.memoizedState,i.__reactInternalSnapshotBeforeUpdate)}var s=e.updateQueue;s!==null&&jg(e,s,i);break;case 3:var o=e.updateQueue;if(o!==null){if(n=null,e.child!==null)switch(e.child.tag){case 5:n=e.child.stateNode;break;case 1:n=e.child.stateNode}jg(e,o,n)}break;case 5:var a=e.stateNode;if(n===null&&e.flags&4){n=a;var l=e.memoizedProps;switch(e.type){case"button":case"input":case"select":case"textarea":l.autoFocus&&n.focus();break;case"img":l.src&&(n.src=l.src)}}break;case 6:break;case 4:break;case 12:break;case 13:if(e.memoizedState===null){var c=e.alternate;if(c!==null){var u=c.memoizedState;if(u!==null){var d=u.dehydrated;d!==null&&Ca(d)}}}break;case 19:case 17:case 21:case 22:case 23:case 25:break;default:throw Error(oe(163))}Kt||e.flags&512&&eh(e)}catch(f){Et(e,e.return,f)}}if(e===t){Se=null;break}if(n=e.sibling,n!==null){n.return=e.return,Se=n;break}Se=e.return}}function lv(t){for(;Se!==null;){var e=Se;if(e===t){Se=null;break}var n=e.sibling;if(n!==null){n.return=e.return,Se=n;break}Se=e.return}}function cv(t){for(;Se!==null;){var e=Se;try{switch(e.tag){case 0:case 11:case 15:var n=e.return;try{wu(4,e)}catch(l){Et(e,n,l)}break;case 1:var i=e.stateNode;if(typeof i.componentDidMount=="function"){var r=e.return;try{i.componentDidMount()}catch(l){Et(e,r,l)}}var s=e.return;try{eh(e)}catch(l){Et(e,s,l)}break;case 5:var o=e.return;try{eh(e)}catch(l){Et(e,o,l)}}}catch(l){Et(e,e.return,l)}if(e===t){Se=null;break}var a=e.sibling;if(a!==null){a.return=e.return,Se=a;break}Se=e.return}}var sb=Math.ceil,Xc=ji.ReactCurrentDispatcher,em=ji.ReactCurrentOwner,In=ji.ReactCurrentBatchConfig,et=0,zt=null,Dt=null,Vt=0,_n=0,$s=Ur(0),kt=0,za=null,fs=0,Eu=0,tm=0,ha=null,ln=null,nm=0,go=1/0,bi=null,$c=!1,ih=null,_r=null,Ml=!1,fr=null,Yc=0,pa=0,rh=null,gc=-1,vc=0;function tn(){return et&6?bt():gc!==-1?gc:gc=bt()}function Sr(t){return t.mode&1?et&2&&Vt!==0?Vt&-Vt:HM.transition!==null?(vc===0&&(vc=Iy()),vc):(t=at,t!==0||(t=window.event,t=t===void 0?16:Gy(t.type)),t):1}function Jn(t,e,n,i){if(50<pa)throw pa=0,rh=null,Error(oe(185));Xa(t,n,i),(!(et&2)||t!==zt)&&(t===zt&&(!(et&2)&&(Eu|=n),kt===4&&cr(t,Vt)),hn(t,i),n===1&&et===0&&!(e.mode&1)&&(go=bt()+500,yu&&kr()))}function hn(t,e){var n=t.callbackNode;HE(t,e);var i=Dc(t,t===zt?Vt:0);if(i===0)n!==null&&xg(n),t.callbackNode=null,t.callbackPriority=0;else if(e=i&-i,t.callbackPriority!==e){if(n!=null&&xg(n),e===1)t.tag===0?VM(uv.bind(null,t)):l_(uv.bind(null,t)),FM(function(){!(et&6)&&kr()}),n=null;else{switch(Fy(i)){case 1:n=Cp;break;case 4:n=ky;break;case 16:n=Pc;break;case 536870912:n=Ny;break;default:n=Pc}n=oS(n,J_.bind(null,t))}t.callbackPriority=e,t.callbackNode=n}}function J_(t,e){if(gc=-1,vc=0,et&6)throw Error(oe(327));var n=t.callbackNode;if(ro()&&t.callbackNode!==n)return null;var i=Dc(t,t===zt?Vt:0);if(i===0)return null;if(i&30||i&t.expiredLanes||e)e=Kc(t,i);else{e=i;var r=et;et|=2;var s=tS();(zt!==t||Vt!==e)&&(bi=null,go=bt()+500,ss(t,e));do try{lb();break}catch(a){eS(t,a)}while(!0);Vp(),Xc.current=s,et=r,Dt!==null?e=0:(zt=null,Vt=0,e=kt)}if(e!==0){if(e===2&&(r=Df(t),r!==0&&(i=r,e=sh(t,r))),e===1)throw n=za,ss(t,0),cr(t,i),hn(t,bt()),n;if(e===6)cr(t,i);else{if(r=t.current.alternate,!(i&30)&&!ob(r)&&(e=Kc(t,i),e===2&&(s=Df(t),s!==0&&(i=s,e=sh(t,s))),e===1))throw n=za,ss(t,0),cr(t,i),hn(t,bt()),n;switch(t.finishedWork=r,t.finishedLanes=i,e){case 0:case 1:throw Error(oe(345));case 2:Xr(t,ln,bi);break;case 3:if(cr(t,i),(i&130023424)===i&&(e=nm+500-bt(),10<e)){if(Dc(t,0)!==0)break;if(r=t.suspendedLanes,(r&i)!==i){tn(),t.pingedLanes|=t.suspendedLanes&r;break}t.timeoutHandle=zf(Xr.bind(null,t,ln,bi),e);break}Xr(t,ln,bi);break;case 4:if(cr(t,i),(i&4194240)===i)break;for(e=t.eventTimes,r=-1;0<i;){var o=31-Qn(i);s=1<<o,o=e[o],o>r&&(r=o),i&=~s}if(i=r,i=bt()-i,i=(120>i?120:480>i?480:1080>i?1080:1920>i?1920:3e3>i?3e3:4320>i?4320:1960*sb(i/1960))-i,10<i){t.timeoutHandle=zf(Xr.bind(null,t,ln,bi),i);break}Xr(t,ln,bi);break;case 5:Xr(t,ln,bi);break;default:throw Error(oe(329))}}}return hn(t,bt()),t.callbackNode===n?J_.bind(null,t):null}function sh(t,e){var n=ha;return t.current.memoizedState.isDehydrated&&(ss(t,e).flags|=256),t=Kc(t,e),t!==2&&(e=ln,ln=n,e!==null&&oh(e)),t}function oh(t){ln===null?ln=t:ln.push.apply(ln,t)}function ob(t){for(var e=t;;){if(e.flags&16384){var n=e.updateQueue;if(n!==null&&(n=n.stores,n!==null))for(var i=0;i<n.length;i++){var r=n[i],s=r.getSnapshot;r=r.value;try{if(!ni(s(),r))return!1}catch{return!1}}}if(n=e.child,e.subtreeFlags&16384&&n!==null)n.return=e,e=n;else{if(e===t)break;for(;e.sibling===null;){if(e.return===null||e.return===t)return!0;e=e.return}e.sibling.return=e.return,e=e.sibling}}return!0}function cr(t,e){for(e&=~tm,e&=~Eu,t.suspendedLanes|=e,t.pingedLanes&=~e,t=t.expirationTimes;0<e;){var n=31-Qn(e),i=1<<n;t[n]=-1,e&=~i}}function uv(t){if(et&6)throw Error(oe(327));ro();var e=Dc(t,0);if(!(e&1))return hn(t,bt()),null;var n=Kc(t,e);if(t.tag!==0&&n===2){var i=Df(t);i!==0&&(e=i,n=sh(t,i))}if(n===1)throw n=za,ss(t,0),cr(t,e),hn(t,bt()),n;if(n===6)throw Error(oe(345));return t.finishedWork=t.current.alternate,t.finishedLanes=e,Xr(t,ln,bi),hn(t,bt()),null}function im(t,e){var n=et;et|=1;try{return t(e)}finally{et=n,et===0&&(go=bt()+500,yu&&kr())}}function hs(t){fr!==null&&fr.tag===0&&!(et&6)&&ro();var e=et;et|=1;var n=In.transition,i=at;try{if(In.transition=null,at=1,t)return t()}finally{at=i,In.transition=n,et=e,!(et&6)&&kr()}}function rm(){_n=$s.current,gt($s)}function ss(t,e){t.finishedWork=null,t.finishedLanes=0;var n=t.timeoutHandle;if(n!==-1&&(t.timeoutHandle=-1,IM(n)),Dt!==null)for(n=Dt.return;n!==null;){var i=n;switch(Op(i),i.tag){case 1:i=i.type.childContextTypes,i!=null&&Ic();break;case 3:po(),gt(dn),gt(qt),$p();break;case 5:Xp(i);break;case 4:po();break;case 13:gt(yt);break;case 19:gt(yt);break;case 10:Hp(i.type._context);break;case 22:case 23:rm()}n=n.return}if(zt=t,Dt=t=wr(t.current,null),Vt=_n=e,kt=0,za=null,tm=Eu=fs=0,ln=ha=null,es!==null){for(e=0;e<es.length;e++)if(n=es[e],i=n.interleaved,i!==null){n.interleaved=null;var r=i.next,s=n.pending;if(s!==null){var o=s.next;s.next=r,i.next=o}n.pending=i}es=null}return t}function eS(t,e){do{var n=Dt;try{if(Vp(),hc.current=jc,Wc){for(var i=_t.memoizedState;i!==null;){var r=i.queue;r!==null&&(r.pending=null),i=i.next}Wc=!1}if(ds=0,Ot=Ut=_t=null,da=!1,Ia=0,em.current=null,n===null||n.return===null){kt=1,za=e,Dt=null;break}e:{var s=t,o=n.return,a=n,l=e;if(e=Vt,a.flags|=32768,l!==null&&typeof l=="object"&&typeof l.then=="function"){var c=l,u=a,d=u.tag;if(!(u.mode&1)&&(d===0||d===11||d===15)){var f=u.alternate;f?(u.updateQueue=f.updateQueue,u.memoizedState=f.memoizedState,u.lanes=f.lanes):(u.updateQueue=null,u.memoizedState=null)}var p=Zg(o);if(p!==null){p.flags&=-257,Qg(p,o,a,s,e),p.mode&1&&qg(s,c,e),e=p,l=c;var g=e.updateQueue;if(g===null){var y=new Set;y.add(l),e.updateQueue=y}else g.add(l);break e}else{if(!(e&1)){qg(s,c,e),sm();break e}l=Error(oe(426))}}else if(vt&&a.mode&1){var m=Zg(o);if(m!==null){!(m.flags&65536)&&(m.flags|=256),Qg(m,o,a,s,e),zp(mo(l,a));break e}}s=l=mo(l,a),kt!==4&&(kt=2),ha===null?ha=[s]:ha.push(s),s=o;do{switch(s.tag){case 3:s.flags|=65536,e&=-e,s.lanes|=e;var h=F_(s,l,e);Wg(s,h);break e;case 1:a=l;var x=s.type,v=s.stateNode;if(!(s.flags&128)&&(typeof x.getDerivedStateFromError=="function"||v!==null&&typeof v.componentDidCatch=="function"&&(_r===null||!_r.has(v)))){s.flags|=65536,e&=-e,s.lanes|=e;var _=O_(s,a,e);Wg(s,_);break e}}s=s.return}while(s!==null)}iS(n)}catch(D){e=D,Dt===n&&n!==null&&(Dt=n=n.return);continue}break}while(!0)}function tS(){var t=Xc.current;return Xc.current=jc,t===null?jc:t}function sm(){(kt===0||kt===3||kt===2)&&(kt=4),zt===null||!(fs&268435455)&&!(Eu&268435455)||cr(zt,Vt)}function Kc(t,e){var n=et;et|=2;var i=tS();(zt!==t||Vt!==e)&&(bi=null,ss(t,e));do try{ab();break}catch(r){eS(t,r)}while(!0);if(Vp(),et=n,Xc.current=i,Dt!==null)throw Error(oe(261));return zt=null,Vt=0,kt}function ab(){for(;Dt!==null;)nS(Dt)}function lb(){for(;Dt!==null&&!UE();)nS(Dt)}function nS(t){var e=sS(t.alternate,t,_n);t.memoizedProps=t.pendingProps,e===null?iS(t):Dt=e,em.current=null}function iS(t){var e=t;do{var n=e.alternate;if(t=e.return,e.flags&32768){if(n=tb(n,e),n!==null){n.flags&=32767,Dt=n;return}if(t!==null)t.flags|=32768,t.subtreeFlags=0,t.deletions=null;else{kt=6,Dt=null;return}}else if(n=eb(n,e,_n),n!==null){Dt=n;return}if(e=e.sibling,e!==null){Dt=e;return}Dt=e=t}while(e!==null);kt===0&&(kt=5)}function Xr(t,e,n){var i=at,r=In.transition;try{In.transition=null,at=1,cb(t,e,n,i)}finally{In.transition=r,at=i}return null}function cb(t,e,n,i){do ro();while(fr!==null);if(et&6)throw Error(oe(327));n=t.finishedWork;var r=t.finishedLanes;if(n===null)return null;if(t.finishedWork=null,t.finishedLanes=0,n===t.current)throw Error(oe(177));t.callbackNode=null,t.callbackPriority=0;var s=n.lanes|n.childLanes;if(GE(t,s),t===zt&&(Dt=zt=null,Vt=0),!(n.subtreeFlags&2064)&&!(n.flags&2064)||Ml||(Ml=!0,oS(Pc,function(){return ro(),null})),s=(n.flags&15990)!==0,n.subtreeFlags&15990||s){s=In.transition,In.transition=null;var o=at;at=1;var a=et;et|=4,em.current=null,ib(t,n),Z_(n,t),RM(Ff),Lc=!!If,Ff=If=null,t.current=n,rb(n),kE(),et=a,at=o,In.transition=s}else t.current=n;if(Ml&&(Ml=!1,fr=t,Yc=r),s=t.pendingLanes,s===0&&(_r=null),FE(n.stateNode),hn(t,bt()),e!==null)for(i=t.onRecoverableError,n=0;n<e.length;n++)r=e[n],i(r.value,{componentStack:r.stack,digest:r.digest});if($c)throw $c=!1,t=ih,ih=null,t;return Yc&1&&t.tag!==0&&ro(),s=t.pendingLanes,s&1?t===rh?pa++:(pa=0,rh=t):pa=0,kr(),null}function ro(){if(fr!==null){var t=Fy(Yc),e=In.transition,n=at;try{if(In.transition=null,at=16>t?16:t,fr===null)var i=!1;else{if(t=fr,fr=null,Yc=0,et&6)throw Error(oe(331));var r=et;for(et|=4,Se=t.current;Se!==null;){var s=Se,o=s.child;if(Se.flags&16){var a=s.deletions;if(a!==null){for(var l=0;l<a.length;l++){var c=a[l];for(Se=c;Se!==null;){var u=Se;switch(u.tag){case 0:case 11:case 15:fa(8,u,s)}var d=u.child;if(d!==null)d.return=u,Se=d;else for(;Se!==null;){u=Se;var f=u.sibling,p=u.return;if(Y_(u),u===c){Se=null;break}if(f!==null){f.return=p,Se=f;break}Se=p}}}var g=s.alternate;if(g!==null){var y=g.child;if(y!==null){g.child=null;do{var m=y.sibling;y.sibling=null,y=m}while(y!==null)}}Se=s}}if(s.subtreeFlags&2064&&o!==null)o.return=s,Se=o;else e:for(;Se!==null;){if(s=Se,s.flags&2048)switch(s.tag){case 0:case 11:case 15:fa(9,s,s.return)}var h=s.sibling;if(h!==null){h.return=s.return,Se=h;break e}Se=s.return}}var x=t.current;for(Se=x;Se!==null;){o=Se;var v=o.child;if(o.subtreeFlags&2064&&v!==null)v.return=o,Se=v;else e:for(o=x;Se!==null;){if(a=Se,a.flags&2048)try{switch(a.tag){case 0:case 11:case 15:wu(9,a)}}catch(D){Et(a,a.return,D)}if(a===o){Se=null;break e}var _=a.sibling;if(_!==null){_.return=a.return,Se=_;break e}Se=a.return}}if(et=r,kr(),ui&&typeof ui.onPostCommitFiberRoot=="function")try{ui.onPostCommitFiberRoot(pu,t)}catch{}i=!0}return i}finally{at=n,In.transition=e}}return!1}function dv(t,e,n){e=mo(n,e),e=F_(t,e,1),t=yr(t,e,1),e=tn(),t!==null&&(Xa(t,1,e),hn(t,e))}function Et(t,e,n){if(t.tag===3)dv(t,t,n);else for(;e!==null;){if(e.tag===3){dv(e,t,n);break}else if(e.tag===1){var i=e.stateNode;if(typeof e.type.getDerivedStateFromError=="function"||typeof i.componentDidCatch=="function"&&(_r===null||!_r.has(i))){t=mo(n,t),t=O_(e,t,1),e=yr(e,t,1),t=tn(),e!==null&&(Xa(e,1,t),hn(e,t));break}}e=e.return}}function ub(t,e,n){var i=t.pingCache;i!==null&&i.delete(e),e=tn(),t.pingedLanes|=t.suspendedLanes&n,zt===t&&(Vt&n)===n&&(kt===4||kt===3&&(Vt&130023424)===Vt&&500>bt()-nm?ss(t,0):tm|=n),hn(t,e)}function rS(t,e){e===0&&(t.mode&1?(e=pl,pl<<=1,!(pl&130023424)&&(pl=4194304)):e=1);var n=tn();t=zi(t,e),t!==null&&(Xa(t,e,n),hn(t,n))}function db(t){var e=t.memoizedState,n=0;e!==null&&(n=e.retryLane),rS(t,n)}function fb(t,e){var n=0;switch(t.tag){case 13:var i=t.stateNode,r=t.memoizedState;r!==null&&(n=r.retryLane);break;case 19:i=t.stateNode;break;default:throw Error(oe(314))}i!==null&&i.delete(e),rS(t,n)}var sS;sS=function(t,e,n){if(t!==null)if(t.memoizedProps!==e.pendingProps||dn.current)un=!0;else{if(!(t.lanes&n)&&!(e.flags&128))return un=!1,JM(t,e,n);un=!!(t.flags&131072)}else un=!1,vt&&e.flags&1048576&&c_(e,zc,e.index);switch(e.lanes=0,e.tag){case 2:var i=e.type;mc(t,e),t=e.pendingProps;var r=uo(e,qt.current);io(e,n),r=Kp(null,e,i,t,r,n);var s=qp();return e.flags|=1,typeof r=="object"&&r!==null&&typeof r.render=="function"&&r.$$typeof===void 0?(e.tag=1,e.memoizedState=null,e.updateQueue=null,fn(i)?(s=!0,Fc(e)):s=!1,e.memoizedState=r.state!==null&&r.state!==void 0?r.state:null,Wp(e),r.updater=Su,e.stateNode=r,r._reactInternals=e,Xf(e,i,t,n),e=Kf(null,e,i,!0,s,n)):(e.tag=0,vt&&s&&Fp(e),en(null,e,r,n),e=e.child),e;case 16:i=e.elementType;e:{switch(mc(t,e),t=e.pendingProps,r=i._init,i=r(i._payload),e.type=i,r=e.tag=pb(i),t=Xn(i,t),r){case 0:e=Yf(null,e,i,t,n);break e;case 1:e=tv(null,e,i,t,n);break e;case 11:e=Jg(null,e,i,t,n);break e;case 14:e=ev(null,e,i,Xn(i.type,t),n);break e}throw Error(oe(306,i,""))}return e;case 0:return i=e.type,r=e.pendingProps,r=e.elementType===i?r:Xn(i,r),Yf(t,e,i,r,n);case 1:return i=e.type,r=e.pendingProps,r=e.elementType===i?r:Xn(i,r),tv(t,e,i,r,n);case 3:e:{if(H_(e),t===null)throw Error(oe(387));i=e.pendingProps,s=e.memoizedState,r=s.element,m_(t,e),Hc(e,i,null,n);var o=e.memoizedState;if(i=o.element,s.isDehydrated)if(s={element:i,isDehydrated:!1,cache:o.cache,pendingSuspenseBoundaries:o.pendingSuspenseBoundaries,transitions:o.transitions},e.updateQueue.baseState=s,e.memoizedState=s,e.flags&256){r=mo(Error(oe(423)),e),e=nv(t,e,i,n,r);break e}else if(i!==r){r=mo(Error(oe(424)),e),e=nv(t,e,i,n,r);break e}else for(Sn=xr(e.stateNode.containerInfo.firstChild),wn=e,vt=!0,Yn=null,n=h_(e,null,i,n),e.child=n;n;)n.flags=n.flags&-3|4096,n=n.sibling;else{if(fo(),i===r){e=Bi(t,e,n);break e}en(t,e,i,n)}e=e.child}return e;case 5:return g_(e),t===null&&Gf(e),i=e.type,r=e.pendingProps,s=t!==null?t.memoizedProps:null,o=r.children,Of(i,r)?o=null:s!==null&&Of(i,s)&&(e.flags|=32),V_(t,e),en(t,e,o,n),e.child;case 6:return t===null&&Gf(e),null;case 13:return G_(t,e,n);case 4:return jp(e,e.stateNode.containerInfo),i=e.pendingProps,t===null?e.child=ho(e,null,i,n):en(t,e,i,n),e.child;case 11:return i=e.type,r=e.pendingProps,r=e.elementType===i?r:Xn(i,r),Jg(t,e,i,r,n);case 7:return en(t,e,e.pendingProps,n),e.child;case 8:return en(t,e,e.pendingProps.children,n),e.child;case 12:return en(t,e,e.pendingProps.children,n),e.child;case 10:e:{if(i=e.type._context,r=e.pendingProps,s=e.memoizedProps,o=r.value,ft(Bc,i._currentValue),i._currentValue=o,s!==null)if(ni(s.value,o)){if(s.children===r.children&&!dn.current){e=Bi(t,e,n);break e}}else for(s=e.child,s!==null&&(s.return=e);s!==null;){var a=s.dependencies;if(a!==null){o=s.child;for(var l=a.firstContext;l!==null;){if(l.context===i){if(s.tag===1){l=ki(-1,n&-n),l.tag=2;var c=s.updateQueue;if(c!==null){c=c.shared;var u=c.pending;u===null?l.next=l:(l.next=u.next,u.next=l),c.pending=l}}s.lanes|=n,l=s.alternate,l!==null&&(l.lanes|=n),Wf(s.return,n,e),a.lanes|=n;break}l=l.next}}else if(s.tag===10)o=s.type===e.type?null:s.child;else if(s.tag===18){if(o=s.return,o===null)throw Error(oe(341));o.lanes|=n,a=o.alternate,a!==null&&(a.lanes|=n),Wf(o,n,e),o=s.sibling}else o=s.child;if(o!==null)o.return=s;else for(o=s;o!==null;){if(o===e){o=null;break}if(s=o.sibling,s!==null){s.return=o.return,o=s;break}o=o.return}s=o}en(t,e,r.children,n),e=e.child}return e;case 9:return r=e.type,i=e.pendingProps.children,io(e,n),r=On(r),i=i(r),e.flags|=1,en(t,e,i,n),e.child;case 14:return i=e.type,r=Xn(i,e.pendingProps),r=Xn(i.type,r),ev(t,e,i,r,n);case 15:return z_(t,e,e.type,e.pendingProps,n);case 17:return i=e.type,r=e.pendingProps,r=e.elementType===i?r:Xn(i,r),mc(t,e),e.tag=1,fn(i)?(t=!0,Fc(e)):t=!1,io(e,n),I_(e,i,r),Xf(e,i,r,n),Kf(null,e,i,!0,t,n);case 19:return W_(t,e,n);case 22:return B_(t,e,n)}throw Error(oe(156,e.tag))};function oS(t,e){return Uy(t,e)}function hb(t,e,n,i){this.tag=t,this.key=n,this.sibling=this.child=this.return=this.stateNode=this.type=this.elementType=null,this.index=0,this.ref=null,this.pendingProps=e,this.dependencies=this.memoizedState=this.updateQueue=this.memoizedProps=null,this.mode=i,this.subtreeFlags=this.flags=0,this.deletions=null,this.childLanes=this.lanes=0,this.alternate=null}function Nn(t,e,n,i){return new hb(t,e,n,i)}function om(t){return t=t.prototype,!(!t||!t.isReactComponent)}function pb(t){if(typeof t=="function")return om(t)?1:0;if(t!=null){if(t=t.$$typeof,t===bp)return 11;if(t===Tp)return 14}return 2}function wr(t,e){var n=t.alternate;return n===null?(n=Nn(t.tag,e,t.key,t.mode),n.elementType=t.elementType,n.type=t.type,n.stateNode=t.stateNode,n.alternate=t,t.alternate=n):(n.pendingProps=e,n.type=t.type,n.flags=0,n.subtreeFlags=0,n.deletions=null),n.flags=t.flags&14680064,n.childLanes=t.childLanes,n.lanes=t.lanes,n.child=t.child,n.memoizedProps=t.memoizedProps,n.memoizedState=t.memoizedState,n.updateQueue=t.updateQueue,e=t.dependencies,n.dependencies=e===null?null:{lanes:e.lanes,firstContext:e.firstContext},n.sibling=t.sibling,n.index=t.index,n.ref=t.ref,n}function xc(t,e,n,i,r,s){var o=2;if(i=t,typeof t=="function")om(t)&&(o=1);else if(typeof t=="string")o=5;else e:switch(t){case Fs:return os(n.children,r,s,e);case Mp:o=8,r|=8;break;case gf:return t=Nn(12,n,e,r|2),t.elementType=gf,t.lanes=s,t;case vf:return t=Nn(13,n,e,r),t.elementType=vf,t.lanes=s,t;case xf:return t=Nn(19,n,e,r),t.elementType=xf,t.lanes=s,t;case gy:return Mu(n,r,s,e);default:if(typeof t=="object"&&t!==null)switch(t.$$typeof){case py:o=10;break e;case my:o=9;break e;case bp:o=11;break e;case Tp:o=14;break e;case rr:o=16,i=null;break e}throw Error(oe(130,t==null?t:typeof t,""))}return e=Nn(o,n,e,r),e.elementType=t,e.type=i,e.lanes=s,e}function os(t,e,n,i){return t=Nn(7,t,i,e),t.lanes=n,t}function Mu(t,e,n,i){return t=Nn(22,t,i,e),t.elementType=gy,t.lanes=n,t.stateNode={isHidden:!1},t}function yd(t,e,n){return t=Nn(6,t,null,e),t.lanes=n,t}function _d(t,e,n){return e=Nn(4,t.children!==null?t.children:[],t.key,e),e.lanes=n,e.stateNode={containerInfo:t.containerInfo,pendingChildren:null,implementation:t.implementation},e}function mb(t,e,n,i,r){this.tag=e,this.containerInfo=t,this.finishedWork=this.pingCache=this.current=this.pendingChildren=null,this.timeoutHandle=-1,this.callbackNode=this.pendingContext=this.context=null,this.callbackPriority=0,this.eventTimes=ed(0),this.expirationTimes=ed(-1),this.entangledLanes=this.finishedLanes=this.mutableReadLanes=this.expiredLanes=this.pingedLanes=this.suspendedLanes=this.pendingLanes=0,this.entanglements=ed(0),this.identifierPrefix=i,this.onRecoverableError=r,this.mutableSourceEagerHydrationData=null}function am(t,e,n,i,r,s,o,a,l){return t=new mb(t,e,n,a,l),e===1?(e=1,s===!0&&(e|=8)):e=0,s=Nn(3,null,null,e),t.current=s,s.stateNode=t,s.memoizedState={element:i,isDehydrated:n,cache:null,transitions:null,pendingSuspenseBoundaries:null},Wp(s),t}function gb(t,e,n){var i=3<arguments.length&&arguments[3]!==void 0?arguments[3]:null;return{$$typeof:Is,key:i==null?null:""+i,children:t,containerInfo:e,implementation:n}}function aS(t){if(!t)return Cr;t=t._reactInternals;e:{if(vs(t)!==t||t.tag!==1)throw Error(oe(170));var e=t;do{switch(e.tag){case 3:e=e.stateNode.context;break e;case 1:if(fn(e.type)){e=e.stateNode.__reactInternalMemoizedMergedChildContext;break e}}e=e.return}while(e!==null);throw Error(oe(171))}if(t.tag===1){var n=t.type;if(fn(n))return a_(t,n,e)}return e}function lS(t,e,n,i,r,s,o,a,l){return t=am(n,i,!0,t,r,s,o,a,l),t.context=aS(null),n=t.current,i=tn(),r=Sr(n),s=ki(i,r),s.callback=e??null,yr(n,s,r),t.current.lanes=r,Xa(t,r,i),hn(t,i),t}function bu(t,e,n,i){var r=e.current,s=tn(),o=Sr(r);return n=aS(n),e.context===null?e.context=n:e.pendingContext=n,e=ki(s,o),e.payload={element:t},i=i===void 0?null:i,i!==null&&(e.callback=i),t=yr(r,e,o),t!==null&&(Jn(t,r,o,s),fc(t,r,o)),o}function qc(t){if(t=t.current,!t.child)return null;switch(t.child.tag){case 5:return t.child.stateNode;default:return t.child.stateNode}}function fv(t,e){if(t=t.memoizedState,t!==null&&t.dehydrated!==null){var n=t.retryLane;t.retryLane=n!==0&&n<e?n:e}}function lm(t,e){fv(t,e),(t=t.alternate)&&fv(t,e)}function vb(){return null}var cS=typeof reportError=="function"?reportError:function(t){console.error(t)};function cm(t){this._internalRoot=t}Tu.prototype.render=cm.prototype.render=function(t){var e=this._internalRoot;if(e===null)throw Error(oe(409));bu(t,e,null,null)};Tu.prototype.unmount=cm.prototype.unmount=function(){var t=this._internalRoot;if(t!==null){this._internalRoot=null;var e=t.containerInfo;hs(function(){bu(null,t,null,null)}),e[Oi]=null}};function Tu(t){this._internalRoot=t}Tu.prototype.unstable_scheduleHydration=function(t){if(t){var e=By();t={blockedOn:null,target:t,priority:e};for(var n=0;n<lr.length&&e!==0&&e<lr[n].priority;n++);lr.splice(n,0,t),n===0&&Hy(t)}};function um(t){return!(!t||t.nodeType!==1&&t.nodeType!==9&&t.nodeType!==11)}function Au(t){return!(!t||t.nodeType!==1&&t.nodeType!==9&&t.nodeType!==11&&(t.nodeType!==8||t.nodeValue!==" react-mount-point-unstable "))}function hv(){}function xb(t,e,n,i,r){if(r){if(typeof i=="function"){var s=i;i=function(){var c=qc(o);s.call(c)}}var o=lS(e,i,t,0,null,!1,!1,"",hv);return t._reactRootContainer=o,t[Oi]=o.current,Da(t.nodeType===8?t.parentNode:t),hs(),o}for(;r=t.lastChild;)t.removeChild(r);if(typeof i=="function"){var a=i;i=function(){var c=qc(l);a.call(c)}}var l=am(t,0,!1,null,null,!1,!1,"",hv);return t._reactRootContainer=l,t[Oi]=l.current,Da(t.nodeType===8?t.parentNode:t),hs(function(){bu(e,l,n,i)}),l}function Cu(t,e,n,i,r){var s=n._reactRootContainer;if(s){var o=s;if(typeof r=="function"){var a=r;r=function(){var l=qc(o);a.call(l)}}bu(e,o,t,r)}else o=xb(n,e,t,r,i);return qc(o)}Oy=function(t){switch(t.tag){case 3:var e=t.stateNode;if(e.current.memoizedState.isDehydrated){var n=ta(e.pendingLanes);n!==0&&(Rp(e,n|1),hn(e,bt()),!(et&6)&&(go=bt()+500,kr()))}break;case 13:hs(function(){var i=zi(t,1);if(i!==null){var r=tn();Jn(i,t,1,r)}}),lm(t,1)}};Pp=function(t){if(t.tag===13){var e=zi(t,134217728);if(e!==null){var n=tn();Jn(e,t,134217728,n)}lm(t,134217728)}};zy=function(t){if(t.tag===13){var e=Sr(t),n=zi(t,e);if(n!==null){var i=tn();Jn(n,t,e,i)}lm(t,e)}};By=function(){return at};Vy=function(t,e){var n=at;try{return at=t,e()}finally{at=n}};Cf=function(t,e,n){switch(e){case"input":if(Sf(t,n),e=n.name,n.type==="radio"&&e!=null){for(n=t;n.parentNode;)n=n.parentNode;for(n=n.querySelectorAll("input[name="+JSON.stringify(""+e)+'][type="radio"]'),e=0;e<n.length;e++){var i=n[e];if(i!==t&&i.form===t.form){var r=xu(i);if(!r)throw Error(oe(90));xy(i),Sf(i,r)}}}break;case"textarea":_y(t,n);break;case"select":e=n.value,e!=null&&Js(t,!!n.multiple,e,!1)}};Ay=im;Cy=hs;var yb={usingClientEntryPoint:!1,Events:[Ya,Vs,xu,by,Ty,im]},Ho={findFiberByHostInstance:Jr,bundleType:0,version:"18.3.1",rendererPackageName:"react-dom"},_b={bundleType:Ho.bundleType,version:Ho.version,rendererPackageName:Ho.rendererPackageName,rendererConfig:Ho.rendererConfig,overrideHookState:null,overrideHookStateDeletePath:null,overrideHookStateRenamePath:null,overrideProps:null,overridePropsDeletePath:null,overridePropsRenamePath:null,setErrorHandler:null,setSuspenseHandler:null,scheduleUpdate:null,currentDispatcherRef:ji.ReactCurrentDispatcher,findHostInstanceByFiber:function(t){return t=Dy(t),t===null?null:t.stateNode},findFiberByHostInstance:Ho.findFiberByHostInstance||vb,findHostInstancesForRefresh:null,scheduleRefresh:null,scheduleRoot:null,setRefreshHandler:null,getCurrentFiber:null,reconcilerVersion:"18.3.1-next-f1338f8080-20240426"};if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<"u"){var bl=__REACT_DEVTOOLS_GLOBAL_HOOK__;if(!bl.isDisabled&&bl.supportsFiber)try{pu=bl.inject(_b),ui=bl}catch{}}bn.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED=yb;bn.createPortal=function(t,e){var n=2<arguments.length&&arguments[2]!==void 0?arguments[2]:null;if(!um(e))throw Error(oe(200));return gb(t,e,null,n)};bn.createRoot=function(t,e){if(!um(t))throw Error(oe(299));var n=!1,i="",r=cS;return e!=null&&(e.unstable_strictMode===!0&&(n=!0),e.identifierPrefix!==void 0&&(i=e.identifierPrefix),e.onRecoverableError!==void 0&&(r=e.onRecoverableError)),e=am(t,1,!1,null,null,n,!1,i,r),t[Oi]=e.current,Da(t.nodeType===8?t.parentNode:t),new cm(e)};bn.findDOMNode=function(t){if(t==null)return null;if(t.nodeType===1)return t;var e=t._reactInternals;if(e===void 0)throw typeof t.render=="function"?Error(oe(188)):(t=Object.keys(t).join(","),Error(oe(268,t)));return t=Dy(e),t=t===null?null:t.stateNode,t};bn.flushSync=function(t){return hs(t)};bn.hydrate=function(t,e,n){if(!Au(e))throw Error(oe(200));return Cu(null,t,e,!0,n)};bn.hydrateRoot=function(t,e,n){if(!um(t))throw Error(oe(405));var i=n!=null&&n.hydratedSources||null,r=!1,s="",o=cS;if(n!=null&&(n.unstable_strictMode===!0&&(r=!0),n.identifierPrefix!==void 0&&(s=n.identifierPrefix),n.onRecoverableError!==void 0&&(o=n.onRecoverableError)),e=lS(e,null,t,1,n??null,r,!1,s,o),t[Oi]=e.current,Da(t),i)for(t=0;t<i.length;t++)n=i[t],r=n._getVersion,r=r(n._source),e.mutableSourceEagerHydrationData==null?e.mutableSourceEagerHydrationData=[n,r]:e.mutableSourceEagerHydrationData.push(n,r);return new Tu(e)};bn.render=function(t,e,n){if(!Au(e))throw Error(oe(200));return Cu(null,t,e,!1,n)};bn.unmountComponentAtNode=function(t){if(!Au(t))throw Error(oe(40));return t._reactRootContainer?(hs(function(){Cu(null,null,t,!1,function(){t._reactRootContainer=null,t[Oi]=null})}),!0):!1};bn.unstable_batchedUpdates=im;bn.unstable_renderSubtreeIntoContainer=function(t,e,n,i){if(!Au(n))throw Error(oe(200));if(t==null||t._reactInternals===void 0)throw Error(oe(38));return Cu(t,e,n,!1,i)};bn.version="18.3.1-next-f1338f8080-20240426";function uS(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(uS)}catch(t){console.error(t)}}uS(),uy.exports=bn;var dm=uy.exports,pv=dm;pf.createRoot=pv.createRoot,pf.hydrateRoot=pv.hydrateRoot;/**
 * @remix-run/router v1.23.4
 *
 * Copyright (c) Remix Software Inc.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE.md file in the root directory of this source tree.
 *
 * @license MIT
 */function Zc(){return Zc=Object.assign?Object.assign.bind():function(t){for(var e=1;e<arguments.length;e++){var n=arguments[e];for(var i in n)({}).hasOwnProperty.call(n,i)&&(t[i]=n[i])}return t},Zc.apply(null,arguments)}var hr;(function(t){t.Pop="POP",t.Push="PUSH",t.Replace="REPLACE"})(hr||(hr={}));const mv="popstate";function Sb(t){t===void 0&&(t={});function e(i,r){let{pathname:s,search:o,hash:a}=i.location;return ah("",{pathname:s,search:o,hash:a},r.state&&r.state.usr||null,r.state&&r.state.key||"default")}function n(i,r){return typeof r=="string"?r:fS(r)}return Eb(e,n,null,t)}function gn(t,e){if(t===!1||t===null||typeof t>"u")throw new Error(e)}function dS(t,e){if(!t){typeof console<"u"&&console.warn(e);try{throw new Error(e)}catch{}}}function wb(){return Math.random().toString(36).substr(2,8)}function gv(t,e){return{usr:t.state,key:t.key,idx:e}}function ah(t,e,n,i){return n===void 0&&(n=null),Zc({pathname:typeof t=="string"?t:t.pathname,search:"",hash:""},typeof e=="string"?Ru(e):e,{state:n,key:e&&e.key||i||wb()})}function fS(t){let{pathname:e="/",search:n="",hash:i=""}=t;return n&&n!=="?"&&(e+=n.charAt(0)==="?"?n:"?"+n),i&&i!=="#"&&(e+=i.charAt(0)==="#"?i:"#"+i),e}function Ru(t){let e={};if(t){let n=t.indexOf("#");n>=0&&(e.hash=t.substr(n),t=t.substr(0,n));let i=t.indexOf("?");i>=0&&(e.search=t.substr(i),t=t.substr(0,i)),t&&(e.pathname=t)}return e}function Eb(t,e,n,i){i===void 0&&(i={});let{window:r=document.defaultView,v5Compat:s=!1}=i,o=r.history,a=hr.Pop,l=null,c=u();c==null&&(c=0,o.replaceState(Zc({},o.state,{idx:c}),""));function u(){return(o.state||{idx:null}).idx}function d(){a=hr.Pop;let m=u(),h=m==null?null:m-c;c=m,l&&l({action:a,location:y.location,delta:h})}function f(m,h){a=hr.Push;let x=ah(y.location,m,h);c=u()+1;let v=gv(x,c),_=y.createHref(x);try{o.pushState(v,"",_)}catch(D){if(D instanceof DOMException&&D.name==="DataCloneError")throw D;r.location.assign(_)}s&&l&&l({action:a,location:y.location,delta:1})}function p(m,h){a=hr.Replace;let x=ah(y.location,m,h);c=u();let v=gv(x,c),_=y.createHref(x);o.replaceState(v,"",_),s&&l&&l({action:a,location:y.location,delta:0})}function g(m){let h=r.location.origin!=="null"?r.location.origin:r.location.href,x=typeof m=="string"?m:fS(m);return x=x.replace(/ $/,"%20"),gn(h,"No window.location.(origin|href) available to create URL for href: "+x),new URL(x,h)}let y={get action(){return a},get location(){return t(r,o)},listen(m){if(l)throw new Error("A history only accepts one active listener");return r.addEventListener(mv,d),l=m,()=>{r.removeEventListener(mv,d),l=null}},createHref(m){return e(r,m)},createURL:g,encodeLocation(m){let h=g(m);return{pathname:h.pathname,search:h.search,hash:h.hash}},push:f,replace:p,go(m){return o.go(m)}};return y}var vv;(function(t){t.data="data",t.deferred="deferred",t.redirect="redirect",t.error="error"})(vv||(vv={}));function Mb(t,e,n){return n===void 0&&(n="/"),bb(t,e,n)}function bb(t,e,n,i){let r=typeof e=="string"?Ru(e):e,s=mS(r.pathname||"/",n);if(s==null)return null;let o=hS(t);Tb(o);let a=null,l=Ob(s);for(let c=0;a==null&&c<o.length;++c)a=Nb(o[c],l);return a}function hS(t,e,n,i){e===void 0&&(e=[]),n===void 0&&(n=[]),i===void 0&&(i="");let r=(s,o,a)=>{let l={relativePath:a===void 0?s.path||"":a,caseSensitive:s.caseSensitive===!0,childrenIndex:o,route:s};l.relativePath.startsWith("/")&&(gn(l.relativePath.startsWith(i),'Absolute route path "'+l.relativePath+'" nested under path '+('"'+i+'" is not valid. An absolute child route path ')+"must start with the combined path of all its parent routes."),l.relativePath=l.relativePath.slice(i.length));let c=so([i,l.relativePath]),u=n.concat(l);s.children&&s.children.length>0&&(gn(s.index!==!0,"Index routes must not have child routes. Please remove "+('all child routes from route path "'+c+'".')),hS(s.children,e,u,c)),!(s.path==null&&!s.index)&&e.push({path:c,score:Ub(c,s.index),routesMeta:u})};return t.forEach((s,o)=>{var a;if(s.path===""||!((a=s.path)!=null&&a.includes("?")))r(s,o);else for(let l of pS(s.path))r(s,o,l)}),e}function pS(t){let e=t.split("/");if(e.length===0)return[];let[n,...i]=e,r=n.endsWith("?"),s=n.replace(/\?$/,"");if(i.length===0)return r?[s,""]:[s];let o=pS(i.join("/")),a=[];return a.push(...o.map(l=>l===""?s:[s,l].join("/"))),r&&a.push(...o),a.map(l=>t.startsWith("/")&&l===""?"/":l)}function Tb(t){t.sort((e,n)=>e.score!==n.score?n.score-e.score:kb(e.routesMeta.map(i=>i.childrenIndex),n.routesMeta.map(i=>i.childrenIndex)))}const Ab=/^:[\w-]+$/,Cb=3,Rb=2,Pb=1,Db=10,Lb=-2,xv=t=>t==="*";function Ub(t,e){let n=t.split("/"),i=n.length;return n.some(xv)&&(i+=Lb),e&&(i+=Rb),n.filter(r=>!xv(r)).reduce((r,s)=>r+(Ab.test(s)?Cb:s===""?Pb:Db),i)}function kb(t,e){return t.length===e.length&&t.slice(0,-1).every((i,r)=>i===e[r])?t[t.length-1]-e[e.length-1]:0}function Nb(t,e,n){let{routesMeta:i}=t,r={},s="/",o=[];for(let a=0;a<i.length;++a){let l=i[a],c=a===i.length-1,u=s==="/"?e:e.slice(s.length)||"/",d=Ib({path:l.relativePath,caseSensitive:l.caseSensitive,end:c},u),f=l.route;if(!d)return null;Object.assign(r,d.params),o.push({params:r,pathname:so([s,d.pathname]),pathnameBase:Bb(so([s,d.pathnameBase])),route:f}),d.pathnameBase!=="/"&&(s=so([s,d.pathnameBase]))}return o}function Ib(t,e){typeof t=="string"&&(t={path:t,caseSensitive:!1,end:!0});let[n,i]=Fb(t.path,t.caseSensitive,t.end),r=e.match(n);if(!r)return null;let s=r[0],o=s.replace(/(.)\/+$/,"$1"),a=r.slice(1);return{params:i.reduce((c,u,d)=>{let{paramName:f,isOptional:p}=u;if(f==="*"){let y=a[d]||"";o=s.slice(0,s.length-y.length).replace(/(.)\/+$/,"$1")}const g=a[d];return p&&!g?c[f]=void 0:c[f]=(g||"").replace(/%2F/g,"/"),c},{}),pathname:s,pathnameBase:o,pattern:t}}function Fb(t,e,n){e===void 0&&(e=!1),n===void 0&&(n=!0),dS(t==="*"||!t.endsWith("*")||t.endsWith("/*"),'Route path "'+t+'" will be treated as if it were '+('"'+t.replace(/\*$/,"/*")+'" because the `*` character must ')+"always follow a `/` in the pattern. To get rid of this warning, "+('please change the route path to "'+t.replace(/\*$/,"/*")+'".'));let i=[],r="^"+t.replace(/\/*\*?$/,"").replace(/^\/*/,"/").replace(/[\\.*+^${}|()[\]]/g,"\\$&").replace(/\/:([\w-]+)(\?)?/g,(o,a,l)=>(i.push({paramName:a,isOptional:l!=null}),l?"/?([^\\/]+)?":"/([^\\/]+)"));return t.endsWith("*")?(i.push({paramName:"*"}),r+=t==="*"||t==="/*"?"(.*)$":"(?:\\/(.+)|\\/*)$"):n?r+="\\/*$":t!==""&&t!=="/"&&(r+="(?:(?=\\/|$))"),[new RegExp(r,e?void 0:"i"),i]}function Ob(t){try{return t.split("/").map(e=>decodeURIComponent(e).replace(/\//g,"%2F")).join("/")}catch(e){return dS(!1,'The URL path "'+t+'" could not be decoded because it is is a malformed URL segment. This is probably due to a bad percent '+("encoding ("+e+").")),t}}function mS(t,e){if(e==="/")return t;if(!t.toLowerCase().startsWith(e.toLowerCase()))return null;let n=e.endsWith("/")?e.length-1:e.length,i=t.charAt(n);return i&&i!=="/"?null:t.slice(n)||"/"}const zb=t=>t.replace(/\/\/+/g,"/"),so=t=>zb(t.join("/")),Bb=t=>t.replace(/\/+$/,"").replace(/^\/*/,"/");function Vb(t){return t!=null&&typeof t.status=="number"&&typeof t.statusText=="string"&&typeof t.internal=="boolean"&&"data"in t}const gS=["post","put","patch","delete"];new Set(gS);const Hb=["get",...gS];new Set(Hb);/**
 * React Router v6.30.6
 *
 * Copyright (c) Remix Software Inc.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE.md file in the root directory of this source tree.
 *
 * @license MIT
 */function Qc(){return Qc=Object.assign?Object.assign.bind():function(t){for(var e=1;e<arguments.length;e++){var n=arguments[e];for(var i in n)({}).hasOwnProperty.call(n,i)&&(t[i]=n[i])}return t},Qc.apply(null,arguments)}const Gb=P.createContext(null),Wb=P.createContext(null),vS=P.createContext(null),Pu=P.createContext(null),Du=P.createContext({outlet:null,matches:[],isDataRoute:!1}),xS=P.createContext(null);function fm(){return P.useContext(Pu)!=null}function jb(){return fm()||gn(!1),P.useContext(Pu).location}function Xb(t,e){return $b(t,e)}function $b(t,e,n,i){fm()||gn(!1);let{navigator:r}=P.useContext(vS),{matches:s}=P.useContext(Du),o=s[s.length-1],a=o?o.params:{};o&&o.pathname;let l=o?o.pathnameBase:"/";o&&o.route;let c=jb(),u;if(e){var d;let m=typeof e=="string"?Ru(e):e;l==="/"||(d=m.pathname)!=null&&d.startsWith(l)||gn(!1),u=m}else u=c;let f=u.pathname||"/",p=f;if(l!=="/"){let m=l.replace(/^\//,"").split("/");p="/"+f.replace(/^\//,"").split("/").slice(m.length).join("/")}let g=Mb(t,{pathname:p}),y=Qb(g&&g.map(m=>Object.assign({},m,{params:Object.assign({},a,m.params),pathname:so([l,r.encodeLocation?r.encodeLocation(m.pathname).pathname:m.pathname]),pathnameBase:m.pathnameBase==="/"?l:so([l,r.encodeLocation?r.encodeLocation(m.pathnameBase).pathname:m.pathnameBase])})),s,n,i);return e&&y?P.createElement(Pu.Provider,{value:{location:Qc({pathname:"/",search:"",hash:"",state:null,key:"default"},u),navigationType:hr.Pop}},y):y}function Yb(){let t=nT(),e=Vb(t)?t.status+" "+t.statusText:t instanceof Error?t.message:JSON.stringify(t),n=t instanceof Error?t.stack:null,r={padding:"0.5rem",backgroundColor:"rgba(200,200,200, 0.5)"};return P.createElement(P.Fragment,null,P.createElement("h2",null,"Unexpected Application Error!"),P.createElement("h3",{style:{fontStyle:"italic"}},e),n?P.createElement("pre",{style:r},n):null,null)}const Kb=P.createElement(Yb,null);class qb extends P.Component{constructor(e){super(e),this.state={location:e.location,revalidation:e.revalidation,error:e.error}}static getDerivedStateFromError(e){return{error:e}}static getDerivedStateFromProps(e,n){return n.location!==e.location||n.revalidation!=="idle"&&e.revalidation==="idle"?{error:e.error,location:e.location,revalidation:e.revalidation}:{error:e.error!==void 0?e.error:n.error,location:n.location,revalidation:e.revalidation||n.revalidation}}componentDidCatch(e,n){console.error("React Router caught the following error during render",e,n)}render(){return this.state.error!==void 0?P.createElement(Du.Provider,{value:this.props.routeContext},P.createElement(xS.Provider,{value:this.state.error,children:this.props.component})):this.props.children}}function Zb(t){let{routeContext:e,match:n,children:i}=t,r=P.useContext(Gb);return r&&r.static&&r.staticContext&&(n.route.errorElement||n.route.ErrorBoundary)&&(r.staticContext._deepestRenderedBoundaryId=n.route.id),P.createElement(Du.Provider,{value:e},i)}function Qb(t,e,n,i){var r;if(e===void 0&&(e=[]),n===void 0&&(n=null),i===void 0&&(i=null),t==null){var s;if(!n)return null;if(n.errors)t=n.matches;else if((s=i)!=null&&s.v7_partialHydration&&e.length===0&&!n.initialized&&n.matches.length>0)t=n.matches;else return null}let o=t,a=(r=n)==null?void 0:r.errors;if(a!=null){let u=o.findIndex(d=>d.route.id&&(a==null?void 0:a[d.route.id])!==void 0);u>=0||gn(!1),o=o.slice(0,Math.min(o.length,u+1))}let l=!1,c=-1;if(n&&i&&i.v7_partialHydration)for(let u=0;u<o.length;u++){let d=o[u];if((d.route.HydrateFallback||d.route.hydrateFallbackElement)&&(c=u),d.route.id){let{loaderData:f,errors:p}=n,g=d.route.loader&&f[d.route.id]===void 0&&(!p||p[d.route.id]===void 0);if(d.route.lazy||g){l=!0,c>=0?o=o.slice(0,c+1):o=[o[0]];break}}}return o.reduceRight((u,d,f)=>{let p,g=!1,y=null,m=null;n&&(p=a&&d.route.id?a[d.route.id]:void 0,y=d.route.errorElement||Kb,l&&(c<0&&f===0?(iT("route-fallback"),g=!0,m=null):c===f&&(g=!0,m=d.route.hydrateFallbackElement||null)));let h=e.concat(o.slice(0,f+1)),x=()=>{let v;return p?v=y:g?v=m:d.route.Component?v=P.createElement(d.route.Component,null):d.route.element?v=d.route.element:v=u,P.createElement(Zb,{match:d,routeContext:{outlet:u,matches:h,isDataRoute:n!=null},children:v})};return n&&(d.route.ErrorBoundary||d.route.errorElement||f===0)?P.createElement(qb,{location:n.location,revalidation:n.revalidation,component:y,error:p,children:x(),routeContext:{outlet:null,matches:h,isDataRoute:!0}}):x()},null)}var yS=function(t){return t.UseBlocker="useBlocker",t.UseLoaderData="useLoaderData",t.UseActionData="useActionData",t.UseRouteError="useRouteError",t.UseNavigation="useNavigation",t.UseRouteLoaderData="useRouteLoaderData",t.UseMatches="useMatches",t.UseRevalidator="useRevalidator",t.UseNavigateStable="useNavigate",t.UseRouteId="useRouteId",t}(yS||{});function Jb(t){let e=P.useContext(Wb);return e||gn(!1),e}function eT(t){let e=P.useContext(Du);return e||gn(!1),e}function tT(t){let e=eT(),n=e.matches[e.matches.length-1];return n.route.id||gn(!1),n.route.id}function nT(){var t;let e=P.useContext(xS),n=Jb(yS.UseRouteError),i=tT();return e!==void 0?e:(t=n.errors)==null?void 0:t[i]}const yv={};function iT(t,e,n){yv[t]||(yv[t]=!0)}function rT(t,e){t==null||t.v7_startTransition,t==null||t.v7_relativeSplatPath}function _S(t){gn(!1)}function sT(t){let{basename:e="/",children:n=null,location:i,navigationType:r=hr.Pop,navigator:s,static:o=!1,future:a}=t;fm()&&gn(!1);let l=e.replace(/^\/*/,"/"),c=P.useMemo(()=>({basename:l,navigator:s,static:o,future:Qc({v7_relativeSplatPath:!1},a)}),[l,a,s,o]);typeof i=="string"&&(i=Ru(i));let{pathname:u="/",search:d="",hash:f="",state:p=null,key:g="default"}=i,y=P.useMemo(()=>{let m=mS(u,l);return m==null?null:{location:{pathname:m,search:d,hash:f,state:p,key:g},navigationType:r}},[l,u,d,f,p,g,r]);return y==null?null:P.createElement(vS.Provider,{value:c},P.createElement(Pu.Provider,{children:n,value:y}))}function oT(t){let{children:e,location:n}=t;return Xb(lh(e),n)}new Promise(()=>{});function lh(t,e){e===void 0&&(e=[]);let n=[];return P.Children.forEach(t,(i,r)=>{if(!P.isValidElement(i))return;let s=[...e,r];if(i.type===P.Fragment){n.push.apply(n,lh(i.props.children,s));return}i.type!==_S&&gn(!1),!i.props.index||!i.props.children||gn(!1);let o={id:i.props.id||s.join("-"),caseSensitive:i.props.caseSensitive,element:i.props.element,Component:i.props.Component,index:i.props.index,path:i.props.path,loader:i.props.loader,action:i.props.action,errorElement:i.props.errorElement,ErrorBoundary:i.props.ErrorBoundary,hasErrorBoundary:i.props.ErrorBoundary!=null||i.props.errorElement!=null,shouldRevalidate:i.props.shouldRevalidate,handle:i.props.handle,lazy:i.props.lazy};i.props.children&&(o.children=lh(i.props.children,s)),n.push(o)}),n}/**
 * React Router DOM v6.30.6
 *
 * Copyright (c) Remix Software Inc.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE.md file in the root directory of this source tree.
 *
 * @license MIT
 */const aT="6";try{window.__reactRouterVersion=aT}catch{}const lT="startTransition",_v=uE[lT];function cT(t){let{basename:e,children:n,future:i,window:r}=t,s=P.useRef();s.current==null&&(s.current=Sb({window:r,v5Compat:!0}));let o=s.current,[a,l]=P.useState({action:o.action,location:o.location}),{v7_startTransition:c}=i||{},u=P.useCallback(d=>{c&&_v?_v(()=>l(d)):l(d)},[l,c]);return P.useLayoutEffect(()=>o.listen(u),[o,u]),P.useEffect(()=>rT(i),[i]),P.createElement(sT,{basename:e,children:n,location:a.location,navigationType:a.action,navigator:o,future:i})}var Sv;(function(t){t.UseScrollRestoration="useScrollRestoration",t.UseSubmit="useSubmit",t.UseSubmitFetcher="useSubmitFetcher",t.UseFetcher="useFetcher",t.useViewTransitionState="useViewTransitionState"})(Sv||(Sv={}));var wv;(function(t){t.UseFetcher="useFetcher",t.UseFetchers="useFetchers",t.UseScrollRestoration="useScrollRestoration"})(wv||(wv={}));const hm=P.createContext({transformPagePoint:t=>t,isStatic:!1,reducedMotion:"never"}),Lu=P.createContext({}),Uu=P.createContext(null),ku=typeof document<"u",Nu=ku?P.useLayoutEffect:P.useEffect,SS=P.createContext({strict:!1}),pm=t=>t.replace(/([a-z])([A-Z])/g,"$1-$2").toLowerCase(),uT="framerAppearId",wS="data-"+pm(uT);function dT(t,e,n,i){const{visualElement:r}=P.useContext(Lu),s=P.useContext(SS),o=P.useContext(Uu),a=P.useContext(hm).reducedMotion,l=P.useRef();i=i||s.renderer,!l.current&&i&&(l.current=i(t,{visualState:e,parent:r,props:n,presenceContext:o,blockInitialAnimation:o?o.initial===!1:!1,reducedMotionConfig:a}));const c=l.current;P.useInsertionEffect(()=>{c&&c.update(n,o)});const u=P.useRef(!!(n[wS]&&!window.HandoffComplete));return Nu(()=>{c&&(c.render(),u.current&&c.animationState&&c.animationState.animateChanges())}),P.useEffect(()=>{c&&(c.updateFeatures(),!u.current&&c.animationState&&c.animationState.animateChanges(),u.current&&(u.current=!1,window.HandoffComplete=!0))}),c}function Ys(t){return t&&typeof t=="object"&&Object.prototype.hasOwnProperty.call(t,"current")}function fT(t,e,n){return P.useCallback(i=>{i&&t.mount&&t.mount(i),e&&(i?e.mount(i):e.unmount()),n&&(typeof n=="function"?n(i):Ys(n)&&(n.current=i))},[e])}function Ba(t){return typeof t=="string"||Array.isArray(t)}function Iu(t){return t!==null&&typeof t=="object"&&typeof t.start=="function"}const mm=["animate","whileInView","whileFocus","whileHover","whileTap","whileDrag","exit"],gm=["initial",...mm];function Fu(t){return Iu(t.animate)||gm.some(e=>Ba(t[e]))}function ES(t){return!!(Fu(t)||t.variants)}function hT(t,e){if(Fu(t)){const{initial:n,animate:i}=t;return{initial:n===!1||Ba(n)?n:void 0,animate:Ba(i)?i:void 0}}return t.inherit!==!1?e:{}}function pT(t){const{initial:e,animate:n}=hT(t,P.useContext(Lu));return P.useMemo(()=>({initial:e,animate:n}),[Ev(e),Ev(n)])}function Ev(t){return Array.isArray(t)?t.join(" "):t}const Mv={animation:["animate","variants","whileHover","whileTap","exit","whileInView","whileFocus","whileDrag"],exit:["exit"],drag:["drag","dragControls"],focus:["whileFocus"],hover:["whileHover","onHoverStart","onHoverEnd"],tap:["whileTap","onTap","onTapStart","onTapCancel"],pan:["onPan","onPanStart","onPanSessionStart","onPanEnd"],inView:["whileInView","onViewportEnter","onViewportLeave"],layout:["layout","layoutId"]},Va={};for(const t in Mv)Va[t]={isEnabled:e=>Mv[t].some(n=>!!e[n])};function mT(t){for(const e in t)Va[e]={...Va[e],...t[e]}}const vm=P.createContext({}),MS=P.createContext({}),gT=Symbol.for("motionComponentSymbol");function vT({preloadedFeatures:t,createVisualElement:e,useRender:n,useVisualState:i,Component:r}){t&&mT(t);function s(a,l){let c;const u={...P.useContext(hm),...a,layoutId:xT(a)},{isStatic:d}=u,f=pT(a),p=i(a,d);if(!d&&ku){f.visualElement=dT(r,p,u,e);const g=P.useContext(MS),y=P.useContext(SS).strict;f.visualElement&&(c=f.visualElement.loadFeatures(u,y,t,g))}return P.createElement(Lu.Provider,{value:f},c&&f.visualElement?P.createElement(c,{visualElement:f.visualElement,...u}):null,n(r,a,fT(p,f.visualElement,l),p,d,f.visualElement))}const o=P.forwardRef(s);return o[gT]=r,o}function xT({layoutId:t}){const e=P.useContext(vm).id;return e&&t!==void 0?e+"-"+t:t}function yT(t){function e(i,r={}){return vT(t(i,r))}if(typeof Proxy>"u")return e;const n=new Map;return new Proxy(e,{get:(i,r)=>(n.has(r)||n.set(r,e(r)),n.get(r))})}const _T=["animate","circle","defs","desc","ellipse","g","image","line","filter","marker","mask","metadata","path","pattern","polygon","polyline","rect","stop","switch","symbol","svg","text","tspan","use","view"];function xm(t){return typeof t!="string"||t.includes("-")?!1:!!(_T.indexOf(t)>-1||/[A-Z]/.test(t))}const Jc={};function ST(t){Object.assign(Jc,t)}const qa=["transformPerspective","x","y","z","translateX","translateY","translateZ","scale","scaleX","scaleY","rotate","rotateX","rotateY","rotateZ","skew","skewX","skewY"],xs=new Set(qa);function bS(t,{layout:e,layoutId:n}){return xs.has(t)||t.startsWith("origin")||(e||n!==void 0)&&(!!Jc[t]||t==="opacity")}const Zt=t=>!!(t&&t.getVelocity),wT={x:"translateX",y:"translateY",z:"translateZ",transformPerspective:"perspective"},ET=qa.length;function MT(t,{enableHardwareAcceleration:e=!0,allowTransformNone:n=!0},i,r){let s="";for(let o=0;o<ET;o++){const a=qa[o];if(t[a]!==void 0){const l=wT[a]||a;s+=`${l}(${t[a]}) `}}return e&&!t.z&&(s+="translateZ(0)"),s=s.trim(),r?s=r(t,i?"":s):n&&i&&(s="none"),s}const TS=t=>e=>typeof e=="string"&&e.startsWith(t),AS=TS("--"),ch=TS("var(--"),bT=/var\s*\(\s*--[\w-]+(\s*,\s*(?:(?:[^)(]|\((?:[^)(]+|\([^)(]*\))*\))*)+)?\s*\)/g,TT=(t,e)=>e&&typeof t=="number"?e.transform(t):t,Rr=(t,e,n)=>Math.min(Math.max(n,t),e),ys={test:t=>typeof t=="number",parse:parseFloat,transform:t=>t},ma={...ys,transform:t=>Rr(0,1,t)},Tl={...ys,default:1},ga=t=>Math.round(t*1e5)/1e5,Ou=/(-)?([\d]*\.?[\d])+/g,CS=/(#[0-9a-f]{3,8}|(rgb|hsl)a?\((-?[\d\.]+%?[,\s]+){2}(-?[\d\.]+%?)\s*[\,\/]?\s*[\d\.]*%?\))/gi,AT=/^(#[0-9a-f]{3,8}|(rgb|hsl)a?\((-?[\d\.]+%?[,\s]+){2}(-?[\d\.]+%?)\s*[\,\/]?\s*[\d\.]*%?\))$/i;function Za(t){return typeof t=="string"}const Qa=t=>({test:e=>Za(e)&&e.endsWith(t)&&e.split(" ").length===1,parse:parseFloat,transform:e=>`${e}${t}`}),ir=Qa("deg"),fi=Qa("%"),ze=Qa("px"),CT=Qa("vh"),RT=Qa("vw"),bv={...fi,parse:t=>fi.parse(t)/100,transform:t=>fi.transform(t*100)},Tv={...ys,transform:Math.round},RS={borderWidth:ze,borderTopWidth:ze,borderRightWidth:ze,borderBottomWidth:ze,borderLeftWidth:ze,borderRadius:ze,radius:ze,borderTopLeftRadius:ze,borderTopRightRadius:ze,borderBottomRightRadius:ze,borderBottomLeftRadius:ze,width:ze,maxWidth:ze,height:ze,maxHeight:ze,size:ze,top:ze,right:ze,bottom:ze,left:ze,padding:ze,paddingTop:ze,paddingRight:ze,paddingBottom:ze,paddingLeft:ze,margin:ze,marginTop:ze,marginRight:ze,marginBottom:ze,marginLeft:ze,rotate:ir,rotateX:ir,rotateY:ir,rotateZ:ir,scale:Tl,scaleX:Tl,scaleY:Tl,scaleZ:Tl,skew:ir,skewX:ir,skewY:ir,distance:ze,translateX:ze,translateY:ze,translateZ:ze,x:ze,y:ze,z:ze,perspective:ze,transformPerspective:ze,opacity:ma,originX:bv,originY:bv,originZ:ze,zIndex:Tv,fillOpacity:ma,strokeOpacity:ma,numOctaves:Tv};function ym(t,e,n,i){const{style:r,vars:s,transform:o,transformOrigin:a}=t;let l=!1,c=!1,u=!0;for(const d in e){const f=e[d];if(AS(d)){s[d]=f;continue}const p=RS[d],g=TT(f,p);if(xs.has(d)){if(l=!0,o[d]=g,!u)continue;f!==(p.default||0)&&(u=!1)}else d.startsWith("origin")?(c=!0,a[d]=g):r[d]=g}if(e.transform||(l||i?r.transform=MT(t.transform,n,u,i):r.transform&&(r.transform="none")),c){const{originX:d="50%",originY:f="50%",originZ:p=0}=a;r.transformOrigin=`${d} ${f} ${p}`}}const _m=()=>({style:{},transform:{},transformOrigin:{},vars:{}});function PS(t,e,n){for(const i in e)!Zt(e[i])&&!bS(i,n)&&(t[i]=e[i])}function PT({transformTemplate:t},e,n){return P.useMemo(()=>{const i=_m();return ym(i,e,{enableHardwareAcceleration:!n},t),Object.assign({},i.vars,i.style)},[e])}function DT(t,e,n){const i=t.style||{},r={};return PS(r,i,t),Object.assign(r,PT(t,e,n)),t.transformValues?t.transformValues(r):r}function LT(t,e,n){const i={},r=DT(t,e,n);return t.drag&&t.dragListener!==!1&&(i.draggable=!1,r.userSelect=r.WebkitUserSelect=r.WebkitTouchCallout="none",r.touchAction=t.drag===!0?"none":`pan-${t.drag==="x"?"y":"x"}`),t.tabIndex===void 0&&(t.onTap||t.onTapStart||t.whileTap)&&(i.tabIndex=0),i.style=r,i}const UT=new Set(["animate","exit","variants","initial","style","values","variants","transition","transformTemplate","transformValues","custom","inherit","onBeforeLayoutMeasure","onAnimationStart","onAnimationComplete","onUpdate","onDragStart","onDrag","onDragEnd","onMeasureDragConstraints","onDirectionLock","onDragTransitionEnd","_dragX","_dragY","onHoverStart","onHoverEnd","onViewportEnter","onViewportLeave","globalTapTarget","ignoreStrict","viewport"]);function eu(t){return t.startsWith("while")||t.startsWith("drag")&&t!=="draggable"||t.startsWith("layout")||t.startsWith("onTap")||t.startsWith("onPan")||t.startsWith("onLayout")||UT.has(t)}let DS=t=>!eu(t);function kT(t){t&&(DS=e=>e.startsWith("on")?!eu(e):t(e))}try{kT(require("@emotion/is-prop-valid").default)}catch{}function NT(t,e,n){const i={};for(const r in t)r==="values"&&typeof t.values=="object"||(DS(r)||n===!0&&eu(r)||!e&&!eu(r)||t.draggable&&r.startsWith("onDrag"))&&(i[r]=t[r]);return i}function Av(t,e,n){return typeof t=="string"?t:ze.transform(e+n*t)}function IT(t,e,n){const i=Av(e,t.x,t.width),r=Av(n,t.y,t.height);return`${i} ${r}`}const FT={offset:"stroke-dashoffset",array:"stroke-dasharray"},OT={offset:"strokeDashoffset",array:"strokeDasharray"};function zT(t,e,n=1,i=0,r=!0){t.pathLength=1;const s=r?FT:OT;t[s.offset]=ze.transform(-i);const o=ze.transform(e),a=ze.transform(n);t[s.array]=`${o} ${a}`}function Sm(t,{attrX:e,attrY:n,attrScale:i,originX:r,originY:s,pathLength:o,pathSpacing:a=1,pathOffset:l=0,...c},u,d,f){if(ym(t,c,u,f),d){t.style.viewBox&&(t.attrs.viewBox=t.style.viewBox);return}t.attrs=t.style,t.style={};const{attrs:p,style:g,dimensions:y}=t;p.transform&&(y&&(g.transform=p.transform),delete p.transform),y&&(r!==void 0||s!==void 0||g.transform)&&(g.transformOrigin=IT(y,r!==void 0?r:.5,s!==void 0?s:.5)),e!==void 0&&(p.x=e),n!==void 0&&(p.y=n),i!==void 0&&(p.scale=i),o!==void 0&&zT(p,o,a,l,!1)}const LS=()=>({..._m(),attrs:{}}),wm=t=>typeof t=="string"&&t.toLowerCase()==="svg";function BT(t,e,n,i){const r=P.useMemo(()=>{const s=LS();return Sm(s,e,{enableHardwareAcceleration:!1},wm(i),t.transformTemplate),{...s.attrs,style:{...s.style}}},[e]);if(t.style){const s={};PS(s,t.style,t),r.style={...s,...r.style}}return r}function VT(t=!1){return(n,i,r,{latestValues:s},o)=>{const l=(xm(n)?BT:LT)(i,s,o,n),u={...NT(i,typeof n=="string",t),...l,ref:r},{children:d}=i,f=P.useMemo(()=>Zt(d)?d.get():d,[d]);return P.createElement(n,{...u,children:f})}}function US(t,{style:e,vars:n},i,r){Object.assign(t.style,e,r&&r.getProjectionStyles(i));for(const s in n)t.style.setProperty(s,n[s])}const kS=new Set(["baseFrequency","diffuseConstant","kernelMatrix","kernelUnitLength","keySplines","keyTimes","limitingConeAngle","markerHeight","markerWidth","numOctaves","targetX","targetY","surfaceScale","specularConstant","specularExponent","stdDeviation","tableValues","viewBox","gradientTransform","pathLength","startOffset","textLength","lengthAdjust"]);function NS(t,e,n,i){US(t,e,void 0,i);for(const r in e.attrs)t.setAttribute(kS.has(r)?r:pm(r),e.attrs[r])}function Em(t,e){const{style:n}=t,i={};for(const r in n)(Zt(n[r])||e.style&&Zt(e.style[r])||bS(r,t))&&(i[r]=n[r]);return i}function IS(t,e){const n=Em(t,e);for(const i in t)if(Zt(t[i])||Zt(e[i])){const r=qa.indexOf(i)!==-1?"attr"+i.charAt(0).toUpperCase()+i.substring(1):i;n[r]=t[i]}return n}function Mm(t,e,n,i={},r={}){return typeof e=="function"&&(e=e(n!==void 0?n:t.custom,i,r)),typeof e=="string"&&(e=t.variants&&t.variants[e]),typeof e=="function"&&(e=e(n!==void 0?n:t.custom,i,r)),e}function zu(t){const e=P.useRef(null);return e.current===null&&(e.current=t()),e.current}const tu=t=>Array.isArray(t),HT=t=>!!(t&&typeof t=="object"&&t.mix&&t.toValue),GT=t=>tu(t)?t[t.length-1]||0:t;function yc(t){const e=Zt(t)?t.get():t;return HT(e)?e.toValue():e}function WT({scrapeMotionValuesFromProps:t,createRenderState:e,onMount:n},i,r,s){const o={latestValues:jT(i,r,s,t),renderState:e()};return n&&(o.mount=a=>n(i,a,o)),o}const FS=t=>(e,n)=>{const i=P.useContext(Lu),r=P.useContext(Uu),s=()=>WT(t,e,i,r);return n?s():zu(s)};function jT(t,e,n,i){const r={},s=i(t,{});for(const f in s)r[f]=yc(s[f]);let{initial:o,animate:a}=t;const l=Fu(t),c=ES(t);e&&c&&!l&&t.inherit!==!1&&(o===void 0&&(o=e.initial),a===void 0&&(a=e.animate));let u=n?n.initial===!1:!1;u=u||o===!1;const d=u?a:o;return d&&typeof d!="boolean"&&!Iu(d)&&(Array.isArray(d)?d:[d]).forEach(p=>{const g=Mm(t,p);if(!g)return;const{transitionEnd:y,transition:m,...h}=g;for(const x in h){let v=h[x];if(Array.isArray(v)){const _=u?v.length-1:0;v=v[_]}v!==null&&(r[x]=v)}for(const x in y)r[x]=y[x]}),r}const At=t=>t;class Cv{constructor(){this.order=[],this.scheduled=new Set}add(e){if(!this.scheduled.has(e))return this.scheduled.add(e),this.order.push(e),!0}remove(e){const n=this.order.indexOf(e);n!==-1&&(this.order.splice(n,1),this.scheduled.delete(e))}clear(){this.order.length=0,this.scheduled.clear()}}function XT(t){let e=new Cv,n=new Cv,i=0,r=!1,s=!1;const o=new WeakSet,a={schedule:(l,c=!1,u=!1)=>{const d=u&&r,f=d?e:n;return c&&o.add(l),f.add(l)&&d&&r&&(i=e.order.length),l},cancel:l=>{n.remove(l),o.delete(l)},process:l=>{if(r){s=!0;return}if(r=!0,[e,n]=[n,e],n.clear(),i=e.order.length,i)for(let c=0;c<i;c++){const u=e.order[c];u(l),o.has(u)&&(a.schedule(u),t())}r=!1,s&&(s=!1,a.process(l))}};return a}const Al=["prepare","read","update","preRender","render","postRender"],$T=40;function YT(t,e){let n=!1,i=!0;const r={delta:0,timestamp:0,isProcessing:!1},s=Al.reduce((d,f)=>(d[f]=XT(()=>n=!0),d),{}),o=d=>s[d].process(r),a=()=>{const d=performance.now();n=!1,r.delta=i?1e3/60:Math.max(Math.min(d-r.timestamp,$T),1),r.timestamp=d,r.isProcessing=!0,Al.forEach(o),r.isProcessing=!1,n&&e&&(i=!1,t(a))},l=()=>{n=!0,i=!0,r.isProcessing||t(a)};return{schedule:Al.reduce((d,f)=>{const p=s[f];return d[f]=(g,y=!1,m=!1)=>(n||l(),p.schedule(g,y,m)),d},{}),cancel:d=>Al.forEach(f=>s[f].cancel(d)),state:r,steps:s}}const{schedule:ct,cancel:ii,state:Yt,steps:Sd}=YT(typeof requestAnimationFrame<"u"?requestAnimationFrame:At,!0),KT={useVisualState:FS({scrapeMotionValuesFromProps:IS,createRenderState:LS,onMount:(t,e,{renderState:n,latestValues:i})=>{ct.read(()=>{try{n.dimensions=typeof e.getBBox=="function"?e.getBBox():e.getBoundingClientRect()}catch{n.dimensions={x:0,y:0,width:0,height:0}}}),ct.render(()=>{Sm(n,i,{enableHardwareAcceleration:!1},wm(e.tagName),t.transformTemplate),NS(e,n)})}})},qT={useVisualState:FS({scrapeMotionValuesFromProps:Em,createRenderState:_m})};function ZT(t,{forwardMotionProps:e=!1},n,i){return{...xm(t)?KT:qT,preloadedFeatures:n,useRender:VT(e),createVisualElement:i,Component:t}}function Pi(t,e,n,i={passive:!0}){return t.addEventListener(e,n,i),()=>t.removeEventListener(e,n)}const OS=t=>t.pointerType==="mouse"?typeof t.button!="number"||t.button<=0:t.isPrimary!==!1;function Bu(t,e="page"){return{point:{x:t[e+"X"],y:t[e+"Y"]}}}const QT=t=>e=>OS(e)&&t(e,Bu(e));function Ni(t,e,n,i){return Pi(t,e,QT(n),i)}const JT=(t,e)=>n=>e(t(n)),Er=(...t)=>t.reduce(JT);function zS(t){let e=null;return()=>{const n=()=>{e=null};return e===null?(e=t,n):!1}}const Rv=zS("dragHorizontal"),Pv=zS("dragVertical");function BS(t){let e=!1;if(t==="y")e=Pv();else if(t==="x")e=Rv();else{const n=Rv(),i=Pv();n&&i?e=()=>{n(),i()}:(n&&n(),i&&i())}return e}function VS(){const t=BS(!0);return t?(t(),!1):!0}class Nr{constructor(e){this.isMounted=!1,this.node=e}update(){}}function Dv(t,e){const n="pointer"+(e?"enter":"leave"),i="onHover"+(e?"Start":"End"),r=(s,o)=>{if(s.pointerType==="touch"||VS())return;const a=t.getProps();t.animationState&&a.whileHover&&t.animationState.setActive("whileHover",e),a[i]&&ct.update(()=>a[i](s,o))};return Ni(t.current,n,r,{passive:!t.getProps()[i]})}class eA extends Nr{mount(){this.unmount=Er(Dv(this.node,!0),Dv(this.node,!1))}unmount(){}}class tA extends Nr{constructor(){super(...arguments),this.isActive=!1}onFocus(){let e=!1;try{e=this.node.current.matches(":focus-visible")}catch{e=!0}!e||!this.node.animationState||(this.node.animationState.setActive("whileFocus",!0),this.isActive=!0)}onBlur(){!this.isActive||!this.node.animationState||(this.node.animationState.setActive("whileFocus",!1),this.isActive=!1)}mount(){this.unmount=Er(Pi(this.node.current,"focus",()=>this.onFocus()),Pi(this.node.current,"blur",()=>this.onBlur()))}unmount(){}}const HS=(t,e)=>e?t===e?!0:HS(t,e.parentElement):!1;function wd(t,e){if(!e)return;const n=new PointerEvent("pointer"+t);e(n,Bu(n))}class nA extends Nr{constructor(){super(...arguments),this.removeStartListeners=At,this.removeEndListeners=At,this.removeAccessibleListeners=At,this.startPointerPress=(e,n)=>{if(this.isPressing)return;this.removeEndListeners();const i=this.node.getProps(),s=Ni(window,"pointerup",(a,l)=>{if(!this.checkPressEnd())return;const{onTap:c,onTapCancel:u,globalTapTarget:d}=this.node.getProps();ct.update(()=>{!d&&!HS(this.node.current,a.target)?u&&u(a,l):c&&c(a,l)})},{passive:!(i.onTap||i.onPointerUp)}),o=Ni(window,"pointercancel",(a,l)=>this.cancelPress(a,l),{passive:!(i.onTapCancel||i.onPointerCancel)});this.removeEndListeners=Er(s,o),this.startPress(e,n)},this.startAccessiblePress=()=>{const e=s=>{if(s.key!=="Enter"||this.isPressing)return;const o=a=>{a.key!=="Enter"||!this.checkPressEnd()||wd("up",(l,c)=>{const{onTap:u}=this.node.getProps();u&&ct.update(()=>u(l,c))})};this.removeEndListeners(),this.removeEndListeners=Pi(this.node.current,"keyup",o),wd("down",(a,l)=>{this.startPress(a,l)})},n=Pi(this.node.current,"keydown",e),i=()=>{this.isPressing&&wd("cancel",(s,o)=>this.cancelPress(s,o))},r=Pi(this.node.current,"blur",i);this.removeAccessibleListeners=Er(n,r)}}startPress(e,n){this.isPressing=!0;const{onTapStart:i,whileTap:r}=this.node.getProps();r&&this.node.animationState&&this.node.animationState.setActive("whileTap",!0),i&&ct.update(()=>i(e,n))}checkPressEnd(){return this.removeEndListeners(),this.isPressing=!1,this.node.getProps().whileTap&&this.node.animationState&&this.node.animationState.setActive("whileTap",!1),!VS()}cancelPress(e,n){if(!this.checkPressEnd())return;const{onTapCancel:i}=this.node.getProps();i&&ct.update(()=>i(e,n))}mount(){const e=this.node.getProps(),n=Ni(e.globalTapTarget?window:this.node.current,"pointerdown",this.startPointerPress,{passive:!(e.onTapStart||e.onPointerStart)}),i=Pi(this.node.current,"focus",this.startAccessiblePress);this.removeStartListeners=Er(n,i)}unmount(){this.removeStartListeners(),this.removeEndListeners(),this.removeAccessibleListeners()}}const uh=new WeakMap,Ed=new WeakMap,iA=t=>{const e=uh.get(t.target);e&&e(t)},rA=t=>{t.forEach(iA)};function sA({root:t,...e}){const n=t||document;Ed.has(n)||Ed.set(n,{});const i=Ed.get(n),r=JSON.stringify(e);return i[r]||(i[r]=new IntersectionObserver(rA,{root:t,...e})),i[r]}function oA(t,e,n){const i=sA(e);return uh.set(t,n),i.observe(t),()=>{uh.delete(t),i.unobserve(t)}}const aA={some:0,all:1};class lA extends Nr{constructor(){super(...arguments),this.hasEnteredView=!1,this.isInView=!1}startObserver(){this.unmount();const{viewport:e={}}=this.node.getProps(),{root:n,margin:i,amount:r="some",once:s}=e,o={root:n?n.current:void 0,rootMargin:i,threshold:typeof r=="number"?r:aA[r]},a=l=>{const{isIntersecting:c}=l;if(this.isInView===c||(this.isInView=c,s&&!c&&this.hasEnteredView))return;c&&(this.hasEnteredView=!0),this.node.animationState&&this.node.animationState.setActive("whileInView",c);const{onViewportEnter:u,onViewportLeave:d}=this.node.getProps(),f=c?u:d;f&&f(l)};return oA(this.node.current,o,a)}mount(){this.startObserver()}update(){if(typeof IntersectionObserver>"u")return;const{props:e,prevProps:n}=this.node;["amount","margin","root"].some(cA(e,n))&&this.startObserver()}unmount(){}}function cA({viewport:t={}},{viewport:e={}}={}){return n=>t[n]!==e[n]}const uA={inView:{Feature:lA},tap:{Feature:nA},focus:{Feature:tA},hover:{Feature:eA}};function GS(t,e){if(!Array.isArray(e))return!1;const n=e.length;if(n!==t.length)return!1;for(let i=0;i<n;i++)if(e[i]!==t[i])return!1;return!0}function dA(t){const e={};return t.values.forEach((n,i)=>e[i]=n.get()),e}function fA(t){const e={};return t.values.forEach((n,i)=>e[i]=n.getVelocity()),e}function Vu(t,e,n){const i=t.getProps();return Mm(i,e,n!==void 0?n:i.custom,dA(t),fA(t))}let bm=At;const Mr=t=>t*1e3,hi=t=>t/1e3,hA={current:!1},WS=t=>Array.isArray(t)&&typeof t[0]=="number";function jS(t){return!!(!t||typeof t=="string"&&XS[t]||WS(t)||Array.isArray(t)&&t.every(jS))}const ia=([t,e,n,i])=>`cubic-bezier(${t}, ${e}, ${n}, ${i})`,XS={linear:"linear",ease:"ease",easeIn:"ease-in",easeOut:"ease-out",easeInOut:"ease-in-out",circIn:ia([0,.65,.55,1]),circOut:ia([.55,0,1,.45]),backIn:ia([.31,.01,.66,-.59]),backOut:ia([.33,1.53,.69,.99])};function $S(t){if(t)return WS(t)?ia(t):Array.isArray(t)?t.map($S):XS[t]}function pA(t,e,n,{delay:i=0,duration:r,repeat:s=0,repeatType:o="loop",ease:a,times:l}={}){const c={[e]:n};l&&(c.offset=l);const u=$S(a);return Array.isArray(u)&&(c.easing=u),t.animate(c,{delay:i,duration:r,easing:Array.isArray(u)?"linear":u,fill:"both",iterations:s+1,direction:o==="reverse"?"alternate":"normal"})}function mA(t,{repeat:e,repeatType:n="loop"}){const i=e&&n!=="loop"&&e%2===1?0:t.length-1;return t[i]}const YS=(t,e,n)=>(((1-3*n+3*e)*t+(3*n-6*e))*t+3*e)*t,gA=1e-7,vA=12;function xA(t,e,n,i,r){let s,o,a=0;do o=e+(n-e)/2,s=YS(o,i,r)-t,s>0?n=o:e=o;while(Math.abs(s)>gA&&++a<vA);return o}function Ja(t,e,n,i){if(t===e&&n===i)return At;const r=s=>xA(s,0,1,t,n);return s=>s===0||s===1?s:YS(r(s),e,i)}const yA=Ja(.42,0,1,1),_A=Ja(0,0,.58,1),KS=Ja(.42,0,.58,1),qS=t=>Array.isArray(t)&&typeof t[0]!="number",ZS=t=>e=>e<=.5?t(2*e)/2:(2-t(2*(1-e)))/2,QS=t=>e=>1-t(1-e),Tm=t=>1-Math.sin(Math.acos(t)),JS=QS(Tm),SA=ZS(Tm),e1=Ja(.33,1.53,.69,.99),Am=QS(e1),wA=ZS(Am),EA=t=>(t*=2)<1?.5*Am(t):.5*(2-Math.pow(2,-10*(t-1))),MA={linear:At,easeIn:yA,easeInOut:KS,easeOut:_A,circIn:Tm,circInOut:SA,circOut:JS,backIn:Am,backInOut:wA,backOut:e1,anticipate:EA},Lv=t=>{if(Array.isArray(t)){bm(t.length===4);const[e,n,i,r]=t;return Ja(e,n,i,r)}else if(typeof t=="string")return MA[t];return t},Cm=(t,e)=>n=>!!(Za(n)&&AT.test(n)&&n.startsWith(t)||e&&Object.prototype.hasOwnProperty.call(n,e)),t1=(t,e,n)=>i=>{if(!Za(i))return i;const[r,s,o,a]=i.match(Ou);return{[t]:parseFloat(r),[e]:parseFloat(s),[n]:parseFloat(o),alpha:a!==void 0?parseFloat(a):1}},bA=t=>Rr(0,255,t),Md={...ys,transform:t=>Math.round(bA(t))},ns={test:Cm("rgb","red"),parse:t1("red","green","blue"),transform:({red:t,green:e,blue:n,alpha:i=1})=>"rgba("+Md.transform(t)+", "+Md.transform(e)+", "+Md.transform(n)+", "+ga(ma.transform(i))+")"};function TA(t){let e="",n="",i="",r="";return t.length>5?(e=t.substring(1,3),n=t.substring(3,5),i=t.substring(5,7),r=t.substring(7,9)):(e=t.substring(1,2),n=t.substring(2,3),i=t.substring(3,4),r=t.substring(4,5),e+=e,n+=n,i+=i,r+=r),{red:parseInt(e,16),green:parseInt(n,16),blue:parseInt(i,16),alpha:r?parseInt(r,16)/255:1}}const dh={test:Cm("#"),parse:TA,transform:ns.transform},Ks={test:Cm("hsl","hue"),parse:t1("hue","saturation","lightness"),transform:({hue:t,saturation:e,lightness:n,alpha:i=1})=>"hsla("+Math.round(t)+", "+fi.transform(ga(e))+", "+fi.transform(ga(n))+", "+ga(ma.transform(i))+")"},Jt={test:t=>ns.test(t)||dh.test(t)||Ks.test(t),parse:t=>ns.test(t)?ns.parse(t):Ks.test(t)?Ks.parse(t):dh.parse(t),transform:t=>Za(t)?t:t.hasOwnProperty("red")?ns.transform(t):Ks.transform(t)},xt=(t,e,n)=>-n*t+n*e+t;function bd(t,e,n){return n<0&&(n+=1),n>1&&(n-=1),n<1/6?t+(e-t)*6*n:n<1/2?e:n<2/3?t+(e-t)*(2/3-n)*6:t}function AA({hue:t,saturation:e,lightness:n,alpha:i}){t/=360,e/=100,n/=100;let r=0,s=0,o=0;if(!e)r=s=o=n;else{const a=n<.5?n*(1+e):n+e-n*e,l=2*n-a;r=bd(l,a,t+1/3),s=bd(l,a,t),o=bd(l,a,t-1/3)}return{red:Math.round(r*255),green:Math.round(s*255),blue:Math.round(o*255),alpha:i}}const Td=(t,e,n)=>{const i=t*t;return Math.sqrt(Math.max(0,n*(e*e-i)+i))},CA=[dh,ns,Ks],RA=t=>CA.find(e=>e.test(t));function Uv(t){const e=RA(t);let n=e.parse(t);return e===Ks&&(n=AA(n)),n}const n1=(t,e)=>{const n=Uv(t),i=Uv(e),r={...n};return s=>(r.red=Td(n.red,i.red,s),r.green=Td(n.green,i.green,s),r.blue=Td(n.blue,i.blue,s),r.alpha=xt(n.alpha,i.alpha,s),ns.transform(r))};function PA(t){var e,n;return isNaN(t)&&Za(t)&&(((e=t.match(Ou))===null||e===void 0?void 0:e.length)||0)+(((n=t.match(CS))===null||n===void 0?void 0:n.length)||0)>0}const i1={regex:bT,countKey:"Vars",token:"${v}",parse:At},r1={regex:CS,countKey:"Colors",token:"${c}",parse:Jt.parse},s1={regex:Ou,countKey:"Numbers",token:"${n}",parse:ys.parse};function Ad(t,{regex:e,countKey:n,token:i,parse:r}){const s=t.tokenised.match(e);s&&(t["num"+n]=s.length,t.tokenised=t.tokenised.replace(e,i),t.values.push(...s.map(r)))}function nu(t){const e=t.toString(),n={value:e,tokenised:e,values:[],numVars:0,numColors:0,numNumbers:0};return n.value.includes("var(--")&&Ad(n,i1),Ad(n,r1),Ad(n,s1),n}function o1(t){return nu(t).values}function a1(t){const{values:e,numColors:n,numVars:i,tokenised:r}=nu(t),s=e.length;return o=>{let a=r;for(let l=0;l<s;l++)l<i?a=a.replace(i1.token,o[l]):l<i+n?a=a.replace(r1.token,Jt.transform(o[l])):a=a.replace(s1.token,ga(o[l]));return a}}const DA=t=>typeof t=="number"?0:t;function LA(t){const e=o1(t);return a1(t)(e.map(DA))}const Pr={test:PA,parse:o1,createTransformer:a1,getAnimatableNone:LA},l1=(t,e)=>n=>`${n>0?e:t}`;function c1(t,e){return typeof t=="number"?n=>xt(t,e,n):Jt.test(t)?n1(t,e):t.startsWith("var(")?l1(t,e):d1(t,e)}const u1=(t,e)=>{const n=[...t],i=n.length,r=t.map((s,o)=>c1(s,e[o]));return s=>{for(let o=0;o<i;o++)n[o]=r[o](s);return n}},UA=(t,e)=>{const n={...t,...e},i={};for(const r in n)t[r]!==void 0&&e[r]!==void 0&&(i[r]=c1(t[r],e[r]));return r=>{for(const s in i)n[s]=i[s](r);return n}},d1=(t,e)=>{const n=Pr.createTransformer(e),i=nu(t),r=nu(e);return i.numVars===r.numVars&&i.numColors===r.numColors&&i.numNumbers>=r.numNumbers?Er(u1(i.values,r.values),n):l1(t,e)},vo=(t,e,n)=>{const i=e-t;return i===0?1:(n-t)/i},kv=(t,e)=>n=>xt(t,e,n);function kA(t){return typeof t=="number"?kv:typeof t=="string"?Jt.test(t)?n1:d1:Array.isArray(t)?u1:typeof t=="object"?UA:kv}function NA(t,e,n){const i=[],r=n||kA(t[0]),s=t.length-1;for(let o=0;o<s;o++){let a=r(t[o],t[o+1]);if(e){const l=Array.isArray(e)?e[o]||At:e;a=Er(l,a)}i.push(a)}return i}function Rm(t,e,{clamp:n=!0,ease:i,mixer:r}={}){const s=t.length;if(bm(s===e.length),s===1)return()=>e[0];t[0]>t[s-1]&&(t=[...t].reverse(),e=[...e].reverse());const o=NA(e,i,r),a=o.length,l=c=>{let u=0;if(a>1)for(;u<t.length-2&&!(c<t[u+1]);u++);const d=vo(t[u],t[u+1],c);return o[u](d)};return n?c=>l(Rr(t[0],t[s-1],c)):l}function f1(t,e){const n=t[t.length-1];for(let i=1;i<=e;i++){const r=vo(0,e,i);t.push(xt(n,1,r))}}function h1(t){const e=[0];return f1(e,t.length-1),e}function IA(t,e){return t.map(n=>n*e)}function FA(t,e){return t.map(()=>e||KS).splice(0,t.length-1)}function iu({duration:t=300,keyframes:e,times:n,ease:i="easeInOut"}){const r=qS(i)?i.map(Lv):Lv(i),s={done:!1,value:e[0]},o=IA(n&&n.length===e.length?n:h1(e),t),a=Rm(o,e,{ease:Array.isArray(r)?r:FA(e,r)});return{calculatedDuration:t,next:l=>(s.value=a(l),s.done=l>=t,s)}}function p1(t,e){return e?t*(1e3/e):0}const OA=5;function m1(t,e,n){const i=Math.max(e-OA,0);return p1(n-t(i),e-i)}const Cd=.001,zA=.01,BA=10,VA=.05,HA=1;function GA({duration:t=800,bounce:e=.25,velocity:n=0,mass:i=1}){let r,s,o=1-e;o=Rr(VA,HA,o),t=Rr(zA,BA,hi(t)),o<1?(r=c=>{const u=c*o,d=u*t,f=u-n,p=fh(c,o),g=Math.exp(-d);return Cd-f/p*g},s=c=>{const d=c*o*t,f=d*n+n,p=Math.pow(o,2)*Math.pow(c,2)*t,g=Math.exp(-d),y=fh(Math.pow(c,2),o);return(-r(c)+Cd>0?-1:1)*((f-p)*g)/y}):(r=c=>{const u=Math.exp(-c*t),d=(c-n)*t+1;return-Cd+u*d},s=c=>{const u=Math.exp(-c*t),d=(n-c)*(t*t);return u*d});const a=5/t,l=jA(r,s,a);if(t=Mr(t),isNaN(l))return{stiffness:100,damping:10,duration:t};{const c=Math.pow(l,2)*i;return{stiffness:c,damping:o*2*Math.sqrt(i*c),duration:t}}}const WA=12;function jA(t,e,n){let i=n;for(let r=1;r<WA;r++)i=i-t(i)/e(i);return i}function fh(t,e){return t*Math.sqrt(1-e*e)}const XA=["duration","bounce"],$A=["stiffness","damping","mass"];function Nv(t,e){return e.some(n=>t[n]!==void 0)}function YA(t){let e={velocity:0,stiffness:100,damping:10,mass:1,isResolvedFromDuration:!1,...t};if(!Nv(t,$A)&&Nv(t,XA)){const n=GA(t);e={...e,...n,mass:1},e.isResolvedFromDuration=!0}return e}function Pm({keyframes:t,restDelta:e,restSpeed:n,...i}){const r=t[0],s=t[t.length-1],o={done:!1,value:r},{stiffness:a,damping:l,mass:c,duration:u,velocity:d,isResolvedFromDuration:f}=YA({...i,velocity:-hi(i.velocity||0)}),p=d||0,g=l/(2*Math.sqrt(a*c)),y=s-r,m=hi(Math.sqrt(a/c)),h=Math.abs(y)<5;n||(n=h?.01:2),e||(e=h?.005:.5);let x;if(g<1){const v=fh(m,g);x=_=>{const D=Math.exp(-g*m*_);return s-D*((p+g*m*y)/v*Math.sin(v*_)+y*Math.cos(v*_))}}else if(g===1)x=v=>s-Math.exp(-m*v)*(y+(p+m*y)*v);else{const v=m*Math.sqrt(g*g-1);x=_=>{const D=Math.exp(-g*m*_),M=Math.min(v*_,300);return s-D*((p+g*m*y)*Math.sinh(M)+v*y*Math.cosh(M))/v}}return{calculatedDuration:f&&u||null,next:v=>{const _=x(v);if(f)o.done=v>=u;else{let D=p;v!==0&&(g<1?D=m1(x,v,_):D=0);const M=Math.abs(D)<=n,b=Math.abs(s-_)<=e;o.done=M&&b}return o.value=o.done?s:_,o}}}function Iv({keyframes:t,velocity:e=0,power:n=.8,timeConstant:i=325,bounceDamping:r=10,bounceStiffness:s=500,modifyTarget:o,min:a,max:l,restDelta:c=.5,restSpeed:u}){const d=t[0],f={done:!1,value:d},p=R=>a!==void 0&&R<a||l!==void 0&&R>l,g=R=>a===void 0?l:l===void 0||Math.abs(a-R)<Math.abs(l-R)?a:l;let y=n*e;const m=d+y,h=o===void 0?m:o(m);h!==m&&(y=h-d);const x=R=>-y*Math.exp(-R/i),v=R=>h+x(R),_=R=>{const S=x(R),w=v(R);f.done=Math.abs(S)<=c,f.value=f.done?h:w};let D,M;const b=R=>{p(f.value)&&(D=R,M=Pm({keyframes:[f.value,g(f.value)],velocity:m1(v,R,f.value),damping:r,stiffness:s,restDelta:c,restSpeed:u}))};return b(0),{calculatedDuration:null,next:R=>{let S=!1;return!M&&D===void 0&&(S=!0,_(R),b(R)),D!==void 0&&R>D?M.next(R-D):(!S&&_(R),f)}}}const KA=t=>{const e=({timestamp:n})=>t(n);return{start:()=>ct.update(e,!0),stop:()=>ii(e),now:()=>Yt.isProcessing?Yt.timestamp:performance.now()}},hh=2e4;function ph(t){let e=0;const n=50;let i=t.next(e);for(;!i.done&&e<hh;)e+=n,i=t.next(e);return e>=hh?1/0:e}const qA={decay:Iv,inertia:Iv,tween:iu,keyframes:iu,spring:Pm};function ru({autoplay:t=!0,delay:e=0,driver:n=KA,keyframes:i,type:r="keyframes",repeat:s=0,repeatDelay:o=0,repeatType:a="loop",onPlay:l,onStop:c,onComplete:u,onUpdate:d,...f}){let p=1,g=!1,y,m;const h=()=>{m=new Promise($=>{y=$})};h();let x;const v=qA[r]||iu;let _;v!==iu&&typeof i[0]!="number"&&(_=Rm([0,100],i,{clamp:!1}),i=[0,100]);const D=v({...f,keyframes:i});let M;a==="mirror"&&(M=v({...f,keyframes:[...i].reverse(),velocity:-(f.velocity||0)}));let b="idle",R=null,S=null,w=null;D.calculatedDuration===null&&s&&(D.calculatedDuration=ph(D));const{calculatedDuration:A}=D;let I=1/0,N=1/0;A!==null&&(I=A+o,N=I*(s+1)-o);let z=0;const G=$=>{if(S===null)return;p>0&&(S=Math.min(S,$)),p<0&&(S=Math.min($-N/p,S)),R!==null?z=R:z=Math.round($-S)*p;const ae=z-e*(p>=0?1:-1),Ce=p>=0?ae<0:ae>N;z=Math.max(ae,0),b==="finished"&&R===null&&(z=N);let Q=z,re=D;if(s){const Ue=Math.min(z,N)/I;let Fe=Math.floor(Ue),se=Ue%1;!se&&Ue>=1&&(se=1),se===1&&Fe--,Fe=Math.min(Fe,s+1),!!(Fe%2)&&(a==="reverse"?(se=1-se,o&&(se-=o/I)):a==="mirror"&&(re=M)),Q=Rr(0,1,se)*I}const fe=Ce?{done:!1,value:i[0]}:re.next(Q);_&&(fe.value=_(fe.value));let{done:le}=fe;!Ce&&A!==null&&(le=p>=0?z>=N:z<=0);const Re=R===null&&(b==="finished"||b==="running"&&le);return d&&d(fe.value),Re&&U(),fe},O=()=>{x&&x.stop(),x=void 0},k=()=>{b="idle",O(),y(),h(),S=w=null},U=()=>{b="finished",u&&u(),O(),y()},j=()=>{if(g)return;x||(x=n(G));const $=x.now();l&&l(),R!==null?S=$-R:(!S||b==="finished")&&(S=$),b==="finished"&&h(),w=S,R=null,b="running",x.start()};t&&j();const Y={then($,ae){return m.then($,ae)},get time(){return hi(z)},set time($){$=Mr($),z=$,R!==null||!x||p===0?R=$:S=x.now()-$/p},get duration(){const $=D.calculatedDuration===null?ph(D):D.calculatedDuration;return hi($)},get speed(){return p},set speed($){$===p||!x||(p=$,Y.time=hi(z))},get state(){return b},play:j,pause:()=>{b="paused",R=z},stop:()=>{g=!0,b!=="idle"&&(b="idle",c&&c(),k())},cancel:()=>{w!==null&&G(w),k()},complete:()=>{b="finished"},sample:$=>(S=0,G($))};return Y}function g1(t){let e;return()=>(e===void 0&&(e=t()),e)}const ZA=g1(()=>Object.hasOwnProperty.call(Element.prototype,"animate")),QA=new Set(["opacity","clipPath","filter","transform","backgroundColor"]),Cl=10,JA=2e4,e2=(t,e)=>e.type==="spring"||t==="backgroundColor"||!jS(e.ease);function t2(t,e,{onUpdate:n,onComplete:i,...r}){if(!(ZA()&&QA.has(e)&&!r.repeatDelay&&r.repeatType!=="mirror"&&r.damping!==0&&r.type!=="inertia"))return!1;let o=!1,a,l,c=!1;const u=()=>{l=new Promise(v=>{a=v})};u();let{keyframes:d,duration:f=300,ease:p,times:g}=r;if(e2(e,r)){const v=ru({...r,repeat:0,delay:0});let _={done:!1,value:d[0]};const D=[];let M=0;for(;!_.done&&M<JA;)_=v.sample(M),D.push(_.value),M+=Cl;g=void 0,d=D,f=M-Cl,p="linear"}const y=pA(t.owner.current,e,d,{...r,duration:f,ease:p,times:g}),m=()=>{c=!1,y.cancel()},h=()=>{c=!0,ct.update(m),a(),u()};return y.onfinish=()=>{c||(t.set(mA(d,r)),i&&i(),h())},{then(v,_){return l.then(v,_)},attachTimeline(v){return y.timeline=v,y.onfinish=null,At},get time(){return hi(y.currentTime||0)},set time(v){y.currentTime=Mr(v)},get speed(){return y.playbackRate},set speed(v){y.playbackRate=v},get duration(){return hi(f)},play:()=>{o||(y.play(),ii(m))},pause:()=>y.pause(),stop:()=>{if(o=!0,y.playState==="idle")return;const{currentTime:v}=y;if(v){const _=ru({...r,autoplay:!1});t.setWithVelocity(_.sample(v-Cl).value,_.sample(v).value,Cl)}h()},complete:()=>{c||y.finish()},cancel:h}}function n2({keyframes:t,delay:e,onUpdate:n,onComplete:i}){const r=()=>(n&&n(t[t.length-1]),i&&i(),{time:0,speed:1,duration:0,play:At,pause:At,stop:At,then:s=>(s(),Promise.resolve()),cancel:At,complete:At});return e?ru({keyframes:[0,1],duration:0,delay:e,onComplete:r}):r()}const i2={type:"spring",stiffness:500,damping:25,restSpeed:10},r2=t=>({type:"spring",stiffness:550,damping:t===0?2*Math.sqrt(550):30,restSpeed:10}),s2={type:"keyframes",duration:.8},o2={type:"keyframes",ease:[.25,.1,.35,1],duration:.3},a2=(t,{keyframes:e})=>e.length>2?s2:xs.has(t)?t.startsWith("scale")?r2(e[1]):i2:o2,mh=(t,e)=>t==="zIndex"?!1:!!(typeof e=="number"||Array.isArray(e)||typeof e=="string"&&(Pr.test(e)||e==="0")&&!e.startsWith("url(")),l2=new Set(["brightness","contrast","saturate","opacity"]);function c2(t){const[e,n]=t.slice(0,-1).split("(");if(e==="drop-shadow")return t;const[i]=n.match(Ou)||[];if(!i)return t;const r=n.replace(i,"");let s=l2.has(e)?1:0;return i!==n&&(s*=100),e+"("+s+r+")"}const u2=/([a-z-]*)\(.*?\)/g,gh={...Pr,getAnimatableNone:t=>{const e=t.match(u2);return e?e.map(c2).join(" "):t}},d2={...RS,color:Jt,backgroundColor:Jt,outlineColor:Jt,fill:Jt,stroke:Jt,borderColor:Jt,borderTopColor:Jt,borderRightColor:Jt,borderBottomColor:Jt,borderLeftColor:Jt,filter:gh,WebkitFilter:gh},Dm=t=>d2[t];function v1(t,e){let n=Dm(t);return n!==gh&&(n=Pr),n.getAnimatableNone?n.getAnimatableNone(e):void 0}const x1=t=>/^0[^.\s]+$/.test(t);function f2(t){if(typeof t=="number")return t===0;if(t!==null)return t==="none"||t==="0"||x1(t)}function h2(t,e,n,i){const r=mh(e,n);let s;Array.isArray(n)?s=[...n]:s=[null,n];const o=i.from!==void 0?i.from:t.get();let a;const l=[];for(let c=0;c<s.length;c++)s[c]===null&&(s[c]=c===0?o:s[c-1]),f2(s[c])&&l.push(c),typeof s[c]=="string"&&s[c]!=="none"&&s[c]!=="0"&&(a=s[c]);if(r&&l.length&&a)for(let c=0;c<l.length;c++){const u=l[c];s[u]=v1(e,a)}return s}function p2({when:t,delay:e,delayChildren:n,staggerChildren:i,staggerDirection:r,repeat:s,repeatType:o,repeatDelay:a,from:l,elapsed:c,...u}){return!!Object.keys(u).length}function Lm(t,e){return t[e]||t.default||t}const m2={skipAnimations:!1},Um=(t,e,n,i={})=>r=>{const s=Lm(i,t)||{},o=s.delay||i.delay||0;let{elapsed:a=0}=i;a=a-Mr(o);const l=h2(e,t,n,s),c=l[0],u=l[l.length-1],d=mh(t,c),f=mh(t,u);let p={keyframes:l,velocity:e.getVelocity(),ease:"easeOut",...s,delay:-a,onUpdate:g=>{e.set(g),s.onUpdate&&s.onUpdate(g)},onComplete:()=>{r(),s.onComplete&&s.onComplete()}};if(p2(s)||(p={...p,...a2(t,p)}),p.duration&&(p.duration=Mr(p.duration)),p.repeatDelay&&(p.repeatDelay=Mr(p.repeatDelay)),!d||!f||hA.current||s.type===!1||m2.skipAnimations)return n2(p);if(!i.isHandoff&&e.owner&&e.owner.current instanceof HTMLElement&&!e.owner.getProps().onUpdate){const g=t2(e,t,p);if(g)return g}return ru(p)};function su(t){return!!(Zt(t)&&t.add)}const y1=t=>/^\-?\d*\.?\d+$/.test(t);function km(t,e){t.indexOf(e)===-1&&t.push(e)}function Hu(t,e){const n=t.indexOf(e);n>-1&&t.splice(n,1)}class Nm{constructor(){this.subscriptions=[]}add(e){return km(this.subscriptions,e),()=>Hu(this.subscriptions,e)}notify(e,n,i){const r=this.subscriptions.length;if(r)if(r===1)this.subscriptions[0](e,n,i);else for(let s=0;s<r;s++){const o=this.subscriptions[s];o&&o(e,n,i)}}getSize(){return this.subscriptions.length}clear(){this.subscriptions.length=0}}const g2=t=>!isNaN(parseFloat(t)),va={current:void 0};class v2{constructor(e,n={}){this.version="10.18.0",this.timeDelta=0,this.lastUpdated=0,this.canTrackVelocity=!1,this.events={},this.updateAndNotify=(i,r=!0)=>{this.prev=this.current,this.current=i;const{delta:s,timestamp:o}=Yt;this.lastUpdated!==o&&(this.timeDelta=s,this.lastUpdated=o,ct.postRender(this.scheduleVelocityCheck)),this.prev!==this.current&&this.events.change&&this.events.change.notify(this.current),this.events.velocityChange&&this.events.velocityChange.notify(this.getVelocity()),r&&this.events.renderRequest&&this.events.renderRequest.notify(this.current)},this.scheduleVelocityCheck=()=>ct.postRender(this.velocityCheck),this.velocityCheck=({timestamp:i})=>{i!==this.lastUpdated&&(this.prev=this.current,this.events.velocityChange&&this.events.velocityChange.notify(this.getVelocity()))},this.hasAnimated=!1,this.prev=this.current=e,this.canTrackVelocity=g2(this.current),this.owner=n.owner}onChange(e){return this.on("change",e)}on(e,n){this.events[e]||(this.events[e]=new Nm);const i=this.events[e].add(n);return e==="change"?()=>{i(),ct.read(()=>{this.events.change.getSize()||this.stop()})}:i}clearListeners(){for(const e in this.events)this.events[e].clear()}attach(e,n){this.passiveEffect=e,this.stopPassiveEffect=n}set(e,n=!0){!n||!this.passiveEffect?this.updateAndNotify(e,n):this.passiveEffect(e,this.updateAndNotify)}setWithVelocity(e,n,i){this.set(n),this.prev=e,this.timeDelta=i}jump(e){this.updateAndNotify(e),this.prev=e,this.stop(),this.stopPassiveEffect&&this.stopPassiveEffect()}get(){return va.current&&va.current.push(this),this.current}getPrevious(){return this.prev}getVelocity(){return this.canTrackVelocity?p1(parseFloat(this.current)-parseFloat(this.prev),this.timeDelta):0}start(e){return this.stop(),new Promise(n=>{this.hasAnimated=!0,this.animation=e(n),this.events.animationStart&&this.events.animationStart.notify()}).then(()=>{this.events.animationComplete&&this.events.animationComplete.notify(),this.clearAnimation()})}stop(){this.animation&&(this.animation.stop(),this.events.animationCancel&&this.events.animationCancel.notify()),this.clearAnimation()}isAnimating(){return!!this.animation}clearAnimation(){delete this.animation}destroy(){this.clearListeners(),this.stop(),this.stopPassiveEffect&&this.stopPassiveEffect()}}function Vi(t,e){return new v2(t,e)}const _1=t=>e=>e.test(t),x2={test:t=>t==="auto",parse:t=>t},S1=[ys,ze,fi,ir,RT,CT,x2],Go=t=>S1.find(_1(t)),y2=[...S1,Jt,Pr],_2=t=>y2.find(_1(t));function S2(t,e,n){t.hasValue(e)?t.getValue(e).set(n):t.addValue(e,Vi(n))}function w2(t,e){const n=Vu(t,e);let{transitionEnd:i={},transition:r={},...s}=n?t.makeTargetAnimatable(n,!1):{};s={...s,...i};for(const o in s){const a=GT(s[o]);S2(t,o,a)}}function E2(t,e,n){var i,r;const s=Object.keys(e).filter(a=>!t.hasValue(a)),o=s.length;if(o)for(let a=0;a<o;a++){const l=s[a],c=e[l];let u=null;Array.isArray(c)&&(u=c[0]),u===null&&(u=(r=(i=n[l])!==null&&i!==void 0?i:t.readValue(l))!==null&&r!==void 0?r:e[l]),u!=null&&(typeof u=="string"&&(y1(u)||x1(u))?u=parseFloat(u):!_2(u)&&Pr.test(c)&&(u=v1(l,c)),t.addValue(l,Vi(u,{owner:t})),n[l]===void 0&&(n[l]=u),u!==null&&t.setBaseTarget(l,u))}}function M2(t,e){return e?(e[t]||e.default||e).from:void 0}function b2(t,e,n){const i={};for(const r in t){const s=M2(r,e);if(s!==void 0)i[r]=s;else{const o=n.getValue(r);o&&(i[r]=o.get())}}return i}function T2({protectedKeys:t,needsAnimating:e},n){const i=t.hasOwnProperty(n)&&e[n]!==!0;return e[n]=!1,i}function A2(t,e){const n=t.get();if(Array.isArray(e)){for(let i=0;i<e.length;i++)if(e[i]!==n)return!0}else return n!==e}function Im(t,e,{delay:n=0,transitionOverride:i,type:r}={}){let{transition:s=t.getDefaultTransition(),transitionEnd:o,...a}=t.makeTargetAnimatable(e);const l=t.getValue("willChange");i&&(s=i);const c=[],u=r&&t.animationState&&t.animationState.getState()[r];for(const d in a){const f=t.getValue(d),p=a[d];if(!f||p===void 0||u&&T2(u,d))continue;const g={delay:n,elapsed:0,...Lm(s||{},d)};if(window.HandoffAppearAnimations){const h=t.getProps()[wS];if(h){const x=window.HandoffAppearAnimations(h,d,f,ct);x!==null&&(g.elapsed=x,g.isHandoff=!0)}}let y=!g.isHandoff&&!A2(f,p);if(g.type==="spring"&&(f.getVelocity()||g.velocity)&&(y=!1),f.animation&&(y=!1),y)continue;f.start(Um(d,f,p,t.shouldReduceMotion&&xs.has(d)?{type:!1}:g));const m=f.animation;su(l)&&(l.add(d),m.then(()=>l.remove(d))),c.push(m)}return o&&Promise.all(c).then(()=>{o&&w2(t,o)}),c}function vh(t,e,n={}){const i=Vu(t,e,n.custom);let{transition:r=t.getDefaultTransition()||{}}=i||{};n.transitionOverride&&(r=n.transitionOverride);const s=i?()=>Promise.all(Im(t,i,n)):()=>Promise.resolve(),o=t.variantChildren&&t.variantChildren.size?(l=0)=>{const{delayChildren:c=0,staggerChildren:u,staggerDirection:d}=r;return C2(t,e,c+l,u,d,n)}:()=>Promise.resolve(),{when:a}=r;if(a){const[l,c]=a==="beforeChildren"?[s,o]:[o,s];return l().then(()=>c())}else return Promise.all([s(),o(n.delay)])}function C2(t,e,n=0,i=0,r=1,s){const o=[],a=(t.variantChildren.size-1)*i,l=r===1?(c=0)=>c*i:(c=0)=>a-c*i;return Array.from(t.variantChildren).sort(R2).forEach((c,u)=>{c.notify("AnimationStart",e),o.push(vh(c,e,{...s,delay:n+l(u)}).then(()=>c.notify("AnimationComplete",e)))}),Promise.all(o)}function R2(t,e){return t.sortNodePosition(e)}function P2(t,e,n={}){t.notify("AnimationStart",e);let i;if(Array.isArray(e)){const r=e.map(s=>vh(t,s,n));i=Promise.all(r)}else if(typeof e=="string")i=vh(t,e,n);else{const r=typeof e=="function"?Vu(t,e,n.custom):e;i=Promise.all(Im(t,r,n))}return i.then(()=>t.notify("AnimationComplete",e))}const D2=[...mm].reverse(),L2=mm.length;function U2(t){return e=>Promise.all(e.map(({animation:n,options:i})=>P2(t,n,i)))}function k2(t){let e=U2(t);const n=I2();let i=!0;const r=(l,c)=>{const u=Vu(t,c);if(u){const{transition:d,transitionEnd:f,...p}=u;l={...l,...p,...f}}return l};function s(l){e=l(t)}function o(l,c){const u=t.getProps(),d=t.getVariantContext(!0)||{},f=[],p=new Set;let g={},y=1/0;for(let h=0;h<L2;h++){const x=D2[h],v=n[x],_=u[x]!==void 0?u[x]:d[x],D=Ba(_),M=x===c?v.isActive:null;M===!1&&(y=h);let b=_===d[x]&&_!==u[x]&&D;if(b&&i&&t.manuallyAnimateOnMount&&(b=!1),v.protectedKeys={...g},!v.isActive&&M===null||!_&&!v.prevProp||Iu(_)||typeof _=="boolean")continue;let S=N2(v.prevProp,_)||x===c&&v.isActive&&!b&&D||h>y&&D,w=!1;const A=Array.isArray(_)?_:[_];let I=A.reduce(r,{});M===!1&&(I={});const{prevResolvedValues:N={}}=v,z={...N,...I},G=O=>{S=!0,p.has(O)&&(w=!0,p.delete(O)),v.needsAnimating[O]=!0};for(const O in z){const k=I[O],U=N[O];if(g.hasOwnProperty(O))continue;let j=!1;tu(k)&&tu(U)?j=!GS(k,U):j=k!==U,j?k!==void 0?G(O):p.add(O):k!==void 0&&p.has(O)?G(O):v.protectedKeys[O]=!0}v.prevProp=_,v.prevResolvedValues=I,v.isActive&&(g={...g,...I}),i&&t.blockInitialAnimation&&(S=!1),S&&(!b||w)&&f.push(...A.map(O=>({animation:O,options:{type:x,...l}})))}if(p.size){const h={};p.forEach(x=>{const v=t.getBaseTarget(x);v!==void 0&&(h[x]=v)}),f.push({animation:h})}let m=!!f.length;return i&&(u.initial===!1||u.initial===u.animate)&&!t.manuallyAnimateOnMount&&(m=!1),i=!1,m?e(f):Promise.resolve()}function a(l,c,u){var d;if(n[l].isActive===c)return Promise.resolve();(d=t.variantChildren)===null||d===void 0||d.forEach(p=>{var g;return(g=p.animationState)===null||g===void 0?void 0:g.setActive(l,c)}),n[l].isActive=c;const f=o(u,l);for(const p in n)n[p].protectedKeys={};return f}return{animateChanges:o,setActive:a,setAnimateFunction:s,getState:()=>n}}function N2(t,e){return typeof e=="string"?e!==t:Array.isArray(e)?!GS(e,t):!1}function Fr(t=!1){return{isActive:t,protectedKeys:{},needsAnimating:{},prevResolvedValues:{}}}function I2(){return{animate:Fr(!0),whileInView:Fr(),whileHover:Fr(),whileTap:Fr(),whileDrag:Fr(),whileFocus:Fr(),exit:Fr()}}class F2 extends Nr{constructor(e){super(e),e.animationState||(e.animationState=k2(e))}updateAnimationControlsSubscription(){const{animate:e}=this.node.getProps();this.unmount(),Iu(e)&&(this.unmount=e.subscribe(this.node))}mount(){this.updateAnimationControlsSubscription()}update(){const{animate:e}=this.node.getProps(),{animate:n}=this.node.prevProps||{};e!==n&&this.updateAnimationControlsSubscription()}unmount(){}}let O2=0;class z2 extends Nr{constructor(){super(...arguments),this.id=O2++}update(){if(!this.node.presenceContext)return;const{isPresent:e,onExitComplete:n,custom:i}=this.node.presenceContext,{isPresent:r}=this.node.prevPresenceContext||{};if(!this.node.animationState||e===r)return;const s=this.node.animationState.setActive("exit",!e,{custom:i??this.node.getProps().custom});n&&!e&&s.then(()=>n(this.id))}mount(){const{register:e}=this.node.presenceContext||{};e&&(this.unmount=e(this.id))}unmount(){}}const B2={animation:{Feature:F2},exit:{Feature:z2}},Fv=(t,e)=>Math.abs(t-e);function V2(t,e){const n=Fv(t.x,e.x),i=Fv(t.y,e.y);return Math.sqrt(n**2+i**2)}class w1{constructor(e,n,{transformPagePoint:i,contextWindow:r,dragSnapToOrigin:s=!1}={}){if(this.startEvent=null,this.lastMoveEvent=null,this.lastMoveEventInfo=null,this.handlers={},this.contextWindow=window,this.updatePoint=()=>{if(!(this.lastMoveEvent&&this.lastMoveEventInfo))return;const d=Pd(this.lastMoveEventInfo,this.history),f=this.startEvent!==null,p=V2(d.offset,{x:0,y:0})>=3;if(!f&&!p)return;const{point:g}=d,{timestamp:y}=Yt;this.history.push({...g,timestamp:y});const{onStart:m,onMove:h}=this.handlers;f||(m&&m(this.lastMoveEvent,d),this.startEvent=this.lastMoveEvent),h&&h(this.lastMoveEvent,d)},this.handlePointerMove=(d,f)=>{this.lastMoveEvent=d,this.lastMoveEventInfo=Rd(f,this.transformPagePoint),ct.update(this.updatePoint,!0)},this.handlePointerUp=(d,f)=>{this.end();const{onEnd:p,onSessionEnd:g,resumeAnimation:y}=this.handlers;if(this.dragSnapToOrigin&&y&&y(),!(this.lastMoveEvent&&this.lastMoveEventInfo))return;const m=Pd(d.type==="pointercancel"?this.lastMoveEventInfo:Rd(f,this.transformPagePoint),this.history);this.startEvent&&p&&p(d,m),g&&g(d,m)},!OS(e))return;this.dragSnapToOrigin=s,this.handlers=n,this.transformPagePoint=i,this.contextWindow=r||window;const o=Bu(e),a=Rd(o,this.transformPagePoint),{point:l}=a,{timestamp:c}=Yt;this.history=[{...l,timestamp:c}];const{onSessionStart:u}=n;u&&u(e,Pd(a,this.history)),this.removeListeners=Er(Ni(this.contextWindow,"pointermove",this.handlePointerMove),Ni(this.contextWindow,"pointerup",this.handlePointerUp),Ni(this.contextWindow,"pointercancel",this.handlePointerUp))}updateHandlers(e){this.handlers=e}end(){this.removeListeners&&this.removeListeners(),ii(this.updatePoint)}}function Rd(t,e){return e?{point:e(t.point)}:t}function Ov(t,e){return{x:t.x-e.x,y:t.y-e.y}}function Pd({point:t},e){return{point:t,delta:Ov(t,E1(e)),offset:Ov(t,H2(e)),velocity:G2(e,.1)}}function H2(t){return t[0]}function E1(t){return t[t.length-1]}function G2(t,e){if(t.length<2)return{x:0,y:0};let n=t.length-1,i=null;const r=E1(t);for(;n>=0&&(i=t[n],!(r.timestamp-i.timestamp>Mr(e)));)n--;if(!i)return{x:0,y:0};const s=hi(r.timestamp-i.timestamp);if(s===0)return{x:0,y:0};const o={x:(r.x-i.x)/s,y:(r.y-i.y)/s};return o.x===1/0&&(o.x=0),o.y===1/0&&(o.y=0),o}function Mn(t){return t.max-t.min}function xh(t,e=0,n=.01){return Math.abs(t-e)<=n}function zv(t,e,n,i=.5){t.origin=i,t.originPoint=xt(e.min,e.max,t.origin),t.scale=Mn(n)/Mn(e),(xh(t.scale,1,1e-4)||isNaN(t.scale))&&(t.scale=1),t.translate=xt(n.min,n.max,t.origin)-t.originPoint,(xh(t.translate)||isNaN(t.translate))&&(t.translate=0)}function xa(t,e,n,i){zv(t.x,e.x,n.x,i?i.originX:void 0),zv(t.y,e.y,n.y,i?i.originY:void 0)}function Bv(t,e,n){t.min=n.min+e.min,t.max=t.min+Mn(e)}function W2(t,e,n){Bv(t.x,e.x,n.x),Bv(t.y,e.y,n.y)}function Vv(t,e,n){t.min=e.min-n.min,t.max=t.min+Mn(e)}function ya(t,e,n){Vv(t.x,e.x,n.x),Vv(t.y,e.y,n.y)}function j2(t,{min:e,max:n},i){return e!==void 0&&t<e?t=i?xt(e,t,i.min):Math.max(t,e):n!==void 0&&t>n&&(t=i?xt(n,t,i.max):Math.min(t,n)),t}function Hv(t,e,n){return{min:e!==void 0?t.min+e:void 0,max:n!==void 0?t.max+n-(t.max-t.min):void 0}}function X2(t,{top:e,left:n,bottom:i,right:r}){return{x:Hv(t.x,n,r),y:Hv(t.y,e,i)}}function Gv(t,e){let n=e.min-t.min,i=e.max-t.max;return e.max-e.min<t.max-t.min&&([n,i]=[i,n]),{min:n,max:i}}function $2(t,e){return{x:Gv(t.x,e.x),y:Gv(t.y,e.y)}}function Y2(t,e){let n=.5;const i=Mn(t),r=Mn(e);return r>i?n=vo(e.min,e.max-i,t.min):i>r&&(n=vo(t.min,t.max-r,e.min)),Rr(0,1,n)}function K2(t,e){const n={};return e.min!==void 0&&(n.min=e.min-t.min),e.max!==void 0&&(n.max=e.max-t.min),n}const yh=.35;function q2(t=yh){return t===!1?t=0:t===!0&&(t=yh),{x:Wv(t,"left","right"),y:Wv(t,"top","bottom")}}function Wv(t,e,n){return{min:jv(t,e),max:jv(t,n)}}function jv(t,e){return typeof t=="number"?t:t[e]||0}const Xv=()=>({translate:0,scale:1,origin:0,originPoint:0}),qs=()=>({x:Xv(),y:Xv()}),$v=()=>({min:0,max:0}),Pt=()=>({x:$v(),y:$v()});function Pn(t){return[t("x"),t("y")]}function M1({top:t,left:e,right:n,bottom:i}){return{x:{min:e,max:n},y:{min:t,max:i}}}function Z2({x:t,y:e}){return{top:e.min,right:t.max,bottom:e.max,left:t.min}}function Q2(t,e){if(!e)return t;const n=e({x:t.left,y:t.top}),i=e({x:t.right,y:t.bottom});return{top:n.y,left:n.x,bottom:i.y,right:i.x}}function Dd(t){return t===void 0||t===1}function _h({scale:t,scaleX:e,scaleY:n}){return!Dd(t)||!Dd(e)||!Dd(n)}function $r(t){return _h(t)||b1(t)||t.z||t.rotate||t.rotateX||t.rotateY}function b1(t){return Yv(t.x)||Yv(t.y)}function Yv(t){return t&&t!=="0%"}function ou(t,e,n){const i=t-n,r=e*i;return n+r}function Kv(t,e,n,i,r){return r!==void 0&&(t=ou(t,r,i)),ou(t,n,i)+e}function Sh(t,e=0,n=1,i,r){t.min=Kv(t.min,e,n,i,r),t.max=Kv(t.max,e,n,i,r)}function T1(t,{x:e,y:n}){Sh(t.x,e.translate,e.scale,e.originPoint),Sh(t.y,n.translate,n.scale,n.originPoint)}function J2(t,e,n,i=!1){const r=n.length;if(!r)return;e.x=e.y=1;let s,o;for(let a=0;a<r;a++){s=n[a],o=s.projectionDelta;const l=s.instance;l&&l.style&&l.style.display==="contents"||(i&&s.options.layoutScroll&&s.scroll&&s!==s.root&&Zs(t,{x:-s.scroll.offset.x,y:-s.scroll.offset.y}),o&&(e.x*=o.x.scale,e.y*=o.y.scale,T1(t,o)),i&&$r(s.latestValues)&&Zs(t,s.latestValues))}e.x=qv(e.x),e.y=qv(e.y)}function qv(t){return Number.isInteger(t)||t>1.0000000000001||t<.999999999999?t:1}function or(t,e){t.min=t.min+e,t.max=t.max+e}function Zv(t,e,[n,i,r]){const s=e[r]!==void 0?e[r]:.5,o=xt(t.min,t.max,s);Sh(t,e[n],e[i],o,e.scale)}const eC=["x","scaleX","originX"],tC=["y","scaleY","originY"];function Zs(t,e){Zv(t.x,e,eC),Zv(t.y,e,tC)}function A1(t,e){return M1(Q2(t.getBoundingClientRect(),e))}function nC(t,e,n){const i=A1(t,n),{scroll:r}=e;return r&&(or(i.x,r.offset.x),or(i.y,r.offset.y)),i}const C1=({current:t})=>t?t.ownerDocument.defaultView:null,iC=new WeakMap;class rC{constructor(e){this.openGlobalLock=null,this.isDragging=!1,this.currentDirection=null,this.originPoint={x:0,y:0},this.constraints=!1,this.hasMutatedConstraints=!1,this.elastic=Pt(),this.visualElement=e}start(e,{snapToCursor:n=!1}={}){const{presenceContext:i}=this.visualElement;if(i&&i.isPresent===!1)return;const r=u=>{const{dragSnapToOrigin:d}=this.getProps();d?this.pauseAnimation():this.stopAnimation(),n&&this.snapToCursor(Bu(u,"page").point)},s=(u,d)=>{const{drag:f,dragPropagation:p,onDragStart:g}=this.getProps();if(f&&!p&&(this.openGlobalLock&&this.openGlobalLock(),this.openGlobalLock=BS(f),!this.openGlobalLock))return;this.isDragging=!0,this.currentDirection=null,this.resolveConstraints(),this.visualElement.projection&&(this.visualElement.projection.isAnimationBlocked=!0,this.visualElement.projection.target=void 0),Pn(m=>{let h=this.getAxisMotionValue(m).get()||0;if(fi.test(h)){const{projection:x}=this.visualElement;if(x&&x.layout){const v=x.layout.layoutBox[m];v&&(h=Mn(v)*(parseFloat(h)/100))}}this.originPoint[m]=h}),g&&ct.update(()=>g(u,d),!1,!0);const{animationState:y}=this.visualElement;y&&y.setActive("whileDrag",!0)},o=(u,d)=>{const{dragPropagation:f,dragDirectionLock:p,onDirectionLock:g,onDrag:y}=this.getProps();if(!f&&!this.openGlobalLock)return;const{offset:m}=d;if(p&&this.currentDirection===null){this.currentDirection=sC(m),this.currentDirection!==null&&g&&g(this.currentDirection);return}this.updateAxis("x",d.point,m),this.updateAxis("y",d.point,m),this.visualElement.render(),y&&y(u,d)},a=(u,d)=>this.stop(u,d),l=()=>Pn(u=>{var d;return this.getAnimationState(u)==="paused"&&((d=this.getAxisMotionValue(u).animation)===null||d===void 0?void 0:d.play())}),{dragSnapToOrigin:c}=this.getProps();this.panSession=new w1(e,{onSessionStart:r,onStart:s,onMove:o,onSessionEnd:a,resumeAnimation:l},{transformPagePoint:this.visualElement.getTransformPagePoint(),dragSnapToOrigin:c,contextWindow:C1(this.visualElement)})}stop(e,n){const i=this.isDragging;if(this.cancel(),!i)return;const{velocity:r}=n;this.startAnimation(r);const{onDragEnd:s}=this.getProps();s&&ct.update(()=>s(e,n))}cancel(){this.isDragging=!1;const{projection:e,animationState:n}=this.visualElement;e&&(e.isAnimationBlocked=!1),this.panSession&&this.panSession.end(),this.panSession=void 0;const{dragPropagation:i}=this.getProps();!i&&this.openGlobalLock&&(this.openGlobalLock(),this.openGlobalLock=null),n&&n.setActive("whileDrag",!1)}updateAxis(e,n,i){const{drag:r}=this.getProps();if(!i||!Rl(e,r,this.currentDirection))return;const s=this.getAxisMotionValue(e);let o=this.originPoint[e]+i[e];this.constraints&&this.constraints[e]&&(o=j2(o,this.constraints[e],this.elastic[e])),s.set(o)}resolveConstraints(){var e;const{dragConstraints:n,dragElastic:i}=this.getProps(),r=this.visualElement.projection&&!this.visualElement.projection.layout?this.visualElement.projection.measure(!1):(e=this.visualElement.projection)===null||e===void 0?void 0:e.layout,s=this.constraints;n&&Ys(n)?this.constraints||(this.constraints=this.resolveRefConstraints()):n&&r?this.constraints=X2(r.layoutBox,n):this.constraints=!1,this.elastic=q2(i),s!==this.constraints&&r&&this.constraints&&!this.hasMutatedConstraints&&Pn(o=>{this.getAxisMotionValue(o)&&(this.constraints[o]=K2(r.layoutBox[o],this.constraints[o]))})}resolveRefConstraints(){const{dragConstraints:e,onMeasureDragConstraints:n}=this.getProps();if(!e||!Ys(e))return!1;const i=e.current,{projection:r}=this.visualElement;if(!r||!r.layout)return!1;const s=nC(i,r.root,this.visualElement.getTransformPagePoint());let o=$2(r.layout.layoutBox,s);if(n){const a=n(Z2(o));this.hasMutatedConstraints=!!a,a&&(o=M1(a))}return o}startAnimation(e){const{drag:n,dragMomentum:i,dragElastic:r,dragTransition:s,dragSnapToOrigin:o,onDragTransitionEnd:a}=this.getProps(),l=this.constraints||{},c=Pn(u=>{if(!Rl(u,n,this.currentDirection))return;let d=l&&l[u]||{};o&&(d={min:0,max:0});const f=r?200:1e6,p=r?40:1e7,g={type:"inertia",velocity:i?e[u]:0,bounceStiffness:f,bounceDamping:p,timeConstant:750,restDelta:1,restSpeed:10,...s,...d};return this.startAxisValueAnimation(u,g)});return Promise.all(c).then(a)}startAxisValueAnimation(e,n){const i=this.getAxisMotionValue(e);return i.start(Um(e,i,0,n))}stopAnimation(){Pn(e=>this.getAxisMotionValue(e).stop())}pauseAnimation(){Pn(e=>{var n;return(n=this.getAxisMotionValue(e).animation)===null||n===void 0?void 0:n.pause()})}getAnimationState(e){var n;return(n=this.getAxisMotionValue(e).animation)===null||n===void 0?void 0:n.state}getAxisMotionValue(e){const n="_drag"+e.toUpperCase(),i=this.visualElement.getProps(),r=i[n];return r||this.visualElement.getValue(e,(i.initial?i.initial[e]:void 0)||0)}snapToCursor(e){Pn(n=>{const{drag:i}=this.getProps();if(!Rl(n,i,this.currentDirection))return;const{projection:r}=this.visualElement,s=this.getAxisMotionValue(n);if(r&&r.layout){const{min:o,max:a}=r.layout.layoutBox[n];s.set(e[n]-xt(o,a,.5))}})}scalePositionWithinConstraints(){if(!this.visualElement.current)return;const{drag:e,dragConstraints:n}=this.getProps(),{projection:i}=this.visualElement;if(!Ys(n)||!i||!this.constraints)return;this.stopAnimation();const r={x:0,y:0};Pn(o=>{const a=this.getAxisMotionValue(o);if(a){const l=a.get();r[o]=Y2({min:l,max:l},this.constraints[o])}});const{transformTemplate:s}=this.visualElement.getProps();this.visualElement.current.style.transform=s?s({},""):"none",i.root&&i.root.updateScroll(),i.updateLayout(),this.resolveConstraints(),Pn(o=>{if(!Rl(o,e,null))return;const a=this.getAxisMotionValue(o),{min:l,max:c}=this.constraints[o];a.set(xt(l,c,r[o]))})}addListeners(){if(!this.visualElement.current)return;iC.set(this.visualElement,this);const e=this.visualElement.current,n=Ni(e,"pointerdown",l=>{const{drag:c,dragListener:u=!0}=this.getProps();c&&u&&this.start(l)}),i=()=>{const{dragConstraints:l}=this.getProps();Ys(l)&&(this.constraints=this.resolveRefConstraints())},{projection:r}=this.visualElement,s=r.addEventListener("measure",i);r&&!r.layout&&(r.root&&r.root.updateScroll(),r.updateLayout()),i();const o=Pi(window,"resize",()=>this.scalePositionWithinConstraints()),a=r.addEventListener("didUpdate",({delta:l,hasLayoutChanged:c})=>{this.isDragging&&c&&(Pn(u=>{const d=this.getAxisMotionValue(u);d&&(this.originPoint[u]+=l[u].translate,d.set(d.get()+l[u].translate))}),this.visualElement.render())});return()=>{o(),n(),s(),a&&a()}}getProps(){const e=this.visualElement.getProps(),{drag:n=!1,dragDirectionLock:i=!1,dragPropagation:r=!1,dragConstraints:s=!1,dragElastic:o=yh,dragMomentum:a=!0}=e;return{...e,drag:n,dragDirectionLock:i,dragPropagation:r,dragConstraints:s,dragElastic:o,dragMomentum:a}}}function Rl(t,e,n){return(e===!0||e===t)&&(n===null||n===t)}function sC(t,e=10){let n=null;return Math.abs(t.y)>e?n="y":Math.abs(t.x)>e&&(n="x"),n}class oC extends Nr{constructor(e){super(e),this.removeGroupControls=At,this.removeListeners=At,this.controls=new rC(e)}mount(){const{dragControls:e}=this.node.getProps();e&&(this.removeGroupControls=e.subscribe(this.controls)),this.removeListeners=this.controls.addListeners()||At}unmount(){this.removeGroupControls(),this.removeListeners()}}const Qv=t=>(e,n)=>{t&&ct.update(()=>t(e,n))};class aC extends Nr{constructor(){super(...arguments),this.removePointerDownListener=At}onPointerDown(e){this.session=new w1(e,this.createPanHandlers(),{transformPagePoint:this.node.getTransformPagePoint(),contextWindow:C1(this.node)})}createPanHandlers(){const{onPanSessionStart:e,onPanStart:n,onPan:i,onPanEnd:r}=this.node.getProps();return{onSessionStart:Qv(e),onStart:Qv(n),onMove:i,onEnd:(s,o)=>{delete this.session,r&&ct.update(()=>r(s,o))}}}mount(){this.removePointerDownListener=Ni(this.node.current,"pointerdown",e=>this.onPointerDown(e))}update(){this.session&&this.session.updateHandlers(this.createPanHandlers())}unmount(){this.removePointerDownListener(),this.session&&this.session.end()}}function lC(){const t=P.useContext(Uu);if(t===null)return[!0,null];const{isPresent:e,onExitComplete:n,register:i}=t,r=P.useId();return P.useEffect(()=>i(r),[]),!e&&n?[!1,()=>n&&n(r)]:[!0]}const _c={hasAnimatedSinceResize:!0,hasEverUpdated:!1};function Jv(t,e){return e.max===e.min?0:t/(e.max-e.min)*100}const Wo={correct:(t,e)=>{if(!e.target)return t;if(typeof t=="string")if(ze.test(t))t=parseFloat(t);else return t;const n=Jv(t,e.target.x),i=Jv(t,e.target.y);return`${n}% ${i}%`}},cC={correct:(t,{treeScale:e,projectionDelta:n})=>{const i=t,r=Pr.parse(t);if(r.length>5)return i;const s=Pr.createTransformer(t),o=typeof r[0]!="number"?1:0,a=n.x.scale*e.x,l=n.y.scale*e.y;r[0+o]/=a,r[1+o]/=l;const c=xt(a,l,.5);return typeof r[2+o]=="number"&&(r[2+o]/=c),typeof r[3+o]=="number"&&(r[3+o]/=c),s(r)}};class uC extends hu.Component{componentDidMount(){const{visualElement:e,layoutGroup:n,switchLayoutGroup:i,layoutId:r}=this.props,{projection:s}=e;ST(dC),s&&(n.group&&n.group.add(s),i&&i.register&&r&&i.register(s),s.root.didUpdate(),s.addEventListener("animationComplete",()=>{this.safeToRemove()}),s.setOptions({...s.options,onExitComplete:()=>this.safeToRemove()})),_c.hasEverUpdated=!0}getSnapshotBeforeUpdate(e){const{layoutDependency:n,visualElement:i,drag:r,isPresent:s}=this.props,o=i.projection;return o&&(o.isPresent=s,r||e.layoutDependency!==n||n===void 0?o.willUpdate():this.safeToRemove(),e.isPresent!==s&&(s?o.promote():o.relegate()||ct.postRender(()=>{const a=o.getStack();(!a||!a.members.length)&&this.safeToRemove()}))),null}componentDidUpdate(){const{projection:e}=this.props.visualElement;e&&(e.root.didUpdate(),queueMicrotask(()=>{!e.currentAnimation&&e.isLead()&&this.safeToRemove()}))}componentWillUnmount(){const{visualElement:e,layoutGroup:n,switchLayoutGroup:i}=this.props,{projection:r}=e;r&&(r.scheduleCheckAfterUnmount(),n&&n.group&&n.group.remove(r),i&&i.deregister&&i.deregister(r))}safeToRemove(){const{safeToRemove:e}=this.props;e&&e()}render(){return null}}function R1(t){const[e,n]=lC(),i=P.useContext(vm);return hu.createElement(uC,{...t,layoutGroup:i,switchLayoutGroup:P.useContext(MS),isPresent:e,safeToRemove:n})}const dC={borderRadius:{...Wo,applyTo:["borderTopLeftRadius","borderTopRightRadius","borderBottomLeftRadius","borderBottomRightRadius"]},borderTopLeftRadius:Wo,borderTopRightRadius:Wo,borderBottomLeftRadius:Wo,borderBottomRightRadius:Wo,boxShadow:cC},P1=["TopLeft","TopRight","BottomLeft","BottomRight"],fC=P1.length,e0=t=>typeof t=="string"?parseFloat(t):t,t0=t=>typeof t=="number"||ze.test(t);function hC(t,e,n,i,r,s){r?(t.opacity=xt(0,n.opacity!==void 0?n.opacity:1,pC(i)),t.opacityExit=xt(e.opacity!==void 0?e.opacity:1,0,mC(i))):s&&(t.opacity=xt(e.opacity!==void 0?e.opacity:1,n.opacity!==void 0?n.opacity:1,i));for(let o=0;o<fC;o++){const a=`border${P1[o]}Radius`;let l=n0(e,a),c=n0(n,a);if(l===void 0&&c===void 0)continue;l||(l=0),c||(c=0),l===0||c===0||t0(l)===t0(c)?(t[a]=Math.max(xt(e0(l),e0(c),i),0),(fi.test(c)||fi.test(l))&&(t[a]+="%")):t[a]=c}(e.rotate||n.rotate)&&(t.rotate=xt(e.rotate||0,n.rotate||0,i))}function n0(t,e){return t[e]!==void 0?t[e]:t.borderRadius}const pC=D1(0,.5,JS),mC=D1(.5,.95,At);function D1(t,e,n){return i=>i<t?0:i>e?1:n(vo(t,e,i))}function i0(t,e){t.min=e.min,t.max=e.max}function Cn(t,e){i0(t.x,e.x),i0(t.y,e.y)}function r0(t,e,n,i,r){return t-=e,t=ou(t,1/n,i),r!==void 0&&(t=ou(t,1/r,i)),t}function gC(t,e=0,n=1,i=.5,r,s=t,o=t){if(fi.test(e)&&(e=parseFloat(e),e=xt(o.min,o.max,e/100)-o.min),typeof e!="number")return;let a=xt(s.min,s.max,i);t===s&&(a-=e),t.min=r0(t.min,e,n,a,r),t.max=r0(t.max,e,n,a,r)}function s0(t,e,[n,i,r],s,o){gC(t,e[n],e[i],e[r],e.scale,s,o)}const vC=["x","scaleX","originX"],xC=["y","scaleY","originY"];function o0(t,e,n,i){s0(t.x,e,vC,n?n.x:void 0,i?i.x:void 0),s0(t.y,e,xC,n?n.y:void 0,i?i.y:void 0)}function a0(t){return t.translate===0&&t.scale===1}function L1(t){return a0(t.x)&&a0(t.y)}function yC(t,e){return t.x.min===e.x.min&&t.x.max===e.x.max&&t.y.min===e.y.min&&t.y.max===e.y.max}function U1(t,e){return Math.round(t.x.min)===Math.round(e.x.min)&&Math.round(t.x.max)===Math.round(e.x.max)&&Math.round(t.y.min)===Math.round(e.y.min)&&Math.round(t.y.max)===Math.round(e.y.max)}function l0(t){return Mn(t.x)/Mn(t.y)}class _C{constructor(){this.members=[]}add(e){km(this.members,e),e.scheduleRender()}remove(e){if(Hu(this.members,e),e===this.prevLead&&(this.prevLead=void 0),e===this.lead){const n=this.members[this.members.length-1];n&&this.promote(n)}}relegate(e){const n=this.members.findIndex(r=>e===r);if(n===0)return!1;let i;for(let r=n;r>=0;r--){const s=this.members[r];if(s.isPresent!==!1){i=s;break}}return i?(this.promote(i),!0):!1}promote(e,n){const i=this.lead;if(e!==i&&(this.prevLead=i,this.lead=e,e.show(),i)){i.instance&&i.scheduleRender(),e.scheduleRender(),e.resumeFrom=i,n&&(e.resumeFrom.preserveOpacity=!0),i.snapshot&&(e.snapshot=i.snapshot,e.snapshot.latestValues=i.animationValues||i.latestValues),e.root&&e.root.isUpdating&&(e.isLayoutDirty=!0);const{crossfade:r}=e.options;r===!1&&i.hide()}}exitAnimationComplete(){this.members.forEach(e=>{const{options:n,resumingFrom:i}=e;n.onExitComplete&&n.onExitComplete(),i&&i.options.onExitComplete&&i.options.onExitComplete()})}scheduleRender(){this.members.forEach(e=>{e.instance&&e.scheduleRender(!1)})}removeLeadSnapshot(){this.lead&&this.lead.snapshot&&(this.lead.snapshot=void 0)}}function c0(t,e,n){let i="";const r=t.x.translate/e.x,s=t.y.translate/e.y;if((r||s)&&(i=`translate3d(${r}px, ${s}px, 0) `),(e.x!==1||e.y!==1)&&(i+=`scale(${1/e.x}, ${1/e.y}) `),n){const{rotate:l,rotateX:c,rotateY:u}=n;l&&(i+=`rotate(${l}deg) `),c&&(i+=`rotateX(${c}deg) `),u&&(i+=`rotateY(${u}deg) `)}const o=t.x.scale*e.x,a=t.y.scale*e.y;return(o!==1||a!==1)&&(i+=`scale(${o}, ${a})`),i||"none"}const SC=(t,e)=>t.depth-e.depth;class wC{constructor(){this.children=[],this.isDirty=!1}add(e){km(this.children,e),this.isDirty=!0}remove(e){Hu(this.children,e),this.isDirty=!0}forEach(e){this.isDirty&&this.children.sort(SC),this.isDirty=!1,this.children.forEach(e)}}function EC(t,e){const n=performance.now(),i=({timestamp:r})=>{const s=r-n;s>=e&&(ii(i),t(s-e))};return ct.read(i,!0),()=>ii(i)}function MC(t){window.MotionDebug&&window.MotionDebug.record(t)}function k1(t){return t instanceof SVGElement&&t.tagName!=="svg"}function Fm(t,e,n){const i=Zt(t)?t:Vi(t);return i.start(Um("",i,e,n)),i.animation}const u0=["","X","Y","Z"],bC={visibility:"hidden"},d0=1e3;let TC=0;const Yr={type:"projectionFrame",totalNodes:0,resolvedTargetDeltas:0,recalculatedProjection:0};function N1({attachResizeListener:t,defaultParent:e,measureScroll:n,checkIsScrollRoot:i,resetTransform:r}){return class{constructor(o={},a=e==null?void 0:e()){this.id=TC++,this.animationId=0,this.children=new Set,this.options={},this.isTreeAnimating=!1,this.isAnimationBlocked=!1,this.isLayoutDirty=!1,this.isProjectionDirty=!1,this.isSharedProjectionDirty=!1,this.isTransformDirty=!1,this.updateManuallyBlocked=!1,this.updateBlockedByResize=!1,this.isUpdating=!1,this.isSVG=!1,this.needsReset=!1,this.shouldResetTransform=!1,this.treeScale={x:1,y:1},this.eventHandlers=new Map,this.hasTreeAnimated=!1,this.updateScheduled=!1,this.projectionUpdateScheduled=!1,this.checkUpdateFailed=()=>{this.isUpdating&&(this.isUpdating=!1,this.clearAllSnapshots())},this.updateProjection=()=>{this.projectionUpdateScheduled=!1,Yr.totalNodes=Yr.resolvedTargetDeltas=Yr.recalculatedProjection=0,this.nodes.forEach(RC),this.nodes.forEach(kC),this.nodes.forEach(NC),this.nodes.forEach(PC),MC(Yr)},this.hasProjected=!1,this.isVisible=!0,this.animationProgress=0,this.sharedNodes=new Map,this.latestValues=o,this.root=a?a.root||a:this,this.path=a?[...a.path,a]:[],this.parent=a,this.depth=a?a.depth+1:0;for(let l=0;l<this.path.length;l++)this.path[l].shouldResetTransform=!0;this.root===this&&(this.nodes=new wC)}addEventListener(o,a){return this.eventHandlers.has(o)||this.eventHandlers.set(o,new Nm),this.eventHandlers.get(o).add(a)}notifyListeners(o,...a){const l=this.eventHandlers.get(o);l&&l.notify(...a)}hasListeners(o){return this.eventHandlers.has(o)}mount(o,a=this.root.hasTreeAnimated){if(this.instance)return;this.isSVG=k1(o),this.instance=o;const{layoutId:l,layout:c,visualElement:u}=this.options;if(u&&!u.current&&u.mount(o),this.root.nodes.add(this),this.parent&&this.parent.children.add(this),a&&(c||l)&&(this.isLayoutDirty=!0),t){let d;const f=()=>this.root.updateBlockedByResize=!1;t(o,()=>{this.root.updateBlockedByResize=!0,d&&d(),d=EC(f,250),_c.hasAnimatedSinceResize&&(_c.hasAnimatedSinceResize=!1,this.nodes.forEach(h0))})}l&&this.root.registerSharedNode(l,this),this.options.animate!==!1&&u&&(l||c)&&this.addEventListener("didUpdate",({delta:d,hasLayoutChanged:f,hasRelativeTargetChanged:p,layout:g})=>{if(this.isTreeAnimationBlocked()){this.target=void 0,this.relativeTarget=void 0;return}const y=this.options.transition||u.getDefaultTransition()||BC,{onLayoutAnimationStart:m,onLayoutAnimationComplete:h}=u.getProps(),x=!this.targetLayout||!U1(this.targetLayout,g)||p,v=!f&&p;if(this.options.layoutRoot||this.resumeFrom&&this.resumeFrom.instance||v||f&&(x||!this.currentAnimation)){this.resumeFrom&&(this.resumingFrom=this.resumeFrom,this.resumingFrom.resumingFrom=void 0),this.setAnimationOrigin(d,v);const _={...Lm(y,"layout"),onPlay:m,onComplete:h};(u.shouldReduceMotion||this.options.layoutRoot)&&(_.delay=0,_.type=!1),this.startAnimation(_)}else f||h0(this),this.isLead()&&this.options.onExitComplete&&this.options.onExitComplete();this.targetLayout=g})}unmount(){this.options.layoutId&&this.willUpdate(),this.root.nodes.remove(this);const o=this.getStack();o&&o.remove(this),this.parent&&this.parent.children.delete(this),this.instance=void 0,ii(this.updateProjection)}blockUpdate(){this.updateManuallyBlocked=!0}unblockUpdate(){this.updateManuallyBlocked=!1}isUpdateBlocked(){return this.updateManuallyBlocked||this.updateBlockedByResize}isTreeAnimationBlocked(){return this.isAnimationBlocked||this.parent&&this.parent.isTreeAnimationBlocked()||!1}startUpdate(){this.isUpdateBlocked()||(this.isUpdating=!0,this.nodes&&this.nodes.forEach(IC),this.animationId++)}getTransformTemplate(){const{visualElement:o}=this.options;return o&&o.getProps().transformTemplate}willUpdate(o=!0){if(this.root.hasTreeAnimated=!0,this.root.isUpdateBlocked()){this.options.onExitComplete&&this.options.onExitComplete();return}if(!this.root.isUpdating&&this.root.startUpdate(),this.isLayoutDirty)return;this.isLayoutDirty=!0;for(let u=0;u<this.path.length;u++){const d=this.path[u];d.shouldResetTransform=!0,d.updateScroll("snapshot"),d.options.layoutRoot&&d.willUpdate(!1)}const{layoutId:a,layout:l}=this.options;if(a===void 0&&!l)return;const c=this.getTransformTemplate();this.prevTransformTemplateValue=c?c(this.latestValues,""):void 0,this.updateSnapshot(),o&&this.notifyListeners("willUpdate")}update(){if(this.updateScheduled=!1,this.isUpdateBlocked()){this.unblockUpdate(),this.clearAllSnapshots(),this.nodes.forEach(f0);return}this.isUpdating||this.nodes.forEach(LC),this.isUpdating=!1,this.nodes.forEach(UC),this.nodes.forEach(AC),this.nodes.forEach(CC),this.clearAllSnapshots();const a=performance.now();Yt.delta=Rr(0,1e3/60,a-Yt.timestamp),Yt.timestamp=a,Yt.isProcessing=!0,Sd.update.process(Yt),Sd.preRender.process(Yt),Sd.render.process(Yt),Yt.isProcessing=!1}didUpdate(){this.updateScheduled||(this.updateScheduled=!0,queueMicrotask(()=>this.update()))}clearAllSnapshots(){this.nodes.forEach(DC),this.sharedNodes.forEach(FC)}scheduleUpdateProjection(){this.projectionUpdateScheduled||(this.projectionUpdateScheduled=!0,ct.preRender(this.updateProjection,!1,!0))}scheduleCheckAfterUnmount(){ct.postRender(()=>{this.isLayoutDirty?this.root.didUpdate():this.root.checkUpdateFailed()})}updateSnapshot(){this.snapshot||!this.instance||(this.snapshot=this.measure())}updateLayout(){if(!this.instance||(this.updateScroll(),!(this.options.alwaysMeasureLayout&&this.isLead())&&!this.isLayoutDirty))return;if(this.resumeFrom&&!this.resumeFrom.instance)for(let l=0;l<this.path.length;l++)this.path[l].updateScroll();const o=this.layout;this.layout=this.measure(!1),this.layoutCorrected=Pt(),this.isLayoutDirty=!1,this.projectionDelta=void 0,this.notifyListeners("measure",this.layout.layoutBox);const{visualElement:a}=this.options;a&&a.notify("LayoutMeasure",this.layout.layoutBox,o?o.layoutBox:void 0)}updateScroll(o="measure"){let a=!!(this.options.layoutScroll&&this.instance);this.scroll&&this.scroll.animationId===this.root.animationId&&this.scroll.phase===o&&(a=!1),a&&(this.scroll={animationId:this.root.animationId,phase:o,isRoot:i(this.instance),offset:n(this.instance)})}resetTransform(){if(!r)return;const o=this.isLayoutDirty||this.shouldResetTransform,a=this.projectionDelta&&!L1(this.projectionDelta),l=this.getTransformTemplate(),c=l?l(this.latestValues,""):void 0,u=c!==this.prevTransformTemplateValue;o&&(a||$r(this.latestValues)||u)&&(r(this.instance,c),this.shouldResetTransform=!1,this.scheduleRender())}measure(o=!0){const a=this.measurePageBox();let l=this.removeElementScroll(a);return o&&(l=this.removeTransform(l)),VC(l),{animationId:this.root.animationId,measuredBox:a,layoutBox:l,latestValues:{},source:this.id}}measurePageBox(){const{visualElement:o}=this.options;if(!o)return Pt();const a=o.measureViewportBox(),{scroll:l}=this.root;return l&&(or(a.x,l.offset.x),or(a.y,l.offset.y)),a}removeElementScroll(o){const a=Pt();Cn(a,o);for(let l=0;l<this.path.length;l++){const c=this.path[l],{scroll:u,options:d}=c;if(c!==this.root&&u&&d.layoutScroll){if(u.isRoot){Cn(a,o);const{scroll:f}=this.root;f&&(or(a.x,-f.offset.x),or(a.y,-f.offset.y))}or(a.x,u.offset.x),or(a.y,u.offset.y)}}return a}applyTransform(o,a=!1){const l=Pt();Cn(l,o);for(let c=0;c<this.path.length;c++){const u=this.path[c];!a&&u.options.layoutScroll&&u.scroll&&u!==u.root&&Zs(l,{x:-u.scroll.offset.x,y:-u.scroll.offset.y}),$r(u.latestValues)&&Zs(l,u.latestValues)}return $r(this.latestValues)&&Zs(l,this.latestValues),l}removeTransform(o){const a=Pt();Cn(a,o);for(let l=0;l<this.path.length;l++){const c=this.path[l];if(!c.instance||!$r(c.latestValues))continue;_h(c.latestValues)&&c.updateSnapshot();const u=Pt(),d=c.measurePageBox();Cn(u,d),o0(a,c.latestValues,c.snapshot?c.snapshot.layoutBox:void 0,u)}return $r(this.latestValues)&&o0(a,this.latestValues),a}setTargetDelta(o){this.targetDelta=o,this.root.scheduleUpdateProjection(),this.isProjectionDirty=!0}setOptions(o){this.options={...this.options,...o,crossfade:o.crossfade!==void 0?o.crossfade:!0}}clearMeasurements(){this.scroll=void 0,this.layout=void 0,this.snapshot=void 0,this.prevTransformTemplateValue=void 0,this.targetDelta=void 0,this.target=void 0,this.isLayoutDirty=!1}forceRelativeParentToResolveTarget(){this.relativeParent&&this.relativeParent.resolvedRelativeTargetAt!==Yt.timestamp&&this.relativeParent.resolveTargetDelta(!0)}resolveTargetDelta(o=!1){var a;const l=this.getLead();this.isProjectionDirty||(this.isProjectionDirty=l.isProjectionDirty),this.isTransformDirty||(this.isTransformDirty=l.isTransformDirty),this.isSharedProjectionDirty||(this.isSharedProjectionDirty=l.isSharedProjectionDirty);const c=!!this.resumingFrom||this!==l;if(!(o||c&&this.isSharedProjectionDirty||this.isProjectionDirty||!((a=this.parent)===null||a===void 0)&&a.isProjectionDirty||this.attemptToResolveRelativeTarget))return;const{layout:d,layoutId:f}=this.options;if(!(!this.layout||!(d||f))){if(this.resolvedRelativeTargetAt=Yt.timestamp,!this.targetDelta&&!this.relativeTarget){const p=this.getClosestProjectingParent();p&&p.layout&&this.animationProgress!==1?(this.relativeParent=p,this.forceRelativeParentToResolveTarget(),this.relativeTarget=Pt(),this.relativeTargetOrigin=Pt(),ya(this.relativeTargetOrigin,this.layout.layoutBox,p.layout.layoutBox),Cn(this.relativeTarget,this.relativeTargetOrigin)):this.relativeParent=this.relativeTarget=void 0}if(!(!this.relativeTarget&&!this.targetDelta)){if(this.target||(this.target=Pt(),this.targetWithTransforms=Pt()),this.relativeTarget&&this.relativeTargetOrigin&&this.relativeParent&&this.relativeParent.target?(this.forceRelativeParentToResolveTarget(),W2(this.target,this.relativeTarget,this.relativeParent.target)):this.targetDelta?(this.resumingFrom?this.target=this.applyTransform(this.layout.layoutBox):Cn(this.target,this.layout.layoutBox),T1(this.target,this.targetDelta)):Cn(this.target,this.layout.layoutBox),this.attemptToResolveRelativeTarget){this.attemptToResolveRelativeTarget=!1;const p=this.getClosestProjectingParent();p&&!!p.resumingFrom==!!this.resumingFrom&&!p.options.layoutScroll&&p.target&&this.animationProgress!==1?(this.relativeParent=p,this.forceRelativeParentToResolveTarget(),this.relativeTarget=Pt(),this.relativeTargetOrigin=Pt(),ya(this.relativeTargetOrigin,this.target,p.target),Cn(this.relativeTarget,this.relativeTargetOrigin)):this.relativeParent=this.relativeTarget=void 0}Yr.resolvedTargetDeltas++}}}getClosestProjectingParent(){if(!(!this.parent||_h(this.parent.latestValues)||b1(this.parent.latestValues)))return this.parent.isProjecting()?this.parent:this.parent.getClosestProjectingParent()}isProjecting(){return!!((this.relativeTarget||this.targetDelta||this.options.layoutRoot)&&this.layout)}calcProjection(){var o;const a=this.getLead(),l=!!this.resumingFrom||this!==a;let c=!0;if((this.isProjectionDirty||!((o=this.parent)===null||o===void 0)&&o.isProjectionDirty)&&(c=!1),l&&(this.isSharedProjectionDirty||this.isTransformDirty)&&(c=!1),this.resolvedRelativeTargetAt===Yt.timestamp&&(c=!1),c)return;const{layout:u,layoutId:d}=this.options;if(this.isTreeAnimating=!!(this.parent&&this.parent.isTreeAnimating||this.currentAnimation||this.pendingAnimation),this.isTreeAnimating||(this.targetDelta=this.relativeTarget=void 0),!this.layout||!(u||d))return;Cn(this.layoutCorrected,this.layout.layoutBox);const f=this.treeScale.x,p=this.treeScale.y;J2(this.layoutCorrected,this.treeScale,this.path,l),a.layout&&!a.target&&(this.treeScale.x!==1||this.treeScale.y!==1)&&(a.target=a.layout.layoutBox);const{target:g}=a;if(!g){this.projectionTransform&&(this.projectionDelta=qs(),this.projectionTransform="none",this.scheduleRender());return}this.projectionDelta||(this.projectionDelta=qs(),this.projectionDeltaWithTransform=qs());const y=this.projectionTransform;xa(this.projectionDelta,this.layoutCorrected,g,this.latestValues),this.projectionTransform=c0(this.projectionDelta,this.treeScale),(this.projectionTransform!==y||this.treeScale.x!==f||this.treeScale.y!==p)&&(this.hasProjected=!0,this.scheduleRender(),this.notifyListeners("projectionUpdate",g)),Yr.recalculatedProjection++}hide(){this.isVisible=!1}show(){this.isVisible=!0}scheduleRender(o=!0){if(this.options.scheduleRender&&this.options.scheduleRender(),o){const a=this.getStack();a&&a.scheduleRender()}this.resumingFrom&&!this.resumingFrom.instance&&(this.resumingFrom=void 0)}setAnimationOrigin(o,a=!1){const l=this.snapshot,c=l?l.latestValues:{},u={...this.latestValues},d=qs();(!this.relativeParent||!this.relativeParent.options.layoutRoot)&&(this.relativeTarget=this.relativeTargetOrigin=void 0),this.attemptToResolveRelativeTarget=!a;const f=Pt(),p=l?l.source:void 0,g=this.layout?this.layout.source:void 0,y=p!==g,m=this.getStack(),h=!m||m.members.length<=1,x=!!(y&&!h&&this.options.crossfade===!0&&!this.path.some(zC));this.animationProgress=0;let v;this.mixTargetDelta=_=>{const D=_/1e3;p0(d.x,o.x,D),p0(d.y,o.y,D),this.setTargetDelta(d),this.relativeTarget&&this.relativeTargetOrigin&&this.layout&&this.relativeParent&&this.relativeParent.layout&&(ya(f,this.layout.layoutBox,this.relativeParent.layout.layoutBox),OC(this.relativeTarget,this.relativeTargetOrigin,f,D),v&&yC(this.relativeTarget,v)&&(this.isProjectionDirty=!1),v||(v=Pt()),Cn(v,this.relativeTarget)),y&&(this.animationValues=u,hC(u,c,this.latestValues,D,x,h)),this.root.scheduleUpdateProjection(),this.scheduleRender(),this.animationProgress=D},this.mixTargetDelta(this.options.layoutRoot?1e3:0)}startAnimation(o){this.notifyListeners("animationStart"),this.currentAnimation&&this.currentAnimation.stop(),this.resumingFrom&&this.resumingFrom.currentAnimation&&this.resumingFrom.currentAnimation.stop(),this.pendingAnimation&&(ii(this.pendingAnimation),this.pendingAnimation=void 0),this.pendingAnimation=ct.update(()=>{_c.hasAnimatedSinceResize=!0,this.currentAnimation=Fm(0,d0,{...o,onUpdate:a=>{this.mixTargetDelta(a),o.onUpdate&&o.onUpdate(a)},onComplete:()=>{o.onComplete&&o.onComplete(),this.completeAnimation()}}),this.resumingFrom&&(this.resumingFrom.currentAnimation=this.currentAnimation),this.pendingAnimation=void 0})}completeAnimation(){this.resumingFrom&&(this.resumingFrom.currentAnimation=void 0,this.resumingFrom.preserveOpacity=void 0);const o=this.getStack();o&&o.exitAnimationComplete(),this.resumingFrom=this.currentAnimation=this.animationValues=void 0,this.notifyListeners("animationComplete")}finishAnimation(){this.currentAnimation&&(this.mixTargetDelta&&this.mixTargetDelta(d0),this.currentAnimation.stop()),this.completeAnimation()}applyTransformsToTarget(){const o=this.getLead();let{targetWithTransforms:a,target:l,layout:c,latestValues:u}=o;if(!(!a||!l||!c)){if(this!==o&&this.layout&&c&&I1(this.options.animationType,this.layout.layoutBox,c.layoutBox)){l=this.target||Pt();const d=Mn(this.layout.layoutBox.x);l.x.min=o.target.x.min,l.x.max=l.x.min+d;const f=Mn(this.layout.layoutBox.y);l.y.min=o.target.y.min,l.y.max=l.y.min+f}Cn(a,l),Zs(a,u),xa(this.projectionDeltaWithTransform,this.layoutCorrected,a,u)}}registerSharedNode(o,a){this.sharedNodes.has(o)||this.sharedNodes.set(o,new _C),this.sharedNodes.get(o).add(a);const c=a.options.initialPromotionConfig;a.promote({transition:c?c.transition:void 0,preserveFollowOpacity:c&&c.shouldPreserveFollowOpacity?c.shouldPreserveFollowOpacity(a):void 0})}isLead(){const o=this.getStack();return o?o.lead===this:!0}getLead(){var o;const{layoutId:a}=this.options;return a?((o=this.getStack())===null||o===void 0?void 0:o.lead)||this:this}getPrevLead(){var o;const{layoutId:a}=this.options;return a?(o=this.getStack())===null||o===void 0?void 0:o.prevLead:void 0}getStack(){const{layoutId:o}=this.options;if(o)return this.root.sharedNodes.get(o)}promote({needsReset:o,transition:a,preserveFollowOpacity:l}={}){const c=this.getStack();c&&c.promote(this,l),o&&(this.projectionDelta=void 0,this.needsReset=!0),a&&this.setOptions({transition:a})}relegate(){const o=this.getStack();return o?o.relegate(this):!1}resetRotation(){const{visualElement:o}=this.options;if(!o)return;let a=!1;const{latestValues:l}=o;if((l.rotate||l.rotateX||l.rotateY||l.rotateZ)&&(a=!0),!a)return;const c={};for(let u=0;u<u0.length;u++){const d="rotate"+u0[u];l[d]&&(c[d]=l[d],o.setStaticValue(d,0))}o.render();for(const u in c)o.setStaticValue(u,c[u]);o.scheduleRender()}getProjectionStyles(o){var a,l;if(!this.instance||this.isSVG)return;if(!this.isVisible)return bC;const c={visibility:""},u=this.getTransformTemplate();if(this.needsReset)return this.needsReset=!1,c.opacity="",c.pointerEvents=yc(o==null?void 0:o.pointerEvents)||"",c.transform=u?u(this.latestValues,""):"none",c;const d=this.getLead();if(!this.projectionDelta||!this.layout||!d.target){const y={};return this.options.layoutId&&(y.opacity=this.latestValues.opacity!==void 0?this.latestValues.opacity:1,y.pointerEvents=yc(o==null?void 0:o.pointerEvents)||""),this.hasProjected&&!$r(this.latestValues)&&(y.transform=u?u({},""):"none",this.hasProjected=!1),y}const f=d.animationValues||d.latestValues;this.applyTransformsToTarget(),c.transform=c0(this.projectionDeltaWithTransform,this.treeScale,f),u&&(c.transform=u(f,c.transform));const{x:p,y:g}=this.projectionDelta;c.transformOrigin=`${p.origin*100}% ${g.origin*100}% 0`,d.animationValues?c.opacity=d===this?(l=(a=f.opacity)!==null&&a!==void 0?a:this.latestValues.opacity)!==null&&l!==void 0?l:1:this.preserveOpacity?this.latestValues.opacity:f.opacityExit:c.opacity=d===this?f.opacity!==void 0?f.opacity:"":f.opacityExit!==void 0?f.opacityExit:0;for(const y in Jc){if(f[y]===void 0)continue;const{correct:m,applyTo:h}=Jc[y],x=c.transform==="none"?f[y]:m(f[y],d);if(h){const v=h.length;for(let _=0;_<v;_++)c[h[_]]=x}else c[y]=x}return this.options.layoutId&&(c.pointerEvents=d===this?yc(o==null?void 0:o.pointerEvents)||"":"none"),c}clearSnapshot(){this.resumeFrom=this.snapshot=void 0}resetTree(){this.root.nodes.forEach(o=>{var a;return(a=o.currentAnimation)===null||a===void 0?void 0:a.stop()}),this.root.nodes.forEach(f0),this.root.sharedNodes.clear()}}}function AC(t){t.updateLayout()}function CC(t){var e;const n=((e=t.resumeFrom)===null||e===void 0?void 0:e.snapshot)||t.snapshot;if(t.isLead()&&t.layout&&n&&t.hasListeners("didUpdate")){const{layoutBox:i,measuredBox:r}=t.layout,{animationType:s}=t.options,o=n.source!==t.layout.source;s==="size"?Pn(d=>{const f=o?n.measuredBox[d]:n.layoutBox[d],p=Mn(f);f.min=i[d].min,f.max=f.min+p}):I1(s,n.layoutBox,i)&&Pn(d=>{const f=o?n.measuredBox[d]:n.layoutBox[d],p=Mn(i[d]);f.max=f.min+p,t.relativeTarget&&!t.currentAnimation&&(t.isProjectionDirty=!0,t.relativeTarget[d].max=t.relativeTarget[d].min+p)});const a=qs();xa(a,i,n.layoutBox);const l=qs();o?xa(l,t.applyTransform(r,!0),n.measuredBox):xa(l,i,n.layoutBox);const c=!L1(a);let u=!1;if(!t.resumeFrom){const d=t.getClosestProjectingParent();if(d&&!d.resumeFrom){const{snapshot:f,layout:p}=d;if(f&&p){const g=Pt();ya(g,n.layoutBox,f.layoutBox);const y=Pt();ya(y,i,p.layoutBox),U1(g,y)||(u=!0),d.options.layoutRoot&&(t.relativeTarget=y,t.relativeTargetOrigin=g,t.relativeParent=d)}}}t.notifyListeners("didUpdate",{layout:i,snapshot:n,delta:l,layoutDelta:a,hasLayoutChanged:c,hasRelativeTargetChanged:u})}else if(t.isLead()){const{onExitComplete:i}=t.options;i&&i()}t.options.transition=void 0}function RC(t){Yr.totalNodes++,t.parent&&(t.isProjecting()||(t.isProjectionDirty=t.parent.isProjectionDirty),t.isSharedProjectionDirty||(t.isSharedProjectionDirty=!!(t.isProjectionDirty||t.parent.isProjectionDirty||t.parent.isSharedProjectionDirty)),t.isTransformDirty||(t.isTransformDirty=t.parent.isTransformDirty))}function PC(t){t.isProjectionDirty=t.isSharedProjectionDirty=t.isTransformDirty=!1}function DC(t){t.clearSnapshot()}function f0(t){t.clearMeasurements()}function LC(t){t.isLayoutDirty=!1}function UC(t){const{visualElement:e}=t.options;e&&e.getProps().onBeforeLayoutMeasure&&e.notify("BeforeLayoutMeasure"),t.resetTransform()}function h0(t){t.finishAnimation(),t.targetDelta=t.relativeTarget=t.target=void 0,t.isProjectionDirty=!0}function kC(t){t.resolveTargetDelta()}function NC(t){t.calcProjection()}function IC(t){t.resetRotation()}function FC(t){t.removeLeadSnapshot()}function p0(t,e,n){t.translate=xt(e.translate,0,n),t.scale=xt(e.scale,1,n),t.origin=e.origin,t.originPoint=e.originPoint}function m0(t,e,n,i){t.min=xt(e.min,n.min,i),t.max=xt(e.max,n.max,i)}function OC(t,e,n,i){m0(t.x,e.x,n.x,i),m0(t.y,e.y,n.y,i)}function zC(t){return t.animationValues&&t.animationValues.opacityExit!==void 0}const BC={duration:.45,ease:[.4,0,.1,1]},g0=t=>typeof navigator<"u"&&navigator.userAgent.toLowerCase().includes(t),v0=g0("applewebkit/")&&!g0("chrome/")?Math.round:At;function x0(t){t.min=v0(t.min),t.max=v0(t.max)}function VC(t){x0(t.x),x0(t.y)}function I1(t,e,n){return t==="position"||t==="preserve-aspect"&&!xh(l0(e),l0(n),.2)}const HC=N1({attachResizeListener:(t,e)=>Pi(t,"resize",e),measureScroll:()=>({x:document.documentElement.scrollLeft||document.body.scrollLeft,y:document.documentElement.scrollTop||document.body.scrollTop}),checkIsScrollRoot:()=>!0}),Ld={current:void 0},F1=N1({measureScroll:t=>({x:t.scrollLeft,y:t.scrollTop}),defaultParent:()=>{if(!Ld.current){const t=new HC({});t.mount(window),t.setOptions({layoutScroll:!0}),Ld.current=t}return Ld.current},resetTransform:(t,e)=>{t.style.transform=e!==void 0?e:"none"},checkIsScrollRoot:t=>window.getComputedStyle(t).position==="fixed"}),GC={pan:{Feature:aC},drag:{Feature:oC,ProjectionNode:F1,MeasureLayout:R1}},WC=/var\((--[a-zA-Z0-9-_]+),? ?([a-zA-Z0-9 ()%#.,-]+)?\)/;function jC(t){const e=WC.exec(t);if(!e)return[,];const[,n,i]=e;return[n,i]}function wh(t,e,n=1){const[i,r]=jC(t);if(!i)return;const s=window.getComputedStyle(e).getPropertyValue(i);if(s){const o=s.trim();return y1(o)?parseFloat(o):o}else return ch(r)?wh(r,e,n+1):r}function XC(t,{...e},n){const i=t.current;if(!(i instanceof Element))return{target:e,transitionEnd:n};n&&(n={...n}),t.values.forEach(r=>{const s=r.get();if(!ch(s))return;const o=wh(s,i);o&&r.set(o)});for(const r in e){const s=e[r];if(!ch(s))continue;const o=wh(s,i);o&&(e[r]=o,n||(n={}),n[r]===void 0&&(n[r]=s))}return{target:e,transitionEnd:n}}const $C=new Set(["width","height","top","left","right","bottom","x","y","translateX","translateY"]),O1=t=>$C.has(t),YC=t=>Object.keys(t).some(O1),y0=t=>t===ys||t===ze,_0=(t,e)=>parseFloat(t.split(", ")[e]),S0=(t,e)=>(n,{transform:i})=>{if(i==="none"||!i)return 0;const r=i.match(/^matrix3d\((.+)\)$/);if(r)return _0(r[1],e);{const s=i.match(/^matrix\((.+)\)$/);return s?_0(s[1],t):0}},KC=new Set(["x","y","z"]),qC=qa.filter(t=>!KC.has(t));function ZC(t){const e=[];return qC.forEach(n=>{const i=t.getValue(n);i!==void 0&&(e.push([n,i.get()]),i.set(n.startsWith("scale")?1:0))}),e.length&&t.render(),e}const xo={width:({x:t},{paddingLeft:e="0",paddingRight:n="0"})=>t.max-t.min-parseFloat(e)-parseFloat(n),height:({y:t},{paddingTop:e="0",paddingBottom:n="0"})=>t.max-t.min-parseFloat(e)-parseFloat(n),top:(t,{top:e})=>parseFloat(e),left:(t,{left:e})=>parseFloat(e),bottom:({y:t},{top:e})=>parseFloat(e)+(t.max-t.min),right:({x:t},{left:e})=>parseFloat(e)+(t.max-t.min),x:S0(4,13),y:S0(5,14)};xo.translateX=xo.x;xo.translateY=xo.y;const QC=(t,e,n)=>{const i=e.measureViewportBox(),r=e.current,s=getComputedStyle(r),{display:o}=s,a={};o==="none"&&e.setStaticValue("display",t.display||"block"),n.forEach(c=>{a[c]=xo[c](i,s)}),e.render();const l=e.measureViewportBox();return n.forEach(c=>{const u=e.getValue(c);u&&u.jump(a[c]),t[c]=xo[c](l,s)}),t},JC=(t,e,n={},i={})=>{e={...e},i={...i};const r=Object.keys(e).filter(O1);let s=[],o=!1;const a=[];if(r.forEach(l=>{const c=t.getValue(l);if(!t.hasValue(l))return;let u=n[l],d=Go(u);const f=e[l];let p;if(tu(f)){const g=f.length,y=f[0]===null?1:0;u=f[y],d=Go(u);for(let m=y;m<g&&f[m]!==null;m++)p?bm(Go(f[m])===p):p=Go(f[m])}else p=Go(f);if(d!==p)if(y0(d)&&y0(p)){const g=c.get();typeof g=="string"&&c.set(parseFloat(g)),typeof f=="string"?e[l]=parseFloat(f):Array.isArray(f)&&p===ze&&(e[l]=f.map(parseFloat))}else d!=null&&d.transform&&(p!=null&&p.transform)&&(u===0||f===0)?u===0?c.set(p.transform(u)):e[l]=d.transform(f):(o||(s=ZC(t),o=!0),a.push(l),i[l]=i[l]!==void 0?i[l]:e[l],c.jump(f))}),a.length){const l=a.indexOf("height")>=0?window.pageYOffset:null,c=QC(e,t,a);return s.length&&s.forEach(([u,d])=>{t.getValue(u).set(d)}),t.render(),ku&&l!==null&&window.scrollTo({top:l}),{target:c,transitionEnd:i}}else return{target:e,transitionEnd:i}};function eR(t,e,n,i){return YC(e)?JC(t,e,n,i):{target:e,transitionEnd:i}}const tR=(t,e,n,i)=>{const r=XC(t,e,i);return e=r.target,i=r.transitionEnd,eR(t,e,n,i)},au={current:null},Om={current:!1};function z1(){if(Om.current=!0,!!ku)if(window.matchMedia){const t=window.matchMedia("(prefers-reduced-motion)"),e=()=>au.current=t.matches;t.addListener(e),e()}else au.current=!1}function nR(t,e,n){const{willChange:i}=e;for(const r in e){const s=e[r],o=n[r];if(Zt(s))t.addValue(r,s),su(i)&&i.add(r);else if(Zt(o))t.addValue(r,Vi(s,{owner:t})),su(i)&&i.remove(r);else if(o!==s)if(t.hasValue(r)){const a=t.getValue(r);!a.hasAnimated&&a.set(s)}else{const a=t.getStaticValue(r);t.addValue(r,Vi(a!==void 0?a:s,{owner:t}))}}for(const r in n)e[r]===void 0&&t.removeValue(r);return e}const Ha=new WeakMap,B1=Object.keys(Va),iR=B1.length,w0=["AnimationStart","AnimationComplete","Update","BeforeLayoutMeasure","LayoutMeasure","LayoutAnimationStart","LayoutAnimationComplete"],rR=gm.length;class sR{constructor({parent:e,props:n,presenceContext:i,reducedMotionConfig:r,visualState:s},o={}){this.current=null,this.children=new Set,this.isVariantNode=!1,this.isControllingVariants=!1,this.shouldReduceMotion=null,this.values=new Map,this.features={},this.valueSubscriptions=new Map,this.prevMotionValues={},this.events={},this.propEventSubscriptions={},this.notifyUpdate=()=>this.notify("Update",this.latestValues),this.render=()=>{this.current&&(this.triggerBuild(),this.renderInstance(this.current,this.renderState,this.props.style,this.projection))},this.scheduleRender=()=>ct.render(this.render,!1,!0);const{latestValues:a,renderState:l}=s;this.latestValues=a,this.baseTarget={...a},this.initialValues=n.initial?{...a}:{},this.renderState=l,this.parent=e,this.props=n,this.presenceContext=i,this.depth=e?e.depth+1:0,this.reducedMotionConfig=r,this.options=o,this.isControllingVariants=Fu(n),this.isVariantNode=ES(n),this.isVariantNode&&(this.variantChildren=new Set),this.manuallyAnimateOnMount=!!(e&&e.current);const{willChange:c,...u}=this.scrapeMotionValuesFromProps(n,{});for(const d in u){const f=u[d];a[d]!==void 0&&Zt(f)&&(f.set(a[d],!1),su(c)&&c.add(d))}}scrapeMotionValuesFromProps(e,n){return{}}mount(e){this.current=e,Ha.set(e,this),this.projection&&!this.projection.instance&&this.projection.mount(e),this.parent&&this.isVariantNode&&!this.isControllingVariants&&(this.removeFromVariantTree=this.parent.addVariantChild(this)),this.values.forEach((n,i)=>this.bindToMotionValue(i,n)),Om.current||z1(),this.shouldReduceMotion=this.reducedMotionConfig==="never"?!1:this.reducedMotionConfig==="always"?!0:au.current,this.parent&&this.parent.children.add(this),this.update(this.props,this.presenceContext)}unmount(){Ha.delete(this.current),this.projection&&this.projection.unmount(),ii(this.notifyUpdate),ii(this.render),this.valueSubscriptions.forEach(e=>e()),this.removeFromVariantTree&&this.removeFromVariantTree(),this.parent&&this.parent.children.delete(this);for(const e in this.events)this.events[e].clear();for(const e in this.features)this.features[e].unmount();this.current=null}bindToMotionValue(e,n){const i=xs.has(e),r=n.on("change",o=>{this.latestValues[e]=o,this.props.onUpdate&&ct.update(this.notifyUpdate,!1,!0),i&&this.projection&&(this.projection.isTransformDirty=!0)}),s=n.on("renderRequest",this.scheduleRender);this.valueSubscriptions.set(e,()=>{r(),s()})}sortNodePosition(e){return!this.current||!this.sortInstanceNodePosition||this.type!==e.type?0:this.sortInstanceNodePosition(this.current,e.current)}loadFeatures({children:e,...n},i,r,s){let o,a;for(let l=0;l<iR;l++){const c=B1[l],{isEnabled:u,Feature:d,ProjectionNode:f,MeasureLayout:p}=Va[c];f&&(o=f),u(n)&&(!this.features[c]&&d&&(this.features[c]=new d(this)),p&&(a=p))}if((this.type==="html"||this.type==="svg")&&!this.projection&&o){this.projection=new o(this.latestValues,this.parent&&this.parent.projection);const{layoutId:l,layout:c,drag:u,dragConstraints:d,layoutScroll:f,layoutRoot:p}=n;this.projection.setOptions({layoutId:l,layout:c,alwaysMeasureLayout:!!u||d&&Ys(d),visualElement:this,scheduleRender:()=>this.scheduleRender(),animationType:typeof c=="string"?c:"both",initialPromotionConfig:s,layoutScroll:f,layoutRoot:p})}return a}updateFeatures(){for(const e in this.features){const n=this.features[e];n.isMounted?n.update():(n.mount(),n.isMounted=!0)}}triggerBuild(){this.build(this.renderState,this.latestValues,this.options,this.props)}measureViewportBox(){return this.current?this.measureInstanceViewportBox(this.current,this.props):Pt()}getStaticValue(e){return this.latestValues[e]}setStaticValue(e,n){this.latestValues[e]=n}makeTargetAnimatable(e,n=!0){return this.makeTargetAnimatableFromInstance(e,this.props,n)}update(e,n){(e.transformTemplate||this.props.transformTemplate)&&this.scheduleRender(),this.prevProps=this.props,this.props=e,this.prevPresenceContext=this.presenceContext,this.presenceContext=n;for(let i=0;i<w0.length;i++){const r=w0[i];this.propEventSubscriptions[r]&&(this.propEventSubscriptions[r](),delete this.propEventSubscriptions[r]);const s=e["on"+r];s&&(this.propEventSubscriptions[r]=this.on(r,s))}this.prevMotionValues=nR(this,this.scrapeMotionValuesFromProps(e,this.prevProps),this.prevMotionValues),this.handleChildMotionValue&&this.handleChildMotionValue()}getProps(){return this.props}getVariant(e){return this.props.variants?this.props.variants[e]:void 0}getDefaultTransition(){return this.props.transition}getTransformPagePoint(){return this.props.transformPagePoint}getClosestVariantNode(){return this.isVariantNode?this:this.parent?this.parent.getClosestVariantNode():void 0}getVariantContext(e=!1){if(e)return this.parent?this.parent.getVariantContext():void 0;if(!this.isControllingVariants){const i=this.parent?this.parent.getVariantContext()||{}:{};return this.props.initial!==void 0&&(i.initial=this.props.initial),i}const n={};for(let i=0;i<rR;i++){const r=gm[i],s=this.props[r];(Ba(s)||s===!1)&&(n[r]=s)}return n}addVariantChild(e){const n=this.getClosestVariantNode();if(n)return n.variantChildren&&n.variantChildren.add(e),()=>n.variantChildren.delete(e)}addValue(e,n){n!==this.values.get(e)&&(this.removeValue(e),this.bindToMotionValue(e,n)),this.values.set(e,n),this.latestValues[e]=n.get()}removeValue(e){this.values.delete(e);const n=this.valueSubscriptions.get(e);n&&(n(),this.valueSubscriptions.delete(e)),delete this.latestValues[e],this.removeValueFromRenderState(e,this.renderState)}hasValue(e){return this.values.has(e)}getValue(e,n){if(this.props.values&&this.props.values[e])return this.props.values[e];let i=this.values.get(e);return i===void 0&&n!==void 0&&(i=Vi(n,{owner:this}),this.addValue(e,i)),i}readValue(e){var n;return this.latestValues[e]!==void 0||!this.current?this.latestValues[e]:(n=this.getBaseTargetFromProps(this.props,e))!==null&&n!==void 0?n:this.readValueFromInstance(this.current,e,this.options)}setBaseTarget(e,n){this.baseTarget[e]=n}getBaseTarget(e){var n;const{initial:i}=this.props,r=typeof i=="string"||typeof i=="object"?(n=Mm(this.props,i))===null||n===void 0?void 0:n[e]:void 0;if(i&&r!==void 0)return r;const s=this.getBaseTargetFromProps(this.props,e);return s!==void 0&&!Zt(s)?s:this.initialValues[e]!==void 0&&r===void 0?void 0:this.baseTarget[e]}on(e,n){return this.events[e]||(this.events[e]=new Nm),this.events[e].add(n)}notify(e,...n){this.events[e]&&this.events[e].notify(...n)}}class V1 extends sR{sortInstanceNodePosition(e,n){return e.compareDocumentPosition(n)&2?1:-1}getBaseTargetFromProps(e,n){return e.style?e.style[n]:void 0}removeValueFromRenderState(e,{vars:n,style:i}){delete n[e],delete i[e]}makeTargetAnimatableFromInstance({transition:e,transitionEnd:n,...i},{transformValues:r},s){let o=b2(i,e||{},this);if(r&&(n&&(n=r(n)),i&&(i=r(i)),o&&(o=r(o))),s){E2(this,i,o);const a=tR(this,i,o,n);n=a.transitionEnd,i=a.target}return{transition:e,transitionEnd:n,...i}}}function oR(t){return window.getComputedStyle(t)}class H1 extends V1{constructor(){super(...arguments),this.type="html"}readValueFromInstance(e,n){if(xs.has(n)){const i=Dm(n);return i&&i.default||0}else{const i=oR(e),r=(AS(n)?i.getPropertyValue(n):i[n])||0;return typeof r=="string"?r.trim():r}}measureInstanceViewportBox(e,{transformPagePoint:n}){return A1(e,n)}build(e,n,i,r){ym(e,n,i,r.transformTemplate)}scrapeMotionValuesFromProps(e,n){return Em(e,n)}handleChildMotionValue(){this.childSubscription&&(this.childSubscription(),delete this.childSubscription);const{children:e}=this.props;Zt(e)&&(this.childSubscription=e.on("change",n=>{this.current&&(this.current.textContent=`${n}`)}))}renderInstance(e,n,i,r){US(e,n,i,r)}}class G1 extends V1{constructor(){super(...arguments),this.type="svg",this.isSVGTag=!1}getBaseTargetFromProps(e,n){return e[n]}readValueFromInstance(e,n){if(xs.has(n)){const i=Dm(n);return i&&i.default||0}return n=kS.has(n)?n:pm(n),e.getAttribute(n)}measureInstanceViewportBox(){return Pt()}scrapeMotionValuesFromProps(e,n){return IS(e,n)}build(e,n,i,r){Sm(e,n,i,this.isSVGTag,r.transformTemplate)}renderInstance(e,n,i,r){NS(e,n,i,r)}mount(e){this.isSVGTag=wm(e.tagName),super.mount(e)}}const aR=(t,e)=>xm(t)?new G1(e,{enableHardwareAcceleration:!1}):new H1(e,{enableHardwareAcceleration:!0}),lR={layout:{ProjectionNode:F1,MeasureLayout:R1}},cR={...B2,...uA,...GC,...lR},Ve=yT((t,e)=>ZT(t,e,cR,aR));function W1(){const t=P.useRef(!1);return Nu(()=>(t.current=!0,()=>{t.current=!1}),[]),t}function uR(){const t=W1(),[e,n]=P.useState(0),i=P.useCallback(()=>{t.current&&n(e+1)},[e]);return[P.useCallback(()=>ct.postRender(i),[i]),e]}class dR extends P.Component{getSnapshotBeforeUpdate(e){const n=this.props.childRef.current;if(n&&e.isPresent&&!this.props.isPresent){const i=this.props.sizeRef.current;i.height=n.offsetHeight||0,i.width=n.offsetWidth||0,i.top=n.offsetTop,i.left=n.offsetLeft}return null}componentDidUpdate(){}render(){return this.props.children}}function fR({children:t,isPresent:e}){const n=P.useId(),i=P.useRef(null),r=P.useRef({width:0,height:0,top:0,left:0});return P.useInsertionEffect(()=>{const{width:s,height:o,top:a,left:l}=r.current;if(e||!i.current||!s||!o)return;i.current.dataset.motionPopId=n;const c=document.createElement("style");return document.head.appendChild(c),c.sheet&&c.sheet.insertRule(`
          [data-motion-pop-id="${n}"] {
            position: absolute !important;
            width: ${s}px !important;
            height: ${o}px !important;
            top: ${a}px !important;
            left: ${l}px !important;
          }
        `),()=>{document.head.removeChild(c)}},[e]),P.createElement(dR,{isPresent:e,childRef:i,sizeRef:r},P.cloneElement(t,{ref:i}))}const Ud=({children:t,initial:e,isPresent:n,onExitComplete:i,custom:r,presenceAffectsLayout:s,mode:o})=>{const a=zu(hR),l=P.useId(),c=P.useMemo(()=>({id:l,initial:e,isPresent:n,custom:r,onExitComplete:u=>{a.set(u,!0);for(const d of a.values())if(!d)return;i&&i()},register:u=>(a.set(u,!1),()=>a.delete(u))}),s?void 0:[n]);return P.useMemo(()=>{a.forEach((u,d)=>a.set(d,!1))},[n]),P.useEffect(()=>{!n&&!a.size&&i&&i()},[n]),o==="popLayout"&&(t=P.createElement(fR,{isPresent:n},t)),P.createElement(Uu.Provider,{value:c},t)};function hR(){return new Map}function pR(t){return P.useEffect(()=>()=>t(),[])}const Kr=t=>t.key||"";function mR(t,e){t.forEach(n=>{const i=Kr(n);e.set(i,n)})}function gR(t){const e=[];return P.Children.forEach(t,n=>{P.isValidElement(n)&&e.push(n)}),e}const ei=({children:t,custom:e,initial:n=!0,onExitComplete:i,exitBeforeEnter:r,presenceAffectsLayout:s=!0,mode:o="sync"})=>{const a=P.useContext(vm).forceRender||uR()[0],l=W1(),c=gR(t);let u=c;const d=P.useRef(new Map).current,f=P.useRef(u),p=P.useRef(new Map).current,g=P.useRef(!0);if(Nu(()=>{g.current=!1,mR(c,p),f.current=u}),pR(()=>{g.current=!0,p.clear(),d.clear()}),g.current)return P.createElement(P.Fragment,null,u.map(x=>P.createElement(Ud,{key:Kr(x),isPresent:!0,initial:n?void 0:!1,presenceAffectsLayout:s,mode:o},x)));u=[...u];const y=f.current.map(Kr),m=c.map(Kr),h=y.length;for(let x=0;x<h;x++){const v=y[x];m.indexOf(v)===-1&&!d.has(v)&&d.set(v,void 0)}return o==="wait"&&d.size&&(u=[]),d.forEach((x,v)=>{if(m.indexOf(v)!==-1)return;const _=p.get(v);if(!_)return;const D=y.indexOf(v);let M=x;if(!M){const b=()=>{d.delete(v);const R=Array.from(p.keys()).filter(S=>!m.includes(S));if(R.forEach(S=>p.delete(S)),f.current=c.filter(S=>{const w=Kr(S);return w===v||R.includes(w)}),!d.size){if(l.current===!1)return;a(),i&&i()}};M=P.createElement(Ud,{key:Kr(_),isPresent:!1,onExitComplete:b,custom:e,presenceAffectsLayout:s,mode:o},_),d.set(v,M)}u.splice(D,0,M)}),u=u.map(x=>{const v=x.key;return d.has(v)?x:P.createElement(Ud,{key:Kr(x),isPresent:!0,presenceAffectsLayout:s,mode:o},x)}),P.createElement(P.Fragment,null,d.size?u:u.map(x=>P.cloneElement(x)))};function j1(t){const e=zu(()=>Vi(t)),{isStatic:n}=P.useContext(hm);if(n){const[,i]=P.useState(t);P.useEffect(()=>e.on("change",i),[])}return e}const vR=t=>t&&typeof t=="object"&&t.mix,xR=t=>vR(t)?t.mix:void 0;function yR(...t){const e=!Array.isArray(t[0]),n=e?0:-1,i=t[0+n],r=t[1+n],s=t[2+n],o=t[3+n],a=Rm(r,s,{mixer:xR(s[0]),...o});return e?a(i):a}function X1(t,e){const n=j1(e()),i=()=>n.set(e());return i(),Nu(()=>{const r=()=>ct.update(i,!1,!0),s=t.map(o=>o.on("change",r));return()=>{s.forEach(o=>o()),ii(i)}}),n}function _R(t){va.current=[],t();const e=X1(va.current,t);return va.current=void 0,e}function SR(t,e,n,i){if(typeof t=="function")return _R(t);const r=typeof e=="function"?e:yR(e,n,i);return Array.isArray(t)?E0(t,r):E0([t],([s])=>r(s))}function E0(t,e){const n=zu(()=>[]);return X1(t,()=>{n.length=0;const i=t.length;for(let r=0;r<i;r++)n[r]=t[r].get();return e(n)})}function zm(t,e,n){var i;if(typeof t=="string"){let r=document;n?((i=n[t])!==null&&i!==void 0||(n[t]=r.querySelectorAll(t)),t=n[t]):t=r.querySelectorAll(t)}else t instanceof Element&&(t=[t]);return Array.from(t||[])}function Co(){!Om.current&&z1();const[t]=P.useState(au.current);return t}function wR(t,e){let n;const i=()=>{const{currentTime:r}=e,o=(r===null?0:r.value)/100;n!==o&&t(o),n=o};return ct.update(i,!0),()=>ii(i)}const ER=g1(()=>window.ScrollTimeline!==void 0);class $1{constructor(e){this.animations=e.filter(Boolean)}then(e,n){return Promise.all(this.animations).then(e).catch(n)}getAll(e){return this.animations[0][e]}setAll(e,n){for(let i=0;i<this.animations.length;i++)this.animations[i][e]=n}attachTimeline(e){const n=this.animations.map(i=>{if(ER()&&i.attachTimeline)i.attachTimeline(e);else return i.pause(),wR(r=>{i.time=i.duration*r},e)});return()=>{n.forEach((i,r)=>{i&&i(),this.animations[r].stop()})}}get time(){return this.getAll("time")}set time(e){this.setAll("time",e)}get speed(){return this.getAll("speed")}set speed(e){this.setAll("speed",e)}get duration(){let e=0;for(let n=0;n<this.animations.length;n++)e=Math.max(e,this.animations[n].duration);return e}runAll(e){this.animations.forEach(n=>n[e]())}play(){this.runAll("play")}pause(){this.runAll("pause")}stop(){this.runAll("stop")}cancel(){this.runAll("cancel")}complete(){this.runAll("complete")}}function MR(t){return typeof t=="object"&&!Array.isArray(t)}function bR(t){const e={presenceContext:null,props:{},visualState:{renderState:{transform:{},transformOrigin:{},style:{},vars:{},attrs:{}},latestValues:{}}},n=k1(t)?new G1(e,{enableHardwareAcceleration:!1}):new H1(e,{enableHardwareAcceleration:!0});n.mount(t),Ha.set(t,n)}function TR(t,e=100){const n=Pm({keyframes:[0,e],...t}),i=Math.min(ph(n),hh);return{type:"keyframes",ease:r=>n.next(i*r).value/e,duration:hi(i)}}function M0(t,e,n,i){var r;return typeof e=="number"?e:e.startsWith("-")||e.startsWith("+")?Math.max(0,t+parseFloat(e)):e==="<"?n:(r=i.get(e))!==null&&r!==void 0?r:t}const AR=(t,e,n)=>{const i=e-t;return((n-t)%i+i)%i+t};function CR(t,e){return qS(t)?t[AR(0,t.length,e)]:t}function RR(t,e,n){for(let i=0;i<t.length;i++){const r=t[i];r.at>e&&r.at<n&&(Hu(t,r),i--)}}function PR(t,e,n,i,r,s){RR(t,r,s);for(let o=0;o<e.length;o++)t.push({value:e[o],at:xt(r,s,i[o]),easing:CR(n,o)})}function DR(t,e){return t.at===e.at?t.value===null?1:e.value===null?-1:0:t.at-e.at}const LR="easeInOut";function UR(t,{defaultTransition:e={},...n}={},i){const r=e.duration||.3,s=new Map,o=new Map,a={},l=new Map;let c=0,u=0,d=0;for(let f=0;f<t.length;f++){const p=t[f];if(typeof p=="string"){l.set(p,u);continue}else if(!Array.isArray(p)){l.set(p.name,M0(u,p.at,c,l));continue}let[g,y,m={}]=p;m.at!==void 0&&(u=M0(u,m.at,c,l));let h=0;const x=(v,_,D,M=0,b=0)=>{const R=kR(v),{delay:S=0,times:w=h1(R),type:A="keyframes",...I}=_;let{ease:N=e.ease||"easeOut",duration:z}=_;const G=typeof S=="function"?S(M,b):S,O=R.length;if(O<=2&&A==="spring"){let Y=100;if(O===2&&FR(R)){const Ce=R[1]-R[0];Y=Math.abs(Ce)}const $={...I};z!==void 0&&($.duration=Mr(z));const ae=TR($,Y);N=ae.ease,z=ae.duration}z??(z=r);const k=u+G,U=k+z;w.length===1&&w[0]===0&&(w[1]=1);const j=w.length-R.length;j>0&&f1(w,j),R.length===1&&R.unshift(null),PR(D,R,N,w,k,U),h=Math.max(G+z,h),d=Math.max(U,d)};if(Zt(g)){const v=b0(g,o);x(y,m,T0("default",v))}else{const v=zm(g,i,a),_=v.length;for(let D=0;D<_;D++){y=y,m=m;const M=v[D],b=b0(M,o);for(const R in y)x(y[R],NR(m,R),T0(R,b),D,_)}}c=u,u+=h}return o.forEach((f,p)=>{for(const g in f){const y=f[g];y.sort(DR);const m=[],h=[],x=[];for(let _=0;_<y.length;_++){const{at:D,value:M,easing:b}=y[_];m.push(M),h.push(vo(0,d,D)),x.push(b||"easeOut")}h[0]!==0&&(h.unshift(0),m.unshift(m[0]),x.unshift(LR)),h[h.length-1]!==1&&(h.push(1),m.push(null)),s.has(p)||s.set(p,{keyframes:{},transition:{}});const v=s.get(p);v.keyframes[g]=m,v.transition[g]={...e,duration:d,ease:x,times:h,...n}}}),s}function b0(t,e){return!e.has(t)&&e.set(t,{}),e.get(t)}function T0(t,e){return e[t]||(e[t]=[]),e[t]}function kR(t){return Array.isArray(t)?t:[t]}function NR(t,e){return t[e]?{...t,...t[e]}:{...t}}const IR=t=>typeof t=="number",FR=t=>t.every(IR);function Y1(t,e,n,i){const r=zm(t),s=r.length,o=[];for(let a=0;a<s;a++){const l=r[a];Ha.has(l)||bR(l);const c=Ha.get(l),u={...n};typeof u.delay=="function"&&(u.delay=u.delay(a,s)),o.push(...Im(c,{...e,transition:u},{}))}return new $1(o)}const OR=t=>Array.isArray(t)&&Array.isArray(t[0]);function zR(t,e,n){const i=[];return UR(t,e,n).forEach(({keyframes:s,transition:o},a)=>{let l;Zt(a)?l=Fm(a,s.default,o.default):l=Y1(a,s,o),i.push(l)}),new $1(i)}const BR=t=>{function e(n,i,r){let s;return OR(n)?s=zR(n,i,t):MR(i)?s=Y1(n,i,r):s=Fm(n,i,r),s}return e},_a=BR(),VR={some:0,all:1};function HR(t,e,{root:n,margin:i,amount:r="some"}={}){const s=zm(t),o=new WeakMap,a=c=>{c.forEach(u=>{const d=o.get(u.target);if(u.isIntersecting!==!!d)if(u.isIntersecting){const f=e(u);typeof f=="function"?o.set(u.target,f):l.unobserve(u.target)}else d&&(d(u),o.delete(u.target))})},l=new IntersectionObserver(a,{root:n,rootMargin:i,threshold:typeof r=="number"?r:VR[r]});return s.forEach(c=>l.observe(c)),()=>l.disconnect()}function Eh(t,{root:e,margin:n,amount:i,once:r=!1}={}){const[s,o]=P.useState(!1);return P.useEffect(()=>{if(!t.current||r&&s)return;const a=()=>(o(!0),r?void 0:()=>o(!1)),l={root:e&&e.current||void 0,margin:n,amount:i};return HR(t.current,a,l)},[e,t,n,r,i]),s}const GR="/Portfolio-HUUUUUN/assets/0129_%EC%BD%94%EC%9B%A8%EC%9D%B4PR_tvcf%EC%9A%A9.webm_20260121_230857.612-D6jM2DRY.webp",WR="/Portfolio-HUUUUUN/assets/redev_briefing_highlight_thumb-DIK4YoC7.webp",jR="/Portfolio-HUUUUUN/assets/0229_LG_ALICE_GLOBAL_TEXT.webm_20260121_230923.972-BtQYcvbF.webp",XR="/Portfolio-HUUUUUN/assets/0518_SOJE_A_1280x720.webm_20260121_230939.710-CaYj49M7.webp",$R="/Portfolio-HUUUUUN/assets/1002_krafko_v150_en.webm_20260121_232016.396-z2fWOZUa.jpg",YR="/Portfolio-HUUUUUN/assets/SAMSUNG_IF2023_HK.webm_thumb-IvQtOeJn.webp",KR="/Portfolio-HUUUUUN/assets/SAMSUNG_IF2023_grid-B398cLtg.webp",qR="/Portfolio-HUUUUUN/assets/CONCENTRIX_HERO.webm_thumb-Da3kqSgS.webp",ZR="/Portfolio-HUUUUUN/assets/1111_PRE_A.webm_20260121_230953.707-CDqJl8ml.webp",QR="/Portfolio-HUUUUUN/assets/1130_INDIVIDUAL_TANKER.webm_20260121_231011.330-BvQAIXvO.webp",JR="/Portfolio-HUUUUUN/assets/15A.webm_20260121_230608.348-1Sf6R2f-.webp",eP="/Portfolio-HUUUUUN/assets/20.webm_20260121_230757.276-C5qdiNua.webp",tP="/Portfolio-HUUUUUN/assets/30.webm_20260121_230821.739-NNJaeMDn.webp",nP="/Portfolio-HUUUUUN/assets/45A.webm_20260121_230852.980-CzkkNpNz.webp",iP="/Portfolio-HUUUUUN/assets/A_B_X.webm_20260121_231021.697-DgD-YvNx.webp",rP="/Portfolio-HUUUUUN/assets/CAFE_30.webm_20260121_231042.010-D1RPQR8v.webp",sP="/Portfolio-HUUUUUN/assets/cellapy.webm_20260121_231053.090-9i2HkBe8.webp",oP="/Portfolio-HUUUUUN/assets/DROPTOP_60.webm_20260121_231103.979-CWxo3rcM.webp",aP="/Portfolio-HUUUUUN/assets/DXGOLF_DRIVER_15.webm_20260121_231110.057-ZTmwjkac.webp",lP="/Portfolio-HUUUUUN/assets/EMART_MAIN.webm_20260121_231115.387-BwooMvtI.webp",cP="/Portfolio-HUUUUUN/assets/Final%20comp.webm_20260121_231120.858-p37Tp8oA.webp",uP="/Portfolio-HUUUUUN/assets/GENESIS_2DAY_IMAGE_TECH_ENG_MENT_H264.webm_20260121_231145.146-m_zHi5lj.webp",dP="/Portfolio-HUUUUUN/assets/GROUP_FULL_A.webm_20260121_231153.401-CCojutJp.webp",fP="/Portfolio-HUUUUUN/assets/K40S.webm_20260121_231227.873-C-EmosC6.webp",hP="/Portfolio-HUUUUUN/assets/K50.webm_20260121_231242.369-CuBh0iST.webp",pP="/Portfolio-HUUUUUN/assets/KELLOG.webm_20260121_231247.649-RKhf72UX.webp",mP="/Portfolio-HUUUUUN/assets/NC%20SOFT%2020th.webm_thumb-QY1ZPkhV.webp",gP="/Portfolio-HUUUUUN/assets/KGM_MV.webm_20260121_231252.617-D4dM6kmh.webp",vP="/Portfolio-HUUUUUN/assets/kim%20johan.webm_20260121_231318.785-LLYGOKgy.webp",xP="/Portfolio-HUUUUUN/assets/LG%20.COM-BIRVjLb_.png",yP="/Portfolio-HUUUUUN/assets/LG_SNS-Be7xH2uk.webp",_P="/Portfolio-HUUUUUN/assets/Libratum_A.webm_20260121_231336.216-DC-4CYFu.webp",SP="/Portfolio-HUUUUUN/assets/Libratum%20Web-EBpe2vCa.png",wP="/Portfolio-HUUUUUN/assets/LOOKAS.webm_20260121_231345.040-z85D3UAC.webp",EP="/Portfolio-HUUUUUN/assets/MANGO.webm_20260121_231411.056-i2_LkumF.webp",MP="/Portfolio-HUUUUUN/assets/MILLET_30.webm_20260121_231415.945-DR_jpvpJ.webp",bP="/Portfolio-HUUUUUN/assets/NEXEN_A.webm_20260121_231428.888-Btvn0YiA.webp",TP="/Portfolio-HUUUUUN/assets/OOH_15.webm_20260121_231447.888-DzDM4I8N.webp",AP="/Portfolio-HUUUUUN/assets/pizza_Full_A.webm_20260121_231459.487-CqC15rsf.webp",CP="/Portfolio-HUUUUUN/assets/PIZZAHUT_SOJAE.webm_20260121_231501.576-DrTgHQy4.webp",RP="/Portfolio-HUUUUUN/assets/Q6.webm_20260121_231508.704-C8pPqJAu.webp",PP="/Portfolio-HUUUUUN/assets/sajo.webm_20260121_231523.297-DHk4Q6RC.webp",DP="/Portfolio-HUUUUUN/assets/SNS.webm_20260121_231530.008-DnteZrKi.webp",LP="/Portfolio-HUUUUUN/assets/STEPS_A_EVENT.webm_20260121_231538.328-B1VRSXZn.webp",UP="/Portfolio-HUUUUUN/assets/TASTYSAGA_COOK_A.webm_20260121_231541.823-MZxTYIrc.webp",kP="/Portfolio-HUUUUUN/assets/TEASER.webm_20260121_231547.303-CZkj815K.webp",NP="/Portfolio-HUUUUUN/assets/VAP_60.webm_20260121_231553.727-O6XIQxRs.webp",IP="/Portfolio-HUUUUUN/assets/%EA%B2%BD%EA%B8%B0%EB%8F%84_20A.webm_20260121_231556.911-5b23cWH4.webp",FP="/Portfolio-HUUUUUN/assets/%EB%86%8D%EB%B6%80.webm_20260121_231613.056-B5HBR9Th.webp",OP="/Portfolio-HUUUUUN/assets/%EB%B0%94%EC%8A%88%EB%A1%AC_40.webm_20260121_231618.599-DNWHrXqS.webp",zP="/Portfolio-HUUUUUN/assets/%EB%B6%88%EA%B0%80%EB%A6%AC%EC%8A%A4_ASMR_30A.webm_20260121_231645.239-DdI8j9v6.webp",BP="/Portfolio-HUUUUUN/assets/%EC%9E%A5%EB%B3%91A_FINAL_%EC%A0%80%ED%95%B4%EC%83%81.webm_20260121_230730.196-6ZomkFrz.webp",VP="/Portfolio-HUUUUUN/assets/%EC%A0%A0%ED%8B%80%ED%94%BC%EB%B2%84_FULL_B.webm_20260121_230747.436-DGq1dhrP.webp",HP="/Portfolio-HUUUUUN/assets/%ED%94%84%EB%A0%8C%EC%B9%98%EC%B9%B4%ED%8E%98%20%EC%B9%B4%ED%8E%98%EB%AF%B9%EC%8A%A4-BkMtGw3L.png",GP="/Portfolio-HUUUUUN/assets/%ED%95%98%EB%82%98%EA%B8%88%EC%9C%B5%EA%B7%B8%EB%A3%B9%20%EC%8B%A4%EC%A0%81%EB%B0%9C%ED%91%9C-DZpv3ljY.png",WP="/Portfolio-HUUUUUN/assets/%ED%98%84%EB%8C%80%EC%9E%90%EB%8F%99%EC%B0%A8%20%EC%9B%94%EB%93%9C%EC%BB%B5-BnOet22E.png",jP="/Portfolio-HUUUUUN/assets/VERNA-CwINr-J5.png",XP="/Portfolio-HUUUUUN/assets/%EC%B9%B4%EC%99%80-CEB7gIa5.png",Pe=t=>`/Portfolio-HUUUUUN/${encodeURI(t)}`,Qe={name:"Seonghun.Lee",title:"영상·시각디자인 리드",description:"13년 차 영상·시각디자인 리드입니다. TVCF 모션그래픽부터 기업 IR 비주얼까지 직접 만들고 팀장으로 총괄해 왔으며, 지금은 생성형 AI를 제작 파이프라인에 연결하고 있습니다.",email:"huuuuun@kakao.com",clients:["LG전자","현대자동차","밀레","네파","이마트","BC카드","NC소프트"],superpower:"추상적인 아이디어를 사람들이 실제로 사용하고 싶은 구체적이고 확장 가능한 제품으로 전환하는 것.",beyondCode:"실제 개발자 행사에서 발표하고, 기술 블로그를 작성하며, 실습 워크샵을 운영하고, DevRel Guild를 운영합니다. 기술적 깊이, 창의적 문제 해결, 커뮤니티 구축의 교차점에서 번성합니다.",education:{school:"대학교",degree:"디자인 엔지니어링",awards:["Andromeda — Creative Conscience Gold","AxoWear — Design Museum London"]},experience:[{period:"Now",role:"Freelance Engineer & DevRel",company:"Independent",description:"소프트웨어 엔지니어링과 DevRel 분야에서 독립적으로 작업합니다. Myosin에서 DevRel Guild를 이끌고, WalletConnect와 같은 팀과 협업하며, 5명의 팀과 함께 개발자 및 마케팅 워크플로우를 확장하는 AI 제품인 HiveMind를 구축하고 있습니다."},{period:"2025",role:"Head of Engineering & Developer Relations",company:"Partisia Blockchain",description:"프라이버시 우선 인프라 및 다자간 계산을 위한 엔지니어링과 DevRel을 이끌었습니다. 프로덕션 스마트 컨트랙트를 출시하고, 개발자 문서를 개편하며, 워크샵, 해커톤, 오픈소스를 통해 개발자 퍼널을 구축했습니다."},{period:"2024",role:"AI & Trading Systems",company:"Catapult Labs",description:"OpenAI 모델을 사용하여 채팅 클라이언트 간의 클라이언트 대화를 통합하는 디지털 자산 거래용 AI 코파일럿을 구축했습니다."},{period:"2022",role:"DeFi Protocols & Smart Contracts",company:"Catapult Labs",description:"담보 관리 및 마진 거래를 포함한 OTC 암호화폐 시장을 위한 탈중앙화 금융 프리미티브를 개발했습니다."},{period:"2021",role:"Founding Full-Stack Engineer",company:"Sojo",description:"제품 디자인부터 배포까지 의류 수리 및 커스터마이징을 위한 핵심 플랫폼을 출시했습니다."}],tools:["React","Next.js","TypeScript","Tailwind CSS","GSAP","Framer Motion","Node.js","PostgreSQL","GraphQL","Solidity","Web3.js","DeFi","Figma","Product Design","AI/ML","OpenAI","DevRel","Public Speaking"],socials:{twitter:"https://twitter.com",github:"https://github.com",linkedin:"https://www.linkedin.com/in/seonghun-lee-27637a286/",website:"https://star.tvcf.co.kr/HUUUUU.N/shots"}},$P=Pe("video/0129_코웨이PR_tvcf용.webm"),YP=Pe("video/redev_briefing_highlight.mp4"),KP=Pe("video/SAMSUNG_IF2023_collage.webm"),qP=Pe("video/0229_LG_ALICE_GLOBAL_TEXT.webm"),ZP=Pe("video/0518_SOJE_A_1280x720.webm"),QP=Pe("video/1002_krafko_v150_en.webm"),JP=Pe("video/CONCENTRIX_HERO.webm"),eD=Pe("video/1111_PRE_A.webm"),tD=Pe("video/1130_INDIVIDUAL_TANKER.webm"),nD=Pe("video/15A.webm"),iD=Pe("video/20.webm"),rD=Pe("video/30.webm"),sD=Pe("video/45A.webm"),oD=Pe("video/A_B_X.webm"),aD=Pe("video/CAFE_30.webm"),lD=Pe("video/cellapy.webm"),cD=Pe("video/DROPTOP_60.webm"),uD=Pe("video/DXGOLF_DRIVER_15.webm"),dD=Pe("video/EMART_MAIN.webm"),fD=Pe("video/Final comp.webm"),hD=Pe("video/GENESIS_2DAY_IMAGE+TECH_ENG_MENT_H264.webm"),pD=Pe("video/GROUP_FULL_A.webm"),mD=Pe("video/K40S.webm"),gD=Pe("video/K50.webm"),vD=Pe("video/KELLOG.webm"),xD=Pe("video/NC SOFT 20th.webm"),yD=Pe("video/KGM_MV.webm"),_D=Pe("video/kim johan.webm"),SD=Pe("video/LG.webm"),wD=Pe("video/LG .COM.webm"),ED=Pe("video/Libratum_A.webm"),MD=Pe("video/Libratum Web.webm"),bD=Pe("video/LOOKAS.webm"),TD=Pe("video/MANGO.webm"),AD=Pe("video/MILLET_30.webm"),CD=Pe("video/NEXEN_A.webm"),RD=Pe("video/OOH_15.webm"),PD=Pe("video/pizza_Full_A.webm"),DD=Pe("video/PIZZAHUT_SOJAE.webm"),LD=Pe("video/Q6.webm"),UD=Pe("video/sajo.webm"),kD=Pe("video/SNS.webm"),ND=Pe("video/STEPS_A_EVENT.webm"),ID=Pe("video/TASTYSAGA_COOK_A.webm"),FD=Pe("video/TEASER.webm"),OD=Pe("video/VAP_60.webm"),zD=Pe("video/VERNA.webm"),BD=Pe("video/경기도_20A.webm"),VD=Pe("video/농부.webm"),HD=Pe("video/바슈롬_40.webm"),GD=Pe("video/불가리스_ASMR_30A.webm"),WD=Pe("video/장병A_FINAL_저해상.webm"),jD=Pe("video/젠틀피버_FULL_B.webm"),XD=Pe("video/카와.webm"),$D=Pe("video/프렌치카페 카페믹스.webm"),YD=Pe("video/하나금융그룹 실적발표.webm"),KD=Pe("video/현대자동차 월드컵.webm"),qD=[{id:"60",title:"대한민국육군",category:"DOOH",video:WD,thumbnail:BP,participation:100,keywords:["씨네그라픽","DOOH","SNS 캠페인","2D TD","공공광고"],description:"나의영웅 나의육군",overview:"대한민국 육군 모병 DOOH 광고 · 숏폼 SNS·다채널 노출용",role:"2D TD · 기획~마무리 1인 전담",tasks:["공군·육군·특전부대 상징 오브젝트에 씨네그라픽(Cinegraphic) 효과 적용","부대별 성격이 한 화면에서 읽히는 화면 구성","SNS·다채널 노출 포맷 대응"]},{id:"68",title:"하이엔드 주거 브랜드 홍보영상",category:"홍보영상",video:YP,thumbnail:WR,participation:65,keywords:["생성형 AI 비디오","코드 기반 모션","모션그래픽","타이포","인포그래픽","2D","마스터링","1인 제작"],description:"생성형 AI 비디오 × 코드 기반 모션",overview:"1군 건설사 하이엔드 주거 브랜드 · 설명회 상영용 20분 영상 중 인트로·단지 소개·아웃트로 13분 (하이라이트 3:20)",role:"프리랜서 · 생성형 AI 비디오·모션·아트·타이포·2D·마스터링 1인 제작 (녹음 별도)",tasks:["제안서 이미지를 AI로 분류·태깅한 에셋 인덱스로 장면별 소스 선별","생성형 AI 비디오 컷과 2D·타이포 모션을 합성해 하나의 톤으로 마감","코드 기반 모션으로 타이포·인포그래픽 등장을 BGM 박자에 맞춰 설계 — 수정 시 문구·수치만 바꿔 재출력","설계·조경·조망·커뮤니티 파트를 라인 드로잉→렌더 전환, 270° 조망 다이얼, 수치 카운트, 레이어 단면 인포그래픽으로 시각화"],result:"7주 내 A/B 시안 테스트 & 최종 소재 납품"},{id:"1",title:"COWAY",category:"TVCF",video:$P,thumbnail:GR,participation:55,keywords:["매트페인팅","클린업","그래픽 합성","기업 PR","PLEXUS","MINIAL","비주얼 시각화","비주얼 소스 제작"],description:"생명을 책임지는 기술",overview:"코웨이 그룹 PR 영상 · 'Best Life Solution Company' 비전과 '생명을 책임지는 기술' 가치를 제품 언어로 표현",role:"2D Artist · 비주얼 시각화·합성",tasks:["'생명을 책임지는 기술' 가치를 제품 언어로 보여 주는 비주얼 시각화 참여, 합성 소스 직접 제작","PLEXUS·MINIAL 기법으로 불필요 요소 제거, 무결점 화면 구성","실사·그래픽 합성, 브랜드 톤 유지"]},{id:"2",title:"LG Mobile G5",category:"Official product video",video:qP,thumbnail:jR,keywords:["매트페인팅","자막 애니메이션","VFX","제품 광고","글로벌 캠페인"],description:"World of Play",overview:"LG G5 글로벌 캠페인 'Life's Good when you Play More' · 제이슨 스타뎀 출연, 모듈형 디자인·Friends 액세서리 소구",role:"2D Artist",tasks:["자막 효과, 모듈 구조 강조 그래픽","초현실 배경 매트 페인팅","실사·디지털 그래픽 합성"]},{id:"4",title:"프렌치카페 카와",category:"TVCF",video:ZP,thumbnail:XR,keywords:["매트페인팅","클린업","그래픽 합성","식품광고"],description:"지민, RM, 아이언 편",overview:"프렌치카페 카와 '커피의 탑' 캠페인 · 지민·RM·아이언 출연, 힙합 무드",role:"2D Artist",tasks:["피부 리터칭·클린업","힙합 비트 맞춤 자막 디자인","매트 페인팅으로 공간 입체감 보강","실사·그래픽 합성"]},{id:"5",title:"KRAFTON",category:"IR Event",video:QP,thumbnail:$R,participation:85,description:"Online IR Event",overview:"KRAFTON 온라인 실적발표 이벤트 · 게임사의 성장·혁신을 투자자 관점으로 전달하는 IR",role:"시각디자인 총괄",tasks:["실적발표 랜딩페이지 디자인","라이브 현장 감독","이벤트 전반 시각 품질 관리"],keywords:["KRAFTON","IR EVENT","실적발표","온라인 이벤트","시각디자인 총괄","랜딩페이지 디자인","현장 감독","브랜드 아이덴티티","IR"]},{id:"6",title:"프렌치카페 카페믹스",category:"TVCF",video:eD,thumbnail:ZR,keywords:["매트페인팅","클린업","식품광고","이미지 리터칭","피부 리터칭","톤 보정","자막 디자인","제품 레이아웃","합성"],description:"김태희 곽진언 이적 존박편",overview:"프렌치카페 카페믹스 통합 캠페인 · 무지방·당 25% 저감, 김태희·이적·존박·곽진언 출연",role:"2D Artist",tasks:["모델별 피부 리터칭·클린업","다인 구도 배경 매트 페인팅, 톤 매칭","당 저감·성분 자막, 제품 레이아웃 디자인","실사·제품 그래픽 합성"]},{id:"7",title:"Terra M",category:"TVCF",video:tD,thumbnail:QR,keywords:["게임광고","추성훈","남궁민","글리치","빠른 컷 전환","인서트 컷","자막 애니메이션","컬러 그레이딩","2D TD","2D 컴포지팅"],description:"넷마블 테라M 런칭 캠페인 · 추성훈, 남궁민",overview:"넷마블 MMORPG '테라M' 런칭 TVCF · 추성훈·남궁민 출연, 글리치 효과 중심의 빠른 컷 전환",role:"2D TD",tasks:["글리치 효과 중심의 빠른 컷 전환·인서트 컷 제작","로고·슬로건 자막 애니메이션, 메탈·에너지 그래픽","실사·게임 이펙트 2D 합성, 배경 클린업","피부 리터칭·이미지 클린, 컬러 그레이딩"]},{id:"8",title:"프렌치카페 루카스나인",category:"TVCF",video:nD,thumbnail:JR,participation:65,keywords:["배경 합성","피부 보정","자막 애니메이션","클린업","패키지 애니메이션","VFX","식품광고"],description:"강동원 편",overview:"프렌치카페 루카스나인 제품 광고 · 강동원 출연, 9기압 추출 아메리카노",role:"2D Artist",tasks:["배경 합성, 인물 피부 정리","'9기압' 자막 이펙트, 패키지 애니메이션","연출 소품 클린업, VFX 소스 제작"]},{id:"16",title:"금호아시아나",category:"TVCF",video:oD,thumbnail:iP,participation:85,keywords:["에어서울","타이포애니메이션","VFX","인물 뷰티작업","촬영본 클린","저비용항공사","2D TD"],description:"에어서울 런칭 캠페인",overview:"아시아나항공 LCC 에어서울 첫 광고 · '신상유지, 품격유지' 콘셉트, 민트 브랜드 컬러",role:"2D TD",tasks:["브랜드명·슬로건 타이포 애니메이션 설계","항공기·여행지 컷 VFX","모델 뷰티 리터칭, 촬영본 클린업"]},{id:"12",title:"공익광고협의회",category:"TVCF",video:iD,thumbnail:eP,keywords:["공익광고","바르게 쓰는 한글","한글 맞춤법","자막 애니메이션","타이포그래피","2D"],description:"바르게 쓰는 한글, 산이편",overview:"공익광고협의회(KOBACO) '바르게 쓰는 한글' 캠페인 · 산이 출연",role:"2D 후반 · 자막 중심",tasks:["자막 레이아웃·타이포그래피 설계","자막 애니메이션","실사·그래픽·자막 톤 매칭 합성"]},{id:"13",title:"공익광고협의회",category:"TVCF",video:rD,thumbnail:tP,keywords:["공익광고","2D","비주얼 이펙트","합성","허들","결혼","타이포 애니메이션"],description:"행복의 시작 편",overview:"공익광고협의회 결혼 공익광고 · 신랑·신부가 함께 허들을 넘는 연출",role:"2D TD",tasks:["허들 그래픽 트래킹·매칭 무빙 합성","타이포 애니메이션","색 보정·그레이딩, 최종 합성·마스터링"]},{id:"15",title:"LG전자",category:"TVCF",video:sD,thumbnail:nP,description:"트롬 건조기 TVCF",overview:"LG전자 트롬 건조기 캠페인 15·20·45초 · 트루스팀·6모션·저온 제습 USP 픽토그램 소구",role:"2D TD",tasks:["배경 합성, 촬영본 클린","자막 애니메이션","제품 합성, 엔딩 레이아웃"],keywords:["LG전자","트롬","건조기","TVCF","타이포그래피","픽토그램 애니메이션","2D TD","자막 애니메이션","촬영본 클린","배경 합성","제품 합성","앤딩 레이아웃"]},{id:"18",title:"고려은단 비타민C 1000 유재석편",category:"TVCF",video:aD,thumbnail:rP,keywords:["고려은단","비타민C","유재석","TVCF","매트페인팅","클린업","그래픽 합성","비주얼 시각화","비주얼 소스 제작"],description:"30초 TVCF",overview:"고려은단 비타민C 1000 30초 TVCF · 유재석 출연",role:"2D Artist · 비주얼 시각화·합성",tasks:["비타민C 1000 제품 메시지의 장면 시각화 참여, 비주얼 소스 직접 제작","매트 페인팅·클린업, 실사·그래픽 합성","브랜드 톤 유지"]},{id:"19",title:"Cellapy",category:"TVCF",video:lD,thumbnail:sP,keywords:["2D TD","뷰티","피부 보정","컬러 그레이딩","합성","비주얼 이펙트","타이포 애니메이션","미백"],description:"진세연편 하얘지고싶니?",overview:"셀라피 '하얘지고싶니?' 캠페인 · 진세연 출연, 미백 효과 소구",role:"2D TD · 후반 전담",tasks:["피부 보정, 미백 표현 컬러 그레이딩","캠페인 카피 타이포 애니메이션","미백 강조 비주얼 이펙트, 실사·그래픽 합성"]},{id:"20",title:"DROPTOP 60",category:"TVCF",video:cD,thumbnail:oP,keywords:["스톱모션","셀 애니메이션","TVCF","카페 브랜드","비주얼 시각화","비주얼 소스 제작"],description:"드롭탑 60초 TVCF",overview:"카페 브랜드 드롭탑 60초 TVCF · 스톱모션 셀 애니메이션",role:"2D Artist · 비주얼 시각화·합성",tasks:["스톱모션 셀 애니메이션 무드의 장면 시각화 참여, 비주얼 소스 직접 제작","매트 페인팅·클린업, 실사·그래픽 합성","60초 러닝타임 비주얼 밀도 유지"]},{id:"21",title:"DXGOLF DRIVER 15",category:"TVCF",video:uD,thumbnail:aP,keywords:["DXGOLF","골프 드라이버","15초","제품 광고","매트페인팅","클린업","그래픽 합성","비주얼 시각화","비주얼 소스 제작"],description:"DXGOLF DRIVER 15초 광고",overview:"DXGOLF 드라이버 15초 TVCF · 클럽 기술·성능의 프리미엄 톤",role:"2D Artist · 비주얼 시각화·합성",tasks:["드라이버의 기술·성능을 프리미엄 톤으로 보여 주는 제품 시각화 참여, 비주얼 소스 직접 제작","제품 샷 중심 그래픽 배치","매트 페인팅·클린업, 실사·그래픽 합성"]},{id:"22",title:"E-mart",category:"TVCF",video:dD,thumbnail:lP,participation:75,keywords:["이마트","조세호","복날","이마트송","뮤직비디오","자막 애니메이션","매트페인팅","VFX","합성","유통광고"],description:"조세호 복날편",overview:"이마트 복날 판촉 광고 · 이마트송 뮤직비디오 버전, 삼복 수산물 보양식 할인",role:"2D 후반 효과 전반",tasks:["그래픽·로고·자막 트래킹·매칭 무빙 합성","이마트송 박자 맞춤 자막 애니메이션","매트 페인팅·클린업, 최종 그레이딩·합성"]},{id:"23",title:"포스코홀딩스 IR",category:"Online IR",video:fD,thumbnail:cP,keywords:["포스코홀딩스","IR","유튜브","마켓 토크","테크 토크","시각디자인 총괄","스토리보드","시각 템플릿","외주관리"],description:"유튜브 채널 운영",overview:"포스코홀딩스 IR 유튜브 채널 · 마켓 토크·테크 토크 정기 콘텐츠 (수소환원제철, 이차전지소재, 기가스틸·고망간강, 글로벌 리튬 시장), 포스코경영연구원 연구진 출연",role:"시각디자인 총괄",tasks:["정기 콘텐츠 스토리보드 시각화","채널 주요 시각 템플릿 제작","외주 제작사 관리","시리즈 간 그래픽·자막·인포그래픽 일관성 관리"],result:"2024 한국거래소 공시우수법인 선정"},{id:"25",title:"GENESIS 2DAY",category:"TVCF",video:hD,thumbnail:uP,keywords:["제네시스","현대자동차","체험 이벤트","자동차 광고","매트페인팅","클린업","그래픽 합성","비주얼 시각화","비주얼 소스 제작"],description:"제네시스 2일 이벤트 캠페인",overview:"현대자동차 제네시스 2일 고객 체험 이벤트 연계 캠페인",role:"2D Artist · 비주얼 시각화·합성",tasks:["고객 체험 이벤트 무드의 장면 시각화 참여, 비주얼 소스 직접 제작","이벤트 무드 비주얼 톤 유지","매트 페인팅·클린업, 실사·그래픽 합성"]},{id:"26",title:"피자헛",category:"TVCF",video:pD,thumbnail:dP,description:"맥콘티 편",overview:"피자헛 풀 버전 TVCF · 온에어 직전 모델 이슈로 해당 구간을 콘셉트 아트·콘티로 재편집한 위기 대응작 (2018)",role:"2D Artist · 비주얼 시각화·합성",tasks:["모델 이슈 구간을 콘셉트 아트·콘티로 대체한 재구성 시각화 참여, 비주얼 소스 직접 제작","콘티·콘셉트 아트 구간과 실사 구간의 톤 통일","매트 페인팅·클린업, 실사·그래픽 합성"],keywords:["피자헛","맥콘티 편","마이크로닷","모델 이슈","콘티 대체","재편집","TVCF","매트 페인팅","클린업","실사·그래픽 합성","컨셉 아트","위기 대응 광고","비주얼 시각화","비주얼 소스 제작"]},{id:"28",title:"K40S",category:"TVCF",video:mD,thumbnail:fP,keywords:["K40S","제품 광고","TVCF","RGB 네온","배경 효과","타이포 모션그래픽","2D 모션","노멀맵 라이팅","HUD 그래픽","그래픽 합성"],description:"K40S 제품 광고",overview:"K40S 제품 TVCF · RGB 네온 톤앤매너로 풀어낸 기술·성능 시각화",role:"2D Artist · 시각 소스 직접 제작",tasks:["RGB 네온 톤앤매너 유지를 위한 배경 효과·타이포 모션그래픽","인트로 2D 모션","노멀맵을 활용한 제품 엣지 라이팅","HUD 그래픽 제작","매트 페인팅·클린업, 실사·그래픽 합성"]},{id:"29",title:"K50",category:"TVCF",video:gD,thumbnail:hP,keywords:["K50","제품 광고","TVCF","매트·솔리드 톤","타이포 모션","UI 애니메이션","엔딩 레이아웃","그래픽 총괄","그래픽 합성"],description:"K50 제품 광고",overview:"K50 제품 TVCF · 매트한 솔리드 톤으로 전달한 핵심 기능·성능",role:"2D Artist · 그래픽 총괄",tasks:["매트한 솔리드 질감의 그래픽 톤 설계","타이포 모션을 포함한 UI 애니메이션","엔딩 레이아웃","매트 페인팅·클린업, 실사·그래픽 합성"]},{id:"30",title:"KELLOGG",category:"TVCF",video:vD,thumbnail:pP,description:"초코 크런치 차운우 편",overview:"농심켈로그 초코 크런치 라인 TVCF · 식감·맛 중심 푸드 비주얼",role:"2D Artist · 비주얼 시각화·합성",tasks:["식감·맛을 강조하는 푸드 비주얼 시각화 참여, 비주얼 소스 직접 제작","제품 리터칭, 모델 2D 스킨 작업","타이포그래피","매트 페인팅·클린업, 실사·그래픽 합성"],keywords:["켈로그","Kellogg","농심켈로그","초코 크런치","차운우 편","TVCF","제품 리터칭","2D 스킨","매트 페인팅","타이포그래피","식품광고","푸드 비주얼","비주얼 시각화","비주얼 소스 제작"]},{id:"31",title:"NC Soft 20주년",category:"TVCF",video:xD,thumbnail:mP,keywords:["엔씨소프트","20주년","리니지","기념 영상","게임","스토리라인","인게임 소스 3D화","리마스터","행사 영상","마스터링"],description:"NC Soft 20주년 기념 영상",overview:"엔씨소프트 20주년 기념 영상 · 리니지 에피소드 흐름으로 풀어낸 성장사, 대형 행사 상영용으로 리마스터링",role:"2D Artist · 스토리라인 구성·마스터링",tasks:["리니지 전체 에피소드 흐름에 맞춘 전개 스토리라인 구축","제한된 인게임 소스의 3D화","리마스터링을 통한 대형 행사 영상 마스터링","매트 페인팅·클린업, 실사·그래픽 합성"]},{id:"32",title:"김건모",category:"M/V",video:yD,thumbnail:gP,description:"다 당신 덕분이라오",overview:"김건모 '다 당신 덕분이라오' 뮤직비디오",role:"VFX · 2D 합성",tasks:["촬영본 VFX","매트 페인팅·클린업","실사·그래픽 합성"],keywords:["김건모","뮤직비디오","M/V","다 당신 덕분이라오","VFX","매트 페인팅","클린업","그래픽 합성","발라드"]},{id:"33",title:"김조한",category:"Music Video",video:_D,thumbnail:vP,description:"알아 알아 앓아",overview:"김조한 정규 6집 '알아 알아 앓아' 뮤직비디오 · 슬로 알앤비의 서정적 무드",role:"2D TD · 컴포지팅·매트 페인팅 총괄",tasks:["실사·디지털 요소 합성으로 공간 입체감 재구성","가사 정서 기반 자막 애니메이션"],keywords:["김조한","알아 알아 앓아","뮤직비디오","M/V","정규 6집","2D TD","컴포지팅","매트 페인팅","실사·디지털 합성","자막 애니메이션","슬로 알앤비","서정적"]},{id:"34",title:"LG 인스타그램 운영",category:"인스타그램 운영",video:SD,thumbnail:yP,description:"LG전자 H&A 채널 인스타그램 운영",overview:"LG전자 H&A 글로벌 인스타그램 'Life's Good Kitchen' 채널 콘텐츠 제작",role:"웹에이전시 영상팀장 · 제안 단계부터 참여",tasks:["합성·3D 컴포지팅 비주얼 제작","채널 운영용 영상·이미지 자산 제작"],result:"팔로워 100만 달성까지 참여 (현재 260만+)",keywords:["LG전자","인스타그램","SNS 채널 운영","3D compositing","합성","웹에이전시","영상팀장","H&A","콘텐츠 제작"]},{id:"34-1",title:"LG전자",category:"웹사이트 운영",video:wD,thumbnail:xP,participation:85,description:"LG.COM 글로벌 웹사이트 리뉴얼",overview:"LG.COM 글로벌 69개국 동시 리뉴얼 오픈 (국내 .COM 포함, 23억 원 규모 전사 프로젝트)",role:"영상팀 리더 · 모션 파트 리드",tasks:["전 상품 페이지 USP 모션그래픽 제작","webm·mp4 영상, JSON UI 애니메이션 산출로 개발 연동","2D·3D 합성, VFX"],keywords:["LG전자","웹사이트 운영","UX","UI","USP 모션그래픽","2D 합성","3D 합성","VFX","글로벌 리뉴얼","영상팀 리더","webm","mp4","JSON"]},{id:"67",title:"Concentrix",category:"웹사이트 리뉴얼",video:JP,thumbnail:qR,description:"콘센트릭스 사이트 리뉴얼 히어로 영상",overview:"콘센트릭스 웹사이트 리뉴얼 · 사업 영역별 히어로 메인 모션 영상 (Analytics, Digital Marketing Consulting, Data-driven Platforms, interactive eXperience) — 인하우스 영상팀이 맡은 사내 영상 업무",role:"영상팀 팀장 · 히어로 메인 모션 제작",tasks:["사업 영역별 히어로 메인 모션그래픽","라인·파티클로 데이터 흐름을 표현한 키 비주얼 톤 통일","와이드 배너 비율의 웹 히어로용 영상 소재 제작"],keywords:["Concentrix","콘센트릭스","웹사이트 리뉴얼","히어로 영상","메인 모션","모션그래픽","파티클","키 비주얼","웹 배너","영상팀장"]},{id:"35",title:"IR 이벤트",category:"이벤트",video:ED,thumbnail:_P,description:"글로벌 상장 및 투자 전략 세미나",overview:"글로벌 상장·투자 전략 세미나 · 한국엔젤투자협회·LSEG·리브라텀 파트너스 공동 주관, 스타트업 대상 온·오프라인 행사",role:"시각디자인 총괄",tasks:["세미나 브랜딩·홍보 시각물","SNS 홍보 그래픽·영상","무대 연출, 현장 감독","온·오프라인 시각물 일관성 관리"],keywords:["리브라텀 파트너스","엔젤투자협회","LSEG","TIPS","글로벌 상장","투자 전략 세미나","시각디자인 총괄","SNS 홍보","무대 연출","현장 감독","IR 이벤트","온오프라인 시각물"]},{id:"35-1",title:"Libratum Investment",category:"웹사이트구축",video:MD,thumbnail:SP,link:"https://libratuminvestment.com/",description:"리브라텀 인베스트먼트 사내 웹사이트",overview:"리브라텀 인베스트먼트 사내 웹사이트 구축 · AI 기반 워크플로우",role:"기획·스토리라인, 프론트엔드 디자인 (백엔드 개발 별도)",tasks:["바이브 코딩 개발 파이프라인 구성, Cursor AI 프론트엔드 디자인","생성형 AI 모션그래픽 콘텐츠","마우스 반응 인터랙션","AI 생성 프로필 인물 사진"],keywords:["Libratum","웹사이트 구축","바이브 코딩","Cursor AI","생성형 AI","모션그래픽","프론트엔드","인터랙션","UX","사내웹"]},{id:"37",title:"LOOKAS",category:"TVCF",video:bD,thumbnail:wP,keywords:["LOOKAS","브랜드 캠페인","TVCF","매트페인팅","클린업","그래픽 합성","비주얼 시각화","비주얼 소스 제작"],description:"LOOKAS 브랜드 캠페인",overview:"LOOKAS 브랜드 제품 광고",role:"2D Artist · 비주얼 시각화·합성",tasks:["LOOKAS 브랜드 제품 비주얼 시각화 참여, 비주얼 소스 직접 제작","매트 페인팅·클린업, 실사·그래픽 합성"]},{id:"40",title:"MANGO",category:"TVCF",video:TD,thumbnail:EP,keywords:["MANGO","패션 브랜드","글로벌 캠페인","TVCF","매트페인팅","클린업","그래픽 합성","비주얼 시각화","비주얼 소스 제작"],description:"MANGO 브랜드 캠페인",overview:"스페인 패션 브랜드 망고(MANGO) TVCF",role:"2D Artist · 비주얼 시각화·합성",tasks:["패션 브랜드 무드를 살린 장면 시각화 참여, 비주얼 소스 직접 제작","매트 페인팅·클린업, 실사·그래픽 합성"]},{id:"41",title:"밀레",category:"TVCF",video:AD,thumbnail:MP,description:"리첼 벤치파카 서강준 편",overview:"밀레(MILLET) 리첼 벤치파카 TVCF · 서강준 출연, 30초 본편 + SNS 범퍼",role:"2D TD · 프로젝트 리딩",tasks:["본편·범퍼 영상 제작 진행","배경 클린업, 영상 내 그래픽 전반","인물 뷰티 워크"],keywords:["밀레","MILLET","리첼 벤치파카","서강준","2D TD","프로젝트 리딩","TVCF","SNS 범퍼","배경 클린업","그래픽","인물 뷰티","아웃도어"]},{id:"42",title:"넥센타이어",category:"Viral",video:CD,thumbnail:bP,description:"넥센타이어 유럽공장 소개 Viral",overview:"넥센타이어 체코 자테츠 유럽공장(약 65만 ㎡) 소개 영상 · 글로벌 완성차 메이커 대상",role:"VFX · 2D TD",tasks:["촬영본 위 인포그래픽·타이포그래픽","합성·자막, 지도 구간 그래픽","3D 트래킹 아트웍은 아트팀과 분업"],keywords:["넥센타이어","Nexen Tire","Viral","인포그래픽","타이포그래픽","VFX","2D TD","합성","자막","지도 그래픽","유럽공장","체코"]},{id:"44",title:"OOH 15",category:"TVCF",video:RD,thumbnail:TP,keywords:["OOH","옥외 매체","15초","빌보드","매트페인팅","클린업","그래픽 합성","비주얼 시각화","비주얼 소스 제작"],description:"OOH 15초 광고 캠페인",overview:"옥외(OOH) 매체용 15초 광고",role:"2D Artist · 비주얼 시각화·합성",tasks:["옥외 매체 15초 포맷에 맞춘 비주얼 시각화 참여, 비주얼 소스 직접 제작","매트 페인팅·클린업, 실사·그래픽 합성"]},{id:"45",title:"피자헛 the 맛있는 피자2",category:"TVCF",video:PD,thumbnail:AP,keywords:["피자헛","비교앱 편","식품광고","풀 버전","매트페인팅","클린업","그래픽 합성","비주얼 시각화","비주얼 소스 제작"],description:"비교앱편",overview:"피자헛 풀 버전 TVCF 비교앱 편",role:"2D Artist · 비주얼 시각화·합성",tasks:["비교앱 편 장면·푸드 비주얼 시각화 참여, 비주얼 소스 직접 제작","푸드 비주얼 보정","매트 페인팅·클린업, 실사·그래픽 합성"]},{id:"46",title:"피자헛",category:"TVCF",video:DD,thumbnail:CP,participation:85,description:"갈릭마블 스테이크 맥콘티 편",overview:"피자헛 프리미엄 메뉴 '갈릭마블 스테이크' 풀 버전 TVCF",role:"2D Artist · 비주얼 시각화·합성",tasks:["프리미엄 메뉴 '갈릭마블 스테이크' 푸드 비주얼 시각화 참여, 비주얼 소스 직접 제작","푸드 비주얼 보정","매트 페인팅·클린업, 실사·그래픽 합성"],keywords:["피자헛","Pizza Hut","갈릭마블 스테이크","맥콘티","TVCF","매트 페인팅","클린업","실사·그래픽 합성","식품광고","푸드 비주얼","프리미엄 피자","비주얼 시각화","비주얼 소스 제작"]},{id:"47",title:"Q6",category:"TVCF",video:LD,videoStart:8,thumbnail:RP,keywords:["Q6","제품 광고","TVCF","합성 소스 제작","메인 컷","타이포 모션","UI 애니메이션","엔딩 레이아웃","그래픽 총괄"],description:"Q6 제품 광고",overview:"Q6 제품 TVCF · 합성 소스부터 메인 컷까지 그래픽 총괄",role:"2D Artist · 그래픽 총괄",tasks:["합성 소스 제작부터 메인 컷 제작","타이포 모션을 포함한 UI 애니메이션","엔딩 레이아웃","매트 페인팅·클린업, 실사·그래픽 합성"]},{id:"48",title:"사조참치",category:"TVCF",video:UD,thumbnail:PP,description:"마동석 요리사, 선장편",overview:"사조참치 브랜드 광고 · 마동석 요리사 편·선장 편",role:"2D Artist",tasks:["자막 레이아웃 설계, 자막 이펙트","배경·합성 소스 제작","편별 톤 설정, 패키지·로고 합성"],keywords:["사조참치","마동석","자막 레이아웃","자막 이펙트","배경소스 제작","합성소스 제작","2D","식품광고"],participation:70},{id:"49",title:"카스",category:"TVCF",video:kD,thumbnail:DP,participation:80,keywords:["카스","CASS","맥주광고","자막 레이아웃","UI합성","자막 애니메이션","Day to night","VFX","2D"],description:"혼맥커의 외침",overview:"오비맥주 카스(CASS) '혼맥커' 타겟 캠페인",role:"2D Artist",tasks:["자막 레이아웃·자막 애니메이션","모바일 화면·인터페이스 UI 합성","Day to Night VFX"]},{id:"50",title:"STEPS",category:"TVCF",video:ND,thumbnail:LP,participation:95,keywords:["한화투자증권","STEPS","주식투자","자막 작업","촬영본 클린","인물 피부클린","UI 3D애니메이션","2D TD","금융광고"],description:"주식투자 한끗차이 편",overview:"한화투자증권 모바일 주식투자 앱 'STEPS' 광고 · '한끗차이' 슬로건, 천원 소액매매·즉시출금·달러 RP",role:"2D TD",tasks:["핵심 메시지·슬로건 자막","촬영본 클린, 인물 피부 클린","앱 인터페이스 UI 3D 애니메이션"]},{id:"51",title:"테이스티사가",category:"TVCF",video:ID,thumbnail:UP,keywords:["테이스티사가","EXID 하니","디지털 페인팅","작화","배경 작화","요리 작화","캐릭터 애니메이션","셀애니메이션","2D TD","트래킹","합성"],description:"EXID 하니 편",overview:"테이스티사가 TVCF · EXID 하니 출연, 저해상도 인게임 소스의 한계를 디지털 페인팅 작화로 넘어선 프로젝트",role:"2D TD · 전담",tasks:["저해상도 인게임 소스 대신 배경·요리를 디지털 페인팅으로 직접 작화","캐릭터 애니메이션","트래킹 기반 실사·2D 합성, 톤 매칭"]},{id:"52",title:"서든어택",category:"TVCF",video:FD,thumbnail:kP,keywords:["자막 애니메이션","컴포지팅","게임 광고","2D TD"],description:"서든마스터즈",overview:"넥슨 서든어택 '서든마스터즈' 이벤트 연계 영상",role:"2D TD",tasks:["자막·타이틀 영상 제작","실사·게임 소스·그래픽 컴포지팅"]},{id:"53",title:"VAP",category:"TVCF",video:OD,thumbnail:NP,participation:85,keywords:["자막 애니메이션","그래픽 패턴","패키지 리터칭","식품광고","색체계획","마스터링"],description:"VAP 젤리쁨",overview:"VAP 젤리쁨 5종 건강보조 젤리 광고 · 이솜 출연",role:"2D TD · 포스트 전담",tasks:["시계 모티프 영상 전반 설계","제품별 대표 재료 패턴 그래픽","원색 패키지 기반 색채 계획","자막·합성·패키지 리터칭·마스터링"]},{id:"53-1",title:"VERNA",category:"TVCF",video:zD,thumbnail:jP,keywords:["현대자동차","베르나","자동차 광고","엔트리카","매트페인팅","클린업","그래픽 합성","비주얼 시각화","비주얼 소스 제작"],description:"현대 베르나 광고 캠페인",overview:"현대자동차 소형차 베르나(VERNA) 광고 · '내 마음의 첫 번째 차' 엔트리카 메시지",role:"2D Artist · 비주얼 시각화·합성",tasks:["'내 마음의 첫 번째 차' 엔트리카 메시지 시각화 참여, 비주얼 소스 직접 제작","매트 페인팅·클린업, 실사·그래픽 합성"]},{id:"55",title:"경기도",category:"TVCF",video:BD,thumbnail:IP,participation:85,keywords:["2D TD","카툰화 리터칭","3D 자막","공공광고"],description:"경기도 청년기본소득 꿩먹알먹",overview:"경기도 청년기본소득 정책 홍보 영상 '꿩먹알먹'",role:"2D TD",tasks:["실사 촬영본 카툰화 리터칭","3D 감각 자막 스타일"]},{id:"56",title:"E-Mart",category:"TVCF",video:VD,thumbnail:FP,participation:65,keywords:["이마트","국산의 힘","자막 애니메이션","슬로건 애니메이션","촬영본 클린","매트페인팅","2D","유통광고"],description:"국산의 힘 프로젝트 · 농부, 어부편",overview:"이마트 '국산의 힘' 캠페인 농부·어부 편 · 2015년부터 이어온 국산 농수축산물 상생 프로젝트",role:"2D Artist",tasks:["자막·슬로건 애니메이션","촬영본 클린","매트 페인팅으로 작업 현장·제품 비주얼 보강","실사·그래픽 합성"]},{id:"57",title:"바슈롬",category:"TVCF",video:HD,thumbnail:OP,participation:85,keywords:["VFX","자막 애니메이션","픽토그램","뷰티","2D TD","클론이펙트","마스킹 편집 기술"],description:"내 눈을 닮은 바이오트루",overview:"바슈롬 콘택트렌즈 '바이오트루' 광고 · 김소현 출연",role:"2D TD · 프로젝트 전반",tasks:["주인공 외 인물 정지 연출 VFX","쌍둥이 클론 이펙트","픽토그램 자막"]},{id:"58",title:"떠먹는 불가리스",category:"TVCF",video:GD,thumbnail:zP,keywords:["자막 애니메이션","매트페인팅","피부 보정","캐릭터 디자인","식품광고"],description:"불가리스 ASMR",overview:"떠먹는 불가리스 ASMR 30초 광고 · 악동뮤지션 편",role:"2D Artist · 그래픽 전반",tasks:["곡에 맞춘 송 자막 디자인","캐릭터 활용 패키지 강조","피부 클린·매트 페인팅, 영상 효과","실사·그래픽 합성"]},{id:"61",title:"젠틀피버",category:"TVCF",video:jD,thumbnail:VP,participation:90,keywords:["타이포애니메이션","뷰티","피부클린","2D","그래픽 합성","컬러 그레이딩","피부 보정"],description:"당신의 피부톤은? 편",overview:"젠틀피버 '당신의 피부톤은?' 캠페인",role:"2D Artist · 그래픽 전반",tasks:["피부톤 강조 타이포 애니메이션","피부 클린·보정","컬러 그레이딩, 그래픽 합성"]},{id:"62",title:"카와",category:"TVCF",video:XD,thumbnail:XP,keywords:["매트페인팅","클린업","식품광고","프리미엄 브랜딩"],description:"커피의 탑 카와",overview:"프리미엄 RTD 커피 카와(KAWA) '커피의 탑' 브랜드 캠페인",role:"2D Artist",tasks:["고화질 영상 클린업","매트 페인팅으로 공간 입체감 재구성","실사·디지털 그래픽 합성"]},{id:"63",title:"프렌치카페 카페믹스",category:"TVCF",video:$D,thumbnail:HP,participation:75,keywords:["프렌치카페","카페믹스","이보영","김태희","화면분할","캘리그래피 애니메이션","뷰티","제품 패키지 애니메이션","합성","2D","식품광고"],description:"이보영, 김태희 편",overview:"남양유업 프렌치카페 카페믹스 TVCF · 이보영·김태희 출연, 무지방우유·무첨가 소구",role:"2D Artist",tasks:["모델 뷰티 작업","캘리그래피 애니메이션","제품 패키지 애니메이션","화면분할 합성"]},{id:"64",title:"하나금융지주",category:"ONLINE IR",video:YD,thumbnail:GP,participation:100,keywords:["웹캐스트","라이브송출","현장감독","디지털 가상배경","홀딩슬라이드","랜딩페이지","실적발표"],description:"분기 실적발표 웹캐스트",overview:"하나금융지주 분기 실적발표 웹캐스트 · 2023년 말 시작, 2년 넘게 이어지는 온라인 IR",role:"시각디자인 총괄 · 사전 준비~마감 전 과정",tasks:["홀딩 슬라이드·웹 랜딩페이지·인터랙티브 페이지","디지털 가상배경 디자인 (고품질 가상배경 첫 도입)","Zoom 양방향 실적발표 구현","촬영 현장 감독, 라이브 송출 관리","AI 생성 이미지로 스피커 사진 톤 통일"]},{id:"66",title:"SAMSUNG Investors Forum",category:"IR Event",video:KP,image:KR,thumbnail:YR,description:"인베스터데이 · J.P. Morgan 홍콩 하이브리드 행사",overview:"삼성전자 Investors Forum 2023 (인베스터데이) · 홍콩 J.P. Morgan 행사와 연계한 온·오프라인 하이브리드 IR, 디스플레이·CX-MDE·메모리·파운드리 세션",role:"랜딩페이지·홀딩 슬라이드 디자인 · 원격 지원",tasks:["하이브리드 행사 랜딩페이지 디자인","홀딩 슬라이드 — 아젠다·연사 소개·세션 타이틀·클로징","반도체 키 비주얼 기반으로 슬라이드·랜딩페이지 톤 통일","행사 당일 원격 지원"],keywords:["삼성전자","Samsung Investors Forum","인베스터데이","J.P. Morgan","홍콩","하이브리드 행사","랜딩페이지","홀딩슬라이드","IR"]},{id:"65",title:"현대자동차",category:"TVCF",video:KD,thumbnail:WP,participation:45,keywords:["현대자동차","2014 브라질 월드컵","카카","카시야스","자막 이펙트","매트페인팅","플렉서스","VFX","2D","스포츠 마케팅"],description:"2014 FIFA 브라질 월드컵 캠페인",overview:"현대자동차 2014 FIFA 브라질 월드컵 공식 후원 캠페인 · 카카·카시야스·오스카 홍보대사",role:"2D Artist",tasks:["선수 메시지·슬로건 자막 이펙트","매트 페인팅으로 경기장·브라질 배경 보강","플렉서스(Plexus) 입자·라인 이펙트"]}];function ZD(t){const e=t.category.toLowerCase(),n=t.title.toLowerCase(),i=(t.keywords??[]).join(" ").toLowerCase();if(t.category==="Public Art / Media Facade"||t.category==="DOOH")return"facade";if(e.includes("인스타그램")||e.includes("웹사이트 운영")||e.includes("웹사이트 리뉴얼")||e.includes("웹사이트")&&n.includes("lg"))return"webui";const s=a=>/\bir\b/.test(a);return s(e)||s(n)||s(i)||e.includes("웹사이트구축")?"ir":e.includes("website")?"other":"tvcf"}const QD=[{theme:"홈가전",ids:["1","15"]},{theme:"모바일",ids:["2","28","29","47"]},{theme:"게임",ids:["7","31","52","51"]},{theme:"기능식품",ids:["18","53","58"]},{theme:"식품·음료·유통",ids:["4","6","8","63","62","30","26","45","46","48","49","20","22","56"]},{theme:"기업브랜드광고",ids:["16","37","50","21","44"]},{theme:"공익광고",ids:["12","13","55"]},{theme:"뷰티",ids:["19","57","61"]},{theme:"모터",ids:["25","65","53-1","42"]},{theme:"뮤직비디오",ids:["32","33"]},{theme:"의류",ids:["40","41"]}];function JD(t){const e=new Map;QD.forEach(({ids:r},s)=>{r.forEach((o,a)=>e.set(o,s*1e3+a))});const n=t.filter(({project:r})=>e.has(r.id)).sort((r,s)=>e.get(r.project.id)-e.get(s.project.id)),i=t.filter(({project:r})=>!e.has(r.id));return[...n,...i]}const eL=["23","66","5","64","35-1","35","34-1","34","67","68"],Sa=(()=>{const t=qD.map((o,a)=>({project:o,index:a,section:ZD(o)})),e=["tvcf","webui","ir","facade","other"],n=[];for(const o of e){const a=t.filter(({section:c})=>c===o),l=o==="tvcf"?JD(a):a;n.push(...l.map(({project:c})=>c))}const i=eL.flatMap(o=>{const a=n.find(l=>l.id===o);return a?[a]:[]}),r=new Set(i.map(o=>o.id)),s=n.filter(o=>!r.has(o.id));return[...i,...s]})(),tL="G-0GK9DRZDE7";function K1(...t){typeof window>"u"||typeof window.gtag!="function"||window.gtag(...t)}function el(t){return{project_id:t.id,project_title:t.title,project_category:t.category??"",item_id:t.id,item_name:t.title}}function nL(t,e){K1("event","page_view",{page_path:t,page_title:e,send_to:tL})}function ri(t,e){K1("event",t,e)}function jo(t,e){ri("menu_click",{link_text:t,section:e})}function iL(t){const e={works:"Portfolio",about:"CV",contact:"CV"},n=t==="works"?"/":`/#${t}`;nL(n,e[t]),ri("section_view",{section:t,section_label:e[t]})}function rL(t,e="initial"){ri("project_view",{...el(t),select_method:e})}function sL(t,e,n="initial"){ri("project_leave",{...el(t),dwell_seconds:e,select_method:n})}function oL(t,e){ri("video_start",{...el(t),video_title:t.title,video_provider:"self_hosted",video_duration:e!=null?Math.round(e):void 0})}function aL(t,e,n){ri("video_progress",{...el(t),video_title:t.title,video_percent:e,video_current_time:Math.round(n)})}function lL(t){ri("video_complete",{...el(t),video_title:t.title})}function cL(){ri("file_download",{file_name:"resume.pdf",file_extension:"pdf",link_text:"이력서 PDF 저장",method:"print"}),ri("resume_pdf_save",{method:"print"})}function Bm(t,e){ri("click",{link_url:e,link_text:t,outbound:!0})}function uL(t=3e4){let e=0;const n=()=>{document.visibilityState==="visible"&&(e+=1,ri("engagement_heartbeat",{engaged_seconds:e*(t/1e3)}))},i=window.setInterval(n,t);return()=>window.clearInterval(i)}const Tt={cut:[.16,1,.3,1],panel:[.65,0,.35,1],wipe:[.22,1,.36,1],title:[.2,.8,.2,1]},dL={base:.4},fL=t=>t<.5?16*t*t*t*t*t:1-Math.pow(-2*t+2,5)/2;function Ro(){const t=Co()??!1;return P.useMemo(()=>{const e=i=>t?0:i,n=i=>t?0:i;return{reduced:t,d:e,delay:n,t:(i,r=Tt.panel,s=0)=>({duration:e(i),ease:r,delay:n(s)})}},[t])}const hL=({onSectionChange:t,onHomeClick:e,isIntro:n=!1,introDelayMs:i=0,introDurationMs:r=520,chromeRevealed:s=!0,isMobile:o=!1})=>{const[a,l]=P.useState(!1),c=Ro();return E.jsx(Ve.header,{initial:n?{y:"-100%"}:!1,animate:{y:s?0:"-100%"},transition:c.t(r/1e3,Tt.panel,s&&n?i/1e3:0),className:"fixed top-0 left-0 right-0 z-[100] bg-white border-b border-gray-200",style:{minHeight:"var(--layout-header-h)"},children:E.jsxs("nav",{className:"w-full mx-auto px-6 lg:px-8 flex items-center",style:{minHeight:"var(--layout-header-h)"},children:[E.jsxs("div",{className:"flex items-center justify-between relative w-full",children:[E.jsx("a",{href:"#",className:"font-normal tracking-widest cursor-pointer hover:opacity-70 transition-opacity",style:{letterSpacing:"0.3em",fontSize:"var(--layout-brand)"},onClick:u=>{u.preventDefault(),jo(Qe.name,"works"),e==null||e()},children:Qe.name}),!o&&E.jsxs("div",{className:"flex items-center justify-center gap-10 absolute top-0 bottom-0 pointer-events-none",style:{left:"var(--layout-sidebar-w)",right:"var(--layout-info-w)"},children:[E.jsx("a",{href:"#works",className:"pointer-events-auto hover:opacity-70 transition-opacity cursor-pointer",style:{fontSize:"var(--layout-nav)"},onClick:u=>{u.preventDefault(),jo("PORTFOLIO","works"),t==null||t("works")},children:"PORTFOLIO"}),E.jsx("a",{href:"#contact",className:"pointer-events-auto hover:opacity-70 transition-opacity cursor-pointer",style:{fontSize:"var(--layout-nav)"},onClick:u=>{u.preventDefault(),jo("CV","contact"),t==null||t("contact")},children:"CV"})]}),o&&E.jsx("button",{type:"button",className:"relative w-8 h-8 flex items-center justify-center",onClick:()=>l(!a),"aria-label":a?"메뉴 닫기":"메뉴 열기","aria-expanded":a,"aria-controls":"header-mobile-menu",children:E.jsxs("span",{className:"w-6 h-6 relative block","aria-hidden":"true",children:[E.jsx("span",{className:`absolute top-1/2 left-0 w-full h-0.5 bg-black transition-all duration-300 ${a?"rotate-45 translate-y-0":"-translate-y-2"}`}),E.jsx("span",{className:`absolute top-1/2 left-0 w-full h-0.5 bg-black transition-all duration-300 ${a?"opacity-0":"opacity-100"}`}),E.jsx("span",{className:`absolute top-1/2 left-0 w-full h-0.5 bg-black transition-all duration-300 ${a?"-rotate-45 translate-y-0":"translate-y-2"}`})]})})]}),o&&a&&E.jsxs(Ve.div,{id:"header-mobile-menu",initial:{opacity:0,y:-20},animate:{opacity:1,y:0},transition:c.t(.24,Tt.cut),className:"absolute left-0 right-0 top-full mt-0 px-6 pb-4 space-y-4 bg-white border-b border-gray-200",children:[E.jsx("a",{href:"#works",className:"block text-xs hover:opacity-70 transition-opacity cursor-pointer",onClick:u=>{u.preventDefault(),l(!1),jo("PORTFOLIO","works"),t==null||t("works")},children:"PORTFOLIO"}),E.jsx("a",{href:"#contact",className:"block text-xs hover:opacity-70 transition-opacity cursor-pointer",onClick:u=>{u.preventDefault(),l(!1),jo("CV","contact"),t==null||t("contact")},children:"CV"})]})]})})},pL=({projects:t,activeIndex:e,onProjectClick:n,isIntro:i=!1,introDelayMs:r=0,introDurationMs:s=520,chromeRevealed:o=!0,isMobile:a=!1,tickInMs:l})=>{const[c,u]=P.useState(l!==void 0);P.useEffect(()=>{if(!c||l===void 0)return;const S=window.setTimeout(()=>u(!1),l+1400);return()=>window.clearTimeout(S)},[c,l]);const d=P.useMemo(()=>t.map(()=>(l??0)/1e3+Math.random()*.75),[t.length,l]),f=3,p=Ro(),g=P.useRef(null),y=P.useRef(null),m=P.useRef([]),h=P.useRef([]),x=P.useRef(e),v=P.useRef(null),_=P.useRef(p.reduced);_.current=p.reduced;const D=P.useCallback((S,w,A,I)=>{const N=w==="vertical"?"scrollTop":"scrollLeft";if(v.current&&(cancelAnimationFrame(v.current),v.current=null),_.current){S[N]=A;return}const z=S[N],G=A-z,O=performance.now(),k=U=>{const j=Math.min((U-O)/I,1);S[N]=z+G*fL(j),v.current=j<1?requestAnimationFrame(k):null};v.current=requestAnimationFrame(k)},[]),M=P.useCallback((S,w,A)=>{const I=A==="vertical",N=(I?S.scrollHeight:S.scrollWidth)/f,z=I?w.offsetHeight:w.offsetWidth,G=I?S.clientHeight:S.clientWidth,O=I?S.scrollTop:S.scrollLeft,U=(I?w.offsetTop:w.offsetLeft)-G/2+z/2,Y=[U-N,U,U+N].reduce((Ce,Q)=>Math.abs(O-Q)<Math.abs(O-Ce)?Q:Ce),$=Math.abs(e-x.current),ae=Math.min($,t.length-$);D(S,A,Y,320+ae*100),x.current=e},[e,t.length,D]);P.useLayoutEffect(()=>{if(a)return;const S=g.current;if(!S||t.length===0)return;const w=S.scrollHeight/f;if(w<=0)return;const A=m.current[e];let I=w;if(A){for(I=A.offsetTop-S.clientHeight/2+A.offsetHeight/2;I<w*.5;)I+=w;for(;I>w*1.5;)I-=w}S.scrollTop=I,x.current=e},[a,t.length]),P.useEffect(()=>{if(a||i)return;const S=m.current[e],w=g.current;if(!(!S||!w))return M(w,S,"vertical"),()=>{v.current&&cancelAnimationFrame(v.current)}},[e,i,a,M]),P.useEffect(()=>{if(!a||i)return;const S=y.current;if(!S)return;const w=setTimeout(()=>{const A=h.current[e];A&&M(S,A,"horizontal")},80);return()=>{clearTimeout(w),v.current&&cancelAnimationFrame(v.current)}},[e,i,a,M]),P.useEffect(()=>{const S=a?y.current:g.current;if(!S||t.length===0)return;const w=a?"scrollLeft":"scrollTop",A=a?"scrollWidth":"scrollHeight",I=()=>{const G=S[A]/f;G>0&&(S[w]=G)},N=()=>{const G=S[A]/f;G<=0||(S[w]<=G*.25?S[w]+=G:S[w]>=G*1.75&&(S[w]-=G))},z=a?requestAnimationFrame(I):0;return S.addEventListener("scroll",N,{passive:!0}),()=>{cancelAnimationFrame(z),S.removeEventListener("scroll",N)}},[t.length,a]);const b=Array.from({length:f},(S,w)=>t.map((A,I)=>({project:A,index:I,loopIndex:w}))).flat();P.useEffect(()=>{const S=g.current,w=y.current,A=I=>{I.preventDefault(),I.stopPropagation()};return S&&S.addEventListener("wheel",A,{passive:!1,capture:!0}),w&&w.addEventListener("wheel",A,{passive:!1,capture:!0}),()=>{S&&S.removeEventListener("wheel",A,{capture:!0}),w&&w.removeEventListener("wheel",A,{capture:!0})}},[]);const R=(S,w,A,I)=>{const N=w===e&&!i,z=A===1,G=I?h:m;return E.jsxs(Ve.button,{type:"button",ref:O=>{z&&(G.current[w]=O)},onClick:()=>n(w),tabIndex:z?0:-1,"aria-hidden":z?void 0:!0,"aria-current":N?"true":void 0,"aria-label":`${S.title} — ${S.category}`,title:S.title,className:"cursor-pointer group flex items-center gap-3 flex-shrink-0 text-left bg-transparent border-0 p-0 appearance-none",children:[E.jsx(Ve.span,{className:"sb-thumb relative overflow-hidden bg-gray-100 flex-shrink-0 block","data-thumb-slot":I?void 0:w,style:{width:I?60:"var(--layout-thumb)",height:I?60:"var(--layout-thumb)",boxShadow:N?"inset 0 0 20px rgba(0, 0, 0, 0.3)":"none",...c?{"--tick-delay":`${d[w]??0}s`}:null},animate:{clipPath:N?"inset(8% 8% 8% 8%)":"inset(0% 0% 0% 0%)"},transition:p.t(dL.base,Tt.panel),children:S.thumbnail?E.jsx("img",{src:S.thumbnail,alt:"",className:"w-full h-full object-cover"}):S.video?E.jsx("video",{src:S.video,className:"w-full h-full object-cover",muted:!0,playsInline:!0,onMouseEnter:O=>{const k=O.currentTarget;k.currentTime=0,k.play().catch(()=>{})},onMouseLeave:O=>{const k=O.currentTarget;k.pause(),k.currentTime=0}}):E.jsx("img",{src:S.image,alt:"",className:"w-full h-full object-cover"})}),!I&&E.jsx(ei,{mode:"wait",children:N&&E.jsxs(Ve.span,{initial:{opacity:0,x:-10},animate:{opacity:1,x:0},exit:{opacity:0,x:-10},transition:p.t(.3,Tt.cut),className:"sb-label flex-1 min-w-0 pr-2 block",children:[E.jsx("span",{className:"font-normal mb-0.5 leading-tight block",style:{fontSize:"var(--layout-meta)"},children:S.title}),E.jsx("span",{className:"text-gray-500 font-light leading-tight block",style:{fontSize:"calc(var(--layout-meta) - 0.125rem)"},children:S.category})]},`info-${e}`)})]},`${S.id}-${A}-${w}`)};return E.jsxs(E.Fragment,{children:[!a&&E.jsx(Ve.div,{ref:g,initial:i&&l===void 0?{x:"-100%"}:!1,animate:{x:0},transition:p.t(s/1e3,Tt.panel,i&&o?r/1e3:0),className:`fixed left-0 bottom-0 overflow-y-auto bg-white z-30 border-r border-gray-200${c?" sb-tick":""}`,"data-frame":"side",role:"group","aria-label":"작품 목록",style:{top:"var(--layout-header-h)",width:"var(--layout-sidebar-w)",scrollbarWidth:"none",msOverflowStyle:"none"},children:E.jsx("div",{style:{padding:"var(--layout-sidebar-pad)",display:"flex",flexDirection:"column",gap:"var(--layout-sidebar-gap)"},children:b.map(({project:S,index:w,loopIndex:A})=>R(S,w,A,!1))})}),a&&E.jsx(Ve.div,{ref:y,initial:i?{y:"calc(-1 * var(--layout-mobile-chrome-h))"}:!1,animate:{y:i&&!o?"calc(-1 * var(--layout-mobile-chrome-h))":0},transition:p.t(s/1e3,Tt.panel,i&&o?r/1e3:0),className:"fixed left-0 right-0 h-20 overflow-x-auto overflow-y-hidden border-b border-gray-200 bg-white z-30 top-[var(--layout-header-h)]",role:"group","aria-label":"작품 목록",style:{scrollbarWidth:"none",msOverflowStyle:"none"},children:E.jsx("div",{className:"p-4 flex flex-row gap-4 h-full items-center",children:b.map(({project:S,index:w,loopIndex:A})=>R(S,w,A,!0))})})]})},A0=550,mL=.5,gL=({project:t,isVisible:e,isIntro:n=!1,isMobile:i=!1,chromeRevealed:r=!0,introMaskDelayMs:s=0,introMaskDurationMs:o=500,onVideoEnd:a})=>{const l=Ro(),c=P.useRef(null),[u,d]=P.useState(null),f=u===(t==null?void 0:t.id),[p,g]=P.useState(1),[y,m]=P.useState(!1),h=P.useRef(null),x=P.useRef(!1),v=P.useRef(new Set),_=P.useRef(!1),D=P.useRef(!n),M=n&&!r,[b,R]=P.useState(!n);return D.current=b,P.useEffect(()=>{if(!n){R(!0);return}if(M){R(!1);return}const S=i?Math.max(s+o,A0):s+o*mL;R(!1);const w=window.setTimeout(()=>R(!0),S);return()=>window.clearTimeout(w)},[n,M,i,s,o]),P.useEffect(()=>{if(!c.current||!(t!=null&&t.video)||!e){c.current&&!e&&c.current.pause();return}const S=c.current,w=t,A=w.videoStart??0;h.current=t.id,x.current=!1,v.current=new Set,_.current=!1,S.pause(),S.currentTime=A,g(1),m(!1),S.load();const I=()=>{if(S.duration&&S.currentTime>=S.duration-.5){m(!0);const U=(S.duration-S.currentTime)/.5;g(Math.max(0,U))}if(!S.duration||S.duration<=0)return;const k=S.currentTime/S.duration*100;[25,50,75].forEach(U=>{k>=U&&!v.current.has(U)&&(v.current.add(U),aL(w,U,S.currentTime))})},N=()=>{S.currentTime=A,S.pause()},z=()=>{D.current||N()},G=()=>{D.current||N()},O=()=>{D.current||N()};return S.addEventListener("timeupdate",I),S.addEventListener("loadeddata",z),S.addEventListener("canplay",G),S.addEventListener("play",O),S.readyState>=2&&!D.current&&N(),()=>{S.removeEventListener("timeupdate",I),S.removeEventListener("loadeddata",z),S.removeEventListener("canplay",G),S.removeEventListener("play",O)}},[t==null?void 0:t.id,t==null?void 0:t.video,e]),P.useEffect(()=>{if(!b||!c.current||!(t!=null&&t.video)||!e)return;const S=c.current,w=t,A=w.videoStart??0;S.currentTime=A,g(1),S.play().catch(()=>{}),x.current||(x.current=!0,oL(w,S.duration||void 0))},[b,t==null?void 0:t.id,t==null?void 0:t.video,e]),P.useEffect(()=>{t!=null&&t.video&&(g(1),m(!1))},[t==null?void 0:t.id]),t?E.jsx("div",{className:"absolute inset-0 bg-black flex items-center justify-center",style:{overflow:"hidden",padding:0},children:e&&E.jsx(Ve.div,{className:"main-display__frame w-full h-full flex items-center justify-center",initial:n?i?{scale:1.08,opacity:0}:{scale:1.3,opacity:1}:{opacity:1},animate:{scale:M?i?1.08:1.3:1,opacity:M&&i?0:1},transition:n?i?{duration:l.d(M?0:A0/1e3),ease:Tt.wipe,delay:0}:{duration:l.d(o/1e3),ease:Tt.wipe,delay:0}:{duration:0},children:t.video?E.jsx("video",{ref:c,src:t.video,className:"main-display__media",preload:"auto",style:{display:"block",opacity:p,transition:y?"opacity 0.3s ease-out":"none"},muted:!0,playsInline:!0,onEnded:()=>{!_.current&&t&&(_.current=!0,lL(t)),a&&(m(!0),g(0),setTimeout(()=>a(),300))}}):E.jsx("img",{ref:S=>{S&&S.complete&&S.naturalWidth>0&&d(t.id)},src:t.image,alt:t.title,className:"main-display__media",style:{display:"block",opacity:f?1:0,transition:"opacity 0.2s ease-in-out"},onLoad:()=>d(t.id),onError:()=>d(t.id)},t.id)},t.id)}):E.jsx("div",{className:"absolute inset-0 bg-black flex items-center justify-center",children:E.jsx("p",{className:"text-white",children:"Loading..."})})},vL=({projects:t,onProjectChange:e,presentationTarget:n=null,isIntro:i=!1,introMaskDelayMs:r=0,introMaskDurationMs:s=2e3,introSidebarDelayMs:o=0,introSidebarDurationMs:a=520,chromeRevealed:l=!0,isMobileLayout:c=!1,thumbTickInMs:u})=>{const[d,f]=P.useState(0),p=c,g=Ro(),y=P.useRef(null),m=P.useRef(null),h=P.useRef(0),x=P.useRef(null),v=P.useRef(!1),_=P.useRef(e),D=P.useRef(null),M=P.useRef(l),b=N=>{requestAnimationFrame(()=>{const z=document.documentElement.scrollHeight-window.innerHeight;if(z<=0)return;const G=N/t.length*z;window.scrollTo({top:G,behavior:"auto"})})};P.useEffect(()=>{_.current=e},[e]),P.useEffect(()=>{h.current=d},[d]),P.useEffect(()=>{M.current=l},[l]);const R=P.useCallback((N,z)=>{var O;if(t.length===0)return;const G=(N%t.length+t.length)%t.length;G!==h.current&&(x.current&&(clearTimeout(x.current),x.current=null,v.current=!1),h.current=G,f(G),(O=_.current)==null||O.call(_,t[G],z),b(G))},[t]),S=P.useCallback((N,z)=>{R(h.current+N,z)},[R]);P.useEffect(()=>{if(t.length===0)return;x.current&&(clearTimeout(x.current),x.current=null);const N=t[d],z=N&&!N.video&&N.image;return z&&d<t.length-1&&!v.current?(v.current=!0,x.current=setTimeout(()=>{if(h.current===d){const G=(d+1)%t.length;h.current=G,f(G),_.current&&_.current(t[G],"auto"),b(G),v.current=!1}else v.current=!1;x.current=null},1500)):z||(v.current=!1),()=>{x.current&&(clearTimeout(x.current),x.current=null)}},[d,t.length]),P.useEffect(()=>{if(t.length===0)return;const N=(G,O)=>{let k=G instanceof Node?G:null;for(;k&&k!==document.body;){if(k instanceof HTMLElement&&k.dataset.scrollable!==void 0){const U=k.scrollHeight-k.clientHeight;if(U>1){const j=k.scrollTop<=0,Y=k.scrollTop>=U-1;if(O<0&&!j||O>0&&!Y)return!0}}k=k.parentNode}return!1},z=G=>{N(G.target,G.deltaY)||(G.preventDefault(),S(G.deltaY>0?1:-1,"wheel"))};return document.addEventListener("wheel",z,{passive:!1,capture:!0}),()=>{document.removeEventListener("wheel",z,{capture:!0})}},[t.length,S]),P.useEffect(()=>{if(t.length===0)return;const N=z=>{if(!M.current||z.metaKey||z.ctrlKey||z.altKey)return;const G=document.activeElement;if(G instanceof HTMLElement&&(G.isContentEditable||/^(input|textarea|select)$/i.test(G.tagName)))return;let O=null;switch(z.key){case"ArrowDown":case"ArrowRight":case"PageDown":O=h.current+1;break;case"ArrowUp":case"ArrowLeft":case"PageUp":O=h.current-1;break;case"Home":O=0;break;case"End":O=t.length-1;break;default:return}z.preventDefault(),R(O,"keyboard")};return window.addEventListener("keydown",N),()=>window.removeEventListener("keydown",N)},[t.length,R]);const w=N=>{R(N,"click")},A=()=>{S(1,"video_end")};P.useEffect(()=>{if(!p||!m.current)return;const N=m.current,z=k=>{const U=k.touches[0];D.current={x:U.clientX,y:U.clientY,time:Date.now()}},G=k=>{D.current&&k.preventDefault()},O=k=>{if(!D.current)return;const U=k.changedTouches[0],j=U.clientX-D.current.x,Y=U.clientY-D.current.y,$=Date.now()-D.current.time,ae=Math.abs(j),Ce=Math.abs(Y);if((Ce>30||ae>30)&&$<300){const Q=Ce>ae?Y:-j;S(Q>0?1:-1,"swipe")}D.current=null};return N.addEventListener("touchstart",z,{passive:!1}),N.addEventListener("touchmove",G,{passive:!1}),N.addEventListener("touchend",O,{passive:!1}),()=>{N.removeEventListener("touchstart",z),N.removeEventListener("touchmove",G),N.removeEventListener("touchend",O)}},[p,S]),P.useEffect(()=>{t.length>0&&(h.current=0,f(0),v.current=!1,x.current&&(clearTimeout(x.current),x.current=null),e&&e(t[0],"initial"),requestAnimationFrame(()=>{window.scrollTo({top:0,behavior:"auto"})}))},[t.length]),P.useEffect(()=>{if(!n)return;const N=t.findIndex(z=>z.id===n.id);N>=0&&R(N,"keyboard")},[n,t,R]);const I=t[d];return E.jsxs("div",{className:"min-h-screen bg-white",ref:y,children:[E.jsx(pL,{projects:t,activeIndex:d,onProjectClick:w,isIntro:i,introDelayMs:o,introDurationMs:a,chromeRevealed:l,isMobile:p,tickInMs:u}),E.jsxs("div",{className:`min-h-screen relative ${p?"":"min-[1024px]:ml-[var(--layout-sidebar-w)]"}`,children:[E.jsxs(Ve.div,{ref:m,className:"fixed bg-black",initial:i?p?{x:"100%"}:{clipPath:"inset(0 0 100% 0)"}:!1,animate:i?p?{x:l?0:"100%",clipPath:"inset(0 0 0 0)"}:{clipPath:"inset(0 0 0 0)",x:0}:{x:0,clipPath:"inset(0 0 0 0)"},transition:i?{duration:g.d(s/1e3),ease:Tt.wipe,delay:g.delay(p&&!l?0:r/1e3)}:{duration:0},style:{left:p?0:"var(--layout-sidebar-w)",right:p?0:"var(--layout-info-w)",top:p?"var(--layout-mobile-chrome-h)":"var(--layout-header-h)",height:p?"var(--layout-mobile-media-h)":"calc(100vh - var(--layout-header-h))",width:p?"100vw":"auto",bottom:p?"auto":0,zIndex:p?10:20,overflow:"hidden"},children:[E.jsx(ei,{initial:!1,children:I&&E.jsx(Ve.div,{initial:{opacity:0},animate:{opacity:1},exit:{opacity:0},transition:{duration:g.d(.35),ease:Tt.cut},className:"absolute inset-0 flex items-center justify-center",children:E.jsx(gL,{project:I,isVisible:!0,isIntro:i,isMobile:p,chromeRevealed:l,introMaskDelayMs:r,introMaskDurationMs:s,onVideoEnd:A})},I.id)}),I&&l&&E.jsx("div",{className:"absolute bottom-0 right-0 z-10 p-3 min-[1024px]:p-5 pointer-events-none",children:E.jsxs("p",{className:"work-counter text-[11px] min-[1024px]:text-xs text-white/70",children:[E.jsx("span",{className:"text-white",children:String(d+1).padStart(2,"0")}),E.jsx("span",{className:"mx-1 text-white/40",children:"/"}),String(t.length).padStart(2,"0")]})}),E.jsx("p",{className:"sr-only","aria-live":"polite","aria-atomic":"true",children:I?`${d+1}번째 작품, ${I.title}, ${I.category}`:""})]}),E.jsx("div",{className:"bg-white",style:{height:`${t.length*100}vh`,minHeight:"100vh"},children:t.map(N=>E.jsx("div",{className:"h-screen",style:{pointerEvents:"none"}},N.id))})]})]})},kd={type:"spring",bounce:0,duration:.5},xL={type:"spring",bounce:.15,duration:.45},Pl={duration:.2,ease:"easeOut"},yL=10,_L=300,SL=.99,wL=(t,e=SL)=>t/1e3*e/(1-e),EL=(t,e,n=.55)=>t*e*n/(e+n*Math.abs(t)),C0=()=>typeof window>"u"?900:window.innerHeight,q1=({open:t,url:e,title:n,onClose:i,kicker:r="TVCF",image:s})=>{const o=Co()??!1,a=j1(0),[l,c]=P.useState(C0),u=SR(a,[0,l],[1,0]),d=P.useRef(null),f=P.useRef(null),p=P.useRef(null),[g,y]=P.useState(!1),[m,h]=P.useState(!1);P.useEffect(()=>{if(!t)return;p.current=document.activeElement,h(!1);const b=window.setTimeout(()=>{var w;return(w=f.current)==null?void 0:w.focus()},50),R=w=>{w.key==="Escape"&&(w.stopPropagation(),i())},S=()=>c(C0());return window.addEventListener("keydown",R,{capture:!0}),window.addEventListener("resize",S),()=>{var w,A;window.clearTimeout(b),window.removeEventListener("keydown",R,{capture:!0}),window.removeEventListener("resize",S),(A=(w=p.current)==null?void 0:w.focus)==null||A.call(w)}},[t,i]);const x=P.useRef(null),v=b=>{b.button===0&&(x.current={id:b.pointerId,startY:b.clientY,grabY:b.clientY,active:!1,history:[{y:b.clientY,t:performance.now()}]})},_=b=>{const R=x.current;if(!R||R.id!==b.pointerId)return;if(!R.active){if(Math.abs(b.clientY-R.startY)<yL)return;R.active=!0,R.grabY=b.clientY,b.currentTarget.setPointerCapture(b.pointerId),a.stop(),y(!0)}const S=performance.now();for(R.history.push({y:b.clientY,t:S});R.history.length>2&&S-R.history[0].t>120;)R.history.shift();const w=b.clientY-R.grabY;a.set(w>=0?w:EL(w,l,.3))},D=(b,R)=>{const S=x.current;if(!S||S.id!==b.pointerId||(x.current=null,!S.active))return;y(!1),b.currentTarget.hasPointerCapture(b.pointerId)&&b.currentTarget.releasePointerCapture(b.pointerId);const w=S.history[S.history.length-1],I=S.history.filter(U=>w.t-U.t<=100)[0],N=performance.now()-w.t>80,z=R||N||!I||w.t===I.t?0:(w.y-I.y)/(w.t-I.t)*1e3,G=a.get(),O=Math.abs(z)>=_L;(O?z>0:G+wL(z)>l*.35)?i():_a(a,0,o?Pl:O?xL:kd)},M={hidden:()=>o?{opacity:0,y:0}:{y:l,opacity:1},shown:()=>({y:0,opacity:1,transition:o?Pl:kd})};return dm.createPortal(E.jsx(ei,{children:t&&E.jsxs("div",{className:"tvcf-sheet-root",role:"presentation",children:[E.jsx("style",{children:`
            .tvcf-sheet-root {
              position: fixed;
              inset: 0;
              z-index: 200;
              display: flex;
              align-items: flex-end;
              justify-content: center;
            }

            /* 딤 스크림 — 모달 과업이라 뒤를 눌러 둔다 */
            .tvcf-scrim {
              position: absolute;
              inset: 0;
              background: rgba(16, 18, 21, 0.48);
            }

            .tvcf-sheet {
              --ink: #101215;
              --ink-2: #5b626a;
              --ink-3: #949aa1;
              --rule: #e2e6ea;

              position: relative;
              display: grid;
              grid-template-rows: auto minmax(0, 1fr);
              inline-size: min(100%, 1280px);
              block-size: min(92vh, 100%);
              block-size: min(92dvh, 100%);
              background: #ffffff;
              border-start-start-radius: 16px;
              border-start-end-radius: 16px;
              overflow: hidden;
              /* 큰 면은 두꺼워 보여야 한다 — 깊은 그림자 */
              box-shadow:
                0 -1px 0 rgba(255, 255, 255, 0.6),
                0 -24px 80px rgba(16, 18, 21, 0.28);
              will-change: transform;
            }

            /* 잡는 곳: 반투명 머티리얼. 내용이 그 아래로 지나간다 */
            .tvcf-sheet-head {
              position: relative;
              z-index: 1;
              display: grid;
              grid-template-columns: minmax(0, 1fr) auto auto;
              align-items: center;
              column-gap: 0.75rem;
              padding: 1.1rem 1rem 0.75rem 1.25rem;
              background: rgba(255, 255, 255, 0.78);
              -webkit-backdrop-filter: blur(20px) saturate(180%);
              backdrop-filter: blur(20px) saturate(180%);
              border-block-end: 1px solid rgba(16, 18, 21, 0.08);
              cursor: grab;
              touch-action: none;
              user-select: none;
              -webkit-user-select: none;
            }

            .tvcf-sheet-head[data-dragging='true'] { cursor: grabbing; }

            /* 그래버 — 끌 수 있다는 유일한 힌트 */
            .tvcf-grabber {
              position: absolute;
              inset-block-start: 6px;
              inset-inline-start: 50%;
              translate: -50% 0;
              inline-size: 36px;
              block-size: 4px;
              border-radius: 2px;
              background: rgba(16, 18, 21, 0.18);
            }

            .tvcf-sheet-title {
              display: flex;
              align-items: baseline;
              gap: 0.6rem;
              min-inline-size: 0;
              margin: 0;
              font-size: 0.9375rem;
              font-weight: 600;
              letter-spacing: -0.01em;
              color: var(--ink);
              white-space: nowrap;
              overflow: hidden;
              text-overflow: ellipsis;
            }

            .tvcf-sheet-title small {
              font-size: 0.75rem;
              font-weight: 500;
              letter-spacing: 0.06em;
              color: var(--ink-3);
            }

            .tvcf-sheet-link,
            .tvcf-sheet-close {
              display: inline-flex;
              align-items: center;
              justify-content: center;
              min-block-size: 2.25rem;
              padding-inline: 0.85rem;
              border: 1px solid var(--rule);
              border-radius: 999px;
              background: transparent;
              color: var(--ink-2);
              font-size: 0.8125rem;
              font-weight: 500;
              letter-spacing: 0.01em;
              text-decoration: none;
              cursor: pointer;
              -webkit-tap-highlight-color: transparent;
              transition: transform 0.12s ease-out, background-color 0.2s ease-out, color 0.2s ease-out;
            }

            .tvcf-sheet-close {
              inline-size: 2.25rem;
              padding-inline: 0;
              color: var(--ink);
            }

            .tvcf-sheet-link:hover,
            .tvcf-sheet-close:hover { background: rgba(16, 18, 21, 0.05); color: var(--ink); }

            .tvcf-sheet-link:active,
            .tvcf-sheet-close:active { transform: scale(0.96); transition: none; }

            .tvcf-sheet-body {
              position: relative;
              min-block-size: 0;
              background: #f4f5f7;
            }

            .tvcf-sheet-frame {
              display: block;
              inline-size: 100%;
              block-size: 100%;
              border: 0;
              background: #ffffff;
            }

            .tvcf-sheet-body[data-dragging='true'] .tvcf-sheet-frame { pointer-events: none; }

            /* 삽입 불가 사이트의 정지 화면 */
            .tvcf-sheet-still {
              position: absolute;
              inset: 0;
              overflow: auto;
              background: #f4f5f7;
            }

            .tvcf-sheet-still img {
              display: block;
              inline-size: min(100%, 1280px);
              margin-inline: auto;
              box-shadow: 0 1px 0 rgba(0, 0, 0, 0.06);
            }

            .tvcf-sheet-still-note {
              margin: 0;
              padding: 0.9rem 1.25rem 1.5rem;
              text-align: center;
              font-size: 0.85rem;
              color: var(--ink-3);
            }

            .tvcf-sheet-still-note a {
              color: var(--ink);
              text-decoration: none;
              border-block-end: 1px solid currentColor;
            }

            /* 로드 전 상태 — 무엇이 오는지 말해 준다 */
            .tvcf-sheet-loading {
              position: absolute;
              inset: 0;
              display: grid;
              place-content: center;
              gap: 0.5rem;
              text-align: center;
              font-size: 0.875rem;
              color: var(--ink-3);
              pointer-events: none;
            }

            .tvcf-sheet-loading strong {
              font-weight: 600;
              color: var(--ink-2);
            }

            @media (max-width: 1023px) {
              .tvcf-sheet {
                block-size: calc(100% - 0.75rem);
                border-start-start-radius: 14px;
                border-start-end-radius: 14px;
              }
              .tvcf-sheet-link { display: none; }
            }

            @media (prefers-reduced-transparency: reduce) {
              .tvcf-sheet-head {
                background: #ffffff;
                -webkit-backdrop-filter: none;
                backdrop-filter: none;
              }
            }

            @media (prefers-contrast: more) {
              .tvcf-scrim { background: rgba(0, 0, 0, 0.7); }
              .tvcf-sheet-head { border-block-end-color: var(--ink); }
            }

            @media (prefers-reduced-motion: reduce) {
              .tvcf-sheet-link,
              .tvcf-sheet-close { transition: none; }
              .tvcf-sheet-link:active,
              .tvcf-sheet-close:active { transform: none; }
            }
          `}),E.jsx(Ve.div,{className:"tvcf-scrim",style:o?void 0:{opacity:u},initial:o?{opacity:0}:!1,animate:o?{opacity:1}:void 0,exit:o?{opacity:0}:void 0,transition:Pl,onClick:i,"aria-hidden":!0}),E.jsxs(Ve.div,{ref:d,className:"tvcf-sheet",role:"dialog","aria-modal":"true","aria-label":n,style:{y:a},variants:M,initial:"hidden",animate:"shown",exit:"hidden",transition:o?Pl:kd,children:[E.jsxs("div",{className:"tvcf-sheet-head","data-dragging":g?"true":void 0,onPointerDown:v,onPointerMove:_,onPointerUp:b=>D(b,!1),onPointerCancel:b=>D(b,!0),children:[E.jsx("i",{className:"tvcf-grabber","aria-hidden":!0}),E.jsxs("h2",{className:"tvcf-sheet-title",children:[n,E.jsx("small",{children:r})]}),E.jsx("a",{className:"tvcf-sheet-link",href:e,target:"_blank",rel:"noopener noreferrer",onPointerDown:b=>b.stopPropagation(),children:"새 탭에서 열기"}),E.jsx("button",{ref:f,type:"button",className:"tvcf-sheet-close",onClick:i,onPointerDown:b=>b.stopPropagation(),"aria-label":"닫기",children:E.jsx("svg",{width:"14",height:"14",viewBox:"0 0 14 14","aria-hidden":!0,children:E.jsx("path",{d:"M1 1l12 12M13 1L1 13",stroke:"currentColor",strokeWidth:"1.6",strokeLinecap:"round"})})})]}),E.jsx("div",{className:"tvcf-sheet-body","data-dragging":g?"true":void 0,children:s?E.jsxs("div",{className:"tvcf-sheet-still",children:[E.jsx("img",{src:s,alt:n,draggable:!1}),E.jsxs("p",{className:"tvcf-sheet-still-note",children:["이 사이트는 페이지 안에 띄울 수 없어 캡처 화면을 보여줍니다."," ",E.jsx("a",{href:e,target:"_blank",rel:"noopener noreferrer",children:"새 탭에서 열기 ↗"})]})]}):E.jsxs(E.Fragment,{children:[!m&&E.jsxs("div",{className:"tvcf-sheet-loading","aria-live":"polite",children:[E.jsx("strong",{children:n}),E.jsx("span",{children:r==="TVCF"?"TVCF 포트폴리오를 불러오는 중…":"페이지를 불러오는 중…"})]}),E.jsx("iframe",{className:"tvcf-sheet-frame",src:e,title:n,loading:"eager",referrerPolicy:"strict-origin-when-cross-origin",allow:"fullscreen; autoplay",onLoad:()=>h(!0)})]})})]})]})}),document.body)},ML={duration:.14,ease:"easeOut"},bL={type:"spring",bounce:0,duration:.45,delay:.1},TL={type:"spring",bounce:0,duration:.7,delay:.1},R0={duration:.2,ease:"easeOut"},AL=({activeProject:t,isIntro:e=!1,introDelayMs:n=0,introDurationMs:i=480,chromeRevealed:r=!0,isMobile:s=!1})=>{const o=Ro(),a=e&&!r,l=o.reduced?R0:bL,c=o.reduced?R0:ML,u=(t==null?void 0:t.participation)??85,[d,f]=P.useState(null),[p,g]=P.useState(!1),y=P.useCallback((v,_,D)=>{f({url:v,title:_,kicker:D}),g(!0)},[]),m=P.useCallback(()=>g(!1),[]),[h,...x]=((t==null?void 0:t.description)??"").split(`

`).map(v=>v.trim()).filter(Boolean);return E.jsxs(Ve.div,{"data-scrollable":"",initial:e?s?{opacity:0,y:56}:{opacity:0,x:48}:!1,animate:{opacity:a?0:1,y:a&&s?56:0,x:a&&!s?48:0},transition:o.t(i/1e3,Tt.panel,e&&r?n/1e3:0),"data-frame":s?void 0:"panel",className:`gip fixed bg-white z-30 overflow-y-auto overscroll-contain ${s?"gip--mobile left-0 right-0 w-full":"gip--desktop min-[1024px]:left-auto min-[1024px]:right-0"}`,style:s?{top:"calc(var(--layout-mobile-chrome-h) + var(--layout-mobile-media-h))",bottom:0,height:"auto",maxHeight:"calc(100vh - var(--layout-mobile-chrome-h) - var(--layout-mobile-media-h))"}:{top:"var(--layout-header-h)",width:"var(--layout-info-w)",height:"calc(100vh - var(--layout-header-h))"},children:[E.jsx("style",{children:`
        /* ============================================================
           작품 정보 패널 — 소개서(CV)와 같은 점·선·면 언어를 쓴다.
           점: 낱낱의 사실(키워드, 참여도 끝점)   선: 관계와 양(참여도, 구획)
           면: 본문이 비워 둔 여백.  위계는 색보다 굵기·크기·행간의 조합으로 세운다.
           ============================================================ */
        .gip {
          --ink: #101215;
          --ink-2: #5b626a;
          --ink-3: #949aa1;
          --rule: #e2e6ea;
          --now: #e4372b;
          --chart-line-2: #e5e6eb;
          --chart-line-3: #c9cdd4;

          --t-title: var(--layout-title);
          --t-lead: calc(var(--layout-body) + 0.125rem);
          --t-body: var(--layout-body);
          --t-meta: var(--layout-meta);

          /* 간격 시스템 — 소개서(CV)와 같은 이름의 토큰. 패널 폭에 맞춘 값 */
          --rail-w: 4.5rem;
          --col-gap: 1rem;
          --space-row: 0.7rem;
          --space-item: 0.5rem;
          --space-block: clamp(1rem, 1.6vw, 1.75rem);

          color: var(--ink);
          font-optical-sizing: auto;
          overscroll-behavior: contain;
        }

        .gip--desktop {
          padding: var(--layout-panel-pad);
          border-inline-start: 1px solid var(--rule);
        }

        .gip--mobile {
          --t-title: 1.5rem;
          --t-lead: 0.9375rem;
          --t-body: 0.875rem;
          --t-meta: 0.75rem;
          padding: 1.1rem 1.25rem 1.25rem;
          border-block-start: 1px solid var(--rule);
        }

        /* 스크롤 가장자리 — 본문이 위아래로 넘칠 때만 그 끝이 살짝 흐려진다.
           스크롤 여지가 없으면 타임라인이 비활성이라 아무 효과도 없다. */
        @property --gip-edge-top {
          syntax: '<length>';
          inherits: false;
          initial-value: 0px;
        }

        @property --gip-edge-bottom {
          syntax: '<length>';
          inherits: false;
          initial-value: 0px;
        }

        @supports (animation-timeline: scroll()) {
          .gip {
            mask-image: linear-gradient(
              to bottom,
              transparent,
              #000 var(--gip-edge-top),
              #000 calc(100% - var(--gip-edge-bottom)),
              transparent
            );
            animation: gip-scroll-edge linear both;
            animation-timeline: scroll(self block);
          }

          @keyframes gip-scroll-edge {
            0%   { --gip-edge-top: 0px;   --gip-edge-bottom: 2.5rem; }
            12%  { --gip-edge-top: 2rem;  --gip-edge-bottom: 2.5rem; }
            88%  { --gip-edge-top: 2rem;  --gip-edge-bottom: 2.5rem; }
            100% { --gip-edge-top: 2rem;  --gip-edge-bottom: 0px; }
          }
        }

        .gip-project,
        .gip-general {
          display: grid;
          row-gap: clamp(1rem, 1.6vw, 1.75rem);
        }

        .gip--mobile .gip-project { row-gap: 0.7rem; }

        /* ── 표제 ─────────────────────────────────────────────────── */
        .gip-head { display: grid; row-gap: 0.55rem; }

        .gip--mobile .gip-head { row-gap: 0.35rem; }

        /* 분류: 작은 글자는 자간을 살짝 벌린다 */
        .gip-kicker {
          display: flex;
          align-items: center;
          gap: 0.55rem;
          margin: 0;
          font-size: var(--t-meta);
          font-weight: 500;
          letter-spacing: 0.06em;
          color: var(--ink-3);
        }

        .gip-dot {
          flex: none;
          inline-size: 5px;
          block-size: 5px;
          border-radius: 50%;
          background: var(--now);
        }

        /* 제목: 커질수록 자간은 좁히고 행간은 조인다 */
        .gip-title {
          margin: 0;
          font-size: var(--t-title);
          font-weight: 700;
          line-height: 1.1;
          letter-spacing: -0.025em;
          word-break: keep-all;
          overflow-wrap: break-word;
          text-wrap: balance;
        }

        /* 요약: 굵기로 힘을 주고 크기는 본문보다 한 단계만 */
        .gip-lead {
          margin: 0.15rem 0 0;
          font-size: var(--t-lead);
          font-weight: 500;
          line-height: 1.5;
          letter-spacing: -0.01em;
          color: var(--ink);
          word-break: keep-all;
          overflow-wrap: break-word;
          text-wrap: pretty;
        }

        /* ── 사양: 레일 레이블 + 값 ───────────────────────────────── */
        .gip-spec {
          display: grid;
          margin: 0;
          border-block-start: 1px solid var(--ink);
        }

        .gip-row {
          display: grid;
          grid-template-columns: var(--rail-w) minmax(0, 1fr);
          column-gap: var(--col-gap);
          align-items: baseline;
          padding-block: var(--space-row);
          border-block-end: 1px solid var(--rule);
        }

        .gip--mobile .gip-row {
          --rail-w: 3.5rem;
          --col-gap: 0.75rem;
          --space-row: 0.5rem;
        }

        .gip-label {
          margin: 0;
          font-size: var(--t-meta);
          font-weight: 400;
          letter-spacing: 0.06em;
          color: var(--ink-3);
          word-break: keep-all;
          overflow-wrap: break-word;
          text-wrap: balance;
        }

        .gip-row > dd { margin: 0; min-inline-size: 0; }

        /* 참여도: 선이 양이다 — 점선 눈금 위에 실선이 차오르고 끝에 점이 놓인다 */
        .gip-meter {
          display: grid;
          grid-template-columns: minmax(0, 1fr) auto;
          align-items: center;
          column-gap: 0.9rem;
        }

        .gip-meter-track {
          position: relative;
          display: block;
          block-size: 0.85rem;
        }

        .gip-meter-track::before {
          content: '';
          position: absolute;
          inset-inline: 0;
          inset-block-start: 50%;
          block-size: 1px;
          translate: 0 -50%;
          background-image: repeating-linear-gradient(
            to right,
            var(--chart-line-2) 0 4px,
            transparent 4px 8px
          );
        }

        .gip-meter-fill {
          position: absolute;
          inset-inline-start: 0;
          inset-block-start: 50%;
          block-size: 2px;
          translate: 0 -50%;
          background: var(--ink);
        }

        .gip-meter-fill::after {
          content: '';
          position: absolute;
          inset-inline-end: -1px;
          inset-block-start: 50%;
          inline-size: 6px;
          block-size: 6px;
          border-radius: 50%;
          translate: 0 -50%;
          background: var(--ink);
        }

        .gip-num {
          font-size: var(--t-meta);
          font-variant-numeric: tabular-nums;
          font-feature-settings: 'tnum' 1;
          letter-spacing: 0.02em;
          color: var(--ink);
          white-space: nowrap;
        }

        /* 키워드: 알약이 아니라 점으로 이어진 낱말. 누르는 것처럼 보이지 않게 */
        .gip-tags {
          display: flex;
          flex-wrap: wrap;
          align-items: center;
          row-gap: 0.25rem;
          margin: 0;
          padding: 0;
          list-style: none;
          font-size: var(--t-meta);
          line-height: 1.6;
          color: var(--ink-2);
        }

        .gip-tag { white-space: nowrap; }

        /* 구분점은 글자의 세로 중심(x-height 가운데)에 놓는다 */
        .gip-sep {
          display: block;
          align-self: center;
          inline-size: 3px;
          block-size: 3px;
          margin-inline: 0.55rem;
          border-radius: 50%;
          background: var(--ink-3);
        }

        /* ── 본문 ─────────────────────────────────────────────────── */
        .gip-body {
          display: grid;
          row-gap: 0.9rem;
          font-size: var(--t-body);
          font-weight: 300;
          line-height: 1.85;
          letter-spacing: -0.005em;
          color: #2f343a;
        }

        .gip-body p {
          margin: 0;
          word-break: keep-all;
          overflow-wrap: break-word;
          text-wrap: pretty;
        }

        /* ── 설명 묶음: 라벨 + 짧은 내용 ───────────────────────────── */
        .gip-role {
          font-size: var(--t-meta);
          line-height: 1.6;
          color: var(--ink);
          word-break: keep-all;
          overflow-wrap: break-word;
        }

        .gip-sections {
          display: grid;
          row-gap: 1.1rem;
        }

        .gip-sec { display: grid; row-gap: 0.35rem; }

        .gip-sec-label {
          margin: 0;
          font-size: var(--t-meta);
          font-weight: 500;
          letter-spacing: 0.06em;
          color: var(--ink-3);
        }

        .gip-sec-text {
          margin: 0;
          font-size: var(--t-body);
          font-weight: 400;
          line-height: 1.7;
          letter-spacing: -0.005em;
          color: #2f343a;
          word-break: keep-all;
          overflow-wrap: break-word;
          text-wrap: pretty;
        }

        .gip-sec-text--strong { font-weight: 600; color: var(--ink); }

        .gip-tasks {
          display: grid;
          row-gap: 0.25rem;
          margin: 0;
          padding: 0;
          list-style: none;
          font-size: var(--t-body);
          line-height: 1.6;
          letter-spacing: -0.005em;
          color: #2f343a;
        }

        .gip-tasks li {
          position: relative;
          padding-inline-start: 0.95rem;
          word-break: keep-all;
          overflow-wrap: break-word;
          text-wrap: pretty;
        }

        /* 점은 첫 줄 글자의 세로 중심에 */
        .gip-tasks li::before {
          content: '';
          position: absolute;
          inset-inline-start: 0.1rem;
          inset-block-start: 0.8em;
          inline-size: 3px;
          block-size: 3px;
          border-radius: 50%;
          background: var(--ink-3);
        }

        .gip--mobile .gip-sec-text { font-size: var(--t-meta); line-height: 1.65; }

        /* 휴대폰은 개요만 — 세로 태블릿부터는 작업·성과까지 보여 준다 */
        @media (max-width: 599px) {
          .gip--mobile .gip-sec--extra { display: none; }
        }

        /* ── 소개(작품이 없을 때) ─────────────────────────────────── */
        .gip-general .gip-title { font-weight: 600; }

        .gip-list {
          margin: 0;
          padding: 0;
          list-style: none;
          font-size: var(--t-body);
          line-height: 1.7;
        }

        .gip-list li {
          display: flex;
          align-items: center;
          gap: 0.6rem;
          color: #2f343a;
        }

        .gip-list li::before {
          content: '';
          flex: none;
          inline-size: 3px;
          block-size: 3px;
          border-radius: 50%;
          background: var(--ink-3);
        }

        .gip-link {
          color: var(--ink);
          text-decoration: none;
          transition: opacity 0.2s ease-out;
        }

        .gip-link:hover { opacity: 0.6; }
        .gip-link:active { opacity: 0.6; transition: none; }

        /* 링크 버튼: 선 하나로 된 알약. 호버에 먹이 차오른다 */
        .gip-btn {
          display: inline-flex;
          align-items: center;
          gap: 0.45em;
          padding: 0.38em 0.95em 0.42em;
          border: 1px solid var(--ink);
          border-radius: 999px;
          font-size: var(--t-meta);
          font-weight: 500;
          letter-spacing: 0.02em;
          line-height: 1;
          color: var(--ink);
          text-decoration: none;
          background: transparent;
          transition: background-color 0.2s ease-out, color 0.2s ease-out;
        }

        .gip-btn-arrow {
          font-size: 0.9em;
          translate: 0 -0.05em;
          transition: translate 0.2s ease-out;
        }

        .gip-btn:hover { background: var(--ink); color: var(--paper, #fff); }
        .gip-btn:hover .gip-btn-arrow { translate: 0.12em -0.17em; }
        .gip-btn:active { opacity: 0.8; transition: none; }

        @media (prefers-reduced-motion: reduce) {
          .gip-link,
          .gip-btn,
          .gip-btn-arrow { transition: none; }
        }
      `}),E.jsx(ei,{mode:"popLayout",initial:!1,children:t?E.jsxs(Ve.article,{className:"gip-project",initial:o.reduced?{opacity:0}:{opacity:0,y:10},animate:{opacity:1,y:0,transition:l},exit:{opacity:0,transition:c},children:[E.jsxs("header",{className:"gip-head",children:[E.jsxs("p",{className:"gip-kicker",children:[E.jsx("i",{className:"gip-dot","aria-hidden":!0}),t.category]}),E.jsx("h2",{className:"gip-title",children:t.title}),h&&E.jsx("p",{className:"gip-lead",children:h})]}),E.jsxs("dl",{className:"gip-spec",children:[t.role&&E.jsxs("div",{className:"gip-row",children:[E.jsx("dt",{className:"gip-label",children:"역할"}),E.jsx("dd",{className:"gip-role",children:t.role})]}),E.jsxs("div",{className:"gip-row",children:[E.jsx("dt",{className:"gip-label",children:"참여도"}),E.jsxs("dd",{className:"gip-meter",role:"img","aria-label":`참여도 ${u}퍼센트`,children:[E.jsx("span",{className:"gip-meter-track",children:E.jsx(Ve.span,{className:"gip-meter-fill",initial:{width:0},animate:{width:`${u}%`},transition:o.reduced?{duration:0}:TL})}),E.jsxs("span",{className:"gip-num","aria-hidden":!0,children:[u,"%"]})]})]}),t.keywords&&t.keywords.length>0&&E.jsxs("div",{className:"gip-row",children:[E.jsx("dt",{className:"gip-label",children:"키워드"}),E.jsx("dd",{children:E.jsx("ul",{className:"gip-tags",children:t.keywords.map((v,_)=>E.jsxs(P.Fragment,{children:[_>0&&E.jsx("i",{className:"gip-sep","aria-hidden":!0}),E.jsx("li",{className:"gip-tag",children:v})]},v))})})]}),t.link&&E.jsxs("div",{className:"gip-row",children:[E.jsx("dt",{className:"gip-label",children:"링크"}),E.jsx("dd",{children:E.jsxs("a",{href:t.link,className:"gip-btn","aria-haspopup":"dialog","aria-expanded":p,onClick:v=>{v.preventDefault(),Bm(`project_${t.id}`,t.link),y(t.link,t.title,t.linkLabel==="관련 뉴스 보기"?"뉴스":"웹사이트")},children:[t.linkLabel??"사이트 열기",E.jsx("span",{className:"gip-btn-arrow","aria-hidden":!0,children:"↗"})]})})]})]}),t.overview&&E.jsxs("div",{className:"gip-sections",children:[E.jsxs("section",{className:"gip-sec",children:[E.jsx("h3",{className:"gip-sec-label",children:"개요"}),E.jsx("p",{className:"gip-sec-text",children:t.overview})]}),t.tasks&&t.tasks.length>0&&E.jsxs("section",{className:"gip-sec gip-sec--extra",children:[E.jsx("h3",{className:"gip-sec-label",children:"작업"}),E.jsx("ul",{className:"gip-tasks",children:t.tasks.map(v=>E.jsx("li",{children:v},v))})]}),t.result&&E.jsxs("section",{className:"gip-sec gip-sec--extra",children:[E.jsx("h3",{className:"gip-sec-label",children:"성과"}),E.jsx("p",{className:"gip-sec-text gip-sec-text--strong",children:t.result})]})]}),!t.overview&&!s&&x.length>0&&E.jsx("div",{className:"gip-body",children:x.map((v,_)=>E.jsx("p",{children:v},_))})]},t.id):E.jsxs(Ve.section,{className:"gip-general",initial:o.reduced?{opacity:0}:{opacity:0,y:10},animate:{opacity:1,y:0,transition:l},exit:{opacity:0,transition:c},children:[E.jsxs("header",{className:"gip-head",children:[E.jsxs("p",{className:"gip-kicker",children:[E.jsx("i",{className:"gip-dot","aria-hidden":!0}),Qe.title]}),E.jsx("h2",{className:"gip-title",children:"소개"})]}),E.jsx("div",{className:"gip-body",children:E.jsx("p",{children:Qe.description})}),Qe.clients.length>0&&E.jsxs("dl",{className:"gip-spec",children:[E.jsxs("div",{className:"gip-row",children:[E.jsx("dt",{className:"gip-label",children:"클라이언트"}),E.jsx("dd",{children:E.jsx("ul",{className:"gip-list",children:Qe.clients.map(v=>E.jsx("li",{children:v},v))})})]}),E.jsxs("div",{className:"gip-row",children:[E.jsx("dt",{className:"gip-label",children:"문의"}),E.jsx("dd",{children:E.jsx("a",{href:`mailto:${Qe.email}`,className:"gip-link gip-num",children:Qe.email})})]})]})]},"general")}),d&&E.jsx(q1,{open:p,url:d.url,title:d.title,kicker:d.kicker,onClose:m})]})},CL=()=>{const[t,e]=P.useState(0),n=P.useRef(null),i=P.useRef(null);return P.useEffect(()=>{const r=()=>{if(!n.current||!i.current)return;const s=n.current.offsetTop,o=n.current.offsetHeight,a=window.innerHeight,l=window.scrollY,c=s-a,u=s+o,d=Math.max(0,Math.min(1,(l-c)/(u-c)));e(d*100)};return window.addEventListener("scroll",r,{passive:!0}),r(),()=>window.removeEventListener("scroll",r)},[]),E.jsx(Ve.div,{initial:{opacity:0,y:20},animate:{opacity:1,y:0},transition:{duration:.6},className:"min-h-screen bg-white pt-[var(--layout-header-h)]",ref:i,children:E.jsxs("div",{className:"flex",style:{minHeight:"calc(100vh - var(--layout-header-h))"},children:[E.jsx("div",{className:"flex-shrink-0 border-r border-gray-200",style:{width:"var(--layout-sidebar-w)"}}),E.jsx("div",{className:"flex-1 overflow-y-auto",style:{scrollbarWidth:"none",msOverflowStyle:"none"},children:E.jsxs("div",{className:"max-w-5xl min-[2560px]:max-w-6xl mx-auto p-8 lg:p-16 min-[2560px]:p-20 space-y-12",children:[E.jsx("div",{children:E.jsx("h1",{className:"text-4xl min-[2560px]:text-5xl font-bold mb-6 text-center",children:"About Me"})}),E.jsxs("div",{className:"flex gap-8 items-start",children:[E.jsx("div",{className:"w-64 h-80 bg-gray-200 rounded-lg flex-shrink-0"}),E.jsxs("div",{className:"flex-1 space-y-6",children:[E.jsx("p",{className:"text-base font-light leading-relaxed text-gray-900",style:{wordSpacing:"0.05em",letterSpacing:"0.01em"},children:Qe.description}),E.jsxs("div",{children:[E.jsx("h3",{className:"text-xl font-semibold mb-3",children:"My Superpower"}),E.jsx("p",{className:"text-base font-light leading-relaxed text-gray-900",style:{wordSpacing:"0.05em",letterSpacing:"0.01em"},children:Qe.superpower})]}),E.jsxs("div",{children:[E.jsx("h3",{className:"text-xl font-semibold mb-3",children:"Beyond Code"}),E.jsx("p",{className:"text-base font-light leading-relaxed text-gray-900",style:{wordSpacing:"0.05em",letterSpacing:"0.01em"},children:Qe.beyondCode})]})]})]}),Qe.education&&E.jsxs("div",{className:"bg-gray-50 rounded-lg p-6",children:[E.jsx("h2",{className:"text-2xl font-semibold mb-4",children:"Education & Recognition"}),E.jsxs("p",{className:"text-base font-light leading-relaxed text-gray-900 mb-4",style:{wordSpacing:"0.05em",letterSpacing:"0.01em"},children:[Qe.education.school,"에서 ",Qe.education.degree,"를 공부했습니다."]}),Qe.education.awards&&Qe.education.awards.length>0&&E.jsx("div",{className:"flex flex-wrap gap-3",children:Qe.education.awards.map((r,s)=>E.jsxs("div",{className:`px-4 py-2 rounded-lg text-sm font-normal ${s===0?"bg-orange-100 text-orange-900":"bg-purple-100 text-purple-900"}`,children:[r," →"]},s))})]}),Qe.experience&&Qe.experience.length>0&&E.jsxs("div",{ref:n,className:"relative py-12",children:[E.jsx("h2",{className:"text-2xl font-semibold mb-20 text-center",children:"Where I've Been"}),E.jsx("div",{className:"absolute left-1/2 top-20 bottom-0 w-0.5 bg-gray-300 -translate-x-1/2 overflow-hidden",children:E.jsx(Ve.div,{className:"absolute top-0 left-0 w-full bg-black",style:{height:`${t}%`,transition:"height 0.1s ease-out"}})}),E.jsx("div",{className:"relative",children:Qe.experience.map((r,s)=>{var g;const o=s%2===0,l=s/((((g=Qe.experience)==null?void 0:g.length)??1)-1||1)*100,c=t>=l-3,u=t>=l+2,d=s*320,f="6rem",p=12;return E.jsxs("div",{className:"relative",style:{paddingTop:`${d}px`,minHeight:"280px",marginBottom:"160px"},children:[E.jsx(Ve.div,{className:"absolute bg-black z-20",style:{left:"50%",top:`${d+140}px`,width:`${p}px`,height:`${p}px`,borderRadius:"50%",transform:"translate(-50%, -50%)",marginTop:0},initial:{opacity:0,scale:0},animate:{opacity:c?1:0,scale:c?1:0},transition:{duration:.4,ease:"easeInOut"}}),E.jsx(Ve.div,{className:"absolute h-0.5 bg-black z-10",style:{width:f,left:o?`calc(50% - ${f})`:"50%",top:`${d+140}px`,transform:"translateY(-50%)"},initial:{scaleX:0},animate:{scaleX:u?1:0,transformOrigin:o?"right center":"left center"},transition:{duration:.4,ease:"easeInOut",delay:.1}}),E.jsx(Ve.div,{initial:{opacity:0,x:o?-80:80,y:20},animate:{opacity:u?1:0,x:u?0:o?-80:80,y:u?0:20},transition:{duration:.5,ease:"easeInOut"},className:"absolute w-96 z-0",style:{top:`${d+140}px`,transform:"translateY(-50%)",[o?"right":"left"]:`calc(50% + ${f})`},children:E.jsxs("div",{className:"bg-white border-2 border-black rounded-lg p-6 shadow-sm",children:[E.jsx("div",{className:"flex items-start justify-between mb-3",children:E.jsxs("div",{className:"flex-1",children:[E.jsx("div",{className:"inline-block px-3 py-1 bg-black text-white text-xs font-semibold rounded-full mb-2",children:r.period}),E.jsx("h3",{className:"text-lg font-semibold mb-2 text-black",children:r.role}),E.jsx("div",{className:"text-base font-normal text-gray-600 mb-3",children:r.link?E.jsxs("a",{href:r.link,target:"_blank",rel:"noopener noreferrer",className:"hover:opacity-70 text-black",children:["@",r.company," ↗"]}):E.jsxs("span",{className:"text-black",children:["@",r.company]})})]})}),E.jsx("p",{className:"text-base font-light leading-relaxed text-gray-900",style:{wordSpacing:"0.05em",letterSpacing:"0.01em"},children:r.description})]})})]},s)})})]}),Qe.tools&&Qe.tools.length>0&&E.jsxs("div",{children:[E.jsx("h2",{className:"text-2xl font-semibold mb-4",children:"Tools & Technologies"}),E.jsx("div",{className:"flex flex-wrap gap-2",children:Qe.tools.map((r,s)=>E.jsx("span",{className:"px-3 py-1.5 bg-gray-100 text-sm font-normal text-gray-900 rounded-full",children:r},s))})]}),E.jsxs("div",{className:"pt-8 border-t border-gray-200",children:[E.jsx("h2",{className:"text-2xl font-semibold mb-4",children:"Let's work together!"}),E.jsx("p",{className:"text-base font-light mb-4",children:"Get in touch"}),E.jsx("a",{href:`mailto:${Qe.email}`,className:"text-lg font-normal text-gray-900 hover:opacity-70 transition-opacity",children:Qe.email})]}),Qe.socials&&E.jsx("div",{className:"pt-6 border-t border-gray-200",children:E.jsxs("div",{className:"flex gap-4",children:[Qe.socials.twitter&&E.jsx("a",{href:Qe.socials.twitter,target:"_blank",rel:"noopener noreferrer",className:"text-sm font-normal hover:opacity-70 transition-opacity",children:"Twitter"}),Qe.socials.github&&E.jsx("a",{href:Qe.socials.github,target:"_blank",rel:"noopener noreferrer",className:"text-sm font-normal hover:opacity-70 transition-opacity",children:"Github"})]})})]})})]})})},as=1024,RL="/Portfolio-HUUUUUN/assets/seonghun-27BQ5LYs.jpg";/**
 * @license
 * Copyright 2010-2024 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const Vm="170",PL=0,P0=1,DL=2,Z1=1,LL=2,Mi=3,Dr=0,pn=1,Ai=2,br=0,oo=1,D0=2,L0=3,U0=4,UL=5,Zr=100,kL=101,NL=102,IL=103,FL=104,OL=200,zL=201,BL=202,VL=203,Mh=204,bh=205,HL=206,GL=207,WL=208,jL=209,XL=210,$L=211,YL=212,KL=213,qL=214,Th=0,Ah=1,Ch=2,yo=3,Rh=4,Ph=5,Dh=6,Lh=7,Q1=0,ZL=1,QL=2,Tr=0,JL=1,eU=2,tU=3,nU=4,iU=5,rU=6,sU=7,J1=300,_o=301,So=302,Uh=303,kh=304,Gu=306,Nh=1e3,is=1001,Ih=1002,ti=1003,oU=1004,Dl=1005,qn=1006,Nd=1007,pr=1008,Hi=1009,ew=1010,tw=1011,Ga=1012,Hm=1013,ps=1014,Di=1015,tl=1016,Gm=1017,Wm=1018,wo=1020,nw=35902,iw=1021,rw=1022,Zn=1023,sw=1024,ow=1025,ao=1026,Eo=1027,aw=1028,jm=1029,lw=1030,Xm=1031,$m=1033,Sc=33776,wc=33777,Ec=33778,Mc=33779,Fh=35840,Oh=35841,zh=35842,Bh=35843,Vh=36196,Hh=37492,Gh=37496,Wh=37808,jh=37809,Xh=37810,$h=37811,Yh=37812,Kh=37813,qh=37814,Zh=37815,Qh=37816,Jh=37817,ep=37818,tp=37819,np=37820,ip=37821,bc=36492,rp=36494,sp=36495,cw=36283,op=36284,ap=36285,lp=36286,aU=3200,lU=3201,cU=0,uU=1,ur="",Dn="srgb",Po="srgb-linear",Wu="linear",lt="srgb",ws=7680,k0=519,dU=512,fU=513,hU=514,uw=515,pU=516,mU=517,gU=518,vU=519,N0=35044,I0="300 es",Li=2e3,lu=2001;class Do{addEventListener(e,n){this._listeners===void 0&&(this._listeners={});const i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(n)===-1&&i[e].push(n)}hasEventListener(e,n){if(this._listeners===void 0)return!1;const i=this._listeners;return i[e]!==void 0&&i[e].indexOf(n)!==-1}removeEventListener(e,n){if(this._listeners===void 0)return;const r=this._listeners[e];if(r!==void 0){const s=r.indexOf(n);s!==-1&&r.splice(s,1)}}dispatchEvent(e){if(this._listeners===void 0)return;const i=this._listeners[e.type];if(i!==void 0){e.target=this;const r=i.slice(0);for(let s=0,o=r.length;s<o;s++)r[s].call(this,e);e.target=null}}}const Xt=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Id=Math.PI/180,cp=180/Math.PI;function nl(){const t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(Xt[t&255]+Xt[t>>8&255]+Xt[t>>16&255]+Xt[t>>24&255]+"-"+Xt[e&255]+Xt[e>>8&255]+"-"+Xt[e>>16&15|64]+Xt[e>>24&255]+"-"+Xt[n&63|128]+Xt[n>>8&255]+"-"+Xt[n>>16&255]+Xt[n>>24&255]+Xt[i&255]+Xt[i>>8&255]+Xt[i>>16&255]+Xt[i>>24&255]).toLowerCase()}function cn(t,e,n){return Math.max(e,Math.min(n,t))}function xU(t,e){return(t%e+e)%e}function Fd(t,e,n){return(1-n)*t+n*e}function Xo(t,e){switch(e.constructor){case Float32Array:return t;case Uint32Array:return t/4294967295;case Uint16Array:return t/65535;case Uint8Array:return t/255;case Int32Array:return Math.max(t/2147483647,-1);case Int16Array:return Math.max(t/32767,-1);case Int8Array:return Math.max(t/127,-1);default:throw new Error("Invalid component type.")}}function an(t,e){switch(e.constructor){case Float32Array:return t;case Uint32Array:return Math.round(t*4294967295);case Uint16Array:return Math.round(t*65535);case Uint8Array:return Math.round(t*255);case Int32Array:return Math.round(t*2147483647);case Int16Array:return Math.round(t*32767);case Int8Array:return Math.round(t*127);default:throw new Error("Invalid component type.")}}class st{constructor(e=0,n=0){st.prototype.isVector2=!0,this.x=e,this.y=n}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,n){return this.x=e,this.y=n,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,n){switch(e){case 0:this.x=n;break;case 1:this.y=n;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,n){return this.x=e.x+n.x,this.y=e.y+n.y,this}addScaledVector(e,n){return this.x+=e.x*n,this.y+=e.y*n,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,n){return this.x=e.x-n.x,this.y=e.y-n.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const n=this.x,i=this.y,r=e.elements;return this.x=r[0]*n+r[3]*i+r[6],this.y=r[1]*n+r[4]*i+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,n){return this.x=Math.max(e.x,Math.min(n.x,this.x)),this.y=Math.max(e.y,Math.min(n.y,this.y)),this}clampScalar(e,n){return this.x=Math.max(e,Math.min(n,this.x)),this.y=Math.max(e,Math.min(n,this.y)),this}clampLength(e,n){const i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(e,Math.min(n,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const n=Math.sqrt(this.lengthSq()*e.lengthSq());if(n===0)return Math.PI/2;const i=this.dot(e)/n;return Math.acos(cn(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const n=this.x-e.x,i=this.y-e.y;return n*n+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,n){return this.x+=(e.x-this.x)*n,this.y+=(e.y-this.y)*n,this}lerpVectors(e,n,i){return this.x=e.x+(n.x-e.x)*i,this.y=e.y+(n.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,n=0){return this.x=e[n],this.y=e[n+1],this}toArray(e=[],n=0){return e[n]=this.x,e[n+1]=this.y,e}fromBufferAttribute(e,n){return this.x=e.getX(n),this.y=e.getY(n),this}rotateAround(e,n){const i=Math.cos(n),r=Math.sin(n),s=this.x-e.x,o=this.y-e.y;return this.x=s*i-o*r+e.x,this.y=s*r+o*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class Xe{constructor(e,n,i,r,s,o,a,l,c){Xe.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,n,i,r,s,o,a,l,c)}set(e,n,i,r,s,o,a,l,c){const u=this.elements;return u[0]=e,u[1]=r,u[2]=a,u[3]=n,u[4]=s,u[5]=l,u[6]=i,u[7]=o,u[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const n=this.elements,i=e.elements;return n[0]=i[0],n[1]=i[1],n[2]=i[2],n[3]=i[3],n[4]=i[4],n[5]=i[5],n[6]=i[6],n[7]=i[7],n[8]=i[8],this}extractBasis(e,n,i){return e.setFromMatrix3Column(this,0),n.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const n=e.elements;return this.set(n[0],n[4],n[8],n[1],n[5],n[9],n[2],n[6],n[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,n){const i=e.elements,r=n.elements,s=this.elements,o=i[0],a=i[3],l=i[6],c=i[1],u=i[4],d=i[7],f=i[2],p=i[5],g=i[8],y=r[0],m=r[3],h=r[6],x=r[1],v=r[4],_=r[7],D=r[2],M=r[5],b=r[8];return s[0]=o*y+a*x+l*D,s[3]=o*m+a*v+l*M,s[6]=o*h+a*_+l*b,s[1]=c*y+u*x+d*D,s[4]=c*m+u*v+d*M,s[7]=c*h+u*_+d*b,s[2]=f*y+p*x+g*D,s[5]=f*m+p*v+g*M,s[8]=f*h+p*_+g*b,this}multiplyScalar(e){const n=this.elements;return n[0]*=e,n[3]*=e,n[6]*=e,n[1]*=e,n[4]*=e,n[7]*=e,n[2]*=e,n[5]*=e,n[8]*=e,this}determinant(){const e=this.elements,n=e[0],i=e[1],r=e[2],s=e[3],o=e[4],a=e[5],l=e[6],c=e[7],u=e[8];return n*o*u-n*a*c-i*s*u+i*a*l+r*s*c-r*o*l}invert(){const e=this.elements,n=e[0],i=e[1],r=e[2],s=e[3],o=e[4],a=e[5],l=e[6],c=e[7],u=e[8],d=u*o-a*c,f=a*l-u*s,p=c*s-o*l,g=n*d+i*f+r*p;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);const y=1/g;return e[0]=d*y,e[1]=(r*c-u*i)*y,e[2]=(a*i-r*o)*y,e[3]=f*y,e[4]=(u*n-r*l)*y,e[5]=(r*s-a*n)*y,e[6]=p*y,e[7]=(i*l-c*n)*y,e[8]=(o*n-i*s)*y,this}transpose(){let e;const n=this.elements;return e=n[1],n[1]=n[3],n[3]=e,e=n[2],n[2]=n[6],n[6]=e,e=n[5],n[5]=n[7],n[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const n=this.elements;return e[0]=n[0],e[1]=n[3],e[2]=n[6],e[3]=n[1],e[4]=n[4],e[5]=n[7],e[6]=n[2],e[7]=n[5],e[8]=n[8],this}setUvTransform(e,n,i,r,s,o,a){const l=Math.cos(s),c=Math.sin(s);return this.set(i*l,i*c,-i*(l*o+c*a)+o+e,-r*c,r*l,-r*(-c*o+l*a)+a+n,0,0,1),this}scale(e,n){return this.premultiply(Od.makeScale(e,n)),this}rotate(e){return this.premultiply(Od.makeRotation(-e)),this}translate(e,n){return this.premultiply(Od.makeTranslation(e,n)),this}makeTranslation(e,n){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,n,0,0,1),this}makeRotation(e){const n=Math.cos(e),i=Math.sin(e);return this.set(n,-i,0,i,n,0,0,0,1),this}makeScale(e,n){return this.set(e,0,0,0,n,0,0,0,1),this}equals(e){const n=this.elements,i=e.elements;for(let r=0;r<9;r++)if(n[r]!==i[r])return!1;return!0}fromArray(e,n=0){for(let i=0;i<9;i++)this.elements[i]=e[i+n];return this}toArray(e=[],n=0){const i=this.elements;return e[n]=i[0],e[n+1]=i[1],e[n+2]=i[2],e[n+3]=i[3],e[n+4]=i[4],e[n+5]=i[5],e[n+6]=i[6],e[n+7]=i[7],e[n+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}}const Od=new Xe;function dw(t){for(let e=t.length-1;e>=0;--e)if(t[e]>=65535)return!0;return!1}function cu(t){return document.createElementNS("http://www.w3.org/1999/xhtml",t)}function yU(){const t=cu("canvas");return t.style.display="block",t}const F0={};function ra(t){t in F0||(F0[t]=!0,console.warn(t))}function _U(t,e,n){return new Promise(function(i,r){function s(){switch(t.clientWaitSync(e,t.SYNC_FLUSH_COMMANDS_BIT,0)){case t.WAIT_FAILED:r();break;case t.TIMEOUT_EXPIRED:setTimeout(s,n);break;default:i()}}setTimeout(s,n)})}function SU(t){const e=t.elements;e[2]=.5*e[2]+.5*e[3],e[6]=.5*e[6]+.5*e[7],e[10]=.5*e[10]+.5*e[11],e[14]=.5*e[14]+.5*e[15]}function wU(t){const e=t.elements;e[11]===-1?(e[10]=-e[10]-1,e[14]=-e[14]):(e[10]=-e[10],e[14]=-e[14]+1)}const Je={enabled:!0,workingColorSpace:Po,spaces:{},convert:function(t,e,n){return this.enabled===!1||e===n||!e||!n||(this.spaces[e].transfer===lt&&(t.r=Ii(t.r),t.g=Ii(t.g),t.b=Ii(t.b)),this.spaces[e].primaries!==this.spaces[n].primaries&&(t.applyMatrix3(this.spaces[e].toXYZ),t.applyMatrix3(this.spaces[n].fromXYZ)),this.spaces[n].transfer===lt&&(t.r=lo(t.r),t.g=lo(t.g),t.b=lo(t.b))),t},fromWorkingColorSpace:function(t,e){return this.convert(t,this.workingColorSpace,e)},toWorkingColorSpace:function(t,e){return this.convert(t,e,this.workingColorSpace)},getPrimaries:function(t){return this.spaces[t].primaries},getTransfer:function(t){return t===ur?Wu:this.spaces[t].transfer},getLuminanceCoefficients:function(t,e=this.workingColorSpace){return t.fromArray(this.spaces[e].luminanceCoefficients)},define:function(t){Object.assign(this.spaces,t)},_getMatrix:function(t,e,n){return t.copy(this.spaces[e].toXYZ).multiply(this.spaces[n].fromXYZ)},_getDrawingBufferColorSpace:function(t){return this.spaces[t].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(t=this.workingColorSpace){return this.spaces[t].workingColorSpaceConfig.unpackColorSpace}};function Ii(t){return t<.04045?t*.0773993808:Math.pow(t*.9478672986+.0521327014,2.4)}function lo(t){return t<.0031308?t*12.92:1.055*Math.pow(t,.41666)-.055}const O0=[.64,.33,.3,.6,.15,.06],z0=[.2126,.7152,.0722],B0=[.3127,.329],V0=new Xe().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),H0=new Xe().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);Je.define({[Po]:{primaries:O0,whitePoint:B0,transfer:Wu,toXYZ:V0,fromXYZ:H0,luminanceCoefficients:z0,workingColorSpaceConfig:{unpackColorSpace:Dn},outputColorSpaceConfig:{drawingBufferColorSpace:Dn}},[Dn]:{primaries:O0,whitePoint:B0,transfer:lt,toXYZ:V0,fromXYZ:H0,luminanceCoefficients:z0,outputColorSpaceConfig:{drawingBufferColorSpace:Dn}}});let Es;class EU{static getDataURL(e){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{Es===void 0&&(Es=cu("canvas")),Es.width=e.width,Es.height=e.height;const i=Es.getContext("2d");e instanceof ImageData?i.putImageData(e,0,0):i.drawImage(e,0,0,e.width,e.height),n=Es}return n.width>2048||n.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",e),n.toDataURL("image/jpeg",.6)):n.toDataURL("image/png")}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const n=cu("canvas");n.width=e.width,n.height=e.height;const i=n.getContext("2d");i.drawImage(e,0,0,e.width,e.height);const r=i.getImageData(0,0,e.width,e.height),s=r.data;for(let o=0;o<s.length;o++)s[o]=Ii(s[o]/255)*255;return i.putImageData(r,0,0),n}else if(e.data){const n=e.data.slice(0);for(let i=0;i<n.length;i++)n instanceof Uint8Array||n instanceof Uint8ClampedArray?n[i]=Math.floor(Ii(n[i]/255)*255):n[i]=Ii(n[i]);return{data:n,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let MU=0;class fw{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:MU++}),this.uuid=nl(),this.data=e,this.dataReady=!0,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const n=e===void 0||typeof e=="string";if(!n&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const i={uuid:this.uuid,url:""},r=this.data;if(r!==null){let s;if(Array.isArray(r)){s=[];for(let o=0,a=r.length;o<a;o++)r[o].isDataTexture?s.push(zd(r[o].image)):s.push(zd(r[o]))}else s=zd(r);i.url=s}return n||(e.images[this.uuid]=i),i}}function zd(t){return typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap?EU.getDataURL(t):t.data?{data:Array.from(t.data),width:t.width,height:t.height,type:t.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let bU=0;class nn extends Do{constructor(e=nn.DEFAULT_IMAGE,n=nn.DEFAULT_MAPPING,i=is,r=is,s=qn,o=pr,a=Zn,l=Hi,c=nn.DEFAULT_ANISOTROPY,u=ur){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:bU++}),this.uuid=nl(),this.name="",this.source=new fw(e),this.mipmaps=[],this.mapping=n,this.channel=0,this.wrapS=i,this.wrapT=r,this.magFilter=s,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new st(0,0),this.repeat=new st(1,1),this.center=new st(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Xe,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}toJSON(e){const n=e===void 0||typeof e=="string";if(!n&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const i={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),n||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==J1)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Nh:e.x=e.x-Math.floor(e.x);break;case is:e.x=e.x<0?0:1;break;case Ih:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Nh:e.y=e.y-Math.floor(e.y);break;case is:e.y=e.y<0?0:1;break;case Ih:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}nn.DEFAULT_IMAGE=null;nn.DEFAULT_MAPPING=J1;nn.DEFAULT_ANISOTROPY=1;class Ct{constructor(e=0,n=0,i=0,r=1){Ct.prototype.isVector4=!0,this.x=e,this.y=n,this.z=i,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,n,i,r){return this.x=e,this.y=n,this.z=i,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,n){switch(e){case 0:this.x=n;break;case 1:this.y=n;break;case 2:this.z=n;break;case 3:this.w=n;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,n){return this.x=e.x+n.x,this.y=e.y+n.y,this.z=e.z+n.z,this.w=e.w+n.w,this}addScaledVector(e,n){return this.x+=e.x*n,this.y+=e.y*n,this.z+=e.z*n,this.w+=e.w*n,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,n){return this.x=e.x-n.x,this.y=e.y-n.y,this.z=e.z-n.z,this.w=e.w-n.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const n=this.x,i=this.y,r=this.z,s=this.w,o=e.elements;return this.x=o[0]*n+o[4]*i+o[8]*r+o[12]*s,this.y=o[1]*n+o[5]*i+o[9]*r+o[13]*s,this.z=o[2]*n+o[6]*i+o[10]*r+o[14]*s,this.w=o[3]*n+o[7]*i+o[11]*r+o[15]*s,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);const n=Math.sqrt(1-e.w*e.w);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/n,this.y=e.y/n,this.z=e.z/n),this}setAxisAngleFromRotationMatrix(e){let n,i,r,s;const l=e.elements,c=l[0],u=l[4],d=l[8],f=l[1],p=l[5],g=l[9],y=l[2],m=l[6],h=l[10];if(Math.abs(u-f)<.01&&Math.abs(d-y)<.01&&Math.abs(g-m)<.01){if(Math.abs(u+f)<.1&&Math.abs(d+y)<.1&&Math.abs(g+m)<.1&&Math.abs(c+p+h-3)<.1)return this.set(1,0,0,0),this;n=Math.PI;const v=(c+1)/2,_=(p+1)/2,D=(h+1)/2,M=(u+f)/4,b=(d+y)/4,R=(g+m)/4;return v>_&&v>D?v<.01?(i=0,r=.707106781,s=.707106781):(i=Math.sqrt(v),r=M/i,s=b/i):_>D?_<.01?(i=.707106781,r=0,s=.707106781):(r=Math.sqrt(_),i=M/r,s=R/r):D<.01?(i=.707106781,r=.707106781,s=0):(s=Math.sqrt(D),i=b/s,r=R/s),this.set(i,r,s,n),this}let x=Math.sqrt((m-g)*(m-g)+(d-y)*(d-y)+(f-u)*(f-u));return Math.abs(x)<.001&&(x=1),this.x=(m-g)/x,this.y=(d-y)/x,this.z=(f-u)/x,this.w=Math.acos((c+p+h-1)/2),this}setFromMatrixPosition(e){const n=e.elements;return this.x=n[12],this.y=n[13],this.z=n[14],this.w=n[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,n){return this.x=Math.max(e.x,Math.min(n.x,this.x)),this.y=Math.max(e.y,Math.min(n.y,this.y)),this.z=Math.max(e.z,Math.min(n.z,this.z)),this.w=Math.max(e.w,Math.min(n.w,this.w)),this}clampScalar(e,n){return this.x=Math.max(e,Math.min(n,this.x)),this.y=Math.max(e,Math.min(n,this.y)),this.z=Math.max(e,Math.min(n,this.z)),this.w=Math.max(e,Math.min(n,this.w)),this}clampLength(e,n){const i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(e,Math.min(n,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,n){return this.x+=(e.x-this.x)*n,this.y+=(e.y-this.y)*n,this.z+=(e.z-this.z)*n,this.w+=(e.w-this.w)*n,this}lerpVectors(e,n,i){return this.x=e.x+(n.x-e.x)*i,this.y=e.y+(n.y-e.y)*i,this.z=e.z+(n.z-e.z)*i,this.w=e.w+(n.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,n=0){return this.x=e[n],this.y=e[n+1],this.z=e[n+2],this.w=e[n+3],this}toArray(e=[],n=0){return e[n]=this.x,e[n+1]=this.y,e[n+2]=this.z,e[n+3]=this.w,e}fromBufferAttribute(e,n){return this.x=e.getX(n),this.y=e.getY(n),this.z=e.getZ(n),this.w=e.getW(n),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class TU extends Do{constructor(e=1,n=1,i={}){super(),this.isRenderTarget=!0,this.width=e,this.height=n,this.depth=1,this.scissor=new Ct(0,0,e,n),this.scissorTest=!1,this.viewport=new Ct(0,0,e,n);const r={width:e,height:n,depth:1};i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:qn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},i);const s=new nn(r,i.mapping,i.wrapS,i.wrapT,i.magFilter,i.minFilter,i.format,i.type,i.anisotropy,i.colorSpace);s.flipY=!1,s.generateMipmaps=i.generateMipmaps,s.internalFormat=i.internalFormat,this.textures=[];const o=i.count;for(let a=0;a<o;a++)this.textures[a]=s.clone(),this.textures[a].isRenderTargetTexture=!0;this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.depthTexture=i.depthTexture,this.samples=i.samples}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}setSize(e,n,i=1){if(this.width!==e||this.height!==n||this.depth!==i){this.width=e,this.height=n,this.depth=i;for(let r=0,s=this.textures.length;r<s;r++)this.textures[r].image.width=e,this.textures[r].image.height=n,this.textures[r].image.depth=i;this.dispose()}this.viewport.set(0,0,e,n),this.scissor.set(0,0,e,n)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let i=0,r=e.textures.length;i<r;i++)this.textures[i]=e.textures[i].clone(),this.textures[i].isRenderTargetTexture=!0;const n=Object.assign({},e.texture.image);return this.texture.source=new fw(n),this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class ms extends TU{constructor(e=1,n=1,i={}){super(e,n,i),this.isWebGLRenderTarget=!0}}class hw extends nn{constructor(e=null,n=1,i=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:n,height:i,depth:r},this.magFilter=ti,this.minFilter=ti,this.wrapR=is,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class AU extends nn{constructor(e=null,n=1,i=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:n,height:i,depth:r},this.magFilter=ti,this.minFilter=ti,this.wrapR=is,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class il{constructor(e=0,n=0,i=0,r=1){this.isQuaternion=!0,this._x=e,this._y=n,this._z=i,this._w=r}static slerpFlat(e,n,i,r,s,o,a){let l=i[r+0],c=i[r+1],u=i[r+2],d=i[r+3];const f=s[o+0],p=s[o+1],g=s[o+2],y=s[o+3];if(a===0){e[n+0]=l,e[n+1]=c,e[n+2]=u,e[n+3]=d;return}if(a===1){e[n+0]=f,e[n+1]=p,e[n+2]=g,e[n+3]=y;return}if(d!==y||l!==f||c!==p||u!==g){let m=1-a;const h=l*f+c*p+u*g+d*y,x=h>=0?1:-1,v=1-h*h;if(v>Number.EPSILON){const D=Math.sqrt(v),M=Math.atan2(D,h*x);m=Math.sin(m*M)/D,a=Math.sin(a*M)/D}const _=a*x;if(l=l*m+f*_,c=c*m+p*_,u=u*m+g*_,d=d*m+y*_,m===1-a){const D=1/Math.sqrt(l*l+c*c+u*u+d*d);l*=D,c*=D,u*=D,d*=D}}e[n]=l,e[n+1]=c,e[n+2]=u,e[n+3]=d}static multiplyQuaternionsFlat(e,n,i,r,s,o){const a=i[r],l=i[r+1],c=i[r+2],u=i[r+3],d=s[o],f=s[o+1],p=s[o+2],g=s[o+3];return e[n]=a*g+u*d+l*p-c*f,e[n+1]=l*g+u*f+c*d-a*p,e[n+2]=c*g+u*p+a*f-l*d,e[n+3]=u*g-a*d-l*f-c*p,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,n,i,r){return this._x=e,this._y=n,this._z=i,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,n=!0){const i=e._x,r=e._y,s=e._z,o=e._order,a=Math.cos,l=Math.sin,c=a(i/2),u=a(r/2),d=a(s/2),f=l(i/2),p=l(r/2),g=l(s/2);switch(o){case"XYZ":this._x=f*u*d+c*p*g,this._y=c*p*d-f*u*g,this._z=c*u*g+f*p*d,this._w=c*u*d-f*p*g;break;case"YXZ":this._x=f*u*d+c*p*g,this._y=c*p*d-f*u*g,this._z=c*u*g-f*p*d,this._w=c*u*d+f*p*g;break;case"ZXY":this._x=f*u*d-c*p*g,this._y=c*p*d+f*u*g,this._z=c*u*g+f*p*d,this._w=c*u*d-f*p*g;break;case"ZYX":this._x=f*u*d-c*p*g,this._y=c*p*d+f*u*g,this._z=c*u*g-f*p*d,this._w=c*u*d+f*p*g;break;case"YZX":this._x=f*u*d+c*p*g,this._y=c*p*d+f*u*g,this._z=c*u*g-f*p*d,this._w=c*u*d-f*p*g;break;case"XZY":this._x=f*u*d-c*p*g,this._y=c*p*d-f*u*g,this._z=c*u*g+f*p*d,this._w=c*u*d+f*p*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return n===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,n){const i=n/2,r=Math.sin(i);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){const n=e.elements,i=n[0],r=n[4],s=n[8],o=n[1],a=n[5],l=n[9],c=n[2],u=n[6],d=n[10],f=i+a+d;if(f>0){const p=.5/Math.sqrt(f+1);this._w=.25/p,this._x=(u-l)*p,this._y=(s-c)*p,this._z=(o-r)*p}else if(i>a&&i>d){const p=2*Math.sqrt(1+i-a-d);this._w=(u-l)/p,this._x=.25*p,this._y=(r+o)/p,this._z=(s+c)/p}else if(a>d){const p=2*Math.sqrt(1+a-i-d);this._w=(s-c)/p,this._x=(r+o)/p,this._y=.25*p,this._z=(l+u)/p}else{const p=2*Math.sqrt(1+d-i-a);this._w=(o-r)/p,this._x=(s+c)/p,this._y=(l+u)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(e,n){let i=e.dot(n)+1;return i<Number.EPSILON?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*n.z-e.z*n.y,this._y=e.z*n.x-e.x*n.z,this._z=e.x*n.y-e.y*n.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(cn(this.dot(e),-1,1)))}rotateTowards(e,n){const i=this.angleTo(e);if(i===0)return this;const r=Math.min(1,n/i);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,n){const i=e._x,r=e._y,s=e._z,o=e._w,a=n._x,l=n._y,c=n._z,u=n._w;return this._x=i*u+o*a+r*c-s*l,this._y=r*u+o*l+s*a-i*c,this._z=s*u+o*c+i*l-r*a,this._w=o*u-i*a-r*l-s*c,this._onChangeCallback(),this}slerp(e,n){if(n===0)return this;if(n===1)return this.copy(e);const i=this._x,r=this._y,s=this._z,o=this._w;let a=o*e._w+i*e._x+r*e._y+s*e._z;if(a<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,a=-a):this.copy(e),a>=1)return this._w=o,this._x=i,this._y=r,this._z=s,this;const l=1-a*a;if(l<=Number.EPSILON){const p=1-n;return this._w=p*o+n*this._w,this._x=p*i+n*this._x,this._y=p*r+n*this._y,this._z=p*s+n*this._z,this.normalize(),this}const c=Math.sqrt(l),u=Math.atan2(c,a),d=Math.sin((1-n)*u)/c,f=Math.sin(n*u)/c;return this._w=o*d+this._w*f,this._x=i*d+this._x*f,this._y=r*d+this._y*f,this._z=s*d+this._z*f,this._onChangeCallback(),this}slerpQuaternions(e,n,i){return this.copy(e).slerp(n,i)}random(){const e=2*Math.PI*Math.random(),n=2*Math.PI*Math.random(),i=Math.random(),r=Math.sqrt(1-i),s=Math.sqrt(i);return this.set(r*Math.sin(e),r*Math.cos(e),s*Math.sin(n),s*Math.cos(n))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,n=0){return this._x=e[n],this._y=e[n+1],this._z=e[n+2],this._w=e[n+3],this._onChangeCallback(),this}toArray(e=[],n=0){return e[n]=this._x,e[n+1]=this._y,e[n+2]=this._z,e[n+3]=this._w,e}fromBufferAttribute(e,n){return this._x=e.getX(n),this._y=e.getY(n),this._z=e.getZ(n),this._w=e.getW(n),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class Z{constructor(e=0,n=0,i=0){Z.prototype.isVector3=!0,this.x=e,this.y=n,this.z=i}set(e,n,i){return i===void 0&&(i=this.z),this.x=e,this.y=n,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,n){switch(e){case 0:this.x=n;break;case 1:this.y=n;break;case 2:this.z=n;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,n){return this.x=e.x+n.x,this.y=e.y+n.y,this.z=e.z+n.z,this}addScaledVector(e,n){return this.x+=e.x*n,this.y+=e.y*n,this.z+=e.z*n,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,n){return this.x=e.x-n.x,this.y=e.y-n.y,this.z=e.z-n.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,n){return this.x=e.x*n.x,this.y=e.y*n.y,this.z=e.z*n.z,this}applyEuler(e){return this.applyQuaternion(G0.setFromEuler(e))}applyAxisAngle(e,n){return this.applyQuaternion(G0.setFromAxisAngle(e,n))}applyMatrix3(e){const n=this.x,i=this.y,r=this.z,s=e.elements;return this.x=s[0]*n+s[3]*i+s[6]*r,this.y=s[1]*n+s[4]*i+s[7]*r,this.z=s[2]*n+s[5]*i+s[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const n=this.x,i=this.y,r=this.z,s=e.elements,o=1/(s[3]*n+s[7]*i+s[11]*r+s[15]);return this.x=(s[0]*n+s[4]*i+s[8]*r+s[12])*o,this.y=(s[1]*n+s[5]*i+s[9]*r+s[13])*o,this.z=(s[2]*n+s[6]*i+s[10]*r+s[14])*o,this}applyQuaternion(e){const n=this.x,i=this.y,r=this.z,s=e.x,o=e.y,a=e.z,l=e.w,c=2*(o*r-a*i),u=2*(a*n-s*r),d=2*(s*i-o*n);return this.x=n+l*c+o*d-a*u,this.y=i+l*u+a*c-s*d,this.z=r+l*d+s*u-o*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const n=this.x,i=this.y,r=this.z,s=e.elements;return this.x=s[0]*n+s[4]*i+s[8]*r,this.y=s[1]*n+s[5]*i+s[9]*r,this.z=s[2]*n+s[6]*i+s[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,n){return this.x=Math.max(e.x,Math.min(n.x,this.x)),this.y=Math.max(e.y,Math.min(n.y,this.y)),this.z=Math.max(e.z,Math.min(n.z,this.z)),this}clampScalar(e,n){return this.x=Math.max(e,Math.min(n,this.x)),this.y=Math.max(e,Math.min(n,this.y)),this.z=Math.max(e,Math.min(n,this.z)),this}clampLength(e,n){const i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(e,Math.min(n,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,n){return this.x+=(e.x-this.x)*n,this.y+=(e.y-this.y)*n,this.z+=(e.z-this.z)*n,this}lerpVectors(e,n,i){return this.x=e.x+(n.x-e.x)*i,this.y=e.y+(n.y-e.y)*i,this.z=e.z+(n.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,n){const i=e.x,r=e.y,s=e.z,o=n.x,a=n.y,l=n.z;return this.x=r*l-s*a,this.y=s*o-i*l,this.z=i*a-r*o,this}projectOnVector(e){const n=e.lengthSq();if(n===0)return this.set(0,0,0);const i=e.dot(this)/n;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return Bd.copy(this).projectOnVector(e),this.sub(Bd)}reflect(e){return this.sub(Bd.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const n=Math.sqrt(this.lengthSq()*e.lengthSq());if(n===0)return Math.PI/2;const i=this.dot(e)/n;return Math.acos(cn(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const n=this.x-e.x,i=this.y-e.y,r=this.z-e.z;return n*n+i*i+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,n,i){const r=Math.sin(n)*e;return this.x=r*Math.sin(i),this.y=Math.cos(n)*e,this.z=r*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,n,i){return this.x=e*Math.sin(n),this.y=i,this.z=e*Math.cos(n),this}setFromMatrixPosition(e){const n=e.elements;return this.x=n[12],this.y=n[13],this.z=n[14],this}setFromMatrixScale(e){const n=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=n,this.y=i,this.z=r,this}setFromMatrixColumn(e,n){return this.fromArray(e.elements,n*4)}setFromMatrix3Column(e,n){return this.fromArray(e.elements,n*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,n=0){return this.x=e[n],this.y=e[n+1],this.z=e[n+2],this}toArray(e=[],n=0){return e[n]=this.x,e[n+1]=this.y,e[n+2]=this.z,e}fromBufferAttribute(e,n){return this.x=e.getX(n),this.y=e.getY(n),this.z=e.getZ(n),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,n=Math.random()*2-1,i=Math.sqrt(1-n*n);return this.x=i*Math.cos(e),this.y=n,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const Bd=new Z,G0=new il;class rl{constructor(e=new Z(1/0,1/0,1/0),n=new Z(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=n}set(e,n){return this.min.copy(e),this.max.copy(n),this}setFromArray(e){this.makeEmpty();for(let n=0,i=e.length;n<i;n+=3)this.expandByPoint(Gn.fromArray(e,n));return this}setFromBufferAttribute(e){this.makeEmpty();for(let n=0,i=e.count;n<i;n++)this.expandByPoint(Gn.fromBufferAttribute(e,n));return this}setFromPoints(e){this.makeEmpty();for(let n=0,i=e.length;n<i;n++)this.expandByPoint(e[n]);return this}setFromCenterAndSize(e,n){const i=Gn.copy(n).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,n=!1){return this.makeEmpty(),this.expandByObject(e,n)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,n=!1){e.updateWorldMatrix(!1,!1);const i=e.geometry;if(i!==void 0){const s=i.getAttribute("position");if(n===!0&&s!==void 0&&e.isInstancedMesh!==!0)for(let o=0,a=s.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,Gn):Gn.fromBufferAttribute(s,o),Gn.applyMatrix4(e.matrixWorld),this.expandByPoint(Gn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Ll.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),Ll.copy(i.boundingBox)),Ll.applyMatrix4(e.matrixWorld),this.union(Ll)}const r=e.children;for(let s=0,o=r.length;s<o;s++)this.expandByObject(r[s],n);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,n){return n.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Gn),Gn.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let n,i;return e.normal.x>0?(n=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(n=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(n+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(n+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(n+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(n+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),n<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter($o),Ul.subVectors(this.max,$o),Ms.subVectors(e.a,$o),bs.subVectors(e.b,$o),Ts.subVectors(e.c,$o),qi.subVectors(bs,Ms),Zi.subVectors(Ts,bs),Or.subVectors(Ms,Ts);let n=[0,-qi.z,qi.y,0,-Zi.z,Zi.y,0,-Or.z,Or.y,qi.z,0,-qi.x,Zi.z,0,-Zi.x,Or.z,0,-Or.x,-qi.y,qi.x,0,-Zi.y,Zi.x,0,-Or.y,Or.x,0];return!Vd(n,Ms,bs,Ts,Ul)||(n=[1,0,0,0,1,0,0,0,1],!Vd(n,Ms,bs,Ts,Ul))?!1:(kl.crossVectors(qi,Zi),n=[kl.x,kl.y,kl.z],Vd(n,Ms,bs,Ts,Ul))}clampPoint(e,n){return n.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Gn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Gn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(gi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),gi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),gi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),gi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),gi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),gi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),gi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),gi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(gi),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}}const gi=[new Z,new Z,new Z,new Z,new Z,new Z,new Z,new Z],Gn=new Z,Ll=new rl,Ms=new Z,bs=new Z,Ts=new Z,qi=new Z,Zi=new Z,Or=new Z,$o=new Z,Ul=new Z,kl=new Z,zr=new Z;function Vd(t,e,n,i,r){for(let s=0,o=t.length-3;s<=o;s+=3){zr.fromArray(t,s);const a=r.x*Math.abs(zr.x)+r.y*Math.abs(zr.y)+r.z*Math.abs(zr.z),l=e.dot(zr),c=n.dot(zr),u=i.dot(zr);if(Math.max(-Math.max(l,c,u),Math.min(l,c,u))>a)return!1}return!0}const CU=new rl,Yo=new Z,Hd=new Z;class ju{constructor(e=new Z,n=-1){this.isSphere=!0,this.center=e,this.radius=n}set(e,n){return this.center.copy(e),this.radius=n,this}setFromPoints(e,n){const i=this.center;n!==void 0?i.copy(n):CU.setFromPoints(e).getCenter(i);let r=0;for(let s=0,o=e.length;s<o;s++)r=Math.max(r,i.distanceToSquared(e[s]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){const n=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=n*n}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,n){const i=this.center.distanceToSquared(e);return n.copy(e),i>this.radius*this.radius&&(n.sub(this.center).normalize(),n.multiplyScalar(this.radius).add(this.center)),n}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Yo.subVectors(e,this.center);const n=Yo.lengthSq();if(n>this.radius*this.radius){const i=Math.sqrt(n),r=(i-this.radius)*.5;this.center.addScaledVector(Yo,r/i),this.radius+=r}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Hd.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Yo.copy(e.center).add(Hd)),this.expandByPoint(Yo.copy(e.center).sub(Hd))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}}const vi=new Z,Gd=new Z,Nl=new Z,Qi=new Z,Wd=new Z,Il=new Z,jd=new Z;class Ym{constructor(e=new Z,n=new Z(0,0,-1)){this.origin=e,this.direction=n}set(e,n){return this.origin.copy(e),this.direction.copy(n),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,n){return n.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,vi)),this}closestPointToPoint(e,n){n.subVectors(e,this.origin);const i=n.dot(this.direction);return i<0?n.copy(this.origin):n.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const n=vi.subVectors(e,this.origin).dot(this.direction);return n<0?this.origin.distanceToSquared(e):(vi.copy(this.origin).addScaledVector(this.direction,n),vi.distanceToSquared(e))}distanceSqToSegment(e,n,i,r){Gd.copy(e).add(n).multiplyScalar(.5),Nl.copy(n).sub(e).normalize(),Qi.copy(this.origin).sub(Gd);const s=e.distanceTo(n)*.5,o=-this.direction.dot(Nl),a=Qi.dot(this.direction),l=-Qi.dot(Nl),c=Qi.lengthSq(),u=Math.abs(1-o*o);let d,f,p,g;if(u>0)if(d=o*l-a,f=o*a-l,g=s*u,d>=0)if(f>=-g)if(f<=g){const y=1/u;d*=y,f*=y,p=d*(d+o*f+2*a)+f*(o*d+f+2*l)+c}else f=s,d=Math.max(0,-(o*f+a)),p=-d*d+f*(f+2*l)+c;else f=-s,d=Math.max(0,-(o*f+a)),p=-d*d+f*(f+2*l)+c;else f<=-g?(d=Math.max(0,-(-o*s+a)),f=d>0?-s:Math.min(Math.max(-s,-l),s),p=-d*d+f*(f+2*l)+c):f<=g?(d=0,f=Math.min(Math.max(-s,-l),s),p=f*(f+2*l)+c):(d=Math.max(0,-(o*s+a)),f=d>0?s:Math.min(Math.max(-s,-l),s),p=-d*d+f*(f+2*l)+c);else f=o>0?-s:s,d=Math.max(0,-(o*f+a)),p=-d*d+f*(f+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,d),r&&r.copy(Gd).addScaledVector(Nl,f),p}intersectSphere(e,n){vi.subVectors(e.center,this.origin);const i=vi.dot(this.direction),r=vi.dot(vi)-i*i,s=e.radius*e.radius;if(r>s)return null;const o=Math.sqrt(s-r),a=i-o,l=i+o;return l<0?null:a<0?this.at(l,n):this.at(a,n)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const n=e.normal.dot(this.direction);if(n===0)return e.distanceToPoint(this.origin)===0?0:null;const i=-(this.origin.dot(e.normal)+e.constant)/n;return i>=0?i:null}intersectPlane(e,n){const i=this.distanceToPlane(e);return i===null?null:this.at(i,n)}intersectsPlane(e){const n=e.distanceToPoint(this.origin);return n===0||e.normal.dot(this.direction)*n<0}intersectBox(e,n){let i,r,s,o,a,l;const c=1/this.direction.x,u=1/this.direction.y,d=1/this.direction.z,f=this.origin;return c>=0?(i=(e.min.x-f.x)*c,r=(e.max.x-f.x)*c):(i=(e.max.x-f.x)*c,r=(e.min.x-f.x)*c),u>=0?(s=(e.min.y-f.y)*u,o=(e.max.y-f.y)*u):(s=(e.max.y-f.y)*u,o=(e.min.y-f.y)*u),i>o||s>r||((s>i||isNaN(i))&&(i=s),(o<r||isNaN(r))&&(r=o),d>=0?(a=(e.min.z-f.z)*d,l=(e.max.z-f.z)*d):(a=(e.max.z-f.z)*d,l=(e.min.z-f.z)*d),i>l||a>r)||((a>i||i!==i)&&(i=a),(l<r||r!==r)&&(r=l),r<0)?null:this.at(i>=0?i:r,n)}intersectsBox(e){return this.intersectBox(e,vi)!==null}intersectTriangle(e,n,i,r,s){Wd.subVectors(n,e),Il.subVectors(i,e),jd.crossVectors(Wd,Il);let o=this.direction.dot(jd),a;if(o>0){if(r)return null;a=1}else if(o<0)a=-1,o=-o;else return null;Qi.subVectors(this.origin,e);const l=a*this.direction.dot(Il.crossVectors(Qi,Il));if(l<0)return null;const c=a*this.direction.dot(Wd.cross(Qi));if(c<0||l+c>o)return null;const u=-a*Qi.dot(jd);return u<0?null:this.at(u/o,s)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class Mt{constructor(e,n,i,r,s,o,a,l,c,u,d,f,p,g,y,m){Mt.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,n,i,r,s,o,a,l,c,u,d,f,p,g,y,m)}set(e,n,i,r,s,o,a,l,c,u,d,f,p,g,y,m){const h=this.elements;return h[0]=e,h[4]=n,h[8]=i,h[12]=r,h[1]=s,h[5]=o,h[9]=a,h[13]=l,h[2]=c,h[6]=u,h[10]=d,h[14]=f,h[3]=p,h[7]=g,h[11]=y,h[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Mt().fromArray(this.elements)}copy(e){const n=this.elements,i=e.elements;return n[0]=i[0],n[1]=i[1],n[2]=i[2],n[3]=i[3],n[4]=i[4],n[5]=i[5],n[6]=i[6],n[7]=i[7],n[8]=i[8],n[9]=i[9],n[10]=i[10],n[11]=i[11],n[12]=i[12],n[13]=i[13],n[14]=i[14],n[15]=i[15],this}copyPosition(e){const n=this.elements,i=e.elements;return n[12]=i[12],n[13]=i[13],n[14]=i[14],this}setFromMatrix3(e){const n=e.elements;return this.set(n[0],n[3],n[6],0,n[1],n[4],n[7],0,n[2],n[5],n[8],0,0,0,0,1),this}extractBasis(e,n,i){return e.setFromMatrixColumn(this,0),n.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(e,n,i){return this.set(e.x,n.x,i.x,0,e.y,n.y,i.y,0,e.z,n.z,i.z,0,0,0,0,1),this}extractRotation(e){const n=this.elements,i=e.elements,r=1/As.setFromMatrixColumn(e,0).length(),s=1/As.setFromMatrixColumn(e,1).length(),o=1/As.setFromMatrixColumn(e,2).length();return n[0]=i[0]*r,n[1]=i[1]*r,n[2]=i[2]*r,n[3]=0,n[4]=i[4]*s,n[5]=i[5]*s,n[6]=i[6]*s,n[7]=0,n[8]=i[8]*o,n[9]=i[9]*o,n[10]=i[10]*o,n[11]=0,n[12]=0,n[13]=0,n[14]=0,n[15]=1,this}makeRotationFromEuler(e){const n=this.elements,i=e.x,r=e.y,s=e.z,o=Math.cos(i),a=Math.sin(i),l=Math.cos(r),c=Math.sin(r),u=Math.cos(s),d=Math.sin(s);if(e.order==="XYZ"){const f=o*u,p=o*d,g=a*u,y=a*d;n[0]=l*u,n[4]=-l*d,n[8]=c,n[1]=p+g*c,n[5]=f-y*c,n[9]=-a*l,n[2]=y-f*c,n[6]=g+p*c,n[10]=o*l}else if(e.order==="YXZ"){const f=l*u,p=l*d,g=c*u,y=c*d;n[0]=f+y*a,n[4]=g*a-p,n[8]=o*c,n[1]=o*d,n[5]=o*u,n[9]=-a,n[2]=p*a-g,n[6]=y+f*a,n[10]=o*l}else if(e.order==="ZXY"){const f=l*u,p=l*d,g=c*u,y=c*d;n[0]=f-y*a,n[4]=-o*d,n[8]=g+p*a,n[1]=p+g*a,n[5]=o*u,n[9]=y-f*a,n[2]=-o*c,n[6]=a,n[10]=o*l}else if(e.order==="ZYX"){const f=o*u,p=o*d,g=a*u,y=a*d;n[0]=l*u,n[4]=g*c-p,n[8]=f*c+y,n[1]=l*d,n[5]=y*c+f,n[9]=p*c-g,n[2]=-c,n[6]=a*l,n[10]=o*l}else if(e.order==="YZX"){const f=o*l,p=o*c,g=a*l,y=a*c;n[0]=l*u,n[4]=y-f*d,n[8]=g*d+p,n[1]=d,n[5]=o*u,n[9]=-a*u,n[2]=-c*u,n[6]=p*d+g,n[10]=f-y*d}else if(e.order==="XZY"){const f=o*l,p=o*c,g=a*l,y=a*c;n[0]=l*u,n[4]=-d,n[8]=c*u,n[1]=f*d+y,n[5]=o*u,n[9]=p*d-g,n[2]=g*d-p,n[6]=a*u,n[10]=y*d+f}return n[3]=0,n[7]=0,n[11]=0,n[12]=0,n[13]=0,n[14]=0,n[15]=1,this}makeRotationFromQuaternion(e){return this.compose(RU,e,PU)}lookAt(e,n,i){const r=this.elements;return xn.subVectors(e,n),xn.lengthSq()===0&&(xn.z=1),xn.normalize(),Ji.crossVectors(i,xn),Ji.lengthSq()===0&&(Math.abs(i.z)===1?xn.x+=1e-4:xn.z+=1e-4,xn.normalize(),Ji.crossVectors(i,xn)),Ji.normalize(),Fl.crossVectors(xn,Ji),r[0]=Ji.x,r[4]=Fl.x,r[8]=xn.x,r[1]=Ji.y,r[5]=Fl.y,r[9]=xn.y,r[2]=Ji.z,r[6]=Fl.z,r[10]=xn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,n){const i=e.elements,r=n.elements,s=this.elements,o=i[0],a=i[4],l=i[8],c=i[12],u=i[1],d=i[5],f=i[9],p=i[13],g=i[2],y=i[6],m=i[10],h=i[14],x=i[3],v=i[7],_=i[11],D=i[15],M=r[0],b=r[4],R=r[8],S=r[12],w=r[1],A=r[5],I=r[9],N=r[13],z=r[2],G=r[6],O=r[10],k=r[14],U=r[3],j=r[7],Y=r[11],$=r[15];return s[0]=o*M+a*w+l*z+c*U,s[4]=o*b+a*A+l*G+c*j,s[8]=o*R+a*I+l*O+c*Y,s[12]=o*S+a*N+l*k+c*$,s[1]=u*M+d*w+f*z+p*U,s[5]=u*b+d*A+f*G+p*j,s[9]=u*R+d*I+f*O+p*Y,s[13]=u*S+d*N+f*k+p*$,s[2]=g*M+y*w+m*z+h*U,s[6]=g*b+y*A+m*G+h*j,s[10]=g*R+y*I+m*O+h*Y,s[14]=g*S+y*N+m*k+h*$,s[3]=x*M+v*w+_*z+D*U,s[7]=x*b+v*A+_*G+D*j,s[11]=x*R+v*I+_*O+D*Y,s[15]=x*S+v*N+_*k+D*$,this}multiplyScalar(e){const n=this.elements;return n[0]*=e,n[4]*=e,n[8]*=e,n[12]*=e,n[1]*=e,n[5]*=e,n[9]*=e,n[13]*=e,n[2]*=e,n[6]*=e,n[10]*=e,n[14]*=e,n[3]*=e,n[7]*=e,n[11]*=e,n[15]*=e,this}determinant(){const e=this.elements,n=e[0],i=e[4],r=e[8],s=e[12],o=e[1],a=e[5],l=e[9],c=e[13],u=e[2],d=e[6],f=e[10],p=e[14],g=e[3],y=e[7],m=e[11],h=e[15];return g*(+s*l*d-r*c*d-s*a*f+i*c*f+r*a*p-i*l*p)+y*(+n*l*p-n*c*f+s*o*f-r*o*p+r*c*u-s*l*u)+m*(+n*c*d-n*a*p-s*o*d+i*o*p+s*a*u-i*c*u)+h*(-r*a*u-n*l*d+n*a*f+r*o*d-i*o*f+i*l*u)}transpose(){const e=this.elements;let n;return n=e[1],e[1]=e[4],e[4]=n,n=e[2],e[2]=e[8],e[8]=n,n=e[6],e[6]=e[9],e[9]=n,n=e[3],e[3]=e[12],e[12]=n,n=e[7],e[7]=e[13],e[13]=n,n=e[11],e[11]=e[14],e[14]=n,this}setPosition(e,n,i){const r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=n,r[14]=i),this}invert(){const e=this.elements,n=e[0],i=e[1],r=e[2],s=e[3],o=e[4],a=e[5],l=e[6],c=e[7],u=e[8],d=e[9],f=e[10],p=e[11],g=e[12],y=e[13],m=e[14],h=e[15],x=d*m*c-y*f*c+y*l*p-a*m*p-d*l*h+a*f*h,v=g*f*c-u*m*c-g*l*p+o*m*p+u*l*h-o*f*h,_=u*y*c-g*d*c+g*a*p-o*y*p-u*a*h+o*d*h,D=g*d*l-u*y*l-g*a*f+o*y*f+u*a*m-o*d*m,M=n*x+i*v+r*_+s*D;if(M===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const b=1/M;return e[0]=x*b,e[1]=(y*f*s-d*m*s-y*r*p+i*m*p+d*r*h-i*f*h)*b,e[2]=(a*m*s-y*l*s+y*r*c-i*m*c-a*r*h+i*l*h)*b,e[3]=(d*l*s-a*f*s-d*r*c+i*f*c+a*r*p-i*l*p)*b,e[4]=v*b,e[5]=(u*m*s-g*f*s+g*r*p-n*m*p-u*r*h+n*f*h)*b,e[6]=(g*l*s-o*m*s-g*r*c+n*m*c+o*r*h-n*l*h)*b,e[7]=(o*f*s-u*l*s+u*r*c-n*f*c-o*r*p+n*l*p)*b,e[8]=_*b,e[9]=(g*d*s-u*y*s-g*i*p+n*y*p+u*i*h-n*d*h)*b,e[10]=(o*y*s-g*a*s+g*i*c-n*y*c-o*i*h+n*a*h)*b,e[11]=(u*a*s-o*d*s-u*i*c+n*d*c+o*i*p-n*a*p)*b,e[12]=D*b,e[13]=(u*y*r-g*d*r+g*i*f-n*y*f-u*i*m+n*d*m)*b,e[14]=(g*a*r-o*y*r-g*i*l+n*y*l+o*i*m-n*a*m)*b,e[15]=(o*d*r-u*a*r+u*i*l-n*d*l-o*i*f+n*a*f)*b,this}scale(e){const n=this.elements,i=e.x,r=e.y,s=e.z;return n[0]*=i,n[4]*=r,n[8]*=s,n[1]*=i,n[5]*=r,n[9]*=s,n[2]*=i,n[6]*=r,n[10]*=s,n[3]*=i,n[7]*=r,n[11]*=s,this}getMaxScaleOnAxis(){const e=this.elements,n=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(n,i,r))}makeTranslation(e,n,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,n,0,0,1,i,0,0,0,1),this}makeRotationX(e){const n=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,n,-i,0,0,i,n,0,0,0,0,1),this}makeRotationY(e){const n=Math.cos(e),i=Math.sin(e);return this.set(n,0,i,0,0,1,0,0,-i,0,n,0,0,0,0,1),this}makeRotationZ(e){const n=Math.cos(e),i=Math.sin(e);return this.set(n,-i,0,0,i,n,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,n){const i=Math.cos(n),r=Math.sin(n),s=1-i,o=e.x,a=e.y,l=e.z,c=s*o,u=s*a;return this.set(c*o+i,c*a-r*l,c*l+r*a,0,c*a+r*l,u*a+i,u*l-r*o,0,c*l-r*a,u*l+r*o,s*l*l+i,0,0,0,0,1),this}makeScale(e,n,i){return this.set(e,0,0,0,0,n,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,n,i,r,s,o){return this.set(1,i,s,0,e,1,o,0,n,r,1,0,0,0,0,1),this}compose(e,n,i){const r=this.elements,s=n._x,o=n._y,a=n._z,l=n._w,c=s+s,u=o+o,d=a+a,f=s*c,p=s*u,g=s*d,y=o*u,m=o*d,h=a*d,x=l*c,v=l*u,_=l*d,D=i.x,M=i.y,b=i.z;return r[0]=(1-(y+h))*D,r[1]=(p+_)*D,r[2]=(g-v)*D,r[3]=0,r[4]=(p-_)*M,r[5]=(1-(f+h))*M,r[6]=(m+x)*M,r[7]=0,r[8]=(g+v)*b,r[9]=(m-x)*b,r[10]=(1-(f+y))*b,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,n,i){const r=this.elements;let s=As.set(r[0],r[1],r[2]).length();const o=As.set(r[4],r[5],r[6]).length(),a=As.set(r[8],r[9],r[10]).length();this.determinant()<0&&(s=-s),e.x=r[12],e.y=r[13],e.z=r[14],Wn.copy(this);const c=1/s,u=1/o,d=1/a;return Wn.elements[0]*=c,Wn.elements[1]*=c,Wn.elements[2]*=c,Wn.elements[4]*=u,Wn.elements[5]*=u,Wn.elements[6]*=u,Wn.elements[8]*=d,Wn.elements[9]*=d,Wn.elements[10]*=d,n.setFromRotationMatrix(Wn),i.x=s,i.y=o,i.z=a,this}makePerspective(e,n,i,r,s,o,a=Li){const l=this.elements,c=2*s/(n-e),u=2*s/(i-r),d=(n+e)/(n-e),f=(i+r)/(i-r);let p,g;if(a===Li)p=-(o+s)/(o-s),g=-2*o*s/(o-s);else if(a===lu)p=-o/(o-s),g=-o*s/(o-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=c,l[4]=0,l[8]=d,l[12]=0,l[1]=0,l[5]=u,l[9]=f,l[13]=0,l[2]=0,l[6]=0,l[10]=p,l[14]=g,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,n,i,r,s,o,a=Li){const l=this.elements,c=1/(n-e),u=1/(i-r),d=1/(o-s),f=(n+e)*c,p=(i+r)*u;let g,y;if(a===Li)g=(o+s)*d,y=-2*d;else if(a===lu)g=s*d,y=-1*d;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=2*c,l[4]=0,l[8]=0,l[12]=-f,l[1]=0,l[5]=2*u,l[9]=0,l[13]=-p,l[2]=0,l[6]=0,l[10]=y,l[14]=-g,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){const n=this.elements,i=e.elements;for(let r=0;r<16;r++)if(n[r]!==i[r])return!1;return!0}fromArray(e,n=0){for(let i=0;i<16;i++)this.elements[i]=e[i+n];return this}toArray(e=[],n=0){const i=this.elements;return e[n]=i[0],e[n+1]=i[1],e[n+2]=i[2],e[n+3]=i[3],e[n+4]=i[4],e[n+5]=i[5],e[n+6]=i[6],e[n+7]=i[7],e[n+8]=i[8],e[n+9]=i[9],e[n+10]=i[10],e[n+11]=i[11],e[n+12]=i[12],e[n+13]=i[13],e[n+14]=i[14],e[n+15]=i[15],e}}const As=new Z,Wn=new Mt,RU=new Z(0,0,0),PU=new Z(1,1,1),Ji=new Z,Fl=new Z,xn=new Z,W0=new Mt,j0=new il;class Gi{constructor(e=0,n=0,i=0,r=Gi.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=n,this._z=i,this._order=r}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,n,i,r=this._order){return this._x=e,this._y=n,this._z=i,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,n=this._order,i=!0){const r=e.elements,s=r[0],o=r[4],a=r[8],l=r[1],c=r[5],u=r[9],d=r[2],f=r[6],p=r[10];switch(n){case"XYZ":this._y=Math.asin(cn(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-u,p),this._z=Math.atan2(-o,s)):(this._x=Math.atan2(f,c),this._z=0);break;case"YXZ":this._x=Math.asin(-cn(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(a,p),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-d,s),this._z=0);break;case"ZXY":this._x=Math.asin(cn(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-d,p),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,s));break;case"ZYX":this._y=Math.asin(-cn(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(f,p),this._z=Math.atan2(l,s)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(cn(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-u,c),this._y=Math.atan2(-d,s)):(this._x=0,this._y=Math.atan2(a,p));break;case"XZY":this._z=Math.asin(-cn(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(f,c),this._y=Math.atan2(a,s)):(this._x=Math.atan2(-u,p),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+n)}return this._order=n,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,n,i){return W0.makeRotationFromQuaternion(e),this.setFromRotationMatrix(W0,n,i)}setFromVector3(e,n=this._order){return this.set(e.x,e.y,e.z,n)}reorder(e){return j0.setFromEuler(this),this.setFromQuaternion(j0,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],n=0){return e[n]=this._x,e[n+1]=this._y,e[n+2]=this._z,e[n+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}Gi.DEFAULT_ORDER="XYZ";class Km{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let DU=0;const X0=new Z,Cs=new il,xi=new Mt,Ol=new Z,Ko=new Z,LU=new Z,UU=new il,$0=new Z(1,0,0),Y0=new Z(0,1,0),K0=new Z(0,0,1),q0={type:"added"},kU={type:"removed"},Rs={type:"childadded",child:null},Xd={type:"childremoved",child:null};class mn extends Do{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:DU++}),this.uuid=nl(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=mn.DEFAULT_UP.clone();const e=new Z,n=new Gi,i=new il,r=new Z(1,1,1);function s(){i.setFromEuler(n,!1)}function o(){n.setFromQuaternion(i,void 0,!1)}n._onChange(s),i._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:n},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:r},modelViewMatrix:{value:new Mt},normalMatrix:{value:new Xe}}),this.matrix=new Mt,this.matrixWorld=new Mt,this.matrixAutoUpdate=mn.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=mn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Km,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,n){this.quaternion.setFromAxisAngle(e,n)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,n){return Cs.setFromAxisAngle(e,n),this.quaternion.multiply(Cs),this}rotateOnWorldAxis(e,n){return Cs.setFromAxisAngle(e,n),this.quaternion.premultiply(Cs),this}rotateX(e){return this.rotateOnAxis($0,e)}rotateY(e){return this.rotateOnAxis(Y0,e)}rotateZ(e){return this.rotateOnAxis(K0,e)}translateOnAxis(e,n){return X0.copy(e).applyQuaternion(this.quaternion),this.position.add(X0.multiplyScalar(n)),this}translateX(e){return this.translateOnAxis($0,e)}translateY(e){return this.translateOnAxis(Y0,e)}translateZ(e){return this.translateOnAxis(K0,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(xi.copy(this.matrixWorld).invert())}lookAt(e,n,i){e.isVector3?Ol.copy(e):Ol.set(e,n,i);const r=this.parent;this.updateWorldMatrix(!0,!1),Ko.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?xi.lookAt(Ko,Ol,this.up):xi.lookAt(Ol,Ko,this.up),this.quaternion.setFromRotationMatrix(xi),r&&(xi.extractRotation(r.matrixWorld),Cs.setFromRotationMatrix(xi),this.quaternion.premultiply(Cs.invert()))}add(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.add(arguments[n]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(q0),Rs.child=e,this.dispatchEvent(Rs),Rs.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}const n=this.children.indexOf(e);return n!==-1&&(e.parent=null,this.children.splice(n,1),e.dispatchEvent(kU),Xd.child=e,this.dispatchEvent(Xd),Xd.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),xi.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),xi.multiply(e.parent.matrixWorld)),e.applyMatrix4(xi),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(q0),Rs.child=e,this.dispatchEvent(Rs),Rs.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,n){if(this[e]===n)return this;for(let i=0,r=this.children.length;i<r;i++){const o=this.children[i].getObjectByProperty(e,n);if(o!==void 0)return o}}getObjectsByProperty(e,n,i=[]){this[e]===n&&i.push(this);const r=this.children;for(let s=0,o=r.length;s<o;s++)r[s].getObjectsByProperty(e,n,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ko,e,LU),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ko,UU,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const n=this.matrixWorld.elements;return e.set(n[8],n[9],n[10]).normalize()}raycast(){}traverse(e){e(this);const n=this.children;for(let i=0,r=n.length;i<r;i++)n[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const n=this.children;for(let i=0,r=n.length;i<r;i++)n[i].traverseVisible(e)}traverseAncestors(e){const n=this.parent;n!==null&&(e(n),n.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const n=this.children;for(let i=0,r=n.length;i<r;i++)n[i].updateMatrixWorld(e)}updateWorldMatrix(e,n){const i=this.parent;if(e===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),n===!0){const r=this.children;for(let s=0,o=r.length;s<o;s++)r[s].updateWorldMatrix(!1,!0)}}toJSON(e){const n=e===void 0||typeof e=="string",i={};n&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});const r={};r.uuid=this.uuid,r.type=this.type,this.name!==""&&(r.name=this.name),this.castShadow===!0&&(r.castShadow=!0),this.receiveShadow===!0&&(r.receiveShadow=!0),this.visible===!1&&(r.visible=!1),this.frustumCulled===!1&&(r.frustumCulled=!1),this.renderOrder!==0&&(r.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(r.matrixAutoUpdate=!1),this.isInstancedMesh&&(r.type="InstancedMesh",r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type="BatchedMesh",r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.visibility=this._visibility,r.active=this._active,r.bounds=this._bounds.map(a=>({boxInitialized:a.boxInitialized,boxMin:a.box.min.toArray(),boxMax:a.box.max.toArray(),sphereInitialized:a.sphereInitialized,sphereRadius:a.sphere.radius,sphereCenter:a.sphere.center.toArray()})),r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.geometryCount=this._geometryCount,r.matricesTexture=this._matricesTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere={center:r.boundingSphere.center.toArray(),radius:r.boundingSphere.radius}),this.boundingBox!==null&&(r.boundingBox={min:r.boundingBox.min.toArray(),max:r.boundingBox.max.toArray()}));function s(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=s(e.geometries,this.geometry);const a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){const l=a.shapes;if(Array.isArray(l))for(let c=0,u=l.length;c<u;c++){const d=l[c];s(e.shapes,d)}else s(e.shapes,l)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(s(e.materials,this.material[l]));r.material=a}else r.material=s(e.materials,this.material);if(this.children.length>0){r.children=[];for(let a=0;a<this.children.length;a++)r.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let a=0;a<this.animations.length;a++){const l=this.animations[a];r.animations.push(s(e.animations,l))}}if(n){const a=o(e.geometries),l=o(e.materials),c=o(e.textures),u=o(e.images),d=o(e.shapes),f=o(e.skeletons),p=o(e.animations),g=o(e.nodes);a.length>0&&(i.geometries=a),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),u.length>0&&(i.images=u),d.length>0&&(i.shapes=d),f.length>0&&(i.skeletons=f),p.length>0&&(i.animations=p),g.length>0&&(i.nodes=g)}return i.object=r,i;function o(a){const l=[];for(const c in a){const u=a[c];delete u.metadata,l.push(u)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,n=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),n===!0)for(let i=0;i<e.children.length;i++){const r=e.children[i];this.add(r.clone())}return this}}mn.DEFAULT_UP=new Z(0,1,0);mn.DEFAULT_MATRIX_AUTO_UPDATE=!0;mn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const jn=new Z,yi=new Z,$d=new Z,_i=new Z,Ps=new Z,Ds=new Z,Z0=new Z,Yd=new Z,Kd=new Z,qd=new Z,Zd=new Ct,Qd=new Ct,Jd=new Ct;class Kn{constructor(e=new Z,n=new Z,i=new Z){this.a=e,this.b=n,this.c=i}static getNormal(e,n,i,r){r.subVectors(i,n),jn.subVectors(e,n),r.cross(jn);const s=r.lengthSq();return s>0?r.multiplyScalar(1/Math.sqrt(s)):r.set(0,0,0)}static getBarycoord(e,n,i,r,s){jn.subVectors(r,n),yi.subVectors(i,n),$d.subVectors(e,n);const o=jn.dot(jn),a=jn.dot(yi),l=jn.dot($d),c=yi.dot(yi),u=yi.dot($d),d=o*c-a*a;if(d===0)return s.set(0,0,0),null;const f=1/d,p=(c*l-a*u)*f,g=(o*u-a*l)*f;return s.set(1-p-g,g,p)}static containsPoint(e,n,i,r){return this.getBarycoord(e,n,i,r,_i)===null?!1:_i.x>=0&&_i.y>=0&&_i.x+_i.y<=1}static getInterpolation(e,n,i,r,s,o,a,l){return this.getBarycoord(e,n,i,r,_i)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(s,_i.x),l.addScaledVector(o,_i.y),l.addScaledVector(a,_i.z),l)}static getInterpolatedAttribute(e,n,i,r,s,o){return Zd.setScalar(0),Qd.setScalar(0),Jd.setScalar(0),Zd.fromBufferAttribute(e,n),Qd.fromBufferAttribute(e,i),Jd.fromBufferAttribute(e,r),o.setScalar(0),o.addScaledVector(Zd,s.x),o.addScaledVector(Qd,s.y),o.addScaledVector(Jd,s.z),o}static isFrontFacing(e,n,i,r){return jn.subVectors(i,n),yi.subVectors(e,n),jn.cross(yi).dot(r)<0}set(e,n,i){return this.a.copy(e),this.b.copy(n),this.c.copy(i),this}setFromPointsAndIndices(e,n,i,r){return this.a.copy(e[n]),this.b.copy(e[i]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,n,i,r){return this.a.fromBufferAttribute(e,n),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return jn.subVectors(this.c,this.b),yi.subVectors(this.a,this.b),jn.cross(yi).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return Kn.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,n){return Kn.getBarycoord(e,this.a,this.b,this.c,n)}getInterpolation(e,n,i,r,s){return Kn.getInterpolation(e,this.a,this.b,this.c,n,i,r,s)}containsPoint(e){return Kn.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return Kn.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,n){const i=this.a,r=this.b,s=this.c;let o,a;Ps.subVectors(r,i),Ds.subVectors(s,i),Yd.subVectors(e,i);const l=Ps.dot(Yd),c=Ds.dot(Yd);if(l<=0&&c<=0)return n.copy(i);Kd.subVectors(e,r);const u=Ps.dot(Kd),d=Ds.dot(Kd);if(u>=0&&d<=u)return n.copy(r);const f=l*d-u*c;if(f<=0&&l>=0&&u<=0)return o=l/(l-u),n.copy(i).addScaledVector(Ps,o);qd.subVectors(e,s);const p=Ps.dot(qd),g=Ds.dot(qd);if(g>=0&&p<=g)return n.copy(s);const y=p*c-l*g;if(y<=0&&c>=0&&g<=0)return a=c/(c-g),n.copy(i).addScaledVector(Ds,a);const m=u*g-p*d;if(m<=0&&d-u>=0&&p-g>=0)return Z0.subVectors(s,r),a=(d-u)/(d-u+(p-g)),n.copy(r).addScaledVector(Z0,a);const h=1/(m+y+f);return o=y*h,a=f*h,n.copy(i).addScaledVector(Ps,o).addScaledVector(Ds,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}const pw={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},er={h:0,s:0,l:0},zl={h:0,s:0,l:0};function ef(t,e,n){return n<0&&(n+=1),n>1&&(n-=1),n<1/6?t+(e-t)*6*n:n<1/2?e:n<2/3?t+(e-t)*6*(2/3-n):t}class nt{constructor(e,n,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,n,i)}set(e,n,i){if(n===void 0&&i===void 0){const r=e;r&&r.isColor?this.copy(r):typeof r=="number"?this.setHex(r):typeof r=="string"&&this.setStyle(r)}else this.setRGB(e,n,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,n=Dn){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Je.toWorkingColorSpace(this,n),this}setRGB(e,n,i,r=Je.workingColorSpace){return this.r=e,this.g=n,this.b=i,Je.toWorkingColorSpace(this,r),this}setHSL(e,n,i,r=Je.workingColorSpace){if(e=xU(e,1),n=cn(n,0,1),i=cn(i,0,1),n===0)this.r=this.g=this.b=i;else{const s=i<=.5?i*(1+n):i+n-i*n,o=2*i-s;this.r=ef(o,s,e+1/3),this.g=ef(o,s,e),this.b=ef(o,s,e-1/3)}return Je.toWorkingColorSpace(this,r),this}setStyle(e,n=Dn){function i(s){s!==void 0&&parseFloat(s)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let s;const o=r[1],a=r[2];switch(o){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,n);if(s=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(s[4]),this.setRGB(Math.min(100,parseInt(s[1],10))/100,Math.min(100,parseInt(s[2],10))/100,Math.min(100,parseInt(s[3],10))/100,n);break;case"hsl":case"hsla":if(s=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,n);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){const s=r[1],o=s.length;if(o===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,n);if(o===6)return this.setHex(parseInt(s,16),n);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,n);return this}setColorName(e,n=Dn){const i=pw[e.toLowerCase()];return i!==void 0?this.setHex(i,n):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Ii(e.r),this.g=Ii(e.g),this.b=Ii(e.b),this}copyLinearToSRGB(e){return this.r=lo(e.r),this.g=lo(e.g),this.b=lo(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Dn){return Je.fromWorkingColorSpace($t.copy(this),e),Math.round(cn($t.r*255,0,255))*65536+Math.round(cn($t.g*255,0,255))*256+Math.round(cn($t.b*255,0,255))}getHexString(e=Dn){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,n=Je.workingColorSpace){Je.fromWorkingColorSpace($t.copy(this),n);const i=$t.r,r=$t.g,s=$t.b,o=Math.max(i,r,s),a=Math.min(i,r,s);let l,c;const u=(a+o)/2;if(a===o)l=0,c=0;else{const d=o-a;switch(c=u<=.5?d/(o+a):d/(2-o-a),o){case i:l=(r-s)/d+(r<s?6:0);break;case r:l=(s-i)/d+2;break;case s:l=(i-r)/d+4;break}l/=6}return e.h=l,e.s=c,e.l=u,e}getRGB(e,n=Je.workingColorSpace){return Je.fromWorkingColorSpace($t.copy(this),n),e.r=$t.r,e.g=$t.g,e.b=$t.b,e}getStyle(e=Dn){Je.fromWorkingColorSpace($t.copy(this),e);const n=$t.r,i=$t.g,r=$t.b;return e!==Dn?`color(${e} ${n.toFixed(3)} ${i.toFixed(3)} ${r.toFixed(3)})`:`rgb(${Math.round(n*255)},${Math.round(i*255)},${Math.round(r*255)})`}offsetHSL(e,n,i){return this.getHSL(er),this.setHSL(er.h+e,er.s+n,er.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,n){return this.r=e.r+n.r,this.g=e.g+n.g,this.b=e.b+n.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,n){return this.r+=(e.r-this.r)*n,this.g+=(e.g-this.g)*n,this.b+=(e.b-this.b)*n,this}lerpColors(e,n,i){return this.r=e.r+(n.r-e.r)*i,this.g=e.g+(n.g-e.g)*i,this.b=e.b+(n.b-e.b)*i,this}lerpHSL(e,n){this.getHSL(er),e.getHSL(zl);const i=Fd(er.h,zl.h,n),r=Fd(er.s,zl.s,n),s=Fd(er.l,zl.l,n);return this.setHSL(i,r,s),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const n=this.r,i=this.g,r=this.b,s=e.elements;return this.r=s[0]*n+s[3]*i+s[6]*r,this.g=s[1]*n+s[4]*i+s[7]*r,this.b=s[2]*n+s[5]*i+s[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,n=0){return this.r=e[n],this.g=e[n+1],this.b=e[n+2],this}toArray(e=[],n=0){return e[n]=this.r,e[n+1]=this.g,e[n+2]=this.b,e}fromBufferAttribute(e,n){return this.r=e.getX(n),this.g=e.getY(n),this.b=e.getZ(n),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const $t=new nt;nt.NAMES=pw;let NU=0;class sl extends Do{static get type(){return"Material"}get type(){return this.constructor.type}set type(e){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:NU++}),this.uuid=nl(),this.name="",this.blending=oo,this.side=Dr,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Mh,this.blendDst=bh,this.blendEquation=Zr,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new nt(0,0,0),this.blendAlpha=0,this.depthFunc=yo,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=k0,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=ws,this.stencilZFail=ws,this.stencilZPass=ws,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const n in e){const i=e[n];if(i===void 0){console.warn(`THREE.Material: parameter '${n}' has value of undefined.`);continue}const r=this[n];if(r===void 0){console.warn(`THREE.Material: '${n}' is not a property of THREE.${this.type}.`);continue}r&&r.isColor?r.set(i):r&&r.isVector3&&i&&i.isVector3?r.copy(i):this[n]=i}}toJSON(e){const n=e===void 0||typeof e=="string";n&&(e={textures:{},images:{}});const i={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==oo&&(i.blending=this.blending),this.side!==Dr&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==Mh&&(i.blendSrc=this.blendSrc),this.blendDst!==bh&&(i.blendDst=this.blendDst),this.blendEquation!==Zr&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==yo&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==k0&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==ws&&(i.stencilFail=this.stencilFail),this.stencilZFail!==ws&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==ws&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function r(s){const o=[];for(const a in s){const l=s[a];delete l.metadata,o.push(l)}return o}if(n){const s=r(e.textures),o=r(e.images);s.length>0&&(i.textures=s),o.length>0&&(i.images=o)}return i}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const n=e.clippingPlanes;let i=null;if(n!==null){const r=n.length;i=new Array(r);for(let s=0;s!==r;++s)i[s]=n[s].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}}class mw extends sl{static get type(){return"MeshBasicMaterial"}constructor(e){super(),this.isMeshBasicMaterial=!0,this.color=new nt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Gi,this.combine=Q1,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const Rt=new Z,Bl=new st;class Fn{constructor(e,n,i=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=e,this.itemSize=n,this.count=e!==void 0?e.length/n:0,this.normalized=i,this.usage=N0,this.updateRanges=[],this.gpuType=Di,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,n){this.updateRanges.push({start:e,count:n})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,n,i){e*=this.itemSize,i*=n.itemSize;for(let r=0,s=this.itemSize;r<s;r++)this.array[e+r]=n.array[i+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let n=0,i=this.count;n<i;n++)Bl.fromBufferAttribute(this,n),Bl.applyMatrix3(e),this.setXY(n,Bl.x,Bl.y);else if(this.itemSize===3)for(let n=0,i=this.count;n<i;n++)Rt.fromBufferAttribute(this,n),Rt.applyMatrix3(e),this.setXYZ(n,Rt.x,Rt.y,Rt.z);return this}applyMatrix4(e){for(let n=0,i=this.count;n<i;n++)Rt.fromBufferAttribute(this,n),Rt.applyMatrix4(e),this.setXYZ(n,Rt.x,Rt.y,Rt.z);return this}applyNormalMatrix(e){for(let n=0,i=this.count;n<i;n++)Rt.fromBufferAttribute(this,n),Rt.applyNormalMatrix(e),this.setXYZ(n,Rt.x,Rt.y,Rt.z);return this}transformDirection(e){for(let n=0,i=this.count;n<i;n++)Rt.fromBufferAttribute(this,n),Rt.transformDirection(e),this.setXYZ(n,Rt.x,Rt.y,Rt.z);return this}set(e,n=0){return this.array.set(e,n),this}getComponent(e,n){let i=this.array[e*this.itemSize+n];return this.normalized&&(i=Xo(i,this.array)),i}setComponent(e,n,i){return this.normalized&&(i=an(i,this.array)),this.array[e*this.itemSize+n]=i,this}getX(e){let n=this.array[e*this.itemSize];return this.normalized&&(n=Xo(n,this.array)),n}setX(e,n){return this.normalized&&(n=an(n,this.array)),this.array[e*this.itemSize]=n,this}getY(e){let n=this.array[e*this.itemSize+1];return this.normalized&&(n=Xo(n,this.array)),n}setY(e,n){return this.normalized&&(n=an(n,this.array)),this.array[e*this.itemSize+1]=n,this}getZ(e){let n=this.array[e*this.itemSize+2];return this.normalized&&(n=Xo(n,this.array)),n}setZ(e,n){return this.normalized&&(n=an(n,this.array)),this.array[e*this.itemSize+2]=n,this}getW(e){let n=this.array[e*this.itemSize+3];return this.normalized&&(n=Xo(n,this.array)),n}setW(e,n){return this.normalized&&(n=an(n,this.array)),this.array[e*this.itemSize+3]=n,this}setXY(e,n,i){return e*=this.itemSize,this.normalized&&(n=an(n,this.array),i=an(i,this.array)),this.array[e+0]=n,this.array[e+1]=i,this}setXYZ(e,n,i,r){return e*=this.itemSize,this.normalized&&(n=an(n,this.array),i=an(i,this.array),r=an(r,this.array)),this.array[e+0]=n,this.array[e+1]=i,this.array[e+2]=r,this}setXYZW(e,n,i,r,s){return e*=this.itemSize,this.normalized&&(n=an(n,this.array),i=an(i,this.array),r=an(r,this.array),s=an(s,this.array)),this.array[e+0]=n,this.array[e+1]=i,this.array[e+2]=r,this.array[e+3]=s,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==N0&&(e.usage=this.usage),e}}class gw extends Fn{constructor(e,n,i){super(new Uint16Array(e),n,i)}}class vw extends Fn{constructor(e,n,i){super(new Uint32Array(e),n,i)}}class ls extends Fn{constructor(e,n,i){super(new Float32Array(e),n,i)}}let IU=0;const Rn=new Mt,tf=new mn,Ls=new Z,yn=new rl,qo=new rl,Ft=new Z;class Xi extends Do{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:IU++}),this.uuid=nl(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(dw(e)?vw:gw)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,n){return this.attributes[e]=n,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,n,i=0){this.groups.push({start:e,count:n,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,n){this.drawRange.start=e,this.drawRange.count=n}applyMatrix4(e){const n=this.attributes.position;n!==void 0&&(n.applyMatrix4(e),n.needsUpdate=!0);const i=this.attributes.normal;if(i!==void 0){const s=new Xe().getNormalMatrix(e);i.applyNormalMatrix(s),i.needsUpdate=!0}const r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return Rn.makeRotationFromQuaternion(e),this.applyMatrix4(Rn),this}rotateX(e){return Rn.makeRotationX(e),this.applyMatrix4(Rn),this}rotateY(e){return Rn.makeRotationY(e),this.applyMatrix4(Rn),this}rotateZ(e){return Rn.makeRotationZ(e),this.applyMatrix4(Rn),this}translate(e,n,i){return Rn.makeTranslation(e,n,i),this.applyMatrix4(Rn),this}scale(e,n,i){return Rn.makeScale(e,n,i),this.applyMatrix4(Rn),this}lookAt(e){return tf.lookAt(e),tf.updateMatrix(),this.applyMatrix4(tf.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Ls).negate(),this.translate(Ls.x,Ls.y,Ls.z),this}setFromPoints(e){const n=this.getAttribute("position");if(n===void 0){const i=[];for(let r=0,s=e.length;r<s;r++){const o=e[r];i.push(o.x,o.y,o.z||0)}this.setAttribute("position",new ls(i,3))}else{for(let i=0,r=n.count;i<r;i++){const s=e[i];n.setXYZ(i,s.x,s.y,s.z||0)}e.length>n.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),n.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new rl);const e=this.attributes.position,n=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new Z(-1/0,-1/0,-1/0),new Z(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),n)for(let i=0,r=n.length;i<r;i++){const s=n[i];yn.setFromBufferAttribute(s),this.morphTargetsRelative?(Ft.addVectors(this.boundingBox.min,yn.min),this.boundingBox.expandByPoint(Ft),Ft.addVectors(this.boundingBox.max,yn.max),this.boundingBox.expandByPoint(Ft)):(this.boundingBox.expandByPoint(yn.min),this.boundingBox.expandByPoint(yn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new ju);const e=this.attributes.position,n=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new Z,1/0);return}if(e){const i=this.boundingSphere.center;if(yn.setFromBufferAttribute(e),n)for(let s=0,o=n.length;s<o;s++){const a=n[s];qo.setFromBufferAttribute(a),this.morphTargetsRelative?(Ft.addVectors(yn.min,qo.min),yn.expandByPoint(Ft),Ft.addVectors(yn.max,qo.max),yn.expandByPoint(Ft)):(yn.expandByPoint(qo.min),yn.expandByPoint(qo.max))}yn.getCenter(i);let r=0;for(let s=0,o=e.count;s<o;s++)Ft.fromBufferAttribute(e,s),r=Math.max(r,i.distanceToSquared(Ft));if(n)for(let s=0,o=n.length;s<o;s++){const a=n[s],l=this.morphTargetsRelative;for(let c=0,u=a.count;c<u;c++)Ft.fromBufferAttribute(a,c),l&&(Ls.fromBufferAttribute(e,c),Ft.add(Ls)),r=Math.max(r,i.distanceToSquared(Ft))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,n=this.attributes;if(e===null||n.position===void 0||n.normal===void 0||n.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const i=n.position,r=n.normal,s=n.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Fn(new Float32Array(4*i.count),4));const o=this.getAttribute("tangent"),a=[],l=[];for(let R=0;R<i.count;R++)a[R]=new Z,l[R]=new Z;const c=new Z,u=new Z,d=new Z,f=new st,p=new st,g=new st,y=new Z,m=new Z;function h(R,S,w){c.fromBufferAttribute(i,R),u.fromBufferAttribute(i,S),d.fromBufferAttribute(i,w),f.fromBufferAttribute(s,R),p.fromBufferAttribute(s,S),g.fromBufferAttribute(s,w),u.sub(c),d.sub(c),p.sub(f),g.sub(f);const A=1/(p.x*g.y-g.x*p.y);isFinite(A)&&(y.copy(u).multiplyScalar(g.y).addScaledVector(d,-p.y).multiplyScalar(A),m.copy(d).multiplyScalar(p.x).addScaledVector(u,-g.x).multiplyScalar(A),a[R].add(y),a[S].add(y),a[w].add(y),l[R].add(m),l[S].add(m),l[w].add(m))}let x=this.groups;x.length===0&&(x=[{start:0,count:e.count}]);for(let R=0,S=x.length;R<S;++R){const w=x[R],A=w.start,I=w.count;for(let N=A,z=A+I;N<z;N+=3)h(e.getX(N+0),e.getX(N+1),e.getX(N+2))}const v=new Z,_=new Z,D=new Z,M=new Z;function b(R){D.fromBufferAttribute(r,R),M.copy(D);const S=a[R];v.copy(S),v.sub(D.multiplyScalar(D.dot(S))).normalize(),_.crossVectors(M,S);const A=_.dot(l[R])<0?-1:1;o.setXYZW(R,v.x,v.y,v.z,A)}for(let R=0,S=x.length;R<S;++R){const w=x[R],A=w.start,I=w.count;for(let N=A,z=A+I;N<z;N+=3)b(e.getX(N+0)),b(e.getX(N+1)),b(e.getX(N+2))}}computeVertexNormals(){const e=this.index,n=this.getAttribute("position");if(n!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new Fn(new Float32Array(n.count*3),3),this.setAttribute("normal",i);else for(let f=0,p=i.count;f<p;f++)i.setXYZ(f,0,0,0);const r=new Z,s=new Z,o=new Z,a=new Z,l=new Z,c=new Z,u=new Z,d=new Z;if(e)for(let f=0,p=e.count;f<p;f+=3){const g=e.getX(f+0),y=e.getX(f+1),m=e.getX(f+2);r.fromBufferAttribute(n,g),s.fromBufferAttribute(n,y),o.fromBufferAttribute(n,m),u.subVectors(o,s),d.subVectors(r,s),u.cross(d),a.fromBufferAttribute(i,g),l.fromBufferAttribute(i,y),c.fromBufferAttribute(i,m),a.add(u),l.add(u),c.add(u),i.setXYZ(g,a.x,a.y,a.z),i.setXYZ(y,l.x,l.y,l.z),i.setXYZ(m,c.x,c.y,c.z)}else for(let f=0,p=n.count;f<p;f+=3)r.fromBufferAttribute(n,f+0),s.fromBufferAttribute(n,f+1),o.fromBufferAttribute(n,f+2),u.subVectors(o,s),d.subVectors(r,s),u.cross(d),i.setXYZ(f+0,u.x,u.y,u.z),i.setXYZ(f+1,u.x,u.y,u.z),i.setXYZ(f+2,u.x,u.y,u.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let n=0,i=e.count;n<i;n++)Ft.fromBufferAttribute(e,n),Ft.normalize(),e.setXYZ(n,Ft.x,Ft.y,Ft.z)}toNonIndexed(){function e(a,l){const c=a.array,u=a.itemSize,d=a.normalized,f=new c.constructor(l.length*u);let p=0,g=0;for(let y=0,m=l.length;y<m;y++){a.isInterleavedBufferAttribute?p=l[y]*a.data.stride+a.offset:p=l[y]*u;for(let h=0;h<u;h++)f[g++]=c[p++]}return new Fn(f,u,d)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const n=new Xi,i=this.index.array,r=this.attributes;for(const a in r){const l=r[a],c=e(l,i);n.setAttribute(a,c)}const s=this.morphAttributes;for(const a in s){const l=[],c=s[a];for(let u=0,d=c.length;u<d;u++){const f=c[u],p=e(f,i);l.push(p)}n.morphAttributes[a]=l}n.morphTargetsRelative=this.morphTargetsRelative;const o=this.groups;for(let a=0,l=o.length;a<l;a++){const c=o[a];n.addGroup(c.start,c.count,c.materialIndex)}return n}toJSON(){const e={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){const l=this.parameters;for(const c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};const n=this.index;n!==null&&(e.data.index={type:n.array.constructor.name,array:Array.prototype.slice.call(n.array)});const i=this.attributes;for(const l in i){const c=i[l];e.data.attributes[l]=c.toJSON(e.data)}const r={};let s=!1;for(const l in this.morphAttributes){const c=this.morphAttributes[l],u=[];for(let d=0,f=c.length;d<f;d++){const p=c[d];u.push(p.toJSON(e.data))}u.length>0&&(r[l]=u,s=!0)}s&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);const o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));const a=this.boundingSphere;return a!==null&&(e.data.boundingSphere={center:a.center.toArray(),radius:a.radius}),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const n={};this.name=e.name;const i=e.index;i!==null&&this.setIndex(i.clone(n));const r=e.attributes;for(const c in r){const u=r[c];this.setAttribute(c,u.clone(n))}const s=e.morphAttributes;for(const c in s){const u=[],d=s[c];for(let f=0,p=d.length;f<p;f++)u.push(d[f].clone(n));this.morphAttributes[c]=u}this.morphTargetsRelative=e.morphTargetsRelative;const o=e.groups;for(let c=0,u=o.length;c<u;c++){const d=o[c];this.addGroup(d.start,d.count,d.materialIndex)}const a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());const l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const Q0=new Mt,Br=new Ym,Vl=new ju,J0=new Z,Hl=new Z,Gl=new Z,Wl=new Z,nf=new Z,jl=new Z,ex=new Z,Xl=new Z;class Ui extends mn{constructor(e=new Xi,n=new mw){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=n,this.updateMorphTargets()}copy(e,n){return super.copy(e,n),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){const n=this.geometry.morphAttributes,i=Object.keys(n);if(i.length>0){const r=n[i[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=r.length;s<o;s++){const a=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}getVertexPosition(e,n){const i=this.geometry,r=i.attributes.position,s=i.morphAttributes.position,o=i.morphTargetsRelative;n.fromBufferAttribute(r,e);const a=this.morphTargetInfluences;if(s&&a){jl.set(0,0,0);for(let l=0,c=s.length;l<c;l++){const u=a[l],d=s[l];u!==0&&(nf.fromBufferAttribute(d,e),o?jl.addScaledVector(nf,u):jl.addScaledVector(nf.sub(n),u))}n.add(jl)}return n}raycast(e,n){const i=this.geometry,r=this.material,s=this.matrixWorld;r!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),Vl.copy(i.boundingSphere),Vl.applyMatrix4(s),Br.copy(e.ray).recast(e.near),!(Vl.containsPoint(Br.origin)===!1&&(Br.intersectSphere(Vl,J0)===null||Br.origin.distanceToSquared(J0)>(e.far-e.near)**2))&&(Q0.copy(s).invert(),Br.copy(e.ray).applyMatrix4(Q0),!(i.boundingBox!==null&&Br.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,n,Br)))}_computeIntersections(e,n,i){let r;const s=this.geometry,o=this.material,a=s.index,l=s.attributes.position,c=s.attributes.uv,u=s.attributes.uv1,d=s.attributes.normal,f=s.groups,p=s.drawRange;if(a!==null)if(Array.isArray(o))for(let g=0,y=f.length;g<y;g++){const m=f[g],h=o[m.materialIndex],x=Math.max(m.start,p.start),v=Math.min(a.count,Math.min(m.start+m.count,p.start+p.count));for(let _=x,D=v;_<D;_+=3){const M=a.getX(_),b=a.getX(_+1),R=a.getX(_+2);r=$l(this,h,e,i,c,u,d,M,b,R),r&&(r.faceIndex=Math.floor(_/3),r.face.materialIndex=m.materialIndex,n.push(r))}}else{const g=Math.max(0,p.start),y=Math.min(a.count,p.start+p.count);for(let m=g,h=y;m<h;m+=3){const x=a.getX(m),v=a.getX(m+1),_=a.getX(m+2);r=$l(this,o,e,i,c,u,d,x,v,_),r&&(r.faceIndex=Math.floor(m/3),n.push(r))}}else if(l!==void 0)if(Array.isArray(o))for(let g=0,y=f.length;g<y;g++){const m=f[g],h=o[m.materialIndex],x=Math.max(m.start,p.start),v=Math.min(l.count,Math.min(m.start+m.count,p.start+p.count));for(let _=x,D=v;_<D;_+=3){const M=_,b=_+1,R=_+2;r=$l(this,h,e,i,c,u,d,M,b,R),r&&(r.faceIndex=Math.floor(_/3),r.face.materialIndex=m.materialIndex,n.push(r))}}else{const g=Math.max(0,p.start),y=Math.min(l.count,p.start+p.count);for(let m=g,h=y;m<h;m+=3){const x=m,v=m+1,_=m+2;r=$l(this,o,e,i,c,u,d,x,v,_),r&&(r.faceIndex=Math.floor(m/3),n.push(r))}}}}function FU(t,e,n,i,r,s,o,a){let l;if(e.side===pn?l=i.intersectTriangle(o,s,r,!0,a):l=i.intersectTriangle(r,s,o,e.side===Dr,a),l===null)return null;Xl.copy(a),Xl.applyMatrix4(t.matrixWorld);const c=n.ray.origin.distanceTo(Xl);return c<n.near||c>n.far?null:{distance:c,point:Xl.clone(),object:t}}function $l(t,e,n,i,r,s,o,a,l,c){t.getVertexPosition(a,Hl),t.getVertexPosition(l,Gl),t.getVertexPosition(c,Wl);const u=FU(t,e,n,i,Hl,Gl,Wl,ex);if(u){const d=new Z;Kn.getBarycoord(ex,Hl,Gl,Wl,d),r&&(u.uv=Kn.getInterpolatedAttribute(r,a,l,c,d,new st)),s&&(u.uv1=Kn.getInterpolatedAttribute(s,a,l,c,d,new st)),o&&(u.normal=Kn.getInterpolatedAttribute(o,a,l,c,d,new Z),u.normal.dot(i.direction)>0&&u.normal.multiplyScalar(-1));const f={a,b:l,c,normal:new Z,materialIndex:0};Kn.getNormal(Hl,Gl,Wl,f.normal),u.face=f,u.barycoord=d}return u}class ol extends Xi{constructor(e=1,n=1,i=1,r=1,s=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:n,depth:i,widthSegments:r,heightSegments:s,depthSegments:o};const a=this;r=Math.floor(r),s=Math.floor(s),o=Math.floor(o);const l=[],c=[],u=[],d=[];let f=0,p=0;g("z","y","x",-1,-1,i,n,e,o,s,0),g("z","y","x",1,-1,i,n,-e,o,s,1),g("x","z","y",1,1,e,i,n,r,o,2),g("x","z","y",1,-1,e,i,-n,r,o,3),g("x","y","z",1,-1,e,n,i,r,s,4),g("x","y","z",-1,-1,e,n,-i,r,s,5),this.setIndex(l),this.setAttribute("position",new ls(c,3)),this.setAttribute("normal",new ls(u,3)),this.setAttribute("uv",new ls(d,2));function g(y,m,h,x,v,_,D,M,b,R,S){const w=_/b,A=D/R,I=_/2,N=D/2,z=M/2,G=b+1,O=R+1;let k=0,U=0;const j=new Z;for(let Y=0;Y<O;Y++){const $=Y*A-N;for(let ae=0;ae<G;ae++){const Ce=ae*w-I;j[y]=Ce*x,j[m]=$*v,j[h]=z,c.push(j.x,j.y,j.z),j[y]=0,j[m]=0,j[h]=M>0?1:-1,u.push(j.x,j.y,j.z),d.push(ae/b),d.push(1-Y/R),k+=1}}for(let Y=0;Y<R;Y++)for(let $=0;$<b;$++){const ae=f+$+G*Y,Ce=f+$+G*(Y+1),Q=f+($+1)+G*(Y+1),re=f+($+1)+G*Y;l.push(ae,Ce,re),l.push(Ce,Q,re),U+=6}a.addGroup(p,U,S),p+=U,f+=k}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new ol(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}function Mo(t){const e={};for(const n in t){e[n]={};for(const i in t[n]){const r=t[n][i];r&&(r.isColor||r.isMatrix3||r.isMatrix4||r.isVector2||r.isVector3||r.isVector4||r.isTexture||r.isQuaternion)?r.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[n][i]=null):e[n][i]=r.clone():Array.isArray(r)?e[n][i]=r.slice():e[n][i]=r}}return e}function Qt(t){const e={};for(let n=0;n<t.length;n++){const i=Mo(t[n]);for(const r in i)e[r]=i[r]}return e}function OU(t){const e=[];for(let n=0;n<t.length;n++)e.push(t[n].clone());return e}function xw(t){const e=t.getRenderTarget();return e===null?t.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:Je.workingColorSpace}const zU={clone:Mo,merge:Qt};var BU=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,VU=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class Wi extends sl{static get type(){return"ShaderMaterial"}constructor(e){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=BU,this.fragmentShader=VU,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Mo(e.uniforms),this.uniformsGroups=OU(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){const n=super.toJSON(e);n.glslVersion=this.glslVersion,n.uniforms={};for(const r in this.uniforms){const o=this.uniforms[r].value;o&&o.isTexture?n.uniforms[r]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?n.uniforms[r]={type:"c",value:o.getHex()}:o&&o.isVector2?n.uniforms[r]={type:"v2",value:o.toArray()}:o&&o.isVector3?n.uniforms[r]={type:"v3",value:o.toArray()}:o&&o.isVector4?n.uniforms[r]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?n.uniforms[r]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?n.uniforms[r]={type:"m4",value:o.toArray()}:n.uniforms[r]={value:o}}Object.keys(this.defines).length>0&&(n.defines=this.defines),n.vertexShader=this.vertexShader,n.fragmentShader=this.fragmentShader,n.lights=this.lights,n.clipping=this.clipping;const i={};for(const r in this.extensions)this.extensions[r]===!0&&(i[r]=!0);return Object.keys(i).length>0&&(n.extensions=i),n}}class yw extends mn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Mt,this.projectionMatrix=new Mt,this.projectionMatrixInverse=new Mt,this.coordinateSystem=Li}copy(e,n){return super.copy(e,n),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,n){super.updateWorldMatrix(e,n),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const tr=new Z,tx=new st,nx=new st;class kn extends yw{constructor(e=50,n=1,i=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=r,this.focus=10,this.aspect=n,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,n){return super.copy(e,n),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const n=.5*this.getFilmHeight()/e;this.fov=cp*2*Math.atan(n),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(Id*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return cp*2*Math.atan(Math.tan(Id*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,n,i){tr.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(tr.x,tr.y).multiplyScalar(-e/tr.z),tr.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(tr.x,tr.y).multiplyScalar(-e/tr.z)}getViewSize(e,n){return this.getViewBounds(e,tx,nx),n.subVectors(nx,tx)}setViewOffset(e,n,i,r,s,o){this.aspect=e/n,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=n,this.view.offsetX=i,this.view.offsetY=r,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let n=e*Math.tan(Id*.5*this.fov)/this.zoom,i=2*n,r=this.aspect*i,s=-.5*r;const o=this.view;if(this.view!==null&&this.view.enabled){const l=o.fullWidth,c=o.fullHeight;s+=o.offsetX*r/l,n-=o.offsetY*i/c,r*=o.width/l,i*=o.height/c}const a=this.filmOffset;a!==0&&(s+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+r,n,n-i,e,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const n=super.toJSON(e);return n.object.fov=this.fov,n.object.zoom=this.zoom,n.object.near=this.near,n.object.far=this.far,n.object.focus=this.focus,n.object.aspect=this.aspect,this.view!==null&&(n.object.view=Object.assign({},this.view)),n.object.filmGauge=this.filmGauge,n.object.filmOffset=this.filmOffset,n}}const Us=-90,ks=1;class HU extends mn{constructor(e,n,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;const r=new kn(Us,ks,e,n);r.layers=this.layers,this.add(r);const s=new kn(Us,ks,e,n);s.layers=this.layers,this.add(s);const o=new kn(Us,ks,e,n);o.layers=this.layers,this.add(o);const a=new kn(Us,ks,e,n);a.layers=this.layers,this.add(a);const l=new kn(Us,ks,e,n);l.layers=this.layers,this.add(l);const c=new kn(Us,ks,e,n);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){const e=this.coordinateSystem,n=this.children.concat(),[i,r,s,o,a,l]=n;for(const c of n)this.remove(c);if(e===Li)i.up.set(0,1,0),i.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===lu)i.up.set(0,-1,0),i.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const c of n)this.add(c),c.updateMatrixWorld()}update(e,n){this.parent===null&&this.updateMatrixWorld();const{renderTarget:i,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[s,o,a,l,c,u]=this.children,d=e.getRenderTarget(),f=e.getActiveCubeFace(),p=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;const y=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,e.setRenderTarget(i,0,r),e.render(n,s),e.setRenderTarget(i,1,r),e.render(n,o),e.setRenderTarget(i,2,r),e.render(n,a),e.setRenderTarget(i,3,r),e.render(n,l),e.setRenderTarget(i,4,r),e.render(n,c),i.texture.generateMipmaps=y,e.setRenderTarget(i,5,r),e.render(n,u),e.setRenderTarget(d,f,p),e.xr.enabled=g,i.texture.needsPMREMUpdate=!0}}class _w extends nn{constructor(e,n,i,r,s,o,a,l,c,u){e=e!==void 0?e:[],n=n!==void 0?n:_o,super(e,n,i,r,s,o,a,l,c,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class GU extends ms{constructor(e=1,n={}){super(e,e,n),this.isWebGLCubeRenderTarget=!0;const i={width:e,height:e,depth:1},r=[i,i,i,i,i,i];this.texture=new _w(r,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=n.generateMipmaps!==void 0?n.generateMipmaps:!1,this.texture.minFilter=n.minFilter!==void 0?n.minFilter:qn}fromEquirectangularTexture(e,n){this.texture.type=n.type,this.texture.colorSpace=n.colorSpace,this.texture.generateMipmaps=n.generateMipmaps,this.texture.minFilter=n.minFilter,this.texture.magFilter=n.magFilter;const i={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},r=new ol(5,5,5),s=new Wi({name:"CubemapFromEquirect",uniforms:Mo(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:pn,blending:br});s.uniforms.tEquirect.value=n;const o=new Ui(r,s),a=n.minFilter;return n.minFilter===pr&&(n.minFilter=qn),new HU(1,10,this).update(e,o),n.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,n,i,r){const s=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(n,i,r);e.setRenderTarget(s)}}const rf=new Z,WU=new Z,jU=new Xe;class ar{constructor(e=new Z(1,0,0),n=0){this.isPlane=!0,this.normal=e,this.constant=n}set(e,n){return this.normal.copy(e),this.constant=n,this}setComponents(e,n,i,r){return this.normal.set(e,n,i),this.constant=r,this}setFromNormalAndCoplanarPoint(e,n){return this.normal.copy(e),this.constant=-n.dot(this.normal),this}setFromCoplanarPoints(e,n,i){const r=rf.subVectors(i,n).cross(WU.subVectors(e,n)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,n){return n.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,n){const i=e.delta(rf),r=this.normal.dot(i);if(r===0)return this.distanceToPoint(e.start)===0?n.copy(e.start):null;const s=-(e.start.dot(this.normal)+this.constant)/r;return s<0||s>1?null:n.copy(e.start).addScaledVector(i,s)}intersectsLine(e){const n=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return n<0&&i>0||i<0&&n>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,n){const i=n||jU.getNormalMatrix(e),r=this.coplanarPoint(rf).applyMatrix4(e),s=this.normal.applyMatrix3(i).normalize();return this.constant=-r.dot(s),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}}const Vr=new ju,Yl=new Z;class Sw{constructor(e=new ar,n=new ar,i=new ar,r=new ar,s=new ar,o=new ar){this.planes=[e,n,i,r,s,o]}set(e,n,i,r,s,o){const a=this.planes;return a[0].copy(e),a[1].copy(n),a[2].copy(i),a[3].copy(r),a[4].copy(s),a[5].copy(o),this}copy(e){const n=this.planes;for(let i=0;i<6;i++)n[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,n=Li){const i=this.planes,r=e.elements,s=r[0],o=r[1],a=r[2],l=r[3],c=r[4],u=r[5],d=r[6],f=r[7],p=r[8],g=r[9],y=r[10],m=r[11],h=r[12],x=r[13],v=r[14],_=r[15];if(i[0].setComponents(l-s,f-c,m-p,_-h).normalize(),i[1].setComponents(l+s,f+c,m+p,_+h).normalize(),i[2].setComponents(l+o,f+u,m+g,_+x).normalize(),i[3].setComponents(l-o,f-u,m-g,_-x).normalize(),i[4].setComponents(l-a,f-d,m-y,_-v).normalize(),n===Li)i[5].setComponents(l+a,f+d,m+y,_+v).normalize();else if(n===lu)i[5].setComponents(a,d,y,v).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+n);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Vr.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const n=e.geometry;n.boundingSphere===null&&n.computeBoundingSphere(),Vr.copy(n.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Vr)}intersectsSprite(e){return Vr.center.set(0,0,0),Vr.radius=.7071067811865476,Vr.applyMatrix4(e.matrixWorld),this.intersectsSphere(Vr)}intersectsSphere(e){const n=this.planes,i=e.center,r=-e.radius;for(let s=0;s<6;s++)if(n[s].distanceToPoint(i)<r)return!1;return!0}intersectsBox(e){const n=this.planes;for(let i=0;i<6;i++){const r=n[i];if(Yl.x=r.normal.x>0?e.max.x:e.min.x,Yl.y=r.normal.y>0?e.max.y:e.min.y,Yl.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(Yl)<0)return!1}return!0}containsPoint(e){const n=this.planes;for(let i=0;i<6;i++)if(n[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}function ww(){let t=null,e=!1,n=null,i=null;function r(s,o){n(s,o),i=t.requestAnimationFrame(r)}return{start:function(){e!==!0&&n!==null&&(i=t.requestAnimationFrame(r),e=!0)},stop:function(){t.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(s){n=s},setContext:function(s){t=s}}}function XU(t){const e=new WeakMap;function n(a,l){const c=a.array,u=a.usage,d=c.byteLength,f=t.createBuffer();t.bindBuffer(l,f),t.bufferData(l,c,u),a.onUploadCallback();let p;if(c instanceof Float32Array)p=t.FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?p=t.HALF_FLOAT:p=t.UNSIGNED_SHORT;else if(c instanceof Int16Array)p=t.SHORT;else if(c instanceof Uint32Array)p=t.UNSIGNED_INT;else if(c instanceof Int32Array)p=t.INT;else if(c instanceof Int8Array)p=t.BYTE;else if(c instanceof Uint8Array)p=t.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)p=t.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:f,type:p,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:d}}function i(a,l,c){const u=l.array,d=l.updateRanges;if(t.bindBuffer(c,a),d.length===0)t.bufferSubData(c,0,u);else{d.sort((p,g)=>p.start-g.start);let f=0;for(let p=1;p<d.length;p++){const g=d[f],y=d[p];y.start<=g.start+g.count+1?g.count=Math.max(g.count,y.start+y.count-g.start):(++f,d[f]=y)}d.length=f+1;for(let p=0,g=d.length;p<g;p++){const y=d[p];t.bufferSubData(c,y.start*u.BYTES_PER_ELEMENT,u,y.start,y.count)}l.clearUpdateRanges()}l.onUploadCallback()}function r(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function s(a){a.isInterleavedBufferAttribute&&(a=a.data);const l=e.get(a);l&&(t.deleteBuffer(l.buffer),e.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){const u=e.get(a);(!u||u.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}const c=e.get(a);if(c===void 0)e.set(a,n(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(c.buffer,a,l),c.version=a.version}}return{get:r,remove:s,update:o}}class Xu extends Xi{constructor(e=1,n=1,i=1,r=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:n,widthSegments:i,heightSegments:r};const s=e/2,o=n/2,a=Math.floor(i),l=Math.floor(r),c=a+1,u=l+1,d=e/a,f=n/l,p=[],g=[],y=[],m=[];for(let h=0;h<u;h++){const x=h*f-o;for(let v=0;v<c;v++){const _=v*d-s;g.push(_,-x,0),y.push(0,0,1),m.push(v/a),m.push(1-h/l)}}for(let h=0;h<l;h++)for(let x=0;x<a;x++){const v=x+c*h,_=x+c*(h+1),D=x+1+c*(h+1),M=x+1+c*h;p.push(v,_,M),p.push(_,D,M)}this.setIndex(p),this.setAttribute("position",new ls(g,3)),this.setAttribute("normal",new ls(y,3)),this.setAttribute("uv",new ls(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Xu(e.width,e.height,e.widthSegments,e.heightSegments)}}var $U=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,YU=`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,KU=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,qU=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,ZU=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,QU=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,JU=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	reflectedLight.indirectDiffuse *= ambientOcclusion;
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		reflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
	#endif
#endif`,ek=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,tk=`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec3 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 ).rgb;
	}
#endif`,nk=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,ik=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,rk=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,sk=`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,ok=`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,ak=`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,lk=`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,ck=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,uk=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,dk=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,fk=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,hk=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,pk=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,mk=`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif
#ifdef USE_BATCHING_COLOR
	vec3 batchingColor = getBatchingColor( getIndirectIndex( gl_DrawID ) );
	vColor.xyz *= batchingColor.xyz;
#endif`,gk=`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
vec3 inverseTransformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( vec4( dir, 0.0 ) * matrix ).xyz );
}
mat3 transposeMat3( const in mat3 m ) {
	mat3 tmp;
	tmp[ 0 ] = vec3( m[ 0 ].x, m[ 1 ].x, m[ 2 ].x );
	tmp[ 1 ] = vec3( m[ 0 ].y, m[ 1 ].y, m[ 2 ].y );
	tmp[ 2 ] = vec3( m[ 0 ].z, m[ 1 ].z, m[ 2 ].z );
	return tmp;
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,vk=`#ifdef ENVMAP_TYPE_CUBE_UV
	#define cubeUV_minMipLevel 4.0
	#define cubeUV_minTileSize 16.0
	float getFace( vec3 direction ) {
		vec3 absDirection = abs( direction );
		float face = - 1.0;
		if ( absDirection.x > absDirection.z ) {
			if ( absDirection.x > absDirection.y )
				face = direction.x > 0.0 ? 0.0 : 3.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		} else {
			if ( absDirection.z > absDirection.y )
				face = direction.z > 0.0 ? 2.0 : 5.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		}
		return face;
	}
	vec2 getUV( vec3 direction, float face ) {
		vec2 uv;
		if ( face == 0.0 ) {
			uv = vec2( direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 1.0 ) {
			uv = vec2( - direction.x, - direction.z ) / abs( direction.y );
		} else if ( face == 2.0 ) {
			uv = vec2( - direction.x, direction.y ) / abs( direction.z );
		} else if ( face == 3.0 ) {
			uv = vec2( - direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 4.0 ) {
			uv = vec2( - direction.x, direction.z ) / abs( direction.y );
		} else {
			uv = vec2( direction.x, direction.y ) / abs( direction.z );
		}
		return 0.5 * ( uv + 1.0 );
	}
	vec3 bilinearCubeUV( sampler2D envMap, vec3 direction, float mipInt ) {
		float face = getFace( direction );
		float filterInt = max( cubeUV_minMipLevel - mipInt, 0.0 );
		mipInt = max( mipInt, cubeUV_minMipLevel );
		float faceSize = exp2( mipInt );
		highp vec2 uv = getUV( direction, face ) * ( faceSize - 2.0 ) + 1.0;
		if ( face > 2.0 ) {
			uv.y += faceSize;
			face -= 3.0;
		}
		uv.x += face * faceSize;
		uv.x += filterInt * 3.0 * cubeUV_minTileSize;
		uv.y += 4.0 * ( exp2( CUBEUV_MAX_MIP ) - faceSize );
		uv.x *= CUBEUV_TEXEL_WIDTH;
		uv.y *= CUBEUV_TEXEL_HEIGHT;
		#ifdef texture2DGradEXT
			return texture2DGradEXT( envMap, uv, vec2( 0.0 ), vec2( 0.0 ) ).rgb;
		#else
			return texture2D( envMap, uv ).rgb;
		#endif
	}
	#define cubeUV_r0 1.0
	#define cubeUV_m0 - 2.0
	#define cubeUV_r1 0.8
	#define cubeUV_m1 - 1.0
	#define cubeUV_r4 0.4
	#define cubeUV_m4 2.0
	#define cubeUV_r5 0.305
	#define cubeUV_m5 3.0
	#define cubeUV_r6 0.21
	#define cubeUV_m6 4.0
	float roughnessToMip( float roughness ) {
		float mip = 0.0;
		if ( roughness >= cubeUV_r1 ) {
			mip = ( cubeUV_r0 - roughness ) * ( cubeUV_m1 - cubeUV_m0 ) / ( cubeUV_r0 - cubeUV_r1 ) + cubeUV_m0;
		} else if ( roughness >= cubeUV_r4 ) {
			mip = ( cubeUV_r1 - roughness ) * ( cubeUV_m4 - cubeUV_m1 ) / ( cubeUV_r1 - cubeUV_r4 ) + cubeUV_m1;
		} else if ( roughness >= cubeUV_r5 ) {
			mip = ( cubeUV_r4 - roughness ) * ( cubeUV_m5 - cubeUV_m4 ) / ( cubeUV_r4 - cubeUV_r5 ) + cubeUV_m4;
		} else if ( roughness >= cubeUV_r6 ) {
			mip = ( cubeUV_r5 - roughness ) * ( cubeUV_m6 - cubeUV_m5 ) / ( cubeUV_r5 - cubeUV_r6 ) + cubeUV_m5;
		} else {
			mip = - 2.0 * log2( 1.16 * roughness );		}
		return mip;
	}
	vec4 textureCubeUV( sampler2D envMap, vec3 sampleDir, float roughness ) {
		float mip = clamp( roughnessToMip( roughness ), cubeUV_m0, CUBEUV_MAX_MIP );
		float mipF = fract( mip );
		float mipInt = floor( mip );
		vec3 color0 = bilinearCubeUV( envMap, sampleDir, mipInt );
		if ( mipF == 0.0 ) {
			return vec4( color0, 1.0 );
		} else {
			vec3 color1 = bilinearCubeUV( envMap, sampleDir, mipInt + 1.0 );
			return vec4( mix( color0, color1, mipF ), 1.0 );
		}
	}
#endif`,xk=`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
	#ifdef FLIP_SIDED
		transformedTangent = - transformedTangent;
	#endif
#endif`,yk=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,_k=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Sk=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,wk=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Ek="gl_FragColor = linearToOutputTexel( gl_FragColor );",Mk=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,bk=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * vec3( flipEnvMap * reflectVec.x, reflectVec.yz ) );
	#else
		vec4 envColor = vec4( 0.0 );
	#endif
	#ifdef ENVMAP_BLENDING_MULTIPLY
		outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_MIX )
		outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_ADD )
		outgoingLight += envColor.xyz * specularStrength * reflectivity;
	#endif
#endif`,Tk=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Ak=`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,Ck=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Rk=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,Pk=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Dk=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Lk=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Uk=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,kk=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( texture2D( gradientMap, coord ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,Nk=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Ik=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Fk=`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Ok=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
#if defined( USE_LIGHT_PROBES )
	uniform vec3 lightProbe[ 9 ];
#endif
vec3 shGetIrradianceAt( in vec3 normal, in vec3 shCoefficients[ 9 ] ) {
	float x = normal.x, y = normal.y, z = normal.z;
	vec3 result = shCoefficients[ 0 ] * 0.886227;
	result += shCoefficients[ 1 ] * 2.0 * 0.511664 * y;
	result += shCoefficients[ 2 ] * 2.0 * 0.511664 * z;
	result += shCoefficients[ 3 ] * 2.0 * 0.511664 * x;
	result += shCoefficients[ 4 ] * 2.0 * 0.429043 * x * y;
	result += shCoefficients[ 5 ] * 2.0 * 0.429043 * y * z;
	result += shCoefficients[ 6 ] * ( 0.743125 * z * z - 0.247708 );
	result += shCoefficients[ 7 ] * 2.0 * 0.429043 * x * z;
	result += shCoefficients[ 8 ] * 0.429043 * ( x * x - y * y );
	return result;
}
vec3 getLightProbeIrradiance( const in vec3 lightProbe[ 9 ], const in vec3 normal ) {
	vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
	vec3 irradiance = shGetIrradianceAt( worldNormal, lightProbe );
	return irradiance;
}
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
#endif`,zk=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * worldNormal, 1.0 );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, roughness * roughness) );
			reflectVec = inverseTransformDirection( reflectVec, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * reflectVec, roughness );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_CUBE_UV
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
#endif`,Bk=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Vk=`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Hk=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Gk=`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Wk=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb * ( 1.0 - metalnessFactor );
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.0525 );material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = mix( min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = mix( vec3( 0.04 ), diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.0525 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.07, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,jk=`struct PhysicalMaterial {
	vec3 diffuseColor;
	float roughness;
	vec3 specularColor;
	float specularF90;
	float dispersion;
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		float v = 0.5 / ( gv + gl );
		return saturate(v);
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = material.clearcoatRoughness;
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColor;
	float f90 = material.specularF90;
	float roughness = material.roughness;
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float V = V_GGX_SmithCorrelated_Anisotropic( material.alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( material.alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transposeMat3( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float a = roughness < 0.25 ? -339.2 * r2 + 161.4 * roughness - 25.9 : -8.48 * r2 + 14.3 * roughness - 9.95;
	float b = roughness < 0.25 ? 44.0 * r2 - 23.7 * roughness + 3.26 : 1.97 * r2 - 3.27 * roughness + 0.72;
	float DG = exp( a * dotNV + b ) + ( roughness < 0.25 ? 0.0 : 0.1 * ( roughness - 0.25 ) );
	return saturate( DG * RECIPROCAL_PI );
}
vec2 DFGApprox( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	const vec4 c0 = vec4( - 1, - 0.0275, - 0.572, 0.022 );
	const vec4 c1 = vec4( 1, 0.0425, 1.04, - 0.04 );
	vec4 r = roughness * c0 + c1;
	float a004 = min( r.x * r.x, exp2( - 9.28 * dotNV ) ) * r.x + r.y;
	vec2 fab = vec2( - 1.04, 1.04 ) * a004 + r.zw;
	return fab;
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColor * t2.x + ( vec3( 1.0 ) - material.specularColor ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseColor * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
	#endif
	reflectedLight.directSpecular += irradiance * BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
	#endif
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.iridescence, material.iridescenceFresnel, material.roughness, singleScattering, multiScattering );
	#else
		computeMultiscattering( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.roughness, singleScattering, multiScattering );
	#endif
	vec3 totalScattering = singleScattering + multiScattering;
	vec3 diffuse = material.diffuseColor * ( 1.0 - max( max( totalScattering.r, totalScattering.g ), totalScattering.b ) );
	reflectedLight.indirectSpecular += radiance * singleScattering;
	reflectedLight.indirectSpecular += multiScattering * cosineWeightedIrradiance;
	reflectedLight.indirectDiffuse += diffuse * cosineWeightedIrradiance;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,Xk=`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		material.iridescenceFresnel = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		material.iridescenceF0 = Schlick_to_F0( material.iridescenceFresnel, 1.0, dotNVi );
	}
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 iblIrradiance = vec3( 0.0 );
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if defined( USE_LIGHT_PROBES )
		irradiance += getLightProbeIrradiance( lightProbe, geometryNormal );
	#endif
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,$k=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD ) && defined( ENVMAP_TYPE_CUBE_UV )
		iblIrradiance += getIBLIrradiance( geometryNormal );
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		radiance += getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		radiance += getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,Yk=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Kk=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,qk=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Zk=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Qk=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Jk=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,eN=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,tN=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,nN=`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,iN=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,rN=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,sN=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,oN=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,aN=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,lN=`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,cN=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,uN=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,dN=`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,fN=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,hN=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,pN=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,mN=`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,gN=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,vN=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,xN=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,yN=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,_N=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,SN=`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return depth * ( near - far ) - near;
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return ( near * far ) / ( ( far - near ) * depth - far );
}`,wN=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,EN=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,MN=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,bN=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,TN=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,AN=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,CN=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform sampler2D pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	float texture2DCompare( sampler2D depths, vec2 uv, float compare ) {
		return step( compare, unpackRGBAToDepth( texture2D( depths, uv ) ) );
	}
	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {
		return unpackRGBATo2Half( texture2D( shadow, uv ) );
	}
	float VSMShadow (sampler2D shadow, vec2 uv, float compare ){
		float occlusion = 1.0;
		vec2 distribution = texture2DDistribution( shadow, uv );
		float hard_shadow = step( compare , distribution.x );
		if (hard_shadow != 1.0 ) {
			float distance = compare - distribution.x ;
			float variance = max( 0.00000, distribution.y * distribution.y );
			float softness_probability = variance / (variance + distance * distance );			softness_probability = clamp( ( softness_probability - 0.3 ) / ( 0.95 - 0.3 ), 0.0, 1.0 );			occlusion = clamp( max( hard_shadow, softness_probability ), 0.0, 1.0 );
		}
		return occlusion;
	}
	float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
		float shadow = 1.0;
		shadowCoord.xyz /= shadowCoord.w;
		shadowCoord.z += shadowBias;
		bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
		bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
		if ( frustumTest ) {
		#if defined( SHADOWMAP_TYPE_PCF )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx0 = - texelSize.x * shadowRadius;
			float dy0 = - texelSize.y * shadowRadius;
			float dx1 = + texelSize.x * shadowRadius;
			float dy1 = + texelSize.y * shadowRadius;
			float dx2 = dx0 / 2.0;
			float dy2 = dy0 / 2.0;
			float dx3 = dx1 / 2.0;
			float dy3 = dy1 / 2.0;
			shadow = (
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy1 ), shadowCoord.z )
			) * ( 1.0 / 17.0 );
		#elif defined( SHADOWMAP_TYPE_PCF_SOFT )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx = texelSize.x;
			float dy = texelSize.y;
			vec2 uv = shadowCoord.xy;
			vec2 f = fract( uv * shadowMapSize + 0.5 );
			uv -= f * texelSize;
			shadow = (
				texture2DCompare( shadowMap, uv, shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( dx, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( 0.0, dy ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + texelSize, shadowCoord.z ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, 0.0 ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 0.0 ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, dy ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( 0.0, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 0.0, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( texture2DCompare( shadowMap, uv + vec2( dx, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( dx, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( mix( texture2DCompare( shadowMap, uv + vec2( -dx, -dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, -dy ), shadowCoord.z ),
						  f.x ),
					 mix( texture2DCompare( shadowMap, uv + vec2( -dx, 2.0 * dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 2.0 * dy ), shadowCoord.z ),
						  f.x ),
					 f.y )
			) * ( 1.0 / 9.0 );
		#elif defined( SHADOWMAP_TYPE_VSM )
			shadow = VSMShadow( shadowMap, shadowCoord.xy, shadowCoord.z );
		#else
			shadow = texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z );
		#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	vec2 cubeToUV( vec3 v, float texelSizeY ) {
		vec3 absV = abs( v );
		float scaleToCube = 1.0 / max( absV.x, max( absV.y, absV.z ) );
		absV *= scaleToCube;
		v *= scaleToCube * ( 1.0 - 2.0 * texelSizeY );
		vec2 planar = v.xy;
		float almostATexel = 1.5 * texelSizeY;
		float almostOne = 1.0 - almostATexel;
		if ( absV.z >= almostOne ) {
			if ( v.z > 0.0 )
				planar.x = 4.0 - v.x;
		} else if ( absV.x >= almostOne ) {
			float signX = sign( v.x );
			planar.x = v.z * signX + 2.0 * signX;
		} else if ( absV.y >= almostOne ) {
			float signY = sign( v.y );
			planar.x = v.x + 2.0 * signY + 2.0;
			planar.y = v.z * signY - 2.0;
		}
		return vec2( 0.125, 0.25 ) * planar + vec2( 0.375, 0.75 );
	}
	float getPointShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		
		float lightToPositionLength = length( lightToPosition );
		if ( lightToPositionLength - shadowCameraFar <= 0.0 && lightToPositionLength - shadowCameraNear >= 0.0 ) {
			float dp = ( lightToPositionLength - shadowCameraNear ) / ( shadowCameraFar - shadowCameraNear );			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			vec2 texelSize = vec2( 1.0 ) / ( shadowMapSize * vec2( 4.0, 2.0 ) );
			#if defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_PCF_SOFT ) || defined( SHADOWMAP_TYPE_VSM )
				vec2 offset = vec2( - 1, 1 ) * shadowRadius * texelSize.y;
				shadow = (
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxx, texelSize.y ), dp )
				) * ( 1.0 / 9.0 );
			#else
				shadow = texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp );
			#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
#endif`,RN=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,PN=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	vec3 shadowWorldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,DN=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,LN=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,UN=`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,kN=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,NN=`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,IN=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,FN=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,ON=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,zN=`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,BN=`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = inverseTransformDirection( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseColor, material.specularColor, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,VN=`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
		
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
		
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		
		#else
		
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,HN=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,GN=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,WN=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,jN=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const XN=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,$N=`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,YN=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,KN=`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float flipEnvMap;
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, backgroundRotation * vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, backgroundRotation * vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,qN=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,ZN=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,QN=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,JN=`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	float fragCoordZ = 0.5 * vHighPrecisionZW[0] / vHighPrecisionZW[1] + 0.5;
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,e3=`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,t3=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main () {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = packDepthToRGBA( dist );
}`,n3=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,i3=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,r3=`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,s3=`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,o3=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,a3=`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,l3=`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,c3=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,u3=`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,d3=`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,f3=`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,h3=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <packing>
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( packNormalToRGB( normal ), diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,p3=`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,m3=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,g3=`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,v3=`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <cube_uv_reflection_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
		float sheenEnergyComp = 1.0 - 0.157 * max3( material.sheenColor );
		outgoingLight = outgoingLight * sheenEnergyComp + sheenSpecularDirect + sheenSpecularIndirect;
	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,x3=`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,y3=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,_3=`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,S3=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,w3=`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,E3=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <packing>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,M3=`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,b3=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,Ye={alphahash_fragment:$U,alphahash_pars_fragment:YU,alphamap_fragment:KU,alphamap_pars_fragment:qU,alphatest_fragment:ZU,alphatest_pars_fragment:QU,aomap_fragment:JU,aomap_pars_fragment:ek,batching_pars_vertex:tk,batching_vertex:nk,begin_vertex:ik,beginnormal_vertex:rk,bsdfs:sk,iridescence_fragment:ok,bumpmap_pars_fragment:ak,clipping_planes_fragment:lk,clipping_planes_pars_fragment:ck,clipping_planes_pars_vertex:uk,clipping_planes_vertex:dk,color_fragment:fk,color_pars_fragment:hk,color_pars_vertex:pk,color_vertex:mk,common:gk,cube_uv_reflection_fragment:vk,defaultnormal_vertex:xk,displacementmap_pars_vertex:yk,displacementmap_vertex:_k,emissivemap_fragment:Sk,emissivemap_pars_fragment:wk,colorspace_fragment:Ek,colorspace_pars_fragment:Mk,envmap_fragment:bk,envmap_common_pars_fragment:Tk,envmap_pars_fragment:Ak,envmap_pars_vertex:Ck,envmap_physical_pars_fragment:zk,envmap_vertex:Rk,fog_vertex:Pk,fog_pars_vertex:Dk,fog_fragment:Lk,fog_pars_fragment:Uk,gradientmap_pars_fragment:kk,lightmap_pars_fragment:Nk,lights_lambert_fragment:Ik,lights_lambert_pars_fragment:Fk,lights_pars_begin:Ok,lights_toon_fragment:Bk,lights_toon_pars_fragment:Vk,lights_phong_fragment:Hk,lights_phong_pars_fragment:Gk,lights_physical_fragment:Wk,lights_physical_pars_fragment:jk,lights_fragment_begin:Xk,lights_fragment_maps:$k,lights_fragment_end:Yk,logdepthbuf_fragment:Kk,logdepthbuf_pars_fragment:qk,logdepthbuf_pars_vertex:Zk,logdepthbuf_vertex:Qk,map_fragment:Jk,map_pars_fragment:eN,map_particle_fragment:tN,map_particle_pars_fragment:nN,metalnessmap_fragment:iN,metalnessmap_pars_fragment:rN,morphinstance_vertex:sN,morphcolor_vertex:oN,morphnormal_vertex:aN,morphtarget_pars_vertex:lN,morphtarget_vertex:cN,normal_fragment_begin:uN,normal_fragment_maps:dN,normal_pars_fragment:fN,normal_pars_vertex:hN,normal_vertex:pN,normalmap_pars_fragment:mN,clearcoat_normal_fragment_begin:gN,clearcoat_normal_fragment_maps:vN,clearcoat_pars_fragment:xN,iridescence_pars_fragment:yN,opaque_fragment:_N,packing:SN,premultiplied_alpha_fragment:wN,project_vertex:EN,dithering_fragment:MN,dithering_pars_fragment:bN,roughnessmap_fragment:TN,roughnessmap_pars_fragment:AN,shadowmap_pars_fragment:CN,shadowmap_pars_vertex:RN,shadowmap_vertex:PN,shadowmask_pars_fragment:DN,skinbase_vertex:LN,skinning_pars_vertex:UN,skinning_vertex:kN,skinnormal_vertex:NN,specularmap_fragment:IN,specularmap_pars_fragment:FN,tonemapping_fragment:ON,tonemapping_pars_fragment:zN,transmission_fragment:BN,transmission_pars_fragment:VN,uv_pars_fragment:HN,uv_pars_vertex:GN,uv_vertex:WN,worldpos_vertex:jN,background_vert:XN,background_frag:$N,backgroundCube_vert:YN,backgroundCube_frag:KN,cube_vert:qN,cube_frag:ZN,depth_vert:QN,depth_frag:JN,distanceRGBA_vert:e3,distanceRGBA_frag:t3,equirect_vert:n3,equirect_frag:i3,linedashed_vert:r3,linedashed_frag:s3,meshbasic_vert:o3,meshbasic_frag:a3,meshlambert_vert:l3,meshlambert_frag:c3,meshmatcap_vert:u3,meshmatcap_frag:d3,meshnormal_vert:f3,meshnormal_frag:h3,meshphong_vert:p3,meshphong_frag:m3,meshphysical_vert:g3,meshphysical_frag:v3,meshtoon_vert:x3,meshtoon_frag:y3,points_vert:_3,points_frag:S3,shadow_vert:w3,shadow_frag:E3,sprite_vert:M3,sprite_frag:b3},he={common:{diffuse:{value:new nt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Xe},alphaMap:{value:null},alphaMapTransform:{value:new Xe},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Xe}},envmap:{envMap:{value:null},envMapRotation:{value:new Xe},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Xe}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Xe}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Xe},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Xe},normalScale:{value:new st(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Xe},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Xe}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Xe}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Xe}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new nt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new nt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Xe},alphaTest:{value:0},uvTransform:{value:new Xe}},sprite:{diffuse:{value:new nt(16777215)},opacity:{value:1},center:{value:new st(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Xe},alphaMap:{value:null},alphaMapTransform:{value:new Xe},alphaTest:{value:0}}},li={basic:{uniforms:Qt([he.common,he.specularmap,he.envmap,he.aomap,he.lightmap,he.fog]),vertexShader:Ye.meshbasic_vert,fragmentShader:Ye.meshbasic_frag},lambert:{uniforms:Qt([he.common,he.specularmap,he.envmap,he.aomap,he.lightmap,he.emissivemap,he.bumpmap,he.normalmap,he.displacementmap,he.fog,he.lights,{emissive:{value:new nt(0)}}]),vertexShader:Ye.meshlambert_vert,fragmentShader:Ye.meshlambert_frag},phong:{uniforms:Qt([he.common,he.specularmap,he.envmap,he.aomap,he.lightmap,he.emissivemap,he.bumpmap,he.normalmap,he.displacementmap,he.fog,he.lights,{emissive:{value:new nt(0)},specular:{value:new nt(1118481)},shininess:{value:30}}]),vertexShader:Ye.meshphong_vert,fragmentShader:Ye.meshphong_frag},standard:{uniforms:Qt([he.common,he.envmap,he.aomap,he.lightmap,he.emissivemap,he.bumpmap,he.normalmap,he.displacementmap,he.roughnessmap,he.metalnessmap,he.fog,he.lights,{emissive:{value:new nt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Ye.meshphysical_vert,fragmentShader:Ye.meshphysical_frag},toon:{uniforms:Qt([he.common,he.aomap,he.lightmap,he.emissivemap,he.bumpmap,he.normalmap,he.displacementmap,he.gradientmap,he.fog,he.lights,{emissive:{value:new nt(0)}}]),vertexShader:Ye.meshtoon_vert,fragmentShader:Ye.meshtoon_frag},matcap:{uniforms:Qt([he.common,he.bumpmap,he.normalmap,he.displacementmap,he.fog,{matcap:{value:null}}]),vertexShader:Ye.meshmatcap_vert,fragmentShader:Ye.meshmatcap_frag},points:{uniforms:Qt([he.points,he.fog]),vertexShader:Ye.points_vert,fragmentShader:Ye.points_frag},dashed:{uniforms:Qt([he.common,he.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Ye.linedashed_vert,fragmentShader:Ye.linedashed_frag},depth:{uniforms:Qt([he.common,he.displacementmap]),vertexShader:Ye.depth_vert,fragmentShader:Ye.depth_frag},normal:{uniforms:Qt([he.common,he.bumpmap,he.normalmap,he.displacementmap,{opacity:{value:1}}]),vertexShader:Ye.meshnormal_vert,fragmentShader:Ye.meshnormal_frag},sprite:{uniforms:Qt([he.sprite,he.fog]),vertexShader:Ye.sprite_vert,fragmentShader:Ye.sprite_frag},background:{uniforms:{uvTransform:{value:new Xe},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Ye.background_vert,fragmentShader:Ye.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Xe}},vertexShader:Ye.backgroundCube_vert,fragmentShader:Ye.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Ye.cube_vert,fragmentShader:Ye.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Ye.equirect_vert,fragmentShader:Ye.equirect_frag},distanceRGBA:{uniforms:Qt([he.common,he.displacementmap,{referencePosition:{value:new Z},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Ye.distanceRGBA_vert,fragmentShader:Ye.distanceRGBA_frag},shadow:{uniforms:Qt([he.lights,he.fog,{color:{value:new nt(0)},opacity:{value:1}}]),vertexShader:Ye.shadow_vert,fragmentShader:Ye.shadow_frag}};li.physical={uniforms:Qt([li.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Xe},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Xe},clearcoatNormalScale:{value:new st(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Xe},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Xe},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Xe},sheen:{value:0},sheenColor:{value:new nt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Xe},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Xe},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Xe},transmissionSamplerSize:{value:new st},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Xe},attenuationDistance:{value:0},attenuationColor:{value:new nt(0)},specularColor:{value:new nt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Xe},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Xe},anisotropyVector:{value:new st},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Xe}}]),vertexShader:Ye.meshphysical_vert,fragmentShader:Ye.meshphysical_frag};const Kl={r:0,b:0,g:0},Hr=new Gi,T3=new Mt;function A3(t,e,n,i,r,s,o){const a=new nt(0);let l=s===!0?0:1,c,u,d=null,f=0,p=null;function g(x){let v=x.isScene===!0?x.background:null;return v&&v.isTexture&&(v=(x.backgroundBlurriness>0?n:e).get(v)),v}function y(x){let v=!1;const _=g(x);_===null?h(a,l):_&&_.isColor&&(h(_,1),v=!0);const D=t.xr.getEnvironmentBlendMode();D==="additive"?i.buffers.color.setClear(0,0,0,1,o):D==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,o),(t.autoClear||v)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil))}function m(x,v){const _=g(v);_&&(_.isCubeTexture||_.mapping===Gu)?(u===void 0&&(u=new Ui(new ol(1,1,1),new Wi({name:"BackgroundCubeMaterial",uniforms:Mo(li.backgroundCube.uniforms),vertexShader:li.backgroundCube.vertexShader,fragmentShader:li.backgroundCube.fragmentShader,side:pn,depthTest:!1,depthWrite:!1,fog:!1})),u.geometry.deleteAttribute("normal"),u.geometry.deleteAttribute("uv"),u.onBeforeRender=function(D,M,b){this.matrixWorld.copyPosition(b.matrixWorld)},Object.defineProperty(u.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(u)),Hr.copy(v.backgroundRotation),Hr.x*=-1,Hr.y*=-1,Hr.z*=-1,_.isCubeTexture&&_.isRenderTargetTexture===!1&&(Hr.y*=-1,Hr.z*=-1),u.material.uniforms.envMap.value=_,u.material.uniforms.flipEnvMap.value=_.isCubeTexture&&_.isRenderTargetTexture===!1?-1:1,u.material.uniforms.backgroundBlurriness.value=v.backgroundBlurriness,u.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,u.material.uniforms.backgroundRotation.value.setFromMatrix4(T3.makeRotationFromEuler(Hr)),u.material.toneMapped=Je.getTransfer(_.colorSpace)!==lt,(d!==_||f!==_.version||p!==t.toneMapping)&&(u.material.needsUpdate=!0,d=_,f=_.version,p=t.toneMapping),u.layers.enableAll(),x.unshift(u,u.geometry,u.material,0,0,null)):_&&_.isTexture&&(c===void 0&&(c=new Ui(new Xu(2,2),new Wi({name:"BackgroundMaterial",uniforms:Mo(li.background.uniforms),vertexShader:li.background.vertexShader,fragmentShader:li.background.fragmentShader,side:Dr,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(c)),c.material.uniforms.t2D.value=_,c.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,c.material.toneMapped=Je.getTransfer(_.colorSpace)!==lt,_.matrixAutoUpdate===!0&&_.updateMatrix(),c.material.uniforms.uvTransform.value.copy(_.matrix),(d!==_||f!==_.version||p!==t.toneMapping)&&(c.material.needsUpdate=!0,d=_,f=_.version,p=t.toneMapping),c.layers.enableAll(),x.unshift(c,c.geometry,c.material,0,0,null))}function h(x,v){x.getRGB(Kl,xw(t)),i.buffers.color.setClear(Kl.r,Kl.g,Kl.b,v,o)}return{getClearColor:function(){return a},setClearColor:function(x,v=1){a.set(x),l=v,h(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(x){l=x,h(a,l)},render:y,addToRenderList:m}}function C3(t,e){const n=t.getParameter(t.MAX_VERTEX_ATTRIBS),i={},r=f(null);let s=r,o=!1;function a(w,A,I,N,z){let G=!1;const O=d(N,I,A);s!==O&&(s=O,c(s.object)),G=p(w,N,I,z),G&&g(w,N,I,z),z!==null&&e.update(z,t.ELEMENT_ARRAY_BUFFER),(G||o)&&(o=!1,_(w,A,I,N),z!==null&&t.bindBuffer(t.ELEMENT_ARRAY_BUFFER,e.get(z).buffer))}function l(){return t.createVertexArray()}function c(w){return t.bindVertexArray(w)}function u(w){return t.deleteVertexArray(w)}function d(w,A,I){const N=I.wireframe===!0;let z=i[w.id];z===void 0&&(z={},i[w.id]=z);let G=z[A.id];G===void 0&&(G={},z[A.id]=G);let O=G[N];return O===void 0&&(O=f(l()),G[N]=O),O}function f(w){const A=[],I=[],N=[];for(let z=0;z<n;z++)A[z]=0,I[z]=0,N[z]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:A,enabledAttributes:I,attributeDivisors:N,object:w,attributes:{},index:null}}function p(w,A,I,N){const z=s.attributes,G=A.attributes;let O=0;const k=I.getAttributes();for(const U in k)if(k[U].location>=0){const Y=z[U];let $=G[U];if($===void 0&&(U==="instanceMatrix"&&w.instanceMatrix&&($=w.instanceMatrix),U==="instanceColor"&&w.instanceColor&&($=w.instanceColor)),Y===void 0||Y.attribute!==$||$&&Y.data!==$.data)return!0;O++}return s.attributesNum!==O||s.index!==N}function g(w,A,I,N){const z={},G=A.attributes;let O=0;const k=I.getAttributes();for(const U in k)if(k[U].location>=0){let Y=G[U];Y===void 0&&(U==="instanceMatrix"&&w.instanceMatrix&&(Y=w.instanceMatrix),U==="instanceColor"&&w.instanceColor&&(Y=w.instanceColor));const $={};$.attribute=Y,Y&&Y.data&&($.data=Y.data),z[U]=$,O++}s.attributes=z,s.attributesNum=O,s.index=N}function y(){const w=s.newAttributes;for(let A=0,I=w.length;A<I;A++)w[A]=0}function m(w){h(w,0)}function h(w,A){const I=s.newAttributes,N=s.enabledAttributes,z=s.attributeDivisors;I[w]=1,N[w]===0&&(t.enableVertexAttribArray(w),N[w]=1),z[w]!==A&&(t.vertexAttribDivisor(w,A),z[w]=A)}function x(){const w=s.newAttributes,A=s.enabledAttributes;for(let I=0,N=A.length;I<N;I++)A[I]!==w[I]&&(t.disableVertexAttribArray(I),A[I]=0)}function v(w,A,I,N,z,G,O){O===!0?t.vertexAttribIPointer(w,A,I,z,G):t.vertexAttribPointer(w,A,I,N,z,G)}function _(w,A,I,N){y();const z=N.attributes,G=I.getAttributes(),O=A.defaultAttributeValues;for(const k in G){const U=G[k];if(U.location>=0){let j=z[k];if(j===void 0&&(k==="instanceMatrix"&&w.instanceMatrix&&(j=w.instanceMatrix),k==="instanceColor"&&w.instanceColor&&(j=w.instanceColor)),j!==void 0){const Y=j.normalized,$=j.itemSize,ae=e.get(j);if(ae===void 0)continue;const Ce=ae.buffer,Q=ae.type,re=ae.bytesPerElement,fe=Q===t.INT||Q===t.UNSIGNED_INT||j.gpuType===Hm;if(j.isInterleavedBufferAttribute){const le=j.data,Re=le.stride,Ue=j.offset;if(le.isInstancedInterleavedBuffer){for(let Fe=0;Fe<U.locationSize;Fe++)h(U.location+Fe,le.meshPerAttribute);w.isInstancedMesh!==!0&&N._maxInstanceCount===void 0&&(N._maxInstanceCount=le.meshPerAttribute*le.count)}else for(let Fe=0;Fe<U.locationSize;Fe++)m(U.location+Fe);t.bindBuffer(t.ARRAY_BUFFER,Ce);for(let Fe=0;Fe<U.locationSize;Fe++)v(U.location+Fe,$/U.locationSize,Q,Y,Re*re,(Ue+$/U.locationSize*Fe)*re,fe)}else{if(j.isInstancedBufferAttribute){for(let le=0;le<U.locationSize;le++)h(U.location+le,j.meshPerAttribute);w.isInstancedMesh!==!0&&N._maxInstanceCount===void 0&&(N._maxInstanceCount=j.meshPerAttribute*j.count)}else for(let le=0;le<U.locationSize;le++)m(U.location+le);t.bindBuffer(t.ARRAY_BUFFER,Ce);for(let le=0;le<U.locationSize;le++)v(U.location+le,$/U.locationSize,Q,Y,$*re,$/U.locationSize*le*re,fe)}}else if(O!==void 0){const Y=O[k];if(Y!==void 0)switch(Y.length){case 2:t.vertexAttrib2fv(U.location,Y);break;case 3:t.vertexAttrib3fv(U.location,Y);break;case 4:t.vertexAttrib4fv(U.location,Y);break;default:t.vertexAttrib1fv(U.location,Y)}}}}x()}function D(){R();for(const w in i){const A=i[w];for(const I in A){const N=A[I];for(const z in N)u(N[z].object),delete N[z];delete A[I]}delete i[w]}}function M(w){if(i[w.id]===void 0)return;const A=i[w.id];for(const I in A){const N=A[I];for(const z in N)u(N[z].object),delete N[z];delete A[I]}delete i[w.id]}function b(w){for(const A in i){const I=i[A];if(I[w.id]===void 0)continue;const N=I[w.id];for(const z in N)u(N[z].object),delete N[z];delete I[w.id]}}function R(){S(),o=!0,s!==r&&(s=r,c(s.object))}function S(){r.geometry=null,r.program=null,r.wireframe=!1}return{setup:a,reset:R,resetDefaultState:S,dispose:D,releaseStatesOfGeometry:M,releaseStatesOfProgram:b,initAttributes:y,enableAttribute:m,disableUnusedAttributes:x}}function R3(t,e,n){let i;function r(c){i=c}function s(c,u){t.drawArrays(i,c,u),n.update(u,i,1)}function o(c,u,d){d!==0&&(t.drawArraysInstanced(i,c,u,d),n.update(u,i,d))}function a(c,u,d){if(d===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,c,0,u,0,d);let p=0;for(let g=0;g<d;g++)p+=u[g];n.update(p,i,1)}function l(c,u,d,f){if(d===0)return;const p=e.get("WEBGL_multi_draw");if(p===null)for(let g=0;g<c.length;g++)o(c[g],u[g],f[g]);else{p.multiDrawArraysInstancedWEBGL(i,c,0,u,0,f,0,d);let g=0;for(let y=0;y<d;y++)g+=u[y]*f[y];n.update(g,i,1)}}this.setMode=r,this.render=s,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=l}function P3(t,e,n,i){let r;function s(){if(r!==void 0)return r;if(e.has("EXT_texture_filter_anisotropic")===!0){const b=e.get("EXT_texture_filter_anisotropic");r=t.getParameter(b.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else r=0;return r}function o(b){return!(b!==Zn&&i.convert(b)!==t.getParameter(t.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(b){const R=b===tl&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(b!==Hi&&i.convert(b)!==t.getParameter(t.IMPLEMENTATION_COLOR_READ_TYPE)&&b!==Di&&!R)}function l(b){if(b==="highp"){if(t.getShaderPrecisionFormat(t.VERTEX_SHADER,t.HIGH_FLOAT).precision>0&&t.getShaderPrecisionFormat(t.FRAGMENT_SHADER,t.HIGH_FLOAT).precision>0)return"highp";b="mediump"}return b==="mediump"&&t.getShaderPrecisionFormat(t.VERTEX_SHADER,t.MEDIUM_FLOAT).precision>0&&t.getShaderPrecisionFormat(t.FRAGMENT_SHADER,t.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=n.precision!==void 0?n.precision:"highp";const u=l(c);u!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",u,"instead."),c=u);const d=n.logarithmicDepthBuffer===!0,f=n.reverseDepthBuffer===!0&&e.has("EXT_clip_control"),p=t.getParameter(t.MAX_TEXTURE_IMAGE_UNITS),g=t.getParameter(t.MAX_VERTEX_TEXTURE_IMAGE_UNITS),y=t.getParameter(t.MAX_TEXTURE_SIZE),m=t.getParameter(t.MAX_CUBE_MAP_TEXTURE_SIZE),h=t.getParameter(t.MAX_VERTEX_ATTRIBS),x=t.getParameter(t.MAX_VERTEX_UNIFORM_VECTORS),v=t.getParameter(t.MAX_VARYING_VECTORS),_=t.getParameter(t.MAX_FRAGMENT_UNIFORM_VECTORS),D=g>0,M=t.getParameter(t.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:d,reverseDepthBuffer:f,maxTextures:p,maxVertexTextures:g,maxTextureSize:y,maxCubemapSize:m,maxAttributes:h,maxVertexUniforms:x,maxVaryings:v,maxFragmentUniforms:_,vertexTextures:D,maxSamples:M}}function D3(t){const e=this;let n=null,i=0,r=!1,s=!1;const o=new ar,a=new Xe,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(d,f){const p=d.length!==0||f||i!==0||r;return r=f,i=d.length,p},this.beginShadows=function(){s=!0,u(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(d,f){n=u(d,f,0)},this.setState=function(d,f,p){const g=d.clippingPlanes,y=d.clipIntersection,m=d.clipShadows,h=t.get(d);if(!r||g===null||g.length===0||s&&!m)s?u(null):c();else{const x=s?0:i,v=x*4;let _=h.clippingState||null;l.value=_,_=u(g,f,v,p);for(let D=0;D!==v;++D)_[D]=n[D];h.clippingState=_,this.numIntersection=y?this.numPlanes:0,this.numPlanes+=x}};function c(){l.value!==n&&(l.value=n,l.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function u(d,f,p,g){const y=d!==null?d.length:0;let m=null;if(y!==0){if(m=l.value,g!==!0||m===null){const h=p+y*4,x=f.matrixWorldInverse;a.getNormalMatrix(x),(m===null||m.length<h)&&(m=new Float32Array(h));for(let v=0,_=p;v!==y;++v,_+=4)o.copy(d[v]).applyMatrix4(x,a),o.normal.toArray(m,_),m[_+3]=o.constant}l.value=m,l.needsUpdate=!0}return e.numPlanes=y,e.numIntersection=0,m}}function L3(t){let e=new WeakMap;function n(o,a){return a===Uh?o.mapping=_o:a===kh&&(o.mapping=So),o}function i(o){if(o&&o.isTexture){const a=o.mapping;if(a===Uh||a===kh)if(e.has(o)){const l=e.get(o).texture;return n(l,o.mapping)}else{const l=o.image;if(l&&l.height>0){const c=new GU(l.height);return c.fromEquirectangularTexture(t,o),e.set(o,c),o.addEventListener("dispose",r),n(c.texture,o.mapping)}else return null}}return o}function r(o){const a=o.target;a.removeEventListener("dispose",r);const l=e.get(a);l!==void 0&&(e.delete(a),l.dispose())}function s(){e=new WeakMap}return{get:i,dispose:s}}class U3 extends yw{constructor(e=-1,n=1,i=1,r=-1,s=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=n,this.top=i,this.bottom=r,this.near=s,this.far=o,this.updateProjectionMatrix()}copy(e,n){return super.copy(e,n),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,n,i,r,s,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=n,this.view.offsetX=i,this.view.offsetY=r,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),n=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,r=(this.top+this.bottom)/2;let s=i-e,o=i+e,a=r+n,l=r-n;if(this.view!==null&&this.view.enabled){const c=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=c*this.view.offsetX,o=s+c*this.view.width,a-=u*this.view.offsetY,l=a-u*this.view.height}this.projectionMatrix.makeOrthographic(s,o,a,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const n=super.toJSON(e);return n.object.zoom=this.zoom,n.object.left=this.left,n.object.right=this.right,n.object.top=this.top,n.object.bottom=this.bottom,n.object.near=this.near,n.object.far=this.far,this.view!==null&&(n.object.view=Object.assign({},this.view)),n}}const Qs=4,ix=[.125,.215,.35,.446,.526,.582],Qr=20,sf=new U3,rx=new nt;let of=null,af=0,lf=0,cf=!1;const qr=(1+Math.sqrt(5))/2,Ns=1/qr,sx=[new Z(-qr,Ns,0),new Z(qr,Ns,0),new Z(-Ns,0,qr),new Z(Ns,0,qr),new Z(0,qr,-Ns),new Z(0,qr,Ns),new Z(-1,1,-1),new Z(1,1,-1),new Z(-1,1,1),new Z(1,1,1)];class ox{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,n=0,i=.1,r=100){of=this._renderer.getRenderTarget(),af=this._renderer.getActiveCubeFace(),lf=this._renderer.getActiveMipmapLevel(),cf=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);const s=this._allocateTargets();return s.depthBuffer=!0,this._sceneToCubeUV(e,i,r,s),n>0&&this._blur(s,0,0,n),this._applyPMREM(s),this._cleanup(s),s}fromEquirectangular(e,n=null){return this._fromTexture(e,n)}fromCubemap(e,n=null){return this._fromTexture(e,n)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=cx(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=lx(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(of,af,lf),this._renderer.xr.enabled=cf,e.scissorTest=!1,ql(e,0,0,e.width,e.height)}_fromTexture(e,n){e.mapping===_o||e.mapping===So?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),of=this._renderer.getRenderTarget(),af=this._renderer.getActiveCubeFace(),lf=this._renderer.getActiveMipmapLevel(),cf=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const i=n||this._allocateTargets();return this._textureToCubeUV(e,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){const e=3*Math.max(this._cubeSize,112),n=4*this._cubeSize,i={magFilter:qn,minFilter:qn,generateMipmaps:!1,type:tl,format:Zn,colorSpace:Po,depthBuffer:!1},r=ax(e,n,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==n){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=ax(e,n,i);const{_lodMax:s}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=k3(s)),this._blurMaterial=N3(s,e,n)}return r}_compileMaterial(e){const n=new Ui(this._lodPlanes[0],e);this._renderer.compile(n,sf)}_sceneToCubeUV(e,n,i,r){const a=new kn(90,1,n,i),l=[1,-1,1,1,1,1],c=[1,1,1,-1,-1,-1],u=this._renderer,d=u.autoClear,f=u.toneMapping;u.getClearColor(rx),u.toneMapping=Tr,u.autoClear=!1;const p=new mw({name:"PMREM.Background",side:pn,depthWrite:!1,depthTest:!1}),g=new Ui(new ol,p);let y=!1;const m=e.background;m?m.isColor&&(p.color.copy(m),e.background=null,y=!0):(p.color.copy(rx),y=!0);for(let h=0;h<6;h++){const x=h%3;x===0?(a.up.set(0,l[h],0),a.lookAt(c[h],0,0)):x===1?(a.up.set(0,0,l[h]),a.lookAt(0,c[h],0)):(a.up.set(0,l[h],0),a.lookAt(0,0,c[h]));const v=this._cubeSize;ql(r,x*v,h>2?v:0,v,v),u.setRenderTarget(r),y&&u.render(g,a),u.render(e,a)}g.geometry.dispose(),g.material.dispose(),u.toneMapping=f,u.autoClear=d,e.background=m}_textureToCubeUV(e,n){const i=this._renderer,r=e.mapping===_o||e.mapping===So;r?(this._cubemapMaterial===null&&(this._cubemapMaterial=cx()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=lx());const s=r?this._cubemapMaterial:this._equirectMaterial,o=new Ui(this._lodPlanes[0],s),a=s.uniforms;a.envMap.value=e;const l=this._cubeSize;ql(n,0,0,3*l,2*l),i.setRenderTarget(n),i.render(o,sf)}_applyPMREM(e){const n=this._renderer,i=n.autoClear;n.autoClear=!1;const r=this._lodPlanes.length;for(let s=1;s<r;s++){const o=Math.sqrt(this._sigmas[s]*this._sigmas[s]-this._sigmas[s-1]*this._sigmas[s-1]),a=sx[(r-s-1)%sx.length];this._blur(e,s-1,s,o,a)}n.autoClear=i}_blur(e,n,i,r,s){const o=this._pingPongRenderTarget;this._halfBlur(e,o,n,i,r,"latitudinal",s),this._halfBlur(o,e,i,i,r,"longitudinal",s)}_halfBlur(e,n,i,r,s,o,a){const l=this._renderer,c=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const u=3,d=new Ui(this._lodPlanes[r],c),f=c.uniforms,p=this._sizeLods[i]-1,g=isFinite(s)?Math.PI/(2*p):2*Math.PI/(2*Qr-1),y=s/g,m=isFinite(s)?1+Math.floor(u*y):Qr;m>Qr&&console.warn(`sigmaRadians, ${s}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${Qr}`);const h=[];let x=0;for(let b=0;b<Qr;++b){const R=b/y,S=Math.exp(-R*R/2);h.push(S),b===0?x+=S:b<m&&(x+=2*S)}for(let b=0;b<h.length;b++)h[b]=h[b]/x;f.envMap.value=e.texture,f.samples.value=m,f.weights.value=h,f.latitudinal.value=o==="latitudinal",a&&(f.poleAxis.value=a);const{_lodMax:v}=this;f.dTheta.value=g,f.mipInt.value=v-i;const _=this._sizeLods[r],D=3*_*(r>v-Qs?r-v+Qs:0),M=4*(this._cubeSize-_);ql(n,D,M,3*_,2*_),l.setRenderTarget(n),l.render(d,sf)}}function k3(t){const e=[],n=[],i=[];let r=t;const s=t-Qs+1+ix.length;for(let o=0;o<s;o++){const a=Math.pow(2,r);n.push(a);let l=1/a;o>t-Qs?l=ix[o-t+Qs-1]:o===0&&(l=0),i.push(l);const c=1/(a-2),u=-c,d=1+c,f=[u,u,d,u,d,d,u,u,d,d,u,d],p=6,g=6,y=3,m=2,h=1,x=new Float32Array(y*g*p),v=new Float32Array(m*g*p),_=new Float32Array(h*g*p);for(let M=0;M<p;M++){const b=M%3*2/3-1,R=M>2?0:-1,S=[b,R,0,b+2/3,R,0,b+2/3,R+1,0,b,R,0,b+2/3,R+1,0,b,R+1,0];x.set(S,y*g*M),v.set(f,m*g*M);const w=[M,M,M,M,M,M];_.set(w,h*g*M)}const D=new Xi;D.setAttribute("position",new Fn(x,y)),D.setAttribute("uv",new Fn(v,m)),D.setAttribute("faceIndex",new Fn(_,h)),e.push(D),r>Qs&&r--}return{lodPlanes:e,sizeLods:n,sigmas:i}}function ax(t,e,n){const i=new ms(t,e,n);return i.texture.mapping=Gu,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function ql(t,e,n,i,r){t.viewport.set(e,n,i,r),t.scissor.set(e,n,i,r)}function N3(t,e,n){const i=new Float32Array(Qr),r=new Z(0,1,0);return new Wi({name:"SphericalGaussianBlur",defines:{n:Qr,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/n,CUBEUV_MAX_MIP:`${t}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:r}},vertexShader:qm(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform int samples;
			uniform float weights[ n ];
			uniform bool latitudinal;
			uniform float dTheta;
			uniform float mipInt;
			uniform vec3 poleAxis;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			vec3 getSample( float theta, vec3 axis ) {

				float cosTheta = cos( theta );
				// Rodrigues' axis-angle rotation
				vec3 sampleDirection = vOutputDirection * cosTheta
					+ cross( axis, vOutputDirection ) * sin( theta )
					+ axis * dot( axis, vOutputDirection ) * ( 1.0 - cosTheta );

				return bilinearCubeUV( envMap, sampleDirection, mipInt );

			}

			void main() {

				vec3 axis = latitudinal ? poleAxis : cross( poleAxis, vOutputDirection );

				if ( all( equal( axis, vec3( 0.0 ) ) ) ) {

					axis = vec3( vOutputDirection.z, 0.0, - vOutputDirection.x );

				}

				axis = normalize( axis );

				gl_FragColor = vec4( 0.0, 0.0, 0.0, 1.0 );
				gl_FragColor.rgb += weights[ 0 ] * getSample( 0.0, axis );

				for ( int i = 1; i < n; i++ ) {

					if ( i >= samples ) {

						break;

					}

					float theta = dTheta * float( i );
					gl_FragColor.rgb += weights[ i ] * getSample( -1.0 * theta, axis );
					gl_FragColor.rgb += weights[ i ] * getSample( theta, axis );

				}

			}
		`,blending:br,depthTest:!1,depthWrite:!1})}function lx(){return new Wi({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:qm(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;

			#include <common>

			void main() {

				vec3 outputDirection = normalize( vOutputDirection );
				vec2 uv = equirectUv( outputDirection );

				gl_FragColor = vec4( texture2D ( envMap, uv ).rgb, 1.0 );

			}
		`,blending:br,depthTest:!1,depthWrite:!1})}function cx(){return new Wi({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:qm(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:br,depthTest:!1,depthWrite:!1})}function qm(){return`

		precision mediump float;
		precision mediump int;

		attribute float faceIndex;

		varying vec3 vOutputDirection;

		// RH coordinate system; PMREM face-indexing convention
		vec3 getDirection( vec2 uv, float face ) {

			uv = 2.0 * uv - 1.0;

			vec3 direction = vec3( uv, 1.0 );

			if ( face == 0.0 ) {

				direction = direction.zyx; // ( 1, v, u ) pos x

			} else if ( face == 1.0 ) {

				direction = direction.xzy;
				direction.xz *= -1.0; // ( -u, 1, -v ) pos y

			} else if ( face == 2.0 ) {

				direction.x *= -1.0; // ( -u, v, 1 ) pos z

			} else if ( face == 3.0 ) {

				direction = direction.zyx;
				direction.xz *= -1.0; // ( -1, v, -u ) neg x

			} else if ( face == 4.0 ) {

				direction = direction.xzy;
				direction.xy *= -1.0; // ( -u, -1, v ) neg y

			} else if ( face == 5.0 ) {

				direction.z *= -1.0; // ( u, v, -1 ) neg z

			}

			return direction;

		}

		void main() {

			vOutputDirection = getDirection( uv, faceIndex );
			gl_Position = vec4( position, 1.0 );

		}
	`}function I3(t){let e=new WeakMap,n=null;function i(a){if(a&&a.isTexture){const l=a.mapping,c=l===Uh||l===kh,u=l===_o||l===So;if(c||u){let d=e.get(a);const f=d!==void 0?d.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==f)return n===null&&(n=new ox(t)),d=c?n.fromEquirectangular(a,d):n.fromCubemap(a,d),d.texture.pmremVersion=a.pmremVersion,e.set(a,d),d.texture;if(d!==void 0)return d.texture;{const p=a.image;return c&&p&&p.height>0||u&&p&&r(p)?(n===null&&(n=new ox(t)),d=c?n.fromEquirectangular(a):n.fromCubemap(a),d.texture.pmremVersion=a.pmremVersion,e.set(a,d),a.addEventListener("dispose",s),d.texture):null}}}return a}function r(a){let l=0;const c=6;for(let u=0;u<c;u++)a[u]!==void 0&&l++;return l===c}function s(a){const l=a.target;l.removeEventListener("dispose",s);const c=e.get(l);c!==void 0&&(e.delete(l),c.dispose())}function o(){e=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:i,dispose:o}}function F3(t){const e={};function n(i){if(e[i]!==void 0)return e[i];let r;switch(i){case"WEBGL_depth_texture":r=t.getExtension("WEBGL_depth_texture")||t.getExtension("MOZ_WEBGL_depth_texture")||t.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":r=t.getExtension("EXT_texture_filter_anisotropic")||t.getExtension("MOZ_EXT_texture_filter_anisotropic")||t.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":r=t.getExtension("WEBGL_compressed_texture_s3tc")||t.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||t.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":r=t.getExtension("WEBGL_compressed_texture_pvrtc")||t.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:r=t.getExtension(i)}return e[i]=r,r}return{has:function(i){return n(i)!==null},init:function(){n("EXT_color_buffer_float"),n("WEBGL_clip_cull_distance"),n("OES_texture_float_linear"),n("EXT_color_buffer_half_float"),n("WEBGL_multisampled_render_to_texture"),n("WEBGL_render_shared_exponent")},get:function(i){const r=n(i);return r===null&&ra("THREE.WebGLRenderer: "+i+" extension not supported."),r}}}function O3(t,e,n,i){const r={},s=new WeakMap;function o(d){const f=d.target;f.index!==null&&e.remove(f.index);for(const g in f.attributes)e.remove(f.attributes[g]);for(const g in f.morphAttributes){const y=f.morphAttributes[g];for(let m=0,h=y.length;m<h;m++)e.remove(y[m])}f.removeEventListener("dispose",o),delete r[f.id];const p=s.get(f);p&&(e.remove(p),s.delete(f)),i.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,n.memory.geometries--}function a(d,f){return r[f.id]===!0||(f.addEventListener("dispose",o),r[f.id]=!0,n.memory.geometries++),f}function l(d){const f=d.attributes;for(const g in f)e.update(f[g],t.ARRAY_BUFFER);const p=d.morphAttributes;for(const g in p){const y=p[g];for(let m=0,h=y.length;m<h;m++)e.update(y[m],t.ARRAY_BUFFER)}}function c(d){const f=[],p=d.index,g=d.attributes.position;let y=0;if(p!==null){const x=p.array;y=p.version;for(let v=0,_=x.length;v<_;v+=3){const D=x[v+0],M=x[v+1],b=x[v+2];f.push(D,M,M,b,b,D)}}else if(g!==void 0){const x=g.array;y=g.version;for(let v=0,_=x.length/3-1;v<_;v+=3){const D=v+0,M=v+1,b=v+2;f.push(D,M,M,b,b,D)}}else return;const m=new(dw(f)?vw:gw)(f,1);m.version=y;const h=s.get(d);h&&e.remove(h),s.set(d,m)}function u(d){const f=s.get(d);if(f){const p=d.index;p!==null&&f.version<p.version&&c(d)}else c(d);return s.get(d)}return{get:a,update:l,getWireframeAttribute:u}}function z3(t,e,n){let i;function r(f){i=f}let s,o;function a(f){s=f.type,o=f.bytesPerElement}function l(f,p){t.drawElements(i,p,s,f*o),n.update(p,i,1)}function c(f,p,g){g!==0&&(t.drawElementsInstanced(i,p,s,f*o,g),n.update(p,i,g))}function u(f,p,g){if(g===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,p,0,s,f,0,g);let m=0;for(let h=0;h<g;h++)m+=p[h];n.update(m,i,1)}function d(f,p,g,y){if(g===0)return;const m=e.get("WEBGL_multi_draw");if(m===null)for(let h=0;h<f.length;h++)c(f[h]/o,p[h],y[h]);else{m.multiDrawElementsInstancedWEBGL(i,p,0,s,f,0,y,0,g);let h=0;for(let x=0;x<g;x++)h+=p[x]*y[x];n.update(h,i,1)}}this.setMode=r,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=u,this.renderMultiDrawInstances=d}function B3(t){const e={geometries:0,textures:0},n={frame:0,calls:0,triangles:0,points:0,lines:0};function i(s,o,a){switch(n.calls++,o){case t.TRIANGLES:n.triangles+=a*(s/3);break;case t.LINES:n.lines+=a*(s/2);break;case t.LINE_STRIP:n.lines+=a*(s-1);break;case t.LINE_LOOP:n.lines+=a*s;break;case t.POINTS:n.points+=a*s;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function r(){n.calls=0,n.triangles=0,n.points=0,n.lines=0}return{memory:e,render:n,programs:null,autoReset:!0,reset:r,update:i}}function V3(t,e,n){const i=new WeakMap,r=new Ct;function s(o,a,l){const c=o.morphTargetInfluences,u=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,d=u!==void 0?u.length:0;let f=i.get(a);if(f===void 0||f.count!==d){let w=function(){R.dispose(),i.delete(a),a.removeEventListener("dispose",w)};var p=w;f!==void 0&&f.texture.dispose();const g=a.morphAttributes.position!==void 0,y=a.morphAttributes.normal!==void 0,m=a.morphAttributes.color!==void 0,h=a.morphAttributes.position||[],x=a.morphAttributes.normal||[],v=a.morphAttributes.color||[];let _=0;g===!0&&(_=1),y===!0&&(_=2),m===!0&&(_=3);let D=a.attributes.position.count*_,M=1;D>e.maxTextureSize&&(M=Math.ceil(D/e.maxTextureSize),D=e.maxTextureSize);const b=new Float32Array(D*M*4*d),R=new hw(b,D,M,d);R.type=Di,R.needsUpdate=!0;const S=_*4;for(let A=0;A<d;A++){const I=h[A],N=x[A],z=v[A],G=D*M*4*A;for(let O=0;O<I.count;O++){const k=O*S;g===!0&&(r.fromBufferAttribute(I,O),b[G+k+0]=r.x,b[G+k+1]=r.y,b[G+k+2]=r.z,b[G+k+3]=0),y===!0&&(r.fromBufferAttribute(N,O),b[G+k+4]=r.x,b[G+k+5]=r.y,b[G+k+6]=r.z,b[G+k+7]=0),m===!0&&(r.fromBufferAttribute(z,O),b[G+k+8]=r.x,b[G+k+9]=r.y,b[G+k+10]=r.z,b[G+k+11]=z.itemSize===4?r.w:1)}}f={count:d,texture:R,size:new st(D,M)},i.set(a,f),a.addEventListener("dispose",w)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(t,"morphTexture",o.morphTexture,n);else{let g=0;for(let m=0;m<c.length;m++)g+=c[m];const y=a.morphTargetsRelative?1:1-g;l.getUniforms().setValue(t,"morphTargetBaseInfluence",y),l.getUniforms().setValue(t,"morphTargetInfluences",c)}l.getUniforms().setValue(t,"morphTargetsTexture",f.texture,n),l.getUniforms().setValue(t,"morphTargetsTextureSize",f.size)}return{update:s}}function H3(t,e,n,i){let r=new WeakMap;function s(l){const c=i.render.frame,u=l.geometry,d=e.get(l,u);if(r.get(d)!==c&&(e.update(d),r.set(d,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",a)===!1&&l.addEventListener("dispose",a),r.get(l)!==c&&(n.update(l.instanceMatrix,t.ARRAY_BUFFER),l.instanceColor!==null&&n.update(l.instanceColor,t.ARRAY_BUFFER),r.set(l,c))),l.isSkinnedMesh){const f=l.skeleton;r.get(f)!==c&&(f.update(),r.set(f,c))}return d}function o(){r=new WeakMap}function a(l){const c=l.target;c.removeEventListener("dispose",a),n.remove(c.instanceMatrix),c.instanceColor!==null&&n.remove(c.instanceColor)}return{update:s,dispose:o}}class Ew extends nn{constructor(e,n,i,r,s,o,a,l,c,u=ao){if(u!==ao&&u!==Eo)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");i===void 0&&u===ao&&(i=ps),i===void 0&&u===Eo&&(i=wo),super(null,r,s,o,a,l,u,i,c),this.isDepthTexture=!0,this.image={width:e,height:n},this.magFilter=a!==void 0?a:ti,this.minFilter=l!==void 0?l:ti,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.compareFunction=e.compareFunction,this}toJSON(e){const n=super.toJSON(e);return this.compareFunction!==null&&(n.compareFunction=this.compareFunction),n}}const Mw=new nn,ux=new Ew(1,1),bw=new hw,Tw=new AU,Aw=new _w,dx=[],fx=[],hx=new Float32Array(16),px=new Float32Array(9),mx=new Float32Array(4);function Lo(t,e,n){const i=t[0];if(i<=0||i>0)return t;const r=e*n;let s=dx[r];if(s===void 0&&(s=new Float32Array(r),dx[r]=s),e!==0){i.toArray(s,0);for(let o=1,a=0;o!==e;++o)a+=n,t[o].toArray(s,a)}return s}function Nt(t,e){if(t.length!==e.length)return!1;for(let n=0,i=t.length;n<i;n++)if(t[n]!==e[n])return!1;return!0}function It(t,e){for(let n=0,i=e.length;n<i;n++)t[n]=e[n]}function $u(t,e){let n=fx[e];n===void 0&&(n=new Int32Array(e),fx[e]=n);for(let i=0;i!==e;++i)n[i]=t.allocateTextureUnit();return n}function G3(t,e){const n=this.cache;n[0]!==e&&(t.uniform1f(this.addr,e),n[0]=e)}function W3(t,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y)&&(t.uniform2f(this.addr,e.x,e.y),n[0]=e.x,n[1]=e.y);else{if(Nt(n,e))return;t.uniform2fv(this.addr,e),It(n,e)}}function j3(t,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z)&&(t.uniform3f(this.addr,e.x,e.y,e.z),n[0]=e.x,n[1]=e.y,n[2]=e.z);else if(e.r!==void 0)(n[0]!==e.r||n[1]!==e.g||n[2]!==e.b)&&(t.uniform3f(this.addr,e.r,e.g,e.b),n[0]=e.r,n[1]=e.g,n[2]=e.b);else{if(Nt(n,e))return;t.uniform3fv(this.addr,e),It(n,e)}}function X3(t,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z||n[3]!==e.w)&&(t.uniform4f(this.addr,e.x,e.y,e.z,e.w),n[0]=e.x,n[1]=e.y,n[2]=e.z,n[3]=e.w);else{if(Nt(n,e))return;t.uniform4fv(this.addr,e),It(n,e)}}function $3(t,e){const n=this.cache,i=e.elements;if(i===void 0){if(Nt(n,e))return;t.uniformMatrix2fv(this.addr,!1,e),It(n,e)}else{if(Nt(n,i))return;mx.set(i),t.uniformMatrix2fv(this.addr,!1,mx),It(n,i)}}function Y3(t,e){const n=this.cache,i=e.elements;if(i===void 0){if(Nt(n,e))return;t.uniformMatrix3fv(this.addr,!1,e),It(n,e)}else{if(Nt(n,i))return;px.set(i),t.uniformMatrix3fv(this.addr,!1,px),It(n,i)}}function K3(t,e){const n=this.cache,i=e.elements;if(i===void 0){if(Nt(n,e))return;t.uniformMatrix4fv(this.addr,!1,e),It(n,e)}else{if(Nt(n,i))return;hx.set(i),t.uniformMatrix4fv(this.addr,!1,hx),It(n,i)}}function q3(t,e){const n=this.cache;n[0]!==e&&(t.uniform1i(this.addr,e),n[0]=e)}function Z3(t,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y)&&(t.uniform2i(this.addr,e.x,e.y),n[0]=e.x,n[1]=e.y);else{if(Nt(n,e))return;t.uniform2iv(this.addr,e),It(n,e)}}function Q3(t,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z)&&(t.uniform3i(this.addr,e.x,e.y,e.z),n[0]=e.x,n[1]=e.y,n[2]=e.z);else{if(Nt(n,e))return;t.uniform3iv(this.addr,e),It(n,e)}}function J3(t,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z||n[3]!==e.w)&&(t.uniform4i(this.addr,e.x,e.y,e.z,e.w),n[0]=e.x,n[1]=e.y,n[2]=e.z,n[3]=e.w);else{if(Nt(n,e))return;t.uniform4iv(this.addr,e),It(n,e)}}function eI(t,e){const n=this.cache;n[0]!==e&&(t.uniform1ui(this.addr,e),n[0]=e)}function tI(t,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y)&&(t.uniform2ui(this.addr,e.x,e.y),n[0]=e.x,n[1]=e.y);else{if(Nt(n,e))return;t.uniform2uiv(this.addr,e),It(n,e)}}function nI(t,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z)&&(t.uniform3ui(this.addr,e.x,e.y,e.z),n[0]=e.x,n[1]=e.y,n[2]=e.z);else{if(Nt(n,e))return;t.uniform3uiv(this.addr,e),It(n,e)}}function iI(t,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z||n[3]!==e.w)&&(t.uniform4ui(this.addr,e.x,e.y,e.z,e.w),n[0]=e.x,n[1]=e.y,n[2]=e.z,n[3]=e.w);else{if(Nt(n,e))return;t.uniform4uiv(this.addr,e),It(n,e)}}function rI(t,e,n){const i=this.cache,r=n.allocateTextureUnit();i[0]!==r&&(t.uniform1i(this.addr,r),i[0]=r);let s;this.type===t.SAMPLER_2D_SHADOW?(ux.compareFunction=uw,s=ux):s=Mw,n.setTexture2D(e||s,r)}function sI(t,e,n){const i=this.cache,r=n.allocateTextureUnit();i[0]!==r&&(t.uniform1i(this.addr,r),i[0]=r),n.setTexture3D(e||Tw,r)}function oI(t,e,n){const i=this.cache,r=n.allocateTextureUnit();i[0]!==r&&(t.uniform1i(this.addr,r),i[0]=r),n.setTextureCube(e||Aw,r)}function aI(t,e,n){const i=this.cache,r=n.allocateTextureUnit();i[0]!==r&&(t.uniform1i(this.addr,r),i[0]=r),n.setTexture2DArray(e||bw,r)}function lI(t){switch(t){case 5126:return G3;case 35664:return W3;case 35665:return j3;case 35666:return X3;case 35674:return $3;case 35675:return Y3;case 35676:return K3;case 5124:case 35670:return q3;case 35667:case 35671:return Z3;case 35668:case 35672:return Q3;case 35669:case 35673:return J3;case 5125:return eI;case 36294:return tI;case 36295:return nI;case 36296:return iI;case 35678:case 36198:case 36298:case 36306:case 35682:return rI;case 35679:case 36299:case 36307:return sI;case 35680:case 36300:case 36308:case 36293:return oI;case 36289:case 36303:case 36311:case 36292:return aI}}function cI(t,e){t.uniform1fv(this.addr,e)}function uI(t,e){const n=Lo(e,this.size,2);t.uniform2fv(this.addr,n)}function dI(t,e){const n=Lo(e,this.size,3);t.uniform3fv(this.addr,n)}function fI(t,e){const n=Lo(e,this.size,4);t.uniform4fv(this.addr,n)}function hI(t,e){const n=Lo(e,this.size,4);t.uniformMatrix2fv(this.addr,!1,n)}function pI(t,e){const n=Lo(e,this.size,9);t.uniformMatrix3fv(this.addr,!1,n)}function mI(t,e){const n=Lo(e,this.size,16);t.uniformMatrix4fv(this.addr,!1,n)}function gI(t,e){t.uniform1iv(this.addr,e)}function vI(t,e){t.uniform2iv(this.addr,e)}function xI(t,e){t.uniform3iv(this.addr,e)}function yI(t,e){t.uniform4iv(this.addr,e)}function _I(t,e){t.uniform1uiv(this.addr,e)}function SI(t,e){t.uniform2uiv(this.addr,e)}function wI(t,e){t.uniform3uiv(this.addr,e)}function EI(t,e){t.uniform4uiv(this.addr,e)}function MI(t,e,n){const i=this.cache,r=e.length,s=$u(n,r);Nt(i,s)||(t.uniform1iv(this.addr,s),It(i,s));for(let o=0;o!==r;++o)n.setTexture2D(e[o]||Mw,s[o])}function bI(t,e,n){const i=this.cache,r=e.length,s=$u(n,r);Nt(i,s)||(t.uniform1iv(this.addr,s),It(i,s));for(let o=0;o!==r;++o)n.setTexture3D(e[o]||Tw,s[o])}function TI(t,e,n){const i=this.cache,r=e.length,s=$u(n,r);Nt(i,s)||(t.uniform1iv(this.addr,s),It(i,s));for(let o=0;o!==r;++o)n.setTextureCube(e[o]||Aw,s[o])}function AI(t,e,n){const i=this.cache,r=e.length,s=$u(n,r);Nt(i,s)||(t.uniform1iv(this.addr,s),It(i,s));for(let o=0;o!==r;++o)n.setTexture2DArray(e[o]||bw,s[o])}function CI(t){switch(t){case 5126:return cI;case 35664:return uI;case 35665:return dI;case 35666:return fI;case 35674:return hI;case 35675:return pI;case 35676:return mI;case 5124:case 35670:return gI;case 35667:case 35671:return vI;case 35668:case 35672:return xI;case 35669:case 35673:return yI;case 5125:return _I;case 36294:return SI;case 36295:return wI;case 36296:return EI;case 35678:case 36198:case 36298:case 36306:case 35682:return MI;case 35679:case 36299:case 36307:return bI;case 35680:case 36300:case 36308:case 36293:return TI;case 36289:case 36303:case 36311:case 36292:return AI}}class RI{constructor(e,n,i){this.id=e,this.addr=i,this.cache=[],this.type=n.type,this.setValue=lI(n.type)}}class PI{constructor(e,n,i){this.id=e,this.addr=i,this.cache=[],this.type=n.type,this.size=n.size,this.setValue=CI(n.type)}}class DI{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,n,i){const r=this.seq;for(let s=0,o=r.length;s!==o;++s){const a=r[s];a.setValue(e,n[a.id],i)}}}const uf=/(\w+)(\])?(\[|\.)?/g;function gx(t,e){t.seq.push(e),t.map[e.id]=e}function LI(t,e,n){const i=t.name,r=i.length;for(uf.lastIndex=0;;){const s=uf.exec(i),o=uf.lastIndex;let a=s[1];const l=s[2]==="]",c=s[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===r){gx(n,c===void 0?new RI(a,t,e):new PI(a,t,e));break}else{let d=n.map[a];d===void 0&&(d=new DI(a),gx(n,d)),n=d}}}class Tc{constructor(e,n){this.seq=[],this.map={};const i=e.getProgramParameter(n,e.ACTIVE_UNIFORMS);for(let r=0;r<i;++r){const s=e.getActiveUniform(n,r),o=e.getUniformLocation(n,s.name);LI(s,o,this)}}setValue(e,n,i,r){const s=this.map[n];s!==void 0&&s.setValue(e,i,r)}setOptional(e,n,i){const r=n[i];r!==void 0&&this.setValue(e,i,r)}static upload(e,n,i,r){for(let s=0,o=n.length;s!==o;++s){const a=n[s],l=i[a.id];l.needsUpdate!==!1&&a.setValue(e,l.value,r)}}static seqWithValue(e,n){const i=[];for(let r=0,s=e.length;r!==s;++r){const o=e[r];o.id in n&&i.push(o)}return i}}function vx(t,e,n){const i=t.createShader(e);return t.shaderSource(i,n),t.compileShader(i),i}const UI=37297;let kI=0;function NI(t,e){const n=t.split(`
`),i=[],r=Math.max(e-6,0),s=Math.min(e+6,n.length);for(let o=r;o<s;o++){const a=o+1;i.push(`${a===e?">":" "} ${a}: ${n[o]}`)}return i.join(`
`)}const xx=new Xe;function II(t){Je._getMatrix(xx,Je.workingColorSpace,t);const e=`mat3( ${xx.elements.map(n=>n.toFixed(4))} )`;switch(Je.getTransfer(t)){case Wu:return[e,"LinearTransferOETF"];case lt:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",t),[e,"LinearTransferOETF"]}}function yx(t,e,n){const i=t.getShaderParameter(e,t.COMPILE_STATUS),r=t.getShaderInfoLog(e).trim();if(i&&r==="")return"";const s=/ERROR: 0:(\d+)/.exec(r);if(s){const o=parseInt(s[1]);return n.toUpperCase()+`

`+r+`

`+NI(t.getShaderSource(e),o)}else return r}function FI(t,e){const n=II(e);return[`vec4 ${t}( vec4 value ) {`,`	return ${n[1]}( vec4( value.rgb * ${n[0]}, value.a ) );`,"}"].join(`
`)}function OI(t,e){let n;switch(e){case JL:n="Linear";break;case eU:n="Reinhard";break;case tU:n="Cineon";break;case nU:n="ACESFilmic";break;case rU:n="AgX";break;case sU:n="Neutral";break;case iU:n="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),n="Linear"}return"vec3 "+t+"( vec3 color ) { return "+n+"ToneMapping( color ); }"}const Zl=new Z;function zI(){Je.getLuminanceCoefficients(Zl);const t=Zl.x.toFixed(4),e=Zl.y.toFixed(4),n=Zl.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${t}, ${e}, ${n} );`,"	return dot( weights, rgb );","}"].join(`
`)}function BI(t){return[t.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",t.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(sa).join(`
`)}function VI(t){const e=[];for(const n in t){const i=t[n];i!==!1&&e.push("#define "+n+" "+i)}return e.join(`
`)}function HI(t,e){const n={},i=t.getProgramParameter(e,t.ACTIVE_ATTRIBUTES);for(let r=0;r<i;r++){const s=t.getActiveAttrib(e,r),o=s.name;let a=1;s.type===t.FLOAT_MAT2&&(a=2),s.type===t.FLOAT_MAT3&&(a=3),s.type===t.FLOAT_MAT4&&(a=4),n[o]={type:s.type,location:t.getAttribLocation(e,o),locationSize:a}}return n}function sa(t){return t!==""}function _x(t,e){const n=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return t.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,n).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function Sx(t,e){return t.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const GI=/^[ \t]*#include +<([\w\d./]+)>/gm;function up(t){return t.replace(GI,jI)}const WI=new Map;function jI(t,e){let n=Ye[e];if(n===void 0){const i=WI.get(e);if(i!==void 0)n=Ye[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,i);else throw new Error("Can not resolve #include <"+e+">")}return up(n)}const XI=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function wx(t){return t.replace(XI,$I)}function $I(t,e,n,i){let r="";for(let s=parseInt(e);s<parseInt(n);s++)r+=i.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return r}function Ex(t){let e=`precision ${t.precision} float;
	precision ${t.precision} int;
	precision ${t.precision} sampler2D;
	precision ${t.precision} samplerCube;
	precision ${t.precision} sampler3D;
	precision ${t.precision} sampler2DArray;
	precision ${t.precision} sampler2DShadow;
	precision ${t.precision} samplerCubeShadow;
	precision ${t.precision} sampler2DArrayShadow;
	precision ${t.precision} isampler2D;
	precision ${t.precision} isampler3D;
	precision ${t.precision} isamplerCube;
	precision ${t.precision} isampler2DArray;
	precision ${t.precision} usampler2D;
	precision ${t.precision} usampler3D;
	precision ${t.precision} usamplerCube;
	precision ${t.precision} usampler2DArray;
	`;return t.precision==="highp"?e+=`
#define HIGH_PRECISION`:t.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:t.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}function YI(t){let e="SHADOWMAP_TYPE_BASIC";return t.shadowMapType===Z1?e="SHADOWMAP_TYPE_PCF":t.shadowMapType===LL?e="SHADOWMAP_TYPE_PCF_SOFT":t.shadowMapType===Mi&&(e="SHADOWMAP_TYPE_VSM"),e}function KI(t){let e="ENVMAP_TYPE_CUBE";if(t.envMap)switch(t.envMapMode){case _o:case So:e="ENVMAP_TYPE_CUBE";break;case Gu:e="ENVMAP_TYPE_CUBE_UV";break}return e}function qI(t){let e="ENVMAP_MODE_REFLECTION";if(t.envMap)switch(t.envMapMode){case So:e="ENVMAP_MODE_REFRACTION";break}return e}function ZI(t){let e="ENVMAP_BLENDING_NONE";if(t.envMap)switch(t.combine){case Q1:e="ENVMAP_BLENDING_MULTIPLY";break;case ZL:e="ENVMAP_BLENDING_MIX";break;case QL:e="ENVMAP_BLENDING_ADD";break}return e}function QI(t){const e=t.envMapCubeUVHeight;if(e===null)return null;const n=Math.log2(e)-2,i=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,n),7*16)),texelHeight:i,maxMip:n}}function JI(t,e,n,i){const r=t.getContext(),s=n.defines;let o=n.vertexShader,a=n.fragmentShader;const l=YI(n),c=KI(n),u=qI(n),d=ZI(n),f=QI(n),p=BI(n),g=VI(s),y=r.createProgram();let m,h,x=n.glslVersion?"#version "+n.glslVersion+`
`:"";n.isRawShaderMaterial?(m=["#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,g].filter(sa).join(`
`),m.length>0&&(m+=`
`),h=["#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,g].filter(sa).join(`
`),h.length>0&&(h+=`
`)):(m=[Ex(n),"#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,g,n.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",n.batching?"#define USE_BATCHING":"",n.batchingColor?"#define USE_BATCHING_COLOR":"",n.instancing?"#define USE_INSTANCING":"",n.instancingColor?"#define USE_INSTANCING_COLOR":"",n.instancingMorph?"#define USE_INSTANCING_MORPH":"",n.useFog&&n.fog?"#define USE_FOG":"",n.useFog&&n.fogExp2?"#define FOG_EXP2":"",n.map?"#define USE_MAP":"",n.envMap?"#define USE_ENVMAP":"",n.envMap?"#define "+u:"",n.lightMap?"#define USE_LIGHTMAP":"",n.aoMap?"#define USE_AOMAP":"",n.bumpMap?"#define USE_BUMPMAP":"",n.normalMap?"#define USE_NORMALMAP":"",n.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",n.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",n.displacementMap?"#define USE_DISPLACEMENTMAP":"",n.emissiveMap?"#define USE_EMISSIVEMAP":"",n.anisotropy?"#define USE_ANISOTROPY":"",n.anisotropyMap?"#define USE_ANISOTROPYMAP":"",n.clearcoatMap?"#define USE_CLEARCOATMAP":"",n.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",n.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",n.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",n.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",n.specularMap?"#define USE_SPECULARMAP":"",n.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",n.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",n.roughnessMap?"#define USE_ROUGHNESSMAP":"",n.metalnessMap?"#define USE_METALNESSMAP":"",n.alphaMap?"#define USE_ALPHAMAP":"",n.alphaHash?"#define USE_ALPHAHASH":"",n.transmission?"#define USE_TRANSMISSION":"",n.transmissionMap?"#define USE_TRANSMISSIONMAP":"",n.thicknessMap?"#define USE_THICKNESSMAP":"",n.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",n.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",n.mapUv?"#define MAP_UV "+n.mapUv:"",n.alphaMapUv?"#define ALPHAMAP_UV "+n.alphaMapUv:"",n.lightMapUv?"#define LIGHTMAP_UV "+n.lightMapUv:"",n.aoMapUv?"#define AOMAP_UV "+n.aoMapUv:"",n.emissiveMapUv?"#define EMISSIVEMAP_UV "+n.emissiveMapUv:"",n.bumpMapUv?"#define BUMPMAP_UV "+n.bumpMapUv:"",n.normalMapUv?"#define NORMALMAP_UV "+n.normalMapUv:"",n.displacementMapUv?"#define DISPLACEMENTMAP_UV "+n.displacementMapUv:"",n.metalnessMapUv?"#define METALNESSMAP_UV "+n.metalnessMapUv:"",n.roughnessMapUv?"#define ROUGHNESSMAP_UV "+n.roughnessMapUv:"",n.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+n.anisotropyMapUv:"",n.clearcoatMapUv?"#define CLEARCOATMAP_UV "+n.clearcoatMapUv:"",n.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+n.clearcoatNormalMapUv:"",n.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+n.clearcoatRoughnessMapUv:"",n.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+n.iridescenceMapUv:"",n.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+n.iridescenceThicknessMapUv:"",n.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+n.sheenColorMapUv:"",n.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+n.sheenRoughnessMapUv:"",n.specularMapUv?"#define SPECULARMAP_UV "+n.specularMapUv:"",n.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+n.specularColorMapUv:"",n.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+n.specularIntensityMapUv:"",n.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+n.transmissionMapUv:"",n.thicknessMapUv?"#define THICKNESSMAP_UV "+n.thicknessMapUv:"",n.vertexTangents&&n.flatShading===!1?"#define USE_TANGENT":"",n.vertexColors?"#define USE_COLOR":"",n.vertexAlphas?"#define USE_COLOR_ALPHA":"",n.vertexUv1s?"#define USE_UV1":"",n.vertexUv2s?"#define USE_UV2":"",n.vertexUv3s?"#define USE_UV3":"",n.pointsUvs?"#define USE_POINTS_UV":"",n.flatShading?"#define FLAT_SHADED":"",n.skinning?"#define USE_SKINNING":"",n.morphTargets?"#define USE_MORPHTARGETS":"",n.morphNormals&&n.flatShading===!1?"#define USE_MORPHNORMALS":"",n.morphColors?"#define USE_MORPHCOLORS":"",n.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+n.morphTextureStride:"",n.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+n.morphTargetsCount:"",n.doubleSided?"#define DOUBLE_SIDED":"",n.flipSided?"#define FLIP_SIDED":"",n.shadowMapEnabled?"#define USE_SHADOWMAP":"",n.shadowMapEnabled?"#define "+l:"",n.sizeAttenuation?"#define USE_SIZEATTENUATION":"",n.numLightProbes>0?"#define USE_LIGHT_PROBES":"",n.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",n.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(sa).join(`
`),h=[Ex(n),"#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,g,n.useFog&&n.fog?"#define USE_FOG":"",n.useFog&&n.fogExp2?"#define FOG_EXP2":"",n.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",n.map?"#define USE_MAP":"",n.matcap?"#define USE_MATCAP":"",n.envMap?"#define USE_ENVMAP":"",n.envMap?"#define "+c:"",n.envMap?"#define "+u:"",n.envMap?"#define "+d:"",f?"#define CUBEUV_TEXEL_WIDTH "+f.texelWidth:"",f?"#define CUBEUV_TEXEL_HEIGHT "+f.texelHeight:"",f?"#define CUBEUV_MAX_MIP "+f.maxMip+".0":"",n.lightMap?"#define USE_LIGHTMAP":"",n.aoMap?"#define USE_AOMAP":"",n.bumpMap?"#define USE_BUMPMAP":"",n.normalMap?"#define USE_NORMALMAP":"",n.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",n.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",n.emissiveMap?"#define USE_EMISSIVEMAP":"",n.anisotropy?"#define USE_ANISOTROPY":"",n.anisotropyMap?"#define USE_ANISOTROPYMAP":"",n.clearcoat?"#define USE_CLEARCOAT":"",n.clearcoatMap?"#define USE_CLEARCOATMAP":"",n.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",n.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",n.dispersion?"#define USE_DISPERSION":"",n.iridescence?"#define USE_IRIDESCENCE":"",n.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",n.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",n.specularMap?"#define USE_SPECULARMAP":"",n.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",n.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",n.roughnessMap?"#define USE_ROUGHNESSMAP":"",n.metalnessMap?"#define USE_METALNESSMAP":"",n.alphaMap?"#define USE_ALPHAMAP":"",n.alphaTest?"#define USE_ALPHATEST":"",n.alphaHash?"#define USE_ALPHAHASH":"",n.sheen?"#define USE_SHEEN":"",n.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",n.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",n.transmission?"#define USE_TRANSMISSION":"",n.transmissionMap?"#define USE_TRANSMISSIONMAP":"",n.thicknessMap?"#define USE_THICKNESSMAP":"",n.vertexTangents&&n.flatShading===!1?"#define USE_TANGENT":"",n.vertexColors||n.instancingColor||n.batchingColor?"#define USE_COLOR":"",n.vertexAlphas?"#define USE_COLOR_ALPHA":"",n.vertexUv1s?"#define USE_UV1":"",n.vertexUv2s?"#define USE_UV2":"",n.vertexUv3s?"#define USE_UV3":"",n.pointsUvs?"#define USE_POINTS_UV":"",n.gradientMap?"#define USE_GRADIENTMAP":"",n.flatShading?"#define FLAT_SHADED":"",n.doubleSided?"#define DOUBLE_SIDED":"",n.flipSided?"#define FLIP_SIDED":"",n.shadowMapEnabled?"#define USE_SHADOWMAP":"",n.shadowMapEnabled?"#define "+l:"",n.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",n.numLightProbes>0?"#define USE_LIGHT_PROBES":"",n.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",n.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",n.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",n.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",n.toneMapping!==Tr?"#define TONE_MAPPING":"",n.toneMapping!==Tr?Ye.tonemapping_pars_fragment:"",n.toneMapping!==Tr?OI("toneMapping",n.toneMapping):"",n.dithering?"#define DITHERING":"",n.opaque?"#define OPAQUE":"",Ye.colorspace_pars_fragment,FI("linearToOutputTexel",n.outputColorSpace),zI(),n.useDepthPacking?"#define DEPTH_PACKING "+n.depthPacking:"",`
`].filter(sa).join(`
`)),o=up(o),o=_x(o,n),o=Sx(o,n),a=up(a),a=_x(a,n),a=Sx(a,n),o=wx(o),a=wx(a),n.isRawShaderMaterial!==!0&&(x=`#version 300 es
`,m=[p,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,h=["#define varying in",n.glslVersion===I0?"":"layout(location = 0) out highp vec4 pc_fragColor;",n.glslVersion===I0?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+h);const v=x+m+o,_=x+h+a,D=vx(r,r.VERTEX_SHADER,v),M=vx(r,r.FRAGMENT_SHADER,_);r.attachShader(y,D),r.attachShader(y,M),n.index0AttributeName!==void 0?r.bindAttribLocation(y,0,n.index0AttributeName):n.morphTargets===!0&&r.bindAttribLocation(y,0,"position"),r.linkProgram(y);function b(A){if(t.debug.checkShaderErrors){const I=r.getProgramInfoLog(y).trim(),N=r.getShaderInfoLog(D).trim(),z=r.getShaderInfoLog(M).trim();let G=!0,O=!0;if(r.getProgramParameter(y,r.LINK_STATUS)===!1)if(G=!1,typeof t.debug.onShaderError=="function")t.debug.onShaderError(r,y,D,M);else{const k=yx(r,D,"vertex"),U=yx(r,M,"fragment");console.error("THREE.WebGLProgram: Shader Error "+r.getError()+" - VALIDATE_STATUS "+r.getProgramParameter(y,r.VALIDATE_STATUS)+`

Material Name: `+A.name+`
Material Type: `+A.type+`

Program Info Log: `+I+`
`+k+`
`+U)}else I!==""?console.warn("THREE.WebGLProgram: Program Info Log:",I):(N===""||z==="")&&(O=!1);O&&(A.diagnostics={runnable:G,programLog:I,vertexShader:{log:N,prefix:m},fragmentShader:{log:z,prefix:h}})}r.deleteShader(D),r.deleteShader(M),R=new Tc(r,y),S=HI(r,y)}let R;this.getUniforms=function(){return R===void 0&&b(this),R};let S;this.getAttributes=function(){return S===void 0&&b(this),S};let w=n.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return w===!1&&(w=r.getProgramParameter(y,UI)),w},this.destroy=function(){i.releaseStatesOfProgram(this),r.deleteProgram(y),this.program=void 0},this.type=n.shaderType,this.name=n.shaderName,this.id=kI++,this.cacheKey=e,this.usedTimes=1,this.program=y,this.vertexShader=D,this.fragmentShader=M,this}let eF=0;class tF{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){const n=e.vertexShader,i=e.fragmentShader,r=this._getShaderStage(n),s=this._getShaderStage(i),o=this._getShaderCacheForMaterial(e);return o.has(r)===!1&&(o.add(r),r.usedTimes++),o.has(s)===!1&&(o.add(s),s.usedTimes++),this}remove(e){const n=this.materialCache.get(e);for(const i of n)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const n=this.materialCache;let i=n.get(e);return i===void 0&&(i=new Set,n.set(e,i)),i}_getShaderStage(e){const n=this.shaderCache;let i=n.get(e);return i===void 0&&(i=new nF(e),n.set(e,i)),i}}class nF{constructor(e){this.id=eF++,this.code=e,this.usedTimes=0}}function iF(t,e,n,i,r,s,o){const a=new Km,l=new tF,c=new Set,u=[],d=r.logarithmicDepthBuffer,f=r.vertexTextures;let p=r.precision;const g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function y(S){return c.add(S),S===0?"uv":`uv${S}`}function m(S,w,A,I,N){const z=I.fog,G=N.geometry,O=S.isMeshStandardMaterial?I.environment:null,k=(S.isMeshStandardMaterial?n:e).get(S.envMap||O),U=k&&k.mapping===Gu?k.image.height:null,j=g[S.type];S.precision!==null&&(p=r.getMaxPrecision(S.precision),p!==S.precision&&console.warn("THREE.WebGLProgram.getParameters:",S.precision,"not supported, using",p,"instead."));const Y=G.morphAttributes.position||G.morphAttributes.normal||G.morphAttributes.color,$=Y!==void 0?Y.length:0;let ae=0;G.morphAttributes.position!==void 0&&(ae=1),G.morphAttributes.normal!==void 0&&(ae=2),G.morphAttributes.color!==void 0&&(ae=3);let Ce,Q,re,fe;if(j){const ot=li[j];Ce=ot.vertexShader,Q=ot.fragmentShader}else Ce=S.vertexShader,Q=S.fragmentShader,l.update(S),re=l.getVertexShaderID(S),fe=l.getFragmentShaderID(S);const le=t.getRenderTarget(),Re=t.state.buffers.depth.getReversed(),Ue=N.isInstancedMesh===!0,Fe=N.isBatchedMesh===!0,se=!!S.map,pe=!!S.matcap,ke=!!k,F=!!S.aoMap,Ne=!!S.lightMap,Le=!!S.bumpMap,Oe=!!S.normalMap,Me=!!S.displacementMap,qe=!!S.emissiveMap,Ee=!!S.metalnessMap,L=!!S.roughnessMap,T=S.anisotropy>0,W=S.clearcoat>0,te=S.dispersion>0,ie=S.iridescence>0,X=S.sheen>0,de=S.transmission>0,ue=T&&!!S.anisotropyMap,ge=W&&!!S.clearcoatMap,Ie=W&&!!S.clearcoatNormalMap,J=W&&!!S.clearcoatRoughnessMap,ve=ie&&!!S.iridescenceMap,Be=ie&&!!S.iridescenceThicknessMap,He=X&&!!S.sheenColorMap,we=X&&!!S.sheenRoughnessMap,Ze=!!S.specularMap,$e=!!S.specularColorMap,ut=!!S.specularIntensityMap,B=de&&!!S.transmissionMap,me=de&&!!S.thicknessMap,ee=!!S.gradientMap,ne=!!S.alphaMap,_e=S.alphaTest>0,xe=!!S.alphaHash,We=!!S.extensions;let wt=Tr;S.toneMapped&&(le===null||le.isXRRenderTarget===!0)&&(wt=t.toneMapping);const Gt={shaderID:j,shaderType:S.type,shaderName:S.name,vertexShader:Ce,fragmentShader:Q,defines:S.defines,customVertexShaderID:re,customFragmentShaderID:fe,isRawShaderMaterial:S.isRawShaderMaterial===!0,glslVersion:S.glslVersion,precision:p,batching:Fe,batchingColor:Fe&&N._colorsTexture!==null,instancing:Ue,instancingColor:Ue&&N.instanceColor!==null,instancingMorph:Ue&&N.morphTexture!==null,supportsVertexTextures:f,outputColorSpace:le===null?t.outputColorSpace:le.isXRRenderTarget===!0?le.texture.colorSpace:Po,alphaToCoverage:!!S.alphaToCoverage,map:se,matcap:pe,envMap:ke,envMapMode:ke&&k.mapping,envMapCubeUVHeight:U,aoMap:F,lightMap:Ne,bumpMap:Le,normalMap:Oe,displacementMap:f&&Me,emissiveMap:qe,normalMapObjectSpace:Oe&&S.normalMapType===uU,normalMapTangentSpace:Oe&&S.normalMapType===cU,metalnessMap:Ee,roughnessMap:L,anisotropy:T,anisotropyMap:ue,clearcoat:W,clearcoatMap:ge,clearcoatNormalMap:Ie,clearcoatRoughnessMap:J,dispersion:te,iridescence:ie,iridescenceMap:ve,iridescenceThicknessMap:Be,sheen:X,sheenColorMap:He,sheenRoughnessMap:we,specularMap:Ze,specularColorMap:$e,specularIntensityMap:ut,transmission:de,transmissionMap:B,thicknessMap:me,gradientMap:ee,opaque:S.transparent===!1&&S.blending===oo&&S.alphaToCoverage===!1,alphaMap:ne,alphaTest:_e,alphaHash:xe,combine:S.combine,mapUv:se&&y(S.map.channel),aoMapUv:F&&y(S.aoMap.channel),lightMapUv:Ne&&y(S.lightMap.channel),bumpMapUv:Le&&y(S.bumpMap.channel),normalMapUv:Oe&&y(S.normalMap.channel),displacementMapUv:Me&&y(S.displacementMap.channel),emissiveMapUv:qe&&y(S.emissiveMap.channel),metalnessMapUv:Ee&&y(S.metalnessMap.channel),roughnessMapUv:L&&y(S.roughnessMap.channel),anisotropyMapUv:ue&&y(S.anisotropyMap.channel),clearcoatMapUv:ge&&y(S.clearcoatMap.channel),clearcoatNormalMapUv:Ie&&y(S.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:J&&y(S.clearcoatRoughnessMap.channel),iridescenceMapUv:ve&&y(S.iridescenceMap.channel),iridescenceThicknessMapUv:Be&&y(S.iridescenceThicknessMap.channel),sheenColorMapUv:He&&y(S.sheenColorMap.channel),sheenRoughnessMapUv:we&&y(S.sheenRoughnessMap.channel),specularMapUv:Ze&&y(S.specularMap.channel),specularColorMapUv:$e&&y(S.specularColorMap.channel),specularIntensityMapUv:ut&&y(S.specularIntensityMap.channel),transmissionMapUv:B&&y(S.transmissionMap.channel),thicknessMapUv:me&&y(S.thicknessMap.channel),alphaMapUv:ne&&y(S.alphaMap.channel),vertexTangents:!!G.attributes.tangent&&(Oe||T),vertexColors:S.vertexColors,vertexAlphas:S.vertexColors===!0&&!!G.attributes.color&&G.attributes.color.itemSize===4,pointsUvs:N.isPoints===!0&&!!G.attributes.uv&&(se||ne),fog:!!z,useFog:S.fog===!0,fogExp2:!!z&&z.isFogExp2,flatShading:S.flatShading===!0,sizeAttenuation:S.sizeAttenuation===!0,logarithmicDepthBuffer:d,reverseDepthBuffer:Re,skinning:N.isSkinnedMesh===!0,morphTargets:G.morphAttributes.position!==void 0,morphNormals:G.morphAttributes.normal!==void 0,morphColors:G.morphAttributes.color!==void 0,morphTargetsCount:$,morphTextureStride:ae,numDirLights:w.directional.length,numPointLights:w.point.length,numSpotLights:w.spot.length,numSpotLightMaps:w.spotLightMap.length,numRectAreaLights:w.rectArea.length,numHemiLights:w.hemi.length,numDirLightShadows:w.directionalShadowMap.length,numPointLightShadows:w.pointShadowMap.length,numSpotLightShadows:w.spotShadowMap.length,numSpotLightShadowsWithMaps:w.numSpotLightShadowsWithMaps,numLightProbes:w.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:S.dithering,shadowMapEnabled:t.shadowMap.enabled&&A.length>0,shadowMapType:t.shadowMap.type,toneMapping:wt,decodeVideoTexture:se&&S.map.isVideoTexture===!0&&Je.getTransfer(S.map.colorSpace)===lt,decodeVideoTextureEmissive:qe&&S.emissiveMap.isVideoTexture===!0&&Je.getTransfer(S.emissiveMap.colorSpace)===lt,premultipliedAlpha:S.premultipliedAlpha,doubleSided:S.side===Ai,flipSided:S.side===pn,useDepthPacking:S.depthPacking>=0,depthPacking:S.depthPacking||0,index0AttributeName:S.index0AttributeName,extensionClipCullDistance:We&&S.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(We&&S.extensions.multiDraw===!0||Fe)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:S.customProgramCacheKey()};return Gt.vertexUv1s=c.has(1),Gt.vertexUv2s=c.has(2),Gt.vertexUv3s=c.has(3),c.clear(),Gt}function h(S){const w=[];if(S.shaderID?w.push(S.shaderID):(w.push(S.customVertexShaderID),w.push(S.customFragmentShaderID)),S.defines!==void 0)for(const A in S.defines)w.push(A),w.push(S.defines[A]);return S.isRawShaderMaterial===!1&&(x(w,S),v(w,S),w.push(t.outputColorSpace)),w.push(S.customProgramCacheKey),w.join()}function x(S,w){S.push(w.precision),S.push(w.outputColorSpace),S.push(w.envMapMode),S.push(w.envMapCubeUVHeight),S.push(w.mapUv),S.push(w.alphaMapUv),S.push(w.lightMapUv),S.push(w.aoMapUv),S.push(w.bumpMapUv),S.push(w.normalMapUv),S.push(w.displacementMapUv),S.push(w.emissiveMapUv),S.push(w.metalnessMapUv),S.push(w.roughnessMapUv),S.push(w.anisotropyMapUv),S.push(w.clearcoatMapUv),S.push(w.clearcoatNormalMapUv),S.push(w.clearcoatRoughnessMapUv),S.push(w.iridescenceMapUv),S.push(w.iridescenceThicknessMapUv),S.push(w.sheenColorMapUv),S.push(w.sheenRoughnessMapUv),S.push(w.specularMapUv),S.push(w.specularColorMapUv),S.push(w.specularIntensityMapUv),S.push(w.transmissionMapUv),S.push(w.thicknessMapUv),S.push(w.combine),S.push(w.fogExp2),S.push(w.sizeAttenuation),S.push(w.morphTargetsCount),S.push(w.morphAttributeCount),S.push(w.numDirLights),S.push(w.numPointLights),S.push(w.numSpotLights),S.push(w.numSpotLightMaps),S.push(w.numHemiLights),S.push(w.numRectAreaLights),S.push(w.numDirLightShadows),S.push(w.numPointLightShadows),S.push(w.numSpotLightShadows),S.push(w.numSpotLightShadowsWithMaps),S.push(w.numLightProbes),S.push(w.shadowMapType),S.push(w.toneMapping),S.push(w.numClippingPlanes),S.push(w.numClipIntersection),S.push(w.depthPacking)}function v(S,w){a.disableAll(),w.supportsVertexTextures&&a.enable(0),w.instancing&&a.enable(1),w.instancingColor&&a.enable(2),w.instancingMorph&&a.enable(3),w.matcap&&a.enable(4),w.envMap&&a.enable(5),w.normalMapObjectSpace&&a.enable(6),w.normalMapTangentSpace&&a.enable(7),w.clearcoat&&a.enable(8),w.iridescence&&a.enable(9),w.alphaTest&&a.enable(10),w.vertexColors&&a.enable(11),w.vertexAlphas&&a.enable(12),w.vertexUv1s&&a.enable(13),w.vertexUv2s&&a.enable(14),w.vertexUv3s&&a.enable(15),w.vertexTangents&&a.enable(16),w.anisotropy&&a.enable(17),w.alphaHash&&a.enable(18),w.batching&&a.enable(19),w.dispersion&&a.enable(20),w.batchingColor&&a.enable(21),S.push(a.mask),a.disableAll(),w.fog&&a.enable(0),w.useFog&&a.enable(1),w.flatShading&&a.enable(2),w.logarithmicDepthBuffer&&a.enable(3),w.reverseDepthBuffer&&a.enable(4),w.skinning&&a.enable(5),w.morphTargets&&a.enable(6),w.morphNormals&&a.enable(7),w.morphColors&&a.enable(8),w.premultipliedAlpha&&a.enable(9),w.shadowMapEnabled&&a.enable(10),w.doubleSided&&a.enable(11),w.flipSided&&a.enable(12),w.useDepthPacking&&a.enable(13),w.dithering&&a.enable(14),w.transmission&&a.enable(15),w.sheen&&a.enable(16),w.opaque&&a.enable(17),w.pointsUvs&&a.enable(18),w.decodeVideoTexture&&a.enable(19),w.decodeVideoTextureEmissive&&a.enable(20),w.alphaToCoverage&&a.enable(21),S.push(a.mask)}function _(S){const w=g[S.type];let A;if(w){const I=li[w];A=zU.clone(I.uniforms)}else A=S.uniforms;return A}function D(S,w){let A;for(let I=0,N=u.length;I<N;I++){const z=u[I];if(z.cacheKey===w){A=z,++A.usedTimes;break}}return A===void 0&&(A=new JI(t,w,S,s),u.push(A)),A}function M(S){if(--S.usedTimes===0){const w=u.indexOf(S);u[w]=u[u.length-1],u.pop(),S.destroy()}}function b(S){l.remove(S)}function R(){l.dispose()}return{getParameters:m,getProgramCacheKey:h,getUniforms:_,acquireProgram:D,releaseProgram:M,releaseShaderCache:b,programs:u,dispose:R}}function rF(){let t=new WeakMap;function e(o){return t.has(o)}function n(o){let a=t.get(o);return a===void 0&&(a={},t.set(o,a)),a}function i(o){t.delete(o)}function r(o,a,l){t.get(o)[a]=l}function s(){t=new WeakMap}return{has:e,get:n,remove:i,update:r,dispose:s}}function sF(t,e){return t.groupOrder!==e.groupOrder?t.groupOrder-e.groupOrder:t.renderOrder!==e.renderOrder?t.renderOrder-e.renderOrder:t.material.id!==e.material.id?t.material.id-e.material.id:t.z!==e.z?t.z-e.z:t.id-e.id}function Mx(t,e){return t.groupOrder!==e.groupOrder?t.groupOrder-e.groupOrder:t.renderOrder!==e.renderOrder?t.renderOrder-e.renderOrder:t.z!==e.z?e.z-t.z:t.id-e.id}function bx(){const t=[];let e=0;const n=[],i=[],r=[];function s(){e=0,n.length=0,i.length=0,r.length=0}function o(d,f,p,g,y,m){let h=t[e];return h===void 0?(h={id:d.id,object:d,geometry:f,material:p,groupOrder:g,renderOrder:d.renderOrder,z:y,group:m},t[e]=h):(h.id=d.id,h.object=d,h.geometry=f,h.material=p,h.groupOrder=g,h.renderOrder=d.renderOrder,h.z=y,h.group=m),e++,h}function a(d,f,p,g,y,m){const h=o(d,f,p,g,y,m);p.transmission>0?i.push(h):p.transparent===!0?r.push(h):n.push(h)}function l(d,f,p,g,y,m){const h=o(d,f,p,g,y,m);p.transmission>0?i.unshift(h):p.transparent===!0?r.unshift(h):n.unshift(h)}function c(d,f){n.length>1&&n.sort(d||sF),i.length>1&&i.sort(f||Mx),r.length>1&&r.sort(f||Mx)}function u(){for(let d=e,f=t.length;d<f;d++){const p=t[d];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:n,transmissive:i,transparent:r,init:s,push:a,unshift:l,finish:u,sort:c}}function oF(){let t=new WeakMap;function e(i,r){const s=t.get(i);let o;return s===void 0?(o=new bx,t.set(i,[o])):r>=s.length?(o=new bx,s.push(o)):o=s[r],o}function n(){t=new WeakMap}return{get:e,dispose:n}}function aF(){const t={};return{get:function(e){if(t[e.id]!==void 0)return t[e.id];let n;switch(e.type){case"DirectionalLight":n={direction:new Z,color:new nt};break;case"SpotLight":n={position:new Z,direction:new Z,color:new nt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":n={position:new Z,color:new nt,distance:0,decay:0};break;case"HemisphereLight":n={direction:new Z,skyColor:new nt,groundColor:new nt};break;case"RectAreaLight":n={color:new nt,position:new Z,halfWidth:new Z,halfHeight:new Z};break}return t[e.id]=n,n}}}function lF(){const t={};return{get:function(e){if(t[e.id]!==void 0)return t[e.id];let n;switch(e.type){case"DirectionalLight":n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new st};break;case"SpotLight":n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new st};break;case"PointLight":n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new st,shadowCameraNear:1,shadowCameraFar:1e3};break}return t[e.id]=n,n}}}let cF=0;function uF(t,e){return(e.castShadow?2:0)-(t.castShadow?2:0)+(e.map?1:0)-(t.map?1:0)}function dF(t){const e=new aF,n=lF(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)i.probe.push(new Z);const r=new Z,s=new Mt,o=new Mt;function a(c){let u=0,d=0,f=0;for(let S=0;S<9;S++)i.probe[S].set(0,0,0);let p=0,g=0,y=0,m=0,h=0,x=0,v=0,_=0,D=0,M=0,b=0;c.sort(uF);for(let S=0,w=c.length;S<w;S++){const A=c[S],I=A.color,N=A.intensity,z=A.distance,G=A.shadow&&A.shadow.map?A.shadow.map.texture:null;if(A.isAmbientLight)u+=I.r*N,d+=I.g*N,f+=I.b*N;else if(A.isLightProbe){for(let O=0;O<9;O++)i.probe[O].addScaledVector(A.sh.coefficients[O],N);b++}else if(A.isDirectionalLight){const O=e.get(A);if(O.color.copy(A.color).multiplyScalar(A.intensity),A.castShadow){const k=A.shadow,U=n.get(A);U.shadowIntensity=k.intensity,U.shadowBias=k.bias,U.shadowNormalBias=k.normalBias,U.shadowRadius=k.radius,U.shadowMapSize=k.mapSize,i.directionalShadow[p]=U,i.directionalShadowMap[p]=G,i.directionalShadowMatrix[p]=A.shadow.matrix,x++}i.directional[p]=O,p++}else if(A.isSpotLight){const O=e.get(A);O.position.setFromMatrixPosition(A.matrixWorld),O.color.copy(I).multiplyScalar(N),O.distance=z,O.coneCos=Math.cos(A.angle),O.penumbraCos=Math.cos(A.angle*(1-A.penumbra)),O.decay=A.decay,i.spot[y]=O;const k=A.shadow;if(A.map&&(i.spotLightMap[D]=A.map,D++,k.updateMatrices(A),A.castShadow&&M++),i.spotLightMatrix[y]=k.matrix,A.castShadow){const U=n.get(A);U.shadowIntensity=k.intensity,U.shadowBias=k.bias,U.shadowNormalBias=k.normalBias,U.shadowRadius=k.radius,U.shadowMapSize=k.mapSize,i.spotShadow[y]=U,i.spotShadowMap[y]=G,_++}y++}else if(A.isRectAreaLight){const O=e.get(A);O.color.copy(I).multiplyScalar(N),O.halfWidth.set(A.width*.5,0,0),O.halfHeight.set(0,A.height*.5,0),i.rectArea[m]=O,m++}else if(A.isPointLight){const O=e.get(A);if(O.color.copy(A.color).multiplyScalar(A.intensity),O.distance=A.distance,O.decay=A.decay,A.castShadow){const k=A.shadow,U=n.get(A);U.shadowIntensity=k.intensity,U.shadowBias=k.bias,U.shadowNormalBias=k.normalBias,U.shadowRadius=k.radius,U.shadowMapSize=k.mapSize,U.shadowCameraNear=k.camera.near,U.shadowCameraFar=k.camera.far,i.pointShadow[g]=U,i.pointShadowMap[g]=G,i.pointShadowMatrix[g]=A.shadow.matrix,v++}i.point[g]=O,g++}else if(A.isHemisphereLight){const O=e.get(A);O.skyColor.copy(A.color).multiplyScalar(N),O.groundColor.copy(A.groundColor).multiplyScalar(N),i.hemi[h]=O,h++}}m>0&&(t.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=he.LTC_FLOAT_1,i.rectAreaLTC2=he.LTC_FLOAT_2):(i.rectAreaLTC1=he.LTC_HALF_1,i.rectAreaLTC2=he.LTC_HALF_2)),i.ambient[0]=u,i.ambient[1]=d,i.ambient[2]=f;const R=i.hash;(R.directionalLength!==p||R.pointLength!==g||R.spotLength!==y||R.rectAreaLength!==m||R.hemiLength!==h||R.numDirectionalShadows!==x||R.numPointShadows!==v||R.numSpotShadows!==_||R.numSpotMaps!==D||R.numLightProbes!==b)&&(i.directional.length=p,i.spot.length=y,i.rectArea.length=m,i.point.length=g,i.hemi.length=h,i.directionalShadow.length=x,i.directionalShadowMap.length=x,i.pointShadow.length=v,i.pointShadowMap.length=v,i.spotShadow.length=_,i.spotShadowMap.length=_,i.directionalShadowMatrix.length=x,i.pointShadowMatrix.length=v,i.spotLightMatrix.length=_+D-M,i.spotLightMap.length=D,i.numSpotLightShadowsWithMaps=M,i.numLightProbes=b,R.directionalLength=p,R.pointLength=g,R.spotLength=y,R.rectAreaLength=m,R.hemiLength=h,R.numDirectionalShadows=x,R.numPointShadows=v,R.numSpotShadows=_,R.numSpotMaps=D,R.numLightProbes=b,i.version=cF++)}function l(c,u){let d=0,f=0,p=0,g=0,y=0;const m=u.matrixWorldInverse;for(let h=0,x=c.length;h<x;h++){const v=c[h];if(v.isDirectionalLight){const _=i.directional[d];_.direction.setFromMatrixPosition(v.matrixWorld),r.setFromMatrixPosition(v.target.matrixWorld),_.direction.sub(r),_.direction.transformDirection(m),d++}else if(v.isSpotLight){const _=i.spot[p];_.position.setFromMatrixPosition(v.matrixWorld),_.position.applyMatrix4(m),_.direction.setFromMatrixPosition(v.matrixWorld),r.setFromMatrixPosition(v.target.matrixWorld),_.direction.sub(r),_.direction.transformDirection(m),p++}else if(v.isRectAreaLight){const _=i.rectArea[g];_.position.setFromMatrixPosition(v.matrixWorld),_.position.applyMatrix4(m),o.identity(),s.copy(v.matrixWorld),s.premultiply(m),o.extractRotation(s),_.halfWidth.set(v.width*.5,0,0),_.halfHeight.set(0,v.height*.5,0),_.halfWidth.applyMatrix4(o),_.halfHeight.applyMatrix4(o),g++}else if(v.isPointLight){const _=i.point[f];_.position.setFromMatrixPosition(v.matrixWorld),_.position.applyMatrix4(m),f++}else if(v.isHemisphereLight){const _=i.hemi[y];_.direction.setFromMatrixPosition(v.matrixWorld),_.direction.transformDirection(m),y++}}}return{setup:a,setupView:l,state:i}}function Tx(t){const e=new dF(t),n=[],i=[];function r(u){c.camera=u,n.length=0,i.length=0}function s(u){n.push(u)}function o(u){i.push(u)}function a(){e.setup(n)}function l(u){e.setupView(n,u)}const c={lightsArray:n,shadowsArray:i,camera:null,lights:e,transmissionRenderTarget:{}};return{init:r,state:c,setupLights:a,setupLightsView:l,pushLight:s,pushShadow:o}}function fF(t){let e=new WeakMap;function n(r,s=0){const o=e.get(r);let a;return o===void 0?(a=new Tx(t),e.set(r,[a])):s>=o.length?(a=new Tx(t),o.push(a)):a=o[s],a}function i(){e=new WeakMap}return{get:n,dispose:i}}class hF extends sl{static get type(){return"MeshDepthMaterial"}constructor(e){super(),this.isMeshDepthMaterial=!0,this.depthPacking=aU,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class pF extends sl{static get type(){return"MeshDistanceMaterial"}constructor(e){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}const mF=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,gF=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
#include <packing>
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = unpackRGBATo2Half( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ) );
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = unpackRGBAToDepth( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ) );
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( squared_mean - mean * mean );
	gl_FragColor = pack2HalfToRGBA( vec2( mean, std_dev ) );
}`;function vF(t,e,n){let i=new Sw;const r=new st,s=new st,o=new Ct,a=new hF({depthPacking:lU}),l=new pF,c={},u=n.maxTextureSize,d={[Dr]:pn,[pn]:Dr,[Ai]:Ai},f=new Wi({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new st},radius:{value:4}},vertexShader:mF,fragmentShader:gF}),p=f.clone();p.defines.HORIZONTAL_PASS=1;const g=new Xi;g.setAttribute("position",new Fn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const y=new Ui(g,f),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Z1;let h=this.type;this.render=function(M,b,R){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||M.length===0)return;const S=t.getRenderTarget(),w=t.getActiveCubeFace(),A=t.getActiveMipmapLevel(),I=t.state;I.setBlending(br),I.buffers.color.setClear(1,1,1,1),I.buffers.depth.setTest(!0),I.setScissorTest(!1);const N=h!==Mi&&this.type===Mi,z=h===Mi&&this.type!==Mi;for(let G=0,O=M.length;G<O;G++){const k=M[G],U=k.shadow;if(U===void 0){console.warn("THREE.WebGLShadowMap:",k,"has no shadow.");continue}if(U.autoUpdate===!1&&U.needsUpdate===!1)continue;r.copy(U.mapSize);const j=U.getFrameExtents();if(r.multiply(j),s.copy(U.mapSize),(r.x>u||r.y>u)&&(r.x>u&&(s.x=Math.floor(u/j.x),r.x=s.x*j.x,U.mapSize.x=s.x),r.y>u&&(s.y=Math.floor(u/j.y),r.y=s.y*j.y,U.mapSize.y=s.y)),U.map===null||N===!0||z===!0){const $=this.type!==Mi?{minFilter:ti,magFilter:ti}:{};U.map!==null&&U.map.dispose(),U.map=new ms(r.x,r.y,$),U.map.texture.name=k.name+".shadowMap",U.camera.updateProjectionMatrix()}t.setRenderTarget(U.map),t.clear();const Y=U.getViewportCount();for(let $=0;$<Y;$++){const ae=U.getViewport($);o.set(s.x*ae.x,s.y*ae.y,s.x*ae.z,s.y*ae.w),I.viewport(o),U.updateMatrices(k,$),i=U.getFrustum(),_(b,R,U.camera,k,this.type)}U.isPointLightShadow!==!0&&this.type===Mi&&x(U,R),U.needsUpdate=!1}h=this.type,m.needsUpdate=!1,t.setRenderTarget(S,w,A)};function x(M,b){const R=e.update(y);f.defines.VSM_SAMPLES!==M.blurSamples&&(f.defines.VSM_SAMPLES=M.blurSamples,p.defines.VSM_SAMPLES=M.blurSamples,f.needsUpdate=!0,p.needsUpdate=!0),M.mapPass===null&&(M.mapPass=new ms(r.x,r.y)),f.uniforms.shadow_pass.value=M.map.texture,f.uniforms.resolution.value=M.mapSize,f.uniforms.radius.value=M.radius,t.setRenderTarget(M.mapPass),t.clear(),t.renderBufferDirect(b,null,R,f,y,null),p.uniforms.shadow_pass.value=M.mapPass.texture,p.uniforms.resolution.value=M.mapSize,p.uniforms.radius.value=M.radius,t.setRenderTarget(M.map),t.clear(),t.renderBufferDirect(b,null,R,p,y,null)}function v(M,b,R,S){let w=null;const A=R.isPointLight===!0?M.customDistanceMaterial:M.customDepthMaterial;if(A!==void 0)w=A;else if(w=R.isPointLight===!0?l:a,t.localClippingEnabled&&b.clipShadows===!0&&Array.isArray(b.clippingPlanes)&&b.clippingPlanes.length!==0||b.displacementMap&&b.displacementScale!==0||b.alphaMap&&b.alphaTest>0||b.map&&b.alphaTest>0){const I=w.uuid,N=b.uuid;let z=c[I];z===void 0&&(z={},c[I]=z);let G=z[N];G===void 0&&(G=w.clone(),z[N]=G,b.addEventListener("dispose",D)),w=G}if(w.visible=b.visible,w.wireframe=b.wireframe,S===Mi?w.side=b.shadowSide!==null?b.shadowSide:b.side:w.side=b.shadowSide!==null?b.shadowSide:d[b.side],w.alphaMap=b.alphaMap,w.alphaTest=b.alphaTest,w.map=b.map,w.clipShadows=b.clipShadows,w.clippingPlanes=b.clippingPlanes,w.clipIntersection=b.clipIntersection,w.displacementMap=b.displacementMap,w.displacementScale=b.displacementScale,w.displacementBias=b.displacementBias,w.wireframeLinewidth=b.wireframeLinewidth,w.linewidth=b.linewidth,R.isPointLight===!0&&w.isMeshDistanceMaterial===!0){const I=t.properties.get(w);I.light=R}return w}function _(M,b,R,S,w){if(M.visible===!1)return;if(M.layers.test(b.layers)&&(M.isMesh||M.isLine||M.isPoints)&&(M.castShadow||M.receiveShadow&&w===Mi)&&(!M.frustumCulled||i.intersectsObject(M))){M.modelViewMatrix.multiplyMatrices(R.matrixWorldInverse,M.matrixWorld);const N=e.update(M),z=M.material;if(Array.isArray(z)){const G=N.groups;for(let O=0,k=G.length;O<k;O++){const U=G[O],j=z[U.materialIndex];if(j&&j.visible){const Y=v(M,j,S,w);M.onBeforeShadow(t,M,b,R,N,Y,U),t.renderBufferDirect(R,null,N,Y,M,U),M.onAfterShadow(t,M,b,R,N,Y,U)}}}else if(z.visible){const G=v(M,z,S,w);M.onBeforeShadow(t,M,b,R,N,G,null),t.renderBufferDirect(R,null,N,G,M,null),M.onAfterShadow(t,M,b,R,N,G,null)}}const I=M.children;for(let N=0,z=I.length;N<z;N++)_(I[N],b,R,S,w)}function D(M){M.target.removeEventListener("dispose",D);for(const R in c){const S=c[R],w=M.target.uuid;w in S&&(S[w].dispose(),delete S[w])}}}const xF={[Th]:Ah,[Ch]:Dh,[Rh]:Lh,[yo]:Ph,[Ah]:Th,[Dh]:Ch,[Lh]:Rh,[Ph]:yo};function yF(t,e){function n(){let B=!1;const me=new Ct;let ee=null;const ne=new Ct(0,0,0,0);return{setMask:function(_e){ee!==_e&&!B&&(t.colorMask(_e,_e,_e,_e),ee=_e)},setLocked:function(_e){B=_e},setClear:function(_e,xe,We,wt,Gt){Gt===!0&&(_e*=wt,xe*=wt,We*=wt),me.set(_e,xe,We,wt),ne.equals(me)===!1&&(t.clearColor(_e,xe,We,wt),ne.copy(me))},reset:function(){B=!1,ee=null,ne.set(-1,0,0,0)}}}function i(){let B=!1,me=!1,ee=null,ne=null,_e=null;return{setReversed:function(xe){if(me!==xe){const We=e.get("EXT_clip_control");me?We.clipControlEXT(We.LOWER_LEFT_EXT,We.ZERO_TO_ONE_EXT):We.clipControlEXT(We.LOWER_LEFT_EXT,We.NEGATIVE_ONE_TO_ONE_EXT);const wt=_e;_e=null,this.setClear(wt)}me=xe},getReversed:function(){return me},setTest:function(xe){xe?le(t.DEPTH_TEST):Re(t.DEPTH_TEST)},setMask:function(xe){ee!==xe&&!B&&(t.depthMask(xe),ee=xe)},setFunc:function(xe){if(me&&(xe=xF[xe]),ne!==xe){switch(xe){case Th:t.depthFunc(t.NEVER);break;case Ah:t.depthFunc(t.ALWAYS);break;case Ch:t.depthFunc(t.LESS);break;case yo:t.depthFunc(t.LEQUAL);break;case Rh:t.depthFunc(t.EQUAL);break;case Ph:t.depthFunc(t.GEQUAL);break;case Dh:t.depthFunc(t.GREATER);break;case Lh:t.depthFunc(t.NOTEQUAL);break;default:t.depthFunc(t.LEQUAL)}ne=xe}},setLocked:function(xe){B=xe},setClear:function(xe){_e!==xe&&(me&&(xe=1-xe),t.clearDepth(xe),_e=xe)},reset:function(){B=!1,ee=null,ne=null,_e=null,me=!1}}}function r(){let B=!1,me=null,ee=null,ne=null,_e=null,xe=null,We=null,wt=null,Gt=null;return{setTest:function(ot){B||(ot?le(t.STENCIL_TEST):Re(t.STENCIL_TEST))},setMask:function(ot){me!==ot&&!B&&(t.stencilMask(ot),me=ot)},setFunc:function(ot,Bn,pi){(ee!==ot||ne!==Bn||_e!==pi)&&(t.stencilFunc(ot,Bn,pi),ee=ot,ne=Bn,_e=pi)},setOp:function(ot,Bn,pi){(xe!==ot||We!==Bn||wt!==pi)&&(t.stencilOp(ot,Bn,pi),xe=ot,We=Bn,wt=pi)},setLocked:function(ot){B=ot},setClear:function(ot){Gt!==ot&&(t.clearStencil(ot),Gt=ot)},reset:function(){B=!1,me=null,ee=null,ne=null,_e=null,xe=null,We=null,wt=null,Gt=null}}}const s=new n,o=new i,a=new r,l=new WeakMap,c=new WeakMap;let u={},d={},f=new WeakMap,p=[],g=null,y=!1,m=null,h=null,x=null,v=null,_=null,D=null,M=null,b=new nt(0,0,0),R=0,S=!1,w=null,A=null,I=null,N=null,z=null;const G=t.getParameter(t.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let O=!1,k=0;const U=t.getParameter(t.VERSION);U.indexOf("WebGL")!==-1?(k=parseFloat(/^WebGL (\d)/.exec(U)[1]),O=k>=1):U.indexOf("OpenGL ES")!==-1&&(k=parseFloat(/^OpenGL ES (\d)/.exec(U)[1]),O=k>=2);let j=null,Y={};const $=t.getParameter(t.SCISSOR_BOX),ae=t.getParameter(t.VIEWPORT),Ce=new Ct().fromArray($),Q=new Ct().fromArray(ae);function re(B,me,ee,ne){const _e=new Uint8Array(4),xe=t.createTexture();t.bindTexture(B,xe),t.texParameteri(B,t.TEXTURE_MIN_FILTER,t.NEAREST),t.texParameteri(B,t.TEXTURE_MAG_FILTER,t.NEAREST);for(let We=0;We<ee;We++)B===t.TEXTURE_3D||B===t.TEXTURE_2D_ARRAY?t.texImage3D(me,0,t.RGBA,1,1,ne,0,t.RGBA,t.UNSIGNED_BYTE,_e):t.texImage2D(me+We,0,t.RGBA,1,1,0,t.RGBA,t.UNSIGNED_BYTE,_e);return xe}const fe={};fe[t.TEXTURE_2D]=re(t.TEXTURE_2D,t.TEXTURE_2D,1),fe[t.TEXTURE_CUBE_MAP]=re(t.TEXTURE_CUBE_MAP,t.TEXTURE_CUBE_MAP_POSITIVE_X,6),fe[t.TEXTURE_2D_ARRAY]=re(t.TEXTURE_2D_ARRAY,t.TEXTURE_2D_ARRAY,1,1),fe[t.TEXTURE_3D]=re(t.TEXTURE_3D,t.TEXTURE_3D,1,1),s.setClear(0,0,0,1),o.setClear(1),a.setClear(0),le(t.DEPTH_TEST),o.setFunc(yo),Le(!1),Oe(P0),le(t.CULL_FACE),F(br);function le(B){u[B]!==!0&&(t.enable(B),u[B]=!0)}function Re(B){u[B]!==!1&&(t.disable(B),u[B]=!1)}function Ue(B,me){return d[B]!==me?(t.bindFramebuffer(B,me),d[B]=me,B===t.DRAW_FRAMEBUFFER&&(d[t.FRAMEBUFFER]=me),B===t.FRAMEBUFFER&&(d[t.DRAW_FRAMEBUFFER]=me),!0):!1}function Fe(B,me){let ee=p,ne=!1;if(B){ee=f.get(me),ee===void 0&&(ee=[],f.set(me,ee));const _e=B.textures;if(ee.length!==_e.length||ee[0]!==t.COLOR_ATTACHMENT0){for(let xe=0,We=_e.length;xe<We;xe++)ee[xe]=t.COLOR_ATTACHMENT0+xe;ee.length=_e.length,ne=!0}}else ee[0]!==t.BACK&&(ee[0]=t.BACK,ne=!0);ne&&t.drawBuffers(ee)}function se(B){return g!==B?(t.useProgram(B),g=B,!0):!1}const pe={[Zr]:t.FUNC_ADD,[kL]:t.FUNC_SUBTRACT,[NL]:t.FUNC_REVERSE_SUBTRACT};pe[IL]=t.MIN,pe[FL]=t.MAX;const ke={[OL]:t.ZERO,[zL]:t.ONE,[BL]:t.SRC_COLOR,[Mh]:t.SRC_ALPHA,[XL]:t.SRC_ALPHA_SATURATE,[WL]:t.DST_COLOR,[HL]:t.DST_ALPHA,[VL]:t.ONE_MINUS_SRC_COLOR,[bh]:t.ONE_MINUS_SRC_ALPHA,[jL]:t.ONE_MINUS_DST_COLOR,[GL]:t.ONE_MINUS_DST_ALPHA,[$L]:t.CONSTANT_COLOR,[YL]:t.ONE_MINUS_CONSTANT_COLOR,[KL]:t.CONSTANT_ALPHA,[qL]:t.ONE_MINUS_CONSTANT_ALPHA};function F(B,me,ee,ne,_e,xe,We,wt,Gt,ot){if(B===br){y===!0&&(Re(t.BLEND),y=!1);return}if(y===!1&&(le(t.BLEND),y=!0),B!==UL){if(B!==m||ot!==S){if((h!==Zr||_!==Zr)&&(t.blendEquation(t.FUNC_ADD),h=Zr,_=Zr),ot)switch(B){case oo:t.blendFuncSeparate(t.ONE,t.ONE_MINUS_SRC_ALPHA,t.ONE,t.ONE_MINUS_SRC_ALPHA);break;case D0:t.blendFunc(t.ONE,t.ONE);break;case L0:t.blendFuncSeparate(t.ZERO,t.ONE_MINUS_SRC_COLOR,t.ZERO,t.ONE);break;case U0:t.blendFuncSeparate(t.ZERO,t.SRC_COLOR,t.ZERO,t.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",B);break}else switch(B){case oo:t.blendFuncSeparate(t.SRC_ALPHA,t.ONE_MINUS_SRC_ALPHA,t.ONE,t.ONE_MINUS_SRC_ALPHA);break;case D0:t.blendFunc(t.SRC_ALPHA,t.ONE);break;case L0:t.blendFuncSeparate(t.ZERO,t.ONE_MINUS_SRC_COLOR,t.ZERO,t.ONE);break;case U0:t.blendFunc(t.ZERO,t.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",B);break}x=null,v=null,D=null,M=null,b.set(0,0,0),R=0,m=B,S=ot}return}_e=_e||me,xe=xe||ee,We=We||ne,(me!==h||_e!==_)&&(t.blendEquationSeparate(pe[me],pe[_e]),h=me,_=_e),(ee!==x||ne!==v||xe!==D||We!==M)&&(t.blendFuncSeparate(ke[ee],ke[ne],ke[xe],ke[We]),x=ee,v=ne,D=xe,M=We),(wt.equals(b)===!1||Gt!==R)&&(t.blendColor(wt.r,wt.g,wt.b,Gt),b.copy(wt),R=Gt),m=B,S=!1}function Ne(B,me){B.side===Ai?Re(t.CULL_FACE):le(t.CULL_FACE);let ee=B.side===pn;me&&(ee=!ee),Le(ee),B.blending===oo&&B.transparent===!1?F(br):F(B.blending,B.blendEquation,B.blendSrc,B.blendDst,B.blendEquationAlpha,B.blendSrcAlpha,B.blendDstAlpha,B.blendColor,B.blendAlpha,B.premultipliedAlpha),o.setFunc(B.depthFunc),o.setTest(B.depthTest),o.setMask(B.depthWrite),s.setMask(B.colorWrite);const ne=B.stencilWrite;a.setTest(ne),ne&&(a.setMask(B.stencilWriteMask),a.setFunc(B.stencilFunc,B.stencilRef,B.stencilFuncMask),a.setOp(B.stencilFail,B.stencilZFail,B.stencilZPass)),qe(B.polygonOffset,B.polygonOffsetFactor,B.polygonOffsetUnits),B.alphaToCoverage===!0?le(t.SAMPLE_ALPHA_TO_COVERAGE):Re(t.SAMPLE_ALPHA_TO_COVERAGE)}function Le(B){w!==B&&(B?t.frontFace(t.CW):t.frontFace(t.CCW),w=B)}function Oe(B){B!==PL?(le(t.CULL_FACE),B!==A&&(B===P0?t.cullFace(t.BACK):B===DL?t.cullFace(t.FRONT):t.cullFace(t.FRONT_AND_BACK))):Re(t.CULL_FACE),A=B}function Me(B){B!==I&&(O&&t.lineWidth(B),I=B)}function qe(B,me,ee){B?(le(t.POLYGON_OFFSET_FILL),(N!==me||z!==ee)&&(t.polygonOffset(me,ee),N=me,z=ee)):Re(t.POLYGON_OFFSET_FILL)}function Ee(B){B?le(t.SCISSOR_TEST):Re(t.SCISSOR_TEST)}function L(B){B===void 0&&(B=t.TEXTURE0+G-1),j!==B&&(t.activeTexture(B),j=B)}function T(B,me,ee){ee===void 0&&(j===null?ee=t.TEXTURE0+G-1:ee=j);let ne=Y[ee];ne===void 0&&(ne={type:void 0,texture:void 0},Y[ee]=ne),(ne.type!==B||ne.texture!==me)&&(j!==ee&&(t.activeTexture(ee),j=ee),t.bindTexture(B,me||fe[B]),ne.type=B,ne.texture=me)}function W(){const B=Y[j];B!==void 0&&B.type!==void 0&&(t.bindTexture(B.type,null),B.type=void 0,B.texture=void 0)}function te(){try{t.compressedTexImage2D.apply(t,arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function ie(){try{t.compressedTexImage3D.apply(t,arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function X(){try{t.texSubImage2D.apply(t,arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function de(){try{t.texSubImage3D.apply(t,arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function ue(){try{t.compressedTexSubImage2D.apply(t,arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function ge(){try{t.compressedTexSubImage3D.apply(t,arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function Ie(){try{t.texStorage2D.apply(t,arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function J(){try{t.texStorage3D.apply(t,arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function ve(){try{t.texImage2D.apply(t,arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function Be(){try{t.texImage3D.apply(t,arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function He(B){Ce.equals(B)===!1&&(t.scissor(B.x,B.y,B.z,B.w),Ce.copy(B))}function we(B){Q.equals(B)===!1&&(t.viewport(B.x,B.y,B.z,B.w),Q.copy(B))}function Ze(B,me){let ee=c.get(me);ee===void 0&&(ee=new WeakMap,c.set(me,ee));let ne=ee.get(B);ne===void 0&&(ne=t.getUniformBlockIndex(me,B.name),ee.set(B,ne))}function $e(B,me){const ne=c.get(me).get(B);l.get(me)!==ne&&(t.uniformBlockBinding(me,ne,B.__bindingPointIndex),l.set(me,ne))}function ut(){t.disable(t.BLEND),t.disable(t.CULL_FACE),t.disable(t.DEPTH_TEST),t.disable(t.POLYGON_OFFSET_FILL),t.disable(t.SCISSOR_TEST),t.disable(t.STENCIL_TEST),t.disable(t.SAMPLE_ALPHA_TO_COVERAGE),t.blendEquation(t.FUNC_ADD),t.blendFunc(t.ONE,t.ZERO),t.blendFuncSeparate(t.ONE,t.ZERO,t.ONE,t.ZERO),t.blendColor(0,0,0,0),t.colorMask(!0,!0,!0,!0),t.clearColor(0,0,0,0),t.depthMask(!0),t.depthFunc(t.LESS),o.setReversed(!1),t.clearDepth(1),t.stencilMask(4294967295),t.stencilFunc(t.ALWAYS,0,4294967295),t.stencilOp(t.KEEP,t.KEEP,t.KEEP),t.clearStencil(0),t.cullFace(t.BACK),t.frontFace(t.CCW),t.polygonOffset(0,0),t.activeTexture(t.TEXTURE0),t.bindFramebuffer(t.FRAMEBUFFER,null),t.bindFramebuffer(t.DRAW_FRAMEBUFFER,null),t.bindFramebuffer(t.READ_FRAMEBUFFER,null),t.useProgram(null),t.lineWidth(1),t.scissor(0,0,t.canvas.width,t.canvas.height),t.viewport(0,0,t.canvas.width,t.canvas.height),u={},j=null,Y={},d={},f=new WeakMap,p=[],g=null,y=!1,m=null,h=null,x=null,v=null,_=null,D=null,M=null,b=new nt(0,0,0),R=0,S=!1,w=null,A=null,I=null,N=null,z=null,Ce.set(0,0,t.canvas.width,t.canvas.height),Q.set(0,0,t.canvas.width,t.canvas.height),s.reset(),o.reset(),a.reset()}return{buffers:{color:s,depth:o,stencil:a},enable:le,disable:Re,bindFramebuffer:Ue,drawBuffers:Fe,useProgram:se,setBlending:F,setMaterial:Ne,setFlipSided:Le,setCullFace:Oe,setLineWidth:Me,setPolygonOffset:qe,setScissorTest:Ee,activeTexture:L,bindTexture:T,unbindTexture:W,compressedTexImage2D:te,compressedTexImage3D:ie,texImage2D:ve,texImage3D:Be,updateUBOMapping:Ze,uniformBlockBinding:$e,texStorage2D:Ie,texStorage3D:J,texSubImage2D:X,texSubImage3D:de,compressedTexSubImage2D:ue,compressedTexSubImage3D:ge,scissor:He,viewport:we,reset:ut}}function Ax(t,e,n,i){const r=_F(i);switch(n){case iw:return t*e;case sw:return t*e;case ow:return t*e*2;case aw:return t*e/r.components*r.byteLength;case jm:return t*e/r.components*r.byteLength;case lw:return t*e*2/r.components*r.byteLength;case Xm:return t*e*2/r.components*r.byteLength;case rw:return t*e*3/r.components*r.byteLength;case Zn:return t*e*4/r.components*r.byteLength;case $m:return t*e*4/r.components*r.byteLength;case Sc:case wc:return Math.floor((t+3)/4)*Math.floor((e+3)/4)*8;case Ec:case Mc:return Math.floor((t+3)/4)*Math.floor((e+3)/4)*16;case Oh:case Bh:return Math.max(t,16)*Math.max(e,8)/4;case Fh:case zh:return Math.max(t,8)*Math.max(e,8)/2;case Vh:case Hh:return Math.floor((t+3)/4)*Math.floor((e+3)/4)*8;case Gh:return Math.floor((t+3)/4)*Math.floor((e+3)/4)*16;case Wh:return Math.floor((t+3)/4)*Math.floor((e+3)/4)*16;case jh:return Math.floor((t+4)/5)*Math.floor((e+3)/4)*16;case Xh:return Math.floor((t+4)/5)*Math.floor((e+4)/5)*16;case $h:return Math.floor((t+5)/6)*Math.floor((e+4)/5)*16;case Yh:return Math.floor((t+5)/6)*Math.floor((e+5)/6)*16;case Kh:return Math.floor((t+7)/8)*Math.floor((e+4)/5)*16;case qh:return Math.floor((t+7)/8)*Math.floor((e+5)/6)*16;case Zh:return Math.floor((t+7)/8)*Math.floor((e+7)/8)*16;case Qh:return Math.floor((t+9)/10)*Math.floor((e+4)/5)*16;case Jh:return Math.floor((t+9)/10)*Math.floor((e+5)/6)*16;case ep:return Math.floor((t+9)/10)*Math.floor((e+7)/8)*16;case tp:return Math.floor((t+9)/10)*Math.floor((e+9)/10)*16;case np:return Math.floor((t+11)/12)*Math.floor((e+9)/10)*16;case ip:return Math.floor((t+11)/12)*Math.floor((e+11)/12)*16;case bc:case rp:case sp:return Math.ceil(t/4)*Math.ceil(e/4)*16;case cw:case op:return Math.ceil(t/4)*Math.ceil(e/4)*8;case ap:case lp:return Math.ceil(t/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${n} format.`)}function _F(t){switch(t){case Hi:case ew:return{byteLength:1,components:1};case Ga:case tw:case tl:return{byteLength:2,components:1};case Gm:case Wm:return{byteLength:2,components:4};case ps:case Hm:case Di:return{byteLength:4,components:1};case nw:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${t}.`)}function SF(t,e,n,i,r,s,o){const a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new st,u=new WeakMap;let d;const f=new WeakMap;let p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(L,T){return p?new OffscreenCanvas(L,T):cu("canvas")}function y(L,T,W){let te=1;const ie=Ee(L);if((ie.width>W||ie.height>W)&&(te=W/Math.max(ie.width,ie.height)),te<1)if(typeof HTMLImageElement<"u"&&L instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&L instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&L instanceof ImageBitmap||typeof VideoFrame<"u"&&L instanceof VideoFrame){const X=Math.floor(te*ie.width),de=Math.floor(te*ie.height);d===void 0&&(d=g(X,de));const ue=T?g(X,de):d;return ue.width=X,ue.height=de,ue.getContext("2d").drawImage(L,0,0,X,de),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+ie.width+"x"+ie.height+") to ("+X+"x"+de+")."),ue}else return"data"in L&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+ie.width+"x"+ie.height+")."),L;return L}function m(L){return L.generateMipmaps}function h(L){t.generateMipmap(L)}function x(L){return L.isWebGLCubeRenderTarget?t.TEXTURE_CUBE_MAP:L.isWebGL3DRenderTarget?t.TEXTURE_3D:L.isWebGLArrayRenderTarget||L.isCompressedArrayTexture?t.TEXTURE_2D_ARRAY:t.TEXTURE_2D}function v(L,T,W,te,ie=!1){if(L!==null){if(t[L]!==void 0)return t[L];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+L+"'")}let X=T;if(T===t.RED&&(W===t.FLOAT&&(X=t.R32F),W===t.HALF_FLOAT&&(X=t.R16F),W===t.UNSIGNED_BYTE&&(X=t.R8)),T===t.RED_INTEGER&&(W===t.UNSIGNED_BYTE&&(X=t.R8UI),W===t.UNSIGNED_SHORT&&(X=t.R16UI),W===t.UNSIGNED_INT&&(X=t.R32UI),W===t.BYTE&&(X=t.R8I),W===t.SHORT&&(X=t.R16I),W===t.INT&&(X=t.R32I)),T===t.RG&&(W===t.FLOAT&&(X=t.RG32F),W===t.HALF_FLOAT&&(X=t.RG16F),W===t.UNSIGNED_BYTE&&(X=t.RG8)),T===t.RG_INTEGER&&(W===t.UNSIGNED_BYTE&&(X=t.RG8UI),W===t.UNSIGNED_SHORT&&(X=t.RG16UI),W===t.UNSIGNED_INT&&(X=t.RG32UI),W===t.BYTE&&(X=t.RG8I),W===t.SHORT&&(X=t.RG16I),W===t.INT&&(X=t.RG32I)),T===t.RGB_INTEGER&&(W===t.UNSIGNED_BYTE&&(X=t.RGB8UI),W===t.UNSIGNED_SHORT&&(X=t.RGB16UI),W===t.UNSIGNED_INT&&(X=t.RGB32UI),W===t.BYTE&&(X=t.RGB8I),W===t.SHORT&&(X=t.RGB16I),W===t.INT&&(X=t.RGB32I)),T===t.RGBA_INTEGER&&(W===t.UNSIGNED_BYTE&&(X=t.RGBA8UI),W===t.UNSIGNED_SHORT&&(X=t.RGBA16UI),W===t.UNSIGNED_INT&&(X=t.RGBA32UI),W===t.BYTE&&(X=t.RGBA8I),W===t.SHORT&&(X=t.RGBA16I),W===t.INT&&(X=t.RGBA32I)),T===t.RGB&&W===t.UNSIGNED_INT_5_9_9_9_REV&&(X=t.RGB9_E5),T===t.RGBA){const de=ie?Wu:Je.getTransfer(te);W===t.FLOAT&&(X=t.RGBA32F),W===t.HALF_FLOAT&&(X=t.RGBA16F),W===t.UNSIGNED_BYTE&&(X=de===lt?t.SRGB8_ALPHA8:t.RGBA8),W===t.UNSIGNED_SHORT_4_4_4_4&&(X=t.RGBA4),W===t.UNSIGNED_SHORT_5_5_5_1&&(X=t.RGB5_A1)}return(X===t.R16F||X===t.R32F||X===t.RG16F||X===t.RG32F||X===t.RGBA16F||X===t.RGBA32F)&&e.get("EXT_color_buffer_float"),X}function _(L,T){let W;return L?T===null||T===ps||T===wo?W=t.DEPTH24_STENCIL8:T===Di?W=t.DEPTH32F_STENCIL8:T===Ga&&(W=t.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):T===null||T===ps||T===wo?W=t.DEPTH_COMPONENT24:T===Di?W=t.DEPTH_COMPONENT32F:T===Ga&&(W=t.DEPTH_COMPONENT16),W}function D(L,T){return m(L)===!0||L.isFramebufferTexture&&L.minFilter!==ti&&L.minFilter!==qn?Math.log2(Math.max(T.width,T.height))+1:L.mipmaps!==void 0&&L.mipmaps.length>0?L.mipmaps.length:L.isCompressedTexture&&Array.isArray(L.image)?T.mipmaps.length:1}function M(L){const T=L.target;T.removeEventListener("dispose",M),R(T),T.isVideoTexture&&u.delete(T)}function b(L){const T=L.target;T.removeEventListener("dispose",b),w(T)}function R(L){const T=i.get(L);if(T.__webglInit===void 0)return;const W=L.source,te=f.get(W);if(te){const ie=te[T.__cacheKey];ie.usedTimes--,ie.usedTimes===0&&S(L),Object.keys(te).length===0&&f.delete(W)}i.remove(L)}function S(L){const T=i.get(L);t.deleteTexture(T.__webglTexture);const W=L.source,te=f.get(W);delete te[T.__cacheKey],o.memory.textures--}function w(L){const T=i.get(L);if(L.depthTexture&&(L.depthTexture.dispose(),i.remove(L.depthTexture)),L.isWebGLCubeRenderTarget)for(let te=0;te<6;te++){if(Array.isArray(T.__webglFramebuffer[te]))for(let ie=0;ie<T.__webglFramebuffer[te].length;ie++)t.deleteFramebuffer(T.__webglFramebuffer[te][ie]);else t.deleteFramebuffer(T.__webglFramebuffer[te]);T.__webglDepthbuffer&&t.deleteRenderbuffer(T.__webglDepthbuffer[te])}else{if(Array.isArray(T.__webglFramebuffer))for(let te=0;te<T.__webglFramebuffer.length;te++)t.deleteFramebuffer(T.__webglFramebuffer[te]);else t.deleteFramebuffer(T.__webglFramebuffer);if(T.__webglDepthbuffer&&t.deleteRenderbuffer(T.__webglDepthbuffer),T.__webglMultisampledFramebuffer&&t.deleteFramebuffer(T.__webglMultisampledFramebuffer),T.__webglColorRenderbuffer)for(let te=0;te<T.__webglColorRenderbuffer.length;te++)T.__webglColorRenderbuffer[te]&&t.deleteRenderbuffer(T.__webglColorRenderbuffer[te]);T.__webglDepthRenderbuffer&&t.deleteRenderbuffer(T.__webglDepthRenderbuffer)}const W=L.textures;for(let te=0,ie=W.length;te<ie;te++){const X=i.get(W[te]);X.__webglTexture&&(t.deleteTexture(X.__webglTexture),o.memory.textures--),i.remove(W[te])}i.remove(L)}let A=0;function I(){A=0}function N(){const L=A;return L>=r.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+L+" texture units while this GPU supports only "+r.maxTextures),A+=1,L}function z(L){const T=[];return T.push(L.wrapS),T.push(L.wrapT),T.push(L.wrapR||0),T.push(L.magFilter),T.push(L.minFilter),T.push(L.anisotropy),T.push(L.internalFormat),T.push(L.format),T.push(L.type),T.push(L.generateMipmaps),T.push(L.premultiplyAlpha),T.push(L.flipY),T.push(L.unpackAlignment),T.push(L.colorSpace),T.join()}function G(L,T){const W=i.get(L);if(L.isVideoTexture&&Me(L),L.isRenderTargetTexture===!1&&L.version>0&&W.__version!==L.version){const te=L.image;if(te===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(te.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{Q(W,L,T);return}}n.bindTexture(t.TEXTURE_2D,W.__webglTexture,t.TEXTURE0+T)}function O(L,T){const W=i.get(L);if(L.version>0&&W.__version!==L.version){Q(W,L,T);return}n.bindTexture(t.TEXTURE_2D_ARRAY,W.__webglTexture,t.TEXTURE0+T)}function k(L,T){const W=i.get(L);if(L.version>0&&W.__version!==L.version){Q(W,L,T);return}n.bindTexture(t.TEXTURE_3D,W.__webglTexture,t.TEXTURE0+T)}function U(L,T){const W=i.get(L);if(L.version>0&&W.__version!==L.version){re(W,L,T);return}n.bindTexture(t.TEXTURE_CUBE_MAP,W.__webglTexture,t.TEXTURE0+T)}const j={[Nh]:t.REPEAT,[is]:t.CLAMP_TO_EDGE,[Ih]:t.MIRRORED_REPEAT},Y={[ti]:t.NEAREST,[oU]:t.NEAREST_MIPMAP_NEAREST,[Dl]:t.NEAREST_MIPMAP_LINEAR,[qn]:t.LINEAR,[Nd]:t.LINEAR_MIPMAP_NEAREST,[pr]:t.LINEAR_MIPMAP_LINEAR},$={[dU]:t.NEVER,[vU]:t.ALWAYS,[fU]:t.LESS,[uw]:t.LEQUAL,[hU]:t.EQUAL,[gU]:t.GEQUAL,[pU]:t.GREATER,[mU]:t.NOTEQUAL};function ae(L,T){if(T.type===Di&&e.has("OES_texture_float_linear")===!1&&(T.magFilter===qn||T.magFilter===Nd||T.magFilter===Dl||T.magFilter===pr||T.minFilter===qn||T.minFilter===Nd||T.minFilter===Dl||T.minFilter===pr)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),t.texParameteri(L,t.TEXTURE_WRAP_S,j[T.wrapS]),t.texParameteri(L,t.TEXTURE_WRAP_T,j[T.wrapT]),(L===t.TEXTURE_3D||L===t.TEXTURE_2D_ARRAY)&&t.texParameteri(L,t.TEXTURE_WRAP_R,j[T.wrapR]),t.texParameteri(L,t.TEXTURE_MAG_FILTER,Y[T.magFilter]),t.texParameteri(L,t.TEXTURE_MIN_FILTER,Y[T.minFilter]),T.compareFunction&&(t.texParameteri(L,t.TEXTURE_COMPARE_MODE,t.COMPARE_REF_TO_TEXTURE),t.texParameteri(L,t.TEXTURE_COMPARE_FUNC,$[T.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(T.magFilter===ti||T.minFilter!==Dl&&T.minFilter!==pr||T.type===Di&&e.has("OES_texture_float_linear")===!1)return;if(T.anisotropy>1||i.get(T).__currentAnisotropy){const W=e.get("EXT_texture_filter_anisotropic");t.texParameterf(L,W.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(T.anisotropy,r.getMaxAnisotropy())),i.get(T).__currentAnisotropy=T.anisotropy}}}function Ce(L,T){let W=!1;L.__webglInit===void 0&&(L.__webglInit=!0,T.addEventListener("dispose",M));const te=T.source;let ie=f.get(te);ie===void 0&&(ie={},f.set(te,ie));const X=z(T);if(X!==L.__cacheKey){ie[X]===void 0&&(ie[X]={texture:t.createTexture(),usedTimes:0},o.memory.textures++,W=!0),ie[X].usedTimes++;const de=ie[L.__cacheKey];de!==void 0&&(ie[L.__cacheKey].usedTimes--,de.usedTimes===0&&S(T)),L.__cacheKey=X,L.__webglTexture=ie[X].texture}return W}function Q(L,T,W){let te=t.TEXTURE_2D;(T.isDataArrayTexture||T.isCompressedArrayTexture)&&(te=t.TEXTURE_2D_ARRAY),T.isData3DTexture&&(te=t.TEXTURE_3D);const ie=Ce(L,T),X=T.source;n.bindTexture(te,L.__webglTexture,t.TEXTURE0+W);const de=i.get(X);if(X.version!==de.__version||ie===!0){n.activeTexture(t.TEXTURE0+W);const ue=Je.getPrimaries(Je.workingColorSpace),ge=T.colorSpace===ur?null:Je.getPrimaries(T.colorSpace),Ie=T.colorSpace===ur||ue===ge?t.NONE:t.BROWSER_DEFAULT_WEBGL;t.pixelStorei(t.UNPACK_FLIP_Y_WEBGL,T.flipY),t.pixelStorei(t.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),t.pixelStorei(t.UNPACK_ALIGNMENT,T.unpackAlignment),t.pixelStorei(t.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ie);let J=y(T.image,!1,r.maxTextureSize);J=qe(T,J);const ve=s.convert(T.format,T.colorSpace),Be=s.convert(T.type);let He=v(T.internalFormat,ve,Be,T.colorSpace,T.isVideoTexture);ae(te,T);let we;const Ze=T.mipmaps,$e=T.isVideoTexture!==!0,ut=de.__version===void 0||ie===!0,B=X.dataReady,me=D(T,J);if(T.isDepthTexture)He=_(T.format===Eo,T.type),ut&&($e?n.texStorage2D(t.TEXTURE_2D,1,He,J.width,J.height):n.texImage2D(t.TEXTURE_2D,0,He,J.width,J.height,0,ve,Be,null));else if(T.isDataTexture)if(Ze.length>0){$e&&ut&&n.texStorage2D(t.TEXTURE_2D,me,He,Ze[0].width,Ze[0].height);for(let ee=0,ne=Ze.length;ee<ne;ee++)we=Ze[ee],$e?B&&n.texSubImage2D(t.TEXTURE_2D,ee,0,0,we.width,we.height,ve,Be,we.data):n.texImage2D(t.TEXTURE_2D,ee,He,we.width,we.height,0,ve,Be,we.data);T.generateMipmaps=!1}else $e?(ut&&n.texStorage2D(t.TEXTURE_2D,me,He,J.width,J.height),B&&n.texSubImage2D(t.TEXTURE_2D,0,0,0,J.width,J.height,ve,Be,J.data)):n.texImage2D(t.TEXTURE_2D,0,He,J.width,J.height,0,ve,Be,J.data);else if(T.isCompressedTexture)if(T.isCompressedArrayTexture){$e&&ut&&n.texStorage3D(t.TEXTURE_2D_ARRAY,me,He,Ze[0].width,Ze[0].height,J.depth);for(let ee=0,ne=Ze.length;ee<ne;ee++)if(we=Ze[ee],T.format!==Zn)if(ve!==null)if($e){if(B)if(T.layerUpdates.size>0){const _e=Ax(we.width,we.height,T.format,T.type);for(const xe of T.layerUpdates){const We=we.data.subarray(xe*_e/we.data.BYTES_PER_ELEMENT,(xe+1)*_e/we.data.BYTES_PER_ELEMENT);n.compressedTexSubImage3D(t.TEXTURE_2D_ARRAY,ee,0,0,xe,we.width,we.height,1,ve,We)}T.clearLayerUpdates()}else n.compressedTexSubImage3D(t.TEXTURE_2D_ARRAY,ee,0,0,0,we.width,we.height,J.depth,ve,we.data)}else n.compressedTexImage3D(t.TEXTURE_2D_ARRAY,ee,He,we.width,we.height,J.depth,0,we.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else $e?B&&n.texSubImage3D(t.TEXTURE_2D_ARRAY,ee,0,0,0,we.width,we.height,J.depth,ve,Be,we.data):n.texImage3D(t.TEXTURE_2D_ARRAY,ee,He,we.width,we.height,J.depth,0,ve,Be,we.data)}else{$e&&ut&&n.texStorage2D(t.TEXTURE_2D,me,He,Ze[0].width,Ze[0].height);for(let ee=0,ne=Ze.length;ee<ne;ee++)we=Ze[ee],T.format!==Zn?ve!==null?$e?B&&n.compressedTexSubImage2D(t.TEXTURE_2D,ee,0,0,we.width,we.height,ve,we.data):n.compressedTexImage2D(t.TEXTURE_2D,ee,He,we.width,we.height,0,we.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):$e?B&&n.texSubImage2D(t.TEXTURE_2D,ee,0,0,we.width,we.height,ve,Be,we.data):n.texImage2D(t.TEXTURE_2D,ee,He,we.width,we.height,0,ve,Be,we.data)}else if(T.isDataArrayTexture)if($e){if(ut&&n.texStorage3D(t.TEXTURE_2D_ARRAY,me,He,J.width,J.height,J.depth),B)if(T.layerUpdates.size>0){const ee=Ax(J.width,J.height,T.format,T.type);for(const ne of T.layerUpdates){const _e=J.data.subarray(ne*ee/J.data.BYTES_PER_ELEMENT,(ne+1)*ee/J.data.BYTES_PER_ELEMENT);n.texSubImage3D(t.TEXTURE_2D_ARRAY,0,0,0,ne,J.width,J.height,1,ve,Be,_e)}T.clearLayerUpdates()}else n.texSubImage3D(t.TEXTURE_2D_ARRAY,0,0,0,0,J.width,J.height,J.depth,ve,Be,J.data)}else n.texImage3D(t.TEXTURE_2D_ARRAY,0,He,J.width,J.height,J.depth,0,ve,Be,J.data);else if(T.isData3DTexture)$e?(ut&&n.texStorage3D(t.TEXTURE_3D,me,He,J.width,J.height,J.depth),B&&n.texSubImage3D(t.TEXTURE_3D,0,0,0,0,J.width,J.height,J.depth,ve,Be,J.data)):n.texImage3D(t.TEXTURE_3D,0,He,J.width,J.height,J.depth,0,ve,Be,J.data);else if(T.isFramebufferTexture){if(ut)if($e)n.texStorage2D(t.TEXTURE_2D,me,He,J.width,J.height);else{let ee=J.width,ne=J.height;for(let _e=0;_e<me;_e++)n.texImage2D(t.TEXTURE_2D,_e,He,ee,ne,0,ve,Be,null),ee>>=1,ne>>=1}}else if(Ze.length>0){if($e&&ut){const ee=Ee(Ze[0]);n.texStorage2D(t.TEXTURE_2D,me,He,ee.width,ee.height)}for(let ee=0,ne=Ze.length;ee<ne;ee++)we=Ze[ee],$e?B&&n.texSubImage2D(t.TEXTURE_2D,ee,0,0,ve,Be,we):n.texImage2D(t.TEXTURE_2D,ee,He,ve,Be,we);T.generateMipmaps=!1}else if($e){if(ut){const ee=Ee(J);n.texStorage2D(t.TEXTURE_2D,me,He,ee.width,ee.height)}B&&n.texSubImage2D(t.TEXTURE_2D,0,0,0,ve,Be,J)}else n.texImage2D(t.TEXTURE_2D,0,He,ve,Be,J);m(T)&&h(te),de.__version=X.version,T.onUpdate&&T.onUpdate(T)}L.__version=T.version}function re(L,T,W){if(T.image.length!==6)return;const te=Ce(L,T),ie=T.source;n.bindTexture(t.TEXTURE_CUBE_MAP,L.__webglTexture,t.TEXTURE0+W);const X=i.get(ie);if(ie.version!==X.__version||te===!0){n.activeTexture(t.TEXTURE0+W);const de=Je.getPrimaries(Je.workingColorSpace),ue=T.colorSpace===ur?null:Je.getPrimaries(T.colorSpace),ge=T.colorSpace===ur||de===ue?t.NONE:t.BROWSER_DEFAULT_WEBGL;t.pixelStorei(t.UNPACK_FLIP_Y_WEBGL,T.flipY),t.pixelStorei(t.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),t.pixelStorei(t.UNPACK_ALIGNMENT,T.unpackAlignment),t.pixelStorei(t.UNPACK_COLORSPACE_CONVERSION_WEBGL,ge);const Ie=T.isCompressedTexture||T.image[0].isCompressedTexture,J=T.image[0]&&T.image[0].isDataTexture,ve=[];for(let ne=0;ne<6;ne++)!Ie&&!J?ve[ne]=y(T.image[ne],!0,r.maxCubemapSize):ve[ne]=J?T.image[ne].image:T.image[ne],ve[ne]=qe(T,ve[ne]);const Be=ve[0],He=s.convert(T.format,T.colorSpace),we=s.convert(T.type),Ze=v(T.internalFormat,He,we,T.colorSpace),$e=T.isVideoTexture!==!0,ut=X.__version===void 0||te===!0,B=ie.dataReady;let me=D(T,Be);ae(t.TEXTURE_CUBE_MAP,T);let ee;if(Ie){$e&&ut&&n.texStorage2D(t.TEXTURE_CUBE_MAP,me,Ze,Be.width,Be.height);for(let ne=0;ne<6;ne++){ee=ve[ne].mipmaps;for(let _e=0;_e<ee.length;_e++){const xe=ee[_e];T.format!==Zn?He!==null?$e?B&&n.compressedTexSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+ne,_e,0,0,xe.width,xe.height,He,xe.data):n.compressedTexImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+ne,_e,Ze,xe.width,xe.height,0,xe.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):$e?B&&n.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+ne,_e,0,0,xe.width,xe.height,He,we,xe.data):n.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+ne,_e,Ze,xe.width,xe.height,0,He,we,xe.data)}}}else{if(ee=T.mipmaps,$e&&ut){ee.length>0&&me++;const ne=Ee(ve[0]);n.texStorage2D(t.TEXTURE_CUBE_MAP,me,Ze,ne.width,ne.height)}for(let ne=0;ne<6;ne++)if(J){$e?B&&n.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+ne,0,0,0,ve[ne].width,ve[ne].height,He,we,ve[ne].data):n.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+ne,0,Ze,ve[ne].width,ve[ne].height,0,He,we,ve[ne].data);for(let _e=0;_e<ee.length;_e++){const We=ee[_e].image[ne].image;$e?B&&n.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+ne,_e+1,0,0,We.width,We.height,He,we,We.data):n.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+ne,_e+1,Ze,We.width,We.height,0,He,we,We.data)}}else{$e?B&&n.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+ne,0,0,0,He,we,ve[ne]):n.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+ne,0,Ze,He,we,ve[ne]);for(let _e=0;_e<ee.length;_e++){const xe=ee[_e];$e?B&&n.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+ne,_e+1,0,0,He,we,xe.image[ne]):n.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+ne,_e+1,Ze,He,we,xe.image[ne])}}}m(T)&&h(t.TEXTURE_CUBE_MAP),X.__version=ie.version,T.onUpdate&&T.onUpdate(T)}L.__version=T.version}function fe(L,T,W,te,ie,X){const de=s.convert(W.format,W.colorSpace),ue=s.convert(W.type),ge=v(W.internalFormat,de,ue,W.colorSpace),Ie=i.get(T),J=i.get(W);if(J.__renderTarget=T,!Ie.__hasExternalTextures){const ve=Math.max(1,T.width>>X),Be=Math.max(1,T.height>>X);ie===t.TEXTURE_3D||ie===t.TEXTURE_2D_ARRAY?n.texImage3D(ie,X,ge,ve,Be,T.depth,0,de,ue,null):n.texImage2D(ie,X,ge,ve,Be,0,de,ue,null)}n.bindFramebuffer(t.FRAMEBUFFER,L),Oe(T)?a.framebufferTexture2DMultisampleEXT(t.FRAMEBUFFER,te,ie,J.__webglTexture,0,Le(T)):(ie===t.TEXTURE_2D||ie>=t.TEXTURE_CUBE_MAP_POSITIVE_X&&ie<=t.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&t.framebufferTexture2D(t.FRAMEBUFFER,te,ie,J.__webglTexture,X),n.bindFramebuffer(t.FRAMEBUFFER,null)}function le(L,T,W){if(t.bindRenderbuffer(t.RENDERBUFFER,L),T.depthBuffer){const te=T.depthTexture,ie=te&&te.isDepthTexture?te.type:null,X=_(T.stencilBuffer,ie),de=T.stencilBuffer?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT,ue=Le(T);Oe(T)?a.renderbufferStorageMultisampleEXT(t.RENDERBUFFER,ue,X,T.width,T.height):W?t.renderbufferStorageMultisample(t.RENDERBUFFER,ue,X,T.width,T.height):t.renderbufferStorage(t.RENDERBUFFER,X,T.width,T.height),t.framebufferRenderbuffer(t.FRAMEBUFFER,de,t.RENDERBUFFER,L)}else{const te=T.textures;for(let ie=0;ie<te.length;ie++){const X=te[ie],de=s.convert(X.format,X.colorSpace),ue=s.convert(X.type),ge=v(X.internalFormat,de,ue,X.colorSpace),Ie=Le(T);W&&Oe(T)===!1?t.renderbufferStorageMultisample(t.RENDERBUFFER,Ie,ge,T.width,T.height):Oe(T)?a.renderbufferStorageMultisampleEXT(t.RENDERBUFFER,Ie,ge,T.width,T.height):t.renderbufferStorage(t.RENDERBUFFER,ge,T.width,T.height)}}t.bindRenderbuffer(t.RENDERBUFFER,null)}function Re(L,T){if(T&&T.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(n.bindFramebuffer(t.FRAMEBUFFER,L),!(T.depthTexture&&T.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const te=i.get(T.depthTexture);te.__renderTarget=T,(!te.__webglTexture||T.depthTexture.image.width!==T.width||T.depthTexture.image.height!==T.height)&&(T.depthTexture.image.width=T.width,T.depthTexture.image.height=T.height,T.depthTexture.needsUpdate=!0),G(T.depthTexture,0);const ie=te.__webglTexture,X=Le(T);if(T.depthTexture.format===ao)Oe(T)?a.framebufferTexture2DMultisampleEXT(t.FRAMEBUFFER,t.DEPTH_ATTACHMENT,t.TEXTURE_2D,ie,0,X):t.framebufferTexture2D(t.FRAMEBUFFER,t.DEPTH_ATTACHMENT,t.TEXTURE_2D,ie,0);else if(T.depthTexture.format===Eo)Oe(T)?a.framebufferTexture2DMultisampleEXT(t.FRAMEBUFFER,t.DEPTH_STENCIL_ATTACHMENT,t.TEXTURE_2D,ie,0,X):t.framebufferTexture2D(t.FRAMEBUFFER,t.DEPTH_STENCIL_ATTACHMENT,t.TEXTURE_2D,ie,0);else throw new Error("Unknown depthTexture format")}function Ue(L){const T=i.get(L),W=L.isWebGLCubeRenderTarget===!0;if(T.__boundDepthTexture!==L.depthTexture){const te=L.depthTexture;if(T.__depthDisposeCallback&&T.__depthDisposeCallback(),te){const ie=()=>{delete T.__boundDepthTexture,delete T.__depthDisposeCallback,te.removeEventListener("dispose",ie)};te.addEventListener("dispose",ie),T.__depthDisposeCallback=ie}T.__boundDepthTexture=te}if(L.depthTexture&&!T.__autoAllocateDepthBuffer){if(W)throw new Error("target.depthTexture not supported in Cube render targets");Re(T.__webglFramebuffer,L)}else if(W){T.__webglDepthbuffer=[];for(let te=0;te<6;te++)if(n.bindFramebuffer(t.FRAMEBUFFER,T.__webglFramebuffer[te]),T.__webglDepthbuffer[te]===void 0)T.__webglDepthbuffer[te]=t.createRenderbuffer(),le(T.__webglDepthbuffer[te],L,!1);else{const ie=L.stencilBuffer?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT,X=T.__webglDepthbuffer[te];t.bindRenderbuffer(t.RENDERBUFFER,X),t.framebufferRenderbuffer(t.FRAMEBUFFER,ie,t.RENDERBUFFER,X)}}else if(n.bindFramebuffer(t.FRAMEBUFFER,T.__webglFramebuffer),T.__webglDepthbuffer===void 0)T.__webglDepthbuffer=t.createRenderbuffer(),le(T.__webglDepthbuffer,L,!1);else{const te=L.stencilBuffer?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT,ie=T.__webglDepthbuffer;t.bindRenderbuffer(t.RENDERBUFFER,ie),t.framebufferRenderbuffer(t.FRAMEBUFFER,te,t.RENDERBUFFER,ie)}n.bindFramebuffer(t.FRAMEBUFFER,null)}function Fe(L,T,W){const te=i.get(L);T!==void 0&&fe(te.__webglFramebuffer,L,L.texture,t.COLOR_ATTACHMENT0,t.TEXTURE_2D,0),W!==void 0&&Ue(L)}function se(L){const T=L.texture,W=i.get(L),te=i.get(T);L.addEventListener("dispose",b);const ie=L.textures,X=L.isWebGLCubeRenderTarget===!0,de=ie.length>1;if(de||(te.__webglTexture===void 0&&(te.__webglTexture=t.createTexture()),te.__version=T.version,o.memory.textures++),X){W.__webglFramebuffer=[];for(let ue=0;ue<6;ue++)if(T.mipmaps&&T.mipmaps.length>0){W.__webglFramebuffer[ue]=[];for(let ge=0;ge<T.mipmaps.length;ge++)W.__webglFramebuffer[ue][ge]=t.createFramebuffer()}else W.__webglFramebuffer[ue]=t.createFramebuffer()}else{if(T.mipmaps&&T.mipmaps.length>0){W.__webglFramebuffer=[];for(let ue=0;ue<T.mipmaps.length;ue++)W.__webglFramebuffer[ue]=t.createFramebuffer()}else W.__webglFramebuffer=t.createFramebuffer();if(de)for(let ue=0,ge=ie.length;ue<ge;ue++){const Ie=i.get(ie[ue]);Ie.__webglTexture===void 0&&(Ie.__webglTexture=t.createTexture(),o.memory.textures++)}if(L.samples>0&&Oe(L)===!1){W.__webglMultisampledFramebuffer=t.createFramebuffer(),W.__webglColorRenderbuffer=[],n.bindFramebuffer(t.FRAMEBUFFER,W.__webglMultisampledFramebuffer);for(let ue=0;ue<ie.length;ue++){const ge=ie[ue];W.__webglColorRenderbuffer[ue]=t.createRenderbuffer(),t.bindRenderbuffer(t.RENDERBUFFER,W.__webglColorRenderbuffer[ue]);const Ie=s.convert(ge.format,ge.colorSpace),J=s.convert(ge.type),ve=v(ge.internalFormat,Ie,J,ge.colorSpace,L.isXRRenderTarget===!0),Be=Le(L);t.renderbufferStorageMultisample(t.RENDERBUFFER,Be,ve,L.width,L.height),t.framebufferRenderbuffer(t.FRAMEBUFFER,t.COLOR_ATTACHMENT0+ue,t.RENDERBUFFER,W.__webglColorRenderbuffer[ue])}t.bindRenderbuffer(t.RENDERBUFFER,null),L.depthBuffer&&(W.__webglDepthRenderbuffer=t.createRenderbuffer(),le(W.__webglDepthRenderbuffer,L,!0)),n.bindFramebuffer(t.FRAMEBUFFER,null)}}if(X){n.bindTexture(t.TEXTURE_CUBE_MAP,te.__webglTexture),ae(t.TEXTURE_CUBE_MAP,T);for(let ue=0;ue<6;ue++)if(T.mipmaps&&T.mipmaps.length>0)for(let ge=0;ge<T.mipmaps.length;ge++)fe(W.__webglFramebuffer[ue][ge],L,T,t.COLOR_ATTACHMENT0,t.TEXTURE_CUBE_MAP_POSITIVE_X+ue,ge);else fe(W.__webglFramebuffer[ue],L,T,t.COLOR_ATTACHMENT0,t.TEXTURE_CUBE_MAP_POSITIVE_X+ue,0);m(T)&&h(t.TEXTURE_CUBE_MAP),n.unbindTexture()}else if(de){for(let ue=0,ge=ie.length;ue<ge;ue++){const Ie=ie[ue],J=i.get(Ie);n.bindTexture(t.TEXTURE_2D,J.__webglTexture),ae(t.TEXTURE_2D,Ie),fe(W.__webglFramebuffer,L,Ie,t.COLOR_ATTACHMENT0+ue,t.TEXTURE_2D,0),m(Ie)&&h(t.TEXTURE_2D)}n.unbindTexture()}else{let ue=t.TEXTURE_2D;if((L.isWebGL3DRenderTarget||L.isWebGLArrayRenderTarget)&&(ue=L.isWebGL3DRenderTarget?t.TEXTURE_3D:t.TEXTURE_2D_ARRAY),n.bindTexture(ue,te.__webglTexture),ae(ue,T),T.mipmaps&&T.mipmaps.length>0)for(let ge=0;ge<T.mipmaps.length;ge++)fe(W.__webglFramebuffer[ge],L,T,t.COLOR_ATTACHMENT0,ue,ge);else fe(W.__webglFramebuffer,L,T,t.COLOR_ATTACHMENT0,ue,0);m(T)&&h(ue),n.unbindTexture()}L.depthBuffer&&Ue(L)}function pe(L){const T=L.textures;for(let W=0,te=T.length;W<te;W++){const ie=T[W];if(m(ie)){const X=x(L),de=i.get(ie).__webglTexture;n.bindTexture(X,de),h(X),n.unbindTexture()}}}const ke=[],F=[];function Ne(L){if(L.samples>0){if(Oe(L)===!1){const T=L.textures,W=L.width,te=L.height;let ie=t.COLOR_BUFFER_BIT;const X=L.stencilBuffer?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT,de=i.get(L),ue=T.length>1;if(ue)for(let ge=0;ge<T.length;ge++)n.bindFramebuffer(t.FRAMEBUFFER,de.__webglMultisampledFramebuffer),t.framebufferRenderbuffer(t.FRAMEBUFFER,t.COLOR_ATTACHMENT0+ge,t.RENDERBUFFER,null),n.bindFramebuffer(t.FRAMEBUFFER,de.__webglFramebuffer),t.framebufferTexture2D(t.DRAW_FRAMEBUFFER,t.COLOR_ATTACHMENT0+ge,t.TEXTURE_2D,null,0);n.bindFramebuffer(t.READ_FRAMEBUFFER,de.__webglMultisampledFramebuffer),n.bindFramebuffer(t.DRAW_FRAMEBUFFER,de.__webglFramebuffer);for(let ge=0;ge<T.length;ge++){if(L.resolveDepthBuffer&&(L.depthBuffer&&(ie|=t.DEPTH_BUFFER_BIT),L.stencilBuffer&&L.resolveStencilBuffer&&(ie|=t.STENCIL_BUFFER_BIT)),ue){t.framebufferRenderbuffer(t.READ_FRAMEBUFFER,t.COLOR_ATTACHMENT0,t.RENDERBUFFER,de.__webglColorRenderbuffer[ge]);const Ie=i.get(T[ge]).__webglTexture;t.framebufferTexture2D(t.DRAW_FRAMEBUFFER,t.COLOR_ATTACHMENT0,t.TEXTURE_2D,Ie,0)}t.blitFramebuffer(0,0,W,te,0,0,W,te,ie,t.NEAREST),l===!0&&(ke.length=0,F.length=0,ke.push(t.COLOR_ATTACHMENT0+ge),L.depthBuffer&&L.resolveDepthBuffer===!1&&(ke.push(X),F.push(X),t.invalidateFramebuffer(t.DRAW_FRAMEBUFFER,F)),t.invalidateFramebuffer(t.READ_FRAMEBUFFER,ke))}if(n.bindFramebuffer(t.READ_FRAMEBUFFER,null),n.bindFramebuffer(t.DRAW_FRAMEBUFFER,null),ue)for(let ge=0;ge<T.length;ge++){n.bindFramebuffer(t.FRAMEBUFFER,de.__webglMultisampledFramebuffer),t.framebufferRenderbuffer(t.FRAMEBUFFER,t.COLOR_ATTACHMENT0+ge,t.RENDERBUFFER,de.__webglColorRenderbuffer[ge]);const Ie=i.get(T[ge]).__webglTexture;n.bindFramebuffer(t.FRAMEBUFFER,de.__webglFramebuffer),t.framebufferTexture2D(t.DRAW_FRAMEBUFFER,t.COLOR_ATTACHMENT0+ge,t.TEXTURE_2D,Ie,0)}n.bindFramebuffer(t.DRAW_FRAMEBUFFER,de.__webglMultisampledFramebuffer)}else if(L.depthBuffer&&L.resolveDepthBuffer===!1&&l){const T=L.stencilBuffer?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT;t.invalidateFramebuffer(t.DRAW_FRAMEBUFFER,[T])}}}function Le(L){return Math.min(r.maxSamples,L.samples)}function Oe(L){const T=i.get(L);return L.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&T.__useRenderToTexture!==!1}function Me(L){const T=o.render.frame;u.get(L)!==T&&(u.set(L,T),L.update())}function qe(L,T){const W=L.colorSpace,te=L.format,ie=L.type;return L.isCompressedTexture===!0||L.isVideoTexture===!0||W!==Po&&W!==ur&&(Je.getTransfer(W)===lt?(te!==Zn||ie!==Hi)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",W)),T}function Ee(L){return typeof HTMLImageElement<"u"&&L instanceof HTMLImageElement?(c.width=L.naturalWidth||L.width,c.height=L.naturalHeight||L.height):typeof VideoFrame<"u"&&L instanceof VideoFrame?(c.width=L.displayWidth,c.height=L.displayHeight):(c.width=L.width,c.height=L.height),c}this.allocateTextureUnit=N,this.resetTextureUnits=I,this.setTexture2D=G,this.setTexture2DArray=O,this.setTexture3D=k,this.setTextureCube=U,this.rebindTextures=Fe,this.setupRenderTarget=se,this.updateRenderTargetMipmap=pe,this.updateMultisampleRenderTarget=Ne,this.setupDepthRenderbuffer=Ue,this.setupFrameBufferTexture=fe,this.useMultisampledRTT=Oe}function wF(t,e){function n(i,r=ur){let s;const o=Je.getTransfer(r);if(i===Hi)return t.UNSIGNED_BYTE;if(i===Gm)return t.UNSIGNED_SHORT_4_4_4_4;if(i===Wm)return t.UNSIGNED_SHORT_5_5_5_1;if(i===nw)return t.UNSIGNED_INT_5_9_9_9_REV;if(i===ew)return t.BYTE;if(i===tw)return t.SHORT;if(i===Ga)return t.UNSIGNED_SHORT;if(i===Hm)return t.INT;if(i===ps)return t.UNSIGNED_INT;if(i===Di)return t.FLOAT;if(i===tl)return t.HALF_FLOAT;if(i===iw)return t.ALPHA;if(i===rw)return t.RGB;if(i===Zn)return t.RGBA;if(i===sw)return t.LUMINANCE;if(i===ow)return t.LUMINANCE_ALPHA;if(i===ao)return t.DEPTH_COMPONENT;if(i===Eo)return t.DEPTH_STENCIL;if(i===aw)return t.RED;if(i===jm)return t.RED_INTEGER;if(i===lw)return t.RG;if(i===Xm)return t.RG_INTEGER;if(i===$m)return t.RGBA_INTEGER;if(i===Sc||i===wc||i===Ec||i===Mc)if(o===lt)if(s=e.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(i===Sc)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===wc)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===Ec)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===Mc)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=e.get("WEBGL_compressed_texture_s3tc"),s!==null){if(i===Sc)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===wc)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===Ec)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===Mc)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===Fh||i===Oh||i===zh||i===Bh)if(s=e.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(i===Fh)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===Oh)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===zh)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===Bh)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===Vh||i===Hh||i===Gh)if(s=e.get("WEBGL_compressed_texture_etc"),s!==null){if(i===Vh||i===Hh)return o===lt?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(i===Gh)return o===lt?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(i===Wh||i===jh||i===Xh||i===$h||i===Yh||i===Kh||i===qh||i===Zh||i===Qh||i===Jh||i===ep||i===tp||i===np||i===ip)if(s=e.get("WEBGL_compressed_texture_astc"),s!==null){if(i===Wh)return o===lt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===jh)return o===lt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===Xh)return o===lt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===$h)return o===lt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===Yh)return o===lt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===Kh)return o===lt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===qh)return o===lt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===Zh)return o===lt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===Qh)return o===lt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===Jh)return o===lt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===ep)return o===lt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===tp)return o===lt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===np)return o===lt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===ip)return o===lt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===bc||i===rp||i===sp)if(s=e.get("EXT_texture_compression_bptc"),s!==null){if(i===bc)return o===lt?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===rp)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===sp)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===cw||i===op||i===ap||i===lp)if(s=e.get("EXT_texture_compression_rgtc"),s!==null){if(i===bc)return s.COMPRESSED_RED_RGTC1_EXT;if(i===op)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===ap)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===lp)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===wo?t.UNSIGNED_INT_24_8:t[i]!==void 0?t[i]:null}return{convert:n}}class EF extends kn{constructor(e=[]){super(),this.isArrayCamera=!0,this.cameras=e}}class Ql extends mn{constructor(){super(),this.isGroup=!0,this.type="Group"}}const MF={type:"move"};class df{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Ql,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Ql,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new Z,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new Z),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Ql,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new Z,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new Z),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const n=this._hand;if(n)for(const i of e.hand.values())this._getHandJoint(n,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,n,i){let r=null,s=null,o=null;const a=this._targetRay,l=this._grip,c=this._hand;if(e&&n.session.visibilityState!=="visible-blurred"){if(c&&e.hand){o=!0;for(const y of e.hand.values()){const m=n.getJointPose(y,i),h=this._getHandJoint(c,y);m!==null&&(h.matrix.fromArray(m.transform.matrix),h.matrix.decompose(h.position,h.rotation,h.scale),h.matrixWorldNeedsUpdate=!0,h.jointRadius=m.radius),h.visible=m!==null}const u=c.joints["index-finger-tip"],d=c.joints["thumb-tip"],f=u.position.distanceTo(d.position),p=.02,g=.005;c.inputState.pinching&&f>p+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&f<=p-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(s=n.getPose(e.gripSpace,i),s!==null&&(l.matrix.fromArray(s.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,s.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(s.linearVelocity)):l.hasLinearVelocity=!1,s.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(s.angularVelocity)):l.hasAngularVelocity=!1));a!==null&&(r=n.getPose(e.targetRaySpace,i),r===null&&s!==null&&(r=s),r!==null&&(a.matrix.fromArray(r.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,r.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(r.linearVelocity)):a.hasLinearVelocity=!1,r.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(r.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(MF)))}return a!==null&&(a.visible=r!==null),l!==null&&(l.visible=s!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(e,n){if(e.joints[n.jointName]===void 0){const i=new Ql;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[n.jointName]=i,e.add(i)}return e.joints[n.jointName]}}const bF=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,TF=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`;class AF{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,n,i){if(this.texture===null){const r=new nn,s=e.properties.get(r);s.__webglTexture=n.texture,(n.depthNear!=i.depthNear||n.depthFar!=i.depthFar)&&(this.depthNear=n.depthNear,this.depthFar=n.depthFar),this.texture=r}}getMesh(e){if(this.texture!==null&&this.mesh===null){const n=e.cameras[0].viewport,i=new Wi({vertexShader:bF,fragmentShader:TF,uniforms:{depthColor:{value:this.texture},depthWidth:{value:n.z},depthHeight:{value:n.w}}});this.mesh=new Ui(new Xu(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class CF extends Do{constructor(e,n){super();const i=this;let r=null,s=1,o=null,a="local-floor",l=1,c=null,u=null,d=null,f=null,p=null,g=null;const y=new AF,m=n.getContextAttributes();let h=null,x=null;const v=[],_=[],D=new st;let M=null;const b=new kn;b.viewport=new Ct;const R=new kn;R.viewport=new Ct;const S=[b,R],w=new EF;let A=null,I=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Q){let re=v[Q];return re===void 0&&(re=new df,v[Q]=re),re.getTargetRaySpace()},this.getControllerGrip=function(Q){let re=v[Q];return re===void 0&&(re=new df,v[Q]=re),re.getGripSpace()},this.getHand=function(Q){let re=v[Q];return re===void 0&&(re=new df,v[Q]=re),re.getHandSpace()};function N(Q){const re=_.indexOf(Q.inputSource);if(re===-1)return;const fe=v[re];fe!==void 0&&(fe.update(Q.inputSource,Q.frame,c||o),fe.dispatchEvent({type:Q.type,data:Q.inputSource}))}function z(){r.removeEventListener("select",N),r.removeEventListener("selectstart",N),r.removeEventListener("selectend",N),r.removeEventListener("squeeze",N),r.removeEventListener("squeezestart",N),r.removeEventListener("squeezeend",N),r.removeEventListener("end",z),r.removeEventListener("inputsourceschange",G);for(let Q=0;Q<v.length;Q++){const re=_[Q];re!==null&&(_[Q]=null,v[Q].disconnect(re))}A=null,I=null,y.reset(),e.setRenderTarget(h),p=null,f=null,d=null,r=null,x=null,Ce.stop(),i.isPresenting=!1,e.setPixelRatio(M),e.setSize(D.width,D.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Q){s=Q,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Q){a=Q,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(Q){c=Q},this.getBaseLayer=function(){return f!==null?f:p},this.getBinding=function(){return d},this.getFrame=function(){return g},this.getSession=function(){return r},this.setSession=async function(Q){if(r=Q,r!==null){if(h=e.getRenderTarget(),r.addEventListener("select",N),r.addEventListener("selectstart",N),r.addEventListener("selectend",N),r.addEventListener("squeeze",N),r.addEventListener("squeezestart",N),r.addEventListener("squeezeend",N),r.addEventListener("end",z),r.addEventListener("inputsourceschange",G),m.xrCompatible!==!0&&await n.makeXRCompatible(),M=e.getPixelRatio(),e.getSize(D),r.renderState.layers===void 0){const re={antialias:m.antialias,alpha:!0,depth:m.depth,stencil:m.stencil,framebufferScaleFactor:s};p=new XRWebGLLayer(r,n,re),r.updateRenderState({baseLayer:p}),e.setPixelRatio(1),e.setSize(p.framebufferWidth,p.framebufferHeight,!1),x=new ms(p.framebufferWidth,p.framebufferHeight,{format:Zn,type:Hi,colorSpace:e.outputColorSpace,stencilBuffer:m.stencil})}else{let re=null,fe=null,le=null;m.depth&&(le=m.stencil?n.DEPTH24_STENCIL8:n.DEPTH_COMPONENT24,re=m.stencil?Eo:ao,fe=m.stencil?wo:ps);const Re={colorFormat:n.RGBA8,depthFormat:le,scaleFactor:s};d=new XRWebGLBinding(r,n),f=d.createProjectionLayer(Re),r.updateRenderState({layers:[f]}),e.setPixelRatio(1),e.setSize(f.textureWidth,f.textureHeight,!1),x=new ms(f.textureWidth,f.textureHeight,{format:Zn,type:Hi,depthTexture:new Ew(f.textureWidth,f.textureHeight,fe,void 0,void 0,void 0,void 0,void 0,void 0,re),stencilBuffer:m.stencil,colorSpace:e.outputColorSpace,samples:m.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1})}x.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await r.requestReferenceSpace(a),Ce.setContext(r),Ce.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return y.getDepthTexture()};function G(Q){for(let re=0;re<Q.removed.length;re++){const fe=Q.removed[re],le=_.indexOf(fe);le>=0&&(_[le]=null,v[le].disconnect(fe))}for(let re=0;re<Q.added.length;re++){const fe=Q.added[re];let le=_.indexOf(fe);if(le===-1){for(let Ue=0;Ue<v.length;Ue++)if(Ue>=_.length){_.push(fe),le=Ue;break}else if(_[Ue]===null){_[Ue]=fe,le=Ue;break}if(le===-1)break}const Re=v[le];Re&&Re.connect(fe)}}const O=new Z,k=new Z;function U(Q,re,fe){O.setFromMatrixPosition(re.matrixWorld),k.setFromMatrixPosition(fe.matrixWorld);const le=O.distanceTo(k),Re=re.projectionMatrix.elements,Ue=fe.projectionMatrix.elements,Fe=Re[14]/(Re[10]-1),se=Re[14]/(Re[10]+1),pe=(Re[9]+1)/Re[5],ke=(Re[9]-1)/Re[5],F=(Re[8]-1)/Re[0],Ne=(Ue[8]+1)/Ue[0],Le=Fe*F,Oe=Fe*Ne,Me=le/(-F+Ne),qe=Me*-F;if(re.matrixWorld.decompose(Q.position,Q.quaternion,Q.scale),Q.translateX(qe),Q.translateZ(Me),Q.matrixWorld.compose(Q.position,Q.quaternion,Q.scale),Q.matrixWorldInverse.copy(Q.matrixWorld).invert(),Re[10]===-1)Q.projectionMatrix.copy(re.projectionMatrix),Q.projectionMatrixInverse.copy(re.projectionMatrixInverse);else{const Ee=Fe+Me,L=se+Me,T=Le-qe,W=Oe+(le-qe),te=pe*se/L*Ee,ie=ke*se/L*Ee;Q.projectionMatrix.makePerspective(T,W,te,ie,Ee,L),Q.projectionMatrixInverse.copy(Q.projectionMatrix).invert()}}function j(Q,re){re===null?Q.matrixWorld.copy(Q.matrix):Q.matrixWorld.multiplyMatrices(re.matrixWorld,Q.matrix),Q.matrixWorldInverse.copy(Q.matrixWorld).invert()}this.updateCamera=function(Q){if(r===null)return;let re=Q.near,fe=Q.far;y.texture!==null&&(y.depthNear>0&&(re=y.depthNear),y.depthFar>0&&(fe=y.depthFar)),w.near=R.near=b.near=re,w.far=R.far=b.far=fe,(A!==w.near||I!==w.far)&&(r.updateRenderState({depthNear:w.near,depthFar:w.far}),A=w.near,I=w.far),b.layers.mask=Q.layers.mask|2,R.layers.mask=Q.layers.mask|4,w.layers.mask=b.layers.mask|R.layers.mask;const le=Q.parent,Re=w.cameras;j(w,le);for(let Ue=0;Ue<Re.length;Ue++)j(Re[Ue],le);Re.length===2?U(w,b,R):w.projectionMatrix.copy(b.projectionMatrix),Y(Q,w,le)};function Y(Q,re,fe){fe===null?Q.matrix.copy(re.matrixWorld):(Q.matrix.copy(fe.matrixWorld),Q.matrix.invert(),Q.matrix.multiply(re.matrixWorld)),Q.matrix.decompose(Q.position,Q.quaternion,Q.scale),Q.updateMatrixWorld(!0),Q.projectionMatrix.copy(re.projectionMatrix),Q.projectionMatrixInverse.copy(re.projectionMatrixInverse),Q.isPerspectiveCamera&&(Q.fov=cp*2*Math.atan(1/Q.projectionMatrix.elements[5]),Q.zoom=1)}this.getCamera=function(){return w},this.getFoveation=function(){if(!(f===null&&p===null))return l},this.setFoveation=function(Q){l=Q,f!==null&&(f.fixedFoveation=Q),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=Q)},this.hasDepthSensing=function(){return y.texture!==null},this.getDepthSensingMesh=function(){return y.getMesh(w)};let $=null;function ae(Q,re){if(u=re.getViewerPose(c||o),g=re,u!==null){const fe=u.views;p!==null&&(e.setRenderTargetFramebuffer(x,p.framebuffer),e.setRenderTarget(x));let le=!1;fe.length!==w.cameras.length&&(w.cameras.length=0,le=!0);for(let Ue=0;Ue<fe.length;Ue++){const Fe=fe[Ue];let se=null;if(p!==null)se=p.getViewport(Fe);else{const ke=d.getViewSubImage(f,Fe);se=ke.viewport,Ue===0&&(e.setRenderTargetTextures(x,ke.colorTexture,f.ignoreDepthValues?void 0:ke.depthStencilTexture),e.setRenderTarget(x))}let pe=S[Ue];pe===void 0&&(pe=new kn,pe.layers.enable(Ue),pe.viewport=new Ct,S[Ue]=pe),pe.matrix.fromArray(Fe.transform.matrix),pe.matrix.decompose(pe.position,pe.quaternion,pe.scale),pe.projectionMatrix.fromArray(Fe.projectionMatrix),pe.projectionMatrixInverse.copy(pe.projectionMatrix).invert(),pe.viewport.set(se.x,se.y,se.width,se.height),Ue===0&&(w.matrix.copy(pe.matrix),w.matrix.decompose(w.position,w.quaternion,w.scale)),le===!0&&w.cameras.push(pe)}const Re=r.enabledFeatures;if(Re&&Re.includes("depth-sensing")){const Ue=d.getDepthInformation(fe[0]);Ue&&Ue.isValid&&Ue.texture&&y.init(e,Ue,r.renderState)}}for(let fe=0;fe<v.length;fe++){const le=_[fe],Re=v[fe];le!==null&&Re!==void 0&&Re.update(le,re,c||o)}$&&$(Q,re),re.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:re}),g=null}const Ce=new ww;Ce.setAnimationLoop(ae),this.setAnimationLoop=function(Q){$=Q},this.dispose=function(){}}}const Gr=new Gi,RF=new Mt;function PF(t,e){function n(m,h){m.matrixAutoUpdate===!0&&m.updateMatrix(),h.value.copy(m.matrix)}function i(m,h){h.color.getRGB(m.fogColor.value,xw(t)),h.isFog?(m.fogNear.value=h.near,m.fogFar.value=h.far):h.isFogExp2&&(m.fogDensity.value=h.density)}function r(m,h,x,v,_){h.isMeshBasicMaterial||h.isMeshLambertMaterial?s(m,h):h.isMeshToonMaterial?(s(m,h),d(m,h)):h.isMeshPhongMaterial?(s(m,h),u(m,h)):h.isMeshStandardMaterial?(s(m,h),f(m,h),h.isMeshPhysicalMaterial&&p(m,h,_)):h.isMeshMatcapMaterial?(s(m,h),g(m,h)):h.isMeshDepthMaterial?s(m,h):h.isMeshDistanceMaterial?(s(m,h),y(m,h)):h.isMeshNormalMaterial?s(m,h):h.isLineBasicMaterial?(o(m,h),h.isLineDashedMaterial&&a(m,h)):h.isPointsMaterial?l(m,h,x,v):h.isSpriteMaterial?c(m,h):h.isShadowMaterial?(m.color.value.copy(h.color),m.opacity.value=h.opacity):h.isShaderMaterial&&(h.uniformsNeedUpdate=!1)}function s(m,h){m.opacity.value=h.opacity,h.color&&m.diffuse.value.copy(h.color),h.emissive&&m.emissive.value.copy(h.emissive).multiplyScalar(h.emissiveIntensity),h.map&&(m.map.value=h.map,n(h.map,m.mapTransform)),h.alphaMap&&(m.alphaMap.value=h.alphaMap,n(h.alphaMap,m.alphaMapTransform)),h.bumpMap&&(m.bumpMap.value=h.bumpMap,n(h.bumpMap,m.bumpMapTransform),m.bumpScale.value=h.bumpScale,h.side===pn&&(m.bumpScale.value*=-1)),h.normalMap&&(m.normalMap.value=h.normalMap,n(h.normalMap,m.normalMapTransform),m.normalScale.value.copy(h.normalScale),h.side===pn&&m.normalScale.value.negate()),h.displacementMap&&(m.displacementMap.value=h.displacementMap,n(h.displacementMap,m.displacementMapTransform),m.displacementScale.value=h.displacementScale,m.displacementBias.value=h.displacementBias),h.emissiveMap&&(m.emissiveMap.value=h.emissiveMap,n(h.emissiveMap,m.emissiveMapTransform)),h.specularMap&&(m.specularMap.value=h.specularMap,n(h.specularMap,m.specularMapTransform)),h.alphaTest>0&&(m.alphaTest.value=h.alphaTest);const x=e.get(h),v=x.envMap,_=x.envMapRotation;v&&(m.envMap.value=v,Gr.copy(_),Gr.x*=-1,Gr.y*=-1,Gr.z*=-1,v.isCubeTexture&&v.isRenderTargetTexture===!1&&(Gr.y*=-1,Gr.z*=-1),m.envMapRotation.value.setFromMatrix4(RF.makeRotationFromEuler(Gr)),m.flipEnvMap.value=v.isCubeTexture&&v.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=h.reflectivity,m.ior.value=h.ior,m.refractionRatio.value=h.refractionRatio),h.lightMap&&(m.lightMap.value=h.lightMap,m.lightMapIntensity.value=h.lightMapIntensity,n(h.lightMap,m.lightMapTransform)),h.aoMap&&(m.aoMap.value=h.aoMap,m.aoMapIntensity.value=h.aoMapIntensity,n(h.aoMap,m.aoMapTransform))}function o(m,h){m.diffuse.value.copy(h.color),m.opacity.value=h.opacity,h.map&&(m.map.value=h.map,n(h.map,m.mapTransform))}function a(m,h){m.dashSize.value=h.dashSize,m.totalSize.value=h.dashSize+h.gapSize,m.scale.value=h.scale}function l(m,h,x,v){m.diffuse.value.copy(h.color),m.opacity.value=h.opacity,m.size.value=h.size*x,m.scale.value=v*.5,h.map&&(m.map.value=h.map,n(h.map,m.uvTransform)),h.alphaMap&&(m.alphaMap.value=h.alphaMap,n(h.alphaMap,m.alphaMapTransform)),h.alphaTest>0&&(m.alphaTest.value=h.alphaTest)}function c(m,h){m.diffuse.value.copy(h.color),m.opacity.value=h.opacity,m.rotation.value=h.rotation,h.map&&(m.map.value=h.map,n(h.map,m.mapTransform)),h.alphaMap&&(m.alphaMap.value=h.alphaMap,n(h.alphaMap,m.alphaMapTransform)),h.alphaTest>0&&(m.alphaTest.value=h.alphaTest)}function u(m,h){m.specular.value.copy(h.specular),m.shininess.value=Math.max(h.shininess,1e-4)}function d(m,h){h.gradientMap&&(m.gradientMap.value=h.gradientMap)}function f(m,h){m.metalness.value=h.metalness,h.metalnessMap&&(m.metalnessMap.value=h.metalnessMap,n(h.metalnessMap,m.metalnessMapTransform)),m.roughness.value=h.roughness,h.roughnessMap&&(m.roughnessMap.value=h.roughnessMap,n(h.roughnessMap,m.roughnessMapTransform)),h.envMap&&(m.envMapIntensity.value=h.envMapIntensity)}function p(m,h,x){m.ior.value=h.ior,h.sheen>0&&(m.sheenColor.value.copy(h.sheenColor).multiplyScalar(h.sheen),m.sheenRoughness.value=h.sheenRoughness,h.sheenColorMap&&(m.sheenColorMap.value=h.sheenColorMap,n(h.sheenColorMap,m.sheenColorMapTransform)),h.sheenRoughnessMap&&(m.sheenRoughnessMap.value=h.sheenRoughnessMap,n(h.sheenRoughnessMap,m.sheenRoughnessMapTransform))),h.clearcoat>0&&(m.clearcoat.value=h.clearcoat,m.clearcoatRoughness.value=h.clearcoatRoughness,h.clearcoatMap&&(m.clearcoatMap.value=h.clearcoatMap,n(h.clearcoatMap,m.clearcoatMapTransform)),h.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=h.clearcoatRoughnessMap,n(h.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),h.clearcoatNormalMap&&(m.clearcoatNormalMap.value=h.clearcoatNormalMap,n(h.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(h.clearcoatNormalScale),h.side===pn&&m.clearcoatNormalScale.value.negate())),h.dispersion>0&&(m.dispersion.value=h.dispersion),h.iridescence>0&&(m.iridescence.value=h.iridescence,m.iridescenceIOR.value=h.iridescenceIOR,m.iridescenceThicknessMinimum.value=h.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=h.iridescenceThicknessRange[1],h.iridescenceMap&&(m.iridescenceMap.value=h.iridescenceMap,n(h.iridescenceMap,m.iridescenceMapTransform)),h.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=h.iridescenceThicknessMap,n(h.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),h.transmission>0&&(m.transmission.value=h.transmission,m.transmissionSamplerMap.value=x.texture,m.transmissionSamplerSize.value.set(x.width,x.height),h.transmissionMap&&(m.transmissionMap.value=h.transmissionMap,n(h.transmissionMap,m.transmissionMapTransform)),m.thickness.value=h.thickness,h.thicknessMap&&(m.thicknessMap.value=h.thicknessMap,n(h.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=h.attenuationDistance,m.attenuationColor.value.copy(h.attenuationColor)),h.anisotropy>0&&(m.anisotropyVector.value.set(h.anisotropy*Math.cos(h.anisotropyRotation),h.anisotropy*Math.sin(h.anisotropyRotation)),h.anisotropyMap&&(m.anisotropyMap.value=h.anisotropyMap,n(h.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=h.specularIntensity,m.specularColor.value.copy(h.specularColor),h.specularColorMap&&(m.specularColorMap.value=h.specularColorMap,n(h.specularColorMap,m.specularColorMapTransform)),h.specularIntensityMap&&(m.specularIntensityMap.value=h.specularIntensityMap,n(h.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,h){h.matcap&&(m.matcap.value=h.matcap)}function y(m,h){const x=e.get(h).light;m.referencePosition.value.setFromMatrixPosition(x.matrixWorld),m.nearDistance.value=x.shadow.camera.near,m.farDistance.value=x.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:r}}function DF(t,e,n,i){let r={},s={},o=[];const a=t.getParameter(t.MAX_UNIFORM_BUFFER_BINDINGS);function l(x,v){const _=v.program;i.uniformBlockBinding(x,_)}function c(x,v){let _=r[x.id];_===void 0&&(g(x),_=u(x),r[x.id]=_,x.addEventListener("dispose",m));const D=v.program;i.updateUBOMapping(x,D);const M=e.render.frame;s[x.id]!==M&&(f(x),s[x.id]=M)}function u(x){const v=d();x.__bindingPointIndex=v;const _=t.createBuffer(),D=x.__size,M=x.usage;return t.bindBuffer(t.UNIFORM_BUFFER,_),t.bufferData(t.UNIFORM_BUFFER,D,M),t.bindBuffer(t.UNIFORM_BUFFER,null),t.bindBufferBase(t.UNIFORM_BUFFER,v,_),_}function d(){for(let x=0;x<a;x++)if(o.indexOf(x)===-1)return o.push(x),x;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function f(x){const v=r[x.id],_=x.uniforms,D=x.__cache;t.bindBuffer(t.UNIFORM_BUFFER,v);for(let M=0,b=_.length;M<b;M++){const R=Array.isArray(_[M])?_[M]:[_[M]];for(let S=0,w=R.length;S<w;S++){const A=R[S];if(p(A,M,S,D)===!0){const I=A.__offset,N=Array.isArray(A.value)?A.value:[A.value];let z=0;for(let G=0;G<N.length;G++){const O=N[G],k=y(O);typeof O=="number"||typeof O=="boolean"?(A.__data[0]=O,t.bufferSubData(t.UNIFORM_BUFFER,I+z,A.__data)):O.isMatrix3?(A.__data[0]=O.elements[0],A.__data[1]=O.elements[1],A.__data[2]=O.elements[2],A.__data[3]=0,A.__data[4]=O.elements[3],A.__data[5]=O.elements[4],A.__data[6]=O.elements[5],A.__data[7]=0,A.__data[8]=O.elements[6],A.__data[9]=O.elements[7],A.__data[10]=O.elements[8],A.__data[11]=0):(O.toArray(A.__data,z),z+=k.storage/Float32Array.BYTES_PER_ELEMENT)}t.bufferSubData(t.UNIFORM_BUFFER,I,A.__data)}}}t.bindBuffer(t.UNIFORM_BUFFER,null)}function p(x,v,_,D){const M=x.value,b=v+"_"+_;if(D[b]===void 0)return typeof M=="number"||typeof M=="boolean"?D[b]=M:D[b]=M.clone(),!0;{const R=D[b];if(typeof M=="number"||typeof M=="boolean"){if(R!==M)return D[b]=M,!0}else if(R.equals(M)===!1)return R.copy(M),!0}return!1}function g(x){const v=x.uniforms;let _=0;const D=16;for(let b=0,R=v.length;b<R;b++){const S=Array.isArray(v[b])?v[b]:[v[b]];for(let w=0,A=S.length;w<A;w++){const I=S[w],N=Array.isArray(I.value)?I.value:[I.value];for(let z=0,G=N.length;z<G;z++){const O=N[z],k=y(O),U=_%D,j=U%k.boundary,Y=U+j;_+=j,Y!==0&&D-Y<k.storage&&(_+=D-Y),I.__data=new Float32Array(k.storage/Float32Array.BYTES_PER_ELEMENT),I.__offset=_,_+=k.storage}}}const M=_%D;return M>0&&(_+=D-M),x.__size=_,x.__cache={},this}function y(x){const v={boundary:0,storage:0};return typeof x=="number"||typeof x=="boolean"?(v.boundary=4,v.storage=4):x.isVector2?(v.boundary=8,v.storage=8):x.isVector3||x.isColor?(v.boundary=16,v.storage=12):x.isVector4?(v.boundary=16,v.storage=16):x.isMatrix3?(v.boundary=48,v.storage=48):x.isMatrix4?(v.boundary=64,v.storage=64):x.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",x),v}function m(x){const v=x.target;v.removeEventListener("dispose",m);const _=o.indexOf(v.__bindingPointIndex);o.splice(_,1),t.deleteBuffer(r[v.id]),delete r[v.id],delete s[v.id]}function h(){for(const x in r)t.deleteBuffer(r[x]);o=[],r={},s={}}return{bind:l,update:c,dispose:h}}class LF{constructor(e={}){const{canvas:n=yU(),context:i=null,depth:r=!0,stencil:s=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:d=!1,reverseDepthBuffer:f=!1}=e;this.isWebGLRenderer=!0;let p;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=i.getContextAttributes().alpha}else p=o;const g=new Uint32Array(4),y=new Int32Array(4);let m=null,h=null;const x=[],v=[];this.domElement=n,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=Dn,this.toneMapping=Tr,this.toneMappingExposure=1;const _=this;let D=!1,M=0,b=0,R=null,S=-1,w=null;const A=new Ct,I=new Ct;let N=null;const z=new nt(0);let G=0,O=n.width,k=n.height,U=1,j=null,Y=null;const $=new Ct(0,0,O,k),ae=new Ct(0,0,O,k);let Ce=!1;const Q=new Sw;let re=!1,fe=!1;const le=new Mt,Re=new Mt,Ue=new Z,Fe=new Ct,se={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let pe=!1;function ke(){return R===null?U:1}let F=i;function Ne(C,V){return n.getContext(C,V)}try{const C={alpha:!0,depth:r,stencil:s,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:u,failIfMajorPerformanceCaveat:d};if("setAttribute"in n&&n.setAttribute("data-engine",`three.js r${Vm}`),n.addEventListener("webglcontextlost",ne,!1),n.addEventListener("webglcontextrestored",_e,!1),n.addEventListener("webglcontextcreationerror",xe,!1),F===null){const V="webgl2";if(F=Ne(V,C),F===null)throw Ne(V)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(C){throw console.error("THREE.WebGLRenderer: "+C.message),C}let Le,Oe,Me,qe,Ee,L,T,W,te,ie,X,de,ue,ge,Ie,J,ve,Be,He,we,Ze,$e,ut,B;function me(){Le=new F3(F),Le.init(),$e=new wF(F,Le),Oe=new P3(F,Le,e,$e),Me=new yF(F,Le),Oe.reverseDepthBuffer&&f&&Me.buffers.depth.setReversed(!0),qe=new B3(F),Ee=new rF,L=new SF(F,Le,Me,Ee,Oe,$e,qe),T=new L3(_),W=new I3(_),te=new XU(F),ut=new C3(F,te),ie=new O3(F,te,qe,ut),X=new H3(F,ie,te,qe),He=new V3(F,Oe,L),J=new D3(Ee),de=new iF(_,T,W,Le,Oe,ut,J),ue=new PF(_,Ee),ge=new oF,Ie=new fF(Le),Be=new A3(_,T,W,Me,X,p,l),ve=new vF(_,X,Oe),B=new DF(F,qe,Oe,Me),we=new R3(F,Le,qe),Ze=new z3(F,Le,qe),qe.programs=de.programs,_.capabilities=Oe,_.extensions=Le,_.properties=Ee,_.renderLists=ge,_.shadowMap=ve,_.state=Me,_.info=qe}me();const ee=new CF(_,F);this.xr=ee,this.getContext=function(){return F},this.getContextAttributes=function(){return F.getContextAttributes()},this.forceContextLoss=function(){const C=Le.get("WEBGL_lose_context");C&&C.loseContext()},this.forceContextRestore=function(){const C=Le.get("WEBGL_lose_context");C&&C.restoreContext()},this.getPixelRatio=function(){return U},this.setPixelRatio=function(C){C!==void 0&&(U=C,this.setSize(O,k,!1))},this.getSize=function(C){return C.set(O,k)},this.setSize=function(C,V,K=!0){if(ee.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}O=C,k=V,n.width=Math.floor(C*U),n.height=Math.floor(V*U),K===!0&&(n.style.width=C+"px",n.style.height=V+"px"),this.setViewport(0,0,C,V)},this.getDrawingBufferSize=function(C){return C.set(O*U,k*U).floor()},this.setDrawingBufferSize=function(C,V,K){O=C,k=V,U=K,n.width=Math.floor(C*K),n.height=Math.floor(V*K),this.setViewport(0,0,C,V)},this.getCurrentViewport=function(C){return C.copy(A)},this.getViewport=function(C){return C.copy($)},this.setViewport=function(C,V,K,q){C.isVector4?$.set(C.x,C.y,C.z,C.w):$.set(C,V,K,q),Me.viewport(A.copy($).multiplyScalar(U).round())},this.getScissor=function(C){return C.copy(ae)},this.setScissor=function(C,V,K,q){C.isVector4?ae.set(C.x,C.y,C.z,C.w):ae.set(C,V,K,q),Me.scissor(I.copy(ae).multiplyScalar(U).round())},this.getScissorTest=function(){return Ce},this.setScissorTest=function(C){Me.setScissorTest(Ce=C)},this.setOpaqueSort=function(C){j=C},this.setTransparentSort=function(C){Y=C},this.getClearColor=function(C){return C.copy(Be.getClearColor())},this.setClearColor=function(){Be.setClearColor.apply(Be,arguments)},this.getClearAlpha=function(){return Be.getClearAlpha()},this.setClearAlpha=function(){Be.setClearAlpha.apply(Be,arguments)},this.clear=function(C=!0,V=!0,K=!0){let q=0;if(C){let H=!1;if(R!==null){const ce=R.texture.format;H=ce===$m||ce===Xm||ce===jm}if(H){const ce=R.texture.type,ye=ce===Hi||ce===ps||ce===Ga||ce===wo||ce===Gm||ce===Wm,be=Be.getClearColor(),Te=Be.getClearAlpha(),Ge=be.r,je=be.g,Ae=be.b;ye?(g[0]=Ge,g[1]=je,g[2]=Ae,g[3]=Te,F.clearBufferuiv(F.COLOR,0,g)):(y[0]=Ge,y[1]=je,y[2]=Ae,y[3]=Te,F.clearBufferiv(F.COLOR,0,y))}else q|=F.COLOR_BUFFER_BIT}V&&(q|=F.DEPTH_BUFFER_BIT),K&&(q|=F.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),F.clear(q)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){n.removeEventListener("webglcontextlost",ne,!1),n.removeEventListener("webglcontextrestored",_e,!1),n.removeEventListener("webglcontextcreationerror",xe,!1),ge.dispose(),Ie.dispose(),Ee.dispose(),T.dispose(),W.dispose(),X.dispose(),ut.dispose(),B.dispose(),de.dispose(),ee.dispose(),ee.removeEventListener("sessionstart",Qm),ee.removeEventListener("sessionend",Jm),Ir.stop()};function ne(C){C.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),D=!0}function _e(){console.log("THREE.WebGLRenderer: Context Restored."),D=!1;const C=qe.autoReset,V=ve.enabled,K=ve.autoUpdate,q=ve.needsUpdate,H=ve.type;me(),qe.autoReset=C,ve.enabled=V,ve.autoUpdate=K,ve.needsUpdate=q,ve.type=H}function xe(C){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",C.statusMessage)}function We(C){const V=C.target;V.removeEventListener("dispose",We),wt(V)}function wt(C){Gt(C),Ee.remove(C)}function Gt(C){const V=Ee.get(C).programs;V!==void 0&&(V.forEach(function(K){de.releaseProgram(K)}),C.isShaderMaterial&&de.releaseShaderCache(C))}this.renderBufferDirect=function(C,V,K,q,H,ce){V===null&&(V=se);const ye=H.isMesh&&H.matrixWorld.determinant()<0,be=Ww(C,V,K,q,H);Me.setMaterial(q,ye);let Te=K.index,Ge=1;if(q.wireframe===!0){if(Te=ie.getWireframeAttribute(K),Te===void 0)return;Ge=2}const je=K.drawRange,Ae=K.attributes.position;let tt=je.start*Ge,dt=(je.start+je.count)*Ge;ce!==null&&(tt=Math.max(tt,ce.start*Ge),dt=Math.min(dt,(ce.start+ce.count)*Ge)),Te!==null?(tt=Math.max(tt,0),dt=Math.min(dt,Te.count)):Ae!=null&&(tt=Math.max(tt,0),dt=Math.min(dt,Ae.count));const ht=dt-tt;if(ht<0||ht===1/0)return;ut.setup(H,q,be,K,Te);let on,it=we;if(Te!==null&&(on=te.get(Te),it=Ze,it.setIndex(on)),H.isMesh)q.wireframe===!0?(Me.setLineWidth(q.wireframeLinewidth*ke()),it.setMode(F.LINES)):it.setMode(F.TRIANGLES);else if(H.isLine){let De=q.linewidth;De===void 0&&(De=1),Me.setLineWidth(De*ke()),H.isLineSegments?it.setMode(F.LINES):H.isLineLoop?it.setMode(F.LINE_LOOP):it.setMode(F.LINE_STRIP)}else H.isPoints?it.setMode(F.POINTS):H.isSprite&&it.setMode(F.TRIANGLES);if(H.isBatchedMesh)if(H._multiDrawInstances!==null)it.renderMultiDrawInstances(H._multiDrawStarts,H._multiDrawCounts,H._multiDrawCount,H._multiDrawInstances);else if(Le.get("WEBGL_multi_draw"))it.renderMultiDraw(H._multiDrawStarts,H._multiDrawCounts,H._multiDrawCount);else{const De=H._multiDrawStarts,mi=H._multiDrawCounts,rt=H._multiDrawCount,Vn=Te?te.get(Te).bytesPerElement:1,_s=Ee.get(q).currentProgram.getUniforms();for(let vn=0;vn<rt;vn++)_s.setValue(F,"_gl_DrawID",vn),it.render(De[vn]/Vn,mi[vn])}else if(H.isInstancedMesh)it.renderInstances(tt,ht,H.count);else if(K.isInstancedBufferGeometry){const De=K._maxInstanceCount!==void 0?K._maxInstanceCount:1/0,mi=Math.min(K.instanceCount,De);it.renderInstances(tt,ht,mi)}else it.render(tt,ht)};function ot(C,V,K){C.transparent===!0&&C.side===Ai&&C.forceSinglePass===!1?(C.side=pn,C.needsUpdate=!0,ll(C,V,K),C.side=Dr,C.needsUpdate=!0,ll(C,V,K),C.side=Ai):ll(C,V,K)}this.compile=function(C,V,K=null){K===null&&(K=C),h=Ie.get(K),h.init(V),v.push(h),K.traverseVisible(function(H){H.isLight&&H.layers.test(V.layers)&&(h.pushLight(H),H.castShadow&&h.pushShadow(H))}),C!==K&&C.traverseVisible(function(H){H.isLight&&H.layers.test(V.layers)&&(h.pushLight(H),H.castShadow&&h.pushShadow(H))}),h.setupLights();const q=new Set;return C.traverse(function(H){if(!(H.isMesh||H.isPoints||H.isLine||H.isSprite))return;const ce=H.material;if(ce)if(Array.isArray(ce))for(let ye=0;ye<ce.length;ye++){const be=ce[ye];ot(be,K,H),q.add(be)}else ot(ce,K,H),q.add(ce)}),v.pop(),h=null,q},this.compileAsync=function(C,V,K=null){const q=this.compile(C,V,K);return new Promise(H=>{function ce(){if(q.forEach(function(ye){Ee.get(ye).currentProgram.isReady()&&q.delete(ye)}),q.size===0){H(C);return}setTimeout(ce,10)}Le.get("KHR_parallel_shader_compile")!==null?ce():setTimeout(ce,10)})};let Bn=null;function pi(C){Bn&&Bn(C)}function Qm(){Ir.stop()}function Jm(){Ir.start()}const Ir=new ww;Ir.setAnimationLoop(pi),typeof self<"u"&&Ir.setContext(self),this.setAnimationLoop=function(C){Bn=C,ee.setAnimationLoop(C),C===null?Ir.stop():Ir.start()},ee.addEventListener("sessionstart",Qm),ee.addEventListener("sessionend",Jm),this.render=function(C,V){if(V!==void 0&&V.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(D===!0)return;if(C.matrixWorldAutoUpdate===!0&&C.updateMatrixWorld(),V.parent===null&&V.matrixWorldAutoUpdate===!0&&V.updateMatrixWorld(),ee.enabled===!0&&ee.isPresenting===!0&&(ee.cameraAutoUpdate===!0&&ee.updateCamera(V),V=ee.getCamera()),C.isScene===!0&&C.onBeforeRender(_,C,V,R),h=Ie.get(C,v.length),h.init(V),v.push(h),Re.multiplyMatrices(V.projectionMatrix,V.matrixWorldInverse),Q.setFromProjectionMatrix(Re),fe=this.localClippingEnabled,re=J.init(this.clippingPlanes,fe),m=ge.get(C,x.length),m.init(),x.push(m),ee.enabled===!0&&ee.isPresenting===!0){const ce=_.xr.getDepthSensingMesh();ce!==null&&Yu(ce,V,-1/0,_.sortObjects)}Yu(C,V,0,_.sortObjects),m.finish(),_.sortObjects===!0&&m.sort(j,Y),pe=ee.enabled===!1||ee.isPresenting===!1||ee.hasDepthSensing()===!1,pe&&Be.addToRenderList(m,C),this.info.render.frame++,re===!0&&J.beginShadows();const K=h.state.shadowsArray;ve.render(K,C,V),re===!0&&J.endShadows(),this.info.autoReset===!0&&this.info.reset();const q=m.opaque,H=m.transmissive;if(h.setupLights(),V.isArrayCamera){const ce=V.cameras;if(H.length>0)for(let ye=0,be=ce.length;ye<be;ye++){const Te=ce[ye];tg(q,H,C,Te)}pe&&Be.render(C);for(let ye=0,be=ce.length;ye<be;ye++){const Te=ce[ye];eg(m,C,Te,Te.viewport)}}else H.length>0&&tg(q,H,C,V),pe&&Be.render(C),eg(m,C,V);R!==null&&(L.updateMultisampleRenderTarget(R),L.updateRenderTargetMipmap(R)),C.isScene===!0&&C.onAfterRender(_,C,V),ut.resetDefaultState(),S=-1,w=null,v.pop(),v.length>0?(h=v[v.length-1],re===!0&&J.setGlobalState(_.clippingPlanes,h.state.camera)):h=null,x.pop(),x.length>0?m=x[x.length-1]:m=null};function Yu(C,V,K,q){if(C.visible===!1)return;if(C.layers.test(V.layers)){if(C.isGroup)K=C.renderOrder;else if(C.isLOD)C.autoUpdate===!0&&C.update(V);else if(C.isLight)h.pushLight(C),C.castShadow&&h.pushShadow(C);else if(C.isSprite){if(!C.frustumCulled||Q.intersectsSprite(C)){q&&Fe.setFromMatrixPosition(C.matrixWorld).applyMatrix4(Re);const ye=X.update(C),be=C.material;be.visible&&m.push(C,ye,be,K,Fe.z,null)}}else if((C.isMesh||C.isLine||C.isPoints)&&(!C.frustumCulled||Q.intersectsObject(C))){const ye=X.update(C),be=C.material;if(q&&(C.boundingSphere!==void 0?(C.boundingSphere===null&&C.computeBoundingSphere(),Fe.copy(C.boundingSphere.center)):(ye.boundingSphere===null&&ye.computeBoundingSphere(),Fe.copy(ye.boundingSphere.center)),Fe.applyMatrix4(C.matrixWorld).applyMatrix4(Re)),Array.isArray(be)){const Te=ye.groups;for(let Ge=0,je=Te.length;Ge<je;Ge++){const Ae=Te[Ge],tt=be[Ae.materialIndex];tt&&tt.visible&&m.push(C,ye,tt,K,Fe.z,Ae)}}else be.visible&&m.push(C,ye,be,K,Fe.z,null)}}const ce=C.children;for(let ye=0,be=ce.length;ye<be;ye++)Yu(ce[ye],V,K,q)}function eg(C,V,K,q){const H=C.opaque,ce=C.transmissive,ye=C.transparent;h.setupLightsView(K),re===!0&&J.setGlobalState(_.clippingPlanes,K),q&&Me.viewport(A.copy(q)),H.length>0&&al(H,V,K),ce.length>0&&al(ce,V,K),ye.length>0&&al(ye,V,K),Me.buffers.depth.setTest(!0),Me.buffers.depth.setMask(!0),Me.buffers.color.setMask(!0),Me.setPolygonOffset(!1)}function tg(C,V,K,q){if((K.isScene===!0?K.overrideMaterial:null)!==null)return;h.state.transmissionRenderTarget[q.id]===void 0&&(h.state.transmissionRenderTarget[q.id]=new ms(1,1,{generateMipmaps:!0,type:Le.has("EXT_color_buffer_half_float")||Le.has("EXT_color_buffer_float")?tl:Hi,minFilter:pr,samples:4,stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:Je.workingColorSpace}));const ce=h.state.transmissionRenderTarget[q.id],ye=q.viewport||A;ce.setSize(ye.z,ye.w);const be=_.getRenderTarget();_.setRenderTarget(ce),_.getClearColor(z),G=_.getClearAlpha(),G<1&&_.setClearColor(16777215,.5),_.clear(),pe&&Be.render(K);const Te=_.toneMapping;_.toneMapping=Tr;const Ge=q.viewport;if(q.viewport!==void 0&&(q.viewport=void 0),h.setupLightsView(q),re===!0&&J.setGlobalState(_.clippingPlanes,q),al(C,K,q),L.updateMultisampleRenderTarget(ce),L.updateRenderTargetMipmap(ce),Le.has("WEBGL_multisampled_render_to_texture")===!1){let je=!1;for(let Ae=0,tt=V.length;Ae<tt;Ae++){const dt=V[Ae],ht=dt.object,on=dt.geometry,it=dt.material,De=dt.group;if(it.side===Ai&&ht.layers.test(q.layers)){const mi=it.side;it.side=pn,it.needsUpdate=!0,ng(ht,K,q,on,it,De),it.side=mi,it.needsUpdate=!0,je=!0}}je===!0&&(L.updateMultisampleRenderTarget(ce),L.updateRenderTargetMipmap(ce))}_.setRenderTarget(be),_.setClearColor(z,G),Ge!==void 0&&(q.viewport=Ge),_.toneMapping=Te}function al(C,V,K){const q=V.isScene===!0?V.overrideMaterial:null;for(let H=0,ce=C.length;H<ce;H++){const ye=C[H],be=ye.object,Te=ye.geometry,Ge=q===null?ye.material:q,je=ye.group;be.layers.test(K.layers)&&ng(be,V,K,Te,Ge,je)}}function ng(C,V,K,q,H,ce){C.onBeforeRender(_,V,K,q,H,ce),C.modelViewMatrix.multiplyMatrices(K.matrixWorldInverse,C.matrixWorld),C.normalMatrix.getNormalMatrix(C.modelViewMatrix),H.onBeforeRender(_,V,K,q,C,ce),H.transparent===!0&&H.side===Ai&&H.forceSinglePass===!1?(H.side=pn,H.needsUpdate=!0,_.renderBufferDirect(K,V,q,H,C,ce),H.side=Dr,H.needsUpdate=!0,_.renderBufferDirect(K,V,q,H,C,ce),H.side=Ai):_.renderBufferDirect(K,V,q,H,C,ce),C.onAfterRender(_,V,K,q,H,ce)}function ll(C,V,K){V.isScene!==!0&&(V=se);const q=Ee.get(C),H=h.state.lights,ce=h.state.shadowsArray,ye=H.state.version,be=de.getParameters(C,H.state,ce,V,K),Te=de.getProgramCacheKey(be);let Ge=q.programs;q.environment=C.isMeshStandardMaterial?V.environment:null,q.fog=V.fog,q.envMap=(C.isMeshStandardMaterial?W:T).get(C.envMap||q.environment),q.envMapRotation=q.environment!==null&&C.envMap===null?V.environmentRotation:C.envMapRotation,Ge===void 0&&(C.addEventListener("dispose",We),Ge=new Map,q.programs=Ge);let je=Ge.get(Te);if(je!==void 0){if(q.currentProgram===je&&q.lightsStateVersion===ye)return rg(C,be),je}else be.uniforms=de.getUniforms(C),C.onBeforeCompile(be,_),je=de.acquireProgram(be,Te),Ge.set(Te,je),q.uniforms=be.uniforms;const Ae=q.uniforms;return(!C.isShaderMaterial&&!C.isRawShaderMaterial||C.clipping===!0)&&(Ae.clippingPlanes=J.uniform),rg(C,be),q.needsLights=Xw(C),q.lightsStateVersion=ye,q.needsLights&&(Ae.ambientLightColor.value=H.state.ambient,Ae.lightProbe.value=H.state.probe,Ae.directionalLights.value=H.state.directional,Ae.directionalLightShadows.value=H.state.directionalShadow,Ae.spotLights.value=H.state.spot,Ae.spotLightShadows.value=H.state.spotShadow,Ae.rectAreaLights.value=H.state.rectArea,Ae.ltc_1.value=H.state.rectAreaLTC1,Ae.ltc_2.value=H.state.rectAreaLTC2,Ae.pointLights.value=H.state.point,Ae.pointLightShadows.value=H.state.pointShadow,Ae.hemisphereLights.value=H.state.hemi,Ae.directionalShadowMap.value=H.state.directionalShadowMap,Ae.directionalShadowMatrix.value=H.state.directionalShadowMatrix,Ae.spotShadowMap.value=H.state.spotShadowMap,Ae.spotLightMatrix.value=H.state.spotLightMatrix,Ae.spotLightMap.value=H.state.spotLightMap,Ae.pointShadowMap.value=H.state.pointShadowMap,Ae.pointShadowMatrix.value=H.state.pointShadowMatrix),q.currentProgram=je,q.uniformsList=null,je}function ig(C){if(C.uniformsList===null){const V=C.currentProgram.getUniforms();C.uniformsList=Tc.seqWithValue(V.seq,C.uniforms)}return C.uniformsList}function rg(C,V){const K=Ee.get(C);K.outputColorSpace=V.outputColorSpace,K.batching=V.batching,K.batchingColor=V.batchingColor,K.instancing=V.instancing,K.instancingColor=V.instancingColor,K.instancingMorph=V.instancingMorph,K.skinning=V.skinning,K.morphTargets=V.morphTargets,K.morphNormals=V.morphNormals,K.morphColors=V.morphColors,K.morphTargetsCount=V.morphTargetsCount,K.numClippingPlanes=V.numClippingPlanes,K.numIntersection=V.numClipIntersection,K.vertexAlphas=V.vertexAlphas,K.vertexTangents=V.vertexTangents,K.toneMapping=V.toneMapping}function Ww(C,V,K,q,H){V.isScene!==!0&&(V=se),L.resetTextureUnits();const ce=V.fog,ye=q.isMeshStandardMaterial?V.environment:null,be=R===null?_.outputColorSpace:R.isXRRenderTarget===!0?R.texture.colorSpace:Po,Te=(q.isMeshStandardMaterial?W:T).get(q.envMap||ye),Ge=q.vertexColors===!0&&!!K.attributes.color&&K.attributes.color.itemSize===4,je=!!K.attributes.tangent&&(!!q.normalMap||q.anisotropy>0),Ae=!!K.morphAttributes.position,tt=!!K.morphAttributes.normal,dt=!!K.morphAttributes.color;let ht=Tr;q.toneMapped&&(R===null||R.isXRRenderTarget===!0)&&(ht=_.toneMapping);const on=K.morphAttributes.position||K.morphAttributes.normal||K.morphAttributes.color,it=on!==void 0?on.length:0,De=Ee.get(q),mi=h.state.lights;if(re===!0&&(fe===!0||C!==w)){const An=C===w&&q.id===S;J.setState(q,C,An)}let rt=!1;q.version===De.__version?(De.needsLights&&De.lightsStateVersion!==mi.state.version||De.outputColorSpace!==be||H.isBatchedMesh&&De.batching===!1||!H.isBatchedMesh&&De.batching===!0||H.isBatchedMesh&&De.batchingColor===!0&&H.colorTexture===null||H.isBatchedMesh&&De.batchingColor===!1&&H.colorTexture!==null||H.isInstancedMesh&&De.instancing===!1||!H.isInstancedMesh&&De.instancing===!0||H.isSkinnedMesh&&De.skinning===!1||!H.isSkinnedMesh&&De.skinning===!0||H.isInstancedMesh&&De.instancingColor===!0&&H.instanceColor===null||H.isInstancedMesh&&De.instancingColor===!1&&H.instanceColor!==null||H.isInstancedMesh&&De.instancingMorph===!0&&H.morphTexture===null||H.isInstancedMesh&&De.instancingMorph===!1&&H.morphTexture!==null||De.envMap!==Te||q.fog===!0&&De.fog!==ce||De.numClippingPlanes!==void 0&&(De.numClippingPlanes!==J.numPlanes||De.numIntersection!==J.numIntersection)||De.vertexAlphas!==Ge||De.vertexTangents!==je||De.morphTargets!==Ae||De.morphNormals!==tt||De.morphColors!==dt||De.toneMapping!==ht||De.morphTargetsCount!==it)&&(rt=!0):(rt=!0,De.__version=q.version);let Vn=De.currentProgram;rt===!0&&(Vn=ll(q,V,H));let _s=!1,vn=!1,Uo=!1;const pt=Vn.getUniforms(),si=De.uniforms;if(Me.useProgram(Vn.program)&&(_s=!0,vn=!0,Uo=!0),q.id!==S&&(S=q.id,vn=!0),_s||w!==C){Me.buffers.depth.getReversed()?(le.copy(C.projectionMatrix),SU(le),wU(le),pt.setValue(F,"projectionMatrix",le)):pt.setValue(F,"projectionMatrix",C.projectionMatrix),pt.setValue(F,"viewMatrix",C.matrixWorldInverse);const $i=pt.map.cameraPosition;$i!==void 0&&$i.setValue(F,Ue.setFromMatrixPosition(C.matrixWorld)),Oe.logarithmicDepthBuffer&&pt.setValue(F,"logDepthBufFC",2/(Math.log(C.far+1)/Math.LN2)),(q.isMeshPhongMaterial||q.isMeshToonMaterial||q.isMeshLambertMaterial||q.isMeshBasicMaterial||q.isMeshStandardMaterial||q.isShaderMaterial)&&pt.setValue(F,"isOrthographic",C.isOrthographicCamera===!0),w!==C&&(w=C,vn=!0,Uo=!0)}if(H.isSkinnedMesh){pt.setOptional(F,H,"bindMatrix"),pt.setOptional(F,H,"bindMatrixInverse");const An=H.skeleton;An&&(An.boneTexture===null&&An.computeBoneTexture(),pt.setValue(F,"boneTexture",An.boneTexture,L))}H.isBatchedMesh&&(pt.setOptional(F,H,"batchingTexture"),pt.setValue(F,"batchingTexture",H._matricesTexture,L),pt.setOptional(F,H,"batchingIdTexture"),pt.setValue(F,"batchingIdTexture",H._indirectTexture,L),pt.setOptional(F,H,"batchingColorTexture"),H._colorsTexture!==null&&pt.setValue(F,"batchingColorTexture",H._colorsTexture,L));const ko=K.morphAttributes;if((ko.position!==void 0||ko.normal!==void 0||ko.color!==void 0)&&He.update(H,K,Vn),(vn||De.receiveShadow!==H.receiveShadow)&&(De.receiveShadow=H.receiveShadow,pt.setValue(F,"receiveShadow",H.receiveShadow)),q.isMeshGouraudMaterial&&q.envMap!==null&&(si.envMap.value=Te,si.flipEnvMap.value=Te.isCubeTexture&&Te.isRenderTargetTexture===!1?-1:1),q.isMeshStandardMaterial&&q.envMap===null&&V.environment!==null&&(si.envMapIntensity.value=V.environmentIntensity),vn&&(pt.setValue(F,"toneMappingExposure",_.toneMappingExposure),De.needsLights&&jw(si,Uo),ce&&q.fog===!0&&ue.refreshFogUniforms(si,ce),ue.refreshMaterialUniforms(si,q,U,k,h.state.transmissionRenderTarget[C.id]),Tc.upload(F,ig(De),si,L)),q.isShaderMaterial&&q.uniformsNeedUpdate===!0&&(Tc.upload(F,ig(De),si,L),q.uniformsNeedUpdate=!1),q.isSpriteMaterial&&pt.setValue(F,"center",H.center),pt.setValue(F,"modelViewMatrix",H.modelViewMatrix),pt.setValue(F,"normalMatrix",H.normalMatrix),pt.setValue(F,"modelMatrix",H.matrixWorld),q.isShaderMaterial||q.isRawShaderMaterial){const An=q.uniformsGroups;for(let $i=0,Yi=An.length;$i<Yi;$i++){const sg=An[$i];B.update(sg,Vn),B.bind(sg,Vn)}}return Vn}function jw(C,V){C.ambientLightColor.needsUpdate=V,C.lightProbe.needsUpdate=V,C.directionalLights.needsUpdate=V,C.directionalLightShadows.needsUpdate=V,C.pointLights.needsUpdate=V,C.pointLightShadows.needsUpdate=V,C.spotLights.needsUpdate=V,C.spotLightShadows.needsUpdate=V,C.rectAreaLights.needsUpdate=V,C.hemisphereLights.needsUpdate=V}function Xw(C){return C.isMeshLambertMaterial||C.isMeshToonMaterial||C.isMeshPhongMaterial||C.isMeshStandardMaterial||C.isShadowMaterial||C.isShaderMaterial&&C.lights===!0}this.getActiveCubeFace=function(){return M},this.getActiveMipmapLevel=function(){return b},this.getRenderTarget=function(){return R},this.setRenderTargetTextures=function(C,V,K){Ee.get(C.texture).__webglTexture=V,Ee.get(C.depthTexture).__webglTexture=K;const q=Ee.get(C);q.__hasExternalTextures=!0,q.__autoAllocateDepthBuffer=K===void 0,q.__autoAllocateDepthBuffer||Le.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),q.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(C,V){const K=Ee.get(C);K.__webglFramebuffer=V,K.__useDefaultFramebuffer=V===void 0},this.setRenderTarget=function(C,V=0,K=0){R=C,M=V,b=K;let q=!0,H=null,ce=!1,ye=!1;if(C){const Te=Ee.get(C);if(Te.__useDefaultFramebuffer!==void 0)Me.bindFramebuffer(F.FRAMEBUFFER,null),q=!1;else if(Te.__webglFramebuffer===void 0)L.setupRenderTarget(C);else if(Te.__hasExternalTextures)L.rebindTextures(C,Ee.get(C.texture).__webglTexture,Ee.get(C.depthTexture).__webglTexture);else if(C.depthBuffer){const Ae=C.depthTexture;if(Te.__boundDepthTexture!==Ae){if(Ae!==null&&Ee.has(Ae)&&(C.width!==Ae.image.width||C.height!==Ae.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");L.setupDepthRenderbuffer(C)}}const Ge=C.texture;(Ge.isData3DTexture||Ge.isDataArrayTexture||Ge.isCompressedArrayTexture)&&(ye=!0);const je=Ee.get(C).__webglFramebuffer;C.isWebGLCubeRenderTarget?(Array.isArray(je[V])?H=je[V][K]:H=je[V],ce=!0):C.samples>0&&L.useMultisampledRTT(C)===!1?H=Ee.get(C).__webglMultisampledFramebuffer:Array.isArray(je)?H=je[K]:H=je,A.copy(C.viewport),I.copy(C.scissor),N=C.scissorTest}else A.copy($).multiplyScalar(U).floor(),I.copy(ae).multiplyScalar(U).floor(),N=Ce;if(Me.bindFramebuffer(F.FRAMEBUFFER,H)&&q&&Me.drawBuffers(C,H),Me.viewport(A),Me.scissor(I),Me.setScissorTest(N),ce){const Te=Ee.get(C.texture);F.framebufferTexture2D(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_CUBE_MAP_POSITIVE_X+V,Te.__webglTexture,K)}else if(ye){const Te=Ee.get(C.texture),Ge=V||0;F.framebufferTextureLayer(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0,Te.__webglTexture,K||0,Ge)}S=-1},this.readRenderTargetPixels=function(C,V,K,q,H,ce,ye){if(!(C&&C.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let be=Ee.get(C).__webglFramebuffer;if(C.isWebGLCubeRenderTarget&&ye!==void 0&&(be=be[ye]),be){Me.bindFramebuffer(F.FRAMEBUFFER,be);try{const Te=C.texture,Ge=Te.format,je=Te.type;if(!Oe.textureFormatReadable(Ge)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Oe.textureTypeReadable(je)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}V>=0&&V<=C.width-q&&K>=0&&K<=C.height-H&&F.readPixels(V,K,q,H,$e.convert(Ge),$e.convert(je),ce)}finally{const Te=R!==null?Ee.get(R).__webglFramebuffer:null;Me.bindFramebuffer(F.FRAMEBUFFER,Te)}}},this.readRenderTargetPixelsAsync=async function(C,V,K,q,H,ce,ye){if(!(C&&C.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let be=Ee.get(C).__webglFramebuffer;if(C.isWebGLCubeRenderTarget&&ye!==void 0&&(be=be[ye]),be){const Te=C.texture,Ge=Te.format,je=Te.type;if(!Oe.textureFormatReadable(Ge))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Oe.textureTypeReadable(je))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(V>=0&&V<=C.width-q&&K>=0&&K<=C.height-H){Me.bindFramebuffer(F.FRAMEBUFFER,be);const Ae=F.createBuffer();F.bindBuffer(F.PIXEL_PACK_BUFFER,Ae),F.bufferData(F.PIXEL_PACK_BUFFER,ce.byteLength,F.STREAM_READ),F.readPixels(V,K,q,H,$e.convert(Ge),$e.convert(je),0);const tt=R!==null?Ee.get(R).__webglFramebuffer:null;Me.bindFramebuffer(F.FRAMEBUFFER,tt);const dt=F.fenceSync(F.SYNC_GPU_COMMANDS_COMPLETE,0);return F.flush(),await _U(F,dt,4),F.bindBuffer(F.PIXEL_PACK_BUFFER,Ae),F.getBufferSubData(F.PIXEL_PACK_BUFFER,0,ce),F.deleteBuffer(Ae),F.deleteSync(dt),ce}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(C,V=null,K=0){C.isTexture!==!0&&(ra("WebGLRenderer: copyFramebufferToTexture function signature has changed."),V=arguments[0]||null,C=arguments[1]);const q=Math.pow(2,-K),H=Math.floor(C.image.width*q),ce=Math.floor(C.image.height*q),ye=V!==null?V.x:0,be=V!==null?V.y:0;L.setTexture2D(C,0),F.copyTexSubImage2D(F.TEXTURE_2D,K,0,0,ye,be,H,ce),Me.unbindTexture()},this.copyTextureToTexture=function(C,V,K=null,q=null,H=0){C.isTexture!==!0&&(ra("WebGLRenderer: copyTextureToTexture function signature has changed."),q=arguments[0]||null,C=arguments[1],V=arguments[2],H=arguments[3]||0,K=null);let ce,ye,be,Te,Ge,je,Ae,tt,dt;const ht=C.isCompressedTexture?C.mipmaps[H]:C.image;K!==null?(ce=K.max.x-K.min.x,ye=K.max.y-K.min.y,be=K.isBox3?K.max.z-K.min.z:1,Te=K.min.x,Ge=K.min.y,je=K.isBox3?K.min.z:0):(ce=ht.width,ye=ht.height,be=ht.depth||1,Te=0,Ge=0,je=0),q!==null?(Ae=q.x,tt=q.y,dt=q.z):(Ae=0,tt=0,dt=0);const on=$e.convert(V.format),it=$e.convert(V.type);let De;V.isData3DTexture?(L.setTexture3D(V,0),De=F.TEXTURE_3D):V.isDataArrayTexture||V.isCompressedArrayTexture?(L.setTexture2DArray(V,0),De=F.TEXTURE_2D_ARRAY):(L.setTexture2D(V,0),De=F.TEXTURE_2D),F.pixelStorei(F.UNPACK_FLIP_Y_WEBGL,V.flipY),F.pixelStorei(F.UNPACK_PREMULTIPLY_ALPHA_WEBGL,V.premultiplyAlpha),F.pixelStorei(F.UNPACK_ALIGNMENT,V.unpackAlignment);const mi=F.getParameter(F.UNPACK_ROW_LENGTH),rt=F.getParameter(F.UNPACK_IMAGE_HEIGHT),Vn=F.getParameter(F.UNPACK_SKIP_PIXELS),_s=F.getParameter(F.UNPACK_SKIP_ROWS),vn=F.getParameter(F.UNPACK_SKIP_IMAGES);F.pixelStorei(F.UNPACK_ROW_LENGTH,ht.width),F.pixelStorei(F.UNPACK_IMAGE_HEIGHT,ht.height),F.pixelStorei(F.UNPACK_SKIP_PIXELS,Te),F.pixelStorei(F.UNPACK_SKIP_ROWS,Ge),F.pixelStorei(F.UNPACK_SKIP_IMAGES,je);const Uo=C.isDataArrayTexture||C.isData3DTexture,pt=V.isDataArrayTexture||V.isData3DTexture;if(C.isRenderTargetTexture||C.isDepthTexture){const si=Ee.get(C),ko=Ee.get(V),An=Ee.get(si.__renderTarget),$i=Ee.get(ko.__renderTarget);Me.bindFramebuffer(F.READ_FRAMEBUFFER,An.__webglFramebuffer),Me.bindFramebuffer(F.DRAW_FRAMEBUFFER,$i.__webglFramebuffer);for(let Yi=0;Yi<be;Yi++)Uo&&F.framebufferTextureLayer(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,Ee.get(C).__webglTexture,H,je+Yi),C.isDepthTexture?(pt&&F.framebufferTextureLayer(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,Ee.get(V).__webglTexture,H,dt+Yi),F.blitFramebuffer(Te,Ge,ce,ye,Ae,tt,ce,ye,F.DEPTH_BUFFER_BIT,F.NEAREST)):pt?F.copyTexSubImage3D(De,H,Ae,tt,dt+Yi,Te,Ge,ce,ye):F.copyTexSubImage2D(De,H,Ae,tt,dt+Yi,Te,Ge,ce,ye);Me.bindFramebuffer(F.READ_FRAMEBUFFER,null),Me.bindFramebuffer(F.DRAW_FRAMEBUFFER,null)}else pt?C.isDataTexture||C.isData3DTexture?F.texSubImage3D(De,H,Ae,tt,dt,ce,ye,be,on,it,ht.data):V.isCompressedArrayTexture?F.compressedTexSubImage3D(De,H,Ae,tt,dt,ce,ye,be,on,ht.data):F.texSubImage3D(De,H,Ae,tt,dt,ce,ye,be,on,it,ht):C.isDataTexture?F.texSubImage2D(F.TEXTURE_2D,H,Ae,tt,ce,ye,on,it,ht.data):C.isCompressedTexture?F.compressedTexSubImage2D(F.TEXTURE_2D,H,Ae,tt,ht.width,ht.height,on,ht.data):F.texSubImage2D(F.TEXTURE_2D,H,Ae,tt,ce,ye,on,it,ht);F.pixelStorei(F.UNPACK_ROW_LENGTH,mi),F.pixelStorei(F.UNPACK_IMAGE_HEIGHT,rt),F.pixelStorei(F.UNPACK_SKIP_PIXELS,Vn),F.pixelStorei(F.UNPACK_SKIP_ROWS,_s),F.pixelStorei(F.UNPACK_SKIP_IMAGES,vn),H===0&&V.generateMipmaps&&F.generateMipmap(De),Me.unbindTexture()},this.copyTextureToTexture3D=function(C,V,K=null,q=null,H=0){return C.isTexture!==!0&&(ra("WebGLRenderer: copyTextureToTexture3D function signature has changed."),K=arguments[0]||null,q=arguments[1]||null,C=arguments[2],V=arguments[3],H=arguments[4]||0),ra('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(C,V,K,q,H)},this.initRenderTarget=function(C){Ee.get(C).__webglFramebuffer===void 0&&L.setupRenderTarget(C)},this.initTexture=function(C){C.isCubeTexture?L.setTextureCube(C,0):C.isData3DTexture?L.setTexture3D(C,0):C.isDataArrayTexture||C.isCompressedArrayTexture?L.setTexture2DArray(C,0):L.setTexture2D(C,0),Me.unbindTexture()},this.resetState=function(){M=0,b=0,R=null,Me.reset(),ut.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Li}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const n=this.getContext();n.drawingBufferColorspace=Je._getDrawingBufferColorSpace(e),n.unpackColorSpace=Je._getUnpackColorSpace()}}class UF extends mn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Gi,this.environmentIntensity=1,this.environmentRotation=new Gi,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,n){return super.copy(e,n),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const n=super.toJSON(e);return this.fog!==null&&(n.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(n.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(n.object.backgroundIntensity=this.backgroundIntensity),n.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(n.object.environmentIntensity=this.environmentIntensity),n.object.environmentRotation=this.environmentRotation.toArray(),n}}class kF extends sl{static get type(){return"PointsMaterial"}constructor(e){super(),this.isPointsMaterial=!0,this.color=new nt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}}const Cx=new Mt,dp=new Ym,Jl=new ju,ec=new Z;class NF extends mn{constructor(e=new Xi,n=new kF){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=n,this.updateMorphTargets()}copy(e,n){return super.copy(e,n),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,n){const i=this.geometry,r=this.matrixWorld,s=e.params.Points.threshold,o=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),Jl.copy(i.boundingSphere),Jl.applyMatrix4(r),Jl.radius+=s,e.ray.intersectsSphere(Jl)===!1)return;Cx.copy(r).invert(),dp.copy(e.ray).applyMatrix4(Cx);const a=s/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=i.index,d=i.attributes.position;if(c!==null){const f=Math.max(0,o.start),p=Math.min(c.count,o.start+o.count);for(let g=f,y=p;g<y;g++){const m=c.getX(g);ec.fromBufferAttribute(d,m),Rx(ec,m,l,r,e,n,this)}}else{const f=Math.max(0,o.start),p=Math.min(d.count,o.start+o.count);for(let g=f,y=p;g<y;g++)ec.fromBufferAttribute(d,g),Rx(ec,g,l,r,e,n,this)}}updateMorphTargets(){const n=this.geometry.morphAttributes,i=Object.keys(n);if(i.length>0){const r=n[i[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=r.length;s<o;s++){const a=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}}function Rx(t,e,n,i,r,s,o){const a=dp.distanceSqToPoint(t);if(a<n){const l=new Z;dp.closestPointToPoint(t,l),l.applyMatrix4(i);const c=r.ray.origin.distanceTo(l);if(c<r.near||c>r.far)return;s.push({distance:c,distanceToRay:Math.sqrt(a),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:o})}}class IF extends nn{constructor(e,n,i,r,s,o,a,l,c){super(e,n,i,r,s,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}}const Px=new Mt;class FF{constructor(e,n,i=0,r=1/0){this.ray=new Ym(e,n),this.near=i,this.far=r,this.camera=null,this.layers=new Km,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,n){this.ray.set(e,n)}setFromCamera(e,n){n.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(n.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(n).sub(this.ray.origin).normalize(),this.camera=n):n.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,(n.near+n.far)/(n.near-n.far)).unproject(n),this.ray.direction.set(0,0,-1).transformDirection(n.matrixWorld),this.camera=n):console.error("THREE.Raycaster: Unsupported camera type: "+n.type)}setFromXRController(e){return Px.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Px),this}intersectObject(e,n=!0,i=[]){return fp(e,this,i,n),i.sort(Dx),i}intersectObjects(e,n=!0,i=[]){for(let r=0,s=e.length;r<s;r++)fp(e[r],this,i,n);return i.sort(Dx),i}}function Dx(t,e){return t.distance-e.distance}function fp(t,e,n,i){let r=!0;if(t.layers.test(e.layers)&&t.raycast(e,n)===!1&&(r=!1),r===!0&&i===!0){const s=t.children;for(let o=0,a=s.length;o<a;o++)fp(s[o],e,n,!0)}}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Vm}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Vm);const tc=132,nc=54,Lx=.34,OF=[".","+","x"],Wr=64,Cw=8,zF=()=>{const t=document.createElement("canvas");t.width=Wr*Cw,t.height=Wr;const e=t.getContext("2d");e&&(e.fillStyle="#fff",e.textAlign="center",e.textBaseline="middle",e.font=`700 ${Wr*.78}px "JetBrains Mono", "SFMono-Regular", Consolas, "Liberation Mono", monospace`,OF.forEach((i,r)=>{e.fillText(i,r*Wr+Wr/2,Wr/2+Wr*.04)}));const n=new IF(t);return n.minFilter=pr,n.magFilter=qn,n},BF=`
  uniform float uTime;
  uniform vec2 uMouse;
  uniform float uPower;
  uniform float uSize;
  uniform float uPixelRatio;
  attribute float aSeed;
  varying float vNear;
  varying float vDepth;
  varying float vGlyph;

  float hash(float n) { return fract(sin(n) * 43758.5453123); }

  void main() {
    vec3 p = position;
    float wave = sin(p.x * 0.42 + uTime * 0.6) * 0.18
               + cos(p.z * 0.55 + uTime * 0.45) * 0.14;
    float d = distance(p.xz, uMouse);
    float near = exp(-d * d * 0.9) * uPower;
    float ring = sin(d * 3.2 - uTime * 3.0) * exp(-d * 0.9) * 0.08 * uPower;
    float lift = wave + near * 0.9 + ring;
    p.y += lift;

    // 높이 → 글자: 물결 꼭대기는 가끔 '+', 커서가 들어 올린 곳은 'x'
    float level = clamp((lift - 0.24) / 0.62, 0.0, 1.0);
    float glyph = floor(level * 2.999);

    // 티리릭: 커서 가까운 글자일수록 자주 무작위 글자로 바뀐다 (초당 16번 판정)
    float tick = floor(uTime * 16.0);
    float roll = hash(aSeed * 91.7 + tick);
    if (roll < near * 0.55) {
      glyph = 1.0 + floor(hash(aSeed * 13.3 + tick * 1.7) * 1.999);
    }
    vGlyph = glyph;

    vec4 mv = modelViewMatrix * vec4(p, 1.0);
    gl_Position = projectionMatrix * mv;
    float glyphScale = glyph > 0.5 ? 3.4 : 1.0;
    gl_PointSize = uSize * uPixelRatio * glyphScale * (1.0 + near * 0.9) * (6.0 / -mv.z);
    vNear = near;
    vDepth = clamp((-mv.z - 3.0) / 14.0, 0.0, 1.0);
  }
`,VF=`
  uniform vec3 uInk;
  uniform vec3 uAccent;
  uniform sampler2D uAtlas;
  varying float vNear;
  varying float vDepth;
  varying float vGlyph;

  void main() {
    float shape;
    if (vGlyph < 0.5) {
      float r = length(gl_PointCoord - 0.5);
      if (r > 0.5) discard;
      shape = smoothstep(0.5, 0.36, r);
    } else {
      vec2 uv = vec2((vGlyph + gl_PointCoord.x) / ${Cw.toFixed(1)}, 1.0 - gl_PointCoord.y);
      shape = texture2D(uAtlas, uv).a;
      if (shape < 0.04) discard;
    }
    vec3 col = mix(uInk, uAccent, smoothstep(0.35, 0.85, vNear));
    float alpha = shape * (mix(0.8, 0.12, vDepth) + vNear * 0.4);
    gl_FragColor = vec4(col, alpha);
  }
`,Rw=({className:t})=>{const e=P.useRef(null);return P.useEffect(()=>{const n=e.current;if(!n)return;let i;try{i=new LF({antialias:!0,alpha:!0,powerPreference:"low-power"})}catch{return}const r=Math.min(window.devicePixelRatio||1,2);i.setPixelRatio(r),i.setClearColor(0,0),n.appendChild(i.domElement),i.domElement.style.display="block";const s=new UF,o=new kn(38,1,.1,60);o.position.set(0,3.4,8.2),o.lookAt(0,0,-2);const a=new Float32Array(tc*nc*3);let l=0;for(let O=0;O<nc;O+=1)for(let k=0;k<tc;k+=1)a[l++]=(k-(tc-1)/2)*Lx,a[l++]=0,a[l++]=(O-(nc-1)/2)*Lx-2.5;const c=new Xi;c.setAttribute("position",new Fn(a,3));const u=new Float32Array(tc*nc);for(let O=0;O<u.length;O+=1)u[O]=Math.random()*1e3;c.setAttribute("aSeed",new Fn(u,1));const d=zF(),f={uTime:{value:0},uMouse:{value:new st(999,999)},uPower:{value:0},uSize:{value:3.2},uPixelRatio:{value:r},uInk:{value:new nt("#101215")},uAccent:{value:new nt("#e4372b")},uAtlas:{value:d}},p=new Wi({uniforms:f,vertexShader:BF,fragmentShader:VF,transparent:!0,depthWrite:!1}),g=new NF(c,p);s.add(g);const y=new FF,m=new ar(new Z(0,1,0),0),h=new st,x=new Z,v=new st(999,999);let _=0;const D=O=>{const k=n.getBoundingClientRect();h.set((O.clientX-k.left)/k.width*2-1,-((O.clientY-k.top)/k.height)*2+1),y.setFromCamera(h,o),y.ray.intersectPlane(m,x)&&(f.uPower.value<.01&&f.uMouse.value.set(x.x,x.z),v.set(x.x,x.z),_=1)},M=()=>{_=0},b=n.parentElement??n;b.addEventListener("pointermove",D),b.addEventListener("pointerleave",M);const R=()=>{const O=n.clientWidth,k=n.clientHeight;!O||!k||(i.setSize(O,k,!1),i.domElement.style.width=`${O}px`,i.domElement.style.height=`${k}px`,o.aspect=O/k,o.updateProjectionMatrix())},S=window.matchMedia("(prefers-reduced-motion: reduce)").matches,w=new ResizeObserver(()=>{R(),S&&i.render(s,o)});w.observe(n),R();let A=!0;const I=new IntersectionObserver(([O])=>{A=O.isIntersecting,A&&!S&&G()});I.observe(n);let N=0,z=performance.now();const G=()=>{cancelAnimationFrame(N);const O=k=>{const U=Math.min((k-z)/1e3,.05);z=k,f.uTime.value+=U,f.uMouse.value.lerp(v,1-Math.pow(.0015,U)),f.uPower.value+=(_-f.uPower.value)*(1-Math.pow(.02,U)),i.render(s,o),A&&(N=requestAnimationFrame(O))};z=performance.now(),N=requestAnimationFrame(O)};return S?(f.uTime.value=2.4,i.render(s,o)):G(),()=>{cancelAnimationFrame(N),I.disconnect(),w.disconnect(),b.removeEventListener("pointermove",D),b.removeEventListener("pointerleave",M),c.dispose(),p.dispose(),d.dispose(),i.dispose(),i.domElement.remove()}},[]),E.jsx("div",{ref:e,className:t,"aria-hidden":!0})},HF="/Portfolio-HUUUUUN/assets/namyang-BJJ3yVtH.png",GF="/Portfolio-HUUUUUN/assets/samsung-Dtckmbkz.png",WF="/Portfolio-HUUUUUN/assets/amorepacific-Bum326r_.png",jF="/Portfolio-HUUUUUN/assets/lg-Cg6j2Vuw.png",XF="/Portfolio-HUUUUUN/assets/hanafn-DaPRePLj.png",$F="/Portfolio-HUUUUUN/assets/naver-Dh9TuecR.png",YF="/Portfolio-HUUUUUN/assets/posco-CWbmmvyN.png",KF="/Portfolio-HUUUUUN/assets/sktelecom-C0QBVKAT.png",qF="/Portfolio-HUUUUUN/assets/nexen-DhXQMinO.png",ZF="/Portfolio-HUUUUUN/assets/kobaco-CYw78dsa.png",QF="/Portfolio-HUUUUUN/assets/koreanair-DE5keRdh.png",JF="/Portfolio-HUUUUUN/assets/pizzahut-CE4ZdRDj.png",eO="/Portfolio-HUUUUUN/assets/ncsoft-BbGG-otp.png",tO="/Portfolio-HUUUUUN/assets/krafton-Kkql9vDH.png",nO="/Portfolio-HUUUUUN/assets/libratum-Y2lOdEEz.webp",iO="/Portfolio-HUUUUUN/assets/openexc-Dbds9UQ5.webp",rO="/Portfolio-HUUUUUN/assets/concentrix-ClutUuzS.webp",sO="/Portfolio-HUUUUUN/assets/vixen-wPF_ZEeW.webp",oO="/Portfolio-HUUUUUN/assets/keystone-BkhYt5t2.png",Pw=P.createContext(()=>{}),hp=t=>t.replace(/^https?:\/\//,"").replace(/\/$/,""),Dw=()=>{const t=P.useContext(Pw);return(e,n,i)=>{e!=null&&e.url&&(Bm(`sheet_${hp(e.url)}`,e.url),t({url:e.url,title:n??e.label??hp(e.url),kicker:i??e.kicker??"웹사이트",image:e.embed===!1?e.preview:void 0}))}},Zo={libratum:{url:"https://libratuminvestment.com/",preview:nO,label:"Libratum Investment"},openexc:{url:"https://openexc.com/",preview:iO,label:"OpenExchange"},concentrix:{url:"https://kr.concentrix.com/",preview:rO,label:"Concentrix Korea",embed:!1},vixen:{url:"http://www.vixenvfxstudio.com/kr/",preview:sO,label:"VIXEN VFX Studio",embed:!1},keystone:{url:"http://www.keystoneplay.com/about",preview:oO,label:"Keystone Play",embed:!1}},Lw="010-2629-7954",Uw="huuuuun@kakao.com",Ux={phone:Lw,email:Uw},Lt=[{id:"cv-intro",label:"이력서",num:null}],aO=[{school:"중앙대학교 첨단영상대학원",program:"예술공학 전공 · 석사과정",date:"재학중"},{school:"숭실대학교 글로벌미래교육원 (학점은행제)",program:"시각디자인학 학사",date:"2026. 02",gpa:"3.91"},{school:"한국폴리텍5대학",program:"멀티미디어학과",date:"2009. 02",gpa:"3.95"}],lO=`**13년 차 영상·시각디자인 리드**입니다. **TVCF 광고 후반**(크레딧 116편 이상, 2D 합성·VFX), **글로벌 브랜드 웹·제품 영상**(69개국 LG.com 리뉴얼, LG 글로벌 인스타그램 Life’s Good Kitchen, Samsung 신제품 런칭), **기업 IR·라이브 이벤트**까지 매체마다 다른 제작 문제를 직접 풀고 팀장으로 총괄해 왔습니다.

브랜드·제품·기업의 메시지를 한눈에 읽히는 **영상, 모션그래픽, 웹 화면**으로 정리하고, 그 과정을 **생성형 AI 워크플로우**(앵커 시트 기반 t2v·i2v)와 바이브 코딩으로 만든 업무 툴로 반복 가능하게 만듭니다.`,cO=["**정보 시각화·시각디자인 총괄** — 데이터·기술·제품처럼 복잡한 정보를 인포그래픽, 키 비주얼, 웹 UI, 영상으로 한눈에 읽히게 구조화. 컬러리스트기사·멀티미디어콘텐츠제작전문가의 색·그래픽·매체 전문성과 투자자산운용사의 데이터 해석력을 바탕으로, 디자인적 미감과 공학적 접근을 통한 고도화된 산출물 제작에 특화","**사내 최초 영상팀 신설·리딩 (3년 7개월)** — 외주 물량 100% 내재화, 외주 제작비 약 40% 절감","**포스트프로덕션 2D TD** — 아트팀·2D팀 리딩, 광고주·대행사·사내 편집팀·외부 필름 프로덕션 조율","**생성형 AI 제작 워크플로우** — 앵커 시트 기반 t2v·i2v, 반복 업무용 툴 바이브 코딩 개발","**포맷별 제작 경험** — TVCF 후반, 웹 에이전시 UI/UX 영상 콘텐츠, 기업 IR·라이브 이벤트"],kx=[{company:"리브라텀 파트너스",role:"시각디자인 총괄 (팀장)",period:"2025.08 – 현재",site:Zo.libratum,items:["**시각 시스템 통합 운영** — PEF 투자 지표·글로벌 IR 데이터를 인포그래픽, 피치덱, 웹 UI로 설계","**IR 이벤트 디자인 총괄** — 하나금융지주 실적발표, GSC 데모데이, LSEG/HKEX 세미나의 키 비주얼·현장 사인물·방송 화면 (하나금융지주는 2025.04부터 프리랜서로 수행)","**투자자 커뮤니케이션 영상 구조 재설계** — 데이터 기반 시각 구조 표준화","**제작 리드타임 40% 이상 단축** — 생성형 AI(t2v·i2v)와 바이브 코딩 기반 랜딩페이지 제작을 워크플로우에 도입"]},{company:"오픈익스체인지",role:"시각디자인 총괄 (팀장)",period:"2023.09 – 2025.02",site:Zo.openexc,items:["**상장사 7곳 IR 라이브 현장 총괄** — 삼성전자 인베스터데이, 네이버, 크래프톤, 휠라, 하나금융지주 등의 랜딩페이지·홀딩 슬라이드 제작","**포스코홀딩스 IR 채널 운영** — 템플릿 제작, 외주 관리"]},{company:"콘센트릭스 카탈리스트",role:"영상팀 팀장",period:"2020.02 – 2023.08",site:Zo.concentrix,items:["**USP 영상·B2C 콘텐츠 기획·제작** — 글로벌 IT/가전 기업 대상","**외주 제작비 연 40% 절감** — 인하우스 영상 프로덕션 팀 신설, 디자인 팀 매니징으로 내부 수익화 전환","**LG.COM 69개국 리뉴얼 모션 파트 리드** — 23억 원 규모 전사 프로젝트, 웹용 webm/mp4/JSON 영상 소재","**콘센트릭스 사이트 리뉴얼 히어로 메인 모션** — 사업 영역별 히어로 영상 (Analytics·Digital Marketing·Data-driven Platforms·interactive eXperience)","**전사 직원 프로필 촬영·사내 영상 제작** — 임직원 프로필 사진과 사내 커뮤니케이션 영상을 인하우스로 제작","**Samsung CPC·Galaxy Z Flip4·Fold4 영상** — 12억 원 규모 CPC 교육 영상, 케이스 공개 영상(삼성 공식 채널 약 68만·69만 뷰)","**LG전자 인스타그램 Life’s Good Kitchen 운영** — 제안 단계부터 참여해 팔로워 100만 달성까지 콘텐츠 제작 (현재 260만+)"]},{company:"키스톤 플레이",role:"2D 테크니컬 디렉터 (2D 팀장)",period:"2015.09 – 2019.11",site:Zo.keystone,items:["**LG SIGNATURE ‘Art of Essence’ 글로벌 캠페인 2D 합성** — 60여 개국 버전, 타임스퀘어·피카딜리 OOH","**한화 ‘솔라보트 클린업 메콩’ 2D 합성** — Clio·NYF·ADFEST 수상작","**TVCF·뮤직비디오·공익광고 테크니컬 디렉팅** — 포스트 단계 2D 시각 효과·합성 솔루션 제공","**촬영 현장 감독·포스트 파이프라인 설계** — 클라이언트 요구사항 기반"]},{company:"더포스트포엠",role:"2D 아티스트 (대리)",period:"2014.11 – 2015.08",items:["**고해상도 영상 소스 제작** — 대규모 미디어 캠페인, 브랜드 모션 그래픽 연출","**합성 품질 기준 수립** — 주니어 아티스트 업무 조율","**납품 소재 관리** — 다양한 포맷 대응, 후반 제작 공정 효율화"]},{company:"빅슨커뮤니케이션 (VIXEN VFX Studio)",role:"2D 아티스트",period:"2012.08 – 2014.11",site:Zo.vixen,items:["**TV 광고 공간 연출** — 매트 페인팅·이미지 합성 및 후반 작업","**키잉·리터칭·색보정** — After Effects·Photoshop 기반 광고 후반 전 공정 참여","**납기 준수·수정 대응 체계 구축** — 복수 프로젝트 동시 진행 환경"]}],uO=[{name:"투자자산운용사",year:"2026"},{name:"컬러리스트기사",year:"2025"},{name:"컬러리스트산업기사",year:"2025"},{name:"멀티미디어콘텐츠제작전문가",year:"2025"},{name:"GTQ(그래픽기술자격) 1급",year:"2025"},{name:"ICA Color Technology 201 / DaVinci Resolve 201",year:"2024"}],dO=[{label:"영상 후반 작업",value:"After Effects, DaVinci Resolve, Flame, Premiere Pro"},{label:"3D·생성형",value:"Blender, ComfyUI, TouchDesigner"},{label:"라이브 스트리밍",value:"vMix, Tricaster, OBS를 통한 라이브 송출 경험"},{label:"AI 파이프라인",value:"AI 기반 영상 디자인 파이프라인 개발"},{label:"Vibe Coding",value:"Cursor, Claude Code를 통한 웹 및 다양한 HTML 디자인 포맷 제작"}],nr={type:"spring",bounce:0,duration:.5},Nx={type:"spring",bounce:.15,duration:.45},fO={duration:.14,ease:"easeOut"},hO={type:"spring",bounce:0,duration:.5,delay:.1},Si={duration:.2,ease:"easeOut"},Ix=32,Fx=48,pO=10,mO=t=>Math.max(48,t*.12),gO=260,vO=40,xO=160,yO=.99,_O=(t,e=yO)=>t/1e3*e/(1-e),Ox=(t,e,n=.55)=>t*e*n/(e+n*Math.abs(t)),zx=(t,e)=>{const n=t.scrollHeight-t.clientHeight;return n<=4?!1:e>0?t.scrollTop<n-1:t.scrollTop>1},SO=t=>Math.min(Math.max(t*.28,120),320),ic=t=>t*.6,ff=t=>Math.min(1,Math.max(0,t)),wO=(t,e)=>{const n=t[t.length-1];if(!n||e-n.t>80)return 0;const r=t.filter(s=>n.t-s.t<=100)[0];return!r||n.t===r.t?0:(n.y-r.y)/(n.t-r.t)*1e3},uu=400,Bx=288,rc=18,EO=t=>{const e=window.innerWidth,n=window.innerHeight;let i=t.x+rc,r=t.y+rc;return i+uu>e-12&&(i=t.x-rc-uu),r+Bx>n-12&&(r=Math.max(12,t.y-rc-Bx)),{left:i,top:r}},kw=t=>{const[e,n]=P.useState(null),i=P.useRef(typeof window<"u"&&window.matchMedia("(hover: hover) and (pointer: fine)").matches),r=l=>{!t||!i.current||l.pointerType!=="mouse"||n({x:l.clientX,y:l.clientY})},o=t?{onPointerEnter:r,onPointerMove:r,onPointerLeave:()=>n(null)}:{},a=t&&dm.createPortal(E.jsx(ei,{children:e&&E.jsxs(Ve.div,{className:"cvx-site-pop",style:EO(e),initial:{opacity:0,scale:.96,y:6},animate:{opacity:1,scale:1,y:0},exit:{opacity:0,scale:.98,transition:{duration:.12}},transition:{type:"spring",bounce:0,duration:.32},"aria-hidden":!0,children:[t.video?E.jsx("video",{src:t.video,poster:t.preview,autoPlay:!0,muted:!0,loop:!0,playsInline:!0,preload:"metadata",className:"cvx-site-pop-video"}):t.preview?E.jsx("img",{src:t.preview,alt:"",width:1280,height:800,draggable:!1}):t.livePreview&&t.url?E.jsx("div",{className:"cvx-site-pop-live",children:E.jsx("iframe",{src:t.url,title:"",tabIndex:-1,style:{transform:`scale(${uu/1280})`}})}):null,E.jsxs("div",{className:"cvx-site-pop-bar",children:[E.jsx("span",{className:"cvx-site-pop-host",children:t.url?hp(t.url):t.label}),E.jsx("span",{className:"cvx-site-pop-hint",children:t.url?"클릭하면 시트에서 열림":"포트폴리오 작품"})]})]},"pop")}),document.body);return{handlers:o,popup:a}};function pp(t){return t.split(/(\*\*[^*]+\*\*)/g).map((e,n)=>e.startsWith("**")&&e.endsWith("**")?E.jsx("strong",{children:e.slice(2,-2)},n):e)}const MO=({site:t,title:e,className:n,children:i})=>{const{handlers:r,popup:s}=kw(t),o=Dw();return E.jsxs(E.Fragment,{children:[E.jsx("button",{type:"button",className:n??"cvx-inline-btn","aria-haspopup":"dialog",...r,onClick:()=>o(t,e,t.kicker),children:i}),s]})},Vx=({job:t})=>E.jsxs(E.Fragment,{children:[E.jsx("span",{className:"cvd-job-company",children:t.company}),E.jsxs("span",{className:"cvd-job-role",children:[" / ",t.role]})]}),Hx=({job:t})=>{var r;const{handlers:e,popup:n}=kw(t.site),i=Dw();return E.jsxs("div",{className:`cvd-job${t.site?" has-site":""}`,...e,children:[E.jsxs("div",{className:"cvd-job-head",children:[E.jsx("div",{className:"cvd-job-title",children:(r=t.site)!=null&&r.url?E.jsxs("button",{type:"button",className:"cvd-job-link","aria-haspopup":"dialog",onClick:()=>i(t.site,t.company),children:[E.jsx(Vx,{job:t}),E.jsx("span",{className:"cvd-job-arrow","aria-hidden":!0,children:"↗"})]}):E.jsx(Vx,{job:t})}),E.jsx("span",{className:"cvd-job-period",children:t.period})]}),E.jsx("ul",{className:"cvd-disc",children:t.items.map(s=>E.jsx("li",{children:pp(s)},s))}),n]})},wi=[{id:"post",ko:"포스트프로덕션",en:"Post-production",years:"2012 – 2019",span:7.3},{id:"agency",ko:"웹 에이전시",en:"Web agency",years:"2020 – 2023",span:3.6},{id:"finance",ko:"금융 · IR",en:"Finance · IR",years:"2023 – 현재",span:3.2}],Gx={"리브라텀 파트너스":"finance",오픈익스체인지:"finance","콘센트릭스 카탈리스트":"agency","키스톤 플레이":"post",더포스트포엠:"post","빅슨커뮤니케이션 (VIXEN VFX Studio)":"post"},bO=[{value:13,unit:"년",label:"영상·시각디자인 경력"},{value:116,unit:"편 이상",label:"TVCF 크레딧"},{value:69,unit:"개국",label:"LG.com 리뉴얼 모션 리드"},{value:40,unit:"%",label:"외주 제작비 절감"}],Wx=[{name:"남양",src:HF},{name:"삼성",src:GF},{name:"아모레퍼시픽",src:WF},{name:"LG",src:jF},{name:"하나금융그룹",src:XF},{name:"네이버",src:$F},{name:"포스코",src:YF},{name:"SK텔레콤",src:KF},{name:"넥센",src:qF},{name:"코바코",src:ZF},{name:"대한항공",src:QF},{name:"피자헛",src:JF},{name:"엔씨소프트",src:eO},{name:"크래프톤",src:tO}],TO=t=>{const e=t.match(/^\*\*(.+?)\*\*\s*—\s*(.+)$/);return e?{title:e[1],body:e[2]}:{title:t.replace(/\*\*/g,""),body:""}},du=[.16,1,.3,1],AO=2e3,CO=({value:t,unit:e,still:n=!1})=>{const i=P.useRef(null),r=Eh(i,{once:!0,margin:"-10% 0px"}),s=Co()||n,[o,a]=P.useState(s?t:0);return P.useEffect(()=>{if(s){a(t);return}if(!r)return;const l=_a(0,t,{duration:1.6,ease:du,onUpdate:c=>a(Math.round(c))});return()=>l.stop()},[r,s,t]),E.jsxs("span",{ref:i,className:"cvf-stat-num",children:[o,E.jsx("small",{children:e})]})},Qo=({no:t,en:e,ko:n})=>E.jsxs("div",{className:"cvf-head",children:[E.jsx("span",{className:"cvf-no",children:t}),E.jsx("span",{className:"cvf-en",children:e}),E.jsx("h2",{children:n})]}),sc="https://d8j0ntlcm91z4.cloudfront.net/user_2zzapuhkfJ3C3ZUvVcqVxYBnQuY/",RO=[{image:`${sc}hf_20261128_020626_9e701e8b-ec9f-46ca-8e37-2a3545f8754a.png`},{image:`${sc}hf_20261128_020628_f3263a63-92a8-4df6-885e-3861cad44f82.png`},{projectIds:["15","46","6"]},{image:`${sc}hf_20261128_020626_052a10f0-0b64-4f72-b64e-58b9d7ec9472.png`},{image:`${sc}hf_20261128_020627_5505d602-f843-48c7-b57c-6e4c4b471b08.png`}],PO=t=>{const e=RO[t];return e?"image"in e?[{poster:e.image}]:e.projectIds.flatMap(n=>{const i=Sa.find(r=>r.id===n);return i?[{video:i.video,poster:i.thumbnail??i.image,title:i.title}]:[]}):[]},DO=3600,LO=({index:t,title:e,body:n,reduced:i,still:r=!1,pinned:s=!1,onTap:o})=>{const a=r?[]:PO(t),l=P.useRef([]),[c,u]=P.useState(0),[d,f]=P.useState(!1),p=d||s;return P.useEffect(()=>{if(l.current.forEach((y,m)=>{y&&(p&&!i&&m===c?y.play().catch(()=>{}):y.pause())}),!p||i||a.length<2)return;const g=window.setTimeout(()=>u(y=>(y+1)%a.length),DO);return()=>window.clearTimeout(g)},[p,c,i,a.length]),E.jsxs(Ve.article,{className:`cvf-card${p?" is-lit":""}`,onPointerEnter:g=>{g.pointerType!=="touch"&&f(!0)},onPointerLeave:g=>{g.pointerType!=="touch"&&f(!1)},onClick:()=>{window.matchMedia("(hover: hover)").matches||o==null||o()},...i||r?{}:{initial:{opacity:0,y:28},whileInView:{opacity:1,y:0},viewport:{once:!0,margin:"-6% 0px"},transition:{duration:.7,delay:t*.07,ease:du}},children:[a.length>0&&E.jsx("div",{className:"cvf-card-media","aria-hidden":!0,children:a.map((g,y)=>E.jsx("div",{className:`cvf-clip${y===c?" is-on":""}`,children:g.video?E.jsx("video",{ref:m=>{l.current[y]=m},src:g.video,poster:g.poster,muted:!0,loop:!0,playsInline:!0,preload:"none"}):g.poster&&E.jsx("img",{src:g.poster,alt:"",loading:"lazy",decoding:"async"})},g.poster??y))}),E.jsx("span",{className:"cvf-card-no",children:String(t+1).padStart(2,"0")}),E.jsx("h3",{children:e}),E.jsx("p",{children:n})]})},UO=["finance","agency","post"],jx=({print:t=!1})=>{const e=Co(),[n,i]=P.useState(null),[r,s]=P.useState("finance"),o=kx.filter(M=>Gx[M.company]===r),a=P.useRef(null),l=P.useRef(null),c=P.useRef(null),u=Eh(l,{margin:"-15% 0px -45% 0px"}),d=Eh(c,{amount:.3}),[f,p]=P.useState(!1),[g,y]=P.useState(!1),m=!t&&!e&&!f&&!g&&u&&!d;P.useEffect(()=>{if(!m)return;const M=window.setTimeout(()=>{const b=wi.findIndex(R=>R.id===r);s(wi[(b+1)%wi.length].id)},AO);return()=>window.clearTimeout(M)},[m,r]);const[h,...x]=lO.split(`

`),v=e||t?{}:{initial:{opacity:0,y:24},whileInView:{opacity:1,y:0},viewport:{once:!0,margin:"-8% 0px"},transition:{duration:.8,ease:du}},_=E.jsxs(Ve.section,{className:"cvf-sec",...v,children:[E.jsx(Qo,{no:t?"05":"02",en:"Clients",ko:"주요 클라이언트"}),t?E.jsx("div",{className:"cvf-logo-grid",role:"list","aria-label":"주요 클라이언트",children:Wx.map(M=>E.jsx("img",{role:"listitem",src:M.src,alt:M.name},M.name))}):E.jsx("div",{className:"cvf-marquee",role:"list","aria-label":"주요 클라이언트",children:E.jsx("div",{className:"cvf-marquee-track",children:[0,1].map(M=>Wx.map(b=>E.jsx("span",{className:"cvf-logo",role:M===0?"listitem":void 0,"aria-hidden":M===1?!0:void 0,children:E.jsx("img",{src:b.src,alt:M===0?b.name:"",draggable:!1})},`${M}-${b.name}`)))})})]}),D=M=>{var S;if(M.key!=="ArrowLeft"&&M.key!=="ArrowRight")return;M.preventDefault();const b=wi.findIndex(w=>w.id===r),R=wi[(b+(M.key==="ArrowRight"?1:-1)+wi.length)%wi.length];s(R.id),(S=M.currentTarget.querySelector(`[data-era="${R.id}"]`))==null||S.focus()};return E.jsxs("article",{className:"cvx-slide cvx-slide--doc cvx-scroll cvf-slide",children:[E.jsxs("header",{className:"cvf-hero",children:[!t&&E.jsx(Rw,{className:"cvf-field"}),E.jsxs("div",{className:"cvf-wrap",children:[E.jsxs("div",{className:"cvf-hero-top",children:[E.jsx("img",{className:"cvf-photo",src:RL,alt:"이성훈 프로필 사진"}),E.jsxs("div",{className:"cvf-id",children:[E.jsxs("p",{className:"cvf-kicker",children:[E.jsx("i",{className:"cvf-dot","aria-hidden":!0}),"Curriculum Vitae"]}),E.jsx("h1",{children:"이성훈"}),E.jsx("p",{className:"cvf-role",children:"영상·시각디자인 리드"})]}),!t&&E.jsx("button",{type:"button",className:"cvd-pdf cvf-pdf",onClick:()=>{cL(),window.print()},children:"이력서 PDF 저장"})]}),E.jsx("dl",{className:"cvf-stats",children:bO.map(M=>E.jsxs("div",{className:"cvf-stat",children:[E.jsx("dt",{children:M.label}),E.jsx("dd",{children:E.jsx(CO,{value:M.value,unit:M.unit,still:t})})]},M.label))})]})]}),E.jsxs("div",{className:"cvf-wrap",children:[E.jsxs(Ve.section,{className:"cvf-sec",...v,children:[E.jsx(Qo,{no:"01",en:"Profile",ko:"간단 소개"}),E.jsx("p",{className:"cvf-lead",children:pp(h)}),x.map(M=>E.jsx("p",{className:"cvf-text",children:pp(M)},M))]}),!t&&_,E.jsxs("section",{className:"cvf-sec",children:[E.jsx(Qo,{no:t?"02":"03",en:"Strengths",ko:"강점"}),E.jsx("div",{className:"cvf-cards",children:cO.map((M,b)=>{const{title:R,body:S}=TO(M);return E.jsx(LO,{index:b,title:R,body:S,reduced:e,still:t,pinned:n===b,onTap:()=>i(w=>w===b?null:b)},R)})})]}),E.jsxs(Ve.section,{ref:a,className:"cvf-sec",...v,children:[E.jsx(Qo,{no:t?"03":"04",en:"Career",ko:"경력"}),t?UO.map(M=>{const b=wi.find(R=>R.id===M);return E.jsxs("div",{className:"cvf-print-block",children:[E.jsxs("div",{className:"cvf-print-era",children:[E.jsx("span",{className:"cvf-era-ko",children:b.ko}),E.jsx("span",{className:"cvf-era-en",children:b.en}),E.jsx("span",{className:"cvf-era-years",children:b.years})]}),E.jsx("div",{className:"cvd cvf-jobs",children:kx.filter(R=>Gx[R.company]===M).map(R=>E.jsx(Hx,{job:R},R.company))})]},M)}):E.jsxs(E.Fragment,{children:[E.jsx("div",{ref:l,className:"cvf-rail",role:"tablist","aria-label":"경력 구간",onKeyDown:D,onPointerEnter:()=>p(!0),onPointerLeave:()=>p(!1),onFocus:()=>p(!0),onBlur:M=>{M.currentTarget.contains(M.relatedTarget)||p(!1)},children:wi.map(M=>{const b=M.id===r;return E.jsxs("button",{type:"button",role:"tab","data-era":M.id,"aria-selected":b,tabIndex:b?0:-1,className:`cvf-era${b?" is-on":""}`,style:{flexGrow:M.span},onClick:()=>{s(M.id),y(!0)},children:[E.jsxs("span",{className:"cvf-era-bar",children:[b&&E.jsx(Ve.i,{layoutId:"cvf-era-fill",className:"cvf-era-fill",transition:e?{duration:0}:{type:"spring",bounce:0,duration:.5}}),b&&m&&E.jsx("i",{className:"cvf-era-timer","aria-hidden":!0},`timer-${r}`)]}),E.jsx("span",{className:"cvf-era-en",children:M.en}),E.jsx("span",{className:"cvf-era-ko",children:M.ko}),E.jsx("span",{className:"cvf-era-years",children:M.years})]},M.id)})}),E.jsx(ei,{mode:"wait",initial:!1,children:E.jsx(Ve.div,{role:"tabpanel",className:"cvd cvf-jobs",initial:e?!1:{opacity:0,y:14},animate:{opacity:1,y:0,transition:{duration:.45,ease:du}},exit:e?void 0:{opacity:0,y:-8,transition:{duration:.2}},children:o.map(M=>E.jsx(Hx,{job:M},M.company))},r)})]})]}),E.jsxs(Ve.section,{ref:c,className:"cvf-sec",...v,children:[E.jsx(Qo,{no:t?"04":"05",en:"Education · Skills",ko:"학력 · 자격 · 기술"}),E.jsxs("div",{className:"cvf-meta",children:[E.jsxs("div",{className:"cvf-box",children:[E.jsx("h3",{children:"학력"}),E.jsx("ul",{children:aO.map(M=>E.jsxs("li",{children:[E.jsx("b",{children:M.school}),E.jsx("span",{children:M.program}),E.jsxs("em",{children:[M.date,M.gpa?` · 평점 ${M.gpa} / 4.5`:""]})]},M.school))})]}),E.jsxs("div",{className:"cvf-box",children:[E.jsx("h3",{children:"자격증"}),E.jsx("ul",{children:uO.map(M=>E.jsxs("li",{className:"cvf-row",children:[E.jsx("b",{children:M.name}),E.jsx("em",{children:M.year})]},M.name))})]}),E.jsxs("div",{className:"cvf-box cvf-box--skills",children:[E.jsx("h3",{children:"기술"}),E.jsx("ul",{children:dO.map(M=>E.jsxs("li",{children:[E.jsx("b",{children:M.label}),E.jsx("span",{children:M.value})]},M.label))})]})]})]}),t&&_]})]})},kO=()=>{var w;const t=Lw,e=Uw,n=P.useRef(null),i=Co()??!1,[r,s]=P.useState(null),[o,a]=P.useState(!1),l=P.useRef(!1);l.current=o;const c=P.useCallback(A=>{s(A),a(!0)},[]),u=P.useCallback(()=>a(!1),[]),[d,f]=P.useState(0),[p,g]=P.useState(null),y=P.useRef(0),m=P.useRef(null),h=P.useRef({dir:1,flick:!1,peekTravel:0,via:"nav"}),x=P.useRef(new Map),v=P.useRef(new Map),_=P.useCallback(A=>{let I=v.current.get(A);return I||(I={y:Vi(0),opacity:Vi(1)},v.current.set(A,I)),I},[]),D=Lt[d].id,M=P.useCallback(A=>{var k;const I=y.current;if(A<0||A>=Lt.length||A===I||((k=m.current)==null?void 0:k.mode)==="drag")return;const N=A>I?1:-1,z=Lt[I].id,G=Lt[A].id;x.current.set(z,{opacity:0,transition:i?Si:fO}),h.current={...h.current,dir:N,flick:!1,via:"nav"};const O=_(G);x.current.has(G)?(x.current.delete(G),O.y.stop(),O.opacity.stop()):(O.y.set(i?0:N*Ix),O.opacity.set(0)),y.current=A,f(A),g(null)},[_,i]),b=P.useCallback(A=>{const I=Lt.findIndex(N=>N.id===A);I>=0&&M(I)},[M]);P.useLayoutEffect(()=>{const A=n.current;if(!A)return;const I=()=>{A.querySelectorAll(".cvx-scroll").forEach(z=>{z.dataset.overflow=z.scrollHeight-z.clientHeight>4?"true":"false"})};I();const N=new ResizeObserver(I);return N.observe(A),()=>N.disconnect()},[d,p]),P.useEffect(()=>{const A=n.current;if(!A)return;const I=()=>Lt[y.current].id,N=se=>A.querySelector(`[data-cv-section="${se}"] .cvx-scroll`);let z=0,G=0,O=0,k=!1,U=!1;const j=se=>{var Oe;if(Lt.length<=1)return;const pe=se.timeStamp,ke=se.deltaMode===1?se.deltaY*16:se.deltaMode===2?se.deltaY*A.clientHeight:se.deltaY,F=Math.sign(ke);if((pe-G>xO||F!==0&&O!==0&&F!==O)&&(z=0,k=!1,U=!1),G=pe,F!==0&&(O=F),((Oe=m.current)==null?void 0:Oe.mode)==="drag"||k){se.preventDefault();return}const Le=N(I());if(Le&&F!==0&&zx(Le,F)){U=!0,z=0;return}se.preventDefault(),!(k||U||F===0)&&(z+=ke,Math.abs(z)>=vO&&(k=!0,z=0,M(y.current+(F>0?1:-1))))},Y=se=>{if(!l.current){if(Lt.length<=1){const pe=window.innerHeight*.86;se.key==="ArrowDown"?(se.preventDefault(),window.scrollBy({top:80})):se.key==="ArrowUp"?(se.preventDefault(),window.scrollBy({top:-80})):se.key==="PageDown"?(se.preventDefault(),window.scrollBy({top:pe})):se.key==="PageUp"&&(se.preventDefault(),window.scrollBy({top:-pe}));return}se.key==="ArrowDown"||se.key==="PageDown"?(se.preventDefault(),M(y.current+1)):(se.key==="ArrowUp"||se.key==="PageUp")&&(se.preventDefault(),M(y.current-1))}};let $=null;const ae=(se,pe)=>{for(let ke=0;ke<se.changedTouches.length;ke+=1){const F=se.changedTouches[ke];if(F.identifier===pe)return F}return null},Ce=(se,pe)=>{const ke=y.current+pe;if(se.dir=pe,ke<0||ke>=Lt.length){se.peekIndex=null,g(null);return}const F=Lt[ke].id,Ne=_(F),Le=ic(se.commit);Ne.y.stop(),Ne.opacity.stop(),x.current.has(F)?x.current.delete(F):(Ne.y.set(pe*Le),Ne.opacity.set(0)),se.base.peek={y:Ne.y.get()-pe*Le,o:Ne.opacity.get()},se.peekIndex=ke,h.current={...h.current,dir:pe,peekTravel:Le},g({index:ke,dir:pe})},Q=(se,pe)=>{const ke=A.clientHeight,F=_(I());let Ne=pe;if(se.peekIndex==null){F.y.set(Ox(Ne,ke));return}const Le=Ne<0?1:-1;if(Ne!==0&&Le!==se.dir){const X=y.current+Le;if(X<0||X>=Lt.length||se.scroller!=null&&zx(se.scroller,Le))Ne=0;else{const ue=Lt[se.peekIndex].id;x.current.set(ue,{y:se.dir*ic(se.commit),opacity:0,transition:nr}),Ce(se,Le)}}const{dir:Oe,commit:Me,base:qe}=se,Ee=_(Lt[se.peekIndex].id),L=ic(Me),T=ff(Math.abs(Ne)/Me),W=1-T,te=Math.max(Math.abs(Ne)-Me,0);F.y.set(Ne+qe.active.y*W),F.opacity.set(ff(1-.85*T+qe.active.o*W));const ie=Oe*L*(1-T)-Oe*Ox(te,ke,.4);Ee.y.set(ie+qe.peek.y*W),Ee.opacity.set(ff(T+qe.peek.o*W))},re=(se,pe,ke)=>{const F=_(I()),{dir:Ne,commit:Le}=se,Oe=Math.abs(ke)>=gO;if(se.peekIndex==null){_a(F.y,0,i?Si:nr);return}let Me;if(Oe)Me=Ne===1?ke<0:ke>0;else{const L=pe+_O(ke);Me=Math.abs(L)>=Le*.5&&Math.sign(L)===-Ne}const qe=I(),Ee=Lt[se.peekIndex].id;if(Me){const L=F.y.get(),T=Ne===1?Math.min(L-Fx,-Le):Math.max(L+Fx,Le);x.current.set(qe,i?{opacity:0,transition:Si}:{y:T,opacity:0,transition:nr}),x.current.delete(Ee),h.current={...h.current,dir:Ne,flick:Oe,via:"drag"},y.current=se.peekIndex,f(se.peekIndex),g(null)}else x.current.set(Ee,{y:Ne*ic(Le),opacity:0,transition:i?Si:nr}),g(null),_a(F.y,0,i?Si:Oe?Nx:nr),_a(F.opacity,1,i?Si:nr)},fe=se=>{if($)return;const pe=se.changedTouches[0];pe&&($={id:pe.identifier,startX:pe.clientX,startY:pe.clientY,grabY:pe.clientY,mode:"undecided",dir:1,history:[],commit:SO(A.clientHeight),peekIndex:null,scroller:null,base:{active:{y:0,o:0},peek:{y:0,o:0}}})},le=se=>{if(!$||$.mode==="native"||$.mode==="hswipe")return;const pe=ae(se,$.id);if(!pe)return;if($.mode==="undecided"){const F=pe.clientX-$.startX,Ne=pe.clientY-$.startY;if(Math.hypot(F,Ne)<pO)return;if(Math.abs(F)>Math.abs(Ne)){$.mode="hswipe";return}{$.mode="native";return}}const ke=performance.now();for($.history.push({y:pe.clientY,t:ke});$.history.length>2&&ke-$.history[0].t>120;)$.history.shift();Q($,pe.clientY-$.grabY)},Re=(se,pe)=>{if(!$)return;const ke=ae(se,$.id);if(!ke)return;const F=$;if($=null,m.current=null,F.mode==="hswipe"){if(pe)return;const Oe=ke.clientX-F.startX;if(Math.abs(Oe)<mO(A.clientWidth))return;M(y.current+(Oe<0?1:-1));return}if(F.mode!=="drag")return;delete A.dataset.dragging,F.scroller&&(F.scroller.style.overflowY="");const Ne=ke.clientY-F.grabY,Le=pe?0:wO(F.history,performance.now());re(F,Ne,Le)},Ue=se=>Re(se,!1),Fe=se=>Re(se,!0);return A.addEventListener("wheel",j,{passive:!1}),A.addEventListener("touchstart",fe,{passive:!0}),A.addEventListener("touchmove",le,{passive:!0}),A.addEventListener("touchend",Ue,{passive:!0}),A.addEventListener("touchcancel",Fe,{passive:!0}),window.addEventListener("keydown",Y),()=>{A.removeEventListener("wheel",j),A.removeEventListener("touchstart",fe),A.removeEventListener("touchmove",le),A.removeEventListener("touchend",Ue),A.removeEventListener("touchcancel",Fe),window.removeEventListener("keydown",Y)}},[_,M,i]);const R=A=>({enter:()=>({y:i?0:h.current.dir*Ix,opacity:0}),peek:()=>({y:h.current.dir*h.current.peekTravel,opacity:0}),center:()=>({y:0,opacity:1,transition:i?Si:h.current.via==="nav"?hO:h.current.flick?Nx:nr}),exit:()=>x.current.get(A)??{opacity:0,transition:i?Si:nr}}),S=[{id:D,role:"active"}];return p&&S.push({id:Lt[p.index].id,role:"peek"}),E.jsx(Pw.Provider,{value:c,children:E.jsxs(Ve.div,{initial:typeof window<"u"&&window.innerWidth<as?i?{opacity:0}:{opacity:0,y:20}:!1,animate:{opacity:1,y:0},transition:i?Si:{type:"spring",bounce:0,duration:.6},className:"contact-page min-h-screen pt-[var(--layout-header-h)]",children:[E.jsx("style",{children:`
        /* ============================================================
           점·선·면 — 이 소개서의 구조 언어
           점: 낱낱의 사실(항목, 자격, 시작점)      · 현재형은 --now
           선: 관계와 기간(경력 타임라인, 구획선)
           면: 본문이 비워 둔 여백 그 자체
           12칼럼 그리드 위에서 본문은 8칼럼까지만 차지해 여백을 남긴다.
           ============================================================ */
        .contact-print-only { display: none; }

        .contact-page {
          --paper: #ffffff;
          --ink: #101215;
          --ink-2: #5b626a;
          --ink-3: #949aa1;
          --rule: #e2e6ea;
          --now: #e4372b;

          /* Libratum Charts / 2-07. Coordinate Components (Figma)
             Line/2 보조 그리드라인 · Line/3 축선과 눈금 · Text/3 축 레이블.
             점선 리듬(4/4)과 눈금 대 레이블 비율(1:3)은 원본 그대로,
             크기만 이 문서의 발표용 스케일에 맞춰 파생한다. */
          --chart-line-2: #e5e6eb;
          --chart-line-3: #c9cdd4;
          --chart-text-3: #86909c;

          --s1: 0.5rem;
          --s2: 1rem;
          --s3: 1.5rem;
          --s4: 2rem;
          --s5: 2.5rem;
          --s6: 3rem;

          --layout-info-w: 21rem;
          --layout-meta: 1rem;
          --cv-mobile-nav-h: 3.25rem;

          background: var(--paper);
          color: var(--ink);
          /* 크기에 따라 글자꼴이 달라지는 서체면 그 광학 보정을 쓴다 */
          font-optical-sizing: auto;
        }

        /* 가로 태블릿·노트북: 연락처 패널도 사이트 3단 폭에 맞춰 줄인다 */
        @media (min-width: 1024px) and (max-width: 1279px) {
          .contact-page { --layout-info-w: 18rem; }
        }

        @media (min-width: 1280px) and (max-width: 1439px) {
          .contact-page { --layout-info-w: 19rem; }
        }

        @media (min-width: 1920px) {
          .contact-page { --layout-info-w: 23rem; --layout-meta: 1.0625rem; }
        }

        @media (min-width: 2560px) {
          .contact-page { --layout-info-w: 27rem; --layout-meta: 1.1875rem; }
        }

        /* ── 스테이지 ────────────────────────────────────────────── */
        .cv-stage-screen {
          block-size: calc(100vh - var(--layout-header-h));
        }

        @supports (block-size: 100dvh) {
          .cv-stage-screen { block-size: calc(100dvh - var(--layout-header-h)); }
        }

        /* 세로 팬은 브라우저에 맡기되(안쪽 스크롤), 끝에 닿으면 터치 이벤트로 슬라이드를 끈다.
           스테이지 밖으로 스크롤이 번지지 않게 막는다(당겨서 새로고침 포함). */
        .cv-stage-viewport {
          overflow: hidden;
          touch-action: pan-y;
          overscroll-behavior: none;
        }

        .cv-stage-viewport[data-dragging='true'] {
          user-select: none;
          -webkit-user-select: none;
        }

        .cv-stage-frame {
          position: relative;
          block-size: 100%;
          min-block-size: 0;
        }

        /* 슬라이드는 한 자리에 겹쳐 놓고 transform·opacity만 움직인다(컴포지터 전용 속성) */
        .cv-stage-layer {
          position: absolute;
          inset: 0;
          min-block-size: 0;
          will-change: transform, opacity;
        }

        /* 스테이지는 좌우 패널 사이에 끼어 있어 뷰포트가 아니라
           자신의 너비를 기준으로 반응해야 한다 → 컨테이너 쿼리 */
        .cv-stage-canvas {
          container-type: inline-size;
          container-name: cvstage;
          padding-block: clamp(1.75rem, 4cqi, 3.25rem) clamp(1.25rem, 2.5cqi, 2rem);
          padding-inline: clamp(1.25rem, 3.4cqi, 3rem);
        }

        /* ── 슬라이드 골격 ───────────────────────────────────────── */
        .cvx-slide {
          /* 발표용 모듈러 스케일 (배수 1.25).
             기준값 --t-base 하나만 조정하면 모든 단계가 같은 비율로 따라간다.
             스테이지 폭에 반응하므로 교실 스크린(QHD)에서는 자동으로 더 커진다. */
          --t-base: clamp(1rem, 1.6cqi, 1.35rem);

          --t-meta: calc(var(--t-base) * 0.8);      /* 1.25^-1 */
          --t-body: var(--t-base);                  /* 1.25^0  */
          --t-lead: calc(var(--t-base) * 1.25);     /* 1.25^1  */
          --t-title: calc(var(--t-base) * 1.953);   /* 1.25^3  */
          --t-display: calc(var(--t-base) * 3.815); /* 1.25^6  */

          --gutter: clamp(0.5rem, 1.4cqi, 1.25rem);

          display: grid;
          grid-template-columns: repeat(12, minmax(0, 1fr));
          grid-template-rows: auto minmax(0, 1fr);
          column-gap: var(--gutter);
          block-size: 100%;
          min-block-size: 0;
        }

        .cvx-slide--intro { grid-template-rows: minmax(0, 1fr); }

        /* 이력서는 슬라이드가 아니라 긴 문서다.
           캔버스·레이어의 absolute 고정을 풀어야 스테이지 scrollHeight가 본문만큼 늘어난다. */
        .cv-stage-viewport:has(.cvx-slide--doc) {
          overflow: visible;
          block-size: auto;
          min-block-size: calc(100dvh - var(--layout-header-h));
        }

        .cv-stage-viewport:has(.cvx-slide--doc) .cv-stage-canvas {
          position: relative;
          inset: auto;
          padding: 0;
          block-size: auto;
        }

        .cv-stage-viewport:has(.cvx-slide--doc) .cv-stage-frame,
        .cv-stage-viewport:has(.cvx-slide--doc) .cv-stage-layer {
          position: relative;
          inset: auto;
          block-size: auto;
          min-block-size: 0;
          will-change: auto;
        }

        .cv-stage-viewport:has(.cvx-slide--doc) .contact-cv {
          block-size: auto;
          min-block-size: 0;
        }

        .cvx-slide--doc {
          display: block;
          block-size: auto;
          min-block-size: 0;
          overflow: visible;
          padding: 2.5rem 1.25rem 4rem;
        }

        .cvd {
          /* 본문 1을 기준으로 이름 φ², 절 φ, 직함 √φ, 기간 1/φ */
          --cv-phi: 1.618;
          --cv-body: var(--layout-body);
          --cv-meta: max(0.8125rem, calc(var(--cv-body) / var(--cv-phi)));
          --cv-lead: calc(var(--cv-body) * 1.272);
          --cv-h2: calc(var(--cv-body) * var(--cv-phi));
          --cv-h1: calc(var(--cv-body) * var(--cv-phi) * var(--cv-phi));
          max-inline-size: 38em;
          margin-inline: auto;
          color: #374151;
          font-size: var(--cv-body);
          font-weight: 400;
          line-height: 1.75;
          word-break: keep-all;
          line-break: strict;
          overflow-wrap: break-word;
          text-wrap: pretty;
        }

        .cvd strong {
          font-weight: 700;
          color: #111827;
        }

        .cvd-tools { display: flex; justify-content: flex-end; margin-block-end: 1.25rem; }

        .cvd-pdf {
          border: 1px solid #d1d5db;
          border-radius: 999px;
          padding: 0.5rem 1rem;
          background: transparent;
          color: #1f2937;
          font: inherit;
          font-size: 0.875rem;
          cursor: pointer;
        }

        .cvd-pdf:hover { opacity: 0.7; }

        .cvd-photo {
          display: flex;
          justify-content: center;
          margin-block-end: 2.5rem;
        }

        .cvd-photo img {
          inline-size: 60%;
          max-inline-size: 12rem;
          aspect-ratio: 3 / 4;
          object-fit: cover;
          background: #000;
        }

        .cvd-id {
          margin-block-end: 2rem;
        }

        /* 머리: 사진 왼쪽, 이름·직함 오른쪽 아래 정렬. 굵은 줄 없음 */
        .cvd {
          display: grid;
          grid-template-columns: 6.5rem minmax(0, 1fr);
          column-gap: 1.5rem;
        }
        .cvd > * { grid-column: 1 / -1; min-inline-size: 0; }
        .cvd > .cvd-photo {
          grid-column: 1;
          display: block;
          margin-block-end: 3rem;
        }
        .cvd > .cvd-photo img {
          display: block;
          inline-size: 100%;
          max-inline-size: none;
          block-size: auto;
        }
        .cvd > .cvd-id {
          grid-column: 2;
          align-self: end;
          margin-block-end: 3rem;
        }

        .cvd-clients {
          display: block;
          inline-size: 100%;
          block-size: auto;
          opacity: 0.85;
        }

        .cvd-id h1 {
          margin: 0 0 0.2rem;
          font-size: var(--cv-h1);
          font-weight: 700;
          line-height: 1.15;
          letter-spacing: -0.03em;
          color: #111827;
        }

        .cvd-id p {
          margin: 0;
          font-size: var(--cv-lead);
          font-weight: 500;
          line-height: 1.4;
          color: #4b5563;
        }

        .cvd-block { margin-block-end: 3.25rem; }
        .cvd-block:last-child { margin-block-end: 0; }

        .cvd-block h2 {
          margin: 0 0 1.1rem;
          padding-block-end: 0.45rem;
          border-block-end: 1px solid #e5e7eb;
          font-size: var(--cv-h2);
          font-weight: 700;
          line-height: 1.3;
          letter-spacing: -0.02em;
          color: #111827;
        }

        .cvd-block > p { margin: 0; color: #374151; line-height: 1.75; }

        .cvd-id h1,
        .cvd-block h2,
        .cvd-job-title { text-wrap: balance; }

        .cvd-block > p + p { margin-top: 0.45rem; }

        .cvd-disc {
          margin: 0;
          padding: 0;
          list-style: none;
          line-height: 1.55;
        }
        .cvd-disc > li {
          position: relative;
          padding-inline-start: 0.95rem;
        }
        .cvd-disc > li::before {
          content: "";
          position: absolute;
          inset-inline-start: 0.1rem;
          inset-block-start: 0.68em;
          inline-size: 0.28rem; block-size: 0.28rem;
          border-radius: 50%;
          background: #9ca3af;
        }
        .cvd-disc li + li { margin-top: 0.45rem; }

        .cvd-job { margin-block-end: 2.35rem; }
        .cvd-job:last-child { margin-block-end: 0; }

        .cvd-job-head { margin-block-end: 0.85rem; line-height: 1.35; }
        .cvd-job-title {
          font-size: var(--cv-lead);
          font-weight: 500;
          color: #4b5563;
        }
        .cvd-job-company { font-weight: 700; color: #111827; }
        .cvd-job-role { font-weight: 500; }

        .cvd-job.has-site { cursor: pointer; }

        .cvd-job-link {
          display: inline;
          max-inline-size: 100%;
          padding: 0;
          border: 0;
          background: transparent;
          color: inherit;
          font: inherit;
          font-weight: inherit;
          line-height: inherit;
          text-align: inherit;
          white-space: normal;
          cursor: pointer;
        }

        .cvd-job-link:hover { opacity: 0.7; }

        .cvd-job-arrow {
          display: inline-block;
          margin-inline-start: 0.3rem;
          font-size: 0.85em;
          color: #6b7280;
        }

        .cvd-job.has-site:hover .cvd-job-arrow { color: var(--now); translate: 0.1em -0.25em; }
        .cvd-job-period {
          display: block;
          margin-top: 0.125rem;
          font-size: var(--cv-meta);
          font-weight: 500;
          font-variant-numeric: tabular-nums;
          color: #4b5563;
        }

        .cvd-edu { margin: 0; padding: 0; list-style: none; }
        .cvd-edu li + li { margin-top: 1.75rem; }
        .cvd-edu-head {
          font-size: var(--cv-lead);
          font-weight: 500;
          color: #4b5563;
        }
        .cvd-edu-school { font-weight: 700; color: #111827; }
        .cvd-edu-program { font-weight: 500; color: #4b5563; }
        .cvd-edu-date {
          display: block;
          margin-top: 0.125rem;
          font-size: var(--cv-meta);
          font-weight: 500;
          font-variant-numeric: tabular-nums;
          color: #4b5563;
        }
        .cvd-edu-gpa {
          margin: 0.15rem 0 0;
          font-size: var(--cv-meta);
          font-weight: 400;
          color: #6b7280;
        }
        .cvd-edu-gpa strong {
          font-weight: 600;
          color: #374151;
        }

        .cvd-cert-name { font-weight: 600; color: #111827; }
        .cvd-cert-year {
          margin-inline-start: 0.4rem;
          font-size: var(--cv-meta);
          font-weight: 500;
          font-variant-numeric: tabular-nums;
          color: #6b7280;
        }

        .cvd-spec {
          display: grid;
          grid-template-columns: 10.5rem minmax(0, 1fr);
          column-gap: 1.25rem;
          row-gap: 0.15rem;
          align-items: baseline;
        }
        .cvd-spec-row { display: contents; }
        .cvd-spec > strong:not(:first-of-type) { margin-top: 1.35rem; }
        .cvd-spec strong {
          font-weight: 700;
          color: #111827;
        }
        .cvd-spec-row > span { font-weight: 400; color: #374151; }
        .cvd-spec .cvd-disc {
          margin: 0;
          padding-inline-start: 0;
          list-style: none;
        }
        .cvd-spec .cvd-disc > li { padding-inline-start: 0; }
        .cvd-spec .cvd-disc > li::before { content: none; }
        .cvd-spec .cvd-disc li + li { margin-top: 0.08rem; }

        @media (min-width: 1024px) {
          .cvx-slide--doc { padding-inline: 2.5rem; }
          .cvd-job-head,
          .cvd-edu-head {
            display: grid;
            grid-template-columns: minmax(0, 1fr) auto;
            align-items: baseline;
            column-gap: 1.25rem;
          }
          .cvd-job-title,
          .cvd-edu-title { min-inline-size: 0; }
          .cvd-job-period,
          .cvd-edu-date { margin-top: 0; white-space: nowrap; }
        }

        /* 이력서 한 장.
           이전 배치의 문제: 섹션이 하나인데 왼쪽 목차가 폭을 먹고,
           경력을 오른쪽 절반에 넣은 뒤 넓은 화면 규칙이 그 안에서 다시 2단으로 접어
           카드가 1/4 폭이 되며, overflow:hidden 때문에 아래가 잘렸다. */
        .cv-stage-canvas:has(.cvx-slide--sheet) {
          padding-block: clamp(1rem, 2.2cqi, 1.6rem);
          padding-inline: clamp(1.25rem, 2.4cqi, 2.25rem);
        }

        .cvx-slide--sheet {
          --t-base: clamp(0.78rem, 0.95cqi, 0.98rem);
          --t-display: calc(var(--t-base) * 2.35);
          display: flex;
          flex-direction: column;
          gap: 0.85rem;
          block-size: 100%;
          min-block-size: 0;
          overflow: auto;
        }

        .cvx-sheet-name {
          margin: 0.1rem 0 0;
          font-size: var(--t-display);
          font-weight: 700;
          line-height: 1;
          letter-spacing: -0.03em;
        }

        .cvx-sheet-role {
          margin: 0.25rem 0 0;
          font-size: var(--t-lead);
          font-weight: 400;
          color: var(--ink-2);
        }

        .cvx-sheet-head {
          display: flex;
          justify-content: space-between;
          align-items: flex-end;
          gap: 1rem 2rem;
          padding-block-end: 0.65rem;
          border-block-end: 1px solid var(--ink);
        }

        .cvx-sheet-contact {
          display: flex;
          flex-wrap: wrap;
          align-items: center;
          justify-content: flex-end;
          gap: 0.45rem;
          margin: 0;
          font-size: var(--t-meta);
        }

        .cvx-sheet-label {
          margin: 0 0 0.3rem;
          font-size: var(--t-meta);
          font-weight: 600;
          letter-spacing: 0.02em;
        }

        .cvx-sheet-profile {
          margin: 0;
          max-inline-size: 78rem;
          font-size: var(--t-body);
          font-weight: 300;
          line-height: 1.6;
          color: #2f343a;
        }

        .cvx-sheet-career { min-inline-size: 0; }

        .cvx-sheet-foot {
          display: grid;
          grid-template-columns: minmax(0, 1.15fr) minmax(0, 0.9fr) minmax(0, 1.15fr);
          gap: 1rem 1.75rem;
          padding-block-start: 0.15rem;
        }

        .cvx-sheet-interests,
        .cvx-sheet-edu {
          margin: 0;
          padding: 0;
          list-style: none;
        }

        .cvx-sheet-interests li {
          position: relative;
          padding-inline-start: 0.75rem;
          font-size: var(--t-meta);
          font-weight: 300;
          line-height: 1.4;
          color: #2f343a;
        }

        .cvx-sheet-interests li + li { margin-top: 0.18rem; }

        .cvx-sheet-interests li::before {
          content: '';
          position: absolute;
          inset-inline-start: 0;
          inset-block-start: 0.45em;
          inline-size: 0.28rem;
          block-size: 0.28rem;
          border-radius: 50%;
          background: var(--ink);
        }

        .cvx-sheet-edu li {
          font-size: var(--t-meta);
          line-height: 1.35;
        }

        .cvx-sheet-edu li + li { margin-top: 0.28rem; }

        .cvx-sheet-edu-school {
          display: block;
          font-weight: 600;
        }

        .cvx-sheet-edu-degree {
          display: block;
          font-weight: 300;
          color: var(--ink-2);
        }

        .cvx-slide--sheet .cvx-jobs {
          grid-column: 1 / -1;
          grid-template-columns: repeat(2, minmax(0, 1fr));
          column-gap: 2rem;
        }

        .cvx-slide--sheet .cvx-jobs .cvx-row {
          grid-template-columns: minmax(0, 1fr);
          column-gap: 0;
          padding-block: 0.55rem 0.7rem;
        }

        .cvx-slide--sheet .cvx-jobs .cvx-row:nth-child(-n + 2) {
          border-block-start: 0;
          padding-block-start: 0;
        }

        .cvx-slide--sheet .cvx-jobs .cvx-job-period {
          grid-area: 1 / 1;
          justify-self: end;
          padding-block-start: 0.15rem;
        }

        .cvx-slide--sheet .cvx-jobs .cvx-cell {
          grid-area: 1 / 1;
          max-inline-size: none;
          row-gap: 0.25rem;
        }

        .cvx-slide--sheet .cvx-jobs .cvx-job-head {
          padding-inline-end: 8.25rem;
        }

        .cvx-slide--sheet .cvx-facts li {
          padding-block: 0.06rem;
          line-height: 1.4;
          font-size: var(--t-meta);
        }

        .cvx-slide--sheet .cvx-job .cvx-facts li:first-child {
          padding-block-start: 0.28rem;
        }

        .cvx-slide--sheet .cvx-job-title {
          font-size: var(--t-lead);
        }

        .cvx-slide--sheet .cvx-cert-name,
        .cvx-slide--sheet .cvx-spec-value,
        .cvx-slide--sheet .cvx-rail-label {
          font-size: var(--t-meta);
        }

        .cvx-slide--sheet .cvx-sheet-certs .cvx-row,
        .cvx-slide--sheet .cvx-sheet-skills .cvx-row {
          grid-template-columns: 6.6rem minmax(0, 1fr);
          column-gap: 0.6rem;
        }

        .cvx-slide--sheet .cvx-spec-value {
          max-inline-size: none;
          line-height: 1.45;
        }

        @container cvstage (max-width: 860px) {
          .cvx-sheet-head { flex-direction: column; align-items: flex-start; }
          .cvx-sheet-contact { justify-content: flex-start; }
          .cvx-slide--sheet .cvx-jobs,
          .cvx-sheet-foot { grid-template-columns: 1fr; }
          .cvx-slide--sheet .cvx-jobs .cvx-row:nth-child(-n + 2) {
            border-block-start: 1px solid var(--rule);
            padding-block-start: 0.55rem;
          }
          .cvx-slide--sheet .cvx-jobs .cvx-row:first-child {
            border-block-start: 0;
            padding-block-start: 0;
          }
        }

        .cvx-slide--intro .cvx-body {
          align-content: space-between;
          row-gap: var(--s4);
          padding-block-end: clamp(var(--s2), 2cqi, var(--s4));
        }

        .cvx-head {
          grid-column: 1 / -1;
          display: grid;
          row-gap: 0.55rem;
          padding-block-end: var(--s2);
          border-block-end: 1px solid var(--ink);
          margin-block-end: var(--space-head);
        }

        /* 색인: 제목 옆이 아니라 위에, 작은 글자로. 논지는 01 / 04, 기록은 점 */
        .cvx-head-kicker {
          display: flex;
          align-items: center;
          gap: 0.4rem;
          margin: 0;
          min-block-size: 1em;
          font-size: var(--t-meta);
          font-weight: 500;
          letter-spacing: 0.06em;
          color: var(--ink-3);
        }

        .cvx-head-kicker .cvx-num { font-weight: 500; }
        .cvx-head-kicker .cvx-num:first-child { color: var(--ink); }
        .cvx-head-of { color: var(--chart-line-3); }

        .cvx-head-title {
          margin: 0;
          font-size: var(--t-title);
          font-weight: 700;
          letter-spacing: -0.025em;
          line-height: 1.2;
        }

        .cvx-body {
          grid-column: 1 / -1;
          display: grid;
          grid-template-columns: subgrid;
          align-content: start;
          row-gap: var(--space-block);
          min-block-size: 0;
          overflow-y: auto;
          overscroll-behavior: contain;
          scrollbar-gutter: stable;
        }

        /* 스크롤 가장자리 — 1px 구분선 대신, 본문이 넘칠 때만 그 끝을 살짝 흐린다.
           스크롤 위치에 따라 위·아래 흐림이 나타나고 사라진다(스크롤 타임라인). */
        @property --cvx-edge-top {
          syntax: '<length>';
          inherits: false;
          initial-value: 0px;
        }

        @property --cvx-edge-bottom {
          syntax: '<length>';
          inherits: false;
          initial-value: 0px;
        }

        @supports (animation-timeline: scroll()) {
          .cvx-scroll[data-overflow='true'] {
            mask-image: linear-gradient(
              to bottom,
              transparent,
              #000 var(--cvx-edge-top),
              #000 calc(100% - var(--cvx-edge-bottom)),
              transparent
            );
            animation: cvx-scroll-edge linear both;
            animation-timeline: scroll(self block);
          }

          @keyframes cvx-scroll-edge {
            0%   { --cvx-edge-top: 0px;   --cvx-edge-bottom: 2.5rem; }
            12%  { --cvx-edge-top: 2rem;  --cvx-edge-bottom: 2.5rem; }
            88%  { --cvx-edge-top: 2rem;  --cvx-edge-bottom: 2.5rem; }
            100% { --cvx-edge-top: 2rem;  --cvx-edge-bottom: 0px; }
          }
        }

        /* ── 점 ──────────────────────────────────────────────────── */
        .cvx-dot {
          flex: none;
          inline-size: 5px;
          block-size: 5px;
          border-radius: 50%;
          background: var(--ink);
          display: inline-block;
        }

        .cvx-dot--now { background: var(--now); }
        .cvx-dot--sep { background: var(--rule); }

        /* 국·영문 모두 프리텐다드. 수치는 자릿수만 고정해 표처럼 읽히게 한다. */
        .cvx-num {
          font-weight: 400;
          font-variant-numeric: tabular-nums;
          font-feature-settings: 'tnum' 1;
          letter-spacing: 0.01em;
        }

        .cvx-rail-label {
          margin: 0;
          font-size: var(--t-meta);
          font-weight: 400;
          letter-spacing: 0.06em;
          color: var(--ink-3);
          /* 레일이 좁아 두 줄로 접힐 때 어절 단위로, 두 줄 길이가 고르게 나뉜다
             ("실무에서 확인한 / 구조적 한계") */
          word-break: keep-all;
          overflow-wrap: break-word;
          text-wrap: balance;
          line-height: 1.4;
        }

        /* ── 개요 ────────────────────────────────────────────────── */
        .cvx-intro { grid-column: 1 / span 9; }

        /* 눈썹: 작은 글자는 자간을 벌리고 굵기로 또렷하게. 점은 '현재 소속' */
        .cvx-intro-kicker {
          display: flex;
          flex-wrap: wrap;
          align-items: center;
          column-gap: 0.55rem;
          row-gap: 0.2rem;
          margin: 0 0 var(--space-block);
          font-size: var(--t-meta);
          font-weight: 500;
          letter-spacing: 0.04em;
          line-height: 1.4;
          color: var(--ink-2);
          word-break: keep-all;
        }

        .cvx-intro-sep {
          color: var(--ink-3);
          font-weight: 300;
        }

        /* 표제: 커질수록 자간은 좁히고 행간은 1에 가깝게 */
        .cvx-intro-name {
          margin: 0;
          font-size: var(--t-display);
          font-weight: 700;
          line-height: 0.98;
          letter-spacing: -0.035em;
          font-optical-sizing: auto;
        }

        /* 부제: 굵기는 낮추고 크기는 본문보다 한 단계 위. 표제와 붙여 한 덩어리로 읽힌다 */
        .cvx-intro-role {
          display: flex;
          flex-wrap: wrap;
          align-items: baseline;
          column-gap: 0.5rem;
          margin: var(--s2) 0 0;
          font-size: calc(var(--t-lead) * 1.1);
          font-weight: 400;
          line-height: 1.3;
          letter-spacing: -0.01em;
          color: var(--ink-2);
        }

        .cvx-intro-role .cvx-intro-sep { font-size: 0.9em; }

        .cvx-edu {
          grid-column: 1 / span 10;
          display: grid;
          grid-template-columns: minmax(0, 1fr);
          gap: var(--space-item);
          padding-block-start: var(--space-block);
          border-block-start: 1px solid var(--ink);
        }

        .cvx-edu-list {
          margin: 0;
          padding: 0;
          list-style: none;
        }

        /* 학력 행: 레일 = 기간(입학 – 졸업), 내용 = 학교 · 학위 */
        .cvx-edu-row {
          padding-block: var(--space-row-tight);
          border-block-start: 1px solid var(--rule);
          font-size: var(--t-body);
        }

        .cvx-edu-row:first-child { border-block-start: 0; padding-block-start: 0; }
        .cvx-edu-row.is-now .cvx-rail-label { color: var(--now); }

        .cvx-edu-main {
          display: flex;
          flex-wrap: wrap;
          column-gap: var(--s2);
          row-gap: 0.1rem;
          min-inline-size: 0;
        }

        .cvx-edu-school { font-weight: 600; }
        .cvx-edu-degree { color: var(--ink-2); font-weight: 300; }

        .cvx-intro-contact {
          grid-column: 1 / span 10;
          display: flex;
          align-items: center;
          flex-wrap: wrap;
          gap: var(--s2);
          font-size: var(--t-meta);
        }

        .cvx-intro-contact a {
          color: var(--ink-2);
          text-decoration: none;
          transition: color 0.2s;
        }

        .cvx-intro-contact a:hover { color: var(--ink); }

        @media (min-width: 1024px) {
          .cvx-intro-contact { display: none; }
        }

        /* ── 본문: 레일 표 ────────────────────────────────────────────
           모든 논지 섹션(01–04)이 같은 왼쪽 열 너비를 공유한다.
           왼쪽 = 레이블(소제목·출처·번호·점), 오른쪽 = 내용.
           행 사이의 가는 선이 유일한 마커다. */
        /* ── 간격 시스템 ─────────────────────────────────────────────
           모든 표·목록·행이 아래 토큰만 쓴다. 값은 여기서만 바꾼다.
           · 열: 레일(메타) 너비 하나, 열 사이 간격 하나, 본문 최대 폭 하나
           · 행: 행 안쪽 패딩(보통/촘촘), 항목 사이, 블록 사이, 표제 아래 */
        .cvx-slide {
          --rail-w: minmax(7rem, 11rem);
          --col-gap: var(--s3);
          --measure: 76ch;

          --space-row: clamp(var(--s2), 1.6cqi, var(--s3));
          --space-row-tight: 0.6rem;
          --space-item: 0.5rem;
          --space-block: clamp(var(--s3), 3cqi, var(--s5));
          --space-head: clamp(var(--s3), 3.4cqi, var(--s6));
        }

        /* 레일 행: 어느 표든 같은 두 열 */
        .cvx-rail-row {
          display: grid;
          grid-template-columns: var(--rail-w) minmax(0, 1fr);
          column-gap: var(--col-gap);
          align-items: baseline;
        }

        /* 국문은 어절 단위로 줄을 바꾼다 — 단어가 끊기면 읽는 리듬이 깨진다 */
        .cvx-para,
        .cvx-quote,
        .cvx-facts li,
        .cvx-list-body,
        .cvx-cert-name,
        .cvx-spec-value {
          word-break: keep-all;
          overflow-wrap: break-word;
          text-wrap: pretty;
        }

        .cvx-table {
          grid-column: 1 / span 10;
          display: grid;
          margin: 0;
          padding: 0;
          list-style: none;
        }

        .cvx-row {
          display: grid;
          grid-template-columns: var(--rail-w) minmax(0, 1fr);
          column-gap: var(--col-gap);
          align-items: start;
          padding-block: var(--space-row);
          border-block-start: 1px solid var(--rule);
        }

        .cvx-row:first-child { border-block-start: 0; padding-block-start: 0; }

        /* 한 줄짜리 행(자격증·기술): 촘촘한 패딩, 기준선 정렬 */
        .cvx-row--tight {
          align-items: baseline;
          padding-block: var(--space-row-tight);
        }

        .cvx-row--tight > .cvx-rail-label { padding-block-start: 0; }

        /* 그룹: 작은 제목 + 표. 그룹 사이는 블록 간격 */
        .cvx-group {
          grid-column: 1 / span 10;
          display: grid;
          row-gap: var(--space-item);
        }

        .cvx-group > .cvx-table { grid-column: auto; }

        .cvx-group-label {
          margin: 0;
          padding-block-end: var(--space-item);
          border-block-end: 1px solid var(--ink);
          font-size: var(--t-meta);
          font-weight: 600;
          letter-spacing: 0.04em;
          color: var(--ink);
        }

        /* 레이블은 내용 첫 줄과 같은 높이에 놓는다 */
        .cvx-row > .cvx-rail-label {
          padding-block-start: calc((var(--t-body) * 1.6 - var(--t-meta) * 1.4) / 2);
          line-height: 1.4;
        }

        .cvx-row--quote > .cvx-rail-label {
          padding-block-start: calc((var(--t-lead) * 1.55 - var(--t-meta) * 1.4) / 2);
        }

        /* ── 시각자료 열: 본문 8칸 + 그림 4칸 ───────────────────────── */
        .cvx-body--figure > .cvx-table,
        .cvx-body--figure > .cvx-list { grid-column: 1 / span 8; }

        .cvx-figures {
          grid-column: 9 / -1;
          display: grid;
          align-content: start;
          row-gap: var(--s5);
          padding-inline-start: var(--col-gap);
          border-inline-start: 1px solid var(--rule);
          /* 본문이 넘쳐 스크롤돼도 그림은 그 자리에 머문다 */
          position: sticky;
          inset-block-start: 0;
        }

        .cvx-figure {
          margin: 0;
          display: grid;
          row-gap: 0.75rem;
        }

        .cvx-figure svg {
          display: block;
          inline-size: 100%;
          block-size: auto;
          font-family: inherit;
        }

        .cvx-figure-title {
          margin: 0 0 0.25rem;
          padding-block-end: 0.45rem;
          border-block-end: 1px solid var(--rule);
          font-size: var(--t-meta);
          font-weight: 400;
          letter-spacing: 0.06em;
          line-height: 1.4;
          color: var(--ink-3);
        }

        .cvx-figcaption {
          font-size: var(--t-meta);
          line-height: 1.5;
          color: var(--ink-3);
          word-break: keep-all;
          overflow-wrap: break-word;
        }

        /* 그림이 있는 섹션(01~04)은 브라우저 탭·주소창을 뺀 실제 창 높이(FHD ≈ 950px)에
           들어와야 한다. 글자 기준값·표제 여백·행간을 한 단계씩 줄인다. */
        .cvx-slide:has(> .cvx-body--figure) {
          --t-base: clamp(1rem, 1.45cqi, 1.25rem);
          --space-head: clamp(var(--s2), 2cqi, var(--s4));
          --space-row: clamp(0.75rem, 1.3cqi, 1.25rem);
        }

        .cvx-body--figure .cvx-facts li { line-height: 1.5; padding-block: 0.3rem; }
        .cvx-body--figure .cvx-quote { line-height: 1.45; }
        .cvx-body--figure .cvx-cell { row-gap: var(--s1); }

        /* 중간 폭(노트북): 그림은 옆에 두되 좁게, 레일 라벨은 내용 위로 접는다 */
        @container cvstage (45rem <= inline-size < 60rem) {
          .cvx-body--figure {
            --t-base: 0.9375rem;
            --space-row: 0.5rem;
            --space-item: 0.35rem;
          }

          /* 표제 아래 여백도 한 단계 좁게 */
          .cvx-slide:has(> .cvx-body--figure) .cvx-head { margin-block-end: var(--s2); }

          .cvx-body--figure .cvx-quote { line-height: 1.42; }

          .cvx-body--figure > .cvx-table,
          .cvx-body--figure > .cvx-list { grid-column: 1 / span 8; }

          .cvx-figures { grid-column: 9 / -1; }

          .cvx-body--figure .cvx-row {
            grid-template-columns: minmax(0, 1fr);
            row-gap: 0.3rem;
          }

          .cvx-body--figure .cvx-row > .cvx-rail-label,
          .cvx-body--figure .cvx-row--quote > .cvx-rail-label { padding-block-start: 0; }

          .cvx-body--figure .cvx-cell,
          .cvx-body--figure .cvx-quote { max-inline-size: none; }

          .cvx-body--figure .cvx-facts li { padding-block: 0.22rem; line-height: 1.42; }
          .cvx-body--figure .cvx-cell { row-gap: var(--s1); }
        }

        /* 좁은 폭: 그림을 본문 아래로 내리고 두 장을 나란히 */
        /* 인라인 그림: 넓은 화면에서는 오른쪽 열이 대신하므로 숨긴다 */
        .cvx-inline-fig { display: none; }

        @container cvstage (inline-size < 45rem) {
          .cvx-body--figure > .cvx-table,
          .cvx-body--figure > .cvx-list,
          .cvx-figures { grid-column: 1 / -1; }

          /* 좁은 화면: 그림 열을 접고, 글 바로 아래에 짝이 되는 그림을 1:1로 */
          .cvx-figures { display: none; }
          .cvx-inline-fig {
            display: block;
            margin-block-start: var(--s2);
            max-inline-size: 26rem;
          }
          .cvx-inline-fig svg {
            display: block;
            inline-size: 100%;
            block-size: auto;
            font-family: inherit;
          }
          .cvx-figures {
            position: static;
            grid-template-columns: repeat(2, minmax(0, 1fr));
            column-gap: var(--s3);
            padding-inline-start: 0;
            border-inline-start: 0;
            padding-block-start: var(--s3);
            border-block-start: 1px solid var(--rule);
          }
        }

        @container cvstage (inline-size < 44rem) {
          .cvx-figures { grid-template-columns: minmax(0, 1fr); }
        }

        .cvx-cell {
          display: grid;
          row-gap: var(--s2);
          max-inline-size: var(--measure);
        }

        .cvx-para {
          margin: 0;
          font-size: var(--t-body);
          font-weight: 300;
          line-height: 1.9;
          letter-spacing: -0.005em;
          color: #2f343a;
        }

        /* 명제: 크기와 굵기로만 세운다. 선을 덧대지 않는다 */
        .cvx-quote {
          margin: 0;
          max-inline-size: 52ch;
          /* 줄바꿈은 원문의 
을 따른다(문장·구 단위). 좁으면 그 안에서 다시 접힌다 */
          white-space: pre-line;
          font-size: var(--t-lead);
          font-weight: 500;
          line-height: 1.5;
          letter-spacing: -0.015em;
          color: var(--ink);
        }

        /* 사실: 한 줄이 항목 하나, 줄 사이는 가는 선 */
        .cvx-facts {
          margin: 0;
          padding: 0;
          list-style: none;
        }

        .cvx-facts li {
          padding-block: 0.4rem;
          border-block-start: 1px solid var(--rule);
          font-size: var(--t-body);
          font-weight: 400;
          line-height: 1.6;
          color: var(--ink);
        }

        .cvx-facts li:first-child { border-block-start: 0; padding-block-start: 0; }
        .cvx-facts strong { font-weight: 600; }

        /* 미리보기가 붙은 줄: 끝에 작은 ↗. 올리면 붉게 뜬다 */
        .cvx-fact-link {
          display: inline-block;
          margin-inline-start: 0.35em;
          font-size: 0.8em;
          color: var(--ink-3);
          text-decoration: none;
          translate: 0 -0.05em;
          transition: color 0.2s ease-out, translate 0.2s ease-out;
        }

        .cvx-facts li.has-site:hover .cvx-fact-link { color: var(--now); translate: 0.1em -0.2em; }
        .cvx-facts li:last-child { padding-block-end: 0; }

        /* ── 목록: 점(병렬) / 번호(순서) ──────────────────────────── */
        .cvx-list {
          grid-column: 1 / span 10;
          display: grid;
          margin: 0;
          padding: 0;
          list-style: none;
        }

        /* 목록 행도 같은 레일 표: 왼쪽 열 너비를 01·04 섹션과 공유한다 */
        .cvx-list-row {
          display: grid;
          grid-template-columns: var(--rail-w) minmax(0, 1fr);
          column-gap: var(--col-gap);
          padding-block: var(--space-row);
          border-block-start: 1px solid var(--rule);
        }

        .cvx-list-row:first-child { border-block-start: 0; padding-block-start: 0; }

        .cvx-list-rail {
          /* 번호·점은 제목 첫 줄과 같은 높이의 행상자에 놓아
             광학 중심을 제목과 정확히 맞춘다. */
          --rail-line: calc(var(--t-lead) * 1.4);

          position: relative;
        }

        /* 점(병렬)은 제목 첫 줄 한가운데 */
        .cvx-list-rail > .cvx-dot {
          margin-block-start: calc((var(--rail-line) - 5px) / 2);
        }

        /* 번호(순서)는 다른 표의 레일 레이블과 같은 글자 — 축선·눈금 없이 숫자만 */
        .cvx-step-num {
          display: block;
          line-height: var(--rail-line);
          font-size: var(--t-meta);
          font-variant-numeric: tabular-nums;
          font-weight: 500;
          letter-spacing: 0.06em;
          color: var(--ink-3);
        }

        .cvx-list-main { max-inline-size: var(--measure); }

        .cvx-list-title {
          margin: 0 0 var(--s2);
          font-size: var(--t-lead);
          font-weight: 600;
          line-height: 1.4;
          letter-spacing: -0.015em;
        }

        .cvx-list-body {
          margin: 0;
          font-size: var(--t-body);
          font-weight: 300;
          line-height: 1.9;
          color: #2f343a;
        }

        /* 경력 행: 레일 = 기간, 내용 = 회사·역할 + 한 일(가는 선 목록) */
        .cvx-job.is-now .cvx-job-period { color: var(--now); }

        .cvx-job-head {
          display: grid;
          row-gap: 0.15rem;
          align-content: start;
        }

        .cvx-job-title {
          margin: 0;
          font-size: var(--t-lead);
          font-weight: 600;
          line-height: 1.4;
          letter-spacing: -0.015em;
        }

        .cvx-job-role,
        .cvx-job-stints {
          margin: 0;
          font-size: var(--t-meta);
          color: var(--ink-3);
        }

        .cvx-job-role { color: var(--ink-2); }

        /* 회사명 링크: 평소엔 글자 그대로, 올리면 화살표가 살짝 뜬다 */
        .cvx-job-title-link {
          color: inherit;
          text-decoration: none;
          transition: opacity 0.2s ease-out;
        }

        .cvx-job-title-arrow {
          display: inline-block;
          margin-inline-start: 0.3em;
          font-size: 0.7em;
          font-weight: 500;
          color: var(--ink-3);
          translate: 0 -0.1em;
          transition: translate 0.2s ease-out, color 0.2s ease-out;
        }

        .cvx-job.has-site:hover .cvx-job-title-arrow { color: var(--now); translate: 0.1em -0.25em; }
        .cvx-job-title-link:hover { opacity: 0.7; }

        /* 한 일 목록은 사실 목록과 같은 규격이되, 첫 줄 위에 선을 두어 머리와 나눈다 */
        .cvx-job .cvx-facts li:first-child {
          padding-block-start: 0.5rem;
          border-block-start: 1px solid var(--rule);
        }

        /* ── 자격증 및 기술 ──────────────────────────────────────── */
        /* 자격증: 레일 = 연도, 내용 = 이름. 연도와 이름이 한 열 간격으로 붙는다 */
        .cvx-cert-name {
          font-size: var(--t-body);
          font-weight: 400;
          color: var(--ink);
        }

        /* 기술: 레일 = 분류, 내용 = 도구·설명 */
        .cvx-spec-value {
          margin: 0;
          max-inline-size: var(--measure);
          font-size: var(--t-body);
          font-weight: 300;
          line-height: 1.7;
          color: #2f343a;
        }

        /* ── 넓은 스테이지: 경력 2단 ─────────────────────────────────
           2단에서는 기간 레일이 폭을 절반 가까이 먹으므로, 기간을 회사명
           오른쪽으로 올리고 본문이 단 전체 폭을 쓴다. 한 화면에 들어오는 게 목표. */
        @container cvstage (inline-size >= 58rem) {
          .cvx-jobs {
            grid-column: 1 / -1;
            grid-template-columns: repeat(2, minmax(0, 1fr));
            column-gap: var(--s5);
          }

          /* 행 = 한 칸짜리 격자. 기간은 그 칸의 오른쪽 위에 겹쳐 놓고,
             머리(회사·역할)만 오른쪽 여백을 비워 기간과 겹치지 않게 한다.
             한 일 목록은 단 전체 폭을 쓴다. */
          /* 회사 사이는 넉넉히(위아래 각 s4), 대신 표제 아래·항목 안쪽은 촘촘히 */
          .cvx-jobs .cvx-row {
            grid-template-columns: minmax(0, 1fr);
            column-gap: 0;
            padding-block: var(--s4);
          }

          .cvx-slide:has(.cvx-jobs) .cvx-head { margin-block-end: var(--s3); }

          .cvx-jobs .cvx-row:nth-child(-n + 2) { border-block-start: 0; padding-block-start: 0; }

          .cvx-jobs .cvx-job-period {
            grid-area: 1 / 1;
            justify-self: end;
            /* 회사명(t-lead, 1.4) 첫 줄과 기준선을 맞춘다 */
            padding-block-start: calc((var(--t-lead) * 1.4 - var(--t-meta) * 1.4) / 2);
          }

          .cvx-jobs .cvx-cell {
            grid-area: 1 / 1;
            max-inline-size: none;
            row-gap: 0.4rem;
          }

          .cvx-jobs .cvx-job-head { padding-inline-end: 9.5rem; }

          .cvx-job .cvx-facts li {
            font-size: calc(var(--t-body) * 0.94);
            line-height: 1.42;
            padding-block: 0.18rem;
          }

          .cvx-job .cvx-facts li:first-child { padding-block-start: 0.3rem; }
        }

        /* 한 장 이력서의 경력 칸은 위 58rem 규칙보다 촘촘해야 한다 */
        .cvx-slide--sheet .cvx-job .cvx-facts li {
          font-size: var(--t-meta);
          line-height: 1.4;
          padding-block: 0.06rem;
        }

        .cvx-slide--sheet .cvx-job .cvx-facts li:first-child {
          padding-block-start: 0.22rem;
        }

        /* ── 좁은 스테이지: 격자 해제 ────────────────────────────── */
        @container cvstage (inline-size < 44rem) {
          .cvx-intro,
          .cvx-edu,
          .cvx-intro-contact,
          .cvx-table,
          .cvx-list { grid-column: 1 / -1; }

          /* 레일 표는 한 열로: 레이블이 내용 위에 놓인다.
             한 줄짜리 행(학력·자격증·기술)은 레일을 좁혀 두 열을 유지한다. */
          .cvx-row,
          .cvx-list-row { grid-template-columns: minmax(0, 1fr); row-gap: 0.4rem; }
          .cvx-row--tight,
          .cvx-edu-row { grid-template-columns: minmax(4.5rem, 6.5rem) minmax(0, 1fr); row-gap: 0; column-gap: var(--s2); }
          .cvx-row > .cvx-rail-label,
          .cvx-row--quote > .cvx-rail-label { padding-block-start: 0; }
          .cvx-cell,
          .cvx-quote,
          .cvx-list-main,
          .cvx-spec-value { max-inline-size: none; }

          .cvx-list-rail { padding-block-end: 0.2rem; }
          .cvx-list-rail > .cvx-dot { margin-block-start: 0; }
          .cvx-step-num { line-height: 1.4; }

          .cvx-edu-main { flex-direction: column; row-gap: 0.05rem; }
          .cvx-group { grid-column: 1 / -1; }
        }

        /* ── 모바일 ──────────────────────────────────────────────── */
        @media (max-width: 1023px) {
          .cvx-scroll { touch-action: pan-y; -webkit-overflow-scrolling: touch; }

          .cv-mobile-nav { block-size: var(--cv-mobile-nav-h); }
          .cv-mobile-nav > div { block-size: 100%; padding-block: 0; }

          /* 목차 바가 고정 오버레이라 본문 상단을 그만큼 비운다 */
          .cv-stage-canvas {
            padding-block-start: calc(var(--cv-mobile-nav-h) + var(--s2));
            padding-inline: 1.25rem;
          }

          .contact-page:not(:has(.cv-mobile-nav)) .cv-stage-canvas {
            padding-block-start: 1.15rem;
          }

          .cv-stage-canvas:has(.cvx-slide--doc) { padding: 0; }

          .cvd-spec {
            grid-template-columns: minmax(0, 1fr);
            row-gap: 0.2rem;
          }
          .cvd-spec > strong { margin-top: 1.15rem; }
          .cvd-spec > strong:first-of-type { margin-top: 0; }
        }

        /* ── 응답: 피드백은 누르는 순간, 즉시 ─────────────────────────
           눌림은 트랜지션 없이 바로 보이고, 손을 떼면 짧게 풀린다. */
        .cvx-nav-item {
          color: var(--ink-3);
          font-weight: 400;
          -webkit-tap-highlight-color: transparent;
          transition: color 0.2s ease-out;
        }

        .cvx-nav-item[aria-current='true'] {
          color: var(--ink);
          font-weight: 600;
        }

        .cvx-nav-item:hover { color: var(--ink); }

        .cvx-nav-label {
          display: inline-block;
          transition: transform 0.12s ease-out;
        }

        .cvx-nav-item:active { color: var(--ink); transition: none; }
        .cvx-nav-item:active .cvx-nav-label { transform: translateX(3px); transition: none; }

        .cvx-btn {
          -webkit-tap-highlight-color: transparent;
          transition: transform 0.12s ease-out, opacity 0.2s ease-out;
        }

        /* 링크처럼 놓인 버튼(TVCF 시트 열기) — 주변 링크와 같은 글자, 같은 반응 */
        .cvx-inline-btn {
          padding: 0;
          border: 0;
          background: transparent;
          font: inherit;
          color: inherit;
          cursor: pointer;
          -webkit-tap-highlight-color: transparent;
          transition: color 0.2s ease-out;
        }

        .cvx-inline-btn:hover { color: var(--ink); }
        .cvx-inline-btn:active { color: var(--ink); opacity: 0.6; transition: none; }

        .cvx-contact-portfolio {
          padding: 0;
          border: 0;
          background: transparent;
          font: inherit;
          font-weight: 600;
          color: var(--ink);
          text-align: start;
          text-decoration: underline;
          text-underline-offset: 0.18em;
          text-decoration-thickness: 1px;
          cursor: pointer;
        }

        .cvx-contact-portfolio:hover { opacity: 0.65; }

        .cvx-btn:hover { opacity: 0.6; }
        .cvx-btn:active { transform: scale(0.97); opacity: 0.6; transition: none; }

        .cvx-chip {
          border: 1px solid var(--rule);
          color: var(--ink-2);
          background: transparent;
          -webkit-tap-highlight-color: transparent;
          transition: transform 0.12s ease-out, background-color 0.2s ease-out, color 0.2s ease-out;
        }

        .cvx-chip[aria-current='true'] {
          background: var(--ink);
          border-color: var(--ink);
          color: #fff;
        }

        .cvx-chip:active { transform: scale(0.96); transition: none; }

        /* ── 머티리얼: 떠 있는 목차는 반투명 층 ────────────────────────
           위쪽 밝은 선은 빛을 받는 유리의 모서리. 글자는 색이 아니라 굵기와 자간으로 세운다. */
        .cv-mobile-nav {
          background: rgba(255, 255, 255, 0.72);
          -webkit-backdrop-filter: blur(20px) saturate(180%);
          backdrop-filter: blur(20px) saturate(180%);
          border-block-start: 1px solid rgba(255, 255, 255, 0.6);
          border-block-end: 1px solid rgba(16, 18, 21, 0.08);
        }

        .cv-mobile-nav .cvx-chip {
          font-weight: 500;
          letter-spacing: 0.01em;
        }

        /* ── 접근성 ──────────────────────────────────────────────── */
        .contact-page :focus-visible {
          outline: 2px solid var(--ink);
          outline-offset: 3px;
        }

        /* 동작 줄이기: 피드백은 남기고 움직임만 뺀다 — 슬라이드 전환은 JS에서 크로스페이드로 */
        @media (prefers-reduced-motion: reduce) {
          .cvx-nav-label,
          .cvx-btn,
          .cvx-chip { transition: none; }

          .cvx-nav-item:active .cvx-nav-label,
          .cvx-btn:active,
          .cvx-chip:active { transform: none; }
        }

        /* 투명도 줄이기: 유리를 불투명하게 */
        @media (prefers-reduced-transparency: reduce) {
          .cv-mobile-nav {
            background: #ffffff;
            -webkit-backdrop-filter: none;
            backdrop-filter: none;
          }
        }

        /* 대비 높이기: 또렷한 경계선 */
        @media (prefers-contrast: more) {
          .cv-mobile-nav {
            background: #ffffff;
            -webkit-backdrop-filter: none;
            backdrop-filter: none;
            border-block-end-color: var(--ink);
          }

          .cvx-chip { border-color: var(--ink-2); color: var(--ink); }
        }

        /* ── 인쇄 ────────────────────────────────────────────────── */
        /* ── 경력 웹 미리보기 카드(body 포털) ─────────────────────── */
        .cvx-site-pop {
          position: fixed;
          z-index: 80;
          inline-size: ${uu}px;
          pointer-events: none;
          overflow: hidden;
          border-radius: 12px;
          background: #fff;
          border: 1px solid #e2e6ea;
          box-shadow: 0 24px 60px rgba(16, 18, 21, 0.18), 0 2px 8px rgba(16, 18, 21, 0.08);
          transform-origin: 0 0;
        }

        .cvx-site-pop img,
        .cvx-site-pop-video {
          display: block;
          inline-size: 100%;
          block-size: auto;
          aspect-ratio: 16 / 10;
          object-fit: cover;
          background: #000;
        }

        .cvx-site-pop-live {
          inline-size: 100%;
          aspect-ratio: 16 / 10;
          overflow: hidden;
          background: #111;
          pointer-events: none;
        }

        .cvx-site-pop-live iframe {
          inline-size: 1280px;
          block-size: 800px;
          border: 0;
          transform-origin: 0 0;
        }

        .cvx-site-pop-bar {
          display: flex;
          align-items: baseline;
          justify-content: space-between;
          gap: 1rem;
          padding: 0.55rem 0.8rem 0.6rem;
          border-block-start: 1px solid #e2e6ea;
          font-size: 0.78rem;
          line-height: 1.3;
        }

        .cvx-site-pop-host {
          font-weight: 500;
          color: #101215;
          letter-spacing: 0.01em;
        }

        .cvx-site-pop-hint {
          color: #949aa1;
          white-space: nowrap;
        }

        /* ── 화면용 CV: 피처 블록 ─────────────────────────────────── */
        .cvx-slide--doc.cvf-slide { padding: 0 0 6rem; }

        .cvf-slide {
          container: cvf / inline-size;
          --cvf-ink: #101215;
          --cvf-ink-2: #5b626a;
          --cvf-ink-3: #949aa1;
          --cvf-rule: #e6e8eb;
          --cvf-accent: #e4372b;
          --cvf-body: var(--layout-body);
          --cvf-meta: var(--layout-meta);
          --cvf-pad: clamp(1.25rem, 4vw, 3.5rem);
          color: #374151;
          font-size: var(--cvf-body);
          line-height: 1.7;
          word-break: keep-all;
          overflow-wrap: break-word;
        }

        .cvf-wrap {
          max-inline-size: 62rem;
          margin-inline: auto;
          padding-inline: var(--cvf-pad);
        }

        /* 머리 */
        .cvf-hero {
          position: relative;
          isolation: isolate;
          overflow: hidden;
          padding-block: clamp(4rem, 9vw, 8rem) 0;
        }

        .cvf-field {
          position: absolute;
          inset: 0;
          z-index: -1;
          mask-image: linear-gradient(to bottom, transparent 0%, #000 14%, #000 82%, transparent 100%);
        }

        .cvf-hero-top {
          display: grid;
          grid-template-columns: auto minmax(0, 1fr) auto;
          align-items: end;
          column-gap: clamp(1rem, 2.5vw, 2rem);
        }

        .cvf-photo {
          display: block;
          inline-size: clamp(5.5rem, 9vw, 8rem);
          aspect-ratio: 4 / 5;
          object-fit: cover;
          background: #000;
        }

        .cvf-kicker {
          display: flex;
          align-items: center;
          gap: 0.55rem;
          margin: 0 0 0.6rem;
          font-size: var(--cvf-meta);
          font-weight: 500;
          letter-spacing: 0.02em;
          color: var(--cvf-ink-3);
        }

        .cvf-dot {
          inline-size: 6px;
          block-size: 6px;
          border-radius: 50%;
          background: var(--cvf-accent);
        }

        .cvf-id h1 {
          margin: 0;
          font-size: calc(var(--cvf-body) * 2.8);
          font-weight: 700;
          line-height: 1.02;
          letter-spacing: -0.04em;
          color: var(--cvf-ink);
        }

        .cvf-role {
          margin: 0.5rem 0 0;
          font-size: calc(var(--cvf-body) * 1.15);
          font-weight: 500;
          color: var(--cvf-ink-2);
        }

        .cvf-pdf {
          background: rgba(255, 255, 255, 0.85);
          backdrop-filter: blur(6px);
        }

        .cvf-stats {
          display: grid;
          grid-template-columns: repeat(4, minmax(0, 1fr));
          margin: clamp(3rem, 6vw, 5rem) 0 0;
          border-block-start: 1px solid var(--cvf-ink);
          background: linear-gradient(to bottom, rgba(255, 255, 255, 0.85), #fff);
        }

        .cvf-stat {
          display: flex;
          flex-direction: column-reverse;
          justify-content: flex-end;
          gap: 0.4rem;
          padding: 1.1rem 1rem 1.25rem 0;
        }

        .cvf-stat + .cvf-stat {
          padding-inline-start: 1.1rem;
          border-inline-start: 1px solid var(--cvf-rule);
        }

        .cvf-stat dt {
          font-size: var(--cvf-meta);
          line-height: 1.4;
          color: var(--cvf-ink-3);
        }

        .cvf-stat dd { margin: 0; }

        .cvf-stat-num {
          font-size: calc(var(--cvf-body) * 2.5);
          font-weight: 700;
          line-height: 1;
          letter-spacing: -0.03em;
          font-variant-numeric: tabular-nums;
          color: var(--cvf-ink);
        }

        .cvf-stat-num small {
          margin-inline-start: 0.12em;
          font-size: 0.4em;
          font-weight: 600;
          letter-spacing: 0;
          color: var(--cvf-ink-2);
        }

        /* 섹션 머리 */
        .cvf-sec { padding-block-start: clamp(3.5rem, 7vw, 6rem); }

        .cvf-head {
          display: grid;
          grid-template-columns: auto 1fr;
          align-items: baseline;
          column-gap: 0.75rem;
          row-gap: 0.35rem;
          margin-block-end: 1.75rem;
        }

        .cvf-no {
          font-size: var(--cvf-meta);
          font-weight: 600;
          font-variant-numeric: tabular-nums;
          color: var(--cvf-accent);
        }

        .cvf-en {
          font-size: var(--cvf-meta);
          letter-spacing: 0.02em;
          color: var(--cvf-ink-3);
        }

        .cvf-head h2 {
          grid-column: 1 / -1;
          margin: 0;
          font-size: calc(var(--cvf-body) * 1.8);
          font-weight: 700;
          line-height: 1.2;
          letter-spacing: -0.03em;
          color: var(--cvf-ink);
        }

        /* 소개 */
        .cvf-lead {
          margin: 0;
          max-inline-size: 42em;
          font-size: calc(var(--cvf-body) * 1.2);
          line-height: 1.75;
          letter-spacing: -0.01em;
          color: var(--cvf-ink);
          text-wrap: pretty;
        }

        .cvf-text {
          margin: 1rem 0 0;
          max-inline-size: 46em;
          color: #4b5563;
          text-wrap: pretty;
        }

        /* 클라이언트 띠 */
        .cvf-marquee {
          overflow: hidden;
          padding-block: 1.75rem;
          border-block: 1px solid var(--cvf-rule);
          mask-image: linear-gradient(to right, transparent, #000 8%, #000 92%, transparent);
        }

        .cvf-marquee-track {
          display: flex;
          align-items: center;
          inline-size: max-content;
          animation: cvf-marquee 55s linear infinite;
        }

        .cvf-marquee:hover .cvf-marquee-track { animation-play-state: paused; }

        .cvf-logo {
          display: flex;
          align-items: center;
          block-size: 2.25rem;
          padding-inline: clamp(1.25rem, 2.4vw, 2.25rem);
        }

        .cvf-logo img {
          display: block;
          max-block-size: 1.5rem;
          inline-size: auto;
          opacity: 0.55;
          transition: opacity 0.25s ease-out;
        }

        .cvf-logo:hover img { opacity: 1; }

        @keyframes cvf-marquee { to { transform: translateX(-50%); } }

        /* 강점 카드 */
        .cvf-cards {
          display: grid;
          grid-template-columns: repeat(2, minmax(0, 1fr));
          gap: 1px;
          background: var(--cvf-rule);
          border: 1px solid var(--cvf-rule);
        }

        .cvf-card {
          position: relative;
          display: flex;
          flex-direction: column;
          gap: 0.55rem;
          padding: 1.4rem 1.4rem 1.6rem;
          overflow: hidden;
          background: #fff;
        }

        .cvf-card::before {
          content: '';
          position: absolute;
          inset: 0;
          background: radial-gradient(20rem circle at var(--mx, 50%) var(--my, 50%), rgba(228, 55, 43, 0.08), transparent 60%);
          opacity: 0;
          transition: opacity 0.3s ease-out;
          pointer-events: none;
        }

        .cvf-card:hover::before { opacity: 1; }

        /* 첫 카드는 대표 강점 — 한 줄을 다 쓴다 (1 · 2 · 2) */
        .cvf-card:first-child { grid-column: 1 / -1; }
        .cvf-card:first-child h3 { font-size: calc(var(--cvf-body) * 1.35); }

        @container cvf (max-width: 560px) {
          .cvf-cards { grid-template-columns: 1fr; }
        }

        .cvf-card-no {
          font-size: var(--cvf-meta);
          font-weight: 600;
          font-variant-numeric: tabular-nums;
          color: var(--cvf-ink-3);
          transition: color 0.25s ease-out;
        }

        .cvf-card:hover .cvf-card-no { color: var(--cvf-accent); }

        /* 위 정렬 — 같은 줄의 카드끼리 번호·제목·설명 첫 줄이 같은 높이에 선다
           (아래 정렬이면 설명 줄 수가 다를 때 제목 높이가 어긋난다) */
        .cvf-card h3 {
          margin: 1.1rem 0 0;
          font-size: calc(var(--cvf-body) * 1.12);
          font-weight: 700;
          line-height: 1.35;
          letter-spacing: -0.015em;
          color: var(--cvf-ink);
          text-wrap: balance;
        }

        .cvf-card p {
          margin: 0;
          font-size: var(--cvf-meta);
          line-height: 1.65;
          color: var(--cvf-ink-2);
          text-wrap: pretty;
        }

        /* 좁은 화면(휴대폰): 카드 대신 [번호 | 제목·설명] 2열 목록.
           높이를 고정하지 않고, 대표 카드도 같은 크기로 — 모든 줄이 같은 행간·같은 여백으로 짧게 이어진다 */
        @container cvf (max-width: 560px) {
          .cvf-card,
          .cvf-card:first-child {
            display: grid;
            grid-template-columns: 1.75rem minmax(0, 1fr);
            column-gap: 0.75rem;
            row-gap: 0.3rem;
            align-items: baseline;
            min-block-size: 0;
            padding: 1rem 1.1rem 1.1rem;
          }

          .cvf-card-no {
            grid-column: 1;
            grid-row: 1;
          }

          .cvf-card h3,
          .cvf-card:first-child h3 {
            grid-column: 2;
            margin: 0;
            font-size: calc(var(--cvf-body) * 1.04);
            line-height: 1.45;
          }

          .cvf-card p {
            grid-column: 2;
            line-height: 1.6;
          }
        }

        /* 카드 배경: 작업 화면 — 평소엔 거의 안 보일 만큼, 호버에 원래 색이 살짝 */
        .cvf-card { isolation: isolate; }
        .cvf-card::before { content: none; }

        .cvf-card-media {
          position: absolute;
          inset: 0;
          z-index: -1;
          overflow: hidden;
          opacity: 0.045;
          filter: grayscale(1);
          transition: opacity 0.6s ease-out, filter 0.6s ease-out;
        }

        .cvf-clip {
          position: absolute;
          inset: 0;
          opacity: 0;
          transition: opacity 0.7s ease-out;
        }

        .cvf-clip.is-on { opacity: 1; }

        .cvf-card-media video,
        .cvf-card-media img {
          display: block;
          inline-size: 100%;
          block-size: 100%;
          object-fit: cover;
          transform: scale(1.04);
          transition: transform 1.6s cubic-bezier(0.16, 1, 0.3, 1);
        }

        /* 켜진 카드(PC 호버 · 모바일 탭): 배경 작업 화면이 원래 색으로 살짝 드러나고 번호가 레드로 */
        .cvf-card.is-lit .cvf-card-media { opacity: 0.16; filter: grayscale(0.15); }
        .cvf-card.is-lit .cvf-card-media video,
        .cvf-card.is-lit .cvf-card-media img { transform: scale(1.08); }
        .cvf-card.is-lit .cvf-card-no { color: var(--cvf-accent); }
        .cvf-card { -webkit-tap-highlight-color: transparent; }

        @media (hover: hover) {
          .cvf-card:hover .cvf-card-media { opacity: 0.16; filter: grayscale(0.15); }
          .cvf-card:hover .cvf-card-media video,
          .cvf-card:hover .cvf-card-media img { transform: scale(1.08); }
        }

        @media (hover: none) {
          .cvf-card { cursor: pointer; }
        }

        @media (prefers-reduced-motion: reduce) {
          .cvf-card-media video,
          .cvf-card-media img { transition: none; }
        }

        /* 경력 선 */
        .cvf-rail {
          display: flex;
          gap: 0.6rem;
          margin-block-end: 2.25rem;
        }

        .cvf-era {
          flex-basis: 0;
          min-inline-size: 6.5rem;
          display: grid;
          justify-items: start;
          row-gap: 0.2rem;
          padding: 0;
          border: 0;
          background: none;
          font: inherit;
          text-align: start;
          color: var(--cvf-ink-3);
          cursor: pointer;
          transition: color 0.2s ease-out;
        }

        .cvf-era:hover { color: var(--cvf-ink-2); }
        .cvf-era.is-on { color: var(--cvf-ink); }
        .cvf-era:focus-visible { outline: 2px solid var(--cvf-accent); outline-offset: 6px; }

        .cvf-era-bar {
          position: relative;
          display: block;
          inline-size: 100%;
          block-size: 3px;
          margin-block-end: 0.75rem;
          border-radius: 2px;
          background: var(--cvf-rule);
        }

        .cvf-era:hover .cvf-era-bar { background: #d5d9de; }

        .cvf-era-fill {
          position: absolute;
          inset: 0;
          border-radius: 2px;
          background: var(--cvf-ink);
        }

        .cvf-era-fill::after {
          content: '';
          position: absolute;
          inset-inline-end: -2px;
          inset-block-start: 50%;
          inline-size: 9px;
          block-size: 9px;
          border-radius: 50%;
          translate: 0 -50%;
          background: var(--cvf-accent);
        }

        .cvf-era-timer {
          position: absolute;
          inset: 0;
          z-index: 1;
          border-radius: 2px;
          background: var(--cvf-accent);
          transform-origin: left center;
          transform: scaleX(0);
          animation: cvf-era-timer 2s linear forwards;
        }

        @keyframes cvf-era-timer { to { transform: scaleX(1); } }

        .cvf-era-en {
          font-size: calc(var(--cvf-meta) * 0.9);
          letter-spacing: 0.02em;
        }

        .cvf-era-ko {
          font-size: calc(var(--cvf-body) * 1.05);
          font-weight: 700;
          line-height: 1.3;
        }

        .cvf-era-years {
          font-size: var(--cvf-meta);
          font-variant-numeric: tabular-nums;
        }

        .cvd.cvf-jobs {
          display: block;
          max-inline-size: none;
          margin: 0;
        }

        /* 학력 · 자격 · 기술 */
        .cvf-meta {
          display: grid;
          grid-template-columns: repeat(2, minmax(0, 1fr));
          gap: clamp(2rem, 4vw, 3rem) clamp(1.5rem, 3vw, 2.5rem);
        }

        .cvf-box--skills { grid-column: 1 / -1; }
        .cvf-box--skills ul { grid-template-columns: repeat(2, minmax(0, 1fr)); column-gap: clamp(1.5rem, 3vw, 2.5rem); }

        .cvf-box h3 {
          margin: 0 0 1rem;
          padding-block-end: 0.6rem;
          border-block-end: 1px solid var(--cvf-ink);
          font-size: var(--cvf-meta);
          font-weight: 600;
          letter-spacing: 0.06em;
          color: var(--cvf-ink);
        }

        .cvf-box ul {
          display: grid;
          row-gap: 0.9rem;
          margin: 0;
          padding: 0;
          list-style: none;
        }

        .cvf-box li {
          display: grid;
          align-content: start;
          row-gap: 0.1rem;
          font-size: var(--cvf-meta);
          line-height: 1.55;
        }

        .cvf-box li.cvf-row {
          grid-template-columns: minmax(0, 1fr) auto;
          column-gap: 0.75rem;
          align-items: baseline;
        }

        .cvf-box b { font-weight: 600; color: var(--cvf-ink); }
        .cvf-box span { color: var(--cvf-ink-2); }
        .cvf-box em { font-style: normal; font-variant-numeric: tabular-nums; color: var(--cvf-ink-3); }

        @container cvf (max-width: 560px) {
          .cvf-meta,
          .cvf-box--skills ul { grid-template-columns: 1fr; }
        }

        /* 화면 폭이 아니라 CV 칸의 폭을 기준으로 — 태블릿 폭에서 오른쪽 패널이 칸을 좁혀도 깨지지 않게 */
        @container cvf (max-width: 620px) {
          .cvf-hero-top { grid-template-columns: auto minmax(0, 1fr); row-gap: 1.25rem; }
          .cvf-pdf { grid-column: 1 / -1; justify-self: start; }
          .cvf-stats { grid-template-columns: repeat(2, minmax(0, 1fr)); }
          .cvf-stat:nth-child(3) { padding-inline-start: 0; border-inline-start: 0; }
          .cvf-stat:nth-child(n + 3) { border-block-start: 1px solid var(--cvf-rule); }
          .cvf-rail { overflow-x: auto; padding-block-end: 0.5rem; }
        }

        @media (prefers-reduced-motion: reduce) {
          .cvf-marquee-track { animation: none; flex-wrap: wrap; inline-size: auto; }
          .cvf-marquee-track > [aria-hidden] { display: none; }
        }

        @media print {
          /* 모든 페이지에 같은 틀 — 상단 이름·문서명, 하단 쪽번호 */
          @page {
            size: A4;
            margin: 20mm 16mm 18mm;
            @top-left {
              content: "이성훈 · 영상·시각디자인 리드";
              font-family: Pretendard, "Noto Sans KR", sans-serif;
              font-size: 7.5pt; color: #6b7280;
              vertical-align: bottom; padding-block-end: 4mm;
            }
            @top-right {
              content: "이력서";
              font-family: Pretendard, "Noto Sans KR", sans-serif;
              font-size: 7.5pt; color: #6b7280;
              vertical-align: bottom; padding-block-end: 4mm;
            }
            @bottom-right {
              content: counter(page) " / " counter(pages);
              font-family: Pretendard, "Noto Sans KR", sans-serif;
              font-size: 7.5pt; color: #6b7280;
              vertical-align: top; padding-block-start: 4mm;
            }
          }

          html, body {
            background: #ffffff !important;
            -webkit-print-color-adjust: exact;
            print-color-adjust: exact;
          }

          body * { visibility: hidden; }

          .contact-print-area,
          .contact-print-area * { visibility: visible; }

          .contact-print-area {
            position: absolute;
            inset-inline-start: 0;
            inset-block-start: 0;
            inline-size: 100% !important;
            max-inline-size: none !important;
            margin: 0 !important;
            padding: 0 !important;
          }

          .contact-no-print,
          .cv-stage-screen { display: none !important; }

          /* 인쇄도 화면과 같은 첫 장 — 사진·이름·직함을 그대로 보여준다 */
          /* 첫 장 머리 — 사진 왼쪽, 이름·직함 오른쪽 아래 정렬, 굵은 줄 없이 */
          .contact-print-area .cvd {
            display: grid;
            grid-template-columns: 28mm minmax(0, 1fr);
            column-gap: 7mm;
          }
          .contact-print-area .cvd > * { grid-column: 1 / -1; }
          .contact-print-area .cvd-photo {
            display: block !important;
            grid-column: 1; margin: 0 0 10mm !important;
          }
          .contact-print-area .cvd-photo img {
            display: block;
            inline-size: 28mm !important; max-inline-size: none !important;
            block-size: 35mm !important; object-fit: cover;
          }
          .contact-print-area .cvd-id {
            display: block !important;
            grid-column: 2; align-self: end;
            margin: 0 0 10mm !important; padding: 0 !important;
            border: 0 !important;
          }
          .contact-print-area .cvd-id h1 { font-size: 24pt; margin-block-end: 1.5mm; }
          .contact-print-area .cvd-id p { font-size: 11pt; }

          /* 애매한 줄나눔 방지 — 제목만 남거나 항목이 쪼개지지 않게 */
          .cvd-block { margin-block-end: 9mm !important; }
          .cvd-block h2 { break-after: avoid; page-break-after: avoid; }
          .cvd-block h2 { border-block-end-color: #d1d5db !important; }
          .cvd-clients { opacity: 1; break-inside: avoid; }
          .cvd-job, .cvd-edu > li, .cvd-spec, .cvd-disc > li { break-inside: avoid; page-break-inside: avoid; }
          .cvd-job-head { break-after: avoid; page-break-after: avoid; }
          .cvd p { orphans: 3; widows: 3; }
          .cvd-edu { break-inside: avoid; page-break-inside: avoid; }
          .cvd-job-company, .cvd-edu-school { white-space: nowrap; }
          .cvd-job + .cvd-job { margin-block-start: 0; }

          .contact-print-only { display: block !important; }

          .cvx-slide {
            --t-display: 2rem;
            --t-title: 1.25rem;
            --t-lead: 1rem;
            --t-body: 0.8125rem;
            --t-meta: 0.6875rem;
            --gutter: 0.5rem;
            block-size: auto;
          }

          .cvd { --cv-body: 10pt; }

          .cvx-body { overflow: visible; block-size: auto; }
          .cv-print-section {
            margin-block-end: 1.5rem;
          }

          .contact-print-header {
            border-block-end: 1px solid #000 !important;
            padding-block-end: 6mm !important;
            margin-block-end: 8mm !important;
          }

          .contact-print-program {
            margin: 0 0 2mm;
            font-size: 9pt;
            color: var(--ink-2);
          }

          .contact-print-name {
            margin: 0 0 1mm;
            font-size: 20pt;
            font-weight: 700;
            letter-spacing: -0.03em;
          }

          .contact-print-role {
            margin: 0;
            font-size: 11pt;
            font-weight: 300;
            color: var(--ink-2);
          }

          .contact-print-doc {
            margin: 5mm 0 0;
            font-size: 8.5pt;
            letter-spacing: 0.04em;
            color: var(--ink-3);
          }

          .contact-print-area a { color: #374151 !important; text-decoration: none !important; }

          /* ── 피처형 CV 인쇄 — 화면 구성을 A4에 맞춘다 ───────────── */
          .contact-print-area .cvf-slide {
            --cvf-body: 10pt;
            --cvf-meta: 8.5pt;
            padding: 0 !important;
            line-height: 1.6;
          }
          .contact-print-area .cvf-wrap { max-inline-size: none; padding-inline: 0; }
          .contact-print-area .cvf-hero { padding: 0; overflow: visible; }
          .contact-print-area .cvf-hero-top { grid-template-columns: 26mm minmax(0, 1fr); column-gap: 7mm; }
          .contact-print-area .cvf-photo { inline-size: 26mm; }
          .contact-print-area .cvf-kicker { margin-block-end: 2mm; }
          .contact-print-area .cvf-id h1 { font-size: 26pt; }
          .contact-print-area .cvf-role { margin-block-start: 1.5mm; font-size: 11pt; }
          .contact-print-area .cvf-stats { margin-block-start: 6mm; background: none; break-inside: avoid; }
          .contact-print-area .cvf-stat { padding: 3mm 3mm 0 0; }
          .contact-print-area .cvf-stat + .cvf-stat { padding-inline-start: 3.5mm; }
          .contact-print-area .cvf-stat-num { font-size: 20pt; }

          .contact-print-area .cvf-sec { padding-block-start: 7mm; }
          .contact-print-area .cvf-head { margin-block-end: 4mm; break-after: avoid; page-break-after: avoid; }
          .contact-print-area .cvf-head h2 { font-size: 15pt; }
          .contact-print-area .cvf-lead { max-inline-size: none; font-size: 10.5pt; }
          .contact-print-area .cvf-text { max-inline-size: none; margin-block-start: 2.5mm; }

          .contact-print-area .cvf-logo-grid {
            display: grid;
            grid-template-columns: repeat(7, minmax(0, 1fr));
            align-items: center;
            justify-items: center;
            gap: 5mm 4mm;
            padding-block: 5mm;
            border-block: 1px solid #e6e8eb;
            break-inside: avoid;
          }
          .contact-print-area .cvf-logo-grid img {
            display: block;
            max-inline-size: 100%;
            max-block-size: 6mm;
            inline-size: auto;
            opacity: 0.75;
          }

          .contact-print-area .cvf-card { min-block-size: 0; padding: 4mm 4.5mm 4.5mm; gap: 1.5mm; break-inside: avoid; }
          /* 강점 카드는 한 덩어리로 — 페이지 끝에서 갈라지지 않게 */
          .contact-print-area .cvf-cards { break-inside: avoid; page-break-inside: avoid; }
          .contact-print-area .cvf-sec { break-inside: auto; }
          .contact-print-area .cvf-sec:has(.cvf-logo-grid),
          .contact-print-area .cvf-sec:has(.cvf-cards) { break-inside: avoid; page-break-inside: avoid; }
          .contact-print-area .cvf-lead,
          .contact-print-area .cvf-text { orphans: 3; widows: 3; }
          .contact-print-area .cvf-card h3 { margin-block-start: 2mm; }
          .contact-print-area .cvf-card:first-child h3 { font-size: 12pt; }

          .contact-print-area .cvf-print-block { margin-block-start: 4mm; }
          .contact-print-area .cvf-jobs .cvd-job { margin-block-end: 4.5mm; }
          .contact-print-area .cvf-jobs .cvd-job:last-child { margin-block-end: 0; }
          .contact-print-area .cvf-jobs .cvd-job-head { margin-block-end: 1.5mm; }
          .contact-print-area .cvf-meta { gap: 5mm 6mm; }
          .contact-print-area .cvf-box h3 { margin-block-end: 2.5mm; padding-block-end: 1.5mm; }
          .contact-print-area .cvf-box ul { row-gap: 2mm; }
          .contact-print-area .cvf-print-block:first-of-type { margin-block-start: 0; }
          .contact-print-area .cvf-print-era {
            display: flex;
            align-items: baseline;
            gap: 2.5mm;
            margin-block-end: 3.5mm;
            padding-block-start: 2mm;
            border-block-start: 2px solid var(--cvf-ink);
            color: var(--cvf-ink);
            break-after: avoid;
            page-break-after: avoid;
          }
          .contact-print-area .cvf-print-era .cvf-era-en { color: var(--cvf-ink-3); }
          .contact-print-area .cvf-print-era .cvf-era-years {
            margin-inline-start: auto;
            color: var(--cvf-ink-2);
          }
          .contact-print-area .cvf-box { break-inside: avoid; }
        }
      `}),E.jsxs("div",{className:"flex",style:{minHeight:"calc(100vh - var(--layout-header-h))"},children:[Lt.length>1&&E.jsx("aside",{className:"contact-no-print hidden min-[1024px]:flex flex-col flex-shrink-0 fixed left-0 z-30 bg-white",style:{top:"var(--layout-header-h)",width:"var(--layout-sidebar-w)",height:"calc(100vh - var(--layout-header-h))",padding:"var(--layout-sidebar-pad)",borderRight:"1px solid var(--rule)"},children:E.jsx("nav",{className:"flex-1 overflow-y-auto",style:{scrollbarWidth:"none"},children:Lt.map(({id:A,label:I,num:N})=>{const z=D===A;return E.jsxs("button",{type:"button",onClick:()=>b(A),"aria-current":z?"true":void 0,className:"cvx-nav-item",style:{display:"grid",gridTemplateColumns:"1.75rem minmax(0, 1fr)",alignItems:"baseline",gap:"0.5rem",width:"100%",padding:"0.6rem 0",textAlign:"left",borderTop:"1px solid var(--rule)",background:"transparent",fontSize:"var(--layout-meta)"},children:[E.jsx("span",{className:"cvx-num",style:{fontSize:"calc(var(--layout-meta) - 0.125rem)"},children:N??E.jsx("i",{className:"cvx-dot",style:{background:z?"var(--now)":"currentColor"},"aria-hidden":!0})}),E.jsx("span",{className:"cvx-nav-label",children:I})]},A)})})}),E.jsx("div",{"data-frame":"side",className:"contact-no-print flex-shrink-0 hidden min-[1024px]:block border-r border-gray-200",style:{width:"var(--layout-sidebar-w)"}}),E.jsxs("div",{"data-frame":"panel",className:"contact-no-print hidden min-[1024px]:block fixed right-0 bg-white z-30 overflow-y-auto",style:{top:"var(--layout-header-h)",width:"var(--layout-info-w)",height:"calc(100vh - var(--layout-header-h))",padding:"var(--layout-panel-pad)",borderLeft:"1px solid var(--rule)",scrollbarWidth:"none"},children:[E.jsx("p",{className:"cvx-rail-label",style:{marginBottom:"var(--s4)"},children:"CONTACT"}),E.jsxs("div",{style:{fontSize:"var(--layout-meta)"},children:[[{label:"전화",value:t,href:`tel:${t.replace(/-/g,"")}`,key:"phone"},{label:"이메일",value:e,href:`mailto:${e}`,key:"email"}].map(A=>E.jsxs("div",{style:{display:"grid",gridTemplateColumns:"4rem minmax(0, 1fr)",gap:"var(--s2)",padding:"0.7rem 0",borderTop:"1px solid var(--rule)"},children:[E.jsx("span",{style:{color:"var(--ink-3)"},children:A.label}),E.jsx("a",{href:A.href,className:"cvx-num",style:{color:"var(--ink)",textDecoration:"none"},onClick:()=>Bm(A.key,A.href),children:A.value})]},A.key)),((w=Qe.socials)==null?void 0:w.website)&&E.jsxs("div",{style:{display:"grid",gridTemplateColumns:"4rem minmax(0, 1fr)",gap:"var(--s2)",alignItems:"baseline",padding:"0.7rem 0",borderTop:"1px solid var(--rule)"},children:[E.jsx("span",{style:{color:"var(--ink-3)"},children:"TVCF"}),E.jsxs(MO,{className:"cvx-contact-portfolio",site:{url:Qe.socials.website,label:"TVCF",kicker:"TVCF",livePreview:!0},title:"HUUUUU.N 포트폴리오",children:["포트폴리오",E.jsx("span",{"aria-hidden":!0,children:" ↗"})]})]})]})]}),Lt.length>1&&E.jsx("div",{className:"cv-mobile-nav contact-no-print min-[1024px]:hidden fixed left-0 right-0 z-20",style:{top:"var(--layout-header-h)"},children:E.jsx("div",{className:"flex items-center gap-2 px-4 py-3 overflow-x-auto",style:{scrollbarWidth:"none"},children:Lt.map(({id:A,label:I})=>E.jsx("button",{type:"button",onClick:()=>b(A),"aria-current":D===A?"true":void 0,className:"cvx-chip whitespace-nowrap px-3 py-1.5 text-xs",children:I},A))})}),E.jsx("div",{ref:n,className:"cv-stage-screen cv-stage-viewport flex-1 min-[1024px]:mr-[var(--layout-info-w)] relative bg-white",children:E.jsx("div",{className:"cv-stage-canvas absolute inset-0",children:E.jsx("div",{className:"cv-stage-frame",children:E.jsx(ei,{mode:"sync",initial:!1,children:S.map(({id:A,role:I})=>{const N=_(A);return E.jsx(Ve.div,{className:"cv-stage-layer",style:{y:N.y,opacity:N.opacity},variants:R(A),initial:I==="peek"?"peek":"enter",animate:I==="active"?"center":void 0,exit:"exit",onAnimationComplete:z=>{z==="exit"&&x.current.delete(A)},"aria-hidden":I!=="active"?!0:void 0,children:E.jsx("div",{id:A,"data-cv-section":A,className:"contact-cv w-full h-full min-h-0",children:E.jsx(jx,{})})},A)})})})})})]}),r&&E.jsx(q1,{open:o,url:r.url,title:r.title,kicker:r.kicker,image:r.image,onClose:u}),E.jsx("div",{className:"contact-print-area contact-print-only",children:E.jsx(jx,{print:!0})})]})})},Xx=3,NO=700,IO=12e3;function FO(t){return new Promise(e=>{const n=document.createElement("video");n.preload="auto",n.muted=!0,n.playsInline=!0;let i=!1;const r=()=>{i||(i=!0,n.removeEventListener("canplaythrough",r),n.removeEventListener("canplay",r),n.removeEventListener("error",r),e())};n.addEventListener("canplaythrough",r,{once:!0}),n.addEventListener("canplay",r,{once:!0}),n.addEventListener("error",r,{once:!0}),n.src=t,n.load()})}function OO(t){return new Promise(e=>{const n=new Image;n.onload=()=>e(),n.onerror=()=>e(),n.src=t})}const zO=({projects:t,onBuffered:e,onGone:n})=>{const[i,r]=P.useState(0),[s,o]=P.useState(!0);return P.useEffect(()=>{let a=!1;const l=performance.now();let c=!1;const u=()=>{c||a||(c=!0,e())},d=t.filter(x=>x.video).slice(0,Xx),f=t.slice(0,Xx).map(x=>x.thumbnail||x.image).filter(x=>!!x),p=Math.max(1,d.length+Math.min(f.length,1));let g=0;const y=()=>{g+=1,a||r(Math.min(100,Math.round(g/p*100)))},m=async()=>{u();const x=performance.now()-l,v=Math.max(0,NO-x);await new Promise(_=>setTimeout(_,v)),!a&&(r(100),o(!1))};return(async()=>{const x=d.map(_=>FO(_.video).then(y)),v=f.slice(0,1).map(_=>OO(_).then(y));await Promise.race([Promise.all([...x,...v]),new Promise(_=>setTimeout(_,IO))]),await m()})(),()=>{a=!0}},[t,e]),E.jsx(ei,{onExitComplete:n,children:s&&E.jsxs(Ve.div,{className:"fixed inset-0 z-[200] flex flex-col items-center justify-center bg-white",initial:{opacity:1},exit:{opacity:0},transition:{duration:.5,ease:"easeOut"},"aria-busy":"true","aria-live":"polite",children:[E.jsxs("div",{className:"flex flex-col items-center gap-2 mb-8 min-[2560px]:mb-10",children:[E.jsx("p",{className:"text-sm min-[1920px]:text-base min-[2560px]:text-lg text-black",style:{letterSpacing:"0.35em"},children:"Seonghun.Lee"}),E.jsx("p",{className:"text-[10px] min-[1920px]:text-xs min-[2560px]:text-sm text-gray-500 uppercase",style:{letterSpacing:"0.28em"},children:"Portfolio"})]}),E.jsx("div",{className:"w-40 min-[2560px]:w-56 h-px bg-gray-200 overflow-hidden",children:E.jsx(Ve.div,{className:"h-full bg-black origin-left",initial:{scaleX:0},animate:{scaleX:Math.max(i,8)/100},transition:{duration:.25,ease:"easeOut"}})})]},"loader")})},BO="/Portfolio-HUUUUUN/assets/intro-bg-BHA3bo6m.png",VO="/Portfolio-HUUUUUN/assets/intro-bg_mo-BjGdb5z0.png",Nw=320,HO=90,GO=1e3,WO=1320,jO=1660,Iw=1250,$x=".+x/=-",XO=.1,Wa=({text:t,start:e,duration:n,className:i})=>{const r=P.useMemo(()=>[...t],[t]),[s,o]=P.useState(()=>r.map(()=>({c:" ",s:"glyph"})));return P.useEffect(()=>{let a=0,l=0;const c=performance.now(),u=r.length,d=f=>{const p=(f-c)/1e3-e;f-l>45&&(l=f,o(r.map((g,y)=>{if(g===" ")return{c:" ",s:"set"};const m=y/u*n*.4,h=m+n*.45+y%3*.06;return p<m?{c:" ",s:"glyph"}:p>=h?{c:g,s:"set"}:{c:$x[Math.floor(Math.random()*$x.length)],s:p>=h-XO?"hot":"glyph"}}))),p<n+.3?a=requestAnimationFrame(d):o(r.map(g=>({c:g,s:"set"})))};return a=requestAnimationFrame(d),()=>cancelAnimationFrame(a)},[r,e,n]),E.jsx("span",{className:i,"aria-label":t,children:s.map((a,l)=>E.jsx("span",{className:`is-${a.s}`,"aria-hidden":!0,children:a.c===" "?" ":a.c},l))})},Fw=()=>{const t=getComputedStyle(document.documentElement),e=document.createElement("div");e.style.cssText="position:absolute;visibility:hidden;pointer-events:none;",document.body.appendChild(e);const n=r=>(e.style.width=t.getPropertyValue(r).trim()||"0px",e.getBoundingClientRect().width),i={vw:window.innerWidth,vh:window.innerHeight,headerH:n("--layout-header-h"),sideW:n("--layout-sidebar-w"),infoW:n("--layout-info-w"),pad:n("--layout-sidebar-pad"),gap:n("--layout-sidebar-gap"),thumb:n("--layout-thumb")};return e.remove(),i},$O={works:{title:"Portfolio",sub:"Seonghun.Lee"},contact:{title:"Curriculum Vitae",sub:"Seonghun.Lee"}},Yx=t=>{const e=(r,s)=>[...document.querySelectorAll(r)].filter(o=>!o.closest(".site-bridge")).map(o=>o.getBoundingClientRect()).filter(o=>o.width>0&&o.height>0).map(o=>o[s]),n=e('[data-frame="side"]',"right"),i=e('[data-frame="panel"]',"left");return{side:n.length?Math.max(...n):t.sideW,panel:i.length?Math.min(...i):t.vw-t.infoW}},YO=({target:t})=>{const e=P.useMemo(Fw,[]),{vw:n,vh:i,headerH:r}=e,s=$O[t],[o]=P.useState(()=>Yx(e)),[a,l]=P.useState(null),[c,u]=P.useState("cover");P.useEffect(()=>{const g=[window.setTimeout(()=>l(Yx(e)),Nw+HO),window.setTimeout(()=>u("reveal"),GO),window.setTimeout(()=>u("out"),WO)];return()=>g.forEach(y=>window.clearTimeout(y))},[e]);const d=a??o,f={left:d.side,top:r,width:d.panel-d.side,height:i-r},p=Math.max(26,Math.min(72,f.width/Math.max(s.title.length,9)*1.2));return E.jsxs(Ve.div,{className:`site-bridge is-${c}`,exit:{opacity:0,transition:{duration:.12,ease:Tt.cut}},"aria-hidden":!0,children:[E.jsxs("div",{className:"site-bridge__lines",style:{width:n},children:[E.jsx("i",{className:"site-bridge__hline",style:{top:r}}),E.jsx("i",{className:"site-bridge__vline",style:{top:r,left:d.side-1}}),E.jsx("i",{className:"site-bridge__vline",style:{top:r,left:d.panel,animationDelay:"0.16s"}})]}),E.jsxs("div",{className:"intro-bridge__stage",style:{left:f.left,top:f.top,width:f.width,height:f.height},children:[E.jsxs("div",{className:"intro-bridge__title",style:{top:"50%"},children:[E.jsx(Wa,{text:s.title,start:.12,duration:.7,className:"intro-bridge__name"}),E.jsx(Wa,{text:s.sub,start:.3,duration:.55,className:"intro-bridge__sub"})]}),E.jsx("style",{children:`.site-bridge .intro-bridge__name { font-size: ${p}px; } .site-bridge .intro-bridge__sub { font-size: ${Math.round(Math.max(11,p*.26))}px; }`})]})]})},Ow=1.6180339887,KO=100/(1+Ow),rs=10,mp=6,hf=8,qO=10,gp=Tt.title,wa=1.5,ZO=.32,QO=({geo:t})=>{const{vw:e,vh:n,headerH:i,sideW:r,infoW:s}=t,o=e-r-s,a=n-i,l=u=>({pathLength:1,className:"intro-bridge__draw",style:{animationDelay:`${u}s`}}),c=Math.max(28,Math.min(84,o*.085));return E.jsxs("div",{className:"intro-bridge","aria-hidden":!0,children:[E.jsxs("svg",{className:"intro-bridge__wire",width:e,height:n,viewBox:`0 0 ${e} ${n}`,children:[E.jsx("path",{d:`M0 ${i} H${e}`,...l(.05)}),E.jsx("path",{d:`M${r} ${i} V${n}`,...l(.18)}),E.jsx("path",{d:`M${e-s} ${i} V${n}`,...l(.24)}),[[r+14,i+14,1,1],[e-s-14,i+14,-1,1],[r+14,n-14,1,-1],[e-s-14,n-14,-1,-1]].map(([u,d,f,p],g)=>E.jsx("path",{d:`M${u} ${d+16*p} V${d} H${u+16*f}`,...l(.4+g*.04),className:"intro-bridge__draw intro-bridge__tick"},g))]}),E.jsxs(Ve.div,{className:"intro-bridge__stage",style:{left:r,top:i,width:o,height:a},initial:{opacity:0},animate:{opacity:1},transition:{duration:.5,delay:.25,ease:Tt.cut},children:[E.jsxs("div",{className:"intro-bridge__title",children:[E.jsx(Wa,{text:"Seonghun.Lee",start:.3,duration:.85,className:"intro-bridge__name"}),E.jsx(Wa,{text:"Portfolio",start:.55,duration:.7,className:"intro-bridge__sub"})]}),E.jsx("style",{children:`.intro-bridge__name { font-size: ${c}px; } .intro-bridge__sub { font-size: ${Math.round(c*.32)}px; }`})]})]})},Zm=(t,e)=>t+e*ZO,zw=0,Bw=Zm(zw,wa),Vw=Zm(Bw,wa),Ei={name:{delay:zw,duration:wa,y:16},careers:{delay:Bw,duration:wa,y:12},grid:{y:18},hint:{duration:wa,y:8}},Hw=1,Gw=.048,JO=t=>{const e=Math.floor(t/rs),n=t%rs;return Vw+(e+n)*Gw},ez=()=>{const t=mp-1+rs-1,e=Vw+t*Gw;return Zm(e,Hw)},oc=(t,e,n)=>({duration:e*n,delay:t*n,ease:gp}),tz=[{label:"사모펀드&IR컨설팅",role:"시각디자인 총괄",period:"2023~現"},{label:"Web UI/UX & 마케팅회사",role:"영상팀장",period:"2020~2023"},{label:"포스트프로덕션",role:"2D TD · 2D 팀장",period:"2012~2019"}],nz=["다양한 프로젝트 경험 · TVCF, VIRAL, M/V","긍정적 사고 · 원활한 커뮤니케이션 · 노력형","내 친구는 ADOBE · 책임감 · 일에 대한 열정","영상·시각디자인 총괄 · 팀 리딩 · 외주 관리","키 비주얼 · 인포그래픽 · 웹 랜딩페이지","Clio · NYF · ADFEST 수상작 · TVCF 116편 이상","생성형 AI · ComfyUI · 바이브코딩","AFTER EFFECTS · FLAME · CINEMA 4D","IR활동지원 · 라이브이벤트 · DAVINCI RESOLVE"],iz=({text:t})=>{const e=P.useRef(null);P.useLayoutEffect(()=>{var s;const i=()=>{const o=e.current;if(!o)return;const a=o.clientWidth;if(a<=0)return;o.style.fontSize="";const l=getComputedStyle(o);let c=parseFloat(l.fontSize)||16;const u=c*.88,d=c*1.62,f=()=>{const p=o.querySelectorAll(".intro-screen__keywords-char");let g=0;return p.forEach(y=>{g+=y.getBoundingClientRect().width}),g};for(o.style.fontSize=`${c}px`;f()<=a&&c<d;)c+=.25,o.style.fontSize=`${c}px`;for(;f()>a&&c>u;)c-=.25,o.style.fontSize=`${c}px`};i(),(s=document.fonts)==null||s.ready.then(i).catch(()=>{});const r=new ResizeObserver(i);return e.current&&r.observe(e.current),window.addEventListener("resize",i),()=>{r.disconnect(),window.removeEventListener("resize",i)}},[t]);const n=P.useMemo(()=>[...t].map(i=>i===" "?" ":i),[t]);return E.jsx("p",{ref:e,className:"intro-screen__keywords-line","aria-label":t,children:n.map((i,r)=>E.jsx("span",{className:"intro-screen__keywords-char","aria-hidden":"true",children:i},`${i}-${r}`))})},rz=({onContinue:t,onPrepare:e,returnFrom:n=null,onRevealChrome:i,exitFadeMs:r=480})=>{const s=P.useRef(null),[o,a]=P.useState(!1),l=P.useRef([]),[c,u]=P.useState(!1),[d,f]=P.useState(null),[p,g]=P.useState(null),[y,m]=P.useState(()=>n!==null&&typeof window<"u"&&window.innerWidth>=as),[h,x]=P.useState(null),[v,_]=P.useState(()=>Array.from({length:rs*mp},()=>{const k=.45+Math.random()*.7;return{outline:k,tick:k+.16+Math.random()*.24}}));P.useLayoutEffect(()=>{if(!y)return;if(n&&n.length>0){const U=[],j=[...v];n.forEach(({index:Y,...$})=>{const ae=l.current[Y];if(!ae)return;const Ce=ae.getBoundingClientRect(),Q=Math.random()*.2,re=.1+Q+.85;j[Y]={outline:null,tick:re+.05},U.push({from:$,to:{left:Ce.left,top:Ce.top,width:Ce.width,height:Ce.height},delay:Q,fadeAt:re+.31})}),_(j),x(U)}const k=window.setTimeout(()=>m(!1),2300);return()=>window.clearTimeout(k)},[]);const D=Ro(),M=D.reduced?0:1,[b,R]=P.useState(()=>typeof window<"u"&&window.innerWidth<as);P.useEffect(()=>{const k=()=>R(window.innerWidth<as);return window.addEventListener("resize",k),()=>window.removeEventListener("resize",k)},[]);const S=P.useCallback(k=>{const U=[...document.querySelectorAll("[data-thumb-slot]")].map(Y=>({r:Y.getBoundingClientRect(),index:Number(Y.dataset.thumbSlot)})).filter(({r:Y})=>Y.width>0&&Y.top>=k.headerH-1&&Y.top<k.vh).sort((Y,$)=>Y.r.top-$.r.top).map(({r:Y,index:$})=>({left:Y.left,top:Y.top,width:Y.width,height:Y.height,index:$}));if(U.length>0)return U;const j=Math.max(1,Math.floor((k.vh-k.headerH-k.pad)/(k.thumb+k.gap))+1);return Array.from({length:j},(Y,$)=>({left:k.pad,top:k.headerH+k.pad+$*(k.thumb+k.gap),width:k.thumb,height:k.thumb,index:$}))},[]),w=P.useCallback(()=>{if(!(o||c)){if(!b){if(D.reduced){t();return}e==null||e(),u(!0);const k=Fw();g(k),window.setTimeout(()=>{const U=S(k),j=[];U.forEach(({index:Y,...$})=>{const ae=l.current[Y];if(!ae)return;const Ce=ae.getBoundingClientRect();j.push({from:{left:Ce.left,top:Ce.top,width:Ce.width,height:Ce.height},to:$,delay:Math.random()*.3})}),f(j)},90),window.setTimeout(t,Iw);return}a(!0),window.setTimeout(()=>{i==null||i(),t()},r)}},[o,c,b,r,t,e,i,D.reduced,S]),A=P.useMemo(()=>Sa.map(k=>k.thumbnail||k.image).filter(k=>!!k),[]),I=P.useMemo(()=>{if(A.length===0)return[];const k=hf*qO,U=[];for(;U.length<k;)U.push(...A);return U.slice(0,k)},[A]),N=P.useMemo(()=>{if(A.length===0)return[];const k=rs*mp,U=[];for(;U.length<k;)U.push(...A);return U.slice(0,k)},[A]);P.useEffect(()=>{if(o)return;const k=j=>{(j.key==="Enter"||j.key===" "||j.key==="ArrowDown"||j.key==="Escape")&&(j.preventDefault(),w())},U=j=>{j.deltaY>20&&w()};return window.addEventListener("keydown",k),window.addEventListener("wheel",U,{passive:!0}),()=>{window.removeEventListener("keydown",k),window.removeEventListener("wheel",U)}},[o,w]);const z=k=>{if(!s.current||o)return;const U=k.changedTouches[0].clientY-s.current.y;s.current=null,U<-30&&w()},G={"--phi":Ow,"--u":"clamp(0.95rem, 1.15vw, 1.35rem)","--name":"calc(var(--u) * var(--phi) * var(--phi) * var(--phi))","--hint":"calc(var(--u) / var(--phi))","--gap":"calc(var(--u) * var(--phi))","--gap-sm":"calc(var(--u) * 0.618)"},O={top:0,bottom:0,left:`calc(${KO}% + var(--intro-content-shift))`,right:"2.5rem"};return E.jsxs(Ve.div,{className:`intro-screen fixed inset-0 z-[150] cursor-pointer overflow-hidden h-[100dvh] min-[1024px]:h-auto min-[1024px]:overflow-hidden${c?" is-leaving":""}${y?" is-returning":""}`,initial:{opacity:1},exit:{opacity:0},transition:D.t(.55,Tt.panel),onClick:w,onTouchStart:k=>{b&&(s.current={y:k.touches[0].clientY})},onTouchEnd:k=>{b&&z(k)},role:"button",tabIndex:0,"aria-label":"소개를 닫고 포트폴리오 보기",style:G,children:[E.jsx("div",{className:"intro-screen__mobile intro-screen--fade-shell min-[1024px]:hidden flex flex-col h-full bg-[#fafafa]",children:E.jsx(Ve.div,{className:"intro-screen__fade-content w-full h-full flex flex-col",animate:{opacity:o?0:1},transition:D.t(r/1e3,Tt.cut),children:E.jsxs("div",{className:"intro-screen__body intro-screen__body--immersive flex flex-1 min-h-0 flex-col bg-black",children:[E.jsx("div",{className:"intro-screen__hero relative min-h-0",children:E.jsxs("div",{className:"intro-screen__layer-stack absolute inset-0",children:[E.jsx("div",{className:"intro-screen__keywords absolute inset-0 z-0","aria-hidden":!0,children:nz.map(k=>E.jsx(iz,{text:k},k))}),E.jsx("img",{src:VO,alt:"",className:"intro-screen__layer intro-screen__person pointer-events-none select-none",draggable:!1})]})}),E.jsx(Ve.div,{className:"intro-screen__grid-section min-h-0",initial:{opacity:0},animate:{opacity:1},transition:D.t(.55,Tt.cut,.25),children:E.jsx("div",{className:"intro-screen__grid grid w-full",style:{gridTemplateColumns:`repeat(${hf}, minmax(0, 1fr))`},children:I.map((k,U)=>E.jsx("div",{className:"intro-screen__grid-cell overflow-hidden bg-neutral-900 min-h-0",children:E.jsx("img",{src:k,alt:"",className:"w-full h-full object-cover",loading:U<hf*3?"eager":"lazy",draggable:!1})},`mo-grid-${k}-${U}`))})})]})})}),E.jsxs("div",{className:"hidden min-[1024px]:block absolute inset-0",children:[E.jsx("img",{src:BO,alt:"",className:"intro-fadeout intro-fadeout--slow absolute inset-0 w-full h-full object-cover pointer-events-none select-none",style:{objectPosition:"left center"},draggable:!1}),E.jsx(Rw,{className:"intro-screen__field"}),p&&E.jsx(QO,{geo:p}),h==null?void 0:h.map((k,U)=>E.jsx(Ve.div,{className:"intro-flybox",initial:{...k.from,opacity:1},animate:{...k.to,opacity:0},transition:{duration:.85,delay:.1+k.delay,ease:Tt.cut,opacity:{duration:.12,delay:k.fadeAt}}},`back-${U}`)),d==null?void 0:d.map((k,U)=>E.jsx(Ve.div,{className:"intro-flybox",initial:{...k.from,opacity:0},animate:{...k.to,opacity:1},transition:{duration:.85,delay:k.delay,ease:Tt.cut,opacity:{duration:.15,delay:k.delay}}},U)),E.jsx("div",{className:"relative z-10 w-full h-full",children:E.jsxs("div",{className:"intro-screen__content absolute flex flex-col justify-center text-left",style:O,children:[E.jsx(Ve.h1,{className:"intro-fadeout font-bold leading-none text-black shrink-0",style:{fontSize:"var(--name)",marginBottom:"var(--gap)"},initial:y?!1:{opacity:0,y:Ei.name.y},animate:{opacity:1,y:0},transition:oc(Ei.name.delay,Ei.name.duration,M),children:y?E.jsx(Wa,{text:"이성훈",start:.4,duration:.75}):"이성훈"}),E.jsx(Ve.ul,{className:"intro-fadeout text-black shrink-0 space-y-1",style:{fontSize:"calc(var(--u) * var(--phi))",marginBottom:"var(--gap)"},initial:{opacity:0,y:Ei.careers.y},animate:{opacity:1,y:0},transition:y?{duration:.5,delay:.6,ease:gp}:oc(Ei.careers.delay,Ei.careers.duration,M),children:tz.map(k=>E.jsxs("li",{className:"flex flex-wrap items-baseline gap-x-2 leading-snug",children:[E.jsx("span",{className:"font-medium",children:k.label}),E.jsx("span",{children:k.role}),E.jsx("span",{className:"text-gray-600",children:k.period})]},`${k.label}-${k.period}`))}),E.jsx("div",{className:"intro-screen__grid-wrap w-full min-h-0",children:E.jsx("div",{className:"intro-screen__grid grid overflow-hidden w-[90%]",style:{gridTemplateColumns:`repeat(${rs}, minmax(0, 1fr))`,gap:"calc(var(--u) * 0.12)"},children:N.map((k,U)=>{var j,Y,$;return E.jsx(Ve.div,{ref:ae=>{l.current[U]=ae},className:`intro-screen__grid-cell overflow-hidden bg-neutral-300 min-h-0 w-full${y&&((j=v[U])==null?void 0:j.outline)===null?" is-sourced":""}`,style:y?{aspectRatio:"16 / 10","--outline-at":`${((Y=v[U])==null?void 0:Y.outline)??0}s`,"--tick-delay":`${(($=v[U])==null?void 0:$.tick)??.8}s`}:{aspectRatio:"16 / 10"},initial:y?!1:{opacity:0,y:Ei.grid.y},animate:c?{opacity:0,y:0}:{opacity:1,y:0},transition:c?{duration:.25,ease:Tt.cut}:oc(JO(U),Hw,M),children:E.jsx("img",{src:k,alt:"",className:"w-full h-full object-cover",loading:U<rs*2?"eager":"lazy",draggable:!1})},`${k}-${U}`)})})}),E.jsx(Ve.p,{className:"intro-fadeout intro-screen__hint text-black shrink-0",style:{fontSize:"var(--hint)",marginTop:"var(--gap-sm)"},initial:{opacity:0,y:Ei.hint.y},animate:{opacity:.5,y:0},transition:y?{duration:.5,delay:1.3,ease:gp}:oc(ez(),Ei.hint.duration,M),children:"클릭하거나 스크롤하면 포트폴리오로 이어집니다"})]})})]})]})},Kx={type:"spring",bounce:0,duration:.9},sz=({onClose:t})=>{const e=Co(),n=i=>({initial:e?{opacity:0}:{opacity:0,y:28},animate:{opacity:1,y:0},transition:{...Kx,delay:i}});return E.jsxs(Ve.div,{className:"ending fixed inset-0 z-[100] bg-white text-[#101215] select-none cursor-default",role:"dialog","aria-label":"발표 마침",initial:{opacity:0},animate:{opacity:1,transition:{duration:.5,ease:"easeOut"}},exit:{opacity:0,transition:{duration:.35,ease:"easeOut"}},onClick:t,children:[E.jsx("style",{children:`
        .ending {
          --ink: #101215;
          --ink-2: #5b626a;
          --ink-3: #949aa1;
          --rule: #e2e6ea;
          --now: #e4372b;
          font-family: 'Pretendard', -apple-system, BlinkMacSystemFont, system-ui, 'Apple SD Gothic Neo', 'Noto Sans KR', sans-serif;
        }

        .ending-stage {
          position: absolute;
          inset: 0;
          display: grid;
          grid-template-rows: 1fr auto 1fr;
          padding-inline: clamp(2rem, 8vw, 9rem);
        }

        .ending-main {
          grid-row: 2;
          display: grid;
          row-gap: clamp(1.25rem, 2.6vh, 2rem);
        }

        .ending-kicker {
          display: flex;
          align-items: center;
          gap: 0.6rem;
          margin: 0;
          font-size: clamp(0.85rem, 1.05vw, 1.15rem);
          font-weight: 500;
          letter-spacing: 0.08em;
          color: var(--ink-3);
        }

        .ending-dot {
          inline-size: 7px;
          block-size: 7px;
          border-radius: 50%;
          background: var(--now);
          flex: none;
        }

        .ending-title {
          margin: 0;
          font-size: clamp(4.5rem, 11.5vw, 11rem);
          font-weight: 700;
          line-height: 0.95;
          letter-spacing: -0.045em;
          color: var(--ink);
        }

        .ending-rule {
          block-size: 1px;
          background: var(--ink);
          transform-origin: 0 50%;
        }

        .ending-foot {
          display: flex;
          flex-wrap: wrap;
          align-items: baseline;
          justify-content: space-between;
          gap: 0.75rem 2rem;
        }

        .ending-name {
          margin: 0;
          font-size: clamp(1.25rem, 1.9vw, 2rem);
          font-weight: 600;
          letter-spacing: -0.02em;
          color: var(--ink);
        }


        .ending-contact {
          margin: 0;
          display: flex;
          gap: 1.4rem;
          font-size: clamp(0.95rem, 1.15vw, 1.3rem);
          font-variant-numeric: tabular-nums;
          color: var(--ink-2);
        }

      `}),E.jsx("div",{className:"ending-stage",children:E.jsxs("div",{className:"ending-main",children:[E.jsx(Ve.h1,{className:"ending-title",...n(.22),children:"Thank you."}),E.jsx(Ve.div,{className:"ending-rule",initial:{scaleX:0},animate:{scaleX:1},transition:{...Kx,duration:1.1,delay:.5}}),E.jsxs(Ve.div,{className:"ending-foot",...n(.7),children:[E.jsx("p",{className:"ending-name",children:"이성훈"}),E.jsxs("p",{className:"ending-contact",children:[E.jsx("span",{children:Ux.phone}),E.jsx("span",{children:Ux.email})]})]})]})})]})},qx={Digit1:"1",Digit2:"34",Digit3:"35-1",Digit4:"60"},Zx=()=>{const t=window.location.hash.replace("#","");return t==="contact"||t==="about"?"contact":"works"};function oz(){const[t,e]=P.useState(!1),[n,i]=P.useState(!0),[r,s]=P.useState(null),[o,a]=P.useState(Zx),[l,c]=P.useState(!1),[u,d]=P.useState(()=>Zx()==="works"),[f,p]=P.useState(null),[g,y]=P.useState(!1),[m,h]=P.useState(!1),x=P.useRef(!1);x.current=m;const[v,_]=P.useState(()=>typeof window<"u"&&window.innerWidth<as),D=P.useRef(null),M=P.useRef(null),b=0,R=520,S=480,w=b,A=R+80,I=500,N=A+I+120,z=N+480,G=0,O=2e3,k=200,U=G+O+500,j=U+480,[Y,$]=P.useState(!1),ae=Y&&!v?Iw:0,Ce=(v?A:G)+ae,Q=v?I:O,re=v?w:k,fe=ae?ae+900:v?N:U,le=v?z:j,Re=P.useRef(!1),Ue=P.useCallback(()=>{e(!0)},[]),[Fe,se]=P.useState(null),pe=P.useRef(!1),ke=P.useCallback((X,de)=>{if(!pe.current){if(window.innerWidth<as||window.matchMedia("(prefers-reduced-motion: reduce)").matches){de();return}pe.current=!0,se({target:X,id:Date.now()}),window.setTimeout(de,Nw),window.setTimeout(()=>{se(null),pe.current=!1},jO)}},[]),F=X=>{X!==o&&ke(X==="works"?"works":"contact",()=>{a(X),window.history.replaceState(null,"",`#${X}`),window.scrollTo(0,0)})},Ne=P.useCallback(()=>{const X=M.current;if(!X)return;const de=Math.round((Date.now()-X.startedAt)/1e3);de>=1&&sL(X.project,de,X.method),M.current=null},[]),Le=P.useCallback((X,de="initial")=>{Ne(),s(X),D.current&&(clearTimeout(D.current),D.current=null),X&&(M.current={project:X,startedAt:Date.now(),method:de},D.current=setTimeout(()=>{rL(X,de)},1e3))},[Ne]);P.useEffect(()=>{window.scrollTo(0,0),o!=="works"&&Ne()},[o,Ne]),P.useEffect(()=>{const X=()=>{var ue;if(document.visibilityState==="hidden"){Ne();return}r&&(M.current={project:r,startedAt:Date.now(),method:((ue=M.current)==null?void 0:ue.method)??"initial"})},de=()=>Ne();return document.addEventListener("visibilitychange",X),window.addEventListener("pagehide",de),()=>{document.removeEventListener("visibilitychange",X),window.removeEventListener("pagehide",de)}},[r,Ne]),P.useEffect(()=>{t&&iL(o)},[t,o]),P.useEffect(()=>{if(t)return uL(3e4)},[t]);const Oe=P.useCallback(()=>{qe(null),d(!1),y(!1)},[]),[Me,qe]=P.useState(null),Ee=P.useCallback(()=>{Ne(),a("works"),window.history.replaceState(null,"","#works"),window.scrollTo(0,0),y(!1),Re.current=!1,c(!1),$(!1),d(!0)},[Ne]),L=P.useCallback(X=>{Ne(),h(!1),d(!1),y(!1),Re.current=!0,c(!0),a("works"),p(de=>({id:X,request:((de==null?void 0:de.request)??0)+1})),window.history.replaceState(null,"","#works")},[Ne]),T=P.useRef(!1);P.useEffect(()=>{if(!t||T.current)return;T.current=!0;const X=new URLSearchParams(window.location.search).get("work");X&&Sa.some(de=>de.id===X)&&L(X)},[t,L]);const W=!v||!u||g,te=!u||v||Y,ie=!l;return P.useEffect(()=>{const X=()=>_(window.innerWidth<as);return window.addEventListener("resize",X),()=>window.removeEventListener("resize",X)},[]),P.useEffect(()=>{if(!(!t||u)){if(o==="works"){if(Re.current){c(!0);return}c(!1);const X=setTimeout(()=>{Re.current=!0,c(!0),$(!1)},le);return()=>clearTimeout(X)}c(!0)}},[t,u,o,le]),P.useEffect(()=>{const X=()=>document.fullscreenElement??document.webkitFullscreenElement??null,de=()=>{const J=document.documentElement,ve=J.requestFullscreen??J.webkitRequestFullscreen;ve&&ve.call(J)},ue=()=>{const J=document,ve=J.exitFullscreen??J.webkitExitFullscreen;ve&&ve.call(J)},ge=()=>{const J=document.activeElement;return J instanceof HTMLElement&&(J.isContentEditable||/^(input|textarea|select)$/i.test(J.tagName))},Ie=J=>{if(J.shiftKey&&J.code in qx&&!J.metaKey&&!J.ctrlKey&&!J.altKey){if(ge())return;J.preventDefault(),L(qx[J.code]);return}if(J.shiftKey&&J.code==="Backquote"&&!J.metaKey&&!J.ctrlKey&&!J.altKey){if(ge())return;J.preventDefault(),h(!1),Ee();return}if(J.shiftKey&&J.code==="Digit5"&&!J.metaKey&&!J.ctrlKey&&!J.altKey){if(ge())return;J.preventDefault(),h(ve=>!ve);return}if(J.key==="Escape"&&x.current){J.preventDefault(),h(!1);return}if(J.key==="Enter"&&(J.metaKey||J.ctrlKey)){J.preventDefault(),X()?ue():de();return}J.key==="Escape"&&X()&&ue()};return window.addEventListener("keydown",Ie),()=>window.removeEventListener("keydown",Ie)},[L,Ee]),P.useEffect(()=>()=>{D.current&&clearTimeout(D.current)},[]),E.jsxs("div",{className:"min-h-screen bg-white",children:[n&&E.jsx(zO,{projects:Sa,onBuffered:Ue,onGone:()=>i(!1)}),E.jsx(ei,{children:t&&u&&E.jsx(rz,{exitFadeMs:S,onContinue:Oe,onPrepare:()=>$(!0),returnFrom:Me,onRevealChrome:()=>y(!0)},"person-intro")}),t&&te&&E.jsxs(E.Fragment,{children:[E.jsx(hL,{onSectionChange:F,onHomeClick:()=>{var ge;if(v){Ee();return}const X=window.innerHeight,de=((ge=document.querySelector("header"))==null?void 0:ge.getBoundingClientRect().bottom)??0,ue=[...document.querySelectorAll("[data-thumb-slot]")].map(Ie=>({r:Ie.getBoundingClientRect(),index:Number(Ie.dataset.thumbSlot)})).filter(({r:Ie})=>Ie.width>0&&Ie.top>=de-2&&Ie.top<X).sort((Ie,J)=>Ie.r.top-J.r.top).map(({r:Ie,index:J})=>({left:Ie.left,top:Ie.top,width:Ie.width,height:Ie.height,index:J}));qe(ue),Ee()},isIntro:ie,introDelayMs:b,introDurationMs:R,isMobile:v,chromeRevealed:v?o!=="works"||W:!0}),o==="works"&&te&&E.jsxs(E.Fragment,{children:[E.jsx(vL,{projects:Sa,onProjectChange:Le,presentationTarget:f,isIntro:ie,introMaskDelayMs:Ce,introMaskDurationMs:Q,introSidebarDelayMs:re,introSidebarDurationMs:R,chromeRevealed:W,isMobileLayout:v,thumbTickInMs:ae?ae+60:void 0}),E.jsx(AL,{activeProject:r,isIntro:ie,introDelayMs:fe,introDurationMs:480,chromeRevealed:W,isMobile:v})]}),!u&&o==="about"&&E.jsx(CL,{}),!u&&o==="contact"&&E.jsx(kO,{})]}),E.jsx(ei,{children:Fe&&E.jsx(YO,{target:Fe.target},Fe.id)}),E.jsx(ei,{children:m&&E.jsx(sz,{onClose:()=>h(!1)},"ending")})]})}const Qx=sessionStorage.getItem("spa:redirect");Qx&&(sessionStorage.removeItem("spa:redirect"),window.history.replaceState(null,"",Qx));const az="/Portfolio-HUUUUUN/".replace(/\/$/,"");pf.createRoot(document.getElementById("root")).render(E.jsx(hu.StrictMode,{children:E.jsx(cT,{basename:az,children:E.jsx(oT,{children:E.jsx(_S,{path:"*",element:E.jsx(oz,{})})})})}));
