(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const o of document.querySelectorAll('link[rel="modulepreload"]'))r(o);new MutationObserver(o=>{for(const c of o)if(c.type==="childList")for(const d of c.addedNodes)d.tagName==="LINK"&&d.rel==="modulepreload"&&r(d)}).observe(document,{childList:!0,subtree:!0});function n(o){const c={};return o.integrity&&(c.integrity=o.integrity),o.referrerPolicy&&(c.referrerPolicy=o.referrerPolicy),o.crossOrigin==="use-credentials"?c.credentials="include":o.crossOrigin==="anonymous"?c.credentials="omit":c.credentials="same-origin",c}function r(o){if(o.ep)return;o.ep=!0;const c=n(o);fetch(o.href,c)}})();var bu={exports:{}},za={},Tu={exports:{}},gt={};/**
 * @license React
 * react.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var zp;function y0(){if(zp)return gt;zp=1;var s=Symbol.for("react.element"),e=Symbol.for("react.portal"),n=Symbol.for("react.fragment"),r=Symbol.for("react.strict_mode"),o=Symbol.for("react.profiler"),c=Symbol.for("react.provider"),d=Symbol.for("react.context"),f=Symbol.for("react.forward_ref"),p=Symbol.for("react.suspense"),x=Symbol.for("react.memo"),_=Symbol.for("react.lazy"),S=Symbol.iterator;function y(O){return O===null||typeof O!="object"?null:(O=S&&O[S]||O["@@iterator"],typeof O=="function"?O:null)}var M={isMounted:function(){return!1},enqueueForceUpdate:function(){},enqueueReplaceState:function(){},enqueueSetState:function(){}},E=Object.assign,w={};function v(O,ae,Ae){this.props=O,this.context=ae,this.refs=w,this.updater=Ae||M}v.prototype.isReactComponent={},v.prototype.setState=function(O,ae){if(typeof O!="object"&&typeof O!="function"&&O!=null)throw Error("setState(...): takes an object of state variables to update or a function which returns an object of state variables.");this.updater.enqueueSetState(this,O,ae,"setState")},v.prototype.forceUpdate=function(O){this.updater.enqueueForceUpdate(this,O,"forceUpdate")};function g(){}g.prototype=v.prototype;function C(O,ae,Ae){this.props=O,this.context=ae,this.refs=w,this.updater=Ae||M}var L=C.prototype=new g;L.constructor=C,E(L,v.prototype),L.isPureReactComponent=!0;var N=Array.isArray,V=Object.prototype.hasOwnProperty,D={current:null},U={key:!0,ref:!0,__self:!0,__source:!0};function B(O,ae,Ae){var se,fe={},Me=null,ye=null;if(ae!=null)for(se in ae.ref!==void 0&&(ye=ae.ref),ae.key!==void 0&&(Me=""+ae.key),ae)V.call(ae,se)&&!U.hasOwnProperty(se)&&(fe[se]=ae[se]);var Ce=arguments.length-2;if(Ce===1)fe.children=Ae;else if(1<Ce){for(var Ie=Array(Ce),Ye=0;Ye<Ce;Ye++)Ie[Ye]=arguments[Ye+2];fe.children=Ie}if(O&&O.defaultProps)for(se in Ce=O.defaultProps,Ce)fe[se]===void 0&&(fe[se]=Ce[se]);return{$$typeof:s,type:O,key:Me,ref:ye,props:fe,_owner:D.current}}function P(O,ae){return{$$typeof:s,type:O.type,key:ae,ref:O.ref,props:O.props,_owner:O._owner}}function T(O){return typeof O=="object"&&O!==null&&O.$$typeof===s}function j(O){var ae={"=":"=0",":":"=2"};return"$"+O.replace(/[=:]/g,function(Ae){return ae[Ae]})}var re=/\/+/g;function Q(O,ae){return typeof O=="object"&&O!==null&&O.key!=null?j(""+O.key):ae.toString(36)}function ce(O,ae,Ae,se,fe){var Me=typeof O;(Me==="undefined"||Me==="boolean")&&(O=null);var ye=!1;if(O===null)ye=!0;else switch(Me){case"string":case"number":ye=!0;break;case"object":switch(O.$$typeof){case s:case e:ye=!0}}if(ye)return ye=O,fe=fe(ye),O=se===""?"."+Q(ye,0):se,N(fe)?(Ae="",O!=null&&(Ae=O.replace(re,"$&/")+"/"),ce(fe,ae,Ae,"",function(Ye){return Ye})):fe!=null&&(T(fe)&&(fe=P(fe,Ae+(!fe.key||ye&&ye.key===fe.key?"":(""+fe.key).replace(re,"$&/")+"/")+O)),ae.push(fe)),1;if(ye=0,se=se===""?".":se+":",N(O))for(var Ce=0;Ce<O.length;Ce++){Me=O[Ce];var Ie=se+Q(Me,Ce);ye+=ce(Me,ae,Ae,Ie,fe)}else if(Ie=y(O),typeof Ie=="function")for(O=Ie.call(O),Ce=0;!(Me=O.next()).done;)Me=Me.value,Ie=se+Q(Me,Ce++),ye+=ce(Me,ae,Ae,Ie,fe);else if(Me==="object")throw ae=String(O),Error("Objects are not valid as a React child (found: "+(ae==="[object Object]"?"object with keys {"+Object.keys(O).join(", ")+"}":ae)+"). If you meant to render a collection of children, use an array instead.");return ye}function Y(O,ae,Ae){if(O==null)return O;var se=[],fe=0;return ce(O,se,"","",function(Me){return ae.call(Ae,Me,fe++)}),se}function K(O){if(O._status===-1){var ae=O._result;ae=ae(),ae.then(function(Ae){(O._status===0||O._status===-1)&&(O._status=1,O._result=Ae)},function(Ae){(O._status===0||O._status===-1)&&(O._status=2,O._result=Ae)}),O._status===-1&&(O._status=0,O._result=ae)}if(O._status===1)return O._result.default;throw O._result}var G={current:null},F={transition:null},ee={ReactCurrentDispatcher:G,ReactCurrentBatchConfig:F,ReactCurrentOwner:D};function ne(){throw Error("act(...) is not supported in production builds of React.")}return gt.Children={map:Y,forEach:function(O,ae,Ae){Y(O,function(){ae.apply(this,arguments)},Ae)},count:function(O){var ae=0;return Y(O,function(){ae++}),ae},toArray:function(O){return Y(O,function(ae){return ae})||[]},only:function(O){if(!T(O))throw Error("React.Children.only expected to receive a single React element child.");return O}},gt.Component=v,gt.Fragment=n,gt.Profiler=o,gt.PureComponent=C,gt.StrictMode=r,gt.Suspense=p,gt.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED=ee,gt.act=ne,gt.cloneElement=function(O,ae,Ae){if(O==null)throw Error("React.cloneElement(...): The argument must be a React element, but you passed "+O+".");var se=E({},O.props),fe=O.key,Me=O.ref,ye=O._owner;if(ae!=null){if(ae.ref!==void 0&&(Me=ae.ref,ye=D.current),ae.key!==void 0&&(fe=""+ae.key),O.type&&O.type.defaultProps)var Ce=O.type.defaultProps;for(Ie in ae)V.call(ae,Ie)&&!U.hasOwnProperty(Ie)&&(se[Ie]=ae[Ie]===void 0&&Ce!==void 0?Ce[Ie]:ae[Ie])}var Ie=arguments.length-2;if(Ie===1)se.children=Ae;else if(1<Ie){Ce=Array(Ie);for(var Ye=0;Ye<Ie;Ye++)Ce[Ye]=arguments[Ye+2];se.children=Ce}return{$$typeof:s,type:O.type,key:fe,ref:Me,props:se,_owner:ye}},gt.createContext=function(O){return O={$$typeof:d,_currentValue:O,_currentValue2:O,_threadCount:0,Provider:null,Consumer:null,_defaultValue:null,_globalName:null},O.Provider={$$typeof:c,_context:O},O.Consumer=O},gt.createElement=B,gt.createFactory=function(O){var ae=B.bind(null,O);return ae.type=O,ae},gt.createRef=function(){return{current:null}},gt.forwardRef=function(O){return{$$typeof:f,render:O}},gt.isValidElement=T,gt.lazy=function(O){return{$$typeof:_,_payload:{_status:-1,_result:O},_init:K}},gt.memo=function(O,ae){return{$$typeof:x,type:O,compare:ae===void 0?null:ae}},gt.startTransition=function(O){var ae=F.transition;F.transition={};try{O()}finally{F.transition=ae}},gt.unstable_act=ne,gt.useCallback=function(O,ae){return G.current.useCallback(O,ae)},gt.useContext=function(O){return G.current.useContext(O)},gt.useDebugValue=function(){},gt.useDeferredValue=function(O){return G.current.useDeferredValue(O)},gt.useEffect=function(O,ae){return G.current.useEffect(O,ae)},gt.useId=function(){return G.current.useId()},gt.useImperativeHandle=function(O,ae,Ae){return G.current.useImperativeHandle(O,ae,Ae)},gt.useInsertionEffect=function(O,ae){return G.current.useInsertionEffect(O,ae)},gt.useLayoutEffect=function(O,ae){return G.current.useLayoutEffect(O,ae)},gt.useMemo=function(O,ae){return G.current.useMemo(O,ae)},gt.useReducer=function(O,ae,Ae){return G.current.useReducer(O,ae,Ae)},gt.useRef=function(O){return G.current.useRef(O)},gt.useState=function(O){return G.current.useState(O)},gt.useSyncExternalStore=function(O,ae,Ae){return G.current.useSyncExternalStore(O,ae,Ae)},gt.useTransition=function(){return G.current.useTransition()},gt.version="18.3.1",gt}var Up;function Kd(){return Up||(Up=1,Tu.exports=y0()),Tu.exports}/**
 * @license React
 * react-jsx-runtime.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var kp;function S0(){if(kp)return za;kp=1;var s=Kd(),e=Symbol.for("react.element"),n=Symbol.for("react.fragment"),r=Object.prototype.hasOwnProperty,o=s.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED.ReactCurrentOwner,c={key:!0,ref:!0,__self:!0,__source:!0};function d(f,p,x){var _,S={},y=null,M=null;x!==void 0&&(y=""+x),p.key!==void 0&&(y=""+p.key),p.ref!==void 0&&(M=p.ref);for(_ in p)r.call(p,_)&&!c.hasOwnProperty(_)&&(S[_]=p[_]);if(f&&f.defaultProps)for(_ in p=f.defaultProps,p)S[_]===void 0&&(S[_]=p[_]);return{$$typeof:e,type:f,key:y,ref:M,props:S,_owner:o.current}}return za.Fragment=n,za.jsx=d,za.jsxs=d,za}var Fp;function M0(){return Fp||(Fp=1,bu.exports=S0()),bu.exports}var u=M0(),xe=Kd(),cl={},Au={exports:{}},Dn={},Cu={exports:{}},Ru={};/**
 * @license React
 * scheduler.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var Op;function E0(){return Op||(Op=1,(function(s){function e(F,ee){var ne=F.length;F.push(ee);e:for(;0<ne;){var O=ne-1>>>1,ae=F[O];if(0<o(ae,ee))F[O]=ee,F[ne]=ae,ne=O;else break e}}function n(F){return F.length===0?null:F[0]}function r(F){if(F.length===0)return null;var ee=F[0],ne=F.pop();if(ne!==ee){F[0]=ne;e:for(var O=0,ae=F.length,Ae=ae>>>1;O<Ae;){var se=2*(O+1)-1,fe=F[se],Me=se+1,ye=F[Me];if(0>o(fe,ne))Me<ae&&0>o(ye,fe)?(F[O]=ye,F[Me]=ne,O=Me):(F[O]=fe,F[se]=ne,O=se);else if(Me<ae&&0>o(ye,ne))F[O]=ye,F[Me]=ne,O=Me;else break e}}return ee}function o(F,ee){var ne=F.sortIndex-ee.sortIndex;return ne!==0?ne:F.id-ee.id}if(typeof performance=="object"&&typeof performance.now=="function"){var c=performance;s.unstable_now=function(){return c.now()}}else{var d=Date,f=d.now();s.unstable_now=function(){return d.now()-f}}var p=[],x=[],_=1,S=null,y=3,M=!1,E=!1,w=!1,v=typeof setTimeout=="function"?setTimeout:null,g=typeof clearTimeout=="function"?clearTimeout:null,C=typeof setImmediate<"u"?setImmediate:null;typeof navigator<"u"&&navigator.scheduling!==void 0&&navigator.scheduling.isInputPending!==void 0&&navigator.scheduling.isInputPending.bind(navigator.scheduling);function L(F){for(var ee=n(x);ee!==null;){if(ee.callback===null)r(x);else if(ee.startTime<=F)r(x),ee.sortIndex=ee.expirationTime,e(p,ee);else break;ee=n(x)}}function N(F){if(w=!1,L(F),!E)if(n(p)!==null)E=!0,K(V);else{var ee=n(x);ee!==null&&G(N,ee.startTime-F)}}function V(F,ee){E=!1,w&&(w=!1,g(B),B=-1),M=!0;var ne=y;try{for(L(ee),S=n(p);S!==null&&(!(S.expirationTime>ee)||F&&!j());){var O=S.callback;if(typeof O=="function"){S.callback=null,y=S.priorityLevel;var ae=O(S.expirationTime<=ee);ee=s.unstable_now(),typeof ae=="function"?S.callback=ae:S===n(p)&&r(p),L(ee)}else r(p);S=n(p)}if(S!==null)var Ae=!0;else{var se=n(x);se!==null&&G(N,se.startTime-ee),Ae=!1}return Ae}finally{S=null,y=ne,M=!1}}var D=!1,U=null,B=-1,P=5,T=-1;function j(){return!(s.unstable_now()-T<P)}function re(){if(U!==null){var F=s.unstable_now();T=F;var ee=!0;try{ee=U(!0,F)}finally{ee?Q():(D=!1,U=null)}}else D=!1}var Q;if(typeof C=="function")Q=function(){C(re)};else if(typeof MessageChannel<"u"){var ce=new MessageChannel,Y=ce.port2;ce.port1.onmessage=re,Q=function(){Y.postMessage(null)}}else Q=function(){v(re,0)};function K(F){U=F,D||(D=!0,Q())}function G(F,ee){B=v(function(){F(s.unstable_now())},ee)}s.unstable_IdlePriority=5,s.unstable_ImmediatePriority=1,s.unstable_LowPriority=4,s.unstable_NormalPriority=3,s.unstable_Profiling=null,s.unstable_UserBlockingPriority=2,s.unstable_cancelCallback=function(F){F.callback=null},s.unstable_continueExecution=function(){E||M||(E=!0,K(V))},s.unstable_forceFrameRate=function(F){0>F||125<F?console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"):P=0<F?Math.floor(1e3/F):5},s.unstable_getCurrentPriorityLevel=function(){return y},s.unstable_getFirstCallbackNode=function(){return n(p)},s.unstable_next=function(F){switch(y){case 1:case 2:case 3:var ee=3;break;default:ee=y}var ne=y;y=ee;try{return F()}finally{y=ne}},s.unstable_pauseExecution=function(){},s.unstable_requestPaint=function(){},s.unstable_runWithPriority=function(F,ee){switch(F){case 1:case 2:case 3:case 4:case 5:break;default:F=3}var ne=y;y=F;try{return ee()}finally{y=ne}},s.unstable_scheduleCallback=function(F,ee,ne){var O=s.unstable_now();switch(typeof ne=="object"&&ne!==null?(ne=ne.delay,ne=typeof ne=="number"&&0<ne?O+ne:O):ne=O,F){case 1:var ae=-1;break;case 2:ae=250;break;case 5:ae=1073741823;break;case 4:ae=1e4;break;default:ae=5e3}return ae=ne+ae,F={id:_++,callback:ee,priorityLevel:F,startTime:ne,expirationTime:ae,sortIndex:-1},ne>O?(F.sortIndex=ne,e(x,F),n(p)===null&&F===n(x)&&(w?(g(B),B=-1):w=!0,G(N,ne-O))):(F.sortIndex=ae,e(p,F),E||M||(E=!0,K(V))),F},s.unstable_shouldYield=j,s.unstable_wrapCallback=function(F){var ee=y;return function(){var ne=y;y=ee;try{return F.apply(this,arguments)}finally{y=ne}}}})(Ru)),Ru}var Bp;function w0(){return Bp||(Bp=1,Cu.exports=E0()),Cu.exports}/**
 * @license React
 * react-dom.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var jp;function b0(){if(jp)return Dn;jp=1;var s=Kd(),e=w0();function n(t){for(var i="https://reactjs.org/docs/error-decoder.html?invariant="+t,a=1;a<arguments.length;a++)i+="&args[]="+encodeURIComponent(arguments[a]);return"Minified React error #"+t+"; visit "+i+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}var r=new Set,o={};function c(t,i){d(t,i),d(t+"Capture",i)}function d(t,i){for(o[t]=i,t=0;t<i.length;t++)r.add(i[t])}var f=!(typeof window>"u"||typeof window.document>"u"||typeof window.document.createElement>"u"),p=Object.prototype.hasOwnProperty,x=/^[:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD][:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD\-.0-9\u00B7\u0300-\u036F\u203F-\u2040]*$/,_={},S={};function y(t){return p.call(S,t)?!0:p.call(_,t)?!1:x.test(t)?S[t]=!0:(_[t]=!0,!1)}function M(t,i,a,l){if(a!==null&&a.type===0)return!1;switch(typeof i){case"function":case"symbol":return!0;case"boolean":return l?!1:a!==null?!a.acceptsBooleans:(t=t.toLowerCase().slice(0,5),t!=="data-"&&t!=="aria-");default:return!1}}function E(t,i,a,l){if(i===null||typeof i>"u"||M(t,i,a,l))return!0;if(l)return!1;if(a!==null)switch(a.type){case 3:return!i;case 4:return i===!1;case 5:return isNaN(i);case 6:return isNaN(i)||1>i}return!1}function w(t,i,a,l,h,m,b){this.acceptsBooleans=i===2||i===3||i===4,this.attributeName=l,this.attributeNamespace=h,this.mustUseProperty=a,this.propertyName=t,this.type=i,this.sanitizeURL=m,this.removeEmptyString=b}var v={};"children dangerouslySetInnerHTML defaultValue defaultChecked innerHTML suppressContentEditableWarning suppressHydrationWarning style".split(" ").forEach(function(t){v[t]=new w(t,0,!1,t,null,!1,!1)}),[["acceptCharset","accept-charset"],["className","class"],["htmlFor","for"],["httpEquiv","http-equiv"]].forEach(function(t){var i=t[0];v[i]=new w(i,1,!1,t[1],null,!1,!1)}),["contentEditable","draggable","spellCheck","value"].forEach(function(t){v[t]=new w(t,2,!1,t.toLowerCase(),null,!1,!1)}),["autoReverse","externalResourcesRequired","focusable","preserveAlpha"].forEach(function(t){v[t]=new w(t,2,!1,t,null,!1,!1)}),"allowFullScreen async autoFocus autoPlay controls default defer disabled disablePictureInPicture disableRemotePlayback formNoValidate hidden loop noModule noValidate open playsInline readOnly required reversed scoped seamless itemScope".split(" ").forEach(function(t){v[t]=new w(t,3,!1,t.toLowerCase(),null,!1,!1)}),["checked","multiple","muted","selected"].forEach(function(t){v[t]=new w(t,3,!0,t,null,!1,!1)}),["capture","download"].forEach(function(t){v[t]=new w(t,4,!1,t,null,!1,!1)}),["cols","rows","size","span"].forEach(function(t){v[t]=new w(t,6,!1,t,null,!1,!1)}),["rowSpan","start"].forEach(function(t){v[t]=new w(t,5,!1,t.toLowerCase(),null,!1,!1)});var g=/[\-:]([a-z])/g;function C(t){return t[1].toUpperCase()}"accent-height alignment-baseline arabic-form baseline-shift cap-height clip-path clip-rule color-interpolation color-interpolation-filters color-profile color-rendering dominant-baseline enable-background fill-opacity fill-rule flood-color flood-opacity font-family font-size font-size-adjust font-stretch font-style font-variant font-weight glyph-name glyph-orientation-horizontal glyph-orientation-vertical horiz-adv-x horiz-origin-x image-rendering letter-spacing lighting-color marker-end marker-mid marker-start overline-position overline-thickness paint-order panose-1 pointer-events rendering-intent shape-rendering stop-color stop-opacity strikethrough-position strikethrough-thickness stroke-dasharray stroke-dashoffset stroke-linecap stroke-linejoin stroke-miterlimit stroke-opacity stroke-width text-anchor text-decoration text-rendering underline-position underline-thickness unicode-bidi unicode-range units-per-em v-alphabetic v-hanging v-ideographic v-mathematical vector-effect vert-adv-y vert-origin-x vert-origin-y word-spacing writing-mode xmlns:xlink x-height".split(" ").forEach(function(t){var i=t.replace(g,C);v[i]=new w(i,1,!1,t,null,!1,!1)}),"xlink:actuate xlink:arcrole xlink:role xlink:show xlink:title xlink:type".split(" ").forEach(function(t){var i=t.replace(g,C);v[i]=new w(i,1,!1,t,"http://www.w3.org/1999/xlink",!1,!1)}),["xml:base","xml:lang","xml:space"].forEach(function(t){var i=t.replace(g,C);v[i]=new w(i,1,!1,t,"http://www.w3.org/XML/1998/namespace",!1,!1)}),["tabIndex","crossOrigin"].forEach(function(t){v[t]=new w(t,1,!1,t.toLowerCase(),null,!1,!1)}),v.xlinkHref=new w("xlinkHref",1,!1,"xlink:href","http://www.w3.org/1999/xlink",!0,!1),["src","href","action","formAction"].forEach(function(t){v[t]=new w(t,1,!1,t.toLowerCase(),null,!0,!0)});function L(t,i,a,l){var h=v.hasOwnProperty(i)?v[i]:null;(h!==null?h.type!==0:l||!(2<i.length)||i[0]!=="o"&&i[0]!=="O"||i[1]!=="n"&&i[1]!=="N")&&(E(i,a,h,l)&&(a=null),l||h===null?y(i)&&(a===null?t.removeAttribute(i):t.setAttribute(i,""+a)):h.mustUseProperty?t[h.propertyName]=a===null?h.type===3?!1:"":a:(i=h.attributeName,l=h.attributeNamespace,a===null?t.removeAttribute(i):(h=h.type,a=h===3||h===4&&a===!0?"":""+a,l?t.setAttributeNS(l,i,a):t.setAttribute(i,a))))}var N=s.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED,V=Symbol.for("react.element"),D=Symbol.for("react.portal"),U=Symbol.for("react.fragment"),B=Symbol.for("react.strict_mode"),P=Symbol.for("react.profiler"),T=Symbol.for("react.provider"),j=Symbol.for("react.context"),re=Symbol.for("react.forward_ref"),Q=Symbol.for("react.suspense"),ce=Symbol.for("react.suspense_list"),Y=Symbol.for("react.memo"),K=Symbol.for("react.lazy"),G=Symbol.for("react.offscreen"),F=Symbol.iterator;function ee(t){return t===null||typeof t!="object"?null:(t=F&&t[F]||t["@@iterator"],typeof t=="function"?t:null)}var ne=Object.assign,O;function ae(t){if(O===void 0)try{throw Error()}catch(a){var i=a.stack.trim().match(/\n( *(at )?)/);O=i&&i[1]||""}return`
`+O+t}var Ae=!1;function se(t,i){if(!t||Ae)return"";Ae=!0;var a=Error.prepareStackTrace;Error.prepareStackTrace=void 0;try{if(i)if(i=function(){throw Error()},Object.defineProperty(i.prototype,"props",{set:function(){throw Error()}}),typeof Reflect=="object"&&Reflect.construct){try{Reflect.construct(i,[])}catch(oe){var l=oe}Reflect.construct(t,[],i)}else{try{i.call()}catch(oe){l=oe}t.call(i.prototype)}else{try{throw Error()}catch(oe){l=oe}t()}}catch(oe){if(oe&&l&&typeof oe.stack=="string"){for(var h=oe.stack.split(`
`),m=l.stack.split(`
`),b=h.length-1,k=m.length-1;1<=b&&0<=k&&h[b]!==m[k];)k--;for(;1<=b&&0<=k;b--,k--)if(h[b]!==m[k]){if(b!==1||k!==1)do if(b--,k--,0>k||h[b]!==m[k]){var H=`
`+h[b].replace(" at new "," at ");return t.displayName&&H.includes("<anonymous>")&&(H=H.replace("<anonymous>",t.displayName)),H}while(1<=b&&0<=k);break}}}finally{Ae=!1,Error.prepareStackTrace=a}return(t=t?t.displayName||t.name:"")?ae(t):""}function fe(t){switch(t.tag){case 5:return ae(t.type);case 16:return ae("Lazy");case 13:return ae("Suspense");case 19:return ae("SuspenseList");case 0:case 2:case 15:return t=se(t.type,!1),t;case 11:return t=se(t.type.render,!1),t;case 1:return t=se(t.type,!0),t;default:return""}}function Me(t){if(t==null)return null;if(typeof t=="function")return t.displayName||t.name||null;if(typeof t=="string")return t;switch(t){case U:return"Fragment";case D:return"Portal";case P:return"Profiler";case B:return"StrictMode";case Q:return"Suspense";case ce:return"SuspenseList"}if(typeof t=="object")switch(t.$$typeof){case j:return(t.displayName||"Context")+".Consumer";case T:return(t._context.displayName||"Context")+".Provider";case re:var i=t.render;return t=t.displayName,t||(t=i.displayName||i.name||"",t=t!==""?"ForwardRef("+t+")":"ForwardRef"),t;case Y:return i=t.displayName||null,i!==null?i:Me(t.type)||"Memo";case K:i=t._payload,t=t._init;try{return Me(t(i))}catch{}}return null}function ye(t){var i=t.type;switch(t.tag){case 24:return"Cache";case 9:return(i.displayName||"Context")+".Consumer";case 10:return(i._context.displayName||"Context")+".Provider";case 18:return"DehydratedFragment";case 11:return t=i.render,t=t.displayName||t.name||"",i.displayName||(t!==""?"ForwardRef("+t+")":"ForwardRef");case 7:return"Fragment";case 5:return i;case 4:return"Portal";case 3:return"Root";case 6:return"Text";case 16:return Me(i);case 8:return i===B?"StrictMode":"Mode";case 22:return"Offscreen";case 12:return"Profiler";case 21:return"Scope";case 13:return"Suspense";case 19:return"SuspenseList";case 25:return"TracingMarker";case 1:case 0:case 17:case 2:case 14:case 15:if(typeof i=="function")return i.displayName||i.name||null;if(typeof i=="string")return i}return null}function Ce(t){switch(typeof t){case"boolean":case"number":case"string":case"undefined":return t;case"object":return t;default:return""}}function Ie(t){var i=t.type;return(t=t.nodeName)&&t.toLowerCase()==="input"&&(i==="checkbox"||i==="radio")}function Ye(t){var i=Ie(t)?"checked":"value",a=Object.getOwnPropertyDescriptor(t.constructor.prototype,i),l=""+t[i];if(!t.hasOwnProperty(i)&&typeof a<"u"&&typeof a.get=="function"&&typeof a.set=="function"){var h=a.get,m=a.set;return Object.defineProperty(t,i,{configurable:!0,get:function(){return h.call(this)},set:function(b){l=""+b,m.call(this,b)}}),Object.defineProperty(t,i,{enumerable:a.enumerable}),{getValue:function(){return l},setValue:function(b){l=""+b},stopTracking:function(){t._valueTracker=null,delete t[i]}}}}function Et(t){t._valueTracker||(t._valueTracker=Ye(t))}function pt(t){if(!t)return!1;var i=t._valueTracker;if(!i)return!0;var a=i.getValue(),l="";return t&&(l=Ie(t)?t.checked?"true":"false":t.value),t=l,t!==a?(i.setValue(t),!0):!1}function Lt(t){if(t=t||(typeof document<"u"?document:void 0),typeof t>"u")return null;try{return t.activeElement||t.body}catch{return t.body}}function z(t,i){var a=i.checked;return ne({},i,{defaultChecked:void 0,defaultValue:void 0,value:void 0,checked:a??t._wrapperState.initialChecked})}function ft(t,i){var a=i.defaultValue==null?"":i.defaultValue,l=i.checked!=null?i.checked:i.defaultChecked;a=Ce(i.value!=null?i.value:a),t._wrapperState={initialChecked:l,initialValue:a,controlled:i.type==="checkbox"||i.type==="radio"?i.checked!=null:i.value!=null}}function tt(t,i){i=i.checked,i!=null&&L(t,"checked",i,!1)}function ot(t,i){tt(t,i);var a=Ce(i.value),l=i.type;if(a!=null)l==="number"?(a===0&&t.value===""||t.value!=a)&&(t.value=""+a):t.value!==""+a&&(t.value=""+a);else if(l==="submit"||l==="reset"){t.removeAttribute("value");return}i.hasOwnProperty("value")?Pt(t,i.type,a):i.hasOwnProperty("defaultValue")&&Pt(t,i.type,Ce(i.defaultValue)),i.checked==null&&i.defaultChecked!=null&&(t.defaultChecked=!!i.defaultChecked)}function Ke(t,i,a){if(i.hasOwnProperty("value")||i.hasOwnProperty("defaultValue")){var l=i.type;if(!(l!=="submit"&&l!=="reset"||i.value!==void 0&&i.value!==null))return;i=""+t._wrapperState.initialValue,a||i===t.value||(t.value=i),t.defaultValue=i}a=t.name,a!==""&&(t.name=""),t.defaultChecked=!!t._wrapperState.initialChecked,a!==""&&(t.name=a)}function Pt(t,i,a){(i!=="number"||Lt(t.ownerDocument)!==t)&&(a==null?t.defaultValue=""+t._wrapperState.initialValue:t.defaultValue!==""+a&&(t.defaultValue=""+a))}var $e=Array.isArray;function I(t,i,a,l){if(t=t.options,i){i={};for(var h=0;h<a.length;h++)i["$"+a[h]]=!0;for(a=0;a<t.length;a++)h=i.hasOwnProperty("$"+t[a].value),t[a].selected!==h&&(t[a].selected=h),h&&l&&(t[a].defaultSelected=!0)}else{for(a=""+Ce(a),i=null,h=0;h<t.length;h++){if(t[h].value===a){t[h].selected=!0,l&&(t[h].defaultSelected=!0);return}i!==null||t[h].disabled||(i=t[h])}i!==null&&(i.selected=!0)}}function A(t,i){if(i.dangerouslySetInnerHTML!=null)throw Error(n(91));return ne({},i,{value:void 0,defaultValue:void 0,children:""+t._wrapperState.initialValue})}function ie(t,i){var a=i.value;if(a==null){if(a=i.children,i=i.defaultValue,a!=null){if(i!=null)throw Error(n(92));if($e(a)){if(1<a.length)throw Error(n(93));a=a[0]}i=a}i==null&&(i=""),a=i}t._wrapperState={initialValue:Ce(a)}}function me(t,i){var a=Ce(i.value),l=Ce(i.defaultValue);a!=null&&(a=""+a,a!==t.value&&(t.value=a),i.defaultValue==null&&t.defaultValue!==a&&(t.defaultValue=a)),l!=null&&(t.defaultValue=""+l)}function ve(t){var i=t.textContent;i===t._wrapperState.initialValue&&i!==""&&i!==null&&(t.value=i)}function he(t){switch(t){case"svg":return"http://www.w3.org/2000/svg";case"math":return"http://www.w3.org/1998/Math/MathML";default:return"http://www.w3.org/1999/xhtml"}}function Ve(t,i){return t==null||t==="http://www.w3.org/1999/xhtml"?he(i):t==="http://www.w3.org/2000/svg"&&i==="foreignObject"?"http://www.w3.org/1999/xhtml":t}var Re,Ue=(function(t){return typeof MSApp<"u"&&MSApp.execUnsafeLocalFunction?function(i,a,l,h){MSApp.execUnsafeLocalFunction(function(){return t(i,a,l,h)})}:t})(function(t,i){if(t.namespaceURI!=="http://www.w3.org/2000/svg"||"innerHTML"in t)t.innerHTML=i;else{for(Re=Re||document.createElement("div"),Re.innerHTML="<svg>"+i.valueOf().toString()+"</svg>",i=Re.firstChild;t.firstChild;)t.removeChild(t.firstChild);for(;i.firstChild;)t.appendChild(i.firstChild)}});function ht(t,i){if(i){var a=t.firstChild;if(a&&a===t.lastChild&&a.nodeType===3){a.nodeValue=i;return}}t.textContent=i}var Ee={animationIterationCount:!0,aspectRatio:!0,borderImageOutset:!0,borderImageSlice:!0,borderImageWidth:!0,boxFlex:!0,boxFlexGroup:!0,boxOrdinalGroup:!0,columnCount:!0,columns:!0,flex:!0,flexGrow:!0,flexPositive:!0,flexShrink:!0,flexNegative:!0,flexOrder:!0,gridArea:!0,gridRow:!0,gridRowEnd:!0,gridRowSpan:!0,gridRowStart:!0,gridColumn:!0,gridColumnEnd:!0,gridColumnSpan:!0,gridColumnStart:!0,fontWeight:!0,lineClamp:!0,lineHeight:!0,opacity:!0,order:!0,orphans:!0,tabSize:!0,widows:!0,zIndex:!0,zoom:!0,fillOpacity:!0,floodOpacity:!0,stopOpacity:!0,strokeDasharray:!0,strokeDashoffset:!0,strokeMiterlimit:!0,strokeOpacity:!0,strokeWidth:!0},Fe=["Webkit","ms","Moz","O"];Object.keys(Ee).forEach(function(t){Fe.forEach(function(i){i=i+t.charAt(0).toUpperCase()+t.substring(1),Ee[i]=Ee[t]})});function Je(t,i,a){return i==null||typeof i=="boolean"||i===""?"":a||typeof i!="number"||i===0||Ee.hasOwnProperty(t)&&Ee[t]?(""+i).trim():i+"px"}function et(t,i){t=t.style;for(var a in i)if(i.hasOwnProperty(a)){var l=a.indexOf("--")===0,h=Je(a,i[a],l);a==="float"&&(a="cssFloat"),l?t.setProperty(a,h):t[a]=h}}var Oe=ne({menuitem:!0},{area:!0,base:!0,br:!0,col:!0,embed:!0,hr:!0,img:!0,input:!0,keygen:!0,link:!0,meta:!0,param:!0,source:!0,track:!0,wbr:!0});function mt(t,i){if(i){if(Oe[t]&&(i.children!=null||i.dangerouslySetInnerHTML!=null))throw Error(n(137,t));if(i.dangerouslySetInnerHTML!=null){if(i.children!=null)throw Error(n(60));if(typeof i.dangerouslySetInnerHTML!="object"||!("__html"in i.dangerouslySetInnerHTML))throw Error(n(61))}if(i.style!=null&&typeof i.style!="object")throw Error(n(62))}}function st(t,i){if(t.indexOf("-")===-1)return typeof i.is=="string";switch(t){case"annotation-xml":case"color-profile":case"font-face":case"font-face-src":case"font-face-uri":case"font-face-format":case"font-face-name":case"missing-glyph":return!1;default:return!0}}var Nt=null;function X(t){return t=t.target||t.srcElement||window,t.correspondingUseElement&&(t=t.correspondingUseElement),t.nodeType===3?t.parentNode:t}var Ne=null,de=null,pe=null;function Le(t){if(t=ya(t)){if(typeof Ne!="function")throw Error(n(280));var i=t.stateNode;i&&(i=wo(i),Ne(t.stateNode,t.type,i))}}function De(t){de?pe?pe.push(t):pe=[t]:de=t}function at(){if(de){var t=de,i=pe;if(pe=de=null,Le(t),i)for(t=0;t<i.length;t++)Le(i[t])}}function Ft(t,i){return t(i)}function Kt(){}var yt=!1;function bn(t,i,a){if(yt)return t(i,a);yt=!0;try{return Ft(t,i,a)}finally{yt=!1,(de!==null||pe!==null)&&(Kt(),at())}}function yn(t,i){var a=t.stateNode;if(a===null)return null;var l=wo(a);if(l===null)return null;a=l[i];e:switch(i){case"onClick":case"onClickCapture":case"onDoubleClick":case"onDoubleClickCapture":case"onMouseDown":case"onMouseDownCapture":case"onMouseMove":case"onMouseMoveCapture":case"onMouseUp":case"onMouseUpCapture":case"onMouseEnter":(l=!l.disabled)||(t=t.type,l=!(t==="button"||t==="input"||t==="select"||t==="textarea")),t=!l;break e;default:t=!1}if(t)return null;if(a&&typeof a!="function")throw Error(n(231,i,typeof a));return a}var ns=!1;if(f)try{var Yi={};Object.defineProperty(Yi,"passive",{get:function(){ns=!0}}),window.addEventListener("test",Yi,Yi),window.removeEventListener("test",Yi,Yi)}catch{ns=!1}function Ti(t,i,a,l,h,m,b,k,H){var oe=Array.prototype.slice.call(arguments,3);try{i.apply(a,oe)}catch(_e){this.onError(_e)}}var Ai=!1,Ar=null,Cr=!1,Ki=null,io={onError:function(t){Ai=!0,Ar=t}};function is(t,i,a,l,h,m,b,k,H){Ai=!1,Ar=null,Ti.apply(io,arguments)}function ro(t,i,a,l,h,m,b,k,H){if(is.apply(this,arguments),Ai){if(Ai){var oe=Ar;Ai=!1,Ar=null}else throw Error(n(198));Cr||(Cr=!0,Ki=oe)}}function mi(t){var i=t,a=t;if(t.alternate)for(;i.return;)i=i.return;else{t=i;do i=t,(i.flags&4098)!==0&&(a=i.return),t=i.return;while(t)}return i.tag===3?a:null}function so(t){if(t.tag===13){var i=t.memoizedState;if(i===null&&(t=t.alternate,t!==null&&(i=t.memoizedState)),i!==null)return i.dehydrated}return null}function ao(t){if(mi(t)!==t)throw Error(n(188))}function ql(t){var i=t.alternate;if(!i){if(i=mi(t),i===null)throw Error(n(188));return i!==t?null:t}for(var a=t,l=i;;){var h=a.return;if(h===null)break;var m=h.alternate;if(m===null){if(l=h.return,l!==null){a=l;continue}break}if(h.child===m.child){for(m=h.child;m;){if(m===a)return ao(h),t;if(m===l)return ao(h),i;m=m.sibling}throw Error(n(188))}if(a.return!==l.return)a=h,l=m;else{for(var b=!1,k=h.child;k;){if(k===a){b=!0,a=h,l=m;break}if(k===l){b=!0,l=h,a=m;break}k=k.sibling}if(!b){for(k=m.child;k;){if(k===a){b=!0,a=m,l=h;break}if(k===l){b=!0,l=m,a=h;break}k=k.sibling}if(!b)throw Error(n(189))}}if(a.alternate!==l)throw Error(n(190))}if(a.tag!==3)throw Error(n(188));return a.stateNode.current===a?t:i}function R(t){return t=ql(t),t!==null?q(t):null}function q(t){if(t.tag===5||t.tag===6)return t;for(t=t.child;t!==null;){var i=q(t);if(i!==null)return i;t=t.sibling}return null}var le=e.unstable_scheduleCallback,ue=e.unstable_cancelCallback,$=e.unstable_shouldYield,Te=e.unstable_requestPaint,we=e.unstable_now,Ge=e.unstable_getCurrentPriorityLevel,je=e.unstable_ImmediatePriority,nt=e.unstable_UserBlockingPriority,rt=e.unstable_NormalPriority,We=e.unstable_LowPriority,_t=e.unstable_IdlePriority,At=null,xt=null;function un(t){if(xt&&typeof xt.onCommitFiberRoot=="function")try{xt.onCommitFiberRoot(At,t,void 0,(t.current.flags&128)===128)}catch{}}var lt=Math.clz32?Math.clz32:wt,qe=Math.log,ti=Math.LN2;function wt(t){return t>>>=0,t===0?32:31-(qe(t)/ti|0)|0}var dn=64,ni=4194304;function Zt(t){switch(t&-t){case 1:return 1;case 2:return 2;case 4:return 4;case 8:return 8;case 16:return 16;case 32:return 32;case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return t&4194240;case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:return t&130023424;case 134217728:return 134217728;case 268435456:return 268435456;case 536870912:return 536870912;case 1073741824:return 1073741824;default:return t}}function gi(t,i){var a=t.pendingLanes;if(a===0)return 0;var l=0,h=t.suspendedLanes,m=t.pingedLanes,b=a&268435455;if(b!==0){var k=b&~h;k!==0?l=Zt(k):(m&=b,m!==0&&(l=Zt(m)))}else b=a&~h,b!==0?l=Zt(b):m!==0&&(l=Zt(m));if(l===0)return 0;if(i!==0&&i!==l&&(i&h)===0&&(h=l&-l,m=i&-i,h>=m||h===16&&(m&4194240)!==0))return i;if((l&4)!==0&&(l|=a&16),i=t.entangledLanes,i!==0)for(t=t.entanglements,i&=l;0<i;)a=31-lt(i),h=1<<a,l|=t[a],i&=~h;return l}function Ut(t,i){switch(t){case 1:case 2:case 4:return i+250;case 8:case 16:case 32:case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return i+5e3;case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:return-1;case 134217728:case 268435456:case 536870912:case 1073741824:return-1;default:return-1}}function Wn(t,i){for(var a=t.suspendedLanes,l=t.pingedLanes,h=t.expirationTimes,m=t.pendingLanes;0<m;){var b=31-lt(m),k=1<<b,H=h[b];H===-1?((k&a)===0||(k&l)!==0)&&(h[b]=Ut(k,i)):H<=i&&(t.expiredLanes|=k),m&=~k}}function Ci(t){return t=t.pendingLanes&-1073741825,t!==0?t:t&1073741824?1073741824:0}function Sn(){var t=dn;return dn<<=1,(dn&4194240)===0&&(dn=64),t}function Xn(t){for(var i=[],a=0;31>a;a++)i.push(t);return i}function Tn(t,i,a){t.pendingLanes|=i,i!==536870912&&(t.suspendedLanes=0,t.pingedLanes=0),t=t.eventTimes,i=31-lt(i),t[i]=a}function oo(t,i){var a=t.pendingLanes&~i;t.pendingLanes=i,t.suspendedLanes=0,t.pingedLanes=0,t.expiredLanes&=i,t.mutableReadLanes&=i,t.entangledLanes&=i,i=t.entanglements;var l=t.eventTimes;for(t=t.expirationTimes;0<a;){var h=31-lt(a),m=1<<h;i[h]=0,l[h]=-1,t[h]=-1,a&=~m}}function $l(t,i){var a=t.entangledLanes|=i;for(t=t.entanglements;a;){var l=31-lt(a),h=1<<l;h&i|t[l]&i&&(t[l]|=i),a&=~h}}var Dt=0;function hf(t){return t&=-t,1<t?4<t?(t&268435455)!==0?16:536870912:4:1}var pf,Yl,mf,gf,xf,Kl=!1,lo=[],Zi=null,Qi=null,Ji=null,ra=new Map,sa=new Map,er=[],Hg="mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset submit".split(" ");function vf(t,i){switch(t){case"focusin":case"focusout":Zi=null;break;case"dragenter":case"dragleave":Qi=null;break;case"mouseover":case"mouseout":Ji=null;break;case"pointerover":case"pointerout":ra.delete(i.pointerId);break;case"gotpointercapture":case"lostpointercapture":sa.delete(i.pointerId)}}function aa(t,i,a,l,h,m){return t===null||t.nativeEvent!==m?(t={blockedOn:i,domEventName:a,eventSystemFlags:l,nativeEvent:m,targetContainers:[h]},i!==null&&(i=ya(i),i!==null&&Yl(i)),t):(t.eventSystemFlags|=l,i=t.targetContainers,h!==null&&i.indexOf(h)===-1&&i.push(h),t)}function Vg(t,i,a,l,h){switch(i){case"focusin":return Zi=aa(Zi,t,i,a,l,h),!0;case"dragenter":return Qi=aa(Qi,t,i,a,l,h),!0;case"mouseover":return Ji=aa(Ji,t,i,a,l,h),!0;case"pointerover":var m=h.pointerId;return ra.set(m,aa(ra.get(m)||null,t,i,a,l,h)),!0;case"gotpointercapture":return m=h.pointerId,sa.set(m,aa(sa.get(m)||null,t,i,a,l,h)),!0}return!1}function _f(t){var i=Rr(t.target);if(i!==null){var a=mi(i);if(a!==null){if(i=a.tag,i===13){if(i=so(a),i!==null){t.blockedOn=i,xf(t.priority,function(){mf(a)});return}}else if(i===3&&a.stateNode.current.memoizedState.isDehydrated){t.blockedOn=a.tag===3?a.stateNode.containerInfo:null;return}}}t.blockedOn=null}function co(t){if(t.blockedOn!==null)return!1;for(var i=t.targetContainers;0<i.length;){var a=Ql(t.domEventName,t.eventSystemFlags,i[0],t.nativeEvent);if(a===null){a=t.nativeEvent;var l=new a.constructor(a.type,a);Nt=l,a.target.dispatchEvent(l),Nt=null}else return i=ya(a),i!==null&&Yl(i),t.blockedOn=a,!1;i.shift()}return!0}function yf(t,i,a){co(t)&&a.delete(i)}function Gg(){Kl=!1,Zi!==null&&co(Zi)&&(Zi=null),Qi!==null&&co(Qi)&&(Qi=null),Ji!==null&&co(Ji)&&(Ji=null),ra.forEach(yf),sa.forEach(yf)}function oa(t,i){t.blockedOn===i&&(t.blockedOn=null,Kl||(Kl=!0,e.unstable_scheduleCallback(e.unstable_NormalPriority,Gg)))}function la(t){function i(h){return oa(h,t)}if(0<lo.length){oa(lo[0],t);for(var a=1;a<lo.length;a++){var l=lo[a];l.blockedOn===t&&(l.blockedOn=null)}}for(Zi!==null&&oa(Zi,t),Qi!==null&&oa(Qi,t),Ji!==null&&oa(Ji,t),ra.forEach(i),sa.forEach(i),a=0;a<er.length;a++)l=er[a],l.blockedOn===t&&(l.blockedOn=null);for(;0<er.length&&(a=er[0],a.blockedOn===null);)_f(a),a.blockedOn===null&&er.shift()}var rs=N.ReactCurrentBatchConfig,uo=!0;function Wg(t,i,a,l){var h=Dt,m=rs.transition;rs.transition=null;try{Dt=1,Zl(t,i,a,l)}finally{Dt=h,rs.transition=m}}function Xg(t,i,a,l){var h=Dt,m=rs.transition;rs.transition=null;try{Dt=4,Zl(t,i,a,l)}finally{Dt=h,rs.transition=m}}function Zl(t,i,a,l){if(uo){var h=Ql(t,i,a,l);if(h===null)mc(t,i,l,fo,a),vf(t,l);else if(Vg(h,t,i,a,l))l.stopPropagation();else if(vf(t,l),i&4&&-1<Hg.indexOf(t)){for(;h!==null;){var m=ya(h);if(m!==null&&pf(m),m=Ql(t,i,a,l),m===null&&mc(t,i,l,fo,a),m===h)break;h=m}h!==null&&l.stopPropagation()}else mc(t,i,l,null,a)}}var fo=null;function Ql(t,i,a,l){if(fo=null,t=X(l),t=Rr(t),t!==null)if(i=mi(t),i===null)t=null;else if(a=i.tag,a===13){if(t=so(i),t!==null)return t;t=null}else if(a===3){if(i.stateNode.current.memoizedState.isDehydrated)return i.tag===3?i.stateNode.containerInfo:null;t=null}else i!==t&&(t=null);return fo=t,null}function Sf(t){switch(t){case"cancel":case"click":case"close":case"contextmenu":case"copy":case"cut":case"auxclick":case"dblclick":case"dragend":case"dragstart":case"drop":case"focusin":case"focusout":case"input":case"invalid":case"keydown":case"keypress":case"keyup":case"mousedown":case"mouseup":case"paste":case"pause":case"play":case"pointercancel":case"pointerdown":case"pointerup":case"ratechange":case"reset":case"resize":case"seeked":case"submit":case"touchcancel":case"touchend":case"touchstart":case"volumechange":case"change":case"selectionchange":case"textInput":case"compositionstart":case"compositionend":case"compositionupdate":case"beforeblur":case"afterblur":case"beforeinput":case"blur":case"fullscreenchange":case"focus":case"hashchange":case"popstate":case"select":case"selectstart":return 1;case"drag":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"mousemove":case"mouseout":case"mouseover":case"pointermove":case"pointerout":case"pointerover":case"scroll":case"toggle":case"touchmove":case"wheel":case"mouseenter":case"mouseleave":case"pointerenter":case"pointerleave":return 4;case"message":switch(Ge()){case je:return 1;case nt:return 4;case rt:case We:return 16;case _t:return 536870912;default:return 16}default:return 16}}var tr=null,Jl=null,ho=null;function Mf(){if(ho)return ho;var t,i=Jl,a=i.length,l,h="value"in tr?tr.value:tr.textContent,m=h.length;for(t=0;t<a&&i[t]===h[t];t++);var b=a-t;for(l=1;l<=b&&i[a-l]===h[m-l];l++);return ho=h.slice(t,1<l?1-l:void 0)}function po(t){var i=t.keyCode;return"charCode"in t?(t=t.charCode,t===0&&i===13&&(t=13)):t=i,t===10&&(t=13),32<=t||t===13?t:0}function mo(){return!0}function Ef(){return!1}function kn(t){function i(a,l,h,m,b){this._reactName=a,this._targetInst=h,this.type=l,this.nativeEvent=m,this.target=b,this.currentTarget=null;for(var k in t)t.hasOwnProperty(k)&&(a=t[k],this[k]=a?a(m):m[k]);return this.isDefaultPrevented=(m.defaultPrevented!=null?m.defaultPrevented:m.returnValue===!1)?mo:Ef,this.isPropagationStopped=Ef,this}return ne(i.prototype,{preventDefault:function(){this.defaultPrevented=!0;var a=this.nativeEvent;a&&(a.preventDefault?a.preventDefault():typeof a.returnValue!="unknown"&&(a.returnValue=!1),this.isDefaultPrevented=mo)},stopPropagation:function(){var a=this.nativeEvent;a&&(a.stopPropagation?a.stopPropagation():typeof a.cancelBubble!="unknown"&&(a.cancelBubble=!0),this.isPropagationStopped=mo)},persist:function(){},isPersistent:mo}),i}var ss={eventPhase:0,bubbles:0,cancelable:0,timeStamp:function(t){return t.timeStamp||Date.now()},defaultPrevented:0,isTrusted:0},ec=kn(ss),ca=ne({},ss,{view:0,detail:0}),qg=kn(ca),tc,nc,ua,go=ne({},ca,{screenX:0,screenY:0,clientX:0,clientY:0,pageX:0,pageY:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,getModifierState:rc,button:0,buttons:0,relatedTarget:function(t){return t.relatedTarget===void 0?t.fromElement===t.srcElement?t.toElement:t.fromElement:t.relatedTarget},movementX:function(t){return"movementX"in t?t.movementX:(t!==ua&&(ua&&t.type==="mousemove"?(tc=t.screenX-ua.screenX,nc=t.screenY-ua.screenY):nc=tc=0,ua=t),tc)},movementY:function(t){return"movementY"in t?t.movementY:nc}}),wf=kn(go),$g=ne({},go,{dataTransfer:0}),Yg=kn($g),Kg=ne({},ca,{relatedTarget:0}),ic=kn(Kg),Zg=ne({},ss,{animationName:0,elapsedTime:0,pseudoElement:0}),Qg=kn(Zg),Jg=ne({},ss,{clipboardData:function(t){return"clipboardData"in t?t.clipboardData:window.clipboardData}}),ex=kn(Jg),tx=ne({},ss,{data:0}),bf=kn(tx),nx={Esc:"Escape",Spacebar:" ",Left:"ArrowLeft",Up:"ArrowUp",Right:"ArrowRight",Down:"ArrowDown",Del:"Delete",Win:"OS",Menu:"ContextMenu",Apps:"ContextMenu",Scroll:"ScrollLock",MozPrintableKey:"Unidentified"},ix={8:"Backspace",9:"Tab",12:"Clear",13:"Enter",16:"Shift",17:"Control",18:"Alt",19:"Pause",20:"CapsLock",27:"Escape",32:" ",33:"PageUp",34:"PageDown",35:"End",36:"Home",37:"ArrowLeft",38:"ArrowUp",39:"ArrowRight",40:"ArrowDown",45:"Insert",46:"Delete",112:"F1",113:"F2",114:"F3",115:"F4",116:"F5",117:"F6",118:"F7",119:"F8",120:"F9",121:"F10",122:"F11",123:"F12",144:"NumLock",145:"ScrollLock",224:"Meta"},rx={Alt:"altKey",Control:"ctrlKey",Meta:"metaKey",Shift:"shiftKey"};function sx(t){var i=this.nativeEvent;return i.getModifierState?i.getModifierState(t):(t=rx[t])?!!i[t]:!1}function rc(){return sx}var ax=ne({},ca,{key:function(t){if(t.key){var i=nx[t.key]||t.key;if(i!=="Unidentified")return i}return t.type==="keypress"?(t=po(t),t===13?"Enter":String.fromCharCode(t)):t.type==="keydown"||t.type==="keyup"?ix[t.keyCode]||"Unidentified":""},code:0,location:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,repeat:0,locale:0,getModifierState:rc,charCode:function(t){return t.type==="keypress"?po(t):0},keyCode:function(t){return t.type==="keydown"||t.type==="keyup"?t.keyCode:0},which:function(t){return t.type==="keypress"?po(t):t.type==="keydown"||t.type==="keyup"?t.keyCode:0}}),ox=kn(ax),lx=ne({},go,{pointerId:0,width:0,height:0,pressure:0,tangentialPressure:0,tiltX:0,tiltY:0,twist:0,pointerType:0,isPrimary:0}),Tf=kn(lx),cx=ne({},ca,{touches:0,targetTouches:0,changedTouches:0,altKey:0,metaKey:0,ctrlKey:0,shiftKey:0,getModifierState:rc}),ux=kn(cx),dx=ne({},ss,{propertyName:0,elapsedTime:0,pseudoElement:0}),fx=kn(dx),hx=ne({},go,{deltaX:function(t){return"deltaX"in t?t.deltaX:"wheelDeltaX"in t?-t.wheelDeltaX:0},deltaY:function(t){return"deltaY"in t?t.deltaY:"wheelDeltaY"in t?-t.wheelDeltaY:"wheelDelta"in t?-t.wheelDelta:0},deltaZ:0,deltaMode:0}),px=kn(hx),mx=[9,13,27,32],sc=f&&"CompositionEvent"in window,da=null;f&&"documentMode"in document&&(da=document.documentMode);var gx=f&&"TextEvent"in window&&!da,Af=f&&(!sc||da&&8<da&&11>=da),Cf=" ",Rf=!1;function Nf(t,i){switch(t){case"keyup":return mx.indexOf(i.keyCode)!==-1;case"keydown":return i.keyCode!==229;case"keypress":case"mousedown":case"focusout":return!0;default:return!1}}function Pf(t){return t=t.detail,typeof t=="object"&&"data"in t?t.data:null}var as=!1;function xx(t,i){switch(t){case"compositionend":return Pf(i);case"keypress":return i.which!==32?null:(Rf=!0,Cf);case"textInput":return t=i.data,t===Cf&&Rf?null:t;default:return null}}function vx(t,i){if(as)return t==="compositionend"||!sc&&Nf(t,i)?(t=Mf(),ho=Jl=tr=null,as=!1,t):null;switch(t){case"paste":return null;case"keypress":if(!(i.ctrlKey||i.altKey||i.metaKey)||i.ctrlKey&&i.altKey){if(i.char&&1<i.char.length)return i.char;if(i.which)return String.fromCharCode(i.which)}return null;case"compositionend":return Af&&i.locale!=="ko"?null:i.data;default:return null}}var _x={color:!0,date:!0,datetime:!0,"datetime-local":!0,email:!0,month:!0,number:!0,password:!0,range:!0,search:!0,tel:!0,text:!0,time:!0,url:!0,week:!0};function Df(t){var i=t&&t.nodeName&&t.nodeName.toLowerCase();return i==="input"?!!_x[t.type]:i==="textarea"}function Lf(t,i,a,l){De(l),i=So(i,"onChange"),0<i.length&&(a=new ec("onChange","change",null,a,l),t.push({event:a,listeners:i}))}var fa=null,ha=null;function yx(t){Zf(t,0)}function xo(t){var i=ds(t);if(pt(i))return t}function Sx(t,i){if(t==="change")return i}var If=!1;if(f){var ac;if(f){var oc="oninput"in document;if(!oc){var zf=document.createElement("div");zf.setAttribute("oninput","return;"),oc=typeof zf.oninput=="function"}ac=oc}else ac=!1;If=ac&&(!document.documentMode||9<document.documentMode)}function Uf(){fa&&(fa.detachEvent("onpropertychange",kf),ha=fa=null)}function kf(t){if(t.propertyName==="value"&&xo(ha)){var i=[];Lf(i,ha,t,X(t)),bn(yx,i)}}function Mx(t,i,a){t==="focusin"?(Uf(),fa=i,ha=a,fa.attachEvent("onpropertychange",kf)):t==="focusout"&&Uf()}function Ex(t){if(t==="selectionchange"||t==="keyup"||t==="keydown")return xo(ha)}function wx(t,i){if(t==="click")return xo(i)}function bx(t,i){if(t==="input"||t==="change")return xo(i)}function Tx(t,i){return t===i&&(t!==0||1/t===1/i)||t!==t&&i!==i}var ii=typeof Object.is=="function"?Object.is:Tx;function pa(t,i){if(ii(t,i))return!0;if(typeof t!="object"||t===null||typeof i!="object"||i===null)return!1;var a=Object.keys(t),l=Object.keys(i);if(a.length!==l.length)return!1;for(l=0;l<a.length;l++){var h=a[l];if(!p.call(i,h)||!ii(t[h],i[h]))return!1}return!0}function Ff(t){for(;t&&t.firstChild;)t=t.firstChild;return t}function Of(t,i){var a=Ff(t);t=0;for(var l;a;){if(a.nodeType===3){if(l=t+a.textContent.length,t<=i&&l>=i)return{node:a,offset:i-t};t=l}e:{for(;a;){if(a.nextSibling){a=a.nextSibling;break e}a=a.parentNode}a=void 0}a=Ff(a)}}function Bf(t,i){return t&&i?t===i?!0:t&&t.nodeType===3?!1:i&&i.nodeType===3?Bf(t,i.parentNode):"contains"in t?t.contains(i):t.compareDocumentPosition?!!(t.compareDocumentPosition(i)&16):!1:!1}function jf(){for(var t=window,i=Lt();i instanceof t.HTMLIFrameElement;){try{var a=typeof i.contentWindow.location.href=="string"}catch{a=!1}if(a)t=i.contentWindow;else break;i=Lt(t.document)}return i}function lc(t){var i=t&&t.nodeName&&t.nodeName.toLowerCase();return i&&(i==="input"&&(t.type==="text"||t.type==="search"||t.type==="tel"||t.type==="url"||t.type==="password")||i==="textarea"||t.contentEditable==="true")}function Ax(t){var i=jf(),a=t.focusedElem,l=t.selectionRange;if(i!==a&&a&&a.ownerDocument&&Bf(a.ownerDocument.documentElement,a)){if(l!==null&&lc(a)){if(i=l.start,t=l.end,t===void 0&&(t=i),"selectionStart"in a)a.selectionStart=i,a.selectionEnd=Math.min(t,a.value.length);else if(t=(i=a.ownerDocument||document)&&i.defaultView||window,t.getSelection){t=t.getSelection();var h=a.textContent.length,m=Math.min(l.start,h);l=l.end===void 0?m:Math.min(l.end,h),!t.extend&&m>l&&(h=l,l=m,m=h),h=Of(a,m);var b=Of(a,l);h&&b&&(t.rangeCount!==1||t.anchorNode!==h.node||t.anchorOffset!==h.offset||t.focusNode!==b.node||t.focusOffset!==b.offset)&&(i=i.createRange(),i.setStart(h.node,h.offset),t.removeAllRanges(),m>l?(t.addRange(i),t.extend(b.node,b.offset)):(i.setEnd(b.node,b.offset),t.addRange(i)))}}for(i=[],t=a;t=t.parentNode;)t.nodeType===1&&i.push({element:t,left:t.scrollLeft,top:t.scrollTop});for(typeof a.focus=="function"&&a.focus(),a=0;a<i.length;a++)t=i[a],t.element.scrollLeft=t.left,t.element.scrollTop=t.top}}var Cx=f&&"documentMode"in document&&11>=document.documentMode,os=null,cc=null,ma=null,uc=!1;function Hf(t,i,a){var l=a.window===a?a.document:a.nodeType===9?a:a.ownerDocument;uc||os==null||os!==Lt(l)||(l=os,"selectionStart"in l&&lc(l)?l={start:l.selectionStart,end:l.selectionEnd}:(l=(l.ownerDocument&&l.ownerDocument.defaultView||window).getSelection(),l={anchorNode:l.anchorNode,anchorOffset:l.anchorOffset,focusNode:l.focusNode,focusOffset:l.focusOffset}),ma&&pa(ma,l)||(ma=l,l=So(cc,"onSelect"),0<l.length&&(i=new ec("onSelect","select",null,i,a),t.push({event:i,listeners:l}),i.target=os)))}function vo(t,i){var a={};return a[t.toLowerCase()]=i.toLowerCase(),a["Webkit"+t]="webkit"+i,a["Moz"+t]="moz"+i,a}var ls={animationend:vo("Animation","AnimationEnd"),animationiteration:vo("Animation","AnimationIteration"),animationstart:vo("Animation","AnimationStart"),transitionend:vo("Transition","TransitionEnd")},dc={},Vf={};f&&(Vf=document.createElement("div").style,"AnimationEvent"in window||(delete ls.animationend.animation,delete ls.animationiteration.animation,delete ls.animationstart.animation),"TransitionEvent"in window||delete ls.transitionend.transition);function _o(t){if(dc[t])return dc[t];if(!ls[t])return t;var i=ls[t],a;for(a in i)if(i.hasOwnProperty(a)&&a in Vf)return dc[t]=i[a];return t}var Gf=_o("animationend"),Wf=_o("animationiteration"),Xf=_o("animationstart"),qf=_o("transitionend"),$f=new Map,Yf="abort auxClick cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");function nr(t,i){$f.set(t,i),c(i,[t])}for(var fc=0;fc<Yf.length;fc++){var hc=Yf[fc],Rx=hc.toLowerCase(),Nx=hc[0].toUpperCase()+hc.slice(1);nr(Rx,"on"+Nx)}nr(Gf,"onAnimationEnd"),nr(Wf,"onAnimationIteration"),nr(Xf,"onAnimationStart"),nr("dblclick","onDoubleClick"),nr("focusin","onFocus"),nr("focusout","onBlur"),nr(qf,"onTransitionEnd"),d("onMouseEnter",["mouseout","mouseover"]),d("onMouseLeave",["mouseout","mouseover"]),d("onPointerEnter",["pointerout","pointerover"]),d("onPointerLeave",["pointerout","pointerover"]),c("onChange","change click focusin focusout input keydown keyup selectionchange".split(" ")),c("onSelect","focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" ")),c("onBeforeInput",["compositionend","keypress","textInput","paste"]),c("onCompositionEnd","compositionend focusout keydown keypress keyup mousedown".split(" ")),c("onCompositionStart","compositionstart focusout keydown keypress keyup mousedown".split(" ")),c("onCompositionUpdate","compositionupdate focusout keydown keypress keyup mousedown".split(" "));var ga="abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "),Px=new Set("cancel close invalid load scroll toggle".split(" ").concat(ga));function Kf(t,i,a){var l=t.type||"unknown-event";t.currentTarget=a,ro(l,i,void 0,t),t.currentTarget=null}function Zf(t,i){i=(i&4)!==0;for(var a=0;a<t.length;a++){var l=t[a],h=l.event;l=l.listeners;e:{var m=void 0;if(i)for(var b=l.length-1;0<=b;b--){var k=l[b],H=k.instance,oe=k.currentTarget;if(k=k.listener,H!==m&&h.isPropagationStopped())break e;Kf(h,k,oe),m=H}else for(b=0;b<l.length;b++){if(k=l[b],H=k.instance,oe=k.currentTarget,k=k.listener,H!==m&&h.isPropagationStopped())break e;Kf(h,k,oe),m=H}}}if(Cr)throw t=Ki,Cr=!1,Ki=null,t}function Ot(t,i){var a=i[Sc];a===void 0&&(a=i[Sc]=new Set);var l=t+"__bubble";a.has(l)||(Qf(i,t,2,!1),a.add(l))}function pc(t,i,a){var l=0;i&&(l|=4),Qf(a,t,l,i)}var yo="_reactListening"+Math.random().toString(36).slice(2);function xa(t){if(!t[yo]){t[yo]=!0,r.forEach(function(a){a!=="selectionchange"&&(Px.has(a)||pc(a,!1,t),pc(a,!0,t))});var i=t.nodeType===9?t:t.ownerDocument;i===null||i[yo]||(i[yo]=!0,pc("selectionchange",!1,i))}}function Qf(t,i,a,l){switch(Sf(i)){case 1:var h=Wg;break;case 4:h=Xg;break;default:h=Zl}a=h.bind(null,i,a,t),h=void 0,!ns||i!=="touchstart"&&i!=="touchmove"&&i!=="wheel"||(h=!0),l?h!==void 0?t.addEventListener(i,a,{capture:!0,passive:h}):t.addEventListener(i,a,!0):h!==void 0?t.addEventListener(i,a,{passive:h}):t.addEventListener(i,a,!1)}function mc(t,i,a,l,h){var m=l;if((i&1)===0&&(i&2)===0&&l!==null)e:for(;;){if(l===null)return;var b=l.tag;if(b===3||b===4){var k=l.stateNode.containerInfo;if(k===h||k.nodeType===8&&k.parentNode===h)break;if(b===4)for(b=l.return;b!==null;){var H=b.tag;if((H===3||H===4)&&(H=b.stateNode.containerInfo,H===h||H.nodeType===8&&H.parentNode===h))return;b=b.return}for(;k!==null;){if(b=Rr(k),b===null)return;if(H=b.tag,H===5||H===6){l=m=b;continue e}k=k.parentNode}}l=l.return}bn(function(){var oe=m,_e=X(a),Se=[];e:{var ge=$f.get(t);if(ge!==void 0){var ze=ec,Be=t;switch(t){case"keypress":if(po(a)===0)break e;case"keydown":case"keyup":ze=ox;break;case"focusin":Be="focus",ze=ic;break;case"focusout":Be="blur",ze=ic;break;case"beforeblur":case"afterblur":ze=ic;break;case"click":if(a.button===2)break e;case"auxclick":case"dblclick":case"mousedown":case"mousemove":case"mouseup":case"mouseout":case"mouseover":case"contextmenu":ze=wf;break;case"drag":case"dragend":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"dragstart":case"drop":ze=Yg;break;case"touchcancel":case"touchend":case"touchmove":case"touchstart":ze=ux;break;case Gf:case Wf:case Xf:ze=Qg;break;case qf:ze=fx;break;case"scroll":ze=qg;break;case"wheel":ze=px;break;case"copy":case"cut":case"paste":ze=ex;break;case"gotpointercapture":case"lostpointercapture":case"pointercancel":case"pointerdown":case"pointermove":case"pointerout":case"pointerover":case"pointerup":ze=Tf}var He=(i&4)!==0,Xt=!He&&t==="scroll",Z=He?ge!==null?ge+"Capture":null:ge;He=[];for(var W=oe,te;W!==null;){te=W;var be=te.stateNode;if(te.tag===5&&be!==null&&(te=be,Z!==null&&(be=yn(W,Z),be!=null&&He.push(va(W,be,te)))),Xt)break;W=W.return}0<He.length&&(ge=new ze(ge,Be,null,a,_e),Se.push({event:ge,listeners:He}))}}if((i&7)===0){e:{if(ge=t==="mouseover"||t==="pointerover",ze=t==="mouseout"||t==="pointerout",ge&&a!==Nt&&(Be=a.relatedTarget||a.fromElement)&&(Rr(Be)||Be[Ri]))break e;if((ze||ge)&&(ge=_e.window===_e?_e:(ge=_e.ownerDocument)?ge.defaultView||ge.parentWindow:window,ze?(Be=a.relatedTarget||a.toElement,ze=oe,Be=Be?Rr(Be):null,Be!==null&&(Xt=mi(Be),Be!==Xt||Be.tag!==5&&Be.tag!==6)&&(Be=null)):(ze=null,Be=oe),ze!==Be)){if(He=wf,be="onMouseLeave",Z="onMouseEnter",W="mouse",(t==="pointerout"||t==="pointerover")&&(He=Tf,be="onPointerLeave",Z="onPointerEnter",W="pointer"),Xt=ze==null?ge:ds(ze),te=Be==null?ge:ds(Be),ge=new He(be,W+"leave",ze,a,_e),ge.target=Xt,ge.relatedTarget=te,be=null,Rr(_e)===oe&&(He=new He(Z,W+"enter",Be,a,_e),He.target=te,He.relatedTarget=Xt,be=He),Xt=be,ze&&Be)t:{for(He=ze,Z=Be,W=0,te=He;te;te=cs(te))W++;for(te=0,be=Z;be;be=cs(be))te++;for(;0<W-te;)He=cs(He),W--;for(;0<te-W;)Z=cs(Z),te--;for(;W--;){if(He===Z||Z!==null&&He===Z.alternate)break t;He=cs(He),Z=cs(Z)}He=null}else He=null;ze!==null&&Jf(Se,ge,ze,He,!1),Be!==null&&Xt!==null&&Jf(Se,Xt,Be,He,!0)}}e:{if(ge=oe?ds(oe):window,ze=ge.nodeName&&ge.nodeName.toLowerCase(),ze==="select"||ze==="input"&&ge.type==="file")var Xe=Sx;else if(Df(ge))if(If)Xe=bx;else{Xe=Ex;var Ze=Mx}else(ze=ge.nodeName)&&ze.toLowerCase()==="input"&&(ge.type==="checkbox"||ge.type==="radio")&&(Xe=wx);if(Xe&&(Xe=Xe(t,oe))){Lf(Se,Xe,a,_e);break e}Ze&&Ze(t,ge,oe),t==="focusout"&&(Ze=ge._wrapperState)&&Ze.controlled&&ge.type==="number"&&Pt(ge,"number",ge.value)}switch(Ze=oe?ds(oe):window,t){case"focusin":(Df(Ze)||Ze.contentEditable==="true")&&(os=Ze,cc=oe,ma=null);break;case"focusout":ma=cc=os=null;break;case"mousedown":uc=!0;break;case"contextmenu":case"mouseup":case"dragend":uc=!1,Hf(Se,a,_e);break;case"selectionchange":if(Cx)break;case"keydown":case"keyup":Hf(Se,a,_e)}var Qe;if(sc)e:{switch(t){case"compositionstart":var it="onCompositionStart";break e;case"compositionend":it="onCompositionEnd";break e;case"compositionupdate":it="onCompositionUpdate";break e}it=void 0}else as?Nf(t,a)&&(it="onCompositionEnd"):t==="keydown"&&a.keyCode===229&&(it="onCompositionStart");it&&(Af&&a.locale!=="ko"&&(as||it!=="onCompositionStart"?it==="onCompositionEnd"&&as&&(Qe=Mf()):(tr=_e,Jl="value"in tr?tr.value:tr.textContent,as=!0)),Ze=So(oe,it),0<Ze.length&&(it=new bf(it,t,null,a,_e),Se.push({event:it,listeners:Ze}),Qe?it.data=Qe:(Qe=Pf(a),Qe!==null&&(it.data=Qe)))),(Qe=gx?xx(t,a):vx(t,a))&&(oe=So(oe,"onBeforeInput"),0<oe.length&&(_e=new bf("onBeforeInput","beforeinput",null,a,_e),Se.push({event:_e,listeners:oe}),_e.data=Qe))}Zf(Se,i)})}function va(t,i,a){return{instance:t,listener:i,currentTarget:a}}function So(t,i){for(var a=i+"Capture",l=[];t!==null;){var h=t,m=h.stateNode;h.tag===5&&m!==null&&(h=m,m=yn(t,a),m!=null&&l.unshift(va(t,m,h)),m=yn(t,i),m!=null&&l.push(va(t,m,h))),t=t.return}return l}function cs(t){if(t===null)return null;do t=t.return;while(t&&t.tag!==5);return t||null}function Jf(t,i,a,l,h){for(var m=i._reactName,b=[];a!==null&&a!==l;){var k=a,H=k.alternate,oe=k.stateNode;if(H!==null&&H===l)break;k.tag===5&&oe!==null&&(k=oe,h?(H=yn(a,m),H!=null&&b.unshift(va(a,H,k))):h||(H=yn(a,m),H!=null&&b.push(va(a,H,k)))),a=a.return}b.length!==0&&t.push({event:i,listeners:b})}var Dx=/\r\n?/g,Lx=/\u0000|\uFFFD/g;function eh(t){return(typeof t=="string"?t:""+t).replace(Dx,`
`).replace(Lx,"")}function Mo(t,i,a){if(i=eh(i),eh(t)!==i&&a)throw Error(n(425))}function Eo(){}var gc=null,xc=null;function vc(t,i){return t==="textarea"||t==="noscript"||typeof i.children=="string"||typeof i.children=="number"||typeof i.dangerouslySetInnerHTML=="object"&&i.dangerouslySetInnerHTML!==null&&i.dangerouslySetInnerHTML.__html!=null}var _c=typeof setTimeout=="function"?setTimeout:void 0,Ix=typeof clearTimeout=="function"?clearTimeout:void 0,th=typeof Promise=="function"?Promise:void 0,zx=typeof queueMicrotask=="function"?queueMicrotask:typeof th<"u"?function(t){return th.resolve(null).then(t).catch(Ux)}:_c;function Ux(t){setTimeout(function(){throw t})}function yc(t,i){var a=i,l=0;do{var h=a.nextSibling;if(t.removeChild(a),h&&h.nodeType===8)if(a=h.data,a==="/$"){if(l===0){t.removeChild(h),la(i);return}l--}else a!=="$"&&a!=="$?"&&a!=="$!"||l++;a=h}while(a);la(i)}function ir(t){for(;t!=null;t=t.nextSibling){var i=t.nodeType;if(i===1||i===3)break;if(i===8){if(i=t.data,i==="$"||i==="$!"||i==="$?")break;if(i==="/$")return null}}return t}function nh(t){t=t.previousSibling;for(var i=0;t;){if(t.nodeType===8){var a=t.data;if(a==="$"||a==="$!"||a==="$?"){if(i===0)return t;i--}else a==="/$"&&i++}t=t.previousSibling}return null}var us=Math.random().toString(36).slice(2),xi="__reactFiber$"+us,_a="__reactProps$"+us,Ri="__reactContainer$"+us,Sc="__reactEvents$"+us,kx="__reactListeners$"+us,Fx="__reactHandles$"+us;function Rr(t){var i=t[xi];if(i)return i;for(var a=t.parentNode;a;){if(i=a[Ri]||a[xi]){if(a=i.alternate,i.child!==null||a!==null&&a.child!==null)for(t=nh(t);t!==null;){if(a=t[xi])return a;t=nh(t)}return i}t=a,a=t.parentNode}return null}function ya(t){return t=t[xi]||t[Ri],!t||t.tag!==5&&t.tag!==6&&t.tag!==13&&t.tag!==3?null:t}function ds(t){if(t.tag===5||t.tag===6)return t.stateNode;throw Error(n(33))}function wo(t){return t[_a]||null}var Mc=[],fs=-1;function rr(t){return{current:t}}function Bt(t){0>fs||(t.current=Mc[fs],Mc[fs]=null,fs--)}function kt(t,i){fs++,Mc[fs]=t.current,t.current=i}var sr={},fn=rr(sr),An=rr(!1),Nr=sr;function hs(t,i){var a=t.type.contextTypes;if(!a)return sr;var l=t.stateNode;if(l&&l.__reactInternalMemoizedUnmaskedChildContext===i)return l.__reactInternalMemoizedMaskedChildContext;var h={},m;for(m in a)h[m]=i[m];return l&&(t=t.stateNode,t.__reactInternalMemoizedUnmaskedChildContext=i,t.__reactInternalMemoizedMaskedChildContext=h),h}function Cn(t){return t=t.childContextTypes,t!=null}function bo(){Bt(An),Bt(fn)}function ih(t,i,a){if(fn.current!==sr)throw Error(n(168));kt(fn,i),kt(An,a)}function rh(t,i,a){var l=t.stateNode;if(i=i.childContextTypes,typeof l.getChildContext!="function")return a;l=l.getChildContext();for(var h in l)if(!(h in i))throw Error(n(108,ye(t)||"Unknown",h));return ne({},a,l)}function To(t){return t=(t=t.stateNode)&&t.__reactInternalMemoizedMergedChildContext||sr,Nr=fn.current,kt(fn,t),kt(An,An.current),!0}function sh(t,i,a){var l=t.stateNode;if(!l)throw Error(n(169));a?(t=rh(t,i,Nr),l.__reactInternalMemoizedMergedChildContext=t,Bt(An),Bt(fn),kt(fn,t)):Bt(An),kt(An,a)}var Ni=null,Ao=!1,Ec=!1;function ah(t){Ni===null?Ni=[t]:Ni.push(t)}function Ox(t){Ao=!0,ah(t)}function ar(){if(!Ec&&Ni!==null){Ec=!0;var t=0,i=Dt;try{var a=Ni;for(Dt=1;t<a.length;t++){var l=a[t];do l=l(!0);while(l!==null)}Ni=null,Ao=!1}catch(h){throw Ni!==null&&(Ni=Ni.slice(t+1)),le(je,ar),h}finally{Dt=i,Ec=!1}}return null}var ps=[],ms=0,Co=null,Ro=0,qn=[],$n=0,Pr=null,Pi=1,Di="";function Dr(t,i){ps[ms++]=Ro,ps[ms++]=Co,Co=t,Ro=i}function oh(t,i,a){qn[$n++]=Pi,qn[$n++]=Di,qn[$n++]=Pr,Pr=t;var l=Pi;t=Di;var h=32-lt(l)-1;l&=~(1<<h),a+=1;var m=32-lt(i)+h;if(30<m){var b=h-h%5;m=(l&(1<<b)-1).toString(32),l>>=b,h-=b,Pi=1<<32-lt(i)+h|a<<h|l,Di=m+t}else Pi=1<<m|a<<h|l,Di=t}function wc(t){t.return!==null&&(Dr(t,1),oh(t,1,0))}function bc(t){for(;t===Co;)Co=ps[--ms],ps[ms]=null,Ro=ps[--ms],ps[ms]=null;for(;t===Pr;)Pr=qn[--$n],qn[$n]=null,Di=qn[--$n],qn[$n]=null,Pi=qn[--$n],qn[$n]=null}var Fn=null,On=null,jt=!1,ri=null;function lh(t,i){var a=Qn(5,null,null,0);a.elementType="DELETED",a.stateNode=i,a.return=t,i=t.deletions,i===null?(t.deletions=[a],t.flags|=16):i.push(a)}function ch(t,i){switch(t.tag){case 5:var a=t.type;return i=i.nodeType!==1||a.toLowerCase()!==i.nodeName.toLowerCase()?null:i,i!==null?(t.stateNode=i,Fn=t,On=ir(i.firstChild),!0):!1;case 6:return i=t.pendingProps===""||i.nodeType!==3?null:i,i!==null?(t.stateNode=i,Fn=t,On=null,!0):!1;case 13:return i=i.nodeType!==8?null:i,i!==null?(a=Pr!==null?{id:Pi,overflow:Di}:null,t.memoizedState={dehydrated:i,treeContext:a,retryLane:1073741824},a=Qn(18,null,null,0),a.stateNode=i,a.return=t,t.child=a,Fn=t,On=null,!0):!1;default:return!1}}function Tc(t){return(t.mode&1)!==0&&(t.flags&128)===0}function Ac(t){if(jt){var i=On;if(i){var a=i;if(!ch(t,i)){if(Tc(t))throw Error(n(418));i=ir(a.nextSibling);var l=Fn;i&&ch(t,i)?lh(l,a):(t.flags=t.flags&-4097|2,jt=!1,Fn=t)}}else{if(Tc(t))throw Error(n(418));t.flags=t.flags&-4097|2,jt=!1,Fn=t}}}function uh(t){for(t=t.return;t!==null&&t.tag!==5&&t.tag!==3&&t.tag!==13;)t=t.return;Fn=t}function No(t){if(t!==Fn)return!1;if(!jt)return uh(t),jt=!0,!1;var i;if((i=t.tag!==3)&&!(i=t.tag!==5)&&(i=t.type,i=i!=="head"&&i!=="body"&&!vc(t.type,t.memoizedProps)),i&&(i=On)){if(Tc(t))throw dh(),Error(n(418));for(;i;)lh(t,i),i=ir(i.nextSibling)}if(uh(t),t.tag===13){if(t=t.memoizedState,t=t!==null?t.dehydrated:null,!t)throw Error(n(317));e:{for(t=t.nextSibling,i=0;t;){if(t.nodeType===8){var a=t.data;if(a==="/$"){if(i===0){On=ir(t.nextSibling);break e}i--}else a!=="$"&&a!=="$!"&&a!=="$?"||i++}t=t.nextSibling}On=null}}else On=Fn?ir(t.stateNode.nextSibling):null;return!0}function dh(){for(var t=On;t;)t=ir(t.nextSibling)}function gs(){On=Fn=null,jt=!1}function Cc(t){ri===null?ri=[t]:ri.push(t)}var Bx=N.ReactCurrentBatchConfig;function Sa(t,i,a){if(t=a.ref,t!==null&&typeof t!="function"&&typeof t!="object"){if(a._owner){if(a=a._owner,a){if(a.tag!==1)throw Error(n(309));var l=a.stateNode}if(!l)throw Error(n(147,t));var h=l,m=""+t;return i!==null&&i.ref!==null&&typeof i.ref=="function"&&i.ref._stringRef===m?i.ref:(i=function(b){var k=h.refs;b===null?delete k[m]:k[m]=b},i._stringRef=m,i)}if(typeof t!="string")throw Error(n(284));if(!a._owner)throw Error(n(290,t))}return t}function Po(t,i){throw t=Object.prototype.toString.call(i),Error(n(31,t==="[object Object]"?"object with keys {"+Object.keys(i).join(", ")+"}":t))}function fh(t){var i=t._init;return i(t._payload)}function hh(t){function i(Z,W){if(t){var te=Z.deletions;te===null?(Z.deletions=[W],Z.flags|=16):te.push(W)}}function a(Z,W){if(!t)return null;for(;W!==null;)i(Z,W),W=W.sibling;return null}function l(Z,W){for(Z=new Map;W!==null;)W.key!==null?Z.set(W.key,W):Z.set(W.index,W),W=W.sibling;return Z}function h(Z,W){return Z=pr(Z,W),Z.index=0,Z.sibling=null,Z}function m(Z,W,te){return Z.index=te,t?(te=Z.alternate,te!==null?(te=te.index,te<W?(Z.flags|=2,W):te):(Z.flags|=2,W)):(Z.flags|=1048576,W)}function b(Z){return t&&Z.alternate===null&&(Z.flags|=2),Z}function k(Z,W,te,be){return W===null||W.tag!==6?(W=_u(te,Z.mode,be),W.return=Z,W):(W=h(W,te),W.return=Z,W)}function H(Z,W,te,be){var Xe=te.type;return Xe===U?_e(Z,W,te.props.children,be,te.key):W!==null&&(W.elementType===Xe||typeof Xe=="object"&&Xe!==null&&Xe.$$typeof===K&&fh(Xe)===W.type)?(be=h(W,te.props),be.ref=Sa(Z,W,te),be.return=Z,be):(be=tl(te.type,te.key,te.props,null,Z.mode,be),be.ref=Sa(Z,W,te),be.return=Z,be)}function oe(Z,W,te,be){return W===null||W.tag!==4||W.stateNode.containerInfo!==te.containerInfo||W.stateNode.implementation!==te.implementation?(W=yu(te,Z.mode,be),W.return=Z,W):(W=h(W,te.children||[]),W.return=Z,W)}function _e(Z,W,te,be,Xe){return W===null||W.tag!==7?(W=Br(te,Z.mode,be,Xe),W.return=Z,W):(W=h(W,te),W.return=Z,W)}function Se(Z,W,te){if(typeof W=="string"&&W!==""||typeof W=="number")return W=_u(""+W,Z.mode,te),W.return=Z,W;if(typeof W=="object"&&W!==null){switch(W.$$typeof){case V:return te=tl(W.type,W.key,W.props,null,Z.mode,te),te.ref=Sa(Z,null,W),te.return=Z,te;case D:return W=yu(W,Z.mode,te),W.return=Z,W;case K:var be=W._init;return Se(Z,be(W._payload),te)}if($e(W)||ee(W))return W=Br(W,Z.mode,te,null),W.return=Z,W;Po(Z,W)}return null}function ge(Z,W,te,be){var Xe=W!==null?W.key:null;if(typeof te=="string"&&te!==""||typeof te=="number")return Xe!==null?null:k(Z,W,""+te,be);if(typeof te=="object"&&te!==null){switch(te.$$typeof){case V:return te.key===Xe?H(Z,W,te,be):null;case D:return te.key===Xe?oe(Z,W,te,be):null;case K:return Xe=te._init,ge(Z,W,Xe(te._payload),be)}if($e(te)||ee(te))return Xe!==null?null:_e(Z,W,te,be,null);Po(Z,te)}return null}function ze(Z,W,te,be,Xe){if(typeof be=="string"&&be!==""||typeof be=="number")return Z=Z.get(te)||null,k(W,Z,""+be,Xe);if(typeof be=="object"&&be!==null){switch(be.$$typeof){case V:return Z=Z.get(be.key===null?te:be.key)||null,H(W,Z,be,Xe);case D:return Z=Z.get(be.key===null?te:be.key)||null,oe(W,Z,be,Xe);case K:var Ze=be._init;return ze(Z,W,te,Ze(be._payload),Xe)}if($e(be)||ee(be))return Z=Z.get(te)||null,_e(W,Z,be,Xe,null);Po(W,be)}return null}function Be(Z,W,te,be){for(var Xe=null,Ze=null,Qe=W,it=W=0,sn=null;Qe!==null&&it<te.length;it++){Qe.index>it?(sn=Qe,Qe=null):sn=Qe.sibling;var bt=ge(Z,Qe,te[it],be);if(bt===null){Qe===null&&(Qe=sn);break}t&&Qe&&bt.alternate===null&&i(Z,Qe),W=m(bt,W,it),Ze===null?Xe=bt:Ze.sibling=bt,Ze=bt,Qe=sn}if(it===te.length)return a(Z,Qe),jt&&Dr(Z,it),Xe;if(Qe===null){for(;it<te.length;it++)Qe=Se(Z,te[it],be),Qe!==null&&(W=m(Qe,W,it),Ze===null?Xe=Qe:Ze.sibling=Qe,Ze=Qe);return jt&&Dr(Z,it),Xe}for(Qe=l(Z,Qe);it<te.length;it++)sn=ze(Qe,Z,it,te[it],be),sn!==null&&(t&&sn.alternate!==null&&Qe.delete(sn.key===null?it:sn.key),W=m(sn,W,it),Ze===null?Xe=sn:Ze.sibling=sn,Ze=sn);return t&&Qe.forEach(function(mr){return i(Z,mr)}),jt&&Dr(Z,it),Xe}function He(Z,W,te,be){var Xe=ee(te);if(typeof Xe!="function")throw Error(n(150));if(te=Xe.call(te),te==null)throw Error(n(151));for(var Ze=Xe=null,Qe=W,it=W=0,sn=null,bt=te.next();Qe!==null&&!bt.done;it++,bt=te.next()){Qe.index>it?(sn=Qe,Qe=null):sn=Qe.sibling;var mr=ge(Z,Qe,bt.value,be);if(mr===null){Qe===null&&(Qe=sn);break}t&&Qe&&mr.alternate===null&&i(Z,Qe),W=m(mr,W,it),Ze===null?Xe=mr:Ze.sibling=mr,Ze=mr,Qe=sn}if(bt.done)return a(Z,Qe),jt&&Dr(Z,it),Xe;if(Qe===null){for(;!bt.done;it++,bt=te.next())bt=Se(Z,bt.value,be),bt!==null&&(W=m(bt,W,it),Ze===null?Xe=bt:Ze.sibling=bt,Ze=bt);return jt&&Dr(Z,it),Xe}for(Qe=l(Z,Qe);!bt.done;it++,bt=te.next())bt=ze(Qe,Z,it,bt.value,be),bt!==null&&(t&&bt.alternate!==null&&Qe.delete(bt.key===null?it:bt.key),W=m(bt,W,it),Ze===null?Xe=bt:Ze.sibling=bt,Ze=bt);return t&&Qe.forEach(function(_0){return i(Z,_0)}),jt&&Dr(Z,it),Xe}function Xt(Z,W,te,be){if(typeof te=="object"&&te!==null&&te.type===U&&te.key===null&&(te=te.props.children),typeof te=="object"&&te!==null){switch(te.$$typeof){case V:e:{for(var Xe=te.key,Ze=W;Ze!==null;){if(Ze.key===Xe){if(Xe=te.type,Xe===U){if(Ze.tag===7){a(Z,Ze.sibling),W=h(Ze,te.props.children),W.return=Z,Z=W;break e}}else if(Ze.elementType===Xe||typeof Xe=="object"&&Xe!==null&&Xe.$$typeof===K&&fh(Xe)===Ze.type){a(Z,Ze.sibling),W=h(Ze,te.props),W.ref=Sa(Z,Ze,te),W.return=Z,Z=W;break e}a(Z,Ze);break}else i(Z,Ze);Ze=Ze.sibling}te.type===U?(W=Br(te.props.children,Z.mode,be,te.key),W.return=Z,Z=W):(be=tl(te.type,te.key,te.props,null,Z.mode,be),be.ref=Sa(Z,W,te),be.return=Z,Z=be)}return b(Z);case D:e:{for(Ze=te.key;W!==null;){if(W.key===Ze)if(W.tag===4&&W.stateNode.containerInfo===te.containerInfo&&W.stateNode.implementation===te.implementation){a(Z,W.sibling),W=h(W,te.children||[]),W.return=Z,Z=W;break e}else{a(Z,W);break}else i(Z,W);W=W.sibling}W=yu(te,Z.mode,be),W.return=Z,Z=W}return b(Z);case K:return Ze=te._init,Xt(Z,W,Ze(te._payload),be)}if($e(te))return Be(Z,W,te,be);if(ee(te))return He(Z,W,te,be);Po(Z,te)}return typeof te=="string"&&te!==""||typeof te=="number"?(te=""+te,W!==null&&W.tag===6?(a(Z,W.sibling),W=h(W,te),W.return=Z,Z=W):(a(Z,W),W=_u(te,Z.mode,be),W.return=Z,Z=W),b(Z)):a(Z,W)}return Xt}var xs=hh(!0),ph=hh(!1),Do=rr(null),Lo=null,vs=null,Rc=null;function Nc(){Rc=vs=Lo=null}function Pc(t){var i=Do.current;Bt(Do),t._currentValue=i}function Dc(t,i,a){for(;t!==null;){var l=t.alternate;if((t.childLanes&i)!==i?(t.childLanes|=i,l!==null&&(l.childLanes|=i)):l!==null&&(l.childLanes&i)!==i&&(l.childLanes|=i),t===a)break;t=t.return}}function _s(t,i){Lo=t,Rc=vs=null,t=t.dependencies,t!==null&&t.firstContext!==null&&((t.lanes&i)!==0&&(Rn=!0),t.firstContext=null)}function Yn(t){var i=t._currentValue;if(Rc!==t)if(t={context:t,memoizedValue:i,next:null},vs===null){if(Lo===null)throw Error(n(308));vs=t,Lo.dependencies={lanes:0,firstContext:t}}else vs=vs.next=t;return i}var Lr=null;function Lc(t){Lr===null?Lr=[t]:Lr.push(t)}function mh(t,i,a,l){var h=i.interleaved;return h===null?(a.next=a,Lc(i)):(a.next=h.next,h.next=a),i.interleaved=a,Li(t,l)}function Li(t,i){t.lanes|=i;var a=t.alternate;for(a!==null&&(a.lanes|=i),a=t,t=t.return;t!==null;)t.childLanes|=i,a=t.alternate,a!==null&&(a.childLanes|=i),a=t,t=t.return;return a.tag===3?a.stateNode:null}var or=!1;function Ic(t){t.updateQueue={baseState:t.memoizedState,firstBaseUpdate:null,lastBaseUpdate:null,shared:{pending:null,interleaved:null,lanes:0},effects:null}}function gh(t,i){t=t.updateQueue,i.updateQueue===t&&(i.updateQueue={baseState:t.baseState,firstBaseUpdate:t.firstBaseUpdate,lastBaseUpdate:t.lastBaseUpdate,shared:t.shared,effects:t.effects})}function Ii(t,i){return{eventTime:t,lane:i,tag:0,payload:null,callback:null,next:null}}function lr(t,i,a){var l=t.updateQueue;if(l===null)return null;if(l=l.shared,(St&2)!==0){var h=l.pending;return h===null?i.next=i:(i.next=h.next,h.next=i),l.pending=i,Li(t,a)}return h=l.interleaved,h===null?(i.next=i,Lc(l)):(i.next=h.next,h.next=i),l.interleaved=i,Li(t,a)}function Io(t,i,a){if(i=i.updateQueue,i!==null&&(i=i.shared,(a&4194240)!==0)){var l=i.lanes;l&=t.pendingLanes,a|=l,i.lanes=a,$l(t,a)}}function xh(t,i){var a=t.updateQueue,l=t.alternate;if(l!==null&&(l=l.updateQueue,a===l)){var h=null,m=null;if(a=a.firstBaseUpdate,a!==null){do{var b={eventTime:a.eventTime,lane:a.lane,tag:a.tag,payload:a.payload,callback:a.callback,next:null};m===null?h=m=b:m=m.next=b,a=a.next}while(a!==null);m===null?h=m=i:m=m.next=i}else h=m=i;a={baseState:l.baseState,firstBaseUpdate:h,lastBaseUpdate:m,shared:l.shared,effects:l.effects},t.updateQueue=a;return}t=a.lastBaseUpdate,t===null?a.firstBaseUpdate=i:t.next=i,a.lastBaseUpdate=i}function zo(t,i,a,l){var h=t.updateQueue;or=!1;var m=h.firstBaseUpdate,b=h.lastBaseUpdate,k=h.shared.pending;if(k!==null){h.shared.pending=null;var H=k,oe=H.next;H.next=null,b===null?m=oe:b.next=oe,b=H;var _e=t.alternate;_e!==null&&(_e=_e.updateQueue,k=_e.lastBaseUpdate,k!==b&&(k===null?_e.firstBaseUpdate=oe:k.next=oe,_e.lastBaseUpdate=H))}if(m!==null){var Se=h.baseState;b=0,_e=oe=H=null,k=m;do{var ge=k.lane,ze=k.eventTime;if((l&ge)===ge){_e!==null&&(_e=_e.next={eventTime:ze,lane:0,tag:k.tag,payload:k.payload,callback:k.callback,next:null});e:{var Be=t,He=k;switch(ge=i,ze=a,He.tag){case 1:if(Be=He.payload,typeof Be=="function"){Se=Be.call(ze,Se,ge);break e}Se=Be;break e;case 3:Be.flags=Be.flags&-65537|128;case 0:if(Be=He.payload,ge=typeof Be=="function"?Be.call(ze,Se,ge):Be,ge==null)break e;Se=ne({},Se,ge);break e;case 2:or=!0}}k.callback!==null&&k.lane!==0&&(t.flags|=64,ge=h.effects,ge===null?h.effects=[k]:ge.push(k))}else ze={eventTime:ze,lane:ge,tag:k.tag,payload:k.payload,callback:k.callback,next:null},_e===null?(oe=_e=ze,H=Se):_e=_e.next=ze,b|=ge;if(k=k.next,k===null){if(k=h.shared.pending,k===null)break;ge=k,k=ge.next,ge.next=null,h.lastBaseUpdate=ge,h.shared.pending=null}}while(!0);if(_e===null&&(H=Se),h.baseState=H,h.firstBaseUpdate=oe,h.lastBaseUpdate=_e,i=h.shared.interleaved,i!==null){h=i;do b|=h.lane,h=h.next;while(h!==i)}else m===null&&(h.shared.lanes=0);Ur|=b,t.lanes=b,t.memoizedState=Se}}function vh(t,i,a){if(t=i.effects,i.effects=null,t!==null)for(i=0;i<t.length;i++){var l=t[i],h=l.callback;if(h!==null){if(l.callback=null,l=a,typeof h!="function")throw Error(n(191,h));h.call(l)}}}var Ma={},vi=rr(Ma),Ea=rr(Ma),wa=rr(Ma);function Ir(t){if(t===Ma)throw Error(n(174));return t}function zc(t,i){switch(kt(wa,i),kt(Ea,t),kt(vi,Ma),t=i.nodeType,t){case 9:case 11:i=(i=i.documentElement)?i.namespaceURI:Ve(null,"");break;default:t=t===8?i.parentNode:i,i=t.namespaceURI||null,t=t.tagName,i=Ve(i,t)}Bt(vi),kt(vi,i)}function ys(){Bt(vi),Bt(Ea),Bt(wa)}function _h(t){Ir(wa.current);var i=Ir(vi.current),a=Ve(i,t.type);i!==a&&(kt(Ea,t),kt(vi,a))}function Uc(t){Ea.current===t&&(Bt(vi),Bt(Ea))}var Ht=rr(0);function Uo(t){for(var i=t;i!==null;){if(i.tag===13){var a=i.memoizedState;if(a!==null&&(a=a.dehydrated,a===null||a.data==="$?"||a.data==="$!"))return i}else if(i.tag===19&&i.memoizedProps.revealOrder!==void 0){if((i.flags&128)!==0)return i}else if(i.child!==null){i.child.return=i,i=i.child;continue}if(i===t)break;for(;i.sibling===null;){if(i.return===null||i.return===t)return null;i=i.return}i.sibling.return=i.return,i=i.sibling}return null}var kc=[];function Fc(){for(var t=0;t<kc.length;t++)kc[t]._workInProgressVersionPrimary=null;kc.length=0}var ko=N.ReactCurrentDispatcher,Oc=N.ReactCurrentBatchConfig,zr=0,Vt=null,Qt=null,nn=null,Fo=!1,ba=!1,Ta=0,jx=0;function hn(){throw Error(n(321))}function Bc(t,i){if(i===null)return!1;for(var a=0;a<i.length&&a<t.length;a++)if(!ii(t[a],i[a]))return!1;return!0}function jc(t,i,a,l,h,m){if(zr=m,Vt=i,i.memoizedState=null,i.updateQueue=null,i.lanes=0,ko.current=t===null||t.memoizedState===null?Wx:Xx,t=a(l,h),ba){m=0;do{if(ba=!1,Ta=0,25<=m)throw Error(n(301));m+=1,nn=Qt=null,i.updateQueue=null,ko.current=qx,t=a(l,h)}while(ba)}if(ko.current=jo,i=Qt!==null&&Qt.next!==null,zr=0,nn=Qt=Vt=null,Fo=!1,i)throw Error(n(300));return t}function Hc(){var t=Ta!==0;return Ta=0,t}function _i(){var t={memoizedState:null,baseState:null,baseQueue:null,queue:null,next:null};return nn===null?Vt.memoizedState=nn=t:nn=nn.next=t,nn}function Kn(){if(Qt===null){var t=Vt.alternate;t=t!==null?t.memoizedState:null}else t=Qt.next;var i=nn===null?Vt.memoizedState:nn.next;if(i!==null)nn=i,Qt=t;else{if(t===null)throw Error(n(310));Qt=t,t={memoizedState:Qt.memoizedState,baseState:Qt.baseState,baseQueue:Qt.baseQueue,queue:Qt.queue,next:null},nn===null?Vt.memoizedState=nn=t:nn=nn.next=t}return nn}function Aa(t,i){return typeof i=="function"?i(t):i}function Vc(t){var i=Kn(),a=i.queue;if(a===null)throw Error(n(311));a.lastRenderedReducer=t;var l=Qt,h=l.baseQueue,m=a.pending;if(m!==null){if(h!==null){var b=h.next;h.next=m.next,m.next=b}l.baseQueue=h=m,a.pending=null}if(h!==null){m=h.next,l=l.baseState;var k=b=null,H=null,oe=m;do{var _e=oe.lane;if((zr&_e)===_e)H!==null&&(H=H.next={lane:0,action:oe.action,hasEagerState:oe.hasEagerState,eagerState:oe.eagerState,next:null}),l=oe.hasEagerState?oe.eagerState:t(l,oe.action);else{var Se={lane:_e,action:oe.action,hasEagerState:oe.hasEagerState,eagerState:oe.eagerState,next:null};H===null?(k=H=Se,b=l):H=H.next=Se,Vt.lanes|=_e,Ur|=_e}oe=oe.next}while(oe!==null&&oe!==m);H===null?b=l:H.next=k,ii(l,i.memoizedState)||(Rn=!0),i.memoizedState=l,i.baseState=b,i.baseQueue=H,a.lastRenderedState=l}if(t=a.interleaved,t!==null){h=t;do m=h.lane,Vt.lanes|=m,Ur|=m,h=h.next;while(h!==t)}else h===null&&(a.lanes=0);return[i.memoizedState,a.dispatch]}function Gc(t){var i=Kn(),a=i.queue;if(a===null)throw Error(n(311));a.lastRenderedReducer=t;var l=a.dispatch,h=a.pending,m=i.memoizedState;if(h!==null){a.pending=null;var b=h=h.next;do m=t(m,b.action),b=b.next;while(b!==h);ii(m,i.memoizedState)||(Rn=!0),i.memoizedState=m,i.baseQueue===null&&(i.baseState=m),a.lastRenderedState=m}return[m,l]}function yh(){}function Sh(t,i){var a=Vt,l=Kn(),h=i(),m=!ii(l.memoizedState,h);if(m&&(l.memoizedState=h,Rn=!0),l=l.queue,Wc(wh.bind(null,a,l,t),[t]),l.getSnapshot!==i||m||nn!==null&&nn.memoizedState.tag&1){if(a.flags|=2048,Ca(9,Eh.bind(null,a,l,h,i),void 0,null),rn===null)throw Error(n(349));(zr&30)!==0||Mh(a,i,h)}return h}function Mh(t,i,a){t.flags|=16384,t={getSnapshot:i,value:a},i=Vt.updateQueue,i===null?(i={lastEffect:null,stores:null},Vt.updateQueue=i,i.stores=[t]):(a=i.stores,a===null?i.stores=[t]:a.push(t))}function Eh(t,i,a,l){i.value=a,i.getSnapshot=l,bh(i)&&Th(t)}function wh(t,i,a){return a(function(){bh(i)&&Th(t)})}function bh(t){var i=t.getSnapshot;t=t.value;try{var a=i();return!ii(t,a)}catch{return!0}}function Th(t){var i=Li(t,1);i!==null&&li(i,t,1,-1)}function Ah(t){var i=_i();return typeof t=="function"&&(t=t()),i.memoizedState=i.baseState=t,t={pending:null,interleaved:null,lanes:0,dispatch:null,lastRenderedReducer:Aa,lastRenderedState:t},i.queue=t,t=t.dispatch=Gx.bind(null,Vt,t),[i.memoizedState,t]}function Ca(t,i,a,l){return t={tag:t,create:i,destroy:a,deps:l,next:null},i=Vt.updateQueue,i===null?(i={lastEffect:null,stores:null},Vt.updateQueue=i,i.lastEffect=t.next=t):(a=i.lastEffect,a===null?i.lastEffect=t.next=t:(l=a.next,a.next=t,t.next=l,i.lastEffect=t)),t}function Ch(){return Kn().memoizedState}function Oo(t,i,a,l){var h=_i();Vt.flags|=t,h.memoizedState=Ca(1|i,a,void 0,l===void 0?null:l)}function Bo(t,i,a,l){var h=Kn();l=l===void 0?null:l;var m=void 0;if(Qt!==null){var b=Qt.memoizedState;if(m=b.destroy,l!==null&&Bc(l,b.deps)){h.memoizedState=Ca(i,a,m,l);return}}Vt.flags|=t,h.memoizedState=Ca(1|i,a,m,l)}function Rh(t,i){return Oo(8390656,8,t,i)}function Wc(t,i){return Bo(2048,8,t,i)}function Nh(t,i){return Bo(4,2,t,i)}function Ph(t,i){return Bo(4,4,t,i)}function Dh(t,i){if(typeof i=="function")return t=t(),i(t),function(){i(null)};if(i!=null)return t=t(),i.current=t,function(){i.current=null}}function Lh(t,i,a){return a=a!=null?a.concat([t]):null,Bo(4,4,Dh.bind(null,i,t),a)}function Xc(){}function Ih(t,i){var a=Kn();i=i===void 0?null:i;var l=a.memoizedState;return l!==null&&i!==null&&Bc(i,l[1])?l[0]:(a.memoizedState=[t,i],t)}function zh(t,i){var a=Kn();i=i===void 0?null:i;var l=a.memoizedState;return l!==null&&i!==null&&Bc(i,l[1])?l[0]:(t=t(),a.memoizedState=[t,i],t)}function Uh(t,i,a){return(zr&21)===0?(t.baseState&&(t.baseState=!1,Rn=!0),t.memoizedState=a):(ii(a,i)||(a=Sn(),Vt.lanes|=a,Ur|=a,t.baseState=!0),i)}function Hx(t,i){var a=Dt;Dt=a!==0&&4>a?a:4,t(!0);var l=Oc.transition;Oc.transition={};try{t(!1),i()}finally{Dt=a,Oc.transition=l}}function kh(){return Kn().memoizedState}function Vx(t,i,a){var l=fr(t);if(a={lane:l,action:a,hasEagerState:!1,eagerState:null,next:null},Fh(t))Oh(i,a);else if(a=mh(t,i,a,l),a!==null){var h=En();li(a,t,l,h),Bh(a,i,l)}}function Gx(t,i,a){var l=fr(t),h={lane:l,action:a,hasEagerState:!1,eagerState:null,next:null};if(Fh(t))Oh(i,h);else{var m=t.alternate;if(t.lanes===0&&(m===null||m.lanes===0)&&(m=i.lastRenderedReducer,m!==null))try{var b=i.lastRenderedState,k=m(b,a);if(h.hasEagerState=!0,h.eagerState=k,ii(k,b)){var H=i.interleaved;H===null?(h.next=h,Lc(i)):(h.next=H.next,H.next=h),i.interleaved=h;return}}catch{}finally{}a=mh(t,i,h,l),a!==null&&(h=En(),li(a,t,l,h),Bh(a,i,l))}}function Fh(t){var i=t.alternate;return t===Vt||i!==null&&i===Vt}function Oh(t,i){ba=Fo=!0;var a=t.pending;a===null?i.next=i:(i.next=a.next,a.next=i),t.pending=i}function Bh(t,i,a){if((a&4194240)!==0){var l=i.lanes;l&=t.pendingLanes,a|=l,i.lanes=a,$l(t,a)}}var jo={readContext:Yn,useCallback:hn,useContext:hn,useEffect:hn,useImperativeHandle:hn,useInsertionEffect:hn,useLayoutEffect:hn,useMemo:hn,useReducer:hn,useRef:hn,useState:hn,useDebugValue:hn,useDeferredValue:hn,useTransition:hn,useMutableSource:hn,useSyncExternalStore:hn,useId:hn,unstable_isNewReconciler:!1},Wx={readContext:Yn,useCallback:function(t,i){return _i().memoizedState=[t,i===void 0?null:i],t},useContext:Yn,useEffect:Rh,useImperativeHandle:function(t,i,a){return a=a!=null?a.concat([t]):null,Oo(4194308,4,Dh.bind(null,i,t),a)},useLayoutEffect:function(t,i){return Oo(4194308,4,t,i)},useInsertionEffect:function(t,i){return Oo(4,2,t,i)},useMemo:function(t,i){var a=_i();return i=i===void 0?null:i,t=t(),a.memoizedState=[t,i],t},useReducer:function(t,i,a){var l=_i();return i=a!==void 0?a(i):i,l.memoizedState=l.baseState=i,t={pending:null,interleaved:null,lanes:0,dispatch:null,lastRenderedReducer:t,lastRenderedState:i},l.queue=t,t=t.dispatch=Vx.bind(null,Vt,t),[l.memoizedState,t]},useRef:function(t){var i=_i();return t={current:t},i.memoizedState=t},useState:Ah,useDebugValue:Xc,useDeferredValue:function(t){return _i().memoizedState=t},useTransition:function(){var t=Ah(!1),i=t[0];return t=Hx.bind(null,t[1]),_i().memoizedState=t,[i,t]},useMutableSource:function(){},useSyncExternalStore:function(t,i,a){var l=Vt,h=_i();if(jt){if(a===void 0)throw Error(n(407));a=a()}else{if(a=i(),rn===null)throw Error(n(349));(zr&30)!==0||Mh(l,i,a)}h.memoizedState=a;var m={value:a,getSnapshot:i};return h.queue=m,Rh(wh.bind(null,l,m,t),[t]),l.flags|=2048,Ca(9,Eh.bind(null,l,m,a,i),void 0,null),a},useId:function(){var t=_i(),i=rn.identifierPrefix;if(jt){var a=Di,l=Pi;a=(l&~(1<<32-lt(l)-1)).toString(32)+a,i=":"+i+"R"+a,a=Ta++,0<a&&(i+="H"+a.toString(32)),i+=":"}else a=jx++,i=":"+i+"r"+a.toString(32)+":";return t.memoizedState=i},unstable_isNewReconciler:!1},Xx={readContext:Yn,useCallback:Ih,useContext:Yn,useEffect:Wc,useImperativeHandle:Lh,useInsertionEffect:Nh,useLayoutEffect:Ph,useMemo:zh,useReducer:Vc,useRef:Ch,useState:function(){return Vc(Aa)},useDebugValue:Xc,useDeferredValue:function(t){var i=Kn();return Uh(i,Qt.memoizedState,t)},useTransition:function(){var t=Vc(Aa)[0],i=Kn().memoizedState;return[t,i]},useMutableSource:yh,useSyncExternalStore:Sh,useId:kh,unstable_isNewReconciler:!1},qx={readContext:Yn,useCallback:Ih,useContext:Yn,useEffect:Wc,useImperativeHandle:Lh,useInsertionEffect:Nh,useLayoutEffect:Ph,useMemo:zh,useReducer:Gc,useRef:Ch,useState:function(){return Gc(Aa)},useDebugValue:Xc,useDeferredValue:function(t){var i=Kn();return Qt===null?i.memoizedState=t:Uh(i,Qt.memoizedState,t)},useTransition:function(){var t=Gc(Aa)[0],i=Kn().memoizedState;return[t,i]},useMutableSource:yh,useSyncExternalStore:Sh,useId:kh,unstable_isNewReconciler:!1};function si(t,i){if(t&&t.defaultProps){i=ne({},i),t=t.defaultProps;for(var a in t)i[a]===void 0&&(i[a]=t[a]);return i}return i}function qc(t,i,a,l){i=t.memoizedState,a=a(l,i),a=a==null?i:ne({},i,a),t.memoizedState=a,t.lanes===0&&(t.updateQueue.baseState=a)}var Ho={isMounted:function(t){return(t=t._reactInternals)?mi(t)===t:!1},enqueueSetState:function(t,i,a){t=t._reactInternals;var l=En(),h=fr(t),m=Ii(l,h);m.payload=i,a!=null&&(m.callback=a),i=lr(t,m,h),i!==null&&(li(i,t,h,l),Io(i,t,h))},enqueueReplaceState:function(t,i,a){t=t._reactInternals;var l=En(),h=fr(t),m=Ii(l,h);m.tag=1,m.payload=i,a!=null&&(m.callback=a),i=lr(t,m,h),i!==null&&(li(i,t,h,l),Io(i,t,h))},enqueueForceUpdate:function(t,i){t=t._reactInternals;var a=En(),l=fr(t),h=Ii(a,l);h.tag=2,i!=null&&(h.callback=i),i=lr(t,h,l),i!==null&&(li(i,t,l,a),Io(i,t,l))}};function jh(t,i,a,l,h,m,b){return t=t.stateNode,typeof t.shouldComponentUpdate=="function"?t.shouldComponentUpdate(l,m,b):i.prototype&&i.prototype.isPureReactComponent?!pa(a,l)||!pa(h,m):!0}function Hh(t,i,a){var l=!1,h=sr,m=i.contextType;return typeof m=="object"&&m!==null?m=Yn(m):(h=Cn(i)?Nr:fn.current,l=i.contextTypes,m=(l=l!=null)?hs(t,h):sr),i=new i(a,m),t.memoizedState=i.state!==null&&i.state!==void 0?i.state:null,i.updater=Ho,t.stateNode=i,i._reactInternals=t,l&&(t=t.stateNode,t.__reactInternalMemoizedUnmaskedChildContext=h,t.__reactInternalMemoizedMaskedChildContext=m),i}function Vh(t,i,a,l){t=i.state,typeof i.componentWillReceiveProps=="function"&&i.componentWillReceiveProps(a,l),typeof i.UNSAFE_componentWillReceiveProps=="function"&&i.UNSAFE_componentWillReceiveProps(a,l),i.state!==t&&Ho.enqueueReplaceState(i,i.state,null)}function $c(t,i,a,l){var h=t.stateNode;h.props=a,h.state=t.memoizedState,h.refs={},Ic(t);var m=i.contextType;typeof m=="object"&&m!==null?h.context=Yn(m):(m=Cn(i)?Nr:fn.current,h.context=hs(t,m)),h.state=t.memoizedState,m=i.getDerivedStateFromProps,typeof m=="function"&&(qc(t,i,m,a),h.state=t.memoizedState),typeof i.getDerivedStateFromProps=="function"||typeof h.getSnapshotBeforeUpdate=="function"||typeof h.UNSAFE_componentWillMount!="function"&&typeof h.componentWillMount!="function"||(i=h.state,typeof h.componentWillMount=="function"&&h.componentWillMount(),typeof h.UNSAFE_componentWillMount=="function"&&h.UNSAFE_componentWillMount(),i!==h.state&&Ho.enqueueReplaceState(h,h.state,null),zo(t,a,h,l),h.state=t.memoizedState),typeof h.componentDidMount=="function"&&(t.flags|=4194308)}function Ss(t,i){try{var a="",l=i;do a+=fe(l),l=l.return;while(l);var h=a}catch(m){h=`
Error generating stack: `+m.message+`
`+m.stack}return{value:t,source:i,stack:h,digest:null}}function Yc(t,i,a){return{value:t,source:null,stack:a??null,digest:i??null}}function Kc(t,i){try{console.error(i.value)}catch(a){setTimeout(function(){throw a})}}var $x=typeof WeakMap=="function"?WeakMap:Map;function Gh(t,i,a){a=Ii(-1,a),a.tag=3,a.payload={element:null};var l=i.value;return a.callback=function(){Yo||(Yo=!0,du=l),Kc(t,i)},a}function Wh(t,i,a){a=Ii(-1,a),a.tag=3;var l=t.type.getDerivedStateFromError;if(typeof l=="function"){var h=i.value;a.payload=function(){return l(h)},a.callback=function(){Kc(t,i)}}var m=t.stateNode;return m!==null&&typeof m.componentDidCatch=="function"&&(a.callback=function(){Kc(t,i),typeof l!="function"&&(ur===null?ur=new Set([this]):ur.add(this));var b=i.stack;this.componentDidCatch(i.value,{componentStack:b!==null?b:""})}),a}function Xh(t,i,a){var l=t.pingCache;if(l===null){l=t.pingCache=new $x;var h=new Set;l.set(i,h)}else h=l.get(i),h===void 0&&(h=new Set,l.set(i,h));h.has(a)||(h.add(a),t=l0.bind(null,t,i,a),i.then(t,t))}function qh(t){do{var i;if((i=t.tag===13)&&(i=t.memoizedState,i=i!==null?i.dehydrated!==null:!0),i)return t;t=t.return}while(t!==null);return null}function $h(t,i,a,l,h){return(t.mode&1)===0?(t===i?t.flags|=65536:(t.flags|=128,a.flags|=131072,a.flags&=-52805,a.tag===1&&(a.alternate===null?a.tag=17:(i=Ii(-1,1),i.tag=2,lr(a,i,1))),a.lanes|=1),t):(t.flags|=65536,t.lanes=h,t)}var Yx=N.ReactCurrentOwner,Rn=!1;function Mn(t,i,a,l){i.child=t===null?ph(i,null,a,l):xs(i,t.child,a,l)}function Yh(t,i,a,l,h){a=a.render;var m=i.ref;return _s(i,h),l=jc(t,i,a,l,m,h),a=Hc(),t!==null&&!Rn?(i.updateQueue=t.updateQueue,i.flags&=-2053,t.lanes&=~h,zi(t,i,h)):(jt&&a&&wc(i),i.flags|=1,Mn(t,i,l,h),i.child)}function Kh(t,i,a,l,h){if(t===null){var m=a.type;return typeof m=="function"&&!vu(m)&&m.defaultProps===void 0&&a.compare===null&&a.defaultProps===void 0?(i.tag=15,i.type=m,Zh(t,i,m,l,h)):(t=tl(a.type,null,l,i,i.mode,h),t.ref=i.ref,t.return=i,i.child=t)}if(m=t.child,(t.lanes&h)===0){var b=m.memoizedProps;if(a=a.compare,a=a!==null?a:pa,a(b,l)&&t.ref===i.ref)return zi(t,i,h)}return i.flags|=1,t=pr(m,l),t.ref=i.ref,t.return=i,i.child=t}function Zh(t,i,a,l,h){if(t!==null){var m=t.memoizedProps;if(pa(m,l)&&t.ref===i.ref)if(Rn=!1,i.pendingProps=l=m,(t.lanes&h)!==0)(t.flags&131072)!==0&&(Rn=!0);else return i.lanes=t.lanes,zi(t,i,h)}return Zc(t,i,a,l,h)}function Qh(t,i,a){var l=i.pendingProps,h=l.children,m=t!==null?t.memoizedState:null;if(l.mode==="hidden")if((i.mode&1)===0)i.memoizedState={baseLanes:0,cachePool:null,transitions:null},kt(Es,Bn),Bn|=a;else{if((a&1073741824)===0)return t=m!==null?m.baseLanes|a:a,i.lanes=i.childLanes=1073741824,i.memoizedState={baseLanes:t,cachePool:null,transitions:null},i.updateQueue=null,kt(Es,Bn),Bn|=t,null;i.memoizedState={baseLanes:0,cachePool:null,transitions:null},l=m!==null?m.baseLanes:a,kt(Es,Bn),Bn|=l}else m!==null?(l=m.baseLanes|a,i.memoizedState=null):l=a,kt(Es,Bn),Bn|=l;return Mn(t,i,h,a),i.child}function Jh(t,i){var a=i.ref;(t===null&&a!==null||t!==null&&t.ref!==a)&&(i.flags|=512,i.flags|=2097152)}function Zc(t,i,a,l,h){var m=Cn(a)?Nr:fn.current;return m=hs(i,m),_s(i,h),a=jc(t,i,a,l,m,h),l=Hc(),t!==null&&!Rn?(i.updateQueue=t.updateQueue,i.flags&=-2053,t.lanes&=~h,zi(t,i,h)):(jt&&l&&wc(i),i.flags|=1,Mn(t,i,a,h),i.child)}function ep(t,i,a,l,h){if(Cn(a)){var m=!0;To(i)}else m=!1;if(_s(i,h),i.stateNode===null)Go(t,i),Hh(i,a,l),$c(i,a,l,h),l=!0;else if(t===null){var b=i.stateNode,k=i.memoizedProps;b.props=k;var H=b.context,oe=a.contextType;typeof oe=="object"&&oe!==null?oe=Yn(oe):(oe=Cn(a)?Nr:fn.current,oe=hs(i,oe));var _e=a.getDerivedStateFromProps,Se=typeof _e=="function"||typeof b.getSnapshotBeforeUpdate=="function";Se||typeof b.UNSAFE_componentWillReceiveProps!="function"&&typeof b.componentWillReceiveProps!="function"||(k!==l||H!==oe)&&Vh(i,b,l,oe),or=!1;var ge=i.memoizedState;b.state=ge,zo(i,l,b,h),H=i.memoizedState,k!==l||ge!==H||An.current||or?(typeof _e=="function"&&(qc(i,a,_e,l),H=i.memoizedState),(k=or||jh(i,a,k,l,ge,H,oe))?(Se||typeof b.UNSAFE_componentWillMount!="function"&&typeof b.componentWillMount!="function"||(typeof b.componentWillMount=="function"&&b.componentWillMount(),typeof b.UNSAFE_componentWillMount=="function"&&b.UNSAFE_componentWillMount()),typeof b.componentDidMount=="function"&&(i.flags|=4194308)):(typeof b.componentDidMount=="function"&&(i.flags|=4194308),i.memoizedProps=l,i.memoizedState=H),b.props=l,b.state=H,b.context=oe,l=k):(typeof b.componentDidMount=="function"&&(i.flags|=4194308),l=!1)}else{b=i.stateNode,gh(t,i),k=i.memoizedProps,oe=i.type===i.elementType?k:si(i.type,k),b.props=oe,Se=i.pendingProps,ge=b.context,H=a.contextType,typeof H=="object"&&H!==null?H=Yn(H):(H=Cn(a)?Nr:fn.current,H=hs(i,H));var ze=a.getDerivedStateFromProps;(_e=typeof ze=="function"||typeof b.getSnapshotBeforeUpdate=="function")||typeof b.UNSAFE_componentWillReceiveProps!="function"&&typeof b.componentWillReceiveProps!="function"||(k!==Se||ge!==H)&&Vh(i,b,l,H),or=!1,ge=i.memoizedState,b.state=ge,zo(i,l,b,h);var Be=i.memoizedState;k!==Se||ge!==Be||An.current||or?(typeof ze=="function"&&(qc(i,a,ze,l),Be=i.memoizedState),(oe=or||jh(i,a,oe,l,ge,Be,H)||!1)?(_e||typeof b.UNSAFE_componentWillUpdate!="function"&&typeof b.componentWillUpdate!="function"||(typeof b.componentWillUpdate=="function"&&b.componentWillUpdate(l,Be,H),typeof b.UNSAFE_componentWillUpdate=="function"&&b.UNSAFE_componentWillUpdate(l,Be,H)),typeof b.componentDidUpdate=="function"&&(i.flags|=4),typeof b.getSnapshotBeforeUpdate=="function"&&(i.flags|=1024)):(typeof b.componentDidUpdate!="function"||k===t.memoizedProps&&ge===t.memoizedState||(i.flags|=4),typeof b.getSnapshotBeforeUpdate!="function"||k===t.memoizedProps&&ge===t.memoizedState||(i.flags|=1024),i.memoizedProps=l,i.memoizedState=Be),b.props=l,b.state=Be,b.context=H,l=oe):(typeof b.componentDidUpdate!="function"||k===t.memoizedProps&&ge===t.memoizedState||(i.flags|=4),typeof b.getSnapshotBeforeUpdate!="function"||k===t.memoizedProps&&ge===t.memoizedState||(i.flags|=1024),l=!1)}return Qc(t,i,a,l,m,h)}function Qc(t,i,a,l,h,m){Jh(t,i);var b=(i.flags&128)!==0;if(!l&&!b)return h&&sh(i,a,!1),zi(t,i,m);l=i.stateNode,Yx.current=i;var k=b&&typeof a.getDerivedStateFromError!="function"?null:l.render();return i.flags|=1,t!==null&&b?(i.child=xs(i,t.child,null,m),i.child=xs(i,null,k,m)):Mn(t,i,k,m),i.memoizedState=l.state,h&&sh(i,a,!0),i.child}function tp(t){var i=t.stateNode;i.pendingContext?ih(t,i.pendingContext,i.pendingContext!==i.context):i.context&&ih(t,i.context,!1),zc(t,i.containerInfo)}function np(t,i,a,l,h){return gs(),Cc(h),i.flags|=256,Mn(t,i,a,l),i.child}var Jc={dehydrated:null,treeContext:null,retryLane:0};function eu(t){return{baseLanes:t,cachePool:null,transitions:null}}function ip(t,i,a){var l=i.pendingProps,h=Ht.current,m=!1,b=(i.flags&128)!==0,k;if((k=b)||(k=t!==null&&t.memoizedState===null?!1:(h&2)!==0),k?(m=!0,i.flags&=-129):(t===null||t.memoizedState!==null)&&(h|=1),kt(Ht,h&1),t===null)return Ac(i),t=i.memoizedState,t!==null&&(t=t.dehydrated,t!==null)?((i.mode&1)===0?i.lanes=1:t.data==="$!"?i.lanes=8:i.lanes=1073741824,null):(b=l.children,t=l.fallback,m?(l=i.mode,m=i.child,b={mode:"hidden",children:b},(l&1)===0&&m!==null?(m.childLanes=0,m.pendingProps=b):m=nl(b,l,0,null),t=Br(t,l,a,null),m.return=i,t.return=i,m.sibling=t,i.child=m,i.child.memoizedState=eu(a),i.memoizedState=Jc,t):tu(i,b));if(h=t.memoizedState,h!==null&&(k=h.dehydrated,k!==null))return Kx(t,i,b,l,k,h,a);if(m){m=l.fallback,b=i.mode,h=t.child,k=h.sibling;var H={mode:"hidden",children:l.children};return(b&1)===0&&i.child!==h?(l=i.child,l.childLanes=0,l.pendingProps=H,i.deletions=null):(l=pr(h,H),l.subtreeFlags=h.subtreeFlags&14680064),k!==null?m=pr(k,m):(m=Br(m,b,a,null),m.flags|=2),m.return=i,l.return=i,l.sibling=m,i.child=l,l=m,m=i.child,b=t.child.memoizedState,b=b===null?eu(a):{baseLanes:b.baseLanes|a,cachePool:null,transitions:b.transitions},m.memoizedState=b,m.childLanes=t.childLanes&~a,i.memoizedState=Jc,l}return m=t.child,t=m.sibling,l=pr(m,{mode:"visible",children:l.children}),(i.mode&1)===0&&(l.lanes=a),l.return=i,l.sibling=null,t!==null&&(a=i.deletions,a===null?(i.deletions=[t],i.flags|=16):a.push(t)),i.child=l,i.memoizedState=null,l}function tu(t,i){return i=nl({mode:"visible",children:i},t.mode,0,null),i.return=t,t.child=i}function Vo(t,i,a,l){return l!==null&&Cc(l),xs(i,t.child,null,a),t=tu(i,i.pendingProps.children),t.flags|=2,i.memoizedState=null,t}function Kx(t,i,a,l,h,m,b){if(a)return i.flags&256?(i.flags&=-257,l=Yc(Error(n(422))),Vo(t,i,b,l)):i.memoizedState!==null?(i.child=t.child,i.flags|=128,null):(m=l.fallback,h=i.mode,l=nl({mode:"visible",children:l.children},h,0,null),m=Br(m,h,b,null),m.flags|=2,l.return=i,m.return=i,l.sibling=m,i.child=l,(i.mode&1)!==0&&xs(i,t.child,null,b),i.child.memoizedState=eu(b),i.memoizedState=Jc,m);if((i.mode&1)===0)return Vo(t,i,b,null);if(h.data==="$!"){if(l=h.nextSibling&&h.nextSibling.dataset,l)var k=l.dgst;return l=k,m=Error(n(419)),l=Yc(m,l,void 0),Vo(t,i,b,l)}if(k=(b&t.childLanes)!==0,Rn||k){if(l=rn,l!==null){switch(b&-b){case 4:h=2;break;case 16:h=8;break;case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:h=32;break;case 536870912:h=268435456;break;default:h=0}h=(h&(l.suspendedLanes|b))!==0?0:h,h!==0&&h!==m.retryLane&&(m.retryLane=h,Li(t,h),li(l,t,h,-1))}return xu(),l=Yc(Error(n(421))),Vo(t,i,b,l)}return h.data==="$?"?(i.flags|=128,i.child=t.child,i=c0.bind(null,t),h._reactRetry=i,null):(t=m.treeContext,On=ir(h.nextSibling),Fn=i,jt=!0,ri=null,t!==null&&(qn[$n++]=Pi,qn[$n++]=Di,qn[$n++]=Pr,Pi=t.id,Di=t.overflow,Pr=i),i=tu(i,l.children),i.flags|=4096,i)}function rp(t,i,a){t.lanes|=i;var l=t.alternate;l!==null&&(l.lanes|=i),Dc(t.return,i,a)}function nu(t,i,a,l,h){var m=t.memoizedState;m===null?t.memoizedState={isBackwards:i,rendering:null,renderingStartTime:0,last:l,tail:a,tailMode:h}:(m.isBackwards=i,m.rendering=null,m.renderingStartTime=0,m.last=l,m.tail=a,m.tailMode=h)}function sp(t,i,a){var l=i.pendingProps,h=l.revealOrder,m=l.tail;if(Mn(t,i,l.children,a),l=Ht.current,(l&2)!==0)l=l&1|2,i.flags|=128;else{if(t!==null&&(t.flags&128)!==0)e:for(t=i.child;t!==null;){if(t.tag===13)t.memoizedState!==null&&rp(t,a,i);else if(t.tag===19)rp(t,a,i);else if(t.child!==null){t.child.return=t,t=t.child;continue}if(t===i)break e;for(;t.sibling===null;){if(t.return===null||t.return===i)break e;t=t.return}t.sibling.return=t.return,t=t.sibling}l&=1}if(kt(Ht,l),(i.mode&1)===0)i.memoizedState=null;else switch(h){case"forwards":for(a=i.child,h=null;a!==null;)t=a.alternate,t!==null&&Uo(t)===null&&(h=a),a=a.sibling;a=h,a===null?(h=i.child,i.child=null):(h=a.sibling,a.sibling=null),nu(i,!1,h,a,m);break;case"backwards":for(a=null,h=i.child,i.child=null;h!==null;){if(t=h.alternate,t!==null&&Uo(t)===null){i.child=h;break}t=h.sibling,h.sibling=a,a=h,h=t}nu(i,!0,a,null,m);break;case"together":nu(i,!1,null,null,void 0);break;default:i.memoizedState=null}return i.child}function Go(t,i){(i.mode&1)===0&&t!==null&&(t.alternate=null,i.alternate=null,i.flags|=2)}function zi(t,i,a){if(t!==null&&(i.dependencies=t.dependencies),Ur|=i.lanes,(a&i.childLanes)===0)return null;if(t!==null&&i.child!==t.child)throw Error(n(153));if(i.child!==null){for(t=i.child,a=pr(t,t.pendingProps),i.child=a,a.return=i;t.sibling!==null;)t=t.sibling,a=a.sibling=pr(t,t.pendingProps),a.return=i;a.sibling=null}return i.child}function Zx(t,i,a){switch(i.tag){case 3:tp(i),gs();break;case 5:_h(i);break;case 1:Cn(i.type)&&To(i);break;case 4:zc(i,i.stateNode.containerInfo);break;case 10:var l=i.type._context,h=i.memoizedProps.value;kt(Do,l._currentValue),l._currentValue=h;break;case 13:if(l=i.memoizedState,l!==null)return l.dehydrated!==null?(kt(Ht,Ht.current&1),i.flags|=128,null):(a&i.child.childLanes)!==0?ip(t,i,a):(kt(Ht,Ht.current&1),t=zi(t,i,a),t!==null?t.sibling:null);kt(Ht,Ht.current&1);break;case 19:if(l=(a&i.childLanes)!==0,(t.flags&128)!==0){if(l)return sp(t,i,a);i.flags|=128}if(h=i.memoizedState,h!==null&&(h.rendering=null,h.tail=null,h.lastEffect=null),kt(Ht,Ht.current),l)break;return null;case 22:case 23:return i.lanes=0,Qh(t,i,a)}return zi(t,i,a)}var ap,iu,op,lp;ap=function(t,i){for(var a=i.child;a!==null;){if(a.tag===5||a.tag===6)t.appendChild(a.stateNode);else if(a.tag!==4&&a.child!==null){a.child.return=a,a=a.child;continue}if(a===i)break;for(;a.sibling===null;){if(a.return===null||a.return===i)return;a=a.return}a.sibling.return=a.return,a=a.sibling}},iu=function(){},op=function(t,i,a,l){var h=t.memoizedProps;if(h!==l){t=i.stateNode,Ir(vi.current);var m=null;switch(a){case"input":h=z(t,h),l=z(t,l),m=[];break;case"select":h=ne({},h,{value:void 0}),l=ne({},l,{value:void 0}),m=[];break;case"textarea":h=A(t,h),l=A(t,l),m=[];break;default:typeof h.onClick!="function"&&typeof l.onClick=="function"&&(t.onclick=Eo)}mt(a,l);var b;a=null;for(oe in h)if(!l.hasOwnProperty(oe)&&h.hasOwnProperty(oe)&&h[oe]!=null)if(oe==="style"){var k=h[oe];for(b in k)k.hasOwnProperty(b)&&(a||(a={}),a[b]="")}else oe!=="dangerouslySetInnerHTML"&&oe!=="children"&&oe!=="suppressContentEditableWarning"&&oe!=="suppressHydrationWarning"&&oe!=="autoFocus"&&(o.hasOwnProperty(oe)?m||(m=[]):(m=m||[]).push(oe,null));for(oe in l){var H=l[oe];if(k=h!=null?h[oe]:void 0,l.hasOwnProperty(oe)&&H!==k&&(H!=null||k!=null))if(oe==="style")if(k){for(b in k)!k.hasOwnProperty(b)||H&&H.hasOwnProperty(b)||(a||(a={}),a[b]="");for(b in H)H.hasOwnProperty(b)&&k[b]!==H[b]&&(a||(a={}),a[b]=H[b])}else a||(m||(m=[]),m.push(oe,a)),a=H;else oe==="dangerouslySetInnerHTML"?(H=H?H.__html:void 0,k=k?k.__html:void 0,H!=null&&k!==H&&(m=m||[]).push(oe,H)):oe==="children"?typeof H!="string"&&typeof H!="number"||(m=m||[]).push(oe,""+H):oe!=="suppressContentEditableWarning"&&oe!=="suppressHydrationWarning"&&(o.hasOwnProperty(oe)?(H!=null&&oe==="onScroll"&&Ot("scroll",t),m||k===H||(m=[])):(m=m||[]).push(oe,H))}a&&(m=m||[]).push("style",a);var oe=m;(i.updateQueue=oe)&&(i.flags|=4)}},lp=function(t,i,a,l){a!==l&&(i.flags|=4)};function Ra(t,i){if(!jt)switch(t.tailMode){case"hidden":i=t.tail;for(var a=null;i!==null;)i.alternate!==null&&(a=i),i=i.sibling;a===null?t.tail=null:a.sibling=null;break;case"collapsed":a=t.tail;for(var l=null;a!==null;)a.alternate!==null&&(l=a),a=a.sibling;l===null?i||t.tail===null?t.tail=null:t.tail.sibling=null:l.sibling=null}}function pn(t){var i=t.alternate!==null&&t.alternate.child===t.child,a=0,l=0;if(i)for(var h=t.child;h!==null;)a|=h.lanes|h.childLanes,l|=h.subtreeFlags&14680064,l|=h.flags&14680064,h.return=t,h=h.sibling;else for(h=t.child;h!==null;)a|=h.lanes|h.childLanes,l|=h.subtreeFlags,l|=h.flags,h.return=t,h=h.sibling;return t.subtreeFlags|=l,t.childLanes=a,i}function Qx(t,i,a){var l=i.pendingProps;switch(bc(i),i.tag){case 2:case 16:case 15:case 0:case 11:case 7:case 8:case 12:case 9:case 14:return pn(i),null;case 1:return Cn(i.type)&&bo(),pn(i),null;case 3:return l=i.stateNode,ys(),Bt(An),Bt(fn),Fc(),l.pendingContext&&(l.context=l.pendingContext,l.pendingContext=null),(t===null||t.child===null)&&(No(i)?i.flags|=4:t===null||t.memoizedState.isDehydrated&&(i.flags&256)===0||(i.flags|=1024,ri!==null&&(pu(ri),ri=null))),iu(t,i),pn(i),null;case 5:Uc(i);var h=Ir(wa.current);if(a=i.type,t!==null&&i.stateNode!=null)op(t,i,a,l,h),t.ref!==i.ref&&(i.flags|=512,i.flags|=2097152);else{if(!l){if(i.stateNode===null)throw Error(n(166));return pn(i),null}if(t=Ir(vi.current),No(i)){l=i.stateNode,a=i.type;var m=i.memoizedProps;switch(l[xi]=i,l[_a]=m,t=(i.mode&1)!==0,a){case"dialog":Ot("cancel",l),Ot("close",l);break;case"iframe":case"object":case"embed":Ot("load",l);break;case"video":case"audio":for(h=0;h<ga.length;h++)Ot(ga[h],l);break;case"source":Ot("error",l);break;case"img":case"image":case"link":Ot("error",l),Ot("load",l);break;case"details":Ot("toggle",l);break;case"input":ft(l,m),Ot("invalid",l);break;case"select":l._wrapperState={wasMultiple:!!m.multiple},Ot("invalid",l);break;case"textarea":ie(l,m),Ot("invalid",l)}mt(a,m),h=null;for(var b in m)if(m.hasOwnProperty(b)){var k=m[b];b==="children"?typeof k=="string"?l.textContent!==k&&(m.suppressHydrationWarning!==!0&&Mo(l.textContent,k,t),h=["children",k]):typeof k=="number"&&l.textContent!==""+k&&(m.suppressHydrationWarning!==!0&&Mo(l.textContent,k,t),h=["children",""+k]):o.hasOwnProperty(b)&&k!=null&&b==="onScroll"&&Ot("scroll",l)}switch(a){case"input":Et(l),Ke(l,m,!0);break;case"textarea":Et(l),ve(l);break;case"select":case"option":break;default:typeof m.onClick=="function"&&(l.onclick=Eo)}l=h,i.updateQueue=l,l!==null&&(i.flags|=4)}else{b=h.nodeType===9?h:h.ownerDocument,t==="http://www.w3.org/1999/xhtml"&&(t=he(a)),t==="http://www.w3.org/1999/xhtml"?a==="script"?(t=b.createElement("div"),t.innerHTML="<script><\/script>",t=t.removeChild(t.firstChild)):typeof l.is=="string"?t=b.createElement(a,{is:l.is}):(t=b.createElement(a),a==="select"&&(b=t,l.multiple?b.multiple=!0:l.size&&(b.size=l.size))):t=b.createElementNS(t,a),t[xi]=i,t[_a]=l,ap(t,i,!1,!1),i.stateNode=t;e:{switch(b=st(a,l),a){case"dialog":Ot("cancel",t),Ot("close",t),h=l;break;case"iframe":case"object":case"embed":Ot("load",t),h=l;break;case"video":case"audio":for(h=0;h<ga.length;h++)Ot(ga[h],t);h=l;break;case"source":Ot("error",t),h=l;break;case"img":case"image":case"link":Ot("error",t),Ot("load",t),h=l;break;case"details":Ot("toggle",t),h=l;break;case"input":ft(t,l),h=z(t,l),Ot("invalid",t);break;case"option":h=l;break;case"select":t._wrapperState={wasMultiple:!!l.multiple},h=ne({},l,{value:void 0}),Ot("invalid",t);break;case"textarea":ie(t,l),h=A(t,l),Ot("invalid",t);break;default:h=l}mt(a,h),k=h;for(m in k)if(k.hasOwnProperty(m)){var H=k[m];m==="style"?et(t,H):m==="dangerouslySetInnerHTML"?(H=H?H.__html:void 0,H!=null&&Ue(t,H)):m==="children"?typeof H=="string"?(a!=="textarea"||H!=="")&&ht(t,H):typeof H=="number"&&ht(t,""+H):m!=="suppressContentEditableWarning"&&m!=="suppressHydrationWarning"&&m!=="autoFocus"&&(o.hasOwnProperty(m)?H!=null&&m==="onScroll"&&Ot("scroll",t):H!=null&&L(t,m,H,b))}switch(a){case"input":Et(t),Ke(t,l,!1);break;case"textarea":Et(t),ve(t);break;case"option":l.value!=null&&t.setAttribute("value",""+Ce(l.value));break;case"select":t.multiple=!!l.multiple,m=l.value,m!=null?I(t,!!l.multiple,m,!1):l.defaultValue!=null&&I(t,!!l.multiple,l.defaultValue,!0);break;default:typeof h.onClick=="function"&&(t.onclick=Eo)}switch(a){case"button":case"input":case"select":case"textarea":l=!!l.autoFocus;break e;case"img":l=!0;break e;default:l=!1}}l&&(i.flags|=4)}i.ref!==null&&(i.flags|=512,i.flags|=2097152)}return pn(i),null;case 6:if(t&&i.stateNode!=null)lp(t,i,t.memoizedProps,l);else{if(typeof l!="string"&&i.stateNode===null)throw Error(n(166));if(a=Ir(wa.current),Ir(vi.current),No(i)){if(l=i.stateNode,a=i.memoizedProps,l[xi]=i,(m=l.nodeValue!==a)&&(t=Fn,t!==null))switch(t.tag){case 3:Mo(l.nodeValue,a,(t.mode&1)!==0);break;case 5:t.memoizedProps.suppressHydrationWarning!==!0&&Mo(l.nodeValue,a,(t.mode&1)!==0)}m&&(i.flags|=4)}else l=(a.nodeType===9?a:a.ownerDocument).createTextNode(l),l[xi]=i,i.stateNode=l}return pn(i),null;case 13:if(Bt(Ht),l=i.memoizedState,t===null||t.memoizedState!==null&&t.memoizedState.dehydrated!==null){if(jt&&On!==null&&(i.mode&1)!==0&&(i.flags&128)===0)dh(),gs(),i.flags|=98560,m=!1;else if(m=No(i),l!==null&&l.dehydrated!==null){if(t===null){if(!m)throw Error(n(318));if(m=i.memoizedState,m=m!==null?m.dehydrated:null,!m)throw Error(n(317));m[xi]=i}else gs(),(i.flags&128)===0&&(i.memoizedState=null),i.flags|=4;pn(i),m=!1}else ri!==null&&(pu(ri),ri=null),m=!0;if(!m)return i.flags&65536?i:null}return(i.flags&128)!==0?(i.lanes=a,i):(l=l!==null,l!==(t!==null&&t.memoizedState!==null)&&l&&(i.child.flags|=8192,(i.mode&1)!==0&&(t===null||(Ht.current&1)!==0?Jt===0&&(Jt=3):xu())),i.updateQueue!==null&&(i.flags|=4),pn(i),null);case 4:return ys(),iu(t,i),t===null&&xa(i.stateNode.containerInfo),pn(i),null;case 10:return Pc(i.type._context),pn(i),null;case 17:return Cn(i.type)&&bo(),pn(i),null;case 19:if(Bt(Ht),m=i.memoizedState,m===null)return pn(i),null;if(l=(i.flags&128)!==0,b=m.rendering,b===null)if(l)Ra(m,!1);else{if(Jt!==0||t!==null&&(t.flags&128)!==0)for(t=i.child;t!==null;){if(b=Uo(t),b!==null){for(i.flags|=128,Ra(m,!1),l=b.updateQueue,l!==null&&(i.updateQueue=l,i.flags|=4),i.subtreeFlags=0,l=a,a=i.child;a!==null;)m=a,t=l,m.flags&=14680066,b=m.alternate,b===null?(m.childLanes=0,m.lanes=t,m.child=null,m.subtreeFlags=0,m.memoizedProps=null,m.memoizedState=null,m.updateQueue=null,m.dependencies=null,m.stateNode=null):(m.childLanes=b.childLanes,m.lanes=b.lanes,m.child=b.child,m.subtreeFlags=0,m.deletions=null,m.memoizedProps=b.memoizedProps,m.memoizedState=b.memoizedState,m.updateQueue=b.updateQueue,m.type=b.type,t=b.dependencies,m.dependencies=t===null?null:{lanes:t.lanes,firstContext:t.firstContext}),a=a.sibling;return kt(Ht,Ht.current&1|2),i.child}t=t.sibling}m.tail!==null&&we()>ws&&(i.flags|=128,l=!0,Ra(m,!1),i.lanes=4194304)}else{if(!l)if(t=Uo(b),t!==null){if(i.flags|=128,l=!0,a=t.updateQueue,a!==null&&(i.updateQueue=a,i.flags|=4),Ra(m,!0),m.tail===null&&m.tailMode==="hidden"&&!b.alternate&&!jt)return pn(i),null}else 2*we()-m.renderingStartTime>ws&&a!==1073741824&&(i.flags|=128,l=!0,Ra(m,!1),i.lanes=4194304);m.isBackwards?(b.sibling=i.child,i.child=b):(a=m.last,a!==null?a.sibling=b:i.child=b,m.last=b)}return m.tail!==null?(i=m.tail,m.rendering=i,m.tail=i.sibling,m.renderingStartTime=we(),i.sibling=null,a=Ht.current,kt(Ht,l?a&1|2:a&1),i):(pn(i),null);case 22:case 23:return gu(),l=i.memoizedState!==null,t!==null&&t.memoizedState!==null!==l&&(i.flags|=8192),l&&(i.mode&1)!==0?(Bn&1073741824)!==0&&(pn(i),i.subtreeFlags&6&&(i.flags|=8192)):pn(i),null;case 24:return null;case 25:return null}throw Error(n(156,i.tag))}function Jx(t,i){switch(bc(i),i.tag){case 1:return Cn(i.type)&&bo(),t=i.flags,t&65536?(i.flags=t&-65537|128,i):null;case 3:return ys(),Bt(An),Bt(fn),Fc(),t=i.flags,(t&65536)!==0&&(t&128)===0?(i.flags=t&-65537|128,i):null;case 5:return Uc(i),null;case 13:if(Bt(Ht),t=i.memoizedState,t!==null&&t.dehydrated!==null){if(i.alternate===null)throw Error(n(340));gs()}return t=i.flags,t&65536?(i.flags=t&-65537|128,i):null;case 19:return Bt(Ht),null;case 4:return ys(),null;case 10:return Pc(i.type._context),null;case 22:case 23:return gu(),null;case 24:return null;default:return null}}var Wo=!1,mn=!1,e0=typeof WeakSet=="function"?WeakSet:Set,ke=null;function Ms(t,i){var a=t.ref;if(a!==null)if(typeof a=="function")try{a(null)}catch(l){Wt(t,i,l)}else a.current=null}function ru(t,i,a){try{a()}catch(l){Wt(t,i,l)}}var cp=!1;function t0(t,i){if(gc=uo,t=jf(),lc(t)){if("selectionStart"in t)var a={start:t.selectionStart,end:t.selectionEnd};else e:{a=(a=t.ownerDocument)&&a.defaultView||window;var l=a.getSelection&&a.getSelection();if(l&&l.rangeCount!==0){a=l.anchorNode;var h=l.anchorOffset,m=l.focusNode;l=l.focusOffset;try{a.nodeType,m.nodeType}catch{a=null;break e}var b=0,k=-1,H=-1,oe=0,_e=0,Se=t,ge=null;t:for(;;){for(var ze;Se!==a||h!==0&&Se.nodeType!==3||(k=b+h),Se!==m||l!==0&&Se.nodeType!==3||(H=b+l),Se.nodeType===3&&(b+=Se.nodeValue.length),(ze=Se.firstChild)!==null;)ge=Se,Se=ze;for(;;){if(Se===t)break t;if(ge===a&&++oe===h&&(k=b),ge===m&&++_e===l&&(H=b),(ze=Se.nextSibling)!==null)break;Se=ge,ge=Se.parentNode}Se=ze}a=k===-1||H===-1?null:{start:k,end:H}}else a=null}a=a||{start:0,end:0}}else a=null;for(xc={focusedElem:t,selectionRange:a},uo=!1,ke=i;ke!==null;)if(i=ke,t=i.child,(i.subtreeFlags&1028)!==0&&t!==null)t.return=i,ke=t;else for(;ke!==null;){i=ke;try{var Be=i.alternate;if((i.flags&1024)!==0)switch(i.tag){case 0:case 11:case 15:break;case 1:if(Be!==null){var He=Be.memoizedProps,Xt=Be.memoizedState,Z=i.stateNode,W=Z.getSnapshotBeforeUpdate(i.elementType===i.type?He:si(i.type,He),Xt);Z.__reactInternalSnapshotBeforeUpdate=W}break;case 3:var te=i.stateNode.containerInfo;te.nodeType===1?te.textContent="":te.nodeType===9&&te.documentElement&&te.removeChild(te.documentElement);break;case 5:case 6:case 4:case 17:break;default:throw Error(n(163))}}catch(be){Wt(i,i.return,be)}if(t=i.sibling,t!==null){t.return=i.return,ke=t;break}ke=i.return}return Be=cp,cp=!1,Be}function Na(t,i,a){var l=i.updateQueue;if(l=l!==null?l.lastEffect:null,l!==null){var h=l=l.next;do{if((h.tag&t)===t){var m=h.destroy;h.destroy=void 0,m!==void 0&&ru(i,a,m)}h=h.next}while(h!==l)}}function Xo(t,i){if(i=i.updateQueue,i=i!==null?i.lastEffect:null,i!==null){var a=i=i.next;do{if((a.tag&t)===t){var l=a.create;a.destroy=l()}a=a.next}while(a!==i)}}function su(t){var i=t.ref;if(i!==null){var a=t.stateNode;switch(t.tag){case 5:t=a;break;default:t=a}typeof i=="function"?i(t):i.current=t}}function up(t){var i=t.alternate;i!==null&&(t.alternate=null,up(i)),t.child=null,t.deletions=null,t.sibling=null,t.tag===5&&(i=t.stateNode,i!==null&&(delete i[xi],delete i[_a],delete i[Sc],delete i[kx],delete i[Fx])),t.stateNode=null,t.return=null,t.dependencies=null,t.memoizedProps=null,t.memoizedState=null,t.pendingProps=null,t.stateNode=null,t.updateQueue=null}function dp(t){return t.tag===5||t.tag===3||t.tag===4}function fp(t){e:for(;;){for(;t.sibling===null;){if(t.return===null||dp(t.return))return null;t=t.return}for(t.sibling.return=t.return,t=t.sibling;t.tag!==5&&t.tag!==6&&t.tag!==18;){if(t.flags&2||t.child===null||t.tag===4)continue e;t.child.return=t,t=t.child}if(!(t.flags&2))return t.stateNode}}function au(t,i,a){var l=t.tag;if(l===5||l===6)t=t.stateNode,i?a.nodeType===8?a.parentNode.insertBefore(t,i):a.insertBefore(t,i):(a.nodeType===8?(i=a.parentNode,i.insertBefore(t,a)):(i=a,i.appendChild(t)),a=a._reactRootContainer,a!=null||i.onclick!==null||(i.onclick=Eo));else if(l!==4&&(t=t.child,t!==null))for(au(t,i,a),t=t.sibling;t!==null;)au(t,i,a),t=t.sibling}function ou(t,i,a){var l=t.tag;if(l===5||l===6)t=t.stateNode,i?a.insertBefore(t,i):a.appendChild(t);else if(l!==4&&(t=t.child,t!==null))for(ou(t,i,a),t=t.sibling;t!==null;)ou(t,i,a),t=t.sibling}var on=null,ai=!1;function cr(t,i,a){for(a=a.child;a!==null;)hp(t,i,a),a=a.sibling}function hp(t,i,a){if(xt&&typeof xt.onCommitFiberUnmount=="function")try{xt.onCommitFiberUnmount(At,a)}catch{}switch(a.tag){case 5:mn||Ms(a,i);case 6:var l=on,h=ai;on=null,cr(t,i,a),on=l,ai=h,on!==null&&(ai?(t=on,a=a.stateNode,t.nodeType===8?t.parentNode.removeChild(a):t.removeChild(a)):on.removeChild(a.stateNode));break;case 18:on!==null&&(ai?(t=on,a=a.stateNode,t.nodeType===8?yc(t.parentNode,a):t.nodeType===1&&yc(t,a),la(t)):yc(on,a.stateNode));break;case 4:l=on,h=ai,on=a.stateNode.containerInfo,ai=!0,cr(t,i,a),on=l,ai=h;break;case 0:case 11:case 14:case 15:if(!mn&&(l=a.updateQueue,l!==null&&(l=l.lastEffect,l!==null))){h=l=l.next;do{var m=h,b=m.destroy;m=m.tag,b!==void 0&&((m&2)!==0||(m&4)!==0)&&ru(a,i,b),h=h.next}while(h!==l)}cr(t,i,a);break;case 1:if(!mn&&(Ms(a,i),l=a.stateNode,typeof l.componentWillUnmount=="function"))try{l.props=a.memoizedProps,l.state=a.memoizedState,l.componentWillUnmount()}catch(k){Wt(a,i,k)}cr(t,i,a);break;case 21:cr(t,i,a);break;case 22:a.mode&1?(mn=(l=mn)||a.memoizedState!==null,cr(t,i,a),mn=l):cr(t,i,a);break;default:cr(t,i,a)}}function pp(t){var i=t.updateQueue;if(i!==null){t.updateQueue=null;var a=t.stateNode;a===null&&(a=t.stateNode=new e0),i.forEach(function(l){var h=u0.bind(null,t,l);a.has(l)||(a.add(l),l.then(h,h))})}}function oi(t,i){var a=i.deletions;if(a!==null)for(var l=0;l<a.length;l++){var h=a[l];try{var m=t,b=i,k=b;e:for(;k!==null;){switch(k.tag){case 5:on=k.stateNode,ai=!1;break e;case 3:on=k.stateNode.containerInfo,ai=!0;break e;case 4:on=k.stateNode.containerInfo,ai=!0;break e}k=k.return}if(on===null)throw Error(n(160));hp(m,b,h),on=null,ai=!1;var H=h.alternate;H!==null&&(H.return=null),h.return=null}catch(oe){Wt(h,i,oe)}}if(i.subtreeFlags&12854)for(i=i.child;i!==null;)mp(i,t),i=i.sibling}function mp(t,i){var a=t.alternate,l=t.flags;switch(t.tag){case 0:case 11:case 14:case 15:if(oi(i,t),yi(t),l&4){try{Na(3,t,t.return),Xo(3,t)}catch(He){Wt(t,t.return,He)}try{Na(5,t,t.return)}catch(He){Wt(t,t.return,He)}}break;case 1:oi(i,t),yi(t),l&512&&a!==null&&Ms(a,a.return);break;case 5:if(oi(i,t),yi(t),l&512&&a!==null&&Ms(a,a.return),t.flags&32){var h=t.stateNode;try{ht(h,"")}catch(He){Wt(t,t.return,He)}}if(l&4&&(h=t.stateNode,h!=null)){var m=t.memoizedProps,b=a!==null?a.memoizedProps:m,k=t.type,H=t.updateQueue;if(t.updateQueue=null,H!==null)try{k==="input"&&m.type==="radio"&&m.name!=null&&tt(h,m),st(k,b);var oe=st(k,m);for(b=0;b<H.length;b+=2){var _e=H[b],Se=H[b+1];_e==="style"?et(h,Se):_e==="dangerouslySetInnerHTML"?Ue(h,Se):_e==="children"?ht(h,Se):L(h,_e,Se,oe)}switch(k){case"input":ot(h,m);break;case"textarea":me(h,m);break;case"select":var ge=h._wrapperState.wasMultiple;h._wrapperState.wasMultiple=!!m.multiple;var ze=m.value;ze!=null?I(h,!!m.multiple,ze,!1):ge!==!!m.multiple&&(m.defaultValue!=null?I(h,!!m.multiple,m.defaultValue,!0):I(h,!!m.multiple,m.multiple?[]:"",!1))}h[_a]=m}catch(He){Wt(t,t.return,He)}}break;case 6:if(oi(i,t),yi(t),l&4){if(t.stateNode===null)throw Error(n(162));h=t.stateNode,m=t.memoizedProps;try{h.nodeValue=m}catch(He){Wt(t,t.return,He)}}break;case 3:if(oi(i,t),yi(t),l&4&&a!==null&&a.memoizedState.isDehydrated)try{la(i.containerInfo)}catch(He){Wt(t,t.return,He)}break;case 4:oi(i,t),yi(t);break;case 13:oi(i,t),yi(t),h=t.child,h.flags&8192&&(m=h.memoizedState!==null,h.stateNode.isHidden=m,!m||h.alternate!==null&&h.alternate.memoizedState!==null||(uu=we())),l&4&&pp(t);break;case 22:if(_e=a!==null&&a.memoizedState!==null,t.mode&1?(mn=(oe=mn)||_e,oi(i,t),mn=oe):oi(i,t),yi(t),l&8192){if(oe=t.memoizedState!==null,(t.stateNode.isHidden=oe)&&!_e&&(t.mode&1)!==0)for(ke=t,_e=t.child;_e!==null;){for(Se=ke=_e;ke!==null;){switch(ge=ke,ze=ge.child,ge.tag){case 0:case 11:case 14:case 15:Na(4,ge,ge.return);break;case 1:Ms(ge,ge.return);var Be=ge.stateNode;if(typeof Be.componentWillUnmount=="function"){l=ge,a=ge.return;try{i=l,Be.props=i.memoizedProps,Be.state=i.memoizedState,Be.componentWillUnmount()}catch(He){Wt(l,a,He)}}break;case 5:Ms(ge,ge.return);break;case 22:if(ge.memoizedState!==null){vp(Se);continue}}ze!==null?(ze.return=ge,ke=ze):vp(Se)}_e=_e.sibling}e:for(_e=null,Se=t;;){if(Se.tag===5){if(_e===null){_e=Se;try{h=Se.stateNode,oe?(m=h.style,typeof m.setProperty=="function"?m.setProperty("display","none","important"):m.display="none"):(k=Se.stateNode,H=Se.memoizedProps.style,b=H!=null&&H.hasOwnProperty("display")?H.display:null,k.style.display=Je("display",b))}catch(He){Wt(t,t.return,He)}}}else if(Se.tag===6){if(_e===null)try{Se.stateNode.nodeValue=oe?"":Se.memoizedProps}catch(He){Wt(t,t.return,He)}}else if((Se.tag!==22&&Se.tag!==23||Se.memoizedState===null||Se===t)&&Se.child!==null){Se.child.return=Se,Se=Se.child;continue}if(Se===t)break e;for(;Se.sibling===null;){if(Se.return===null||Se.return===t)break e;_e===Se&&(_e=null),Se=Se.return}_e===Se&&(_e=null),Se.sibling.return=Se.return,Se=Se.sibling}}break;case 19:oi(i,t),yi(t),l&4&&pp(t);break;case 21:break;default:oi(i,t),yi(t)}}function yi(t){var i=t.flags;if(i&2){try{e:{for(var a=t.return;a!==null;){if(dp(a)){var l=a;break e}a=a.return}throw Error(n(160))}switch(l.tag){case 5:var h=l.stateNode;l.flags&32&&(ht(h,""),l.flags&=-33);var m=fp(t);ou(t,m,h);break;case 3:case 4:var b=l.stateNode.containerInfo,k=fp(t);au(t,k,b);break;default:throw Error(n(161))}}catch(H){Wt(t,t.return,H)}t.flags&=-3}i&4096&&(t.flags&=-4097)}function n0(t,i,a){ke=t,gp(t)}function gp(t,i,a){for(var l=(t.mode&1)!==0;ke!==null;){var h=ke,m=h.child;if(h.tag===22&&l){var b=h.memoizedState!==null||Wo;if(!b){var k=h.alternate,H=k!==null&&k.memoizedState!==null||mn;k=Wo;var oe=mn;if(Wo=b,(mn=H)&&!oe)for(ke=h;ke!==null;)b=ke,H=b.child,b.tag===22&&b.memoizedState!==null?_p(h):H!==null?(H.return=b,ke=H):_p(h);for(;m!==null;)ke=m,gp(m),m=m.sibling;ke=h,Wo=k,mn=oe}xp(t)}else(h.subtreeFlags&8772)!==0&&m!==null?(m.return=h,ke=m):xp(t)}}function xp(t){for(;ke!==null;){var i=ke;if((i.flags&8772)!==0){var a=i.alternate;try{if((i.flags&8772)!==0)switch(i.tag){case 0:case 11:case 15:mn||Xo(5,i);break;case 1:var l=i.stateNode;if(i.flags&4&&!mn)if(a===null)l.componentDidMount();else{var h=i.elementType===i.type?a.memoizedProps:si(i.type,a.memoizedProps);l.componentDidUpdate(h,a.memoizedState,l.__reactInternalSnapshotBeforeUpdate)}var m=i.updateQueue;m!==null&&vh(i,m,l);break;case 3:var b=i.updateQueue;if(b!==null){if(a=null,i.child!==null)switch(i.child.tag){case 5:a=i.child.stateNode;break;case 1:a=i.child.stateNode}vh(i,b,a)}break;case 5:var k=i.stateNode;if(a===null&&i.flags&4){a=k;var H=i.memoizedProps;switch(i.type){case"button":case"input":case"select":case"textarea":H.autoFocus&&a.focus();break;case"img":H.src&&(a.src=H.src)}}break;case 6:break;case 4:break;case 12:break;case 13:if(i.memoizedState===null){var oe=i.alternate;if(oe!==null){var _e=oe.memoizedState;if(_e!==null){var Se=_e.dehydrated;Se!==null&&la(Se)}}}break;case 19:case 17:case 21:case 22:case 23:case 25:break;default:throw Error(n(163))}mn||i.flags&512&&su(i)}catch(ge){Wt(i,i.return,ge)}}if(i===t){ke=null;break}if(a=i.sibling,a!==null){a.return=i.return,ke=a;break}ke=i.return}}function vp(t){for(;ke!==null;){var i=ke;if(i===t){ke=null;break}var a=i.sibling;if(a!==null){a.return=i.return,ke=a;break}ke=i.return}}function _p(t){for(;ke!==null;){var i=ke;try{switch(i.tag){case 0:case 11:case 15:var a=i.return;try{Xo(4,i)}catch(H){Wt(i,a,H)}break;case 1:var l=i.stateNode;if(typeof l.componentDidMount=="function"){var h=i.return;try{l.componentDidMount()}catch(H){Wt(i,h,H)}}var m=i.return;try{su(i)}catch(H){Wt(i,m,H)}break;case 5:var b=i.return;try{su(i)}catch(H){Wt(i,b,H)}}}catch(H){Wt(i,i.return,H)}if(i===t){ke=null;break}var k=i.sibling;if(k!==null){k.return=i.return,ke=k;break}ke=i.return}}var i0=Math.ceil,qo=N.ReactCurrentDispatcher,lu=N.ReactCurrentOwner,Zn=N.ReactCurrentBatchConfig,St=0,rn=null,$t=null,ln=0,Bn=0,Es=rr(0),Jt=0,Pa=null,Ur=0,$o=0,cu=0,Da=null,Nn=null,uu=0,ws=1/0,Ui=null,Yo=!1,du=null,ur=null,Ko=!1,dr=null,Zo=0,La=0,fu=null,Qo=-1,Jo=0;function En(){return(St&6)!==0?we():Qo!==-1?Qo:Qo=we()}function fr(t){return(t.mode&1)===0?1:(St&2)!==0&&ln!==0?ln&-ln:Bx.transition!==null?(Jo===0&&(Jo=Sn()),Jo):(t=Dt,t!==0||(t=window.event,t=t===void 0?16:Sf(t.type)),t)}function li(t,i,a,l){if(50<La)throw La=0,fu=null,Error(n(185));Tn(t,a,l),((St&2)===0||t!==rn)&&(t===rn&&((St&2)===0&&($o|=a),Jt===4&&hr(t,ln)),Pn(t,l),a===1&&St===0&&(i.mode&1)===0&&(ws=we()+500,Ao&&ar()))}function Pn(t,i){var a=t.callbackNode;Wn(t,i);var l=gi(t,t===rn?ln:0);if(l===0)a!==null&&ue(a),t.callbackNode=null,t.callbackPriority=0;else if(i=l&-l,t.callbackPriority!==i){if(a!=null&&ue(a),i===1)t.tag===0?Ox(Sp.bind(null,t)):ah(Sp.bind(null,t)),zx(function(){(St&6)===0&&ar()}),a=null;else{switch(hf(l)){case 1:a=je;break;case 4:a=nt;break;case 16:a=rt;break;case 536870912:a=_t;break;default:a=rt}a=Rp(a,yp.bind(null,t))}t.callbackPriority=i,t.callbackNode=a}}function yp(t,i){if(Qo=-1,Jo=0,(St&6)!==0)throw Error(n(327));var a=t.callbackNode;if(bs()&&t.callbackNode!==a)return null;var l=gi(t,t===rn?ln:0);if(l===0)return null;if((l&30)!==0||(l&t.expiredLanes)!==0||i)i=el(t,l);else{i=l;var h=St;St|=2;var m=Ep();(rn!==t||ln!==i)&&(Ui=null,ws=we()+500,Fr(t,i));do try{a0();break}catch(k){Mp(t,k)}while(!0);Nc(),qo.current=m,St=h,$t!==null?i=0:(rn=null,ln=0,i=Jt)}if(i!==0){if(i===2&&(h=Ci(t),h!==0&&(l=h,i=hu(t,h))),i===1)throw a=Pa,Fr(t,0),hr(t,l),Pn(t,we()),a;if(i===6)hr(t,l);else{if(h=t.current.alternate,(l&30)===0&&!r0(h)&&(i=el(t,l),i===2&&(m=Ci(t),m!==0&&(l=m,i=hu(t,m))),i===1))throw a=Pa,Fr(t,0),hr(t,l),Pn(t,we()),a;switch(t.finishedWork=h,t.finishedLanes=l,i){case 0:case 1:throw Error(n(345));case 2:Or(t,Nn,Ui);break;case 3:if(hr(t,l),(l&130023424)===l&&(i=uu+500-we(),10<i)){if(gi(t,0)!==0)break;if(h=t.suspendedLanes,(h&l)!==l){En(),t.pingedLanes|=t.suspendedLanes&h;break}t.timeoutHandle=_c(Or.bind(null,t,Nn,Ui),i);break}Or(t,Nn,Ui);break;case 4:if(hr(t,l),(l&4194240)===l)break;for(i=t.eventTimes,h=-1;0<l;){var b=31-lt(l);m=1<<b,b=i[b],b>h&&(h=b),l&=~m}if(l=h,l=we()-l,l=(120>l?120:480>l?480:1080>l?1080:1920>l?1920:3e3>l?3e3:4320>l?4320:1960*i0(l/1960))-l,10<l){t.timeoutHandle=_c(Or.bind(null,t,Nn,Ui),l);break}Or(t,Nn,Ui);break;case 5:Or(t,Nn,Ui);break;default:throw Error(n(329))}}}return Pn(t,we()),t.callbackNode===a?yp.bind(null,t):null}function hu(t,i){var a=Da;return t.current.memoizedState.isDehydrated&&(Fr(t,i).flags|=256),t=el(t,i),t!==2&&(i=Nn,Nn=a,i!==null&&pu(i)),t}function pu(t){Nn===null?Nn=t:Nn.push.apply(Nn,t)}function r0(t){for(var i=t;;){if(i.flags&16384){var a=i.updateQueue;if(a!==null&&(a=a.stores,a!==null))for(var l=0;l<a.length;l++){var h=a[l],m=h.getSnapshot;h=h.value;try{if(!ii(m(),h))return!1}catch{return!1}}}if(a=i.child,i.subtreeFlags&16384&&a!==null)a.return=i,i=a;else{if(i===t)break;for(;i.sibling===null;){if(i.return===null||i.return===t)return!0;i=i.return}i.sibling.return=i.return,i=i.sibling}}return!0}function hr(t,i){for(i&=~cu,i&=~$o,t.suspendedLanes|=i,t.pingedLanes&=~i,t=t.expirationTimes;0<i;){var a=31-lt(i),l=1<<a;t[a]=-1,i&=~l}}function Sp(t){if((St&6)!==0)throw Error(n(327));bs();var i=gi(t,0);if((i&1)===0)return Pn(t,we()),null;var a=el(t,i);if(t.tag!==0&&a===2){var l=Ci(t);l!==0&&(i=l,a=hu(t,l))}if(a===1)throw a=Pa,Fr(t,0),hr(t,i),Pn(t,we()),a;if(a===6)throw Error(n(345));return t.finishedWork=t.current.alternate,t.finishedLanes=i,Or(t,Nn,Ui),Pn(t,we()),null}function mu(t,i){var a=St;St|=1;try{return t(i)}finally{St=a,St===0&&(ws=we()+500,Ao&&ar())}}function kr(t){dr!==null&&dr.tag===0&&(St&6)===0&&bs();var i=St;St|=1;var a=Zn.transition,l=Dt;try{if(Zn.transition=null,Dt=1,t)return t()}finally{Dt=l,Zn.transition=a,St=i,(St&6)===0&&ar()}}function gu(){Bn=Es.current,Bt(Es)}function Fr(t,i){t.finishedWork=null,t.finishedLanes=0;var a=t.timeoutHandle;if(a!==-1&&(t.timeoutHandle=-1,Ix(a)),$t!==null)for(a=$t.return;a!==null;){var l=a;switch(bc(l),l.tag){case 1:l=l.type.childContextTypes,l!=null&&bo();break;case 3:ys(),Bt(An),Bt(fn),Fc();break;case 5:Uc(l);break;case 4:ys();break;case 13:Bt(Ht);break;case 19:Bt(Ht);break;case 10:Pc(l.type._context);break;case 22:case 23:gu()}a=a.return}if(rn=t,$t=t=pr(t.current,null),ln=Bn=i,Jt=0,Pa=null,cu=$o=Ur=0,Nn=Da=null,Lr!==null){for(i=0;i<Lr.length;i++)if(a=Lr[i],l=a.interleaved,l!==null){a.interleaved=null;var h=l.next,m=a.pending;if(m!==null){var b=m.next;m.next=h,l.next=b}a.pending=l}Lr=null}return t}function Mp(t,i){do{var a=$t;try{if(Nc(),ko.current=jo,Fo){for(var l=Vt.memoizedState;l!==null;){var h=l.queue;h!==null&&(h.pending=null),l=l.next}Fo=!1}if(zr=0,nn=Qt=Vt=null,ba=!1,Ta=0,lu.current=null,a===null||a.return===null){Jt=1,Pa=i,$t=null;break}e:{var m=t,b=a.return,k=a,H=i;if(i=ln,k.flags|=32768,H!==null&&typeof H=="object"&&typeof H.then=="function"){var oe=H,_e=k,Se=_e.tag;if((_e.mode&1)===0&&(Se===0||Se===11||Se===15)){var ge=_e.alternate;ge?(_e.updateQueue=ge.updateQueue,_e.memoizedState=ge.memoizedState,_e.lanes=ge.lanes):(_e.updateQueue=null,_e.memoizedState=null)}var ze=qh(b);if(ze!==null){ze.flags&=-257,$h(ze,b,k,m,i),ze.mode&1&&Xh(m,oe,i),i=ze,H=oe;var Be=i.updateQueue;if(Be===null){var He=new Set;He.add(H),i.updateQueue=He}else Be.add(H);break e}else{if((i&1)===0){Xh(m,oe,i),xu();break e}H=Error(n(426))}}else if(jt&&k.mode&1){var Xt=qh(b);if(Xt!==null){(Xt.flags&65536)===0&&(Xt.flags|=256),$h(Xt,b,k,m,i),Cc(Ss(H,k));break e}}m=H=Ss(H,k),Jt!==4&&(Jt=2),Da===null?Da=[m]:Da.push(m),m=b;do{switch(m.tag){case 3:m.flags|=65536,i&=-i,m.lanes|=i;var Z=Gh(m,H,i);xh(m,Z);break e;case 1:k=H;var W=m.type,te=m.stateNode;if((m.flags&128)===0&&(typeof W.getDerivedStateFromError=="function"||te!==null&&typeof te.componentDidCatch=="function"&&(ur===null||!ur.has(te)))){m.flags|=65536,i&=-i,m.lanes|=i;var be=Wh(m,k,i);xh(m,be);break e}}m=m.return}while(m!==null)}bp(a)}catch(Xe){i=Xe,$t===a&&a!==null&&($t=a=a.return);continue}break}while(!0)}function Ep(){var t=qo.current;return qo.current=jo,t===null?jo:t}function xu(){(Jt===0||Jt===3||Jt===2)&&(Jt=4),rn===null||(Ur&268435455)===0&&($o&268435455)===0||hr(rn,ln)}function el(t,i){var a=St;St|=2;var l=Ep();(rn!==t||ln!==i)&&(Ui=null,Fr(t,i));do try{s0();break}catch(h){Mp(t,h)}while(!0);if(Nc(),St=a,qo.current=l,$t!==null)throw Error(n(261));return rn=null,ln=0,Jt}function s0(){for(;$t!==null;)wp($t)}function a0(){for(;$t!==null&&!$();)wp($t)}function wp(t){var i=Cp(t.alternate,t,Bn);t.memoizedProps=t.pendingProps,i===null?bp(t):$t=i,lu.current=null}function bp(t){var i=t;do{var a=i.alternate;if(t=i.return,(i.flags&32768)===0){if(a=Qx(a,i,Bn),a!==null){$t=a;return}}else{if(a=Jx(a,i),a!==null){a.flags&=32767,$t=a;return}if(t!==null)t.flags|=32768,t.subtreeFlags=0,t.deletions=null;else{Jt=6,$t=null;return}}if(i=i.sibling,i!==null){$t=i;return}$t=i=t}while(i!==null);Jt===0&&(Jt=5)}function Or(t,i,a){var l=Dt,h=Zn.transition;try{Zn.transition=null,Dt=1,o0(t,i,a,l)}finally{Zn.transition=h,Dt=l}return null}function o0(t,i,a,l){do bs();while(dr!==null);if((St&6)!==0)throw Error(n(327));a=t.finishedWork;var h=t.finishedLanes;if(a===null)return null;if(t.finishedWork=null,t.finishedLanes=0,a===t.current)throw Error(n(177));t.callbackNode=null,t.callbackPriority=0;var m=a.lanes|a.childLanes;if(oo(t,m),t===rn&&($t=rn=null,ln=0),(a.subtreeFlags&2064)===0&&(a.flags&2064)===0||Ko||(Ko=!0,Rp(rt,function(){return bs(),null})),m=(a.flags&15990)!==0,(a.subtreeFlags&15990)!==0||m){m=Zn.transition,Zn.transition=null;var b=Dt;Dt=1;var k=St;St|=4,lu.current=null,t0(t,a),mp(a,t),Ax(xc),uo=!!gc,xc=gc=null,t.current=a,n0(a),Te(),St=k,Dt=b,Zn.transition=m}else t.current=a;if(Ko&&(Ko=!1,dr=t,Zo=h),m=t.pendingLanes,m===0&&(ur=null),un(a.stateNode),Pn(t,we()),i!==null)for(l=t.onRecoverableError,a=0;a<i.length;a++)h=i[a],l(h.value,{componentStack:h.stack,digest:h.digest});if(Yo)throw Yo=!1,t=du,du=null,t;return(Zo&1)!==0&&t.tag!==0&&bs(),m=t.pendingLanes,(m&1)!==0?t===fu?La++:(La=0,fu=t):La=0,ar(),null}function bs(){if(dr!==null){var t=hf(Zo),i=Zn.transition,a=Dt;try{if(Zn.transition=null,Dt=16>t?16:t,dr===null)var l=!1;else{if(t=dr,dr=null,Zo=0,(St&6)!==0)throw Error(n(331));var h=St;for(St|=4,ke=t.current;ke!==null;){var m=ke,b=m.child;if((ke.flags&16)!==0){var k=m.deletions;if(k!==null){for(var H=0;H<k.length;H++){var oe=k[H];for(ke=oe;ke!==null;){var _e=ke;switch(_e.tag){case 0:case 11:case 15:Na(8,_e,m)}var Se=_e.child;if(Se!==null)Se.return=_e,ke=Se;else for(;ke!==null;){_e=ke;var ge=_e.sibling,ze=_e.return;if(up(_e),_e===oe){ke=null;break}if(ge!==null){ge.return=ze,ke=ge;break}ke=ze}}}var Be=m.alternate;if(Be!==null){var He=Be.child;if(He!==null){Be.child=null;do{var Xt=He.sibling;He.sibling=null,He=Xt}while(He!==null)}}ke=m}}if((m.subtreeFlags&2064)!==0&&b!==null)b.return=m,ke=b;else e:for(;ke!==null;){if(m=ke,(m.flags&2048)!==0)switch(m.tag){case 0:case 11:case 15:Na(9,m,m.return)}var Z=m.sibling;if(Z!==null){Z.return=m.return,ke=Z;break e}ke=m.return}}var W=t.current;for(ke=W;ke!==null;){b=ke;var te=b.child;if((b.subtreeFlags&2064)!==0&&te!==null)te.return=b,ke=te;else e:for(b=W;ke!==null;){if(k=ke,(k.flags&2048)!==0)try{switch(k.tag){case 0:case 11:case 15:Xo(9,k)}}catch(Xe){Wt(k,k.return,Xe)}if(k===b){ke=null;break e}var be=k.sibling;if(be!==null){be.return=k.return,ke=be;break e}ke=k.return}}if(St=h,ar(),xt&&typeof xt.onPostCommitFiberRoot=="function")try{xt.onPostCommitFiberRoot(At,t)}catch{}l=!0}return l}finally{Dt=a,Zn.transition=i}}return!1}function Tp(t,i,a){i=Ss(a,i),i=Gh(t,i,1),t=lr(t,i,1),i=En(),t!==null&&(Tn(t,1,i),Pn(t,i))}function Wt(t,i,a){if(t.tag===3)Tp(t,t,a);else for(;i!==null;){if(i.tag===3){Tp(i,t,a);break}else if(i.tag===1){var l=i.stateNode;if(typeof i.type.getDerivedStateFromError=="function"||typeof l.componentDidCatch=="function"&&(ur===null||!ur.has(l))){t=Ss(a,t),t=Wh(i,t,1),i=lr(i,t,1),t=En(),i!==null&&(Tn(i,1,t),Pn(i,t));break}}i=i.return}}function l0(t,i,a){var l=t.pingCache;l!==null&&l.delete(i),i=En(),t.pingedLanes|=t.suspendedLanes&a,rn===t&&(ln&a)===a&&(Jt===4||Jt===3&&(ln&130023424)===ln&&500>we()-uu?Fr(t,0):cu|=a),Pn(t,i)}function Ap(t,i){i===0&&((t.mode&1)===0?i=1:(i=ni,ni<<=1,(ni&130023424)===0&&(ni=4194304)));var a=En();t=Li(t,i),t!==null&&(Tn(t,i,a),Pn(t,a))}function c0(t){var i=t.memoizedState,a=0;i!==null&&(a=i.retryLane),Ap(t,a)}function u0(t,i){var a=0;switch(t.tag){case 13:var l=t.stateNode,h=t.memoizedState;h!==null&&(a=h.retryLane);break;case 19:l=t.stateNode;break;default:throw Error(n(314))}l!==null&&l.delete(i),Ap(t,a)}var Cp;Cp=function(t,i,a){if(t!==null)if(t.memoizedProps!==i.pendingProps||An.current)Rn=!0;else{if((t.lanes&a)===0&&(i.flags&128)===0)return Rn=!1,Zx(t,i,a);Rn=(t.flags&131072)!==0}else Rn=!1,jt&&(i.flags&1048576)!==0&&oh(i,Ro,i.index);switch(i.lanes=0,i.tag){case 2:var l=i.type;Go(t,i),t=i.pendingProps;var h=hs(i,fn.current);_s(i,a),h=jc(null,i,l,t,h,a);var m=Hc();return i.flags|=1,typeof h=="object"&&h!==null&&typeof h.render=="function"&&h.$$typeof===void 0?(i.tag=1,i.memoizedState=null,i.updateQueue=null,Cn(l)?(m=!0,To(i)):m=!1,i.memoizedState=h.state!==null&&h.state!==void 0?h.state:null,Ic(i),h.updater=Ho,i.stateNode=h,h._reactInternals=i,$c(i,l,t,a),i=Qc(null,i,l,!0,m,a)):(i.tag=0,jt&&m&&wc(i),Mn(null,i,h,a),i=i.child),i;case 16:l=i.elementType;e:{switch(Go(t,i),t=i.pendingProps,h=l._init,l=h(l._payload),i.type=l,h=i.tag=f0(l),t=si(l,t),h){case 0:i=Zc(null,i,l,t,a);break e;case 1:i=ep(null,i,l,t,a);break e;case 11:i=Yh(null,i,l,t,a);break e;case 14:i=Kh(null,i,l,si(l.type,t),a);break e}throw Error(n(306,l,""))}return i;case 0:return l=i.type,h=i.pendingProps,h=i.elementType===l?h:si(l,h),Zc(t,i,l,h,a);case 1:return l=i.type,h=i.pendingProps,h=i.elementType===l?h:si(l,h),ep(t,i,l,h,a);case 3:e:{if(tp(i),t===null)throw Error(n(387));l=i.pendingProps,m=i.memoizedState,h=m.element,gh(t,i),zo(i,l,null,a);var b=i.memoizedState;if(l=b.element,m.isDehydrated)if(m={element:l,isDehydrated:!1,cache:b.cache,pendingSuspenseBoundaries:b.pendingSuspenseBoundaries,transitions:b.transitions},i.updateQueue.baseState=m,i.memoizedState=m,i.flags&256){h=Ss(Error(n(423)),i),i=np(t,i,l,a,h);break e}else if(l!==h){h=Ss(Error(n(424)),i),i=np(t,i,l,a,h);break e}else for(On=ir(i.stateNode.containerInfo.firstChild),Fn=i,jt=!0,ri=null,a=ph(i,null,l,a),i.child=a;a;)a.flags=a.flags&-3|4096,a=a.sibling;else{if(gs(),l===h){i=zi(t,i,a);break e}Mn(t,i,l,a)}i=i.child}return i;case 5:return _h(i),t===null&&Ac(i),l=i.type,h=i.pendingProps,m=t!==null?t.memoizedProps:null,b=h.children,vc(l,h)?b=null:m!==null&&vc(l,m)&&(i.flags|=32),Jh(t,i),Mn(t,i,b,a),i.child;case 6:return t===null&&Ac(i),null;case 13:return ip(t,i,a);case 4:return zc(i,i.stateNode.containerInfo),l=i.pendingProps,t===null?i.child=xs(i,null,l,a):Mn(t,i,l,a),i.child;case 11:return l=i.type,h=i.pendingProps,h=i.elementType===l?h:si(l,h),Yh(t,i,l,h,a);case 7:return Mn(t,i,i.pendingProps,a),i.child;case 8:return Mn(t,i,i.pendingProps.children,a),i.child;case 12:return Mn(t,i,i.pendingProps.children,a),i.child;case 10:e:{if(l=i.type._context,h=i.pendingProps,m=i.memoizedProps,b=h.value,kt(Do,l._currentValue),l._currentValue=b,m!==null)if(ii(m.value,b)){if(m.children===h.children&&!An.current){i=zi(t,i,a);break e}}else for(m=i.child,m!==null&&(m.return=i);m!==null;){var k=m.dependencies;if(k!==null){b=m.child;for(var H=k.firstContext;H!==null;){if(H.context===l){if(m.tag===1){H=Ii(-1,a&-a),H.tag=2;var oe=m.updateQueue;if(oe!==null){oe=oe.shared;var _e=oe.pending;_e===null?H.next=H:(H.next=_e.next,_e.next=H),oe.pending=H}}m.lanes|=a,H=m.alternate,H!==null&&(H.lanes|=a),Dc(m.return,a,i),k.lanes|=a;break}H=H.next}}else if(m.tag===10)b=m.type===i.type?null:m.child;else if(m.tag===18){if(b=m.return,b===null)throw Error(n(341));b.lanes|=a,k=b.alternate,k!==null&&(k.lanes|=a),Dc(b,a,i),b=m.sibling}else b=m.child;if(b!==null)b.return=m;else for(b=m;b!==null;){if(b===i){b=null;break}if(m=b.sibling,m!==null){m.return=b.return,b=m;break}b=b.return}m=b}Mn(t,i,h.children,a),i=i.child}return i;case 9:return h=i.type,l=i.pendingProps.children,_s(i,a),h=Yn(h),l=l(h),i.flags|=1,Mn(t,i,l,a),i.child;case 14:return l=i.type,h=si(l,i.pendingProps),h=si(l.type,h),Kh(t,i,l,h,a);case 15:return Zh(t,i,i.type,i.pendingProps,a);case 17:return l=i.type,h=i.pendingProps,h=i.elementType===l?h:si(l,h),Go(t,i),i.tag=1,Cn(l)?(t=!0,To(i)):t=!1,_s(i,a),Hh(i,l,h),$c(i,l,h,a),Qc(null,i,l,!0,t,a);case 19:return sp(t,i,a);case 22:return Qh(t,i,a)}throw Error(n(156,i.tag))};function Rp(t,i){return le(t,i)}function d0(t,i,a,l){this.tag=t,this.key=a,this.sibling=this.child=this.return=this.stateNode=this.type=this.elementType=null,this.index=0,this.ref=null,this.pendingProps=i,this.dependencies=this.memoizedState=this.updateQueue=this.memoizedProps=null,this.mode=l,this.subtreeFlags=this.flags=0,this.deletions=null,this.childLanes=this.lanes=0,this.alternate=null}function Qn(t,i,a,l){return new d0(t,i,a,l)}function vu(t){return t=t.prototype,!(!t||!t.isReactComponent)}function f0(t){if(typeof t=="function")return vu(t)?1:0;if(t!=null){if(t=t.$$typeof,t===re)return 11;if(t===Y)return 14}return 2}function pr(t,i){var a=t.alternate;return a===null?(a=Qn(t.tag,i,t.key,t.mode),a.elementType=t.elementType,a.type=t.type,a.stateNode=t.stateNode,a.alternate=t,t.alternate=a):(a.pendingProps=i,a.type=t.type,a.flags=0,a.subtreeFlags=0,a.deletions=null),a.flags=t.flags&14680064,a.childLanes=t.childLanes,a.lanes=t.lanes,a.child=t.child,a.memoizedProps=t.memoizedProps,a.memoizedState=t.memoizedState,a.updateQueue=t.updateQueue,i=t.dependencies,a.dependencies=i===null?null:{lanes:i.lanes,firstContext:i.firstContext},a.sibling=t.sibling,a.index=t.index,a.ref=t.ref,a}function tl(t,i,a,l,h,m){var b=2;if(l=t,typeof t=="function")vu(t)&&(b=1);else if(typeof t=="string")b=5;else e:switch(t){case U:return Br(a.children,h,m,i);case B:b=8,h|=8;break;case P:return t=Qn(12,a,i,h|2),t.elementType=P,t.lanes=m,t;case Q:return t=Qn(13,a,i,h),t.elementType=Q,t.lanes=m,t;case ce:return t=Qn(19,a,i,h),t.elementType=ce,t.lanes=m,t;case G:return nl(a,h,m,i);default:if(typeof t=="object"&&t!==null)switch(t.$$typeof){case T:b=10;break e;case j:b=9;break e;case re:b=11;break e;case Y:b=14;break e;case K:b=16,l=null;break e}throw Error(n(130,t==null?t:typeof t,""))}return i=Qn(b,a,i,h),i.elementType=t,i.type=l,i.lanes=m,i}function Br(t,i,a,l){return t=Qn(7,t,l,i),t.lanes=a,t}function nl(t,i,a,l){return t=Qn(22,t,l,i),t.elementType=G,t.lanes=a,t.stateNode={isHidden:!1},t}function _u(t,i,a){return t=Qn(6,t,null,i),t.lanes=a,t}function yu(t,i,a){return i=Qn(4,t.children!==null?t.children:[],t.key,i),i.lanes=a,i.stateNode={containerInfo:t.containerInfo,pendingChildren:null,implementation:t.implementation},i}function h0(t,i,a,l,h){this.tag=i,this.containerInfo=t,this.finishedWork=this.pingCache=this.current=this.pendingChildren=null,this.timeoutHandle=-1,this.callbackNode=this.pendingContext=this.context=null,this.callbackPriority=0,this.eventTimes=Xn(0),this.expirationTimes=Xn(-1),this.entangledLanes=this.finishedLanes=this.mutableReadLanes=this.expiredLanes=this.pingedLanes=this.suspendedLanes=this.pendingLanes=0,this.entanglements=Xn(0),this.identifierPrefix=l,this.onRecoverableError=h,this.mutableSourceEagerHydrationData=null}function Su(t,i,a,l,h,m,b,k,H){return t=new h0(t,i,a,k,H),i===1?(i=1,m===!0&&(i|=8)):i=0,m=Qn(3,null,null,i),t.current=m,m.stateNode=t,m.memoizedState={element:l,isDehydrated:a,cache:null,transitions:null,pendingSuspenseBoundaries:null},Ic(m),t}function p0(t,i,a){var l=3<arguments.length&&arguments[3]!==void 0?arguments[3]:null;return{$$typeof:D,key:l==null?null:""+l,children:t,containerInfo:i,implementation:a}}function Np(t){if(!t)return sr;t=t._reactInternals;e:{if(mi(t)!==t||t.tag!==1)throw Error(n(170));var i=t;do{switch(i.tag){case 3:i=i.stateNode.context;break e;case 1:if(Cn(i.type)){i=i.stateNode.__reactInternalMemoizedMergedChildContext;break e}}i=i.return}while(i!==null);throw Error(n(171))}if(t.tag===1){var a=t.type;if(Cn(a))return rh(t,a,i)}return i}function Pp(t,i,a,l,h,m,b,k,H){return t=Su(a,l,!0,t,h,m,b,k,H),t.context=Np(null),a=t.current,l=En(),h=fr(a),m=Ii(l,h),m.callback=i??null,lr(a,m,h),t.current.lanes=h,Tn(t,h,l),Pn(t,l),t}function il(t,i,a,l){var h=i.current,m=En(),b=fr(h);return a=Np(a),i.context===null?i.context=a:i.pendingContext=a,i=Ii(m,b),i.payload={element:t},l=l===void 0?null:l,l!==null&&(i.callback=l),t=lr(h,i,b),t!==null&&(li(t,h,b,m),Io(t,h,b)),b}function rl(t){if(t=t.current,!t.child)return null;switch(t.child.tag){case 5:return t.child.stateNode;default:return t.child.stateNode}}function Dp(t,i){if(t=t.memoizedState,t!==null&&t.dehydrated!==null){var a=t.retryLane;t.retryLane=a!==0&&a<i?a:i}}function Mu(t,i){Dp(t,i),(t=t.alternate)&&Dp(t,i)}function m0(){return null}var Lp=typeof reportError=="function"?reportError:function(t){console.error(t)};function Eu(t){this._internalRoot=t}sl.prototype.render=Eu.prototype.render=function(t){var i=this._internalRoot;if(i===null)throw Error(n(409));il(t,i,null,null)},sl.prototype.unmount=Eu.prototype.unmount=function(){var t=this._internalRoot;if(t!==null){this._internalRoot=null;var i=t.containerInfo;kr(function(){il(null,t,null,null)}),i[Ri]=null}};function sl(t){this._internalRoot=t}sl.prototype.unstable_scheduleHydration=function(t){if(t){var i=gf();t={blockedOn:null,target:t,priority:i};for(var a=0;a<er.length&&i!==0&&i<er[a].priority;a++);er.splice(a,0,t),a===0&&_f(t)}};function wu(t){return!(!t||t.nodeType!==1&&t.nodeType!==9&&t.nodeType!==11)}function al(t){return!(!t||t.nodeType!==1&&t.nodeType!==9&&t.nodeType!==11&&(t.nodeType!==8||t.nodeValue!==" react-mount-point-unstable "))}function Ip(){}function g0(t,i,a,l,h){if(h){if(typeof l=="function"){var m=l;l=function(){var oe=rl(b);m.call(oe)}}var b=Pp(i,l,t,0,null,!1,!1,"",Ip);return t._reactRootContainer=b,t[Ri]=b.current,xa(t.nodeType===8?t.parentNode:t),kr(),b}for(;h=t.lastChild;)t.removeChild(h);if(typeof l=="function"){var k=l;l=function(){var oe=rl(H);k.call(oe)}}var H=Su(t,0,!1,null,null,!1,!1,"",Ip);return t._reactRootContainer=H,t[Ri]=H.current,xa(t.nodeType===8?t.parentNode:t),kr(function(){il(i,H,a,l)}),H}function ol(t,i,a,l,h){var m=a._reactRootContainer;if(m){var b=m;if(typeof h=="function"){var k=h;h=function(){var H=rl(b);k.call(H)}}il(i,b,t,h)}else b=g0(a,i,t,h,l);return rl(b)}pf=function(t){switch(t.tag){case 3:var i=t.stateNode;if(i.current.memoizedState.isDehydrated){var a=Zt(i.pendingLanes);a!==0&&($l(i,a|1),Pn(i,we()),(St&6)===0&&(ws=we()+500,ar()))}break;case 13:kr(function(){var l=Li(t,1);if(l!==null){var h=En();li(l,t,1,h)}}),Mu(t,1)}},Yl=function(t){if(t.tag===13){var i=Li(t,134217728);if(i!==null){var a=En();li(i,t,134217728,a)}Mu(t,134217728)}},mf=function(t){if(t.tag===13){var i=fr(t),a=Li(t,i);if(a!==null){var l=En();li(a,t,i,l)}Mu(t,i)}},gf=function(){return Dt},xf=function(t,i){var a=Dt;try{return Dt=t,i()}finally{Dt=a}},Ne=function(t,i,a){switch(i){case"input":if(ot(t,a),i=a.name,a.type==="radio"&&i!=null){for(a=t;a.parentNode;)a=a.parentNode;for(a=a.querySelectorAll("input[name="+JSON.stringify(""+i)+'][type="radio"]'),i=0;i<a.length;i++){var l=a[i];if(l!==t&&l.form===t.form){var h=wo(l);if(!h)throw Error(n(90));pt(l),ot(l,h)}}}break;case"textarea":me(t,a);break;case"select":i=a.value,i!=null&&I(t,!!a.multiple,i,!1)}},Ft=mu,Kt=kr;var x0={usingClientEntryPoint:!1,Events:[ya,ds,wo,De,at,mu]},Ia={findFiberByHostInstance:Rr,bundleType:0,version:"18.3.1",rendererPackageName:"react-dom"},v0={bundleType:Ia.bundleType,version:Ia.version,rendererPackageName:Ia.rendererPackageName,rendererConfig:Ia.rendererConfig,overrideHookState:null,overrideHookStateDeletePath:null,overrideHookStateRenamePath:null,overrideProps:null,overridePropsDeletePath:null,overridePropsRenamePath:null,setErrorHandler:null,setSuspenseHandler:null,scheduleUpdate:null,currentDispatcherRef:N.ReactCurrentDispatcher,findHostInstanceByFiber:function(t){return t=R(t),t===null?null:t.stateNode},findFiberByHostInstance:Ia.findFiberByHostInstance||m0,findHostInstancesForRefresh:null,scheduleRefresh:null,scheduleRoot:null,setRefreshHandler:null,getCurrentFiber:null,reconcilerVersion:"18.3.1-next-f1338f8080-20240426"};if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<"u"){var ll=__REACT_DEVTOOLS_GLOBAL_HOOK__;if(!ll.isDisabled&&ll.supportsFiber)try{At=ll.inject(v0),xt=ll}catch{}}return Dn.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED=x0,Dn.createPortal=function(t,i){var a=2<arguments.length&&arguments[2]!==void 0?arguments[2]:null;if(!wu(i))throw Error(n(200));return p0(t,i,null,a)},Dn.createRoot=function(t,i){if(!wu(t))throw Error(n(299));var a=!1,l="",h=Lp;return i!=null&&(i.unstable_strictMode===!0&&(a=!0),i.identifierPrefix!==void 0&&(l=i.identifierPrefix),i.onRecoverableError!==void 0&&(h=i.onRecoverableError)),i=Su(t,1,!1,null,null,a,!1,l,h),t[Ri]=i.current,xa(t.nodeType===8?t.parentNode:t),new Eu(i)},Dn.findDOMNode=function(t){if(t==null)return null;if(t.nodeType===1)return t;var i=t._reactInternals;if(i===void 0)throw typeof t.render=="function"?Error(n(188)):(t=Object.keys(t).join(","),Error(n(268,t)));return t=R(i),t=t===null?null:t.stateNode,t},Dn.flushSync=function(t){return kr(t)},Dn.hydrate=function(t,i,a){if(!al(i))throw Error(n(200));return ol(null,t,i,!0,a)},Dn.hydrateRoot=function(t,i,a){if(!wu(t))throw Error(n(405));var l=a!=null&&a.hydratedSources||null,h=!1,m="",b=Lp;if(a!=null&&(a.unstable_strictMode===!0&&(h=!0),a.identifierPrefix!==void 0&&(m=a.identifierPrefix),a.onRecoverableError!==void 0&&(b=a.onRecoverableError)),i=Pp(i,null,t,1,a??null,h,!1,m,b),t[Ri]=i.current,xa(t),l)for(t=0;t<l.length;t++)a=l[t],h=a._getVersion,h=h(a._source),i.mutableSourceEagerHydrationData==null?i.mutableSourceEagerHydrationData=[a,h]:i.mutableSourceEagerHydrationData.push(a,h);return new sl(i)},Dn.render=function(t,i,a){if(!al(i))throw Error(n(200));return ol(null,t,i,!1,a)},Dn.unmountComponentAtNode=function(t){if(!al(t))throw Error(n(40));return t._reactRootContainer?(kr(function(){ol(null,null,t,!1,function(){t._reactRootContainer=null,t[Ri]=null})}),!0):!1},Dn.unstable_batchedUpdates=mu,Dn.unstable_renderSubtreeIntoContainer=function(t,i,a,l){if(!al(a))throw Error(n(200));if(t==null||t._reactInternals===void 0)throw Error(n(38));return ol(t,i,a,!1,l)},Dn.version="18.3.1-next-f1338f8080-20240426",Dn}var Hp;function T0(){if(Hp)return Au.exports;Hp=1;function s(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(s)}catch(e){console.error(e)}}return s(),Au.exports=b0(),Au.exports}var Vp;function A0(){if(Vp)return cl;Vp=1;var s=T0();return cl.createRoot=s.createRoot,cl.hydrateRoot=s.hydrateRoot,cl}var C0=A0();/**
 * @license lucide-react v0.469.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const R0=s=>s.replace(/([a-z0-9])([A-Z])/g,"$1-$2").toLowerCase(),$m=(...s)=>s.filter((e,n,r)=>!!e&&e.trim()!==""&&r.indexOf(e)===n).join(" ").trim();/**
 * @license lucide-react v0.469.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */var N0={xmlns:"http://www.w3.org/2000/svg",width:24,height:24,viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:2,strokeLinecap:"round",strokeLinejoin:"round"};/**
 * @license lucide-react v0.469.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const P0=xe.forwardRef(({color:s="currentColor",size:e=24,strokeWidth:n=2,absoluteStrokeWidth:r,className:o="",children:c,iconNode:d,...f},p)=>xe.createElement("svg",{ref:p,...N0,width:e,height:e,stroke:s,strokeWidth:r?Number(n)*24/Number(e):n,className:$m("lucide",o),...f},[...d.map(([x,_])=>xe.createElement(x,_)),...Array.isArray(c)?c:[c]]));/**
 * @license lucide-react v0.469.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Rt=(s,e)=>{const n=xe.forwardRef(({className:r,...o},c)=>xe.createElement(P0,{ref:c,iconNode:e,className:$m(`lucide-${R0(s)}`,r),...o}));return n.displayName=`${s}`,n};/**
 * @license lucide-react v0.469.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Gp=Rt("ArrowUpRight",[["path",{d:"M7 7h10v10",key:"1tivn9"}],["path",{d:"M7 17 17 7",key:"1vkiza"}]]);/**
 * @license lucide-react v0.469.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const D0=Rt("Bell",[["path",{d:"M10.268 21a2 2 0 0 0 3.464 0",key:"vwvbt9"}],["path",{d:"M3.262 15.326A1 1 0 0 0 4 17h16a1 1 0 0 0 .74-1.673C19.41 13.956 18 12.499 18 8A6 6 0 0 0 6 8c0 4.499-1.411 5.956-2.738 7.326",key:"11g9vi"}]]);/**
 * @license lucide-react v0.469.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const L0=Rt("Calendar",[["path",{d:"M8 2v4",key:"1cmpym"}],["path",{d:"M16 2v4",key:"4m81vk"}],["rect",{width:"18",height:"18",x:"3",y:"4",rx:"2",key:"1hopcy"}],["path",{d:"M3 10h18",key:"8toen8"}]]);/**
 * @license lucide-react v0.469.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Zd=Rt("Check",[["path",{d:"M20 6 9 17l-5-5",key:"1gmf2c"}]]);/**
 * @license lucide-react v0.469.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const I0=Rt("ChevronDown",[["path",{d:"m6 9 6 6 6-6",key:"qrunsl"}]]);/**
 * @license lucide-react v0.469.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Ym=Rt("CircleAlert",[["circle",{cx:"12",cy:"12",r:"10",key:"1mglay"}],["line",{x1:"12",x2:"12",y1:"8",y2:"12",key:"1pkeuh"}],["line",{x1:"12",x2:"12.01",y1:"16",y2:"16",key:"4dfq90"}]]);/**
 * @license lucide-react v0.469.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Fl=Rt("CircleCheck",[["circle",{cx:"12",cy:"12",r:"10",key:"1mglay"}],["path",{d:"m9 12 2 2 4-4",key:"dzmm74"}]]);/**
 * @license lucide-react v0.469.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Km=Rt("CirclePause",[["circle",{cx:"12",cy:"12",r:"10",key:"1mglay"}],["line",{x1:"10",x2:"10",y1:"15",y2:"9",key:"c1nkhi"}],["line",{x1:"14",x2:"14",y1:"15",y2:"9",key:"h65svq"}]]);/**
 * @license lucide-react v0.469.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const z0=Rt("CirclePlay",[["circle",{cx:"12",cy:"12",r:"10",key:"1mglay"}],["polygon",{points:"10 8 16 12 10 16 10 8",key:"1cimsy"}]]);/**
 * @license lucide-react v0.469.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Zm=Rt("Clock",[["circle",{cx:"12",cy:"12",r:"10",key:"1mglay"}],["polyline",{points:"12 6 12 12 16 14",key:"68esgv"}]]);/**
 * @license lucide-react v0.469.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const jl=Rt("CreditCard",[["rect",{width:"20",height:"14",x:"2",y:"5",rx:"2",key:"ynyp8z"}],["line",{x1:"2",x2:"22",y1:"10",y2:"10",key:"1b3vmo"}]]);/**
 * @license lucide-react v0.469.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const U0=Rt("Dumbbell",[["path",{d:"M14.4 14.4 9.6 9.6",key:"ic80wn"}],["path",{d:"M18.657 21.485a2 2 0 1 1-2.829-2.828l-1.767 1.768a2 2 0 1 1-2.829-2.829l6.364-6.364a2 2 0 1 1 2.829 2.829l-1.768 1.767a2 2 0 1 1 2.828 2.829z",key:"nnl7wr"}],["path",{d:"m21.5 21.5-1.4-1.4",key:"1f1ice"}],["path",{d:"M3.9 3.9 2.5 2.5",key:"1evmna"}],["path",{d:"M6.404 12.768a2 2 0 1 1-2.829-2.829l1.768-1.767a2 2 0 1 1-2.828-2.829l2.828-2.828a2 2 0 1 1 2.829 2.828l1.767-1.768a2 2 0 1 1 2.829 2.829z",key:"yhosts"}]]);/**
 * @license lucide-react v0.469.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const k0=Rt("Eye",[["path",{d:"M2.062 12.348a1 1 0 0 1 0-.696 10.75 10.75 0 0 1 19.876 0 1 1 0 0 1 0 .696 10.75 10.75 0 0 1-19.876 0",key:"1nclc0"}],["circle",{cx:"12",cy:"12",r:"3",key:"1v7zrd"}]]);/**
 * @license lucide-react v0.469.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Qm=Rt("Info",[["circle",{cx:"12",cy:"12",r:"10",key:"1mglay"}],["path",{d:"M12 16v-4",key:"1dtifu"}],["path",{d:"M12 8h.01",key:"e9boi3"}]]);/**
 * @license lucide-react v0.469.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Jm=Rt("Layers",[["path",{d:"M12.83 2.18a2 2 0 0 0-1.66 0L2.6 6.08a1 1 0 0 0 0 1.83l8.58 3.91a2 2 0 0 0 1.66 0l8.58-3.9a1 1 0 0 0 0-1.83z",key:"zw3jo"}],["path",{d:"M2 12a1 1 0 0 0 .58.91l8.6 3.91a2 2 0 0 0 1.65 0l8.58-3.9A1 1 0 0 0 22 12",key:"1wduqc"}],["path",{d:"M2 17a1 1 0 0 0 .58.91l8.6 3.91a2 2 0 0 0 1.65 0l8.58-3.9A1 1 0 0 0 22 17",key:"kqbvx6"}]]);/**
 * @license lucide-react v0.469.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const F0=Rt("LayoutDashboard",[["rect",{width:"7",height:"9",x:"3",y:"3",rx:"1",key:"10lvy0"}],["rect",{width:"7",height:"5",x:"14",y:"3",rx:"1",key:"16une8"}],["rect",{width:"7",height:"9",x:"14",y:"12",rx:"1",key:"1hutg5"}],["rect",{width:"7",height:"5",x:"3",y:"16",rx:"1",key:"ldoo1y"}]]);/**
 * @license lucide-react v0.469.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const O0=Rt("Mail",[["rect",{width:"20",height:"16",x:"2",y:"4",rx:"2",key:"18n3k1"}],["path",{d:"m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7",key:"1ocrg3"}]]);/**
 * @license lucide-react v0.469.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const B0=Rt("Menu",[["line",{x1:"4",x2:"20",y1:"12",y2:"12",key:"1e0a9i"}],["line",{x1:"4",x2:"20",y1:"6",y2:"6",key:"1owob3"}],["line",{x1:"4",x2:"20",y1:"18",y2:"18",key:"yk5zj1"}]]);/**
 * @license lucide-react v0.469.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Qd=Rt("PenLine",[["path",{d:"M12 20h9",key:"t2du7b"}],["path",{d:"M16.376 3.622a1 1 0 0 1 3.002 3.002L7.368 18.635a2 2 0 0 1-.855.506l-2.872.838a.5.5 0 0 1-.62-.62l.838-2.872a2 2 0 0 1 .506-.854z",key:"1ykcvy"}]]);/**
 * @license lucide-react v0.469.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const j0=Rt("Phone",[["path",{d:"M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z",key:"foiqr5"}]]);/**
 * @license lucide-react v0.469.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Xa=Rt("Plus",[["path",{d:"M5 12h14",key:"1ays0h"}],["path",{d:"M12 5v14",key:"s699le"}]]);/**
 * @license lucide-react v0.469.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const eg=Rt("RotateCcw",[["path",{d:"M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8",key:"1357e3"}],["path",{d:"M3 3v5h5",key:"1xhq8a"}]]);/**
 * @license lucide-react v0.469.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const H0=Rt("Save",[["path",{d:"M15.2 3a2 2 0 0 1 1.4.6l3.8 3.8a2 2 0 0 1 .6 1.4V19a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2z",key:"1c8476"}],["path",{d:"M17 21v-7a1 1 0 0 0-1-1H8a1 1 0 0 0-1 1v7",key:"1ydtos"}],["path",{d:"M7 3v4a1 1 0 0 0 1 1h7",key:"t51u73"}]]);/**
 * @license lucide-react v0.469.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Ya=Rt("Search",[["circle",{cx:"11",cy:"11",r:"8",key:"4ej97u"}],["path",{d:"m21 21-4.3-4.3",key:"1qie3q"}]]);/**
 * @license lucide-react v0.469.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const tg=Rt("Settings",[["path",{d:"M12.22 2h-.44a2 2 0 0 0-2 2v.18a2 2 0 0 1-1 1.73l-.43.25a2 2 0 0 1-2 0l-.15-.08a2 2 0 0 0-2.73.73l-.22.38a2 2 0 0 0 .73 2.73l.15.1a2 2 0 0 1 1 1.72v.51a2 2 0 0 1-1 1.74l-.15.09a2 2 0 0 0-.73 2.73l.22.38a2 2 0 0 0 2.73.73l.15-.08a2 2 0 0 1 2 0l.43.25a2 2 0 0 1 1 1.73V20a2 2 0 0 0 2 2h.44a2 2 0 0 0 2-2v-.18a2 2 0 0 1 1-1.73l.43-.25a2 2 0 0 1 2 0l.15.08a2 2 0 0 0 2.73-.73l.22-.39a2 2 0 0 0-.73-2.73l-.15-.08a2 2 0 0 1-1-1.74v-.5a2 2 0 0 1 1-1.74l.15-.09a2 2 0 0 0 .73-2.73l-.22-.38a2 2 0 0 0-2.73-.73l-.15.08a2 2 0 0 1-2 0l-.43-.25a2 2 0 0 1-1-1.73V4a2 2 0 0 0-2-2z",key:"1qme2f"}],["circle",{cx:"12",cy:"12",r:"3",key:"1v7zrd"}]]);/**
 * @license lucide-react v0.469.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Ka=Rt("Trash2",[["path",{d:"M3 6h18",key:"d0wm0j"}],["path",{d:"M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6",key:"4alrt4"}],["path",{d:"M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2",key:"v07s0e"}],["line",{x1:"10",x2:"10",y1:"11",y2:"17",key:"1uufr5"}],["line",{x1:"14",x2:"14",y1:"11",y2:"17",key:"xtxkd"}]]);/**
 * @license lucide-react v0.469.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const ng=Rt("TriangleAlert",[["path",{d:"m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3",key:"wmoenq"}],["path",{d:"M12 9v4",key:"juzpu7"}],["path",{d:"M12 17h.01",key:"p32p05"}]]);/**
 * @license lucide-react v0.469.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Ws=Rt("UserCheck",[["path",{d:"M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2",key:"1yyitq"}],["circle",{cx:"9",cy:"7",r:"4",key:"nufk8"}],["polyline",{points:"16 11 18 13 22 9",key:"1pwet4"}]]);/**
 * @license lucide-react v0.469.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const V0=Rt("User",[["path",{d:"M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2",key:"975kel"}],["circle",{cx:"12",cy:"7",r:"4",key:"17ys0d"}]]);/**
 * @license lucide-react v0.469.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Hl=Rt("Users",[["path",{d:"M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2",key:"1yyitq"}],["circle",{cx:"9",cy:"7",r:"4",key:"nufk8"}],["path",{d:"M22 21v-2a4 4 0 0 0-3-3.87",key:"kshegd"}],["path",{d:"M16 3.13a4 4 0 0 1 0 7.75",key:"1da9ce"}]]);/**
 * @license lucide-react v0.469.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const ig=Rt("X",[["path",{d:"M18 6 6 18",key:"1bl5f8"}],["path",{d:"m6 6 12 12",key:"d8bk6v"}]]),G0=[{id:"dashboard",label:"Dashboard",icon:F0},{id:"members",label:"Members",icon:Hl},{id:"plans",label:"Plans",icon:Jm},{id:"payments",label:"Payments",icon:jl},{id:"check-ins",label:"Check-ins",icon:Ws},{id:"settings",label:"Settings",icon:tg}];function W0({activeSection:s,onNavigate:e,gymName:n,tagline:r,mobileOpen:o,onCloseMobile:c,attentionCount:d}){const f=x=>{e(x),c()},p=u.jsxs("div",{className:"flex h-full flex-col justify-between bg-white px-4 py-6",children:[u.jsxs("div",{children:[u.jsxs("div",{className:"flex items-center justify-between px-2 pb-6",children:[u.jsxs("div",{className:"flex items-center gap-3",children:[u.jsx("div",{className:"flex h-10 w-10 items-center justify-center rounded-xl bg-zinc-900 text-white shadow-xs",children:u.jsx(U0,{className:"h-5 w-5","aria-hidden":"true"})}),u.jsxs("div",{className:"min-w-0",children:[u.jsx("p",{className:"truncate text-sm font-bold tracking-wider text-zinc-950 uppercase",children:n}),u.jsx("p",{className:"truncate text-xs text-zinc-500",children:r})]})]}),u.jsx("button",{type:"button",onClick:c,"aria-label":"Close navigation menu",className:"rounded-lg p-1.5 text-zinc-500 hover:bg-zinc-100 hover:text-zinc-900 lg:hidden",children:u.jsx(ig,{className:"h-5 w-5"})})]}),u.jsx("nav",{"aria-label":"Primary navigation",className:"space-y-1",children:G0.map(({id:x,label:_,icon:S})=>{const y=s===x;return u.jsxs("button",{type:"button",onClick:()=>f(x),"aria-current":y?"page":void 0,className:`flex w-full items-center justify-between rounded-xl px-3.5 py-2.5 text-sm font-medium transition-all ${y?"bg-zinc-900 text-white shadow-xs":"text-zinc-600 hover:bg-zinc-100 hover:text-zinc-950"}`,children:[u.jsxs("span",{className:"flex items-center gap-3",children:[u.jsx(S,{className:`h-[18px] w-[18px] ${y?"text-white":"text-zinc-500"}`,"aria-hidden":"true"}),u.jsx("span",{children:_})]}),x==="members"&&d>0&&u.jsx("span",{className:`rounded-full px-2 py-0.5 text-[11px] font-semibold tabular-nums ${y?"bg-white/20 text-white":"bg-zinc-200 text-zinc-800"}`,title:`${d} memberships needing attention`,children:d})]},x)})})]}),u.jsxs("div",{className:"rounded-2xl border border-zinc-200 bg-zinc-50 p-4",children:[u.jsxs("div",{className:"flex items-center justify-between",children:[u.jsx("span",{className:"text-xs font-semibold uppercase tracking-wider text-zinc-500",children:"Front Desk"}),u.jsxs("span",{className:"inline-flex items-center gap-1.5 text-xs font-medium text-zinc-700",children:[u.jsx("span",{className:"h-2 w-2 rounded-full bg-zinc-900","aria-hidden":"true"}),"Local Sync"]})]}),u.jsx("p",{className:"mt-2 text-xs leading-relaxed text-zinc-600",children:"All member records, payments, and check-ins persist automatically in this browser."})]})]});return u.jsxs(u.Fragment,{children:[u.jsx("aside",{className:"hidden lg:fixed lg:inset-y-0 lg:left-0 lg:z-30 lg:block lg:w-64 lg:border-r lg:border-zinc-200 lg:bg-white",children:p}),o&&u.jsxs("div",{className:"fixed inset-0 z-50 lg:hidden",role:"dialog","aria-modal":"true","aria-label":"Navigation",children:[u.jsx("div",{className:"fixed inset-0 bg-zinc-950/40 backdrop-blur-[1px]",onClick:c,"aria-hidden":"true"}),u.jsx("aside",{className:"relative z-10 h-full w-72 max-w-[85vw] border-r border-zinc-200 bg-white shadow-2xl",children:p})]})]})}function Js(s){const e=s.getFullYear(),n=String(s.getMonth()+1).padStart(2,"0"),r=String(s.getDate()).padStart(2,"0");return`${e}-${n}-${r}`}function Xs(s){const[e,n,r]=s.split("-").map(Number);return new Date(e,(n||1)-1,r||1)}function cn(){return Js(new Date)}function vt(s,e){const n=Xs(s);return n.setDate(n.getDate()+e),Js(n)}function ct(s,e){const n=Xs(s),r=n.getDate();return n.setMonth(n.getMonth()+e),n.getDate()<r&&n.setDate(0),Js(n)}function Jd(s,e=cn()){const n=Xs(s).getTime(),r=Xs(e).getTime();return Math.round((n-r)/(1e3*60*60*24))}function qt(s){return s?Xs(s).toLocaleDateString("en-US",{month:"short",day:"numeric",year:"numeric"}):"—"}function X0(){return new Date().toLocaleDateString("en-US",{weekday:"long",month:"long",day:"numeric",year:"numeric"})}function rg(s){const e=new Date(s),n=cn(),r=Js(e),o=e.toLocaleTimeString("en-US",{hour:"numeric",minute:"2-digit"});return r===n?`Today, ${o}`:r===vt(n,-1)?`Yesterday, ${o}`:`${qt(r)}, ${o}`}function js(s,e,n=10,r=cn()){if(e)return"Paused";const o=Jd(s,r);return o<0?"Expired":o<=n?"Expiring Soon":"Active"}function qa(s,e="$"){return`${e}${s.toLocaleString("en-US",{minimumFractionDigits:s%1===0?0:2,maximumFractionDigits:2})}`}const q0={Active:{wrapper:"bg-zinc-900 text-white border-zinc-900",dot:"bg-white",Icon:Fl},"Expiring Soon":{wrapper:"bg-zinc-200/90 text-zinc-900 border-zinc-300",dot:"bg-zinc-700",Icon:Zm},Expired:{wrapper:"bg-white text-zinc-900 border-zinc-900 border-dashed",dot:"bg-zinc-900",Icon:Ym},Paused:{wrapper:"bg-zinc-100 text-zinc-600 border-zinc-200",dot:"bg-zinc-400",Icon:Km}};function wi({status:s,size:e="sm"}){const n=q0[s],r=n.Icon,o=e==="sm"?"px-2.5 py-0.5 text-xs":"px-3 py-1 text-xs";return u.jsxs("span",{className:`inline-flex items-center gap-1.5 rounded-full border font-medium tracking-tight whitespace-nowrap ${o} ${n.wrapper}`,children:[u.jsx(r,{className:"h-3 w-3 shrink-0","aria-hidden":"true"}),u.jsx("span",{children:s})]})}function $0({title:s,members:e,settings:n,onOpenMobileMenu:r,onSelectMember:o,onNavigate:c,onRequestResetData:d}){const[f,p]=xe.useState(""),[x,_]=xe.useState(!1),[S,y]=xe.useState(!1),[M,E]=xe.useState(!1),w=xe.useRef(null),v=xe.useRef(null),g=xe.useRef(null);xe.useEffect(()=>{const D=U=>{const B=U.target;w.current&&!w.current.contains(B)&&_(!1),v.current&&!v.current.contains(B)&&y(!1),g.current&&!g.current.contains(B)&&E(!1)};return document.addEventListener("mousedown",D),()=>document.removeEventListener("mousedown",D)},[]);const C=f.trim().toLowerCase(),L=C?e.filter(D=>D.name.toLowerCase().includes(C)||D.phone.toLowerCase().includes(C)||D.email.toLowerCase().includes(C)).slice(0,6):[],N=e.filter(D=>D.status==="Expired"||D.status==="Expiring Soon").sort((D,U)=>D.endDate.localeCompare(U.endDate)),V=n.staffName.split(" ").map(D=>D[0]).filter(Boolean).slice(0,2).join("").toUpperCase();return u.jsx("header",{className:"sticky top-0 z-20 border-b border-zinc-200/90 bg-white/95 backdrop-blur-md",children:u.jsxs("div",{className:"mx-auto flex h-16 max-w-7xl items-center justify-between gap-3 px-4 sm:px-6 lg:px-8",children:[u.jsxs("div",{className:"flex items-center gap-3",children:[u.jsx("button",{type:"button",onClick:r,"aria-label":"Open navigation menu",className:"rounded-xl border border-zinc-200 bg-white p-2 text-zinc-700 hover:bg-zinc-50 lg:hidden",children:u.jsx(B0,{className:"h-5 w-5"})}),u.jsx("h1",{className:"text-lg font-semibold tracking-tight text-zinc-950 sm:text-xl",children:s})]}),u.jsxs("div",{className:"flex items-center gap-2 sm:gap-3",children:[u.jsxs("div",{ref:w,className:"relative hidden md:block",children:[u.jsx("label",{htmlFor:"topbar-search",className:"sr-only",children:"Search members by name, phone, or email"}),u.jsxs("div",{className:"relative flex items-center",children:[u.jsx(Ya,{className:"pointer-events-none absolute left-3 h-4 w-4 text-zinc-400","aria-hidden":"true"}),u.jsx("input",{id:"topbar-search",type:"search",value:f,onFocus:()=>_(!0),onChange:D=>{p(D.target.value),_(!0)},placeholder:"Search members, phone...",className:"w-60 rounded-xl border border-zinc-200 bg-zinc-50 py-2 pr-3 pl-9 text-sm text-zinc-900 placeholder:text-zinc-400 transition-all focus:w-72 focus:border-zinc-400 focus:bg-white focus:outline-none lg:w-72 lg:focus:w-80"})]}),x&&C.length>0&&u.jsxs("div",{className:"absolute right-0 mt-2 w-80 overflow-hidden rounded-2xl border border-zinc-200 bg-white shadow-xl",children:[u.jsxs("div",{className:"border-b border-zinc-100 px-3.5 py-2 text-[11px] font-semibold uppercase tracking-wider text-zinc-400",children:["Members (",L.length,")"]}),L.length===0?u.jsxs("div",{className:"px-4 py-5 text-center text-sm text-zinc-500",children:["No members match “",f,"”"]}):u.jsx("ul",{className:"divide-y divide-zinc-100",children:L.map(D=>u.jsx("li",{children:u.jsxs("button",{type:"button",onClick:()=>{o(D),_(!1),p("")},className:"flex w-full items-center justify-between gap-2 px-4 py-2.5 text-left hover:bg-zinc-50",children:[u.jsxs("div",{className:"min-w-0",children:[u.jsx("p",{className:"truncate text-sm font-medium text-zinc-900",children:D.name}),u.jsx("p",{className:"truncate text-xs text-zinc-500",children:D.phone})]}),u.jsx(wi,{status:D.status})]})},D.id))})]})]}),u.jsxs("div",{ref:v,className:"relative",children:[u.jsxs("button",{type:"button",onClick:()=>{y(D=>!D),E(!1)},"aria-label":`Notifications (${N.length} alerts)`,"aria-expanded":S,className:"relative flex h-10 w-10 items-center justify-center rounded-xl border border-zinc-200 bg-white text-zinc-700 transition-colors hover:bg-zinc-50 hover:text-zinc-950",children:[u.jsx(D0,{className:"h-[18px] w-[18px]"}),N.length>0&&u.jsx("span",{className:"absolute top-1.5 right-1.5 flex h-4 min-w-4 items-center justify-center rounded-full bg-zinc-900 px-1 text-[10px] font-semibold text-white tabular-nums",children:N.length})]}),S&&u.jsxs("div",{className:"absolute right-0 mt-2 w-80 max-w-[90vw] overflow-hidden rounded-2xl border border-zinc-200 bg-white shadow-xl",children:[u.jsxs("div",{className:"flex items-center justify-between border-b border-zinc-100 px-4 py-3",children:[u.jsx("span",{className:"text-sm font-semibold text-zinc-950",children:"Membership Alerts"}),u.jsxs("span",{className:"text-xs font-medium text-zinc-500 tabular-nums",children:[N.length," needing attention"]})]}),N.length===0?u.jsx("div",{className:"px-4 py-6 text-center text-sm text-zinc-500",children:"All memberships are in good standing."}):u.jsx("ul",{className:"max-h-72 divide-y divide-zinc-100 overflow-y-auto",children:N.slice(0,6).map(D=>u.jsx("li",{children:u.jsxs("button",{type:"button",onClick:()=>{o(D),y(!1)},className:"flex w-full items-center justify-between gap-3 px-4 py-3 text-left hover:bg-zinc-50",children:[u.jsxs("div",{className:"min-w-0",children:[u.jsx("p",{className:"truncate text-sm font-medium text-zinc-900",children:D.name}),u.jsxs("p",{className:"text-xs text-zinc-500",children:[D.status==="Expired"?"Expired":"Expires"," ",qt(D.endDate)]})]}),u.jsx(wi,{status:D.status})]})},D.id))}),u.jsx("div",{className:"border-t border-zinc-100 bg-zinc-50 px-4 py-2.5",children:u.jsx("button",{type:"button",onClick:()=>{c("members"),y(!1)},className:"w-full text-center text-xs font-semibold text-zinc-800 hover:text-zinc-950",children:"View all members"})})]})]}),u.jsxs("div",{ref:g,className:"relative",children:[u.jsxs("button",{type:"button",onClick:()=>{E(D=>!D),y(!1)},"aria-expanded":M,"aria-label":"Staff profile menu",className:"flex items-center gap-2.5 rounded-xl border border-zinc-200 bg-white py-1.5 pr-2.5 pl-1.5 text-left transition-colors hover:bg-zinc-50",children:[u.jsx("div",{className:"flex h-7 w-7 items-center justify-center rounded-lg bg-zinc-900 text-xs font-semibold text-white",children:V||u.jsx(V0,{className:"h-4 w-4"})}),u.jsxs("div",{className:"hidden text-left sm:block",children:[u.jsx("p",{className:"text-xs font-semibold leading-tight text-zinc-900",children:n.staffName}),u.jsx("p",{className:"text-[11px] leading-tight text-zinc-500",children:n.staffRole})]}),u.jsx(I0,{className:"h-3.5 w-3.5 text-zinc-500","aria-hidden":"true"})]}),M&&u.jsxs("div",{className:"absolute right-0 mt-2 w-56 overflow-hidden rounded-2xl border border-zinc-200 bg-white py-1.5 shadow-xl",children:[u.jsxs("div",{className:"border-b border-zinc-100 px-4 py-2.5 sm:hidden",children:[u.jsx("p",{className:"text-sm font-semibold text-zinc-900",children:n.staffName}),u.jsx("p",{className:"text-xs text-zinc-500",children:n.staffRole})]}),u.jsxs("button",{type:"button",onClick:()=>{c("settings"),E(!1)},className:"flex w-full items-center gap-2.5 px-4 py-2 text-left text-sm text-zinc-700 hover:bg-zinc-50 hover:text-zinc-950",children:[u.jsx(tg,{className:"h-4 w-4 text-zinc-500"}),u.jsx("span",{children:"Club Settings"})]}),u.jsxs("button",{type:"button",onClick:()=>{E(!1),d()},className:"flex w-full items-center gap-2.5 px-4 py-2 text-left text-sm text-zinc-700 hover:bg-zinc-50 hover:text-zinc-950",children:[u.jsx(eg,{className:"h-4 w-4 text-zinc-500"}),u.jsx("span",{children:"Reset Sample Data"})]})]})]})]})]})})}function ea({open:s,onClose:e,title:n,subtitle:r,children:o,maxWidthClass:c="max-w-lg"}){return xe.useEffect(()=>{if(!s)return;const d=f=>{f.key==="Escape"&&e()};return window.addEventListener("keydown",d),()=>window.removeEventListener("keydown",d)},[s,e]),s?u.jsxs("div",{className:"fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6",role:"dialog","aria-modal":"true","aria-labelledby":"modal-title",children:[u.jsx("div",{className:"fixed inset-0 bg-zinc-950/45 backdrop-blur-[2px] transition-opacity",onClick:e,"aria-hidden":"true"}),u.jsxs("div",{className:`relative z-10 w-full ${c} max-h-[90vh] overflow-y-auto rounded-2xl border border-zinc-200 bg-white shadow-2xl`,children:[u.jsxs("div",{className:"sticky top-0 z-10 flex items-start justify-between gap-4 border-b border-zinc-100 bg-white/95 px-6 py-4 backdrop-blur-sm",children:[u.jsxs("div",{children:[u.jsx("h2",{id:"modal-title",className:"text-lg font-semibold tracking-tight text-zinc-950",children:n}),r&&u.jsx("p",{className:"mt-0.5 text-sm text-zinc-500",children:r})]}),u.jsx("button",{type:"button",onClick:e,"aria-label":"Close dialog",className:"rounded-lg p-1.5 text-zinc-500 transition-colors hover:bg-zinc-100 hover:text-zinc-900",children:u.jsx(ig,{className:"h-5 w-5"})})]}),u.jsx("div",{className:"px-6 py-5",children:o})]})]}):null}function Ua({open:s,onClose:e,onConfirm:n,title:r,description:o,confirmLabel:c="Delete",cancelLabel:d="Cancel"}){return u.jsxs(ea,{open:s,onClose:e,title:r,maxWidthClass:"max-w-md",children:[u.jsxs("div",{className:"flex items-start gap-3.5",children:[u.jsx("div",{className:"flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-zinc-200 bg-zinc-100 text-zinc-900",children:u.jsx(ng,{className:"h-5 w-5"})}),u.jsx("p",{className:"text-sm leading-relaxed text-zinc-600",children:o})]}),u.jsxs("div",{className:"mt-6 flex items-center justify-end gap-2.5",children:[u.jsx("button",{type:"button",onClick:e,className:"rounded-xl border border-zinc-300 bg-white px-4 py-2 text-sm font-medium text-zinc-800 transition-colors hover:bg-zinc-50",children:d}),u.jsx("button",{type:"button",onClick:()=>{n(),e()},className:"rounded-xl bg-zinc-900 px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-zinc-800",children:c})]})]})}function Y0({member:s,onClose:e,plans:n,payments:r,checkIns:o,currencySymbol:c,onEdit:d,onDelete:f,onRecordPayment:p,onCheckIn:x,onTogglePause:_}){if(!s)return null;const S=n.find(v=>v.id===s.planId),y=r.filter(v=>v.memberId===s.id).sort((v,g)=>g.date.localeCompare(v.date)),M=o.filter(v=>v.memberId===s.id).sort((v,g)=>g.timestamp.localeCompare(v.timestamp)),E=Jd(s.endDate),w=s.status==="Paused"?"Membership paused":E<0?`${Math.abs(E)} day${Math.abs(E)===1?"":"s"} overdue`:E===0?"Expires today":`${E} day${E===1?"":"s"} remaining`;return u.jsx(ea,{open:!!s,onClose:e,title:s.name,subtitle:`Member since ${qt(s.joinDate)}`,maxWidthClass:"max-w-2xl",children:u.jsxs("div",{className:"space-y-6",children:[u.jsxs("div",{className:"flex flex-col justify-between gap-4 rounded-2xl border border-zinc-200 bg-zinc-50 p-4 sm:flex-row sm:items-center",children:[u.jsxs("div",{className:"flex flex-wrap items-center gap-3",children:[u.jsx(wi,{status:s.status,size:"md"}),u.jsx("span",{className:"text-xs font-medium text-zinc-600",children:w})]}),u.jsxs("div",{className:"flex flex-wrap items-center gap-2",children:[u.jsxs("button",{type:"button",onClick:()=>x(s),className:"inline-flex items-center gap-1.5 rounded-xl bg-zinc-900 px-3 py-1.5 text-xs font-semibold text-white hover:bg-zinc-800",children:[u.jsx(Ws,{className:"h-3.5 w-3.5"}),"Check In"]}),u.jsxs("button",{type:"button",onClick:()=>p(s),className:"inline-flex items-center gap-1.5 rounded-xl border border-zinc-300 bg-white px-3 py-1.5 text-xs font-semibold text-zinc-800 hover:bg-zinc-100",children:[u.jsx(jl,{className:"h-3.5 w-3.5"}),"Record Payment"]}),u.jsx("button",{type:"button",onClick:()=>_(s),className:"inline-flex items-center gap-1.5 rounded-xl border border-zinc-300 bg-white px-3 py-1.5 text-xs font-medium text-zinc-700 hover:bg-zinc-100",children:s.status==="Paused"?u.jsxs(u.Fragment,{children:[u.jsx(z0,{className:"h-3.5 w-3.5"}),"Resume"]}):u.jsxs(u.Fragment,{children:[u.jsx(Km,{className:"h-3.5 w-3.5"}),"Pause"]})})]})]}),u.jsxs("div",{className:"grid grid-cols-1 gap-4 sm:grid-cols-2",children:[u.jsxs("div",{className:"rounded-2xl border border-zinc-200 bg-white p-4",children:[u.jsx("h4",{className:"text-xs font-semibold uppercase tracking-wider text-zinc-400",children:"Contact Information"}),u.jsxs("div",{className:"mt-3 space-y-2.5 text-sm",children:[u.jsxs("div",{className:"flex items-center gap-2.5 text-zinc-800",children:[u.jsx(j0,{className:"h-4 w-4 text-zinc-400"}),u.jsx("span",{children:s.phone})]}),u.jsxs("div",{className:"flex items-center gap-2.5 text-zinc-800",children:[u.jsx(O0,{className:"h-4 w-4 text-zinc-400"}),u.jsx("span",{className:"truncate",children:s.email})]}),u.jsxs("div",{className:"flex items-center gap-2.5 text-zinc-800",children:[u.jsx(L0,{className:"h-4 w-4 text-zinc-400"}),u.jsxs("span",{children:["Joined ",qt(s.joinDate)]})]})]})]}),u.jsxs("div",{className:"rounded-2xl border border-zinc-200 bg-white p-4",children:[u.jsx("h4",{className:"text-xs font-semibold uppercase tracking-wider text-zinc-400",children:"Membership Cycle"}),u.jsxs("div",{className:"mt-3 space-y-2 text-sm",children:[u.jsxs("div",{className:"flex items-center justify-between",children:[u.jsx("span",{className:"text-zinc-500",children:"Current Plan"}),u.jsx("span",{className:"font-semibold text-zinc-950",children:S?S.name:"Unassigned"})]}),u.jsxs("div",{className:"flex items-center justify-between",children:[u.jsx("span",{className:"text-zinc-500",children:"Start Date"}),u.jsx("span",{className:"tabular-nums text-zinc-900",children:qt(s.startDate)})]}),u.jsxs("div",{className:"flex items-center justify-between",children:[u.jsx("span",{className:"text-zinc-500",children:"End Date"}),u.jsx("span",{className:"font-medium tabular-nums text-zinc-950",children:qt(s.endDate)})]})]})]})]}),s.notes&&u.jsxs("div",{className:"rounded-2xl border border-zinc-200 bg-zinc-50 px-4 py-3 text-sm text-zinc-700",children:[u.jsx("span",{className:"font-semibold text-zinc-900",children:"Notes: "}),s.notes]}),u.jsxs("div",{className:"grid grid-cols-1 gap-4 sm:grid-cols-2",children:[u.jsxs("div",{className:"rounded-2xl border border-zinc-200 bg-white p-4",children:[u.jsxs("h4",{className:"text-xs font-semibold uppercase tracking-wider text-zinc-400",children:["Payment History (",y.length,")"]}),y.length===0?u.jsx("p",{className:"mt-3 text-xs text-zinc-500",children:"No payments logged yet."}):u.jsx("ul",{className:"mt-3 divide-y divide-zinc-100",children:y.slice(0,4).map(v=>u.jsxs("li",{className:"flex items-center justify-between py-2 text-xs",children:[u.jsxs("div",{children:[u.jsx("p",{className:"font-medium text-zinc-900",children:v.method}),u.jsx("p",{className:"text-zinc-500",children:qt(v.date)})]}),u.jsx("span",{className:"font-semibold tabular-nums text-zinc-950",children:qa(v.amount,c)})]},v.id))})]}),u.jsxs("div",{className:"rounded-2xl border border-zinc-200 bg-white p-4",children:[u.jsxs("h4",{className:"text-xs font-semibold uppercase tracking-wider text-zinc-400",children:["Check-In History (",M.length,")"]}),M.length===0?u.jsx("p",{className:"mt-3 text-xs text-zinc-500",children:"No check-ins recorded yet."}):u.jsx("ul",{className:"mt-3 divide-y divide-zinc-100",children:M.slice(0,4).map(v=>u.jsxs("li",{className:"flex items-center justify-between py-2 text-xs",children:[u.jsx("span",{className:"font-medium text-zinc-800",children:rg(v.timestamp)}),u.jsx(wi,{status:v.statusAtCheckIn})]},v.id))})]})]}),u.jsxs("div",{className:"flex items-center justify-between border-t border-zinc-100 pt-4",children:[u.jsxs("button",{type:"button",onClick:()=>f(s),className:"inline-flex items-center gap-1.5 rounded-xl border border-zinc-200 px-3.5 py-2 text-xs font-semibold text-zinc-700 hover:border-zinc-900 hover:bg-zinc-50 hover:text-zinc-950",children:[u.jsx(Ka,{className:"h-3.5 w-3.5"}),"Delete Member"]}),u.jsxs("div",{className:"flex items-center gap-2",children:[u.jsxs("button",{type:"button",onClick:()=>{e(),d(s)},className:"inline-flex items-center gap-1.5 rounded-xl border border-zinc-300 bg-white px-4 py-2 text-xs font-semibold text-zinc-900 hover:bg-zinc-50",children:[u.jsx(Qd,{className:"h-3.5 w-3.5"}),"Edit Profile"]}),u.jsx("button",{type:"button",onClick:e,className:"rounded-xl bg-zinc-900 px-4 py-2 text-xs font-semibold text-white hover:bg-zinc-800",children:"Done"})]})]})]})})}function K0({open:s,onClose:e,plans:n,expiringSoonDays:r,initialMember:o,onSave:c}){var Y,K;const d=n.filter(G=>G.active||G.id===(o==null?void 0:o.planId)),f=(o==null?void 0:o.planId)||((Y=d[0])==null?void 0:Y.id)||((K=n[0])==null?void 0:K.id)||"",[p,x]=xe.useState(""),[_,S]=xe.useState(""),[y,M]=xe.useState(""),[E,w]=xe.useState(cn()),[v,g]=xe.useState(f),[C,L]=xe.useState(cn()),[N,V]=xe.useState(ct(cn(),1)),[D,U]=xe.useState("Active"),[B,P]=xe.useState(""),[T,j]=xe.useState({});xe.useEffect(()=>{if(s){if(o)x(o.name),S(o.phone),M(o.email),w(o.joinDate),g(o.planId),L(o.startDate),V(o.endDate),U(o.status),P(o.notes||"");else{const G=cn(),F=d[0]||n[0],ee=F?ct(G,F.durationMonths):ct(G,1);x(""),S(""),M(""),w(G),g((F==null?void 0:F.id)||""),L(G),V(ee),U(js(ee,!1,r)),P("")}j({})}},[s,o]);const re=(G,F,ee)=>{const ne=n.find(ae=>ae.id===G);if(!ne||!F)return;const O=ct(F,ne.durationMonths);V(O),ee!=="Paused"&&U(js(O,!1,r))},Q=()=>{const G={};p.trim()||(G.name="Full name is required.");const F=_.replace(/\D/g,"");return _.trim()?F.length<7&&(G.phone="Enter a valid phone number (at least 7 digits)."):G.phone="Phone number is required.",y.trim()?/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(y.trim())||(G.email="Enter a valid email address."):G.email="Email address is required.",E||(G.joinDate="Join date is required."),v||(G.planId="Please select a membership plan."),C||(G.startDate="Start date is required."),N?C&&N<C&&(G.endDate="End date cannot be earlier than start date."):G.endDate="End date is required.",j(G),Object.keys(G).length===0},ce=G=>{G.preventDefault(),Q()&&(c({name:p.trim(),phone:_.trim(),email:y.trim(),joinDate:E,planId:v,startDate:C,endDate:N,status:D,notes:B.trim()||void 0},o==null?void 0:o.id),e())};return u.jsx(ea,{open:s,onClose:e,title:o?"Edit Member":"Add New Member",subtitle:o?"Update member contact info, plan assignment, or membership dates.":"Create a member profile and assign an active plan.",maxWidthClass:"max-w-xl",children:u.jsxs("form",{onSubmit:ce,noValidate:!0,className:"space-y-4",children:[u.jsxs("div",{className:"grid grid-cols-1 gap-4 sm:grid-cols-2",children:[u.jsxs("div",{className:"sm:col-span-2",children:[u.jsxs("label",{htmlFor:"member-name",className:"block text-xs font-semibold uppercase tracking-wider text-zinc-700",children:["Full Name ",u.jsx("span",{className:"text-zinc-900",children:"*"})]}),u.jsx("input",{id:"member-name",type:"text",value:p,onChange:G=>x(G.target.value),placeholder:"e.g. Jordan Ellis",className:"mt-1.5 w-full rounded-xl border border-zinc-300 bg-white px-3.5 py-2.5 text-sm text-zinc-950 placeholder:text-zinc-400 focus:border-zinc-900 focus:outline-none"}),T.name&&u.jsx("p",{className:"mt-1 text-xs font-medium text-zinc-900",children:T.name})]}),u.jsxs("div",{children:[u.jsxs("label",{htmlFor:"member-phone",className:"block text-xs font-semibold uppercase tracking-wider text-zinc-700",children:["Phone ",u.jsx("span",{className:"text-zinc-900",children:"*"})]}),u.jsx("input",{id:"member-phone",type:"tel",value:_,onChange:G=>S(G.target.value),placeholder:"(555) 234-5678",className:"mt-1.5 w-full rounded-xl border border-zinc-300 bg-white px-3.5 py-2.5 text-sm text-zinc-950 placeholder:text-zinc-400 focus:border-zinc-900 focus:outline-none"}),T.phone&&u.jsx("p",{className:"mt-1 text-xs font-medium text-zinc-900",children:T.phone})]}),u.jsxs("div",{children:[u.jsxs("label",{htmlFor:"member-email",className:"block text-xs font-semibold uppercase tracking-wider text-zinc-700",children:["Email ",u.jsx("span",{className:"text-zinc-900",children:"*"})]}),u.jsx("input",{id:"member-email",type:"email",value:y,onChange:G=>M(G.target.value),placeholder:"jordan@example.com",className:"mt-1.5 w-full rounded-xl border border-zinc-300 bg-white px-3.5 py-2.5 text-sm text-zinc-950 placeholder:text-zinc-400 focus:border-zinc-900 focus:outline-none"}),T.email&&u.jsx("p",{className:"mt-1 text-xs font-medium text-zinc-900",children:T.email})]}),u.jsxs("div",{children:[u.jsxs("label",{htmlFor:"member-plan",className:"block text-xs font-semibold uppercase tracking-wider text-zinc-700",children:["Plan ",u.jsx("span",{className:"text-zinc-900",children:"*"})]}),u.jsx("select",{id:"member-plan",value:v,onChange:G=>{const F=G.target.value;g(F),re(F,C,D)},className:"mt-1.5 w-full rounded-xl border border-zinc-300 bg-white px-3.5 py-2.5 text-sm text-zinc-950 focus:border-zinc-900 focus:outline-none",children:d.map(G=>u.jsxs("option",{value:G.id,children:[G.name," (",G.durationLabel," — $",G.price,")"]},G.id))}),T.planId&&u.jsx("p",{className:"mt-1 text-xs font-medium text-zinc-900",children:T.planId})]}),u.jsxs("div",{children:[u.jsxs("label",{htmlFor:"member-join-date",className:"block text-xs font-semibold uppercase tracking-wider text-zinc-700",children:["Join Date ",u.jsx("span",{className:"text-zinc-900",children:"*"})]}),u.jsx("input",{id:"member-join-date",type:"date",value:E,onChange:G=>w(G.target.value),className:"mt-1.5 w-full rounded-xl border border-zinc-300 bg-white px-3.5 py-2.5 text-sm text-zinc-950 focus:border-zinc-900 focus:outline-none"}),T.joinDate&&u.jsx("p",{className:"mt-1 text-xs font-medium text-zinc-900",children:T.joinDate})]}),u.jsxs("div",{children:[u.jsxs("label",{htmlFor:"member-start-date",className:"block text-xs font-semibold uppercase tracking-wider text-zinc-700",children:["Start Date ",u.jsx("span",{className:"text-zinc-900",children:"*"})]}),u.jsx("input",{id:"member-start-date",type:"date",value:C,onChange:G=>{const F=G.target.value;L(F),re(v,F,D)},className:"mt-1.5 w-full rounded-xl border border-zinc-300 bg-white px-3.5 py-2.5 text-sm text-zinc-950 focus:border-zinc-900 focus:outline-none"}),T.startDate&&u.jsx("p",{className:"mt-1 text-xs font-medium text-zinc-900",children:T.startDate})]}),u.jsxs("div",{children:[u.jsxs("label",{htmlFor:"member-end-date",className:"block text-xs font-semibold uppercase tracking-wider text-zinc-700",children:["End Date ",u.jsx("span",{className:"text-zinc-900",children:"*"})]}),u.jsx("input",{id:"member-end-date",type:"date",value:N,onChange:G=>{const F=G.target.value;V(F),D!=="Paused"&&F&&U(js(F,!1,r))},className:"mt-1.5 w-full rounded-xl border border-zinc-300 bg-white px-3.5 py-2.5 text-sm text-zinc-950 focus:border-zinc-900 focus:outline-none"}),T.endDate&&u.jsx("p",{className:"mt-1 text-xs font-medium text-zinc-900",children:T.endDate})]}),u.jsxs("div",{className:"sm:col-span-2",children:[u.jsx("label",{htmlFor:"member-status",className:"block text-xs font-semibold uppercase tracking-wider text-zinc-700",children:"Membership Status"}),u.jsxs("select",{id:"member-status",value:D,onChange:G=>U(G.target.value),className:"mt-1.5 w-full rounded-xl border border-zinc-300 bg-white px-3.5 py-2.5 text-sm text-zinc-950 focus:border-zinc-900 focus:outline-none",children:[u.jsx("option",{value:"Active",children:"Active"}),u.jsx("option",{value:"Expiring Soon",children:"Expiring Soon"}),u.jsx("option",{value:"Expired",children:"Expired"}),u.jsx("option",{value:"Paused",children:"Paused"})]})]}),u.jsxs("div",{className:"sm:col-span-2",children:[u.jsx("label",{htmlFor:"member-notes",className:"block text-xs font-semibold uppercase tracking-wider text-zinc-700",children:"Notes (optional)"}),u.jsx("textarea",{id:"member-notes",rows:2,value:B,onChange:G=>P(G.target.value),placeholder:"Preferences, medical notes, or follow-up reminders...",className:"mt-1.5 w-full rounded-xl border border-zinc-300 bg-white px-3.5 py-2.5 text-sm text-zinc-950 placeholder:text-zinc-400 focus:border-zinc-900 focus:outline-none"})]})]}),u.jsxs("div",{className:"flex items-center justify-end gap-2.5 border-t border-zinc-100 pt-4",children:[u.jsx("button",{type:"button",onClick:e,className:"rounded-xl border border-zinc-300 bg-white px-4 py-2 text-sm font-medium text-zinc-700 hover:bg-zinc-50",children:"Cancel"}),u.jsx("button",{type:"submit",className:"rounded-xl bg-zinc-900 px-5 py-2 text-sm font-semibold text-white transition-colors hover:bg-zinc-800",children:o?"Save Changes":"Add Member"})]})]})})}const Z0=["External Card Terminal","Cash","Bank Transfer","Mobile Transfer","Check"];function Q0({open:s,onClose:e,members:n,plans:r,currencySymbol:o,defaultAutoExtend:c,initialMemberId:d,onRecord:f}){const[p,x]=xe.useState(""),[_,S]=xe.useState(""),[y,M]=xe.useState(""),[E,w]=xe.useState(cn()),[v,g]=xe.useState("External Card Terminal"),[C,L]=xe.useState(cn()),[N,V]=xe.useState(ct(cn(),1)),[D,U]=xe.useState(c),[B,P]=xe.useState(""),[T,j]=xe.useState({});xe.useEffect(()=>{if(!s)return;const Y=cn(),K=n.find(ne=>ne.id===d)||n[0],G=r.find(ne=>ne.id===(K==null?void 0:K.planId))||r[0],F=K&&K.endDate>=Y?K.endDate:Y,ee=G?ct(F,G.durationMonths):ct(F,1);x((K==null?void 0:K.id)||""),S((G==null?void 0:G.id)||""),M(G?String(G.price):""),w(Y),g("External Card Terminal"),L(F),V(ee),U(c),P(""),j({})},[s,d,n,r,c]);const re=Y=>{x(Y);const K=n.find(F=>F.id===Y);if(!K)return;const G=r.find(F=>F.id===K.planId)||r[0];if(G){S(G.id),M(String(G.price));const F=cn(),ee=K.endDate>=F?K.endDate:F;L(ee),V(ct(ee,G.durationMonths))}},Q=Y=>{S(Y);const K=r.find(G=>G.id===Y);K&&(M(String(K.price)),C&&V(ct(C,K.durationMonths)))},ce=Y=>{Y.preventDefault();const K={};p||(K.memberId="Please select a member."),_||(K.planId="Please select a plan.");const G=Number(y);(!y||Number.isNaN(G)||G<=0)&&(K.amount="Enter a positive payment amount."),E||(K.date="Payment date is required."),C||(K.periodStart="Period start is required."),N?C&&N<C&&(K.periodEnd="Period end cannot be before start date."):K.periodEnd="Period end is required.",j(K),!(Object.keys(K).length>0)&&(f({memberId:p,planId:_,amount:G,date:E,method:v,periodStart:C,periodEnd:N,note:B.trim()||void 0},{updateMemberDates:D}),e())};return u.jsx(ea,{open:s,onClose:e,title:"Record Payment",subtitle:"Log a payment collected at the desk or via external transfer.",maxWidthClass:"max-w-xl",children:u.jsxs("form",{onSubmit:ce,noValidate:!0,className:"space-y-4",children:[u.jsxs("div",{className:"flex items-start gap-2.5 rounded-xl border border-zinc-200 bg-zinc-50 px-3.5 py-2.5 text-xs text-zinc-600",children:[u.jsx(Qm,{className:"mt-0.5 h-4 w-4 shrink-0 text-zinc-700","aria-hidden":"true"}),u.jsx("span",{children:"This ledger records payments collected outside the app (cash, bank transfer, or standalone card terminal). No card processing occurs here."})]}),u.jsxs("div",{className:"grid grid-cols-1 gap-4 sm:grid-cols-2",children:[u.jsxs("div",{className:"sm:col-span-2",children:[u.jsxs("label",{htmlFor:"pay-member",className:"block text-xs font-semibold uppercase tracking-wider text-zinc-700",children:["Member ",u.jsx("span",{className:"text-zinc-900",children:"*"})]}),u.jsx("select",{id:"pay-member",value:p,onChange:Y=>re(Y.target.value),className:"mt-1.5 w-full rounded-xl border border-zinc-300 bg-white px-3.5 py-2.5 text-sm text-zinc-950 focus:border-zinc-900 focus:outline-none",children:n.length===0?u.jsx("option",{value:"",children:"No members available"}):n.map(Y=>u.jsxs("option",{value:Y.id,children:[Y.name," (",Y.status,")"]},Y.id))}),T.memberId&&u.jsx("p",{className:"mt-1 text-xs font-medium text-zinc-900",children:T.memberId})]}),u.jsxs("div",{children:[u.jsxs("label",{htmlFor:"pay-plan",className:"block text-xs font-semibold uppercase tracking-wider text-zinc-700",children:["Plan ",u.jsx("span",{className:"text-zinc-900",children:"*"})]}),u.jsx("select",{id:"pay-plan",value:_,onChange:Y=>Q(Y.target.value),className:"mt-1.5 w-full rounded-xl border border-zinc-300 bg-white px-3.5 py-2.5 text-sm text-zinc-950 focus:border-zinc-900 focus:outline-none",children:r.map(Y=>u.jsxs("option",{value:Y.id,children:[Y.name," (",Y.durationLabel,")"]},Y.id))}),T.planId&&u.jsx("p",{className:"mt-1 text-xs font-medium text-zinc-900",children:T.planId})]}),u.jsxs("div",{children:[u.jsxs("label",{htmlFor:"pay-amount",className:"block text-xs font-semibold uppercase tracking-wider text-zinc-700",children:["Amount (",o,") ",u.jsx("span",{className:"text-zinc-900",children:"*"})]}),u.jsx("input",{id:"pay-amount",type:"number",min:"1",step:"0.01",value:y,onChange:Y=>M(Y.target.value),className:"mt-1.5 w-full rounded-xl border border-zinc-300 bg-white px-3.5 py-2.5 text-sm tabular-nums text-zinc-950 focus:border-zinc-900 focus:outline-none"}),T.amount&&u.jsx("p",{className:"mt-1 text-xs font-medium text-zinc-900",children:T.amount})]}),u.jsxs("div",{children:[u.jsxs("label",{htmlFor:"pay-date",className:"block text-xs font-semibold uppercase tracking-wider text-zinc-700",children:["Payment Date ",u.jsx("span",{className:"text-zinc-900",children:"*"})]}),u.jsx("input",{id:"pay-date",type:"date",value:E,onChange:Y=>w(Y.target.value),className:"mt-1.5 w-full rounded-xl border border-zinc-300 bg-white px-3.5 py-2.5 text-sm text-zinc-950 focus:border-zinc-900 focus:outline-none"}),T.date&&u.jsx("p",{className:"mt-1 text-xs font-medium text-zinc-900",children:T.date})]}),u.jsxs("div",{children:[u.jsx("label",{htmlFor:"pay-method",className:"block text-xs font-semibold uppercase tracking-wider text-zinc-700",children:"Payment Method"}),u.jsx("select",{id:"pay-method",value:v,onChange:Y=>g(Y.target.value),className:"mt-1.5 w-full rounded-xl border border-zinc-300 bg-white px-3.5 py-2.5 text-sm text-zinc-950 focus:border-zinc-900 focus:outline-none",children:Z0.map(Y=>u.jsx("option",{value:Y,children:Y},Y))})]}),u.jsxs("div",{children:[u.jsxs("label",{htmlFor:"pay-period-start",className:"block text-xs font-semibold uppercase tracking-wider text-zinc-700",children:["Period Start ",u.jsx("span",{className:"text-zinc-900",children:"*"})]}),u.jsx("input",{id:"pay-period-start",type:"date",value:C,onChange:Y=>{const K=Y.target.value;L(K);const G=r.find(F=>F.id===_);G&&K&&V(ct(K,G.durationMonths))},className:"mt-1.5 w-full rounded-xl border border-zinc-300 bg-white px-3.5 py-2.5 text-sm text-zinc-950 focus:border-zinc-900 focus:outline-none"}),T.periodStart&&u.jsx("p",{className:"mt-1 text-xs font-medium text-zinc-900",children:T.periodStart})]}),u.jsxs("div",{children:[u.jsxs("label",{htmlFor:"pay-period-end",className:"block text-xs font-semibold uppercase tracking-wider text-zinc-700",children:["Period End ",u.jsx("span",{className:"text-zinc-900",children:"*"})]}),u.jsx("input",{id:"pay-period-end",type:"date",value:N,onChange:Y=>V(Y.target.value),className:"mt-1.5 w-full rounded-xl border border-zinc-300 bg-white px-3.5 py-2.5 text-sm text-zinc-950 focus:border-zinc-900 focus:outline-none"}),T.periodEnd&&u.jsx("p",{className:"mt-1 text-xs font-medium text-zinc-900",children:T.periodEnd})]}),u.jsx("div",{className:"sm:col-span-2",children:u.jsxs("label",{className:"flex cursor-pointer items-center gap-2.5 rounded-xl border border-zinc-200 bg-zinc-50 px-3.5 py-2.5 text-sm text-zinc-800",children:[u.jsx("input",{type:"checkbox",checked:D,onChange:Y=>U(Y.target.checked),className:"h-4 w-4 rounded border-zinc-300 accent-zinc-900"}),u.jsx("span",{children:"Update member’s active plan & expiry date to match this period"})]})}),u.jsxs("div",{className:"sm:col-span-2",children:[u.jsx("label",{htmlFor:"pay-note",className:"block text-xs font-semibold uppercase tracking-wider text-zinc-700",children:"Reference / Receipt Note (optional)"}),u.jsx("input",{id:"pay-note",type:"text",value:B,onChange:Y=>P(Y.target.value),placeholder:"e.g. Terminal slip #4109 or bank ref",className:"mt-1.5 w-full rounded-xl border border-zinc-300 bg-white px-3.5 py-2.5 text-sm text-zinc-950 placeholder:text-zinc-400 focus:border-zinc-900 focus:outline-none"})]})]}),u.jsxs("div",{className:"flex items-center justify-end gap-2.5 border-t border-zinc-100 pt-4",children:[u.jsx("button",{type:"button",onClick:e,className:"rounded-xl border border-zinc-300 bg-white px-4 py-2 text-sm font-medium text-zinc-700 hover:bg-zinc-50",children:"Cancel"}),u.jsx("button",{type:"submit",disabled:n.length===0,className:"rounded-xl bg-zinc-900 px-5 py-2 text-sm font-semibold text-white transition-colors hover:bg-zinc-800 disabled:opacity-40",children:"Record Payment"})]})]})})}function J0({open:s,onClose:e,currencySymbol:n,initialPlan:r,onSave:o}){const[c,d]=xe.useState(""),[f,p]=xe.useState("1"),[x,_]=xe.useState("1 Month"),[S,y]=xe.useState(""),[M,E]=xe.useState(""),[w,v]=xe.useState(!0),[g,C]=xe.useState({});xe.useEffect(()=>{s&&(r?(d(r.name),p(String(r.durationMonths)),_(r.durationLabel),y(String(r.price)),E(r.description),v(r.active)):(d(""),p("1"),_("1 Month"),y(""),E(""),v(!0)),C({}))},[s,r]);const L=V=>{p(V);const D=Number(V);!Number.isNaN(D)&&D>0&&_(D===1?"1 Month":`${D} Months`)},N=V=>{V.preventDefault();const D={};c.trim()||(D.name="Plan name is required.");const U=Number(f);(!f||Number.isNaN(U)||U<1)&&(D.durationMonths="Duration must be at least 1 month."),x.trim()||(D.durationLabel="Duration label is required.");const B=Number(S);(!S||Number.isNaN(B)||B<=0)&&(D.price="Price must be greater than 0."),M.trim()||(D.description="Description is required."),C(D),!(Object.keys(D).length>0)&&(o({name:c.trim(),durationMonths:Math.round(U),durationLabel:x.trim(),price:B,description:M.trim(),active:w},r==null?void 0:r.id),e())};return u.jsx(ea,{open:s,onClose:e,title:r?"Edit Membership Plan":"Create Membership Plan",subtitle:"Define pricing, billing cycle duration, and included club benefits.",children:u.jsxs("form",{onSubmit:N,noValidate:!0,className:"space-y-4",children:[u.jsxs("div",{children:[u.jsxs("label",{htmlFor:"plan-name",className:"block text-xs font-semibold uppercase tracking-wider text-zinc-700",children:["Plan Name ",u.jsx("span",{className:"text-zinc-900",children:"*"})]}),u.jsx("input",{id:"plan-name",type:"text",value:c,onChange:V=>d(V.target.value),placeholder:"e.g. Performance Quarterly",className:"mt-1.5 w-full rounded-xl border border-zinc-300 bg-white px-3.5 py-2.5 text-sm text-zinc-950 placeholder:text-zinc-400 focus:border-zinc-900 focus:outline-none"}),g.name&&u.jsx("p",{className:"mt-1 text-xs font-medium text-zinc-900",children:g.name})]}),u.jsxs("div",{className:"grid grid-cols-1 gap-4 sm:grid-cols-3",children:[u.jsxs("div",{children:[u.jsxs("label",{htmlFor:"plan-months",className:"block text-xs font-semibold uppercase tracking-wider text-zinc-700",children:["Months ",u.jsx("span",{className:"text-zinc-900",children:"*"})]}),u.jsx("input",{id:"plan-months",type:"number",min:"1",max:"60",value:f,onChange:V=>L(V.target.value),className:"mt-1.5 w-full rounded-xl border border-zinc-300 bg-white px-3.5 py-2.5 text-sm tabular-nums text-zinc-950 focus:border-zinc-900 focus:outline-none"}),g.durationMonths&&u.jsx("p",{className:"mt-1 text-xs font-medium text-zinc-900",children:g.durationMonths})]}),u.jsxs("div",{children:[u.jsxs("label",{htmlFor:"plan-duration-label",className:"block text-xs font-semibold uppercase tracking-wider text-zinc-700",children:["Display Label ",u.jsx("span",{className:"text-zinc-900",children:"*"})]}),u.jsx("input",{id:"plan-duration-label",type:"text",value:x,onChange:V=>_(V.target.value),placeholder:"e.g. 3 Months",className:"mt-1.5 w-full rounded-xl border border-zinc-300 bg-white px-3.5 py-2.5 text-sm text-zinc-950 focus:border-zinc-900 focus:outline-none"}),g.durationLabel&&u.jsx("p",{className:"mt-1 text-xs font-medium text-zinc-900",children:g.durationLabel})]}),u.jsxs("div",{children:[u.jsxs("label",{htmlFor:"plan-price",className:"block text-xs font-semibold uppercase tracking-wider text-zinc-700",children:["Price (",n,") ",u.jsx("span",{className:"text-zinc-900",children:"*"})]}),u.jsx("input",{id:"plan-price",type:"number",min:"1",step:"0.01",value:S,onChange:V=>y(V.target.value),placeholder:"195",className:"mt-1.5 w-full rounded-xl border border-zinc-300 bg-white px-3.5 py-2.5 text-sm tabular-nums text-zinc-950 focus:border-zinc-900 focus:outline-none"}),g.price&&u.jsx("p",{className:"mt-1 text-xs font-medium text-zinc-900",children:g.price})]})]}),u.jsxs("div",{children:[u.jsxs("label",{htmlFor:"plan-description",className:"block text-xs font-semibold uppercase tracking-wider text-zinc-700",children:["Description ",u.jsx("span",{className:"text-zinc-900",children:"*"})]}),u.jsx("textarea",{id:"plan-description",rows:3,value:M,onChange:V=>E(V.target.value),placeholder:"Describe access hours, perks, or recovery studio privileges...",className:"mt-1.5 w-full rounded-xl border border-zinc-300 bg-white px-3.5 py-2.5 text-sm text-zinc-950 placeholder:text-zinc-400 focus:border-zinc-900 focus:outline-none"}),g.description&&u.jsx("p",{className:"mt-1 text-xs font-medium text-zinc-900",children:g.description})]}),u.jsxs("label",{className:"flex cursor-pointer items-center gap-2.5 rounded-xl border border-zinc-200 bg-zinc-50 px-3.5 py-2.5 text-sm text-zinc-800",children:[u.jsx("input",{type:"checkbox",checked:w,onChange:V=>v(V.target.checked),className:"h-4 w-4 rounded border-zinc-300 accent-zinc-900"}),u.jsx("span",{children:"Available for new member sign-ups"})]}),u.jsxs("div",{className:"flex items-center justify-end gap-2.5 border-t border-zinc-100 pt-4",children:[u.jsx("button",{type:"button",onClick:e,className:"rounded-xl border border-zinc-300 bg-white px-4 py-2 text-sm font-medium text-zinc-700 hover:bg-zinc-50",children:"Cancel"}),u.jsx("button",{type:"submit",className:"rounded-xl bg-zinc-900 px-5 py-2 text-sm font-semibold text-white transition-colors hover:bg-zinc-800",children:r?"Save Plan":"Create Plan"})]})]})})}function ev({open:s,onClose:e,members:n,onCheckIn:r}){const[o,c]=xe.useState(""),[d,f]=xe.useState(null);xe.useEffect(()=>{s&&(c(""),f(null))},[s]);const p=o.trim().toLowerCase(),x=n.filter(S=>p?S.name.toLowerCase().includes(p)||S.phone.toLowerCase().includes(p)||S.email.toLowerCase().includes(p):!0).slice(0,8),_=S=>{r(S.id),f(S.id)};return u.jsx(ea,{open:s,onClose:e,title:"Check In Member",subtitle:"Search by member name or phone number to log a visit.",maxWidthClass:"max-w-lg",children:u.jsxs("div",{className:"space-y-4",children:[u.jsxs("div",{className:"relative",children:[u.jsx("label",{htmlFor:"quick-checkin-search",className:"sr-only",children:"Search member by name or phone"}),u.jsx(Ya,{className:"pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-zinc-400","aria-hidden":"true"}),u.jsx("input",{id:"quick-checkin-search",type:"search",autoFocus:!0,value:o,onChange:S=>c(S.target.value),placeholder:"Type member name or phone...",className:"w-full rounded-xl border border-zinc-300 bg-white py-2.5 pr-4 pl-10 text-sm text-zinc-950 placeholder:text-zinc-400 focus:border-zinc-900 focus:outline-none"})]}),x.length===0?u.jsxs("div",{className:"rounded-2xl border border-dashed border-zinc-200 bg-zinc-50 px-4 py-8 text-center text-sm text-zinc-500",children:["No members match “",o,"”."]}):u.jsx("ul",{className:"max-h-80 divide-y divide-zinc-100 overflow-y-auto rounded-2xl border border-zinc-200 bg-white",children:x.map(S=>{const y=d===S.id;return u.jsxs("li",{className:"flex items-center justify-between gap-3 px-4 py-3",children:[u.jsxs("div",{className:"min-w-0",children:[u.jsxs("div",{className:"flex flex-wrap items-center gap-2",children:[u.jsx("p",{className:"truncate text-sm font-semibold text-zinc-950",children:S.name}),u.jsx(wi,{status:S.status})]}),u.jsxs("p",{className:"mt-0.5 text-xs text-zinc-500",children:[S.phone," · Ends ",qt(S.endDate)]})]}),u.jsx("button",{type:"button",onClick:()=>_(S),className:`inline-flex shrink-0 items-center gap-1.5 rounded-xl px-3.5 py-2 text-xs font-semibold transition-colors ${y?"border border-zinc-300 bg-zinc-100 text-zinc-900":"bg-zinc-900 text-white hover:bg-zinc-800"}`,children:y?u.jsxs(u.Fragment,{children:[u.jsx(Zd,{className:"h-3.5 w-3.5"}),"Logged"]}):u.jsxs(u.Fragment,{children:[u.jsx(Ws,{className:"h-3.5 w-3.5"}),"Check In"]})})]},S.id)})})]})})}function tv({members:s,plans:e,checkIns:n,settings:r,onRecordCheckIn:o,onDeleteCheckIn:c,onViewMember:d}){const[f,p]=xe.useState(""),[x,_]=xe.useState(""),[S,y]=xe.useState(null),M=xe.useMemo(()=>{const C=f.trim().toLowerCase();return C?s.filter(L=>L.name.toLowerCase().includes(C)||L.phone.toLowerCase().includes(C)):s.slice(0,6)},[s,f]),E=cn(),w=xe.useMemo(()=>[...n].sort((C,L)=>L.timestamp.localeCompare(C.timestamp)),[n]),v=w.filter(C=>Js(new Date(C.timestamp))===E).length,g=C=>{o(C.id,x),_(""),y(C.name),window.setTimeout(()=>{y(L=>L===C.name?null:L)},3e3)};return u.jsxs("div",{className:"space-y-6",children:[u.jsxs("div",{className:"flex flex-col justify-between gap-2 sm:flex-row sm:items-center",children:[u.jsxs("div",{children:[u.jsx("h2",{className:"text-xl font-bold tracking-tight text-zinc-950",children:"Front Desk Check-ins"}),u.jsx("p",{className:"mt-0.5 text-sm text-zinc-500",children:"Search members by name or phone number to record club visits."})]}),u.jsxs("div",{className:"inline-flex items-center gap-2 rounded-xl border border-zinc-200 bg-white px-4 py-2 text-sm shadow-xs",children:[u.jsx("span",{className:"h-2 w-2 rounded-full bg-zinc-900","aria-hidden":"true"}),u.jsx("span",{className:"font-semibold tabular-nums text-zinc-950",children:v}),u.jsx("span",{className:"text-zinc-500",children:"check-ins today"})]})]}),u.jsxs("div",{className:"grid grid-cols-1 gap-6 lg:grid-cols-12",children:[u.jsxs("section",{className:"card-surface rounded-2xl p-6 lg:col-span-6",children:[u.jsx("h3",{className:"text-base font-semibold tracking-tight text-zinc-950",children:"Record Member Visit"}),u.jsx("p",{className:"mt-0.5 text-sm text-zinc-500",children:"Look up a member and tap Check In."}),u.jsxs("div",{className:"mt-4 space-y-3",children:[u.jsxs("div",{className:"relative",children:[u.jsx("label",{htmlFor:"checkin-member-search",className:"sr-only",children:"Search member by name or phone"}),u.jsx(Ya,{className:"pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-zinc-400","aria-hidden":"true"}),u.jsx("input",{id:"checkin-member-search",type:"search",value:f,onChange:C=>p(C.target.value),placeholder:"Search by name or phone...",className:"w-full rounded-xl border border-zinc-300 bg-white py-2.5 pr-4 pl-10 text-sm text-zinc-950 placeholder:text-zinc-400 focus:border-zinc-900 focus:outline-none"})]}),u.jsxs("div",{children:[u.jsx("label",{htmlFor:"checkin-note",className:"sr-only",children:"Optional desk note"}),u.jsx("input",{id:"checkin-note",type:"text",value:x,onChange:C=>_(C.target.value),placeholder:"Optional visit note (e.g. towel issued, guest pass)...",className:"w-full rounded-xl border border-zinc-200 bg-zinc-50 px-3.5 py-2 text-sm text-zinc-900 placeholder:text-zinc-400 focus:border-zinc-900 focus:bg-white focus:outline-none"})]})]}),S&&u.jsxs("div",{role:"status",className:"mt-4 flex items-center gap-2 rounded-xl border border-zinc-900 bg-zinc-900 px-4 py-2.5 text-xs font-semibold text-white",children:[u.jsx(Zd,{className:"h-4 w-4"}),u.jsxs("span",{children:["Checked in ",S,"."]})]}),u.jsx("div",{className:"mt-4",children:M.length===0?u.jsxs("div",{className:"rounded-2xl border border-dashed border-zinc-200 bg-zinc-50 px-4 py-8 text-center text-sm text-zinc-500",children:["No members match “",f,"”."]}):u.jsx("ul",{className:"divide-y divide-zinc-100 rounded-2xl border border-zinc-200 bg-white",children:M.map(C=>{var V;const L=((V=e.find(D=>D.id===C.planId))==null?void 0:V.name)||"Plan",N=r.allowExpiredCheckInWarning&&(C.status==="Expired"||C.status==="Paused");return u.jsxs("li",{className:"p-4",children:[u.jsxs("div",{className:"flex items-center justify-between gap-3",children:[u.jsxs("div",{className:"min-w-0",children:[u.jsxs("div",{className:"flex flex-wrap items-center gap-2",children:[u.jsx("button",{type:"button",onClick:()=>d(C),className:"truncate text-sm font-semibold text-zinc-950 hover:underline",children:C.name}),u.jsx(wi,{status:C.status})]}),u.jsxs("p",{className:"mt-0.5 text-xs text-zinc-500",children:[C.phone," · ",L," · Ends ",qt(C.endDate)]})]}),u.jsxs("button",{type:"button",onClick:()=>g(C),className:"inline-flex shrink-0 items-center gap-1.5 rounded-xl bg-zinc-900 px-3.5 py-2 text-xs font-semibold text-white transition-colors hover:bg-zinc-800",children:[u.jsx(Ws,{className:"h-3.5 w-3.5"}),"Check In"]})]}),N&&u.jsxs("div",{className:"mt-2.5 flex items-center gap-2 rounded-lg border border-zinc-200 bg-zinc-50 px-3 py-1.5 text-xs text-zinc-700",children:[u.jsx(ng,{className:"h-3.5 w-3.5 shrink-0 text-zinc-800"}),u.jsx("span",{children:C.status==="Expired"?"Membership expired — collect renewal after check-in.":"Membership is currently paused."})]})]},C.id)})})})]}),u.jsxs("section",{className:"card-surface rounded-2xl p-6 lg:col-span-6",children:[u.jsxs("div",{className:"flex items-center justify-between",children:[u.jsxs("div",{children:[u.jsx("h3",{className:"text-base font-semibold tracking-tight text-zinc-950",children:"Recent Check-Ins"}),u.jsx("p",{className:"mt-0.5 text-sm text-zinc-500",children:"Chronological front-desk visit log"})]}),u.jsxs("span",{className:"text-xs font-medium tabular-nums text-zinc-500",children:[w.length," total"]})]}),w.length===0?u.jsxs("div",{className:"mt-6 flex flex-col items-center justify-center rounded-2xl border border-dashed border-zinc-200 bg-zinc-50 px-4 py-12 text-center",children:[u.jsx(Ws,{className:"h-7 w-7 text-zinc-400"}),u.jsx("p",{className:"mt-2 text-sm font-medium text-zinc-800",children:"No check-ins logged yet"}),u.jsx("p",{className:"mt-0.5 text-xs text-zinc-500",children:"Search for a member on the left to record today’s first visit."})]}):u.jsx("ul",{className:"mt-4 divide-y divide-zinc-100",children:w.map(C=>{const L=s.find(N=>N.id===C.memberId);return u.jsxs("li",{className:"flex items-center justify-between gap-3 py-3 first:pt-1 last:pb-0",children:[u.jsxs("div",{className:"min-w-0",children:[u.jsxs("div",{className:"flex flex-wrap items-center gap-2",children:[L?u.jsx("button",{type:"button",onClick:()=>d(L),className:"truncate text-sm font-semibold text-zinc-950 hover:underline",children:L.name}):u.jsx("span",{className:"text-sm text-zinc-500",children:"Removed member"}),u.jsx(wi,{status:C.statusAtCheckIn})]}),u.jsxs("p",{className:"mt-0.5 text-xs text-zinc-500",children:[rg(C.timestamp),C.note?` · ${C.note}`:""]})]}),u.jsx("button",{type:"button",onClick:()=>c(C),"aria-label":`Remove check-in for ${(L==null?void 0:L.name)||"member"}`,className:"rounded-lg p-1.5 text-zinc-400 hover:bg-zinc-100 hover:text-zinc-900",children:u.jsx(Ka,{className:"h-4 w-4"})})]},C.id)})})]})]})]})}function nv({series6M:s,series12M:e}){const[n,r]=xe.useState("6M"),[o,c]=xe.useState(null),d=n==="6M"?s:e,f=Math.max(10,...d.map(y=>Math.max(y.signups,y.renewals))),p=Math.ceil(f/5)*5+5,x=[0,Math.round(p*.33),Math.round(p*.66),p],_=d.reduce((y,M)=>y+M.signups,0),S=d.reduce((y,M)=>y+M.renewals,0);return u.jsxs("div",{className:"card-surface rounded-2xl p-6",children:[u.jsxs("div",{className:"flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between",children:[u.jsxs("div",{children:[u.jsx("h3",{className:"text-base font-semibold tracking-tight text-zinc-950",children:"Membership Activity"}),u.jsx("p",{className:"mt-0.5 text-sm text-zinc-500",children:"New sign-ups and membership renewals over time"})]}),u.jsxs("div",{className:"flex flex-wrap items-center gap-3",children:[u.jsxs("div",{className:"flex items-center gap-4 text-xs font-medium text-zinc-600",children:[u.jsxs("span",{className:"inline-flex items-center gap-1.5",children:[u.jsx("span",{className:"h-2.5 w-2.5 rounded-sm bg-zinc-900","aria-hidden":"true"}),"Sign-ups (",_,")"]}),u.jsxs("span",{className:"inline-flex items-center gap-1.5",children:[u.jsx("span",{className:"h-2.5 w-2.5 rounded-sm bg-zinc-300","aria-hidden":"true"}),"Renewals (",S,")"]})]}),u.jsx("div",{className:"inline-flex rounded-xl border border-zinc-200 bg-zinc-100 p-0.5",role:"group","aria-label":"Chart timeframe",children:["6M","12M"].map(y=>u.jsx("button",{type:"button",onClick:()=>{r(y),c(null)},className:`rounded-lg px-2.5 py-1 text-xs font-medium transition-colors ${n===y?"bg-white text-zinc-950 shadow-xs":"text-zinc-600 hover:text-zinc-900"}`,children:y},y))})]})]}),u.jsx("div",{className:"mt-6",children:u.jsxs("div",{className:"relative flex h-56 items-end gap-2 sm:gap-3",children:[u.jsx("div",{className:"pointer-events-none absolute inset-0 flex flex-col justify-between pb-7","aria-hidden":"true",children:[...x].reverse().map((y,M)=>u.jsxs("div",{className:"flex items-center gap-2",children:[u.jsx("span",{className:"w-6 text-right text-[11px] tabular-nums text-zinc-400",children:y}),u.jsx("div",{className:"h-px flex-1 border-b border-dashed border-zinc-200"})]},M))}),u.jsx("div",{className:"relative z-10 flex h-full w-full items-end gap-1.5 pl-8 sm:gap-3",children:d.map((y,M)=>{const E=Math.max(4,y.signups/p*100),w=Math.max(4,y.renewals/p*100),v=o===M;return u.jsxs("div",{className:"group relative flex h-full flex-1 flex-col items-center justify-end",onMouseEnter:()=>c(M),onMouseLeave:()=>c(null),onFocus:()=>c(M),onBlur:()=>c(null),tabIndex:0,"aria-label":`${y.label}: ${y.signups} sign-ups, ${y.renewals} renewals`,children:[v&&u.jsxs("div",{className:"absolute -top-2 z-20 -translate-y-full rounded-xl border border-zinc-200 bg-zinc-950 px-3 py-2 text-xs text-white shadow-lg whitespace-nowrap",children:[u.jsx("p",{className:"font-semibold text-zinc-100",children:y.label}),u.jsxs("p",{className:"mt-0.5 tabular-nums text-zinc-300",children:["Sign-ups: ",u.jsx("span",{className:"font-medium text-white",children:y.signups})]}),u.jsxs("p",{className:"tabular-nums text-zinc-300",children:["Renewals: ",u.jsx("span",{className:"font-medium text-white",children:y.renewals})]})]}),u.jsxs("div",{className:"flex h-[calc(100%-1.75rem)] w-full items-end justify-center gap-1 px-0.5 sm:gap-1.5",children:[u.jsx("div",{className:`w-full max-w-[16px] rounded-t-md transition-all duration-300 ${v?"bg-zinc-950":"bg-zinc-900"}`,style:{height:`${E}%`}}),u.jsx("div",{className:`w-full max-w-[16px] rounded-t-md transition-all duration-300 ${v?"bg-zinc-400":"bg-zinc-300"}`,style:{height:`${w}%`}})]}),u.jsx("span",{className:"mt-2 h-5 text-[11px] font-medium text-zinc-500",children:y.label})]},y.monthKey)})})]})})]})}/**
 * @license
 * Copyright 2010-2024 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const ef="170",iv=0,Wp=1,rv=2,sg=1,sv=2,Hi=3,br=0,zn=1,Vi=2,Er=0,Hs=1,Xp=2,qp=3,$p=4,av=5,Yr=100,ov=101,lv=102,cv=103,uv=104,dv=200,fv=201,hv=202,pv=203,cd=204,ud=205,mv=206,gv=207,xv=208,vv=209,_v=210,yv=211,Sv=212,Mv=213,Ev=214,dd=0,fd=1,hd=2,qs=3,pd=4,md=5,gd=6,xd=7,ag=0,wv=1,bv=2,wr=0,Tv=1,Av=2,Cv=3,og=4,Rv=5,Nv=6,Pv=7,lg=300,$s=301,Ys=302,vd=303,_d=304,Vl=306,yd=1e3,Qr=1001,Sd=1002,pi=1003,Dv=1004,ul=1005,Mi=1006,Nu=1007,Jr=1008,qi=1009,cg=1010,ug=1011,$a=1012,tf=1013,es=1014,Gi=1015,Za=1016,nf=1017,rf=1018,Ks=1020,dg=35902,fg=1021,hg=1022,hi=1023,pg=1024,mg=1025,Vs=1026,Zs=1027,gg=1028,sf=1029,xg=1030,af=1031,of=1033,Dl=33776,Ll=33777,Il=33778,zl=33779,Md=35840,Ed=35841,wd=35842,bd=35843,Td=36196,Ad=37492,Cd=37496,Rd=37808,Nd=37809,Pd=37810,Dd=37811,Ld=37812,Id=37813,zd=37814,Ud=37815,kd=37816,Fd=37817,Od=37818,Bd=37819,jd=37820,Hd=37821,Ul=36492,Vd=36494,Gd=36495,vg=36283,Wd=36284,Xd=36285,qd=36286,Lv=3200,Iv=3201,_g=0,zv=1,Mr="",ei="srgb",ta="srgb-linear",Gl="linear",It="srgb",Ts=7680,Yp=519,Uv=512,kv=513,Fv=514,yg=515,Ov=516,Bv=517,jv=518,Hv=519,Kp=35044,Zp="300 es",Wi=2e3,Ol=2001;class na{addEventListener(e,n){this._listeners===void 0&&(this._listeners={});const r=this._listeners;r[e]===void 0&&(r[e]=[]),r[e].indexOf(n)===-1&&r[e].push(n)}hasEventListener(e,n){if(this._listeners===void 0)return!1;const r=this._listeners;return r[e]!==void 0&&r[e].indexOf(n)!==-1}removeEventListener(e,n){if(this._listeners===void 0)return;const o=this._listeners[e];if(o!==void 0){const c=o.indexOf(n);c!==-1&&o.splice(c,1)}}dispatchEvent(e){if(this._listeners===void 0)return;const r=this._listeners[e.type];if(r!==void 0){e.target=this;const o=r.slice(0);for(let c=0,d=o.length;c<d;c++)o[c].call(this,e);e.target=null}}}const gn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Pu=Math.PI/180,$d=180/Math.PI;function Qa(){const s=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0,r=Math.random()*4294967295|0;return(gn[s&255]+gn[s>>8&255]+gn[s>>16&255]+gn[s>>24&255]+"-"+gn[e&255]+gn[e>>8&255]+"-"+gn[e>>16&15|64]+gn[e>>24&255]+"-"+gn[n&63|128]+gn[n>>8&255]+"-"+gn[n>>16&255]+gn[n>>24&255]+gn[r&255]+gn[r>>8&255]+gn[r>>16&255]+gn[r>>24&255]).toLowerCase()}function In(s,e,n){return Math.max(e,Math.min(n,s))}function Vv(s,e){return(s%e+e)%e}function Du(s,e,n){return(1-n)*s+n*e}function ka(s,e){switch(e.constructor){case Float32Array:return s;case Uint32Array:return s/4294967295;case Uint16Array:return s/65535;case Uint8Array:return s/255;case Int32Array:return Math.max(s/2147483647,-1);case Int16Array:return Math.max(s/32767,-1);case Int8Array:return Math.max(s/127,-1);default:throw new Error("Invalid component type.")}}function Ln(s,e){switch(e.constructor){case Float32Array:return s;case Uint32Array:return Math.round(s*4294967295);case Uint16Array:return Math.round(s*65535);case Uint8Array:return Math.round(s*255);case Int32Array:return Math.round(s*2147483647);case Int16Array:return Math.round(s*32767);case Int8Array:return Math.round(s*127);default:throw new Error("Invalid component type.")}}class Tt{constructor(e=0,n=0){Tt.prototype.isVector2=!0,this.x=e,this.y=n}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,n){return this.x=e,this.y=n,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,n){switch(e){case 0:this.x=n;break;case 1:this.y=n;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,n){return this.x=e.x+n.x,this.y=e.y+n.y,this}addScaledVector(e,n){return this.x+=e.x*n,this.y+=e.y*n,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,n){return this.x=e.x-n.x,this.y=e.y-n.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const n=this.x,r=this.y,o=e.elements;return this.x=o[0]*n+o[3]*r+o[6],this.y=o[1]*n+o[4]*r+o[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,n){return this.x=Math.max(e.x,Math.min(n.x,this.x)),this.y=Math.max(e.y,Math.min(n.y,this.y)),this}clampScalar(e,n){return this.x=Math.max(e,Math.min(n,this.x)),this.y=Math.max(e,Math.min(n,this.y)),this}clampLength(e,n){const r=this.length();return this.divideScalar(r||1).multiplyScalar(Math.max(e,Math.min(n,r)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const n=Math.sqrt(this.lengthSq()*e.lengthSq());if(n===0)return Math.PI/2;const r=this.dot(e)/n;return Math.acos(In(r,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const n=this.x-e.x,r=this.y-e.y;return n*n+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,n){return this.x+=(e.x-this.x)*n,this.y+=(e.y-this.y)*n,this}lerpVectors(e,n,r){return this.x=e.x+(n.x-e.x)*r,this.y=e.y+(n.y-e.y)*r,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,n=0){return this.x=e[n],this.y=e[n+1],this}toArray(e=[],n=0){return e[n]=this.x,e[n+1]=this.y,e}fromBufferAttribute(e,n){return this.x=e.getX(n),this.y=e.getY(n),this}rotateAround(e,n){const r=Math.cos(n),o=Math.sin(n),c=this.x-e.x,d=this.y-e.y;return this.x=c*r-d*o+e.x,this.y=c*o+d*r+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class ut{constructor(e,n,r,o,c,d,f,p,x){ut.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,n,r,o,c,d,f,p,x)}set(e,n,r,o,c,d,f,p,x){const _=this.elements;return _[0]=e,_[1]=o,_[2]=f,_[3]=n,_[4]=c,_[5]=p,_[6]=r,_[7]=d,_[8]=x,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const n=this.elements,r=e.elements;return n[0]=r[0],n[1]=r[1],n[2]=r[2],n[3]=r[3],n[4]=r[4],n[5]=r[5],n[6]=r[6],n[7]=r[7],n[8]=r[8],this}extractBasis(e,n,r){return e.setFromMatrix3Column(this,0),n.setFromMatrix3Column(this,1),r.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const n=e.elements;return this.set(n[0],n[4],n[8],n[1],n[5],n[9],n[2],n[6],n[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,n){const r=e.elements,o=n.elements,c=this.elements,d=r[0],f=r[3],p=r[6],x=r[1],_=r[4],S=r[7],y=r[2],M=r[5],E=r[8],w=o[0],v=o[3],g=o[6],C=o[1],L=o[4],N=o[7],V=o[2],D=o[5],U=o[8];return c[0]=d*w+f*C+p*V,c[3]=d*v+f*L+p*D,c[6]=d*g+f*N+p*U,c[1]=x*w+_*C+S*V,c[4]=x*v+_*L+S*D,c[7]=x*g+_*N+S*U,c[2]=y*w+M*C+E*V,c[5]=y*v+M*L+E*D,c[8]=y*g+M*N+E*U,this}multiplyScalar(e){const n=this.elements;return n[0]*=e,n[3]*=e,n[6]*=e,n[1]*=e,n[4]*=e,n[7]*=e,n[2]*=e,n[5]*=e,n[8]*=e,this}determinant(){const e=this.elements,n=e[0],r=e[1],o=e[2],c=e[3],d=e[4],f=e[5],p=e[6],x=e[7],_=e[8];return n*d*_-n*f*x-r*c*_+r*f*p+o*c*x-o*d*p}invert(){const e=this.elements,n=e[0],r=e[1],o=e[2],c=e[3],d=e[4],f=e[5],p=e[6],x=e[7],_=e[8],S=_*d-f*x,y=f*p-_*c,M=x*c-d*p,E=n*S+r*y+o*M;if(E===0)return this.set(0,0,0,0,0,0,0,0,0);const w=1/E;return e[0]=S*w,e[1]=(o*x-_*r)*w,e[2]=(f*r-o*d)*w,e[3]=y*w,e[4]=(_*n-o*p)*w,e[5]=(o*c-f*n)*w,e[6]=M*w,e[7]=(r*p-x*n)*w,e[8]=(d*n-r*c)*w,this}transpose(){let e;const n=this.elements;return e=n[1],n[1]=n[3],n[3]=e,e=n[2],n[2]=n[6],n[6]=e,e=n[5],n[5]=n[7],n[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const n=this.elements;return e[0]=n[0],e[1]=n[3],e[2]=n[6],e[3]=n[1],e[4]=n[4],e[5]=n[7],e[6]=n[2],e[7]=n[5],e[8]=n[8],this}setUvTransform(e,n,r,o,c,d,f){const p=Math.cos(c),x=Math.sin(c);return this.set(r*p,r*x,-r*(p*d+x*f)+d+e,-o*x,o*p,-o*(-x*d+p*f)+f+n,0,0,1),this}scale(e,n){return this.premultiply(Lu.makeScale(e,n)),this}rotate(e){return this.premultiply(Lu.makeRotation(-e)),this}translate(e,n){return this.premultiply(Lu.makeTranslation(e,n)),this}makeTranslation(e,n){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,n,0,0,1),this}makeRotation(e){const n=Math.cos(e),r=Math.sin(e);return this.set(n,-r,0,r,n,0,0,0,1),this}makeScale(e,n){return this.set(e,0,0,0,n,0,0,0,1),this}equals(e){const n=this.elements,r=e.elements;for(let o=0;o<9;o++)if(n[o]!==r[o])return!1;return!0}fromArray(e,n=0){for(let r=0;r<9;r++)this.elements[r]=e[r+n];return this}toArray(e=[],n=0){const r=this.elements;return e[n]=r[0],e[n+1]=r[1],e[n+2]=r[2],e[n+3]=r[3],e[n+4]=r[4],e[n+5]=r[5],e[n+6]=r[6],e[n+7]=r[7],e[n+8]=r[8],e}clone(){return new this.constructor().fromArray(this.elements)}}const Lu=new ut;function Sg(s){for(let e=s.length-1;e>=0;--e)if(s[e]>=65535)return!0;return!1}function Bl(s){return document.createElementNS("http://www.w3.org/1999/xhtml",s)}function Gv(){const s=Bl("canvas");return s.style.display="block",s}const Qp={};function Va(s){s in Qp||(Qp[s]=!0,console.warn(s))}function Wv(s,e,n){return new Promise(function(r,o){function c(){switch(s.clientWaitSync(e,s.SYNC_FLUSH_COMMANDS_BIT,0)){case s.WAIT_FAILED:o();break;case s.TIMEOUT_EXPIRED:setTimeout(c,n);break;default:r()}}setTimeout(c,n)})}function Xv(s){const e=s.elements;e[2]=.5*e[2]+.5*e[3],e[6]=.5*e[6]+.5*e[7],e[10]=.5*e[10]+.5*e[11],e[14]=.5*e[14]+.5*e[15]}function qv(s){const e=s.elements;e[11]===-1?(e[10]=-e[10]-1,e[14]=-e[14]):(e[10]=-e[10],e[14]=-e[14]+1)}const Mt={enabled:!0,workingColorSpace:ta,spaces:{},convert:function(s,e,n){return this.enabled===!1||e===n||!e||!n||(this.spaces[e].transfer===It&&(s.r=Xi(s.r),s.g=Xi(s.g),s.b=Xi(s.b)),this.spaces[e].primaries!==this.spaces[n].primaries&&(s.applyMatrix3(this.spaces[e].toXYZ),s.applyMatrix3(this.spaces[n].fromXYZ)),this.spaces[n].transfer===It&&(s.r=Gs(s.r),s.g=Gs(s.g),s.b=Gs(s.b))),s},fromWorkingColorSpace:function(s,e){return this.convert(s,this.workingColorSpace,e)},toWorkingColorSpace:function(s,e){return this.convert(s,e,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Mr?Gl:this.spaces[s].transfer},getLuminanceCoefficients:function(s,e=this.workingColorSpace){return s.fromArray(this.spaces[e].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,e,n){return s.copy(this.spaces[e].toXYZ).multiply(this.spaces[n].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}};function Xi(s){return s<.04045?s*.0773993808:Math.pow(s*.9478672986+.0521327014,2.4)}function Gs(s){return s<.0031308?s*12.92:1.055*Math.pow(s,.41666)-.055}const Jp=[.64,.33,.3,.6,.15,.06],em=[.2126,.7152,.0722],tm=[.3127,.329],nm=new ut().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),im=new ut().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);Mt.define({[ta]:{primaries:Jp,whitePoint:tm,transfer:Gl,toXYZ:nm,fromXYZ:im,luminanceCoefficients:em,workingColorSpaceConfig:{unpackColorSpace:ei},outputColorSpaceConfig:{drawingBufferColorSpace:ei}},[ei]:{primaries:Jp,whitePoint:tm,transfer:It,toXYZ:nm,fromXYZ:im,luminanceCoefficients:em,outputColorSpaceConfig:{drawingBufferColorSpace:ei}}});let As;class $v{static getDataURL(e){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{As===void 0&&(As=Bl("canvas")),As.width=e.width,As.height=e.height;const r=As.getContext("2d");e instanceof ImageData?r.putImageData(e,0,0):r.drawImage(e,0,0,e.width,e.height),n=As}return n.width>2048||n.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",e),n.toDataURL("image/jpeg",.6)):n.toDataURL("image/png")}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const n=Bl("canvas");n.width=e.width,n.height=e.height;const r=n.getContext("2d");r.drawImage(e,0,0,e.width,e.height);const o=r.getImageData(0,0,e.width,e.height),c=o.data;for(let d=0;d<c.length;d++)c[d]=Xi(c[d]/255)*255;return r.putImageData(o,0,0),n}else if(e.data){const n=e.data.slice(0);for(let r=0;r<n.length;r++)n instanceof Uint8Array||n instanceof Uint8ClampedArray?n[r]=Math.floor(Xi(n[r]/255)*255):n[r]=Xi(n[r]);return{data:n,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let Yv=0;class Mg{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Yv++}),this.uuid=Qa(),this.data=e,this.dataReady=!0,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const n=e===void 0||typeof e=="string";if(!n&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const r={uuid:this.uuid,url:""},o=this.data;if(o!==null){let c;if(Array.isArray(o)){c=[];for(let d=0,f=o.length;d<f;d++)o[d].isDataTexture?c.push(Iu(o[d].image)):c.push(Iu(o[d]))}else c=Iu(o);r.url=c}return n||(e.images[this.uuid]=r),r}}function Iu(s){return typeof HTMLImageElement<"u"&&s instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&s instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&s instanceof ImageBitmap?$v.getDataURL(s):s.data?{data:Array.from(s.data),width:s.width,height:s.height,type:s.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let Kv=0;class Un extends na{constructor(e=Un.DEFAULT_IMAGE,n=Un.DEFAULT_MAPPING,r=Qr,o=Qr,c=Mi,d=Jr,f=hi,p=qi,x=Un.DEFAULT_ANISOTROPY,_=Mr){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Kv++}),this.uuid=Qa(),this.name="",this.source=new Mg(e),this.mipmaps=[],this.mapping=n,this.channel=0,this.wrapS=r,this.wrapT=o,this.magFilter=c,this.minFilter=d,this.anisotropy=x,this.format=f,this.internalFormat=null,this.type=p,this.offset=new Tt(0,0),this.repeat=new Tt(1,1),this.center=new Tt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new ut,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=_,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}toJSON(e){const n=e===void 0||typeof e=="string";if(!n&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const r={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(r.userData=this.userData),n||(e.textures[this.uuid]=r),r}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==lg)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case yd:e.x=e.x-Math.floor(e.x);break;case Qr:e.x=e.x<0?0:1;break;case Sd:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case yd:e.y=e.y-Math.floor(e.y);break;case Qr:e.y=e.y<0?0:1;break;case Sd:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}Un.DEFAULT_IMAGE=null;Un.DEFAULT_MAPPING=lg;Un.DEFAULT_ANISOTROPY=1;class zt{constructor(e=0,n=0,r=0,o=1){zt.prototype.isVector4=!0,this.x=e,this.y=n,this.z=r,this.w=o}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,n,r,o){return this.x=e,this.y=n,this.z=r,this.w=o,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,n){switch(e){case 0:this.x=n;break;case 1:this.y=n;break;case 2:this.z=n;break;case 3:this.w=n;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,n){return this.x=e.x+n.x,this.y=e.y+n.y,this.z=e.z+n.z,this.w=e.w+n.w,this}addScaledVector(e,n){return this.x+=e.x*n,this.y+=e.y*n,this.z+=e.z*n,this.w+=e.w*n,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,n){return this.x=e.x-n.x,this.y=e.y-n.y,this.z=e.z-n.z,this.w=e.w-n.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const n=this.x,r=this.y,o=this.z,c=this.w,d=e.elements;return this.x=d[0]*n+d[4]*r+d[8]*o+d[12]*c,this.y=d[1]*n+d[5]*r+d[9]*o+d[13]*c,this.z=d[2]*n+d[6]*r+d[10]*o+d[14]*c,this.w=d[3]*n+d[7]*r+d[11]*o+d[15]*c,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);const n=Math.sqrt(1-e.w*e.w);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/n,this.y=e.y/n,this.z=e.z/n),this}setAxisAngleFromRotationMatrix(e){let n,r,o,c;const p=e.elements,x=p[0],_=p[4],S=p[8],y=p[1],M=p[5],E=p[9],w=p[2],v=p[6],g=p[10];if(Math.abs(_-y)<.01&&Math.abs(S-w)<.01&&Math.abs(E-v)<.01){if(Math.abs(_+y)<.1&&Math.abs(S+w)<.1&&Math.abs(E+v)<.1&&Math.abs(x+M+g-3)<.1)return this.set(1,0,0,0),this;n=Math.PI;const L=(x+1)/2,N=(M+1)/2,V=(g+1)/2,D=(_+y)/4,U=(S+w)/4,B=(E+v)/4;return L>N&&L>V?L<.01?(r=0,o=.707106781,c=.707106781):(r=Math.sqrt(L),o=D/r,c=U/r):N>V?N<.01?(r=.707106781,o=0,c=.707106781):(o=Math.sqrt(N),r=D/o,c=B/o):V<.01?(r=.707106781,o=.707106781,c=0):(c=Math.sqrt(V),r=U/c,o=B/c),this.set(r,o,c,n),this}let C=Math.sqrt((v-E)*(v-E)+(S-w)*(S-w)+(y-_)*(y-_));return Math.abs(C)<.001&&(C=1),this.x=(v-E)/C,this.y=(S-w)/C,this.z=(y-_)/C,this.w=Math.acos((x+M+g-1)/2),this}setFromMatrixPosition(e){const n=e.elements;return this.x=n[12],this.y=n[13],this.z=n[14],this.w=n[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,n){return this.x=Math.max(e.x,Math.min(n.x,this.x)),this.y=Math.max(e.y,Math.min(n.y,this.y)),this.z=Math.max(e.z,Math.min(n.z,this.z)),this.w=Math.max(e.w,Math.min(n.w,this.w)),this}clampScalar(e,n){return this.x=Math.max(e,Math.min(n,this.x)),this.y=Math.max(e,Math.min(n,this.y)),this.z=Math.max(e,Math.min(n,this.z)),this.w=Math.max(e,Math.min(n,this.w)),this}clampLength(e,n){const r=this.length();return this.divideScalar(r||1).multiplyScalar(Math.max(e,Math.min(n,r)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,n){return this.x+=(e.x-this.x)*n,this.y+=(e.y-this.y)*n,this.z+=(e.z-this.z)*n,this.w+=(e.w-this.w)*n,this}lerpVectors(e,n,r){return this.x=e.x+(n.x-e.x)*r,this.y=e.y+(n.y-e.y)*r,this.z=e.z+(n.z-e.z)*r,this.w=e.w+(n.w-e.w)*r,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,n=0){return this.x=e[n],this.y=e[n+1],this.z=e[n+2],this.w=e[n+3],this}toArray(e=[],n=0){return e[n]=this.x,e[n+1]=this.y,e[n+2]=this.z,e[n+3]=this.w,e}fromBufferAttribute(e,n){return this.x=e.getX(n),this.y=e.getY(n),this.z=e.getZ(n),this.w=e.getW(n),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class Zv extends na{constructor(e=1,n=1,r={}){super(),this.isRenderTarget=!0,this.width=e,this.height=n,this.depth=1,this.scissor=new zt(0,0,e,n),this.scissorTest=!1,this.viewport=new zt(0,0,e,n);const o={width:e,height:n,depth:1};r=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Mi,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},r);const c=new Un(o,r.mapping,r.wrapS,r.wrapT,r.magFilter,r.minFilter,r.format,r.type,r.anisotropy,r.colorSpace);c.flipY=!1,c.generateMipmaps=r.generateMipmaps,c.internalFormat=r.internalFormat,this.textures=[];const d=r.count;for(let f=0;f<d;f++)this.textures[f]=c.clone(),this.textures[f].isRenderTargetTexture=!0;this.depthBuffer=r.depthBuffer,this.stencilBuffer=r.stencilBuffer,this.resolveDepthBuffer=r.resolveDepthBuffer,this.resolveStencilBuffer=r.resolveStencilBuffer,this.depthTexture=r.depthTexture,this.samples=r.samples}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}setSize(e,n,r=1){if(this.width!==e||this.height!==n||this.depth!==r){this.width=e,this.height=n,this.depth=r;for(let o=0,c=this.textures.length;o<c;o++)this.textures[o].image.width=e,this.textures[o].image.height=n,this.textures[o].image.depth=r;this.dispose()}this.viewport.set(0,0,e,n),this.scissor.set(0,0,e,n)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let r=0,o=e.textures.length;r<o;r++)this.textures[r]=e.textures[r].clone(),this.textures[r].isRenderTargetTexture=!0;const n=Object.assign({},e.texture.image);return this.texture.source=new Mg(n),this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class ts extends Zv{constructor(e=1,n=1,r={}){super(e,n,r),this.isWebGLRenderTarget=!0}}class Eg extends Un{constructor(e=null,n=1,r=1,o=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:n,height:r,depth:o},this.magFilter=pi,this.minFilter=pi,this.wrapR=Qr,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class Qv extends Un{constructor(e=null,n=1,r=1,o=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:n,height:r,depth:o},this.magFilter=pi,this.minFilter=pi,this.wrapR=Qr,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Ja{constructor(e=0,n=0,r=0,o=1){this.isQuaternion=!0,this._x=e,this._y=n,this._z=r,this._w=o}static slerpFlat(e,n,r,o,c,d,f){let p=r[o+0],x=r[o+1],_=r[o+2],S=r[o+3];const y=c[d+0],M=c[d+1],E=c[d+2],w=c[d+3];if(f===0){e[n+0]=p,e[n+1]=x,e[n+2]=_,e[n+3]=S;return}if(f===1){e[n+0]=y,e[n+1]=M,e[n+2]=E,e[n+3]=w;return}if(S!==w||p!==y||x!==M||_!==E){let v=1-f;const g=p*y+x*M+_*E+S*w,C=g>=0?1:-1,L=1-g*g;if(L>Number.EPSILON){const V=Math.sqrt(L),D=Math.atan2(V,g*C);v=Math.sin(v*D)/V,f=Math.sin(f*D)/V}const N=f*C;if(p=p*v+y*N,x=x*v+M*N,_=_*v+E*N,S=S*v+w*N,v===1-f){const V=1/Math.sqrt(p*p+x*x+_*_+S*S);p*=V,x*=V,_*=V,S*=V}}e[n]=p,e[n+1]=x,e[n+2]=_,e[n+3]=S}static multiplyQuaternionsFlat(e,n,r,o,c,d){const f=r[o],p=r[o+1],x=r[o+2],_=r[o+3],S=c[d],y=c[d+1],M=c[d+2],E=c[d+3];return e[n]=f*E+_*S+p*M-x*y,e[n+1]=p*E+_*y+x*S-f*M,e[n+2]=x*E+_*M+f*y-p*S,e[n+3]=_*E-f*S-p*y-x*M,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,n,r,o){return this._x=e,this._y=n,this._z=r,this._w=o,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,n=!0){const r=e._x,o=e._y,c=e._z,d=e._order,f=Math.cos,p=Math.sin,x=f(r/2),_=f(o/2),S=f(c/2),y=p(r/2),M=p(o/2),E=p(c/2);switch(d){case"XYZ":this._x=y*_*S+x*M*E,this._y=x*M*S-y*_*E,this._z=x*_*E+y*M*S,this._w=x*_*S-y*M*E;break;case"YXZ":this._x=y*_*S+x*M*E,this._y=x*M*S-y*_*E,this._z=x*_*E-y*M*S,this._w=x*_*S+y*M*E;break;case"ZXY":this._x=y*_*S-x*M*E,this._y=x*M*S+y*_*E,this._z=x*_*E+y*M*S,this._w=x*_*S-y*M*E;break;case"ZYX":this._x=y*_*S-x*M*E,this._y=x*M*S+y*_*E,this._z=x*_*E-y*M*S,this._w=x*_*S+y*M*E;break;case"YZX":this._x=y*_*S+x*M*E,this._y=x*M*S+y*_*E,this._z=x*_*E-y*M*S,this._w=x*_*S-y*M*E;break;case"XZY":this._x=y*_*S-x*M*E,this._y=x*M*S-y*_*E,this._z=x*_*E+y*M*S,this._w=x*_*S+y*M*E;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+d)}return n===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,n){const r=n/2,o=Math.sin(r);return this._x=e.x*o,this._y=e.y*o,this._z=e.z*o,this._w=Math.cos(r),this._onChangeCallback(),this}setFromRotationMatrix(e){const n=e.elements,r=n[0],o=n[4],c=n[8],d=n[1],f=n[5],p=n[9],x=n[2],_=n[6],S=n[10],y=r+f+S;if(y>0){const M=.5/Math.sqrt(y+1);this._w=.25/M,this._x=(_-p)*M,this._y=(c-x)*M,this._z=(d-o)*M}else if(r>f&&r>S){const M=2*Math.sqrt(1+r-f-S);this._w=(_-p)/M,this._x=.25*M,this._y=(o+d)/M,this._z=(c+x)/M}else if(f>S){const M=2*Math.sqrt(1+f-r-S);this._w=(c-x)/M,this._x=(o+d)/M,this._y=.25*M,this._z=(p+_)/M}else{const M=2*Math.sqrt(1+S-r-f);this._w=(d-o)/M,this._x=(c+x)/M,this._y=(p+_)/M,this._z=.25*M}return this._onChangeCallback(),this}setFromUnitVectors(e,n){let r=e.dot(n)+1;return r<Number.EPSILON?(r=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=r):(this._x=0,this._y=-e.z,this._z=e.y,this._w=r)):(this._x=e.y*n.z-e.z*n.y,this._y=e.z*n.x-e.x*n.z,this._z=e.x*n.y-e.y*n.x,this._w=r),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(In(this.dot(e),-1,1)))}rotateTowards(e,n){const r=this.angleTo(e);if(r===0)return this;const o=Math.min(1,n/r);return this.slerp(e,o),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,n){const r=e._x,o=e._y,c=e._z,d=e._w,f=n._x,p=n._y,x=n._z,_=n._w;return this._x=r*_+d*f+o*x-c*p,this._y=o*_+d*p+c*f-r*x,this._z=c*_+d*x+r*p-o*f,this._w=d*_-r*f-o*p-c*x,this._onChangeCallback(),this}slerp(e,n){if(n===0)return this;if(n===1)return this.copy(e);const r=this._x,o=this._y,c=this._z,d=this._w;let f=d*e._w+r*e._x+o*e._y+c*e._z;if(f<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,f=-f):this.copy(e),f>=1)return this._w=d,this._x=r,this._y=o,this._z=c,this;const p=1-f*f;if(p<=Number.EPSILON){const M=1-n;return this._w=M*d+n*this._w,this._x=M*r+n*this._x,this._y=M*o+n*this._y,this._z=M*c+n*this._z,this.normalize(),this}const x=Math.sqrt(p),_=Math.atan2(x,f),S=Math.sin((1-n)*_)/x,y=Math.sin(n*_)/x;return this._w=d*S+this._w*y,this._x=r*S+this._x*y,this._y=o*S+this._y*y,this._z=c*S+this._z*y,this._onChangeCallback(),this}slerpQuaternions(e,n,r){return this.copy(e).slerp(n,r)}random(){const e=2*Math.PI*Math.random(),n=2*Math.PI*Math.random(),r=Math.random(),o=Math.sqrt(1-r),c=Math.sqrt(r);return this.set(o*Math.sin(e),o*Math.cos(e),c*Math.sin(n),c*Math.cos(n))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,n=0){return this._x=e[n],this._y=e[n+1],this._z=e[n+2],this._w=e[n+3],this._onChangeCallback(),this}toArray(e=[],n=0){return e[n]=this._x,e[n+1]=this._y,e[n+2]=this._z,e[n+3]=this._w,e}fromBufferAttribute(e,n){return this._x=e.getX(n),this._y=e.getY(n),this._z=e.getZ(n),this._w=e.getW(n),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class J{constructor(e=0,n=0,r=0){J.prototype.isVector3=!0,this.x=e,this.y=n,this.z=r}set(e,n,r){return r===void 0&&(r=this.z),this.x=e,this.y=n,this.z=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,n){switch(e){case 0:this.x=n;break;case 1:this.y=n;break;case 2:this.z=n;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,n){return this.x=e.x+n.x,this.y=e.y+n.y,this.z=e.z+n.z,this}addScaledVector(e,n){return this.x+=e.x*n,this.y+=e.y*n,this.z+=e.z*n,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,n){return this.x=e.x-n.x,this.y=e.y-n.y,this.z=e.z-n.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,n){return this.x=e.x*n.x,this.y=e.y*n.y,this.z=e.z*n.z,this}applyEuler(e){return this.applyQuaternion(rm.setFromEuler(e))}applyAxisAngle(e,n){return this.applyQuaternion(rm.setFromAxisAngle(e,n))}applyMatrix3(e){const n=this.x,r=this.y,o=this.z,c=e.elements;return this.x=c[0]*n+c[3]*r+c[6]*o,this.y=c[1]*n+c[4]*r+c[7]*o,this.z=c[2]*n+c[5]*r+c[8]*o,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const n=this.x,r=this.y,o=this.z,c=e.elements,d=1/(c[3]*n+c[7]*r+c[11]*o+c[15]);return this.x=(c[0]*n+c[4]*r+c[8]*o+c[12])*d,this.y=(c[1]*n+c[5]*r+c[9]*o+c[13])*d,this.z=(c[2]*n+c[6]*r+c[10]*o+c[14])*d,this}applyQuaternion(e){const n=this.x,r=this.y,o=this.z,c=e.x,d=e.y,f=e.z,p=e.w,x=2*(d*o-f*r),_=2*(f*n-c*o),S=2*(c*r-d*n);return this.x=n+p*x+d*S-f*_,this.y=r+p*_+f*x-c*S,this.z=o+p*S+c*_-d*x,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const n=this.x,r=this.y,o=this.z,c=e.elements;return this.x=c[0]*n+c[4]*r+c[8]*o,this.y=c[1]*n+c[5]*r+c[9]*o,this.z=c[2]*n+c[6]*r+c[10]*o,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,n){return this.x=Math.max(e.x,Math.min(n.x,this.x)),this.y=Math.max(e.y,Math.min(n.y,this.y)),this.z=Math.max(e.z,Math.min(n.z,this.z)),this}clampScalar(e,n){return this.x=Math.max(e,Math.min(n,this.x)),this.y=Math.max(e,Math.min(n,this.y)),this.z=Math.max(e,Math.min(n,this.z)),this}clampLength(e,n){const r=this.length();return this.divideScalar(r||1).multiplyScalar(Math.max(e,Math.min(n,r)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,n){return this.x+=(e.x-this.x)*n,this.y+=(e.y-this.y)*n,this.z+=(e.z-this.z)*n,this}lerpVectors(e,n,r){return this.x=e.x+(n.x-e.x)*r,this.y=e.y+(n.y-e.y)*r,this.z=e.z+(n.z-e.z)*r,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,n){const r=e.x,o=e.y,c=e.z,d=n.x,f=n.y,p=n.z;return this.x=o*p-c*f,this.y=c*d-r*p,this.z=r*f-o*d,this}projectOnVector(e){const n=e.lengthSq();if(n===0)return this.set(0,0,0);const r=e.dot(this)/n;return this.copy(e).multiplyScalar(r)}projectOnPlane(e){return zu.copy(this).projectOnVector(e),this.sub(zu)}reflect(e){return this.sub(zu.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const n=Math.sqrt(this.lengthSq()*e.lengthSq());if(n===0)return Math.PI/2;const r=this.dot(e)/n;return Math.acos(In(r,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const n=this.x-e.x,r=this.y-e.y,o=this.z-e.z;return n*n+r*r+o*o}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,n,r){const o=Math.sin(n)*e;return this.x=o*Math.sin(r),this.y=Math.cos(n)*e,this.z=o*Math.cos(r),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,n,r){return this.x=e*Math.sin(n),this.y=r,this.z=e*Math.cos(n),this}setFromMatrixPosition(e){const n=e.elements;return this.x=n[12],this.y=n[13],this.z=n[14],this}setFromMatrixScale(e){const n=this.setFromMatrixColumn(e,0).length(),r=this.setFromMatrixColumn(e,1).length(),o=this.setFromMatrixColumn(e,2).length();return this.x=n,this.y=r,this.z=o,this}setFromMatrixColumn(e,n){return this.fromArray(e.elements,n*4)}setFromMatrix3Column(e,n){return this.fromArray(e.elements,n*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,n=0){return this.x=e[n],this.y=e[n+1],this.z=e[n+2],this}toArray(e=[],n=0){return e[n]=this.x,e[n+1]=this.y,e[n+2]=this.z,e}fromBufferAttribute(e,n){return this.x=e.getX(n),this.y=e.getY(n),this.z=e.getZ(n),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,n=Math.random()*2-1,r=Math.sqrt(1-n*n);return this.x=r*Math.cos(e),this.y=n,this.z=r*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const zu=new J,rm=new Ja;class eo{constructor(e=new J(1/0,1/0,1/0),n=new J(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=n}set(e,n){return this.min.copy(e),this.max.copy(n),this}setFromArray(e){this.makeEmpty();for(let n=0,r=e.length;n<r;n+=3)this.expandByPoint(ci.fromArray(e,n));return this}setFromBufferAttribute(e){this.makeEmpty();for(let n=0,r=e.count;n<r;n++)this.expandByPoint(ci.fromBufferAttribute(e,n));return this}setFromPoints(e){this.makeEmpty();for(let n=0,r=e.length;n<r;n++)this.expandByPoint(e[n]);return this}setFromCenterAndSize(e,n){const r=ci.copy(n).multiplyScalar(.5);return this.min.copy(e).sub(r),this.max.copy(e).add(r),this}setFromObject(e,n=!1){return this.makeEmpty(),this.expandByObject(e,n)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,n=!1){e.updateWorldMatrix(!1,!1);const r=e.geometry;if(r!==void 0){const c=r.getAttribute("position");if(n===!0&&c!==void 0&&e.isInstancedMesh!==!0)for(let d=0,f=c.count;d<f;d++)e.isMesh===!0?e.getVertexPosition(d,ci):ci.fromBufferAttribute(c,d),ci.applyMatrix4(e.matrixWorld),this.expandByPoint(ci);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),dl.copy(e.boundingBox)):(r.boundingBox===null&&r.computeBoundingBox(),dl.copy(r.boundingBox)),dl.applyMatrix4(e.matrixWorld),this.union(dl)}const o=e.children;for(let c=0,d=o.length;c<d;c++)this.expandByObject(o[c],n);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,n){return n.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,ci),ci.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let n,r;return e.normal.x>0?(n=e.normal.x*this.min.x,r=e.normal.x*this.max.x):(n=e.normal.x*this.max.x,r=e.normal.x*this.min.x),e.normal.y>0?(n+=e.normal.y*this.min.y,r+=e.normal.y*this.max.y):(n+=e.normal.y*this.max.y,r+=e.normal.y*this.min.y),e.normal.z>0?(n+=e.normal.z*this.min.z,r+=e.normal.z*this.max.z):(n+=e.normal.z*this.max.z,r+=e.normal.z*this.min.z),n<=-e.constant&&r>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Fa),fl.subVectors(this.max,Fa),Cs.subVectors(e.a,Fa),Rs.subVectors(e.b,Fa),Ns.subVectors(e.c,Fa),gr.subVectors(Rs,Cs),xr.subVectors(Ns,Rs),jr.subVectors(Cs,Ns);let n=[0,-gr.z,gr.y,0,-xr.z,xr.y,0,-jr.z,jr.y,gr.z,0,-gr.x,xr.z,0,-xr.x,jr.z,0,-jr.x,-gr.y,gr.x,0,-xr.y,xr.x,0,-jr.y,jr.x,0];return!Uu(n,Cs,Rs,Ns,fl)||(n=[1,0,0,0,1,0,0,0,1],!Uu(n,Cs,Rs,Ns,fl))?!1:(hl.crossVectors(gr,xr),n=[hl.x,hl.y,hl.z],Uu(n,Cs,Rs,Ns,fl))}clampPoint(e,n){return n.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,ci).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(ci).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(ki[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),ki[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),ki[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),ki[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),ki[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),ki[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),ki[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),ki[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(ki),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}}const ki=[new J,new J,new J,new J,new J,new J,new J,new J],ci=new J,dl=new eo,Cs=new J,Rs=new J,Ns=new J,gr=new J,xr=new J,jr=new J,Fa=new J,fl=new J,hl=new J,Hr=new J;function Uu(s,e,n,r,o){for(let c=0,d=s.length-3;c<=d;c+=3){Hr.fromArray(s,c);const f=o.x*Math.abs(Hr.x)+o.y*Math.abs(Hr.y)+o.z*Math.abs(Hr.z),p=e.dot(Hr),x=n.dot(Hr),_=r.dot(Hr);if(Math.max(-Math.max(p,x,_),Math.min(p,x,_))>f)return!1}return!0}const Jv=new eo,Oa=new J,ku=new J;class lf{constructor(e=new J,n=-1){this.isSphere=!0,this.center=e,this.radius=n}set(e,n){return this.center.copy(e),this.radius=n,this}setFromPoints(e,n){const r=this.center;n!==void 0?r.copy(n):Jv.setFromPoints(e).getCenter(r);let o=0;for(let c=0,d=e.length;c<d;c++)o=Math.max(o,r.distanceToSquared(e[c]));return this.radius=Math.sqrt(o),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){const n=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=n*n}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,n){const r=this.center.distanceToSquared(e);return n.copy(e),r>this.radius*this.radius&&(n.sub(this.center).normalize(),n.multiplyScalar(this.radius).add(this.center)),n}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Oa.subVectors(e,this.center);const n=Oa.lengthSq();if(n>this.radius*this.radius){const r=Math.sqrt(n),o=(r-this.radius)*.5;this.center.addScaledVector(Oa,o/r),this.radius+=o}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(ku.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Oa.copy(e.center).add(ku)),this.expandByPoint(Oa.copy(e.center).sub(ku))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}}const Fi=new J,Fu=new J,pl=new J,vr=new J,Ou=new J,ml=new J,Bu=new J;class e_{constructor(e=new J,n=new J(0,0,-1)){this.origin=e,this.direction=n}set(e,n){return this.origin.copy(e),this.direction.copy(n),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,n){return n.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Fi)),this}closestPointToPoint(e,n){n.subVectors(e,this.origin);const r=n.dot(this.direction);return r<0?n.copy(this.origin):n.copy(this.origin).addScaledVector(this.direction,r)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const n=Fi.subVectors(e,this.origin).dot(this.direction);return n<0?this.origin.distanceToSquared(e):(Fi.copy(this.origin).addScaledVector(this.direction,n),Fi.distanceToSquared(e))}distanceSqToSegment(e,n,r,o){Fu.copy(e).add(n).multiplyScalar(.5),pl.copy(n).sub(e).normalize(),vr.copy(this.origin).sub(Fu);const c=e.distanceTo(n)*.5,d=-this.direction.dot(pl),f=vr.dot(this.direction),p=-vr.dot(pl),x=vr.lengthSq(),_=Math.abs(1-d*d);let S,y,M,E;if(_>0)if(S=d*p-f,y=d*f-p,E=c*_,S>=0)if(y>=-E)if(y<=E){const w=1/_;S*=w,y*=w,M=S*(S+d*y+2*f)+y*(d*S+y+2*p)+x}else y=c,S=Math.max(0,-(d*y+f)),M=-S*S+y*(y+2*p)+x;else y=-c,S=Math.max(0,-(d*y+f)),M=-S*S+y*(y+2*p)+x;else y<=-E?(S=Math.max(0,-(-d*c+f)),y=S>0?-c:Math.min(Math.max(-c,-p),c),M=-S*S+y*(y+2*p)+x):y<=E?(S=0,y=Math.min(Math.max(-c,-p),c),M=y*(y+2*p)+x):(S=Math.max(0,-(d*c+f)),y=S>0?c:Math.min(Math.max(-c,-p),c),M=-S*S+y*(y+2*p)+x);else y=d>0?-c:c,S=Math.max(0,-(d*y+f)),M=-S*S+y*(y+2*p)+x;return r&&r.copy(this.origin).addScaledVector(this.direction,S),o&&o.copy(Fu).addScaledVector(pl,y),M}intersectSphere(e,n){Fi.subVectors(e.center,this.origin);const r=Fi.dot(this.direction),o=Fi.dot(Fi)-r*r,c=e.radius*e.radius;if(o>c)return null;const d=Math.sqrt(c-o),f=r-d,p=r+d;return p<0?null:f<0?this.at(p,n):this.at(f,n)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const n=e.normal.dot(this.direction);if(n===0)return e.distanceToPoint(this.origin)===0?0:null;const r=-(this.origin.dot(e.normal)+e.constant)/n;return r>=0?r:null}intersectPlane(e,n){const r=this.distanceToPlane(e);return r===null?null:this.at(r,n)}intersectsPlane(e){const n=e.distanceToPoint(this.origin);return n===0||e.normal.dot(this.direction)*n<0}intersectBox(e,n){let r,o,c,d,f,p;const x=1/this.direction.x,_=1/this.direction.y,S=1/this.direction.z,y=this.origin;return x>=0?(r=(e.min.x-y.x)*x,o=(e.max.x-y.x)*x):(r=(e.max.x-y.x)*x,o=(e.min.x-y.x)*x),_>=0?(c=(e.min.y-y.y)*_,d=(e.max.y-y.y)*_):(c=(e.max.y-y.y)*_,d=(e.min.y-y.y)*_),r>d||c>o||((c>r||isNaN(r))&&(r=c),(d<o||isNaN(o))&&(o=d),S>=0?(f=(e.min.z-y.z)*S,p=(e.max.z-y.z)*S):(f=(e.max.z-y.z)*S,p=(e.min.z-y.z)*S),r>p||f>o)||((f>r||r!==r)&&(r=f),(p<o||o!==o)&&(o=p),o<0)?null:this.at(r>=0?r:o,n)}intersectsBox(e){return this.intersectBox(e,Fi)!==null}intersectTriangle(e,n,r,o,c){Ou.subVectors(n,e),ml.subVectors(r,e),Bu.crossVectors(Ou,ml);let d=this.direction.dot(Bu),f;if(d>0){if(o)return null;f=1}else if(d<0)f=-1,d=-d;else return null;vr.subVectors(this.origin,e);const p=f*this.direction.dot(ml.crossVectors(vr,ml));if(p<0)return null;const x=f*this.direction.dot(Ou.cross(vr));if(x<0||p+x>d)return null;const _=-f*vr.dot(Bu);return _<0?null:this.at(_/d,c)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class Gt{constructor(e,n,r,o,c,d,f,p,x,_,S,y,M,E,w,v){Gt.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,n,r,o,c,d,f,p,x,_,S,y,M,E,w,v)}set(e,n,r,o,c,d,f,p,x,_,S,y,M,E,w,v){const g=this.elements;return g[0]=e,g[4]=n,g[8]=r,g[12]=o,g[1]=c,g[5]=d,g[9]=f,g[13]=p,g[2]=x,g[6]=_,g[10]=S,g[14]=y,g[3]=M,g[7]=E,g[11]=w,g[15]=v,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Gt().fromArray(this.elements)}copy(e){const n=this.elements,r=e.elements;return n[0]=r[0],n[1]=r[1],n[2]=r[2],n[3]=r[3],n[4]=r[4],n[5]=r[5],n[6]=r[6],n[7]=r[7],n[8]=r[8],n[9]=r[9],n[10]=r[10],n[11]=r[11],n[12]=r[12],n[13]=r[13],n[14]=r[14],n[15]=r[15],this}copyPosition(e){const n=this.elements,r=e.elements;return n[12]=r[12],n[13]=r[13],n[14]=r[14],this}setFromMatrix3(e){const n=e.elements;return this.set(n[0],n[3],n[6],0,n[1],n[4],n[7],0,n[2],n[5],n[8],0,0,0,0,1),this}extractBasis(e,n,r){return e.setFromMatrixColumn(this,0),n.setFromMatrixColumn(this,1),r.setFromMatrixColumn(this,2),this}makeBasis(e,n,r){return this.set(e.x,n.x,r.x,0,e.y,n.y,r.y,0,e.z,n.z,r.z,0,0,0,0,1),this}extractRotation(e){const n=this.elements,r=e.elements,o=1/Ps.setFromMatrixColumn(e,0).length(),c=1/Ps.setFromMatrixColumn(e,1).length(),d=1/Ps.setFromMatrixColumn(e,2).length();return n[0]=r[0]*o,n[1]=r[1]*o,n[2]=r[2]*o,n[3]=0,n[4]=r[4]*c,n[5]=r[5]*c,n[6]=r[6]*c,n[7]=0,n[8]=r[8]*d,n[9]=r[9]*d,n[10]=r[10]*d,n[11]=0,n[12]=0,n[13]=0,n[14]=0,n[15]=1,this}makeRotationFromEuler(e){const n=this.elements,r=e.x,o=e.y,c=e.z,d=Math.cos(r),f=Math.sin(r),p=Math.cos(o),x=Math.sin(o),_=Math.cos(c),S=Math.sin(c);if(e.order==="XYZ"){const y=d*_,M=d*S,E=f*_,w=f*S;n[0]=p*_,n[4]=-p*S,n[8]=x,n[1]=M+E*x,n[5]=y-w*x,n[9]=-f*p,n[2]=w-y*x,n[6]=E+M*x,n[10]=d*p}else if(e.order==="YXZ"){const y=p*_,M=p*S,E=x*_,w=x*S;n[0]=y+w*f,n[4]=E*f-M,n[8]=d*x,n[1]=d*S,n[5]=d*_,n[9]=-f,n[2]=M*f-E,n[6]=w+y*f,n[10]=d*p}else if(e.order==="ZXY"){const y=p*_,M=p*S,E=x*_,w=x*S;n[0]=y-w*f,n[4]=-d*S,n[8]=E+M*f,n[1]=M+E*f,n[5]=d*_,n[9]=w-y*f,n[2]=-d*x,n[6]=f,n[10]=d*p}else if(e.order==="ZYX"){const y=d*_,M=d*S,E=f*_,w=f*S;n[0]=p*_,n[4]=E*x-M,n[8]=y*x+w,n[1]=p*S,n[5]=w*x+y,n[9]=M*x-E,n[2]=-x,n[6]=f*p,n[10]=d*p}else if(e.order==="YZX"){const y=d*p,M=d*x,E=f*p,w=f*x;n[0]=p*_,n[4]=w-y*S,n[8]=E*S+M,n[1]=S,n[5]=d*_,n[9]=-f*_,n[2]=-x*_,n[6]=M*S+E,n[10]=y-w*S}else if(e.order==="XZY"){const y=d*p,M=d*x,E=f*p,w=f*x;n[0]=p*_,n[4]=-S,n[8]=x*_,n[1]=y*S+w,n[5]=d*_,n[9]=M*S-E,n[2]=E*S-M,n[6]=f*_,n[10]=w*S+y}return n[3]=0,n[7]=0,n[11]=0,n[12]=0,n[13]=0,n[14]=0,n[15]=1,this}makeRotationFromQuaternion(e){return this.compose(t_,e,n_)}lookAt(e,n,r){const o=this.elements;return jn.subVectors(e,n),jn.lengthSq()===0&&(jn.z=1),jn.normalize(),_r.crossVectors(r,jn),_r.lengthSq()===0&&(Math.abs(r.z)===1?jn.x+=1e-4:jn.z+=1e-4,jn.normalize(),_r.crossVectors(r,jn)),_r.normalize(),gl.crossVectors(jn,_r),o[0]=_r.x,o[4]=gl.x,o[8]=jn.x,o[1]=_r.y,o[5]=gl.y,o[9]=jn.y,o[2]=_r.z,o[6]=gl.z,o[10]=jn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,n){const r=e.elements,o=n.elements,c=this.elements,d=r[0],f=r[4],p=r[8],x=r[12],_=r[1],S=r[5],y=r[9],M=r[13],E=r[2],w=r[6],v=r[10],g=r[14],C=r[3],L=r[7],N=r[11],V=r[15],D=o[0],U=o[4],B=o[8],P=o[12],T=o[1],j=o[5],re=o[9],Q=o[13],ce=o[2],Y=o[6],K=o[10],G=o[14],F=o[3],ee=o[7],ne=o[11],O=o[15];return c[0]=d*D+f*T+p*ce+x*F,c[4]=d*U+f*j+p*Y+x*ee,c[8]=d*B+f*re+p*K+x*ne,c[12]=d*P+f*Q+p*G+x*O,c[1]=_*D+S*T+y*ce+M*F,c[5]=_*U+S*j+y*Y+M*ee,c[9]=_*B+S*re+y*K+M*ne,c[13]=_*P+S*Q+y*G+M*O,c[2]=E*D+w*T+v*ce+g*F,c[6]=E*U+w*j+v*Y+g*ee,c[10]=E*B+w*re+v*K+g*ne,c[14]=E*P+w*Q+v*G+g*O,c[3]=C*D+L*T+N*ce+V*F,c[7]=C*U+L*j+N*Y+V*ee,c[11]=C*B+L*re+N*K+V*ne,c[15]=C*P+L*Q+N*G+V*O,this}multiplyScalar(e){const n=this.elements;return n[0]*=e,n[4]*=e,n[8]*=e,n[12]*=e,n[1]*=e,n[5]*=e,n[9]*=e,n[13]*=e,n[2]*=e,n[6]*=e,n[10]*=e,n[14]*=e,n[3]*=e,n[7]*=e,n[11]*=e,n[15]*=e,this}determinant(){const e=this.elements,n=e[0],r=e[4],o=e[8],c=e[12],d=e[1],f=e[5],p=e[9],x=e[13],_=e[2],S=e[6],y=e[10],M=e[14],E=e[3],w=e[7],v=e[11],g=e[15];return E*(+c*p*S-o*x*S-c*f*y+r*x*y+o*f*M-r*p*M)+w*(+n*p*M-n*x*y+c*d*y-o*d*M+o*x*_-c*p*_)+v*(+n*x*S-n*f*M-c*d*S+r*d*M+c*f*_-r*x*_)+g*(-o*f*_-n*p*S+n*f*y+o*d*S-r*d*y+r*p*_)}transpose(){const e=this.elements;let n;return n=e[1],e[1]=e[4],e[4]=n,n=e[2],e[2]=e[8],e[8]=n,n=e[6],e[6]=e[9],e[9]=n,n=e[3],e[3]=e[12],e[12]=n,n=e[7],e[7]=e[13],e[13]=n,n=e[11],e[11]=e[14],e[14]=n,this}setPosition(e,n,r){const o=this.elements;return e.isVector3?(o[12]=e.x,o[13]=e.y,o[14]=e.z):(o[12]=e,o[13]=n,o[14]=r),this}invert(){const e=this.elements,n=e[0],r=e[1],o=e[2],c=e[3],d=e[4],f=e[5],p=e[6],x=e[7],_=e[8],S=e[9],y=e[10],M=e[11],E=e[12],w=e[13],v=e[14],g=e[15],C=S*v*x-w*y*x+w*p*M-f*v*M-S*p*g+f*y*g,L=E*y*x-_*v*x-E*p*M+d*v*M+_*p*g-d*y*g,N=_*w*x-E*S*x+E*f*M-d*w*M-_*f*g+d*S*g,V=E*S*p-_*w*p-E*f*y+d*w*y+_*f*v-d*S*v,D=n*C+r*L+o*N+c*V;if(D===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const U=1/D;return e[0]=C*U,e[1]=(w*y*c-S*v*c-w*o*M+r*v*M+S*o*g-r*y*g)*U,e[2]=(f*v*c-w*p*c+w*o*x-r*v*x-f*o*g+r*p*g)*U,e[3]=(S*p*c-f*y*c-S*o*x+r*y*x+f*o*M-r*p*M)*U,e[4]=L*U,e[5]=(_*v*c-E*y*c+E*o*M-n*v*M-_*o*g+n*y*g)*U,e[6]=(E*p*c-d*v*c-E*o*x+n*v*x+d*o*g-n*p*g)*U,e[7]=(d*y*c-_*p*c+_*o*x-n*y*x-d*o*M+n*p*M)*U,e[8]=N*U,e[9]=(E*S*c-_*w*c-E*r*M+n*w*M+_*r*g-n*S*g)*U,e[10]=(d*w*c-E*f*c+E*r*x-n*w*x-d*r*g+n*f*g)*U,e[11]=(_*f*c-d*S*c-_*r*x+n*S*x+d*r*M-n*f*M)*U,e[12]=V*U,e[13]=(_*w*o-E*S*o+E*r*y-n*w*y-_*r*v+n*S*v)*U,e[14]=(E*f*o-d*w*o-E*r*p+n*w*p+d*r*v-n*f*v)*U,e[15]=(d*S*o-_*f*o+_*r*p-n*S*p-d*r*y+n*f*y)*U,this}scale(e){const n=this.elements,r=e.x,o=e.y,c=e.z;return n[0]*=r,n[4]*=o,n[8]*=c,n[1]*=r,n[5]*=o,n[9]*=c,n[2]*=r,n[6]*=o,n[10]*=c,n[3]*=r,n[7]*=o,n[11]*=c,this}getMaxScaleOnAxis(){const e=this.elements,n=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],r=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],o=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(n,r,o))}makeTranslation(e,n,r){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,n,0,0,1,r,0,0,0,1),this}makeRotationX(e){const n=Math.cos(e),r=Math.sin(e);return this.set(1,0,0,0,0,n,-r,0,0,r,n,0,0,0,0,1),this}makeRotationY(e){const n=Math.cos(e),r=Math.sin(e);return this.set(n,0,r,0,0,1,0,0,-r,0,n,0,0,0,0,1),this}makeRotationZ(e){const n=Math.cos(e),r=Math.sin(e);return this.set(n,-r,0,0,r,n,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,n){const r=Math.cos(n),o=Math.sin(n),c=1-r,d=e.x,f=e.y,p=e.z,x=c*d,_=c*f;return this.set(x*d+r,x*f-o*p,x*p+o*f,0,x*f+o*p,_*f+r,_*p-o*d,0,x*p-o*f,_*p+o*d,c*p*p+r,0,0,0,0,1),this}makeScale(e,n,r){return this.set(e,0,0,0,0,n,0,0,0,0,r,0,0,0,0,1),this}makeShear(e,n,r,o,c,d){return this.set(1,r,c,0,e,1,d,0,n,o,1,0,0,0,0,1),this}compose(e,n,r){const o=this.elements,c=n._x,d=n._y,f=n._z,p=n._w,x=c+c,_=d+d,S=f+f,y=c*x,M=c*_,E=c*S,w=d*_,v=d*S,g=f*S,C=p*x,L=p*_,N=p*S,V=r.x,D=r.y,U=r.z;return o[0]=(1-(w+g))*V,o[1]=(M+N)*V,o[2]=(E-L)*V,o[3]=0,o[4]=(M-N)*D,o[5]=(1-(y+g))*D,o[6]=(v+C)*D,o[7]=0,o[8]=(E+L)*U,o[9]=(v-C)*U,o[10]=(1-(y+w))*U,o[11]=0,o[12]=e.x,o[13]=e.y,o[14]=e.z,o[15]=1,this}decompose(e,n,r){const o=this.elements;let c=Ps.set(o[0],o[1],o[2]).length();const d=Ps.set(o[4],o[5],o[6]).length(),f=Ps.set(o[8],o[9],o[10]).length();this.determinant()<0&&(c=-c),e.x=o[12],e.y=o[13],e.z=o[14],ui.copy(this);const x=1/c,_=1/d,S=1/f;return ui.elements[0]*=x,ui.elements[1]*=x,ui.elements[2]*=x,ui.elements[4]*=_,ui.elements[5]*=_,ui.elements[6]*=_,ui.elements[8]*=S,ui.elements[9]*=S,ui.elements[10]*=S,n.setFromRotationMatrix(ui),r.x=c,r.y=d,r.z=f,this}makePerspective(e,n,r,o,c,d,f=Wi){const p=this.elements,x=2*c/(n-e),_=2*c/(r-o),S=(n+e)/(n-e),y=(r+o)/(r-o);let M,E;if(f===Wi)M=-(d+c)/(d-c),E=-2*d*c/(d-c);else if(f===Ol)M=-d/(d-c),E=-d*c/(d-c);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+f);return p[0]=x,p[4]=0,p[8]=S,p[12]=0,p[1]=0,p[5]=_,p[9]=y,p[13]=0,p[2]=0,p[6]=0,p[10]=M,p[14]=E,p[3]=0,p[7]=0,p[11]=-1,p[15]=0,this}makeOrthographic(e,n,r,o,c,d,f=Wi){const p=this.elements,x=1/(n-e),_=1/(r-o),S=1/(d-c),y=(n+e)*x,M=(r+o)*_;let E,w;if(f===Wi)E=(d+c)*S,w=-2*S;else if(f===Ol)E=c*S,w=-1*S;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+f);return p[0]=2*x,p[4]=0,p[8]=0,p[12]=-y,p[1]=0,p[5]=2*_,p[9]=0,p[13]=-M,p[2]=0,p[6]=0,p[10]=w,p[14]=-E,p[3]=0,p[7]=0,p[11]=0,p[15]=1,this}equals(e){const n=this.elements,r=e.elements;for(let o=0;o<16;o++)if(n[o]!==r[o])return!1;return!0}fromArray(e,n=0){for(let r=0;r<16;r++)this.elements[r]=e[r+n];return this}toArray(e=[],n=0){const r=this.elements;return e[n]=r[0],e[n+1]=r[1],e[n+2]=r[2],e[n+3]=r[3],e[n+4]=r[4],e[n+5]=r[5],e[n+6]=r[6],e[n+7]=r[7],e[n+8]=r[8],e[n+9]=r[9],e[n+10]=r[10],e[n+11]=r[11],e[n+12]=r[12],e[n+13]=r[13],e[n+14]=r[14],e[n+15]=r[15],e}}const Ps=new J,ui=new Gt,t_=new J(0,0,0),n_=new J(1,1,1),_r=new J,gl=new J,jn=new J,sm=new Gt,am=new Ja;class bi{constructor(e=0,n=0,r=0,o=bi.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=n,this._z=r,this._order=o}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,n,r,o=this._order){return this._x=e,this._y=n,this._z=r,this._order=o,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,n=this._order,r=!0){const o=e.elements,c=o[0],d=o[4],f=o[8],p=o[1],x=o[5],_=o[9],S=o[2],y=o[6],M=o[10];switch(n){case"XYZ":this._y=Math.asin(In(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(-_,M),this._z=Math.atan2(-d,c)):(this._x=Math.atan2(y,x),this._z=0);break;case"YXZ":this._x=Math.asin(-In(_,-1,1)),Math.abs(_)<.9999999?(this._y=Math.atan2(f,M),this._z=Math.atan2(p,x)):(this._y=Math.atan2(-S,c),this._z=0);break;case"ZXY":this._x=Math.asin(In(y,-1,1)),Math.abs(y)<.9999999?(this._y=Math.atan2(-S,M),this._z=Math.atan2(-d,x)):(this._y=0,this._z=Math.atan2(p,c));break;case"ZYX":this._y=Math.asin(-In(S,-1,1)),Math.abs(S)<.9999999?(this._x=Math.atan2(y,M),this._z=Math.atan2(p,c)):(this._x=0,this._z=Math.atan2(-d,x));break;case"YZX":this._z=Math.asin(In(p,-1,1)),Math.abs(p)<.9999999?(this._x=Math.atan2(-_,x),this._y=Math.atan2(-S,c)):(this._x=0,this._y=Math.atan2(f,M));break;case"XZY":this._z=Math.asin(-In(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(y,x),this._y=Math.atan2(f,c)):(this._x=Math.atan2(-_,M),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+n)}return this._order=n,r===!0&&this._onChangeCallback(),this}setFromQuaternion(e,n,r){return sm.makeRotationFromQuaternion(e),this.setFromRotationMatrix(sm,n,r)}setFromVector3(e,n=this._order){return this.set(e.x,e.y,e.z,n)}reorder(e){return am.setFromEuler(this),this.setFromQuaternion(am,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],n=0){return e[n]=this._x,e[n+1]=this._y,e[n+2]=this._z,e[n+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}bi.DEFAULT_ORDER="XYZ";class wg{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let i_=0;const om=new J,Ds=new Ja,Oi=new Gt,xl=new J,Ba=new J,r_=new J,s_=new Ja,lm=new J(1,0,0),cm=new J(0,1,0),um=new J(0,0,1),dm={type:"added"},a_={type:"removed"},Ls={type:"childadded",child:null},ju={type:"childremoved",child:null};class _n extends na{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:i_++}),this.uuid=Qa(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=_n.DEFAULT_UP.clone();const e=new J,n=new bi,r=new Ja,o=new J(1,1,1);function c(){r.setFromEuler(n,!1)}function d(){n.setFromQuaternion(r,void 0,!1)}n._onChange(c),r._onChange(d),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:n},quaternion:{configurable:!0,enumerable:!0,value:r},scale:{configurable:!0,enumerable:!0,value:o},modelViewMatrix:{value:new Gt},normalMatrix:{value:new ut}}),this.matrix=new Gt,this.matrixWorld=new Gt,this.matrixAutoUpdate=_n.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=_n.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new wg,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,n){this.quaternion.setFromAxisAngle(e,n)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,n){return Ds.setFromAxisAngle(e,n),this.quaternion.multiply(Ds),this}rotateOnWorldAxis(e,n){return Ds.setFromAxisAngle(e,n),this.quaternion.premultiply(Ds),this}rotateX(e){return this.rotateOnAxis(lm,e)}rotateY(e){return this.rotateOnAxis(cm,e)}rotateZ(e){return this.rotateOnAxis(um,e)}translateOnAxis(e,n){return om.copy(e).applyQuaternion(this.quaternion),this.position.add(om.multiplyScalar(n)),this}translateX(e){return this.translateOnAxis(lm,e)}translateY(e){return this.translateOnAxis(cm,e)}translateZ(e){return this.translateOnAxis(um,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Oi.copy(this.matrixWorld).invert())}lookAt(e,n,r){e.isVector3?xl.copy(e):xl.set(e,n,r);const o=this.parent;this.updateWorldMatrix(!0,!1),Ba.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Oi.lookAt(Ba,xl,this.up):Oi.lookAt(xl,Ba,this.up),this.quaternion.setFromRotationMatrix(Oi),o&&(Oi.extractRotation(o.matrixWorld),Ds.setFromRotationMatrix(Oi),this.quaternion.premultiply(Ds.invert()))}add(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.add(arguments[n]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(dm),Ls.child=e,this.dispatchEvent(Ls),Ls.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let r=0;r<arguments.length;r++)this.remove(arguments[r]);return this}const n=this.children.indexOf(e);return n!==-1&&(e.parent=null,this.children.splice(n,1),e.dispatchEvent(a_),ju.child=e,this.dispatchEvent(ju),ju.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Oi.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Oi.multiply(e.parent.matrixWorld)),e.applyMatrix4(Oi),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(dm),Ls.child=e,this.dispatchEvent(Ls),Ls.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,n){if(this[e]===n)return this;for(let r=0,o=this.children.length;r<o;r++){const d=this.children[r].getObjectByProperty(e,n);if(d!==void 0)return d}}getObjectsByProperty(e,n,r=[]){this[e]===n&&r.push(this);const o=this.children;for(let c=0,d=o.length;c<d;c++)o[c].getObjectsByProperty(e,n,r);return r}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ba,e,r_),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ba,s_,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const n=this.matrixWorld.elements;return e.set(n[8],n[9],n[10]).normalize()}raycast(){}traverse(e){e(this);const n=this.children;for(let r=0,o=n.length;r<o;r++)n[r].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const n=this.children;for(let r=0,o=n.length;r<o;r++)n[r].traverseVisible(e)}traverseAncestors(e){const n=this.parent;n!==null&&(e(n),n.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const n=this.children;for(let r=0,o=n.length;r<o;r++)n[r].updateMatrixWorld(e)}updateWorldMatrix(e,n){const r=this.parent;if(e===!0&&r!==null&&r.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),n===!0){const o=this.children;for(let c=0,d=o.length;c<d;c++)o[c].updateWorldMatrix(!1,!0)}}toJSON(e){const n=e===void 0||typeof e=="string",r={};n&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},r.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});const o={};o.uuid=this.uuid,o.type=this.type,this.name!==""&&(o.name=this.name),this.castShadow===!0&&(o.castShadow=!0),this.receiveShadow===!0&&(o.receiveShadow=!0),this.visible===!1&&(o.visible=!1),this.frustumCulled===!1&&(o.frustumCulled=!1),this.renderOrder!==0&&(o.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(o.userData=this.userData),o.layers=this.layers.mask,o.matrix=this.matrix.toArray(),o.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(o.matrixAutoUpdate=!1),this.isInstancedMesh&&(o.type="InstancedMesh",o.count=this.count,o.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(o.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(o.type="BatchedMesh",o.perObjectFrustumCulled=this.perObjectFrustumCulled,o.sortObjects=this.sortObjects,o.drawRanges=this._drawRanges,o.reservedRanges=this._reservedRanges,o.visibility=this._visibility,o.active=this._active,o.bounds=this._bounds.map(f=>({boxInitialized:f.boxInitialized,boxMin:f.box.min.toArray(),boxMax:f.box.max.toArray(),sphereInitialized:f.sphereInitialized,sphereRadius:f.sphere.radius,sphereCenter:f.sphere.center.toArray()})),o.maxInstanceCount=this._maxInstanceCount,o.maxVertexCount=this._maxVertexCount,o.maxIndexCount=this._maxIndexCount,o.geometryInitialized=this._geometryInitialized,o.geometryCount=this._geometryCount,o.matricesTexture=this._matricesTexture.toJSON(e),this._colorsTexture!==null&&(o.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(o.boundingSphere={center:o.boundingSphere.center.toArray(),radius:o.boundingSphere.radius}),this.boundingBox!==null&&(o.boundingBox={min:o.boundingBox.min.toArray(),max:o.boundingBox.max.toArray()}));function c(f,p){return f[p.uuid]===void 0&&(f[p.uuid]=p.toJSON(e)),p.uuid}if(this.isScene)this.background&&(this.background.isColor?o.background=this.background.toJSON():this.background.isTexture&&(o.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(o.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){o.geometry=c(e.geometries,this.geometry);const f=this.geometry.parameters;if(f!==void 0&&f.shapes!==void 0){const p=f.shapes;if(Array.isArray(p))for(let x=0,_=p.length;x<_;x++){const S=p[x];c(e.shapes,S)}else c(e.shapes,p)}}if(this.isSkinnedMesh&&(o.bindMode=this.bindMode,o.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(c(e.skeletons,this.skeleton),o.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const f=[];for(let p=0,x=this.material.length;p<x;p++)f.push(c(e.materials,this.material[p]));o.material=f}else o.material=c(e.materials,this.material);if(this.children.length>0){o.children=[];for(let f=0;f<this.children.length;f++)o.children.push(this.children[f].toJSON(e).object)}if(this.animations.length>0){o.animations=[];for(let f=0;f<this.animations.length;f++){const p=this.animations[f];o.animations.push(c(e.animations,p))}}if(n){const f=d(e.geometries),p=d(e.materials),x=d(e.textures),_=d(e.images),S=d(e.shapes),y=d(e.skeletons),M=d(e.animations),E=d(e.nodes);f.length>0&&(r.geometries=f),p.length>0&&(r.materials=p),x.length>0&&(r.textures=x),_.length>0&&(r.images=_),S.length>0&&(r.shapes=S),y.length>0&&(r.skeletons=y),M.length>0&&(r.animations=M),E.length>0&&(r.nodes=E)}return r.object=o,r;function d(f){const p=[];for(const x in f){const _=f[x];delete _.metadata,p.push(_)}return p}}clone(e){return new this.constructor().copy(this,e)}copy(e,n=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),n===!0)for(let r=0;r<e.children.length;r++){const o=e.children[r];this.add(o.clone())}return this}}_n.DEFAULT_UP=new J(0,1,0);_n.DEFAULT_MATRIX_AUTO_UPDATE=!0;_n.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const di=new J,Bi=new J,Hu=new J,ji=new J,Is=new J,zs=new J,fm=new J,Vu=new J,Gu=new J,Wu=new J,Xu=new zt,qu=new zt,$u=new zt;class fi{constructor(e=new J,n=new J,r=new J){this.a=e,this.b=n,this.c=r}static getNormal(e,n,r,o){o.subVectors(r,n),di.subVectors(e,n),o.cross(di);const c=o.lengthSq();return c>0?o.multiplyScalar(1/Math.sqrt(c)):o.set(0,0,0)}static getBarycoord(e,n,r,o,c){di.subVectors(o,n),Bi.subVectors(r,n),Hu.subVectors(e,n);const d=di.dot(di),f=di.dot(Bi),p=di.dot(Hu),x=Bi.dot(Bi),_=Bi.dot(Hu),S=d*x-f*f;if(S===0)return c.set(0,0,0),null;const y=1/S,M=(x*p-f*_)*y,E=(d*_-f*p)*y;return c.set(1-M-E,E,M)}static containsPoint(e,n,r,o){return this.getBarycoord(e,n,r,o,ji)===null?!1:ji.x>=0&&ji.y>=0&&ji.x+ji.y<=1}static getInterpolation(e,n,r,o,c,d,f,p){return this.getBarycoord(e,n,r,o,ji)===null?(p.x=0,p.y=0,"z"in p&&(p.z=0),"w"in p&&(p.w=0),null):(p.setScalar(0),p.addScaledVector(c,ji.x),p.addScaledVector(d,ji.y),p.addScaledVector(f,ji.z),p)}static getInterpolatedAttribute(e,n,r,o,c,d){return Xu.setScalar(0),qu.setScalar(0),$u.setScalar(0),Xu.fromBufferAttribute(e,n),qu.fromBufferAttribute(e,r),$u.fromBufferAttribute(e,o),d.setScalar(0),d.addScaledVector(Xu,c.x),d.addScaledVector(qu,c.y),d.addScaledVector($u,c.z),d}static isFrontFacing(e,n,r,o){return di.subVectors(r,n),Bi.subVectors(e,n),di.cross(Bi).dot(o)<0}set(e,n,r){return this.a.copy(e),this.b.copy(n),this.c.copy(r),this}setFromPointsAndIndices(e,n,r,o){return this.a.copy(e[n]),this.b.copy(e[r]),this.c.copy(e[o]),this}setFromAttributeAndIndices(e,n,r,o){return this.a.fromBufferAttribute(e,n),this.b.fromBufferAttribute(e,r),this.c.fromBufferAttribute(e,o),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return di.subVectors(this.c,this.b),Bi.subVectors(this.a,this.b),di.cross(Bi).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return fi.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,n){return fi.getBarycoord(e,this.a,this.b,this.c,n)}getInterpolation(e,n,r,o,c){return fi.getInterpolation(e,this.a,this.b,this.c,n,r,o,c)}containsPoint(e){return fi.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return fi.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,n){const r=this.a,o=this.b,c=this.c;let d,f;Is.subVectors(o,r),zs.subVectors(c,r),Vu.subVectors(e,r);const p=Is.dot(Vu),x=zs.dot(Vu);if(p<=0&&x<=0)return n.copy(r);Gu.subVectors(e,o);const _=Is.dot(Gu),S=zs.dot(Gu);if(_>=0&&S<=_)return n.copy(o);const y=p*S-_*x;if(y<=0&&p>=0&&_<=0)return d=p/(p-_),n.copy(r).addScaledVector(Is,d);Wu.subVectors(e,c);const M=Is.dot(Wu),E=zs.dot(Wu);if(E>=0&&M<=E)return n.copy(c);const w=M*x-p*E;if(w<=0&&x>=0&&E<=0)return f=x/(x-E),n.copy(r).addScaledVector(zs,f);const v=_*E-M*S;if(v<=0&&S-_>=0&&M-E>=0)return fm.subVectors(c,o),f=(S-_)/(S-_+(M-E)),n.copy(o).addScaledVector(fm,f);const g=1/(v+w+y);return d=w*g,f=y*g,n.copy(r).addScaledVector(Is,d).addScaledVector(zs,f)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}const bg={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},yr={h:0,s:0,l:0},vl={h:0,s:0,l:0};function Yu(s,e,n){return n<0&&(n+=1),n>1&&(n-=1),n<1/6?s+(e-s)*6*n:n<1/2?e:n<2/3?s+(e-s)*6*(2/3-n):s}class Ct{constructor(e,n,r){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,n,r)}set(e,n,r){if(n===void 0&&r===void 0){const o=e;o&&o.isColor?this.copy(o):typeof o=="number"?this.setHex(o):typeof o=="string"&&this.setStyle(o)}else this.setRGB(e,n,r);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,n=ei){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Mt.toWorkingColorSpace(this,n),this}setRGB(e,n,r,o=Mt.workingColorSpace){return this.r=e,this.g=n,this.b=r,Mt.toWorkingColorSpace(this,o),this}setHSL(e,n,r,o=Mt.workingColorSpace){if(e=Vv(e,1),n=In(n,0,1),r=In(r,0,1),n===0)this.r=this.g=this.b=r;else{const c=r<=.5?r*(1+n):r+n-r*n,d=2*r-c;this.r=Yu(d,c,e+1/3),this.g=Yu(d,c,e),this.b=Yu(d,c,e-1/3)}return Mt.toWorkingColorSpace(this,o),this}setStyle(e,n=ei){function r(c){c!==void 0&&parseFloat(c)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let o;if(o=/^(\w+)\(([^\)]*)\)/.exec(e)){let c;const d=o[1],f=o[2];switch(d){case"rgb":case"rgba":if(c=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(f))return r(c[4]),this.setRGB(Math.min(255,parseInt(c[1],10))/255,Math.min(255,parseInt(c[2],10))/255,Math.min(255,parseInt(c[3],10))/255,n);if(c=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(f))return r(c[4]),this.setRGB(Math.min(100,parseInt(c[1],10))/100,Math.min(100,parseInt(c[2],10))/100,Math.min(100,parseInt(c[3],10))/100,n);break;case"hsl":case"hsla":if(c=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(f))return r(c[4]),this.setHSL(parseFloat(c[1])/360,parseFloat(c[2])/100,parseFloat(c[3])/100,n);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(o=/^\#([A-Fa-f\d]+)$/.exec(e)){const c=o[1],d=c.length;if(d===3)return this.setRGB(parseInt(c.charAt(0),16)/15,parseInt(c.charAt(1),16)/15,parseInt(c.charAt(2),16)/15,n);if(d===6)return this.setHex(parseInt(c,16),n);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,n);return this}setColorName(e,n=ei){const r=bg[e.toLowerCase()];return r!==void 0?this.setHex(r,n):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Xi(e.r),this.g=Xi(e.g),this.b=Xi(e.b),this}copyLinearToSRGB(e){return this.r=Gs(e.r),this.g=Gs(e.g),this.b=Gs(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=ei){return Mt.fromWorkingColorSpace(xn.copy(this),e),Math.round(In(xn.r*255,0,255))*65536+Math.round(In(xn.g*255,0,255))*256+Math.round(In(xn.b*255,0,255))}getHexString(e=ei){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,n=Mt.workingColorSpace){Mt.fromWorkingColorSpace(xn.copy(this),n);const r=xn.r,o=xn.g,c=xn.b,d=Math.max(r,o,c),f=Math.min(r,o,c);let p,x;const _=(f+d)/2;if(f===d)p=0,x=0;else{const S=d-f;switch(x=_<=.5?S/(d+f):S/(2-d-f),d){case r:p=(o-c)/S+(o<c?6:0);break;case o:p=(c-r)/S+2;break;case c:p=(r-o)/S+4;break}p/=6}return e.h=p,e.s=x,e.l=_,e}getRGB(e,n=Mt.workingColorSpace){return Mt.fromWorkingColorSpace(xn.copy(this),n),e.r=xn.r,e.g=xn.g,e.b=xn.b,e}getStyle(e=ei){Mt.fromWorkingColorSpace(xn.copy(this),e);const n=xn.r,r=xn.g,o=xn.b;return e!==ei?`color(${e} ${n.toFixed(3)} ${r.toFixed(3)} ${o.toFixed(3)})`:`rgb(${Math.round(n*255)},${Math.round(r*255)},${Math.round(o*255)})`}offsetHSL(e,n,r){return this.getHSL(yr),this.setHSL(yr.h+e,yr.s+n,yr.l+r)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,n){return this.r=e.r+n.r,this.g=e.g+n.g,this.b=e.b+n.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,n){return this.r+=(e.r-this.r)*n,this.g+=(e.g-this.g)*n,this.b+=(e.b-this.b)*n,this}lerpColors(e,n,r){return this.r=e.r+(n.r-e.r)*r,this.g=e.g+(n.g-e.g)*r,this.b=e.b+(n.b-e.b)*r,this}lerpHSL(e,n){this.getHSL(yr),e.getHSL(vl);const r=Du(yr.h,vl.h,n),o=Du(yr.s,vl.s,n),c=Du(yr.l,vl.l,n);return this.setHSL(r,o,c),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const n=this.r,r=this.g,o=this.b,c=e.elements;return this.r=c[0]*n+c[3]*r+c[6]*o,this.g=c[1]*n+c[4]*r+c[7]*o,this.b=c[2]*n+c[5]*r+c[8]*o,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,n=0){return this.r=e[n],this.g=e[n+1],this.b=e[n+2],this}toArray(e=[],n=0){return e[n]=this.r,e[n+1]=this.g,e[n+2]=this.b,e}fromBufferAttribute(e,n){return this.r=e.getX(n),this.g=e.getY(n),this.b=e.getZ(n),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const xn=new Ct;Ct.NAMES=bg;let o_=0;class to extends na{static get type(){return"Material"}get type(){return this.constructor.type}set type(e){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:o_++}),this.uuid=Qa(),this.name="",this.blending=Hs,this.side=br,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=cd,this.blendDst=ud,this.blendEquation=Yr,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ct(0,0,0),this.blendAlpha=0,this.depthFunc=qs,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Yp,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Ts,this.stencilZFail=Ts,this.stencilZPass=Ts,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const n in e){const r=e[n];if(r===void 0){console.warn(`THREE.Material: parameter '${n}' has value of undefined.`);continue}const o=this[n];if(o===void 0){console.warn(`THREE.Material: '${n}' is not a property of THREE.${this.type}.`);continue}o&&o.isColor?o.set(r):o&&o.isVector3&&r&&r.isVector3?o.copy(r):this[n]=r}}toJSON(e){const n=e===void 0||typeof e=="string";n&&(e={textures:{},images:{}});const r={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};r.uuid=this.uuid,r.type=this.type,this.name!==""&&(r.name=this.name),this.color&&this.color.isColor&&(r.color=this.color.getHex()),this.roughness!==void 0&&(r.roughness=this.roughness),this.metalness!==void 0&&(r.metalness=this.metalness),this.sheen!==void 0&&(r.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(r.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(r.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(r.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(r.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(r.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(r.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(r.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(r.shininess=this.shininess),this.clearcoat!==void 0&&(r.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(r.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(r.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(r.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(r.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,r.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(r.dispersion=this.dispersion),this.iridescence!==void 0&&(r.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(r.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(r.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(r.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(r.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(r.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(r.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(r.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(r.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(r.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(r.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(r.lightMap=this.lightMap.toJSON(e).uuid,r.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(r.aoMap=this.aoMap.toJSON(e).uuid,r.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(r.bumpMap=this.bumpMap.toJSON(e).uuid,r.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(r.normalMap=this.normalMap.toJSON(e).uuid,r.normalMapType=this.normalMapType,r.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(r.displacementMap=this.displacementMap.toJSON(e).uuid,r.displacementScale=this.displacementScale,r.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(r.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(r.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(r.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(r.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(r.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(r.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(r.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(r.combine=this.combine)),this.envMapRotation!==void 0&&(r.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(r.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(r.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(r.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(r.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(r.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(r.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(r.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(r.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(r.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(r.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(r.size=this.size),this.shadowSide!==null&&(r.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(r.sizeAttenuation=this.sizeAttenuation),this.blending!==Hs&&(r.blending=this.blending),this.side!==br&&(r.side=this.side),this.vertexColors===!0&&(r.vertexColors=!0),this.opacity<1&&(r.opacity=this.opacity),this.transparent===!0&&(r.transparent=!0),this.blendSrc!==cd&&(r.blendSrc=this.blendSrc),this.blendDst!==ud&&(r.blendDst=this.blendDst),this.blendEquation!==Yr&&(r.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(r.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(r.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(r.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(r.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(r.blendAlpha=this.blendAlpha),this.depthFunc!==qs&&(r.depthFunc=this.depthFunc),this.depthTest===!1&&(r.depthTest=this.depthTest),this.depthWrite===!1&&(r.depthWrite=this.depthWrite),this.colorWrite===!1&&(r.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(r.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Yp&&(r.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(r.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(r.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Ts&&(r.stencilFail=this.stencilFail),this.stencilZFail!==Ts&&(r.stencilZFail=this.stencilZFail),this.stencilZPass!==Ts&&(r.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(r.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(r.rotation=this.rotation),this.polygonOffset===!0&&(r.polygonOffset=!0),this.polygonOffsetFactor!==0&&(r.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(r.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(r.linewidth=this.linewidth),this.dashSize!==void 0&&(r.dashSize=this.dashSize),this.gapSize!==void 0&&(r.gapSize=this.gapSize),this.scale!==void 0&&(r.scale=this.scale),this.dithering===!0&&(r.dithering=!0),this.alphaTest>0&&(r.alphaTest=this.alphaTest),this.alphaHash===!0&&(r.alphaHash=!0),this.alphaToCoverage===!0&&(r.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(r.premultipliedAlpha=!0),this.forceSinglePass===!0&&(r.forceSinglePass=!0),this.wireframe===!0&&(r.wireframe=!0),this.wireframeLinewidth>1&&(r.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(r.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(r.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(r.flatShading=!0),this.visible===!1&&(r.visible=!1),this.toneMapped===!1&&(r.toneMapped=!1),this.fog===!1&&(r.fog=!1),Object.keys(this.userData).length>0&&(r.userData=this.userData);function o(c){const d=[];for(const f in c){const p=c[f];delete p.metadata,d.push(p)}return d}if(n){const c=o(e.textures),d=o(e.images);c.length>0&&(r.textures=c),d.length>0&&(r.images=d)}return r}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const n=e.clippingPlanes;let r=null;if(n!==null){const o=n.length;r=new Array(o);for(let c=0;c!==o;++c)r[c]=n[c].clone()}return this.clippingPlanes=r,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}}class Tg extends to{static get type(){return"MeshBasicMaterial"}constructor(e){super(),this.isMeshBasicMaterial=!0,this.color=new Ct(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new bi,this.combine=ag,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const Yt=new J,_l=new Tt;class Ei{constructor(e,n,r=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=e,this.itemSize=n,this.count=e!==void 0?e.length/n:0,this.normalized=r,this.usage=Kp,this.updateRanges=[],this.gpuType=Gi,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,n){this.updateRanges.push({start:e,count:n})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,n,r){e*=this.itemSize,r*=n.itemSize;for(let o=0,c=this.itemSize;o<c;o++)this.array[e+o]=n.array[r+o];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let n=0,r=this.count;n<r;n++)_l.fromBufferAttribute(this,n),_l.applyMatrix3(e),this.setXY(n,_l.x,_l.y);else if(this.itemSize===3)for(let n=0,r=this.count;n<r;n++)Yt.fromBufferAttribute(this,n),Yt.applyMatrix3(e),this.setXYZ(n,Yt.x,Yt.y,Yt.z);return this}applyMatrix4(e){for(let n=0,r=this.count;n<r;n++)Yt.fromBufferAttribute(this,n),Yt.applyMatrix4(e),this.setXYZ(n,Yt.x,Yt.y,Yt.z);return this}applyNormalMatrix(e){for(let n=0,r=this.count;n<r;n++)Yt.fromBufferAttribute(this,n),Yt.applyNormalMatrix(e),this.setXYZ(n,Yt.x,Yt.y,Yt.z);return this}transformDirection(e){for(let n=0,r=this.count;n<r;n++)Yt.fromBufferAttribute(this,n),Yt.transformDirection(e),this.setXYZ(n,Yt.x,Yt.y,Yt.z);return this}set(e,n=0){return this.array.set(e,n),this}getComponent(e,n){let r=this.array[e*this.itemSize+n];return this.normalized&&(r=ka(r,this.array)),r}setComponent(e,n,r){return this.normalized&&(r=Ln(r,this.array)),this.array[e*this.itemSize+n]=r,this}getX(e){let n=this.array[e*this.itemSize];return this.normalized&&(n=ka(n,this.array)),n}setX(e,n){return this.normalized&&(n=Ln(n,this.array)),this.array[e*this.itemSize]=n,this}getY(e){let n=this.array[e*this.itemSize+1];return this.normalized&&(n=ka(n,this.array)),n}setY(e,n){return this.normalized&&(n=Ln(n,this.array)),this.array[e*this.itemSize+1]=n,this}getZ(e){let n=this.array[e*this.itemSize+2];return this.normalized&&(n=ka(n,this.array)),n}setZ(e,n){return this.normalized&&(n=Ln(n,this.array)),this.array[e*this.itemSize+2]=n,this}getW(e){let n=this.array[e*this.itemSize+3];return this.normalized&&(n=ka(n,this.array)),n}setW(e,n){return this.normalized&&(n=Ln(n,this.array)),this.array[e*this.itemSize+3]=n,this}setXY(e,n,r){return e*=this.itemSize,this.normalized&&(n=Ln(n,this.array),r=Ln(r,this.array)),this.array[e+0]=n,this.array[e+1]=r,this}setXYZ(e,n,r,o){return e*=this.itemSize,this.normalized&&(n=Ln(n,this.array),r=Ln(r,this.array),o=Ln(o,this.array)),this.array[e+0]=n,this.array[e+1]=r,this.array[e+2]=o,this}setXYZW(e,n,r,o,c){return e*=this.itemSize,this.normalized&&(n=Ln(n,this.array),r=Ln(r,this.array),o=Ln(o,this.array),c=Ln(c,this.array)),this.array[e+0]=n,this.array[e+1]=r,this.array[e+2]=o,this.array[e+3]=c,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==Kp&&(e.usage=this.usage),e}}class Ag extends Ei{constructor(e,n,r){super(new Uint16Array(e),n,r)}}class Cg extends Ei{constructor(e,n,r){super(new Uint32Array(e),n,r)}}class Gn extends Ei{constructor(e,n,r){super(new Float32Array(e),n,r)}}let l_=0;const Jn=new Gt,Ku=new _n,Us=new J,Hn=new eo,ja=new eo,an=new J;class $i extends na{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:l_++}),this.uuid=Qa(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Sg(e)?Cg:Ag)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,n){return this.attributes[e]=n,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,n,r=0){this.groups.push({start:e,count:n,materialIndex:r})}clearGroups(){this.groups=[]}setDrawRange(e,n){this.drawRange.start=e,this.drawRange.count=n}applyMatrix4(e){const n=this.attributes.position;n!==void 0&&(n.applyMatrix4(e),n.needsUpdate=!0);const r=this.attributes.normal;if(r!==void 0){const c=new ut().getNormalMatrix(e);r.applyNormalMatrix(c),r.needsUpdate=!0}const o=this.attributes.tangent;return o!==void 0&&(o.transformDirection(e),o.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return Jn.makeRotationFromQuaternion(e),this.applyMatrix4(Jn),this}rotateX(e){return Jn.makeRotationX(e),this.applyMatrix4(Jn),this}rotateY(e){return Jn.makeRotationY(e),this.applyMatrix4(Jn),this}rotateZ(e){return Jn.makeRotationZ(e),this.applyMatrix4(Jn),this}translate(e,n,r){return Jn.makeTranslation(e,n,r),this.applyMatrix4(Jn),this}scale(e,n,r){return Jn.makeScale(e,n,r),this.applyMatrix4(Jn),this}lookAt(e){return Ku.lookAt(e),Ku.updateMatrix(),this.applyMatrix4(Ku.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Us).negate(),this.translate(Us.x,Us.y,Us.z),this}setFromPoints(e){const n=this.getAttribute("position");if(n===void 0){const r=[];for(let o=0,c=e.length;o<c;o++){const d=e[o];r.push(d.x,d.y,d.z||0)}this.setAttribute("position",new Gn(r,3))}else{for(let r=0,o=n.count;r<o;r++){const c=e[r];n.setXYZ(r,c.x,c.y,c.z||0)}e.length>n.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),n.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new eo);const e=this.attributes.position,n=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new J(-1/0,-1/0,-1/0),new J(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),n)for(let r=0,o=n.length;r<o;r++){const c=n[r];Hn.setFromBufferAttribute(c),this.morphTargetsRelative?(an.addVectors(this.boundingBox.min,Hn.min),this.boundingBox.expandByPoint(an),an.addVectors(this.boundingBox.max,Hn.max),this.boundingBox.expandByPoint(an)):(this.boundingBox.expandByPoint(Hn.min),this.boundingBox.expandByPoint(Hn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new lf);const e=this.attributes.position,n=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new J,1/0);return}if(e){const r=this.boundingSphere.center;if(Hn.setFromBufferAttribute(e),n)for(let c=0,d=n.length;c<d;c++){const f=n[c];ja.setFromBufferAttribute(f),this.morphTargetsRelative?(an.addVectors(Hn.min,ja.min),Hn.expandByPoint(an),an.addVectors(Hn.max,ja.max),Hn.expandByPoint(an)):(Hn.expandByPoint(ja.min),Hn.expandByPoint(ja.max))}Hn.getCenter(r);let o=0;for(let c=0,d=e.count;c<d;c++)an.fromBufferAttribute(e,c),o=Math.max(o,r.distanceToSquared(an));if(n)for(let c=0,d=n.length;c<d;c++){const f=n[c],p=this.morphTargetsRelative;for(let x=0,_=f.count;x<_;x++)an.fromBufferAttribute(f,x),p&&(Us.fromBufferAttribute(e,x),an.add(Us)),o=Math.max(o,r.distanceToSquared(an))}this.boundingSphere.radius=Math.sqrt(o),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,n=this.attributes;if(e===null||n.position===void 0||n.normal===void 0||n.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const r=n.position,o=n.normal,c=n.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Ei(new Float32Array(4*r.count),4));const d=this.getAttribute("tangent"),f=[],p=[];for(let B=0;B<r.count;B++)f[B]=new J,p[B]=new J;const x=new J,_=new J,S=new J,y=new Tt,M=new Tt,E=new Tt,w=new J,v=new J;function g(B,P,T){x.fromBufferAttribute(r,B),_.fromBufferAttribute(r,P),S.fromBufferAttribute(r,T),y.fromBufferAttribute(c,B),M.fromBufferAttribute(c,P),E.fromBufferAttribute(c,T),_.sub(x),S.sub(x),M.sub(y),E.sub(y);const j=1/(M.x*E.y-E.x*M.y);isFinite(j)&&(w.copy(_).multiplyScalar(E.y).addScaledVector(S,-M.y).multiplyScalar(j),v.copy(S).multiplyScalar(M.x).addScaledVector(_,-E.x).multiplyScalar(j),f[B].add(w),f[P].add(w),f[T].add(w),p[B].add(v),p[P].add(v),p[T].add(v))}let C=this.groups;C.length===0&&(C=[{start:0,count:e.count}]);for(let B=0,P=C.length;B<P;++B){const T=C[B],j=T.start,re=T.count;for(let Q=j,ce=j+re;Q<ce;Q+=3)g(e.getX(Q+0),e.getX(Q+1),e.getX(Q+2))}const L=new J,N=new J,V=new J,D=new J;function U(B){V.fromBufferAttribute(o,B),D.copy(V);const P=f[B];L.copy(P),L.sub(V.multiplyScalar(V.dot(P))).normalize(),N.crossVectors(D,P);const j=N.dot(p[B])<0?-1:1;d.setXYZW(B,L.x,L.y,L.z,j)}for(let B=0,P=C.length;B<P;++B){const T=C[B],j=T.start,re=T.count;for(let Q=j,ce=j+re;Q<ce;Q+=3)U(e.getX(Q+0)),U(e.getX(Q+1)),U(e.getX(Q+2))}}computeVertexNormals(){const e=this.index,n=this.getAttribute("position");if(n!==void 0){let r=this.getAttribute("normal");if(r===void 0)r=new Ei(new Float32Array(n.count*3),3),this.setAttribute("normal",r);else for(let y=0,M=r.count;y<M;y++)r.setXYZ(y,0,0,0);const o=new J,c=new J,d=new J,f=new J,p=new J,x=new J,_=new J,S=new J;if(e)for(let y=0,M=e.count;y<M;y+=3){const E=e.getX(y+0),w=e.getX(y+1),v=e.getX(y+2);o.fromBufferAttribute(n,E),c.fromBufferAttribute(n,w),d.fromBufferAttribute(n,v),_.subVectors(d,c),S.subVectors(o,c),_.cross(S),f.fromBufferAttribute(r,E),p.fromBufferAttribute(r,w),x.fromBufferAttribute(r,v),f.add(_),p.add(_),x.add(_),r.setXYZ(E,f.x,f.y,f.z),r.setXYZ(w,p.x,p.y,p.z),r.setXYZ(v,x.x,x.y,x.z)}else for(let y=0,M=n.count;y<M;y+=3)o.fromBufferAttribute(n,y+0),c.fromBufferAttribute(n,y+1),d.fromBufferAttribute(n,y+2),_.subVectors(d,c),S.subVectors(o,c),_.cross(S),r.setXYZ(y+0,_.x,_.y,_.z),r.setXYZ(y+1,_.x,_.y,_.z),r.setXYZ(y+2,_.x,_.y,_.z);this.normalizeNormals(),r.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let n=0,r=e.count;n<r;n++)an.fromBufferAttribute(e,n),an.normalize(),e.setXYZ(n,an.x,an.y,an.z)}toNonIndexed(){function e(f,p){const x=f.array,_=f.itemSize,S=f.normalized,y=new x.constructor(p.length*_);let M=0,E=0;for(let w=0,v=p.length;w<v;w++){f.isInterleavedBufferAttribute?M=p[w]*f.data.stride+f.offset:M=p[w]*_;for(let g=0;g<_;g++)y[E++]=x[M++]}return new Ei(y,_,S)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const n=new $i,r=this.index.array,o=this.attributes;for(const f in o){const p=o[f],x=e(p,r);n.setAttribute(f,x)}const c=this.morphAttributes;for(const f in c){const p=[],x=c[f];for(let _=0,S=x.length;_<S;_++){const y=x[_],M=e(y,r);p.push(M)}n.morphAttributes[f]=p}n.morphTargetsRelative=this.morphTargetsRelative;const d=this.groups;for(let f=0,p=d.length;f<p;f++){const x=d[f];n.addGroup(x.start,x.count,x.materialIndex)}return n}toJSON(){const e={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){const p=this.parameters;for(const x in p)p[x]!==void 0&&(e[x]=p[x]);return e}e.data={attributes:{}};const n=this.index;n!==null&&(e.data.index={type:n.array.constructor.name,array:Array.prototype.slice.call(n.array)});const r=this.attributes;for(const p in r){const x=r[p];e.data.attributes[p]=x.toJSON(e.data)}const o={};let c=!1;for(const p in this.morphAttributes){const x=this.morphAttributes[p],_=[];for(let S=0,y=x.length;S<y;S++){const M=x[S];_.push(M.toJSON(e.data))}_.length>0&&(o[p]=_,c=!0)}c&&(e.data.morphAttributes=o,e.data.morphTargetsRelative=this.morphTargetsRelative);const d=this.groups;d.length>0&&(e.data.groups=JSON.parse(JSON.stringify(d)));const f=this.boundingSphere;return f!==null&&(e.data.boundingSphere={center:f.center.toArray(),radius:f.radius}),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const n={};this.name=e.name;const r=e.index;r!==null&&this.setIndex(r.clone(n));const o=e.attributes;for(const x in o){const _=o[x];this.setAttribute(x,_.clone(n))}const c=e.morphAttributes;for(const x in c){const _=[],S=c[x];for(let y=0,M=S.length;y<M;y++)_.push(S[y].clone(n));this.morphAttributes[x]=_}this.morphTargetsRelative=e.morphTargetsRelative;const d=e.groups;for(let x=0,_=d.length;x<_;x++){const S=d[x];this.addGroup(S.start,S.count,S.materialIndex)}const f=e.boundingBox;f!==null&&(this.boundingBox=f.clone());const p=e.boundingSphere;return p!==null&&(this.boundingSphere=p.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const hm=new Gt,Vr=new e_,yl=new lf,pm=new J,Sl=new J,Ml=new J,El=new J,Zu=new J,wl=new J,mm=new J,bl=new J;class vn extends _n{constructor(e=new $i,n=new Tg){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=n,this.updateMorphTargets()}copy(e,n){return super.copy(e,n),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){const n=this.geometry.morphAttributes,r=Object.keys(n);if(r.length>0){const o=n[r[0]];if(o!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let c=0,d=o.length;c<d;c++){const f=o[c].name||String(c);this.morphTargetInfluences.push(0),this.morphTargetDictionary[f]=c}}}}getVertexPosition(e,n){const r=this.geometry,o=r.attributes.position,c=r.morphAttributes.position,d=r.morphTargetsRelative;n.fromBufferAttribute(o,e);const f=this.morphTargetInfluences;if(c&&f){wl.set(0,0,0);for(let p=0,x=c.length;p<x;p++){const _=f[p],S=c[p];_!==0&&(Zu.fromBufferAttribute(S,e),d?wl.addScaledVector(Zu,_):wl.addScaledVector(Zu.sub(n),_))}n.add(wl)}return n}raycast(e,n){const r=this.geometry,o=this.material,c=this.matrixWorld;o!==void 0&&(r.boundingSphere===null&&r.computeBoundingSphere(),yl.copy(r.boundingSphere),yl.applyMatrix4(c),Vr.copy(e.ray).recast(e.near),!(yl.containsPoint(Vr.origin)===!1&&(Vr.intersectSphere(yl,pm)===null||Vr.origin.distanceToSquared(pm)>(e.far-e.near)**2))&&(hm.copy(c).invert(),Vr.copy(e.ray).applyMatrix4(hm),!(r.boundingBox!==null&&Vr.intersectsBox(r.boundingBox)===!1)&&this._computeIntersections(e,n,Vr)))}_computeIntersections(e,n,r){let o;const c=this.geometry,d=this.material,f=c.index,p=c.attributes.position,x=c.attributes.uv,_=c.attributes.uv1,S=c.attributes.normal,y=c.groups,M=c.drawRange;if(f!==null)if(Array.isArray(d))for(let E=0,w=y.length;E<w;E++){const v=y[E],g=d[v.materialIndex],C=Math.max(v.start,M.start),L=Math.min(f.count,Math.min(v.start+v.count,M.start+M.count));for(let N=C,V=L;N<V;N+=3){const D=f.getX(N),U=f.getX(N+1),B=f.getX(N+2);o=Tl(this,g,e,r,x,_,S,D,U,B),o&&(o.faceIndex=Math.floor(N/3),o.face.materialIndex=v.materialIndex,n.push(o))}}else{const E=Math.max(0,M.start),w=Math.min(f.count,M.start+M.count);for(let v=E,g=w;v<g;v+=3){const C=f.getX(v),L=f.getX(v+1),N=f.getX(v+2);o=Tl(this,d,e,r,x,_,S,C,L,N),o&&(o.faceIndex=Math.floor(v/3),n.push(o))}}else if(p!==void 0)if(Array.isArray(d))for(let E=0,w=y.length;E<w;E++){const v=y[E],g=d[v.materialIndex],C=Math.max(v.start,M.start),L=Math.min(p.count,Math.min(v.start+v.count,M.start+M.count));for(let N=C,V=L;N<V;N+=3){const D=N,U=N+1,B=N+2;o=Tl(this,g,e,r,x,_,S,D,U,B),o&&(o.faceIndex=Math.floor(N/3),o.face.materialIndex=v.materialIndex,n.push(o))}}else{const E=Math.max(0,M.start),w=Math.min(p.count,M.start+M.count);for(let v=E,g=w;v<g;v+=3){const C=v,L=v+1,N=v+2;o=Tl(this,d,e,r,x,_,S,C,L,N),o&&(o.faceIndex=Math.floor(v/3),n.push(o))}}}}function c_(s,e,n,r,o,c,d,f){let p;if(e.side===zn?p=r.intersectTriangle(d,c,o,!0,f):p=r.intersectTriangle(o,c,d,e.side===br,f),p===null)return null;bl.copy(f),bl.applyMatrix4(s.matrixWorld);const x=n.ray.origin.distanceTo(bl);return x<n.near||x>n.far?null:{distance:x,point:bl.clone(),object:s}}function Tl(s,e,n,r,o,c,d,f,p,x){s.getVertexPosition(f,Sl),s.getVertexPosition(p,Ml),s.getVertexPosition(x,El);const _=c_(s,e,n,r,Sl,Ml,El,mm);if(_){const S=new J;fi.getBarycoord(mm,Sl,Ml,El,S),o&&(_.uv=fi.getInterpolatedAttribute(o,f,p,x,S,new Tt)),c&&(_.uv1=fi.getInterpolatedAttribute(c,f,p,x,S,new Tt)),d&&(_.normal=fi.getInterpolatedAttribute(d,f,p,x,S,new J),_.normal.dot(r.direction)>0&&_.normal.multiplyScalar(-1));const y={a:f,b:p,c:x,normal:new J,materialIndex:0};fi.getNormal(Sl,Ml,El,y.normal),_.face=y,_.barycoord=S}return _}class no extends $i{constructor(e=1,n=1,r=1,o=1,c=1,d=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:n,depth:r,widthSegments:o,heightSegments:c,depthSegments:d};const f=this;o=Math.floor(o),c=Math.floor(c),d=Math.floor(d);const p=[],x=[],_=[],S=[];let y=0,M=0;E("z","y","x",-1,-1,r,n,e,d,c,0),E("z","y","x",1,-1,r,n,-e,d,c,1),E("x","z","y",1,1,e,r,n,o,d,2),E("x","z","y",1,-1,e,r,-n,o,d,3),E("x","y","z",1,-1,e,n,r,o,c,4),E("x","y","z",-1,-1,e,n,-r,o,c,5),this.setIndex(p),this.setAttribute("position",new Gn(x,3)),this.setAttribute("normal",new Gn(_,3)),this.setAttribute("uv",new Gn(S,2));function E(w,v,g,C,L,N,V,D,U,B,P){const T=N/U,j=V/B,re=N/2,Q=V/2,ce=D/2,Y=U+1,K=B+1;let G=0,F=0;const ee=new J;for(let ne=0;ne<K;ne++){const O=ne*j-Q;for(let ae=0;ae<Y;ae++){const Ae=ae*T-re;ee[w]=Ae*C,ee[v]=O*L,ee[g]=ce,x.push(ee.x,ee.y,ee.z),ee[w]=0,ee[v]=0,ee[g]=D>0?1:-1,_.push(ee.x,ee.y,ee.z),S.push(ae/U),S.push(1-ne/B),G+=1}}for(let ne=0;ne<B;ne++)for(let O=0;O<U;O++){const ae=y+O+Y*ne,Ae=y+O+Y*(ne+1),se=y+(O+1)+Y*(ne+1),fe=y+(O+1)+Y*ne;p.push(ae,Ae,fe),p.push(Ae,se,fe),F+=6}f.addGroup(M,F,P),M+=F,y+=G}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new no(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}function Qs(s){const e={};for(const n in s){e[n]={};for(const r in s[n]){const o=s[n][r];o&&(o.isColor||o.isMatrix3||o.isMatrix4||o.isVector2||o.isVector3||o.isVector4||o.isTexture||o.isQuaternion)?o.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[n][r]=null):e[n][r]=o.clone():Array.isArray(o)?e[n][r]=o.slice():e[n][r]=o}}return e}function wn(s){const e={};for(let n=0;n<s.length;n++){const r=Qs(s[n]);for(const o in r)e[o]=r[o]}return e}function u_(s){const e=[];for(let n=0;n<s.length;n++)e.push(s[n].clone());return e}function Rg(s){const e=s.getRenderTarget();return e===null?s.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:Mt.workingColorSpace}const d_={clone:Qs,merge:wn};var f_=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,h_=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class Tr extends to{static get type(){return"ShaderMaterial"}constructor(e){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=f_,this.fragmentShader=h_,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Qs(e.uniforms),this.uniformsGroups=u_(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){const n=super.toJSON(e);n.glslVersion=this.glslVersion,n.uniforms={};for(const o in this.uniforms){const d=this.uniforms[o].value;d&&d.isTexture?n.uniforms[o]={type:"t",value:d.toJSON(e).uuid}:d&&d.isColor?n.uniforms[o]={type:"c",value:d.getHex()}:d&&d.isVector2?n.uniforms[o]={type:"v2",value:d.toArray()}:d&&d.isVector3?n.uniforms[o]={type:"v3",value:d.toArray()}:d&&d.isVector4?n.uniforms[o]={type:"v4",value:d.toArray()}:d&&d.isMatrix3?n.uniforms[o]={type:"m3",value:d.toArray()}:d&&d.isMatrix4?n.uniforms[o]={type:"m4",value:d.toArray()}:n.uniforms[o]={value:d}}Object.keys(this.defines).length>0&&(n.defines=this.defines),n.vertexShader=this.vertexShader,n.fragmentShader=this.fragmentShader,n.lights=this.lights,n.clipping=this.clipping;const r={};for(const o in this.extensions)this.extensions[o]===!0&&(r[o]=!0);return Object.keys(r).length>0&&(n.extensions=r),n}}class Ng extends _n{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Gt,this.projectionMatrix=new Gt,this.projectionMatrixInverse=new Gt,this.coordinateSystem=Wi}copy(e,n){return super.copy(e,n),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,n){super.updateWorldMatrix(e,n),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const Sr=new J,gm=new Tt,xm=new Tt;class Vn extends Ng{constructor(e=50,n=1,r=.1,o=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=r,this.far=o,this.focus=10,this.aspect=n,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,n){return super.copy(e,n),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const n=.5*this.getFilmHeight()/e;this.fov=$d*2*Math.atan(n),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(Pu*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return $d*2*Math.atan(Math.tan(Pu*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,n,r){Sr.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Sr.x,Sr.y).multiplyScalar(-e/Sr.z),Sr.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),r.set(Sr.x,Sr.y).multiplyScalar(-e/Sr.z)}getViewSize(e,n){return this.getViewBounds(e,gm,xm),n.subVectors(xm,gm)}setViewOffset(e,n,r,o,c,d){this.aspect=e/n,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=n,this.view.offsetX=r,this.view.offsetY=o,this.view.width=c,this.view.height=d,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let n=e*Math.tan(Pu*.5*this.fov)/this.zoom,r=2*n,o=this.aspect*r,c=-.5*o;const d=this.view;if(this.view!==null&&this.view.enabled){const p=d.fullWidth,x=d.fullHeight;c+=d.offsetX*o/p,n-=d.offsetY*r/x,o*=d.width/p,r*=d.height/x}const f=this.filmOffset;f!==0&&(c+=e*f/this.getFilmWidth()),this.projectionMatrix.makePerspective(c,c+o,n,n-r,e,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const n=super.toJSON(e);return n.object.fov=this.fov,n.object.zoom=this.zoom,n.object.near=this.near,n.object.far=this.far,n.object.focus=this.focus,n.object.aspect=this.aspect,this.view!==null&&(n.object.view=Object.assign({},this.view)),n.object.filmGauge=this.filmGauge,n.object.filmOffset=this.filmOffset,n}}const ks=-90,Fs=1;class p_ extends _n{constructor(e,n,r){super(),this.type="CubeCamera",this.renderTarget=r,this.coordinateSystem=null,this.activeMipmapLevel=0;const o=new Vn(ks,Fs,e,n);o.layers=this.layers,this.add(o);const c=new Vn(ks,Fs,e,n);c.layers=this.layers,this.add(c);const d=new Vn(ks,Fs,e,n);d.layers=this.layers,this.add(d);const f=new Vn(ks,Fs,e,n);f.layers=this.layers,this.add(f);const p=new Vn(ks,Fs,e,n);p.layers=this.layers,this.add(p);const x=new Vn(ks,Fs,e,n);x.layers=this.layers,this.add(x)}updateCoordinateSystem(){const e=this.coordinateSystem,n=this.children.concat(),[r,o,c,d,f,p]=n;for(const x of n)this.remove(x);if(e===Wi)r.up.set(0,1,0),r.lookAt(1,0,0),o.up.set(0,1,0),o.lookAt(-1,0,0),c.up.set(0,0,-1),c.lookAt(0,1,0),d.up.set(0,0,1),d.lookAt(0,-1,0),f.up.set(0,1,0),f.lookAt(0,0,1),p.up.set(0,1,0),p.lookAt(0,0,-1);else if(e===Ol)r.up.set(0,-1,0),r.lookAt(-1,0,0),o.up.set(0,-1,0),o.lookAt(1,0,0),c.up.set(0,0,1),c.lookAt(0,1,0),d.up.set(0,0,-1),d.lookAt(0,-1,0),f.up.set(0,-1,0),f.lookAt(0,0,1),p.up.set(0,-1,0),p.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const x of n)this.add(x),x.updateMatrixWorld()}update(e,n){this.parent===null&&this.updateMatrixWorld();const{renderTarget:r,activeMipmapLevel:o}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[c,d,f,p,x,_]=this.children,S=e.getRenderTarget(),y=e.getActiveCubeFace(),M=e.getActiveMipmapLevel(),E=e.xr.enabled;e.xr.enabled=!1;const w=r.texture.generateMipmaps;r.texture.generateMipmaps=!1,e.setRenderTarget(r,0,o),e.render(n,c),e.setRenderTarget(r,1,o),e.render(n,d),e.setRenderTarget(r,2,o),e.render(n,f),e.setRenderTarget(r,3,o),e.render(n,p),e.setRenderTarget(r,4,o),e.render(n,x),r.texture.generateMipmaps=w,e.setRenderTarget(r,5,o),e.render(n,_),e.setRenderTarget(S,y,M),e.xr.enabled=E,r.texture.needsPMREMUpdate=!0}}class Pg extends Un{constructor(e,n,r,o,c,d,f,p,x,_){e=e!==void 0?e:[],n=n!==void 0?n:$s,super(e,n,r,o,c,d,f,p,x,_),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class m_ extends ts{constructor(e=1,n={}){super(e,e,n),this.isWebGLCubeRenderTarget=!0;const r={width:e,height:e,depth:1},o=[r,r,r,r,r,r];this.texture=new Pg(o,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=n.generateMipmaps!==void 0?n.generateMipmaps:!1,this.texture.minFilter=n.minFilter!==void 0?n.minFilter:Mi}fromEquirectangularTexture(e,n){this.texture.type=n.type,this.texture.colorSpace=n.colorSpace,this.texture.generateMipmaps=n.generateMipmaps,this.texture.minFilter=n.minFilter,this.texture.magFilter=n.magFilter;const r={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},o=new no(5,5,5),c=new Tr({name:"CubemapFromEquirect",uniforms:Qs(r.uniforms),vertexShader:r.vertexShader,fragmentShader:r.fragmentShader,side:zn,blending:Er});c.uniforms.tEquirect.value=n;const d=new vn(o,c),f=n.minFilter;return n.minFilter===Jr&&(n.minFilter=Mi),new p_(1,10,this).update(e,d),n.minFilter=f,d.geometry.dispose(),d.material.dispose(),this}clear(e,n,r,o){const c=e.getRenderTarget();for(let d=0;d<6;d++)e.setRenderTarget(this,d),e.clear(n,r,o);e.setRenderTarget(c)}}const Qu=new J,g_=new J,x_=new ut;class qr{constructor(e=new J(1,0,0),n=0){this.isPlane=!0,this.normal=e,this.constant=n}set(e,n){return this.normal.copy(e),this.constant=n,this}setComponents(e,n,r,o){return this.normal.set(e,n,r),this.constant=o,this}setFromNormalAndCoplanarPoint(e,n){return this.normal.copy(e),this.constant=-n.dot(this.normal),this}setFromCoplanarPoints(e,n,r){const o=Qu.subVectors(r,n).cross(g_.subVectors(e,n)).normalize();return this.setFromNormalAndCoplanarPoint(o,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,n){return n.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,n){const r=e.delta(Qu),o=this.normal.dot(r);if(o===0)return this.distanceToPoint(e.start)===0?n.copy(e.start):null;const c=-(e.start.dot(this.normal)+this.constant)/o;return c<0||c>1?null:n.copy(e.start).addScaledVector(r,c)}intersectsLine(e){const n=this.distanceToPoint(e.start),r=this.distanceToPoint(e.end);return n<0&&r>0||r<0&&n>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,n){const r=n||x_.getNormalMatrix(e),o=this.coplanarPoint(Qu).applyMatrix4(e),c=this.normal.applyMatrix3(r).normalize();return this.constant=-o.dot(c),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}}const Gr=new lf,Al=new J;class cf{constructor(e=new qr,n=new qr,r=new qr,o=new qr,c=new qr,d=new qr){this.planes=[e,n,r,o,c,d]}set(e,n,r,o,c,d){const f=this.planes;return f[0].copy(e),f[1].copy(n),f[2].copy(r),f[3].copy(o),f[4].copy(c),f[5].copy(d),this}copy(e){const n=this.planes;for(let r=0;r<6;r++)n[r].copy(e.planes[r]);return this}setFromProjectionMatrix(e,n=Wi){const r=this.planes,o=e.elements,c=o[0],d=o[1],f=o[2],p=o[3],x=o[4],_=o[5],S=o[6],y=o[7],M=o[8],E=o[9],w=o[10],v=o[11],g=o[12],C=o[13],L=o[14],N=o[15];if(r[0].setComponents(p-c,y-x,v-M,N-g).normalize(),r[1].setComponents(p+c,y+x,v+M,N+g).normalize(),r[2].setComponents(p+d,y+_,v+E,N+C).normalize(),r[3].setComponents(p-d,y-_,v-E,N-C).normalize(),r[4].setComponents(p-f,y-S,v-w,N-L).normalize(),n===Wi)r[5].setComponents(p+f,y+S,v+w,N+L).normalize();else if(n===Ol)r[5].setComponents(f,S,w,L).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+n);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Gr.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const n=e.geometry;n.boundingSphere===null&&n.computeBoundingSphere(),Gr.copy(n.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Gr)}intersectsSprite(e){return Gr.center.set(0,0,0),Gr.radius=.7071067811865476,Gr.applyMatrix4(e.matrixWorld),this.intersectsSphere(Gr)}intersectsSphere(e){const n=this.planes,r=e.center,o=-e.radius;for(let c=0;c<6;c++)if(n[c].distanceToPoint(r)<o)return!1;return!0}intersectsBox(e){const n=this.planes;for(let r=0;r<6;r++){const o=n[r];if(Al.x=o.normal.x>0?e.max.x:e.min.x,Al.y=o.normal.y>0?e.max.y:e.min.y,Al.z=o.normal.z>0?e.max.z:e.min.z,o.distanceToPoint(Al)<0)return!1}return!0}containsPoint(e){const n=this.planes;for(let r=0;r<6;r++)if(n[r].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}function Dg(){let s=null,e=!1,n=null,r=null;function o(c,d){n(c,d),r=s.requestAnimationFrame(o)}return{start:function(){e!==!0&&n!==null&&(r=s.requestAnimationFrame(o),e=!0)},stop:function(){s.cancelAnimationFrame(r),e=!1},setAnimationLoop:function(c){n=c},setContext:function(c){s=c}}}function v_(s){const e=new WeakMap;function n(f,p){const x=f.array,_=f.usage,S=x.byteLength,y=s.createBuffer();s.bindBuffer(p,y),s.bufferData(p,x,_),f.onUploadCallback();let M;if(x instanceof Float32Array)M=s.FLOAT;else if(x instanceof Uint16Array)f.isFloat16BufferAttribute?M=s.HALF_FLOAT:M=s.UNSIGNED_SHORT;else if(x instanceof Int16Array)M=s.SHORT;else if(x instanceof Uint32Array)M=s.UNSIGNED_INT;else if(x instanceof Int32Array)M=s.INT;else if(x instanceof Int8Array)M=s.BYTE;else if(x instanceof Uint8Array)M=s.UNSIGNED_BYTE;else if(x instanceof Uint8ClampedArray)M=s.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+x);return{buffer:y,type:M,bytesPerElement:x.BYTES_PER_ELEMENT,version:f.version,size:S}}function r(f,p,x){const _=p.array,S=p.updateRanges;if(s.bindBuffer(x,f),S.length===0)s.bufferSubData(x,0,_);else{S.sort((M,E)=>M.start-E.start);let y=0;for(let M=1;M<S.length;M++){const E=S[y],w=S[M];w.start<=E.start+E.count+1?E.count=Math.max(E.count,w.start+w.count-E.start):(++y,S[y]=w)}S.length=y+1;for(let M=0,E=S.length;M<E;M++){const w=S[M];s.bufferSubData(x,w.start*_.BYTES_PER_ELEMENT,_,w.start,w.count)}p.clearUpdateRanges()}p.onUploadCallback()}function o(f){return f.isInterleavedBufferAttribute&&(f=f.data),e.get(f)}function c(f){f.isInterleavedBufferAttribute&&(f=f.data);const p=e.get(f);p&&(s.deleteBuffer(p.buffer),e.delete(f))}function d(f,p){if(f.isInterleavedBufferAttribute&&(f=f.data),f.isGLBufferAttribute){const _=e.get(f);(!_||_.version<f.version)&&e.set(f,{buffer:f.buffer,type:f.type,bytesPerElement:f.elementSize,version:f.version});return}const x=e.get(f);if(x===void 0)e.set(f,n(f,p));else if(x.version<f.version){if(x.size!==f.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");r(x.buffer,f,p),x.version=f.version}}return{get:o,remove:c,update:d}}class Wl extends $i{constructor(e=1,n=1,r=1,o=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:n,widthSegments:r,heightSegments:o};const c=e/2,d=n/2,f=Math.floor(r),p=Math.floor(o),x=f+1,_=p+1,S=e/f,y=n/p,M=[],E=[],w=[],v=[];for(let g=0;g<_;g++){const C=g*y-d;for(let L=0;L<x;L++){const N=L*S-c;E.push(N,-C,0),w.push(0,0,1),v.push(L/f),v.push(1-g/p)}}for(let g=0;g<p;g++)for(let C=0;C<f;C++){const L=C+x*g,N=C+x*(g+1),V=C+1+x*(g+1),D=C+1+x*g;M.push(L,N,D),M.push(N,V,D)}this.setIndex(M),this.setAttribute("position",new Gn(E,3)),this.setAttribute("normal",new Gn(w,3)),this.setAttribute("uv",new Gn(v,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Wl(e.width,e.height,e.widthSegments,e.heightSegments)}}var __=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,y_=`#ifdef USE_ALPHAHASH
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
#endif`,S_=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,M_=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,E_=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,w_=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,b_=`#ifdef USE_AOMAP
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
#endif`,T_=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,A_=`#ifdef USE_BATCHING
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
#endif`,C_=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,R_=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,N_=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,P_=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,D_=`#ifdef USE_IRIDESCENCE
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
#endif`,L_=`#ifdef USE_BUMPMAP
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
#endif`,I_=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,z_=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,U_=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,k_=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,F_=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,O_=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,B_=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,j_=`#if defined( USE_COLOR_ALPHA )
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
#endif`,H_=`#define PI 3.141592653589793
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
} // validated`,V_=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,G_=`vec3 transformedNormal = objectNormal;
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
#endif`,W_=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,X_=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,q_=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,$_=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Y_="gl_FragColor = linearToOutputTexel( gl_FragColor );",K_=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Z_=`#ifdef USE_ENVMAP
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
#endif`,Q_=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,J_=`#ifdef USE_ENVMAP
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
#endif`,ey=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,ty=`#ifdef USE_ENVMAP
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
#endif`,ny=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,iy=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,ry=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,sy=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,ay=`#ifdef USE_GRADIENTMAP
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
}`,oy=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,ly=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,cy=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,uy=`uniform bool receiveShadow;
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
#endif`,dy=`#ifdef USE_ENVMAP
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
#endif`,fy=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,hy=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,py=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,my=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,gy=`PhysicalMaterial material;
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
#endif`,xy=`struct PhysicalMaterial {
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
}`,vy=`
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
#endif`,_y=`#if defined( RE_IndirectDiffuse )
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
#endif`,yy=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Sy=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,My=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Ey=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,wy=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,by=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Ty=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Ay=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Cy=`#if defined( USE_POINTS_UV )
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
#endif`,Ry=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Ny=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Py=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Dy=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Ly=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Iy=`#ifdef USE_MORPHTARGETS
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
#endif`,zy=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Uy=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,ky=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Fy=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Oy=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,By=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,jy=`#ifdef USE_NORMALMAP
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
#endif`,Hy=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Vy=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Gy=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Wy=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Xy=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,qy=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,$y=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Yy=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Ky=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Zy=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Qy=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Jy=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,eS=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,tS=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,nS=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,iS=`float getShadowMask() {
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
}`,rS=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,sS=`#ifdef USE_SKINNING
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
#endif`,aS=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,oS=`#ifdef USE_SKINNING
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
#endif`,lS=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,cS=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,uS=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,dS=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,fS=`#ifdef USE_TRANSMISSION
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
#endif`,hS=`#ifdef USE_TRANSMISSION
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
#endif`,pS=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,mS=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,gS=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,xS=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const vS=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,_S=`uniform sampler2D t2D;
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
}`,yS=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,SS=`#ifdef ENVMAP_TYPE_CUBE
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
}`,MS=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,ES=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,wS=`#include <common>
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
}`,bS=`#if DEPTH_PACKING == 3200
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
}`,TS=`#define DISTANCE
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
}`,AS=`#define DISTANCE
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
}`,CS=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,RS=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,NS=`uniform float scale;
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
}`,PS=`uniform vec3 diffuse;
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
}`,DS=`#include <common>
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
}`,LS=`uniform vec3 diffuse;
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
}`,IS=`#define LAMBERT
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
}`,zS=`#define LAMBERT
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
}`,US=`#define MATCAP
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
}`,kS=`#define MATCAP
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
}`,FS=`#define NORMAL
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
}`,OS=`#define NORMAL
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
}`,BS=`#define PHONG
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
}`,jS=`#define PHONG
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
}`,HS=`#define STANDARD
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
}`,VS=`#define STANDARD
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
}`,GS=`#define TOON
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
}`,WS=`#define TOON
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
}`,XS=`uniform float size;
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
}`,qS=`uniform vec3 diffuse;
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
}`,$S=`#include <common>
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
}`,YS=`uniform vec3 color;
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
}`,KS=`uniform float rotation;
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
}`,ZS=`uniform vec3 diffuse;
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
}`,dt={alphahash_fragment:__,alphahash_pars_fragment:y_,alphamap_fragment:S_,alphamap_pars_fragment:M_,alphatest_fragment:E_,alphatest_pars_fragment:w_,aomap_fragment:b_,aomap_pars_fragment:T_,batching_pars_vertex:A_,batching_vertex:C_,begin_vertex:R_,beginnormal_vertex:N_,bsdfs:P_,iridescence_fragment:D_,bumpmap_pars_fragment:L_,clipping_planes_fragment:I_,clipping_planes_pars_fragment:z_,clipping_planes_pars_vertex:U_,clipping_planes_vertex:k_,color_fragment:F_,color_pars_fragment:O_,color_pars_vertex:B_,color_vertex:j_,common:H_,cube_uv_reflection_fragment:V_,defaultnormal_vertex:G_,displacementmap_pars_vertex:W_,displacementmap_vertex:X_,emissivemap_fragment:q_,emissivemap_pars_fragment:$_,colorspace_fragment:Y_,colorspace_pars_fragment:K_,envmap_fragment:Z_,envmap_common_pars_fragment:Q_,envmap_pars_fragment:J_,envmap_pars_vertex:ey,envmap_physical_pars_fragment:dy,envmap_vertex:ty,fog_vertex:ny,fog_pars_vertex:iy,fog_fragment:ry,fog_pars_fragment:sy,gradientmap_pars_fragment:ay,lightmap_pars_fragment:oy,lights_lambert_fragment:ly,lights_lambert_pars_fragment:cy,lights_pars_begin:uy,lights_toon_fragment:fy,lights_toon_pars_fragment:hy,lights_phong_fragment:py,lights_phong_pars_fragment:my,lights_physical_fragment:gy,lights_physical_pars_fragment:xy,lights_fragment_begin:vy,lights_fragment_maps:_y,lights_fragment_end:yy,logdepthbuf_fragment:Sy,logdepthbuf_pars_fragment:My,logdepthbuf_pars_vertex:Ey,logdepthbuf_vertex:wy,map_fragment:by,map_pars_fragment:Ty,map_particle_fragment:Ay,map_particle_pars_fragment:Cy,metalnessmap_fragment:Ry,metalnessmap_pars_fragment:Ny,morphinstance_vertex:Py,morphcolor_vertex:Dy,morphnormal_vertex:Ly,morphtarget_pars_vertex:Iy,morphtarget_vertex:zy,normal_fragment_begin:Uy,normal_fragment_maps:ky,normal_pars_fragment:Fy,normal_pars_vertex:Oy,normal_vertex:By,normalmap_pars_fragment:jy,clearcoat_normal_fragment_begin:Hy,clearcoat_normal_fragment_maps:Vy,clearcoat_pars_fragment:Gy,iridescence_pars_fragment:Wy,opaque_fragment:Xy,packing:qy,premultiplied_alpha_fragment:$y,project_vertex:Yy,dithering_fragment:Ky,dithering_pars_fragment:Zy,roughnessmap_fragment:Qy,roughnessmap_pars_fragment:Jy,shadowmap_pars_fragment:eS,shadowmap_pars_vertex:tS,shadowmap_vertex:nS,shadowmask_pars_fragment:iS,skinbase_vertex:rS,skinning_pars_vertex:sS,skinning_vertex:aS,skinnormal_vertex:oS,specularmap_fragment:lS,specularmap_pars_fragment:cS,tonemapping_fragment:uS,tonemapping_pars_fragment:dS,transmission_fragment:fS,transmission_pars_fragment:hS,uv_pars_fragment:pS,uv_pars_vertex:mS,uv_vertex:gS,worldpos_vertex:xS,background_vert:vS,background_frag:_S,backgroundCube_vert:yS,backgroundCube_frag:SS,cube_vert:MS,cube_frag:ES,depth_vert:wS,depth_frag:bS,distanceRGBA_vert:TS,distanceRGBA_frag:AS,equirect_vert:CS,equirect_frag:RS,linedashed_vert:NS,linedashed_frag:PS,meshbasic_vert:DS,meshbasic_frag:LS,meshlambert_vert:IS,meshlambert_frag:zS,meshmatcap_vert:US,meshmatcap_frag:kS,meshnormal_vert:FS,meshnormal_frag:OS,meshphong_vert:BS,meshphong_frag:jS,meshphysical_vert:HS,meshphysical_frag:VS,meshtoon_vert:GS,meshtoon_frag:WS,points_vert:XS,points_frag:qS,shadow_vert:$S,shadow_frag:YS,sprite_vert:KS,sprite_frag:ZS},Pe={common:{diffuse:{value:new Ct(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new ut},alphaMap:{value:null},alphaMapTransform:{value:new ut},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new ut}},envmap:{envMap:{value:null},envMapRotation:{value:new ut},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new ut}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new ut}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new ut},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new ut},normalScale:{value:new Tt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new ut},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new ut}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new ut}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new ut}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ct(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Ct(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new ut},alphaTest:{value:0},uvTransform:{value:new ut}},sprite:{diffuse:{value:new Ct(16777215)},opacity:{value:1},center:{value:new Tt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new ut},alphaMap:{value:null},alphaMapTransform:{value:new ut},alphaTest:{value:0}}},Si={basic:{uniforms:wn([Pe.common,Pe.specularmap,Pe.envmap,Pe.aomap,Pe.lightmap,Pe.fog]),vertexShader:dt.meshbasic_vert,fragmentShader:dt.meshbasic_frag},lambert:{uniforms:wn([Pe.common,Pe.specularmap,Pe.envmap,Pe.aomap,Pe.lightmap,Pe.emissivemap,Pe.bumpmap,Pe.normalmap,Pe.displacementmap,Pe.fog,Pe.lights,{emissive:{value:new Ct(0)}}]),vertexShader:dt.meshlambert_vert,fragmentShader:dt.meshlambert_frag},phong:{uniforms:wn([Pe.common,Pe.specularmap,Pe.envmap,Pe.aomap,Pe.lightmap,Pe.emissivemap,Pe.bumpmap,Pe.normalmap,Pe.displacementmap,Pe.fog,Pe.lights,{emissive:{value:new Ct(0)},specular:{value:new Ct(1118481)},shininess:{value:30}}]),vertexShader:dt.meshphong_vert,fragmentShader:dt.meshphong_frag},standard:{uniforms:wn([Pe.common,Pe.envmap,Pe.aomap,Pe.lightmap,Pe.emissivemap,Pe.bumpmap,Pe.normalmap,Pe.displacementmap,Pe.roughnessmap,Pe.metalnessmap,Pe.fog,Pe.lights,{emissive:{value:new Ct(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:dt.meshphysical_vert,fragmentShader:dt.meshphysical_frag},toon:{uniforms:wn([Pe.common,Pe.aomap,Pe.lightmap,Pe.emissivemap,Pe.bumpmap,Pe.normalmap,Pe.displacementmap,Pe.gradientmap,Pe.fog,Pe.lights,{emissive:{value:new Ct(0)}}]),vertexShader:dt.meshtoon_vert,fragmentShader:dt.meshtoon_frag},matcap:{uniforms:wn([Pe.common,Pe.bumpmap,Pe.normalmap,Pe.displacementmap,Pe.fog,{matcap:{value:null}}]),vertexShader:dt.meshmatcap_vert,fragmentShader:dt.meshmatcap_frag},points:{uniforms:wn([Pe.points,Pe.fog]),vertexShader:dt.points_vert,fragmentShader:dt.points_frag},dashed:{uniforms:wn([Pe.common,Pe.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:dt.linedashed_vert,fragmentShader:dt.linedashed_frag},depth:{uniforms:wn([Pe.common,Pe.displacementmap]),vertexShader:dt.depth_vert,fragmentShader:dt.depth_frag},normal:{uniforms:wn([Pe.common,Pe.bumpmap,Pe.normalmap,Pe.displacementmap,{opacity:{value:1}}]),vertexShader:dt.meshnormal_vert,fragmentShader:dt.meshnormal_frag},sprite:{uniforms:wn([Pe.sprite,Pe.fog]),vertexShader:dt.sprite_vert,fragmentShader:dt.sprite_frag},background:{uniforms:{uvTransform:{value:new ut},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:dt.background_vert,fragmentShader:dt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new ut}},vertexShader:dt.backgroundCube_vert,fragmentShader:dt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:dt.cube_vert,fragmentShader:dt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:dt.equirect_vert,fragmentShader:dt.equirect_frag},distanceRGBA:{uniforms:wn([Pe.common,Pe.displacementmap,{referencePosition:{value:new J},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:dt.distanceRGBA_vert,fragmentShader:dt.distanceRGBA_frag},shadow:{uniforms:wn([Pe.lights,Pe.fog,{color:{value:new Ct(0)},opacity:{value:1}}]),vertexShader:dt.shadow_vert,fragmentShader:dt.shadow_frag}};Si.physical={uniforms:wn([Si.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new ut},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new ut},clearcoatNormalScale:{value:new Tt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new ut},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new ut},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new ut},sheen:{value:0},sheenColor:{value:new Ct(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new ut},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new ut},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new ut},transmissionSamplerSize:{value:new Tt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new ut},attenuationDistance:{value:0},attenuationColor:{value:new Ct(0)},specularColor:{value:new Ct(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new ut},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new ut},anisotropyVector:{value:new Tt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new ut}}]),vertexShader:dt.meshphysical_vert,fragmentShader:dt.meshphysical_frag};const Cl={r:0,b:0,g:0},Wr=new bi,QS=new Gt;function JS(s,e,n,r,o,c,d){const f=new Ct(0);let p=c===!0?0:1,x,_,S=null,y=0,M=null;function E(C){let L=C.isScene===!0?C.background:null;return L&&L.isTexture&&(L=(C.backgroundBlurriness>0?n:e).get(L)),L}function w(C){let L=!1;const N=E(C);N===null?g(f,p):N&&N.isColor&&(g(N,1),L=!0);const V=s.xr.getEnvironmentBlendMode();V==="additive"?r.buffers.color.setClear(0,0,0,1,d):V==="alpha-blend"&&r.buffers.color.setClear(0,0,0,0,d),(s.autoClear||L)&&(r.buffers.depth.setTest(!0),r.buffers.depth.setMask(!0),r.buffers.color.setMask(!0),s.clear(s.autoClearColor,s.autoClearDepth,s.autoClearStencil))}function v(C,L){const N=E(L);N&&(N.isCubeTexture||N.mapping===Vl)?(_===void 0&&(_=new vn(new no(1,1,1),new Tr({name:"BackgroundCubeMaterial",uniforms:Qs(Si.backgroundCube.uniforms),vertexShader:Si.backgroundCube.vertexShader,fragmentShader:Si.backgroundCube.fragmentShader,side:zn,depthTest:!1,depthWrite:!1,fog:!1})),_.geometry.deleteAttribute("normal"),_.geometry.deleteAttribute("uv"),_.onBeforeRender=function(V,D,U){this.matrixWorld.copyPosition(U.matrixWorld)},Object.defineProperty(_.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),o.update(_)),Wr.copy(L.backgroundRotation),Wr.x*=-1,Wr.y*=-1,Wr.z*=-1,N.isCubeTexture&&N.isRenderTargetTexture===!1&&(Wr.y*=-1,Wr.z*=-1),_.material.uniforms.envMap.value=N,_.material.uniforms.flipEnvMap.value=N.isCubeTexture&&N.isRenderTargetTexture===!1?-1:1,_.material.uniforms.backgroundBlurriness.value=L.backgroundBlurriness,_.material.uniforms.backgroundIntensity.value=L.backgroundIntensity,_.material.uniforms.backgroundRotation.value.setFromMatrix4(QS.makeRotationFromEuler(Wr)),_.material.toneMapped=Mt.getTransfer(N.colorSpace)!==It,(S!==N||y!==N.version||M!==s.toneMapping)&&(_.material.needsUpdate=!0,S=N,y=N.version,M=s.toneMapping),_.layers.enableAll(),C.unshift(_,_.geometry,_.material,0,0,null)):N&&N.isTexture&&(x===void 0&&(x=new vn(new Wl(2,2),new Tr({name:"BackgroundMaterial",uniforms:Qs(Si.background.uniforms),vertexShader:Si.background.vertexShader,fragmentShader:Si.background.fragmentShader,side:br,depthTest:!1,depthWrite:!1,fog:!1})),x.geometry.deleteAttribute("normal"),Object.defineProperty(x.material,"map",{get:function(){return this.uniforms.t2D.value}}),o.update(x)),x.material.uniforms.t2D.value=N,x.material.uniforms.backgroundIntensity.value=L.backgroundIntensity,x.material.toneMapped=Mt.getTransfer(N.colorSpace)!==It,N.matrixAutoUpdate===!0&&N.updateMatrix(),x.material.uniforms.uvTransform.value.copy(N.matrix),(S!==N||y!==N.version||M!==s.toneMapping)&&(x.material.needsUpdate=!0,S=N,y=N.version,M=s.toneMapping),x.layers.enableAll(),C.unshift(x,x.geometry,x.material,0,0,null))}function g(C,L){C.getRGB(Cl,Rg(s)),r.buffers.color.setClear(Cl.r,Cl.g,Cl.b,L,d)}return{getClearColor:function(){return f},setClearColor:function(C,L=1){f.set(C),p=L,g(f,p)},getClearAlpha:function(){return p},setClearAlpha:function(C){p=C,g(f,p)},render:w,addToRenderList:v}}function eM(s,e){const n=s.getParameter(s.MAX_VERTEX_ATTRIBS),r={},o=y(null);let c=o,d=!1;function f(T,j,re,Q,ce){let Y=!1;const K=S(Q,re,j);c!==K&&(c=K,x(c.object)),Y=M(T,Q,re,ce),Y&&E(T,Q,re,ce),ce!==null&&e.update(ce,s.ELEMENT_ARRAY_BUFFER),(Y||d)&&(d=!1,N(T,j,re,Q),ce!==null&&s.bindBuffer(s.ELEMENT_ARRAY_BUFFER,e.get(ce).buffer))}function p(){return s.createVertexArray()}function x(T){return s.bindVertexArray(T)}function _(T){return s.deleteVertexArray(T)}function S(T,j,re){const Q=re.wireframe===!0;let ce=r[T.id];ce===void 0&&(ce={},r[T.id]=ce);let Y=ce[j.id];Y===void 0&&(Y={},ce[j.id]=Y);let K=Y[Q];return K===void 0&&(K=y(p()),Y[Q]=K),K}function y(T){const j=[],re=[],Q=[];for(let ce=0;ce<n;ce++)j[ce]=0,re[ce]=0,Q[ce]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:j,enabledAttributes:re,attributeDivisors:Q,object:T,attributes:{},index:null}}function M(T,j,re,Q){const ce=c.attributes,Y=j.attributes;let K=0;const G=re.getAttributes();for(const F in G)if(G[F].location>=0){const ne=ce[F];let O=Y[F];if(O===void 0&&(F==="instanceMatrix"&&T.instanceMatrix&&(O=T.instanceMatrix),F==="instanceColor"&&T.instanceColor&&(O=T.instanceColor)),ne===void 0||ne.attribute!==O||O&&ne.data!==O.data)return!0;K++}return c.attributesNum!==K||c.index!==Q}function E(T,j,re,Q){const ce={},Y=j.attributes;let K=0;const G=re.getAttributes();for(const F in G)if(G[F].location>=0){let ne=Y[F];ne===void 0&&(F==="instanceMatrix"&&T.instanceMatrix&&(ne=T.instanceMatrix),F==="instanceColor"&&T.instanceColor&&(ne=T.instanceColor));const O={};O.attribute=ne,ne&&ne.data&&(O.data=ne.data),ce[F]=O,K++}c.attributes=ce,c.attributesNum=K,c.index=Q}function w(){const T=c.newAttributes;for(let j=0,re=T.length;j<re;j++)T[j]=0}function v(T){g(T,0)}function g(T,j){const re=c.newAttributes,Q=c.enabledAttributes,ce=c.attributeDivisors;re[T]=1,Q[T]===0&&(s.enableVertexAttribArray(T),Q[T]=1),ce[T]!==j&&(s.vertexAttribDivisor(T,j),ce[T]=j)}function C(){const T=c.newAttributes,j=c.enabledAttributes;for(let re=0,Q=j.length;re<Q;re++)j[re]!==T[re]&&(s.disableVertexAttribArray(re),j[re]=0)}function L(T,j,re,Q,ce,Y,K){K===!0?s.vertexAttribIPointer(T,j,re,ce,Y):s.vertexAttribPointer(T,j,re,Q,ce,Y)}function N(T,j,re,Q){w();const ce=Q.attributes,Y=re.getAttributes(),K=j.defaultAttributeValues;for(const G in Y){const F=Y[G];if(F.location>=0){let ee=ce[G];if(ee===void 0&&(G==="instanceMatrix"&&T.instanceMatrix&&(ee=T.instanceMatrix),G==="instanceColor"&&T.instanceColor&&(ee=T.instanceColor)),ee!==void 0){const ne=ee.normalized,O=ee.itemSize,ae=e.get(ee);if(ae===void 0)continue;const Ae=ae.buffer,se=ae.type,fe=ae.bytesPerElement,Me=se===s.INT||se===s.UNSIGNED_INT||ee.gpuType===tf;if(ee.isInterleavedBufferAttribute){const ye=ee.data,Ce=ye.stride,Ie=ee.offset;if(ye.isInstancedInterleavedBuffer){for(let Ye=0;Ye<F.locationSize;Ye++)g(F.location+Ye,ye.meshPerAttribute);T.isInstancedMesh!==!0&&Q._maxInstanceCount===void 0&&(Q._maxInstanceCount=ye.meshPerAttribute*ye.count)}else for(let Ye=0;Ye<F.locationSize;Ye++)v(F.location+Ye);s.bindBuffer(s.ARRAY_BUFFER,Ae);for(let Ye=0;Ye<F.locationSize;Ye++)L(F.location+Ye,O/F.locationSize,se,ne,Ce*fe,(Ie+O/F.locationSize*Ye)*fe,Me)}else{if(ee.isInstancedBufferAttribute){for(let ye=0;ye<F.locationSize;ye++)g(F.location+ye,ee.meshPerAttribute);T.isInstancedMesh!==!0&&Q._maxInstanceCount===void 0&&(Q._maxInstanceCount=ee.meshPerAttribute*ee.count)}else for(let ye=0;ye<F.locationSize;ye++)v(F.location+ye);s.bindBuffer(s.ARRAY_BUFFER,Ae);for(let ye=0;ye<F.locationSize;ye++)L(F.location+ye,O/F.locationSize,se,ne,O*fe,O/F.locationSize*ye*fe,Me)}}else if(K!==void 0){const ne=K[G];if(ne!==void 0)switch(ne.length){case 2:s.vertexAttrib2fv(F.location,ne);break;case 3:s.vertexAttrib3fv(F.location,ne);break;case 4:s.vertexAttrib4fv(F.location,ne);break;default:s.vertexAttrib1fv(F.location,ne)}}}}C()}function V(){B();for(const T in r){const j=r[T];for(const re in j){const Q=j[re];for(const ce in Q)_(Q[ce].object),delete Q[ce];delete j[re]}delete r[T]}}function D(T){if(r[T.id]===void 0)return;const j=r[T.id];for(const re in j){const Q=j[re];for(const ce in Q)_(Q[ce].object),delete Q[ce];delete j[re]}delete r[T.id]}function U(T){for(const j in r){const re=r[j];if(re[T.id]===void 0)continue;const Q=re[T.id];for(const ce in Q)_(Q[ce].object),delete Q[ce];delete re[T.id]}}function B(){P(),d=!0,c!==o&&(c=o,x(c.object))}function P(){o.geometry=null,o.program=null,o.wireframe=!1}return{setup:f,reset:B,resetDefaultState:P,dispose:V,releaseStatesOfGeometry:D,releaseStatesOfProgram:U,initAttributes:w,enableAttribute:v,disableUnusedAttributes:C}}function tM(s,e,n){let r;function o(x){r=x}function c(x,_){s.drawArrays(r,x,_),n.update(_,r,1)}function d(x,_,S){S!==0&&(s.drawArraysInstanced(r,x,_,S),n.update(_,r,S))}function f(x,_,S){if(S===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(r,x,0,_,0,S);let M=0;for(let E=0;E<S;E++)M+=_[E];n.update(M,r,1)}function p(x,_,S,y){if(S===0)return;const M=e.get("WEBGL_multi_draw");if(M===null)for(let E=0;E<x.length;E++)d(x[E],_[E],y[E]);else{M.multiDrawArraysInstancedWEBGL(r,x,0,_,0,y,0,S);let E=0;for(let w=0;w<S;w++)E+=_[w]*y[w];n.update(E,r,1)}}this.setMode=o,this.render=c,this.renderInstances=d,this.renderMultiDraw=f,this.renderMultiDrawInstances=p}function nM(s,e,n,r){let o;function c(){if(o!==void 0)return o;if(e.has("EXT_texture_filter_anisotropic")===!0){const U=e.get("EXT_texture_filter_anisotropic");o=s.getParameter(U.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else o=0;return o}function d(U){return!(U!==hi&&r.convert(U)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_FORMAT))}function f(U){const B=U===Za&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(U!==qi&&r.convert(U)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_TYPE)&&U!==Gi&&!B)}function p(U){if(U==="highp"){if(s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.HIGH_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.HIGH_FLOAT).precision>0)return"highp";U="mediump"}return U==="mediump"&&s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.MEDIUM_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let x=n.precision!==void 0?n.precision:"highp";const _=p(x);_!==x&&(console.warn("THREE.WebGLRenderer:",x,"not supported, using",_,"instead."),x=_);const S=n.logarithmicDepthBuffer===!0,y=n.reverseDepthBuffer===!0&&e.has("EXT_clip_control"),M=s.getParameter(s.MAX_TEXTURE_IMAGE_UNITS),E=s.getParameter(s.MAX_VERTEX_TEXTURE_IMAGE_UNITS),w=s.getParameter(s.MAX_TEXTURE_SIZE),v=s.getParameter(s.MAX_CUBE_MAP_TEXTURE_SIZE),g=s.getParameter(s.MAX_VERTEX_ATTRIBS),C=s.getParameter(s.MAX_VERTEX_UNIFORM_VECTORS),L=s.getParameter(s.MAX_VARYING_VECTORS),N=s.getParameter(s.MAX_FRAGMENT_UNIFORM_VECTORS),V=E>0,D=s.getParameter(s.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:c,getMaxPrecision:p,textureFormatReadable:d,textureTypeReadable:f,precision:x,logarithmicDepthBuffer:S,reverseDepthBuffer:y,maxTextures:M,maxVertexTextures:E,maxTextureSize:w,maxCubemapSize:v,maxAttributes:g,maxVertexUniforms:C,maxVaryings:L,maxFragmentUniforms:N,vertexTextures:V,maxSamples:D}}function iM(s){const e=this;let n=null,r=0,o=!1,c=!1;const d=new qr,f=new ut,p={value:null,needsUpdate:!1};this.uniform=p,this.numPlanes=0,this.numIntersection=0,this.init=function(S,y){const M=S.length!==0||y||r!==0||o;return o=y,r=S.length,M},this.beginShadows=function(){c=!0,_(null)},this.endShadows=function(){c=!1},this.setGlobalState=function(S,y){n=_(S,y,0)},this.setState=function(S,y,M){const E=S.clippingPlanes,w=S.clipIntersection,v=S.clipShadows,g=s.get(S);if(!o||E===null||E.length===0||c&&!v)c?_(null):x();else{const C=c?0:r,L=C*4;let N=g.clippingState||null;p.value=N,N=_(E,y,L,M);for(let V=0;V!==L;++V)N[V]=n[V];g.clippingState=N,this.numIntersection=w?this.numPlanes:0,this.numPlanes+=C}};function x(){p.value!==n&&(p.value=n,p.needsUpdate=r>0),e.numPlanes=r,e.numIntersection=0}function _(S,y,M,E){const w=S!==null?S.length:0;let v=null;if(w!==0){if(v=p.value,E!==!0||v===null){const g=M+w*4,C=y.matrixWorldInverse;f.getNormalMatrix(C),(v===null||v.length<g)&&(v=new Float32Array(g));for(let L=0,N=M;L!==w;++L,N+=4)d.copy(S[L]).applyMatrix4(C,f),d.normal.toArray(v,N),v[N+3]=d.constant}p.value=v,p.needsUpdate=!0}return e.numPlanes=w,e.numIntersection=0,v}}function rM(s){let e=new WeakMap;function n(d,f){return f===vd?d.mapping=$s:f===_d&&(d.mapping=Ys),d}function r(d){if(d&&d.isTexture){const f=d.mapping;if(f===vd||f===_d)if(e.has(d)){const p=e.get(d).texture;return n(p,d.mapping)}else{const p=d.image;if(p&&p.height>0){const x=new m_(p.height);return x.fromEquirectangularTexture(s,d),e.set(d,x),d.addEventListener("dispose",o),n(x.texture,d.mapping)}else return null}}return d}function o(d){const f=d.target;f.removeEventListener("dispose",o);const p=e.get(f);p!==void 0&&(e.delete(f),p.dispose())}function c(){e=new WeakMap}return{get:r,dispose:c}}class Lg extends Ng{constructor(e=-1,n=1,r=1,o=-1,c=.1,d=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=n,this.top=r,this.bottom=o,this.near=c,this.far=d,this.updateProjectionMatrix()}copy(e,n){return super.copy(e,n),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,n,r,o,c,d){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=n,this.view.offsetX=r,this.view.offsetY=o,this.view.width=c,this.view.height=d,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),n=(this.top-this.bottom)/(2*this.zoom),r=(this.right+this.left)/2,o=(this.top+this.bottom)/2;let c=r-e,d=r+e,f=o+n,p=o-n;if(this.view!==null&&this.view.enabled){const x=(this.right-this.left)/this.view.fullWidth/this.zoom,_=(this.top-this.bottom)/this.view.fullHeight/this.zoom;c+=x*this.view.offsetX,d=c+x*this.view.width,f-=_*this.view.offsetY,p=f-_*this.view.height}this.projectionMatrix.makeOrthographic(c,d,f,p,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const n=super.toJSON(e);return n.object.zoom=this.zoom,n.object.left=this.left,n.object.right=this.right,n.object.top=this.top,n.object.bottom=this.bottom,n.object.near=this.near,n.object.far=this.far,this.view!==null&&(n.object.view=Object.assign({},this.view)),n}}const Bs=4,vm=[.125,.215,.35,.446,.526,.582],Kr=20,Ju=new Lg,_m=new Ct;let ed=null,td=0,nd=0,id=!1;const $r=(1+Math.sqrt(5))/2,Os=1/$r,ym=[new J(-$r,Os,0),new J($r,Os,0),new J(-Os,0,$r),new J(Os,0,$r),new J(0,$r,-Os),new J(0,$r,Os),new J(-1,1,-1),new J(1,1,-1),new J(-1,1,1),new J(1,1,1)];class Sm{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,n=0,r=.1,o=100){ed=this._renderer.getRenderTarget(),td=this._renderer.getActiveCubeFace(),nd=this._renderer.getActiveMipmapLevel(),id=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);const c=this._allocateTargets();return c.depthBuffer=!0,this._sceneToCubeUV(e,r,o,c),n>0&&this._blur(c,0,0,n),this._applyPMREM(c),this._cleanup(c),c}fromEquirectangular(e,n=null){return this._fromTexture(e,n)}fromCubemap(e,n=null){return this._fromTexture(e,n)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=wm(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Em(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(ed,td,nd),this._renderer.xr.enabled=id,e.scissorTest=!1,Rl(e,0,0,e.width,e.height)}_fromTexture(e,n){e.mapping===$s||e.mapping===Ys?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),ed=this._renderer.getRenderTarget(),td=this._renderer.getActiveCubeFace(),nd=this._renderer.getActiveMipmapLevel(),id=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const r=n||this._allocateTargets();return this._textureToCubeUV(e,r),this._applyPMREM(r),this._cleanup(r),r}_allocateTargets(){const e=3*Math.max(this._cubeSize,112),n=4*this._cubeSize,r={magFilter:Mi,minFilter:Mi,generateMipmaps:!1,type:Za,format:hi,colorSpace:ta,depthBuffer:!1},o=Mm(e,n,r);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==n){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Mm(e,n,r);const{_lodMax:c}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=sM(c)),this._blurMaterial=aM(c,e,n)}return o}_compileMaterial(e){const n=new vn(this._lodPlanes[0],e);this._renderer.compile(n,Ju)}_sceneToCubeUV(e,n,r,o){const f=new Vn(90,1,n,r),p=[1,-1,1,1,1,1],x=[1,1,1,-1,-1,-1],_=this._renderer,S=_.autoClear,y=_.toneMapping;_.getClearColor(_m),_.toneMapping=wr,_.autoClear=!1;const M=new Tg({name:"PMREM.Background",side:zn,depthWrite:!1,depthTest:!1}),E=new vn(new no,M);let w=!1;const v=e.background;v?v.isColor&&(M.color.copy(v),e.background=null,w=!0):(M.color.copy(_m),w=!0);for(let g=0;g<6;g++){const C=g%3;C===0?(f.up.set(0,p[g],0),f.lookAt(x[g],0,0)):C===1?(f.up.set(0,0,p[g]),f.lookAt(0,x[g],0)):(f.up.set(0,p[g],0),f.lookAt(0,0,x[g]));const L=this._cubeSize;Rl(o,C*L,g>2?L:0,L,L),_.setRenderTarget(o),w&&_.render(E,f),_.render(e,f)}E.geometry.dispose(),E.material.dispose(),_.toneMapping=y,_.autoClear=S,e.background=v}_textureToCubeUV(e,n){const r=this._renderer,o=e.mapping===$s||e.mapping===Ys;o?(this._cubemapMaterial===null&&(this._cubemapMaterial=wm()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Em());const c=o?this._cubemapMaterial:this._equirectMaterial,d=new vn(this._lodPlanes[0],c),f=c.uniforms;f.envMap.value=e;const p=this._cubeSize;Rl(n,0,0,3*p,2*p),r.setRenderTarget(n),r.render(d,Ju)}_applyPMREM(e){const n=this._renderer,r=n.autoClear;n.autoClear=!1;const o=this._lodPlanes.length;for(let c=1;c<o;c++){const d=Math.sqrt(this._sigmas[c]*this._sigmas[c]-this._sigmas[c-1]*this._sigmas[c-1]),f=ym[(o-c-1)%ym.length];this._blur(e,c-1,c,d,f)}n.autoClear=r}_blur(e,n,r,o,c){const d=this._pingPongRenderTarget;this._halfBlur(e,d,n,r,o,"latitudinal",c),this._halfBlur(d,e,r,r,o,"longitudinal",c)}_halfBlur(e,n,r,o,c,d,f){const p=this._renderer,x=this._blurMaterial;d!=="latitudinal"&&d!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const _=3,S=new vn(this._lodPlanes[o],x),y=x.uniforms,M=this._sizeLods[r]-1,E=isFinite(c)?Math.PI/(2*M):2*Math.PI/(2*Kr-1),w=c/E,v=isFinite(c)?1+Math.floor(_*w):Kr;v>Kr&&console.warn(`sigmaRadians, ${c}, is too large and will clip, as it requested ${v} samples when the maximum is set to ${Kr}`);const g=[];let C=0;for(let U=0;U<Kr;++U){const B=U/w,P=Math.exp(-B*B/2);g.push(P),U===0?C+=P:U<v&&(C+=2*P)}for(let U=0;U<g.length;U++)g[U]=g[U]/C;y.envMap.value=e.texture,y.samples.value=v,y.weights.value=g,y.latitudinal.value=d==="latitudinal",f&&(y.poleAxis.value=f);const{_lodMax:L}=this;y.dTheta.value=E,y.mipInt.value=L-r;const N=this._sizeLods[o],V=3*N*(o>L-Bs?o-L+Bs:0),D=4*(this._cubeSize-N);Rl(n,V,D,3*N,2*N),p.setRenderTarget(n),p.render(S,Ju)}}function sM(s){const e=[],n=[],r=[];let o=s;const c=s-Bs+1+vm.length;for(let d=0;d<c;d++){const f=Math.pow(2,o);n.push(f);let p=1/f;d>s-Bs?p=vm[d-s+Bs-1]:d===0&&(p=0),r.push(p);const x=1/(f-2),_=-x,S=1+x,y=[_,_,S,_,S,S,_,_,S,S,_,S],M=6,E=6,w=3,v=2,g=1,C=new Float32Array(w*E*M),L=new Float32Array(v*E*M),N=new Float32Array(g*E*M);for(let D=0;D<M;D++){const U=D%3*2/3-1,B=D>2?0:-1,P=[U,B,0,U+2/3,B,0,U+2/3,B+1,0,U,B,0,U+2/3,B+1,0,U,B+1,0];C.set(P,w*E*D),L.set(y,v*E*D);const T=[D,D,D,D,D,D];N.set(T,g*E*D)}const V=new $i;V.setAttribute("position",new Ei(C,w)),V.setAttribute("uv",new Ei(L,v)),V.setAttribute("faceIndex",new Ei(N,g)),e.push(V),o>Bs&&o--}return{lodPlanes:e,sizeLods:n,sigmas:r}}function Mm(s,e,n){const r=new ts(s,e,n);return r.texture.mapping=Vl,r.texture.name="PMREM.cubeUv",r.scissorTest=!0,r}function Rl(s,e,n,r,o){s.viewport.set(e,n,r,o),s.scissor.set(e,n,r,o)}function aM(s,e,n){const r=new Float32Array(Kr),o=new J(0,1,0);return new Tr({name:"SphericalGaussianBlur",defines:{n:Kr,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/n,CUBEUV_MAX_MIP:`${s}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:r},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:o}},vertexShader:uf(),fragmentShader:`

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
		`,blending:Er,depthTest:!1,depthWrite:!1})}function Em(){return new Tr({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:uf(),fragmentShader:`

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
		`,blending:Er,depthTest:!1,depthWrite:!1})}function wm(){return new Tr({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:uf(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Er,depthTest:!1,depthWrite:!1})}function uf(){return`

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
	`}function oM(s){let e=new WeakMap,n=null;function r(f){if(f&&f.isTexture){const p=f.mapping,x=p===vd||p===_d,_=p===$s||p===Ys;if(x||_){let S=e.get(f);const y=S!==void 0?S.texture.pmremVersion:0;if(f.isRenderTargetTexture&&f.pmremVersion!==y)return n===null&&(n=new Sm(s)),S=x?n.fromEquirectangular(f,S):n.fromCubemap(f,S),S.texture.pmremVersion=f.pmremVersion,e.set(f,S),S.texture;if(S!==void 0)return S.texture;{const M=f.image;return x&&M&&M.height>0||_&&M&&o(M)?(n===null&&(n=new Sm(s)),S=x?n.fromEquirectangular(f):n.fromCubemap(f),S.texture.pmremVersion=f.pmremVersion,e.set(f,S),f.addEventListener("dispose",c),S.texture):null}}}return f}function o(f){let p=0;const x=6;for(let _=0;_<x;_++)f[_]!==void 0&&p++;return p===x}function c(f){const p=f.target;p.removeEventListener("dispose",c);const x=e.get(p);x!==void 0&&(e.delete(p),x.dispose())}function d(){e=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:r,dispose:d}}function lM(s){const e={};function n(r){if(e[r]!==void 0)return e[r];let o;switch(r){case"WEBGL_depth_texture":o=s.getExtension("WEBGL_depth_texture")||s.getExtension("MOZ_WEBGL_depth_texture")||s.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":o=s.getExtension("EXT_texture_filter_anisotropic")||s.getExtension("MOZ_EXT_texture_filter_anisotropic")||s.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":o=s.getExtension("WEBGL_compressed_texture_s3tc")||s.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||s.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":o=s.getExtension("WEBGL_compressed_texture_pvrtc")||s.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:o=s.getExtension(r)}return e[r]=o,o}return{has:function(r){return n(r)!==null},init:function(){n("EXT_color_buffer_float"),n("WEBGL_clip_cull_distance"),n("OES_texture_float_linear"),n("EXT_color_buffer_half_float"),n("WEBGL_multisampled_render_to_texture"),n("WEBGL_render_shared_exponent")},get:function(r){const o=n(r);return o===null&&Va("THREE.WebGLRenderer: "+r+" extension not supported."),o}}}function cM(s,e,n,r){const o={},c=new WeakMap;function d(S){const y=S.target;y.index!==null&&e.remove(y.index);for(const E in y.attributes)e.remove(y.attributes[E]);for(const E in y.morphAttributes){const w=y.morphAttributes[E];for(let v=0,g=w.length;v<g;v++)e.remove(w[v])}y.removeEventListener("dispose",d),delete o[y.id];const M=c.get(y);M&&(e.remove(M),c.delete(y)),r.releaseStatesOfGeometry(y),y.isInstancedBufferGeometry===!0&&delete y._maxInstanceCount,n.memory.geometries--}function f(S,y){return o[y.id]===!0||(y.addEventListener("dispose",d),o[y.id]=!0,n.memory.geometries++),y}function p(S){const y=S.attributes;for(const E in y)e.update(y[E],s.ARRAY_BUFFER);const M=S.morphAttributes;for(const E in M){const w=M[E];for(let v=0,g=w.length;v<g;v++)e.update(w[v],s.ARRAY_BUFFER)}}function x(S){const y=[],M=S.index,E=S.attributes.position;let w=0;if(M!==null){const C=M.array;w=M.version;for(let L=0,N=C.length;L<N;L+=3){const V=C[L+0],D=C[L+1],U=C[L+2];y.push(V,D,D,U,U,V)}}else if(E!==void 0){const C=E.array;w=E.version;for(let L=0,N=C.length/3-1;L<N;L+=3){const V=L+0,D=L+1,U=L+2;y.push(V,D,D,U,U,V)}}else return;const v=new(Sg(y)?Cg:Ag)(y,1);v.version=w;const g=c.get(S);g&&e.remove(g),c.set(S,v)}function _(S){const y=c.get(S);if(y){const M=S.index;M!==null&&y.version<M.version&&x(S)}else x(S);return c.get(S)}return{get:f,update:p,getWireframeAttribute:_}}function uM(s,e,n){let r;function o(y){r=y}let c,d;function f(y){c=y.type,d=y.bytesPerElement}function p(y,M){s.drawElements(r,M,c,y*d),n.update(M,r,1)}function x(y,M,E){E!==0&&(s.drawElementsInstanced(r,M,c,y*d,E),n.update(M,r,E))}function _(y,M,E){if(E===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(r,M,0,c,y,0,E);let v=0;for(let g=0;g<E;g++)v+=M[g];n.update(v,r,1)}function S(y,M,E,w){if(E===0)return;const v=e.get("WEBGL_multi_draw");if(v===null)for(let g=0;g<y.length;g++)x(y[g]/d,M[g],w[g]);else{v.multiDrawElementsInstancedWEBGL(r,M,0,c,y,0,w,0,E);let g=0;for(let C=0;C<E;C++)g+=M[C]*w[C];n.update(g,r,1)}}this.setMode=o,this.setIndex=f,this.render=p,this.renderInstances=x,this.renderMultiDraw=_,this.renderMultiDrawInstances=S}function dM(s){const e={geometries:0,textures:0},n={frame:0,calls:0,triangles:0,points:0,lines:0};function r(c,d,f){switch(n.calls++,d){case s.TRIANGLES:n.triangles+=f*(c/3);break;case s.LINES:n.lines+=f*(c/2);break;case s.LINE_STRIP:n.lines+=f*(c-1);break;case s.LINE_LOOP:n.lines+=f*c;break;case s.POINTS:n.points+=f*c;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",d);break}}function o(){n.calls=0,n.triangles=0,n.points=0,n.lines=0}return{memory:e,render:n,programs:null,autoReset:!0,reset:o,update:r}}function fM(s,e,n){const r=new WeakMap,o=new zt;function c(d,f,p){const x=d.morphTargetInfluences,_=f.morphAttributes.position||f.morphAttributes.normal||f.morphAttributes.color,S=_!==void 0?_.length:0;let y=r.get(f);if(y===void 0||y.count!==S){let T=function(){B.dispose(),r.delete(f),f.removeEventListener("dispose",T)};var M=T;y!==void 0&&y.texture.dispose();const E=f.morphAttributes.position!==void 0,w=f.morphAttributes.normal!==void 0,v=f.morphAttributes.color!==void 0,g=f.morphAttributes.position||[],C=f.morphAttributes.normal||[],L=f.morphAttributes.color||[];let N=0;E===!0&&(N=1),w===!0&&(N=2),v===!0&&(N=3);let V=f.attributes.position.count*N,D=1;V>e.maxTextureSize&&(D=Math.ceil(V/e.maxTextureSize),V=e.maxTextureSize);const U=new Float32Array(V*D*4*S),B=new Eg(U,V,D,S);B.type=Gi,B.needsUpdate=!0;const P=N*4;for(let j=0;j<S;j++){const re=g[j],Q=C[j],ce=L[j],Y=V*D*4*j;for(let K=0;K<re.count;K++){const G=K*P;E===!0&&(o.fromBufferAttribute(re,K),U[Y+G+0]=o.x,U[Y+G+1]=o.y,U[Y+G+2]=o.z,U[Y+G+3]=0),w===!0&&(o.fromBufferAttribute(Q,K),U[Y+G+4]=o.x,U[Y+G+5]=o.y,U[Y+G+6]=o.z,U[Y+G+7]=0),v===!0&&(o.fromBufferAttribute(ce,K),U[Y+G+8]=o.x,U[Y+G+9]=o.y,U[Y+G+10]=o.z,U[Y+G+11]=ce.itemSize===4?o.w:1)}}y={count:S,texture:B,size:new Tt(V,D)},r.set(f,y),f.addEventListener("dispose",T)}if(d.isInstancedMesh===!0&&d.morphTexture!==null)p.getUniforms().setValue(s,"morphTexture",d.morphTexture,n);else{let E=0;for(let v=0;v<x.length;v++)E+=x[v];const w=f.morphTargetsRelative?1:1-E;p.getUniforms().setValue(s,"morphTargetBaseInfluence",w),p.getUniforms().setValue(s,"morphTargetInfluences",x)}p.getUniforms().setValue(s,"morphTargetsTexture",y.texture,n),p.getUniforms().setValue(s,"morphTargetsTextureSize",y.size)}return{update:c}}function hM(s,e,n,r){let o=new WeakMap;function c(p){const x=r.render.frame,_=p.geometry,S=e.get(p,_);if(o.get(S)!==x&&(e.update(S),o.set(S,x)),p.isInstancedMesh&&(p.hasEventListener("dispose",f)===!1&&p.addEventListener("dispose",f),o.get(p)!==x&&(n.update(p.instanceMatrix,s.ARRAY_BUFFER),p.instanceColor!==null&&n.update(p.instanceColor,s.ARRAY_BUFFER),o.set(p,x))),p.isSkinnedMesh){const y=p.skeleton;o.get(y)!==x&&(y.update(),o.set(y,x))}return S}function d(){o=new WeakMap}function f(p){const x=p.target;x.removeEventListener("dispose",f),n.remove(x.instanceMatrix),x.instanceColor!==null&&n.remove(x.instanceColor)}return{update:c,dispose:d}}class Ig extends Un{constructor(e,n,r,o,c,d,f,p,x,_=Vs){if(_!==Vs&&_!==Zs)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");r===void 0&&_===Vs&&(r=es),r===void 0&&_===Zs&&(r=Ks),super(null,o,c,d,f,p,_,r,x),this.isDepthTexture=!0,this.image={width:e,height:n},this.magFilter=f!==void 0?f:pi,this.minFilter=p!==void 0?p:pi,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.compareFunction=e.compareFunction,this}toJSON(e){const n=super.toJSON(e);return this.compareFunction!==null&&(n.compareFunction=this.compareFunction),n}}const zg=new Un,bm=new Ig(1,1),Ug=new Eg,kg=new Qv,Fg=new Pg,Tm=[],Am=[],Cm=new Float32Array(16),Rm=new Float32Array(9),Nm=new Float32Array(4);function ia(s,e,n){const r=s[0];if(r<=0||r>0)return s;const o=e*n;let c=Tm[o];if(c===void 0&&(c=new Float32Array(o),Tm[o]=c),e!==0){r.toArray(c,0);for(let d=1,f=0;d!==e;++d)f+=n,s[d].toArray(c,f)}return c}function en(s,e){if(s.length!==e.length)return!1;for(let n=0,r=s.length;n<r;n++)if(s[n]!==e[n])return!1;return!0}function tn(s,e){for(let n=0,r=e.length;n<r;n++)s[n]=e[n]}function Xl(s,e){let n=Am[e];n===void 0&&(n=new Int32Array(e),Am[e]=n);for(let r=0;r!==e;++r)n[r]=s.allocateTextureUnit();return n}function pM(s,e){const n=this.cache;n[0]!==e&&(s.uniform1f(this.addr,e),n[0]=e)}function mM(s,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y)&&(s.uniform2f(this.addr,e.x,e.y),n[0]=e.x,n[1]=e.y);else{if(en(n,e))return;s.uniform2fv(this.addr,e),tn(n,e)}}function gM(s,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z)&&(s.uniform3f(this.addr,e.x,e.y,e.z),n[0]=e.x,n[1]=e.y,n[2]=e.z);else if(e.r!==void 0)(n[0]!==e.r||n[1]!==e.g||n[2]!==e.b)&&(s.uniform3f(this.addr,e.r,e.g,e.b),n[0]=e.r,n[1]=e.g,n[2]=e.b);else{if(en(n,e))return;s.uniform3fv(this.addr,e),tn(n,e)}}function xM(s,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z||n[3]!==e.w)&&(s.uniform4f(this.addr,e.x,e.y,e.z,e.w),n[0]=e.x,n[1]=e.y,n[2]=e.z,n[3]=e.w);else{if(en(n,e))return;s.uniform4fv(this.addr,e),tn(n,e)}}function vM(s,e){const n=this.cache,r=e.elements;if(r===void 0){if(en(n,e))return;s.uniformMatrix2fv(this.addr,!1,e),tn(n,e)}else{if(en(n,r))return;Nm.set(r),s.uniformMatrix2fv(this.addr,!1,Nm),tn(n,r)}}function _M(s,e){const n=this.cache,r=e.elements;if(r===void 0){if(en(n,e))return;s.uniformMatrix3fv(this.addr,!1,e),tn(n,e)}else{if(en(n,r))return;Rm.set(r),s.uniformMatrix3fv(this.addr,!1,Rm),tn(n,r)}}function yM(s,e){const n=this.cache,r=e.elements;if(r===void 0){if(en(n,e))return;s.uniformMatrix4fv(this.addr,!1,e),tn(n,e)}else{if(en(n,r))return;Cm.set(r),s.uniformMatrix4fv(this.addr,!1,Cm),tn(n,r)}}function SM(s,e){const n=this.cache;n[0]!==e&&(s.uniform1i(this.addr,e),n[0]=e)}function MM(s,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y)&&(s.uniform2i(this.addr,e.x,e.y),n[0]=e.x,n[1]=e.y);else{if(en(n,e))return;s.uniform2iv(this.addr,e),tn(n,e)}}function EM(s,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z)&&(s.uniform3i(this.addr,e.x,e.y,e.z),n[0]=e.x,n[1]=e.y,n[2]=e.z);else{if(en(n,e))return;s.uniform3iv(this.addr,e),tn(n,e)}}function wM(s,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z||n[3]!==e.w)&&(s.uniform4i(this.addr,e.x,e.y,e.z,e.w),n[0]=e.x,n[1]=e.y,n[2]=e.z,n[3]=e.w);else{if(en(n,e))return;s.uniform4iv(this.addr,e),tn(n,e)}}function bM(s,e){const n=this.cache;n[0]!==e&&(s.uniform1ui(this.addr,e),n[0]=e)}function TM(s,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y)&&(s.uniform2ui(this.addr,e.x,e.y),n[0]=e.x,n[1]=e.y);else{if(en(n,e))return;s.uniform2uiv(this.addr,e),tn(n,e)}}function AM(s,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z)&&(s.uniform3ui(this.addr,e.x,e.y,e.z),n[0]=e.x,n[1]=e.y,n[2]=e.z);else{if(en(n,e))return;s.uniform3uiv(this.addr,e),tn(n,e)}}function CM(s,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z||n[3]!==e.w)&&(s.uniform4ui(this.addr,e.x,e.y,e.z,e.w),n[0]=e.x,n[1]=e.y,n[2]=e.z,n[3]=e.w);else{if(en(n,e))return;s.uniform4uiv(this.addr,e),tn(n,e)}}function RM(s,e,n){const r=this.cache,o=n.allocateTextureUnit();r[0]!==o&&(s.uniform1i(this.addr,o),r[0]=o);let c;this.type===s.SAMPLER_2D_SHADOW?(bm.compareFunction=yg,c=bm):c=zg,n.setTexture2D(e||c,o)}function NM(s,e,n){const r=this.cache,o=n.allocateTextureUnit();r[0]!==o&&(s.uniform1i(this.addr,o),r[0]=o),n.setTexture3D(e||kg,o)}function PM(s,e,n){const r=this.cache,o=n.allocateTextureUnit();r[0]!==o&&(s.uniform1i(this.addr,o),r[0]=o),n.setTextureCube(e||Fg,o)}function DM(s,e,n){const r=this.cache,o=n.allocateTextureUnit();r[0]!==o&&(s.uniform1i(this.addr,o),r[0]=o),n.setTexture2DArray(e||Ug,o)}function LM(s){switch(s){case 5126:return pM;case 35664:return mM;case 35665:return gM;case 35666:return xM;case 35674:return vM;case 35675:return _M;case 35676:return yM;case 5124:case 35670:return SM;case 35667:case 35671:return MM;case 35668:case 35672:return EM;case 35669:case 35673:return wM;case 5125:return bM;case 36294:return TM;case 36295:return AM;case 36296:return CM;case 35678:case 36198:case 36298:case 36306:case 35682:return RM;case 35679:case 36299:case 36307:return NM;case 35680:case 36300:case 36308:case 36293:return PM;case 36289:case 36303:case 36311:case 36292:return DM}}function IM(s,e){s.uniform1fv(this.addr,e)}function zM(s,e){const n=ia(e,this.size,2);s.uniform2fv(this.addr,n)}function UM(s,e){const n=ia(e,this.size,3);s.uniform3fv(this.addr,n)}function kM(s,e){const n=ia(e,this.size,4);s.uniform4fv(this.addr,n)}function FM(s,e){const n=ia(e,this.size,4);s.uniformMatrix2fv(this.addr,!1,n)}function OM(s,e){const n=ia(e,this.size,9);s.uniformMatrix3fv(this.addr,!1,n)}function BM(s,e){const n=ia(e,this.size,16);s.uniformMatrix4fv(this.addr,!1,n)}function jM(s,e){s.uniform1iv(this.addr,e)}function HM(s,e){s.uniform2iv(this.addr,e)}function VM(s,e){s.uniform3iv(this.addr,e)}function GM(s,e){s.uniform4iv(this.addr,e)}function WM(s,e){s.uniform1uiv(this.addr,e)}function XM(s,e){s.uniform2uiv(this.addr,e)}function qM(s,e){s.uniform3uiv(this.addr,e)}function $M(s,e){s.uniform4uiv(this.addr,e)}function YM(s,e,n){const r=this.cache,o=e.length,c=Xl(n,o);en(r,c)||(s.uniform1iv(this.addr,c),tn(r,c));for(let d=0;d!==o;++d)n.setTexture2D(e[d]||zg,c[d])}function KM(s,e,n){const r=this.cache,o=e.length,c=Xl(n,o);en(r,c)||(s.uniform1iv(this.addr,c),tn(r,c));for(let d=0;d!==o;++d)n.setTexture3D(e[d]||kg,c[d])}function ZM(s,e,n){const r=this.cache,o=e.length,c=Xl(n,o);en(r,c)||(s.uniform1iv(this.addr,c),tn(r,c));for(let d=0;d!==o;++d)n.setTextureCube(e[d]||Fg,c[d])}function QM(s,e,n){const r=this.cache,o=e.length,c=Xl(n,o);en(r,c)||(s.uniform1iv(this.addr,c),tn(r,c));for(let d=0;d!==o;++d)n.setTexture2DArray(e[d]||Ug,c[d])}function JM(s){switch(s){case 5126:return IM;case 35664:return zM;case 35665:return UM;case 35666:return kM;case 35674:return FM;case 35675:return OM;case 35676:return BM;case 5124:case 35670:return jM;case 35667:case 35671:return HM;case 35668:case 35672:return VM;case 35669:case 35673:return GM;case 5125:return WM;case 36294:return XM;case 36295:return qM;case 36296:return $M;case 35678:case 36198:case 36298:case 36306:case 35682:return YM;case 35679:case 36299:case 36307:return KM;case 35680:case 36300:case 36308:case 36293:return ZM;case 36289:case 36303:case 36311:case 36292:return QM}}class e1{constructor(e,n,r){this.id=e,this.addr=r,this.cache=[],this.type=n.type,this.setValue=LM(n.type)}}class t1{constructor(e,n,r){this.id=e,this.addr=r,this.cache=[],this.type=n.type,this.size=n.size,this.setValue=JM(n.type)}}class n1{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,n,r){const o=this.seq;for(let c=0,d=o.length;c!==d;++c){const f=o[c];f.setValue(e,n[f.id],r)}}}const rd=/(\w+)(\])?(\[|\.)?/g;function Pm(s,e){s.seq.push(e),s.map[e.id]=e}function i1(s,e,n){const r=s.name,o=r.length;for(rd.lastIndex=0;;){const c=rd.exec(r),d=rd.lastIndex;let f=c[1];const p=c[2]==="]",x=c[3];if(p&&(f=f|0),x===void 0||x==="["&&d+2===o){Pm(n,x===void 0?new e1(f,s,e):new t1(f,s,e));break}else{let S=n.map[f];S===void 0&&(S=new n1(f),Pm(n,S)),n=S}}}class kl{constructor(e,n){this.seq=[],this.map={};const r=e.getProgramParameter(n,e.ACTIVE_UNIFORMS);for(let o=0;o<r;++o){const c=e.getActiveUniform(n,o),d=e.getUniformLocation(n,c.name);i1(c,d,this)}}setValue(e,n,r,o){const c=this.map[n];c!==void 0&&c.setValue(e,r,o)}setOptional(e,n,r){const o=n[r];o!==void 0&&this.setValue(e,r,o)}static upload(e,n,r,o){for(let c=0,d=n.length;c!==d;++c){const f=n[c],p=r[f.id];p.needsUpdate!==!1&&f.setValue(e,p.value,o)}}static seqWithValue(e,n){const r=[];for(let o=0,c=e.length;o!==c;++o){const d=e[o];d.id in n&&r.push(d)}return r}}function Dm(s,e,n){const r=s.createShader(e);return s.shaderSource(r,n),s.compileShader(r),r}const r1=37297;let s1=0;function a1(s,e){const n=s.split(`
`),r=[],o=Math.max(e-6,0),c=Math.min(e+6,n.length);for(let d=o;d<c;d++){const f=d+1;r.push(`${f===e?">":" "} ${f}: ${n[d]}`)}return r.join(`
`)}const Lm=new ut;function o1(s){Mt._getMatrix(Lm,Mt.workingColorSpace,s);const e=`mat3( ${Lm.elements.map(n=>n.toFixed(4))} )`;switch(Mt.getTransfer(s)){case Gl:return[e,"LinearTransferOETF"];case It:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",s),[e,"LinearTransferOETF"]}}function Im(s,e,n){const r=s.getShaderParameter(e,s.COMPILE_STATUS),o=s.getShaderInfoLog(e).trim();if(r&&o==="")return"";const c=/ERROR: 0:(\d+)/.exec(o);if(c){const d=parseInt(c[1]);return n.toUpperCase()+`

`+o+`

`+a1(s.getShaderSource(e),d)}else return o}function l1(s,e){const n=o1(e);return[`vec4 ${s}( vec4 value ) {`,`	return ${n[1]}( vec4( value.rgb * ${n[0]}, value.a ) );`,"}"].join(`
`)}function c1(s,e){let n;switch(e){case Tv:n="Linear";break;case Av:n="Reinhard";break;case Cv:n="Cineon";break;case og:n="ACESFilmic";break;case Nv:n="AgX";break;case Pv:n="Neutral";break;case Rv:n="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),n="Linear"}return"vec3 "+s+"( vec3 color ) { return "+n+"ToneMapping( color ); }"}const Nl=new J;function u1(){Mt.getLuminanceCoefficients(Nl);const s=Nl.x.toFixed(4),e=Nl.y.toFixed(4),n=Nl.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${s}, ${e}, ${n} );`,"	return dot( weights, rgb );","}"].join(`
`)}function d1(s){return[s.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",s.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Ga).join(`
`)}function f1(s){const e=[];for(const n in s){const r=s[n];r!==!1&&e.push("#define "+n+" "+r)}return e.join(`
`)}function h1(s,e){const n={},r=s.getProgramParameter(e,s.ACTIVE_ATTRIBUTES);for(let o=0;o<r;o++){const c=s.getActiveAttrib(e,o),d=c.name;let f=1;c.type===s.FLOAT_MAT2&&(f=2),c.type===s.FLOAT_MAT3&&(f=3),c.type===s.FLOAT_MAT4&&(f=4),n[d]={type:c.type,location:s.getAttribLocation(e,d),locationSize:f}}return n}function Ga(s){return s!==""}function zm(s,e){const n=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return s.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,n).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function Um(s,e){return s.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const p1=/^[ \t]*#include +<([\w\d./]+)>/gm;function Yd(s){return s.replace(p1,g1)}const m1=new Map;function g1(s,e){let n=dt[e];if(n===void 0){const r=m1.get(e);if(r!==void 0)n=dt[r],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,r);else throw new Error("Can not resolve #include <"+e+">")}return Yd(n)}const x1=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function km(s){return s.replace(x1,v1)}function v1(s,e,n,r){let o="";for(let c=parseInt(e);c<parseInt(n);c++)o+=r.replace(/\[\s*i\s*\]/g,"[ "+c+" ]").replace(/UNROLLED_LOOP_INDEX/g,c);return o}function Fm(s){let e=`precision ${s.precision} float;
	precision ${s.precision} int;
	precision ${s.precision} sampler2D;
	precision ${s.precision} samplerCube;
	precision ${s.precision} sampler3D;
	precision ${s.precision} sampler2DArray;
	precision ${s.precision} sampler2DShadow;
	precision ${s.precision} samplerCubeShadow;
	precision ${s.precision} sampler2DArrayShadow;
	precision ${s.precision} isampler2D;
	precision ${s.precision} isampler3D;
	precision ${s.precision} isamplerCube;
	precision ${s.precision} isampler2DArray;
	precision ${s.precision} usampler2D;
	precision ${s.precision} usampler3D;
	precision ${s.precision} usamplerCube;
	precision ${s.precision} usampler2DArray;
	`;return s.precision==="highp"?e+=`
#define HIGH_PRECISION`:s.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:s.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}function _1(s){let e="SHADOWMAP_TYPE_BASIC";return s.shadowMapType===sg?e="SHADOWMAP_TYPE_PCF":s.shadowMapType===sv?e="SHADOWMAP_TYPE_PCF_SOFT":s.shadowMapType===Hi&&(e="SHADOWMAP_TYPE_VSM"),e}function y1(s){let e="ENVMAP_TYPE_CUBE";if(s.envMap)switch(s.envMapMode){case $s:case Ys:e="ENVMAP_TYPE_CUBE";break;case Vl:e="ENVMAP_TYPE_CUBE_UV";break}return e}function S1(s){let e="ENVMAP_MODE_REFLECTION";if(s.envMap)switch(s.envMapMode){case Ys:e="ENVMAP_MODE_REFRACTION";break}return e}function M1(s){let e="ENVMAP_BLENDING_NONE";if(s.envMap)switch(s.combine){case ag:e="ENVMAP_BLENDING_MULTIPLY";break;case wv:e="ENVMAP_BLENDING_MIX";break;case bv:e="ENVMAP_BLENDING_ADD";break}return e}function E1(s){const e=s.envMapCubeUVHeight;if(e===null)return null;const n=Math.log2(e)-2,r=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,n),112)),texelHeight:r,maxMip:n}}function w1(s,e,n,r){const o=s.getContext(),c=n.defines;let d=n.vertexShader,f=n.fragmentShader;const p=_1(n),x=y1(n),_=S1(n),S=M1(n),y=E1(n),M=d1(n),E=f1(c),w=o.createProgram();let v,g,C=n.glslVersion?"#version "+n.glslVersion+`
`:"";n.isRawShaderMaterial?(v=["#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,E].filter(Ga).join(`
`),v.length>0&&(v+=`
`),g=["#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,E].filter(Ga).join(`
`),g.length>0&&(g+=`
`)):(v=[Fm(n),"#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,E,n.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",n.batching?"#define USE_BATCHING":"",n.batchingColor?"#define USE_BATCHING_COLOR":"",n.instancing?"#define USE_INSTANCING":"",n.instancingColor?"#define USE_INSTANCING_COLOR":"",n.instancingMorph?"#define USE_INSTANCING_MORPH":"",n.useFog&&n.fog?"#define USE_FOG":"",n.useFog&&n.fogExp2?"#define FOG_EXP2":"",n.map?"#define USE_MAP":"",n.envMap?"#define USE_ENVMAP":"",n.envMap?"#define "+_:"",n.lightMap?"#define USE_LIGHTMAP":"",n.aoMap?"#define USE_AOMAP":"",n.bumpMap?"#define USE_BUMPMAP":"",n.normalMap?"#define USE_NORMALMAP":"",n.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",n.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",n.displacementMap?"#define USE_DISPLACEMENTMAP":"",n.emissiveMap?"#define USE_EMISSIVEMAP":"",n.anisotropy?"#define USE_ANISOTROPY":"",n.anisotropyMap?"#define USE_ANISOTROPYMAP":"",n.clearcoatMap?"#define USE_CLEARCOATMAP":"",n.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",n.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",n.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",n.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",n.specularMap?"#define USE_SPECULARMAP":"",n.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",n.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",n.roughnessMap?"#define USE_ROUGHNESSMAP":"",n.metalnessMap?"#define USE_METALNESSMAP":"",n.alphaMap?"#define USE_ALPHAMAP":"",n.alphaHash?"#define USE_ALPHAHASH":"",n.transmission?"#define USE_TRANSMISSION":"",n.transmissionMap?"#define USE_TRANSMISSIONMAP":"",n.thicknessMap?"#define USE_THICKNESSMAP":"",n.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",n.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",n.mapUv?"#define MAP_UV "+n.mapUv:"",n.alphaMapUv?"#define ALPHAMAP_UV "+n.alphaMapUv:"",n.lightMapUv?"#define LIGHTMAP_UV "+n.lightMapUv:"",n.aoMapUv?"#define AOMAP_UV "+n.aoMapUv:"",n.emissiveMapUv?"#define EMISSIVEMAP_UV "+n.emissiveMapUv:"",n.bumpMapUv?"#define BUMPMAP_UV "+n.bumpMapUv:"",n.normalMapUv?"#define NORMALMAP_UV "+n.normalMapUv:"",n.displacementMapUv?"#define DISPLACEMENTMAP_UV "+n.displacementMapUv:"",n.metalnessMapUv?"#define METALNESSMAP_UV "+n.metalnessMapUv:"",n.roughnessMapUv?"#define ROUGHNESSMAP_UV "+n.roughnessMapUv:"",n.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+n.anisotropyMapUv:"",n.clearcoatMapUv?"#define CLEARCOATMAP_UV "+n.clearcoatMapUv:"",n.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+n.clearcoatNormalMapUv:"",n.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+n.clearcoatRoughnessMapUv:"",n.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+n.iridescenceMapUv:"",n.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+n.iridescenceThicknessMapUv:"",n.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+n.sheenColorMapUv:"",n.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+n.sheenRoughnessMapUv:"",n.specularMapUv?"#define SPECULARMAP_UV "+n.specularMapUv:"",n.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+n.specularColorMapUv:"",n.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+n.specularIntensityMapUv:"",n.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+n.transmissionMapUv:"",n.thicknessMapUv?"#define THICKNESSMAP_UV "+n.thicknessMapUv:"",n.vertexTangents&&n.flatShading===!1?"#define USE_TANGENT":"",n.vertexColors?"#define USE_COLOR":"",n.vertexAlphas?"#define USE_COLOR_ALPHA":"",n.vertexUv1s?"#define USE_UV1":"",n.vertexUv2s?"#define USE_UV2":"",n.vertexUv3s?"#define USE_UV3":"",n.pointsUvs?"#define USE_POINTS_UV":"",n.flatShading?"#define FLAT_SHADED":"",n.skinning?"#define USE_SKINNING":"",n.morphTargets?"#define USE_MORPHTARGETS":"",n.morphNormals&&n.flatShading===!1?"#define USE_MORPHNORMALS":"",n.morphColors?"#define USE_MORPHCOLORS":"",n.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+n.morphTextureStride:"",n.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+n.morphTargetsCount:"",n.doubleSided?"#define DOUBLE_SIDED":"",n.flipSided?"#define FLIP_SIDED":"",n.shadowMapEnabled?"#define USE_SHADOWMAP":"",n.shadowMapEnabled?"#define "+p:"",n.sizeAttenuation?"#define USE_SIZEATTENUATION":"",n.numLightProbes>0?"#define USE_LIGHT_PROBES":"",n.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",n.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Ga).join(`
`),g=[Fm(n),"#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,E,n.useFog&&n.fog?"#define USE_FOG":"",n.useFog&&n.fogExp2?"#define FOG_EXP2":"",n.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",n.map?"#define USE_MAP":"",n.matcap?"#define USE_MATCAP":"",n.envMap?"#define USE_ENVMAP":"",n.envMap?"#define "+x:"",n.envMap?"#define "+_:"",n.envMap?"#define "+S:"",y?"#define CUBEUV_TEXEL_WIDTH "+y.texelWidth:"",y?"#define CUBEUV_TEXEL_HEIGHT "+y.texelHeight:"",y?"#define CUBEUV_MAX_MIP "+y.maxMip+".0":"",n.lightMap?"#define USE_LIGHTMAP":"",n.aoMap?"#define USE_AOMAP":"",n.bumpMap?"#define USE_BUMPMAP":"",n.normalMap?"#define USE_NORMALMAP":"",n.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",n.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",n.emissiveMap?"#define USE_EMISSIVEMAP":"",n.anisotropy?"#define USE_ANISOTROPY":"",n.anisotropyMap?"#define USE_ANISOTROPYMAP":"",n.clearcoat?"#define USE_CLEARCOAT":"",n.clearcoatMap?"#define USE_CLEARCOATMAP":"",n.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",n.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",n.dispersion?"#define USE_DISPERSION":"",n.iridescence?"#define USE_IRIDESCENCE":"",n.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",n.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",n.specularMap?"#define USE_SPECULARMAP":"",n.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",n.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",n.roughnessMap?"#define USE_ROUGHNESSMAP":"",n.metalnessMap?"#define USE_METALNESSMAP":"",n.alphaMap?"#define USE_ALPHAMAP":"",n.alphaTest?"#define USE_ALPHATEST":"",n.alphaHash?"#define USE_ALPHAHASH":"",n.sheen?"#define USE_SHEEN":"",n.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",n.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",n.transmission?"#define USE_TRANSMISSION":"",n.transmissionMap?"#define USE_TRANSMISSIONMAP":"",n.thicknessMap?"#define USE_THICKNESSMAP":"",n.vertexTangents&&n.flatShading===!1?"#define USE_TANGENT":"",n.vertexColors||n.instancingColor||n.batchingColor?"#define USE_COLOR":"",n.vertexAlphas?"#define USE_COLOR_ALPHA":"",n.vertexUv1s?"#define USE_UV1":"",n.vertexUv2s?"#define USE_UV2":"",n.vertexUv3s?"#define USE_UV3":"",n.pointsUvs?"#define USE_POINTS_UV":"",n.gradientMap?"#define USE_GRADIENTMAP":"",n.flatShading?"#define FLAT_SHADED":"",n.doubleSided?"#define DOUBLE_SIDED":"",n.flipSided?"#define FLIP_SIDED":"",n.shadowMapEnabled?"#define USE_SHADOWMAP":"",n.shadowMapEnabled?"#define "+p:"",n.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",n.numLightProbes>0?"#define USE_LIGHT_PROBES":"",n.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",n.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",n.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",n.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",n.toneMapping!==wr?"#define TONE_MAPPING":"",n.toneMapping!==wr?dt.tonemapping_pars_fragment:"",n.toneMapping!==wr?c1("toneMapping",n.toneMapping):"",n.dithering?"#define DITHERING":"",n.opaque?"#define OPAQUE":"",dt.colorspace_pars_fragment,l1("linearToOutputTexel",n.outputColorSpace),u1(),n.useDepthPacking?"#define DEPTH_PACKING "+n.depthPacking:"",`
`].filter(Ga).join(`
`)),d=Yd(d),d=zm(d,n),d=Um(d,n),f=Yd(f),f=zm(f,n),f=Um(f,n),d=km(d),f=km(f),n.isRawShaderMaterial!==!0&&(C=`#version 300 es
`,v=[M,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+v,g=["#define varying in",n.glslVersion===Zp?"":"layout(location = 0) out highp vec4 pc_fragColor;",n.glslVersion===Zp?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+g);const L=C+v+d,N=C+g+f,V=Dm(o,o.VERTEX_SHADER,L),D=Dm(o,o.FRAGMENT_SHADER,N);o.attachShader(w,V),o.attachShader(w,D),n.index0AttributeName!==void 0?o.bindAttribLocation(w,0,n.index0AttributeName):n.morphTargets===!0&&o.bindAttribLocation(w,0,"position"),o.linkProgram(w);function U(j){if(s.debug.checkShaderErrors){const re=o.getProgramInfoLog(w).trim(),Q=o.getShaderInfoLog(V).trim(),ce=o.getShaderInfoLog(D).trim();let Y=!0,K=!0;if(o.getProgramParameter(w,o.LINK_STATUS)===!1)if(Y=!1,typeof s.debug.onShaderError=="function")s.debug.onShaderError(o,w,V,D);else{const G=Im(o,V,"vertex"),F=Im(o,D,"fragment");console.error("THREE.WebGLProgram: Shader Error "+o.getError()+" - VALIDATE_STATUS "+o.getProgramParameter(w,o.VALIDATE_STATUS)+`

Material Name: `+j.name+`
Material Type: `+j.type+`

Program Info Log: `+re+`
`+G+`
`+F)}else re!==""?console.warn("THREE.WebGLProgram: Program Info Log:",re):(Q===""||ce==="")&&(K=!1);K&&(j.diagnostics={runnable:Y,programLog:re,vertexShader:{log:Q,prefix:v},fragmentShader:{log:ce,prefix:g}})}o.deleteShader(V),o.deleteShader(D),B=new kl(o,w),P=h1(o,w)}let B;this.getUniforms=function(){return B===void 0&&U(this),B};let P;this.getAttributes=function(){return P===void 0&&U(this),P};let T=n.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return T===!1&&(T=o.getProgramParameter(w,r1)),T},this.destroy=function(){r.releaseStatesOfProgram(this),o.deleteProgram(w),this.program=void 0},this.type=n.shaderType,this.name=n.shaderName,this.id=s1++,this.cacheKey=e,this.usedTimes=1,this.program=w,this.vertexShader=V,this.fragmentShader=D,this}let b1=0;class T1{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){const n=e.vertexShader,r=e.fragmentShader,o=this._getShaderStage(n),c=this._getShaderStage(r),d=this._getShaderCacheForMaterial(e);return d.has(o)===!1&&(d.add(o),o.usedTimes++),d.has(c)===!1&&(d.add(c),c.usedTimes++),this}remove(e){const n=this.materialCache.get(e);for(const r of n)r.usedTimes--,r.usedTimes===0&&this.shaderCache.delete(r.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const n=this.materialCache;let r=n.get(e);return r===void 0&&(r=new Set,n.set(e,r)),r}_getShaderStage(e){const n=this.shaderCache;let r=n.get(e);return r===void 0&&(r=new A1(e),n.set(e,r)),r}}class A1{constructor(e){this.id=b1++,this.code=e,this.usedTimes=0}}function C1(s,e,n,r,o,c,d){const f=new wg,p=new T1,x=new Set,_=[],S=o.logarithmicDepthBuffer,y=o.vertexTextures;let M=o.precision;const E={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function w(P){return x.add(P),P===0?"uv":`uv${P}`}function v(P,T,j,re,Q){const ce=re.fog,Y=Q.geometry,K=P.isMeshStandardMaterial?re.environment:null,G=(P.isMeshStandardMaterial?n:e).get(P.envMap||K),F=G&&G.mapping===Vl?G.image.height:null,ee=E[P.type];P.precision!==null&&(M=o.getMaxPrecision(P.precision),M!==P.precision&&console.warn("THREE.WebGLProgram.getParameters:",P.precision,"not supported, using",M,"instead."));const ne=Y.morphAttributes.position||Y.morphAttributes.normal||Y.morphAttributes.color,O=ne!==void 0?ne.length:0;let ae=0;Y.morphAttributes.position!==void 0&&(ae=1),Y.morphAttributes.normal!==void 0&&(ae=2),Y.morphAttributes.color!==void 0&&(ae=3);let Ae,se,fe,Me;if(ee){const yt=Si[ee];Ae=yt.vertexShader,se=yt.fragmentShader}else Ae=P.vertexShader,se=P.fragmentShader,p.update(P),fe=p.getVertexShaderID(P),Me=p.getFragmentShaderID(P);const ye=s.getRenderTarget(),Ce=s.state.buffers.depth.getReversed(),Ie=Q.isInstancedMesh===!0,Ye=Q.isBatchedMesh===!0,Et=!!P.map,pt=!!P.matcap,Lt=!!G,z=!!P.aoMap,ft=!!P.lightMap,tt=!!P.bumpMap,ot=!!P.normalMap,Ke=!!P.displacementMap,Pt=!!P.emissiveMap,$e=!!P.metalnessMap,I=!!P.roughnessMap,A=P.anisotropy>0,ie=P.clearcoat>0,me=P.dispersion>0,ve=P.iridescence>0,he=P.sheen>0,Ve=P.transmission>0,Re=A&&!!P.anisotropyMap,Ue=ie&&!!P.clearcoatMap,ht=ie&&!!P.clearcoatNormalMap,Ee=ie&&!!P.clearcoatRoughnessMap,Fe=ve&&!!P.iridescenceMap,Je=ve&&!!P.iridescenceThicknessMap,et=he&&!!P.sheenColorMap,Oe=he&&!!P.sheenRoughnessMap,mt=!!P.specularMap,st=!!P.specularColorMap,Nt=!!P.specularIntensityMap,X=Ve&&!!P.transmissionMap,Ne=Ve&&!!P.thicknessMap,de=!!P.gradientMap,pe=!!P.alphaMap,Le=P.alphaTest>0,De=!!P.alphaHash,at=!!P.extensions;let Ft=wr;P.toneMapped&&(ye===null||ye.isXRRenderTarget===!0)&&(Ft=s.toneMapping);const Kt={shaderID:ee,shaderType:P.type,shaderName:P.name,vertexShader:Ae,fragmentShader:se,defines:P.defines,customVertexShaderID:fe,customFragmentShaderID:Me,isRawShaderMaterial:P.isRawShaderMaterial===!0,glslVersion:P.glslVersion,precision:M,batching:Ye,batchingColor:Ye&&Q._colorsTexture!==null,instancing:Ie,instancingColor:Ie&&Q.instanceColor!==null,instancingMorph:Ie&&Q.morphTexture!==null,supportsVertexTextures:y,outputColorSpace:ye===null?s.outputColorSpace:ye.isXRRenderTarget===!0?ye.texture.colorSpace:ta,alphaToCoverage:!!P.alphaToCoverage,map:Et,matcap:pt,envMap:Lt,envMapMode:Lt&&G.mapping,envMapCubeUVHeight:F,aoMap:z,lightMap:ft,bumpMap:tt,normalMap:ot,displacementMap:y&&Ke,emissiveMap:Pt,normalMapObjectSpace:ot&&P.normalMapType===zv,normalMapTangentSpace:ot&&P.normalMapType===_g,metalnessMap:$e,roughnessMap:I,anisotropy:A,anisotropyMap:Re,clearcoat:ie,clearcoatMap:Ue,clearcoatNormalMap:ht,clearcoatRoughnessMap:Ee,dispersion:me,iridescence:ve,iridescenceMap:Fe,iridescenceThicknessMap:Je,sheen:he,sheenColorMap:et,sheenRoughnessMap:Oe,specularMap:mt,specularColorMap:st,specularIntensityMap:Nt,transmission:Ve,transmissionMap:X,thicknessMap:Ne,gradientMap:de,opaque:P.transparent===!1&&P.blending===Hs&&P.alphaToCoverage===!1,alphaMap:pe,alphaTest:Le,alphaHash:De,combine:P.combine,mapUv:Et&&w(P.map.channel),aoMapUv:z&&w(P.aoMap.channel),lightMapUv:ft&&w(P.lightMap.channel),bumpMapUv:tt&&w(P.bumpMap.channel),normalMapUv:ot&&w(P.normalMap.channel),displacementMapUv:Ke&&w(P.displacementMap.channel),emissiveMapUv:Pt&&w(P.emissiveMap.channel),metalnessMapUv:$e&&w(P.metalnessMap.channel),roughnessMapUv:I&&w(P.roughnessMap.channel),anisotropyMapUv:Re&&w(P.anisotropyMap.channel),clearcoatMapUv:Ue&&w(P.clearcoatMap.channel),clearcoatNormalMapUv:ht&&w(P.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Ee&&w(P.clearcoatRoughnessMap.channel),iridescenceMapUv:Fe&&w(P.iridescenceMap.channel),iridescenceThicknessMapUv:Je&&w(P.iridescenceThicknessMap.channel),sheenColorMapUv:et&&w(P.sheenColorMap.channel),sheenRoughnessMapUv:Oe&&w(P.sheenRoughnessMap.channel),specularMapUv:mt&&w(P.specularMap.channel),specularColorMapUv:st&&w(P.specularColorMap.channel),specularIntensityMapUv:Nt&&w(P.specularIntensityMap.channel),transmissionMapUv:X&&w(P.transmissionMap.channel),thicknessMapUv:Ne&&w(P.thicknessMap.channel),alphaMapUv:pe&&w(P.alphaMap.channel),vertexTangents:!!Y.attributes.tangent&&(ot||A),vertexColors:P.vertexColors,vertexAlphas:P.vertexColors===!0&&!!Y.attributes.color&&Y.attributes.color.itemSize===4,pointsUvs:Q.isPoints===!0&&!!Y.attributes.uv&&(Et||pe),fog:!!ce,useFog:P.fog===!0,fogExp2:!!ce&&ce.isFogExp2,flatShading:P.flatShading===!0,sizeAttenuation:P.sizeAttenuation===!0,logarithmicDepthBuffer:S,reverseDepthBuffer:Ce,skinning:Q.isSkinnedMesh===!0,morphTargets:Y.morphAttributes.position!==void 0,morphNormals:Y.morphAttributes.normal!==void 0,morphColors:Y.morphAttributes.color!==void 0,morphTargetsCount:O,morphTextureStride:ae,numDirLights:T.directional.length,numPointLights:T.point.length,numSpotLights:T.spot.length,numSpotLightMaps:T.spotLightMap.length,numRectAreaLights:T.rectArea.length,numHemiLights:T.hemi.length,numDirLightShadows:T.directionalShadowMap.length,numPointLightShadows:T.pointShadowMap.length,numSpotLightShadows:T.spotShadowMap.length,numSpotLightShadowsWithMaps:T.numSpotLightShadowsWithMaps,numLightProbes:T.numLightProbes,numClippingPlanes:d.numPlanes,numClipIntersection:d.numIntersection,dithering:P.dithering,shadowMapEnabled:s.shadowMap.enabled&&j.length>0,shadowMapType:s.shadowMap.type,toneMapping:Ft,decodeVideoTexture:Et&&P.map.isVideoTexture===!0&&Mt.getTransfer(P.map.colorSpace)===It,decodeVideoTextureEmissive:Pt&&P.emissiveMap.isVideoTexture===!0&&Mt.getTransfer(P.emissiveMap.colorSpace)===It,premultipliedAlpha:P.premultipliedAlpha,doubleSided:P.side===Vi,flipSided:P.side===zn,useDepthPacking:P.depthPacking>=0,depthPacking:P.depthPacking||0,index0AttributeName:P.index0AttributeName,extensionClipCullDistance:at&&P.extensions.clipCullDistance===!0&&r.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(at&&P.extensions.multiDraw===!0||Ye)&&r.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:r.has("KHR_parallel_shader_compile"),customProgramCacheKey:P.customProgramCacheKey()};return Kt.vertexUv1s=x.has(1),Kt.vertexUv2s=x.has(2),Kt.vertexUv3s=x.has(3),x.clear(),Kt}function g(P){const T=[];if(P.shaderID?T.push(P.shaderID):(T.push(P.customVertexShaderID),T.push(P.customFragmentShaderID)),P.defines!==void 0)for(const j in P.defines)T.push(j),T.push(P.defines[j]);return P.isRawShaderMaterial===!1&&(C(T,P),L(T,P),T.push(s.outputColorSpace)),T.push(P.customProgramCacheKey),T.join()}function C(P,T){P.push(T.precision),P.push(T.outputColorSpace),P.push(T.envMapMode),P.push(T.envMapCubeUVHeight),P.push(T.mapUv),P.push(T.alphaMapUv),P.push(T.lightMapUv),P.push(T.aoMapUv),P.push(T.bumpMapUv),P.push(T.normalMapUv),P.push(T.displacementMapUv),P.push(T.emissiveMapUv),P.push(T.metalnessMapUv),P.push(T.roughnessMapUv),P.push(T.anisotropyMapUv),P.push(T.clearcoatMapUv),P.push(T.clearcoatNormalMapUv),P.push(T.clearcoatRoughnessMapUv),P.push(T.iridescenceMapUv),P.push(T.iridescenceThicknessMapUv),P.push(T.sheenColorMapUv),P.push(T.sheenRoughnessMapUv),P.push(T.specularMapUv),P.push(T.specularColorMapUv),P.push(T.specularIntensityMapUv),P.push(T.transmissionMapUv),P.push(T.thicknessMapUv),P.push(T.combine),P.push(T.fogExp2),P.push(T.sizeAttenuation),P.push(T.morphTargetsCount),P.push(T.morphAttributeCount),P.push(T.numDirLights),P.push(T.numPointLights),P.push(T.numSpotLights),P.push(T.numSpotLightMaps),P.push(T.numHemiLights),P.push(T.numRectAreaLights),P.push(T.numDirLightShadows),P.push(T.numPointLightShadows),P.push(T.numSpotLightShadows),P.push(T.numSpotLightShadowsWithMaps),P.push(T.numLightProbes),P.push(T.shadowMapType),P.push(T.toneMapping),P.push(T.numClippingPlanes),P.push(T.numClipIntersection),P.push(T.depthPacking)}function L(P,T){f.disableAll(),T.supportsVertexTextures&&f.enable(0),T.instancing&&f.enable(1),T.instancingColor&&f.enable(2),T.instancingMorph&&f.enable(3),T.matcap&&f.enable(4),T.envMap&&f.enable(5),T.normalMapObjectSpace&&f.enable(6),T.normalMapTangentSpace&&f.enable(7),T.clearcoat&&f.enable(8),T.iridescence&&f.enable(9),T.alphaTest&&f.enable(10),T.vertexColors&&f.enable(11),T.vertexAlphas&&f.enable(12),T.vertexUv1s&&f.enable(13),T.vertexUv2s&&f.enable(14),T.vertexUv3s&&f.enable(15),T.vertexTangents&&f.enable(16),T.anisotropy&&f.enable(17),T.alphaHash&&f.enable(18),T.batching&&f.enable(19),T.dispersion&&f.enable(20),T.batchingColor&&f.enable(21),P.push(f.mask),f.disableAll(),T.fog&&f.enable(0),T.useFog&&f.enable(1),T.flatShading&&f.enable(2),T.logarithmicDepthBuffer&&f.enable(3),T.reverseDepthBuffer&&f.enable(4),T.skinning&&f.enable(5),T.morphTargets&&f.enable(6),T.morphNormals&&f.enable(7),T.morphColors&&f.enable(8),T.premultipliedAlpha&&f.enable(9),T.shadowMapEnabled&&f.enable(10),T.doubleSided&&f.enable(11),T.flipSided&&f.enable(12),T.useDepthPacking&&f.enable(13),T.dithering&&f.enable(14),T.transmission&&f.enable(15),T.sheen&&f.enable(16),T.opaque&&f.enable(17),T.pointsUvs&&f.enable(18),T.decodeVideoTexture&&f.enable(19),T.decodeVideoTextureEmissive&&f.enable(20),T.alphaToCoverage&&f.enable(21),P.push(f.mask)}function N(P){const T=E[P.type];let j;if(T){const re=Si[T];j=d_.clone(re.uniforms)}else j=P.uniforms;return j}function V(P,T){let j;for(let re=0,Q=_.length;re<Q;re++){const ce=_[re];if(ce.cacheKey===T){j=ce,++j.usedTimes;break}}return j===void 0&&(j=new w1(s,T,P,c),_.push(j)),j}function D(P){if(--P.usedTimes===0){const T=_.indexOf(P);_[T]=_[_.length-1],_.pop(),P.destroy()}}function U(P){p.remove(P)}function B(){p.dispose()}return{getParameters:v,getProgramCacheKey:g,getUniforms:N,acquireProgram:V,releaseProgram:D,releaseShaderCache:U,programs:_,dispose:B}}function R1(){let s=new WeakMap;function e(d){return s.has(d)}function n(d){let f=s.get(d);return f===void 0&&(f={},s.set(d,f)),f}function r(d){s.delete(d)}function o(d,f,p){s.get(d)[f]=p}function c(){s=new WeakMap}return{has:e,get:n,remove:r,update:o,dispose:c}}function N1(s,e){return s.groupOrder!==e.groupOrder?s.groupOrder-e.groupOrder:s.renderOrder!==e.renderOrder?s.renderOrder-e.renderOrder:s.material.id!==e.material.id?s.material.id-e.material.id:s.z!==e.z?s.z-e.z:s.id-e.id}function Om(s,e){return s.groupOrder!==e.groupOrder?s.groupOrder-e.groupOrder:s.renderOrder!==e.renderOrder?s.renderOrder-e.renderOrder:s.z!==e.z?e.z-s.z:s.id-e.id}function Bm(){const s=[];let e=0;const n=[],r=[],o=[];function c(){e=0,n.length=0,r.length=0,o.length=0}function d(S,y,M,E,w,v){let g=s[e];return g===void 0?(g={id:S.id,object:S,geometry:y,material:M,groupOrder:E,renderOrder:S.renderOrder,z:w,group:v},s[e]=g):(g.id=S.id,g.object=S,g.geometry=y,g.material=M,g.groupOrder=E,g.renderOrder=S.renderOrder,g.z=w,g.group=v),e++,g}function f(S,y,M,E,w,v){const g=d(S,y,M,E,w,v);M.transmission>0?r.push(g):M.transparent===!0?o.push(g):n.push(g)}function p(S,y,M,E,w,v){const g=d(S,y,M,E,w,v);M.transmission>0?r.unshift(g):M.transparent===!0?o.unshift(g):n.unshift(g)}function x(S,y){n.length>1&&n.sort(S||N1),r.length>1&&r.sort(y||Om),o.length>1&&o.sort(y||Om)}function _(){for(let S=e,y=s.length;S<y;S++){const M=s[S];if(M.id===null)break;M.id=null,M.object=null,M.geometry=null,M.material=null,M.group=null}}return{opaque:n,transmissive:r,transparent:o,init:c,push:f,unshift:p,finish:_,sort:x}}function P1(){let s=new WeakMap;function e(r,o){const c=s.get(r);let d;return c===void 0?(d=new Bm,s.set(r,[d])):o>=c.length?(d=new Bm,c.push(d)):d=c[o],d}function n(){s=new WeakMap}return{get:e,dispose:n}}function D1(){const s={};return{get:function(e){if(s[e.id]!==void 0)return s[e.id];let n;switch(e.type){case"DirectionalLight":n={direction:new J,color:new Ct};break;case"SpotLight":n={position:new J,direction:new J,color:new Ct,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":n={position:new J,color:new Ct,distance:0,decay:0};break;case"HemisphereLight":n={direction:new J,skyColor:new Ct,groundColor:new Ct};break;case"RectAreaLight":n={color:new Ct,position:new J,halfWidth:new J,halfHeight:new J};break}return s[e.id]=n,n}}}function L1(){const s={};return{get:function(e){if(s[e.id]!==void 0)return s[e.id];let n;switch(e.type){case"DirectionalLight":n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Tt};break;case"SpotLight":n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Tt};break;case"PointLight":n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Tt,shadowCameraNear:1,shadowCameraFar:1e3};break}return s[e.id]=n,n}}}let I1=0;function z1(s,e){return(e.castShadow?2:0)-(s.castShadow?2:0)+(e.map?1:0)-(s.map?1:0)}function U1(s){const e=new D1,n=L1(),r={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let x=0;x<9;x++)r.probe.push(new J);const o=new J,c=new Gt,d=new Gt;function f(x){let _=0,S=0,y=0;for(let P=0;P<9;P++)r.probe[P].set(0,0,0);let M=0,E=0,w=0,v=0,g=0,C=0,L=0,N=0,V=0,D=0,U=0;x.sort(z1);for(let P=0,T=x.length;P<T;P++){const j=x[P],re=j.color,Q=j.intensity,ce=j.distance,Y=j.shadow&&j.shadow.map?j.shadow.map.texture:null;if(j.isAmbientLight)_+=re.r*Q,S+=re.g*Q,y+=re.b*Q;else if(j.isLightProbe){for(let K=0;K<9;K++)r.probe[K].addScaledVector(j.sh.coefficients[K],Q);U++}else if(j.isDirectionalLight){const K=e.get(j);if(K.color.copy(j.color).multiplyScalar(j.intensity),j.castShadow){const G=j.shadow,F=n.get(j);F.shadowIntensity=G.intensity,F.shadowBias=G.bias,F.shadowNormalBias=G.normalBias,F.shadowRadius=G.radius,F.shadowMapSize=G.mapSize,r.directionalShadow[M]=F,r.directionalShadowMap[M]=Y,r.directionalShadowMatrix[M]=j.shadow.matrix,C++}r.directional[M]=K,M++}else if(j.isSpotLight){const K=e.get(j);K.position.setFromMatrixPosition(j.matrixWorld),K.color.copy(re).multiplyScalar(Q),K.distance=ce,K.coneCos=Math.cos(j.angle),K.penumbraCos=Math.cos(j.angle*(1-j.penumbra)),K.decay=j.decay,r.spot[w]=K;const G=j.shadow;if(j.map&&(r.spotLightMap[V]=j.map,V++,G.updateMatrices(j),j.castShadow&&D++),r.spotLightMatrix[w]=G.matrix,j.castShadow){const F=n.get(j);F.shadowIntensity=G.intensity,F.shadowBias=G.bias,F.shadowNormalBias=G.normalBias,F.shadowRadius=G.radius,F.shadowMapSize=G.mapSize,r.spotShadow[w]=F,r.spotShadowMap[w]=Y,N++}w++}else if(j.isRectAreaLight){const K=e.get(j);K.color.copy(re).multiplyScalar(Q),K.halfWidth.set(j.width*.5,0,0),K.halfHeight.set(0,j.height*.5,0),r.rectArea[v]=K,v++}else if(j.isPointLight){const K=e.get(j);if(K.color.copy(j.color).multiplyScalar(j.intensity),K.distance=j.distance,K.decay=j.decay,j.castShadow){const G=j.shadow,F=n.get(j);F.shadowIntensity=G.intensity,F.shadowBias=G.bias,F.shadowNormalBias=G.normalBias,F.shadowRadius=G.radius,F.shadowMapSize=G.mapSize,F.shadowCameraNear=G.camera.near,F.shadowCameraFar=G.camera.far,r.pointShadow[E]=F,r.pointShadowMap[E]=Y,r.pointShadowMatrix[E]=j.shadow.matrix,L++}r.point[E]=K,E++}else if(j.isHemisphereLight){const K=e.get(j);K.skyColor.copy(j.color).multiplyScalar(Q),K.groundColor.copy(j.groundColor).multiplyScalar(Q),r.hemi[g]=K,g++}}v>0&&(s.has("OES_texture_float_linear")===!0?(r.rectAreaLTC1=Pe.LTC_FLOAT_1,r.rectAreaLTC2=Pe.LTC_FLOAT_2):(r.rectAreaLTC1=Pe.LTC_HALF_1,r.rectAreaLTC2=Pe.LTC_HALF_2)),r.ambient[0]=_,r.ambient[1]=S,r.ambient[2]=y;const B=r.hash;(B.directionalLength!==M||B.pointLength!==E||B.spotLength!==w||B.rectAreaLength!==v||B.hemiLength!==g||B.numDirectionalShadows!==C||B.numPointShadows!==L||B.numSpotShadows!==N||B.numSpotMaps!==V||B.numLightProbes!==U)&&(r.directional.length=M,r.spot.length=w,r.rectArea.length=v,r.point.length=E,r.hemi.length=g,r.directionalShadow.length=C,r.directionalShadowMap.length=C,r.pointShadow.length=L,r.pointShadowMap.length=L,r.spotShadow.length=N,r.spotShadowMap.length=N,r.directionalShadowMatrix.length=C,r.pointShadowMatrix.length=L,r.spotLightMatrix.length=N+V-D,r.spotLightMap.length=V,r.numSpotLightShadowsWithMaps=D,r.numLightProbes=U,B.directionalLength=M,B.pointLength=E,B.spotLength=w,B.rectAreaLength=v,B.hemiLength=g,B.numDirectionalShadows=C,B.numPointShadows=L,B.numSpotShadows=N,B.numSpotMaps=V,B.numLightProbes=U,r.version=I1++)}function p(x,_){let S=0,y=0,M=0,E=0,w=0;const v=_.matrixWorldInverse;for(let g=0,C=x.length;g<C;g++){const L=x[g];if(L.isDirectionalLight){const N=r.directional[S];N.direction.setFromMatrixPosition(L.matrixWorld),o.setFromMatrixPosition(L.target.matrixWorld),N.direction.sub(o),N.direction.transformDirection(v),S++}else if(L.isSpotLight){const N=r.spot[M];N.position.setFromMatrixPosition(L.matrixWorld),N.position.applyMatrix4(v),N.direction.setFromMatrixPosition(L.matrixWorld),o.setFromMatrixPosition(L.target.matrixWorld),N.direction.sub(o),N.direction.transformDirection(v),M++}else if(L.isRectAreaLight){const N=r.rectArea[E];N.position.setFromMatrixPosition(L.matrixWorld),N.position.applyMatrix4(v),d.identity(),c.copy(L.matrixWorld),c.premultiply(v),d.extractRotation(c),N.halfWidth.set(L.width*.5,0,0),N.halfHeight.set(0,L.height*.5,0),N.halfWidth.applyMatrix4(d),N.halfHeight.applyMatrix4(d),E++}else if(L.isPointLight){const N=r.point[y];N.position.setFromMatrixPosition(L.matrixWorld),N.position.applyMatrix4(v),y++}else if(L.isHemisphereLight){const N=r.hemi[w];N.direction.setFromMatrixPosition(L.matrixWorld),N.direction.transformDirection(v),w++}}}return{setup:f,setupView:p,state:r}}function jm(s){const e=new U1(s),n=[],r=[];function o(_){x.camera=_,n.length=0,r.length=0}function c(_){n.push(_)}function d(_){r.push(_)}function f(){e.setup(n)}function p(_){e.setupView(n,_)}const x={lightsArray:n,shadowsArray:r,camera:null,lights:e,transmissionRenderTarget:{}};return{init:o,state:x,setupLights:f,setupLightsView:p,pushLight:c,pushShadow:d}}function k1(s){let e=new WeakMap;function n(o,c=0){const d=e.get(o);let f;return d===void 0?(f=new jm(s),e.set(o,[f])):c>=d.length?(f=new jm(s),d.push(f)):f=d[c],f}function r(){e=new WeakMap}return{get:n,dispose:r}}class F1 extends to{static get type(){return"MeshDepthMaterial"}constructor(e){super(),this.isMeshDepthMaterial=!0,this.depthPacking=Lv,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class O1 extends to{static get type(){return"MeshDistanceMaterial"}constructor(e){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}const B1=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,j1=`uniform sampler2D shadow_pass;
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
}`;function H1(s,e,n){let r=new cf;const o=new Tt,c=new Tt,d=new zt,f=new F1({depthPacking:Iv}),p=new O1,x={},_=n.maxTextureSize,S={[br]:zn,[zn]:br,[Vi]:Vi},y=new Tr({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Tt},radius:{value:4}},vertexShader:B1,fragmentShader:j1}),M=y.clone();M.defines.HORIZONTAL_PASS=1;const E=new $i;E.setAttribute("position",new Ei(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const w=new vn(E,y),v=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=sg;let g=this.type;this.render=function(D,U,B){if(v.enabled===!1||v.autoUpdate===!1&&v.needsUpdate===!1||D.length===0)return;const P=s.getRenderTarget(),T=s.getActiveCubeFace(),j=s.getActiveMipmapLevel(),re=s.state;re.setBlending(Er),re.buffers.color.setClear(1,1,1,1),re.buffers.depth.setTest(!0),re.setScissorTest(!1);const Q=g!==Hi&&this.type===Hi,ce=g===Hi&&this.type!==Hi;for(let Y=0,K=D.length;Y<K;Y++){const G=D[Y],F=G.shadow;if(F===void 0){console.warn("THREE.WebGLShadowMap:",G,"has no shadow.");continue}if(F.autoUpdate===!1&&F.needsUpdate===!1)continue;o.copy(F.mapSize);const ee=F.getFrameExtents();if(o.multiply(ee),c.copy(F.mapSize),(o.x>_||o.y>_)&&(o.x>_&&(c.x=Math.floor(_/ee.x),o.x=c.x*ee.x,F.mapSize.x=c.x),o.y>_&&(c.y=Math.floor(_/ee.y),o.y=c.y*ee.y,F.mapSize.y=c.y)),F.map===null||Q===!0||ce===!0){const O=this.type!==Hi?{minFilter:pi,magFilter:pi}:{};F.map!==null&&F.map.dispose(),F.map=new ts(o.x,o.y,O),F.map.texture.name=G.name+".shadowMap",F.camera.updateProjectionMatrix()}s.setRenderTarget(F.map),s.clear();const ne=F.getViewportCount();for(let O=0;O<ne;O++){const ae=F.getViewport(O);d.set(c.x*ae.x,c.y*ae.y,c.x*ae.z,c.y*ae.w),re.viewport(d),F.updateMatrices(G,O),r=F.getFrustum(),N(U,B,F.camera,G,this.type)}F.isPointLightShadow!==!0&&this.type===Hi&&C(F,B),F.needsUpdate=!1}g=this.type,v.needsUpdate=!1,s.setRenderTarget(P,T,j)};function C(D,U){const B=e.update(w);y.defines.VSM_SAMPLES!==D.blurSamples&&(y.defines.VSM_SAMPLES=D.blurSamples,M.defines.VSM_SAMPLES=D.blurSamples,y.needsUpdate=!0,M.needsUpdate=!0),D.mapPass===null&&(D.mapPass=new ts(o.x,o.y)),y.uniforms.shadow_pass.value=D.map.texture,y.uniforms.resolution.value=D.mapSize,y.uniforms.radius.value=D.radius,s.setRenderTarget(D.mapPass),s.clear(),s.renderBufferDirect(U,null,B,y,w,null),M.uniforms.shadow_pass.value=D.mapPass.texture,M.uniforms.resolution.value=D.mapSize,M.uniforms.radius.value=D.radius,s.setRenderTarget(D.map),s.clear(),s.renderBufferDirect(U,null,B,M,w,null)}function L(D,U,B,P){let T=null;const j=B.isPointLight===!0?D.customDistanceMaterial:D.customDepthMaterial;if(j!==void 0)T=j;else if(T=B.isPointLight===!0?p:f,s.localClippingEnabled&&U.clipShadows===!0&&Array.isArray(U.clippingPlanes)&&U.clippingPlanes.length!==0||U.displacementMap&&U.displacementScale!==0||U.alphaMap&&U.alphaTest>0||U.map&&U.alphaTest>0){const re=T.uuid,Q=U.uuid;let ce=x[re];ce===void 0&&(ce={},x[re]=ce);let Y=ce[Q];Y===void 0&&(Y=T.clone(),ce[Q]=Y,U.addEventListener("dispose",V)),T=Y}if(T.visible=U.visible,T.wireframe=U.wireframe,P===Hi?T.side=U.shadowSide!==null?U.shadowSide:U.side:T.side=U.shadowSide!==null?U.shadowSide:S[U.side],T.alphaMap=U.alphaMap,T.alphaTest=U.alphaTest,T.map=U.map,T.clipShadows=U.clipShadows,T.clippingPlanes=U.clippingPlanes,T.clipIntersection=U.clipIntersection,T.displacementMap=U.displacementMap,T.displacementScale=U.displacementScale,T.displacementBias=U.displacementBias,T.wireframeLinewidth=U.wireframeLinewidth,T.linewidth=U.linewidth,B.isPointLight===!0&&T.isMeshDistanceMaterial===!0){const re=s.properties.get(T);re.light=B}return T}function N(D,U,B,P,T){if(D.visible===!1)return;if(D.layers.test(U.layers)&&(D.isMesh||D.isLine||D.isPoints)&&(D.castShadow||D.receiveShadow&&T===Hi)&&(!D.frustumCulled||r.intersectsObject(D))){D.modelViewMatrix.multiplyMatrices(B.matrixWorldInverse,D.matrixWorld);const Q=e.update(D),ce=D.material;if(Array.isArray(ce)){const Y=Q.groups;for(let K=0,G=Y.length;K<G;K++){const F=Y[K],ee=ce[F.materialIndex];if(ee&&ee.visible){const ne=L(D,ee,P,T);D.onBeforeShadow(s,D,U,B,Q,ne,F),s.renderBufferDirect(B,null,Q,ne,D,F),D.onAfterShadow(s,D,U,B,Q,ne,F)}}}else if(ce.visible){const Y=L(D,ce,P,T);D.onBeforeShadow(s,D,U,B,Q,Y,null),s.renderBufferDirect(B,null,Q,Y,D,null),D.onAfterShadow(s,D,U,B,Q,Y,null)}}const re=D.children;for(let Q=0,ce=re.length;Q<ce;Q++)N(re[Q],U,B,P,T)}function V(D){D.target.removeEventListener("dispose",V);for(const B in x){const P=x[B],T=D.target.uuid;T in P&&(P[T].dispose(),delete P[T])}}}const V1={[dd]:fd,[hd]:gd,[pd]:xd,[qs]:md,[fd]:dd,[gd]:hd,[xd]:pd,[md]:qs};function G1(s,e){function n(){let X=!1;const Ne=new zt;let de=null;const pe=new zt(0,0,0,0);return{setMask:function(Le){de!==Le&&!X&&(s.colorMask(Le,Le,Le,Le),de=Le)},setLocked:function(Le){X=Le},setClear:function(Le,De,at,Ft,Kt){Kt===!0&&(Le*=Ft,De*=Ft,at*=Ft),Ne.set(Le,De,at,Ft),pe.equals(Ne)===!1&&(s.clearColor(Le,De,at,Ft),pe.copy(Ne))},reset:function(){X=!1,de=null,pe.set(-1,0,0,0)}}}function r(){let X=!1,Ne=!1,de=null,pe=null,Le=null;return{setReversed:function(De){if(Ne!==De){const at=e.get("EXT_clip_control");Ne?at.clipControlEXT(at.LOWER_LEFT_EXT,at.ZERO_TO_ONE_EXT):at.clipControlEXT(at.LOWER_LEFT_EXT,at.NEGATIVE_ONE_TO_ONE_EXT);const Ft=Le;Le=null,this.setClear(Ft)}Ne=De},getReversed:function(){return Ne},setTest:function(De){De?ye(s.DEPTH_TEST):Ce(s.DEPTH_TEST)},setMask:function(De){de!==De&&!X&&(s.depthMask(De),de=De)},setFunc:function(De){if(Ne&&(De=V1[De]),pe!==De){switch(De){case dd:s.depthFunc(s.NEVER);break;case fd:s.depthFunc(s.ALWAYS);break;case hd:s.depthFunc(s.LESS);break;case qs:s.depthFunc(s.LEQUAL);break;case pd:s.depthFunc(s.EQUAL);break;case md:s.depthFunc(s.GEQUAL);break;case gd:s.depthFunc(s.GREATER);break;case xd:s.depthFunc(s.NOTEQUAL);break;default:s.depthFunc(s.LEQUAL)}pe=De}},setLocked:function(De){X=De},setClear:function(De){Le!==De&&(Ne&&(De=1-De),s.clearDepth(De),Le=De)},reset:function(){X=!1,de=null,pe=null,Le=null,Ne=!1}}}function o(){let X=!1,Ne=null,de=null,pe=null,Le=null,De=null,at=null,Ft=null,Kt=null;return{setTest:function(yt){X||(yt?ye(s.STENCIL_TEST):Ce(s.STENCIL_TEST))},setMask:function(yt){Ne!==yt&&!X&&(s.stencilMask(yt),Ne=yt)},setFunc:function(yt,bn,yn){(de!==yt||pe!==bn||Le!==yn)&&(s.stencilFunc(yt,bn,yn),de=yt,pe=bn,Le=yn)},setOp:function(yt,bn,yn){(De!==yt||at!==bn||Ft!==yn)&&(s.stencilOp(yt,bn,yn),De=yt,at=bn,Ft=yn)},setLocked:function(yt){X=yt},setClear:function(yt){Kt!==yt&&(s.clearStencil(yt),Kt=yt)},reset:function(){X=!1,Ne=null,de=null,pe=null,Le=null,De=null,at=null,Ft=null,Kt=null}}}const c=new n,d=new r,f=new o,p=new WeakMap,x=new WeakMap;let _={},S={},y=new WeakMap,M=[],E=null,w=!1,v=null,g=null,C=null,L=null,N=null,V=null,D=null,U=new Ct(0,0,0),B=0,P=!1,T=null,j=null,re=null,Q=null,ce=null;const Y=s.getParameter(s.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let K=!1,G=0;const F=s.getParameter(s.VERSION);F.indexOf("WebGL")!==-1?(G=parseFloat(/^WebGL (\d)/.exec(F)[1]),K=G>=1):F.indexOf("OpenGL ES")!==-1&&(G=parseFloat(/^OpenGL ES (\d)/.exec(F)[1]),K=G>=2);let ee=null,ne={};const O=s.getParameter(s.SCISSOR_BOX),ae=s.getParameter(s.VIEWPORT),Ae=new zt().fromArray(O),se=new zt().fromArray(ae);function fe(X,Ne,de,pe){const Le=new Uint8Array(4),De=s.createTexture();s.bindTexture(X,De),s.texParameteri(X,s.TEXTURE_MIN_FILTER,s.NEAREST),s.texParameteri(X,s.TEXTURE_MAG_FILTER,s.NEAREST);for(let at=0;at<de;at++)X===s.TEXTURE_3D||X===s.TEXTURE_2D_ARRAY?s.texImage3D(Ne,0,s.RGBA,1,1,pe,0,s.RGBA,s.UNSIGNED_BYTE,Le):s.texImage2D(Ne+at,0,s.RGBA,1,1,0,s.RGBA,s.UNSIGNED_BYTE,Le);return De}const Me={};Me[s.TEXTURE_2D]=fe(s.TEXTURE_2D,s.TEXTURE_2D,1),Me[s.TEXTURE_CUBE_MAP]=fe(s.TEXTURE_CUBE_MAP,s.TEXTURE_CUBE_MAP_POSITIVE_X,6),Me[s.TEXTURE_2D_ARRAY]=fe(s.TEXTURE_2D_ARRAY,s.TEXTURE_2D_ARRAY,1,1),Me[s.TEXTURE_3D]=fe(s.TEXTURE_3D,s.TEXTURE_3D,1,1),c.setClear(0,0,0,1),d.setClear(1),f.setClear(0),ye(s.DEPTH_TEST),d.setFunc(qs),tt(!1),ot(Wp),ye(s.CULL_FACE),z(Er);function ye(X){_[X]!==!0&&(s.enable(X),_[X]=!0)}function Ce(X){_[X]!==!1&&(s.disable(X),_[X]=!1)}function Ie(X,Ne){return S[X]!==Ne?(s.bindFramebuffer(X,Ne),S[X]=Ne,X===s.DRAW_FRAMEBUFFER&&(S[s.FRAMEBUFFER]=Ne),X===s.FRAMEBUFFER&&(S[s.DRAW_FRAMEBUFFER]=Ne),!0):!1}function Ye(X,Ne){let de=M,pe=!1;if(X){de=y.get(Ne),de===void 0&&(de=[],y.set(Ne,de));const Le=X.textures;if(de.length!==Le.length||de[0]!==s.COLOR_ATTACHMENT0){for(let De=0,at=Le.length;De<at;De++)de[De]=s.COLOR_ATTACHMENT0+De;de.length=Le.length,pe=!0}}else de[0]!==s.BACK&&(de[0]=s.BACK,pe=!0);pe&&s.drawBuffers(de)}function Et(X){return E!==X?(s.useProgram(X),E=X,!0):!1}const pt={[Yr]:s.FUNC_ADD,[ov]:s.FUNC_SUBTRACT,[lv]:s.FUNC_REVERSE_SUBTRACT};pt[cv]=s.MIN,pt[uv]=s.MAX;const Lt={[dv]:s.ZERO,[fv]:s.ONE,[hv]:s.SRC_COLOR,[cd]:s.SRC_ALPHA,[_v]:s.SRC_ALPHA_SATURATE,[xv]:s.DST_COLOR,[mv]:s.DST_ALPHA,[pv]:s.ONE_MINUS_SRC_COLOR,[ud]:s.ONE_MINUS_SRC_ALPHA,[vv]:s.ONE_MINUS_DST_COLOR,[gv]:s.ONE_MINUS_DST_ALPHA,[yv]:s.CONSTANT_COLOR,[Sv]:s.ONE_MINUS_CONSTANT_COLOR,[Mv]:s.CONSTANT_ALPHA,[Ev]:s.ONE_MINUS_CONSTANT_ALPHA};function z(X,Ne,de,pe,Le,De,at,Ft,Kt,yt){if(X===Er){w===!0&&(Ce(s.BLEND),w=!1);return}if(w===!1&&(ye(s.BLEND),w=!0),X!==av){if(X!==v||yt!==P){if((g!==Yr||N!==Yr)&&(s.blendEquation(s.FUNC_ADD),g=Yr,N=Yr),yt)switch(X){case Hs:s.blendFuncSeparate(s.ONE,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case Xp:s.blendFunc(s.ONE,s.ONE);break;case qp:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case $p:s.blendFuncSeparate(s.ZERO,s.SRC_COLOR,s.ZERO,s.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",X);break}else switch(X){case Hs:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case Xp:s.blendFunc(s.SRC_ALPHA,s.ONE);break;case qp:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case $p:s.blendFunc(s.ZERO,s.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",X);break}C=null,L=null,V=null,D=null,U.set(0,0,0),B=0,v=X,P=yt}return}Le=Le||Ne,De=De||de,at=at||pe,(Ne!==g||Le!==N)&&(s.blendEquationSeparate(pt[Ne],pt[Le]),g=Ne,N=Le),(de!==C||pe!==L||De!==V||at!==D)&&(s.blendFuncSeparate(Lt[de],Lt[pe],Lt[De],Lt[at]),C=de,L=pe,V=De,D=at),(Ft.equals(U)===!1||Kt!==B)&&(s.blendColor(Ft.r,Ft.g,Ft.b,Kt),U.copy(Ft),B=Kt),v=X,P=!1}function ft(X,Ne){X.side===Vi?Ce(s.CULL_FACE):ye(s.CULL_FACE);let de=X.side===zn;Ne&&(de=!de),tt(de),X.blending===Hs&&X.transparent===!1?z(Er):z(X.blending,X.blendEquation,X.blendSrc,X.blendDst,X.blendEquationAlpha,X.blendSrcAlpha,X.blendDstAlpha,X.blendColor,X.blendAlpha,X.premultipliedAlpha),d.setFunc(X.depthFunc),d.setTest(X.depthTest),d.setMask(X.depthWrite),c.setMask(X.colorWrite);const pe=X.stencilWrite;f.setTest(pe),pe&&(f.setMask(X.stencilWriteMask),f.setFunc(X.stencilFunc,X.stencilRef,X.stencilFuncMask),f.setOp(X.stencilFail,X.stencilZFail,X.stencilZPass)),Pt(X.polygonOffset,X.polygonOffsetFactor,X.polygonOffsetUnits),X.alphaToCoverage===!0?ye(s.SAMPLE_ALPHA_TO_COVERAGE):Ce(s.SAMPLE_ALPHA_TO_COVERAGE)}function tt(X){T!==X&&(X?s.frontFace(s.CW):s.frontFace(s.CCW),T=X)}function ot(X){X!==iv?(ye(s.CULL_FACE),X!==j&&(X===Wp?s.cullFace(s.BACK):X===rv?s.cullFace(s.FRONT):s.cullFace(s.FRONT_AND_BACK))):Ce(s.CULL_FACE),j=X}function Ke(X){X!==re&&(K&&s.lineWidth(X),re=X)}function Pt(X,Ne,de){X?(ye(s.POLYGON_OFFSET_FILL),(Q!==Ne||ce!==de)&&(s.polygonOffset(Ne,de),Q=Ne,ce=de)):Ce(s.POLYGON_OFFSET_FILL)}function $e(X){X?ye(s.SCISSOR_TEST):Ce(s.SCISSOR_TEST)}function I(X){X===void 0&&(X=s.TEXTURE0+Y-1),ee!==X&&(s.activeTexture(X),ee=X)}function A(X,Ne,de){de===void 0&&(ee===null?de=s.TEXTURE0+Y-1:de=ee);let pe=ne[de];pe===void 0&&(pe={type:void 0,texture:void 0},ne[de]=pe),(pe.type!==X||pe.texture!==Ne)&&(ee!==de&&(s.activeTexture(de),ee=de),s.bindTexture(X,Ne||Me[X]),pe.type=X,pe.texture=Ne)}function ie(){const X=ne[ee];X!==void 0&&X.type!==void 0&&(s.bindTexture(X.type,null),X.type=void 0,X.texture=void 0)}function me(){try{s.compressedTexImage2D.apply(s,arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function ve(){try{s.compressedTexImage3D.apply(s,arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function he(){try{s.texSubImage2D.apply(s,arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function Ve(){try{s.texSubImage3D.apply(s,arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function Re(){try{s.compressedTexSubImage2D.apply(s,arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function Ue(){try{s.compressedTexSubImage3D.apply(s,arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function ht(){try{s.texStorage2D.apply(s,arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function Ee(){try{s.texStorage3D.apply(s,arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function Fe(){try{s.texImage2D.apply(s,arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function Je(){try{s.texImage3D.apply(s,arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function et(X){Ae.equals(X)===!1&&(s.scissor(X.x,X.y,X.z,X.w),Ae.copy(X))}function Oe(X){se.equals(X)===!1&&(s.viewport(X.x,X.y,X.z,X.w),se.copy(X))}function mt(X,Ne){let de=x.get(Ne);de===void 0&&(de=new WeakMap,x.set(Ne,de));let pe=de.get(X);pe===void 0&&(pe=s.getUniformBlockIndex(Ne,X.name),de.set(X,pe))}function st(X,Ne){const pe=x.get(Ne).get(X);p.get(Ne)!==pe&&(s.uniformBlockBinding(Ne,pe,X.__bindingPointIndex),p.set(Ne,pe))}function Nt(){s.disable(s.BLEND),s.disable(s.CULL_FACE),s.disable(s.DEPTH_TEST),s.disable(s.POLYGON_OFFSET_FILL),s.disable(s.SCISSOR_TEST),s.disable(s.STENCIL_TEST),s.disable(s.SAMPLE_ALPHA_TO_COVERAGE),s.blendEquation(s.FUNC_ADD),s.blendFunc(s.ONE,s.ZERO),s.blendFuncSeparate(s.ONE,s.ZERO,s.ONE,s.ZERO),s.blendColor(0,0,0,0),s.colorMask(!0,!0,!0,!0),s.clearColor(0,0,0,0),s.depthMask(!0),s.depthFunc(s.LESS),d.setReversed(!1),s.clearDepth(1),s.stencilMask(4294967295),s.stencilFunc(s.ALWAYS,0,4294967295),s.stencilOp(s.KEEP,s.KEEP,s.KEEP),s.clearStencil(0),s.cullFace(s.BACK),s.frontFace(s.CCW),s.polygonOffset(0,0),s.activeTexture(s.TEXTURE0),s.bindFramebuffer(s.FRAMEBUFFER,null),s.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),s.bindFramebuffer(s.READ_FRAMEBUFFER,null),s.useProgram(null),s.lineWidth(1),s.scissor(0,0,s.canvas.width,s.canvas.height),s.viewport(0,0,s.canvas.width,s.canvas.height),_={},ee=null,ne={},S={},y=new WeakMap,M=[],E=null,w=!1,v=null,g=null,C=null,L=null,N=null,V=null,D=null,U=new Ct(0,0,0),B=0,P=!1,T=null,j=null,re=null,Q=null,ce=null,Ae.set(0,0,s.canvas.width,s.canvas.height),se.set(0,0,s.canvas.width,s.canvas.height),c.reset(),d.reset(),f.reset()}return{buffers:{color:c,depth:d,stencil:f},enable:ye,disable:Ce,bindFramebuffer:Ie,drawBuffers:Ye,useProgram:Et,setBlending:z,setMaterial:ft,setFlipSided:tt,setCullFace:ot,setLineWidth:Ke,setPolygonOffset:Pt,setScissorTest:$e,activeTexture:I,bindTexture:A,unbindTexture:ie,compressedTexImage2D:me,compressedTexImage3D:ve,texImage2D:Fe,texImage3D:Je,updateUBOMapping:mt,uniformBlockBinding:st,texStorage2D:ht,texStorage3D:Ee,texSubImage2D:he,texSubImage3D:Ve,compressedTexSubImage2D:Re,compressedTexSubImage3D:Ue,scissor:et,viewport:Oe,reset:Nt}}function Hm(s,e,n,r){const o=W1(r);switch(n){case fg:return s*e;case pg:return s*e;case mg:return s*e*2;case gg:return s*e/o.components*o.byteLength;case sf:return s*e/o.components*o.byteLength;case xg:return s*e*2/o.components*o.byteLength;case af:return s*e*2/o.components*o.byteLength;case hg:return s*e*3/o.components*o.byteLength;case hi:return s*e*4/o.components*o.byteLength;case of:return s*e*4/o.components*o.byteLength;case Dl:case Ll:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*8;case Il:case zl:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case Ed:case bd:return Math.max(s,16)*Math.max(e,8)/4;case Md:case wd:return Math.max(s,8)*Math.max(e,8)/2;case Td:case Ad:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*8;case Cd:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case Rd:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case Nd:return Math.floor((s+4)/5)*Math.floor((e+3)/4)*16;case Pd:return Math.floor((s+4)/5)*Math.floor((e+4)/5)*16;case Dd:return Math.floor((s+5)/6)*Math.floor((e+4)/5)*16;case Ld:return Math.floor((s+5)/6)*Math.floor((e+5)/6)*16;case Id:return Math.floor((s+7)/8)*Math.floor((e+4)/5)*16;case zd:return Math.floor((s+7)/8)*Math.floor((e+5)/6)*16;case Ud:return Math.floor((s+7)/8)*Math.floor((e+7)/8)*16;case kd:return Math.floor((s+9)/10)*Math.floor((e+4)/5)*16;case Fd:return Math.floor((s+9)/10)*Math.floor((e+5)/6)*16;case Od:return Math.floor((s+9)/10)*Math.floor((e+7)/8)*16;case Bd:return Math.floor((s+9)/10)*Math.floor((e+9)/10)*16;case jd:return Math.floor((s+11)/12)*Math.floor((e+9)/10)*16;case Hd:return Math.floor((s+11)/12)*Math.floor((e+11)/12)*16;case Ul:case Vd:case Gd:return Math.ceil(s/4)*Math.ceil(e/4)*16;case vg:case Wd:return Math.ceil(s/4)*Math.ceil(e/4)*8;case Xd:case qd:return Math.ceil(s/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${n} format.`)}function W1(s){switch(s){case qi:case cg:return{byteLength:1,components:1};case $a:case ug:case Za:return{byteLength:2,components:1};case nf:case rf:return{byteLength:2,components:4};case es:case tf:case Gi:return{byteLength:4,components:1};case dg:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${s}.`)}function X1(s,e,n,r,o,c,d){const f=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,p=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),x=new Tt,_=new WeakMap;let S;const y=new WeakMap;let M=!1;try{M=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function E(I,A){return M?new OffscreenCanvas(I,A):Bl("canvas")}function w(I,A,ie){let me=1;const ve=$e(I);if((ve.width>ie||ve.height>ie)&&(me=ie/Math.max(ve.width,ve.height)),me<1)if(typeof HTMLImageElement<"u"&&I instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&I instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&I instanceof ImageBitmap||typeof VideoFrame<"u"&&I instanceof VideoFrame){const he=Math.floor(me*ve.width),Ve=Math.floor(me*ve.height);S===void 0&&(S=E(he,Ve));const Re=A?E(he,Ve):S;return Re.width=he,Re.height=Ve,Re.getContext("2d").drawImage(I,0,0,he,Ve),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+ve.width+"x"+ve.height+") to ("+he+"x"+Ve+")."),Re}else return"data"in I&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+ve.width+"x"+ve.height+")."),I;return I}function v(I){return I.generateMipmaps}function g(I){s.generateMipmap(I)}function C(I){return I.isWebGLCubeRenderTarget?s.TEXTURE_CUBE_MAP:I.isWebGL3DRenderTarget?s.TEXTURE_3D:I.isWebGLArrayRenderTarget||I.isCompressedArrayTexture?s.TEXTURE_2D_ARRAY:s.TEXTURE_2D}function L(I,A,ie,me,ve=!1){if(I!==null){if(s[I]!==void 0)return s[I];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+I+"'")}let he=A;if(A===s.RED&&(ie===s.FLOAT&&(he=s.R32F),ie===s.HALF_FLOAT&&(he=s.R16F),ie===s.UNSIGNED_BYTE&&(he=s.R8)),A===s.RED_INTEGER&&(ie===s.UNSIGNED_BYTE&&(he=s.R8UI),ie===s.UNSIGNED_SHORT&&(he=s.R16UI),ie===s.UNSIGNED_INT&&(he=s.R32UI),ie===s.BYTE&&(he=s.R8I),ie===s.SHORT&&(he=s.R16I),ie===s.INT&&(he=s.R32I)),A===s.RG&&(ie===s.FLOAT&&(he=s.RG32F),ie===s.HALF_FLOAT&&(he=s.RG16F),ie===s.UNSIGNED_BYTE&&(he=s.RG8)),A===s.RG_INTEGER&&(ie===s.UNSIGNED_BYTE&&(he=s.RG8UI),ie===s.UNSIGNED_SHORT&&(he=s.RG16UI),ie===s.UNSIGNED_INT&&(he=s.RG32UI),ie===s.BYTE&&(he=s.RG8I),ie===s.SHORT&&(he=s.RG16I),ie===s.INT&&(he=s.RG32I)),A===s.RGB_INTEGER&&(ie===s.UNSIGNED_BYTE&&(he=s.RGB8UI),ie===s.UNSIGNED_SHORT&&(he=s.RGB16UI),ie===s.UNSIGNED_INT&&(he=s.RGB32UI),ie===s.BYTE&&(he=s.RGB8I),ie===s.SHORT&&(he=s.RGB16I),ie===s.INT&&(he=s.RGB32I)),A===s.RGBA_INTEGER&&(ie===s.UNSIGNED_BYTE&&(he=s.RGBA8UI),ie===s.UNSIGNED_SHORT&&(he=s.RGBA16UI),ie===s.UNSIGNED_INT&&(he=s.RGBA32UI),ie===s.BYTE&&(he=s.RGBA8I),ie===s.SHORT&&(he=s.RGBA16I),ie===s.INT&&(he=s.RGBA32I)),A===s.RGB&&ie===s.UNSIGNED_INT_5_9_9_9_REV&&(he=s.RGB9_E5),A===s.RGBA){const Ve=ve?Gl:Mt.getTransfer(me);ie===s.FLOAT&&(he=s.RGBA32F),ie===s.HALF_FLOAT&&(he=s.RGBA16F),ie===s.UNSIGNED_BYTE&&(he=Ve===It?s.SRGB8_ALPHA8:s.RGBA8),ie===s.UNSIGNED_SHORT_4_4_4_4&&(he=s.RGBA4),ie===s.UNSIGNED_SHORT_5_5_5_1&&(he=s.RGB5_A1)}return(he===s.R16F||he===s.R32F||he===s.RG16F||he===s.RG32F||he===s.RGBA16F||he===s.RGBA32F)&&e.get("EXT_color_buffer_float"),he}function N(I,A){let ie;return I?A===null||A===es||A===Ks?ie=s.DEPTH24_STENCIL8:A===Gi?ie=s.DEPTH32F_STENCIL8:A===$a&&(ie=s.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):A===null||A===es||A===Ks?ie=s.DEPTH_COMPONENT24:A===Gi?ie=s.DEPTH_COMPONENT32F:A===$a&&(ie=s.DEPTH_COMPONENT16),ie}function V(I,A){return v(I)===!0||I.isFramebufferTexture&&I.minFilter!==pi&&I.minFilter!==Mi?Math.log2(Math.max(A.width,A.height))+1:I.mipmaps!==void 0&&I.mipmaps.length>0?I.mipmaps.length:I.isCompressedTexture&&Array.isArray(I.image)?A.mipmaps.length:1}function D(I){const A=I.target;A.removeEventListener("dispose",D),B(A),A.isVideoTexture&&_.delete(A)}function U(I){const A=I.target;A.removeEventListener("dispose",U),T(A)}function B(I){const A=r.get(I);if(A.__webglInit===void 0)return;const ie=I.source,me=y.get(ie);if(me){const ve=me[A.__cacheKey];ve.usedTimes--,ve.usedTimes===0&&P(I),Object.keys(me).length===0&&y.delete(ie)}r.remove(I)}function P(I){const A=r.get(I);s.deleteTexture(A.__webglTexture);const ie=I.source,me=y.get(ie);delete me[A.__cacheKey],d.memory.textures--}function T(I){const A=r.get(I);if(I.depthTexture&&(I.depthTexture.dispose(),r.remove(I.depthTexture)),I.isWebGLCubeRenderTarget)for(let me=0;me<6;me++){if(Array.isArray(A.__webglFramebuffer[me]))for(let ve=0;ve<A.__webglFramebuffer[me].length;ve++)s.deleteFramebuffer(A.__webglFramebuffer[me][ve]);else s.deleteFramebuffer(A.__webglFramebuffer[me]);A.__webglDepthbuffer&&s.deleteRenderbuffer(A.__webglDepthbuffer[me])}else{if(Array.isArray(A.__webglFramebuffer))for(let me=0;me<A.__webglFramebuffer.length;me++)s.deleteFramebuffer(A.__webglFramebuffer[me]);else s.deleteFramebuffer(A.__webglFramebuffer);if(A.__webglDepthbuffer&&s.deleteRenderbuffer(A.__webglDepthbuffer),A.__webglMultisampledFramebuffer&&s.deleteFramebuffer(A.__webglMultisampledFramebuffer),A.__webglColorRenderbuffer)for(let me=0;me<A.__webglColorRenderbuffer.length;me++)A.__webglColorRenderbuffer[me]&&s.deleteRenderbuffer(A.__webglColorRenderbuffer[me]);A.__webglDepthRenderbuffer&&s.deleteRenderbuffer(A.__webglDepthRenderbuffer)}const ie=I.textures;for(let me=0,ve=ie.length;me<ve;me++){const he=r.get(ie[me]);he.__webglTexture&&(s.deleteTexture(he.__webglTexture),d.memory.textures--),r.remove(ie[me])}r.remove(I)}let j=0;function re(){j=0}function Q(){const I=j;return I>=o.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+I+" texture units while this GPU supports only "+o.maxTextures),j+=1,I}function ce(I){const A=[];return A.push(I.wrapS),A.push(I.wrapT),A.push(I.wrapR||0),A.push(I.magFilter),A.push(I.minFilter),A.push(I.anisotropy),A.push(I.internalFormat),A.push(I.format),A.push(I.type),A.push(I.generateMipmaps),A.push(I.premultiplyAlpha),A.push(I.flipY),A.push(I.unpackAlignment),A.push(I.colorSpace),A.join()}function Y(I,A){const ie=r.get(I);if(I.isVideoTexture&&Ke(I),I.isRenderTargetTexture===!1&&I.version>0&&ie.__version!==I.version){const me=I.image;if(me===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(me.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{se(ie,I,A);return}}n.bindTexture(s.TEXTURE_2D,ie.__webglTexture,s.TEXTURE0+A)}function K(I,A){const ie=r.get(I);if(I.version>0&&ie.__version!==I.version){se(ie,I,A);return}n.bindTexture(s.TEXTURE_2D_ARRAY,ie.__webglTexture,s.TEXTURE0+A)}function G(I,A){const ie=r.get(I);if(I.version>0&&ie.__version!==I.version){se(ie,I,A);return}n.bindTexture(s.TEXTURE_3D,ie.__webglTexture,s.TEXTURE0+A)}function F(I,A){const ie=r.get(I);if(I.version>0&&ie.__version!==I.version){fe(ie,I,A);return}n.bindTexture(s.TEXTURE_CUBE_MAP,ie.__webglTexture,s.TEXTURE0+A)}const ee={[yd]:s.REPEAT,[Qr]:s.CLAMP_TO_EDGE,[Sd]:s.MIRRORED_REPEAT},ne={[pi]:s.NEAREST,[Dv]:s.NEAREST_MIPMAP_NEAREST,[ul]:s.NEAREST_MIPMAP_LINEAR,[Mi]:s.LINEAR,[Nu]:s.LINEAR_MIPMAP_NEAREST,[Jr]:s.LINEAR_MIPMAP_LINEAR},O={[Uv]:s.NEVER,[Hv]:s.ALWAYS,[kv]:s.LESS,[yg]:s.LEQUAL,[Fv]:s.EQUAL,[jv]:s.GEQUAL,[Ov]:s.GREATER,[Bv]:s.NOTEQUAL};function ae(I,A){if(A.type===Gi&&e.has("OES_texture_float_linear")===!1&&(A.magFilter===Mi||A.magFilter===Nu||A.magFilter===ul||A.magFilter===Jr||A.minFilter===Mi||A.minFilter===Nu||A.minFilter===ul||A.minFilter===Jr)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),s.texParameteri(I,s.TEXTURE_WRAP_S,ee[A.wrapS]),s.texParameteri(I,s.TEXTURE_WRAP_T,ee[A.wrapT]),(I===s.TEXTURE_3D||I===s.TEXTURE_2D_ARRAY)&&s.texParameteri(I,s.TEXTURE_WRAP_R,ee[A.wrapR]),s.texParameteri(I,s.TEXTURE_MAG_FILTER,ne[A.magFilter]),s.texParameteri(I,s.TEXTURE_MIN_FILTER,ne[A.minFilter]),A.compareFunction&&(s.texParameteri(I,s.TEXTURE_COMPARE_MODE,s.COMPARE_REF_TO_TEXTURE),s.texParameteri(I,s.TEXTURE_COMPARE_FUNC,O[A.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(A.magFilter===pi||A.minFilter!==ul&&A.minFilter!==Jr||A.type===Gi&&e.has("OES_texture_float_linear")===!1)return;if(A.anisotropy>1||r.get(A).__currentAnisotropy){const ie=e.get("EXT_texture_filter_anisotropic");s.texParameterf(I,ie.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(A.anisotropy,o.getMaxAnisotropy())),r.get(A).__currentAnisotropy=A.anisotropy}}}function Ae(I,A){let ie=!1;I.__webglInit===void 0&&(I.__webglInit=!0,A.addEventListener("dispose",D));const me=A.source;let ve=y.get(me);ve===void 0&&(ve={},y.set(me,ve));const he=ce(A);if(he!==I.__cacheKey){ve[he]===void 0&&(ve[he]={texture:s.createTexture(),usedTimes:0},d.memory.textures++,ie=!0),ve[he].usedTimes++;const Ve=ve[I.__cacheKey];Ve!==void 0&&(ve[I.__cacheKey].usedTimes--,Ve.usedTimes===0&&P(A)),I.__cacheKey=he,I.__webglTexture=ve[he].texture}return ie}function se(I,A,ie){let me=s.TEXTURE_2D;(A.isDataArrayTexture||A.isCompressedArrayTexture)&&(me=s.TEXTURE_2D_ARRAY),A.isData3DTexture&&(me=s.TEXTURE_3D);const ve=Ae(I,A),he=A.source;n.bindTexture(me,I.__webglTexture,s.TEXTURE0+ie);const Ve=r.get(he);if(he.version!==Ve.__version||ve===!0){n.activeTexture(s.TEXTURE0+ie);const Re=Mt.getPrimaries(Mt.workingColorSpace),Ue=A.colorSpace===Mr?null:Mt.getPrimaries(A.colorSpace),ht=A.colorSpace===Mr||Re===Ue?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,A.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,A.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,A.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,ht);let Ee=w(A.image,!1,o.maxTextureSize);Ee=Pt(A,Ee);const Fe=c.convert(A.format,A.colorSpace),Je=c.convert(A.type);let et=L(A.internalFormat,Fe,Je,A.colorSpace,A.isVideoTexture);ae(me,A);let Oe;const mt=A.mipmaps,st=A.isVideoTexture!==!0,Nt=Ve.__version===void 0||ve===!0,X=he.dataReady,Ne=V(A,Ee);if(A.isDepthTexture)et=N(A.format===Zs,A.type),Nt&&(st?n.texStorage2D(s.TEXTURE_2D,1,et,Ee.width,Ee.height):n.texImage2D(s.TEXTURE_2D,0,et,Ee.width,Ee.height,0,Fe,Je,null));else if(A.isDataTexture)if(mt.length>0){st&&Nt&&n.texStorage2D(s.TEXTURE_2D,Ne,et,mt[0].width,mt[0].height);for(let de=0,pe=mt.length;de<pe;de++)Oe=mt[de],st?X&&n.texSubImage2D(s.TEXTURE_2D,de,0,0,Oe.width,Oe.height,Fe,Je,Oe.data):n.texImage2D(s.TEXTURE_2D,de,et,Oe.width,Oe.height,0,Fe,Je,Oe.data);A.generateMipmaps=!1}else st?(Nt&&n.texStorage2D(s.TEXTURE_2D,Ne,et,Ee.width,Ee.height),X&&n.texSubImage2D(s.TEXTURE_2D,0,0,0,Ee.width,Ee.height,Fe,Je,Ee.data)):n.texImage2D(s.TEXTURE_2D,0,et,Ee.width,Ee.height,0,Fe,Je,Ee.data);else if(A.isCompressedTexture)if(A.isCompressedArrayTexture){st&&Nt&&n.texStorage3D(s.TEXTURE_2D_ARRAY,Ne,et,mt[0].width,mt[0].height,Ee.depth);for(let de=0,pe=mt.length;de<pe;de++)if(Oe=mt[de],A.format!==hi)if(Fe!==null)if(st){if(X)if(A.layerUpdates.size>0){const Le=Hm(Oe.width,Oe.height,A.format,A.type);for(const De of A.layerUpdates){const at=Oe.data.subarray(De*Le/Oe.data.BYTES_PER_ELEMENT,(De+1)*Le/Oe.data.BYTES_PER_ELEMENT);n.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,de,0,0,De,Oe.width,Oe.height,1,Fe,at)}A.clearLayerUpdates()}else n.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,de,0,0,0,Oe.width,Oe.height,Ee.depth,Fe,Oe.data)}else n.compressedTexImage3D(s.TEXTURE_2D_ARRAY,de,et,Oe.width,Oe.height,Ee.depth,0,Oe.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else st?X&&n.texSubImage3D(s.TEXTURE_2D_ARRAY,de,0,0,0,Oe.width,Oe.height,Ee.depth,Fe,Je,Oe.data):n.texImage3D(s.TEXTURE_2D_ARRAY,de,et,Oe.width,Oe.height,Ee.depth,0,Fe,Je,Oe.data)}else{st&&Nt&&n.texStorage2D(s.TEXTURE_2D,Ne,et,mt[0].width,mt[0].height);for(let de=0,pe=mt.length;de<pe;de++)Oe=mt[de],A.format!==hi?Fe!==null?st?X&&n.compressedTexSubImage2D(s.TEXTURE_2D,de,0,0,Oe.width,Oe.height,Fe,Oe.data):n.compressedTexImage2D(s.TEXTURE_2D,de,et,Oe.width,Oe.height,0,Oe.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):st?X&&n.texSubImage2D(s.TEXTURE_2D,de,0,0,Oe.width,Oe.height,Fe,Je,Oe.data):n.texImage2D(s.TEXTURE_2D,de,et,Oe.width,Oe.height,0,Fe,Je,Oe.data)}else if(A.isDataArrayTexture)if(st){if(Nt&&n.texStorage3D(s.TEXTURE_2D_ARRAY,Ne,et,Ee.width,Ee.height,Ee.depth),X)if(A.layerUpdates.size>0){const de=Hm(Ee.width,Ee.height,A.format,A.type);for(const pe of A.layerUpdates){const Le=Ee.data.subarray(pe*de/Ee.data.BYTES_PER_ELEMENT,(pe+1)*de/Ee.data.BYTES_PER_ELEMENT);n.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,pe,Ee.width,Ee.height,1,Fe,Je,Le)}A.clearLayerUpdates()}else n.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,0,Ee.width,Ee.height,Ee.depth,Fe,Je,Ee.data)}else n.texImage3D(s.TEXTURE_2D_ARRAY,0,et,Ee.width,Ee.height,Ee.depth,0,Fe,Je,Ee.data);else if(A.isData3DTexture)st?(Nt&&n.texStorage3D(s.TEXTURE_3D,Ne,et,Ee.width,Ee.height,Ee.depth),X&&n.texSubImage3D(s.TEXTURE_3D,0,0,0,0,Ee.width,Ee.height,Ee.depth,Fe,Je,Ee.data)):n.texImage3D(s.TEXTURE_3D,0,et,Ee.width,Ee.height,Ee.depth,0,Fe,Je,Ee.data);else if(A.isFramebufferTexture){if(Nt)if(st)n.texStorage2D(s.TEXTURE_2D,Ne,et,Ee.width,Ee.height);else{let de=Ee.width,pe=Ee.height;for(let Le=0;Le<Ne;Le++)n.texImage2D(s.TEXTURE_2D,Le,et,de,pe,0,Fe,Je,null),de>>=1,pe>>=1}}else if(mt.length>0){if(st&&Nt){const de=$e(mt[0]);n.texStorage2D(s.TEXTURE_2D,Ne,et,de.width,de.height)}for(let de=0,pe=mt.length;de<pe;de++)Oe=mt[de],st?X&&n.texSubImage2D(s.TEXTURE_2D,de,0,0,Fe,Je,Oe):n.texImage2D(s.TEXTURE_2D,de,et,Fe,Je,Oe);A.generateMipmaps=!1}else if(st){if(Nt){const de=$e(Ee);n.texStorage2D(s.TEXTURE_2D,Ne,et,de.width,de.height)}X&&n.texSubImage2D(s.TEXTURE_2D,0,0,0,Fe,Je,Ee)}else n.texImage2D(s.TEXTURE_2D,0,et,Fe,Je,Ee);v(A)&&g(me),Ve.__version=he.version,A.onUpdate&&A.onUpdate(A)}I.__version=A.version}function fe(I,A,ie){if(A.image.length!==6)return;const me=Ae(I,A),ve=A.source;n.bindTexture(s.TEXTURE_CUBE_MAP,I.__webglTexture,s.TEXTURE0+ie);const he=r.get(ve);if(ve.version!==he.__version||me===!0){n.activeTexture(s.TEXTURE0+ie);const Ve=Mt.getPrimaries(Mt.workingColorSpace),Re=A.colorSpace===Mr?null:Mt.getPrimaries(A.colorSpace),Ue=A.colorSpace===Mr||Ve===Re?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,A.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,A.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,A.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ue);const ht=A.isCompressedTexture||A.image[0].isCompressedTexture,Ee=A.image[0]&&A.image[0].isDataTexture,Fe=[];for(let pe=0;pe<6;pe++)!ht&&!Ee?Fe[pe]=w(A.image[pe],!0,o.maxCubemapSize):Fe[pe]=Ee?A.image[pe].image:A.image[pe],Fe[pe]=Pt(A,Fe[pe]);const Je=Fe[0],et=c.convert(A.format,A.colorSpace),Oe=c.convert(A.type),mt=L(A.internalFormat,et,Oe,A.colorSpace),st=A.isVideoTexture!==!0,Nt=he.__version===void 0||me===!0,X=ve.dataReady;let Ne=V(A,Je);ae(s.TEXTURE_CUBE_MAP,A);let de;if(ht){st&&Nt&&n.texStorage2D(s.TEXTURE_CUBE_MAP,Ne,mt,Je.width,Je.height);for(let pe=0;pe<6;pe++){de=Fe[pe].mipmaps;for(let Le=0;Le<de.length;Le++){const De=de[Le];A.format!==hi?et!==null?st?X&&n.compressedTexSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+pe,Le,0,0,De.width,De.height,et,De.data):n.compressedTexImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+pe,Le,mt,De.width,De.height,0,De.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):st?X&&n.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+pe,Le,0,0,De.width,De.height,et,Oe,De.data):n.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+pe,Le,mt,De.width,De.height,0,et,Oe,De.data)}}}else{if(de=A.mipmaps,st&&Nt){de.length>0&&Ne++;const pe=$e(Fe[0]);n.texStorage2D(s.TEXTURE_CUBE_MAP,Ne,mt,pe.width,pe.height)}for(let pe=0;pe<6;pe++)if(Ee){st?X&&n.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+pe,0,0,0,Fe[pe].width,Fe[pe].height,et,Oe,Fe[pe].data):n.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+pe,0,mt,Fe[pe].width,Fe[pe].height,0,et,Oe,Fe[pe].data);for(let Le=0;Le<de.length;Le++){const at=de[Le].image[pe].image;st?X&&n.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+pe,Le+1,0,0,at.width,at.height,et,Oe,at.data):n.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+pe,Le+1,mt,at.width,at.height,0,et,Oe,at.data)}}else{st?X&&n.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+pe,0,0,0,et,Oe,Fe[pe]):n.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+pe,0,mt,et,Oe,Fe[pe]);for(let Le=0;Le<de.length;Le++){const De=de[Le];st?X&&n.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+pe,Le+1,0,0,et,Oe,De.image[pe]):n.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+pe,Le+1,mt,et,Oe,De.image[pe])}}}v(A)&&g(s.TEXTURE_CUBE_MAP),he.__version=ve.version,A.onUpdate&&A.onUpdate(A)}I.__version=A.version}function Me(I,A,ie,me,ve,he){const Ve=c.convert(ie.format,ie.colorSpace),Re=c.convert(ie.type),Ue=L(ie.internalFormat,Ve,Re,ie.colorSpace),ht=r.get(A),Ee=r.get(ie);if(Ee.__renderTarget=A,!ht.__hasExternalTextures){const Fe=Math.max(1,A.width>>he),Je=Math.max(1,A.height>>he);ve===s.TEXTURE_3D||ve===s.TEXTURE_2D_ARRAY?n.texImage3D(ve,he,Ue,Fe,Je,A.depth,0,Ve,Re,null):n.texImage2D(ve,he,Ue,Fe,Je,0,Ve,Re,null)}n.bindFramebuffer(s.FRAMEBUFFER,I),ot(A)?f.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,me,ve,Ee.__webglTexture,0,tt(A)):(ve===s.TEXTURE_2D||ve>=s.TEXTURE_CUBE_MAP_POSITIVE_X&&ve<=s.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&s.framebufferTexture2D(s.FRAMEBUFFER,me,ve,Ee.__webglTexture,he),n.bindFramebuffer(s.FRAMEBUFFER,null)}function ye(I,A,ie){if(s.bindRenderbuffer(s.RENDERBUFFER,I),A.depthBuffer){const me=A.depthTexture,ve=me&&me.isDepthTexture?me.type:null,he=N(A.stencilBuffer,ve),Ve=A.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,Re=tt(A);ot(A)?f.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,Re,he,A.width,A.height):ie?s.renderbufferStorageMultisample(s.RENDERBUFFER,Re,he,A.width,A.height):s.renderbufferStorage(s.RENDERBUFFER,he,A.width,A.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,Ve,s.RENDERBUFFER,I)}else{const me=A.textures;for(let ve=0;ve<me.length;ve++){const he=me[ve],Ve=c.convert(he.format,he.colorSpace),Re=c.convert(he.type),Ue=L(he.internalFormat,Ve,Re,he.colorSpace),ht=tt(A);ie&&ot(A)===!1?s.renderbufferStorageMultisample(s.RENDERBUFFER,ht,Ue,A.width,A.height):ot(A)?f.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,ht,Ue,A.width,A.height):s.renderbufferStorage(s.RENDERBUFFER,Ue,A.width,A.height)}}s.bindRenderbuffer(s.RENDERBUFFER,null)}function Ce(I,A){if(A&&A.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(n.bindFramebuffer(s.FRAMEBUFFER,I),!(A.depthTexture&&A.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const me=r.get(A.depthTexture);me.__renderTarget=A,(!me.__webglTexture||A.depthTexture.image.width!==A.width||A.depthTexture.image.height!==A.height)&&(A.depthTexture.image.width=A.width,A.depthTexture.image.height=A.height,A.depthTexture.needsUpdate=!0),Y(A.depthTexture,0);const ve=me.__webglTexture,he=tt(A);if(A.depthTexture.format===Vs)ot(A)?f.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.TEXTURE_2D,ve,0,he):s.framebufferTexture2D(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.TEXTURE_2D,ve,0);else if(A.depthTexture.format===Zs)ot(A)?f.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.TEXTURE_2D,ve,0,he):s.framebufferTexture2D(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.TEXTURE_2D,ve,0);else throw new Error("Unknown depthTexture format")}function Ie(I){const A=r.get(I),ie=I.isWebGLCubeRenderTarget===!0;if(A.__boundDepthTexture!==I.depthTexture){const me=I.depthTexture;if(A.__depthDisposeCallback&&A.__depthDisposeCallback(),me){const ve=()=>{delete A.__boundDepthTexture,delete A.__depthDisposeCallback,me.removeEventListener("dispose",ve)};me.addEventListener("dispose",ve),A.__depthDisposeCallback=ve}A.__boundDepthTexture=me}if(I.depthTexture&&!A.__autoAllocateDepthBuffer){if(ie)throw new Error("target.depthTexture not supported in Cube render targets");Ce(A.__webglFramebuffer,I)}else if(ie){A.__webglDepthbuffer=[];for(let me=0;me<6;me++)if(n.bindFramebuffer(s.FRAMEBUFFER,A.__webglFramebuffer[me]),A.__webglDepthbuffer[me]===void 0)A.__webglDepthbuffer[me]=s.createRenderbuffer(),ye(A.__webglDepthbuffer[me],I,!1);else{const ve=I.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,he=A.__webglDepthbuffer[me];s.bindRenderbuffer(s.RENDERBUFFER,he),s.framebufferRenderbuffer(s.FRAMEBUFFER,ve,s.RENDERBUFFER,he)}}else if(n.bindFramebuffer(s.FRAMEBUFFER,A.__webglFramebuffer),A.__webglDepthbuffer===void 0)A.__webglDepthbuffer=s.createRenderbuffer(),ye(A.__webglDepthbuffer,I,!1);else{const me=I.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,ve=A.__webglDepthbuffer;s.bindRenderbuffer(s.RENDERBUFFER,ve),s.framebufferRenderbuffer(s.FRAMEBUFFER,me,s.RENDERBUFFER,ve)}n.bindFramebuffer(s.FRAMEBUFFER,null)}function Ye(I,A,ie){const me=r.get(I);A!==void 0&&Me(me.__webglFramebuffer,I,I.texture,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,0),ie!==void 0&&Ie(I)}function Et(I){const A=I.texture,ie=r.get(I),me=r.get(A);I.addEventListener("dispose",U);const ve=I.textures,he=I.isWebGLCubeRenderTarget===!0,Ve=ve.length>1;if(Ve||(me.__webglTexture===void 0&&(me.__webglTexture=s.createTexture()),me.__version=A.version,d.memory.textures++),he){ie.__webglFramebuffer=[];for(let Re=0;Re<6;Re++)if(A.mipmaps&&A.mipmaps.length>0){ie.__webglFramebuffer[Re]=[];for(let Ue=0;Ue<A.mipmaps.length;Ue++)ie.__webglFramebuffer[Re][Ue]=s.createFramebuffer()}else ie.__webglFramebuffer[Re]=s.createFramebuffer()}else{if(A.mipmaps&&A.mipmaps.length>0){ie.__webglFramebuffer=[];for(let Re=0;Re<A.mipmaps.length;Re++)ie.__webglFramebuffer[Re]=s.createFramebuffer()}else ie.__webglFramebuffer=s.createFramebuffer();if(Ve)for(let Re=0,Ue=ve.length;Re<Ue;Re++){const ht=r.get(ve[Re]);ht.__webglTexture===void 0&&(ht.__webglTexture=s.createTexture(),d.memory.textures++)}if(I.samples>0&&ot(I)===!1){ie.__webglMultisampledFramebuffer=s.createFramebuffer(),ie.__webglColorRenderbuffer=[],n.bindFramebuffer(s.FRAMEBUFFER,ie.__webglMultisampledFramebuffer);for(let Re=0;Re<ve.length;Re++){const Ue=ve[Re];ie.__webglColorRenderbuffer[Re]=s.createRenderbuffer(),s.bindRenderbuffer(s.RENDERBUFFER,ie.__webglColorRenderbuffer[Re]);const ht=c.convert(Ue.format,Ue.colorSpace),Ee=c.convert(Ue.type),Fe=L(Ue.internalFormat,ht,Ee,Ue.colorSpace,I.isXRRenderTarget===!0),Je=tt(I);s.renderbufferStorageMultisample(s.RENDERBUFFER,Je,Fe,I.width,I.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+Re,s.RENDERBUFFER,ie.__webglColorRenderbuffer[Re])}s.bindRenderbuffer(s.RENDERBUFFER,null),I.depthBuffer&&(ie.__webglDepthRenderbuffer=s.createRenderbuffer(),ye(ie.__webglDepthRenderbuffer,I,!0)),n.bindFramebuffer(s.FRAMEBUFFER,null)}}if(he){n.bindTexture(s.TEXTURE_CUBE_MAP,me.__webglTexture),ae(s.TEXTURE_CUBE_MAP,A);for(let Re=0;Re<6;Re++)if(A.mipmaps&&A.mipmaps.length>0)for(let Ue=0;Ue<A.mipmaps.length;Ue++)Me(ie.__webglFramebuffer[Re][Ue],I,A,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+Re,Ue);else Me(ie.__webglFramebuffer[Re],I,A,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+Re,0);v(A)&&g(s.TEXTURE_CUBE_MAP),n.unbindTexture()}else if(Ve){for(let Re=0,Ue=ve.length;Re<Ue;Re++){const ht=ve[Re],Ee=r.get(ht);n.bindTexture(s.TEXTURE_2D,Ee.__webglTexture),ae(s.TEXTURE_2D,ht),Me(ie.__webglFramebuffer,I,ht,s.COLOR_ATTACHMENT0+Re,s.TEXTURE_2D,0),v(ht)&&g(s.TEXTURE_2D)}n.unbindTexture()}else{let Re=s.TEXTURE_2D;if((I.isWebGL3DRenderTarget||I.isWebGLArrayRenderTarget)&&(Re=I.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),n.bindTexture(Re,me.__webglTexture),ae(Re,A),A.mipmaps&&A.mipmaps.length>0)for(let Ue=0;Ue<A.mipmaps.length;Ue++)Me(ie.__webglFramebuffer[Ue],I,A,s.COLOR_ATTACHMENT0,Re,Ue);else Me(ie.__webglFramebuffer,I,A,s.COLOR_ATTACHMENT0,Re,0);v(A)&&g(Re),n.unbindTexture()}I.depthBuffer&&Ie(I)}function pt(I){const A=I.textures;for(let ie=0,me=A.length;ie<me;ie++){const ve=A[ie];if(v(ve)){const he=C(I),Ve=r.get(ve).__webglTexture;n.bindTexture(he,Ve),g(he),n.unbindTexture()}}}const Lt=[],z=[];function ft(I){if(I.samples>0){if(ot(I)===!1){const A=I.textures,ie=I.width,me=I.height;let ve=s.COLOR_BUFFER_BIT;const he=I.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,Ve=r.get(I),Re=A.length>1;if(Re)for(let Ue=0;Ue<A.length;Ue++)n.bindFramebuffer(s.FRAMEBUFFER,Ve.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+Ue,s.RENDERBUFFER,null),n.bindFramebuffer(s.FRAMEBUFFER,Ve.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+Ue,s.TEXTURE_2D,null,0);n.bindFramebuffer(s.READ_FRAMEBUFFER,Ve.__webglMultisampledFramebuffer),n.bindFramebuffer(s.DRAW_FRAMEBUFFER,Ve.__webglFramebuffer);for(let Ue=0;Ue<A.length;Ue++){if(I.resolveDepthBuffer&&(I.depthBuffer&&(ve|=s.DEPTH_BUFFER_BIT),I.stencilBuffer&&I.resolveStencilBuffer&&(ve|=s.STENCIL_BUFFER_BIT)),Re){s.framebufferRenderbuffer(s.READ_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.RENDERBUFFER,Ve.__webglColorRenderbuffer[Ue]);const ht=r.get(A[Ue]).__webglTexture;s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,ht,0)}s.blitFramebuffer(0,0,ie,me,0,0,ie,me,ve,s.NEAREST),p===!0&&(Lt.length=0,z.length=0,Lt.push(s.COLOR_ATTACHMENT0+Ue),I.depthBuffer&&I.resolveDepthBuffer===!1&&(Lt.push(he),z.push(he),s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,z)),s.invalidateFramebuffer(s.READ_FRAMEBUFFER,Lt))}if(n.bindFramebuffer(s.READ_FRAMEBUFFER,null),n.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),Re)for(let Ue=0;Ue<A.length;Ue++){n.bindFramebuffer(s.FRAMEBUFFER,Ve.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+Ue,s.RENDERBUFFER,Ve.__webglColorRenderbuffer[Ue]);const ht=r.get(A[Ue]).__webglTexture;n.bindFramebuffer(s.FRAMEBUFFER,Ve.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+Ue,s.TEXTURE_2D,ht,0)}n.bindFramebuffer(s.DRAW_FRAMEBUFFER,Ve.__webglMultisampledFramebuffer)}else if(I.depthBuffer&&I.resolveDepthBuffer===!1&&p){const A=I.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,[A])}}}function tt(I){return Math.min(o.maxSamples,I.samples)}function ot(I){const A=r.get(I);return I.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&A.__useRenderToTexture!==!1}function Ke(I){const A=d.render.frame;_.get(I)!==A&&(_.set(I,A),I.update())}function Pt(I,A){const ie=I.colorSpace,me=I.format,ve=I.type;return I.isCompressedTexture===!0||I.isVideoTexture===!0||ie!==ta&&ie!==Mr&&(Mt.getTransfer(ie)===It?(me!==hi||ve!==qi)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",ie)),A}function $e(I){return typeof HTMLImageElement<"u"&&I instanceof HTMLImageElement?(x.width=I.naturalWidth||I.width,x.height=I.naturalHeight||I.height):typeof VideoFrame<"u"&&I instanceof VideoFrame?(x.width=I.displayWidth,x.height=I.displayHeight):(x.width=I.width,x.height=I.height),x}this.allocateTextureUnit=Q,this.resetTextureUnits=re,this.setTexture2D=Y,this.setTexture2DArray=K,this.setTexture3D=G,this.setTextureCube=F,this.rebindTextures=Ye,this.setupRenderTarget=Et,this.updateRenderTargetMipmap=pt,this.updateMultisampleRenderTarget=ft,this.setupDepthRenderbuffer=Ie,this.setupFrameBufferTexture=Me,this.useMultisampledRTT=ot}function q1(s,e){function n(r,o=Mr){let c;const d=Mt.getTransfer(o);if(r===qi)return s.UNSIGNED_BYTE;if(r===nf)return s.UNSIGNED_SHORT_4_4_4_4;if(r===rf)return s.UNSIGNED_SHORT_5_5_5_1;if(r===dg)return s.UNSIGNED_INT_5_9_9_9_REV;if(r===cg)return s.BYTE;if(r===ug)return s.SHORT;if(r===$a)return s.UNSIGNED_SHORT;if(r===tf)return s.INT;if(r===es)return s.UNSIGNED_INT;if(r===Gi)return s.FLOAT;if(r===Za)return s.HALF_FLOAT;if(r===fg)return s.ALPHA;if(r===hg)return s.RGB;if(r===hi)return s.RGBA;if(r===pg)return s.LUMINANCE;if(r===mg)return s.LUMINANCE_ALPHA;if(r===Vs)return s.DEPTH_COMPONENT;if(r===Zs)return s.DEPTH_STENCIL;if(r===gg)return s.RED;if(r===sf)return s.RED_INTEGER;if(r===xg)return s.RG;if(r===af)return s.RG_INTEGER;if(r===of)return s.RGBA_INTEGER;if(r===Dl||r===Ll||r===Il||r===zl)if(d===It)if(c=e.get("WEBGL_compressed_texture_s3tc_srgb"),c!==null){if(r===Dl)return c.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(r===Ll)return c.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(r===Il)return c.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(r===zl)return c.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(c=e.get("WEBGL_compressed_texture_s3tc"),c!==null){if(r===Dl)return c.COMPRESSED_RGB_S3TC_DXT1_EXT;if(r===Ll)return c.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(r===Il)return c.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(r===zl)return c.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(r===Md||r===Ed||r===wd||r===bd)if(c=e.get("WEBGL_compressed_texture_pvrtc"),c!==null){if(r===Md)return c.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(r===Ed)return c.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(r===wd)return c.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(r===bd)return c.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(r===Td||r===Ad||r===Cd)if(c=e.get("WEBGL_compressed_texture_etc"),c!==null){if(r===Td||r===Ad)return d===It?c.COMPRESSED_SRGB8_ETC2:c.COMPRESSED_RGB8_ETC2;if(r===Cd)return d===It?c.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:c.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(r===Rd||r===Nd||r===Pd||r===Dd||r===Ld||r===Id||r===zd||r===Ud||r===kd||r===Fd||r===Od||r===Bd||r===jd||r===Hd)if(c=e.get("WEBGL_compressed_texture_astc"),c!==null){if(r===Rd)return d===It?c.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:c.COMPRESSED_RGBA_ASTC_4x4_KHR;if(r===Nd)return d===It?c.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:c.COMPRESSED_RGBA_ASTC_5x4_KHR;if(r===Pd)return d===It?c.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:c.COMPRESSED_RGBA_ASTC_5x5_KHR;if(r===Dd)return d===It?c.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:c.COMPRESSED_RGBA_ASTC_6x5_KHR;if(r===Ld)return d===It?c.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:c.COMPRESSED_RGBA_ASTC_6x6_KHR;if(r===Id)return d===It?c.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:c.COMPRESSED_RGBA_ASTC_8x5_KHR;if(r===zd)return d===It?c.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:c.COMPRESSED_RGBA_ASTC_8x6_KHR;if(r===Ud)return d===It?c.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:c.COMPRESSED_RGBA_ASTC_8x8_KHR;if(r===kd)return d===It?c.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:c.COMPRESSED_RGBA_ASTC_10x5_KHR;if(r===Fd)return d===It?c.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:c.COMPRESSED_RGBA_ASTC_10x6_KHR;if(r===Od)return d===It?c.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:c.COMPRESSED_RGBA_ASTC_10x8_KHR;if(r===Bd)return d===It?c.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:c.COMPRESSED_RGBA_ASTC_10x10_KHR;if(r===jd)return d===It?c.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:c.COMPRESSED_RGBA_ASTC_12x10_KHR;if(r===Hd)return d===It?c.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:c.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(r===Ul||r===Vd||r===Gd)if(c=e.get("EXT_texture_compression_bptc"),c!==null){if(r===Ul)return d===It?c.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:c.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(r===Vd)return c.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(r===Gd)return c.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(r===vg||r===Wd||r===Xd||r===qd)if(c=e.get("EXT_texture_compression_rgtc"),c!==null){if(r===Ul)return c.COMPRESSED_RED_RGTC1_EXT;if(r===Wd)return c.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(r===Xd)return c.COMPRESSED_RED_GREEN_RGTC2_EXT;if(r===qd)return c.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return r===Ks?s.UNSIGNED_INT_24_8:s[r]!==void 0?s[r]:null}return{convert:n}}class $1 extends Vn{constructor(e=[]){super(),this.isArrayCamera=!0,this.cameras=e}}class Wa extends _n{constructor(){super(),this.isGroup=!0,this.type="Group"}}const Y1={type:"move"};class sd{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Wa,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Wa,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new J,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new J),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Wa,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new J,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new J),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const n=this._hand;if(n)for(const r of e.hand.values())this._getHandJoint(n,r)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,n,r){let o=null,c=null,d=null;const f=this._targetRay,p=this._grip,x=this._hand;if(e&&n.session.visibilityState!=="visible-blurred"){if(x&&e.hand){d=!0;for(const w of e.hand.values()){const v=n.getJointPose(w,r),g=this._getHandJoint(x,w);v!==null&&(g.matrix.fromArray(v.transform.matrix),g.matrix.decompose(g.position,g.rotation,g.scale),g.matrixWorldNeedsUpdate=!0,g.jointRadius=v.radius),g.visible=v!==null}const _=x.joints["index-finger-tip"],S=x.joints["thumb-tip"],y=_.position.distanceTo(S.position),M=.02,E=.005;x.inputState.pinching&&y>M+E?(x.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!x.inputState.pinching&&y<=M-E&&(x.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else p!==null&&e.gripSpace&&(c=n.getPose(e.gripSpace,r),c!==null&&(p.matrix.fromArray(c.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,c.linearVelocity?(p.hasLinearVelocity=!0,p.linearVelocity.copy(c.linearVelocity)):p.hasLinearVelocity=!1,c.angularVelocity?(p.hasAngularVelocity=!0,p.angularVelocity.copy(c.angularVelocity)):p.hasAngularVelocity=!1));f!==null&&(o=n.getPose(e.targetRaySpace,r),o===null&&c!==null&&(o=c),o!==null&&(f.matrix.fromArray(o.transform.matrix),f.matrix.decompose(f.position,f.rotation,f.scale),f.matrixWorldNeedsUpdate=!0,o.linearVelocity?(f.hasLinearVelocity=!0,f.linearVelocity.copy(o.linearVelocity)):f.hasLinearVelocity=!1,o.angularVelocity?(f.hasAngularVelocity=!0,f.angularVelocity.copy(o.angularVelocity)):f.hasAngularVelocity=!1,this.dispatchEvent(Y1)))}return f!==null&&(f.visible=o!==null),p!==null&&(p.visible=c!==null),x!==null&&(x.visible=d!==null),this}_getHandJoint(e,n){if(e.joints[n.jointName]===void 0){const r=new Wa;r.matrixAutoUpdate=!1,r.visible=!1,e.joints[n.jointName]=r,e.add(r)}return e.joints[n.jointName]}}const K1=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Z1=`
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

}`;class Q1{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,n,r){if(this.texture===null){const o=new Un,c=e.properties.get(o);c.__webglTexture=n.texture,(n.depthNear!=r.depthNear||n.depthFar!=r.depthFar)&&(this.depthNear=n.depthNear,this.depthFar=n.depthFar),this.texture=o}}getMesh(e){if(this.texture!==null&&this.mesh===null){const n=e.cameras[0].viewport,r=new Tr({vertexShader:K1,fragmentShader:Z1,uniforms:{depthColor:{value:this.texture},depthWidth:{value:n.z},depthHeight:{value:n.w}}});this.mesh=new vn(new Wl(20,20),r)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class J1 extends na{constructor(e,n){super();const r=this;let o=null,c=1,d=null,f="local-floor",p=1,x=null,_=null,S=null,y=null,M=null,E=null;const w=new Q1,v=n.getContextAttributes();let g=null,C=null;const L=[],N=[],V=new Tt;let D=null;const U=new Vn;U.viewport=new zt;const B=new Vn;B.viewport=new zt;const P=[U,B],T=new $1;let j=null,re=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(se){let fe=L[se];return fe===void 0&&(fe=new sd,L[se]=fe),fe.getTargetRaySpace()},this.getControllerGrip=function(se){let fe=L[se];return fe===void 0&&(fe=new sd,L[se]=fe),fe.getGripSpace()},this.getHand=function(se){let fe=L[se];return fe===void 0&&(fe=new sd,L[se]=fe),fe.getHandSpace()};function Q(se){const fe=N.indexOf(se.inputSource);if(fe===-1)return;const Me=L[fe];Me!==void 0&&(Me.update(se.inputSource,se.frame,x||d),Me.dispatchEvent({type:se.type,data:se.inputSource}))}function ce(){o.removeEventListener("select",Q),o.removeEventListener("selectstart",Q),o.removeEventListener("selectend",Q),o.removeEventListener("squeeze",Q),o.removeEventListener("squeezestart",Q),o.removeEventListener("squeezeend",Q),o.removeEventListener("end",ce),o.removeEventListener("inputsourceschange",Y);for(let se=0;se<L.length;se++){const fe=N[se];fe!==null&&(N[se]=null,L[se].disconnect(fe))}j=null,re=null,w.reset(),e.setRenderTarget(g),M=null,y=null,S=null,o=null,C=null,Ae.stop(),r.isPresenting=!1,e.setPixelRatio(D),e.setSize(V.width,V.height,!1),r.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(se){c=se,r.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(se){f=se,r.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return x||d},this.setReferenceSpace=function(se){x=se},this.getBaseLayer=function(){return y!==null?y:M},this.getBinding=function(){return S},this.getFrame=function(){return E},this.getSession=function(){return o},this.setSession=async function(se){if(o=se,o!==null){if(g=e.getRenderTarget(),o.addEventListener("select",Q),o.addEventListener("selectstart",Q),o.addEventListener("selectend",Q),o.addEventListener("squeeze",Q),o.addEventListener("squeezestart",Q),o.addEventListener("squeezeend",Q),o.addEventListener("end",ce),o.addEventListener("inputsourceschange",Y),v.xrCompatible!==!0&&await n.makeXRCompatible(),D=e.getPixelRatio(),e.getSize(V),o.renderState.layers===void 0){const fe={antialias:v.antialias,alpha:!0,depth:v.depth,stencil:v.stencil,framebufferScaleFactor:c};M=new XRWebGLLayer(o,n,fe),o.updateRenderState({baseLayer:M}),e.setPixelRatio(1),e.setSize(M.framebufferWidth,M.framebufferHeight,!1),C=new ts(M.framebufferWidth,M.framebufferHeight,{format:hi,type:qi,colorSpace:e.outputColorSpace,stencilBuffer:v.stencil})}else{let fe=null,Me=null,ye=null;v.depth&&(ye=v.stencil?n.DEPTH24_STENCIL8:n.DEPTH_COMPONENT24,fe=v.stencil?Zs:Vs,Me=v.stencil?Ks:es);const Ce={colorFormat:n.RGBA8,depthFormat:ye,scaleFactor:c};S=new XRWebGLBinding(o,n),y=S.createProjectionLayer(Ce),o.updateRenderState({layers:[y]}),e.setPixelRatio(1),e.setSize(y.textureWidth,y.textureHeight,!1),C=new ts(y.textureWidth,y.textureHeight,{format:hi,type:qi,depthTexture:new Ig(y.textureWidth,y.textureHeight,Me,void 0,void 0,void 0,void 0,void 0,void 0,fe),stencilBuffer:v.stencil,colorSpace:e.outputColorSpace,samples:v.antialias?4:0,resolveDepthBuffer:y.ignoreDepthValues===!1})}C.isXRRenderTarget=!0,this.setFoveation(p),x=null,d=await o.requestReferenceSpace(f),Ae.setContext(o),Ae.start(),r.isPresenting=!0,r.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(o!==null)return o.environmentBlendMode},this.getDepthTexture=function(){return w.getDepthTexture()};function Y(se){for(let fe=0;fe<se.removed.length;fe++){const Me=se.removed[fe],ye=N.indexOf(Me);ye>=0&&(N[ye]=null,L[ye].disconnect(Me))}for(let fe=0;fe<se.added.length;fe++){const Me=se.added[fe];let ye=N.indexOf(Me);if(ye===-1){for(let Ie=0;Ie<L.length;Ie++)if(Ie>=N.length){N.push(Me),ye=Ie;break}else if(N[Ie]===null){N[Ie]=Me,ye=Ie;break}if(ye===-1)break}const Ce=L[ye];Ce&&Ce.connect(Me)}}const K=new J,G=new J;function F(se,fe,Me){K.setFromMatrixPosition(fe.matrixWorld),G.setFromMatrixPosition(Me.matrixWorld);const ye=K.distanceTo(G),Ce=fe.projectionMatrix.elements,Ie=Me.projectionMatrix.elements,Ye=Ce[14]/(Ce[10]-1),Et=Ce[14]/(Ce[10]+1),pt=(Ce[9]+1)/Ce[5],Lt=(Ce[9]-1)/Ce[5],z=(Ce[8]-1)/Ce[0],ft=(Ie[8]+1)/Ie[0],tt=Ye*z,ot=Ye*ft,Ke=ye/(-z+ft),Pt=Ke*-z;if(fe.matrixWorld.decompose(se.position,se.quaternion,se.scale),se.translateX(Pt),se.translateZ(Ke),se.matrixWorld.compose(se.position,se.quaternion,se.scale),se.matrixWorldInverse.copy(se.matrixWorld).invert(),Ce[10]===-1)se.projectionMatrix.copy(fe.projectionMatrix),se.projectionMatrixInverse.copy(fe.projectionMatrixInverse);else{const $e=Ye+Ke,I=Et+Ke,A=tt-Pt,ie=ot+(ye-Pt),me=pt*Et/I*$e,ve=Lt*Et/I*$e;se.projectionMatrix.makePerspective(A,ie,me,ve,$e,I),se.projectionMatrixInverse.copy(se.projectionMatrix).invert()}}function ee(se,fe){fe===null?se.matrixWorld.copy(se.matrix):se.matrixWorld.multiplyMatrices(fe.matrixWorld,se.matrix),se.matrixWorldInverse.copy(se.matrixWorld).invert()}this.updateCamera=function(se){if(o===null)return;let fe=se.near,Me=se.far;w.texture!==null&&(w.depthNear>0&&(fe=w.depthNear),w.depthFar>0&&(Me=w.depthFar)),T.near=B.near=U.near=fe,T.far=B.far=U.far=Me,(j!==T.near||re!==T.far)&&(o.updateRenderState({depthNear:T.near,depthFar:T.far}),j=T.near,re=T.far),U.layers.mask=se.layers.mask|2,B.layers.mask=se.layers.mask|4,T.layers.mask=U.layers.mask|B.layers.mask;const ye=se.parent,Ce=T.cameras;ee(T,ye);for(let Ie=0;Ie<Ce.length;Ie++)ee(Ce[Ie],ye);Ce.length===2?F(T,U,B):T.projectionMatrix.copy(U.projectionMatrix),ne(se,T,ye)};function ne(se,fe,Me){Me===null?se.matrix.copy(fe.matrixWorld):(se.matrix.copy(Me.matrixWorld),se.matrix.invert(),se.matrix.multiply(fe.matrixWorld)),se.matrix.decompose(se.position,se.quaternion,se.scale),se.updateMatrixWorld(!0),se.projectionMatrix.copy(fe.projectionMatrix),se.projectionMatrixInverse.copy(fe.projectionMatrixInverse),se.isPerspectiveCamera&&(se.fov=$d*2*Math.atan(1/se.projectionMatrix.elements[5]),se.zoom=1)}this.getCamera=function(){return T},this.getFoveation=function(){if(!(y===null&&M===null))return p},this.setFoveation=function(se){p=se,y!==null&&(y.fixedFoveation=se),M!==null&&M.fixedFoveation!==void 0&&(M.fixedFoveation=se)},this.hasDepthSensing=function(){return w.texture!==null},this.getDepthSensingMesh=function(){return w.getMesh(T)};let O=null;function ae(se,fe){if(_=fe.getViewerPose(x||d),E=fe,_!==null){const Me=_.views;M!==null&&(e.setRenderTargetFramebuffer(C,M.framebuffer),e.setRenderTarget(C));let ye=!1;Me.length!==T.cameras.length&&(T.cameras.length=0,ye=!0);for(let Ie=0;Ie<Me.length;Ie++){const Ye=Me[Ie];let Et=null;if(M!==null)Et=M.getViewport(Ye);else{const Lt=S.getViewSubImage(y,Ye);Et=Lt.viewport,Ie===0&&(e.setRenderTargetTextures(C,Lt.colorTexture,y.ignoreDepthValues?void 0:Lt.depthStencilTexture),e.setRenderTarget(C))}let pt=P[Ie];pt===void 0&&(pt=new Vn,pt.layers.enable(Ie),pt.viewport=new zt,P[Ie]=pt),pt.matrix.fromArray(Ye.transform.matrix),pt.matrix.decompose(pt.position,pt.quaternion,pt.scale),pt.projectionMatrix.fromArray(Ye.projectionMatrix),pt.projectionMatrixInverse.copy(pt.projectionMatrix).invert(),pt.viewport.set(Et.x,Et.y,Et.width,Et.height),Ie===0&&(T.matrix.copy(pt.matrix),T.matrix.decompose(T.position,T.quaternion,T.scale)),ye===!0&&T.cameras.push(pt)}const Ce=o.enabledFeatures;if(Ce&&Ce.includes("depth-sensing")){const Ie=S.getDepthInformation(Me[0]);Ie&&Ie.isValid&&Ie.texture&&w.init(e,Ie,o.renderState)}}for(let Me=0;Me<L.length;Me++){const ye=N[Me],Ce=L[Me];ye!==null&&Ce!==void 0&&Ce.update(ye,fe,x||d)}O&&O(se,fe),fe.detectedPlanes&&r.dispatchEvent({type:"planesdetected",data:fe}),E=null}const Ae=new Dg;Ae.setAnimationLoop(ae),this.setAnimationLoop=function(se){O=se},this.dispose=function(){}}}const Xr=new bi,eE=new Gt;function tE(s,e){function n(v,g){v.matrixAutoUpdate===!0&&v.updateMatrix(),g.value.copy(v.matrix)}function r(v,g){g.color.getRGB(v.fogColor.value,Rg(s)),g.isFog?(v.fogNear.value=g.near,v.fogFar.value=g.far):g.isFogExp2&&(v.fogDensity.value=g.density)}function o(v,g,C,L,N){g.isMeshBasicMaterial||g.isMeshLambertMaterial?c(v,g):g.isMeshToonMaterial?(c(v,g),S(v,g)):g.isMeshPhongMaterial?(c(v,g),_(v,g)):g.isMeshStandardMaterial?(c(v,g),y(v,g),g.isMeshPhysicalMaterial&&M(v,g,N)):g.isMeshMatcapMaterial?(c(v,g),E(v,g)):g.isMeshDepthMaterial?c(v,g):g.isMeshDistanceMaterial?(c(v,g),w(v,g)):g.isMeshNormalMaterial?c(v,g):g.isLineBasicMaterial?(d(v,g),g.isLineDashedMaterial&&f(v,g)):g.isPointsMaterial?p(v,g,C,L):g.isSpriteMaterial?x(v,g):g.isShadowMaterial?(v.color.value.copy(g.color),v.opacity.value=g.opacity):g.isShaderMaterial&&(g.uniformsNeedUpdate=!1)}function c(v,g){v.opacity.value=g.opacity,g.color&&v.diffuse.value.copy(g.color),g.emissive&&v.emissive.value.copy(g.emissive).multiplyScalar(g.emissiveIntensity),g.map&&(v.map.value=g.map,n(g.map,v.mapTransform)),g.alphaMap&&(v.alphaMap.value=g.alphaMap,n(g.alphaMap,v.alphaMapTransform)),g.bumpMap&&(v.bumpMap.value=g.bumpMap,n(g.bumpMap,v.bumpMapTransform),v.bumpScale.value=g.bumpScale,g.side===zn&&(v.bumpScale.value*=-1)),g.normalMap&&(v.normalMap.value=g.normalMap,n(g.normalMap,v.normalMapTransform),v.normalScale.value.copy(g.normalScale),g.side===zn&&v.normalScale.value.negate()),g.displacementMap&&(v.displacementMap.value=g.displacementMap,n(g.displacementMap,v.displacementMapTransform),v.displacementScale.value=g.displacementScale,v.displacementBias.value=g.displacementBias),g.emissiveMap&&(v.emissiveMap.value=g.emissiveMap,n(g.emissiveMap,v.emissiveMapTransform)),g.specularMap&&(v.specularMap.value=g.specularMap,n(g.specularMap,v.specularMapTransform)),g.alphaTest>0&&(v.alphaTest.value=g.alphaTest);const C=e.get(g),L=C.envMap,N=C.envMapRotation;L&&(v.envMap.value=L,Xr.copy(N),Xr.x*=-1,Xr.y*=-1,Xr.z*=-1,L.isCubeTexture&&L.isRenderTargetTexture===!1&&(Xr.y*=-1,Xr.z*=-1),v.envMapRotation.value.setFromMatrix4(eE.makeRotationFromEuler(Xr)),v.flipEnvMap.value=L.isCubeTexture&&L.isRenderTargetTexture===!1?-1:1,v.reflectivity.value=g.reflectivity,v.ior.value=g.ior,v.refractionRatio.value=g.refractionRatio),g.lightMap&&(v.lightMap.value=g.lightMap,v.lightMapIntensity.value=g.lightMapIntensity,n(g.lightMap,v.lightMapTransform)),g.aoMap&&(v.aoMap.value=g.aoMap,v.aoMapIntensity.value=g.aoMapIntensity,n(g.aoMap,v.aoMapTransform))}function d(v,g){v.diffuse.value.copy(g.color),v.opacity.value=g.opacity,g.map&&(v.map.value=g.map,n(g.map,v.mapTransform))}function f(v,g){v.dashSize.value=g.dashSize,v.totalSize.value=g.dashSize+g.gapSize,v.scale.value=g.scale}function p(v,g,C,L){v.diffuse.value.copy(g.color),v.opacity.value=g.opacity,v.size.value=g.size*C,v.scale.value=L*.5,g.map&&(v.map.value=g.map,n(g.map,v.uvTransform)),g.alphaMap&&(v.alphaMap.value=g.alphaMap,n(g.alphaMap,v.alphaMapTransform)),g.alphaTest>0&&(v.alphaTest.value=g.alphaTest)}function x(v,g){v.diffuse.value.copy(g.color),v.opacity.value=g.opacity,v.rotation.value=g.rotation,g.map&&(v.map.value=g.map,n(g.map,v.mapTransform)),g.alphaMap&&(v.alphaMap.value=g.alphaMap,n(g.alphaMap,v.alphaMapTransform)),g.alphaTest>0&&(v.alphaTest.value=g.alphaTest)}function _(v,g){v.specular.value.copy(g.specular),v.shininess.value=Math.max(g.shininess,1e-4)}function S(v,g){g.gradientMap&&(v.gradientMap.value=g.gradientMap)}function y(v,g){v.metalness.value=g.metalness,g.metalnessMap&&(v.metalnessMap.value=g.metalnessMap,n(g.metalnessMap,v.metalnessMapTransform)),v.roughness.value=g.roughness,g.roughnessMap&&(v.roughnessMap.value=g.roughnessMap,n(g.roughnessMap,v.roughnessMapTransform)),g.envMap&&(v.envMapIntensity.value=g.envMapIntensity)}function M(v,g,C){v.ior.value=g.ior,g.sheen>0&&(v.sheenColor.value.copy(g.sheenColor).multiplyScalar(g.sheen),v.sheenRoughness.value=g.sheenRoughness,g.sheenColorMap&&(v.sheenColorMap.value=g.sheenColorMap,n(g.sheenColorMap,v.sheenColorMapTransform)),g.sheenRoughnessMap&&(v.sheenRoughnessMap.value=g.sheenRoughnessMap,n(g.sheenRoughnessMap,v.sheenRoughnessMapTransform))),g.clearcoat>0&&(v.clearcoat.value=g.clearcoat,v.clearcoatRoughness.value=g.clearcoatRoughness,g.clearcoatMap&&(v.clearcoatMap.value=g.clearcoatMap,n(g.clearcoatMap,v.clearcoatMapTransform)),g.clearcoatRoughnessMap&&(v.clearcoatRoughnessMap.value=g.clearcoatRoughnessMap,n(g.clearcoatRoughnessMap,v.clearcoatRoughnessMapTransform)),g.clearcoatNormalMap&&(v.clearcoatNormalMap.value=g.clearcoatNormalMap,n(g.clearcoatNormalMap,v.clearcoatNormalMapTransform),v.clearcoatNormalScale.value.copy(g.clearcoatNormalScale),g.side===zn&&v.clearcoatNormalScale.value.negate())),g.dispersion>0&&(v.dispersion.value=g.dispersion),g.iridescence>0&&(v.iridescence.value=g.iridescence,v.iridescenceIOR.value=g.iridescenceIOR,v.iridescenceThicknessMinimum.value=g.iridescenceThicknessRange[0],v.iridescenceThicknessMaximum.value=g.iridescenceThicknessRange[1],g.iridescenceMap&&(v.iridescenceMap.value=g.iridescenceMap,n(g.iridescenceMap,v.iridescenceMapTransform)),g.iridescenceThicknessMap&&(v.iridescenceThicknessMap.value=g.iridescenceThicknessMap,n(g.iridescenceThicknessMap,v.iridescenceThicknessMapTransform))),g.transmission>0&&(v.transmission.value=g.transmission,v.transmissionSamplerMap.value=C.texture,v.transmissionSamplerSize.value.set(C.width,C.height),g.transmissionMap&&(v.transmissionMap.value=g.transmissionMap,n(g.transmissionMap,v.transmissionMapTransform)),v.thickness.value=g.thickness,g.thicknessMap&&(v.thicknessMap.value=g.thicknessMap,n(g.thicknessMap,v.thicknessMapTransform)),v.attenuationDistance.value=g.attenuationDistance,v.attenuationColor.value.copy(g.attenuationColor)),g.anisotropy>0&&(v.anisotropyVector.value.set(g.anisotropy*Math.cos(g.anisotropyRotation),g.anisotropy*Math.sin(g.anisotropyRotation)),g.anisotropyMap&&(v.anisotropyMap.value=g.anisotropyMap,n(g.anisotropyMap,v.anisotropyMapTransform))),v.specularIntensity.value=g.specularIntensity,v.specularColor.value.copy(g.specularColor),g.specularColorMap&&(v.specularColorMap.value=g.specularColorMap,n(g.specularColorMap,v.specularColorMapTransform)),g.specularIntensityMap&&(v.specularIntensityMap.value=g.specularIntensityMap,n(g.specularIntensityMap,v.specularIntensityMapTransform))}function E(v,g){g.matcap&&(v.matcap.value=g.matcap)}function w(v,g){const C=e.get(g).light;v.referencePosition.value.setFromMatrixPosition(C.matrixWorld),v.nearDistance.value=C.shadow.camera.near,v.farDistance.value=C.shadow.camera.far}return{refreshFogUniforms:r,refreshMaterialUniforms:o}}function nE(s,e,n,r){let o={},c={},d=[];const f=s.getParameter(s.MAX_UNIFORM_BUFFER_BINDINGS);function p(C,L){const N=L.program;r.uniformBlockBinding(C,N)}function x(C,L){let N=o[C.id];N===void 0&&(E(C),N=_(C),o[C.id]=N,C.addEventListener("dispose",v));const V=L.program;r.updateUBOMapping(C,V);const D=e.render.frame;c[C.id]!==D&&(y(C),c[C.id]=D)}function _(C){const L=S();C.__bindingPointIndex=L;const N=s.createBuffer(),V=C.__size,D=C.usage;return s.bindBuffer(s.UNIFORM_BUFFER,N),s.bufferData(s.UNIFORM_BUFFER,V,D),s.bindBuffer(s.UNIFORM_BUFFER,null),s.bindBufferBase(s.UNIFORM_BUFFER,L,N),N}function S(){for(let C=0;C<f;C++)if(d.indexOf(C)===-1)return d.push(C),C;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function y(C){const L=o[C.id],N=C.uniforms,V=C.__cache;s.bindBuffer(s.UNIFORM_BUFFER,L);for(let D=0,U=N.length;D<U;D++){const B=Array.isArray(N[D])?N[D]:[N[D]];for(let P=0,T=B.length;P<T;P++){const j=B[P];if(M(j,D,P,V)===!0){const re=j.__offset,Q=Array.isArray(j.value)?j.value:[j.value];let ce=0;for(let Y=0;Y<Q.length;Y++){const K=Q[Y],G=w(K);typeof K=="number"||typeof K=="boolean"?(j.__data[0]=K,s.bufferSubData(s.UNIFORM_BUFFER,re+ce,j.__data)):K.isMatrix3?(j.__data[0]=K.elements[0],j.__data[1]=K.elements[1],j.__data[2]=K.elements[2],j.__data[3]=0,j.__data[4]=K.elements[3],j.__data[5]=K.elements[4],j.__data[6]=K.elements[5],j.__data[7]=0,j.__data[8]=K.elements[6],j.__data[9]=K.elements[7],j.__data[10]=K.elements[8],j.__data[11]=0):(K.toArray(j.__data,ce),ce+=G.storage/Float32Array.BYTES_PER_ELEMENT)}s.bufferSubData(s.UNIFORM_BUFFER,re,j.__data)}}}s.bindBuffer(s.UNIFORM_BUFFER,null)}function M(C,L,N,V){const D=C.value,U=L+"_"+N;if(V[U]===void 0)return typeof D=="number"||typeof D=="boolean"?V[U]=D:V[U]=D.clone(),!0;{const B=V[U];if(typeof D=="number"||typeof D=="boolean"){if(B!==D)return V[U]=D,!0}else if(B.equals(D)===!1)return B.copy(D),!0}return!1}function E(C){const L=C.uniforms;let N=0;const V=16;for(let U=0,B=L.length;U<B;U++){const P=Array.isArray(L[U])?L[U]:[L[U]];for(let T=0,j=P.length;T<j;T++){const re=P[T],Q=Array.isArray(re.value)?re.value:[re.value];for(let ce=0,Y=Q.length;ce<Y;ce++){const K=Q[ce],G=w(K),F=N%V,ee=F%G.boundary,ne=F+ee;N+=ee,ne!==0&&V-ne<G.storage&&(N+=V-ne),re.__data=new Float32Array(G.storage/Float32Array.BYTES_PER_ELEMENT),re.__offset=N,N+=G.storage}}}const D=N%V;return D>0&&(N+=V-D),C.__size=N,C.__cache={},this}function w(C){const L={boundary:0,storage:0};return typeof C=="number"||typeof C=="boolean"?(L.boundary=4,L.storage=4):C.isVector2?(L.boundary=8,L.storage=8):C.isVector3||C.isColor?(L.boundary=16,L.storage=12):C.isVector4?(L.boundary=16,L.storage=16):C.isMatrix3?(L.boundary=48,L.storage=48):C.isMatrix4?(L.boundary=64,L.storage=64):C.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",C),L}function v(C){const L=C.target;L.removeEventListener("dispose",v);const N=d.indexOf(L.__bindingPointIndex);d.splice(N,1),s.deleteBuffer(o[L.id]),delete o[L.id],delete c[L.id]}function g(){for(const C in o)s.deleteBuffer(o[C]);d=[],o={},c={}}return{bind:p,update:x,dispose:g}}class iE{constructor(e={}){const{canvas:n=Gv(),context:r=null,depth:o=!0,stencil:c=!1,alpha:d=!1,antialias:f=!1,premultipliedAlpha:p=!0,preserveDrawingBuffer:x=!1,powerPreference:_="default",failIfMajorPerformanceCaveat:S=!1,reverseDepthBuffer:y=!1}=e;this.isWebGLRenderer=!0;let M;if(r!==null){if(typeof WebGLRenderingContext<"u"&&r instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");M=r.getContextAttributes().alpha}else M=d;const E=new Uint32Array(4),w=new Int32Array(4);let v=null,g=null;const C=[],L=[];this.domElement=n,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=ei,this.toneMapping=wr,this.toneMappingExposure=1;const N=this;let V=!1,D=0,U=0,B=null,P=-1,T=null;const j=new zt,re=new zt;let Q=null;const ce=new Ct(0);let Y=0,K=n.width,G=n.height,F=1,ee=null,ne=null;const O=new zt(0,0,K,G),ae=new zt(0,0,K,G);let Ae=!1;const se=new cf;let fe=!1,Me=!1;const ye=new Gt,Ce=new Gt,Ie=new J,Ye=new zt,Et={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let pt=!1;function Lt(){return B===null?F:1}let z=r;function ft(R,q){return n.getContext(R,q)}try{const R={alpha:!0,depth:o,stencil:c,antialias:f,premultipliedAlpha:p,preserveDrawingBuffer:x,powerPreference:_,failIfMajorPerformanceCaveat:S};if("setAttribute"in n&&n.setAttribute("data-engine",`three.js r${ef}`),n.addEventListener("webglcontextlost",pe,!1),n.addEventListener("webglcontextrestored",Le,!1),n.addEventListener("webglcontextcreationerror",De,!1),z===null){const q="webgl2";if(z=ft(q,R),z===null)throw ft(q)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(R){throw console.error("THREE.WebGLRenderer: "+R.message),R}let tt,ot,Ke,Pt,$e,I,A,ie,me,ve,he,Ve,Re,Ue,ht,Ee,Fe,Je,et,Oe,mt,st,Nt,X;function Ne(){tt=new lM(z),tt.init(),st=new q1(z,tt),ot=new nM(z,tt,e,st),Ke=new G1(z,tt),ot.reverseDepthBuffer&&y&&Ke.buffers.depth.setReversed(!0),Pt=new dM(z),$e=new R1,I=new X1(z,tt,Ke,$e,ot,st,Pt),A=new rM(N),ie=new oM(N),me=new v_(z),Nt=new eM(z,me),ve=new cM(z,me,Pt,Nt),he=new hM(z,ve,me,Pt),et=new fM(z,ot,I),Ee=new iM($e),Ve=new C1(N,A,ie,tt,ot,Nt,Ee),Re=new tE(N,$e),Ue=new P1,ht=new k1(tt),Je=new JS(N,A,ie,Ke,he,M,p),Fe=new H1(N,he,ot),X=new nE(z,Pt,ot,Ke),Oe=new tM(z,tt,Pt),mt=new uM(z,tt,Pt),Pt.programs=Ve.programs,N.capabilities=ot,N.extensions=tt,N.properties=$e,N.renderLists=Ue,N.shadowMap=Fe,N.state=Ke,N.info=Pt}Ne();const de=new J1(N,z);this.xr=de,this.getContext=function(){return z},this.getContextAttributes=function(){return z.getContextAttributes()},this.forceContextLoss=function(){const R=tt.get("WEBGL_lose_context");R&&R.loseContext()},this.forceContextRestore=function(){const R=tt.get("WEBGL_lose_context");R&&R.restoreContext()},this.getPixelRatio=function(){return F},this.setPixelRatio=function(R){R!==void 0&&(F=R,this.setSize(K,G,!1))},this.getSize=function(R){return R.set(K,G)},this.setSize=function(R,q,le=!0){if(de.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}K=R,G=q,n.width=Math.floor(R*F),n.height=Math.floor(q*F),le===!0&&(n.style.width=R+"px",n.style.height=q+"px"),this.setViewport(0,0,R,q)},this.getDrawingBufferSize=function(R){return R.set(K*F,G*F).floor()},this.setDrawingBufferSize=function(R,q,le){K=R,G=q,F=le,n.width=Math.floor(R*le),n.height=Math.floor(q*le),this.setViewport(0,0,R,q)},this.getCurrentViewport=function(R){return R.copy(j)},this.getViewport=function(R){return R.copy(O)},this.setViewport=function(R,q,le,ue){R.isVector4?O.set(R.x,R.y,R.z,R.w):O.set(R,q,le,ue),Ke.viewport(j.copy(O).multiplyScalar(F).round())},this.getScissor=function(R){return R.copy(ae)},this.setScissor=function(R,q,le,ue){R.isVector4?ae.set(R.x,R.y,R.z,R.w):ae.set(R,q,le,ue),Ke.scissor(re.copy(ae).multiplyScalar(F).round())},this.getScissorTest=function(){return Ae},this.setScissorTest=function(R){Ke.setScissorTest(Ae=R)},this.setOpaqueSort=function(R){ee=R},this.setTransparentSort=function(R){ne=R},this.getClearColor=function(R){return R.copy(Je.getClearColor())},this.setClearColor=function(){Je.setClearColor.apply(Je,arguments)},this.getClearAlpha=function(){return Je.getClearAlpha()},this.setClearAlpha=function(){Je.setClearAlpha.apply(Je,arguments)},this.clear=function(R=!0,q=!0,le=!0){let ue=0;if(R){let $=!1;if(B!==null){const Te=B.texture.format;$=Te===of||Te===af||Te===sf}if($){const Te=B.texture.type,we=Te===qi||Te===es||Te===$a||Te===Ks||Te===nf||Te===rf,Ge=Je.getClearColor(),je=Je.getClearAlpha(),nt=Ge.r,rt=Ge.g,We=Ge.b;we?(E[0]=nt,E[1]=rt,E[2]=We,E[3]=je,z.clearBufferuiv(z.COLOR,0,E)):(w[0]=nt,w[1]=rt,w[2]=We,w[3]=je,z.clearBufferiv(z.COLOR,0,w))}else ue|=z.COLOR_BUFFER_BIT}q&&(ue|=z.DEPTH_BUFFER_BIT),le&&(ue|=z.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),z.clear(ue)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){n.removeEventListener("webglcontextlost",pe,!1),n.removeEventListener("webglcontextrestored",Le,!1),n.removeEventListener("webglcontextcreationerror",De,!1),Ue.dispose(),ht.dispose(),$e.dispose(),A.dispose(),ie.dispose(),he.dispose(),Nt.dispose(),X.dispose(),Ve.dispose(),de.dispose(),de.removeEventListener("sessionstart",ns),de.removeEventListener("sessionend",Yi),Ti.stop()};function pe(R){R.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),V=!0}function Le(){console.log("THREE.WebGLRenderer: Context Restored."),V=!1;const R=Pt.autoReset,q=Fe.enabled,le=Fe.autoUpdate,ue=Fe.needsUpdate,$=Fe.type;Ne(),Pt.autoReset=R,Fe.enabled=q,Fe.autoUpdate=le,Fe.needsUpdate=ue,Fe.type=$}function De(R){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",R.statusMessage)}function at(R){const q=R.target;q.removeEventListener("dispose",at),Ft(q)}function Ft(R){Kt(R),$e.remove(R)}function Kt(R){const q=$e.get(R).programs;q!==void 0&&(q.forEach(function(le){Ve.releaseProgram(le)}),R.isShaderMaterial&&Ve.releaseShaderCache(R))}this.renderBufferDirect=function(R,q,le,ue,$,Te){q===null&&(q=Et);const we=$.isMesh&&$.matrixWorld.determinant()<0,Ge=so(R,q,le,ue,$);Ke.setMaterial(ue,we);let je=le.index,nt=1;if(ue.wireframe===!0){if(je=ve.getWireframeAttribute(le),je===void 0)return;nt=2}const rt=le.drawRange,We=le.attributes.position;let _t=rt.start*nt,At=(rt.start+rt.count)*nt;Te!==null&&(_t=Math.max(_t,Te.start*nt),At=Math.min(At,(Te.start+Te.count)*nt)),je!==null?(_t=Math.max(_t,0),At=Math.min(At,je.count)):We!=null&&(_t=Math.max(_t,0),At=Math.min(At,We.count));const xt=At-_t;if(xt<0||xt===1/0)return;Nt.setup($,ue,Ge,le,je);let un,lt=Oe;if(je!==null&&(un=me.get(je),lt=mt,lt.setIndex(un)),$.isMesh)ue.wireframe===!0?(Ke.setLineWidth(ue.wireframeLinewidth*Lt()),lt.setMode(z.LINES)):lt.setMode(z.TRIANGLES);else if($.isLine){let qe=ue.linewidth;qe===void 0&&(qe=1),Ke.setLineWidth(qe*Lt()),$.isLineSegments?lt.setMode(z.LINES):$.isLineLoop?lt.setMode(z.LINE_LOOP):lt.setMode(z.LINE_STRIP)}else $.isPoints?lt.setMode(z.POINTS):$.isSprite&&lt.setMode(z.TRIANGLES);if($.isBatchedMesh)if($._multiDrawInstances!==null)lt.renderMultiDrawInstances($._multiDrawStarts,$._multiDrawCounts,$._multiDrawCount,$._multiDrawInstances);else if(tt.get("WEBGL_multi_draw"))lt.renderMultiDraw($._multiDrawStarts,$._multiDrawCounts,$._multiDrawCount);else{const qe=$._multiDrawStarts,ti=$._multiDrawCounts,wt=$._multiDrawCount,dn=je?me.get(je).bytesPerElement:1,ni=$e.get(ue).currentProgram.getUniforms();for(let Zt=0;Zt<wt;Zt++)ni.setValue(z,"_gl_DrawID",Zt),lt.render(qe[Zt]/dn,ti[Zt])}else if($.isInstancedMesh)lt.renderInstances(_t,xt,$.count);else if(le.isInstancedBufferGeometry){const qe=le._maxInstanceCount!==void 0?le._maxInstanceCount:1/0,ti=Math.min(le.instanceCount,qe);lt.renderInstances(_t,xt,ti)}else lt.render(_t,xt)};function yt(R,q,le){R.transparent===!0&&R.side===Vi&&R.forceSinglePass===!1?(R.side=zn,R.needsUpdate=!0,is(R,q,le),R.side=br,R.needsUpdate=!0,is(R,q,le),R.side=Vi):is(R,q,le)}this.compile=function(R,q,le=null){le===null&&(le=R),g=ht.get(le),g.init(q),L.push(g),le.traverseVisible(function($){$.isLight&&$.layers.test(q.layers)&&(g.pushLight($),$.castShadow&&g.pushShadow($))}),R!==le&&R.traverseVisible(function($){$.isLight&&$.layers.test(q.layers)&&(g.pushLight($),$.castShadow&&g.pushShadow($))}),g.setupLights();const ue=new Set;return R.traverse(function($){if(!($.isMesh||$.isPoints||$.isLine||$.isSprite))return;const Te=$.material;if(Te)if(Array.isArray(Te))for(let we=0;we<Te.length;we++){const Ge=Te[we];yt(Ge,le,$),ue.add(Ge)}else yt(Te,le,$),ue.add(Te)}),L.pop(),g=null,ue},this.compileAsync=function(R,q,le=null){const ue=this.compile(R,q,le);return new Promise($=>{function Te(){if(ue.forEach(function(we){$e.get(we).currentProgram.isReady()&&ue.delete(we)}),ue.size===0){$(R);return}setTimeout(Te,10)}tt.get("KHR_parallel_shader_compile")!==null?Te():setTimeout(Te,10)})};let bn=null;function yn(R){bn&&bn(R)}function ns(){Ti.stop()}function Yi(){Ti.start()}const Ti=new Dg;Ti.setAnimationLoop(yn),typeof self<"u"&&Ti.setContext(self),this.setAnimationLoop=function(R){bn=R,de.setAnimationLoop(R),R===null?Ti.stop():Ti.start()},de.addEventListener("sessionstart",ns),de.addEventListener("sessionend",Yi),this.render=function(R,q){if(q!==void 0&&q.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(V===!0)return;if(R.matrixWorldAutoUpdate===!0&&R.updateMatrixWorld(),q.parent===null&&q.matrixWorldAutoUpdate===!0&&q.updateMatrixWorld(),de.enabled===!0&&de.isPresenting===!0&&(de.cameraAutoUpdate===!0&&de.updateCamera(q),q=de.getCamera()),R.isScene===!0&&R.onBeforeRender(N,R,q,B),g=ht.get(R,L.length),g.init(q),L.push(g),Ce.multiplyMatrices(q.projectionMatrix,q.matrixWorldInverse),se.setFromProjectionMatrix(Ce),Me=this.localClippingEnabled,fe=Ee.init(this.clippingPlanes,Me),v=Ue.get(R,C.length),v.init(),C.push(v),de.enabled===!0&&de.isPresenting===!0){const Te=N.xr.getDepthSensingMesh();Te!==null&&Ai(Te,q,-1/0,N.sortObjects)}Ai(R,q,0,N.sortObjects),v.finish(),N.sortObjects===!0&&v.sort(ee,ne),pt=de.enabled===!1||de.isPresenting===!1||de.hasDepthSensing()===!1,pt&&Je.addToRenderList(v,R),this.info.render.frame++,fe===!0&&Ee.beginShadows();const le=g.state.shadowsArray;Fe.render(le,R,q),fe===!0&&Ee.endShadows(),this.info.autoReset===!0&&this.info.reset();const ue=v.opaque,$=v.transmissive;if(g.setupLights(),q.isArrayCamera){const Te=q.cameras;if($.length>0)for(let we=0,Ge=Te.length;we<Ge;we++){const je=Te[we];Cr(ue,$,R,je)}pt&&Je.render(R);for(let we=0,Ge=Te.length;we<Ge;we++){const je=Te[we];Ar(v,R,je,je.viewport)}}else $.length>0&&Cr(ue,$,R,q),pt&&Je.render(R),Ar(v,R,q);B!==null&&(I.updateMultisampleRenderTarget(B),I.updateRenderTargetMipmap(B)),R.isScene===!0&&R.onAfterRender(N,R,q),Nt.resetDefaultState(),P=-1,T=null,L.pop(),L.length>0?(g=L[L.length-1],fe===!0&&Ee.setGlobalState(N.clippingPlanes,g.state.camera)):g=null,C.pop(),C.length>0?v=C[C.length-1]:v=null};function Ai(R,q,le,ue){if(R.visible===!1)return;if(R.layers.test(q.layers)){if(R.isGroup)le=R.renderOrder;else if(R.isLOD)R.autoUpdate===!0&&R.update(q);else if(R.isLight)g.pushLight(R),R.castShadow&&g.pushShadow(R);else if(R.isSprite){if(!R.frustumCulled||se.intersectsSprite(R)){ue&&Ye.setFromMatrixPosition(R.matrixWorld).applyMatrix4(Ce);const we=he.update(R),Ge=R.material;Ge.visible&&v.push(R,we,Ge,le,Ye.z,null)}}else if((R.isMesh||R.isLine||R.isPoints)&&(!R.frustumCulled||se.intersectsObject(R))){const we=he.update(R),Ge=R.material;if(ue&&(R.boundingSphere!==void 0?(R.boundingSphere===null&&R.computeBoundingSphere(),Ye.copy(R.boundingSphere.center)):(we.boundingSphere===null&&we.computeBoundingSphere(),Ye.copy(we.boundingSphere.center)),Ye.applyMatrix4(R.matrixWorld).applyMatrix4(Ce)),Array.isArray(Ge)){const je=we.groups;for(let nt=0,rt=je.length;nt<rt;nt++){const We=je[nt],_t=Ge[We.materialIndex];_t&&_t.visible&&v.push(R,we,_t,le,Ye.z,We)}}else Ge.visible&&v.push(R,we,Ge,le,Ye.z,null)}}const Te=R.children;for(let we=0,Ge=Te.length;we<Ge;we++)Ai(Te[we],q,le,ue)}function Ar(R,q,le,ue){const $=R.opaque,Te=R.transmissive,we=R.transparent;g.setupLightsView(le),fe===!0&&Ee.setGlobalState(N.clippingPlanes,le),ue&&Ke.viewport(j.copy(ue)),$.length>0&&Ki($,q,le),Te.length>0&&Ki(Te,q,le),we.length>0&&Ki(we,q,le),Ke.buffers.depth.setTest(!0),Ke.buffers.depth.setMask(!0),Ke.buffers.color.setMask(!0),Ke.setPolygonOffset(!1)}function Cr(R,q,le,ue){if((le.isScene===!0?le.overrideMaterial:null)!==null)return;g.state.transmissionRenderTarget[ue.id]===void 0&&(g.state.transmissionRenderTarget[ue.id]=new ts(1,1,{generateMipmaps:!0,type:tt.has("EXT_color_buffer_half_float")||tt.has("EXT_color_buffer_float")?Za:qi,minFilter:Jr,samples:4,stencilBuffer:c,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:Mt.workingColorSpace}));const Te=g.state.transmissionRenderTarget[ue.id],we=ue.viewport||j;Te.setSize(we.z,we.w);const Ge=N.getRenderTarget();N.setRenderTarget(Te),N.getClearColor(ce),Y=N.getClearAlpha(),Y<1&&N.setClearColor(16777215,.5),N.clear(),pt&&Je.render(le);const je=N.toneMapping;N.toneMapping=wr;const nt=ue.viewport;if(ue.viewport!==void 0&&(ue.viewport=void 0),g.setupLightsView(ue),fe===!0&&Ee.setGlobalState(N.clippingPlanes,ue),Ki(R,le,ue),I.updateMultisampleRenderTarget(Te),I.updateRenderTargetMipmap(Te),tt.has("WEBGL_multisampled_render_to_texture")===!1){let rt=!1;for(let We=0,_t=q.length;We<_t;We++){const At=q[We],xt=At.object,un=At.geometry,lt=At.material,qe=At.group;if(lt.side===Vi&&xt.layers.test(ue.layers)){const ti=lt.side;lt.side=zn,lt.needsUpdate=!0,io(xt,le,ue,un,lt,qe),lt.side=ti,lt.needsUpdate=!0,rt=!0}}rt===!0&&(I.updateMultisampleRenderTarget(Te),I.updateRenderTargetMipmap(Te))}N.setRenderTarget(Ge),N.setClearColor(ce,Y),nt!==void 0&&(ue.viewport=nt),N.toneMapping=je}function Ki(R,q,le){const ue=q.isScene===!0?q.overrideMaterial:null;for(let $=0,Te=R.length;$<Te;$++){const we=R[$],Ge=we.object,je=we.geometry,nt=ue===null?we.material:ue,rt=we.group;Ge.layers.test(le.layers)&&io(Ge,q,le,je,nt,rt)}}function io(R,q,le,ue,$,Te){R.onBeforeRender(N,q,le,ue,$,Te),R.modelViewMatrix.multiplyMatrices(le.matrixWorldInverse,R.matrixWorld),R.normalMatrix.getNormalMatrix(R.modelViewMatrix),$.onBeforeRender(N,q,le,ue,R,Te),$.transparent===!0&&$.side===Vi&&$.forceSinglePass===!1?($.side=zn,$.needsUpdate=!0,N.renderBufferDirect(le,q,ue,$,R,Te),$.side=br,$.needsUpdate=!0,N.renderBufferDirect(le,q,ue,$,R,Te),$.side=Vi):N.renderBufferDirect(le,q,ue,$,R,Te),R.onAfterRender(N,q,le,ue,$,Te)}function is(R,q,le){q.isScene!==!0&&(q=Et);const ue=$e.get(R),$=g.state.lights,Te=g.state.shadowsArray,we=$.state.version,Ge=Ve.getParameters(R,$.state,Te,q,le),je=Ve.getProgramCacheKey(Ge);let nt=ue.programs;ue.environment=R.isMeshStandardMaterial?q.environment:null,ue.fog=q.fog,ue.envMap=(R.isMeshStandardMaterial?ie:A).get(R.envMap||ue.environment),ue.envMapRotation=ue.environment!==null&&R.envMap===null?q.environmentRotation:R.envMapRotation,nt===void 0&&(R.addEventListener("dispose",at),nt=new Map,ue.programs=nt);let rt=nt.get(je);if(rt!==void 0){if(ue.currentProgram===rt&&ue.lightsStateVersion===we)return mi(R,Ge),rt}else Ge.uniforms=Ve.getUniforms(R),R.onBeforeCompile(Ge,N),rt=Ve.acquireProgram(Ge,je),nt.set(je,rt),ue.uniforms=Ge.uniforms;const We=ue.uniforms;return(!R.isShaderMaterial&&!R.isRawShaderMaterial||R.clipping===!0)&&(We.clippingPlanes=Ee.uniform),mi(R,Ge),ue.needsLights=ql(R),ue.lightsStateVersion=we,ue.needsLights&&(We.ambientLightColor.value=$.state.ambient,We.lightProbe.value=$.state.probe,We.directionalLights.value=$.state.directional,We.directionalLightShadows.value=$.state.directionalShadow,We.spotLights.value=$.state.spot,We.spotLightShadows.value=$.state.spotShadow,We.rectAreaLights.value=$.state.rectArea,We.ltc_1.value=$.state.rectAreaLTC1,We.ltc_2.value=$.state.rectAreaLTC2,We.pointLights.value=$.state.point,We.pointLightShadows.value=$.state.pointShadow,We.hemisphereLights.value=$.state.hemi,We.directionalShadowMap.value=$.state.directionalShadowMap,We.directionalShadowMatrix.value=$.state.directionalShadowMatrix,We.spotShadowMap.value=$.state.spotShadowMap,We.spotLightMatrix.value=$.state.spotLightMatrix,We.spotLightMap.value=$.state.spotLightMap,We.pointShadowMap.value=$.state.pointShadowMap,We.pointShadowMatrix.value=$.state.pointShadowMatrix),ue.currentProgram=rt,ue.uniformsList=null,rt}function ro(R){if(R.uniformsList===null){const q=R.currentProgram.getUniforms();R.uniformsList=kl.seqWithValue(q.seq,R.uniforms)}return R.uniformsList}function mi(R,q){const le=$e.get(R);le.outputColorSpace=q.outputColorSpace,le.batching=q.batching,le.batchingColor=q.batchingColor,le.instancing=q.instancing,le.instancingColor=q.instancingColor,le.instancingMorph=q.instancingMorph,le.skinning=q.skinning,le.morphTargets=q.morphTargets,le.morphNormals=q.morphNormals,le.morphColors=q.morphColors,le.morphTargetsCount=q.morphTargetsCount,le.numClippingPlanes=q.numClippingPlanes,le.numIntersection=q.numClipIntersection,le.vertexAlphas=q.vertexAlphas,le.vertexTangents=q.vertexTangents,le.toneMapping=q.toneMapping}function so(R,q,le,ue,$){q.isScene!==!0&&(q=Et),I.resetTextureUnits();const Te=q.fog,we=ue.isMeshStandardMaterial?q.environment:null,Ge=B===null?N.outputColorSpace:B.isXRRenderTarget===!0?B.texture.colorSpace:ta,je=(ue.isMeshStandardMaterial?ie:A).get(ue.envMap||we),nt=ue.vertexColors===!0&&!!le.attributes.color&&le.attributes.color.itemSize===4,rt=!!le.attributes.tangent&&(!!ue.normalMap||ue.anisotropy>0),We=!!le.morphAttributes.position,_t=!!le.morphAttributes.normal,At=!!le.morphAttributes.color;let xt=wr;ue.toneMapped&&(B===null||B.isXRRenderTarget===!0)&&(xt=N.toneMapping);const un=le.morphAttributes.position||le.morphAttributes.normal||le.morphAttributes.color,lt=un!==void 0?un.length:0,qe=$e.get(ue),ti=g.state.lights;if(fe===!0&&(Me===!0||R!==T)){const Sn=R===T&&ue.id===P;Ee.setState(ue,R,Sn)}let wt=!1;ue.version===qe.__version?(qe.needsLights&&qe.lightsStateVersion!==ti.state.version||qe.outputColorSpace!==Ge||$.isBatchedMesh&&qe.batching===!1||!$.isBatchedMesh&&qe.batching===!0||$.isBatchedMesh&&qe.batchingColor===!0&&$.colorTexture===null||$.isBatchedMesh&&qe.batchingColor===!1&&$.colorTexture!==null||$.isInstancedMesh&&qe.instancing===!1||!$.isInstancedMesh&&qe.instancing===!0||$.isSkinnedMesh&&qe.skinning===!1||!$.isSkinnedMesh&&qe.skinning===!0||$.isInstancedMesh&&qe.instancingColor===!0&&$.instanceColor===null||$.isInstancedMesh&&qe.instancingColor===!1&&$.instanceColor!==null||$.isInstancedMesh&&qe.instancingMorph===!0&&$.morphTexture===null||$.isInstancedMesh&&qe.instancingMorph===!1&&$.morphTexture!==null||qe.envMap!==je||ue.fog===!0&&qe.fog!==Te||qe.numClippingPlanes!==void 0&&(qe.numClippingPlanes!==Ee.numPlanes||qe.numIntersection!==Ee.numIntersection)||qe.vertexAlphas!==nt||qe.vertexTangents!==rt||qe.morphTargets!==We||qe.morphNormals!==_t||qe.morphColors!==At||qe.toneMapping!==xt||qe.morphTargetsCount!==lt)&&(wt=!0):(wt=!0,qe.__version=ue.version);let dn=qe.currentProgram;wt===!0&&(dn=is(ue,q,$));let ni=!1,Zt=!1,gi=!1;const Ut=dn.getUniforms(),Wn=qe.uniforms;if(Ke.useProgram(dn.program)&&(ni=!0,Zt=!0,gi=!0),ue.id!==P&&(P=ue.id,Zt=!0),ni||T!==R){Ke.buffers.depth.getReversed()?(ye.copy(R.projectionMatrix),Xv(ye),qv(ye),Ut.setValue(z,"projectionMatrix",ye)):Ut.setValue(z,"projectionMatrix",R.projectionMatrix),Ut.setValue(z,"viewMatrix",R.matrixWorldInverse);const Xn=Ut.map.cameraPosition;Xn!==void 0&&Xn.setValue(z,Ie.setFromMatrixPosition(R.matrixWorld)),ot.logarithmicDepthBuffer&&Ut.setValue(z,"logDepthBufFC",2/(Math.log(R.far+1)/Math.LN2)),(ue.isMeshPhongMaterial||ue.isMeshToonMaterial||ue.isMeshLambertMaterial||ue.isMeshBasicMaterial||ue.isMeshStandardMaterial||ue.isShaderMaterial)&&Ut.setValue(z,"isOrthographic",R.isOrthographicCamera===!0),T!==R&&(T=R,Zt=!0,gi=!0)}if($.isSkinnedMesh){Ut.setOptional(z,$,"bindMatrix"),Ut.setOptional(z,$,"bindMatrixInverse");const Sn=$.skeleton;Sn&&(Sn.boneTexture===null&&Sn.computeBoneTexture(),Ut.setValue(z,"boneTexture",Sn.boneTexture,I))}$.isBatchedMesh&&(Ut.setOptional(z,$,"batchingTexture"),Ut.setValue(z,"batchingTexture",$._matricesTexture,I),Ut.setOptional(z,$,"batchingIdTexture"),Ut.setValue(z,"batchingIdTexture",$._indirectTexture,I),Ut.setOptional(z,$,"batchingColorTexture"),$._colorsTexture!==null&&Ut.setValue(z,"batchingColorTexture",$._colorsTexture,I));const Ci=le.morphAttributes;if((Ci.position!==void 0||Ci.normal!==void 0||Ci.color!==void 0)&&et.update($,le,dn),(Zt||qe.receiveShadow!==$.receiveShadow)&&(qe.receiveShadow=$.receiveShadow,Ut.setValue(z,"receiveShadow",$.receiveShadow)),ue.isMeshGouraudMaterial&&ue.envMap!==null&&(Wn.envMap.value=je,Wn.flipEnvMap.value=je.isCubeTexture&&je.isRenderTargetTexture===!1?-1:1),ue.isMeshStandardMaterial&&ue.envMap===null&&q.environment!==null&&(Wn.envMapIntensity.value=q.environmentIntensity),Zt&&(Ut.setValue(z,"toneMappingExposure",N.toneMappingExposure),qe.needsLights&&ao(Wn,gi),Te&&ue.fog===!0&&Re.refreshFogUniforms(Wn,Te),Re.refreshMaterialUniforms(Wn,ue,F,G,g.state.transmissionRenderTarget[R.id]),kl.upload(z,ro(qe),Wn,I)),ue.isShaderMaterial&&ue.uniformsNeedUpdate===!0&&(kl.upload(z,ro(qe),Wn,I),ue.uniformsNeedUpdate=!1),ue.isSpriteMaterial&&Ut.setValue(z,"center",$.center),Ut.setValue(z,"modelViewMatrix",$.modelViewMatrix),Ut.setValue(z,"normalMatrix",$.normalMatrix),Ut.setValue(z,"modelMatrix",$.matrixWorld),ue.isShaderMaterial||ue.isRawShaderMaterial){const Sn=ue.uniformsGroups;for(let Xn=0,Tn=Sn.length;Xn<Tn;Xn++){const oo=Sn[Xn];X.update(oo,dn),X.bind(oo,dn)}}return dn}function ao(R,q){R.ambientLightColor.needsUpdate=q,R.lightProbe.needsUpdate=q,R.directionalLights.needsUpdate=q,R.directionalLightShadows.needsUpdate=q,R.pointLights.needsUpdate=q,R.pointLightShadows.needsUpdate=q,R.spotLights.needsUpdate=q,R.spotLightShadows.needsUpdate=q,R.rectAreaLights.needsUpdate=q,R.hemisphereLights.needsUpdate=q}function ql(R){return R.isMeshLambertMaterial||R.isMeshToonMaterial||R.isMeshPhongMaterial||R.isMeshStandardMaterial||R.isShadowMaterial||R.isShaderMaterial&&R.lights===!0}this.getActiveCubeFace=function(){return D},this.getActiveMipmapLevel=function(){return U},this.getRenderTarget=function(){return B},this.setRenderTargetTextures=function(R,q,le){$e.get(R.texture).__webglTexture=q,$e.get(R.depthTexture).__webglTexture=le;const ue=$e.get(R);ue.__hasExternalTextures=!0,ue.__autoAllocateDepthBuffer=le===void 0,ue.__autoAllocateDepthBuffer||tt.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),ue.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(R,q){const le=$e.get(R);le.__webglFramebuffer=q,le.__useDefaultFramebuffer=q===void 0},this.setRenderTarget=function(R,q=0,le=0){B=R,D=q,U=le;let ue=!0,$=null,Te=!1,we=!1;if(R){const je=$e.get(R);if(je.__useDefaultFramebuffer!==void 0)Ke.bindFramebuffer(z.FRAMEBUFFER,null),ue=!1;else if(je.__webglFramebuffer===void 0)I.setupRenderTarget(R);else if(je.__hasExternalTextures)I.rebindTextures(R,$e.get(R.texture).__webglTexture,$e.get(R.depthTexture).__webglTexture);else if(R.depthBuffer){const We=R.depthTexture;if(je.__boundDepthTexture!==We){if(We!==null&&$e.has(We)&&(R.width!==We.image.width||R.height!==We.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");I.setupDepthRenderbuffer(R)}}const nt=R.texture;(nt.isData3DTexture||nt.isDataArrayTexture||nt.isCompressedArrayTexture)&&(we=!0);const rt=$e.get(R).__webglFramebuffer;R.isWebGLCubeRenderTarget?(Array.isArray(rt[q])?$=rt[q][le]:$=rt[q],Te=!0):R.samples>0&&I.useMultisampledRTT(R)===!1?$=$e.get(R).__webglMultisampledFramebuffer:Array.isArray(rt)?$=rt[le]:$=rt,j.copy(R.viewport),re.copy(R.scissor),Q=R.scissorTest}else j.copy(O).multiplyScalar(F).floor(),re.copy(ae).multiplyScalar(F).floor(),Q=Ae;if(Ke.bindFramebuffer(z.FRAMEBUFFER,$)&&ue&&Ke.drawBuffers(R,$),Ke.viewport(j),Ke.scissor(re),Ke.setScissorTest(Q),Te){const je=$e.get(R.texture);z.framebufferTexture2D(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_CUBE_MAP_POSITIVE_X+q,je.__webglTexture,le)}else if(we){const je=$e.get(R.texture),nt=q||0;z.framebufferTextureLayer(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0,je.__webglTexture,le||0,nt)}P=-1},this.readRenderTargetPixels=function(R,q,le,ue,$,Te,we){if(!(R&&R.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ge=$e.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&we!==void 0&&(Ge=Ge[we]),Ge){Ke.bindFramebuffer(z.FRAMEBUFFER,Ge);try{const je=R.texture,nt=je.format,rt=je.type;if(!ot.textureFormatReadable(nt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!ot.textureTypeReadable(rt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}q>=0&&q<=R.width-ue&&le>=0&&le<=R.height-$&&z.readPixels(q,le,ue,$,st.convert(nt),st.convert(rt),Te)}finally{const je=B!==null?$e.get(B).__webglFramebuffer:null;Ke.bindFramebuffer(z.FRAMEBUFFER,je)}}},this.readRenderTargetPixelsAsync=async function(R,q,le,ue,$,Te,we){if(!(R&&R.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ge=$e.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&we!==void 0&&(Ge=Ge[we]),Ge){const je=R.texture,nt=je.format,rt=je.type;if(!ot.textureFormatReadable(nt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!ot.textureTypeReadable(rt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(q>=0&&q<=R.width-ue&&le>=0&&le<=R.height-$){Ke.bindFramebuffer(z.FRAMEBUFFER,Ge);const We=z.createBuffer();z.bindBuffer(z.PIXEL_PACK_BUFFER,We),z.bufferData(z.PIXEL_PACK_BUFFER,Te.byteLength,z.STREAM_READ),z.readPixels(q,le,ue,$,st.convert(nt),st.convert(rt),0);const _t=B!==null?$e.get(B).__webglFramebuffer:null;Ke.bindFramebuffer(z.FRAMEBUFFER,_t);const At=z.fenceSync(z.SYNC_GPU_COMMANDS_COMPLETE,0);return z.flush(),await Wv(z,At,4),z.bindBuffer(z.PIXEL_PACK_BUFFER,We),z.getBufferSubData(z.PIXEL_PACK_BUFFER,0,Te),z.deleteBuffer(We),z.deleteSync(At),Te}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(R,q=null,le=0){R.isTexture!==!0&&(Va("WebGLRenderer: copyFramebufferToTexture function signature has changed."),q=arguments[0]||null,R=arguments[1]);const ue=Math.pow(2,-le),$=Math.floor(R.image.width*ue),Te=Math.floor(R.image.height*ue),we=q!==null?q.x:0,Ge=q!==null?q.y:0;I.setTexture2D(R,0),z.copyTexSubImage2D(z.TEXTURE_2D,le,0,0,we,Ge,$,Te),Ke.unbindTexture()},this.copyTextureToTexture=function(R,q,le=null,ue=null,$=0){R.isTexture!==!0&&(Va("WebGLRenderer: copyTextureToTexture function signature has changed."),ue=arguments[0]||null,R=arguments[1],q=arguments[2],$=arguments[3]||0,le=null);let Te,we,Ge,je,nt,rt,We,_t,At;const xt=R.isCompressedTexture?R.mipmaps[$]:R.image;le!==null?(Te=le.max.x-le.min.x,we=le.max.y-le.min.y,Ge=le.isBox3?le.max.z-le.min.z:1,je=le.min.x,nt=le.min.y,rt=le.isBox3?le.min.z:0):(Te=xt.width,we=xt.height,Ge=xt.depth||1,je=0,nt=0,rt=0),ue!==null?(We=ue.x,_t=ue.y,At=ue.z):(We=0,_t=0,At=0);const un=st.convert(q.format),lt=st.convert(q.type);let qe;q.isData3DTexture?(I.setTexture3D(q,0),qe=z.TEXTURE_3D):q.isDataArrayTexture||q.isCompressedArrayTexture?(I.setTexture2DArray(q,0),qe=z.TEXTURE_2D_ARRAY):(I.setTexture2D(q,0),qe=z.TEXTURE_2D),z.pixelStorei(z.UNPACK_FLIP_Y_WEBGL,q.flipY),z.pixelStorei(z.UNPACK_PREMULTIPLY_ALPHA_WEBGL,q.premultiplyAlpha),z.pixelStorei(z.UNPACK_ALIGNMENT,q.unpackAlignment);const ti=z.getParameter(z.UNPACK_ROW_LENGTH),wt=z.getParameter(z.UNPACK_IMAGE_HEIGHT),dn=z.getParameter(z.UNPACK_SKIP_PIXELS),ni=z.getParameter(z.UNPACK_SKIP_ROWS),Zt=z.getParameter(z.UNPACK_SKIP_IMAGES);z.pixelStorei(z.UNPACK_ROW_LENGTH,xt.width),z.pixelStorei(z.UNPACK_IMAGE_HEIGHT,xt.height),z.pixelStorei(z.UNPACK_SKIP_PIXELS,je),z.pixelStorei(z.UNPACK_SKIP_ROWS,nt),z.pixelStorei(z.UNPACK_SKIP_IMAGES,rt);const gi=R.isDataArrayTexture||R.isData3DTexture,Ut=q.isDataArrayTexture||q.isData3DTexture;if(R.isRenderTargetTexture||R.isDepthTexture){const Wn=$e.get(R),Ci=$e.get(q),Sn=$e.get(Wn.__renderTarget),Xn=$e.get(Ci.__renderTarget);Ke.bindFramebuffer(z.READ_FRAMEBUFFER,Sn.__webglFramebuffer),Ke.bindFramebuffer(z.DRAW_FRAMEBUFFER,Xn.__webglFramebuffer);for(let Tn=0;Tn<Ge;Tn++)gi&&z.framebufferTextureLayer(z.READ_FRAMEBUFFER,z.COLOR_ATTACHMENT0,$e.get(R).__webglTexture,$,rt+Tn),R.isDepthTexture?(Ut&&z.framebufferTextureLayer(z.DRAW_FRAMEBUFFER,z.COLOR_ATTACHMENT0,$e.get(q).__webglTexture,$,At+Tn),z.blitFramebuffer(je,nt,Te,we,We,_t,Te,we,z.DEPTH_BUFFER_BIT,z.NEAREST)):Ut?z.copyTexSubImage3D(qe,$,We,_t,At+Tn,je,nt,Te,we):z.copyTexSubImage2D(qe,$,We,_t,At+Tn,je,nt,Te,we);Ke.bindFramebuffer(z.READ_FRAMEBUFFER,null),Ke.bindFramebuffer(z.DRAW_FRAMEBUFFER,null)}else Ut?R.isDataTexture||R.isData3DTexture?z.texSubImage3D(qe,$,We,_t,At,Te,we,Ge,un,lt,xt.data):q.isCompressedArrayTexture?z.compressedTexSubImage3D(qe,$,We,_t,At,Te,we,Ge,un,xt.data):z.texSubImage3D(qe,$,We,_t,At,Te,we,Ge,un,lt,xt):R.isDataTexture?z.texSubImage2D(z.TEXTURE_2D,$,We,_t,Te,we,un,lt,xt.data):R.isCompressedTexture?z.compressedTexSubImage2D(z.TEXTURE_2D,$,We,_t,xt.width,xt.height,un,xt.data):z.texSubImage2D(z.TEXTURE_2D,$,We,_t,Te,we,un,lt,xt);z.pixelStorei(z.UNPACK_ROW_LENGTH,ti),z.pixelStorei(z.UNPACK_IMAGE_HEIGHT,wt),z.pixelStorei(z.UNPACK_SKIP_PIXELS,dn),z.pixelStorei(z.UNPACK_SKIP_ROWS,ni),z.pixelStorei(z.UNPACK_SKIP_IMAGES,Zt),$===0&&q.generateMipmaps&&z.generateMipmap(qe),Ke.unbindTexture()},this.copyTextureToTexture3D=function(R,q,le=null,ue=null,$=0){return R.isTexture!==!0&&(Va("WebGLRenderer: copyTextureToTexture3D function signature has changed."),le=arguments[0]||null,ue=arguments[1]||null,R=arguments[2],q=arguments[3],$=arguments[4]||0),Va('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(R,q,le,ue,$)},this.initRenderTarget=function(R){$e.get(R).__webglFramebuffer===void 0&&I.setupRenderTarget(R)},this.initTexture=function(R){R.isCubeTexture?I.setTextureCube(R,0):R.isData3DTexture?I.setTexture3D(R,0):R.isDataArrayTexture||R.isCompressedArrayTexture?I.setTexture2DArray(R,0):I.setTexture2D(R,0),Ke.unbindTexture()},this.resetState=function(){D=0,U=0,B=null,Ke.reset(),Nt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Wi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const n=this.getContext();n.drawingBufferColorspace=Mt._getDrawingBufferColorSpace(e),n.unpackColorSpace=Mt._getUnpackColorSpace()}}class rE extends _n{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new bi,this.environmentIntensity=1,this.environmentRotation=new bi,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,n){return super.copy(e,n),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const n=super.toJSON(e);return this.fog!==null&&(n.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(n.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(n.object.backgroundIntensity=this.backgroundIntensity),n.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(n.object.environmentIntensity=this.environmentIntensity),n.object.environmentRotation=this.environmentRotation.toArray(),n}}class Zr extends $i{constructor(e=1,n=1,r=1,o=32,c=1,d=!1,f=0,p=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:n,height:r,radialSegments:o,heightSegments:c,openEnded:d,thetaStart:f,thetaLength:p};const x=this;o=Math.floor(o),c=Math.floor(c);const _=[],S=[],y=[],M=[];let E=0;const w=[],v=r/2;let g=0;C(),d===!1&&(e>0&&L(!0),n>0&&L(!1)),this.setIndex(_),this.setAttribute("position",new Gn(S,3)),this.setAttribute("normal",new Gn(y,3)),this.setAttribute("uv",new Gn(M,2));function C(){const N=new J,V=new J;let D=0;const U=(n-e)/r;for(let B=0;B<=c;B++){const P=[],T=B/c,j=T*(n-e)+e;for(let re=0;re<=o;re++){const Q=re/o,ce=Q*p+f,Y=Math.sin(ce),K=Math.cos(ce);V.x=j*Y,V.y=-T*r+v,V.z=j*K,S.push(V.x,V.y,V.z),N.set(Y,U,K).normalize(),y.push(N.x,N.y,N.z),M.push(Q,1-T),P.push(E++)}w.push(P)}for(let B=0;B<o;B++)for(let P=0;P<c;P++){const T=w[P][B],j=w[P+1][B],re=w[P+1][B+1],Q=w[P][B+1];(e>0||P!==0)&&(_.push(T,j,Q),D+=3),(n>0||P!==c-1)&&(_.push(j,re,Q),D+=3)}x.addGroup(g,D,0),g+=D}function L(N){const V=E,D=new Tt,U=new J;let B=0;const P=N===!0?e:n,T=N===!0?1:-1;for(let re=1;re<=o;re++)S.push(0,v*T,0),y.push(0,T,0),M.push(.5,.5),E++;const j=E;for(let re=0;re<=o;re++){const ce=re/o*p+f,Y=Math.cos(ce),K=Math.sin(ce);U.x=P*K,U.y=v*T,U.z=P*Y,S.push(U.x,U.y,U.z),y.push(0,T,0),D.x=Y*.5+.5,D.y=K*.5*T+.5,M.push(D.x,D.y),E++}for(let re=0;re<o;re++){const Q=V+re,ce=j+re;N===!0?_.push(ce,ce+1,Q):_.push(ce+1,ce,Q),B+=3}x.addGroup(g,B,N===!0?1:2),g+=B}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Zr(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class df extends $i{constructor(e=1,n=.4,r=12,o=48,c=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:n,radialSegments:r,tubularSegments:o,arc:c},r=Math.floor(r),o=Math.floor(o);const d=[],f=[],p=[],x=[],_=new J,S=new J,y=new J;for(let M=0;M<=r;M++)for(let E=0;E<=o;E++){const w=E/o*c,v=M/r*Math.PI*2;S.x=(e+n*Math.cos(v))*Math.cos(w),S.y=(e+n*Math.cos(v))*Math.sin(w),S.z=n*Math.sin(v),f.push(S.x,S.y,S.z),_.x=e*Math.cos(w),_.y=e*Math.sin(w),y.subVectors(S,_).normalize(),p.push(y.x,y.y,y.z),x.push(E/o),x.push(M/r)}for(let M=1;M<=r;M++)for(let E=1;E<=o;E++){const w=(o+1)*M+E-1,v=(o+1)*(M-1)+E-1,g=(o+1)*(M-1)+E,C=(o+1)*M+E;d.push(w,v,C),d.push(v,g,C)}this.setIndex(d),this.setAttribute("position",new Gn(f,3)),this.setAttribute("normal",new Gn(p,3)),this.setAttribute("uv",new Gn(x,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new df(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}}class ad extends to{static get type(){return"MeshStandardMaterial"}constructor(e){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.color=new Ct(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ct(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=_g,this.normalScale=new Tt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new bi,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class ff extends _n{constructor(e,n=1){super(),this.isLight=!0,this.type="Light",this.color=new Ct(e),this.intensity=n}dispose(){}copy(e,n){return super.copy(e,n),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){const n=super.toJSON(e);return n.object.color=this.color.getHex(),n.object.intensity=this.intensity,this.groundColor!==void 0&&(n.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(n.object.distance=this.distance),this.angle!==void 0&&(n.object.angle=this.angle),this.decay!==void 0&&(n.object.decay=this.decay),this.penumbra!==void 0&&(n.object.penumbra=this.penumbra),this.shadow!==void 0&&(n.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(n.object.target=this.target.uuid),n}}const od=new Gt,Vm=new J,Gm=new J;class Og{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Tt(512,512),this.map=null,this.mapPass=null,this.matrix=new Gt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new cf,this._frameExtents=new Tt(1,1),this._viewportCount=1,this._viewports=[new zt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){const n=this.camera,r=this.matrix;Vm.setFromMatrixPosition(e.matrixWorld),n.position.copy(Vm),Gm.setFromMatrixPosition(e.target.matrixWorld),n.lookAt(Gm),n.updateMatrixWorld(),od.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(od),r.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),r.multiply(od)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}}const Wm=new Gt,Ha=new J,ld=new J;class sE extends Og{constructor(){super(new Vn(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new Tt(4,2),this._viewportCount=6,this._viewports=[new zt(2,1,1,1),new zt(0,1,1,1),new zt(3,1,1,1),new zt(1,1,1,1),new zt(3,0,1,1),new zt(1,0,1,1)],this._cubeDirections=[new J(1,0,0),new J(-1,0,0),new J(0,0,1),new J(0,0,-1),new J(0,1,0),new J(0,-1,0)],this._cubeUps=[new J(0,1,0),new J(0,1,0),new J(0,1,0),new J(0,1,0),new J(0,0,1),new J(0,0,-1)]}updateMatrices(e,n=0){const r=this.camera,o=this.matrix,c=e.distance||r.far;c!==r.far&&(r.far=c,r.updateProjectionMatrix()),Ha.setFromMatrixPosition(e.matrixWorld),r.position.copy(Ha),ld.copy(r.position),ld.add(this._cubeDirections[n]),r.up.copy(this._cubeUps[n]),r.lookAt(ld),r.updateMatrixWorld(),o.makeTranslation(-Ha.x,-Ha.y,-Ha.z),Wm.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Wm)}}class aE extends ff{constructor(e,n,r=0,o=2){super(e,n),this.isPointLight=!0,this.type="PointLight",this.distance=r,this.decay=o,this.shadow=new sE}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,n){return super.copy(e,n),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}}class oE extends Og{constructor(){super(new Lg(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class Xm extends ff{constructor(e,n){super(e,n),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(_n.DEFAULT_UP),this.updateMatrix(),this.target=new _n,this.shadow=new oE}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}}class lE extends ff{constructor(e,n){super(e,n),this.isAmbientLight=!0,this.type="AmbientLight"}}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:ef}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=ef);function cE({reducedMotionOverride:s="system"}){const e=xe.useRef(null),[n,r]=xe.useState(!1),[o,c]=xe.useState(!1);xe.useEffect(()=>{const f=window.matchMedia("(prefers-reduced-motion: reduce)");r(f.matches);const p=x=>r(x.matches);return f.addEventListener("change",p),()=>f.removeEventListener("change",p)},[]);const d=s==="reduce"||s==="system"&&n;return xe.useEffect(()=>{const f=e.current;if(!f)return;let p;try{p=new iE({antialias:!0,alpha:!0,powerPreference:"low-power"})}catch{c(!0);return}const x=f.clientWidth||220,_=f.clientHeight||160;p.setPixelRatio(Math.min(window.devicePixelRatio,2)),p.setSize(x,_),p.toneMapping=og,p.toneMappingExposure=1.1,f.innerHTML="",f.appendChild(p.domElement);const S=new rE,y=new Vn(34,x/_,.1,100);y.position.set(0,.45,5.4),y.lookAt(0,0,0);const M=new lE(16777215,.85);S.add(M);const E=new Xm(16777215,2.2);E.position.set(4,5,4),S.add(E);const w=new Xm(15000807,1.5);w.position.set(-4,-2,-3),S.add(w);const v=new aE(16777215,1.2,12);v.position.set(0,2.5,3),S.add(v);const g=new Wa;S.add(g);const C=new ad({color:13948120,metalness:.82,roughness:.24}),L=new ad({color:1842207,metalness:.55,roughness:.38}),N=new ad({color:5395035,metalness:.78,roughness:.28}),V=new Zr(.11,.11,2.45,32);V.rotateZ(Math.PI/2);const D=new vn(V,C);g.add(D);const U=new Zr(.125,.125,1.15,32);U.rotateZ(Math.PI/2);const B=new vn(U,N);g.add(B);const P=[{offset:.76,radius:.68,thickness:.16,mat:L},{offset:.95,radius:.58,thickness:.14,mat:L},{offset:1.11,radius:.44,thickness:.11,mat:N}];[-1,1].forEach(ce=>{const Y=new Zr(.19,.19,.08,32);Y.rotateZ(Math.PI/2);const K=new vn(Y,C);K.position.x=ce*.63,g.add(K),P.forEach(ee=>{const ne=new Zr(ee.radius,ee.radius,ee.thickness,48);ne.rotateZ(Math.PI/2);const O=new vn(ne,ee.mat);O.position.x=ce*ee.offset,g.add(O);const ae=new df(ee.radius*.86,.014,12,48);ae.rotateY(Math.PI/2);const Ae=new vn(ae,C);Ae.position.x=ce*(ee.offset+ee.thickness*.48),g.add(Ae)});const G=new Zr(.15,.15,.08,24);G.rotateZ(Math.PI/2);const F=new vn(G,C);F.position.x=ce*1.22,g.add(F)}),g.rotation.z=.24,g.rotation.x=.18,g.rotation.y=-.45;let T=0;const j=performance.now(),re=ce=>{if(d)p.render(S,y);else{const Y=(ce-j)*.001;g.rotation.y=-.45+Y*.35,g.position.y=Math.sin(Y*1.2)*.05,p.render(S,y),T=requestAnimationFrame(re)}};d?p.render(S,y):T=requestAnimationFrame(re);const Q=new ResizeObserver(()=>{if(!f)return;const ce=f.clientWidth||220,Y=f.clientHeight||160;y.aspect=ce/Y,y.updateProjectionMatrix(),p.setSize(ce,Y),p.render(S,y)});return Q.observe(f),()=>{cancelAnimationFrame(T),Q.disconnect(),S.traverse(ce=>{ce instanceof vn&&ce.geometry.dispose()}),C.dispose(),L.dispose(),N.dispose(),p.dispose()}},[d]),o?u.jsx("div",{className:"flex h-full w-full items-center justify-center","aria-label":"Monochrome dumbbell emblem",children:u.jsxs("svg",{viewBox:"0 0 180 90",className:"h-28 w-44 text-zinc-900",fill:"none",children:[u.jsx("rect",{x:"28",y:"20",width:"12",height:"50",rx:"4",fill:"currentColor"}),u.jsx("rect",{x:"14",y:"27",width:"10",height:"36",rx:"3",fill:"#52525b"}),u.jsx("rect",{x:"44",y:"39",width:"92",height:"12",rx:"4",fill:"#d4d4d8"}),u.jsx("rect",{x:"140",y:"20",width:"12",height:"50",rx:"4",fill:"currentColor"}),u.jsx("rect",{x:"156",y:"27",width:"10",height:"36",rx:"3",fill:"#52525b"})]})}):u.jsx("div",{className:"relative h-full w-full",children:u.jsx("div",{ref:e,className:"h-full w-full",role:"img","aria-label":"3D monochrome studio dumbbell visual"})})}function uE({members:s,plans:e,payments:n,checkIns:r,settings:o,activity6M:c,activity12M:d,onAddMember:f,onRecordPayment:p,onOpenCheckIn:x,onViewMember:_,onNavigate:S}){const y=s.length,M=s.filter(D=>D.status==="Active").length,E=s.filter(D=>D.status==="Expiring Soon").length,w=s.filter(D=>D.status==="Expired").length,v=cn(),g=r.filter(D=>Js(new Date(D.timestamp))===v).length,C=[...s].filter(D=>D.status==="Expired"||D.status==="Expiring Soon").sort((D,U)=>D.endDate.localeCompare(U.endDate)),L=[...n].sort((D,U)=>U.date.localeCompare(D.date)).slice(0,6),N=o.staffName.split(" ")[0]||"Team",V=[{label:"Total Members",value:y,subtext:`${g} checked in today`,icon:Hl,filter:"All"},{label:"Active Members",value:M,subtext:`${y?Math.round(M/y*100):0}% of roster`,icon:Fl,filter:"Active"},{label:"Expiring Soon",value:E,subtext:`Within ${o.expiringSoonDays} days`,icon:Zm,filter:"Expiring Soon"},{label:"Overdue Renewals",value:w,subtext:"Requires follow-up",icon:Ym,filter:"Expired"}];return u.jsxs("div",{className:"space-y-6",children:[u.jsx("section",{className:"card-surface overflow-hidden rounded-2xl",children:u.jsxs("div",{className:"grid grid-cols-1 items-center gap-6 p-6 md:grid-cols-12 md:p-7",children:[u.jsxs("div",{className:"space-y-4 md:col-span-8",children:[u.jsxs("div",{className:"inline-flex items-center gap-2 rounded-full border border-zinc-200 bg-zinc-50 px-3 py-1 text-xs font-medium text-zinc-600",children:[u.jsx("span",{className:"h-1.5 w-1.5 rounded-full bg-zinc-900","aria-hidden":"true"}),u.jsx("span",{children:X0()})]}),u.jsxs("div",{children:[u.jsxs("h2",{className:"text-2xl font-bold tracking-tight text-zinc-950 sm:text-3xl",children:["Welcome back, ",N,"."]}),u.jsxs("p",{className:"mt-1.5 max-w-2xl text-sm leading-relaxed text-zinc-600",children:["Here is today’s club overview for"," ",u.jsx("span",{className:"font-semibold text-zinc-900",children:o.gymName}),"."," ",C.length>0?`${C.length} membership${C.length===1?"":"s"} need renewal attention.`:"All active memberships are currently up to date."]})]}),u.jsxs("div",{className:"flex flex-wrap items-center gap-3 pt-1",children:[u.jsxs("button",{type:"button",onClick:f,className:"inline-flex items-center gap-2 rounded-xl bg-zinc-900 px-5 py-2.5 text-sm font-semibold text-white shadow-xs transition-all hover:bg-zinc-800",children:[u.jsx(Xa,{className:"h-4 w-4","aria-hidden":"true"}),"Add Member"]}),u.jsxs("button",{type:"button",onClick:()=>p(),className:"inline-flex items-center gap-2 rounded-xl border border-zinc-300 bg-white px-4 py-2.5 text-sm font-semibold text-zinc-900 transition-colors hover:bg-zinc-50",children:[u.jsx(jl,{className:"h-4 w-4 text-zinc-600","aria-hidden":"true"}),"Record Payment"]}),u.jsxs("button",{type:"button",onClick:x,className:"inline-flex items-center gap-2 rounded-xl border border-zinc-300 bg-white px-4 py-2.5 text-sm font-semibold text-zinc-900 transition-colors hover:bg-zinc-50",children:[u.jsx(Ws,{className:"h-4 w-4 text-zinc-600","aria-hidden":"true"}),"Check In Member"]})]})]}),u.jsx("div",{className:"md:col-span-4",children:u.jsxs("div",{className:"relative flex h-44 w-full flex-col items-center justify-center overflow-hidden rounded-2xl border border-zinc-200/80 bg-[radial-gradient(circle_at_center,_#ffffff_0%,_#f4f4f5_62%,_#e4e4e7_100%)] sm:h-48",children:[u.jsx("div",{className:"h-full w-full",children:u.jsx(cE,{reducedMotionOverride:o.reducedMotionOverride})}),u.jsx("div",{className:"pointer-events-none absolute bottom-2.5 left-3 rounded-full border border-zinc-200/80 bg-white/85 px-2.5 py-0.5 text-[10px] font-semibold uppercase tracking-widest text-zinc-600 backdrop-blur-xs",children:"Studio Edition"})]})})]})}),u.jsx("section",{"aria-label":"Membership summary metrics",className:"grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4",children:V.map(({label:D,value:U,subtext:B,icon:P,filter:T})=>u.jsxs("button",{type:"button",onClick:()=>S("members",T),className:"card-surface group flex flex-col justify-between rounded-2xl p-5 text-left transition-all hover:border-zinc-400",children:[u.jsxs("div",{className:"flex items-center justify-between",children:[u.jsx("span",{className:"text-xs font-semibold uppercase tracking-wider text-zinc-500",children:D}),u.jsx("span",{className:"flex h-9 w-9 items-center justify-center rounded-xl border border-zinc-200 bg-zinc-50 text-zinc-800 transition-colors group-hover:bg-zinc-900 group-hover:text-white",children:u.jsx(P,{className:"h-4 w-4","aria-hidden":"true"})})]}),u.jsxs("div",{className:"mt-4 flex items-baseline justify-between",children:[u.jsx("span",{className:"text-3xl font-bold tracking-tight tabular-nums text-zinc-950",children:U}),u.jsxs("span",{className:"inline-flex items-center gap-1 text-xs font-medium text-zinc-500 group-hover:text-zinc-900",children:["View",u.jsx(Gp,{className:"h-3.5 w-3.5","aria-hidden":"true"})]})]}),u.jsx("p",{className:"mt-1 text-xs text-zinc-500",children:B})]},D))}),u.jsxs("div",{className:"grid grid-cols-1 gap-6 xl:grid-cols-12",children:[u.jsx("div",{className:"xl:col-span-7",children:u.jsx(nv,{series6M:c,series12M:d})}),u.jsxs("section",{className:"card-surface flex flex-col rounded-2xl p-6 xl:col-span-5",children:[u.jsxs("div",{className:"flex items-center justify-between gap-2",children:[u.jsxs("div",{children:[u.jsx("h3",{className:"text-base font-semibold tracking-tight text-zinc-950",children:"Memberships Needing Attention"}),u.jsx("p",{className:"mt-0.5 text-sm text-zinc-500",children:"Expiring soon or overdue renewals"})]}),u.jsx("button",{type:"button",onClick:()=>S("members","Expiring Soon"),className:"text-xs font-semibold text-zinc-700 hover:text-zinc-950",children:"See all"})]}),C.length===0?u.jsxs("div",{className:"mt-6 flex flex-1 flex-col items-center justify-center rounded-2xl border border-dashed border-zinc-200 bg-zinc-50 p-6 text-center",children:[u.jsx(Fl,{className:"h-7 w-7 text-zinc-400"}),u.jsx("p",{className:"mt-2 text-sm font-medium text-zinc-800",children:"Zero overdue or expiring accounts"}),u.jsx("p",{className:"mt-0.5 text-xs text-zinc-500",children:"All members have active coverage."})]}):u.jsx("ul",{className:"mt-4 divide-y divide-zinc-100",children:C.slice(0,5).map(D=>{var P;const U=Jd(D.endDate),B=((P=e.find(T=>T.id===D.planId))==null?void 0:P.name)||"Plan";return u.jsxs("li",{className:"flex items-center justify-between gap-3 py-3 first:pt-1 last:pb-0",children:[u.jsxs("div",{className:"min-w-0",children:[u.jsx("button",{type:"button",onClick:()=>_(D),className:"truncate text-left text-sm font-semibold text-zinc-950 hover:underline",children:D.name}),u.jsxs("p",{className:"truncate text-xs text-zinc-500",children:[B," ·"," ",U<0?`Expired ${qt(D.endDate)}`:`Expires ${qt(D.endDate)}`]})]}),u.jsxs("div",{className:"flex shrink-0 items-center gap-2",children:[u.jsx(wi,{status:D.status}),u.jsx("button",{type:"button",onClick:()=>p(D.id),className:"rounded-lg border border-zinc-200 bg-white px-2.5 py-1 text-xs font-semibold text-zinc-800 transition-colors hover:border-zinc-900 hover:bg-zinc-900 hover:text-white",children:"Renew"})]})]},D.id)})})]})]}),u.jsxs("section",{className:"card-surface overflow-hidden rounded-2xl",children:[u.jsxs("div",{className:"flex flex-col justify-between gap-2 border-b border-zinc-100 px-6 py-5 sm:flex-row sm:items-center",children:[u.jsxs("div",{children:[u.jsx("h3",{className:"text-base font-semibold tracking-tight text-zinc-950",children:"Recent Payments"}),u.jsx("p",{className:"mt-0.5 text-sm text-zinc-500",children:"Latest payments logged from cash, transfers, or external terminals"})]}),u.jsxs("button",{type:"button",onClick:()=>S("payments"),className:"inline-flex items-center gap-1 text-xs font-semibold text-zinc-700 hover:text-zinc-950",children:["View full ledger",u.jsx(Gp,{className:"h-3.5 w-3.5","aria-hidden":"true"})]})]}),L.length===0?u.jsx("div",{className:"px-6 py-10 text-center text-sm text-zinc-500",children:"No payments have been recorded yet."}):u.jsx("div",{className:"overflow-x-auto",children:u.jsxs("table",{className:"w-full text-left text-sm",children:[u.jsx("thead",{children:u.jsxs("tr",{className:"border-b border-zinc-100 bg-zinc-50/80 text-[11px] font-semibold uppercase tracking-wider text-zinc-500",children:[u.jsx("th",{className:"px-6 py-3",children:"Member"}),u.jsx("th",{className:"px-6 py-3",children:"Amount"}),u.jsx("th",{className:"px-6 py-3",children:"Date"}),u.jsx("th",{className:"px-6 py-3",children:"Method"}),u.jsx("th",{className:"px-6 py-3 text-right",children:"Period"})]})}),u.jsx("tbody",{className:"divide-y divide-zinc-100",children:L.map(D=>{const U=s.find(B=>B.id===D.memberId);return u.jsxs("tr",{className:"hover:bg-zinc-50/70",children:[u.jsx("td",{className:"px-6 py-3.5 font-medium text-zinc-950",children:U?u.jsx("button",{type:"button",onClick:()=>_(U),className:"hover:underline",children:U.name}):u.jsx("span",{className:"text-zinc-500",children:"Removed member"})}),u.jsx("td",{className:"px-6 py-3.5 font-semibold tabular-nums text-zinc-950",children:qa(D.amount,o.currencySymbol)}),u.jsx("td",{className:"px-6 py-3.5 tabular-nums text-zinc-600",children:qt(D.date)}),u.jsx("td",{className:"px-6 py-3.5",children:u.jsx("span",{className:"inline-flex rounded-lg border border-zinc-200 bg-zinc-50 px-2.5 py-0.5 text-xs font-medium text-zinc-700",children:D.method})}),u.jsxs("td",{className:"px-6 py-3.5 text-right text-xs tabular-nums text-zinc-500",children:[qt(D.periodStart)," – ",qt(D.periodEnd)]})]},D.id)})})]})})]})]})}const dE=["All","Active","Expiring Soon","Expired","Paused"];function fE({members:s,plans:e,statusFilter:n,onStatusFilterChange:r,onAddMember:o,onEditMember:c,onViewMember:d,onDeleteMember:f}){const[p,x]=xe.useState(""),[_,S]=xe.useState("All"),y=xe.useMemo(()=>{const E=p.trim().toLowerCase();return s.filter(w=>n!=="All"&&w.status!==n||_!=="All"&&w.planId!==_?!1:E?w.name.toLowerCase().includes(E)||w.phone.toLowerCase().includes(E)||w.email.toLowerCase().includes(E):!0)},[s,n,_,p]),M=xe.useMemo(()=>{const E={All:s.length,Active:0,"Expiring Soon":0,Expired:0,Paused:0};return s.forEach(w=>{E[w.status]=(E[w.status]||0)+1}),E},[s]);return u.jsxs("div",{className:"space-y-6",children:[u.jsxs("div",{className:"flex flex-col justify-between gap-4 sm:flex-row sm:items-center",children:[u.jsxs("div",{children:[u.jsx("h2",{className:"text-xl font-bold tracking-tight text-zinc-950",children:"Member Directory"}),u.jsx("p",{className:"mt-0.5 text-sm text-zinc-500",children:"Manage member profiles, plan assignments, and membership status."})]}),u.jsxs("button",{type:"button",onClick:o,className:"inline-flex items-center justify-center gap-2 rounded-xl bg-zinc-900 px-4 py-2.5 text-sm font-semibold text-white shadow-xs transition-colors hover:bg-zinc-800",children:[u.jsx(Xa,{className:"h-4 w-4","aria-hidden":"true"}),"Add Member"]})]}),u.jsx("div",{className:"card-surface space-y-4 rounded-2xl p-4 sm:p-5",children:u.jsxs("div",{className:"flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between",children:[u.jsx("div",{className:"flex flex-wrap items-center gap-1.5",role:"group","aria-label":"Filter by membership status",children:dE.map(E=>{const w=n===E;return u.jsxs("button",{type:"button",onClick:()=>r(E),className:`inline-flex items-center gap-1.5 rounded-xl px-3 py-1.5 text-xs font-semibold transition-colors ${w?"bg-zinc-900 text-white":"border border-zinc-200 bg-zinc-50 text-zinc-700 hover:bg-zinc-100"}`,children:[u.jsx("span",{children:E}),u.jsx("span",{className:`rounded-full px-1.5 py-0.2 text-[10px] tabular-nums ${w?"bg-white/20 text-white":"bg-zinc-200 text-zinc-700"}`,children:M[E]??0})]},E)})}),u.jsxs("div",{className:"flex flex-col gap-2.5 sm:flex-row sm:items-center",children:[u.jsxs("div",{className:"relative",children:[u.jsx("label",{htmlFor:"members-search",className:"sr-only",children:"Search members"}),u.jsx(Ya,{className:"pointer-events-none absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-zinc-400","aria-hidden":"true"}),u.jsx("input",{id:"members-search",type:"search",value:p,onChange:E=>x(E.target.value),placeholder:"Search name, phone, email...",className:"w-full rounded-xl border border-zinc-200 bg-zinc-50 py-2 pr-3 pl-9 text-sm text-zinc-900 placeholder:text-zinc-400 focus:border-zinc-900 focus:bg-white focus:outline-none sm:w-60"})]}),u.jsxs("div",{children:[u.jsx("label",{htmlFor:"members-plan-filter",className:"sr-only",children:"Filter by plan"}),u.jsxs("select",{id:"members-plan-filter",value:_,onChange:E=>S(E.target.value),className:"w-full rounded-xl border border-zinc-200 bg-zinc-50 px-3 py-2 text-sm text-zinc-800 focus:border-zinc-900 focus:bg-white focus:outline-none sm:w-48",children:[u.jsx("option",{value:"All",children:"All Plans"}),e.map(E=>u.jsx("option",{value:E.id,children:E.name},E.id))]})]})]})]})}),y.length===0?u.jsxs("div",{className:"card-surface flex flex-col items-center justify-center rounded-2xl px-6 py-14 text-center",children:[u.jsx("div",{className:"flex h-12 w-12 items-center justify-center rounded-2xl border border-zinc-200 bg-zinc-50 text-zinc-500",children:u.jsx(Hl,{className:"h-6 w-6"})}),u.jsx("h3",{className:"mt-4 text-base font-semibold text-zinc-950",children:"No matching members"}),u.jsx("p",{className:"mt-1 max-w-sm text-sm text-zinc-500",children:s.length===0?"Get started by adding your first gym member.":"Try clearing your search query or switching status and plan filters."}),(p||n!=="All"||_!=="All")&&u.jsx("button",{type:"button",onClick:()=>{x(""),r("All"),S("All")},className:"mt-4 rounded-xl border border-zinc-300 bg-white px-4 py-2 text-xs font-semibold text-zinc-900 hover:bg-zinc-50",children:"Reset Filters"})]}):u.jsxs(u.Fragment,{children:[u.jsx("div",{className:"card-surface hidden overflow-hidden rounded-2xl md:block",children:u.jsx("div",{className:"overflow-x-auto",children:u.jsxs("table",{className:"w-full text-left text-sm",children:[u.jsx("thead",{children:u.jsxs("tr",{className:"border-b border-zinc-100 bg-zinc-50/80 text-[11px] font-semibold uppercase tracking-wider text-zinc-500",children:[u.jsx("th",{className:"px-5 py-3.5",children:"Member"}),u.jsx("th",{className:"px-5 py-3.5",children:"Contact"}),u.jsx("th",{className:"px-5 py-3.5",children:"Plan"}),u.jsx("th",{className:"px-5 py-3.5",children:"Start – End"}),u.jsx("th",{className:"px-5 py-3.5",children:"Status"}),u.jsx("th",{className:"px-5 py-3.5 text-right",children:"Actions"})]})}),u.jsx("tbody",{className:"divide-y divide-zinc-100",children:y.map(E=>{var v;const w=((v=e.find(g=>g.id===E.planId))==null?void 0:v.name)||"Unassigned";return u.jsxs("tr",{className:"hover:bg-zinc-50/70",children:[u.jsxs("td",{className:"px-5 py-3.5",children:[u.jsx("button",{type:"button",onClick:()=>d(E),className:"font-semibold text-zinc-950 hover:underline",children:E.name}),u.jsxs("p",{className:"text-xs text-zinc-500",children:["Joined ",qt(E.joinDate)]})]}),u.jsxs("td",{className:"px-5 py-3.5",children:[u.jsx("p",{className:"text-zinc-900",children:E.phone}),u.jsx("p",{className:"text-xs text-zinc-500",children:E.email})]}),u.jsx("td",{className:"px-5 py-3.5 font-medium text-zinc-800",children:w}),u.jsxs("td",{className:"px-5 py-3.5 text-xs tabular-nums text-zinc-600",children:[u.jsx("div",{children:qt(E.startDate)}),u.jsxs("div",{className:"font-medium text-zinc-900",children:["to ",qt(E.endDate)]})]}),u.jsx("td",{className:"px-5 py-3.5",children:u.jsx(wi,{status:E.status})}),u.jsx("td",{className:"px-5 py-3.5 text-right",children:u.jsxs("div",{className:"inline-flex items-center gap-1",children:[u.jsx("button",{type:"button",onClick:()=>d(E),"aria-label":`View ${E.name}`,className:"rounded-lg p-1.5 text-zinc-500 hover:bg-zinc-100 hover:text-zinc-950",children:u.jsx(k0,{className:"h-4 w-4"})}),u.jsx("button",{type:"button",onClick:()=>c(E),"aria-label":`Edit ${E.name}`,className:"rounded-lg p-1.5 text-zinc-500 hover:bg-zinc-100 hover:text-zinc-950",children:u.jsx(Qd,{className:"h-4 w-4"})}),u.jsx("button",{type:"button",onClick:()=>f(E),"aria-label":`Delete ${E.name}`,className:"rounded-lg p-1.5 text-zinc-500 hover:bg-zinc-100 hover:text-zinc-950",children:u.jsx(Ka,{className:"h-4 w-4"})})]})})]},E.id)})})]})})}),u.jsx("div",{className:"grid grid-cols-1 gap-3 md:hidden",children:y.map(E=>{var v;const w=((v=e.find(g=>g.id===E.planId))==null?void 0:v.name)||"Unassigned";return u.jsxs("div",{className:"card-surface rounded-2xl p-4",children:[u.jsxs("div",{className:"flex items-start justify-between gap-2",children:[u.jsxs("div",{children:[u.jsx("button",{type:"button",onClick:()=>d(E),className:"text-left text-base font-semibold text-zinc-950 hover:underline",children:E.name}),u.jsx("p",{className:"text-xs text-zinc-500",children:E.phone})]}),u.jsx(wi,{status:E.status})]}),u.jsxs("div",{className:"mt-3 grid grid-cols-2 gap-2 border-t border-zinc-100 pt-3 text-xs",children:[u.jsxs("div",{children:[u.jsx("span",{className:"text-zinc-400",children:"Plan"}),u.jsx("p",{className:"font-medium text-zinc-800",children:w})]}),u.jsxs("div",{children:[u.jsx("span",{className:"text-zinc-400",children:"Expires"}),u.jsx("p",{className:"font-medium tabular-nums text-zinc-800",children:qt(E.endDate)})]})]}),u.jsxs("div",{className:"mt-3 flex items-center justify-end gap-2 border-t border-zinc-100 pt-3",children:[u.jsx("button",{type:"button",onClick:()=>d(E),className:"rounded-lg border border-zinc-200 px-3 py-1.5 text-xs font-semibold text-zinc-800",children:"Details"}),u.jsx("button",{type:"button",onClick:()=>c(E),className:"rounded-lg border border-zinc-200 px-3 py-1.5 text-xs font-semibold text-zinc-800",children:"Edit"}),u.jsx("button",{type:"button",onClick:()=>f(E),className:"rounded-lg border border-zinc-200 px-3 py-1.5 text-xs font-semibold text-zinc-700",children:"Delete"})]})]},E.id)})})]})]})}const hE=["All","External Card Terminal","Cash","Bank Transfer","Mobile Transfer","Check"];function pE({payments:s,members:e,plans:n,currencySymbol:r,onRecordPayment:o,onViewMember:c,onDeletePayment:d}){const[f,p]=xe.useState(""),[x,_]=xe.useState("All"),S=xe.useMemo(()=>{const M=f.trim().toLowerCase();return[...s].sort((E,w)=>w.date.localeCompare(E.date)).filter(E=>{var g,C;if(x!=="All"&&E.method!==x)return!1;if(!M)return!0;const w=((g=e.find(L=>L.id===E.memberId))==null?void 0:g.name.toLowerCase())||"",v=((C=n.find(L=>L.id===E.planId))==null?void 0:C.name.toLowerCase())||"";return w.includes(M)||v.includes(M)||E.note&&E.note.toLowerCase().includes(M)})},[s,e,n,f,x]),y=S.reduce((M,E)=>M+E.amount,0);return u.jsxs("div",{className:"space-y-6",children:[u.jsxs("div",{className:"flex flex-col justify-between gap-4 sm:flex-row sm:items-center",children:[u.jsxs("div",{children:[u.jsx("h2",{className:"text-xl font-bold tracking-tight text-zinc-950",children:"Payment Ledger"}),u.jsx("p",{className:"mt-0.5 text-sm text-zinc-500",children:"Log and audit payments collected across external methods and renew memberships."})]}),u.jsxs("button",{type:"button",onClick:o,className:"inline-flex items-center justify-center gap-2 rounded-xl bg-zinc-900 px-4 py-2.5 text-sm font-semibold text-white shadow-xs transition-colors hover:bg-zinc-800",children:[u.jsx(Xa,{className:"h-4 w-4","aria-hidden":"true"}),"Record Payment"]})]}),u.jsxs("div",{className:"flex items-start gap-3 rounded-2xl border border-zinc-200 bg-white px-5 py-3.5 text-sm text-zinc-700 shadow-xs",children:[u.jsx(Qm,{className:"mt-0.5 h-4 w-4 shrink-0 text-zinc-900","aria-hidden":"true"}),u.jsxs("p",{children:[u.jsx("span",{className:"font-semibold text-zinc-950",children:"External Payment Tracking:"})," ","Use this page to record cash, bank transfers, checks, or standalone terminal receipts. Card processing is not performed inside this app."]})]}),u.jsxs("div",{className:"card-surface flex flex-col gap-4 rounded-2xl p-4 sm:flex-row sm:items-center sm:justify-between sm:p-5",children:[u.jsxs("div",{className:"flex flex-col gap-2.5 sm:flex-row sm:items-center",children:[u.jsxs("div",{className:"relative",children:[u.jsx("label",{htmlFor:"payments-search",className:"sr-only",children:"Search payments"}),u.jsx(Ya,{className:"pointer-events-none absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-zinc-400","aria-hidden":"true"}),u.jsx("input",{id:"payments-search",type:"search",value:f,onChange:M=>p(M.target.value),placeholder:"Search member, plan, note...",className:"w-full rounded-xl border border-zinc-200 bg-zinc-50 py-2 pr-3 pl-9 text-sm text-zinc-900 placeholder:text-zinc-400 focus:border-zinc-900 focus:bg-white focus:outline-none sm:w-64"})]}),u.jsxs("div",{children:[u.jsx("label",{htmlFor:"payments-method-filter",className:"sr-only",children:"Filter by payment method"}),u.jsx("select",{id:"payments-method-filter",value:x,onChange:M=>_(M.target.value),className:"w-full rounded-xl border border-zinc-200 bg-zinc-50 px-3 py-2 text-sm text-zinc-800 focus:border-zinc-900 focus:bg-white focus:outline-none sm:w-52",children:hE.map(M=>u.jsx("option",{value:M,children:M==="All"?"All Methods":M},M))})]})]}),u.jsxs("div",{className:"flex items-center gap-3 border-t border-zinc-100 pt-3 sm:border-t-0 sm:pt-0",children:[u.jsxs("span",{className:"text-xs font-medium uppercase tracking-wider text-zinc-500",children:["Filtered Total (",S.length,")"]}),u.jsx("span",{className:"text-lg font-bold tabular-nums text-zinc-950",children:qa(y,r)})]})]}),S.length===0?u.jsxs("div",{className:"card-surface flex flex-col items-center justify-center rounded-2xl px-6 py-14 text-center",children:[u.jsx("div",{className:"flex h-12 w-12 items-center justify-center rounded-2xl border border-zinc-200 bg-zinc-50 text-zinc-500",children:u.jsx(jl,{className:"h-6 w-6"})}),u.jsx("h3",{className:"mt-4 text-base font-semibold text-zinc-950",children:"No payment records found"}),u.jsx("p",{className:"mt-1 max-w-sm text-sm text-zinc-500",children:"Record a payment to track club revenue and extend a member’s coverage period."})]}):u.jsx("div",{className:"card-surface overflow-hidden rounded-2xl",children:u.jsx("div",{className:"overflow-x-auto",children:u.jsxs("table",{className:"w-full text-left text-sm",children:[u.jsx("thead",{children:u.jsxs("tr",{className:"border-b border-zinc-100 bg-zinc-50/80 text-[11px] font-semibold uppercase tracking-wider text-zinc-500",children:[u.jsx("th",{className:"px-5 py-3.5",children:"Member"}),u.jsx("th",{className:"px-5 py-3.5",children:"Plan"}),u.jsx("th",{className:"px-5 py-3.5",children:"Amount"}),u.jsx("th",{className:"px-5 py-3.5",children:"Date"}),u.jsx("th",{className:"px-5 py-3.5",children:"Method"}),u.jsx("th",{className:"px-5 py-3.5",children:"Membership Period"}),u.jsx("th",{className:"px-5 py-3.5 text-right",children:"Actions"})]})}),u.jsx("tbody",{className:"divide-y divide-zinc-100",children:S.map(M=>{const E=e.find(v=>v.id===M.memberId),w=n.find(v=>v.id===M.planId);return u.jsxs("tr",{className:"hover:bg-zinc-50/70",children:[u.jsxs("td",{className:"px-5 py-3.5",children:[E?u.jsx("button",{type:"button",onClick:()=>c(E),className:"font-semibold text-zinc-950 hover:underline",children:E.name}):u.jsx("span",{className:"text-zinc-500",children:"Removed member"}),M.note&&u.jsx("p",{className:"text-xs text-zinc-500",children:M.note})]}),u.jsx("td",{className:"px-5 py-3.5 text-zinc-700",children:w?w.name:"Custom"}),u.jsx("td",{className:"px-5 py-3.5 font-semibold tabular-nums text-zinc-950",children:qa(M.amount,r)}),u.jsx("td",{className:"px-5 py-3.5 tabular-nums text-zinc-600",children:qt(M.date)}),u.jsx("td",{className:"px-5 py-3.5",children:u.jsx("span",{className:"inline-flex rounded-lg border border-zinc-200 bg-zinc-50 px-2.5 py-0.5 text-xs font-medium text-zinc-700",children:M.method})}),u.jsxs("td",{className:"px-5 py-3.5 text-xs tabular-nums text-zinc-600",children:[qt(M.periodStart)," – ",qt(M.periodEnd)]}),u.jsx("td",{className:"px-5 py-3.5 text-right",children:u.jsx("button",{type:"button",onClick:()=>d(M),"aria-label":`Delete payment record for ${(E==null?void 0:E.name)||"member"}`,className:"rounded-lg p-1.5 text-zinc-500 hover:bg-zinc-100 hover:text-zinc-950",children:u.jsx(Ka,{className:"h-4 w-4"})})})]},M.id)})})]})})})]})}function mE({plans:s,members:e,currencySymbol:n,onAddPlan:r,onEditPlan:o,onDeletePlan:c}){return u.jsxs("div",{className:"space-y-6",children:[u.jsxs("div",{className:"flex flex-col justify-between gap-4 sm:flex-row sm:items-center",children:[u.jsxs("div",{children:[u.jsx("h2",{className:"text-xl font-bold tracking-tight text-zinc-950",children:"Membership Plans"}),u.jsx("p",{className:"mt-0.5 text-sm text-zinc-500",children:"Create and maintain club tiers, billing durations, and rates."})]}),u.jsxs("button",{type:"button",onClick:r,className:"inline-flex items-center justify-center gap-2 rounded-xl bg-zinc-900 px-4 py-2.5 text-sm font-semibold text-white shadow-xs transition-colors hover:bg-zinc-800",children:[u.jsx(Xa,{className:"h-4 w-4","aria-hidden":"true"}),"New Plan"]})]}),s.length===0?u.jsxs("div",{className:"card-surface flex flex-col items-center justify-center rounded-2xl px-6 py-14 text-center",children:[u.jsx("div",{className:"flex h-12 w-12 items-center justify-center rounded-2xl border border-zinc-200 bg-zinc-50 text-zinc-500",children:u.jsx(Jm,{className:"h-6 w-6"})}),u.jsx("h3",{className:"mt-4 text-base font-semibold text-zinc-950",children:"No membership plans yet"}),u.jsx("p",{className:"mt-1 max-w-sm text-sm text-zinc-500",children:"Create at least one plan so you can enroll members and record payments."}),u.jsxs("button",{type:"button",onClick:r,className:"mt-4 inline-flex items-center gap-2 rounded-xl bg-zinc-900 px-4 py-2 text-xs font-semibold text-white hover:bg-zinc-800",children:[u.jsx(Xa,{className:"h-3.5 w-3.5"}),"Create First Plan"]})]}):u.jsx("div",{className:"grid grid-cols-1 gap-5 md:grid-cols-2 xl:grid-cols-3",children:s.map(d=>{const f=e.filter(x=>x.planId===d.id).length,p=e.filter(x=>x.planId===d.id&&(x.status==="Active"||x.status==="Expiring Soon")).length;return u.jsxs("article",{className:"card-surface flex flex-col justify-between rounded-2xl p-6 transition-all hover:border-zinc-400",children:[u.jsxs("div",{children:[u.jsxs("div",{className:"flex items-start justify-between gap-3",children:[u.jsxs("div",{children:[u.jsx("span",{className:"inline-flex rounded-full border border-zinc-200 bg-zinc-50 px-2.5 py-0.5 text-[11px] font-semibold uppercase tracking-wider text-zinc-600",children:d.durationLabel}),u.jsx("h3",{className:"mt-3 text-lg font-bold tracking-tight text-zinc-950",children:d.name})]}),u.jsx("span",{className:`rounded-full px-2.5 py-0.5 text-[11px] font-semibold ${d.active?"bg-zinc-900 text-white":"border border-zinc-200 bg-zinc-100 text-zinc-600"}`,children:d.active?"Published":"Archived"})]}),u.jsxs("div",{className:"mt-4 flex items-baseline gap-1.5",children:[u.jsx("span",{className:"text-3xl font-bold tracking-tight tabular-nums text-zinc-950",children:qa(d.price,n)}),u.jsxs("span",{className:"text-xs font-medium text-zinc-500",children:["/ ",d.durationLabel.toLowerCase()]})]}),u.jsx("p",{className:"mt-3 text-sm leading-relaxed text-zinc-600",children:d.description})]}),u.jsxs("div",{className:"mt-6 flex items-center justify-between border-t border-zinc-100 pt-4",children:[u.jsxs("div",{className:"flex items-center gap-1.5 text-xs font-medium text-zinc-600",children:[u.jsx(Hl,{className:"h-3.5 w-3.5 text-zinc-400","aria-hidden":"true"}),u.jsxs("span",{className:"tabular-nums",children:[p," active · ",f," total"]})]}),u.jsxs("div",{className:"flex items-center gap-1",children:[u.jsxs("button",{type:"button",onClick:()=>o(d),"aria-label":`Edit ${d.name}`,className:"inline-flex items-center gap-1 rounded-lg border border-zinc-200 bg-white px-2.5 py-1.5 text-xs font-semibold text-zinc-800 hover:bg-zinc-50",children:[u.jsx(Qd,{className:"h-3.5 w-3.5"}),"Edit"]}),u.jsx("button",{type:"button",onClick:()=>c(d),"aria-label":`Delete ${d.name}`,className:"rounded-lg p-1.5 text-zinc-500 hover:bg-zinc-100 hover:text-zinc-950",children:u.jsx(Ka,{className:"h-4 w-4"})})]})]})]},d.id)})})]})}function gE({settings:s,onSaveSettings:e,onRequestResetData:n}){const[r,o]=xe.useState(s),[c,d]=xe.useState({}),[f,p]=xe.useState(!1);xe.useEffect(()=>{o(s)},[s]);const x=_=>{_.preventDefault();const S={};r.gymName.trim()||(S.gymName="Gym name is required."),r.staffName.trim()||(S.staffName="Staff display name is required."),r.email.trim()&&!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(r.email.trim())&&(S.email="Enter a valid email address."),(r.expiringSoonDays<1||r.expiringSoonDays>60)&&(S.expiringSoonDays="Threshold must be between 1 and 60 days."),d(S),!(Object.keys(S).length>0)&&(e({...r,gymName:r.gymName.trim(),tagline:r.tagline.trim(),address:r.address.trim(),phone:r.phone.trim(),email:r.email.trim(),staffName:r.staffName.trim(),staffRole:r.staffRole.trim()}),p(!0),window.setTimeout(()=>p(!1),3e3))};return u.jsxs("div",{className:"mx-auto max-w-3xl space-y-6",children:[u.jsxs("div",{children:[u.jsx("h2",{className:"text-xl font-bold tracking-tight text-zinc-950",children:"Club Settings"}),u.jsx("p",{className:"mt-0.5 text-sm text-zinc-500",children:"Configure your gym identity, renewal thresholds, and front-desk preferences."})]}),u.jsxs("form",{onSubmit:x,noValidate:!0,className:"space-y-6",children:[u.jsxs("section",{className:"card-surface rounded-2xl p-6",children:[u.jsx("h3",{className:"text-base font-semibold text-zinc-950",children:"Gym Identity"}),u.jsx("p",{className:"mt-0.5 text-sm text-zinc-500",children:"Displayed across the sidebar, dashboard welcome banner, and member summaries."}),u.jsxs("div",{className:"mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2",children:[u.jsxs("div",{children:[u.jsxs("label",{htmlFor:"set-gym-name",className:"block text-xs font-semibold uppercase tracking-wider text-zinc-700",children:["Gym Name ",u.jsx("span",{className:"text-zinc-900",children:"*"})]}),u.jsx("input",{id:"set-gym-name",type:"text",value:r.gymName,onChange:_=>o({...r,gymName:_.target.value}),className:"mt-1.5 w-full rounded-xl border border-zinc-300 bg-white px-3.5 py-2.5 text-sm text-zinc-950 focus:border-zinc-900 focus:outline-none"}),c.gymName&&u.jsx("p",{className:"mt-1 text-xs font-medium text-zinc-900",children:c.gymName})]}),u.jsxs("div",{children:[u.jsx("label",{htmlFor:"set-tagline",className:"block text-xs font-semibold uppercase tracking-wider text-zinc-700",children:"Tagline"}),u.jsx("input",{id:"set-tagline",type:"text",value:r.tagline,onChange:_=>o({...r,tagline:_.target.value}),className:"mt-1.5 w-full rounded-xl border border-zinc-300 bg-white px-3.5 py-2.5 text-sm text-zinc-950 focus:border-zinc-900 focus:outline-none"})]}),u.jsxs("div",{className:"sm:col-span-2",children:[u.jsx("label",{htmlFor:"set-address",className:"block text-xs font-semibold uppercase tracking-wider text-zinc-700",children:"Address"}),u.jsx("input",{id:"set-address",type:"text",value:r.address,onChange:_=>o({...r,address:_.target.value}),className:"mt-1.5 w-full rounded-xl border border-zinc-300 bg-white px-3.5 py-2.5 text-sm text-zinc-950 focus:border-zinc-900 focus:outline-none"})]}),u.jsxs("div",{children:[u.jsx("label",{htmlFor:"set-phone",className:"block text-xs font-semibold uppercase tracking-wider text-zinc-700",children:"Club Phone"}),u.jsx("input",{id:"set-phone",type:"tel",value:r.phone,onChange:_=>o({...r,phone:_.target.value}),className:"mt-1.5 w-full rounded-xl border border-zinc-300 bg-white px-3.5 py-2.5 text-sm text-zinc-950 focus:border-zinc-900 focus:outline-none"})]}),u.jsxs("div",{children:[u.jsx("label",{htmlFor:"set-email",className:"block text-xs font-semibold uppercase tracking-wider text-zinc-700",children:"Front Desk Email"}),u.jsx("input",{id:"set-email",type:"email",value:r.email,onChange:_=>o({...r,email:_.target.value}),className:"mt-1.5 w-full rounded-xl border border-zinc-300 bg-white px-3.5 py-2.5 text-sm text-zinc-950 focus:border-zinc-900 focus:outline-none"}),c.email&&u.jsx("p",{className:"mt-1 text-xs font-medium text-zinc-900",children:c.email})]})]})]}),u.jsxs("section",{className:"card-surface rounded-2xl p-6",children:[u.jsx("h3",{className:"text-base font-semibold text-zinc-950",children:"Operations & Staff Preferences"}),u.jsxs("div",{className:"mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2",children:[u.jsxs("div",{children:[u.jsxs("label",{htmlFor:"set-staff-name",className:"block text-xs font-semibold uppercase tracking-wider text-zinc-700",children:["Staff Name ",u.jsx("span",{className:"text-zinc-900",children:"*"})]}),u.jsx("input",{id:"set-staff-name",type:"text",value:r.staffName,onChange:_=>o({...r,staffName:_.target.value}),className:"mt-1.5 w-full rounded-xl border border-zinc-300 bg-white px-3.5 py-2.5 text-sm text-zinc-950 focus:border-zinc-900 focus:outline-none"}),c.staffName&&u.jsx("p",{className:"mt-1 text-xs font-medium text-zinc-900",children:c.staffName})]}),u.jsxs("div",{children:[u.jsx("label",{htmlFor:"set-staff-role",className:"block text-xs font-semibold uppercase tracking-wider text-zinc-700",children:"Staff Role"}),u.jsx("input",{id:"set-staff-role",type:"text",value:r.staffRole,onChange:_=>o({...r,staffRole:_.target.value}),className:"mt-1.5 w-full rounded-xl border border-zinc-300 bg-white px-3.5 py-2.5 text-sm text-zinc-950 focus:border-zinc-900 focus:outline-none"})]}),u.jsxs("div",{children:[u.jsx("label",{htmlFor:"set-currency",className:"block text-xs font-semibold uppercase tracking-wider text-zinc-700",children:"Currency Symbol"}),u.jsxs("select",{id:"set-currency",value:r.currencySymbol,onChange:_=>o({...r,currencySymbol:_.target.value}),className:"mt-1.5 w-full rounded-xl border border-zinc-300 bg-white px-3.5 py-2.5 text-sm text-zinc-950 focus:border-zinc-900 focus:outline-none",children:[u.jsx("option",{value:"$",children:"$ (USD)"}),u.jsx("option",{value:"€",children:"€ (EUR)"}),u.jsx("option",{value:"£",children:"£ (GBP)"}),u.jsx("option",{value:"₹",children:"₹ (INR)"})]})]}),u.jsxs("div",{children:[u.jsx("label",{htmlFor:"set-expiring-days",className:"block text-xs font-semibold uppercase tracking-wider text-zinc-700",children:"Expiring Soon Window (Days)"}),u.jsx("input",{id:"set-expiring-days",type:"number",min:"1",max:"60",value:r.expiringSoonDays,onChange:_=>o({...r,expiringSoonDays:Number(_.target.value)||0}),className:"mt-1.5 w-full rounded-xl border border-zinc-300 bg-white px-3.5 py-2.5 text-sm tabular-nums text-zinc-950 focus:border-zinc-900 focus:outline-none"}),c.expiringSoonDays&&u.jsx("p",{className:"mt-1 text-xs font-medium text-zinc-900",children:c.expiringSoonDays})]}),u.jsxs("div",{className:"sm:col-span-2",children:[u.jsx("label",{htmlFor:"set-motion",className:"block text-xs font-semibold uppercase tracking-wider text-zinc-700",children:"3D Dashboard Visual Motion"}),u.jsxs("select",{id:"set-motion",value:r.reducedMotionOverride,onChange:_=>o({...r,reducedMotionOverride:_.target.value}),className:"mt-1.5 w-full rounded-xl border border-zinc-300 bg-white px-3.5 py-2.5 text-sm text-zinc-950 focus:border-zinc-900 focus:outline-none",children:[u.jsx("option",{value:"system",children:"Respect system reduced-motion setting (Recommended)"}),u.jsx("option",{value:"reduce",children:"Static 3D pose (Reduced motion)"}),u.jsx("option",{value:"animate",children:"Always animate smoothly"})]})]})]}),u.jsxs("div",{className:"mt-5 space-y-3 border-t border-zinc-100 pt-4",children:[u.jsxs("label",{className:"flex cursor-pointer items-center gap-3 text-sm text-zinc-800",children:[u.jsx("input",{type:"checkbox",checked:r.autoExtendOnPayment,onChange:_=>o({...r,autoExtendOnPayment:_.target.checked}),className:"h-4 w-4 rounded border-zinc-300 accent-zinc-900"}),u.jsx("span",{children:"Automatically update member expiry dates when recording a payment"})]}),u.jsxs("label",{className:"flex cursor-pointer items-center gap-3 text-sm text-zinc-800",children:[u.jsx("input",{type:"checkbox",checked:r.allowExpiredCheckInWarning,onChange:_=>o({...r,allowExpiredCheckInWarning:_.target.checked}),className:"h-4 w-4 rounded border-zinc-300 accent-zinc-900"}),u.jsx("span",{children:"Show front-desk renewal warning when checking in expired or paused members"})]})]})]}),u.jsxs("div",{className:"flex flex-col justify-between gap-4 rounded-2xl border border-zinc-200 bg-white p-5 sm:flex-row sm:items-center",children:[u.jsxs("button",{type:"button",onClick:n,className:"inline-flex items-center justify-center gap-2 rounded-xl border border-zinc-300 bg-white px-4 py-2 text-xs font-semibold text-zinc-700 hover:bg-zinc-50 hover:text-zinc-950",children:[u.jsx(eg,{className:"h-3.5 w-3.5"}),"Reset to Sample Data"]}),u.jsxs("div",{className:"flex items-center gap-3",children:[f&&u.jsxs("span",{role:"status",className:"inline-flex items-center gap-1.5 text-xs font-semibold text-zinc-800",children:[u.jsx(Zd,{className:"h-4 w-4"}),"Settings saved"]}),u.jsxs("button",{type:"submit",className:"inline-flex items-center justify-center gap-2 rounded-xl bg-zinc-900 px-5 py-2.5 text-sm font-semibold text-white shadow-xs transition-colors hover:bg-zinc-800",children:[u.jsx(H0,{className:"h-4 w-4"}),"Save Preferences"]})]})]})]})]})}function Bg(){const s=cn(),e={gymName:"IRON & FORM",tagline:"Strength & Conditioning Club",address:"418 Mercer Street, Suite 2B",phone:"(555) 284-9100",email:"desk@ironandform.club",currencySymbol:"$",expiringSoonDays:10,autoExtendOnPayment:!0,allowExpiredCheckInWarning:!0,staffName:"Alex Rivera",staffRole:"Club Manager",reducedMotionOverride:"system"},n=[{id:"plan-monthly",name:"Foundation Monthly",durationMonths:1,durationLabel:"1 Month",price:75,description:"Full access to free weights, turf zone, and locker rooms with monthly flexibility.",active:!0},{id:"plan-quarterly",name:"Performance Quarterly",durationMonths:3,durationLabel:"3 Months",price:195,description:"All-floor access plus 2 recovery lounge sessions and quarterly body composition check.",active:!0},{id:"plan-annual",name:"Atelier Annual",durationMonths:12,durationLabel:"12 Months",price:690,description:"Priority programming, unlimited conditioning classes, sauna access, and guest passes.",active:!0},{id:"plan-offpeak",name:"Daylight Off-Peak",durationMonths:1,durationLabel:"1 Month",price:55,description:"Weekday access between 9:00 AM and 4:00 PM plus full weekend floor privileges.",active:!0}],r=[{id:"mem-1",name:"Marcus Vance",phone:"(555) 310-4821",email:"marcus.vance@example.com",joinDate:ct(s,-14),planId:"plan-annual",startDate:ct(s,-4),endDate:ct(s,8),status:"Active",notes:"Morning barbell group regular."},{id:"mem-2",name:"Elena Rostova",phone:"(555) 492-1174",email:"elena.r@example.com",joinDate:ct(s,-5),planId:"plan-quarterly",startDate:vt(s,-86),endDate:vt(s,4),status:"Expiring Soon",notes:"Prefers quarterly renewal reminder via email."},{id:"mem-3",name:"Devon Brooks",phone:"(555) 608-7732",email:"devon.brooks@example.com",joinDate:ct(s,-7),planId:"plan-monthly",startDate:vt(s,-35),endDate:vt(s,-5),status:"Expired",notes:"Last visit 9 days ago; follow up for renewal."},{id:"mem-4",name:"Claire Lindqvist",phone:"(555) 721-9045",email:"claire.l@example.com",joinDate:ct(s,-10),planId:"plan-quarterly",startDate:ct(s,-1),endDate:ct(s,2),status:"Active"},{id:"mem-5",name:"Julian Mercer",phone:"(555) 839-2209",email:"j.mercer@example.com",joinDate:ct(s,-2),planId:"plan-monthly",startDate:vt(s,-28),endDate:vt(s,2),status:"Expiring Soon"},{id:"mem-6",name:"Nadia Patel",phone:"(555) 914-5630",email:"nadia.patel@example.com",joinDate:ct(s,-16),planId:"plan-annual",startDate:ct(s,-6),endDate:ct(s,6),status:"Active"},{id:"mem-7",name:"Tomasz Kowalski",phone:"(555) 247-8813",email:"tomasz.k@example.com",joinDate:ct(s,-9),planId:"plan-quarterly",startDate:ct(s,-2),endDate:vt(s,30),status:"Paused",notes:"Travel freeze requested for 3 weeks."},{id:"mem-8",name:"Hannah Chen",phone:"(555) 376-4418",email:"hannah.chen@example.com",joinDate:vt(s,-18),planId:"plan-monthly",startDate:vt(s,-18),endDate:vt(s,12),status:"Active"},{id:"mem-9",name:"Soren Halvorsen",phone:"(555) 552-1980",email:"soren.h@example.com",joinDate:ct(s,-4),planId:"plan-offpeak",startDate:vt(s,-42),endDate:vt(s,-12),status:"Expired",notes:"Overdue renewal — switched jobs, check evening upgrade."},{id:"mem-10",name:"Maya Lin",phone:"(555) 689-3304",email:"maya.lin@example.com",joinDate:vt(s,-8),planId:"plan-quarterly",startDate:vt(s,-8),endDate:vt(s,82),status:"Active"},{id:"mem-11",name:"Lucas Sterling",phone:"(555) 403-6721",email:"lucas.sterling@example.com",joinDate:ct(s,-3),planId:"plan-monthly",startDate:vt(s,-23),endDate:vt(s,7),status:"Expiring Soon"},{id:"mem-12",name:"Priya Nair",phone:"(555) 791-0542",email:"priya.nair@example.com",joinDate:ct(s,-11),planId:"plan-annual",startDate:ct(s,-2),endDate:ct(s,10),status:"Active"},{id:"mem-13",name:"Owen Gallagher",phone:"(555) 215-9967",email:"owen.g@example.com",joinDate:vt(s,-25),planId:"plan-offpeak",startDate:vt(s,-25),endDate:vt(s,5),status:"Expiring Soon"},{id:"mem-14",name:"Sofia Alvarez",phone:"(555) 864-3120",email:"sofia.alvarez@example.com",joinDate:vt(s,-3),planId:"plan-quarterly",startDate:vt(s,-3),endDate:vt(s,87),status:"Active"}],o=[{id:"pay-1",memberId:"mem-14",planId:"plan-quarterly",amount:195,date:vt(s,-3),method:"External Card Terminal",periodStart:vt(s,-3),periodEnd:vt(s,87),note:"Front desk terminal receipt #4082"},{id:"pay-2",memberId:"mem-10",planId:"plan-quarterly",amount:195,date:vt(s,-8),method:"Bank Transfer",periodStart:vt(s,-8),periodEnd:vt(s,82),note:"ACH verified"},{id:"pay-3",memberId:"mem-8",planId:"plan-monthly",amount:75,date:vt(s,-18),method:"Cash",periodStart:vt(s,-18),periodEnd:vt(s,12)},{id:"pay-4",memberId:"mem-11",planId:"plan-monthly",amount:75,date:vt(s,-23),method:"Mobile Transfer",periodStart:vt(s,-23),periodEnd:vt(s,7)},{id:"pay-5",memberId:"mem-4",planId:"plan-quarterly",amount:195,date:ct(s,-1),method:"External Card Terminal",periodStart:ct(s,-1),periodEnd:ct(s,2)},{id:"pay-6",memberId:"mem-12",planId:"plan-annual",amount:690,date:ct(s,-2),method:"Bank Transfer",periodStart:ct(s,-2),periodEnd:ct(s,10)},{id:"pay-7",memberId:"mem-1",planId:"plan-annual",amount:690,date:ct(s,-4),method:"External Card Terminal",periodStart:ct(s,-4),periodEnd:ct(s,8)},{id:"pay-8",memberId:"mem-6",planId:"plan-annual",amount:690,date:ct(s,-6),method:"Check",periodStart:ct(s,-6),periodEnd:ct(s,6)}],c=(f,p,x=0)=>{const _=new Date;return _.setDate(_.getDate()+x),_.setHours(f,p,0,0),_.toISOString()},d=[{id:"chk-1",memberId:"mem-1",timestamp:c(7,15,0),statusAtCheckIn:"Active"},{id:"chk-2",memberId:"mem-6",timestamp:c(8,40,0),statusAtCheckIn:"Active"},{id:"chk-3",memberId:"mem-10",timestamp:c(11,5,0),statusAtCheckIn:"Active"},{id:"chk-4",memberId:"mem-2",timestamp:c(17,22,0),statusAtCheckIn:"Expiring Soon",note:"Reminded at desk about renewal in 4 days."},{id:"chk-5",memberId:"mem-14",timestamp:c(18,10,0),statusAtCheckIn:"Active"},{id:"chk-6",memberId:"mem-4",timestamp:c(18,45,-1),statusAtCheckIn:"Active"},{id:"chk-7",memberId:"mem-12",timestamp:c(9,30,-1),statusAtCheckIn:"Active"}];return{members:r,plans:n,payments:o,checkIns:d,settings:e}}const jg="iron-form-gym-management-v1";function xE(){try{const s=localStorage.getItem(jg);if(s){const e=JSON.parse(s);if(e&&Array.isArray(e.members)&&Array.isArray(e.plans)&&Array.isArray(e.payments)&&Array.isArray(e.checkIns)&&e.settings)return e}}catch{}return Bg()}function Pl(s){return`${s}-${Date.now().toString(36)}-${Math.random().toString(36).slice(2,6)}`}function vE(){const[s,e]=xe.useState(()=>xE());xe.useEffect(()=>{try{localStorage.setItem(jg,JSON.stringify(s))}catch{}},[s]);const n=xe.useCallback((w,v)=>{const g=cn();return w.map(C=>({...C,status:js(C.endDate,C.status==="Paused",v,g)}))},[]),r=xe.useCallback(w=>{const v={...w,id:Pl("mem")};return e(g=>({...g,members:[v,...g.members]})),v},[]),o=xe.useCallback((w,v)=>{e(g=>({...g,members:g.members.map(C=>C.id===w?{...C,...v}:C)}))},[]),c=xe.useCallback(w=>{e(v=>({...v,members:v.members.filter(g=>g.id!==w),payments:v.payments.filter(g=>g.memberId!==w),checkIns:v.checkIns.filter(g=>g.memberId!==w)}))},[]),d=xe.useCallback(w=>{const v={...w,id:Pl("plan")};return e(g=>({...g,plans:[...g.plans,v]})),v},[]),f=xe.useCallback((w,v)=>{e(g=>({...g,plans:g.plans.map(C=>C.id===w?{...C,...v}:C)}))},[]),p=xe.useCallback(w=>{e(v=>({...v,plans:v.plans.filter(g=>g.id!==w)}))},[]),x=xe.useCallback((w,v)=>{const g={...w,id:Pl("pay")};return e(C=>{const N=(v==null?void 0:v.updateMemberDates)??C.settings.autoExtendOnPayment?C.members.map(V=>{if(V.id!==w.memberId)return V;const D=w.periodEnd||V.endDate,U=w.periodStart||V.startDate;return{...V,planId:w.planId||V.planId,startDate:U,endDate:D,status:js(D,!1,C.settings.expiringSoonDays)}}):C.members;return{...C,payments:[g,...C.payments],members:N}}),g},[]),_=xe.useCallback(w=>{e(v=>({...v,payments:v.payments.filter(g=>g.id!==w)}))},[]),S=xe.useCallback((w,v)=>{let g=null;return e(C=>{const L=C.members.find(N=>N.id===w);return L?(g={id:Pl("chk"),memberId:w,timestamp:new Date().toISOString(),statusAtCheckIn:L.status,note:(v==null?void 0:v.trim())||void 0},{...C,checkIns:[g,...C.checkIns]}):C}),g},[]),y=xe.useCallback(w=>{e(v=>({...v,checkIns:v.checkIns.filter(g=>g.id!==w)}))},[]),M=xe.useCallback(w=>{e(v=>{const g={...v.settings,...w},C=w.expiringSoonDays!==void 0?n(v.members,w.expiringSoonDays):v.members;return{...v,settings:g,members:C}})},[n]),E=xe.useCallback(()=>{const w=Bg();e(w)},[]);return{state:s,addMember:r,updateMember:o,deleteMember:c,addPlan:d,updatePlan:f,deletePlan:p,recordPayment:x,deletePayment:_,recordCheckIn:S,deleteCheckIn:y,updateSettings:M,resetToSampleData:E}}function qm(s,e,n=6){const r=cn(),o=[],c=[8,11,9,13,12,10,14,15,11,16,14,12],d=[14,16,18,17,21,19,22,24,20,23,25,22];for(let f=n-1;f>=0;f--){const p=Xs(ct(r,-f)),x=p.getFullYear(),_=p.getMonth(),S=`${x}-${String(_+1).padStart(2,"0")}`,y=p.toLocaleDateString("en-US",{month:"short"}),M=s.filter(v=>v.joinDate.startsWith(S)).length,E=e.filter(v=>{if(!v.date.startsWith(S))return!1;const g=s.find(C=>C.id===v.memberId);return g?!g.joinDate.startsWith(S):!0}).length,w=_%12;o.push({monthKey:S,label:y,signups:c[w]+M,renewals:d[w]+E})}return o}const _E={dashboard:"Dashboard",members:"Members",plans:"Membership Plans",payments:"Payments","check-ins":"Check-ins",settings:"Settings"};function yE(){const{state:s,addMember:e,updateMember:n,deleteMember:r,addPlan:o,updatePlan:c,deletePlan:d,recordPayment:f,deletePayment:p,recordCheckIn:x,deleteCheckIn:_,updateSettings:S,resetToSampleData:y}=vE(),[M,E]=xe.useState("dashboard"),[w,v]=xe.useState(!1),[g,C]=xe.useState("All"),[L,N]=xe.useState(!1),[V,D]=xe.useState(null),[U,B]=xe.useState(null),[P,T]=xe.useState(!1),[j,re]=xe.useState(null),[Q,ce]=xe.useState(!1),[Y,K]=xe.useState(void 0),[G,F]=xe.useState(!1),[ee,ne]=xe.useState(null),[O,ae]=xe.useState(null),Ae=z=>{ae(z),window.setTimeout(()=>{ae(ft=>ft===z?null:ft)},3200)},se=xe.useMemo(()=>s.members.find(z=>z.id===U)||null,[s.members,U]),fe=xe.useMemo(()=>qm(s.members,s.payments,6),[s.members,s.payments]),Me=xe.useMemo(()=>qm(s.members,s.payments,12),[s.members,s.payments]),ye=xe.useMemo(()=>s.members.filter(z=>z.status==="Expired"||z.status==="Expiring Soon").length,[s.members]),Ce=(z,ft)=>{E(z),ft!==void 0&&C(ft)},Ie=()=>{D(null),N(!0)},Ye=z=>{D(z),N(!0)},Et=z=>{K(z),ce(!0)},pt=z=>{const ft=z.status==="Paused",tt=ft?js(z.endDate,!1,s.settings.expiringSoonDays):"Paused";n(z.id,{status:tt}),Ae(ft?`Resumed membership for ${z.name}.`:`Paused membership for ${z.name}.`)},Lt=()=>{if(!ee)return null;if(ee.kind==="member")return u.jsx(Ua,{open:!0,onClose:()=>ne(null),title:"Delete Member",description:`Are you sure you want to remove ${ee.item.name}? This will also delete their recorded payments and check-in history.`,confirmLabel:"Delete Member",onConfirm:()=>{U===ee.item.id&&B(null),r(ee.item.id),Ae(`Removed ${ee.item.name}.`)}});if(ee.kind==="plan"){const z=s.members.filter(ft=>ft.planId===ee.item.id).length;return u.jsx(Ua,{open:!0,onClose:()=>ne(null),title:"Delete Plan",description:z>0?`"${ee.item.name}" is currently assigned to ${z} member${z===1?"":"s"}. Deleting it will leave those members unassigned until edited.`:`Delete membership plan "${ee.item.name}"? This action cannot be undone.`,confirmLabel:"Delete Plan",onConfirm:()=>{d(ee.item.id),Ae(`Deleted plan "${ee.item.name}".`)}})}return ee.kind==="payment"?u.jsx(Ua,{open:!0,onClose:()=>ne(null),title:"Delete Payment Record",description:"Remove this payment entry from the ledger? Member expiry dates will not be automatically reverted.",confirmLabel:"Delete Payment",onConfirm:()=>{p(ee.item.id),Ae("Payment record removed.")}}):ee.kind==="check-in"?u.jsx(Ua,{open:!0,onClose:()=>ne(null),title:"Remove Check-In",description:"Remove this check-in entry from the front-desk visit log?",confirmLabel:"Remove Check-In",onConfirm:()=>{_(ee.item.id),Ae("Check-in entry removed.")}}):u.jsx(Ua,{open:!0,onClose:()=>ne(null),title:"Reset Sample Data",description:"Restore all members, plans, payments, check-ins, and settings to the default demo dataset? Any local changes will be replaced.",confirmLabel:"Reset Data",onConfirm:()=>{y(),B(null),Ae("Sample data restored.")}})};return u.jsxs("div",{className:"min-h-screen bg-[#E5E7EB] text-zinc-950",children:[u.jsx(W0,{activeSection:M,onNavigate:z=>Ce(z),gymName:s.settings.gymName,tagline:s.settings.tagline,mobileOpen:w,onCloseMobile:()=>v(!1),attentionCount:ye}),u.jsxs("div",{className:"flex min-h-screen flex-col lg:pl-64",children:[u.jsx($0,{title:_E[M]||"Club Management",members:s.members,settings:s.settings,onOpenMobileMenu:()=>v(!0),onSelectMember:z=>B(z.id),onNavigate:z=>Ce(z),onRequestResetData:()=>ne({kind:"reset"})}),u.jsxs("main",{className:"mx-auto w-full max-w-7xl flex-1 px-4 py-6 sm:px-6 lg:px-8 lg:py-8",children:[M==="dashboard"&&u.jsx(uE,{members:s.members,plans:s.plans,payments:s.payments,checkIns:s.checkIns,settings:s.settings,activity6M:fe,activity12M:Me,onAddMember:Ie,onRecordPayment:Et,onOpenCheckIn:()=>F(!0),onViewMember:z=>B(z.id),onNavigate:Ce}),M==="members"&&u.jsx(fE,{members:s.members,plans:s.plans,statusFilter:g,onStatusFilterChange:C,onAddMember:Ie,onEditMember:Ye,onViewMember:z=>B(z.id),onDeleteMember:z=>ne({kind:"member",item:z})}),M==="plans"&&u.jsx(mE,{plans:s.plans,members:s.members,currencySymbol:s.settings.currencySymbol,onAddPlan:()=>{re(null),T(!0)},onEditPlan:z=>{re(z),T(!0)},onDeletePlan:z=>ne({kind:"plan",item:z})}),M==="payments"&&u.jsx(pE,{payments:s.payments,members:s.members,plans:s.plans,currencySymbol:s.settings.currencySymbol,onRecordPayment:()=>Et(),onViewMember:z=>B(z.id),onDeletePayment:z=>ne({kind:"payment",item:z})}),M==="check-ins"&&u.jsx(tv,{members:s.members,plans:s.plans,checkIns:s.checkIns,settings:s.settings,onRecordCheckIn:(z,ft)=>{const tt=s.members.find(ot=>ot.id===z);x(z,ft),tt&&Ae(`Checked in ${tt.name}.`)},onDeleteCheckIn:z=>ne({kind:"check-in",item:z}),onViewMember:z=>B(z.id)}),M==="settings"&&u.jsx(gE,{settings:s.settings,onSaveSettings:z=>{S(z),Ae("Club preferences updated.")},onRequestResetData:()=>ne({kind:"reset"})})]})]}),u.jsx(K0,{open:L,onClose:()=>N(!1),plans:s.plans,expiringSoonDays:s.settings.expiringSoonDays,initialMember:V,onSave:(z,ft)=>{ft?(n(ft,z),Ae(`Updated ${z.name}.`)):(e(z),Ae(`Added ${z.name} to members.`))}}),u.jsx(Y0,{member:se,onClose:()=>B(null),plans:s.plans,payments:s.payments,checkIns:s.checkIns,currencySymbol:s.settings.currencySymbol,onEdit:z=>Ye(z),onDelete:z=>ne({kind:"member",item:z}),onRecordPayment:z=>Et(z.id),onCheckIn:z=>{x(z.id),Ae(`Checked in ${z.name}.`)},onTogglePause:pt}),u.jsx(J0,{open:P,onClose:()=>T(!1),currencySymbol:s.settings.currencySymbol,initialPlan:j,onSave:(z,ft)=>{ft?(c(ft,z),Ae(`Updated plan "${z.name}".`)):(o(z),Ae(`Created plan "${z.name}".`))}}),u.jsx(Q0,{open:Q,onClose:()=>ce(!1),members:s.members,plans:s.plans,currencySymbol:s.settings.currencySymbol,defaultAutoExtend:s.settings.autoExtendOnPayment,initialMemberId:Y,onRecord:(z,ft)=>{const tt=s.members.find(ot=>ot.id===z.memberId);f(z,ft),Ae(tt?`Recorded payment for ${tt.name}.`:"Payment recorded.")}}),u.jsx(ev,{open:G,onClose:()=>F(!1),members:s.members,onCheckIn:z=>{const ft=s.members.find(tt=>tt.id===z);x(z),ft&&Ae(`Checked in ${ft.name}.`)}}),Lt(),O&&u.jsxs("div",{role:"status","aria-live":"polite",className:"fixed right-5 bottom-5 z-50 flex items-center gap-2.5 rounded-xl border border-zinc-800 bg-zinc-950 px-4 py-3 text-sm font-medium text-white shadow-xl",children:[u.jsx(Fl,{className:"h-4 w-4 shrink-0 text-zinc-300","aria-hidden":"true"}),u.jsx("span",{children:O})]})]})}C0.createRoot(document.getElementById("root")).render(u.jsx(xe.StrictMode,{children:u.jsx(yE,{})}));
