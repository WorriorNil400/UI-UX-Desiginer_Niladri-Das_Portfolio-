(function(){const n=document.createElement("link").relList;if(n&&n.supports&&n.supports("modulepreload"))return;for(const c of document.querySelectorAll('link[rel="modulepreload"]'))s(c);new MutationObserver(c=>{for(const f of c)if(f.type==="childList")for(const h of f.addedNodes)h.tagName==="LINK"&&h.rel==="modulepreload"&&s(h)}).observe(document,{childList:!0,subtree:!0});function a(c){const f={};return c.integrity&&(f.integrity=c.integrity),c.referrerPolicy&&(f.referrerPolicy=c.referrerPolicy),c.crossOrigin==="use-credentials"?f.credentials="include":c.crossOrigin==="anonymous"?f.credentials="omit":f.credentials="same-origin",f}function s(c){if(c.ep)return;c.ep=!0;const f=a(c);fetch(c.href,f)}})();var ah={exports:{}},el={};/**
 * @license React
 * react-jsx-runtime.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var Kv;function HS(){if(Kv)return el;Kv=1;var o=Symbol.for("react.transitional.element"),n=Symbol.for("react.fragment");function a(s,c,f){var h=null;if(f!==void 0&&(h=""+f),c.key!==void 0&&(h=""+c.key),"key"in c){f={};for(var d in c)d!=="key"&&(f[d]=c[d])}else f=c;return c=f.ref,{$$typeof:o,type:s,key:h,ref:c!==void 0?c:null,props:f}}return el.Fragment=n,el.jsx=a,el.jsxs=a,el}var Qv;function GS(){return Qv||(Qv=1,ah.exports=HS()),ah.exports}var g=GS(),rh={exports:{}},lt={};/**
 * @license React
 * react.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var Jv;function VS(){if(Jv)return lt;Jv=1;var o=Symbol.for("react.transitional.element"),n=Symbol.for("react.portal"),a=Symbol.for("react.fragment"),s=Symbol.for("react.strict_mode"),c=Symbol.for("react.profiler"),f=Symbol.for("react.consumer"),h=Symbol.for("react.context"),d=Symbol.for("react.forward_ref"),p=Symbol.for("react.suspense"),v=Symbol.for("react.memo"),S=Symbol.for("react.lazy"),m=Symbol.for("react.activity"),M=Symbol.for("react.view_transition"),b=Symbol.iterator;function T(D){return D===null||typeof D!="object"?null:(D=b&&D[b]||D["@@iterator"],typeof D=="function"?D:null)}var w={isMounted:function(){return!1},enqueueForceUpdate:function(){},enqueueReplaceState:function(){},enqueueSetState:function(){}},x=Object.assign,y={};function C(D,Z,ve){this.props=D,this.context=Z,this.refs=y,this.updater=ve||w}C.prototype.isReactComponent={},C.prototype.setState=function(D,Z){if(typeof D!="object"&&typeof D!="function"&&D!=null)throw Error("takes an object of state variables to update or a function which returns an object of state variables.");this.updater.enqueueSetState(this,D,Z,"setState")},C.prototype.forceUpdate=function(D){this.updater.enqueueForceUpdate(this,D,"forceUpdate")};function O(){}O.prototype=C.prototype;function N(D,Z,ve){this.props=D,this.context=Z,this.refs=y,this.updater=ve||w}var j=N.prototype=new O;j.constructor=N,x(j,C.prototype),j.isPureReactComponent=!0;var H=Array.isArray;function B(){}var X={H:null,A:null,T:null,S:null},z=Object.prototype.hasOwnProperty;function U(D,Z,ve){var ue=ve.ref;return{$$typeof:o,type:D,key:Z,ref:ue!==void 0?ue:null,props:ve}}function V(D,Z){return U(D.type,Z,D.props)}function fe(D){return typeof D=="object"&&D!==null&&D.$$typeof===o}function oe(D){var Z={"=":"=0",":":"=2"};return"$"+D.replace(/[=:]/g,function(ve){return Z[ve]})}var ye=/\/+/g;function pe(D,Z){return typeof D=="object"&&D!==null&&D.key!=null?oe(""+D.key):Z.toString(36)}function W(D){switch(D.status){case"fulfilled":return D.value;case"rejected":throw D.reason;default:switch(typeof D.status=="string"?D.then(B,B):(D.status="pending",D.then(function(Z){D.status==="pending"&&(D.status="fulfilled",D.value=Z)},function(Z){D.status==="pending"&&(D.status="rejected",D.reason=Z)})),D.status){case"fulfilled":return D.value;case"rejected":throw D.reason}}throw D}function re(D,Z,ve,ue,Ce){var be=typeof D;(be==="undefined"||be==="boolean")&&(D=null);var Ae=!1;if(D===null)Ae=!0;else switch(be){case"bigint":case"string":case"number":Ae=!0;break;case"object":switch(D.$$typeof){case o:case n:Ae=!0;break;case S:return Ae=D._init,re(Ae(D._payload),Z,ve,ue,Ce)}}if(Ae)return Ce=Ce(D),Ae=ue===""?"."+pe(D,0):ue,H(Ce)?(ve="",Ae!=null&&(ve=Ae.replace(ye,"$&/")+"/"),re(Ce,Z,ve,"",function(te){return te})):Ce!=null&&(fe(Ce)&&(Ce=V(Ce,ve+(Ce.key==null||D&&D.key===Ce.key?"":(""+Ce.key).replace(ye,"$&/")+"/")+Ae)),Z.push(Ce)),1;Ae=0;var Ee=ue===""?".":ue+":";if(H(D))for(var F=0;F<D.length;F++)ue=D[F],be=Ee+pe(ue,F),Ae+=re(ue,Z,ve,be,Ce);else if(F=T(D),typeof F=="function")for(D=F.call(D),F=0;!(ue=D.next()).done;)ue=ue.value,be=Ee+pe(ue,F++),Ae+=re(ue,Z,ve,be,Ce);else if(be==="object"){if(typeof D.then=="function")return re(W(D),Z,ve,ue,Ce);throw Z=String(D),Error("Objects are not valid as a React child (found: "+(Z==="[object Object]"?"object with keys {"+Object.keys(D).join(", ")+"}":Z)+"). If you meant to render a collection of children, use an array instead.")}return Ae}function Q(D,Z,ve){if(D==null)return D;var ue=[],Ce=0;return re(D,ue,"","",function(be){return Z.call(ve,be,Ce++)}),ue}function de(D){if(D._status===-1){var Z=D._result,ve=Z();ve.then(function(ue){(D._status===0||D._status===-1)&&(D._status=1,D._result=ue,ve.status===void 0&&(ve.status="fulfilled",ve.value=ue))},function(ue){(D._status===0||D._status===-1)&&(D._status=2,D._result=ue,ve.status===void 0&&(ve.status="rejected",ve.reason=ue))}),D._status===-1&&(D._status=0,D._result=ve)}if(D._status===1)return D._result.default;throw D._result}var Se=typeof reportError=="function"?reportError:function(D){if(typeof window=="object"&&typeof window.ErrorEvent=="function"){var Z=new window.ErrorEvent("error",{bubbles:!0,cancelable:!0,message:typeof D=="object"&&D!==null&&typeof D.message=="string"?String(D.message):String(D),error:D});if(!window.dispatchEvent(Z))return}else if(typeof process=="object"&&typeof process.emit=="function"){process.emit("uncaughtException",D);return}console.error(D)};function Pe(D){var Z=X.T,ve={};ve.types=Z!==null?Z.types:null,X.T=ve;try{var ue=D(),Ce=X.S;Ce!==null&&Ce(ve,ue),typeof ue=="object"&&ue!==null&&typeof ue.then=="function"&&ue.then(B,Se)}catch(be){Se(be)}finally{Z!==null&&ve.types!==null&&(Z.types=ve.types),X.T=Z}}function tt(D){var Z=X.T;if(Z!==null){var ve=Z.types;ve===null?Z.types=[D]:ve.indexOf(D)===-1&&ve.push(D)}else Pe(tt.bind(null,D))}var ft={map:Q,forEach:function(D,Z,ve){Q(D,function(){Z.apply(this,arguments)},ve)},count:function(D){var Z=0;return Q(D,function(){Z++}),Z},toArray:function(D){return Q(D,function(Z){return Z})||[]},only:function(D){if(!fe(D))throw Error("React.Children.only expected to receive a single React element child.");return D}};return lt.Activity=m,lt.Children=ft,lt.Component=C,lt.Fragment=a,lt.Profiler=c,lt.PureComponent=N,lt.StrictMode=s,lt.Suspense=p,lt.ViewTransition=M,lt.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=X,lt.__COMPILER_RUNTIME={__proto__:null,c:function(D){return X.H.useMemoCache(D)}},lt.addTransitionType=tt,lt.cache=function(D){return function(){return D.apply(null,arguments)}},lt.cacheSignal=function(){return null},lt.cloneElement=function(D,Z,ve){if(D==null)throw Error("The argument must be a React element, but you passed "+D+".");var ue=x({},D.props),Ce=D.key;if(Z!=null)for(be in Z.key!==void 0&&(Ce=""+Z.key),Z)!z.call(Z,be)||be==="key"||be==="__self"||be==="__source"||be==="ref"&&Z.ref===void 0||(ue[be]=Z[be]);var be=arguments.length-2;if(be===1)ue.children=ve;else if(1<be){for(var Ae=Array(be),Ee=0;Ee<be;Ee++)Ae[Ee]=arguments[Ee+2];ue.children=Ae}return U(D.type,Ce,ue)},lt.createContext=function(D){return D={$$typeof:h,_currentValue:D,_currentValue2:D,_threadCount:0,Provider:null,Consumer:null},D.Provider=D,D.Consumer={$$typeof:f,_context:D},D},lt.createElement=function(D,Z,ve){var ue,Ce={},be=null;if(Z!=null)for(ue in Z.key!==void 0&&(be=""+Z.key),Z)z.call(Z,ue)&&ue!=="key"&&ue!=="__self"&&ue!=="__source"&&(Ce[ue]=Z[ue]);var Ae=arguments.length-2;if(Ae===1)Ce.children=ve;else if(1<Ae){for(var Ee=Array(Ae),F=0;F<Ae;F++)Ee[F]=arguments[F+2];Ce.children=Ee}if(D&&D.defaultProps)for(ue in Ae=D.defaultProps,Ae)Ce[ue]===void 0&&(Ce[ue]=Ae[ue]);return U(D,be,Ce)},lt.createRef=function(){return{current:null}},lt.forwardRef=function(D){return{$$typeof:d,render:D}},lt.isValidElement=fe,lt.lazy=function(D){return{$$typeof:S,_payload:{_status:-1,_result:D},_init:de}},lt.memo=function(D,Z){return{$$typeof:v,type:D,compare:Z===void 0?null:Z}},lt.startTransition=Pe,lt.unstable_useCacheRefresh=function(){return X.H.useCacheRefresh()},lt.use=function(D){return X.H.use(D)},lt.useActionState=function(D,Z,ve){return X.H.useActionState(D,Z,ve)},lt.useCallback=function(D,Z){return X.H.useCallback(D,Z)},lt.useContext=function(D){return X.H.useContext(D)},lt.useDebugValue=function(){},lt.useDeferredValue=function(D,Z){return X.H.useDeferredValue(D,Z)},lt.useEffect=function(D,Z){return X.H.useEffect(D,Z)},lt.useEffectEvent=function(D){return X.H.useEffectEvent(D)},lt.useId=function(){return X.H.useId()},lt.useImperativeHandle=function(D,Z,ve){return X.H.useImperativeHandle(D,Z,ve)},lt.useInsertionEffect=function(D,Z){return X.H.useInsertionEffect(D,Z)},lt.useLayoutEffect=function(D,Z){return X.H.useLayoutEffect(D,Z)},lt.useMemo=function(D,Z){return X.H.useMemo(D,Z)},lt.useOptimistic=function(D,Z){return X.H.useOptimistic(D,Z)},lt.useReducer=function(D,Z,ve){return X.H.useReducer(D,Z,ve)},lt.useRef=function(D){return X.H.useRef(D)},lt.useState=function(D){return X.H.useState(D)},lt.useSyncExternalStore=function(D,Z,ve){return X.H.useSyncExternalStore(D,Z,ve)},lt.useTransition=function(){return X.H.useTransition()},lt.version="19.3.1",lt}var $v;function Np(){return $v||($v=1,rh.exports=VS()),rh.exports}var Qe=Np(),sh={exports:{}},tl={},oh={exports:{}},lh={};/**
 * @license React
 * scheduler.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var e_;function jS(){return e_||(e_=1,(function(o){function n(W,re){var Q=W.length;W.push(re);e:for(;0<Q;){var de=Q-1>>>1,Se=W[de];if(0<c(Se,re))W[de]=re,W[Q]=Se,Q=de;else break e}}function a(W){return W.length===0?null:W[0]}function s(W){if(W.length===0)return null;var re=W[0],Q=W.pop();if(Q!==re){W[0]=Q;e:for(var de=0,Se=W.length,Pe=Se>>>1;de<Pe;){var tt=2*(de+1)-1,ft=W[tt],D=tt+1,Z=W[D];if(0>c(ft,Q))D<Se&&0>c(Z,ft)?(W[de]=Z,W[D]=Q,de=D):(W[de]=ft,W[tt]=Q,de=tt);else if(D<Se&&0>c(Z,Q))W[de]=Z,W[D]=Q,de=D;else break e}}return re}function c(W,re){var Q=W.sortIndex-re.sortIndex;return Q!==0?Q:W.id-re.id}if(o.unstable_now=void 0,typeof performance=="object"&&typeof performance.now=="function"){var f=performance;o.unstable_now=function(){return f.now()}}else{var h=Date,d=h.now();o.unstable_now=function(){return h.now()-d}}var p=[],v=[],S=1,m=null,M=3,b=!1,T=!1,w=!1,x=!1,y=typeof setTimeout=="function"?setTimeout:null,C=typeof clearTimeout=="function"?clearTimeout:null,O=typeof setImmediate<"u"?setImmediate:null;function N(W){for(var re=a(v);re!==null;){if(re.callback===null)s(v);else if(re.startTime<=W)s(v),re.sortIndex=re.expirationTime,n(p,re);else break;re=a(v)}}function j(W){if(w=!1,N(W),!T)if(a(p)!==null)T=!0,H||(H=!0,fe());else{var re=a(v);re!==null&&pe(j,re.startTime-W)}}var H=!1,B=-1,X=5,z=-1;function U(){return x?!0:!(o.unstable_now()-z<X)}function V(){if(x=!1,H){var W=o.unstable_now();z=W;var re=!0;try{e:{T=!1,w&&(w=!1,C(B),B=-1),b=!0;var Q=M;try{t:{for(N(W),m=a(p);m!==null&&!(m.expirationTime>W&&U());){var de=m.callback;if(typeof de=="function"){m.callback=null,M=m.priorityLevel;var Se=de(m.expirationTime<=W);if(W=o.unstable_now(),typeof Se=="function"){m.callback=Se,N(W),re=!0;break t}m===a(p)&&s(p),N(W)}else s(p);m=a(p)}if(m!==null)re=!0;else{var Pe=a(v);Pe!==null&&pe(j,Pe.startTime-W),re=!1}}break e}finally{m=null,M=Q,b=!1}re=void 0}}finally{re?fe():H=!1}}}var fe;if(typeof O=="function")fe=function(){O(V)};else if(typeof MessageChannel<"u"){var oe=new MessageChannel,ye=oe.port2;oe.port1.onmessage=V,fe=function(){ye.postMessage(null)}}else fe=function(){y(V,0)};function pe(W,re){B=y(function(){W(o.unstable_now())},re)}o.unstable_IdlePriority=5,o.unstable_ImmediatePriority=1,o.unstable_LowPriority=4,o.unstable_NormalPriority=3,o.unstable_Profiling=null,o.unstable_UserBlockingPriority=2,o.unstable_cancelCallback=function(W){W.callback=null},o.unstable_forceFrameRate=function(W){0>W||125<W?console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"):X=0<W?Math.floor(1e3/W):5},o.unstable_getCurrentPriorityLevel=function(){return M},o.unstable_next=function(W){switch(M){case 1:case 2:case 3:var re=3;break;default:re=M}var Q=M;M=re;try{return W()}finally{M=Q}},o.unstable_requestPaint=function(){x=!0},o.unstable_runWithPriority=function(W,re){switch(W){case 1:case 2:case 3:case 4:case 5:break;default:W=3}var Q=M;M=W;try{return re()}finally{M=Q}},o.unstable_scheduleCallback=function(W,re,Q){var de=o.unstable_now();switch(typeof Q=="object"&&Q!==null?(Q=Q.delay,Q=typeof Q=="number"&&0<Q?de+Q:de):Q=de,W){case 1:var Se=-1;break;case 2:Se=250;break;case 5:Se=1073741823;break;case 4:Se=1e4;break;default:Se=5e3}return Se=Q+Se,W={id:S++,callback:re,priorityLevel:W,startTime:Q,expirationTime:Se,sortIndex:-1},Q>de?(W.sortIndex=Q,n(v,W),a(p)===null&&W===a(v)&&(w?(C(B),B=-1):w=!0,pe(j,Q-de))):(W.sortIndex=Se,n(p,W),T||b||(T=!0,H||(H=!0,fe()))),W},o.unstable_shouldYield=U,o.unstable_wrapCallback=function(W){var re=M;return function(){var Q=M;M=re;try{return W.apply(this,arguments)}finally{M=Q}}}})(lh)),lh}var t_;function kS(){return t_||(t_=1,oh.exports=jS()),oh.exports}var ch={exports:{}},Ln={};/**
 * @license React
 * react-dom.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var n_;function XS(){if(n_)return Ln;n_=1;var o=Np();function n(S){var m="https://react.dev/errors/"+S;if(1<arguments.length){m+="?args[]="+encodeURIComponent(arguments[1]);for(var M=2;M<arguments.length;M++)m+="&args[]="+encodeURIComponent(arguments[M])}return"Minified React error #"+S+"; visit "+m+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}function a(){}var s={d:{f:a,r:function(){throw Error(n(522))},D:a,C:a,L:a,m:a,X:a,S:a,M:a},p:0,findDOMNode:null},c=Symbol.for("react.portal"),f=Symbol.for("react.recoverable"),h=Symbol.for("react.optimistic_key");function d(S,m,M){var b=3<arguments.length&&arguments[3]!==void 0?arguments[3]:null;return{$$typeof:c,key:b==null?null:b===h?h:""+b,children:S,containerInfo:m,implementation:M}}var p=o.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE;function v(S,m){if(S==="font")return"";if(typeof m=="string")return m==="use-credentials"?m:""}return Ln.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=s,Ln.browser=function(S){return{$$typeof:f,_reason:S}},Ln.createPortal=function(S,m){var M=2<arguments.length&&arguments[2]!==void 0?arguments[2]:null;if(!m||m.nodeType!==1&&m.nodeType!==9&&m.nodeType!==11)throw Error(n(299));return d(S,m,null,M)},Ln.flushSync=function(S){var m=p.T,M=s.p;try{if(p.T=null,s.p=2,S)return S()}finally{p.T=m,s.p=M,s.d.f()}},Ln.preconnect=function(S,m){typeof S=="string"&&(m?(m=m.crossOrigin,m=typeof m=="string"?m==="use-credentials"?m:"":void 0):m=null,s.d.C(S,m))},Ln.prefetchDNS=function(S){typeof S=="string"&&s.d.D(S)},Ln.preinit=function(S,m){if(typeof S=="string"&&m&&typeof m.as=="string"){var M=m.as,b=v(M,m.crossOrigin),T=typeof m.integrity=="string"?m.integrity:void 0,w=typeof m.fetchPriority=="string"?m.fetchPriority:void 0;M==="style"?s.d.S(S,typeof m.precedence=="string"?m.precedence:void 0,{crossOrigin:b,integrity:T,fetchPriority:w}):M==="script"&&s.d.X(S,{crossOrigin:b,integrity:T,fetchPriority:w,nonce:typeof m.nonce=="string"?m.nonce:void 0})}},Ln.preinitModule=function(S,m){if(typeof S=="string")if(typeof m=="object"&&m!==null){if(m.as==null||m.as==="script"){var M=v(m.as,m.crossOrigin);s.d.M(S,{crossOrigin:M,integrity:typeof m.integrity=="string"?m.integrity:void 0,nonce:typeof m.nonce=="string"?m.nonce:void 0,fetchPriority:typeof m.fetchPriority=="string"?m.fetchPriority:void 0})}}else m==null&&s.d.M(S)},Ln.preload=function(S,m){if(typeof S=="string"&&typeof m=="object"&&m!==null&&typeof m.as=="string"){var M=m.as,b=v(M,m.crossOrigin);s.d.L(S,M,{crossOrigin:b,integrity:typeof m.integrity=="string"?m.integrity:void 0,nonce:typeof m.nonce=="string"?m.nonce:void 0,type:typeof m.type=="string"?m.type:void 0,fetchPriority:typeof m.fetchPriority=="string"?m.fetchPriority:void 0,referrerPolicy:typeof m.referrerPolicy=="string"?m.referrerPolicy:void 0,imageSrcSet:typeof m.imageSrcSet=="string"?m.imageSrcSet:void 0,imageSizes:typeof m.imageSizes=="string"?m.imageSizes:void 0,media:typeof m.media=="string"?m.media:void 0})}},Ln.preloadModule=function(S,m){if(typeof S=="string")if(m){var M=v(m.as,m.crossOrigin);s.d.m(S,{as:typeof m.as=="string"&&m.as!=="script"?m.as:void 0,crossOrigin:M,integrity:typeof m.integrity=="string"?m.integrity:void 0,nonce:typeof m.nonce=="string"?m.nonce:void 0,fetchPriority:typeof m.fetchPriority=="string"?m.fetchPriority:void 0})}else s.d.m(S)},Ln.requestFormReset=function(S){s.d.r(S)},Ln.unstable_batchedUpdates=function(S,m){return S(m)},Ln.useFormState=function(S,m,M){return p.H.useFormState(S,m,M)},Ln.useFormStatus=function(){return p.H.useHostTransitionStatus()},Ln.version="19.3.1",Ln}var i_;function WS(){if(i_)return ch.exports;i_=1;function o(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(o)}catch(n){console.error(n)}}return o(),ch.exports=XS(),ch.exports}/**
 * @license React
 * react-dom-client.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var a_;function qS(){if(a_)return tl;a_=1;var o=kS(),n=Np(),a=WS();function s(e){var t="https://react.dev/errors/"+e;if(1<arguments.length){t+="?args[]="+encodeURIComponent(arguments[1]);for(var i=2;i<arguments.length;i++)t+="&args[]="+encodeURIComponent(arguments[i])}return"Minified React error #"+e+"; visit "+t+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}function c(e){return!(!e||e.nodeType!==1&&e.nodeType!==9&&e.nodeType!==11)}function f(e){for(var t=e,i=t;i&&!i.alternate;)t=i,(t.flags&4098)!==0&&(e=t.return),i=t.return;for(;t.return;)t=t.return;return t.tag===3?e:null}function h(e){if(e.tag===13){var t=e.memoizedState;if(t===null&&(e=e.alternate,e!==null&&(t=e.memoizedState)),t!==null)return t.dehydrated}return null}function d(e){if(e.tag===31){var t=e.memoizedState;if(t===null&&(e=e.alternate,e!==null&&(t=e.memoizedState)),t!==null)return t.dehydrated}return null}function p(e){if(f(e)!==e)throw Error(s(188))}function v(e){var t=e.alternate;if(!t){if(t=f(e),t===null)throw Error(s(188));return t!==e?null:e}for(var i=e,r=t;;){var l=i.return;if(l===null)break;var u=l.alternate;if(u===null){if(r=l.return,r!==null){i=r;continue}break}if(l.child===u.child){for(u=l.child;u;){if(u===i)return p(l),e;if(u===r)return p(l),t;u=u.sibling}throw Error(s(188))}if(i.return!==r.return)i=l,r=u;else{for(var _=!1,E=l.child;E;){if(E===i){_=!0,i=l,r=u;break}if(E===r){_=!0,r=l,i=u;break}E=E.sibling}if(!_){for(E=u.child;E;){if(E===i){_=!0,i=u,r=l;break}if(E===r){_=!0,r=u,i=l;break}E=E.sibling}if(!_)throw Error(s(189))}}if(i.alternate!==r)throw Error(s(190))}if(i.tag!==3)throw Error(s(188));return i.stateNode.current===i?e:t}function S(e){var t=e.tag;if(t===5||t===26||t===27||t===6)return e;for(e=e.child;e!==null;){if(t=S(e),t!==null)return t;e=e.sibling}return null}function m(e,t,i,r,l,u){for(;e!==null;){if((e.tag===5||e.tag===27||e.tag===6)&&i(e,r,l,u)||(e.tag!==22||e.memoizedState===null)&&(t||e.tag!==5&&e.tag!==27)&&m(e.child,t,i,r,l,u))return!0;e=e.sibling}return!1}function M(e){for(e=e.return;e!==null;){if(e.tag===3||e.tag===5||e.tag===27)return e;e=e.return}return null}function b(e){var t=!1;for(e=e.return;e!==null&&(e.tag===4&&(t=!0),!(e.tag===3||e.tag===5||e.tag===27));)e=e.return;return t}function T(e){var t=[null,null],i=M(e);return i===null||w(t,e,i.child,{foundSelf:!1}),t}function w(e,t,i,r){for(;i!==null;){if(i===t)r.foundSelf=!0;else if(i.tag===5||i.tag===27||i.tag===6){if(r.foundSelf)return e[1]=i,!0;e[0]=i}else if((i.tag!==22||i.memoizedState===null)&&w(e,t,i.child,r))return!0;i=i.sibling}return!1}function x(e){switch(e.tag){case 5:case 27:case 6:return e.stateNode;case 3:return e.stateNode.containerInfo;default:throw Error(s(559))}}var y=null,C=null;function O(e,t,i){return e===i?!0:e===t?(y=e,!0):!1}function N(e,t,i){return e===i?(C=e,!1):e===t?(C!==null&&(y=e),!0):!1}function j(e){if(e===null)return null;do e=e===null?null:e.return;while(e&&e.tag!==5&&e.tag!==27&&e.tag!==3);return e||null}function H(e,t,i){for(var r=0,l=e;l;l=i(l))r++;l=0;for(var u=t;u;u=i(u))l++;for(;0<r-l;)e=i(e),r--;for(;0<l-r;)t=i(t),l--;for(;r--;){if(e===t||t!==null&&e===t.alternate)return e;e=i(e),t=i(t)}return null}var B=Object.assign,X=Symbol.for("react.element"),z=Symbol.for("react.transitional.element"),U=Symbol.for("react.portal"),V=Symbol.for("react.fragment"),fe=Symbol.for("react.strict_mode"),oe=Symbol.for("react.profiler"),ye=Symbol.for("react.consumer"),pe=Symbol.for("react.context"),W=Symbol.for("react.forward_ref"),re=Symbol.for("react.suspense"),Q=Symbol.for("react.suspense_list"),de=Symbol.for("react.memo"),Se=Symbol.for("react.lazy"),Pe=Symbol.for("react.activity"),tt=Symbol.for("react.legacy_hidden"),ft=Symbol.for("react.memo_cache_sentinel"),D=Symbol.for("react.view_transition"),Z=Symbol.for("react.recoverable"),ve=Symbol.iterator;function ue(e){return e===null||typeof e!="object"?null:(e=ve&&e[ve]||e["@@iterator"],typeof e=="function"?e:null)}var Ce=Symbol.for("react.client.reference");function be(e){if(e==null)return null;if(typeof e=="function")return e.$$typeof===Ce?null:e.displayName||e.name||null;if(typeof e=="string")return e;switch(e){case V:return"Fragment";case oe:return"Profiler";case fe:return"StrictMode";case re:return"Suspense";case Q:return"SuspenseList";case Pe:return"Activity";case D:return"ViewTransition"}if(typeof e=="object")switch(e.$$typeof){case U:return"Portal";case pe:return e.displayName||"Context";case ye:return(e._context.displayName||"Context")+".Consumer";case W:var t=e.render;return e=e.displayName,e||(e=t.displayName||t.name||"",e=e!==""?"ForwardRef("+e+")":"ForwardRef"),e;case de:return t=e.displayName||null,t!==null?t:be(e.type)||"Memo";case Se:t=e._payload,e=e._init;try{return be(e(t))}catch{}}return null}var Ae=Array.isArray,Ee=n.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,F=a.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,te={pending:!1,data:null,method:null,action:null},L=[],Re=-1;function ke(e){return{current:e}}function qe(e){0>Re||(e.current=L[Re],L[Re]=null,Re--)}function Le(e,t){Re++,L[Re]=e.current,e.current=t}var Et=ke(null),Ze=ke(null),P=ke(null),A=ke(null);function ie(e,t){switch(Le(P,t),Le(Ze,e),Le(Et,null),t.nodeType){case 9:case 11:e=(e=t.documentElement)&&(e=e.namespaceURI)?rv(e):0;break;default:if(e=t.tagName,t=t.namespaceURI)t=rv(t),e=sv(t,e);else switch(e){case"svg":e=1;break;case"math":e=2;break;default:e=0}}qe(Et),Le(Et,e)}function xe(){qe(Et),qe(Ze),qe(P)}function Te(e){var t=e.memoizedState;t!==null&&(Ls._currentValue=t.memoizedState,Le(A,e)),t=Et.current;var i=sv(t,e.type);t!==i&&(Le(Ze,e),Le(Et,i))}function _e(e){Ze.current===e&&(qe(Et),qe(Ze)),A.current===e&&(qe(A),Ls._currentValue=te)}var Ye,Be;function Je(e){if(Ye===void 0)try{throw Error()}catch(i){var t=i.stack.trim().match(/\n( *(at )?)/);Ye=t&&t[1]||"",Be=-1<i.stack.indexOf(`
    at`)?" (<anonymous>)":-1<i.stack.indexOf("@")?"@unknown:0:0":""}return`
`+Ye+e+Be}var it=!1;function we(e,t){if(!e||it)return"";it=!0;var i=Error.prepareStackTrace;Error.prepareStackTrace=void 0;try{var r={DetermineComponentFrameRoot:function(){try{if(t){var ge=function(){throw Error()};if(Object.defineProperty(ge.prototype,"props",{set:function(){throw Error()}}),typeof Reflect=="object"&&Reflect.construct){try{Reflect.construct(ge,[])}catch(Oe){var q=Oe}Reflect.construct(e,[],ge)}else{try{ge.call()}catch(Oe){q=Oe}ge=!1;try{var ne=Object.getOwnPropertyDescriptor(e.prototype,"props");Object.defineProperty(e.prototype,"props",{configurable:!0,set:function(){throw Error()}}),ge=!0,new e}finally{ge&&(ne!==void 0?Object.defineProperty(e.prototype,"props",ne):delete e.prototype.props)}}}else{try{throw Error()}catch(Oe){q=Oe}(ge=e())&&typeof ge.catch=="function"&&ge.catch(function(){})}}catch(Oe){if(Oe&&q&&typeof Oe.stack=="string")return[Oe.stack,q.stack]}return[null,null]}};r.DetermineComponentFrameRoot.displayName="DetermineComponentFrameRoot";var l=Object.getOwnPropertyDescriptor(r.DetermineComponentFrameRoot,"name");l&&l.configurable&&Object.defineProperty(r.DetermineComponentFrameRoot,"name",{value:"DetermineComponentFrameRoot"});var u=r.DetermineComponentFrameRoot(),_=u[0],E=u[1];if(_&&E){var I=_.split(`
`),K=E.split(`
`);for(l=r=0;r<I.length&&!I[r].includes("DetermineComponentFrameRoot");)r++;for(;l<K.length&&!K[l].includes("DetermineComponentFrameRoot");)l++;if(r===I.length||l===K.length)for(r=I.length-1,l=K.length-1;1<=r&&0<=l&&I[r]!==K[l];)l--;for(;1<=r&&0<=l;r--,l--)if(I[r]!==K[l]){if(r!==1||l!==1)do if(r--,l--,0>l||I[r]!==K[l]){var ae=`
`+I[r].replace(" at new "," at ");return e.displayName&&ae.includes("<anonymous>")&&(ae=ae.replace("<anonymous>",e.displayName)),ae}while(1<=r&&0<=l);break}}}finally{it=!1,Error.prepareStackTrace=i}return(i=e?e.displayName||e.name:"")?Je(i):""}function Xe(e,t){switch(e.tag){case 26:case 27:case 5:return Je(e.type);case 16:return Je("Lazy");case 13:return e.child!==t&&t!==null?Je("Suspense Fallback"):Je("Suspense");case 19:return Je("SuspenseList");case 0:case 15:return we(e.type,!1);case 11:return we(e.type.render,!1);case 1:return we(e.type,!0);case 31:return Je("Activity");case 30:return Je("ViewTransition");default:return""}}function at(e){try{var t="",i=null;do t+=Xe(e,i),i=e,e=e.return;while(e);return t}catch(r){return`
Error generating stack: `+r.message+`
`+r.stack}}var st=Object.prototype.hasOwnProperty,je=o.unstable_scheduleCallback,yt=o.unstable_cancelCallback,dt=o.unstable_shouldYield,Gt=o.unstable_requestPaint,k=o.unstable_now,He=o.unstable_getCurrentPriorityLevel,he=o.unstable_ImmediatePriority,Me=o.unstable_UserBlockingPriority,Fe=o.unstable_NormalPriority,Ge=o.unstable_LowPriority,ut=o.unstable_IdlePriority,$t=o.log,xn=o.unstable_setDisableYieldValue,Rt=null,Qt=null;function yn(e){if(typeof $t=="function"&&xn(e),Qt&&typeof Qt.setStrictMode=="function")try{Qt.setStrictMode(Rt,e)}catch{}}var On=Math.clz32?Math.clz32:lo,Sl=Math.log,$i=Math.LN2;function lo(e){return e>>>=0,e===0?32:31-(Sl(e)/$i|0)|0}var hr=256,pr=262144,ea=4194304;function Pi(e){var t=e&42;if(t!==0)return t;switch(e&-e){case 1:return 1;case 2:return 2;case 4:return 4;case 8:return 8;case 16:return 16;case 32:return 32;case 64:return 64;case 128:return 128;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:return e&-e;case 262144:case 524288:case 1048576:case 2097152:return e&3932160;case 4194304:case 8388608:case 16777216:case 33554432:return e&62914560;case 67108864:return 67108864;case 134217728:return 134217728;case 268435456:return 268435456;case 536870912:return 536870912;case 1073741824:return 0;default:return e}}function ta(e,t,i){var r=e.pendingLanes;if(r===0)return 0;var l=0,u=e.suspendedLanes,_=e.pingedLanes;e=e.warmLanes;var E=r&134217727;return E!==0?(r=E&~u,r!==0?l=Pi(r):(_&=E,_!==0?l=Pi(_):i||(i=E&~e,i!==0&&(l=Pi(i))))):(E=r&~u,E!==0?l=Pi(E):_!==0?l=Pi(_):i||(i=r&~e,i!==0&&(l=Pi(i)))),l===0?0:t!==0&&t!==l&&(t&u)===0&&(u=l&-l,i=t&-t,u>=i||u===32&&(i&4194048)!==0)?t:l}function Ra(e,t){return(e.pendingLanes&~(e.suspendedLanes&~e.pingedLanes)&t)===0}function co(e,t){(t&8)!==0&&(t|=t&32);var i=e.entangledLanes;if(i!==0)for(e=e.entanglements,i&=t;0<i;){var r=31-On(i),l=1<<r;t|=e[r],i&=~l}return t}function Uu(e,t){switch(e){case 1:case 2:case 4:case 8:case 64:return t+250;case 16:case 32:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return t+5e3;case 4194304:case 8388608:case 16777216:case 33554432:return-1;case 67108864:case 134217728:case 268435456:case 536870912:case 1073741824:return-1;default:return-1}}function Ml(){var e=ea;return ea<<=1,(ea&62914560)===0&&(ea=4194304),e}function uo(e){for(var t=[],i=0;31>i;i++)t.push(e);return t}function mr(e,t){e.pendingLanes|=t,t!==268435456&&(e.suspendedLanes=0,e.pingedLanes=0,e.warmLanes=0)}function Nu(e,t,i,r,l,u){var _=e.pendingLanes;e.pendingLanes=i,e.suspendedLanes=0,e.pingedLanes=0,e.warmLanes=0,e.expiredLanes&=i,e.entangledLanes&=i,e.errorRecoveryDisabledLanes&=i,e.shellSuspendCounter=0;var E=e.entanglements,I=e.expirationTimes,K=e.hiddenUpdates;for(i=_&~i;0<i;){var ae=31-On(i),ge=1<<ae;E[ae]=0,I[ae]=-1;var q=K[ae];if(q!==null)for(K[ae]=null,ae=0;ae<q.length;ae++){var ne=q[ae];ne!==null&&(ne.lane&=-536870913)}i&=~ge}r!==0&&bl(e,r,0),u!==0&&l===0&&e.tag!==0&&(e.suspendedLanes|=u&~(_&~t))}function bl(e,t,i){e.pendingLanes|=t,e.suspendedLanes&=~t;var r=31-On(t);e.entangledLanes|=t,e.entanglements[r]=e.entanglements[r]|1073741824|i&261930}function R(e,t){var i=e.entangledLanes|=t;for(e=e.entanglements;i;){var r=31-On(i),l=1<<r;l&t|e[r]&t&&(e[r]|=t),i&=~l}}function J(e,t){var i=t&-t;return i=(i&42)!==0?1:se(i),(i&(e.suspendedLanes|t))!==0?0:i}function se(e){switch(e){case 2:e=1;break;case 8:e=4;break;case 32:e=16;break;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:case 4194304:case 8388608:case 16777216:case 33554432:e=128;break;case 268435456:e=134217728;break;default:e=0}return e}function le(e){return e&=-e,2<e?8<e?(e&134217727)!==0?32:268435456:8:2}function $(){var e=F.p;return e!==0?e:(e=window.event,e===void 0?32:jv(e.type))}function De(e,t){var i=F.p;try{return F.p=e,t()}finally{F.p=i}}var Ne=Math.random().toString(36).slice(2),Ue="__reactFiber$"+Ne,ze="__reactProps$"+Ne,nt="__reactContainer$"+Ne,ot="__reactEvents$"+Ne,et="__reactListeners$"+Ne,wt="__reactHandles$"+Ne,Nt="__reactResources$"+Ne,Yt="__reactMarker$"+Ne,Xt="__reactLoad$"+Ne;function St(e){delete e[Ue],delete e[ze],delete e[et],delete e[wt]}function Ke(e){var t;if(t=e[Ue])return t;for(var i=e.parentNode;i;){if(t=i[nt]||i[Ue]){if(i=t.alternate,t.child!==null||i!==null&&i.child!==null)for(e=bv(e);e!==null;){if(i=e[Ue])return i;e=bv(e)}return t}e=i,i=e.parentNode}return null}function en(e){if(e=e[Ue]||e[nt]){var t=e.tag;if(t===5||t===6||t===13||t===31||t===26||t===27||t===3)return e}return null}function Tt(e){var t=e.tag;if(t===5||t===26||t===27||t===6)return e.stateNode;throw Error(s(33))}function Sn(e){var t=e[Nt];return t||(t=e[Nt]={hoistableStyles:new Map,hoistableScripts:new Map}),t}function Jt(e){e[Yt]=!0}function zn(e){e[Xt]=void 0}var wa=new Set,Wt={};function cn(e,t){mn(e,t),mn(e+"Capture",t)}function mn(e,t){for(Wt[e]=t,e=0;e<t.length;e++)wa.add(t[e])}var An=RegExp("^[:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD][:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD\\-.0-9\\u00B7\\u0300-\\u036F\\u203F-\\u2040]*$"),Cn={},Kr={};function na(e){return st.call(Kr,e)?!0:st.call(Cn,e)?!1:An.test(e)?Kr[e]=!0:(Cn[e]=!0,!1)}var Lt=!1;function Xp(){var e=Lt;return Lt=!1,e}function El(e,t,i){if(na(t))if(i===null)e.removeAttribute(t);else{switch(typeof i){case"undefined":case"function":case"symbol":e.removeAttribute(t);return;case"boolean":var r=t.toLowerCase().slice(0,5);if(r!=="data-"&&r!=="aria-"){e.removeAttribute(t);return}}e.setAttribute(t,i)}}function Tl(e,t,i){if(i===null)e.removeAttribute(t);else{switch(typeof i){case"undefined":case"function":case"symbol":case"boolean":e.removeAttribute(t);return}e.setAttribute(t,i)}}function ia(e,t,i,r){if(r===null)e.removeAttribute(i);else{switch(typeof r){case"undefined":case"function":case"symbol":case"boolean":e.removeAttribute(i);return}e.setAttributeNS(t,i,r)}}function ei(e){switch(typeof e){case"bigint":case"boolean":case"number":case"string":case"undefined":return e;case"object":return e;default:return""}}function Wp(e){var t=e.type;return(e=e.nodeName)&&e.toLowerCase()==="input"&&(t==="checkbox"||t==="radio")}function sy(e,t,i){var r=Object.getOwnPropertyDescriptor(e.constructor.prototype,t);if(!e.hasOwnProperty(t)&&typeof r<"u"&&typeof r.get=="function"&&typeof r.set=="function"){var l=r.get,u=r.set;return Object.defineProperty(e,t,{configurable:!0,get:function(){return l.call(this)},set:function(_){i=""+_,u.call(this,_)}}),Object.defineProperty(e,t,{enumerable:r.enumerable}),{getValue:function(){return i},setValue:function(_){i=""+_},stopTracking:function(){e._valueTracker=null,delete e[t]}}}}function Lu(e){if(!e._valueTracker){var t=Wp(e)?"checked":"value";e._valueTracker=sy(e,t,""+e[t])}}function qp(e){if(!e)return!1;var t=e._valueTracker;if(!t)return!0;var i=t.getValue(),r="";return e&&(r=Wp(e)?e.checked?"true":"false":e.value),e=r,e!==i?(t.setValue(e),!0):!1}var oy=/[\n"\\]/g;function ui(e){return e.replace(oy,function(t){return"\\"+t.charCodeAt(0).toString(16)+" "})}function Ou(e,t,i,r,l,u,_,E){e.name="",_!=null&&typeof _!="function"&&typeof _!="symbol"&&typeof _!="boolean"?e.type=_:e.removeAttribute("type"),t!=null?_==="number"?(t===0&&e.value===""||e.value!=t)&&(e.value=""+ei(t)):e.value!==""+ei(t)&&(e.value=""+ei(t)):_!=="submit"&&_!=="reset"||e.removeAttribute("value"),t!=null?_==="number"&&e.value==t?zu(e,ei(e.value)):zu(e,ei(t)):i!=null?zu(e,ei(i)):r!=null&&e.removeAttribute("value"),l==null&&u!=null&&(e.defaultChecked=!!u),l!=null&&(e.checked=l&&typeof l!="function"&&typeof l!="symbol"),E!=null&&typeof E!="function"&&typeof E!="symbol"&&typeof E!="boolean"?e.name=""+ei(E):e.removeAttribute("name")}function Yp(e,t,i,r,l,u,_,E){if(u!=null&&typeof u!="function"&&typeof u!="symbol"&&typeof u!="boolean"&&(e.type=u),t!=null||i!=null){if(!(u!=="submit"&&u!=="reset"||t!=null)){Lu(e);return}i=i!=null?""+ei(i):"",t=t!=null?""+ei(t):i,E||t===e.value||(e.value=t),e.defaultValue=t}r=r??l,r=typeof r!="function"&&typeof r!="symbol"&&!!r,e.checked=E?e.checked:!!r,e.defaultChecked=!!r,_!=null&&typeof _!="function"&&typeof _!="symbol"&&typeof _!="boolean"&&(e.name=_),Lu(e)}function zu(e,t){e.defaultValue!==""+t&&(e.defaultValue=""+t)}function Qr(e,t,i,r){if(e=e.options,t){t={};for(var l=0;l<i.length;l++)t["$"+i[l]]=!0;for(i=0;i<e.length;i++)l=t.hasOwnProperty("$"+e[i].value),e[i].selected!==l&&(e[i].selected=l),l&&r&&(e[i].defaultSelected=!0)}else{for(i=""+ei(i),t=null,l=0;l<e.length;l++){if(e[l].value===i){e[l].selected=!0,r&&(e[l].defaultSelected=!0);return}t!==null||e[l].disabled||(t=e[l])}t!==null&&(t.selected=!0)}}function Zp(e,t,i){if(t!=null&&(t=""+ei(t),t!==e.value&&(e.value=t),i==null)){e.defaultValue!==t&&(e.defaultValue=t);return}e.defaultValue=i!=null?""+ei(i):""}function Kp(e,t,i,r){if(t==null){if(r!=null){if(i!=null)throw Error(s(92));if(Ae(r)){if(1<r.length)throw Error(s(93));r=r[0]}i=r}i==null&&(i=""),t=i}i=ei(t),e.defaultValue=i,r=e.textContent,r===i&&r!==""&&r!==null&&(e.value=r),Lu(e)}function Jr(e,t){if(t){var i=e.firstChild;if(i&&i===e.lastChild&&i.nodeType===3){i.nodeValue=t;return}}e.textContent=t}var ly=new Set("animationIterationCount aspectRatio borderImageOutset borderImageSlice borderImageWidth boxFlex boxFlexGroup boxOrdinalGroup columnCount columns flex flexGrow flexPositive flexShrink flexNegative flexOrder gridArea gridRow gridRowEnd gridRowSpan gridRowStart gridColumn gridColumnEnd gridColumnSpan gridColumnStart fontWeight lineClamp lineHeight opacity order orphans scale tabSize widows zIndex zoom fillOpacity floodOpacity stopOpacity strokeDasharray strokeDashoffset strokeMiterlimit strokeOpacity strokeWidth MozAnimationIterationCount MozBoxFlex MozBoxFlexGroup MozLineClamp msAnimationIterationCount msFlex msZoom msFlexGrow msFlexNegative msFlexOrder msFlexPositive msFlexShrink msGridColumn msGridColumnSpan msGridRow msGridRowSpan WebkitAnimationIterationCount WebkitBoxFlex WebKitBoxFlexGroup WebkitBoxOrdinalGroup WebkitColumnCount WebkitColumns WebkitFlex WebkitFlexGrow WebkitFlexPositive WebkitFlexShrink WebkitLineClamp".split(" "));function Qp(e,t,i){var r=t.indexOf("--")===0;i==null||typeof i=="boolean"||i===""?r?e.setProperty(t,""):t==="float"?e.cssFloat="":e[t]="":r?e.setProperty(t,i):typeof i!="number"||i===0||ly.has(t)?t==="float"?e.cssFloat=i:e[t]=(""+i).trim():e[t]=i+"px"}function Jp(e,t,i){if(t!=null&&typeof t!="object")throw Error(s(62));if(e=e.style,i!=null){for(var r in i)!i.hasOwnProperty(r)||t!=null&&t.hasOwnProperty(r)||(r.indexOf("--")===0?e.setProperty(r,""):r==="float"?e.cssFloat="":e[r]="",Lt=!0);for(var l in t)r=t[l],t.hasOwnProperty(l)&&i[l]!==r&&(Qp(e,l,r),Lt=!0)}else for(var u in t)t.hasOwnProperty(u)&&Qp(e,u,t[u])}function Pu(e){if(e.indexOf("-")===-1)return!1;switch(e){case"annotation-xml":case"color-profile":case"font-face":case"font-face-src":case"font-face-uri":case"font-face-format":case"font-face-name":case"missing-glyph":return!1;default:return!0}}var cy=new Map([["acceptCharset","accept-charset"],["htmlFor","for"],["httpEquiv","http-equiv"],["crossOrigin","crossorigin"],["accentHeight","accent-height"],["alignmentBaseline","alignment-baseline"],["arabicForm","arabic-form"],["baselineShift","baseline-shift"],["capHeight","cap-height"],["clipPath","clip-path"],["clipRule","clip-rule"],["colorInterpolation","color-interpolation"],["colorInterpolationFilters","color-interpolation-filters"],["colorProfile","color-profile"],["colorRendering","color-rendering"],["dominantBaseline","dominant-baseline"],["enableBackground","enable-background"],["fillOpacity","fill-opacity"],["fillRule","fill-rule"],["floodColor","flood-color"],["floodOpacity","flood-opacity"],["fontFamily","font-family"],["fontSize","font-size"],["fontSizeAdjust","font-size-adjust"],["fontStretch","font-stretch"],["fontStyle","font-style"],["fontVariant","font-variant"],["fontWeight","font-weight"],["glyphName","glyph-name"],["glyphOrientationHorizontal","glyph-orientation-horizontal"],["glyphOrientationVertical","glyph-orientation-vertical"],["horizAdvX","horiz-adv-x"],["horizOriginX","horiz-origin-x"],["imageRendering","image-rendering"],["letterSpacing","letter-spacing"],["lightingColor","lighting-color"],["markerEnd","marker-end"],["markerMid","marker-mid"],["markerStart","marker-start"],["maskType","mask-type"],["overlinePosition","overline-position"],["overlineThickness","overline-thickness"],["paintOrder","paint-order"],["panose-1","panose-1"],["pointerEvents","pointer-events"],["renderingIntent","rendering-intent"],["shapeRendering","shape-rendering"],["stopColor","stop-color"],["stopOpacity","stop-opacity"],["strikethroughPosition","strikethrough-position"],["strikethroughThickness","strikethrough-thickness"],["strokeDasharray","stroke-dasharray"],["strokeDashoffset","stroke-dashoffset"],["strokeLinecap","stroke-linecap"],["strokeLinejoin","stroke-linejoin"],["strokeMiterlimit","stroke-miterlimit"],["strokeOpacity","stroke-opacity"],["strokeWidth","stroke-width"],["textAnchor","text-anchor"],["textDecoration","text-decoration"],["textRendering","text-rendering"],["transformOrigin","transform-origin"],["underlinePosition","underline-position"],["underlineThickness","underline-thickness"],["unicodeBidi","unicode-bidi"],["unicodeRange","unicode-range"],["unitsPerEm","units-per-em"],["vAlphabetic","v-alphabetic"],["vHanging","v-hanging"],["vIdeographic","v-ideographic"],["vMathematical","v-mathematical"],["vectorEffect","vector-effect"],["vertAdvY","vert-adv-y"],["vertOriginX","vert-origin-x"],["vertOriginY","vert-origin-y"],["wordSpacing","word-spacing"],["writingMode","writing-mode"],["xmlnsXlink","xmlns:xlink"],["xHeight","x-height"]]),uy=/^[\u0000-\u001F ]*j[\r\n\t]*a[\r\n\t]*v[\r\n\t]*a[\r\n\t]*s[\r\n\t]*c[\r\n\t]*r[\r\n\t]*i[\r\n\t]*p[\r\n\t]*t[\r\n\t]*:/i;function Al(e){return uy.test(""+e)?"javascript:throw new Error('React has blocked a javascript: URL as a security precaution.')":e}function Ii(){}var Iu=null;function Bu(e){return e=e.target||e.srcElement||window,e.correspondingUseElement&&(e=e.correspondingUseElement),e.nodeType===3?e.parentNode:e}var $r=null,es=null;function $p(e){var t=en(e);if(t&&(e=t.stateNode)){var i=e[ze]||null;e:switch(e=t.stateNode,t.type){case"input":if(Ou(e,i.value,i.defaultValue,i.defaultValue,i.checked,i.defaultChecked,i.type,i.name),t=i.name,i.type==="radio"&&t!=null){for(i=e;i.parentNode;)i=i.parentNode;for(i=i.querySelectorAll('input[name="'+ui(""+t)+'"][type="radio"]'),t=0;t<i.length;t++){var r=i[t];if(r!==e&&r.form===e.form){var l=r[ze]||null;if(!l)throw Error(s(90));Ou(r,l.value,l.defaultValue,l.defaultValue,l.checked,l.defaultChecked,l.type,l.name)}}for(t=0;t<i.length;t++)r=i[t],r.form===e.form&&qp(r)}break e;case"textarea":Zp(e,i.value,i.defaultValue);break e;case"select":t=i.value,t!=null&&Qr(e,!!i.multiple,t,!1)}}}var Fu=!1;function em(e,t,i){if(Fu)return e(t,i);Fu=!0;try{var r=e(t);return r}finally{if(Fu=!1,($r!==null||es!==null)&&(Ac(),$r&&(t=$r,e=es,es=$r=null,$p(t),e)))for(t=0;t<e.length;t++)$p(e[t])}}function fo(e,t){var i=e.stateNode;if(i===null)return null;var r=i[ze]||null;if(r===null)return null;i=r[t];e:switch(t){case"onClick":case"onClickCapture":case"onDoubleClick":case"onDoubleClickCapture":case"onMouseDown":case"onMouseDownCapture":case"onMouseMove":case"onMouseMoveCapture":case"onMouseUp":case"onMouseUpCapture":case"onMouseEnter":(r=!r.disabled)||(e=e.type,r=!(e==="button"||e==="input"||e==="select"||e==="textarea")),e=!r;break e;default:e=!1}if(e)return null;if(i&&typeof i!="function")throw Error(s(231,t,typeof i));return i}var aa=!(typeof window>"u"||typeof window.document>"u"||typeof window.document.createElement>"u"),Hu=!1;if(aa)try{var ho={};Object.defineProperty(ho,"passive",{get:function(){Hu=!0}}),window.addEventListener("test",ho,ho),window.removeEventListener("test",ho,ho)}catch{Hu=!1}var Da=null,Gu=null,Cl=null;function tm(){if(Cl)return Cl;var e,t=Gu,i=t.length,r,l="value"in Da?Da.value:Da.textContent,u=l.length;for(e=0;e<i&&t[e]===l[e];e++);var _=i-e;for(r=1;r<=_&&t[i-r]===l[u-r];r++);return Cl=l.slice(e,1<r?1-r:void 0)}function Rl(e){var t=e.keyCode;return"charCode"in e?(e=e.charCode,e===0&&t===13&&(e=13)):e=t,e===10&&(e=13),32<=e||e===13?e:0}function wl(){return!0}function nm(){return!1}function Fn(e){function t(i,r,l,u,_){this._reactName=i,this._targetInst=l,this.type=r,this.nativeEvent=u,this.target=_,this.currentTarget=null;for(var E in e)e.hasOwnProperty(E)&&(i=e[E],this[E]=i?i(u):u[E]);return this.isDefaultPrevented=(u.defaultPrevented!=null?u.defaultPrevented:u.returnValue===!1)?wl:nm,this.isPropagationStopped=nm,this}return B(t.prototype,{preventDefault:function(){this.defaultPrevented=!0;var i=this.nativeEvent;i&&(i.preventDefault?i.preventDefault():typeof i.returnValue!="unknown"&&(i.returnValue=!1),this.isDefaultPrevented=wl)},stopPropagation:function(){var i=this.nativeEvent;i&&(i.stopPropagation?i.stopPropagation():typeof i.cancelBubble!="unknown"&&(i.cancelBubble=!0),this.isPropagationStopped=wl)},persist:function(){},isPersistent:wl}),t}var Ua={eventPhase:0,bubbles:0,cancelable:0,timeStamp:function(e){return e.timeStamp||Date.now()},defaultPrevented:0,isTrusted:0},Dl=Fn(Ua),po=B({},Ua,{view:0,detail:0}),fy=Fn(po),Vu,ju,mo,Ul=B({},po,{screenX:0,screenY:0,clientX:0,clientY:0,pageX:0,pageY:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,getModifierState:Xu,button:0,buttons:0,relatedTarget:function(e){return e.relatedTarget===void 0?e.fromElement===e.srcElement?e.toElement:e.fromElement:e.relatedTarget},movementX:function(e){return"movementX"in e?e.movementX:(e!==mo&&(mo&&e.type==="mousemove"?(Vu=e.screenX-mo.screenX,ju=e.screenY-mo.screenY):ju=Vu=0,mo=e),Vu)},movementY:function(e){return"movementY"in e?e.movementY:ju}}),im=Fn(Ul),dy=B({},Ul,{dataTransfer:0}),hy=Fn(dy),py=B({},po,{relatedTarget:0}),ku=Fn(py),my=B({},Ua,{animationName:0,elapsedTime:0,pseudoElement:0}),gy=Fn(my),vy=B({},Ua,{clipboardData:function(e){return"clipboardData"in e?e.clipboardData:window.clipboardData}}),_y=Fn(vy),xy=B({},Ua,{data:0}),am=Fn(xy),yy={Esc:"Escape",Spacebar:" ",Left:"ArrowLeft",Up:"ArrowUp",Right:"ArrowRight",Down:"ArrowDown",Del:"Delete",Win:"OS",Menu:"ContextMenu",Apps:"ContextMenu",Scroll:"ScrollLock",MozPrintableKey:"Unidentified"},Sy={8:"Backspace",9:"Tab",12:"Clear",13:"Enter",16:"Shift",17:"Control",18:"Alt",19:"Pause",20:"CapsLock",27:"Escape",32:" ",33:"PageUp",34:"PageDown",35:"End",36:"Home",37:"ArrowLeft",38:"ArrowUp",39:"ArrowRight",40:"ArrowDown",45:"Insert",46:"Delete",112:"F1",113:"F2",114:"F3",115:"F4",116:"F5",117:"F6",118:"F7",119:"F8",120:"F9",121:"F10",122:"F11",123:"F12",144:"NumLock",145:"ScrollLock",224:"Meta"},My={Alt:"altKey",Control:"ctrlKey",Meta:"metaKey",Shift:"shiftKey"};function by(e){var t=this.nativeEvent;return t.getModifierState?t.getModifierState(e):(e=My[e])?!!t[e]:!1}function Xu(){return by}var Ey=B({},po,{key:function(e){if(e.key){var t=yy[e.key]||e.key;if(t!=="Unidentified")return t}return e.type==="keypress"?(e=Rl(e),e===13?"Enter":String.fromCharCode(e)):e.type==="keydown"||e.type==="keyup"?Sy[e.keyCode]||"Unidentified":""},code:0,location:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,repeat:0,locale:0,getModifierState:Xu,charCode:function(e){return e.type==="keypress"?Rl(e):0},keyCode:function(e){return e.type==="keydown"||e.type==="keyup"?e.keyCode:0},which:function(e){return e.type==="keypress"?Rl(e):e.type==="keydown"||e.type==="keyup"?e.keyCode:0}}),Ty=Fn(Ey),Ay=B({},Ul,{pointerId:0,width:0,height:0,pressure:0,tangentialPressure:0,tiltX:0,tiltY:0,twist:0,pointerType:0,isPrimary:0}),rm=Fn(Ay),Cy=B({},Ua,{submitter:0}),Ry=Fn(Cy),wy=B({},po,{touches:0,targetTouches:0,changedTouches:0,altKey:0,metaKey:0,ctrlKey:0,shiftKey:0,getModifierState:Xu}),Dy=Fn(wy),Uy=B({},Ua,{propertyName:0,elapsedTime:0,pseudoElement:0}),Ny=Fn(Uy),Ly=B({},Ul,{deltaX:function(e){return"deltaX"in e?e.deltaX:"wheelDeltaX"in e?-e.wheelDeltaX:0},deltaY:function(e){return"deltaY"in e?e.deltaY:"wheelDeltaY"in e?-e.wheelDeltaY:"wheelDelta"in e?-e.wheelDelta:0},deltaZ:0,deltaMode:0}),Oy=Fn(Ly),zy=B({},Ua,{newState:0,oldState:0,source:0}),Py=Fn(zy),Iy=[9,13,27,32],Wu=aa&&"CompositionEvent"in window,go=null;aa&&"documentMode"in document&&(go=document.documentMode);var By=aa&&"TextEvent"in window&&!go,sm=aa&&(!Wu||go&&8<go&&11>=go),om=" ",lm=!1;function cm(e,t){switch(e){case"keyup":return Iy.indexOf(t.keyCode)!==-1;case"keydown":return t.keyCode!==229;case"keypress":case"mousedown":case"focusout":return!0;default:return!1}}function um(e){return e=e.detail,typeof e=="object"&&"data"in e?e.data:null}var ts=!1;function Fy(e,t){switch(e){case"compositionend":return um(t);case"keypress":return t.which!==32?null:(lm=!0,om);case"textInput":return e=t.data,e===om&&lm?null:e;default:return null}}function Hy(e,t){if(ts)return e==="compositionend"||!Wu&&cm(e,t)?(e=tm(),Cl=Gu=Da=null,ts=!1,e):null;switch(e){case"paste":return null;case"keypress":if(!(t.ctrlKey||t.altKey||t.metaKey)||t.ctrlKey&&t.altKey){if(t.char&&1<t.char.length)return t.char;if(t.which)return String.fromCharCode(t.which)}return null;case"compositionend":return sm&&t.locale!=="ko"?null:t.data;default:return null}}var Gy={color:!0,date:!0,datetime:!0,"datetime-local":!0,email:!0,month:!0,number:!0,password:!0,range:!0,search:!0,tel:!0,text:!0,time:!0,url:!0,week:!0};function fm(e){var t=e&&e.nodeName&&e.nodeName.toLowerCase();return t==="input"?!!Gy[e.type]:t==="textarea"}function dm(e,t,i,r){$r?es?es.push(r):es=[r]:$r=r,t=Nc(t,"onChange"),0<t.length&&(i=new Dl("onChange","change",null,i,r),e.push({event:i,listeners:t}))}var vo=null,_o=null;function Vy(e){$0(e,0)}function Nl(e){var t=Tt(e);if(qp(t))return e}function hm(e,t){if(e==="change")return t}var pm=!1;if(aa){var qu;if(aa){var Yu="oninput"in document;if(!Yu){var mm=document.createElement("div");mm.setAttribute("oninput","return;"),Yu=typeof mm.oninput=="function"}qu=Yu}else qu=!1;pm=qu&&(!document.documentMode||9<document.documentMode)}function gm(){vo&&(vo.detachEvent("onpropertychange",vm),_o=vo=null)}function vm(e){if(e.propertyName==="value"&&Nl(_o)){var t=[];dm(t,_o,e,Bu(e)),em(Vy,t)}}function jy(e,t,i){e==="focusin"?(gm(),vo=t,_o=i,vo.attachEvent("onpropertychange",vm)):e==="focusout"&&gm()}function ky(e){if(e==="selectionchange"||e==="keyup"||e==="keydown")return Nl(_o)}function Xy(e,t){if(e==="click")return Nl(t)}function Wy(e,t){if(e==="input"||e==="change")return Nl(t)}function qy(e,t){return e===t&&(e!==0||1/e===1/t)||e!==e&&t!==t}var ti=typeof Object.is=="function"?Object.is:qy;function xo(e,t){if(ti(e,t))return!0;if(typeof e!="object"||e===null||typeof t!="object"||t===null)return!1;var i=Object.keys(e),r=Object.keys(t);if(i.length!==r.length)return!1;for(r=0;r<i.length;r++){var l=i[r];if(!st.call(t,l)||!ti(e[l],t[l]))return!1}return!0}function Zu(e){if(e=e||(typeof document<"u"?document:void 0),typeof e>"u")return null;try{return e.activeElement||e.body}catch{return e.body}}function _m(e){for(;e&&e.firstChild;)e=e.firstChild;return e}function xm(e,t){var i=_m(e);e=0;for(var r;i;){if(i.nodeType===3){if(r=e+i.textContent.length,e<=t&&r>=t)return{node:i,offset:t-e};e=r}e:{for(;i;){if(i.nextSibling){i=i.nextSibling;break e}i=i.parentNode}i=void 0}i=_m(i)}}function ym(e,t){return e&&t?e===t?!0:e&&e.nodeType===3?!1:t&&t.nodeType===3?ym(e,t.parentNode):"contains"in e?e.contains(t):e.compareDocumentPosition?!!(e.compareDocumentPosition(t)&16):!1:!1}function Sm(e){e=e!=null&&e.ownerDocument!=null&&e.ownerDocument.defaultView!=null?e.ownerDocument.defaultView:window;for(var t=Zu(e.document);t instanceof e.HTMLIFrameElement;){try{var i=typeof t.contentWindow.location.href=="string"}catch{i=!1}if(i)e=t.contentWindow;else break;t=Zu(e.document)}return t}function Ku(e){var t=e&&e.nodeName&&e.nodeName.toLowerCase();return t&&(t==="input"&&(e.type==="text"||e.type==="search"||e.type==="tel"||e.type==="url"||e.type==="password")||t==="textarea"||e.contentEditable==="true")}var Yy=aa&&"documentMode"in document&&11>=document.documentMode,ns=null,Qu=null,yo=null,Ju=!1;function Mm(e,t,i){var r=i.window===i?i.document:i.nodeType===9?i:i.ownerDocument;Ju||ns==null||ns!==Zu(r)||(r=ns,"selectionStart"in r&&Ku(r)?r={start:r.selectionStart,end:r.selectionEnd}:(r=(r.ownerDocument&&r.ownerDocument.defaultView||window).getSelection(),r={anchorNode:r.anchorNode,anchorOffset:r.anchorOffset,focusNode:r.focusNode,focusOffset:r.focusOffset}),yo&&xo(yo,r)||(yo=r,r=Nc(Qu,"onSelect"),0<r.length&&(t=new Dl("onSelect","select",null,t,i),e.push({event:t,listeners:r}),t.target=ns)))}function gr(e,t){var i={};return i[e.toLowerCase()]=t.toLowerCase(),i["Webkit"+e]="webkit"+t,i["Moz"+e]="moz"+t,i}var is={animationend:gr("Animation","AnimationEnd"),animationiteration:gr("Animation","AnimationIteration"),animationstart:gr("Animation","AnimationStart"),transitionrun:gr("Transition","TransitionRun"),transitionstart:gr("Transition","TransitionStart"),transitioncancel:gr("Transition","TransitionCancel"),transitionend:gr("Transition","TransitionEnd")},$u={},bm={};aa&&(bm=document.createElement("div").style,"AnimationEvent"in window||(delete is.animationend.animation,delete is.animationiteration.animation,delete is.animationstart.animation),"TransitionEvent"in window||delete is.transitionend.transition);function vr(e){if($u[e])return $u[e];if(!is[e])return e;var t=is[e],i;for(i in t)if(t.hasOwnProperty(i)&&i in bm)return $u[e]=t[i];return e}var Em=vr("animationend"),Tm=vr("animationiteration"),Am=vr("animationstart"),Zy=vr("transitionrun"),Ky=vr("transitionstart"),Qy=vr("transitioncancel"),Cm=vr("transitionend"),Rm=new Map,ef="abort auxClick beforeToggle cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error fullscreenChange fullscreenError gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");ef.push("scrollEnd");function Ei(e,t){Rm.set(e,t),cn(t,[e])}var Jy=0;function ra(e,t){if(e.name!=null&&e.name!=="auto")return e.name;if(t.autoName!==null)return t.autoName;e=Ri.identifierPrefix;var i=Jy++;return e="_"+e+"t_"+i.toString(32)+"_",t.autoName=e}function wm(e){if(e==null||typeof e=="string")return e;var t=null,i=bs;if(i!==null)for(var r=0;r<i.length;r++){var l=e[i[r]];if(l!=null){if(l==="none")return"none";t=t==null?l:t+(" "+l)}}return t??e.default}function sa(e,t){return e=wm(e),t=wm(t),t==null?e==="auto"?null:e:t==="auto"?null:t}var Ll=typeof reportError=="function"?reportError:function(e){if(typeof window=="object"&&typeof window.ErrorEvent=="function"){var t=new window.ErrorEvent("error",{bubbles:!0,cancelable:!0,message:typeof e=="object"&&e!==null&&typeof e.message=="string"?String(e.message):String(e),error:e});if(!window.dispatchEvent(t))return}else if(typeof process=="object"&&typeof process.emit=="function"){process.emit("uncaughtException",e);return}console.error(e)},fi=[],as=0,tf=0;function Ol(){for(var e=as,t=tf=as=0;t<e;){var i=fi[t];fi[t++]=null;var r=fi[t];fi[t++]=null;var l=fi[t];fi[t++]=null;var u=fi[t];if(fi[t++]=null,r!==null&&l!==null){var _=r.pending;_===null?l.next=l:(l.next=_.next,_.next=l),r.pending=l}u!==0&&Dm(i,l,u)}}function zl(e,t,i,r){fi[as++]=e,fi[as++]=t,fi[as++]=i,fi[as++]=r,tf|=r,e.lanes|=r,e=e.alternate,e!==null&&(e.lanes|=r)}function nf(e,t,i,r){return zl(e,t,i,r),Pl(e)}function _r(e,t){return zl(e,null,null,t),Pl(e)}function Dm(e,t,i){e.lanes|=i;var r=e.alternate;r!==null&&(r.lanes|=i);for(var l=!1,u=e.return;u!==null;)u.childLanes|=i,r=u.alternate,r!==null&&(r.childLanes|=i),u.tag===22&&(e=u.stateNode,e===null||e._visibility&1||(l=!0)),e=u,u=u.return;return e.tag===3?(u=e.stateNode,l&&t!==null&&(l=31-On(i),e=u.hiddenUpdates,r=e[l],r===null?e[l]=[t]:r.push(t),t.lane=i|536870912),u):null}function Pl(e){if(50<Vo)throw Vo=0,Tc=null,Error(s(185));for(var t=e.return;t!==null;)e=t,t=e.return;return e.tag===3?e.stateNode:null}var rs={};function $y(e,t,i,r){this.tag=e,this.key=i,this.sibling=this.child=this.return=this.stateNode=this.type=this.elementType=null,this.index=0,this.refCleanup=this.ref=null,this.pendingProps=t,this.dependencies=this.memoizedState=this.updateQueue=this.memoizedProps=null,this.mode=r,this.subtreeFlags=this.flags=0,this.deletions=null,this.childLanes=this.lanes=0,this.alternate=null}function kn(e,t,i,r){return new $y(e,t,i,r)}function af(e){return e=e.prototype,!(!e||!e.isReactComponent)}function oa(e,t){var i=e.alternate;return i===null?(i=kn(e.tag,t,e.key,e.mode),i.elementType=e.elementType,i.type=e.type,i.stateNode=e.stateNode,i.alternate=e,e.alternate=i):(i.pendingProps=t,i.type=e.type,i.flags=0,i.subtreeFlags=0,i.deletions=null),i.flags=e.flags&1206910976,i.childLanes=e.childLanes,i.lanes=e.lanes,i.child=e.child,i.memoizedProps=e.memoizedProps,i.memoizedState=e.memoizedState,i.updateQueue=e.updateQueue,t=e.dependencies,i.dependencies=t===null?null:{lanes:t.lanes,firstContext:t.firstContext},i.sibling=e.sibling,i.index=e.index,i.ref=e.ref,i.refCleanup=e.refCleanup,i}function Um(e,t){e.flags&=1206910978;var i=e.alternate;return i===null?(e.childLanes=0,e.lanes=t,e.child=null,e.subtreeFlags=0,e.memoizedProps=null,e.memoizedState=null,e.updateQueue=null,e.dependencies=null,e.stateNode=null):(e.childLanes=i.childLanes,e.lanes=i.lanes,e.child=i.child,e.subtreeFlags=0,e.deletions=null,e.memoizedProps=i.memoizedProps,e.memoizedState=i.memoizedState,e.updateQueue=i.updateQueue,e.type=i.type,t=i.dependencies,e.dependencies=t===null?null:{lanes:t.lanes,firstContext:t.firstContext}),e}function Il(e,t,i,r,l,u){var _=0;if(r=e,typeof r=="function")af(r)&&(_=1);else if(typeof r=="string")_=CS(e,i,Et.current)?26:e==="html"||e==="head"||e==="body"?27:5;else e:switch(r){case Pe:return e=kn(31,i,t,l),e.elementType=Pe,e.lanes=u,e;case V:return xr(i.children,l,u,t);case fe:_=8,l|=24;break;case oe:return e=kn(12,i,t,l|2),e.elementType=oe,e.lanes=u,e;case re:return e=kn(13,i,t,l),e.elementType=re,e.lanes=u,e;case Q:return e=kn(19,i,t,l),e.elementType=Q,e.lanes=u,e;case tt:case D:return e=l|32,e=kn(30,i,t,e),e.elementType=D,e.lanes=u,e.stateNode={autoName:null,paired:null,clones:null,ref:null},e;default:if(typeof r=="object"&&r!==null)switch(r.$$typeof){case pe:_=10;break e;case ye:_=9;break e;case W:_=11;break e;case de:_=14;break e;case Se:_=16,r=null;break e}_=29,i=Error(s(130,e===null?"null":typeof e,"")),r=null}return t=kn(_,i,t,l),t.elementType=e,t.type=r,t.lanes=u,t}function xr(e,t,i,r){return e=kn(7,e,r,t),e.lanes=i,e}function rf(e,t,i){return e=kn(6,e,null,t),e.lanes=i,e}function Nm(e){var t=kn(18,null,null,0);return t.stateNode=e,t}function sf(e,t,i){return t=kn(4,e.children!==null?e.children:[],e.key,t),t.lanes=i,t.stateNode={containerInfo:e.containerInfo,pendingChildren:null,implementation:e.implementation},t}var Lm=new WeakMap;function di(e,t){if(typeof e=="object"&&e!==null){var i=Lm.get(e);return i!==void 0?i:(t={value:e,source:t,stack:at(t)},Lm.set(e,t),t)}return{value:e,source:t,stack:at(t)}}var ss=[],os=0,Bl=null,So=0,hi=[],pi=0,Na=null,Bi=1,Fi="";function la(e,t){ss[os++]=So,ss[os++]=Bl,Bl=e,So=t}function Om(e,t,i){hi[pi++]=Bi,hi[pi++]=Fi,hi[pi++]=Na,Na=e;var r=Bi;e=Fi;var l=32-On(r)-1;r&=~(1<<l),i+=1;var u=32-On(t)+l;if(30<u){var _=l-l%5;u=(r&(1<<_)-1).toString(32),r>>=_,l-=_,Bi=1<<32-On(t)+l|i<<l|r,Fi=u+e}else Bi=1<<u|i<<l|r,Fi=e}function Fl(e){e.return!==null&&(la(e,1),Om(e,1,0))}function of(e){for(;e===Bl;)Bl=ss[--os],ss[os]=null,So=ss[--os],ss[os]=null;for(;e===Na;)Na=hi[--pi],hi[pi]=null,Fi=hi[--pi],hi[pi]=null,Bi=hi[--pi],hi[pi]=null}function zm(e,t){hi[pi++]=Bi,hi[pi++]=Fi,hi[pi++]=Na,Bi=t.id,Fi=t.overflow,Na=e}var Mn=null,Zt=null,_t=!1,La=null,mi=!1,lf=Error(s(519));function Oa(e){var t=Error(s(418,1<arguments.length&&arguments[1]!==void 0&&arguments[1]?"text":"HTML",""));throw Mo(di(t,e)),lf}function Pm(e){var t=e.stateNode,i=e.type,r=e.memoizedProps;switch(t[Ue]=e,t[ze]=r,i){case"dialog":bt("cancel",t),bt("close",t);break;case"iframe":case"object":case"embed":bt("load",t);break;case"video":case"audio":for(i=0;i<ko.length;i++)bt(ko[i],t);break;case"source":bt("error",t);break;case"img":case"image":case"link":bt("error",t),bt("load",t);break;case"details":bt("toggle",t);break;case"input":bt("invalid",t),Yp(t,r.value,r.defaultValue,r.checked,r.defaultChecked,r.type,r.name,!0);break;case"select":bt("invalid",t);break;case"textarea":bt("invalid",t),Kp(t,r.value,r.defaultValue,r.children)}i=r.children,typeof i!="string"&&typeof i!="number"&&typeof i!="bigint"||t.textContent===""+i||r.suppressHydrationWarning===!0||iv(t.textContent,i)?(r.popover!=null&&(bt("beforetoggle",t),bt("toggle",t)),r.onScroll!=null&&bt("scroll",t),r.onScrollEnd!=null&&bt("scrollend",t),r.onClick!=null&&(t.onclick=Ii),t=!0):t=!1,t||Oa(e,!0)}function Hl(e){for(Mn=e.return;Mn;)switch(Mn.tag){case 5:case 31:case 13:mi=!1;return;case 27:case 3:mi=!0;return;default:Mn=Mn.return}}function ls(e){if(e!==Mn)return!1;if(!_t)return Hl(e),_t=!0,!1;var t=e.tag,i;if((i=t!==3&&t!==27)&&((i=t===5)&&(i=e.type,i=!(i!=="form"&&i!=="button")||Bd(e.type,e.memoizedProps)),i=!i),i&&Zt&&Oa(e),Hl(e),t===13){if(e=e.memoizedState,e=e!==null?e.dehydrated:null,!e)throw Error(s(317));Zt=Mv(e)}else if(t===31){if(e=e.memoizedState,e=e!==null?e.dehydrated:null,!e)throw Error(s(317));Zt=Mv(e)}else t===27?(t=Zt,Ka(e.type)?(e=qd,qd=null,Zt=e):Zt=t):Zt=Mn?vi(e.stateNode.nextSibling):null;return!0}function yr(){Zt=Mn=null,_t=!1}function cf(){var e=La;return e!==null&&(qn===null?qn=e:qn.push.apply(qn,e),La=null),e}function Mo(e){La===null?La=[e]:La.push(e)}var uf=ke(null),Sr=null,ca=null;function za(e,t,i){Le(uf,t._currentValue),t._currentValue=i}function ua(e){e._currentValue=uf.current,qe(uf)}function Gl(e,t,i){for(;e!==null;){var r=e.alternate;if((e.childLanes&t)!==t?(e.childLanes|=t,r!==null&&(r.childLanes|=t)):r!==null&&(r.childLanes&t)!==t&&(r.childLanes|=t),e===i)break;e=e.return}}function ff(e,t,i,r){var l=e.child;for(l!==null&&(l.return=e);l!==null;){var u=l.dependencies;if(u!==null){var _=l.child;u=u.firstContext;e:for(;u!==null;){var E=u;u=l;for(var I=0;I<t.length;I++)if(E.context===t[I]){u.lanes|=i,E=u.alternate,E!==null&&(E.lanes|=i),Gl(u.return,i,e),r||(_=null);break e}u=E.next}}else if(l.tag===18){if(_=l.return,_===null)throw Error(s(341));_.lanes|=i,u=_.alternate,u!==null&&(u.lanes|=i),Gl(_,i,e),_=null}else l.tag===13&&l.memoizedState!==null&&l.memoizedState.dehydrated===null?(l.lanes|=i,_=l.alternate,_!==null&&(_.lanes|=i),Gl(l.return,i,e),_=l.child,_=_!==null?_.sibling:null):_=l.child;if(_!==null)_.return=l;else for(_=l;_!==null;){if(_===e){_=null;break}if(l=_.sibling,l!==null){l.return=_.return,_=l;break}_=_.return}l=_}}function Mr(e,t,i,r){e=null;for(var l=t,u=!1;l!==null;){if(!u){if((l.flags&524288)!==0)u=!0;else if((l.flags&262144)!==0)break}if(l.tag===10){var _=l.alternate;if(_===null)throw Error(s(387));if(_=_.memoizedProps,_!==null){var E=l.type;ti(l.pendingProps.value,_.value)||(e!==null?e.push(E):e=[E])}}else if(l===A.current){if(_=l.alternate,_===null)throw Error(s(387));_.memoizedState.memoizedState!==l.memoizedState.memoizedState&&(e!==null?e.push(Ls):e=[Ls])}l=l.return}return e!==null&&ff(t,e,i,r),t.flags|=262144,e!==null}function Vl(e){for(e=e.firstContext;e!==null;){if(!ti(e.context._currentValue,e.memoizedValue))return!0;e=e.next}return!1}function br(e){Sr=e,ca=null,e=e.dependencies,e!==null&&(e.firstContext=null)}function Rn(e){return Im(Sr,e)}function jl(e,t){return Sr===null&&br(e),Im(e,t)}function Im(e,t){var i=t._currentValue;if(t={context:t,memoizedValue:i,next:null},ca===null){if(e===null)throw Error(s(308));ca=t,e.dependencies={lanes:0,firstContext:t},e.flags|=524288}else ca=ca.next=t;return i}var e1=typeof AbortController<"u"?AbortController:function(){var e=[],t=this.signal={aborted:!1,addEventListener:function(i,r){e.push(r)}};this.abort=function(){t.aborted=!0,e.forEach(function(i){return i()})}},t1=o.unstable_scheduleCallback,n1=o.unstable_NormalPriority,un={$$typeof:pe,Consumer:null,Provider:null,_currentValue:null,_currentValue2:null,_threadCount:0};function df(){return{controller:new e1,data:new Map,refCount:0}}function bo(e){e.refCount--,e.refCount===0&&t1(n1,function(){e.controller.abort()})}function Bm(e,t){if((e.pendingLanes&4194048)!==0){var i=e.transitionTypes;for(i===null&&(i=e.transitionTypes=[]),e=0;e<t.length;e++){var r=t[e];i.indexOf(r)===-1&&i.push(r)}}}var Eo=null;function i1(e){var t=e.transitionTypes;return e.transitionTypes=null,t}var To=null,hf=0,Er=0,cs=null;function a1(e,t){if(To===null){var i=To=[];hf=0,Er=wd(),cs={status:"pending",value:void 0,then:function(r){i.push(r)}}}return hf++,t.then(Fm,Fm),t}function Fm(){if(--hf===0&&(Eo=null,To!==null)){cs!==null&&(cs.status="fulfilled");var e=To;To=null,Er=0,cs=null;for(var t=0;t<e.length;t++)(0,e[t])()}}function r1(e,t){var i=[],r={status:"pending",value:null,reason:null,then:function(l){i.push(l)}};return e.then(function(){r.status="fulfilled",r.value=t;for(var l=0;l<i.length;l++)(0,i[l])(t)},function(l){for(r.status="rejected",r.reason=l,l=0;l<i.length;l++)(0,i[l])(void 0)}),r}var Hm=Ee.S;Ee.S=function(e,t){if(N0=k(),typeof t=="object"&&t!==null&&typeof t.then=="function"&&a1(e,t),Eo!==null)for(var i=Cs;i!==null;)Bm(i,Eo),i=i.next;if(i=e.types,i!==null){for(var r=Cs;r!==null;)Bm(r,i),r=r.next;if(Er!==0){r=Eo,r===null&&(r=Eo=[]);for(var l=0;l<i.length;l++){var u=i[l];r.indexOf(u)===-1&&r.push(u)}}}Hm!==null&&Hm(e,t)};var Tr=ke(null);function pf(){var e=Tr.current;return e!==null?e:qt.pooledCache}function kl(e,t){t===null?Le(Tr,Tr.current):Le(Tr,t.pool)}function Gm(){var e=pf();return e===null?null:{parent:un._currentValue,pool:e}}var us=Error(s(460)),mf=Error(s(474)),Xl=Error(s(542)),Wl={then:function(){}};function Vm(e){return e=e.status,e==="fulfilled"||e==="rejected"}function jm(e,t,i){switch(i=e[i],i===void 0?e.push(t):i!==t&&(t.then(Ii,Ii),t=i),t.status){case"fulfilled":return t.value;case"rejected":throw e=t.reason,Xm(e),e===void 0&&!("reason"in t)?Error(s(600)):e;default:if(typeof t.status=="string")t.then(Ii,Ii);else{if(e=qt,e!==null&&100<e.shellSuspendCounter)throw Error(s(482));e=t,e.status="pending",e.then(function(r){if(t.status==="pending"){var l=t;l.status="fulfilled",l.value=r}},function(r){if(t.status==="pending"){var l=t;l.status="rejected",l.reason=r}})}switch(t.status){case"fulfilled":return t.value;case"rejected":throw e=t.reason,Xm(e),e}throw Cr=t,us}}function Ar(e){try{var t=e._init;return t(e._payload)}catch(i){throw i!==null&&typeof i=="object"&&typeof i.then=="function"?(Cr=i,us):i}}var Cr=null;function km(){if(Cr===null)throw Error(s(459));var e=Cr;return Cr=null,e}function Xm(e){if(e===us||e===Xl)throw Error(s(483))}var fs=null,Ao=0;function ql(e){var t=Ao;return Ao+=1,fs===null&&(fs=[]),jm(fs,e,t)}function Pa(e,t){t=t.props.ref,e.ref=t!==void 0?t:null}function Yl(e,t){throw t.$$typeof===X?Error(s(525)):(e=Object.prototype.toString.call(t),Error(s(31,e==="[object Object]"?"object with keys {"+Object.keys(t).join(", ")+"}":e)))}function Wm(e){function t(Y,G){if(e){var ee=Y.deletions;ee===null?(Y.deletions=[G],Y.flags|=16):ee.push(G)}}function i(Y,G){if(!e)return null;for(;G!==null;)t(Y,G),G=G.sibling;return null}function r(Y){for(var G=new Map;Y!==null;)Y.key===null?G.set(Y.index,Y):G.set(Y.key,Y),Y=Y.sibling;return G}function l(Y,G){return Y=oa(Y,G),Y.index=0,Y.sibling=null,Y}function u(Y,G,ee){return Y.index=ee,e?(ee=Y.alternate,ee!==null?(ee=ee.index,ee<G?(Y.flags|=2,G):ee):(Y.flags|=134217730,G)):(Y.flags|=1048576,G)}function _(Y){return e&&Y.alternate===null&&(Y.flags|=134217730),Y}function E(Y,G,ee,me){return G===null||G.tag!==6?(G=rf(ee,Y.mode,me),G.return=Y,G):(G=l(G,ee),G.return=Y,G)}function I(Y,G,ee,me){var Ve=ee.type;return Ve===V?(Y=ae(Y,G,ee.props.children,me,ee.key),Pa(Y,ee),Y):G!==null&&(G.elementType===Ve||typeof Ve=="object"&&Ve!==null&&Ve.$$typeof===Se&&Ar(Ve)===G.type)?(G=l(G,ee.props),Pa(G,ee),G.return=Y,G):(G=Il(ee.type,ee.key,ee.props,null,Y.mode,me),Pa(G,ee),G.return=Y,G)}function K(Y,G,ee,me){return G===null||G.tag!==4||G.stateNode.containerInfo!==ee.containerInfo||G.stateNode.implementation!==ee.implementation?(G=sf(ee,Y.mode,me),G.return=Y,G):(G=l(G,ee.children||[]),G.return=Y,G)}function ae(Y,G,ee,me,Ve){return G===null||G.tag!==7?(G=xr(ee,Y.mode,me,Ve),G.return=Y,G):(G=l(G,ee),G.return=Y,G)}function ge(Y,G,ee){if(typeof G=="string"&&G!==""||typeof G=="number"||typeof G=="bigint")return G=rf(""+G,Y.mode,ee),G.return=Y,G;if(typeof G=="object"&&G!==null){switch(G.$$typeof){case z:return ee=Il(G.type,G.key,G.props,null,Y.mode,ee),Pa(ee,G),ee.return=Y,ee;case U:return G=sf(G,Y.mode,ee),G.return=Y,G;case Se:return G=Ar(G),ge(Y,G,ee)}if(Ae(G)||ue(G))return G=xr(G,Y.mode,ee,null),G.return=Y,G;if(typeof G.then=="function")return ge(Y,ql(G),ee);if(G.$$typeof===pe)return ge(Y,jl(Y,G),ee);Yl(Y,G)}return null}function q(Y,G,ee,me){var Ve=G!==null?G.key:null;if(typeof ee=="string"&&ee!==""||typeof ee=="number"||typeof ee=="bigint")return Ve!==null?null:E(Y,G,""+ee,me);if(typeof ee=="object"&&ee!==null){switch(ee.$$typeof){case z:return ee.key===Ve?I(Y,G,ee,me):null;case U:return ee.key===Ve?K(Y,G,ee,me):null;case Se:return ee=Ar(ee),q(Y,G,ee,me)}if(Ae(ee)||ue(ee))return Ve!==null?null:ae(Y,G,ee,me,null);if(typeof ee.then=="function")return q(Y,G,ql(ee),me);if(ee.$$typeof===pe)return q(Y,G,jl(Y,ee),me);Yl(Y,ee)}return null}function ne(Y,G,ee,me,Ve){if(typeof me=="string"&&me!==""||typeof me=="number"||typeof me=="bigint")return Y=Y.get(ee)||null,E(G,Y,""+me,Ve);if(typeof me=="object"&&me!==null){switch(me.$$typeof){case z:return Y=Y.get(me.key===null?ee:me.key)||null,I(G,Y,me,Ve);case U:return Y=Y.get(me.key===null?ee:me.key)||null,K(G,Y,me,Ve);case Se:return me=Ar(me),ne(Y,G,ee,me,Ve)}if(Ae(me)||ue(me))return Y=Y.get(ee)||null,ae(G,Y,me,Ve,null);if(typeof me.then=="function")return ne(Y,G,ee,ql(me),Ve);if(me.$$typeof===pe)return ne(Y,G,ee,jl(G,me),Ve);Yl(G,me)}return null}function Oe(Y,G,ee,me){for(var Ve=null,Ct=null,$e=G,rt=G=0,hn=null;$e!==null&&rt<ee.length;rt++){$e.index>rt?(hn=$e,$e=null):hn=$e.sibling;var Ut=q(Y,$e,ee[rt],me);if(Ut===null){$e===null&&($e=hn);break}e&&$e&&Ut.alternate===null&&t(Y,$e),G=u(Ut,G,rt),Ct===null?Ve=Ut:Ct.sibling=Ut,Ct=Ut,$e=hn}if(rt===ee.length)return i(Y,$e),_t&&la(Y,rt),Ve;if($e===null){for(;rt<ee.length;rt++)$e=ge(Y,ee[rt],me),$e!==null&&(G=u($e,G,rt),Ct===null?Ve=$e:Ct.sibling=$e,Ct=$e);return _t&&la(Y,rt),Ve}for($e=r($e);rt<ee.length;rt++)hn=ne($e,Y,rt,ee[rt],me),hn!==null&&(e&&(Ut=hn.alternate,Ut!==null&&$e.delete(Ut.key===null?rt:Ut.key)),G=u(hn,G,rt),Ct===null?Ve=hn:Ct.sibling=hn,Ct=hn);return e&&$e.forEach(function(tr){return t(Y,tr)}),_t&&la(Y,rt),Ve}function We(Y,G,ee,me){if(ee==null)throw Error(s(151));for(var Ve=null,Ct=null,$e=G,rt=G=0,hn=null,Ut=ee.next();$e!==null&&!Ut.done;rt++,Ut=ee.next()){$e.index>rt?(hn=$e,$e=null):hn=$e.sibling;var tr=q(Y,$e,Ut.value,me);if(tr===null){$e===null&&($e=hn);break}e&&$e&&tr.alternate===null&&t(Y,$e),G=u(tr,G,rt),Ct===null?Ve=tr:Ct.sibling=tr,Ct=tr,$e=hn}if(Ut.done)return i(Y,$e),_t&&la(Y,rt),Ve;if($e===null){for(;!Ut.done;rt++,Ut=ee.next())Ut=ge(Y,Ut.value,me),Ut!==null&&(G=u(Ut,G,rt),Ct===null?Ve=Ut:Ct.sibling=Ut,Ct=Ut);return _t&&la(Y,rt),Ve}for($e=r($e);!Ut.done;rt++,Ut=ee.next())Ut=ne($e,Y,rt,Ut.value,me),Ut!==null&&(e&&(hn=Ut.alternate,hn!==null&&$e.delete(hn.key===null?rt:hn.key)),G=u(Ut,G,rt),Ct===null?Ve=Ut:Ct.sibling=Ut,Ct=Ut);return e&&$e.forEach(function(FS){return t(Y,FS)}),_t&&la(Y,rt),Ve}function pt(Y,G,ee,me){if(typeof ee=="object"&&ee!==null&&ee.type===V&&ee.key===null&&ee.props.ref===void 0&&(ee=ee.props.children),typeof ee=="object"&&ee!==null){switch(ee.$$typeof){case z:e:{for(var Ve=ee.key;G!==null;){if(G.key===Ve){if(Ve=ee.type,Ve===V){if(G.tag===7){i(Y,G.sibling),me=l(G,ee.props.children),Pa(me,ee),me.return=Y,Y=me;break e}}else if(G.elementType===Ve||typeof Ve=="object"&&Ve!==null&&Ve.$$typeof===Se&&Ar(Ve)===G.type){i(Y,G.sibling),me=l(G,ee.props),Pa(me,ee),me.return=Y,Y=me;break e}i(Y,G);break}else t(Y,G);G=G.sibling}ee.type===V?(me=xr(ee.props.children,Y.mode,me,ee.key),Pa(me,ee),me.return=Y,Y=me):(me=Il(ee.type,ee.key,ee.props,null,Y.mode,me),Pa(me,ee),me.return=Y,Y=me)}return _(Y);case U:e:{for(Ve=ee.key;G!==null;){if(G.key===Ve)if(G.tag===4&&G.stateNode.containerInfo===ee.containerInfo&&G.stateNode.implementation===ee.implementation){i(Y,G.sibling),me=l(G,ee.children||[]),me.return=Y,Y=me;break e}else{i(Y,G);break}else t(Y,G);G=G.sibling}me=sf(ee,Y.mode,me),me.return=Y,Y=me}return _(Y);case Se:return ee=Ar(ee),pt(Y,G,ee,me)}if(Ae(ee))return Oe(Y,G,ee,me);if(ue(ee)){if(Ve=ue(ee),typeof Ve!="function")throw Error(s(150));return ee=Ve.call(ee),We(Y,G,ee,me)}if(typeof ee.then=="function")return pt(Y,G,ql(ee),me);if(ee.$$typeof===pe)return pt(Y,G,jl(Y,ee),me);Yl(Y,ee)}return typeof ee=="string"&&ee!==""||typeof ee=="number"||typeof ee=="bigint"?(ee=""+ee,G!==null&&G.tag===6?(i(Y,G.sibling),me=l(G,ee),me.return=Y,Y=me):(i(Y,G),me=rf(ee,Y.mode,me),me.return=Y,Y=me),_(Y)):i(Y,G)}return function(Y,G,ee,me){try{Ao=0;var Ve=pt(Y,G,ee,me);return fs=null,Ve}catch($e){if($e===us||$e===Xl)throw $e;var Ct=kn(29,$e,null,Y.mode);return Ct.lanes=me,Ct.return=Y,Ct}finally{}}}var Rr=Wm(!0),qm=Wm(!1),Ia=!1;function gf(e){e.updateQueue={baseState:e.memoizedState,firstBaseUpdate:null,lastBaseUpdate:null,shared:{pending:null,lanes:0,hiddenCallbacks:null},callbacks:null}}function vf(e,t){e=e.updateQueue,t.updateQueue===e&&(t.updateQueue={baseState:e.baseState,firstBaseUpdate:e.firstBaseUpdate,lastBaseUpdate:e.lastBaseUpdate,shared:e.shared,callbacks:null})}function Ba(e){return{lane:e,tag:0,payload:null,callback:null,next:null}}function Fa(e,t,i){var r=e.updateQueue;if(r===null)return null;if(r=r.shared,(Pt&2)!==0){var l=r.pending;return l===null?t.next=t:(t.next=l.next,l.next=t),r.pending=t,t=Pl(e),Dm(e,null,i),t}return zl(e,r,t,i),Pl(e)}function Co(e,t,i){if(t=t.updateQueue,t!==null&&(t=t.shared,(i&4194048)!==0)){var r=t.lanes;r&=e.pendingLanes,i|=r,t.lanes=i,R(e,i)}}function _f(e,t){var i=e.updateQueue,r=e.alternate;if(r!==null&&(r=r.updateQueue,i===r)){var l=null,u=null;if(i=i.firstBaseUpdate,i!==null){do{var _={lane:i.lane,tag:i.tag,payload:i.payload,callback:null,next:null};u===null?l=u=_:u=u.next=_,i=i.next}while(i!==null);u===null?l=u=t:u=u.next=t}else l=u=t;i={baseState:r.baseState,firstBaseUpdate:l,lastBaseUpdate:u,shared:r.shared,callbacks:r.callbacks},e.updateQueue=i;return}e=i.lastBaseUpdate,e===null?i.firstBaseUpdate=t:e.next=t,i.lastBaseUpdate=t}var xf=!1;function Ro(){if(xf){var e=cs;if(e!==null)throw e}}function wo(e,t,i,r){xf=!1;var l=e.updateQueue;Ia=!1;var u=l.firstBaseUpdate,_=l.lastBaseUpdate,E=l.shared.pending;if(E!==null){l.shared.pending=null;var I=E,K=I.next;I.next=null,_===null?u=K:_.next=K,_=I;var ae=e.alternate;ae!==null&&(ae=ae.updateQueue,E=ae.lastBaseUpdate,E!==_&&(E===null?ae.firstBaseUpdate=K:E.next=K,ae.lastBaseUpdate=I))}if(u!==null){var ge=l.baseState;_=0,ae=K=I=null,E=u;do{var q=E.lane&-536870913,ne=q!==E.lane;if(ne?(At&q)===q:(r&q)===q){q!==0&&q===Er&&(xf=!0),ae!==null&&(ae=ae.next={lane:0,tag:E.tag,payload:E.payload,callback:null,next:null});e:{var Oe=e,We=E;q=t;var pt=i;switch(We.tag){case 1:if(Oe=We.payload,typeof Oe=="function"){ge=Oe.call(pt,ge,q);break e}ge=Oe;break e;case 3:Oe.flags=Oe.flags&-65537|128;case 0:if(Oe=We.payload,q=typeof Oe=="function"?Oe.call(pt,ge,q):Oe,q==null)break e;ge=B({},ge,q);break e;case 2:Ia=!0}}q=E.callback,q!==null&&(e.flags|=64,ne&&(e.flags|=8192),ne=l.callbacks,ne===null?l.callbacks=[q]:ne.push(q))}else ne={lane:q,tag:E.tag,payload:E.payload,callback:E.callback,next:null},ae===null?(K=ae=ne,I=ge):ae=ae.next=ne,_|=q;if(E=E.next,E===null){if(E=l.shared.pending,E===null)break;ne=E,E=ne.next,ne.next=null,l.lastBaseUpdate=ne,l.shared.pending=null}}while(!0);ae===null&&(I=ge),l.baseState=I,l.firstBaseUpdate=K,l.lastBaseUpdate=ae,u===null&&(l.shared.lanes=0),Wa|=_,e.lanes=_,e.memoizedState=ge}}function Ym(e,t){if(typeof e!="function")throw Error(s(191,e));e.call(t)}function Zm(e,t){var i=e.callbacks;if(i!==null)for(e.callbacks=null,e=0;e<i.length;e++)Ym(i[e],t)}var Ha=ke(null),Zl=ke(0);function Km(e,t){e=ma,Le(Zl,e),Le(Ha,t),ma=e|t.baseLanes}function yf(){Le(Zl,ma),Le(Ha,Ha.current)}function Sf(){ma=Zl.current,qe(Ha),qe(Zl)}var wn=ke(null),Pn=null;function Ga(e){var t=e.alternate;Le(Dn,Dn.current&1),Le(wn,e),Pn===null&&(t===null||Ha.current!==null||t.memoizedState!==null)&&(Pn=e)}function Mf(e){Le(Dn,Dn.current),Le(wn,e),Pn===null&&(Pn=e)}function Qm(e){e.tag===22?(Le(Dn,Dn.current),Le(wn,e),Pn===null&&(Pn=e)):Va()}function Va(){Le(Dn,Dn.current),Le(wn,wn.current)}function ni(e){qe(wn),Pn===e&&(Pn=null),qe(Dn)}var Dn=ke(0);function Do(e,t){Le(wn,wn.current),Le(Dn,t)}function bf(e){qe(Dn),qe(wn),Pn===e&&(Pn=null)}function Kl(e){for(var t=e;t!==null;){if(t.tag===13){var i=t.memoizedState;if(i!==null&&(i=i.dehydrated,i===null||Xd(i)||Wd(i)))return t}else if(t.tag===19&&t.memoizedProps.revealOrder!=="independent"){if((t.flags&128)!==0)return t}else if(t.child!==null){t.child.return=t,t=t.child;continue}if(t===e)break;for(;t.sibling===null;){if(t.return===null||t.return===e)return null;t=t.return}t.sibling.return=t.return,t=t.sibling}return null}var fa=0,ht=null,Vt=null,fn=null,Ql=!1,ds=!1,wr=!1,Jl=0,Uo=0,hs=null,s1=0;function an(){throw Error(s(321))}function Ef(e,t){if(t===null)return!1;for(var i=0;i<t.length&&i<e.length;i++)if(!ti(e[i],t[i]))return!1;return!0}function Tf(e,t,i,r,l,u){return fa=u,ht=t,t.memoizedState=null,t.updateQueue=null,t.lanes=0,Ee.H=e===null||e.memoizedState===null?Og:zg,wr=!1,u=i(r,l),wr=!1,ds&&(u=$m(t,i,r,l)),Jm(e),u}function Jm(e){Ee.H=rc;var t=Vt!==null&&Vt.next!==null;if(fa=0,fn=Vt=ht=null,Ql=!1,Uo=0,hs=null,t)throw Error(s(300));e===null||dn||(e=e.dependencies,e!==null&&Vl(e)&&(dn=!0))}function $m(e,t,i,r){ht=e;var l=0;do{if(ds&&(hs=null),Uo=0,ds=!1,25<=l)throw Error(s(301));if(l+=1,fn=Vt=null,e.updateQueue!=null){var u=e.updateQueue;u.lastEffect=null,u.events=null,u.stores=null,u.memoCache!=null&&(u.memoCache.index=0)}Ee.H=p1,u=t(i,r)}while(ds);return u}function o1(){var e=Ee.H,t=e.useState()[0];return t=typeof t.then=="function"?No(t):t,e=e.useState()[0],(Vt!==null?Vt.memoizedState:null)!==e&&(ht.flags|=1024),t}function Af(){var e=Jl!==0;return Jl=0,e}function Cf(e,t,i){t.updateQueue=e.updateQueue,t.flags&=-2053,e.lanes&=~i}function Rf(e){if(Ql){for(e=e.memoizedState;e!==null;){var t=e.queue;t!==null&&(t.pending=null),e=e.next}Ql=!1}fa=0,fn=Vt=ht=null,ds=!1,Uo=Jl=0,hs=null}function Hn(){var e={memoizedState:null,baseState:null,baseQueue:null,queue:null,next:null};return fn===null?ht.memoizedState=fn=e:fn=fn.next=e,fn}function sn(){if(Vt===null){var e=ht.alternate;e=e!==null?e.memoizedState:null}else e=Vt.next;var t=fn===null?ht.memoizedState:fn.next;if(t!==null)fn=t,Vt=e;else{if(e===null)throw ht.alternate===null?Error(s(467)):Error(s(310));Vt=e,e={memoizedState:Vt.memoizedState,baseState:Vt.baseState,baseQueue:Vt.baseQueue,queue:Vt.queue,next:null},fn===null?ht.memoizedState=fn=e:fn=fn.next=e}return fn}function $l(){return{lastEffect:null,events:null,stores:null,memoCache:null}}function No(e){var t=Uo;return Uo+=1,hs===null&&(hs=[]),e=jm(hs,e,t),t=ht,(fn===null?t.memoizedState:fn.next)===null&&(t=t.alternate,Ee.H=t===null||t.memoizedState===null?Og:zg),e}function ec(e){if(e!==null&&typeof e=="object"){if(typeof e.then=="function")return No(e);if(e.$$typeof===Z)return;if(e.$$typeof===pe)return Rn(e)}throw Error(s(438,String(e)))}function wf(e){var t=null,i=ht.updateQueue;if(i!==null&&(t=i.memoCache),t==null){var r=ht.alternate;r!==null&&(r=r.updateQueue,r!==null&&(r=r.memoCache,r!=null&&(t={data:r.data.map(function(l){return l.slice()}),index:0})))}if(t==null&&(t={data:[],index:0}),i===null&&(i=$l(),ht.updateQueue=i),i.memoCache=t,i=t.data[t.index],i===void 0)for(i=t.data[t.index]=Array(e),r=0;r<e;r++)i[r]=ft;return t.index++,i}function da(e,t){return typeof t=="function"?t(e):t}function tc(e){var t=sn();return Df(t,Vt,e)}function Df(e,t,i){var r=e.queue;if(r===null)throw Error(s(311));r.lastRenderedReducer=i;var l=e.baseQueue,u=r.pending;if(u!==null){if(l!==null){var _=l.next;l.next=u.next,u.next=_}t.baseQueue=l=u,r.pending=null}if(u=e.baseState,l===null)e.memoizedState=u;else{t=l.next;var E=_=null,I=null,K=t,ae=!1;do{var ge=K.lane&-536870913;if(ge!==K.lane?(At&ge)===ge:(fa&ge)===ge){var q=K.revertLane;if(q===0)I!==null&&(I=I.next={lane:0,revertLane:0,gesture:null,action:K.action,hasEagerState:K.hasEagerState,eagerState:K.eagerState,next:null}),ge===Er&&(ae=!0);else if((fa&q)===q){K=K.next,q===Er&&(ae=!0);continue}else ge={lane:0,revertLane:K.revertLane,gesture:null,action:K.action,hasEagerState:K.hasEagerState,eagerState:K.eagerState,next:null},I===null?(E=I=ge,_=u):I=I.next=ge,ht.lanes|=q,Wa|=q;ge=K.action,wr&&i(u,ge),u=K.hasEagerState?K.eagerState:i(u,ge)}else q={lane:ge,revertLane:K.revertLane,gesture:K.gesture,action:K.action,hasEagerState:K.hasEagerState,eagerState:K.eagerState,next:null},I===null?(E=I=q,_=u):I=I.next=q,ht.lanes|=ge,Wa|=ge;K=K.next}while(K!==null&&K!==t);if(I===null?_=u:I.next=E,!ti(u,e.memoizedState)&&(dn=!0,ae&&(i=cs,i!==null)))throw i;e.memoizedState=u,e.baseState=_,e.baseQueue=I,r.lastRenderedState=u}return l===null&&(r.lanes=0),[e.memoizedState,r.dispatch]}function Uf(e){var t=sn(),i=t.queue;if(i===null)throw Error(s(311));i.lastRenderedReducer=e;var r=i.dispatch,l=i.pending,u=t.memoizedState;if(l!==null){i.pending=null;var _=l=l.next;do u=e(u,_.action),_=_.next;while(_!==l);ti(u,t.memoizedState)||(dn=!0),t.memoizedState=u,t.baseQueue===null&&(t.baseState=u),i.lastRenderedState=u}return[u,r]}function eg(e,t,i){var r=ht,l=sn(),u=_t;if(u){if(i===void 0)throw Error(s(407));i=i()}else i=t();var _=!ti((Vt||l).memoizedState,i);if(_&&(l.memoizedState=i,dn=!0),l=l.queue,Of(ig.bind(null,r,l,e),[e]),e=l.getSnapshot!==t||_||fn!==null&&(fn.memoizedState.tag&1)!==0,ps(e?9:8,{destroy:void 0},ng.bind(null,r,l,i,t),null),e){if(r.flags|=2048,qt===null)throw Error(s(349));u||(fa&127)!==0||tg(r,t,i)}return i}function tg(e,t,i){e.flags|=16384,e={getSnapshot:t,value:i},t=ht.updateQueue,t===null?(t=$l(),ht.updateQueue=t,t.stores=[e]):(i=t.stores,i===null?t.stores=[e]:i.push(e))}function ng(e,t,i,r){t.value=i,t.getSnapshot=r,ag(t)&&rg(e)}function ig(e,t,i){return i(function(){ag(t)&&rg(e)})}function ag(e){var t=e.getSnapshot;e=e.value;try{var i=t();return!ti(e,i)}catch{return!0}}function rg(e){var t=_r(e,2);t!==null&&Yn(t,e,2)}function Nf(e){var t=Hn();if(typeof e=="function"){var i=e;if(e=i(),wr){yn(!0);try{i()}finally{yn(!1)}}}return t.memoizedState=t.baseState=e,t.queue={pending:null,lanes:0,dispatch:null,lastRenderedReducer:da,lastRenderedState:e},t}function sg(e,t,i,r){return e.baseState=i,Df(e,Vt,typeof r=="function"?r:da)}function l1(e,t,i,r,l){if(ac(e))throw Error(s(485));if(e=t.action,e!==null){var u={payload:l,action:e,next:null,isTransition:!0,status:"pending",value:null,reason:null,listeners:[],then:function(_){u.listeners.push(_)}};Ee.T!==null?i(!0):u.isTransition=!1,r(u),i=t.pending,i===null?(u.next=t.pending=u,og(t,u)):(u.next=i.next,t.pending=i.next=u)}}function og(e,t){var i=t.action,r=t.payload,l=e.state;if(t.isTransition){var u=Ee.T,_={};_.types=u!==null?u.types:null,Ee.T=_;try{var E=i(l,r),I=Ee.S;I!==null&&I(_,E),lg(e,t,E)}catch(K){Lf(e,t,K)}finally{u!==null&&_.types!==null&&(u.types=_.types),Ee.T=u}}else try{u=i(l,r),lg(e,t,u)}catch(K){Lf(e,t,K)}}function lg(e,t,i){i!==null&&typeof i=="object"&&typeof i.then=="function"?i.then(function(r){cg(e,t,r)},function(r){return Lf(e,t,r)}):cg(e,t,i)}function cg(e,t,i){t.status="fulfilled",t.value=i,ug(t),e.state=i,t=e.pending,t!==null&&(i=t.next,i===t?e.pending=null:(i=i.next,t.next=i,og(e,i)))}function Lf(e,t,i){var r=e.pending;if(e.pending=null,r!==null){r=r.next;do t.status="rejected",t.reason=i,ug(t),t=t.next;while(t!==r)}e.action=null}function ug(e){e=e.listeners;for(var t=0;t<e.length;t++)(0,e[t])()}function fg(e,t){return t}function dg(e,t){if(_t){var i=qt.formState;if(i!==null){e:{var r=ht;if(_t){if(Zt){t:{for(var l=Zt,u=mi;l.nodeType!==8;){if(!u){l=null;break t}if(l=vi(l.nextSibling),l===null){l=null;break t}}u=l.data,l=u==="F!"||u==="F"?l:null}if(l){Zt=vi(l.nextSibling),r=l.data==="F!";break e}}Oa(r)}r=!1}r&&(t=i[0])}}return i=Hn(),i.memoizedState=i.baseState=t,r={pending:null,lanes:0,dispatch:null,lastRenderedReducer:fg,lastRenderedState:t},i.queue=r,i=Ug.bind(null,ht,r),r.dispatch=i,r=Nf(!1),u=Ff.bind(null,ht,!1,r.queue),r=Hn(),l={state:t,dispatch:null,action:e,pending:null},r.queue=l,i=l1.bind(null,ht,l,u,i),l.dispatch=i,r.memoizedState=e,[t,i,!1]}function hg(e){var t=sn();return pg(t,Vt,e)}function pg(e,t,i){if(t=Df(e,t,fg)[0],e=tc(da)[0],typeof t=="object"&&t!==null&&typeof t.then=="function")try{var r=No(t)}catch(_){throw _===us?Xl:_}else r=t;t=sn();var l=t.queue,u=l.dispatch;return i!==t.memoizedState&&(ht.flags|=2048,ps(9,{destroy:void 0},c1.bind(null,l,i),null)),[r,u,e]}function c1(e,t){e.action=t}function mg(e){var t=sn(),i=Vt;if(i!==null)return pg(t,i,e);sn(),t=t.memoizedState,i=sn();var r=i.queue.dispatch;return i.memoizedState=e,[t,r,!1]}function ps(e,t,i,r){return e={tag:e,create:i,deps:r,inst:t,next:null},t=ht.updateQueue,t===null&&(t=$l(),ht.updateQueue=t),i=t.lastEffect,i===null?t.lastEffect=e.next=e:(r=i.next,i.next=e,e.next=r,t.lastEffect=e),e}function gg(){return sn().memoizedState}function nc(e,t,i,r){var l=Hn();ht.flags|=e,l.memoizedState=ps(1|t,{destroy:void 0},i,r===void 0?null:r)}function ic(e,t,i,r){var l=sn();r=r===void 0?null:r;var u=l.memoizedState.inst;Vt!==null&&r!==null&&Ef(r,Vt.memoizedState.deps)?l.memoizedState=ps(t,u,i,r):(ht.flags|=e,l.memoizedState=ps(1|t,u,i,r))}function vg(e,t){nc(8390656,8,e,t)}function Of(e,t){ic(2048,8,e,t)}function u1(e){ht.flags|=4;var t=ht.updateQueue;if(t===null)t=$l(),ht.updateQueue=t,t.events=[e];else{var i=t.events;i===null?t.events=[e]:i.push(e)}}function _g(e){var t=sn().memoizedState;return u1({ref:t,nextImpl:e}),function(){if((Pt&2)!==0)throw Error(s(440));return t.impl.apply(void 0,arguments)}}function xg(e,t){return ic(4,2,e,t)}function yg(e,t){return ic(4,4,e,t)}function Sg(e,t){if(typeof t=="function"){e=e();var i=t(e);return function(){typeof i=="function"?i():t(null)}}if(t!=null)return e=e(),t.current=e,function(){t.current=null}}function Mg(e,t,i){i=i!=null?i.concat([e]):null,ic(4,4,Sg.bind(null,t,e),i)}function zf(){}function bg(e,t){var i=sn();t=t===void 0?null:t;var r=i.memoizedState;return t!==null&&Ef(t,r[1])?r[0]:(i.memoizedState=[e,t],e)}function Eg(e,t){var i=sn();t=t===void 0?null:t;var r=i.memoizedState;if(t!==null&&Ef(t,r[1]))return r[0];if(r=e(),wr){yn(!0);try{e()}finally{yn(!1)}}return i.memoizedState=[r,t],r}function Pf(e,t,i){return i===void 0||(fa&1073741824)!==0&&(At&261930)===0?e.memoizedState=t:(e.memoizedState=i,e=O0(),ht.lanes|=e,Wa|=e,i)}function Tg(e,t,i,r){return ti(i,t)?i:Ha.current!==null?(e=Pf(e,i,r),ti(e,t)||(dn=!0),e):(fa&106)===0||(fa&1073741824)!==0&&(At&261930)===0?(dn=!0,e.memoizedState=i):(e=O0(),ht.lanes|=e,Wa|=e,t)}function Ag(e,t,i,r,l){var u=F.p;F.p=u!==0&&8>u?u:8;var _=Ee.T,E={};E.types=_!==null?_.types:null,Ee.T=E,Ff(e,!1,t,i);try{var I=l(),K=Ee.S;if(K!==null&&K(E,I),I!==null&&typeof I=="object"&&typeof I.then=="function"){var ae=r1(I,r);Lo(e,t,ae,si(e))}else Lo(e,t,r,si(e))}catch(ge){Lo(e,t,{then:function(){},status:"rejected",reason:ge},si())}finally{F.p=u,_!==null&&E.types!==null&&(_.types=E.types),Ee.T=_}}function f1(){}function If(e,t,i,r){if(e.tag!==5)throw Error(s(476));var l=Cg(e).queue;Ag(e,l,t,te,i===null?f1:function(){return Rg(e),i(r)})}function Cg(e){var t=e.memoizedState;if(t!==null)return t;t={memoizedState:te,baseState:te,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:da,lastRenderedState:te},next:null};var i={};return t.next={memoizedState:i,baseState:i,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:da,lastRenderedState:i},next:null},e.memoizedState=t,e=e.alternate,e!==null&&(e.memoizedState=t),t}function Rg(e){var t=Cg(e);t.next===null&&(t=e.alternate.memoizedState),Lo(e,t.next.queue,{},si())}function Bf(){return Rn(Ls)}function wg(){return sn().memoizedState}function Dg(){return sn().memoizedState}function d1(e){for(var t=e.return;t!==null;){switch(t.tag){case 24:case 3:var i=si();e=Ba(i);var r=Fa(t,e,i);r!==null&&(Yn(r,t,i),Co(r,t,i)),t={cache:df()},e.payload=t;return}t=t.return}}function h1(e,t,i){var r=si();i={lane:r,revertLane:0,gesture:null,action:i,hasEagerState:!1,eagerState:null,next:null},ac(e)?Ng(t,i):(i=nf(e,t,i,r),i!==null&&(Yn(i,e,r),Lg(i,t,r)))}function Ug(e,t,i){var r=si();Lo(e,t,i,r)}function Lo(e,t,i,r){var l={lane:r,revertLane:0,gesture:null,action:i,hasEagerState:!1,eagerState:null,next:null};if(ac(e))Ng(t,l);else{var u=e.alternate;if(e.lanes===0&&(u===null||u.lanes===0)&&(u=t.lastRenderedReducer,u!==null))try{var _=t.lastRenderedState,E=u(_,i);if(l.hasEagerState=!0,l.eagerState=E,ti(E,_))return zl(e,t,l,0),qt===null&&Ol(),!1}catch{}finally{}if(i=nf(e,t,l,r),i!==null)return Yn(i,e,r),Lg(i,t,r),!0}return!1}function Ff(e,t,i,r){if(r={lane:2,revertLane:wd(),gesture:null,action:r,hasEagerState:!1,eagerState:null,next:null},ac(e)){if(t)throw Error(s(479))}else t=nf(e,i,r,2),t!==null&&Yn(t,e,2)}function ac(e){var t=e.alternate;return e===ht||t!==null&&t===ht}function Ng(e,t){ds=Ql=!0;var i=e.pending;i===null?t.next=t:(t.next=i.next,i.next=t),e.pending=t}function Lg(e,t,i){if((i&4194048)!==0){var r=t.lanes;r&=e.pendingLanes,i|=r,t.lanes=i,R(e,i)}}var rc={readContext:Rn,use:ec,useCallback:an,useContext:an,useEffect:an,useImperativeHandle:an,useLayoutEffect:an,useInsertionEffect:an,useMemo:an,useReducer:an,useRef:an,useState:an,useDebugValue:an,useDeferredValue:an,useTransition:an,useSyncExternalStore:an,useId:an,useHostTransitionStatus:an,useFormState:an,useActionState:an,useOptimistic:an,useMemoCache:an,useCacheRefresh:an,useEffectEvent:an},Og={readContext:Rn,use:ec,useCallback:function(e,t){return Hn().memoizedState=[e,t===void 0?null:t],e},useContext:Rn,useEffect:vg,useImperativeHandle:function(e,t,i){i=i!=null?i.concat([e]):null,nc(4194308,4,Sg.bind(null,t,e),i)},useLayoutEffect:function(e,t){return nc(4194308,4,e,t)},useInsertionEffect:function(e,t){nc(4,2,e,t)},useMemo:function(e,t){var i=Hn();t=t===void 0?null:t;var r=e();if(wr){yn(!0);try{e()}finally{yn(!1)}}return i.memoizedState=[r,t],r},useReducer:function(e,t,i){var r=Hn();if(i!==void 0){var l=i(t);if(wr){yn(!0);try{i(t)}finally{yn(!1)}}}else l=t;return r.memoizedState=r.baseState=l,e={pending:null,lanes:0,dispatch:null,lastRenderedReducer:e,lastRenderedState:l},r.queue=e,e=e.dispatch=h1.bind(null,ht,e),[r.memoizedState,e]},useRef:function(e){var t=Hn();return e={current:e},t.memoizedState=e},useState:function(e){e=Nf(e);var t=e.queue,i=Ug.bind(null,ht,t);return t.dispatch=i,[e.memoizedState,i]},useDebugValue:zf,useDeferredValue:function(e,t){var i=Hn();return Pf(i,e,t)},useTransition:function(){var e=Nf(!1);return e=Ag.bind(null,ht,e.queue,!0,!1),Hn().memoizedState=e,[!1,e]},useSyncExternalStore:function(e,t,i){var r=ht,l=Hn();if(_t){if(i===void 0)throw Error(s(407));i=i()}else{if(i=t(),qt===null)throw Error(s(349));(At&127)!==0||tg(r,t,i)}l.memoizedState=i;var u={value:i,getSnapshot:t};return l.queue=u,vg(ig.bind(null,r,u,e),[e]),r.flags|=2048,ps(9,{destroy:void 0},ng.bind(null,r,u,i,t),null),i},useId:function(){var e=Hn(),t=qt.identifierPrefix;if(_t){var i=Fi,r=Bi;i=(r&~(1<<32-On(r)-1)).toString(32)+i,t="_"+t+"R_"+i,i=Jl++,0<i&&(t+="H"+i.toString(32)),t+="_"}else i=s1++,t="_"+t+"r_"+i.toString(32)+"_";return e.memoizedState=t},useHostTransitionStatus:Bf,useFormState:dg,useActionState:dg,useOptimistic:function(e){var t=Hn();t.memoizedState=t.baseState=e;var i={pending:null,lanes:0,dispatch:null,lastRenderedReducer:null,lastRenderedState:null};return t.queue=i,t=Ff.bind(null,ht,!0,i),i.dispatch=t,[e,t]},useMemoCache:wf,useCacheRefresh:function(){return Hn().memoizedState=d1.bind(null,ht)},useEffectEvent:function(e){var t=Hn(),i={impl:e};return t.memoizedState=i,function(){if((Pt&2)!==0)throw Error(s(440));return i.impl.apply(void 0,arguments)}}},zg={readContext:Rn,use:ec,useCallback:bg,useContext:Rn,useEffect:Of,useImperativeHandle:Mg,useInsertionEffect:xg,useLayoutEffect:yg,useMemo:Eg,useReducer:tc,useRef:gg,useState:function(){return tc(da)},useDebugValue:zf,useDeferredValue:function(e,t){var i=sn();return Tg(i,Vt.memoizedState,e,t)},useTransition:function(){var e=tc(da)[0],t=sn().memoizedState;return[typeof e=="boolean"?e:No(e),t]},useSyncExternalStore:eg,useId:wg,useHostTransitionStatus:Bf,useFormState:hg,useActionState:hg,useOptimistic:function(e,t){var i=sn();return sg(i,Vt,e,t)},useMemoCache:wf,useCacheRefresh:Dg,useEffectEvent:_g},p1={readContext:Rn,use:ec,useCallback:bg,useContext:Rn,useEffect:Of,useImperativeHandle:Mg,useInsertionEffect:xg,useLayoutEffect:yg,useMemo:Eg,useReducer:Uf,useRef:gg,useState:function(){return Uf(da)},useDebugValue:zf,useDeferredValue:function(e,t){var i=sn();return Vt===null?Pf(i,e,t):Tg(i,Vt.memoizedState,e,t)},useTransition:function(){var e=Uf(da)[0],t=sn().memoizedState;return[typeof e=="boolean"?e:No(e),t]},useSyncExternalStore:eg,useId:wg,useHostTransitionStatus:Bf,useFormState:mg,useActionState:mg,useOptimistic:function(e,t){var i=sn();return Vt!==null?sg(i,Vt,e,t):(i.baseState=e,[e,i.queue.dispatch])},useMemoCache:wf,useCacheRefresh:Dg,useEffectEvent:_g};function Hf(e,t,i,r){t=e.memoizedState,i=i(r,t),i=i==null?t:B({},t,i),e.memoizedState=i,e.lanes===0&&(e.updateQueue.baseState=i)}var Gf={enqueueSetState:function(e,t,i){e=e._reactInternals;var r=si(),l=Ba(r);l.payload=t,i!=null&&(l.callback=i),t=Fa(e,l,r),t!==null&&(Yn(t,e,r),Co(t,e,r))},enqueueReplaceState:function(e,t,i){e=e._reactInternals;var r=si(),l=Ba(r);l.tag=1,l.payload=t,i!=null&&(l.callback=i),t=Fa(e,l,r),t!==null&&(Yn(t,e,r),Co(t,e,r))},enqueueForceUpdate:function(e,t){e=e._reactInternals;var i=si(),r=Ba(i);r.tag=2,t!=null&&(r.callback=t),t=Fa(e,r,i),t!==null&&(Yn(t,e,i),Co(t,e,i))}};function Pg(e,t,i,r,l,u,_){return e=e.stateNode,typeof e.shouldComponentUpdate=="function"?e.shouldComponentUpdate(r,u,_):t.prototype&&t.prototype.isPureReactComponent?!xo(i,r)||!xo(l,u):!0}function Ig(e,t,i,r){e=t.state,typeof t.componentWillReceiveProps=="function"&&t.componentWillReceiveProps(i,r),typeof t.UNSAFE_componentWillReceiveProps=="function"&&t.UNSAFE_componentWillReceiveProps(i,r),t.state!==e&&Gf.enqueueReplaceState(t,t.state,null)}function Dr(e,t){var i=t;if("ref"in t){i={};for(var r in t)r!=="ref"&&(i[r]=t[r])}if(e=e.defaultProps){i===t&&(i=B({},i));for(var l in e)i[l]===void 0&&(i[l]=e[l])}return i}function Bg(e){Ll(e)}function Fg(e){console.error(e)}function Hg(e){Ll(e)}function sc(e,t){try{var i=e.onUncaughtError;i(t.value,{componentStack:t.stack})}catch(r){setTimeout(function(){throw r})}}function Gg(e,t,i){try{var r=e.onCaughtError;r(i.value,{componentStack:i.stack,errorBoundary:t.tag===1?t.stateNode:null})}catch(l){setTimeout(function(){throw l})}}function Vf(e,t,i){return i=Ba(i),i.tag=3,i.payload={element:null},i.callback=function(){sc(e,t)},i}function Vg(e){return e=Ba(e),e.tag=3,e}function jg(e,t,i,r){var l=i.type.getDerivedStateFromError;if(typeof l=="function"){var u=r.value;e.payload=function(){return l(u)},e.callback=function(){Gg(t,i,r)}}var _=i.stateNode;_!==null&&typeof _.componentDidCatch=="function"&&(e.callback=function(){Gg(t,i,r),typeof l!="function"&&(qa===null?qa=new Set([this]):qa.add(this));var E=r.stack;this.componentDidCatch(r.value,{componentStack:E!==null?E:""})})}function m1(e,t,i,r,l){if(i.flags|=32768,r!==null&&typeof r=="object"&&typeof r.then=="function"){if(t=i.alternate,t!==null&&Mr(t,i,l,!0),i=wn.current,i!==null){switch(i.tag){case 31:case 13:case 19:return Pn===null?Cc():i.alternate===null&&rn===0&&(rn=3),i.flags&=-257,i.flags|=65536,i.lanes=l,r===Wl?i.flags|=16384:(t=i.updateQueue,t===null?i.updateQueue=new Set([r]):t.add(r),Ad(e,r,l)),!1;case 22:return i.flags|=65536,r===Wl?i.flags|=16384:(t=i.updateQueue,t===null?(t={transitions:null,markerInstances:null,retryQueue:new Set([r])},i.updateQueue=t):(i=t.retryQueue,i===null?t.retryQueue=new Set([r]):i.add(r)),Ad(e,r,l)),!1}throw Error(s(435,i.tag))}return Ad(e,r,l),Cc(),!1}if(_t)return t=wn.current,t!==null?((t.flags&65536)===0&&(t.flags|=256),t.flags|=65536,t.lanes=l,r!==lf&&(e=Error(s(422),{cause:r}),Mo(di(e,i)))):(r!==lf&&(t=Error(s(423),{cause:r}),Mo(di(t,i))),e=e.current.alternate,e.flags|=65536,l&=-l,e.lanes|=l,r=di(r,i),l=Vf(e.stateNode,r,l),_f(e,l),rn!==4&&(rn=2)),!1;var u=Error(s(520),{cause:r});if(u=di(u,i),Go===null?Go=[u]:Go.push(u),rn!==4&&(rn=2),t===null)return!0;r=di(r,i),i=t;do{switch(i.tag){case 3:return i.flags|=65536,e=l&-l,i.lanes|=e,e=Vf(i.stateNode,r,e),_f(i,e),!1;case 1:if(t=i.type,u=i.stateNode,(i.flags&128)===0&&(typeof t.getDerivedStateFromError=="function"||u!==null&&typeof u.componentDidCatch=="function"&&(qa===null||!qa.has(u))))return i.flags|=65536,l&=-l,i.lanes|=l,l=Vg(l),jg(l,e,i,r),_f(i,l),!1;break;case 22:if(i.memoizedState!==null)return i.flags|=65536,!1}i=i.return}while(i!==null);return!1}var jf=Error(s(461)),dn=!1;function gn(e,t,i,r){t.child=e===null?qm(t,null,i,r):Rr(t,e.child,i,r)}function kg(e,t,i,r,l){i=i.render;var u=t.ref;if("ref"in r){var _={};for(var E in r)E!=="ref"&&(_[E]=r[E])}else _=r;return br(t),r=Tf(e,t,i,_,u,l),E=Af(),e!==null&&!dn?(Cf(e,t,l),ha(e,t,l)):(_t&&E&&Fl(t),t.flags|=1,gn(e,t,r,l),t.child)}function Xg(e,t,i,r,l){if(e===null){var u=i.type;return typeof u=="function"&&!af(u)&&u.defaultProps===void 0&&i.compare===null?(t.tag=15,t.type=u,Wg(e,t,u,r,l)):(e=Il(i.type,null,r,t,t.mode,l),e.ref=t.ref,e.return=t,t.child=e)}if(u=e.child,!Qf(e,l)){var _=u.memoizedProps;if(i=i.compare,i=i!==null?i:xo,i(_,r)&&e.ref===t.ref)return ha(e,t,l)}return t.flags|=1,e=oa(u,r),e.ref=t.ref,e.return=t,t.child=e}function Wg(e,t,i,r,l){if(e!==null){var u=e.memoizedProps;if(xo(u,r)&&e.ref===t.ref)if(dn=!1,t.pendingProps=r=u,Qf(e,l))(e.flags&131072)!==0&&(dn=!0);else return t.lanes=e.lanes,ha(e,t,l)}return kf(e,t,i,r,l)}function qg(e,t,i,r){var l=r.children,u=e!==null?e.memoizedState:null;if(e===null&&t.stateNode===null&&(t.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null}),r.mode==="hidden"){if((t.flags&128)!==0){if(u=u!==null?u.baseLanes|i:i,e!==null){for(r=t.child=e.child,l=0;r!==null;)l=l|r.lanes|r.childLanes,r=r.sibling;r=l&~u}else r=0,t.child=null;return Yg(e,t,u,i,r)}if((i&536870912)!==0)t.memoizedState={baseLanes:0,cachePool:null},e!==null&&kl(t,u!==null?u.cachePool:null),u!==null?Km(t,u):yf(),Qm(t);else return r=t.lanes=536870912,Yg(e,t,u!==null?u.baseLanes|i:i,i,r)}else u!==null?(kl(t,u.cachePool),Km(t,u),Va(),t.memoizedState=null):(e!==null&&kl(t,null),yf(),Va());return gn(e,t,l,i),t.child}function Oo(e,t){return e!==null&&e.tag===22||t.stateNode!==null||(t.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null}),t.sibling}function Yg(e,t,i,r,l){var u=pf();return u=u===null?null:{parent:un._currentValue,pool:u},t.memoizedState={baseLanes:i,cachePool:u},e!==null&&kl(t,null),yf(),Qm(t),e!==null&&Mr(e,t,r,!0),t.childLanes=l,null}function oc(e,t){return t=lc({mode:t.mode,children:t.children},e.mode),t.ref=e.ref,e.child=t,t.return=e,t}function Zg(e,t,i){return Rr(t,e.child,null,i),e=oc(t,t.pendingProps),e.flags|=2,ni(t),t.memoizedState=null,e}function g1(e,t,i){var r=t.pendingProps,l=(t.flags&128)!==0;if(t.flags&=-129,e===null){if(_t){if(r.mode==="hidden")return e=oc(t,r),t.lanes=536870912,e.memoizedState={baseLanes:0,cachePool:null},Oo(null,e);if(Mf(t),(e=Zt)?(e=Sv(e,mi),e=e!==null&&e.data==="&"?e:null,e!==null&&(t.memoizedState={dehydrated:e,treeContext:Na!==null?{id:Bi,overflow:Fi}:null,retryLane:536870912,hydrationErrors:null},i=Nm(e),i.return=t,t.child=i,Mn=t,Zt=null)):e=null,e===null)throw Oa(t);return t.lanes=536870912,null}return oc(t,r)}var u=e.memoizedState;if(u!==null){var _=u.dehydrated;if(Mf(t),l)if(t.flags&256)t.flags&=-257,t=Zg(e,t,i);else if(t.memoizedState!==null)t.child=e.child,t.flags|=128,t=null;else throw Error(s(558));else if(dn||Mr(e,t,i,!1),l=(i&e.childLanes)!==0,dn||l){if(Ha.current===null){if(r=qt,r!==null&&(_=J(r,i),_!==0&&_!==u.retryLane))throw u.retryLane=_,_r(e,_),Yn(r,e,_),jf;Cc()}t=Zg(e,t,i)}else e=u.treeContext,Zt=vi(_.nextSibling),Mn=t,_t=!0,La=null,mi=!1,e!==null&&zm(t,e),t=oc(t,r),t.flags|=134221824;return t}return e=oa(e.child,{mode:r.mode,children:r.children}),e.ref=t.ref,t.child=e,e.return=t,e}function ms(e,t){var i=t.ref;if(i===null)e!==null&&e.ref!==null&&(t.flags|=4194816);else{if(typeof i!="function"&&typeof i!="object")throw Error(s(284));(e===null||e.ref!==i)&&(t.flags|=4194816)}}function kf(e,t,i,r,l){return br(t),i=Tf(e,t,i,r,void 0,l),r=Af(),e!==null&&!dn?(Cf(e,t,l),ha(e,t,l)):(_t&&r&&Fl(t),t.flags|=1,gn(e,t,i,l),t.child)}function Kg(e,t,i,r,l,u){return br(t),t.updateQueue=null,i=$m(t,r,i,l),Jm(e),r=Af(),e!==null&&!dn?(Cf(e,t,u),ha(e,t,u)):(_t&&r&&Fl(t),t.flags|=1,gn(e,t,i,u),t.child)}function Qg(e,t,i,r,l){if(br(t),t.stateNode===null){var u=rs,_=i.contextType;typeof _=="object"&&_!==null&&(u=Rn(_)),u=new i(r,u),t.memoizedState=u.state!==null&&u.state!==void 0?u.state:null,u.updater=Gf,t.stateNode=u,u._reactInternals=t,u=t.stateNode,u.props=r,u.state=t.memoizedState,u.refs={},gf(t),_=i.contextType,u.context=typeof _=="object"&&_!==null?Rn(_):rs,u.state=t.memoizedState,_=i.getDerivedStateFromProps,typeof _=="function"&&(Hf(t,i,_,r),u.state=t.memoizedState),typeof i.getDerivedStateFromProps=="function"||typeof u.getSnapshotBeforeUpdate=="function"||typeof u.UNSAFE_componentWillMount!="function"&&typeof u.componentWillMount!="function"||(_=u.state,typeof u.componentWillMount=="function"&&u.componentWillMount(),typeof u.UNSAFE_componentWillMount=="function"&&u.UNSAFE_componentWillMount(),_!==u.state&&Gf.enqueueReplaceState(u,u.state,null),wo(t,r,u,l),Ro(),u.state=t.memoizedState),typeof u.componentDidMount=="function"&&(t.flags|=4194308),r=!0}else if(e===null){u=t.stateNode;var E=t.memoizedProps,I=Dr(i,E);u.props=I;var K=u.context,ae=i.contextType;_=rs,typeof ae=="object"&&ae!==null&&(_=Rn(ae));var ge=i.getDerivedStateFromProps;ae=typeof ge=="function"||typeof u.getSnapshotBeforeUpdate=="function",E=t.pendingProps!==E,ae||typeof u.UNSAFE_componentWillReceiveProps!="function"&&typeof u.componentWillReceiveProps!="function"||(E||K!==_)&&Ig(t,u,r,_),Ia=!1;var q=t.memoizedState;u.state=q,wo(t,r,u,l),Ro(),K=t.memoizedState,E||q!==K||Ia?(typeof ge=="function"&&(Hf(t,i,ge,r),K=t.memoizedState),(I=Ia||Pg(t,i,I,r,q,K,_))?(ae||typeof u.UNSAFE_componentWillMount!="function"&&typeof u.componentWillMount!="function"||(typeof u.componentWillMount=="function"&&u.componentWillMount(),typeof u.UNSAFE_componentWillMount=="function"&&u.UNSAFE_componentWillMount()),typeof u.componentDidMount=="function"&&(t.flags|=4194308)):(typeof u.componentDidMount=="function"&&(t.flags|=4194308),t.memoizedProps=r,t.memoizedState=K),u.props=r,u.state=K,u.context=_,r=I):(typeof u.componentDidMount=="function"&&(t.flags|=4194308),r=!1)}else{u=t.stateNode,vf(e,t),_=t.memoizedProps,ae=Dr(i,_),u.props=ae,ge=t.pendingProps,q=u.context,K=i.contextType,I=rs,typeof K=="object"&&K!==null&&(I=Rn(K)),E=i.getDerivedStateFromProps,(K=typeof E=="function"||typeof u.getSnapshotBeforeUpdate=="function")||typeof u.UNSAFE_componentWillReceiveProps!="function"&&typeof u.componentWillReceiveProps!="function"||(_!==ge||q!==I)&&Ig(t,u,r,I),Ia=!1,q=t.memoizedState,u.state=q,wo(t,r,u,l),Ro();var ne=t.memoizedState;_!==ge||q!==ne||Ia||e!==null&&e.dependencies!==null&&Vl(e.dependencies)?(typeof E=="function"&&(Hf(t,i,E,r),ne=t.memoizedState),(ae=Ia||Pg(t,i,ae,r,q,ne,I)||e!==null&&e.dependencies!==null&&Vl(e.dependencies))?(K||typeof u.UNSAFE_componentWillUpdate!="function"&&typeof u.componentWillUpdate!="function"||(typeof u.componentWillUpdate=="function"&&u.componentWillUpdate(r,ne,I),typeof u.UNSAFE_componentWillUpdate=="function"&&u.UNSAFE_componentWillUpdate(r,ne,I)),typeof u.componentDidUpdate=="function"&&(t.flags|=4),typeof u.getSnapshotBeforeUpdate=="function"&&(t.flags|=1024)):(typeof u.componentDidUpdate!="function"||_===e.memoizedProps&&q===e.memoizedState||(t.flags|=4),typeof u.getSnapshotBeforeUpdate!="function"||_===e.memoizedProps&&q===e.memoizedState||(t.flags|=1024),t.memoizedProps=r,t.memoizedState=ne),u.props=r,u.state=ne,u.context=I,r=ae):(typeof u.componentDidUpdate!="function"||_===e.memoizedProps&&q===e.memoizedState||(t.flags|=4),typeof u.getSnapshotBeforeUpdate!="function"||_===e.memoizedProps&&q===e.memoizedState||(t.flags|=1024),r=!1)}return u=r,ms(e,t),r=(t.flags&128)!==0,u||r?(u=t.stateNode,i=r&&typeof i.getDerivedStateFromError!="function"?null:u.render(),t.flags|=1,e!==null&&r?(t.child=Rr(t,e.child,null,l),t.child=Rr(t,null,i,l)):gn(e,t,i,l),t.memoizedState=u.state,e=t.child):e=ha(e,t,l),e}function Jg(e,t,i,r){return yr(),t.flags|=256,gn(e,t,i,r),t.child}var Xf={dehydrated:null,treeContext:null,retryLane:0,hydrationErrors:null};function Wf(e){return{baseLanes:e,cachePool:Gm()}}function qf(e,t,i){return e=e!==null?e.childLanes&~i:0,t&&(e|=ri),e}function $g(e,t,i){var r=t.pendingProps,l=!1,u=(t.flags&128)!==0,_;if((_=u)||(_=e!==null&&e.memoizedState===null?!1:(Dn.current&2)!==0),_&&(l=!0,t.flags&=-129),_=(t.flags&32)!==0,t.flags&=-33,e===null){if(_t){if(l?Ga(t):Va(),(e=Zt)?(e=Sv(e,mi),e=e!==null&&e.data!=="&"?e:null,e!==null&&(t.memoizedState={dehydrated:e,treeContext:Na!==null?{id:Bi,overflow:Fi}:null,retryLane:536870912,hydrationErrors:null},i=Nm(e),i.return=t,t.child=i,Mn=t,Zt=null)):e=null,e===null)throw Oa(t);return Wd(e)?t.lanes=32:t.lanes=536870912,null}return u=r.children,r=r.fallback,l?(Va(),l=t.mode,u=lc({mode:"hidden",children:u},l),r=xr(r,l,i,null),u.return=t,r.return=t,u.sibling=r,t.child=u,r=t.child,r.memoizedState=Wf(i),r.childLanes=qf(e,_,i),t.memoizedState=Xf,Oo(null,r)):(Ga(t),Yf(t,u))}var E=e.memoizedState;if(E!==null){var I=E.dehydrated;if(I!==null)return v1(e,t,u,_,r,I,E,i)}return l?(Va(),l=r.fallback,u=t.mode,E=e.child,I=E.sibling,r=oa(E,{mode:"hidden",children:r.children}),r.subtreeFlags=E.subtreeFlags&1206910976,I!==null?l=oa(I,l):(l=xr(l,u,i,null),l.flags|=2),l.return=t,r.return=t,r.sibling=l,t.child=r,Oo(null,r),r=t.child,l=e.child.memoizedState,l===null?l=Wf(i):(u=l.cachePool,u!==null?(E=un._currentValue,u=u.parent!==E?{parent:E,pool:E}:u):u=Gm(),l={baseLanes:l.baseLanes|i,cachePool:u}),r.memoizedState=l,r.childLanes=qf(e,_,i),t.memoizedState=Xf,Oo(e.child,r)):(Ga(t),i=e.child,e=i.sibling,i=oa(i,{mode:"visible",children:r.children}),i.return=t,i.sibling=null,e!==null&&(_=t.deletions,_===null?(t.deletions=[e],t.flags|=16):_.push(e)),t.child=i,t.memoizedState=null,i)}function Yf(e,t){return t=lc({mode:"visible",children:t},e.mode),t.return=e,e.child=t}function lc(e,t){return e=kn(22,e,null,t),e.lanes=0,e}function cc(e,t,i){return Rr(t,e.child,null,i),e=Yf(t,t.pendingProps.children),e.flags|=2,t.memoizedState=null,e}function v1(e,t,i,r,l,u,_,E){if(i)return t.flags&256?(Ga(t),t.flags&=-257,cc(e,t,E)):t.memoizedState!==null?(Va(),t.child=e.child,t.flags|=128,null):(Va(),u=l.fallback,_=t.mode,l=lc({mode:"visible",children:l.children},_),u=xr(u,_,E,null),u.flags|=2,l.return=t,u.return=t,l.sibling=u,t.child=l,Rr(t,e.child,null,E),l=t.child,l.memoizedState=Wf(E),l.childLanes=qf(e,r,E),t.memoizedState=Xf,Oo(null,l));if(Ga(t),Wd(u)){if(r=u.nextSibling&&u.nextSibling.dataset,r)var I=r.dgst;return r=I,r!==""&&(l=Error(s(419)),l.stack="",l.digest=r,Mo({value:l,source:null,stack:null})),cc(e,t,E)}if(dn||Mr(e,t,E,!1),r=(E&e.childLanes)!==0,dn||r){if(Ha.current!==null)return cc(e,t,E);if(r=qt,r!==null&&(l=J(r,E),l!==0&&l!==_.retryLane))throw _.retryLane=l,_r(e,l),Yn(r,e,l),jf;return Xd(u)||Cc(),cc(e,t,E)}return Xd(u)?(t.flags|=192,t.child=e.child,null):(e=_.treeContext,Zt=vi(u.nextSibling),Mn=t,_t=!0,La=null,mi=!1,e!==null&&zm(t,e),t=Yf(t,l.children),t.flags|=134221824,t)}function e0(e,t,i){e.lanes|=t;var r=e.alternate;r!==null&&(r.lanes|=t),Gl(e.return,t,i)}function t0(e){for(var t=null;e!==null;){var i=e.alternate;i!==null&&Kl(i)===null&&(t=e),e=e.sibling}return t}function uc(e,t,i,r,l,u){var _=e.memoizedState;_===null?e.memoizedState={isBackwards:t,rendering:null,renderingStartTime:0,last:r,tail:i,tailMode:l,treeForkCount:u}:(_.isBackwards=t,_.rendering=null,_.renderingStartTime=0,_.last=r,_.tail=i,_.tailMode=l,_.treeForkCount=u)}function Zf(e){var t=e.child;for(e.child=null;t!==null;){var i=t.sibling;t.sibling=e.child,e.child=t,t=i}}function Kf(e,t,i){var r=t.pendingProps,l=r.revealOrder,u=r.tail;r=r.children;var _=Dn.current;if(t.flags&128)return Do(t,_),null;var E=(_&2)!==0;if(E?(_=_&1|2,t.flags|=128):_&=1,Do(t,_),l==="backwards"&&e!==null?(Zf(e),gn(e,t,r,i),Zf(e)):gn(e,t,r,i),r=_t?So:0,!E&&e!==null&&(e.flags&128)!==0)e:for(e=t.child;e!==null;){if(e.tag===13)e.memoizedState!==null&&e0(e,i,t);else if(e.tag===19)e0(e,i,t);else if(e.child!==null){e.child.return=e,e=e.child;continue}if(e===t)break e;for(;e.sibling===null;){if(e.return===null||e.return===t)break e;e=e.return}e.sibling.return=e.return,e=e.sibling}switch(l){case"backwards":i=t0(t.child),i===null?(l=t.child,t.child=null):(l=i.sibling,i.sibling=null,Zf(t)),uc(t,!0,l,null,u,r);break;case"unstable_legacy-backwards":for(i=null,l=t.child,t.child=null;l!==null;){if(e=l.alternate,e!==null&&Kl(e)===null){t.child=l;break}e=l.sibling,l.sibling=i,i=l,l=e}uc(t,!0,i,null,u,r);break;case"together":uc(t,!1,null,null,void 0,r);break;case"independent":t.memoizedState=null;break;default:i=t0(t.child),i===null?(l=t.child,t.child=null):(l=i.sibling,i.sibling=null),uc(t,!1,l,i,u,r)}return t.child}function n0(e,t,i){var r=t.pendingProps;return za(t,t.type,r.value),gn(e,t,r.children,i),t.child}function ha(e,t,i){if(e!==null&&(t.dependencies=e.dependencies),Wa|=t.lanes,(i&t.childLanes)===0)if(e!==null){if(Mr(e,t,i,!1),(i&t.childLanes)===0)return null}else return null;if(e!==null&&t.child!==e.child)throw Error(s(153));if(t.child!==null){for(e=t.child,i=oa(e,e.pendingProps),t.child=i,i.return=t;e.sibling!==null;)e=e.sibling,i=i.sibling=oa(e,e.pendingProps),i.return=t;i.sibling=null}return t.child}function Qf(e,t){return(e.lanes&t)!==0?!0:(e=e.dependencies,!!(e!==null&&Vl(e)))}function _1(e,t,i){switch(t.tag){case 3:ie(t,t.stateNode.containerInfo),za(t,un,e.memoizedState.cache),yr();break;case 27:case 5:Te(t);break;case 4:ie(t,t.stateNode.containerInfo);break;case 10:za(t,t.type,t.memoizedProps.value);break;case 31:if(t.memoizedState!==null)return t.flags|=128,Mf(t),null;break;case 13:var r=t.memoizedState;if(r!==null){if(r.dehydrated!==null)return Ga(t),t.flags|=128,null;r=Mr(e,t,i,!1);var l=t.child.childLanes;return r||(i&l)!==0?$g(e,t,i):(Ga(t),e=ha(e,t,i),e!==null?e.sibling:null)}Ga(t);break;case 19:if(t.flags&128)return Kf(e,t,i);if(l=(e.flags&128)!==0,r=(i&t.childLanes)!==0,r||(Mr(e,t,i,!1),r=(i&t.childLanes)!==0),l){if(r)return Kf(e,t,i);t.flags|=128}if(l=t.memoizedState,l!==null&&(l.rendering=null,l.tail=null,l.lastEffect=null),Do(t,Dn.current),r)break;return null;case 22:return t.lanes=0,qg(e,t,i,t.pendingProps);case 24:za(t,un,e.memoizedState.cache)}return ha(e,t,i)}function i0(e,t,i){if(e!==null)if(e.memoizedProps!==t.pendingProps)dn=!0;else{if(!Qf(e,i)&&(t.flags&128)===0)return dn=!1,_1(e,t,i);dn=(e.flags&131072)!==0}else dn=!1,_t&&(t.flags&1048576)!==0&&Om(t,So,t.index);switch(t.lanes=0,t.tag){case 16:e:{var r=t.pendingProps;if(e=Ar(t.elementType),t.type=e,typeof e=="function")af(e)?(r=Dr(e,r),t.tag=1,t=Qg(null,t,e,r,i)):(t.tag=0,t=kf(null,t,e,r,i));else{if(e!=null){var l=e.$$typeof;if(l===W){t.tag=11,t=kg(null,t,e,r,i);break e}else if(l===de){t.tag=14,t=Xg(null,t,e,r,i);break e}else if(l===pe){t.tag=10,t.type=e,t=n0(null,t,i);break e}}throw t=be(e)||e,Error(s(306,t,""))}}return t;case 0:return kf(e,t,t.type,t.pendingProps,i);case 1:return r=t.type,l=Dr(r,t.pendingProps),Qg(e,t,r,l,i);case 3:e:{if(ie(t,t.stateNode.containerInfo),e===null)throw Error(s(387));r=t.pendingProps;var u=t.memoizedState;l=u.element,vf(e,t),wo(t,r,null,i);var _=t.memoizedState;if(r=_.cache,za(t,un,r),r!==u.cache&&ff(t,[un],i,!0),Ro(),r=_.element,u.isDehydrated)if(u={element:r,isDehydrated:!1,cache:_.cache},t.updateQueue.baseState=u,t.memoizedState=u,t.flags&256){t=Jg(e,t,r,i);break e}else if(r!==l){l=di(Error(s(424)),t),Mo(l),t=Jg(e,t,r,i);break e}else{switch(e=t.stateNode.containerInfo,e.nodeType){case 9:e=e.body;break;default:e=e.nodeName==="HTML"?e.ownerDocument.body:e}for(Zt=vi(e.firstChild),Mn=t,_t=!0,La=null,mi=!0,i=qm(t,null,r,i),t.child=i;i;)i.flags=i.flags&-3|134221824,i=i.sibling}else{if(yr(),r===l){t=ha(e,t,i);break e}gn(e,t,r,i)}t=t.child}return t;case 26:return ms(e,t),e===null?(i=Rv(t.type,null,t.pendingProps,null))?t.memoizedState=i:_t||(t.stateNode=ov(t.type,t.pendingProps,P.current,t)):t.memoizedState=Rv(t.type,e.memoizedProps,t.pendingProps,e.memoizedState),null;case 27:return Te(t),e===null&&_t&&(r=t.stateNode=Ev(t.type,t.pendingProps,P.current),Mn=t,mi=!0,l=Zt,Ka(t.type)?(qd=l,Zt=vi(r.firstChild)):Zt=l),gn(e,t,t.pendingProps.children,i),ms(e,t),e===null&&(t.flags|=4194304),t.child;case 5:return e===null&&_t&&((l=r=Zt)&&(r=dS(r,t.type,t.pendingProps,mi),r!==null?(t.stateNode=r,Mn=t,Zt=vi(r.firstChild),mi=!1,l=!0):l=!1),l||Oa(t)),Te(t),l=t.type,u=t.pendingProps,_=e!==null?e.memoizedProps:null,r=u.children,Bd(l,u)?r=null:_!==null&&Bd(l,_)&&(t.flags|=32),t.memoizedState!==null&&(l=Tf(e,t,o1,null,null,i),Ls._currentValue=l),ms(e,t),gn(e,t,r,i),t.child;case 6:return e===null&&_t&&((e=i=Zt)&&(i=hS(i,t.pendingProps,mi),i!==null?(t.stateNode=i,Mn=t,Zt=null,e=!0):e=!1),e||Oa(t)),null;case 13:return $g(e,t,i);case 4:return ie(t,t.stateNode.containerInfo),r=t.pendingProps,e===null?t.child=Rr(t,null,r,i):gn(e,t,r,i),t.child;case 11:return kg(e,t,t.type,t.pendingProps,i);case 7:return r=t.pendingProps,ms(e,t),gn(e,t,r,i),t.child;case 8:return gn(e,t,t.pendingProps.children,i),t.child;case 12:return gn(e,t,t.pendingProps.children,i),t.child;case 10:return n0(e,t,i);case 9:return l=t.type._context,r=t.pendingProps.children,br(t),l=Rn(l),r=r(l),t.flags|=1,gn(e,t,r,i),t.child;case 14:return Xg(e,t,t.type,t.pendingProps,i);case 15:return Wg(e,t,t.type,t.pendingProps,i);case 19:return Kf(e,t,i);case 31:return g1(e,t,i);case 22:return qg(e,t,i,t.pendingProps);case 24:return br(t),r=Rn(un),e===null?(l=pf(),l===null&&(l=qt,u=df(),l.pooledCache=u,u.refCount++,u!==null&&(l.pooledCacheLanes|=i),l=u),t.memoizedState={parent:r,cache:l},gf(t),za(t,un,l)):((e.lanes&i)!==0&&(vf(e,t),wo(t,null,null,i),Ro()),l=e.memoizedState,u=t.memoizedState,l.parent!==r?(l={parent:r,cache:r},t.memoizedState=l,t.lanes===0&&(t.memoizedState=t.updateQueue.baseState=l),za(t,un,r)):(r=u.cache,za(t,un,r),r!==l.cache&&ff(t,[un],i,!0))),gn(e,t,t.pendingProps.children,i),t.child;case 30:return t.stateNode===null&&(t.stateNode={autoName:null,paired:null,clones:null,ref:null}),r=t.pendingProps,r.name!=null&&r.name!=="auto"?t.flags|=e===null?18882560:18874368:_t&&Fl(t),e!==null&&e.memoizedProps.name!==r.name?t.flags|=4194816:ms(e,t),gn(e,t,r.children,i),t.child;case 29:throw t.pendingProps}throw Error(s(156,t.tag))}function pa(e){e.flags|=4}function Jf(e,t,i,r,l){var u;if((u=(e.mode&32)!==0)&&(u=i===null?Nv(t,r):Nv(t,r)&&(r.src!==i.src||r.srcSet!==i.srcSet)),u){if(e.flags|=16777216,(l&335544128)===l)if(e.stateNode.complete)e.flags|=8192;else if(B0())e.flags|=8192;else throw Cr=Wl,mf}else e.flags&=-16777217}function a0(e,t){if(t.type!=="stylesheet"||(t.state.loading&4)!==0)e.flags&=-16777217;else if(e.flags|=16777216,!Lv(t))if(B0())e.flags|=8192;else throw Cr=Wl,mf}function fc(e,t){t!==null&&(e.flags|=4),e.flags&16384&&(t=e.tag!==22?Ml():536870912,e.lanes|=t,ys|=t)}function zo(e,t){if(!_t)switch(e.tailMode){case"visible":break;case"collapsed":for(var i=e.tail,r=null;i!==null;)i.alternate!==null&&(r=i),i=i.sibling;r===null?t||e.tail===null?e.tail=null:e.tail.sibling=null:r.sibling=null;break;default:for(t=e.tail,i=null;t!==null;)t.alternate!==null&&(i=t),t=t.sibling;i===null?e.tail=null:i.sibling=null}}function Kt(e){var t=e.alternate!==null&&e.alternate.child===e.child,i=0,r=0;if(t)for(var l=e.child;l!==null;)i|=l.lanes|l.childLanes,r|=l.subtreeFlags&1206910976,r|=l.flags&1206910976,l.return=e,l=l.sibling;else for(l=e.child;l!==null;)i|=l.lanes|l.childLanes,r|=l.subtreeFlags,r|=l.flags,l.return=e,l=l.sibling;return e.subtreeFlags|=r,e.childLanes=i,t}function x1(e,t,i){var r=t.pendingProps;switch(of(t),t.tag){case 16:case 15:case 0:case 11:case 7:case 8:case 12:case 9:case 14:return Kt(t),null;case 1:return Kt(t),null;case 3:return i=t.stateNode,r=null,e!==null&&(r=e.memoizedState.cache),t.memoizedState.cache!==r&&(t.flags|=2048),ua(un),xe(),i.pendingContext&&(i.context=i.pendingContext,i.pendingContext=null),(e===null||e.child===null)&&(ls(t)?pa(t):e===null||e.memoizedState.isDehydrated&&(t.flags&256)===0||(t.flags|=1024,cf())),Kt(t),null;case 26:var l=t.type,u=t.memoizedState;return e===null?(pa(t),u!==null?(Kt(t),a0(t,u)):(Kt(t),Jf(t,l,null,r,i))):u?u!==e.memoizedState?(pa(t),Kt(t),a0(t,u)):(Kt(t),t.flags&=-16777217):(e=e.memoizedProps,e!==r&&pa(t),Kt(t),Jf(t,l,e,r,i)),null;case 27:if(_e(t),i=P.current,l=t.type,e!==null&&t.stateNode!=null)e.memoizedProps!==r&&pa(t);else{if(!r){if(t.stateNode===null)throw Error(s(166));return Kt(t),t.subtreeFlags&=-33554433,null}e=Et.current,ls(t)?Pm(t):(e=Ev(l,r,i),t.stateNode=e,pa(t))}return Kt(t),t.subtreeFlags&=-33554433,null;case 5:if(_e(t),l=t.type,e!==null&&t.stateNode!=null)e.memoizedProps!==r&&pa(t);else{if(!r){if(t.stateNode===null)throw Error(s(166));return Kt(t),t.subtreeFlags&=-33554433,null}if(u=Et.current,ls(t))Pm(t);else{var _=Wo(P.current);switch(u){case 1:u=_.createElementNS("http://www.w3.org/2000/svg",l);break;case 2:u=_.createElementNS("http://www.w3.org/1998/Math/MathML",l);break;default:switch(l){case"svg":u=_.createElementNS("http://www.w3.org/2000/svg",l);break;case"math":u=_.createElementNS("http://www.w3.org/1998/Math/MathML",l);break;case"script":u=_.createElement("div"),u.innerHTML="<script><\/script>",u=u.removeChild(u.firstChild);break;case"select":u=typeof r.is=="string"?_.createElement("select",{is:r.is}):_.createElement("select"),r.multiple?u.multiple=!0:r.size&&(u.size=r.size);break;default:u=typeof r.is=="string"?_.createElement(l,{is:r.is}):_.createElement(l)}}u[Ue]=t,u[ze]=r;e:for(_=t.child;_!==null;){if(_.tag===5||_.tag===6)u.appendChild(_.stateNode);else if(_.tag!==4&&_.tag!==27&&_.child!==null){_.child.return=_,_=_.child;continue}if(_===t)break e;for(;_.sibling===null;){if(_.return===null||_.return===t)break e;_=_.return}_.sibling.return=_.return,_=_.sibling}t.stateNode=u;e:switch(Nn(u,l,r),l){case"button":case"input":case"select":case"textarea":r=!!r.autoFocus;break e;case"img":r=!0;break e;default:r=!1}r&&pa(t)}}return Kt(t),t.subtreeFlags&=-33554433,Jf(t,t.type,e===null?null:e.memoizedProps,t.pendingProps,i),null;case 6:if(e&&t.stateNode!=null)e.memoizedProps!==r&&pa(t);else{if(typeof r!="string"&&t.stateNode===null)throw Error(s(166));if(e=P.current,ls(t)){if(e=t.stateNode,i=t.memoizedProps,r=null,l=Mn,l!==null)switch(l.tag){case 27:case 5:r=l.memoizedProps}e[Ue]=t,e=!!(e.nodeValue===i||r!==null&&r.suppressHydrationWarning===!0||iv(e.nodeValue,i)),e||Oa(t,!0)}else e=Wo(e).createTextNode(r),e[Ue]=t,t.stateNode=e}return Kt(t),null;case 31:if(i=t.memoizedState,e===null||e.memoizedState!==null){if(r=ls(t),i!==null){if(e===null){if(!r)throw Error(s(318));if(e=t.memoizedState,e=e!==null?e.dehydrated:null,!e)throw Error(s(557));e[Ue]=t}else yr(),(t.flags&128)===0&&(t.memoizedState=null),t.flags|=4;Kt(t),e=!1}else i=cf(),e!==null&&e.memoizedState!==null&&(e.memoizedState.hydrationErrors=i),e=!0;if(!e)return t.flags&256?(ni(t),t):(ni(t),null);if((t.flags&128)!==0)throw Error(s(558))}return Kt(t),null;case 13:if(r=t.memoizedState,e===null||e.memoizedState!==null&&e.memoizedState.dehydrated!==null){if(l=ls(t),r!==null&&r.dehydrated!==null){if(e===null){if(!l)throw Error(s(318));if(l=t.memoizedState,l=l!==null?l.dehydrated:null,!l)throw Error(s(317));l[Ue]=t}else yr(),(t.flags&128)===0&&(t.memoizedState=null),t.flags|=4;Kt(t),l=!1}else l=cf(),e!==null&&e.memoizedState!==null&&(e.memoizedState.hydrationErrors=l),l=!0;if(!l)return t.flags&256?(ni(t),t):(ni(t),null)}return ni(t),(t.flags&128)!==0?(t.lanes=i,t):(i=r!==null,e=e!==null&&e.memoizedState!==null,i&&(r=t.child,l=null,r.alternate!==null&&r.alternate.memoizedState!==null&&r.alternate.memoizedState.cachePool!==null&&(l=r.alternate.memoizedState.cachePool.pool),u=null,r.memoizedState!==null&&r.memoizedState.cachePool!==null&&(u=r.memoizedState.cachePool.pool),u!==l&&(r.flags|=2048)),i!==e&&i&&(t.child.flags|=8192),fc(t,t.updateQueue),Kt(t),null);case 4:return xe(),e===null&&Ld(t.stateNode.containerInfo),t.flags|=67108864,Kt(t),null;case 10:return ua(t.type),Kt(t),null;case 19:if(bf(t),r=t.memoizedState,r===null)return Kt(t),null;if(l=(t.flags&128)!==0,u=r.rendering,u===null)if(l)zo(r,!1);else{if(rn!==0||e!==null&&(e.flags&128)!==0)for(e=t.child;e!==null;){if(u=Kl(e),u!==null){for(t.flags|=128,zo(r,!1),e=u.updateQueue,t.updateQueue=e,fc(t,e),t.subtreeFlags=0,e=i,i=t.child;i!==null;)Um(i,e),i=i.sibling;return Do(t,Dn.current&1|2),_t&&la(t,r.treeForkCount),t.child}e=e.sibling}r.tail!==null&&k()>bc&&(t.flags|=128,l=!0,zo(r,!1),t.lanes=4194304)}else{if(!l)if(e=Kl(u),e!==null){if(t.flags|=128,l=!0,e=e.updateQueue,t.updateQueue=e,fc(t,e),zo(r,!0),r.tail===null&&r.tailMode!=="collapsed"&&r.tailMode!=="visible"&&!u.alternate&&!_t)return Kt(t),null}else 2*k()-r.renderingStartTime>bc&&i!==536870912&&(t.flags|=128,l=!0,zo(r,!1),t.lanes=4194304);r.isBackwards?(u.sibling=t.child,t.child=u):(e=r.last,e!==null?e.sibling=u:t.child=u,r.last=u)}if(r.tail!==null){e=r.tail;e:{for(i=e;i!==null;){if(i.alternate!==null){i=!1;break e}i=i.sibling}i=!0}return r.rendering=e,r.tail=e.sibling,r.renderingStartTime=k(),e.sibling=null,u=Dn.current,u=l?u&1|2:u&1,r.tailMode==="visible"||r.tailMode==="collapsed"||!i||_t?Do(t,u):(i=u,Le(wn,t),Le(Dn,i),Pn===null&&(Pn=t)),_t&&la(t,r.treeForkCount),e}return Kt(t),null;case 22:case 23:return ni(t),Sf(),r=t.memoizedState!==null,e!==null?e.memoizedState!==null!==r&&(t.flags|=8192):r&&(t.flags|=8192),r?(i&536870912)!==0&&(t.flags&128)===0&&(Kt(t),t.subtreeFlags&6&&(t.flags|=8192)):Kt(t),i=t.updateQueue,i!==null&&fc(t,i.retryQueue),i=null,e!==null&&e.memoizedState!==null&&e.memoizedState.cachePool!==null&&(i=e.memoizedState.cachePool.pool),r=null,t.memoizedState!==null&&t.memoizedState.cachePool!==null&&(r=t.memoizedState.cachePool.pool),r!==i&&(t.flags|=2048),e!==null&&qe(Tr),null;case 24:return i=null,e!==null&&(i=e.memoizedState.cache),t.memoizedState.cache!==i&&(t.flags|=2048),ua(un),Kt(t),null;case 25:return null;case 30:return t.flags|=33554432,Kt(t),null}throw Error(s(156,t.tag))}function y1(e,t){switch(of(t),t.tag){case 1:return e=t.flags,e&65536?(t.flags=e&-65537|128,t):null;case 3:return ua(un),xe(),e=t.flags,(e&65536)!==0&&(e&128)===0?(t.flags=e&-65537|128,t):null;case 26:case 27:case 5:return _e(t),null;case 31:if(t.memoizedState!==null){if(ni(t),t.alternate===null)throw Error(s(340));yr()}return e=t.flags,e&65536?(t.flags=e&-65537|128,t):null;case 13:if(ni(t),e=t.memoizedState,e!==null&&e.dehydrated!==null){if(t.alternate===null)throw Error(s(340));yr()}return e=t.flags,e&65536?(t.flags=e&-65537|128,t):null;case 19:return bf(t),e=t.flags,e&65536?(t.flags=e&-65537|128,e=t.memoizedState,e!==null&&(e.rendering=null,e.tail=null),t.flags|=4,t):null;case 4:return xe(),null;case 10:return ua(t.type),null;case 22:case 23:return ni(t),Sf(),e!==null&&qe(Tr),e=t.flags,e&65536?(t.flags=e&-65537|128,t):null;case 24:return ua(un),null;case 25:return null;default:return null}}function r0(e,t){switch(of(t),t.tag){case 3:ua(un),xe();break;case 26:case 27:case 5:_e(t);break;case 4:xe();break;case 31:t.memoizedState!==null&&ni(t);break;case 13:ni(t);break;case 19:bf(t);break;case 10:ua(t.type);break;case 22:case 23:ni(t),Sf(),e!==null&&qe(Tr);break;case 24:ua(un)}}function Po(e,t){try{var i=t.updateQueue,r=i!==null?i.lastEffect:null;if(r!==null){var l=r.next;i=l;do{if((i.tag&e)===e){r=void 0;var u=i.create,_=i.inst;r=u(),_.destroy=r}i=i.next}while(i!==l)}}catch(E){Ft(t,t.return,E)}}function ja(e,t,i){try{var r=t.updateQueue,l=r!==null?r.lastEffect:null;if(l!==null){var u=l.next;r=u;do{if((r.tag&e)===e){var _=r.inst,E=_.destroy;if(E!==void 0){_.destroy=void 0,l=t;var I=i,K=E;try{K()}catch(ae){Ft(l,I,ae)}}}r=r.next}while(r!==u)}}catch(ae){Ft(t,t.return,ae)}}function s0(e){var t=e.updateQueue;if(t!==null){var i=e.stateNode;try{Zm(t,i)}catch(r){Ft(e,e.return,r)}}}function o0(e,t,i){i.props=Dr(e.type,e.memoizedProps),i.state=e.memoizedState;try{i.componentWillUnmount()}catch(r){Ft(e,t,r)}}function Hi(e,t){try{var i=e.ref;if(i!==null){switch(e.tag){case 26:case 27:case 5:var r=e.stateNode;break;case 30:var l=e.stateNode,u=ra(e.memoizedProps,l);(l.ref===null||l.ref.name!==u)&&(l.ref=pv(u)),r=l.ref;break;case 7:if(e.stateNode===null){var _=new oi(e);m(e.child,!1,uS,_,void 0,void 0),e.stateNode=_}r=e.stateNode;break;default:r=e.stateNode}typeof i=="function"?e.refCleanup=i(r):i.current=r}}catch(E){Ft(e,t,E)}}function Un(e,t){var i=e.ref,r=e.refCleanup;if(i!==null)if(typeof r=="function")try{r()}catch(l){Ft(e,t,l)}finally{e.refCleanup=null,e=e.alternate,e!=null&&(e.refCleanup=null)}else if(typeof i=="function")try{i(null)}catch(l){Ft(e,t,l)}else i.current=null}function dc(e,t){if((e.tag===5||e.tag===27||e.tag===6)&&e.alternate===null&&t!==null)for(var i=0;i<t.length;i++)yv(e.stateNode,t[i])}function l0(e){for(var t=e.return;t!==null&&(ed(t)&&yv(e.stateNode,t.stateNode),!$f(t));)t=t.return}function Io(e){for(var t=e.return;t!==null&&(ed(t)&&fS(e.stateNode,t.stateNode),!$f(t));)t=t.return}function $f(e){return e.tag===5||e.tag===3||e.tag===27}function ed(e){return e&&e.tag===7&&e.stateNode!==null}function td(e){var t=e.type,i=e.memoizedProps,r=e.stateNode;try{e:switch(t){case"button":case"input":case"select":case"textarea":i.autoFocus&&r.focus();break e;case"img":i.src?r.src=i.src:i.srcSet&&(r.srcset=i.srcSet)}}catch(l){Ft(e,e.return,l)}}function nd(e,t,i){try{var r=e.stateNode;W1(r,e.type,i,t),r[ze]=t}catch(l){Ft(e,e.return,l)}}function c0(e){return e.tag===5||e.tag===3||e.tag===26||e.tag===27&&Ka(e.type)||e.tag===4}function id(e){e:for(;;){for(;e.sibling===null;){if(e.return===null||c0(e.return))return null;e=e.return}for(e.sibling.return=e.return,e=e.sibling;e.tag!==5&&e.tag!==6&&e.tag!==18;){if(e.tag===27&&Ka(e.type)||e.flags&2||e.child===null||e.tag===4)continue e;e.child.return=e,e=e.child}if(!(e.flags&2))return e.stateNode}}function ad(e,t,i,r){var l=e.tag;if(l===5||l===6)l=e.stateNode,t?(i.nodeType===9?i.body:i.nodeName==="HTML"?i.ownerDocument.body:i).insertBefore(l,t):(t=i.nodeType===9?i.body:i.nodeName==="HTML"?i.ownerDocument.body:i,t.appendChild(l),i=i._reactRootContainer,i!=null||t.onclick!==null||(t.onclick=Ii)),dc(e,r),Lt=!0;else if(l!==4&&(l===27&&(dc(e,r),r=null,Ka(e.type)&&(i=e.stateNode,t=null)),e=e.child,e!==null))for(ad(e,t,i,r),e=e.sibling;e!==null;)ad(e,t,i,r),e=e.sibling}function hc(e,t,i,r){var l=e.tag;if(l===5||l===6)l=e.stateNode,t?i.insertBefore(l,t):i.appendChild(l),dc(e,r),Lt=!0;else if(l!==4&&(l===27&&(dc(e,r),r=null,Ka(e.type)&&(i=e.stateNode)),e=e.child,e!==null))for(hc(e,t,i,r),e=e.sibling;e!==null;)hc(e,t,i,r),e=e.sibling}function u0(e){var t=e.stateNode,i=e.memoizedProps;try{for(var r=e.type,l=t.attributes;l.length;)t.removeAttributeNode(l[0]);Nn(t,r,i),t[Ue]=e,t[ze]=i}catch(u){Ft(e,e.return,u)}}var pc=!1,ii=null;function f0(e){(e.tag===30||(e.subtreeFlags&33554432)!==0)&&(pc=!0)}var Gi=null;function d0(){var e=Gi;return Gi=null,e}var Xn=0;function gs(e,t,i,r,l){return Xn=0,h0(e.child,t,i,r,l)}function h0(e,t,i,r,l){for(var u=!1;e!==null;){if(e.tag===5){var _=e.stateNode;if(r!==null){var E=Gd(_);r.push(E),E.view&&(u=!0)}else u||Gd(_).view&&(u=!0);pc=!0,dv(_,Xn===0?t:t+"_"+Xn,i),Xn++}else(e.tag!==22||e.memoizedState===null)&&(e.tag===30&&l||h0(e.child,t,i,r,l)&&(u=!0));e=e.sibling}return u}function Vi(e,t){for(;e!==null;)e.tag===5?hv(e.stateNode,e.memoizedProps):(e.tag!==22||e.memoizedState===null)&&(e.tag===30&&t||Vi(e.child,t)),e=e.sibling}function mc(e){if((e.subtreeFlags&18874368)!==0)for(e=e.child;e!==null;){if((e.tag!==22||e.memoizedState===null)&&(mc(e),e.tag===30&&(e.flags&18874368)!==0&&e.stateNode.paired)){var t=e.memoizedProps;if(t.name==null||t.name==="auto")throw Error(s(544));var i=t.name;t=sa(t.default,t.share),t!=="none"&&(gs(e,i,t,null,!1)||Vi(e.child,!1))}e=e.sibling}}function rd(e,t){if(e.tag===30){var i=e.stateNode,r=e.memoizedProps,l=ra(r,i),u=sa(r.default,i.paired?r.share:r.enter);u!=="none"?gs(e,l,u,null,!1)?(mc(e),i.paired||t||Es(e,r.onEnter)):Vi(e.child,!1):mc(e)}else if((e.subtreeFlags&33554432)!==0)for(e=e.child;e!==null;)rd(e,t),e=e.sibling;else mc(e)}function sd(e){if(ii!==null&&ii.size!==0){var t=ii;if((e.subtreeFlags&18874368)!==0)for(e=e.child;e!==null;){if(e.tag!==22||e.memoizedState===null){if(e.tag===30&&(e.flags&18874368)!==0){var i=e.memoizedProps,r=i.name;if(r!=null&&r!=="auto"){var l=t.get(r);if(l!==void 0){var u=sa(i.default,i.share);if(u!=="none"&&(gs(e,r,u,null,!1)?(u=e.stateNode,l.paired=u,u.paired=l,Es(e,i.onShare)):Vi(e.child,!1)),t.delete(r),t.size===0)break}}}sd(e)}e=e.sibling}}}function od(e){if(e.tag===30){var t=e.memoizedProps,i=ra(t,e.stateNode),r=ii!==null?ii.get(i):void 0,l=sa(t.default,r!==void 0?t.share:t.exit);l!=="none"&&(gs(e,i,l,null,!1)?r!==void 0?(l=e.stateNode,r.paired=l,l.paired=r,ii.delete(i),Es(e,t.onShare)):Es(e,t.onExit):Vi(e.child,!1)),ii!==null&&sd(e)}else if((e.subtreeFlags&33554432)!==0)for(e=e.child;e!==null;)od(e),e=e.sibling;else ii!==null&&sd(e)}function p0(e){for(e=e.child;e!==null;){if(e.tag===30){var t=e.memoizedProps,i=ra(t,e.stateNode);t=sa(t.default,t.update),e.flags&=-5,t!=="none"&&gs(e,i,t,e.memoizedState=[],!1)}else(e.subtreeFlags&33554432)!==0&&p0(e);e=e.sibling}}function ld(e){if((e.subtreeFlags&18874368)!==0)for(e=e.child;e!==null;){if(e.tag!==22||e.memoizedState===null){if(e.tag===30&&(e.flags&18874368)!==0){var t=e.stateNode;t.paired!==null&&(t.paired=null,Vi(e.child,!1))}ld(e)}e=e.sibling}}function gc(e){if(e.tag===30)e.stateNode.paired=null,Vi(e.child,!1),ld(e);else if((e.subtreeFlags&33554432)!==0)for(e=e.child;e!==null;)gc(e),e=e.sibling;else ld(e)}function m0(e){for(e=e.child;e!==null;)e.tag===30?Vi(e.child,!1):(e.subtreeFlags&33554432)!==0&&m0(e),e=e.sibling}function cd(e,t,i,r,l,u,_){for(var E=!1;t!==null;){if(t.tag===5){var I=t.stateNode;if(u!==null&&Xn<u.length){var K=u[Xn],ae=Gd(I);(K.view||ae.view)&&(E=!0);var ge;if(ge=(e.flags&4)===0)if(ae.clip)ge=!0;else{ge=K.rect;var q=ae.rect;ge=ge.y!==q.y||ge.x!==q.x||ge.height!==q.height||ge.width!==q.width}ge&&(e.flags|=4),ae.abs?ae=!K.abs:(K=K.rect,ae=ae.rect,ae=K.height!==ae.height||K.width!==ae.width),ae&&(e.flags|=32)}else e.flags|=32;(e.flags&4)!==0&&dv(I,Xn===0?i:i+"_"+Xn,l),E&&(e.flags&4)!==0||(Gi===null&&(Gi=[]),Gi.push(I,Xn===0?r:r+"_"+Xn,t.memoizedProps)),Xn++}else(t.tag!==22||t.memoizedState===null)&&(t.tag===30&&_?e.flags|=t.flags&32:cd(e,t.child,i,r,l,u,_)&&(E=!0));t=t.sibling}return E}function g0(e,t){for(e=e.child;e!==null;){if(e.tag===30){var i=e.memoizedProps,r=e.stateNode,l=ra(i,r),u=sa(i.default,i.update),_;_=e.memoizedState,e.memoizedState=null,r=e;var E=e.child;Xn=0,l=cd(r,E,l,l,u,_,!1),(e.flags&4)!==0&&l&&Es(e,i.onUpdate)}else(e.subtreeFlags&33554432)!==0&&g0(e);e=e.sibling}}var bn=!1,It=!1,ji=!1,ud=!1,v0=typeof WeakSet=="function"?WeakSet:Set,En=null,ki=!1,Bo=!1,vc=!1,fd=!1;function S1(e,t,i){if(e=e.containerInfo,Pd=Os,e=Sm(e),Ku(e)){if("selectionStart"in e)var r={start:e.selectionStart,end:e.selectionEnd};else e:{r=(r=e.ownerDocument)&&r.defaultView||window;var l=r.getSelection&&r.getSelection();if(l&&l.rangeCount!==0){r=l.anchorNode;var u=l.anchorOffset,_=l.focusNode;l=l.focusOffset;try{r.nodeType,_.nodeType}catch{r=null;break e}var E=0,I=-1,K=-1,ae=0,ge=0,q=e,ne=null;t:for(;;){for(var Oe;q!==r||u!==0&&q.nodeType!==3||(I=E+u),q!==_||l!==0&&q.nodeType!==3||(K=E+l),q.nodeType===3&&(E+=q.nodeValue.length),(Oe=q.firstChild)!==null;)ne=q,q=Oe;for(;;){if(q===e)break t;if(ne===r&&++ae===u&&(I=E),ne===_&&++ge===l&&(K=E),(Oe=q.nextSibling)!==null)break;q=ne,ne=q.parentNode}q=Oe}r=I===-1||K===-1?null:{start:I,end:K}}else r=null}r=r||{start:0,end:0}}else r=null;for(Id={focusedElem:e,selectionRange:r},Os=!1,i=(i&335544064)===i,En=t,t=i?9270:1024;En!==null;){if(e=En,i&&(r=e.deletions,r!==null))for(u=0;u<r.length;u++)i&&od(r[u]);if(e.alternate===null&&(e.flags&2)!==0)i&&f0(e),_c(i);else{if(e.tag===22){if(r=e.alternate,e.memoizedState!==null){r!==null&&r.memoizedState===null&&i&&od(r),_c(i);continue}else if(r!==null&&r.memoizedState!==null){i&&f0(e),_c(i);continue}}r=e.child,(e.subtreeFlags&t)!==0&&r!==null?(r.return=e,En=r):(i&&p0(e),_c(i))}}ii=null}function _c(e){for(;En!==null;){var t=En,i=e,r=t.alternate,l=t.flags;switch(t.tag){case 0:case 11:case 15:break;case 1:if((l&1024)!==0&&r!==null){i=void 0,l=r.memoizedProps,r=r.memoizedState;var u=t.stateNode;try{var _=Dr(t.type,l);i=u.getSnapshotBeforeUpdate(_,r),u.__reactInternalSnapshotBeforeUpdate=i}catch(E){Ft(t,t.return,E)}}break;case 3:if((l&1024)!==0){if(r=t.stateNode.containerInfo,i=r.nodeType,i===9)kd(r);else if(i===1)switch(r.nodeName){case"HEAD":case"HTML":case"BODY":kd(r);break;default:r.textContent=""}}break;case 5:case 26:case 27:case 6:case 4:case 17:break;case 30:i&&r!==null&&(i=ra(r.memoizedProps,r.stateNode),l=t.memoizedProps,l=sa(l.default,l.update),l!=="none"&&gs(r,i,l,r.memoizedState=[],!0));break;default:if((l&1024)!==0)throw Error(s(163))}if(r=t.sibling,r!==null){r.return=t.return,En=r;break}En=t.return}}function _0(e,t,i){var r=i.flags;switch(i.tag){case 0:case 11:case 15:Xi(e,i),r&4&&Po(5,i);break;case 1:if(Xi(e,i),r&4)if(e=i.stateNode,t===null)try{e.componentDidMount()}catch(_){Ft(i,i.return,_)}else{var l=Dr(i.type,t.memoizedProps);t=t.memoizedState;try{e.componentDidUpdate(l,t,e.__reactInternalSnapshotBeforeUpdate)}catch(_){Ft(i,i.return,_)}}r&64&&s0(i),r&512&&Hi(i,i.return);break;case 3:if(Xi(e,i),r&64&&(e=i.updateQueue,e!==null)){if(t=null,i.child!==null)switch(i.child.tag){case 27:case 5:t=i.child.stateNode;break;case 1:t=i.child.stateNode}try{Zm(e,t)}catch(_){Ft(i,i.return,_)}}break;case 27:t===null&&r&4&&u0(i);case 26:case 5:Xi(e,i),t===null&&r&4&&td(i),r&512&&Hi(i,i.return);break;case 12:Xi(e,i);break;case 31:Xi(e,i),r&4&&M0(e,i);break;case 13:Xi(e,i),r&4&&b0(e,i),r&64&&(e=i.memoizedState,e!==null&&(e=e.dehydrated,e!==null&&(i=L1.bind(null,i),pS(e,i))));break;case 22:if(r=i.memoizedState!==null||bn,!r){var u=t!==null&&t.memoizedState!==null||It;t=bn,l=It,bn=r,(It=u)&&!l?(r=2,(i.subtreeFlags&8772)!==0&&(r|=1),Ci(e,i,r)):Xi(e,i),bn=t,It=l}break;case 30:Xi(e,i),r&512&&Hi(i,i.return);break;case 7:r&512&&Hi(i,i.return);default:Xi(e,i)}}function dd(e,t){for(e=e.child;e!==null;)x0(e,t),e=e.sibling}function x0(e,t){switch(e.tag){case 5:case 26:try{var i=e.stateNode;if(t){var r=i.style;typeof r.setProperty=="function"?r.setProperty("display","none","important"):r.display="none"}else{var l=e.stateNode,u=e.memoizedProps.style,_=u!=null&&u.hasOwnProperty("display")?u.display:null;l.style.display=_==null||typeof _=="boolean"?"":(""+_).trim()}}catch(I){Ft(e,e.return,I)}hd(e,t);break;case 6:try{e.stateNode.nodeValue=t?"":e.memoizedProps,Lt=!0}catch(I){Ft(e,e.return,I)}break;case 18:try{var E=e.stateNode;t?fv(E,!0):fv(e.stateNode,!1)}catch(I){Ft(e,e.return,I)}break;case 22:case 23:e.memoizedState===null&&dd(e,t);break;default:dd(e,t)}}function hd(e,t){if(e.subtreeFlags&67108864)for(e=e.child;e!==null;){e:{var i=e,r=t;switch(i.tag){case 4:x0(i,r);break e;case 22:i.memoizedState===null&&hd(i,r);break e;default:hd(i,r)}}e=e.sibling}}function y0(e){var t=e.alternate;t!==null&&(e.alternate=null,y0(t)),e.child=null,e.deletions=null,e.sibling=null,e.tag===5&&(t=e.stateNode,t!==null&&St(t)),e.stateNode=null,e.return=null,e.dependencies=null,e.memoizedProps=null,e.memoizedState=null,e.pendingProps=null,e.stateNode=null,e.updateQueue=null}var tn=null,Wn=!1;function Ti(e,t,i){for(i=i.child;i!==null;)S0(e,t,i),i=i.sibling}function S0(e,t,i){if(Qt&&typeof Qt.onCommitFiberUnmount=="function")try{Qt.onCommitFiberUnmount(Rt,i)}catch{}switch(i.tag){case 26:It||Un(i,t),Ti(e,t,i),i.memoizedState?i.memoizedState.count--:i.stateNode&&!It&&(i=i.stateNode,i.parentNode.removeChild(i));break;case 27:It||Un(i,t),Io(i);var r=tn,l=Wn;Ka(i.type)&&(tn=i.stateNode,Wn=!1),Ti(e,t,i),Tv(i.stateNode,i.type,i.memoizedProps),tn=r,Wn=l;break;case 5:It||Un(i,t),Io(i);case 6:if(i.tag===6&&Io(i),r=tn,l=Wn,tn=null,Ti(e,t,i),tn=r,Wn=l,tn!==null)if(Wn)try{(tn.nodeType===9?tn.body:tn.nodeName==="HTML"?tn.ownerDocument.body:tn).removeChild(i.stateNode),Lt=!0}catch(u){Ft(i,t,u)}else try{tn.removeChild(i.stateNode),Lt=!0}catch(u){Ft(i,t,u)}break;case 18:tn!==null&&(Wn?(e=tn,uv(e.nodeType===9?e.body:e.nodeName==="HTML"?e.ownerDocument.body:e,i.stateNode),zs(e)):uv(tn,i.stateNode));break;case 4:r=tn,l=Wn,tn=i.stateNode.containerInfo,Wn=!0,Ti(e,t,i),tn=r,Wn=l;break;case 0:case 11:case 14:case 15:ja(2,i,t),It||ja(4,i,t),Ti(e,t,i);break;case 1:It||(Un(i,t),r=i.stateNode,typeof r.componentWillUnmount=="function"&&o0(i,t,r)),Ti(e,t,i);break;case 21:Ti(e,t,i);break;case 22:It=(r=It)||i.memoizedState!==null,Ti(e,t,i),It=r;break;case 30:Un(i,t),Ti(e,t,i);break;case 7:It||Un(i,t),Ti(e,t,i);break;default:Ti(e,t,i)}}function M0(e,t){if(t.memoizedState===null&&(e=t.alternate,e!==null&&(e=e.memoizedState,e!==null))){e=e.dehydrated;try{zs(e)}catch(i){Ft(t,t.return,i)}}}function b0(e,t){if(t.memoizedState===null&&(e=t.alternate,e!==null&&(e=e.memoizedState,e!==null&&(e=e.dehydrated,e!==null))))try{zs(e)}catch(i){Ft(t,t.return,i)}}function M1(e){switch(e.tag){case 31:case 13:case 19:var t=e.stateNode;return t===null&&(t=e.stateNode=new v0),t;case 22:return e=e.stateNode,t=e._retryCache,t===null&&(t=e._retryCache=new v0),t;default:throw Error(s(435,e.tag))}}function xc(e,t){var i=M1(e);t.forEach(function(r){if(!i.has(r)){i.add(r);var l=O1.bind(null,e,r);r.then(l,l)}})}function Gn(e,t,i){var r=t.deletions;if(r!==null)for(var l=0;l<r.length;l++){var u=r[l],_=e,E=t,I=E;e:for(;I!==null;){switch(I.tag){case 27:if(Ka(I.type)){tn=I.stateNode,Wn=!1;break e}break;case 5:tn=I.stateNode,Wn=!1;break e;case 3:case 4:tn=I.stateNode.containerInfo,Wn=!0;break e}I=I.return}if(tn===null)throw Error(s(160));S0(_,E,u),tn=null,Wn=!1,_=u.alternate,_!==null&&(_.return=null),u.return=null}if(t.subtreeFlags&13886)for(t=t.child;t!==null;)E0(t,e,i),t=t.sibling}var Ai=null;function E0(e,t,i){var r=e.alternate,l=e.flags;switch(e.tag){case 0:case 11:case 14:case 15:if(l&4&&(r=e.updateQueue,r=r!==null?r.events:null,r!==null))for(var u=0;u<r.length;u++){var _=r[u];_.ref.impl=_.nextImpl}Gn(t,e,i),Vn(e),l&4&&(ja(3,e,e.return),Po(3,e),ja(5,e,e.return));break;case 1:Gn(t,e,i),Vn(e),l&512&&(It||r===null||Un(r,r.return)),l&64&&bn&&(e=e.updateQueue,e!==null&&(t=e.callbacks,t!==null&&(i=e.shared.hiddenCallbacks,e.shared.hiddenCallbacks=i===null?t:i.concat(t))));break;case 26:if(u=Ai,Gn(t,e,i),Vn(e),l&512&&(It||r===null||Un(r,r.return)),l&4)if(l=r!==null?r.memoizedState:null,i=e.memoizedState,r===null)if(i===null)if(e.stateNode===null)if(bn)e.stateNode=ov(e.type,e.memoizedProps,t.containerInfo,e);else{e:{t=e.type,i=e.memoizedProps,l=u.ownerDocument||u;t:switch(t){case"title":r=l.getElementsByTagName("title")[0],(!r||r[Yt]||r[Ue]||r.namespaceURI==="http://www.w3.org/2000/svg"||r.hasAttribute("itemprop"))&&(r=l.createElement(t),l.head.insertBefore(r,l.querySelector("head > title"))),Nn(r,t,i),r[Ue]=e,Jt(r),t=r;break e;case"link":if(u=Uv("link","href",l).get(t+(i.href||""))){for(_=0;_<u.length;_++)if(r=u[_],r.getAttribute("href")===(i.href==null||i.href===""?null:i.href)&&r.getAttribute("rel")===(i.rel==null?null:i.rel)&&r.getAttribute("title")===(i.title==null?null:i.title)&&r.getAttribute("crossorigin")===(i.crossOrigin==null?null:i.crossOrigin)){u.splice(_,1);break t}}r=l.createElement(t),Nn(r,t,i),l.head.appendChild(r);break;case"meta":if(u=Uv("meta","content",l).get(t+(i.content||""))){for(_=0;_<u.length;_++)if(r=u[_],r.getAttribute("content")===(i.content==null?null:""+i.content)&&r.getAttribute("name")===(i.name==null?null:i.name)&&r.getAttribute("property")===(i.property==null?null:i.property)&&r.getAttribute("http-equiv")===(i.httpEquiv==null?null:i.httpEquiv)&&r.getAttribute("charset")===(i.charSet==null?null:i.charSet)){u.splice(_,1);break t}}r=l.createElement(t),Nn(r,t,i),l.head.appendChild(r);break;default:throw Error(s(468,t))}r[Ue]=e,Jt(r),t=r}e.stateNode=t}else bn||Qd(u,e.type,e.stateNode);else e.stateNode=Dv(u,i,e.memoizedProps);else l!==i?(l===null?(t=r.stateNode,t===null||It||t.parentNode.removeChild(t)):l.count--,i===null?bn||Qd(u,e.type,e.stateNode):Dv(u,i,e.memoizedProps)):i===null&&e.stateNode!==null&&nd(e,e.memoizedProps,r.memoizedProps);break;case 27:Gn(t,e,i),Vn(e),l&512&&(It||r===null||Un(r,r.return)),r!==null&&l&4&&nd(e,e.memoizedProps,r.memoizedProps);break;case 5:if(u=ji,ji=!1,Gn(t,e,i),ji=u,Vn(e),l&512&&(It||r===null||Un(r,r.return)),e.flags&32){t=e.stateNode;try{Jr(t,""),Lt=!0}catch(ae){Ft(e,e.return,ae)}}l&4&&e.stateNode!=null&&(t=e.memoizedProps,nd(e,t,r!==null?r.memoizedProps:t)),l&1024&&(ud=!0);break;case 6:if(Gn(t,e,i),Vn(e),l&4){if(e.stateNode===null)throw Error(s(162));t=e.memoizedProps,i=e.stateNode;try{i.nodeValue=t,Lt=!0}catch(ae){Ft(e,e.return,ae)}}break;case 3:if(Lt=!1,Oc=null,u=Ai,Ai=qo(t.containerInfo),Gn(t,e,i),Ai=u,Vn(e),l&4&&r!==null&&r.memoizedState.isDehydrated)try{zs(t.containerInfo)}catch(ae){Ft(e,e.return,ae)}ud&&(ud=!1,T0(e)),Lt=!1;break;case 4:l=ji,ji=bn,r=Xp(),u=Ai,Ai=qo(e.stateNode.containerInfo),Gn(t,e,i),Vn(e),Ai=u,Lt&&Bo&&(vc=!0),Lt=r,ji=l;break;case 12:Gn(t,e,i),Vn(e);break;case 31:Gn(t,e,i),Vn(e),l&4&&(t=e.updateQueue,t!==null&&(e.updateQueue=null,xc(e,t)));break;case 13:Gn(t,e,i),Vn(e),e.child.flags&8192&&e.memoizedState!==null!=(r!==null&&r.memoizedState!==null)&&(Mc=k()),l&4&&(t=e.updateQueue,t!==null&&(e.updateQueue=null,xc(e,t)));break;case 22:u=e.memoizedState!==null,_=r!==null&&r.memoizedState!==null;var E=bn,I=It,K=ji;bn=E||u,ji=K||u,It=I||_,Gn(t,e,i),It=I,ji=K,bn=E,Vn(e),l&8192&&(t=e.stateNode,t._visibility=u?t._visibility&-2:t._visibility|1,!u||r===null||_||bn||It||(t=_||It,i=bn,r=It,bn=u||bn,It=t,ka(e,2),bn=i,It=r),!u&&ji||dd(e,u)),l&4&&(t=e.updateQueue,t!==null&&(i=t.retryQueue,i!==null&&(t.retryQueue=null,xc(e,i))));break;case 19:Gn(t,e,i),Vn(e),l&4&&(t=e.updateQueue,t!==null&&(e.updateQueue=null,xc(e,t)));break;case 30:l&512&&(It||r===null||Un(r,r.return)),l=Xp(),u=Bo,_=(i&335544064)===i,E=e.memoizedProps,Bo=_&&sa(E.default,E.update)!=="none",Gn(t,e,i),Vn(e),_&&r!==null&&Lt&&(e.flags|=4),Bo=u,Lt=l;break;case 21:break;case 7:l&512&&(It||r===null||Un(r,r.return)),r&&r.stateNode!==null&&(r.stateNode._fragmentFiber=e);default:Gn(t,e,i),Vn(e)}}function Vn(e){var t=e.flags;if(t&2){try{for(var i,r=e.return;r!==null;){if(c0(r)){i=r;break}r=r.return}r=null;for(var l=e.return;l!==null;){if(ed(l)){var u=l.stateNode;r===null?r=[u]:r.push(u)}if($f(l))break;l=l.return}var _=r;if(i==null)throw Error(s(160));switch(i.tag){case 27:var E=i.stateNode,I=id(e);hc(e,I,E,_);break;case 5:var K=i.stateNode;i.flags&32&&(Jr(K,""),i.flags&=-33);var ae=id(e);hc(e,ae,K,_);break;case 3:case 4:var ge=i.stateNode.containerInfo,q=id(e);ad(e,q,ge,_);break;default:throw Error(s(161))}}catch(ne){Ft(e,e.return,ne)}e.flags&=-3}t&4096&&(e.flags&=-4097)}function T0(e){if(e.subtreeFlags&1024)for(e=e.child;e!==null;){var t=e;T0(t),t.tag===5&&t.flags&1024&&(t=t.stateNode,Os=!0,t.reset(),Os=!1),e=e.sibling}}function vs(e,t){if(t.subtreeFlags&9270)for(t=t.child;t!==null;)A0(t,e),t=t.sibling;else g0(t)}function A0(e,t){var i=e.alternate;if(i===null)rd(e,!1);else switch(e.tag){case 3:if(fd=ki=!1,d0(),vs(t,e),!ki&&!vc){if(e=Gi,e!==null)for(var r=0;r<e.length;r+=3){i=e[r];var l=e[r+1];hv(i,e[r+2]),i=i.ownerDocument.documentElement,i!==null&&i.animate({opacity:[0,0],pointerEvents:["none","none"]},{duration:0,fill:"forwards",pseudoElement:"::view-transition-group("+l+")"})}e=t.containerInfo,e=e.nodeType===9?e.documentElement:e.ownerDocument.documentElement,e!==null&&e.style.viewTransitionName===""&&(e.style.viewTransitionName="none",e.animate({opacity:[0,0],pointerEvents:["none","none"]},{duration:0,fill:"forwards",pseudoElement:"::view-transition-group(root)"}),e.animate({width:[0,0],height:[0,0]},{duration:0,fill:"forwards",pseudoElement:"::view-transition"})),fd=!0}Gi=null;break;case 5:vs(t,e);break;case 4:r=ki,ki=!1,vs(t,e),ki&&(vc=!0),ki=r;break;case 22:e.memoizedState===null&&(i.memoizedState!==null?rd(e,!1):vs(t,e));break;case 30:r=ki,l=d0(),ki=!1,vs(t,e),ki&&(e.flags|=4);var u=e.memoizedProps,_=e.stateNode;t=ra(u,_),_=ra(i.memoizedProps,_);var E=sa(u.default,u.update);E==="none"?t=!1:(u=i.memoizedState,i.memoizedState=null,i=e.child,Xn=0,t=cd(e,i,t,_,E,u,!0),Xn!==(u===null?0:u.length)&&(e.flags|=32)),(e.flags&4)!==0&&t?(Es(e,e.memoizedProps.onUpdate),Gi=l):l!==null&&(l.push.apply(l,Gi),Gi=l),ki=(e.flags&32)!==0?!0:r;break;default:vs(t,e)}}function Xi(e,t){if(t.subtreeFlags&8772)for(t=t.child;t!==null;)_0(e,t.alternate,t),t=t.sibling}function ka(e,t){for(e=e.child;e!==null;){var i=e,r=t;switch(i.tag){case 0:case 11:case 14:case 15:ja(4,i,i.return),ka(i,r);break;case 1:Un(i,i.return);var l=i.stateNode;typeof l.componentWillUnmount=="function"&&o0(i,i.return,l),ka(i,r);break;case 27:(r&2)!==0&&Tv(i.stateNode,i.type,i.memoizedProps);case 5:Un(i,i.return),i.tag!==5&&i.tag!==27||Io(i),ka(i,r);break;case 6:Io(i);break;case 26:Un(i,i.return),l=i.stateNode,i.memoizedState!==null||l===null||It||l.parentNode.removeChild(l),ka(i,r);break;case 22:i.memoizedState===null&&ka(i,r);break;case 30:Un(i,i.return),ka(i,r);break;case 7:Un(i,i.return);default:ka(i,r)}e=e.sibling}}function Ci(e,t,i){for(i=(t.subtreeFlags&8772)!==0?i:i&-2,t=t.child;t!==null;){var r=t.alternate,l=e,u=t,_=u.flags,E=(i&1)!==0;switch(u.tag){case 0:case 11:case 15:Ci(l,u,i),Po(4,u);break;case 1:if(Ci(l,u,i),r=u,l=r.stateNode,typeof l.componentDidMount=="function")try{l.componentDidMount()}catch(ae){Ft(r,r.return,ae)}if(r=u,l=r.updateQueue,l!==null){var I=r.stateNode;try{var K=l.shared.hiddenCallbacks;if(K!==null)for(l.shared.hiddenCallbacks=null,l=0;l<K.length;l++)Ym(K[l],I)}catch(ae){Ft(r,r.return,ae)}}E&&_&64&&s0(u),Hi(u,u.return);break;case 27:(i&2)!==0&&u0(u);case 5:u.tag!==5&&u.tag!==27||l0(u),Ci(l,u,i),E&&r===null&&_&4&&td(u),Hi(u,u.return);break;case 6:l0(u);break;case 26:I=u.stateNode,u.memoizedState!==null||I===null||bn||Qd(qo(I.ownerDocument),u.type,I),Ci(l,u,i),E&&r===null&&_&4&&td(u),Hi(u,u.return);break;case 12:Ci(l,u,i);break;case 31:Ci(l,u,i),E&&_&4&&M0(l,u);break;case 13:Ci(l,u,i),E&&_&4&&b0(l,u);break;case 22:u.memoizedState===null&&Ci(l,u,i),Hi(u,u.return);break;case 30:Ci(l,u,i),Hi(u,u.return);break;case 7:Hi(u,u.return);default:Ci(l,u,i)}t=t.sibling}}function pd(e,t){var i=null;e!==null&&e.memoizedState!==null&&e.memoizedState.cachePool!==null&&(i=e.memoizedState.cachePool.pool),e=null,t.memoizedState!==null&&t.memoizedState.cachePool!==null&&(e=t.memoizedState.cachePool.pool),e!==i&&(e!=null&&e.refCount++,i!=null&&bo(i))}function md(e,t){e=null,t.alternate!==null&&(e=t.alternate.memoizedState.cache),t=t.memoizedState.cache,t!==e&&(t.refCount++,e!=null&&bo(e))}function gi(e,t,i,r){var l=(i&335544064)===i;if(t.subtreeFlags&(l?10262:10256))for(t=t.child;t!==null;)C0(e,t,i,r),t=t.sibling;else l&&m0(t)}function C0(e,t,i,r){var l=(i&335544064)===i;l&&t.alternate===null&&t.return!==null&&t.return.alternate!==null&&gc(t);var u=t.flags;switch(t.tag){case 0:case 11:case 15:gi(e,t,i,r),u&2048&&Po(9,t);break;case 1:gi(e,t,i,r);break;case 3:gi(e,t,i,r),l&&fd&&(e=e.containerInfo,e=e.nodeType===9?e.body:e.nodeName==="HTML"?e.ownerDocument.body:e,e.style.viewTransitionName==="root"&&(e.style.viewTransitionName=""),e=e.ownerDocument.documentElement,e!==null&&e.style.viewTransitionName==="none"&&(e.style.viewTransitionName="")),u&2048&&(u=null,t.alternate!==null&&(u=t.alternate.memoizedState.cache),t=t.memoizedState.cache,t!==u&&(t.refCount++,u!=null&&bo(u)));break;case 12:if(u&2048){gi(e,t,i,r),u=t.stateNode;try{var _=t.memoizedProps,E=_.id,I=_.onPostCommit;typeof I=="function"&&I(E,t.alternate===null?"mount":"update",u.passiveEffectDuration,-0)}catch(K){Ft(t,t.return,K)}}else gi(e,t,i,r);break;case 31:gi(e,t,i,r);break;case 13:gi(e,t,i,r);break;case 23:break;case 22:_=t.stateNode,E=t.alternate,t.memoizedState!==null?(l&&E!==null&&E.memoizedState===null&&gc(E),_._visibility&2?gi(e,t,i,r):Fo(e,t)):(l&&E!==null&&E.memoizedState!==null&&gc(t),_._visibility&2?gi(e,t,i,r):(_._visibility|=2,_s(e,t,i,r,(t.subtreeFlags&10256)!==0||!1))),u&2048&&pd(E,t);break;case 24:gi(e,t,i,r),u&2048&&md(t.alternate,t);break;case 30:l&&(u=t.alternate,u!==null&&(Vi(u.child,!0),Vi(t.child,!0))),gi(e,t,i,r);break;default:gi(e,t,i,r)}}function _s(e,t,i,r,l){for(l=l&&((t.subtreeFlags&10256)!==0||!1),t=t.child;t!==null;){var u=e,_=t,E=i,I=r,K=_.flags;switch(_.tag){case 0:case 11:case 15:_s(u,_,E,I,l),Po(8,_);break;case 23:break;case 22:var ae=_.stateNode;_.memoizedState!==null?ae._visibility&2?_s(u,_,E,I,l):Fo(u,_):(ae._visibility|=2,_s(u,_,E,I,l)),l&&K&2048&&pd(_.alternate,_);break;case 24:_s(u,_,E,I,l),l&&K&2048&&md(_.alternate,_);break;default:_s(u,_,E,I,l)}t=t.sibling}}function Fo(e,t){if(t.subtreeFlags&10256)for(t=t.child;t!==null;){var i=e,r=t,l=r.flags;switch(r.tag){case 22:Fo(i,r),l&2048&&pd(r.alternate,r);break;case 24:Fo(i,r),l&2048&&md(r.alternate,r);break;default:Fo(i,r)}t=t.sibling}}var Ur=8192;function Nr(e,t,i){if(e.subtreeFlags&Ur)for(e=e.child;e!==null;)R0(e,t,i),e=e.sibling}function R0(e,t,i){switch(e.tag){case 26:Nr(e,t,i),e.flags&Ur&&(e.memoizedState!==null?RS(i,Ai,e.memoizedState,e.memoizedProps):(e=e.stateNode,(t&335544128)===t&&zv(i,e)));break;case 5:Nr(e,t,i),e.flags&Ur&&(e=e.stateNode,(t&335544128)===t&&zv(i,e));break;case 3:case 4:var r=Ai;Ai=qo(e.stateNode.containerInfo),Nr(e,t,i),Ai=r;break;case 22:e.memoizedState===null&&(r=e.alternate,r!==null&&r.memoizedState!==null?(r=Ur,Ur=16777216,Nr(e,t,i),Ur=r):Nr(e,t,i));break;case 30:if((e.flags&Ur)!==0&&(r=e.memoizedProps.name,r!=null&&r!=="auto")){var l=e.stateNode;l.paired=null,ii===null&&(ii=new Map),ii.set(r,l)}Nr(e,t,i);break;default:Nr(e,t,i)}}function w0(e){var t=e.alternate;if(t!==null&&(e=t.child,e!==null)){t.child=null;do t=e.sibling,e.sibling=null,e=t;while(e!==null)}}function Ho(e){var t=e.deletions;if((e.flags&16)!==0){if(t!==null)for(var i=0;i<t.length;i++){var r=t[i];En=r,U0(r,e)}w0(e)}if(e.subtreeFlags&10256)for(e=e.child;e!==null;)D0(e),e=e.sibling}function D0(e){switch(e.tag){case 0:case 11:case 15:Ho(e),e.flags&2048&&ja(9,e,e.return);break;case 3:Ho(e);break;case 12:Ho(e);break;case 22:var t=e.stateNode;e.memoizedState!==null&&t._visibility&2&&(e.return===null||e.return.tag!==13)?(t._visibility&=-3,yc(e)):Ho(e);break;default:Ho(e)}}function yc(e){var t=e.deletions;if((e.flags&16)!==0){if(t!==null)for(var i=0;i<t.length;i++){var r=t[i];En=r,U0(r,e)}w0(e)}for(e=e.child;e!==null;){switch(t=e,t.tag){case 0:case 11:case 15:ja(8,t,t.return),yc(t);break;case 22:i=t.stateNode,i._visibility&2&&(i._visibility&=-3,yc(t));break;default:yc(t)}e=e.sibling}}function U0(e,t){for(;En!==null;){var i=En;switch(i.tag){case 0:case 11:case 15:ja(8,i,t);break;case 23:case 22:if(i.memoizedState!==null&&i.memoizedState.cachePool!==null){var r=i.memoizedState.cachePool.pool;r!=null&&r.refCount++}break;case 24:bo(i.memoizedState.cache)}if(r=i.child,r!==null)r.return=i,En=r;else e:for(i=e;En!==null;){r=En;var l=r.sibling,u=r.return;if(y0(r),r===i){En=null;break e}if(l!==null){l.return=u,En=l;break e}En=u}}}var b1={getCacheForType:function(e){var t=Rn(un),i=t.data.get(e);return i===void 0&&(i=e(),t.data.set(e,i)),i},cacheSignal:function(){return Rn(un).controller.signal}},E1=typeof WeakMap=="function"?WeakMap:Map,Pt=0,qt=null,Mt=null,At=0,Bt=0,ai=null,Xa=!1,xs=!1,gd=!1,ma=0,rn=0,Wa=0,Lr=0,Sc=0,ri=0,ys=0,Go=null,qn=null,vd=!1,Mc=0,N0=0,bc=1/0,Ec=null,qa=null,nn=0,Ri=null,Or=null,Wi=0,_d=0,xd=null,L0=null,Ss=null,Ms=null,bs=null,Vo=0,Tc=null;function si(){return(Pt&2)!==0&&At!==0?At&-At:Ee.T!==null?wd():$()}function O0(){if(ri===0)if((At&536870912)===0||_t){var e=pr;pr<<=1,(pr&3932160)===0&&(pr=262144),ri=e}else ri=536870912;return e=wn.current,e!==null&&(e.flags|=32),ri}function Es(e,t){if(t!=null){var i=e.stateNode,r=i.ref;r===null&&(r=i.ref=pv(ra(e.memoizedProps,i))),Ms===null&&(Ms=[]),Ms.push(t.bind(null,r))}}function Yn(e,t,i){(e===qt&&(Bt===2||Bt===9)||e.cancelPendingCommit!==null)&&(Ts(e,0),Ya(e,At,ri,!1)),mr(e,i),((Pt&2)===0||e!==qt)&&(e===qt&&((Pt&2)===0&&(Lr|=i),rn===4&&Ya(e,At,ri,!1)),qi(e))}function z0(e,t,i){if((Pt&6)!==0)throw Error(s(327));var r=!i&&(t&127)===0&&(t&e.expiredLanes)===0||Ra(e,t),l=r?C1(e,t):Sd(e,t,!0),u=r;do{if(l===0){xs&&!r&&Ya(e,t,0,!1);break}else{if(i=e.current.alternate,u&&!T1(i)){l=Sd(e,t,!1),u=!1;continue}if(l===2){if(u=t,e.errorRecoveryDisabledLanes&u)var _=0;else _=e.pendingLanes&-536870913,_=_!==0?_:_&536870912?536870912:0;if(_!==0){t=_;e:{var E=e;l=Go;var I=E.current.memoizedState.isDehydrated;if(I&&(Ts(E,_).flags|=256),_=Sd(E,_,!1),_!==2&&_!==6){if(gd&&!I){E.errorRecoveryDisabledLanes|=u,Lr|=u,l=4;break e}u=qn,qn=l,u!==null&&(qn===null?qn=u:qn.push.apply(qn,u))}l=_}if(u=!1,l!==2)continue}}if(l===1){Ts(e,0),Ya(e,t,0,!0);break}e:{switch(r=e,u=l,u){case 0:case 1:throw Error(s(345));case 4:if((t&4194048)!==t&&(t&62914560)!==t)break;case 6:Ya(r,t,ri,!Xa);break e;case 2:qn=null;break;case 3:case 5:break;default:throw Error(s(329))}if((t&62914560)===t&&(l=Mc+300-k(),10<l)){if(Ya(r,t,ri,!Xa),ta(r,0,!0)!==0)break e;Wi=t,r.timeoutHandle=Hd(P0.bind(null,r,i,qn,Ec,vd,t,ri,Lr,ys,Xa,u,"Throttled",-0,0),l);break e}P0(r,i,qn,Ec,vd,t,ri,Lr,ys,Xa,u,null,-0,0)}}break}while(!0);qi(e)}function P0(e,t,i,r,l,u,_,E,I,K,ae,ge,q,ne){e.timeoutHandle=-1;var Oe=t.subtreeFlags,We=(u&335544064)===u;if(ge=null,(We||Oe&8192||(Oe&16785408)===16785408)&&(ge={stylesheets:null,count:0,imgCount:0,imgBytes:0,suspenseyImages:[],waitingForImages:!0,waitingForViewTransition:!1,unsuspend:Ii},ii=null,R0(t,u,ge),We&&(Oe=ge,We=e.containerInfo,We=(We.nodeType===9?We:We.ownerDocument).__reactViewTransition,We!=null&&(Oe.count++,Oe.waitingForViewTransition=!0,Oe=Ko.bind(Oe),We.finished.then(Oe,Oe))),Oe=(u&62914560)===u?Mc-k():(u&4194048)===u?N0-k():0,Oe=wS(ge,Oe),Oe!==null)){Wi=u,e.cancelPendingCommit=Oe(k0.bind(null,e,t,u,i,r,l,_,E,I,K,ae,ge,null,q,ne)),Ya(e,u,_,!K);return}k0(e,t,u,i,r,l,_,E,I,K,ae,ge)}function T1(e){for(var t=e;;){var i=t.tag;if((i===0||i===11||i===15)&&t.flags&16384&&(i=t.updateQueue,i!==null&&(i=i.stores,i!==null)))for(var r=0;r<i.length;r++){var l=i[r],u=l.getSnapshot;l=l.value;try{if(!ti(u(),l))return!1}catch{return!1}}if(i=t.child,t.subtreeFlags&16384&&i!==null)i.return=t,t=i;else{if(t===e)break;for(;t.sibling===null;){if(t.return===null||t.return===e)return!0;t=t.return}t.sibling.return=t.return,t=t.sibling}}return!0}function Ya(e,t,i,r){t=co(e,t),t&=~Sc,t&=~Lr,e.suspendedLanes|=t,e.pingedLanes&=~t,r&&(e.warmLanes|=t),r=e.expirationTimes;for(var l=t;0<l;){var u=31-On(l),_=1<<u;r[u]=-1,l&=~_}i!==0&&bl(e,i,t)}function Ac(){return(Pt&6)===0?(jo(0),!1):!0}function yd(){if(Mt!==null){if(Bt===0)var e=Mt.return;else e=Mt,ca=Sr=null,Rf(e),fs=null,Ao=0,e=Mt;for(;e!==null;)r0(e.alternate,e),e=e.return;Mt=null}}function Ts(e,t){var i=e.timeoutHandle;return i!==-1&&(e.timeoutHandle=-1,Z1(i)),i=e.cancelPendingCommit,i!==null&&(e.cancelPendingCommit=null,i()),Wi=0,yd(),qt=e,Mt=i=oa(e.current,null),At=t,Bt=0,ai=null,Xa=!1,xs=Ra(e,t),gd=!1,ys=ri=Sc=Lr=Wa=rn=0,qn=Go=null,vd=!1,ma=co(e,t),Ol(),i}function I0(e,t){ht=null,Ee.H=rc,t===us||t===Xl?(t=km(),Bt=3):t===mf?(t=km(),Bt=4):Bt=t===jf?8:t!==null&&typeof t=="object"&&typeof t.then=="function"?6:1,ai=t,Mt===null&&(rn=1,sc(e,di(t,e.current)))}function B0(){var e=wn.current;return e===null?!0:(At&4194048)===At?Pn===null:(At&62914560)===At||(At&536870912)!==0?e===Pn:!1}function F0(){var e=Ee.H;return Ee.H=rc,e===null?rc:e}function H0(){var e=Ee.A;return Ee.A=b1,e}function Cc(){rn=4,Xa||(At&4194048)!==At&&wn.current!==null||(xs=!0),(Wa&134217727)===0&&(Lr&134217727)===0||qt===null||Ya(qt,At,ri,!1)}function Sd(e,t,i){var r=Pt;Pt|=2;var l=F0(),u=H0();(qt!==e||At!==t)&&(Ec=null,Ts(e,t)),t=!1;var _=rn;e:do try{if(Bt!==0&&Mt!==null){var E=Mt,I=ai;switch(Bt){case 8:yd(),_=6;break e;case 3:case 2:case 9:case 6:wn.current===null&&(t=!0);var K=Bt;if(Bt=0,ai=null,As(e,E,I,K),i&&xs){_=0;break e}break;default:K=Bt,Bt=0,ai=null,As(e,E,I,K)}}A1(),_=rn;break}catch(ae){I0(e,ae)}while(!0);return t&&e.shellSuspendCounter++,ca=Sr=null,Pt=r,Ee.H=l,Ee.A=u,Mt===null&&(qt=null,At=0,Ol()),_}function A1(){for(;Mt!==null;)G0(Mt)}function C1(e,t){var i=Pt;Pt|=2;var r=F0(),l=H0();qt!==e||At!==t?(Ec=null,bc=k()+500,Ts(e,t)):xs=Ra(e,t);e:do try{if(Bt!==0&&Mt!==null){t=Mt;var u=ai;t:switch(Bt){case 1:Bt=0,ai=null,As(e,t,u,1);break;case 2:case 9:if(Vm(u)){Bt=0,ai=null,V0(t);break}t=function(){Bt!==2&&Bt!==9||qt!==e||(Bt=7),qi(e)},u.then(t,t);break e;case 3:Bt=7;break e;case 4:Bt=5;break e;case 7:Vm(u)?(Bt=0,ai=null,V0(t)):(Bt=0,ai=null,As(e,t,u,7));break;case 5:var _=null;switch(Mt.tag){case 26:_=Mt.memoizedState;case 5:case 27:var E=Mt;if(_?Lv(_):E.stateNode.complete){Bt=0,ai=null;var I=E.sibling;if(I!==null)Mt=I;else{var K=E.return;K!==null?(Mt=K,Rc(K)):Mt=null}break t}}Bt=0,ai=null,As(e,t,u,5);break;case 6:Bt=0,ai=null,As(e,t,u,6);break;case 8:yd(),rn=6;break e;default:throw Error(s(462))}}R1();break}catch(ae){I0(e,ae)}while(!0);return ca=Sr=null,Ee.H=r,Ee.A=l,Pt=i,Mt!==null?0:(qt=null,At=0,Ol(),rn)}function R1(){for(;Mt!==null&&!dt();)G0(Mt)}function G0(e){var t=i0(e.alternate,e,ma);e.memoizedProps=e.pendingProps,t===null?Rc(e):Mt=t}function V0(e){var t=e,i=t.alternate;switch(t.tag){case 15:case 0:t=Kg(i,t,t.pendingProps,t.type,void 0,At);break;case 11:t=Kg(i,t,t.pendingProps,t.type.render,t.ref,At);break;case 5:Rf(t);var r=t;r===Mn&&(_t?(Hl(r),r.tag===5&&r.stateNode!=null&&(Zt=r.stateNode)):(Hl(r),_t=!0));default:r0(i,t),t=Mt=Um(t,ma),t=i0(i,t,ma)}e.memoizedProps=e.pendingProps,t===null?Rc(e):Mt=t}function As(e,t,i,r){ca=Sr=null,Rf(t),fs=null,Ao=0;var l=t.return;try{if(m1(e,l,t,i,At)){rn=1,sc(e,di(i,e.current)),Mt=null;return}}catch(u){if(l!==null)throw Mt=l,u;rn=1,sc(e,di(i,e.current)),Mt=null;return}t.flags&32768?(_t||r===1?e=!0:xs||(At&536870912)!==0?e=!1:(Xa=e=!0,(r===2||r===9||r===3||r===6)&&(r=wn.current,r!==null&&r.tag===13&&(r.flags|=16384))),j0(t,e)):Rc(t)}function Rc(e){var t=e;do{if((t.flags&32768)!==0){j0(t,Xa);return}e=t.return;var i=x1(t.alternate,t,ma);if(i!==null){Mt=i;return}if(t=t.sibling,t!==null){Mt=t;return}Mt=t=e}while(t!==null);rn===0&&(rn=5)}function j0(e,t){do{var i=y1(e.alternate,e);if(i!==null){i.flags&=32767,Mt=i;return}if(i=e.return,i!==null&&(i.flags|=32768,i.subtreeFlags=0,i.deletions=null),!t&&(e=e.sibling,e!==null)){Mt=e;return}Mt=e=i}while(e!==null);rn=6,Mt=null}function k0(e,t,i,r,l,u,_,E,I,K,ae,ge){e.cancelPendingCommit=null;do wc();while(nn!==0);if((Pt&6)!==0)throw Error(s(327));if(t!==null){if(t===e.current)throw Error(s(177));e===qt&&(Mt=qt=null,At=0),Or=t,Ri=e,Wi=i,xd=l,L0=r,w1(e,t,i,_,E,I,ge)}}function w1(e,t,i,r,l,u,_){var E=t.lanes|t.childLanes;if(_d=E,E|=tf,Nu(e,i,E,r,l,u),Ms=null,(i&335544064)===i?(bs=i1(e),r=10262):(bs=null,r=10256),(t.subtreeFlags&r)!==0||(t.flags&r)!==0?(e.callbackNode=null,e.callbackPriority=0,z1(Fe,function(){return Td(),null})):(e.callbackNode=null,e.callbackPriority=0),pc=!1,r=(t.flags&13878)!==0,(t.subtreeFlags&13878)!==0||r){r=Ee.T,Ee.T=null,l=F.p,F.p=2,u=Pt,Pt|=4;try{S1(e,t,i)}finally{Pt=u,F.p=l,Ee.T=r}}nn=1,pc?Ss=tS(_,e.containerInfo,bs,Md,bd,U1,Ed,Td,D1):(Md(),bd(),Ed())}function D1(e){if(nn!==0){var t=Ri.onRecoverableError;t(e,{componentStack:null})}}function U1(){nn===3&&(nn=0,A0(Or,Ri),nn=4)}function Md(){if(nn===1){nn=0;var e=Ri,t=Or,i=Wi,r=(t.flags&13878)!==0;if((t.subtreeFlags&13878)!==0||r){r=Ee.T,Ee.T=null;var l=F.p;F.p=2;var u=Pt;Pt|=4;try{Bo=vc=!1,E0(t,e,i),i=Id;var _=Sm(e.containerInfo),E=i.focusedElem,I=i.selectionRange;if(_!==E&&E&&E.ownerDocument&&ym(E.ownerDocument.documentElement,E)){if(I!==null&&Ku(E)){var K=I.start,ae=I.end;if(ae===void 0&&(ae=K),"selectionStart"in E)E.selectionStart=K,E.selectionEnd=Math.min(ae,E.value.length);else{var ge=E.ownerDocument||document,q=ge&&ge.defaultView||window;if(q.getSelection){var ne=q.getSelection(),Oe=E.textContent.length,We=Math.min(I.start,Oe),pt=I.end===void 0?We:Math.min(I.end,Oe);!ne.extend&&We>pt&&(_=pt,pt=We,We=_);var Y=xm(E,We),G=xm(E,pt);if(Y&&G&&(ne.rangeCount!==1||ne.anchorNode!==Y.node||ne.anchorOffset!==Y.offset||ne.focusNode!==G.node||ne.focusOffset!==G.offset)){var ee=ge.createRange();ee.setStart(Y.node,Y.offset),ne.removeAllRanges(),We>pt?(ne.addRange(ee),ne.extend(G.node,G.offset)):(ee.setEnd(G.node,G.offset),ne.addRange(ee))}}}}for(ge=[],ne=E;ne=ne.parentNode;)ne.nodeType===1&&ge.push({element:ne,left:ne.scrollLeft,top:ne.scrollTop});for(typeof E.focus=="function"&&E.focus(),E=0;E<ge.length;E++){var me=ge[E];me.element.scrollLeft=me.left,me.element.scrollTop=me.top}}Os=!!Pd,Id=Pd=null}finally{Pt=u,F.p=l,Ee.T=r}}e.current=t,nn=2}}function bd(){if(nn===2){nn=0;var e=Ri,t=Or,i=(t.flags&8772)!==0;if((t.subtreeFlags&8772)!==0||i){i=Ee.T,Ee.T=null;var r=F.p;F.p=2;var l=Pt;Pt|=4;try{_0(e,t.alternate,t)}finally{Pt=l,F.p=r,Ee.T=i}}nn=3}}function Ed(){if(nn===4||nn===3){nn=0;var e=Ss;Ss=null,Gt();var t=Ri,i=Or,r=Wi,l=L0,u=(r&335544064)===r?10262:10256;if((i.subtreeFlags&u)!==0||(i.flags&u)!==0?nn=5:(nn=0,Or=Ri=null,X0(t,t.pendingLanes)),u=t.pendingLanes,u===0&&(qa=null),le(r),i=i.stateNode,Qt&&typeof Qt.onCommitFiberRoot=="function")try{Qt.onCommitFiberRoot(Rt,i,void 0,(i.current.flags&128)===128)}catch{}if(l!==null){i=Ee.T,u=F.p,F.p=2,Ee.T=null;try{for(var _=t.onRecoverableError,E=0;E<l.length;E++){var I=l[E];_(I.value,{componentStack:I.stack})}}finally{Ee.T=i,F.p=u}}if(l=Ms,_=bs,bs=null,l!==null&&(Ms=null,_===null&&(_=[]),e!==null))for(I=0;I<l.length;I++)i=(0,l[I])(_),i!==void 0&&e.finished.finally(i);(Wi&3)!==0&&wc(),qi(t),u=t.pendingLanes,(r&261930)!==0&&(u&42)!==0?t===Tc?Vo++:(Vo=0,Tc=t):(Vo=0,Tc=null),jo(0)}}function X0(e,t){(e.pooledCacheLanes&=t)===0&&(t=e.pooledCache,t!=null&&(e.pooledCache=null,bo(t)))}function wc(){return Ss!==null&&(Ss.skipTransition(),Ss=null),Md(),bd(),Ed(),Td()}function Td(){if(nn!==5)return!1;var e=Ri,t=_d;_d=0;var i=le(Wi),r=Ee.T,l=F.p;try{F.p=32>i?32:i,Ee.T=null,i=xd,xd=null;var u=Ri,_=Wi;if(nn=0,Or=Ri=null,Wi=0,(Pt&6)!==0)throw Error(s(331));var E=Pt;if(Pt|=4,D0(u.current),C0(u,u.current,_,i),Pt=E,jo(0,!1),Qt&&typeof Qt.onPostCommitFiberRoot=="function")try{Qt.onPostCommitFiberRoot(Rt,u)}catch{}return!0}finally{F.p=l,Ee.T=r,X0(e,t)}}function W0(e,t,i){t=di(i,t),t=Vf(e.stateNode,t,2),e=Fa(e,t,2),e!==null&&(mr(e,2),qi(e))}function Ft(e,t,i){if(e.tag===3)W0(e,e,i);else for(;t!==null;){if(t.tag===3){W0(t,e,i);break}else if(t.tag===1){var r=t.stateNode;if(typeof t.type.getDerivedStateFromError=="function"||typeof r.componentDidCatch=="function"&&(qa===null||!qa.has(r))){e=di(i,e),i=Vg(2),r=Fa(t,i,2),r!==null&&(jg(i,r,t,e),mr(r,2),qi(r));break}}t=t.return}}function Ad(e,t,i){var r=e.pingCache;if(r===null){r=e.pingCache=new E1;var l=new Set;r.set(t,l)}else l=r.get(t),l===void 0&&(l=new Set,r.set(t,l));l.has(i)||(gd=!0,l.add(i),e=N1.bind(null,e,t,i),t.then(e,e))}function N1(e,t,i){var r=e.pingCache;r!==null&&r.delete(t),e.pingedLanes|=e.suspendedLanes&i,e.warmLanes&=~i,qt===e&&(At&i)===i&&((rn===4||rn===3&&(At&62914560)===At&&300>k()-Mc)&&(Pt&2)===0?Ts(e,0):Sc|=i,ys===At&&(ys=0)),qi(e)}function q0(e,t){t===0&&(t=Ml()),e=_r(e,t),e!==null&&(mr(e,t),qi(e))}function L1(e){var t=e.memoizedState,i=0;t!==null&&(i=t.retryLane),q0(e,i)}function O1(e,t){var i=0;switch(e.tag){case 31:case 13:var r=e.stateNode,l=e.memoizedState;l!==null&&(i=l.retryLane);break;case 19:r=e.stateNode;break;case 22:r=e.stateNode._retryCache;break;default:throw Error(s(314))}r!==null&&r.delete(t),q0(e,i)}function z1(e,t){return je(e,t)}var Cs=null,Rs=null,Cd=!1,Dc=!1,Rd=!1,Za=0;function qi(e){e!==Rs&&e.next===null&&(Rs===null?Cs=Rs=e:Rs=Rs.next=e),Dc=!0,Cd||(Cd=!0,I1())}function jo(e,t){if(!Rd&&Dc){Rd=!0;do for(var i=!1,r=Cs;r!==null;){if(e!==0){var l=r.pendingLanes;if(l===0)var u=0;else{var _=r.suspendedLanes,E=r.pingedLanes;u=(1<<31-On(42|e)+1)-1,u&=l&~(_&~E),u=u&201326741?u&201326741|1:u?u|2:0}u!==0&&(i=!0,Q0(r,u))}else u=At,u=ta(r,r===qt?u:0,r.cancelPendingCommit!==null||r.timeoutHandle!==-1),(u&3)===0||Ra(r,u)||(i=!0,Q0(r,u));r=r.next}while(i);Rd=!1}}function P1(){Y0()}function Y0(){Dc=Cd=!1;var e=0;Za!==0&&Y1()&&(e=Za);for(var t=k(),i=null,r=Cs;r!==null;){var l=r.next,u=Z0(r,t);u===0?(r.next=null,i===null?Cs=l:i.next=l,l===null&&(Rs=i)):(i=r,(e!==0||(u&3)!==0)&&(Dc=!0)),r=l}nn!==0&&nn!==5||jo(e),Za!==0&&(Za=0)}function Z0(e,t){for(var i=e.suspendedLanes,r=e.pingedLanes,l=e.expirationTimes,u=e.pendingLanes&-62914561;0<u;){var _=31-On(u),E=1<<_,I=l[_];I===-1?((E&i)===0||(E&r)!==0)&&(l[_]=Uu(E,t)):I<=t&&(e.expiredLanes|=E),u&=~E}if(t=qt,i=At,i=ta(e,e===t?i:0,e.cancelPendingCommit!==null||e.timeoutHandle!==-1),r=e.callbackNode,i===0||e===t&&(Bt===2||Bt===9)||e.cancelPendingCommit!==null)return r!==null&&r!==null&&yt(r),e.callbackNode=null,e.callbackPriority=0;if((i&3)===0||Ra(e,i)){if(t=i&-i,t===e.callbackPriority)return t;switch(r!==null&&yt(r),le(i)){case 2:case 8:i=Me;break;case 32:i=Fe;break;case 268435456:i=ut;break;default:i=Fe}return r=K0.bind(null,e),i=je(i,r),e.callbackPriority=t,e.callbackNode=i,t}return r!==null&&r!==null&&yt(r),e.callbackPriority=2,e.callbackNode=null,2}function K0(e,t){if(nn!==0&&nn!==5)return e.callbackNode=null,e.callbackPriority=0,null;var i=e.callbackNode;if(wc()&&e.callbackNode!==i)return null;var r=At;return r=ta(e,e===qt?r:0,e.cancelPendingCommit!==null||e.timeoutHandle!==-1),r===0?null:(z0(e,r,t),Z0(e,k()),e.callbackNode!=null&&e.callbackNode===i?K0.bind(null,e):null)}function Q0(e,t){if(wc())return null;z0(e,t,!0)}function I1(){K1(function(){(Pt&6)!==0?je(he,P1):Y0()})}function wd(){if(Za===0){var e=Er;e===0&&(e=hr,hr<<=1,(hr&261888)===0&&(hr=256)),Za=e}return Za}function J0(e){return e==null||typeof e=="symbol"||typeof e=="boolean"?null:typeof e=="function"?e:Al(e)}function B1(e,t,i,r,l){if(t==="submit"&&i&&i.stateNode===l){var u=J0((l[ze]||null).action),_=r.submitter;_&&(t=(t=_[ze]||null)?J0(t.formAction):_.getAttribute("formAction"),t!==null&&(u=t,_=null));var E=new Dl("action","action",null,r,l);e.push({event:E,listeners:[{instance:null,listener:function(){if(r.defaultPrevented){if(Za!==0){var I=new FormData(l,_);If(i,{pending:!0,data:I,method:l.method,action:u},null,I)}}else typeof u=="function"&&(E.preventDefault(),I=new FormData(l,_),If(i,{pending:!0,data:I,method:l.method,action:u},u,I))},currentTarget:l}]})}}for(var Dd=0;Dd<ef.length;Dd++){var Ud=ef[Dd],F1=Ud.toLowerCase(),H1=Ud[0].toUpperCase()+Ud.slice(1);Ei(F1,"on"+H1)}Ei(Em,"onAnimationEnd"),Ei(Tm,"onAnimationIteration"),Ei(Am,"onAnimationStart"),Ei("dblclick","onDoubleClick"),Ei("focusin","onFocus"),Ei("focusout","onBlur"),Ei(Zy,"onTransitionRun"),Ei(Ky,"onTransitionStart"),Ei(Qy,"onTransitionCancel"),Ei(Cm,"onTransitionEnd"),mn("onMouseEnter",["mouseout","mouseover"]),mn("onMouseLeave",["mouseout","mouseover"]),mn("onPointerEnter",["pointerout","pointerover"]),mn("onPointerLeave",["pointerout","pointerover"]),cn("onChange","change click focusin focusout input keydown keyup selectionchange".split(" ")),cn("onSelect","focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" ")),cn("onBeforeInput",["compositionend","keypress","textInput","paste"]),cn("onCompositionEnd","compositionend focusout keydown keypress keyup mousedown".split(" ")),cn("onCompositionStart","compositionstart focusout keydown keypress keyup mousedown".split(" ")),cn("onCompositionUpdate","compositionupdate focusout keydown keypress keyup mousedown".split(" "));var ko="abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "),G1=new Set("beforetoggle cancel close invalid load scroll scrollend toggle".split(" ").concat(ko));function $0(e,t){t=(t&4)!==0;for(var i=0;i<e.length;i++){var r=e[i],l=r.event;r=r.listeners;e:{var u=void 0;if(t)for(var _=r.length-1;0<=_;_--){var E=r[_],I=E.instance,K=E.currentTarget;if(E=E.listener,I!==u&&l.isPropagationStopped())break e;u=E,l.currentTarget=K;try{u(l)}catch(ae){Ll(ae)}l.currentTarget=null,u=I}else for(_=0;_<r.length;_++){if(E=r[_],I=E.instance,K=E.currentTarget,E=E.listener,I!==u&&l.isPropagationStopped())break e;u=E,l.currentTarget=K;try{u(l)}catch(ae){Ll(ae)}l.currentTarget=null,u=I}}}}function bt(e,t){var i=t[ot];i===void 0&&(i=t[ot]=new Set);var r=e+"__bubble";i.has(r)||(ev(t,e,2,!1),i.add(r))}function Nd(e,t,i){var r=0;t&&(r|=4),ev(i,e,r,t)}var Uc="_reactListening"+Math.random().toString(36).slice(2);function Ld(e){if(!e[Uc]){e[Uc]=!0,wa.forEach(function(i){i!=="selectionchange"&&(G1.has(i)||Nd(i,!1,e),Nd(i,!0,e))});var t=e.nodeType===9?e:e.ownerDocument;t===null||t[Uc]||(t[Uc]=!0,Nd("selectionchange",!1,t))}}function ev(e,t,i,r){switch(jv(t)){case 2:var l=LS;break;case 8:l=OS;break;default:l=$d}i=l.bind(null,t,i,e),l=void 0,!Hu||t!=="touchstart"&&t!=="touchmove"&&t!=="wheel"||(l=!0),r?l!==void 0?e.addEventListener(t,i,{capture:!0,passive:l}):e.addEventListener(t,i,!0):l!==void 0?e.addEventListener(t,i,{passive:l}):e.addEventListener(t,i,!1)}function Od(e,t,i,r,l){var u=r;if((t&1)===0&&(t&2)===0&&r!==null)e:for(;;){if(r===null)return;var _=r.tag;if(_===3||_===4){var E=r.stateNode.containerInfo;if(E===l)break;if(_===4)for(_=r.return;_!==null;){var I=_.tag;if((I===3||I===4)&&_.stateNode.containerInfo===l)return;_=_.return}for(;E!==null;){if(_=Ke(E),_===null)return;if(I=_.tag,I===5||I===6||I===26||I===27){r=u=_;continue e}E=E.parentNode}}r=r.return}em(function(){var K=u,ae=Bu(i),ge=[];e:{var q=Rm.get(e);if(q!==void 0){var ne=Dl,Oe=e;switch(e){case"keypress":if(Rl(i)===0)break e;case"keydown":case"keyup":ne=Ty;break;case"focusin":Oe="focus",ne=ku;break;case"focusout":Oe="blur",ne=ku;break;case"beforeblur":case"afterblur":ne=ku;break;case"click":if(i.button===2)break e;case"auxclick":case"dblclick":case"mousedown":case"mousemove":case"mouseup":case"mouseout":case"mouseover":case"contextmenu":ne=im;break;case"drag":case"dragend":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"dragstart":case"drop":ne=hy;break;case"touchcancel":case"touchend":case"touchmove":case"touchstart":ne=Dy;break;case Em:case Tm:case Am:ne=gy;break;case Cm:ne=Ny;break;case"scroll":case"scrollend":ne=fy;break;case"wheel":ne=Oy;break;case"copy":case"cut":case"paste":ne=_y;break;case"gotpointercapture":case"lostpointercapture":case"pointercancel":case"pointerdown":case"pointermove":case"pointerout":case"pointerover":case"pointerup":ne=rm;break;case"submit":ne=Ry;break;case"toggle":case"beforetoggle":ne=Py}var We=(t&4)!==0,pt=!We&&(e==="scroll"||e==="scrollend"),Y=We?q!==null?q+"Capture":null:q;We=[];for(var G=K,ee;G!==null;){var me=G;if(ee=me.stateNode,me=me.tag,me!==5&&me!==26&&me!==27||ee===null||Y===null||(me=fo(G,Y),me!=null&&We.push(Xo(G,me,ee))),pt)break;G=G.return}0<We.length&&(q=new ne(q,Oe,null,i,ae),ge.push({event:q,listeners:We}))}}if((t&7)===0){e:{if(ne=e==="mouseover"||e==="pointerover",q=e==="mouseout"||e==="pointerout",ne&&i!==Iu&&(Oe=i.relatedTarget||i.fromElement)&&(Ke(Oe)||Oe[nt]))break e;(q||ne)&&(Oe=ae.window===ae?ae:(ne=ae.ownerDocument)?ne.defaultView||ne.parentWindow:window,q?(ne=i.relatedTarget||i.toElement,q=K,ne=ne?Ke(ne):null,ne!==null&&(pt=f(ne),We=ne.tag,ne!==pt||We!==5&&We!==27&&We!==6)&&(ne=null)):(q=null,ne=K),q!==ne&&(We=im,me="onMouseLeave",Y="onMouseEnter",G="mouse",(e==="pointerout"||e==="pointerover")&&(We=rm,me="onPointerLeave",Y="onPointerEnter",G="pointer"),pt=q==null?Oe:Tt(q),ee=ne==null?Oe:Tt(ne),Oe=new We(me,G+"leave",q,i,ae),Oe.target=pt,Oe.relatedTarget=ee,me=null,Ke(ae)===K&&(We=new We(Y,G+"enter",ne,i,ae),We.target=ee,We.relatedTarget=pt,me=We),pt=me,We=q&&ne?H(q,ne,V1):null,q!==null&&tv(ge,Oe,q,We,!1),ne!==null&&pt!==null&&tv(ge,pt,ne,We,!0)))}e:{if(q=K?Tt(K):window,ne=q.nodeName&&q.nodeName.toLowerCase(),ne==="select"||ne==="input"&&q.type==="file")var Ve=hm;else if(fm(q))if(pm)Ve=Wy;else{Ve=ky;var Ct=jy}else ne=q.nodeName,!ne||ne.toLowerCase()!=="input"||q.type!=="checkbox"&&q.type!=="radio"?K&&Pu(K.elementType)&&(Ve=hm):Ve=Xy;if(Ve&&(Ve=Ve(e,K))){dm(ge,Ve,i,ae);break e}Ct&&Ct(e,q,K)}switch(Ct=K?Tt(K):window,e){case"focusin":(fm(Ct)||Ct.contentEditable==="true")&&(ns=Ct,Qu=K,yo=null);break;case"focusout":yo=Qu=ns=null;break;case"mousedown":Ju=!0;break;case"contextmenu":case"mouseup":case"dragend":Ju=!1,Mm(ge,i,ae);break;case"selectionchange":if(Yy)break;case"keydown":case"keyup":Mm(ge,i,ae)}var $e;if(Wu)e:{switch(e){case"compositionstart":var rt="onCompositionStart";break e;case"compositionend":rt="onCompositionEnd";break e;case"compositionupdate":rt="onCompositionUpdate";break e}rt=void 0}else ts?cm(e,i)&&(rt="onCompositionEnd"):e==="keydown"&&i.keyCode===229&&(rt="onCompositionStart");rt&&(sm&&i.locale!=="ko"&&(ts||rt!=="onCompositionStart"?rt==="onCompositionEnd"&&ts&&($e=tm()):(Da=ae,Gu="value"in Da?Da.value:Da.textContent,ts=!0)),Ct=Nc(K,rt),0<Ct.length&&(rt=new am(rt,e,null,i,ae),ge.push({event:rt,listeners:Ct}),$e?rt.data=$e:($e=um(i),$e!==null&&(rt.data=$e)))),($e=By?Fy(e,i):Hy(e,i))&&(rt=Nc(K,"onBeforeInput"),0<rt.length&&(Ct=new am("onBeforeInput","beforeinput",null,i,ae),ge.push({event:Ct,listeners:rt}),Ct.data=$e)),B1(ge,e,K,i,ae)}$0(ge,t)})}function Xo(e,t,i){return{instance:e,listener:t,currentTarget:i}}function Nc(e,t){for(var i=t+"Capture",r=[];e!==null;){var l=e,u=l.stateNode;if(l=l.tag,l!==5&&l!==26&&l!==27||u===null||(l=fo(e,i),l!=null&&r.unshift(Xo(e,l,u)),l=fo(e,t),l!=null&&r.push(Xo(e,l,u))),e.tag===3)return r;e=e.return}return[]}function V1(e){if(e===null)return null;do e=e.return;while(e&&e.tag!==5&&e.tag!==27);return e||null}function tv(e,t,i,r,l){for(var u=t._reactName,_=[];i!==null&&i!==r;){var E=i,I=E.alternate,K=E.stateNode;if(E=E.tag,I!==null&&I===r)break;E!==5&&E!==26&&E!==27||K===null||(I=K,l?(K=fo(i,u),K!=null&&_.unshift(Xo(i,K,I))):l||(K=fo(i,u),K!=null&&_.push(Xo(i,K,I)))),i=i.return}_.length!==0&&e.push({event:t,listeners:_})}var j1=/\r\n?/g,k1=/\u0000|\uFFFD/g;function nv(e){return(typeof e=="string"?e:""+e).replace(j1,`
`).replace(k1,"")}function iv(e,t){return t=nv(t),nv(e)===t}function Ht(e,t,i,r,l,u){switch(i){case"children":if(typeof r=="string")t==="body"||t==="textarea"&&r===""||Jr(e,r);else if(typeof r=="number"||typeof r=="bigint")t!=="body"&&Jr(e,""+r);else return;break;case"className":Tl(e,"class",r);break;case"tabIndex":Tl(e,"tabindex",r);break;case"dir":case"role":case"viewBox":case"width":case"height":Tl(e,i,r);break;case"style":Jp(e,r,u);return;case"data":if(t!=="object"){Tl(e,"data",r);break}case"src":case"href":if(r===""&&(t!=="a"||i!=="href")){e.removeAttribute(i);break}if(r==null||typeof r=="function"||typeof r=="symbol"||typeof r=="boolean"){e.removeAttribute(i);break}r=Al(r),e.setAttribute(i,r);break;case"action":case"formAction":if(typeof r=="function"){e.setAttribute(i,"javascript:throw new Error('A React form was unexpectedly submitted. If you called form.submit() manually, consider using form.requestSubmit() instead. If you\\'re trying to use event.stopPropagation() in a submit event handler, consider also calling event.preventDefault().')");break}else typeof u=="function"&&(i==="formAction"?(t!=="input"&&Ht(e,t,"name",l.name,l,null),Ht(e,t,"formEncType",l.formEncType,l,null),Ht(e,t,"formMethod",l.formMethod,l,null),Ht(e,t,"formTarget",l.formTarget,l,null)):(Ht(e,t,"encType",l.encType,l,null),Ht(e,t,"method",l.method,l,null),Ht(e,t,"target",l.target,l,null)));if(r==null||typeof r=="symbol"||typeof r=="boolean"){e.removeAttribute(i);break}r=Al(r),e.setAttribute(i,r);break;case"onClick":r!=null&&(e.onclick=Ii);return;case"onScroll":r!=null&&bt("scroll",e);return;case"onScrollEnd":r!=null&&bt("scrollend",e);return;case"dangerouslySetInnerHTML":if(r!=null){if(typeof r!="object"||!("__html"in r))throw Error(s(61));if(i=r.__html,i!=null){if(l.children!=null)throw Error(s(60));(u!=null?u.__html:void 0)!==i&&(e.innerHTML=i)}}break;case"multiple":e.multiple=r&&typeof r!="function"&&typeof r!="symbol";break;case"muted":e.muted=r&&typeof r!="function"&&typeof r!="symbol";break;case"suppressContentEditableWarning":case"suppressHydrationWarning":case"defaultValue":case"defaultChecked":case"innerHTML":case"ref":break;case"autoFocus":break;case"xlinkHref":if(r==null||typeof r=="function"||typeof r=="boolean"||typeof r=="symbol"){e.removeAttribute("xlink:href");break}i=Al(r),e.setAttributeNS("http://www.w3.org/1999/xlink","xlink:href",i);break;case"contentEditable":case"spellCheck":case"draggable":case"value":case"autoReverse":case"externalResourcesRequired":case"focusable":case"preserveAlpha":r!=null&&typeof r!="function"&&typeof r!="symbol"?e.setAttribute(i,r):e.removeAttribute(i);break;case"inert":case"allowFullScreen":case"async":case"autoPlay":case"controls":case"credentialless":case"default":case"defer":case"disabled":case"disablePictureInPicture":case"disableRemotePlayback":case"formNoValidate":case"hidden":case"loop":case"noModule":case"noValidate":case"open":case"playsInline":case"readOnly":case"required":case"reversed":case"scoped":case"seamless":case"itemScope":r&&typeof r!="function"&&typeof r!="symbol"?e.setAttribute(i,""):e.removeAttribute(i);break;case"capture":case"download":r===!0?e.setAttribute(i,""):r!==!1&&r!=null&&typeof r!="function"&&typeof r!="symbol"?e.setAttribute(i,r):e.removeAttribute(i);break;case"cols":case"rows":case"size":case"span":r!=null&&typeof r!="function"&&typeof r!="symbol"&&!isNaN(r)&&1<=r?e.setAttribute(i,r):e.removeAttribute(i);break;case"rowSpan":case"start":r==null||typeof r=="function"||typeof r=="symbol"||isNaN(r)?e.removeAttribute(i):e.setAttribute(i,r);break;case"popover":bt("beforetoggle",e),bt("toggle",e),El(e,"popover",r);break;case"xlinkActuate":ia(e,"http://www.w3.org/1999/xlink","xlink:actuate",r);break;case"xlinkArcrole":ia(e,"http://www.w3.org/1999/xlink","xlink:arcrole",r);break;case"xlinkRole":ia(e,"http://www.w3.org/1999/xlink","xlink:role",r);break;case"xlinkShow":ia(e,"http://www.w3.org/1999/xlink","xlink:show",r);break;case"xlinkTitle":ia(e,"http://www.w3.org/1999/xlink","xlink:title",r);break;case"xlinkType":ia(e,"http://www.w3.org/1999/xlink","xlink:type",r);break;case"xmlBase":ia(e,"http://www.w3.org/XML/1998/namespace","xml:base",r);break;case"xmlLang":ia(e,"http://www.w3.org/XML/1998/namespace","xml:lang",r);break;case"xmlSpace":ia(e,"http://www.w3.org/XML/1998/namespace","xml:space",r);break;case"is":El(e,"is",r);break;case"innerText":case"textContent":return;default:if(!(2<i.length)||i[0]!=="o"&&i[0]!=="O"||i[1]!=="n"&&i[1]!=="N")i=cy.get(i)||i,El(e,i,r);else return}Lt=!0}function zd(e,t,i,r,l,u){switch(i){case"style":Jp(e,r,u);return;case"dangerouslySetInnerHTML":if(r!=null){if(typeof r!="object"||!("__html"in r))throw Error(s(61));if(i=r.__html,i!=null){if(l.children!=null)throw Error(s(60));(u!=null?u.__html:void 0)!==i&&(e.innerHTML=i)}}break;case"children":if(typeof r=="string")Jr(e,r);else if(typeof r=="number"||typeof r=="bigint")Jr(e,""+r);else return;break;case"onScroll":r!=null&&bt("scroll",e);return;case"onScrollEnd":r!=null&&bt("scrollend",e);return;case"onClick":r!=null&&(e.onclick=Ii);return;case"suppressContentEditableWarning":case"suppressHydrationWarning":case"innerHTML":case"ref":return;case"innerText":case"textContent":return;default:if(!Wt.hasOwnProperty(i))e:{if(i[0]==="o"&&i[1]==="n"&&(l=i.endsWith("Capture"),u=i.slice(2,l?i.length-7:void 0),t=e[ze]||null,t=t!=null?t[i]:null,typeof t=="function"&&e.removeEventListener(u,t,l),typeof r=="function")){typeof t!="function"&&t!==null&&(i in e?e[i]=null:e.hasAttribute(i)&&e.removeAttribute(i)),e.addEventListener(u,r,l);break e}Lt=!0,i in e?e[i]=r:r===!0?e.setAttribute(i,""):El(e,i,r)}return}Lt=!0}function Nn(e,t,i){switch(t){case"div":case"span":case"svg":case"path":case"a":case"g":case"p":case"li":break;case"img":bt("error",e),bt("load",e);var r=!1,l=!1,u;for(u in i)if(i.hasOwnProperty(u)){var _=i[u];if(_!=null)switch(u){case"src":r=!0;break;case"srcSet":l=!0;break;case"children":case"dangerouslySetInnerHTML":throw Error(s(137,t));default:Ht(e,t,u,_,i,null)}}l&&Ht(e,t,"srcSet",i.srcSet,i,null),r&&Ht(e,t,"src",i.src,i,null);return;case"input":bt("invalid",e);var E=u=_=l=null,I=null,K=null;for(r in i)if(i.hasOwnProperty(r)){var ae=i[r];if(ae!=null)switch(r){case"name":l=ae;break;case"type":_=ae;break;case"checked":I=ae;break;case"defaultChecked":K=ae;break;case"value":u=ae;break;case"defaultValue":E=ae;break;case"children":case"dangerouslySetInnerHTML":if(ae!=null)throw Error(s(137,t));break;default:Ht(e,t,r,ae,i,null)}}Yp(e,u,E,I,K,_,l,!1);return;case"select":bt("invalid",e),r=_=u=null;for(l in i)if(i.hasOwnProperty(l)&&(E=i[l],E!=null))switch(l){case"value":u=E;break;case"defaultValue":_=E;break;case"multiple":r=E;default:Ht(e,t,l,E,i,null)}t=u,i=_,e.multiple=!!r,t!=null?Qr(e,!!r,t,!1):i!=null&&Qr(e,!!r,i,!0);return;case"textarea":bt("invalid",e),u=l=r=null;for(_ in i)if(i.hasOwnProperty(_)&&(E=i[_],E!=null))switch(_){case"value":r=E;break;case"defaultValue":l=E;break;case"children":u=E;break;case"dangerouslySetInnerHTML":if(E!=null)throw Error(s(91));break;default:Ht(e,t,_,E,i,null)}Kp(e,r,l,u);return;case"option":for(I in i)if(i.hasOwnProperty(I)&&(r=i[I],r!=null))switch(I){case"selected":e.selected=r&&typeof r!="function"&&typeof r!="symbol";break;default:Ht(e,t,I,r,i,null)}return;case"dialog":bt("beforetoggle",e),bt("toggle",e),bt("cancel",e),bt("close",e);break;case"iframe":case"object":bt("load",e);break;case"video":case"audio":for(r=0;r<ko.length;r++)bt(ko[r],e);break;case"image":bt("error",e),bt("load",e);break;case"details":bt("toggle",e);break;case"embed":case"source":case"link":bt("error",e),bt("load",e);case"area":case"base":case"br":case"col":case"hr":case"keygen":case"meta":case"param":case"track":case"wbr":case"menuitem":for(K in i)if(i.hasOwnProperty(K)&&(r=i[K],r!=null))switch(K){case"children":case"dangerouslySetInnerHTML":throw Error(s(137,t));default:Ht(e,t,K,r,i,null)}return;default:if(Pu(t)){for(ae in i)i.hasOwnProperty(ae)&&(r=i[ae],r!==void 0&&zd(e,t,ae,r,i,void 0));return}}for(E in i)i.hasOwnProperty(E)&&(r=i[E],r!=null&&Ht(e,t,E,r,i,null))}var X1={};function W1(e,t,i,r){switch(t){case"div":case"span":case"svg":case"path":case"a":case"g":case"p":case"li":break;case"input":var l=null,u=null,_=null,E=null,I=null,K=null,ae=null;for(ne in i){var ge=i[ne];if(i.hasOwnProperty(ne)&&ge!=null)switch(ne){case"checked":break;case"value":break;case"defaultValue":I=ge;default:r.hasOwnProperty(ne)||Ht(e,t,ne,null,r,ge)}}for(var q in r){var ne=r[q];if(ge=i[q],r.hasOwnProperty(q)&&(ne!=null||ge!=null))switch(q){case"type":ne!==ge&&(Lt=!0),u=ne;break;case"name":ne!==ge&&(Lt=!0),l=ne;break;case"checked":ne!==ge&&(Lt=!0),K=ne;break;case"defaultChecked":ne!==ge&&(Lt=!0),ae=ne;break;case"value":ne!==ge&&(Lt=!0),_=ne;break;case"defaultValue":ne!==ge&&(Lt=!0),E=ne;break;case"children":case"dangerouslySetInnerHTML":if(ne!=null)throw Error(s(137,t));break;default:ne!==ge&&Ht(e,t,q,ne,r,ge)}}Ou(e,_,E,I,K,ae,u,l);return;case"select":ne=_=E=q=null;for(u in i)if(I=i[u],i.hasOwnProperty(u)&&I!=null)switch(u){case"value":break;case"multiple":ne=I;default:r.hasOwnProperty(u)||Ht(e,t,u,null,r,I)}for(l in r)if(u=r[l],I=i[l],r.hasOwnProperty(l)&&(u!=null||I!=null))switch(l){case"value":u!==I&&(Lt=!0),q=u;break;case"defaultValue":u!==I&&(Lt=!0),E=u;break;case"multiple":u!==I&&(Lt=!0),_=u;default:u!==I&&Ht(e,t,l,u,r,I)}t=E,i=_,r=ne,q!=null?Qr(e,!!i,q,!1):!!r!=!!i&&(t!=null?Qr(e,!!i,t,!0):Qr(e,!!i,i?[]:"",!1));return;case"textarea":ne=q=null;for(E in i)if(l=i[E],i.hasOwnProperty(E)&&l!=null&&!r.hasOwnProperty(E))switch(E){case"value":break;case"children":break;default:Ht(e,t,E,null,r,l)}for(_ in r)if(l=r[_],u=i[_],r.hasOwnProperty(_)&&(l!=null||u!=null))switch(_){case"value":l!==u&&(Lt=!0),q=l;break;case"defaultValue":l!==u&&(Lt=!0),ne=l;break;case"children":break;case"dangerouslySetInnerHTML":if(l!=null)throw Error(s(91));break;default:l!==u&&Ht(e,t,_,l,r,u)}Zp(e,q,ne);return;case"option":for(var Oe in i)if(q=i[Oe],i.hasOwnProperty(Oe)&&q!=null&&!r.hasOwnProperty(Oe))switch(Oe){case"selected":e.selected=!1;break;default:Ht(e,t,Oe,null,r,q)}for(I in r)if(q=r[I],ne=i[I],r.hasOwnProperty(I)&&q!==ne&&(q!=null||ne!=null))switch(I){case"selected":q!==ne&&(Lt=!0),e.selected=q&&typeof q!="function"&&typeof q!="symbol";break;default:Ht(e,t,I,q,r,ne)}return;case"img":case"link":case"area":case"base":case"br":case"col":case"embed":case"hr":case"keygen":case"meta":case"param":case"source":case"track":case"wbr":case"menuitem":for(var We in i)q=i[We],i.hasOwnProperty(We)&&q!=null&&!r.hasOwnProperty(We)&&Ht(e,t,We,null,r,q);for(K in r)if(q=r[K],ne=i[K],r.hasOwnProperty(K)&&q!==ne&&(q!=null||ne!=null))switch(K){case"children":case"dangerouslySetInnerHTML":if(q!=null)throw Error(s(137,t));break;default:Ht(e,t,K,q,r,ne)}return;default:if(Pu(t)){for(var pt in i)q=i[pt],i.hasOwnProperty(pt)&&q!==void 0&&!r.hasOwnProperty(pt)&&zd(e,t,pt,void 0,r,q);for(ae in r)q=r[ae],ne=i[ae],!r.hasOwnProperty(ae)||q===ne||q===void 0&&ne===void 0||zd(e,t,ae,q,r,ne);return}}for(var Y in i)q=i[Y],i.hasOwnProperty(Y)&&q!=null&&!r.hasOwnProperty(Y)&&Ht(e,t,Y,null,r,q);for(ge in r)q=r[ge],ne=i[ge],!r.hasOwnProperty(ge)||q===ne||q==null&&ne==null||Ht(e,t,ge,q,r,ne)}function av(e){switch(e){case"css":case"script":case"font":case"img":case"image":case"input":case"link":return!0;default:return!1}}function q1(){if(typeof performance.getEntriesByType=="function"){for(var e=0,t=0,i=performance.getEntriesByType("resource"),r=0;r<i.length;r++){var l=i[r],u=l.transferSize,_=l.initiatorType,E=l.duration;if(u&&E&&av(_)){for(_=0,E=l.responseEnd,r+=1;r<i.length;r++){var I=i[r],K=I.startTime;if(K>E)break;var ae=I.transferSize,ge=I.initiatorType;ae&&av(ge)&&(I=I.responseEnd,_+=ae*(I<E?1:(E-K)/(I-K)))}if(--r,t+=8*(u+_)/(l.duration/1e3),e++,10<e)break}}if(0<e)return t/e/1e6}return navigator.connection&&(e=navigator.connection.downlink,typeof e=="number")?e:5}var Pd=null,Id=null;function Wo(e){return e.nodeType===9?e:e.ownerDocument}function rv(e){switch(e){case"http://www.w3.org/2000/svg":return 1;case"http://www.w3.org/1998/Math/MathML":return 2;default:return 0}}function sv(e,t){if(e===0)switch(t){case"svg":return 1;case"math":return 2;default:return 0}return e===1&&t==="foreignObject"?0:e}function ov(e,t,i,r){return i=Wo(i).createElement(e),i[Ue]=r,i[ze]=t,Nn(i,e,t),Jt(i),i}function Bd(e,t){return e==="textarea"||e==="noscript"||typeof t.children=="string"||typeof t.children=="number"||typeof t.children=="bigint"||typeof t.dangerouslySetInnerHTML=="object"&&t.dangerouslySetInnerHTML!==null&&t.dangerouslySetInnerHTML.__html!=null}var Fd=null;function Y1(){var e=window.event;return e&&e.type==="popstate"?e===Fd?!1:(Fd=e,!0):(Fd=null,!1)}var Hd=typeof setTimeout=="function"?setTimeout:void 0,Z1=typeof clearTimeout=="function"?clearTimeout:void 0,lv=typeof Promise=="function"?Promise:void 0,cv=typeof requestAnimationFrame=="function"?requestAnimationFrame:Hd,K1=typeof queueMicrotask=="function"?queueMicrotask:typeof lv<"u"?function(e){return lv.resolve(null).then(e).catch(Q1)}:Hd;function Q1(e){setTimeout(function(){throw e})}function Ka(e){return e==="head"}function uv(e,t){var i=t,r=0;do{var l=i.nextSibling;if(e.removeChild(i),l&&l.nodeType===8)if(i=l.data,i==="/$"||i==="/&"){if(r===0){e.removeChild(l),zs(t);return}r--}else if(i==="$"||i==="$?"||i==="$~"||i==="$!"||i==="&")r++;else if(i==="html")Yd(e.ownerDocument.documentElement);else if(i==="head"){i=e.ownerDocument.head,Yd(i);for(var u=i.firstChild;u;){var _=u.nextSibling,E=u.nodeName;u[Yt]||E==="SCRIPT"||E==="STYLE"||E==="LINK"&&u.rel.toLowerCase()==="stylesheet"||i.removeChild(u),u=_}}else i==="body"&&Yd(e.ownerDocument.body);i=l}while(i);zs(t)}function fv(e,t){var i=e;e=0;do{var r=i.nextSibling;if(i.nodeType===1?t?(i._stashedDisplay=i.style.display,i.style.display="none"):(i.style.display=i._stashedDisplay||"",i.getAttribute("style")===""&&i.removeAttribute("style")):i.nodeType===3&&(t?(i._stashedText=i.nodeValue,i.nodeValue=""):i.nodeValue=i._stashedText||""),r&&r.nodeType===8)if(i=r.data,i==="/$"){if(e===0)break;e--}else i!=="$"&&i!=="$?"&&i!=="$~"&&i!=="$!"||e++;i=r}while(i)}function dv(e,t,i){if(t=CSS.escape(t)!==t?"r-"+btoa(t).replace(/=/g,""):t,e.style.viewTransitionName=t,i!=null&&(e.style.viewTransitionClass=i),i=getComputedStyle(e),i.display==="inline"){if(t=e.getClientRects(),t.length===1)var r=1;else for(var l=r=0;l<t.length;l++){var u=t[l];0<u.width&&0<u.height&&r++}r===1&&(e=e.style,e.display=t.length===1?"inline-block":"block",e.marginTop="-"+i.paddingTop,e.marginBottom="-"+i.paddingBottom)}}function hv(e,t){e=e.style,t=t.style;var i=t!=null?t.hasOwnProperty("viewTransitionName")?t.viewTransitionName:t.hasOwnProperty("view-transition-name")?t["view-transition-name"]:null:null;e.viewTransitionName=i==null||typeof i=="boolean"?"":(""+i).trim(),i=t!=null?t.hasOwnProperty("viewTransitionClass")?t.viewTransitionClass:t.hasOwnProperty("view-transition-class")?t["view-transition-class"]:null:null,e.viewTransitionClass=i==null||typeof i=="boolean"?"":(""+i).trim(),e.display==="inline-block"&&(t==null?e.display=e.margin="":(i=t.display,e.display=i==null||typeof i=="boolean"?"":i,i=t.margin,i!=null?e.margin=i:(i=t.hasOwnProperty("marginTop")?t.marginTop:t["margin-top"],e.marginTop=i==null||typeof i=="boolean"?"":i,t=t.hasOwnProperty("marginBottom")?t.marginBottom:t["margin-bottom"],e.marginBottom=t==null||typeof t=="boolean"?"":t)))}function J1(e,t,i){return i=i.ownerDocument.defaultView,{rect:e,abs:t.position==="absolute"||t.position==="fixed",clip:t.clipPath!=="none"||t.overflow!=="visible"||t.filter!=="none"||t.mask!=="none"||t.mask!=="none"||t.borderRadius!=="0px",view:0<=e.bottom&&0<=e.right&&e.top<=i.innerHeight&&e.left<=i.innerWidth}}function Gd(e){var t=e.getBoundingClientRect(),i=getComputedStyle(e);return J1(t,i,e)}function $1(e){return e.documentElement.clientHeight}function eS(e){this.addEventListener("load",e),this.addEventListener("error",e)}function tS(e,t,i,r,l,u,_,E,I){var K=t.nodeType===9?t:t.ownerDocument;try{var ae=K.startViewTransition({update:function(){var q=K.defaultView,ne=q.navigation&&q.navigation.transition,Oe=K.fonts.status;r();var We=[];if(Oe==="loaded"&&($1(K),K.fonts.status==="loading"&&We.push(K.fonts.ready)),Oe=We.length,e!==null)for(var pt=e.suspenseyImages,Y=0,G=0;G<pt.length;G++){var ee=pt[G];if(!ee.complete){var me=ee.getBoundingClientRect();if(0<me.bottom&&0<me.right&&me.top<q.innerHeight&&me.left<q.innerWidth){if(Y+=Ov(ee),Y>zc){We.length=Oe;break}ee=new Promise(eS.bind(ee)),We.push(ee)}}}if(0<We.length)return q=Promise.race([Promise.all(We),new Promise(function(Ve){return setTimeout(Ve,500)})]).then(l,l),(ne?Promise.allSettled([ne.finished,q]):q).then(u,u);if(l(),ne)return ne.finished.then(u,u);u()},types:i});K.__reactViewTransition=ae;var ge=[];return ae.ready.then(function(){for(var q=K.documentElement.getAnimations({subtree:!0}),ne=0;ne<q.length;ne++){var Oe=q[ne],We=Oe.effect,pt=We.pseudoElement;if(pt!=null&&pt.startsWith("::view-transition")){ge.push(Oe),Oe=We.getKeyframes();for(var Y=pt=void 0,G=!0,ee=0;ee<Oe.length;ee++){var me=Oe[ee],Ve=me.width;if(pt===void 0)pt=Ve;else if(pt!==Ve){G=!1;break}if(Ve=me.height,Y===void 0)Y=Ve;else if(Y!==Ve){G=!1;break}delete me.width,delete me.height,me.transform==="none"&&delete me.transform}G&&pt!==void 0&&Y!==void 0&&(We.setKeyframes(Oe),G=getComputedStyle(We.target,We.pseudoElement),G.width!==pt||G.height!==Y)&&(G=Oe[0],G.width=pt,G.height=Y,G=Oe[Oe.length-1],G.width=pt,G.height=Y,We.setKeyframes(Oe))}}_()},function(q){K.__reactViewTransition===ae&&(K.__reactViewTransition=null);try{if(typeof q=="object"&&q!==null)switch(q.name){case"InvalidStateError":(q.message==="View transition was skipped because document visibility state is hidden."||q.message==="Skipping view transition because document visibility state has become hidden."||q.message==="Skipping view transition because viewport size changed."||q.message==="Transition was aborted because of invalid state")&&(q=null)}q!==null&&I(q)}finally{r(),l(),_()}}),ae.finished.finally(function(){for(var q=0;q<ge.length;q++)ge[q].cancel();K.__reactViewTransition===ae&&(K.__reactViewTransition=null),E()}),ae}catch{return r(),l(),_(),null}}function zr(e,t){this._scope=document.documentElement,this._selector="::view-transition-"+e+"("+t+")"}zr.prototype.animate=function(e,t){return t=typeof t=="number"?{duration:t}:B({},t),t.pseudoElement=this._selector,this._scope.animate(e,t)},zr.prototype.getAnimations=function(){for(var e=this._scope,t=this._selector,i=e.getAnimations({subtree:!0}),r=[],l=0;l<i.length;l++){var u=i[l].effect;u!==null&&u.target===e&&u.pseudoElement===t&&r.push(i[l])}return r},zr.prototype.getComputedStyle=function(){return getComputedStyle(this._scope,this._selector)};function pv(e){return{name:e,group:new zr("group",e),imagePair:new zr("image-pair",e),old:new zr("old",e),new:new zr("new",e)}}function oi(e){this._fragmentFiber=e,this._observers=this._eventListeners=null}oi.prototype.addEventListener=function(e,t,i){var r=null,l=null;if(!(i!=null&&typeof i!="boolean"&&(r=i.signal||null,r!==null&&r.aborted))){this._eventListeners===null&&(this._eventListeners=[]);var u=this._eventListeners;if(gv(u,e,t,i)===-1){var _=this,E=t;i!=null&&typeof i!="boolean"&&i.once===!0&&(E=function(I){_.removeEventListener(e,t,i),typeof t=="function"?t.call(this,I):t.handleEvent(I)}),r!==null&&(l=_.removeEventListener.bind(_,e,t,i),r.addEventListener("abort",l,{once:!0}),l=r.removeEventListener.bind(r,"abort",l)),r=ws(i),u.push({type:e,listener:t,optionsOrUseCapture:i,attachedListener:E,cleanup:l}),m(this._fragmentFiber.child,!1,nS,e,E,r)}this._eventListeners=u}};function nS(e,t,i,r){return x(e).addEventListener(t,i,r),!1}oi.prototype.removeEventListener=function(e,t,i){var r=this._eventListeners;if(r!==null&&(t=gv(r,e,t,i),t!==-1)){var l=r[t];i=l.attachedListener;var u=l.cleanup;l=ws(l.optionsOrUseCapture),m(this._fragmentFiber.child,!1,iS,e,i,l),r.splice(t,1),u!==null&&u()}};function iS(e,t,i,r){return x(e).removeEventListener(t,i,r),!1}function ws(e){return e!=null&&typeof e!="boolean"&&(e.once===!0||e.signal instanceof AbortSignal)?{capture:e.capture,passive:e.passive}:e}function mv(e){return e==null?"c=0":typeof e=="boolean"?"c="+(e?"1":"0"):"c="+(e.capture?"1":"0")}function gv(e,t,i,r){if(e.length===0)return-1;r=mv(r);for(var l=0;l<e.length;l++){var u=e[l];if(u.type===t&&u.listener===i&&mv(u.optionsOrUseCapture)===r)return l}return-1}oi.prototype.dispatchEvent=function(e){var t=M(this._fragmentFiber);if(t===null)return!0;t=x(t);var i=this._eventListeners;if(i!==null&&0<i.length||!e.bubbles){var r=t.nodeType===9?t.createComment(""):document.createTextNode("");if(i)for(var l=0;l<i.length;l++){var u=i[l];r.addEventListener(u.type,u.attachedListener,ws(u.optionsOrUseCapture))}if(t.appendChild(r),e=r.dispatchEvent(e),i)for(l=0;l<i.length;l++)u=i[l],r.removeEventListener(u.type,u.attachedListener,ws(u.optionsOrUseCapture));return t.removeChild(r),e}return t.dispatchEvent(e)},oi.prototype.focus=function(e){m(this._fragmentFiber.child,!0,vv,e,void 0,void 0)};function vv(e,t){return e.tag===6?!1:(e=x(e),mS(e,t))}oi.prototype.focusLast=function(e){var t=[];m(this._fragmentFiber.child,!0,Vd,t,void 0,void 0);for(var i=t.length-1;0<=i&&!vv(t[i],e);i--);};function Vd(e,t){return t.push(e),!1}oi.prototype.blur=function(){var e=M(this._fragmentFiber);e!==null&&(e=x(e),e=Wo(e).activeElement,e!==null&&m(this._fragmentFiber.child,!1,aS,e,void 0,void 0))};function aS(e,t){return e.tag===6?!1:(e=x(e),e===t||e.contains(t)?(t.blur(),!0):!1)}oi.prototype.observeUsing=function(e){this._observers===null&&(this._observers=new Set),this._observers.add(e),m(this._fragmentFiber.child,!1,rS,e,void 0,void 0)};function rS(e,t){return e.tag===6||(e=x(e),t.observe(e)),!1}oi.prototype.unobserveUsing=function(e){var t=this._observers;if(t!==null&&t.has(e)){t.delete(e),m(this._fragmentFiber.child,!1,sS,e,void 0,void 0);for(var i=t=0;i<wi.length;i++){var r=wi[i];r.fragmentInstance===this&&r.observer===e?e.unobserve(r.instance):wi[t++]=r}wi.length=t}};function sS(e,t){return e.tag===6||(e=x(e),t.unobserve(e)),!1}var wi=[],jd=!1;function oS(e,t,i){wi.push({fragmentInstance:e,observer:t,instance:i}),jd||(jd=!0,gS(function(){jd=!1;var r=wi;wi=[];for(var l=0;l<r.length;l++){var u=r[l];u.observer.unobserve(u.instance)}}))}oi.prototype.getClientRects=function(){var e=[];return m(this._fragmentFiber.child,!1,lS,e,void 0,void 0),e};function lS(e,t){if(e.tag===6){e=e.stateNode;var i=e.ownerDocument.createRange();i.selectNodeContents(e),t.push.apply(t,i.getClientRects())}else e=x(e),t.push.apply(t,e.getClientRects());return!1}oi.prototype.getRootNode=function(e){var t=M(this._fragmentFiber);return t===null?this:x(t).getRootNode(e)},oi.prototype.compareDocumentPosition=function(e){var t=M(this._fragmentFiber);if(t===null)return Node.DOCUMENT_POSITION_DISCONNECTED;var i=[];m(this._fragmentFiber.child,!1,Vd,i,void 0,void 0);var r=x(t);if(i.length===0){if(i=r,b(this._fragmentFiber)){e:{for(t=this._fragmentFiber.return;t!==null;){if(t.tag===4){t=t.stateNode.containerInfo;break e}if(t.tag===3||t.tag===5||t.tag===27)break;t=t.return}t=null}t!=null&&(i=t)}t=this._fragmentFiber;var l=r=i.compareDocumentPosition(e);return i===e?l=Node.DOCUMENT_POSITION_CONTAINS:r&Node.DOCUMENT_POSITION_CONTAINED_BY&&(i=T(t)[1],i===null?l=Node.DOCUMENT_POSITION_PRECEDING:(e=x(i).compareDocumentPosition(e),l=e===0||e&Node.DOCUMENT_POSITION_FOLLOWING?Node.DOCUMENT_POSITION_FOLLOWING:Node.DOCUMENT_POSITION_PRECEDING)),l|=Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC}t=x(i[0]),l=x(i[i.length-1]);var u=b(this._fragmentFiber)?t.parentElement:r;if(u==null)return Node.DOCUMENT_POSITION_DISCONNECTED;r=u.compareDocumentPosition(t)&Node.DOCUMENT_POSITION_CONTAINED_BY,u=u.compareDocumentPosition(l)&Node.DOCUMENT_POSITION_CONTAINED_BY;var _=t.compareDocumentPosition(e),E=l.compareDocumentPosition(e),I=_&Node.DOCUMENT_POSITION_CONTAINED_BY||E&Node.DOCUMENT_POSITION_CONTAINED_BY;return E=r&&u&&_&Node.DOCUMENT_POSITION_FOLLOWING&&E&Node.DOCUMENT_POSITION_PRECEDING,t=r&&t===e||u&&l===e||I||E?Node.DOCUMENT_POSITION_CONTAINED_BY:!r&&t===e||!u&&l===e?Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC:_,t&Node.DOCUMENT_POSITION_DISCONNECTED||t&Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC||cS(t,this._fragmentFiber,i[0],i[i.length-1],e)?t:Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC};function cS(e,t,i,r,l){var u=Ke(l);if(e&Node.DOCUMENT_POSITION_CONTAINED_BY){if(i=!!u)e:{for(;u!==null;){if(u.tag===7&&(u===t||u.alternate===t)){i=!0;break e}u=u.return}i=!1}return i}if(e&Node.DOCUMENT_POSITION_CONTAINS){if(u===null)return u=l.ownerDocument,l===u||l===u.documentElement||l===u.body;e:{for(u=t,t=M(t);u!==null;){if(!(u.tag!==5&&u.tag!==3&&u.tag!==27||u!==t&&u.alternate!==t)){u=!0;break e}u=u.return}u=!1}return u}return e&Node.DOCUMENT_POSITION_PRECEDING?((t=!!u)&&!(t=u===i)&&(t=H(i,u,j),t===null?t=!1:(m(t,!0,O,u,i),u=y,y=null,t=u!==null)),t):e&Node.DOCUMENT_POSITION_FOLLOWING?((t=!!u)&&!(t=u===r)&&(t=H(r,u,j),t===null?t=!1:(m(t,!0,N,u,r),u=y,C=y=null,t=u!==null)),t):!1}function _v(e,t){var i=e.ownerDocument.createRange();i.selectNodeContents(e),e=i.getBoundingClientRect(),window.scrollTo(window.scrollX+e.left,t?window.scrollY+e.top:window.scrollY+e.bottom-window.innerHeight)}oi.prototype.scrollIntoView=function(e){if(typeof e=="object")throw Error(s(566));var t=[];m(this._fragmentFiber.child,!1,Vd,t,void 0,void 0);var i=e!==!1;if(t.length===0){var r=T(this._fragmentFiber);if(r=i?r[1]||r[0]||M(this._fragmentFiber):r[0]||r[1],r===null)return;if(r.tag===6){e=x(r),_v(e,i);return}if(r=x(r),r.nodeType!==9){if(r.nodeType===11){i="host"in r?r.host:null,i!==null&&i.scrollIntoView(e);return}r.scrollIntoView(e)}}for(r=i?t.length-1:0;r!==(i?-1:t.length);){var l=t[r];l.tag===6?(l=x(l),_v(l,i)):x(l).scrollIntoView(e),r+=i?-1:1}};function uS(e,t){return e=x(e),xv(e,t),!1}function xv(e,t){e.reactFragments==null&&(e.reactFragments=new Set),e.reactFragments.add(t)}function yv(e,t){var i=t._eventListeners;if(i!==null)for(var r=0;r<i.length;r++){var l=i[r];e.addEventListener(l.type,l.attachedListener,ws(l.optionsOrUseCapture))}e.nodeType!==3&&(i=t._observers,i!==null&&i.forEach(function(u){for(var _=0,E=0;E<wi.length;E++){var I=wi[E];(I.fragmentInstance!==t||I.observer!==u||I.instance!==e)&&(wi[_++]=I)}wi.length=_,u.observe(e)}),xv(e,t))}function fS(e,t){var i=t._eventListeners;if(i!==null)for(var r=0;r<i.length;r++){var l=i[r];e.removeEventListener(l.type,l.attachedListener,ws(l.optionsOrUseCapture))}e.nodeType!==3&&(i=t._observers,i!==null&&i.forEach(function(u){typeof u.rootMargin=="string"?oS(t,u,e):u.unobserve(e)}),e.reactFragments!=null&&e.reactFragments.delete(t))}function kd(e){var t=e.firstChild;for(t&&t.nodeType===10&&(t=t.nextSibling);t;){var i=t;switch(t=t.nextSibling,i.nodeName){case"HTML":case"HEAD":case"BODY":kd(i),St(i);continue;case"SCRIPT":case"STYLE":continue;case"LINK":if(i.rel.toLowerCase()==="stylesheet")continue}e.removeChild(i)}}function dS(e,t,i,r){for(;e.nodeType===1;){var l=i;if(e.nodeName.toLowerCase()!==t.toLowerCase()){if(!r&&(e.nodeName!=="INPUT"||e.type!=="hidden"))break}else if(r){if(!e[Yt])switch(t){case"meta":if(!e.hasAttribute("itemprop"))break;return e;case"link":if(u=e.getAttribute("rel"),u==="stylesheet"&&e.hasAttribute("data-precedence"))break;if(u!==l.rel||e.getAttribute("href")!==(l.href==null||l.href===""?null:l.href)||e.getAttribute("crossorigin")!==(l.crossOrigin==null?null:l.crossOrigin)||e.getAttribute("title")!==(l.title==null?null:l.title))break;return e;case"style":if(e.hasAttribute("data-precedence"))break;return e;case"script":if(u=e.getAttribute("src"),(u!==(l.src==null?null:l.src)||e.getAttribute("type")!==(l.type==null?null:l.type)||e.getAttribute("crossorigin")!==(l.crossOrigin==null?null:l.crossOrigin))&&u&&e.hasAttribute("async")&&!e.hasAttribute("itemprop"))break;return e;default:return e}}else if(t==="input"&&e.type==="hidden"){var u=l.name==null?null:""+l.name;if(l.type==="hidden"&&e.getAttribute("name")===u)return e}else return e;if(e=vi(e.nextSibling),e===null)break}return null}function hS(e,t,i){if(t==="")return null;for(;e.nodeType!==3;)if((e.nodeType!==1||e.nodeName!=="INPUT"||e.type!=="hidden")&&!i||(e=vi(e.nextSibling),e===null))return null;return e}function Sv(e,t){for(;e.nodeType!==8;)if((e.nodeType!==1||e.nodeName!=="INPUT"||e.type!=="hidden")&&!t||(e=vi(e.nextSibling),e===null))return null;return e}function Xd(e){return e.data==="$?"||e.data==="$~"}function Wd(e){return e.data==="$!"||e.data==="$?"&&e.ownerDocument.readyState!=="loading"}function pS(e,t){var i=e.ownerDocument;if(e.data==="$~")e._reactRetry=t;else if(e.data!=="$?"||i.readyState!=="loading")t();else{var r=function(){t(),i.removeEventListener("DOMContentLoaded",r)};i.addEventListener("DOMContentLoaded",r),e._reactRetry=r}}function vi(e){for(;e!=null;e=e.nextSibling){var t=e.nodeType;if(t===1||t===3)break;if(t===8){if(t=e.data,t==="$"||t==="$!"||t==="$?"||t==="$~"||t==="&"||t==="F!"||t==="F")break;if(t==="/$"||t==="/&")return null}}return e}var qd=null;function Mv(e){e=e.nextSibling;for(var t=0;e;){if(e.nodeType===8){var i=e.data;if(i==="/$"||i==="/&"){if(t===0)return vi(e.nextSibling);t--}else i!=="$"&&i!=="$!"&&i!=="$?"&&i!=="$~"&&i!=="&"||t++}e=e.nextSibling}return null}function bv(e){e=e.previousSibling;for(var t=0;e;){if(e.nodeType===8){var i=e.data;if(i==="$"||i==="$!"||i==="$?"||i==="$~"||i==="&"){if(t===0)return e;t--}else i!=="/$"&&i!=="/&"||t++}e=e.previousSibling}return null}function mS(e,t){function i(){r=!0}if(e.ownerDocument.activeElement===e)return!0;var r=!1;try{e.ownerDocument.addEventListener("focus",i,!0),(e.focus||HTMLElement.prototype.focus).call(e,t)}finally{e.ownerDocument.removeEventListener("focus",i,!0)}return r}function gS(e){cv(function(){cv(function(t){return e(t)})})}function Ev(e,t,i){switch(t=Wo(i),e){case"html":if(e=t.documentElement,!e)throw Error(s(452));return e;case"head":if(e=t.head,!e)throw Error(s(453));return e;case"body":if(e=t.body,!e)throw Error(s(454));return e;default:throw Error(s(451))}}function Tv(e,t,i){for(var r in i){var l=i[r];i.hasOwnProperty(r)&&l!=null&&Ht(e,t,r,null,X1,l)}i.dangerouslySetInnerHTML!=null&&(e.textContent=""),e.onclick===Ii&&(e.onclick=null),St(e)}function Yd(e){for(var t=e.attributes;t.length;)e.removeAttributeNode(t[0]);St(e)}var _i=new Map,Av=new Set;function qo(e){if(typeof e.getRootNode=="function"){var t=e.getRootNode();if(t.nodeType===9||t.nodeType===11)return t}return e.nodeType===9?e:e.ownerDocument}var ga=F.d;F.d={f:vS,r:_S,D:xS,C:yS,L:SS,m:MS,X:ES,S:bS,M:TS};function vS(){var e=ga.f(),t=Ac();return e||t}function _S(e){var t=en(e);t!==null&&t.tag===5&&t.type==="form"?Rg(t):ga.r(e)}var Ds=typeof document>"u"?null:document;function Cv(e,t,i){var r=Ds;if(r&&typeof t=="string"&&t){var l=ui(t);l='link[rel="'+e+'"][href="'+l+'"]',typeof i=="string"&&(l+='[crossorigin="'+i+'"]'),Av.has(l)||(Av.add(l),e={rel:e,crossOrigin:i,href:t},r.querySelector(l)===null&&(t=r.createElement("link"),Nn(t,"link",e),Jt(t),r.head.appendChild(t)))}}function xS(e){ga.D(e),Cv("dns-prefetch",e,null)}function yS(e,t){ga.C(e,t),Cv("preconnect",e,t)}function SS(e,t,i){ga.L(e,t,i);var r=Ds;if(r&&e&&t){var l='link[rel="preload"][as="'+ui(t)+'"]';t==="image"&&i&&i.imageSrcSet?(l+='[imagesrcset="'+ui(i.imageSrcSet)+'"]',typeof i.imageSizes=="string"&&(l+='[imagesizes="'+ui(i.imageSizes)+'"]')):l+='[href="'+ui(e)+'"]';var u=l;switch(t){case"style":u=Us(e);break;case"script":u=Ns(e)}if(!(_i.has(u)||(e=B({rel:"preload",href:t==="image"&&i&&i.imageSrcSet?void 0:e,as:t},i),_i.set(u,e),r.querySelector(l)!==null||t==="style"&&r.querySelector(Yo(u))||t==="script"&&r.querySelector(Zo(u))))){var _=r.createElement("link");Nn(_,"link",e),t==="style"&&(_[Xt]=!0,_.onload=_.onerror=function(){zn(_)}),Jt(_),r.head.appendChild(_)}}}function MS(e,t){ga.m(e,t);var i=Ds;if(i&&e){var r=t&&typeof t.as=="string"?t.as:"script",l='link[rel="modulepreload"][as="'+ui(r)+'"][href="'+ui(e)+'"]',u=l;switch(r){case"audioworklet":case"paintworklet":case"serviceworker":case"sharedworker":case"worker":case"script":u=Ns(e)}if(!_i.has(u)&&(e=B({rel:"modulepreload",href:e},t),_i.set(u,e),i.querySelector(l)===null)){switch(r){case"audioworklet":case"paintworklet":case"serviceworker":case"sharedworker":case"worker":case"script":if(i.querySelector(Zo(u)))return}r=i.createElement("link"),Nn(r,"link",e),Jt(r),i.head.appendChild(r)}}}function bS(e,t,i){ga.S(e,t,i);var r=Ds;if(r&&e){var l=Sn(r).hoistableStyles,u=Us(e);t=t||"default";var _=l.get(u);if(!_){var E={loading:0,preload:null};if(_=r.querySelector(Yo(u)))E.loading=5;else{e=B({rel:"stylesheet",href:e,"data-precedence":t},i),(i=_i.get(u))&&Zd(e,i);var I=_=r.createElement("link");Jt(I),Nn(I,"link",e),I._p=new Promise(function(K,ae){I.onload=K,I.onerror=ae}),I.addEventListener("load",function(){E.loading|=1}),I.addEventListener("error",function(){E.loading|=2}),E.loading|=4,Lc(_,t,r)}_={type:"stylesheet",instance:_,count:1,state:E},l.set(u,_)}}}function ES(e,t){ga.X(e,t);var i=Ds;if(i&&e){var r=Sn(i).hoistableScripts,l=Ns(e),u=r.get(l);u||(u=i.querySelector(Zo(l)),u||(e=B({src:e,async:!0},t),(t=_i.get(l))&&Kd(e,t),u=i.createElement("script"),Jt(u),Nn(u,"link",e),i.head.appendChild(u)),u={type:"script",instance:u,count:1,state:null},r.set(l,u))}}function TS(e,t){ga.M(e,t);var i=Ds;if(i&&e){var r=Sn(i).hoistableScripts,l=Ns(e),u=r.get(l);u||(u=i.querySelector(Zo(l)),u||(e=B({src:e,async:!0,type:"module"},t),(t=_i.get(l))&&Kd(e,t),u=i.createElement("script"),Jt(u),Nn(u,"link",e),i.head.appendChild(u)),u={type:"script",instance:u,count:1,state:null},r.set(l,u))}}function Rv(e,t,i,r){var l=(l=P.current)?qo(l):null;if(!l)throw Error(s(446));switch(e){case"meta":case"title":return null;case"style":return typeof i.precedence=="string"&&typeof i.href=="string"?(i=Us(i.href),t=Sn(l).hoistableStyles,r=t.get(i),r||(r={type:"style",instance:null,count:0,state:null},t.set(i,r)),r):{type:"void",instance:null,count:0,state:null};case"link":if(i.rel==="stylesheet"&&typeof i.href=="string"&&typeof i.precedence=="string"){e=Us(i.href);var u=Sn(l).hoistableStyles,_=u.get(e);if(_||(l=l.ownerDocument||l,_={type:"stylesheet",instance:null,count:0,state:{loading:0,preload:null}},u.set(e,_),(u=l.querySelector(Yo(e)))?u._p||(_.instance=u,_.state.loading=5):(u=_i.get(e),u||(u={rel:"preload",as:"style",href:i.href,crossOrigin:i.crossOrigin,integrity:i.integrity,media:i.media,hrefLang:i.hrefLang,referrerPolicy:i.referrerPolicy},_i.set(e,u)),AS(l,e,u,_.state))),t&&r===null)throw Error(s(528,""));return _}if(t&&r!==null)throw Error(s(529,""));return null;case"script":return t=i.async,i=i.src,typeof i=="string"&&t&&typeof t!="function"&&typeof t!="symbol"?(i=Ns(i),t=Sn(l).hoistableScripts,r=t.get(i),r||(r={type:"script",instance:null,count:0,state:null},t.set(i,r)),r):{type:"void",instance:null,count:0,state:null};default:throw Error(s(444,e))}}function Us(e){return'href="'+ui(e)+'"'}function Yo(e){return'link[rel="stylesheet"]['+e+"]"}function wv(e){return B({},e,{"data-precedence":e.precedence,precedence:null})}function AS(e,t,i,r){if(t=e.querySelector('link[rel="preload"][as="style"]['+t+"]")){if(t[Xt]!==!0){r.loading=1;return}}else t=e.createElement("link"),t[Xt]=!0,t.onload=t.onerror=zn.bind(null,t),Nn(t,"link",i),Jt(t),e.head.appendChild(t);r.preload=t,t.addEventListener("load",function(){return r.loading|=1}),t.addEventListener("error",function(){return r.loading|=2})}function Ns(e){return'[src="'+ui(e)+'"]'}function Zo(e){return"script[async]"+e}function Dv(e,t,i){if(t.count++,t.instance===null)switch(t.type){case"style":var r=e.querySelector('style[data-href~="'+ui(i.href)+'"]');if(r)return t.instance=r,Jt(r),r;var l=B({},i,{"data-href":i.href,"data-precedence":i.precedence,href:null,precedence:null});return r=(e.ownerDocument||e).createElement("style"),Jt(r),Nn(r,"style",l),Lc(r,i.precedence,e),t.instance=r;case"stylesheet":l=Us(i.href);var u=e.querySelector(Yo(l));if(u)return t.state.loading|=4,t.instance=u,Jt(u),u;r=wv(i),(l=_i.get(l))&&Zd(r,l),u=(e.ownerDocument||e).createElement("link"),Jt(u);var _=u;return _._p=new Promise(function(E,I){_.onload=E,_.onerror=I}),Nn(u,"link",r),t.state.loading|=4,Lc(u,i.precedence,e),t.instance=u;case"script":return u=Ns(i.src),(l=e.querySelector(Zo(u)))?(t.instance=l,Jt(l),l):(r=i,(l=_i.get(u))&&(r=B({},i),Kd(r,l)),e=e.ownerDocument||e,l=e.createElement("script"),Jt(l),Nn(l,"link",r),e.head.appendChild(l),t.instance=l);case"void":return null;default:throw Error(s(443,t.type))}else t.type==="stylesheet"&&(t.state.loading&4)===0&&(r=t.instance,t.state.loading|=4,Lc(r,i.precedence,e));return t.instance}function Lc(e,t,i){for(var r=i.querySelectorAll('link[rel="stylesheet"][data-precedence],style[data-precedence]'),l=r.length?r[r.length-1]:null,u=l,_=0;_<r.length;_++){var E=r[_];if(E.dataset.precedence===t)u=E;else if(u!==l)break}u?u.parentNode.insertBefore(e,u.nextSibling):(t=i.nodeType===9?i.head:i,t.insertBefore(e,t.firstChild))}function Zd(e,t){e.crossOrigin==null&&(e.crossOrigin=t.crossOrigin),e.referrerPolicy==null&&(e.referrerPolicy=t.referrerPolicy),e.title==null&&(e.title=t.title)}function Kd(e,t){e.crossOrigin==null&&(e.crossOrigin=t.crossOrigin),e.referrerPolicy==null&&(e.referrerPolicy=t.referrerPolicy),e.integrity==null&&(e.integrity=t.integrity)}var Oc=null;function Uv(e,t,i){if(Oc===null){var r=new Map,l=Oc=new Map;l.set(i,r)}else l=Oc,r=l.get(i),r||(r=new Map,l.set(i,r));if(r.has(e))return r;for(r.set(e,null),i=i.getElementsByTagName(e),l=0;l<i.length;l++){var u=i[l];if(!(u[Yt]||u[Ue]||e==="link"&&u.getAttribute("rel")==="stylesheet")&&u.namespaceURI!=="http://www.w3.org/2000/svg"){var _=u.getAttribute(t)||"";_=e+_;var E=r.get(_);E?E.push(u):r.set(_,[u])}}return r}function Qd(e,t,i){e=e.ownerDocument||e,e.head.insertBefore(i,t==="title"?e.querySelector("head > title"):null)}function CS(e,t,i){if(i===1||t.itemProp!=null)return!1;switch(e){case"meta":case"title":return!0;case"style":if(typeof t.precedence!="string"||typeof t.href!="string"||t.href==="")break;return!0;case"link":if(typeof t.rel!="string"||typeof t.href!="string"||t.href===""||t.onLoad||t.onError)break;switch(t.rel){case"stylesheet":return e=t.disabled,typeof t.precedence=="string"&&e==null;default:return!0}case"script":if(t.async&&typeof t.async!="function"&&typeof t.async!="symbol"&&!t.onLoad&&!t.onError&&t.src&&typeof t.src=="string")return!0}return!1}function Nv(e,t){return e==="img"&&t.src!=null&&t.src!==""&&t.onLoad==null&&t.loading!=="lazy"}function Lv(e){return!(e.type==="stylesheet"&&(e.state.loading&3)===0)}function Ov(e){return(e.width||100)*(e.height||100)*(typeof devicePixelRatio=="number"?devicePixelRatio:1)*.25}function zv(e,t){typeof t.decode=="function"&&(e.imgCount++,t.complete||(e.imgBytes+=Ov(t),e.suspenseyImages.push(t)),e=DS.bind(e),t.decode().then(e,e))}function RS(e,t,i,r){if(i.type==="stylesheet"&&(typeof r.media!="string"||matchMedia(r.media).matches!==!1)&&(i.state.loading&4)===0){if(i.instance===null){var l=Us(r.href),u=t.querySelector(Yo(l));if(u){t=u._p,t!==null&&typeof t=="object"&&typeof t.then=="function"&&(e.count++,e=Ko.bind(e),t.then(e,e)),i.state.loading|=4,i.instance=u,Jt(u);return}u=t.ownerDocument||t,r=wv(r),(l=_i.get(l))&&Zd(r,l),u=u.createElement("link"),Jt(u);var _=u;_._p=new Promise(function(E,I){_.onload=E,_.onerror=I}),Nn(u,"link",r),i.instance=u}e.stylesheets===null&&(e.stylesheets=new Map),e.stylesheets.set(i,t),(t=i.state.preload)&&(i.state.loading&3)===0&&(e.count++,i=Ko.bind(e),t.addEventListener("load",i),t.addEventListener("error",i))}}var zc=0;function wS(e,t){return e.stylesheets&&e.count===0&&Ic(e,e.stylesheets),0<e.count||0<e.imgCount?function(i){var r=setTimeout(function(){if(e.stylesheets&&Ic(e,e.stylesheets),e.unsuspend){var u=e.unsuspend;e.unsuspend=null,u()}},6e4+t);0<e.imgBytes&&zc===0&&(zc=62500*q1());var l=setTimeout(function(){if(e.waitingForImages=!1,e.count===0&&(e.stylesheets&&Ic(e,e.stylesheets),e.unsuspend)){var u=e.unsuspend;e.unsuspend=null,u()}},(e.imgBytes>zc?50:800)+t);return e.unsuspend=i,function(){e.unsuspend=null,clearTimeout(r),clearTimeout(l)}}:null}function Pv(e){if(e.count===0&&(e.imgCount===0||!e.waitingForImages)){if(e.stylesheets)Ic(e,e.stylesheets);else if(e.unsuspend){var t=e.unsuspend;e.unsuspend=null,t()}}}function Ko(){this.count--,Pv(this)}function DS(){this.imgCount--,Pv(this)}var Pc=null;function Ic(e,t){e.stylesheets=null,e.unsuspend!==null&&(e.count++,Pc=new Map,t.forEach(US,e),Pc=null,Ko.call(e))}function US(e,t){if(!(t.state.loading&4)){var i=Pc.get(e);if(i)var r=i.get(null);else{i=new Map,Pc.set(e,i);for(var l=e.querySelectorAll("link[data-precedence],style[data-precedence]"),u=0;u<l.length;u++){var _=l[u];(_.nodeName==="LINK"||_.getAttribute("media")!=="not all")&&(i.set(_.dataset.precedence,_),r=_)}r&&i.set(null,r)}l=t.instance,_=l.getAttribute("data-precedence"),u=i.get(_)||r,u===r&&i.set(null,l),i.set(_,l),this.count++,r=Ko.bind(this),l.addEventListener("load",r),l.addEventListener("error",r),u?u.parentNode.insertBefore(l,u.nextSibling):(e=e.nodeType===9?e.head:e,e.insertBefore(l,e.firstChild)),t.state.loading|=4}}var Ls={$$typeof:pe,Provider:null,Consumer:null,_currentValue:te,_currentValue2:te,_threadCount:0};function NS(e,t,i,r,l,u,_,E,I){this.tag=1,this.containerInfo=e,this.pingCache=this.current=this.pendingChildren=null,this.timeoutHandle=-1,this.callbackNode=this.next=this.pendingContext=this.context=this.cancelPendingCommit=null,this.callbackPriority=0,this.expirationTimes=uo(-1),this.entangledLanes=this.shellSuspendCounter=this.errorRecoveryDisabledLanes=this.expiredLanes=this.warmLanes=this.pingedLanes=this.suspendedLanes=this.pendingLanes=0,this.entanglements=uo(0),this.hiddenUpdates=uo(null),this.identifierPrefix=r,this.onUncaughtError=l,this.onCaughtError=u,this.onRecoverableError=_,this.pooledCache=null,this.pooledCacheLanes=0,this.formState=I,this.transitionTypes=null,this.incompleteTransitions=new Map}function Iv(e,t,i,r,l,u,_,E,I,K,ae,ge){return e=new NS(e,t,i,_,I,K,ae,ge,E),t=1,u===!0&&(t|=24),u=kn(3,null,null,t),e.current=u,u.stateNode=e,t=df(),t.refCount++,e.pooledCache=t,t.refCount++,u.memoizedState={element:r,isDehydrated:i,cache:t},gf(u),e}function Bv(e){return e?(e=rs,e):rs}function Fv(e,t,i,r,l,u){l=Bv(l),r.context===null?r.context=l:r.pendingContext=l,r=Ba(t),r.payload={element:i},u=u===void 0?null:u,u!==null&&(r.callback=u),i=Fa(e,r,t),i!==null&&(Yn(i,e,t),Co(i,e,t))}function Hv(e,t){if(e=e.memoizedState,e!==null&&e.dehydrated!==null){var i=e.retryLane;e.retryLane=i!==0&&i<t?i:t}}function Jd(e,t){Hv(e,t),(e=e.alternate)&&Hv(e,t)}function Gv(e){if(e.tag===13||e.tag===31){var t=_r(e,67108864);t!==null&&Yn(t,e,67108864),Jd(e,67108864)}}function Vv(e){if(e.tag===13||e.tag===31){var t=si();t=se(t);var i=_r(e,t);i!==null&&Yn(i,e,t),Jd(e,t)}}var Os=!0;function LS(e,t,i,r){var l=Ee.T;Ee.T=null;var u=F.p;try{F.p=2,$d(e,t,i,r)}finally{F.p=u,Ee.T=l}}function OS(e,t,i,r){var l=Ee.T;Ee.T=null;var u=F.p;try{F.p=8,$d(e,t,i,r)}finally{F.p=u,Ee.T=l}}function $d(e,t,i,r){if(Os){var l=eh(r);if(l===null)Od(e,t,r,Bc,i),kv(e,r);else if(PS(l,e,t,i,r))r.stopPropagation();else if(kv(e,r),t&4&&-1<zS.indexOf(e)){for(;l!==null;){var u=en(l);if(u!==null)switch(u.tag){case 3:if(u=u.stateNode,u.current.memoizedState.isDehydrated){var _=Pi(u.pendingLanes);if(_!==0){var E=u;for(E.pendingLanes|=2,E.entangledLanes|=2;_;){var I=1<<31-On(_);E.entanglements[1]|=I,_&=~I}qi(u),(Pt&6)===0&&(bc=k()+500,jo(0))}}break;case 31:case 13:E=_r(u,2),E!==null&&Yn(E,u,2),Ac(),Jd(u,2)}if(u=eh(r),u===null&&Od(e,t,r,Bc,i),u===l)break;l=u}l!==null&&r.stopPropagation()}else Od(e,t,r,null,i)}}function eh(e){return e=Bu(e),th(e)}var Bc=null;function th(e){if(Bc=null,e=Ke(e),e!==null){var t=f(e);if(t===null)e=null;else{var i=t.tag;if(i===13){if(e=h(t),e!==null)return e;e=null}else if(i===31){if(e=d(t),e!==null)return e;e=null}else if(i===3){if(t.stateNode.current.memoizedState.isDehydrated)return t.tag===3?t.stateNode.containerInfo:null;e=null}else t!==e&&(e=null)}}return Bc=e,null}function jv(e){switch(e){case"beforetoggle":case"cancel":case"click":case"close":case"contextmenu":case"copy":case"cut":case"auxclick":case"dblclick":case"dragend":case"dragstart":case"drop":case"focusin":case"focusout":case"input":case"invalid":case"keydown":case"keypress":case"keyup":case"mousedown":case"mouseup":case"paste":case"pause":case"play":case"pointercancel":case"pointerdown":case"pointerup":case"ratechange":case"reset":case"seeked":case"submit":case"toggle":case"touchcancel":case"touchend":case"touchstart":case"volumechange":case"change":case"selectionchange":case"textInput":case"compositionstart":case"compositionend":case"compositionupdate":case"beforeblur":case"afterblur":case"beforeinput":case"blur":case"fullscreenchange":case"fullscreenerror":case"focus":case"hashchange":case"popstate":case"select":case"selectstart":return 2;case"drag":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"mousemove":case"mouseout":case"mouseover":case"pointermove":case"pointerout":case"pointerover":case"resize":case"scroll":case"touchmove":case"wheel":case"mouseenter":case"mouseleave":case"pointerenter":case"pointerleave":return 8;case"message":switch(He()){case he:return 2;case Me:return 8;case Fe:case Ge:return 32;case ut:return 268435456;default:return 32}default:return 32}}var nh=!1,Qa=null,Ja=null,$a=null,Qo=new Map,Jo=new Map,er=[],zS="mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset".split(" ");function kv(e,t){switch(e){case"focusin":case"focusout":Qa=null;break;case"dragenter":case"dragleave":Ja=null;break;case"mouseover":case"mouseout":$a=null;break;case"pointerover":case"pointerout":Qo.delete(t.pointerId);break;case"gotpointercapture":case"lostpointercapture":Jo.delete(t.pointerId)}}function $o(e,t,i,r,l,u){return e===null||e.nativeEvent!==u?(e={blockedOn:t,domEventName:i,eventSystemFlags:r,nativeEvent:u,targetContainers:[l]},t!==null&&(t=en(t),t!==null&&Gv(t)),e):(e.eventSystemFlags|=r,t=e.targetContainers,l!==null&&t.indexOf(l)===-1&&t.push(l),e)}function PS(e,t,i,r,l){switch(t){case"focusin":return Qa=$o(Qa,e,t,i,r,l),!0;case"dragenter":return Ja=$o(Ja,e,t,i,r,l),!0;case"mouseover":return $a=$o($a,e,t,i,r,l),!0;case"pointerover":var u=l.pointerId;return Qo.set(u,$o(Qo.get(u)||null,e,t,i,r,l)),!0;case"gotpointercapture":return u=l.pointerId,Jo.set(u,$o(Jo.get(u)||null,e,t,i,r,l)),!0}return!1}function Xv(e){var t=Ke(e.target);if(t!==null){var i=f(t);if(i!==null){if(t=i.tag,t===13){if(t=h(i),t!==null){e.blockedOn=t,De(e.priority,function(){Vv(i)});return}}else if(t===31){if(t=d(i),t!==null){e.blockedOn=t,De(e.priority,function(){Vv(i)});return}}else if(t===3&&i.stateNode.current.memoizedState.isDehydrated){e.blockedOn=i.tag===3?i.stateNode.containerInfo:null;return}}}e.blockedOn=null}function Fc(e){if(e.blockedOn!==null)return!1;for(var t=e.targetContainers;0<t.length;){var i=eh(e.nativeEvent);if(i===null){i=e.nativeEvent;var r=new i.constructor(i.type,i);Iu=r,i.target.dispatchEvent(r),Iu=null}else return t=en(i),t!==null&&Gv(t),e.blockedOn=i,!1;t.shift()}return!0}function Wv(e,t,i){Fc(e)&&i.delete(t)}function IS(){nh=!1,Qa!==null&&Fc(Qa)&&(Qa=null),Ja!==null&&Fc(Ja)&&(Ja=null),$a!==null&&Fc($a)&&($a=null),Qo.forEach(Wv),Jo.forEach(Wv)}function Hc(e,t){e.blockedOn===t&&(e.blockedOn=null,nh||(nh=!0,o.unstable_scheduleCallback(o.unstable_NormalPriority,IS)))}var Gc=null;function qv(e){Gc!==e&&(Gc=e,o.unstable_scheduleCallback(o.unstable_NormalPriority,function(){Gc===e&&(Gc=null);for(var t=0;t<e.length;t+=3){var i=e[t],r=e[t+1],l=e[t+2];if(typeof r!="function"){if(th(r||i)===null)continue;break}var u=en(i);u!==null&&(e.splice(t,3),t-=3,If(u,{pending:!0,data:l,method:i.method,action:r},r,l))}}))}function zs(e){function t(I){return Hc(I,e)}Qa!==null&&Hc(Qa,e),Ja!==null&&Hc(Ja,e),$a!==null&&Hc($a,e),Qo.forEach(t),Jo.forEach(t);for(var i=0;i<er.length;i++){var r=er[i];r.blockedOn===e&&(r.blockedOn=null)}for(;0<er.length&&(i=er[0],i.blockedOn===null);)Xv(i),i.blockedOn===null&&er.shift();if(i=(e.ownerDocument||e).$$reactFormReplay,i!=null)for(r=0;r<i.length;r+=3){var l=i[r],u=i[r+1],_=l[ze]||null;if(typeof u=="function")_||qv(i);else if(_){var E=null;if(u&&u.hasAttribute("formAction")){if(l=u,_=u[ze]||null)E=_.formAction;else if(th(l)!==null)continue}else E=_.action;typeof E=="function"?i[r+1]=E:(i.splice(r,3),r-=3),qv(i)}}}function Yv(){function e(u){u.canIntercept&&u.info==="react-transition"&&u.intercept({handler:function(){return new Promise(function(_){return l=_})},focusReset:"manual",scroll:"manual"})}function t(){l!==null&&(l(),l=null),r||setTimeout(i,20)}function i(){if(!r&&!navigation.transition){var u=navigation.currentEntry;u&&u.url!=null&&navigation.navigate(u.url,{state:u.getState(),info:"react-transition",history:"replace"})}}if(typeof navigation=="object"){var r=!1,l=null;return navigation.addEventListener("navigate",e),navigation.addEventListener("navigatesuccess",t),navigation.addEventListener("navigateerror",t),setTimeout(i,100),function(){r=!0,navigation.removeEventListener("navigate",e),navigation.removeEventListener("navigatesuccess",t),navigation.removeEventListener("navigateerror",t),l!==null&&(l(),l=null)}}}function ih(e){this._internalRoot=e}Vc.prototype.render=ih.prototype.render=function(e){var t=this._internalRoot;if(t===null)throw Error(s(409));var i=t.current,r=si();Fv(i,r,e,t,null,null)},Vc.prototype.unmount=ih.prototype.unmount=function(){var e=this._internalRoot;if(e!==null){this._internalRoot=null;var t=e.containerInfo;Fv(e.current,2,null,e,null,null),Ac(),t[nt]=null}};function Vc(e){this._internalRoot=e}Vc.prototype.unstable_scheduleHydration=function(e){if(e){var t=$();e={blockedOn:null,target:e,priority:t};for(var i=0;i<er.length&&t!==0&&t<er[i].priority;i++);er.splice(i,0,e),i===0&&Xv(e)}};var Zv=n.version;if(Zv!=="19.3.1")throw Error(s(527,Zv,"19.3.1"));F.findDOMNode=function(e){var t=e._reactInternals;if(t===void 0)throw typeof e.render=="function"?Error(s(188)):(e=Object.keys(e).join(","),Error(s(268,e)));return e=v(t),e=e!==null?S(e):null,e=e===null?null:e.stateNode,e};var BS={bundleType:0,version:"19.3.1",rendererPackageName:"react-dom",currentDispatcherRef:Ee,reconcilerVersion:"19.3.1"};if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<"u"){var jc=__REACT_DEVTOOLS_GLOBAL_HOOK__;if(!jc.isDisabled&&jc.supportsFiber)try{Rt=jc.inject(BS),Qt=jc}catch{}}return tl.createRoot=function(e,t){if(!c(e))throw Error(s(299));var i=!1,r="",l=Bg,u=Fg,_=Hg;return t!=null&&(t.unstable_strictMode===!0&&(i=!0),t.identifierPrefix!==void 0&&(r=t.identifierPrefix),t.onUncaughtError!==void 0&&(l=t.onUncaughtError),t.onCaughtError!==void 0&&(u=t.onCaughtError),t.onRecoverableError!==void 0&&(_=t.onRecoverableError)),t=Iv(e,1,!1,null,null,i,r,null,l,u,_,Yv),e[nt]=t.current,Ld(e),new ih(t)},tl.hydrateRoot=function(e,t,i){if(!c(e))throw Error(s(299));var r=!1,l="",u=Bg,_=Fg,E=Hg,I=null;return i!=null&&(i.unstable_strictMode===!0&&(r=!0),i.identifierPrefix!==void 0&&(l=i.identifierPrefix),i.onUncaughtError!==void 0&&(u=i.onUncaughtError),i.onCaughtError!==void 0&&(_=i.onCaughtError),i.onRecoverableError!==void 0&&(E=i.onRecoverableError),i.formState!==void 0&&(I=i.formState)),t=Iv(e,1,!0,t,i??null,r,l,I,u,_,E,Yv),t.context=Bv(null),i=t.current,r=si(),r=se(r),l=Ba(r),l.callback=null,Fa(i,l,r),i=r,t.current.lanes=i,mr(t,i),qi(t),e[nt]=t.current,Ld(e),new Vc(t)},tl.version="19.3.1",tl}var r_;function YS(){if(r_)return sh.exports;r_=1;function o(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(o)}catch(n){console.error(n)}}return o(),sh.exports=qS(),sh.exports}var ZS=YS();/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const KS=o=>o.replace(/([a-z0-9])([A-Z])/g,"$1-$2").toLowerCase(),QS=o=>o.replace(/^([A-Z])|[\s-_]+(\w)/g,(n,a,s)=>s?s.toUpperCase():a.toLowerCase()),s_=o=>{const n=QS(o);return n.charAt(0).toUpperCase()+n.slice(1)},px=(...o)=>o.filter((n,a,s)=>!!n&&n.trim()!==""&&s.indexOf(n)===a).join(" ").trim(),JS=o=>{for(const n in o)if(n.startsWith("aria-")||n==="role"||n==="title")return!0};/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */var $S={xmlns:"http://www.w3.org/2000/svg",width:24,height:24,viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:2,strokeLinecap:"round",strokeLinejoin:"round"};/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const eM=Qe.forwardRef(({color:o="currentColor",size:n=24,strokeWidth:a=2,absoluteStrokeWidth:s,className:c="",children:f,iconNode:h,...d},p)=>Qe.createElement("svg",{ref:p,...$S,width:n,height:n,stroke:o,strokeWidth:s?Number(a)*24/Number(n):a,className:px("lucide",c),...!f&&!JS(d)&&{"aria-hidden":"true"},...d},[...h.map(([v,S])=>Qe.createElement(v,S)),...Array.isArray(f)?f:[f]]));/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const vt=(o,n)=>{const a=Qe.forwardRef(({className:s,...c},f)=>Qe.createElement(eM,{ref:f,iconNode:n,className:px(`lucide-${KS(s_(o))}`,`lucide-${o}`,s),...c}));return a.displayName=s_(o),a};/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const tM=[["path",{d:"M12 5v14",key:"s699le"}],["path",{d:"m19 12-7 7-7-7",key:"1idqje"}]],nM=vt("arrow-down",tM);/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const iM=[["path",{d:"M7 7h10v10",key:"1tivn9"}],["path",{d:"M7 17 17 7",key:"1vkiza"}]],mx=vt("arrow-up-right",iM);/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const aM=[["path",{d:"m5 12 7-7 7 7",key:"hav0vg"}],["path",{d:"M12 19V5",key:"x0mq9r"}]],rM=vt("arrow-up",aM);/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const sM=[["path",{d:"m15.477 12.89 1.515 8.526a.5.5 0 0 1-.81.47l-3.58-2.687a1 1 0 0 0-1.197 0l-3.586 2.686a.5.5 0 0 1-.81-.469l1.514-8.526",key:"1yiouv"}],["circle",{cx:"12",cy:"8",r:"6",key:"1vp47v"}]],oM=vt("award",sM);/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const lM=[["path",{d:"M16 20V4a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16",key:"jecpp"}],["rect",{width:"20",height:"14",x:"2",y:"6",rx:"2",key:"i6l2r4"}]],cM=vt("briefcase",lM);/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const uM=[["path",{d:"M14.5 4h-5L7 7H4a2 2 0 0 0-2 2v9a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V9a2 2 0 0 0-2-2h-3l-2.5-3z",key:"1tc9qg"}],["circle",{cx:"12",cy:"13",r:"3",key:"1vg3eu"}]],gx=vt("camera",uM);/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const fM=[["path",{d:"m15 18-6-6 6-6",key:"1wnfg3"}]],vx=vt("chevron-left",fM);/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const dM=[["path",{d:"m9 18 6-6-6-6",key:"mthhwq"}]],_x=vt("chevron-right",dM);/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const hM=[["circle",{cx:"12",cy:"12",r:"10",key:"1mglay"}],["path",{d:"m9 12 2 2 4-4",key:"dzmm74"}]],pM=vt("circle-check",hM);/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const mM=[["path",{d:"M12 15V3",key:"m9g1x1"}],["path",{d:"M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4",key:"ih7n3h"}],["path",{d:"m7 10 5 5 5-5",key:"brsn70"}]],gM=vt("download",mM);/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const vM=[["path",{d:"M15 3h6v6",key:"1q9fwt"}],["path",{d:"M10 14 21 3",key:"gplh6r"}],["path",{d:"M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6",key:"a6xqqp"}]],_M=vt("external-link",vM);/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const xM=[["path",{d:"M10.733 5.076a10.744 10.744 0 0 1 11.205 6.575 1 1 0 0 1 0 .696 10.747 10.747 0 0 1-1.444 2.49",key:"ct8e1f"}],["path",{d:"M14.084 14.158a3 3 0 0 1-4.242-4.242",key:"151rxh"}],["path",{d:"M17.479 17.499a10.75 10.75 0 0 1-15.417-5.151 1 1 0 0 1 0-.696 10.75 10.75 0 0 1 4.446-5.143",key:"13bj9a"}],["path",{d:"m2 2 20 20",key:"1ooewy"}]],yM=vt("eye-off",xM);/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const SM=[["path",{d:"M2.062 12.348a1 1 0 0 1 0-.696 10.75 10.75 0 0 1 19.876 0 1 1 0 0 1 0 .696 10.75 10.75 0 0 1-19.876 0",key:"1nclc0"}],["circle",{cx:"12",cy:"12",r:"3",key:"1v7zrd"}]],MM=vt("eye",SM);/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const bM=[["path",{d:"M5 5.5A3.5 3.5 0 0 1 8.5 2H12v7H8.5A3.5 3.5 0 0 1 5 5.5z",key:"1340ok"}],["path",{d:"M12 2h3.5a3.5 3.5 0 1 1 0 7H12V2z",key:"1hz3m3"}],["path",{d:"M12 12.5a3.5 3.5 0 1 1 7 0 3.5 3.5 0 1 1-7 0z",key:"1oz8n2"}],["path",{d:"M5 19.5A3.5 3.5 0 0 1 8.5 16H12v3.5a3.5 3.5 0 1 1-7 0z",key:"1ff65i"}],["path",{d:"M5 12.5A3.5 3.5 0 0 1 8.5 9H12v7H8.5A3.5 3.5 0 0 1 5 12.5z",key:"pdip6e"}]],xx=vt("figma",bM);/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const EM=[["path",{d:"M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z",key:"1rqfz7"}],["path",{d:"M14 2v4a2 2 0 0 0 2 2h4",key:"tnqrlb"}],["path",{d:"M10 9H8",key:"b1mrlr"}],["path",{d:"M16 13H8",key:"t4e002"}],["path",{d:"M16 17H8",key:"z1uh3a"}]],TM=vt("file-text",EM);/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const AM=[["path",{d:"M21.42 10.922a1 1 0 0 0-.019-1.838L12.83 5.18a2 2 0 0 0-1.66 0L2.6 9.08a1 1 0 0 0 0 1.832l8.57 3.908a2 2 0 0 0 1.66 0z",key:"j76jl0"}],["path",{d:"M22 10v6",key:"1lu8f3"}],["path",{d:"M6 12.5V16a6 3 0 0 0 12 0v-3.5",key:"1r8lef"}]],CM=vt("graduation-cap",AM);/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const RM=[["path",{d:"M16 5h6",key:"1vod17"}],["path",{d:"M19 2v6",key:"4bpg5p"}],["path",{d:"M21 11.5V19a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h7.5",key:"1ue2ih"}],["path",{d:"m21 15-3.086-3.086a2 2 0 0 0-2.828 0L6 21",key:"1xmnt7"}],["circle",{cx:"9",cy:"9",r:"2",key:"af1f0g"}]],o_=vt("image-plus",RM);/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const wM=[["rect",{width:"20",height:"20",x:"2",y:"2",rx:"5",ry:"5",key:"2e1cvw"}],["path",{d:"M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z",key:"9exkf1"}],["line",{x1:"17.5",x2:"17.51",y1:"6.5",y2:"6.5",key:"r4j83e"}]],yx=vt("instagram",wM);/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const DM=[["path",{d:"M2.586 17.414A2 2 0 0 0 2 18.828V21a1 1 0 0 0 1 1h3a1 1 0 0 0 1-1v-1a1 1 0 0 1 1-1h1a1 1 0 0 0 1-1v-1a1 1 0 0 1 1-1h.172a2 2 0 0 0 1.414-.586l.814-.814a6.5 6.5 0 1 0-4-4z",key:"1s6t7t"}],["circle",{cx:"16.5",cy:"7.5",r:".5",fill:"currentColor",key:"w0ekpg"}]],UM=vt("key-round",DM);/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const NM=[["path",{d:"m5 8 6 6",key:"1wu5hv"}],["path",{d:"m4 14 6-6 2-3",key:"1k1g8d"}],["path",{d:"M2 5h12",key:"or177f"}],["path",{d:"M7 2h1",key:"1t2jsx"}],["path",{d:"m22 22-5-10-5 10",key:"don7ne"}],["path",{d:"M14 18h6",key:"1m8k6r"}]],LM=vt("languages",NM);/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const OM=[["path",{d:"M12.83 2.18a2 2 0 0 0-1.66 0L2.6 6.08a1 1 0 0 0 0 1.83l8.58 3.91a2 2 0 0 0 1.66 0l8.58-3.9a1 1 0 0 0 0-1.83z",key:"zw3jo"}],["path",{d:"M2 12a1 1 0 0 0 .58.91l8.6 3.91a2 2 0 0 0 1.65 0l8.58-3.9A1 1 0 0 0 22 12",key:"1wduqc"}],["path",{d:"M2 17a1 1 0 0 0 .58.91l8.6 3.91a2 2 0 0 0 1.65 0l8.58-3.9A1 1 0 0 0 22 17",key:"kqbvx6"}]],Gh=vt("layers",OM);/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const zM=[["path",{d:"M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z",key:"c2jq9f"}],["rect",{width:"4",height:"12",x:"2",y:"9",key:"mk3on5"}],["circle",{cx:"4",cy:"4",r:"2",key:"bt5ra8"}]],Sx=vt("linkedin",zM);/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const PM=[["rect",{width:"18",height:"11",x:"3",y:"11",rx:"2",ry:"2",key:"1w4ew1"}],["path",{d:"M7 11V7a5 5 0 0 1 10 0v4",key:"fwvmzm"}]],IM=vt("lock",PM);/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const BM=[["path",{d:"m16 17 5-5-5-5",key:"1bji2h"}],["path",{d:"M21 12H9",key:"dn1m92"}],["path",{d:"M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4",key:"1uf3rs"}]],FM=vt("log-out",BM);/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const HM=[["path",{d:"m22 7-8.991 5.727a2 2 0 0 1-2.009 0L2 7",key:"132q7q"}],["rect",{x:"2",y:"4",width:"20",height:"16",rx:"2",key:"izxlao"}]],Mx=vt("mail",HM);/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const GM=[["path",{d:"M20 10c0 4.993-5.539 10.193-7.399 11.799a1 1 0 0 1-1.202 0C9.539 20.193 4 14.993 4 10a8 8 0 0 1 16 0",key:"1r0f0z"}],["circle",{cx:"12",cy:"10",r:"3",key:"ilqhr7"}]],VM=vt("map-pin",GM);/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const jM=[["path",{d:"M15 3h6v6",key:"1q9fwt"}],["path",{d:"m21 3-7 7",key:"1l2asr"}],["path",{d:"m3 21 7-7",key:"tjx5ai"}],["path",{d:"M9 21H3v-6",key:"wtvkvv"}]],bx=vt("maximize-2",jM);/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const kM=[["rect",{x:"14",y:"4",width:"4",height:"16",rx:"1",key:"zuxfzm"}],["rect",{x:"6",y:"4",width:"4",height:"16",rx:"1",key:"1okwgv"}]],XM=vt("pause",kM);/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const WM=[["path",{d:"M15.707 21.293a1 1 0 0 1-1.414 0l-1.586-1.586a1 1 0 0 1 0-1.414l5.586-5.586a1 1 0 0 1 1.414 0l1.586 1.586a1 1 0 0 1 0 1.414z",key:"nt11vn"}],["path",{d:"m18 13-1.375-6.874a1 1 0 0 0-.746-.776L3.235 2.028a1 1 0 0 0-1.207 1.207L5.35 15.879a1 1 0 0 0 .776.746L13 18",key:"15qc1e"}],["path",{d:"m2.3 2.3 7.286 7.286",key:"1wuzzi"}],["circle",{cx:"11",cy:"11",r:"2",key:"xmgehs"}]],Ex=vt("pen-tool",WM);/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const qM=[["path",{d:"M13.832 16.568a1 1 0 0 0 1.213-.303l.355-.465A2 2 0 0 1 17 15h3a2 2 0 0 1 2 2v3a2 2 0 0 1-2 2A18 18 0 0 1 2 4a2 2 0 0 1 2-2h3a2 2 0 0 1 2 2v3a2 2 0 0 1-.8 1.6l-.468.351a1 1 0 0 0-.292 1.233 14 14 0 0 0 6.392 6.384",key:"9njp5v"}]],Tx=vt("phone",qM);/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const YM=[["polygon",{points:"6 3 20 12 6 21 6 3",key:"1oa8hb"}]],ZM=vt("play",YM);/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const KM=[["path",{d:"M5 12h14",key:"1ays0h"}],["path",{d:"M12 5v14",key:"s699le"}]],kc=vt("plus",KM);/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const QM=[["path",{d:"M15.2 3a2 2 0 0 1 1.4.6l3.8 3.8a2 2 0 0 1 .6 1.4V19a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2z",key:"1c8476"}],["path",{d:"M17 21v-7a1 1 0 0 0-1-1H8a1 1 0 0 0-1 1v7",key:"1ydtos"}],["path",{d:"M7 3v4a1 1 0 0 0 1 1h7",key:"t51u73"}]],JM=vt("save",QM);/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const $M=[["path",{d:"M12.22 2h-.44a2 2 0 0 0-2 2v.18a2 2 0 0 1-1 1.73l-.43.25a2 2 0 0 1-2 0l-.15-.08a2 2 0 0 0-2.73.73l-.22.38a2 2 0 0 0 .73 2.73l.15.1a2 2 0 0 1 1 1.72v.51a2 2 0 0 1-1 1.74l-.15.09a2 2 0 0 0-.73 2.73l.22.38a2 2 0 0 0 2.73.73l.15-.08a2 2 0 0 1 2 0l.43.25a2 2 0 0 1 1 1.73V20a2 2 0 0 0 2 2h.44a2 2 0 0 0 2-2v-.18a2 2 0 0 1 1-1.73l.43-.25a2 2 0 0 1 2 0l.15.08a2 2 0 0 0 2.73-.73l.22-.39a2 2 0 0 0-.73-2.73l-.15-.08a2 2 0 0 1-1-1.74v-.5a2 2 0 0 1 1-1.74l.15-.09a2 2 0 0 0 .73-2.73l-.22-.38a2 2 0 0 0-2.73-.73l-.15.08a2 2 0 0 1-2 0l-.43-.25a2 2 0 0 1-1-1.73V4a2 2 0 0 0-2-2z",key:"1qme2f"}],["circle",{cx:"12",cy:"12",r:"3",key:"1v7zrd"}]],eb=vt("settings",$M);/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const tb=[["path",{d:"M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z",key:"oel41y"}],["path",{d:"m9 12 2 2 4-4",key:"dzmm74"}]],l_=vt("shield-check",tb);/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const nb=[["path",{d:"M9.937 15.5A2 2 0 0 0 8.5 14.063l-6.135-1.582a.5.5 0 0 1 0-.962L8.5 9.936A2 2 0 0 0 9.937 8.5l1.582-6.135a.5.5 0 0 1 .963 0L14.063 8.5A2 2 0 0 0 15.5 9.937l6.135 1.581a.5.5 0 0 1 0 .964L15.5 14.063a2 2 0 0 0-1.437 1.437l-1.582 6.135a.5.5 0 0 1-.963 0z",key:"4pj2yx"}],["path",{d:"M20 3v4",key:"1olli1"}],["path",{d:"M22 5h-4",key:"1gvqau"}],["path",{d:"M4 17v2",key:"vumght"}],["path",{d:"M5 18H3",key:"zchphs"}]],ul=vt("sparkles",nb);/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const ib=[["path",{d:"M3 6h18",key:"d0wm0j"}],["path",{d:"M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6",key:"4alrt4"}],["path",{d:"M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2",key:"v07s0e"}],["line",{x1:"10",x2:"10",y1:"11",y2:"17",key:"1uufr5"}],["line",{x1:"14",x2:"14",y1:"11",y2:"17",key:"xtxkd"}]],Xc=vt("trash-2",ib);/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const ab=[["path",{d:"M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2",key:"975kel"}],["circle",{cx:"12",cy:"7",r:"4",key:"17ys0d"}]],Vh=vt("user",ab);/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const rb=[["path",{d:"M18 6 6 18",key:"1bl5f8"}],["path",{d:"m6 6 12 12",key:"d8bk6v"}]],Ax=vt("x",rb);/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const sb=[["path",{d:"M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z",key:"cbrjhi"}]],ob=vt("wrench",sb);/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const Lp="176",lb=0,c_=1,cb=2,Cx=1,ub=2,Ma=3,fr=0,Qn=1,Zi=2,cr=0,Js=1,cl=2,u_=3,f_=4,fb=5,kr=100,db=101,hb=102,pb=103,mb=104,gb=200,vb=201,_b=202,xb=203,jh=204,kh=205,yb=206,Sb=207,Mb=208,bb=209,Eb=210,Tb=211,Ab=212,Cb=213,Rb=214,Xh=0,Wh=1,qh=2,eo=3,Yh=4,Zh=5,Kh=6,Qh=7,Rx=0,wb=1,Db=2,ur=0,Ub=1,Nb=2,Lb=3,Ob=4,zb=5,Pb=6,Ib=7,wx=300,to=301,no=302,Jh=303,$h=304,Cu=306,ep=1e3,Wr=1001,tp=1002,zi=1003,Bb=1004,Wc=1005,Ki=1006,uh=1007,qr=1008,Aa=1009,Dx=1010,Ux=1011,fl=1012,Op=1013,Yr=1014,ba=1015,ml=1016,zp=1017,Pp=1018,dl=1020,Nx=35902,Lx=1021,Ox=1022,Oi=1023,hl=1026,pl=1027,zx=1028,Ip=1029,Px=1030,Bp=1031,Fp=1033,gu=33776,vu=33777,_u=33778,xu=33779,np=35840,ip=35841,ap=35842,rp=35843,sp=36196,op=37492,lp=37496,cp=37808,up=37809,fp=37810,dp=37811,hp=37812,pp=37813,mp=37814,gp=37815,vp=37816,_p=37817,xp=37818,yp=37819,Sp=37820,Mp=37821,yu=36492,bp=36494,Ep=36495,Ix=36283,Tp=36284,Ap=36285,Cp=36286,Fb=3200,Hb=3201,Gb=0,Vb=1,lr="",Si="srgb",io="srgb-linear",Eu="linear",jt="srgb",Ps=7680,d_=519,jb=512,kb=513,Xb=514,Bx=515,Wb=516,qb=517,Yb=518,Zb=519,h_=35044,p_="300 es",Ea=2e3,Tu=2001;class so{addEventListener(n,a){this._listeners===void 0&&(this._listeners={});const s=this._listeners;s[n]===void 0&&(s[n]=[]),s[n].indexOf(a)===-1&&s[n].push(a)}hasEventListener(n,a){const s=this._listeners;return s===void 0?!1:s[n]!==void 0&&s[n].indexOf(a)!==-1}removeEventListener(n,a){const s=this._listeners;if(s===void 0)return;const c=s[n];if(c!==void 0){const f=c.indexOf(a);f!==-1&&c.splice(f,1)}}dispatchEvent(n){const a=this._listeners;if(a===void 0)return;const s=a[n.type];if(s!==void 0){n.target=this;const c=s.slice(0);for(let f=0,h=c.length;f<h;f++)c[f].call(this,n);n.target=null}}}const In=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],fh=Math.PI/180,Rp=180/Math.PI;function gl(){const o=Math.random()*4294967295|0,n=Math.random()*4294967295|0,a=Math.random()*4294967295|0,s=Math.random()*4294967295|0;return(In[o&255]+In[o>>8&255]+In[o>>16&255]+In[o>>24&255]+"-"+In[n&255]+In[n>>8&255]+"-"+In[n>>16&15|64]+In[n>>24&255]+"-"+In[a&63|128]+In[a>>8&255]+"-"+In[a>>16&255]+In[a>>24&255]+In[s&255]+In[s>>8&255]+In[s>>16&255]+In[s>>24&255]).toLowerCase()}function Dt(o,n,a){return Math.max(n,Math.min(a,o))}function Kb(o,n){return(o%n+n)%n}function dh(o,n,a){return(1-a)*o+a*n}function nl(o,n){switch(n.constructor){case Float32Array:return o;case Uint32Array:return o/4294967295;case Uint16Array:return o/65535;case Uint8Array:return o/255;case Int32Array:return Math.max(o/2147483647,-1);case Int16Array:return Math.max(o/32767,-1);case Int8Array:return Math.max(o/127,-1);default:throw new Error("Invalid component type.")}}function Zn(o,n){switch(n.constructor){case Float32Array:return o;case Uint32Array:return Math.round(o*4294967295);case Uint16Array:return Math.round(o*65535);case Uint8Array:return Math.round(o*255);case Int32Array:return Math.round(o*2147483647);case Int16Array:return Math.round(o*32767);case Int8Array:return Math.round(o*127);default:throw new Error("Invalid component type.")}}class kt{constructor(n=0,a=0){kt.prototype.isVector2=!0,this.x=n,this.y=a}get width(){return this.x}set width(n){this.x=n}get height(){return this.y}set height(n){this.y=n}set(n,a){return this.x=n,this.y=a,this}setScalar(n){return this.x=n,this.y=n,this}setX(n){return this.x=n,this}setY(n){return this.y=n,this}setComponent(n,a){switch(n){case 0:this.x=a;break;case 1:this.y=a;break;default:throw new Error("index is out of range: "+n)}return this}getComponent(n){switch(n){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+n)}}clone(){return new this.constructor(this.x,this.y)}copy(n){return this.x=n.x,this.y=n.y,this}add(n){return this.x+=n.x,this.y+=n.y,this}addScalar(n){return this.x+=n,this.y+=n,this}addVectors(n,a){return this.x=n.x+a.x,this.y=n.y+a.y,this}addScaledVector(n,a){return this.x+=n.x*a,this.y+=n.y*a,this}sub(n){return this.x-=n.x,this.y-=n.y,this}subScalar(n){return this.x-=n,this.y-=n,this}subVectors(n,a){return this.x=n.x-a.x,this.y=n.y-a.y,this}multiply(n){return this.x*=n.x,this.y*=n.y,this}multiplyScalar(n){return this.x*=n,this.y*=n,this}divide(n){return this.x/=n.x,this.y/=n.y,this}divideScalar(n){return this.multiplyScalar(1/n)}applyMatrix3(n){const a=this.x,s=this.y,c=n.elements;return this.x=c[0]*a+c[3]*s+c[6],this.y=c[1]*a+c[4]*s+c[7],this}min(n){return this.x=Math.min(this.x,n.x),this.y=Math.min(this.y,n.y),this}max(n){return this.x=Math.max(this.x,n.x),this.y=Math.max(this.y,n.y),this}clamp(n,a){return this.x=Dt(this.x,n.x,a.x),this.y=Dt(this.y,n.y,a.y),this}clampScalar(n,a){return this.x=Dt(this.x,n,a),this.y=Dt(this.y,n,a),this}clampLength(n,a){const s=this.length();return this.divideScalar(s||1).multiplyScalar(Dt(s,n,a))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(n){return this.x*n.x+this.y*n.y}cross(n){return this.x*n.y-this.y*n.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(n){const a=Math.sqrt(this.lengthSq()*n.lengthSq());if(a===0)return Math.PI/2;const s=this.dot(n)/a;return Math.acos(Dt(s,-1,1))}distanceTo(n){return Math.sqrt(this.distanceToSquared(n))}distanceToSquared(n){const a=this.x-n.x,s=this.y-n.y;return a*a+s*s}manhattanDistanceTo(n){return Math.abs(this.x-n.x)+Math.abs(this.y-n.y)}setLength(n){return this.normalize().multiplyScalar(n)}lerp(n,a){return this.x+=(n.x-this.x)*a,this.y+=(n.y-this.y)*a,this}lerpVectors(n,a,s){return this.x=n.x+(a.x-n.x)*s,this.y=n.y+(a.y-n.y)*s,this}equals(n){return n.x===this.x&&n.y===this.y}fromArray(n,a=0){return this.x=n[a],this.y=n[a+1],this}toArray(n=[],a=0){return n[a]=this.x,n[a+1]=this.y,n}fromBufferAttribute(n,a){return this.x=n.getX(a),this.y=n.getY(a),this}rotateAround(n,a){const s=Math.cos(a),c=Math.sin(a),f=this.x-n.x,h=this.y-n.y;return this.x=f*s-h*c+n.x,this.y=f*c+h*s+n.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class mt{constructor(n,a,s,c,f,h,d,p,v){mt.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],n!==void 0&&this.set(n,a,s,c,f,h,d,p,v)}set(n,a,s,c,f,h,d,p,v){const S=this.elements;return S[0]=n,S[1]=c,S[2]=d,S[3]=a,S[4]=f,S[5]=p,S[6]=s,S[7]=h,S[8]=v,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(n){const a=this.elements,s=n.elements;return a[0]=s[0],a[1]=s[1],a[2]=s[2],a[3]=s[3],a[4]=s[4],a[5]=s[5],a[6]=s[6],a[7]=s[7],a[8]=s[8],this}extractBasis(n,a,s){return n.setFromMatrix3Column(this,0),a.setFromMatrix3Column(this,1),s.setFromMatrix3Column(this,2),this}setFromMatrix4(n){const a=n.elements;return this.set(a[0],a[4],a[8],a[1],a[5],a[9],a[2],a[6],a[10]),this}multiply(n){return this.multiplyMatrices(this,n)}premultiply(n){return this.multiplyMatrices(n,this)}multiplyMatrices(n,a){const s=n.elements,c=a.elements,f=this.elements,h=s[0],d=s[3],p=s[6],v=s[1],S=s[4],m=s[7],M=s[2],b=s[5],T=s[8],w=c[0],x=c[3],y=c[6],C=c[1],O=c[4],N=c[7],j=c[2],H=c[5],B=c[8];return f[0]=h*w+d*C+p*j,f[3]=h*x+d*O+p*H,f[6]=h*y+d*N+p*B,f[1]=v*w+S*C+m*j,f[4]=v*x+S*O+m*H,f[7]=v*y+S*N+m*B,f[2]=M*w+b*C+T*j,f[5]=M*x+b*O+T*H,f[8]=M*y+b*N+T*B,this}multiplyScalar(n){const a=this.elements;return a[0]*=n,a[3]*=n,a[6]*=n,a[1]*=n,a[4]*=n,a[7]*=n,a[2]*=n,a[5]*=n,a[8]*=n,this}determinant(){const n=this.elements,a=n[0],s=n[1],c=n[2],f=n[3],h=n[4],d=n[5],p=n[6],v=n[7],S=n[8];return a*h*S-a*d*v-s*f*S+s*d*p+c*f*v-c*h*p}invert(){const n=this.elements,a=n[0],s=n[1],c=n[2],f=n[3],h=n[4],d=n[5],p=n[6],v=n[7],S=n[8],m=S*h-d*v,M=d*p-S*f,b=v*f-h*p,T=a*m+s*M+c*b;if(T===0)return this.set(0,0,0,0,0,0,0,0,0);const w=1/T;return n[0]=m*w,n[1]=(c*v-S*s)*w,n[2]=(d*s-c*h)*w,n[3]=M*w,n[4]=(S*a-c*p)*w,n[5]=(c*f-d*a)*w,n[6]=b*w,n[7]=(s*p-v*a)*w,n[8]=(h*a-s*f)*w,this}transpose(){let n;const a=this.elements;return n=a[1],a[1]=a[3],a[3]=n,n=a[2],a[2]=a[6],a[6]=n,n=a[5],a[5]=a[7],a[7]=n,this}getNormalMatrix(n){return this.setFromMatrix4(n).invert().transpose()}transposeIntoArray(n){const a=this.elements;return n[0]=a[0],n[1]=a[3],n[2]=a[6],n[3]=a[1],n[4]=a[4],n[5]=a[7],n[6]=a[2],n[7]=a[5],n[8]=a[8],this}setUvTransform(n,a,s,c,f,h,d){const p=Math.cos(f),v=Math.sin(f);return this.set(s*p,s*v,-s*(p*h+v*d)+h+n,-c*v,c*p,-c*(-v*h+p*d)+d+a,0,0,1),this}scale(n,a){return this.premultiply(hh.makeScale(n,a)),this}rotate(n){return this.premultiply(hh.makeRotation(-n)),this}translate(n,a){return this.premultiply(hh.makeTranslation(n,a)),this}makeTranslation(n,a){return n.isVector2?this.set(1,0,n.x,0,1,n.y,0,0,1):this.set(1,0,n,0,1,a,0,0,1),this}makeRotation(n){const a=Math.cos(n),s=Math.sin(n);return this.set(a,-s,0,s,a,0,0,0,1),this}makeScale(n,a){return this.set(n,0,0,0,a,0,0,0,1),this}equals(n){const a=this.elements,s=n.elements;for(let c=0;c<9;c++)if(a[c]!==s[c])return!1;return!0}fromArray(n,a=0){for(let s=0;s<9;s++)this.elements[s]=n[s+a];return this}toArray(n=[],a=0){const s=this.elements;return n[a]=s[0],n[a+1]=s[1],n[a+2]=s[2],n[a+3]=s[3],n[a+4]=s[4],n[a+5]=s[5],n[a+6]=s[6],n[a+7]=s[7],n[a+8]=s[8],n}clone(){return new this.constructor().fromArray(this.elements)}}const hh=new mt;function Fx(o){for(let n=o.length-1;n>=0;--n)if(o[n]>=65535)return!0;return!1}function Au(o){return document.createElementNS("http://www.w3.org/1999/xhtml",o)}function Qb(){const o=Au("canvas");return o.style.display="block",o}const m_={};function Su(o){o in m_||(m_[o]=!0,console.warn(o))}function Jb(o,n,a){return new Promise(function(s,c){function f(){switch(o.clientWaitSync(n,o.SYNC_FLUSH_COMMANDS_BIT,0)){case o.WAIT_FAILED:c();break;case o.TIMEOUT_EXPIRED:setTimeout(f,a);break;default:s()}}setTimeout(f,a)})}function $b(o){const n=o.elements;n[2]=.5*n[2]+.5*n[3],n[6]=.5*n[6]+.5*n[7],n[10]=.5*n[10]+.5*n[11],n[14]=.5*n[14]+.5*n[15]}function eE(o){const n=o.elements;n[11]===-1?(n[10]=-n[10]-1,n[14]=-n[14]):(n[10]=-n[10],n[14]=-n[14]+1)}const g_=new mt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),v_=new mt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function tE(){const o={enabled:!0,workingColorSpace:io,spaces:{},convert:function(c,f,h){return this.enabled===!1||f===h||!f||!h||(this.spaces[f].transfer===jt&&(c.r=Ta(c.r),c.g=Ta(c.g),c.b=Ta(c.b)),this.spaces[f].primaries!==this.spaces[h].primaries&&(c.applyMatrix3(this.spaces[f].toXYZ),c.applyMatrix3(this.spaces[h].fromXYZ)),this.spaces[h].transfer===jt&&(c.r=$s(c.r),c.g=$s(c.g),c.b=$s(c.b))),c},fromWorkingColorSpace:function(c,f){return this.convert(c,this.workingColorSpace,f)},toWorkingColorSpace:function(c,f){return this.convert(c,f,this.workingColorSpace)},getPrimaries:function(c){return this.spaces[c].primaries},getTransfer:function(c){return c===lr?Eu:this.spaces[c].transfer},getLuminanceCoefficients:function(c,f=this.workingColorSpace){return c.fromArray(this.spaces[f].luminanceCoefficients)},define:function(c){Object.assign(this.spaces,c)},_getMatrix:function(c,f,h){return c.copy(this.spaces[f].toXYZ).multiply(this.spaces[h].fromXYZ)},_getDrawingBufferColorSpace:function(c){return this.spaces[c].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(c=this.workingColorSpace){return this.spaces[c].workingColorSpaceConfig.unpackColorSpace}},n=[.64,.33,.3,.6,.15,.06],a=[.2126,.7152,.0722],s=[.3127,.329];return o.define({[io]:{primaries:n,whitePoint:s,transfer:Eu,toXYZ:g_,fromXYZ:v_,luminanceCoefficients:a,workingColorSpaceConfig:{unpackColorSpace:Si},outputColorSpaceConfig:{drawingBufferColorSpace:Si}},[Si]:{primaries:n,whitePoint:s,transfer:jt,toXYZ:g_,fromXYZ:v_,luminanceCoefficients:a,outputColorSpaceConfig:{drawingBufferColorSpace:Si}}}),o}const Ot=tE();function Ta(o){return o<.04045?o*.0773993808:Math.pow(o*.9478672986+.0521327014,2.4)}function $s(o){return o<.0031308?o*12.92:1.055*Math.pow(o,.41666)-.055}let Is;class nE{static getDataURL(n,a="image/png"){if(/^data:/i.test(n.src)||typeof HTMLCanvasElement>"u")return n.src;let s;if(n instanceof HTMLCanvasElement)s=n;else{Is===void 0&&(Is=Au("canvas")),Is.width=n.width,Is.height=n.height;const c=Is.getContext("2d");n instanceof ImageData?c.putImageData(n,0,0):c.drawImage(n,0,0,n.width,n.height),s=Is}return s.toDataURL(a)}static sRGBToLinear(n){if(typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap){const a=Au("canvas");a.width=n.width,a.height=n.height;const s=a.getContext("2d");s.drawImage(n,0,0,n.width,n.height);const c=s.getImageData(0,0,n.width,n.height),f=c.data;for(let h=0;h<f.length;h++)f[h]=Ta(f[h]/255)*255;return s.putImageData(c,0,0),a}else if(n.data){const a=n.data.slice(0);for(let s=0;s<a.length;s++)a instanceof Uint8Array||a instanceof Uint8ClampedArray?a[s]=Math.floor(Ta(a[s]/255)*255):a[s]=Ta(a[s]);return{data:a,width:n.width,height:n.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),n}}let iE=0;class Hp{constructor(n=null){this.isSource=!0,Object.defineProperty(this,"id",{value:iE++}),this.uuid=gl(),this.data=n,this.dataReady=!0,this.version=0}set needsUpdate(n){n===!0&&this.version++}toJSON(n){const a=n===void 0||typeof n=="string";if(!a&&n.images[this.uuid]!==void 0)return n.images[this.uuid];const s={uuid:this.uuid,url:""},c=this.data;if(c!==null){let f;if(Array.isArray(c)){f=[];for(let h=0,d=c.length;h<d;h++)c[h].isDataTexture?f.push(ph(c[h].image)):f.push(ph(c[h]))}else f=ph(c);s.url=f}return a||(n.images[this.uuid]=s),s}}function ph(o){return typeof HTMLImageElement<"u"&&o instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&o instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&o instanceof ImageBitmap?nE.getDataURL(o):o.data?{data:Array.from(o.data),width:o.width,height:o.height,type:o.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let aE=0;class Jn extends so{constructor(n=Jn.DEFAULT_IMAGE,a=Jn.DEFAULT_MAPPING,s=Wr,c=Wr,f=Ki,h=qr,d=Oi,p=Aa,v=Jn.DEFAULT_ANISOTROPY,S=lr){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:aE++}),this.uuid=gl(),this.name="",this.source=new Hp(n),this.mipmaps=[],this.mapping=a,this.channel=0,this.wrapS=s,this.wrapT=c,this.magFilter=f,this.minFilter=h,this.anisotropy=v,this.format=d,this.internalFormat=null,this.type=p,this.offset=new kt(0,0),this.repeat=new kt(1,1),this.center=new kt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new mt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=S,this.userData={},this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isTextureArray=!1,this.pmremVersion=0}get image(){return this.source.data}set image(n=null){this.source.data=n}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(n){return this.name=n.name,this.source=n.source,this.mipmaps=n.mipmaps.slice(0),this.mapping=n.mapping,this.channel=n.channel,this.wrapS=n.wrapS,this.wrapT=n.wrapT,this.magFilter=n.magFilter,this.minFilter=n.minFilter,this.anisotropy=n.anisotropy,this.format=n.format,this.internalFormat=n.internalFormat,this.type=n.type,this.offset.copy(n.offset),this.repeat.copy(n.repeat),this.center.copy(n.center),this.rotation=n.rotation,this.matrixAutoUpdate=n.matrixAutoUpdate,this.matrix.copy(n.matrix),this.generateMipmaps=n.generateMipmaps,this.premultiplyAlpha=n.premultiplyAlpha,this.flipY=n.flipY,this.unpackAlignment=n.unpackAlignment,this.colorSpace=n.colorSpace,this.renderTarget=n.renderTarget,this.isRenderTargetTexture=n.isRenderTargetTexture,this.isTextureArray=n.isTextureArray,this.userData=JSON.parse(JSON.stringify(n.userData)),this.needsUpdate=!0,this}toJSON(n){const a=n===void 0||typeof n=="string";if(!a&&n.textures[this.uuid]!==void 0)return n.textures[this.uuid];const s={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(n).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(s.userData=this.userData),a||(n.textures[this.uuid]=s),s}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(n){if(this.mapping!==wx)return n;if(n.applyMatrix3(this.matrix),n.x<0||n.x>1)switch(this.wrapS){case ep:n.x=n.x-Math.floor(n.x);break;case Wr:n.x=n.x<0?0:1;break;case tp:Math.abs(Math.floor(n.x)%2)===1?n.x=Math.ceil(n.x)-n.x:n.x=n.x-Math.floor(n.x);break}if(n.y<0||n.y>1)switch(this.wrapT){case ep:n.y=n.y-Math.floor(n.y);break;case Wr:n.y=n.y<0?0:1;break;case tp:Math.abs(Math.floor(n.y)%2)===1?n.y=Math.ceil(n.y)-n.y:n.y=n.y-Math.floor(n.y);break}return this.flipY&&(n.y=1-n.y),n}set needsUpdate(n){n===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(n){n===!0&&this.pmremVersion++}}Jn.DEFAULT_IMAGE=null;Jn.DEFAULT_MAPPING=wx;Jn.DEFAULT_ANISOTROPY=1;class on{constructor(n=0,a=0,s=0,c=1){on.prototype.isVector4=!0,this.x=n,this.y=a,this.z=s,this.w=c}get width(){return this.z}set width(n){this.z=n}get height(){return this.w}set height(n){this.w=n}set(n,a,s,c){return this.x=n,this.y=a,this.z=s,this.w=c,this}setScalar(n){return this.x=n,this.y=n,this.z=n,this.w=n,this}setX(n){return this.x=n,this}setY(n){return this.y=n,this}setZ(n){return this.z=n,this}setW(n){return this.w=n,this}setComponent(n,a){switch(n){case 0:this.x=a;break;case 1:this.y=a;break;case 2:this.z=a;break;case 3:this.w=a;break;default:throw new Error("index is out of range: "+n)}return this}getComponent(n){switch(n){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+n)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(n){return this.x=n.x,this.y=n.y,this.z=n.z,this.w=n.w!==void 0?n.w:1,this}add(n){return this.x+=n.x,this.y+=n.y,this.z+=n.z,this.w+=n.w,this}addScalar(n){return this.x+=n,this.y+=n,this.z+=n,this.w+=n,this}addVectors(n,a){return this.x=n.x+a.x,this.y=n.y+a.y,this.z=n.z+a.z,this.w=n.w+a.w,this}addScaledVector(n,a){return this.x+=n.x*a,this.y+=n.y*a,this.z+=n.z*a,this.w+=n.w*a,this}sub(n){return this.x-=n.x,this.y-=n.y,this.z-=n.z,this.w-=n.w,this}subScalar(n){return this.x-=n,this.y-=n,this.z-=n,this.w-=n,this}subVectors(n,a){return this.x=n.x-a.x,this.y=n.y-a.y,this.z=n.z-a.z,this.w=n.w-a.w,this}multiply(n){return this.x*=n.x,this.y*=n.y,this.z*=n.z,this.w*=n.w,this}multiplyScalar(n){return this.x*=n,this.y*=n,this.z*=n,this.w*=n,this}applyMatrix4(n){const a=this.x,s=this.y,c=this.z,f=this.w,h=n.elements;return this.x=h[0]*a+h[4]*s+h[8]*c+h[12]*f,this.y=h[1]*a+h[5]*s+h[9]*c+h[13]*f,this.z=h[2]*a+h[6]*s+h[10]*c+h[14]*f,this.w=h[3]*a+h[7]*s+h[11]*c+h[15]*f,this}divide(n){return this.x/=n.x,this.y/=n.y,this.z/=n.z,this.w/=n.w,this}divideScalar(n){return this.multiplyScalar(1/n)}setAxisAngleFromQuaternion(n){this.w=2*Math.acos(n.w);const a=Math.sqrt(1-n.w*n.w);return a<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=n.x/a,this.y=n.y/a,this.z=n.z/a),this}setAxisAngleFromRotationMatrix(n){let a,s,c,f;const p=n.elements,v=p[0],S=p[4],m=p[8],M=p[1],b=p[5],T=p[9],w=p[2],x=p[6],y=p[10];if(Math.abs(S-M)<.01&&Math.abs(m-w)<.01&&Math.abs(T-x)<.01){if(Math.abs(S+M)<.1&&Math.abs(m+w)<.1&&Math.abs(T+x)<.1&&Math.abs(v+b+y-3)<.1)return this.set(1,0,0,0),this;a=Math.PI;const O=(v+1)/2,N=(b+1)/2,j=(y+1)/2,H=(S+M)/4,B=(m+w)/4,X=(T+x)/4;return O>N&&O>j?O<.01?(s=0,c=.707106781,f=.707106781):(s=Math.sqrt(O),c=H/s,f=B/s):N>j?N<.01?(s=.707106781,c=0,f=.707106781):(c=Math.sqrt(N),s=H/c,f=X/c):j<.01?(s=.707106781,c=.707106781,f=0):(f=Math.sqrt(j),s=B/f,c=X/f),this.set(s,c,f,a),this}let C=Math.sqrt((x-T)*(x-T)+(m-w)*(m-w)+(M-S)*(M-S));return Math.abs(C)<.001&&(C=1),this.x=(x-T)/C,this.y=(m-w)/C,this.z=(M-S)/C,this.w=Math.acos((v+b+y-1)/2),this}setFromMatrixPosition(n){const a=n.elements;return this.x=a[12],this.y=a[13],this.z=a[14],this.w=a[15],this}min(n){return this.x=Math.min(this.x,n.x),this.y=Math.min(this.y,n.y),this.z=Math.min(this.z,n.z),this.w=Math.min(this.w,n.w),this}max(n){return this.x=Math.max(this.x,n.x),this.y=Math.max(this.y,n.y),this.z=Math.max(this.z,n.z),this.w=Math.max(this.w,n.w),this}clamp(n,a){return this.x=Dt(this.x,n.x,a.x),this.y=Dt(this.y,n.y,a.y),this.z=Dt(this.z,n.z,a.z),this.w=Dt(this.w,n.w,a.w),this}clampScalar(n,a){return this.x=Dt(this.x,n,a),this.y=Dt(this.y,n,a),this.z=Dt(this.z,n,a),this.w=Dt(this.w,n,a),this}clampLength(n,a){const s=this.length();return this.divideScalar(s||1).multiplyScalar(Dt(s,n,a))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(n){return this.x*n.x+this.y*n.y+this.z*n.z+this.w*n.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(n){return this.normalize().multiplyScalar(n)}lerp(n,a){return this.x+=(n.x-this.x)*a,this.y+=(n.y-this.y)*a,this.z+=(n.z-this.z)*a,this.w+=(n.w-this.w)*a,this}lerpVectors(n,a,s){return this.x=n.x+(a.x-n.x)*s,this.y=n.y+(a.y-n.y)*s,this.z=n.z+(a.z-n.z)*s,this.w=n.w+(a.w-n.w)*s,this}equals(n){return n.x===this.x&&n.y===this.y&&n.z===this.z&&n.w===this.w}fromArray(n,a=0){return this.x=n[a],this.y=n[a+1],this.z=n[a+2],this.w=n[a+3],this}toArray(n=[],a=0){return n[a]=this.x,n[a+1]=this.y,n[a+2]=this.z,n[a+3]=this.w,n}fromBufferAttribute(n,a){return this.x=n.getX(a),this.y=n.getY(a),this.z=n.getZ(a),this.w=n.getW(a),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class rE extends so{constructor(n=1,a=1,s={}){super(),this.isRenderTarget=!0,this.width=n,this.height=a,this.depth=s.depth?s.depth:1,this.scissor=new on(0,0,n,a),this.scissorTest=!1,this.viewport=new on(0,0,n,a);const c={width:n,height:a,depth:this.depth};s=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Ki,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,multiview:!1},s);const f=new Jn(c,s.mapping,s.wrapS,s.wrapT,s.magFilter,s.minFilter,s.format,s.type,s.anisotropy,s.colorSpace);f.flipY=!1,f.generateMipmaps=s.generateMipmaps,f.internalFormat=s.internalFormat,this.textures=[];const h=s.count;for(let d=0;d<h;d++)this.textures[d]=f.clone(),this.textures[d].isRenderTargetTexture=!0,this.textures[d].renderTarget=this;this.depthBuffer=s.depthBuffer,this.stencilBuffer=s.stencilBuffer,this.resolveDepthBuffer=s.resolveDepthBuffer,this.resolveStencilBuffer=s.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=s.depthTexture,this.samples=s.samples,this.multiview=s.multiview}get texture(){return this.textures[0]}set texture(n){this.textures[0]=n}set depthTexture(n){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),n!==null&&(n.renderTarget=this),this._depthTexture=n}get depthTexture(){return this._depthTexture}setSize(n,a,s=1){if(this.width!==n||this.height!==a||this.depth!==s){this.width=n,this.height=a,this.depth=s;for(let c=0,f=this.textures.length;c<f;c++)this.textures[c].image.width=n,this.textures[c].image.height=a,this.textures[c].image.depth=s;this.dispose()}this.viewport.set(0,0,n,a),this.scissor.set(0,0,n,a)}clone(){return new this.constructor().copy(this)}copy(n){this.width=n.width,this.height=n.height,this.depth=n.depth,this.scissor.copy(n.scissor),this.scissorTest=n.scissorTest,this.viewport.copy(n.viewport),this.textures.length=0;for(let a=0,s=n.textures.length;a<s;a++){this.textures[a]=n.textures[a].clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;const c=Object.assign({},n.textures[a].image);this.textures[a].source=new Hp(c)}return this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,n.depthTexture!==null&&(this.depthTexture=n.depthTexture.clone()),this.samples=n.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Zr extends rE{constructor(n=1,a=1,s={}){super(n,a,s),this.isWebGLRenderTarget=!0}}class Hx extends Jn{constructor(n=null,a=1,s=1,c=1){super(null),this.isDataArrayTexture=!0,this.image={data:n,width:a,height:s,depth:c},this.magFilter=zi,this.minFilter=zi,this.wrapR=Wr,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(n){this.layerUpdates.add(n)}clearLayerUpdates(){this.layerUpdates.clear()}}class sE extends Jn{constructor(n=null,a=1,s=1,c=1){super(null),this.isData3DTexture=!0,this.image={data:n,width:a,height:s,depth:c},this.magFilter=zi,this.minFilter=zi,this.wrapR=Wr,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class vl{constructor(n=0,a=0,s=0,c=1){this.isQuaternion=!0,this._x=n,this._y=a,this._z=s,this._w=c}static slerpFlat(n,a,s,c,f,h,d){let p=s[c+0],v=s[c+1],S=s[c+2],m=s[c+3];const M=f[h+0],b=f[h+1],T=f[h+2],w=f[h+3];if(d===0){n[a+0]=p,n[a+1]=v,n[a+2]=S,n[a+3]=m;return}if(d===1){n[a+0]=M,n[a+1]=b,n[a+2]=T,n[a+3]=w;return}if(m!==w||p!==M||v!==b||S!==T){let x=1-d;const y=p*M+v*b+S*T+m*w,C=y>=0?1:-1,O=1-y*y;if(O>Number.EPSILON){const j=Math.sqrt(O),H=Math.atan2(j,y*C);x=Math.sin(x*H)/j,d=Math.sin(d*H)/j}const N=d*C;if(p=p*x+M*N,v=v*x+b*N,S=S*x+T*N,m=m*x+w*N,x===1-d){const j=1/Math.sqrt(p*p+v*v+S*S+m*m);p*=j,v*=j,S*=j,m*=j}}n[a]=p,n[a+1]=v,n[a+2]=S,n[a+3]=m}static multiplyQuaternionsFlat(n,a,s,c,f,h){const d=s[c],p=s[c+1],v=s[c+2],S=s[c+3],m=f[h],M=f[h+1],b=f[h+2],T=f[h+3];return n[a]=d*T+S*m+p*b-v*M,n[a+1]=p*T+S*M+v*m-d*b,n[a+2]=v*T+S*b+d*M-p*m,n[a+3]=S*T-d*m-p*M-v*b,n}get x(){return this._x}set x(n){this._x=n,this._onChangeCallback()}get y(){return this._y}set y(n){this._y=n,this._onChangeCallback()}get z(){return this._z}set z(n){this._z=n,this._onChangeCallback()}get w(){return this._w}set w(n){this._w=n,this._onChangeCallback()}set(n,a,s,c){return this._x=n,this._y=a,this._z=s,this._w=c,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(n){return this._x=n.x,this._y=n.y,this._z=n.z,this._w=n.w,this._onChangeCallback(),this}setFromEuler(n,a=!0){const s=n._x,c=n._y,f=n._z,h=n._order,d=Math.cos,p=Math.sin,v=d(s/2),S=d(c/2),m=d(f/2),M=p(s/2),b=p(c/2),T=p(f/2);switch(h){case"XYZ":this._x=M*S*m+v*b*T,this._y=v*b*m-M*S*T,this._z=v*S*T+M*b*m,this._w=v*S*m-M*b*T;break;case"YXZ":this._x=M*S*m+v*b*T,this._y=v*b*m-M*S*T,this._z=v*S*T-M*b*m,this._w=v*S*m+M*b*T;break;case"ZXY":this._x=M*S*m-v*b*T,this._y=v*b*m+M*S*T,this._z=v*S*T+M*b*m,this._w=v*S*m-M*b*T;break;case"ZYX":this._x=M*S*m-v*b*T,this._y=v*b*m+M*S*T,this._z=v*S*T-M*b*m,this._w=v*S*m+M*b*T;break;case"YZX":this._x=M*S*m+v*b*T,this._y=v*b*m+M*S*T,this._z=v*S*T-M*b*m,this._w=v*S*m-M*b*T;break;case"XZY":this._x=M*S*m-v*b*T,this._y=v*b*m-M*S*T,this._z=v*S*T+M*b*m,this._w=v*S*m+M*b*T;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+h)}return a===!0&&this._onChangeCallback(),this}setFromAxisAngle(n,a){const s=a/2,c=Math.sin(s);return this._x=n.x*c,this._y=n.y*c,this._z=n.z*c,this._w=Math.cos(s),this._onChangeCallback(),this}setFromRotationMatrix(n){const a=n.elements,s=a[0],c=a[4],f=a[8],h=a[1],d=a[5],p=a[9],v=a[2],S=a[6],m=a[10],M=s+d+m;if(M>0){const b=.5/Math.sqrt(M+1);this._w=.25/b,this._x=(S-p)*b,this._y=(f-v)*b,this._z=(h-c)*b}else if(s>d&&s>m){const b=2*Math.sqrt(1+s-d-m);this._w=(S-p)/b,this._x=.25*b,this._y=(c+h)/b,this._z=(f+v)/b}else if(d>m){const b=2*Math.sqrt(1+d-s-m);this._w=(f-v)/b,this._x=(c+h)/b,this._y=.25*b,this._z=(p+S)/b}else{const b=2*Math.sqrt(1+m-s-d);this._w=(h-c)/b,this._x=(f+v)/b,this._y=(p+S)/b,this._z=.25*b}return this._onChangeCallback(),this}setFromUnitVectors(n,a){let s=n.dot(a)+1;return s<Number.EPSILON?(s=0,Math.abs(n.x)>Math.abs(n.z)?(this._x=-n.y,this._y=n.x,this._z=0,this._w=s):(this._x=0,this._y=-n.z,this._z=n.y,this._w=s)):(this._x=n.y*a.z-n.z*a.y,this._y=n.z*a.x-n.x*a.z,this._z=n.x*a.y-n.y*a.x,this._w=s),this.normalize()}angleTo(n){return 2*Math.acos(Math.abs(Dt(this.dot(n),-1,1)))}rotateTowards(n,a){const s=this.angleTo(n);if(s===0)return this;const c=Math.min(1,a/s);return this.slerp(n,c),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(n){return this._x*n._x+this._y*n._y+this._z*n._z+this._w*n._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let n=this.length();return n===0?(this._x=0,this._y=0,this._z=0,this._w=1):(n=1/n,this._x=this._x*n,this._y=this._y*n,this._z=this._z*n,this._w=this._w*n),this._onChangeCallback(),this}multiply(n){return this.multiplyQuaternions(this,n)}premultiply(n){return this.multiplyQuaternions(n,this)}multiplyQuaternions(n,a){const s=n._x,c=n._y,f=n._z,h=n._w,d=a._x,p=a._y,v=a._z,S=a._w;return this._x=s*S+h*d+c*v-f*p,this._y=c*S+h*p+f*d-s*v,this._z=f*S+h*v+s*p-c*d,this._w=h*S-s*d-c*p-f*v,this._onChangeCallback(),this}slerp(n,a){if(a===0)return this;if(a===1)return this.copy(n);const s=this._x,c=this._y,f=this._z,h=this._w;let d=h*n._w+s*n._x+c*n._y+f*n._z;if(d<0?(this._w=-n._w,this._x=-n._x,this._y=-n._y,this._z=-n._z,d=-d):this.copy(n),d>=1)return this._w=h,this._x=s,this._y=c,this._z=f,this;const p=1-d*d;if(p<=Number.EPSILON){const b=1-a;return this._w=b*h+a*this._w,this._x=b*s+a*this._x,this._y=b*c+a*this._y,this._z=b*f+a*this._z,this.normalize(),this}const v=Math.sqrt(p),S=Math.atan2(v,d),m=Math.sin((1-a)*S)/v,M=Math.sin(a*S)/v;return this._w=h*m+this._w*M,this._x=s*m+this._x*M,this._y=c*m+this._y*M,this._z=f*m+this._z*M,this._onChangeCallback(),this}slerpQuaternions(n,a,s){return this.copy(n).slerp(a,s)}random(){const n=2*Math.PI*Math.random(),a=2*Math.PI*Math.random(),s=Math.random(),c=Math.sqrt(1-s),f=Math.sqrt(s);return this.set(c*Math.sin(n),c*Math.cos(n),f*Math.sin(a),f*Math.cos(a))}equals(n){return n._x===this._x&&n._y===this._y&&n._z===this._z&&n._w===this._w}fromArray(n,a=0){return this._x=n[a],this._y=n[a+1],this._z=n[a+2],this._w=n[a+3],this._onChangeCallback(),this}toArray(n=[],a=0){return n[a]=this._x,n[a+1]=this._y,n[a+2]=this._z,n[a+3]=this._w,n}fromBufferAttribute(n,a){return this._x=n.getX(a),this._y=n.getY(a),this._z=n.getZ(a),this._w=n.getW(a),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(n){return this._onChangeCallback=n,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class ce{constructor(n=0,a=0,s=0){ce.prototype.isVector3=!0,this.x=n,this.y=a,this.z=s}set(n,a,s){return s===void 0&&(s=this.z),this.x=n,this.y=a,this.z=s,this}setScalar(n){return this.x=n,this.y=n,this.z=n,this}setX(n){return this.x=n,this}setY(n){return this.y=n,this}setZ(n){return this.z=n,this}setComponent(n,a){switch(n){case 0:this.x=a;break;case 1:this.y=a;break;case 2:this.z=a;break;default:throw new Error("index is out of range: "+n)}return this}getComponent(n){switch(n){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+n)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(n){return this.x=n.x,this.y=n.y,this.z=n.z,this}add(n){return this.x+=n.x,this.y+=n.y,this.z+=n.z,this}addScalar(n){return this.x+=n,this.y+=n,this.z+=n,this}addVectors(n,a){return this.x=n.x+a.x,this.y=n.y+a.y,this.z=n.z+a.z,this}addScaledVector(n,a){return this.x+=n.x*a,this.y+=n.y*a,this.z+=n.z*a,this}sub(n){return this.x-=n.x,this.y-=n.y,this.z-=n.z,this}subScalar(n){return this.x-=n,this.y-=n,this.z-=n,this}subVectors(n,a){return this.x=n.x-a.x,this.y=n.y-a.y,this.z=n.z-a.z,this}multiply(n){return this.x*=n.x,this.y*=n.y,this.z*=n.z,this}multiplyScalar(n){return this.x*=n,this.y*=n,this.z*=n,this}multiplyVectors(n,a){return this.x=n.x*a.x,this.y=n.y*a.y,this.z=n.z*a.z,this}applyEuler(n){return this.applyQuaternion(__.setFromEuler(n))}applyAxisAngle(n,a){return this.applyQuaternion(__.setFromAxisAngle(n,a))}applyMatrix3(n){const a=this.x,s=this.y,c=this.z,f=n.elements;return this.x=f[0]*a+f[3]*s+f[6]*c,this.y=f[1]*a+f[4]*s+f[7]*c,this.z=f[2]*a+f[5]*s+f[8]*c,this}applyNormalMatrix(n){return this.applyMatrix3(n).normalize()}applyMatrix4(n){const a=this.x,s=this.y,c=this.z,f=n.elements,h=1/(f[3]*a+f[7]*s+f[11]*c+f[15]);return this.x=(f[0]*a+f[4]*s+f[8]*c+f[12])*h,this.y=(f[1]*a+f[5]*s+f[9]*c+f[13])*h,this.z=(f[2]*a+f[6]*s+f[10]*c+f[14])*h,this}applyQuaternion(n){const a=this.x,s=this.y,c=this.z,f=n.x,h=n.y,d=n.z,p=n.w,v=2*(h*c-d*s),S=2*(d*a-f*c),m=2*(f*s-h*a);return this.x=a+p*v+h*m-d*S,this.y=s+p*S+d*v-f*m,this.z=c+p*m+f*S-h*v,this}project(n){return this.applyMatrix4(n.matrixWorldInverse).applyMatrix4(n.projectionMatrix)}unproject(n){return this.applyMatrix4(n.projectionMatrixInverse).applyMatrix4(n.matrixWorld)}transformDirection(n){const a=this.x,s=this.y,c=this.z,f=n.elements;return this.x=f[0]*a+f[4]*s+f[8]*c,this.y=f[1]*a+f[5]*s+f[9]*c,this.z=f[2]*a+f[6]*s+f[10]*c,this.normalize()}divide(n){return this.x/=n.x,this.y/=n.y,this.z/=n.z,this}divideScalar(n){return this.multiplyScalar(1/n)}min(n){return this.x=Math.min(this.x,n.x),this.y=Math.min(this.y,n.y),this.z=Math.min(this.z,n.z),this}max(n){return this.x=Math.max(this.x,n.x),this.y=Math.max(this.y,n.y),this.z=Math.max(this.z,n.z),this}clamp(n,a){return this.x=Dt(this.x,n.x,a.x),this.y=Dt(this.y,n.y,a.y),this.z=Dt(this.z,n.z,a.z),this}clampScalar(n,a){return this.x=Dt(this.x,n,a),this.y=Dt(this.y,n,a),this.z=Dt(this.z,n,a),this}clampLength(n,a){const s=this.length();return this.divideScalar(s||1).multiplyScalar(Dt(s,n,a))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(n){return this.x*n.x+this.y*n.y+this.z*n.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(n){return this.normalize().multiplyScalar(n)}lerp(n,a){return this.x+=(n.x-this.x)*a,this.y+=(n.y-this.y)*a,this.z+=(n.z-this.z)*a,this}lerpVectors(n,a,s){return this.x=n.x+(a.x-n.x)*s,this.y=n.y+(a.y-n.y)*s,this.z=n.z+(a.z-n.z)*s,this}cross(n){return this.crossVectors(this,n)}crossVectors(n,a){const s=n.x,c=n.y,f=n.z,h=a.x,d=a.y,p=a.z;return this.x=c*p-f*d,this.y=f*h-s*p,this.z=s*d-c*h,this}projectOnVector(n){const a=n.lengthSq();if(a===0)return this.set(0,0,0);const s=n.dot(this)/a;return this.copy(n).multiplyScalar(s)}projectOnPlane(n){return mh.copy(this).projectOnVector(n),this.sub(mh)}reflect(n){return this.sub(mh.copy(n).multiplyScalar(2*this.dot(n)))}angleTo(n){const a=Math.sqrt(this.lengthSq()*n.lengthSq());if(a===0)return Math.PI/2;const s=this.dot(n)/a;return Math.acos(Dt(s,-1,1))}distanceTo(n){return Math.sqrt(this.distanceToSquared(n))}distanceToSquared(n){const a=this.x-n.x,s=this.y-n.y,c=this.z-n.z;return a*a+s*s+c*c}manhattanDistanceTo(n){return Math.abs(this.x-n.x)+Math.abs(this.y-n.y)+Math.abs(this.z-n.z)}setFromSpherical(n){return this.setFromSphericalCoords(n.radius,n.phi,n.theta)}setFromSphericalCoords(n,a,s){const c=Math.sin(a)*n;return this.x=c*Math.sin(s),this.y=Math.cos(a)*n,this.z=c*Math.cos(s),this}setFromCylindrical(n){return this.setFromCylindricalCoords(n.radius,n.theta,n.y)}setFromCylindricalCoords(n,a,s){return this.x=n*Math.sin(a),this.y=s,this.z=n*Math.cos(a),this}setFromMatrixPosition(n){const a=n.elements;return this.x=a[12],this.y=a[13],this.z=a[14],this}setFromMatrixScale(n){const a=this.setFromMatrixColumn(n,0).length(),s=this.setFromMatrixColumn(n,1).length(),c=this.setFromMatrixColumn(n,2).length();return this.x=a,this.y=s,this.z=c,this}setFromMatrixColumn(n,a){return this.fromArray(n.elements,a*4)}setFromMatrix3Column(n,a){return this.fromArray(n.elements,a*3)}setFromEuler(n){return this.x=n._x,this.y=n._y,this.z=n._z,this}setFromColor(n){return this.x=n.r,this.y=n.g,this.z=n.b,this}equals(n){return n.x===this.x&&n.y===this.y&&n.z===this.z}fromArray(n,a=0){return this.x=n[a],this.y=n[a+1],this.z=n[a+2],this}toArray(n=[],a=0){return n[a]=this.x,n[a+1]=this.y,n[a+2]=this.z,n}fromBufferAttribute(n,a){return this.x=n.getX(a),this.y=n.getY(a),this.z=n.getZ(a),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const n=Math.random()*Math.PI*2,a=Math.random()*2-1,s=Math.sqrt(1-a*a);return this.x=s*Math.cos(n),this.y=a,this.z=s*Math.sin(n),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const mh=new ce,__=new vl;class _l{constructor(n=new ce(1/0,1/0,1/0),a=new ce(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=n,this.max=a}set(n,a){return this.min.copy(n),this.max.copy(a),this}setFromArray(n){this.makeEmpty();for(let a=0,s=n.length;a<s;a+=3)this.expandByPoint(Di.fromArray(n,a));return this}setFromBufferAttribute(n){this.makeEmpty();for(let a=0,s=n.count;a<s;a++)this.expandByPoint(Di.fromBufferAttribute(n,a));return this}setFromPoints(n){this.makeEmpty();for(let a=0,s=n.length;a<s;a++)this.expandByPoint(n[a]);return this}setFromCenterAndSize(n,a){const s=Di.copy(a).multiplyScalar(.5);return this.min.copy(n).sub(s),this.max.copy(n).add(s),this}setFromObject(n,a=!1){return this.makeEmpty(),this.expandByObject(n,a)}clone(){return new this.constructor().copy(this)}copy(n){return this.min.copy(n.min),this.max.copy(n.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(n){return this.isEmpty()?n.set(0,0,0):n.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(n){return this.isEmpty()?n.set(0,0,0):n.subVectors(this.max,this.min)}expandByPoint(n){return this.min.min(n),this.max.max(n),this}expandByVector(n){return this.min.sub(n),this.max.add(n),this}expandByScalar(n){return this.min.addScalar(-n),this.max.addScalar(n),this}expandByObject(n,a=!1){n.updateWorldMatrix(!1,!1);const s=n.geometry;if(s!==void 0){const f=s.getAttribute("position");if(a===!0&&f!==void 0&&n.isInstancedMesh!==!0)for(let h=0,d=f.count;h<d;h++)n.isMesh===!0?n.getVertexPosition(h,Di):Di.fromBufferAttribute(f,h),Di.applyMatrix4(n.matrixWorld),this.expandByPoint(Di);else n.boundingBox!==void 0?(n.boundingBox===null&&n.computeBoundingBox(),qc.copy(n.boundingBox)):(s.boundingBox===null&&s.computeBoundingBox(),qc.copy(s.boundingBox)),qc.applyMatrix4(n.matrixWorld),this.union(qc)}const c=n.children;for(let f=0,h=c.length;f<h;f++)this.expandByObject(c[f],a);return this}containsPoint(n){return n.x>=this.min.x&&n.x<=this.max.x&&n.y>=this.min.y&&n.y<=this.max.y&&n.z>=this.min.z&&n.z<=this.max.z}containsBox(n){return this.min.x<=n.min.x&&n.max.x<=this.max.x&&this.min.y<=n.min.y&&n.max.y<=this.max.y&&this.min.z<=n.min.z&&n.max.z<=this.max.z}getParameter(n,a){return a.set((n.x-this.min.x)/(this.max.x-this.min.x),(n.y-this.min.y)/(this.max.y-this.min.y),(n.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(n){return n.max.x>=this.min.x&&n.min.x<=this.max.x&&n.max.y>=this.min.y&&n.min.y<=this.max.y&&n.max.z>=this.min.z&&n.min.z<=this.max.z}intersectsSphere(n){return this.clampPoint(n.center,Di),Di.distanceToSquared(n.center)<=n.radius*n.radius}intersectsPlane(n){let a,s;return n.normal.x>0?(a=n.normal.x*this.min.x,s=n.normal.x*this.max.x):(a=n.normal.x*this.max.x,s=n.normal.x*this.min.x),n.normal.y>0?(a+=n.normal.y*this.min.y,s+=n.normal.y*this.max.y):(a+=n.normal.y*this.max.y,s+=n.normal.y*this.min.y),n.normal.z>0?(a+=n.normal.z*this.min.z,s+=n.normal.z*this.max.z):(a+=n.normal.z*this.max.z,s+=n.normal.z*this.min.z),a<=-n.constant&&s>=-n.constant}intersectsTriangle(n){if(this.isEmpty())return!1;this.getCenter(il),Yc.subVectors(this.max,il),Bs.subVectors(n.a,il),Fs.subVectors(n.b,il),Hs.subVectors(n.c,il),nr.subVectors(Fs,Bs),ir.subVectors(Hs,Fs),Pr.subVectors(Bs,Hs);let a=[0,-nr.z,nr.y,0,-ir.z,ir.y,0,-Pr.z,Pr.y,nr.z,0,-nr.x,ir.z,0,-ir.x,Pr.z,0,-Pr.x,-nr.y,nr.x,0,-ir.y,ir.x,0,-Pr.y,Pr.x,0];return!gh(a,Bs,Fs,Hs,Yc)||(a=[1,0,0,0,1,0,0,0,1],!gh(a,Bs,Fs,Hs,Yc))?!1:(Zc.crossVectors(nr,ir),a=[Zc.x,Zc.y,Zc.z],gh(a,Bs,Fs,Hs,Yc))}clampPoint(n,a){return a.copy(n).clamp(this.min,this.max)}distanceToPoint(n){return this.clampPoint(n,Di).distanceTo(n)}getBoundingSphere(n){return this.isEmpty()?n.makeEmpty():(this.getCenter(n.center),n.radius=this.getSize(Di).length()*.5),n}intersect(n){return this.min.max(n.min),this.max.min(n.max),this.isEmpty()&&this.makeEmpty(),this}union(n){return this.min.min(n.min),this.max.max(n.max),this}applyMatrix4(n){return this.isEmpty()?this:(va[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(n),va[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(n),va[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(n),va[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(n),va[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(n),va[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(n),va[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(n),va[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(n),this.setFromPoints(va),this)}translate(n){return this.min.add(n),this.max.add(n),this}equals(n){return n.min.equals(this.min)&&n.max.equals(this.max)}}const va=[new ce,new ce,new ce,new ce,new ce,new ce,new ce,new ce],Di=new ce,qc=new _l,Bs=new ce,Fs=new ce,Hs=new ce,nr=new ce,ir=new ce,Pr=new ce,il=new ce,Yc=new ce,Zc=new ce,Ir=new ce;function gh(o,n,a,s,c){for(let f=0,h=o.length-3;f<=h;f+=3){Ir.fromArray(o,f);const d=c.x*Math.abs(Ir.x)+c.y*Math.abs(Ir.y)+c.z*Math.abs(Ir.z),p=n.dot(Ir),v=a.dot(Ir),S=s.dot(Ir);if(Math.max(-Math.max(p,v,S),Math.min(p,v,S))>d)return!1}return!0}const oE=new _l,al=new ce,vh=new ce;class Ru{constructor(n=new ce,a=-1){this.isSphere=!0,this.center=n,this.radius=a}set(n,a){return this.center.copy(n),this.radius=a,this}setFromPoints(n,a){const s=this.center;a!==void 0?s.copy(a):oE.setFromPoints(n).getCenter(s);let c=0;for(let f=0,h=n.length;f<h;f++)c=Math.max(c,s.distanceToSquared(n[f]));return this.radius=Math.sqrt(c),this}copy(n){return this.center.copy(n.center),this.radius=n.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(n){return n.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(n){return n.distanceTo(this.center)-this.radius}intersectsSphere(n){const a=this.radius+n.radius;return n.center.distanceToSquared(this.center)<=a*a}intersectsBox(n){return n.intersectsSphere(this)}intersectsPlane(n){return Math.abs(n.distanceToPoint(this.center))<=this.radius}clampPoint(n,a){const s=this.center.distanceToSquared(n);return a.copy(n),s>this.radius*this.radius&&(a.sub(this.center).normalize(),a.multiplyScalar(this.radius).add(this.center)),a}getBoundingBox(n){return this.isEmpty()?(n.makeEmpty(),n):(n.set(this.center,this.center),n.expandByScalar(this.radius),n)}applyMatrix4(n){return this.center.applyMatrix4(n),this.radius=this.radius*n.getMaxScaleOnAxis(),this}translate(n){return this.center.add(n),this}expandByPoint(n){if(this.isEmpty())return this.center.copy(n),this.radius=0,this;al.subVectors(n,this.center);const a=al.lengthSq();if(a>this.radius*this.radius){const s=Math.sqrt(a),c=(s-this.radius)*.5;this.center.addScaledVector(al,c/s),this.radius+=c}return this}union(n){return n.isEmpty()?this:this.isEmpty()?(this.copy(n),this):(this.center.equals(n.center)===!0?this.radius=Math.max(this.radius,n.radius):(vh.subVectors(n.center,this.center).setLength(n.radius),this.expandByPoint(al.copy(n.center).add(vh)),this.expandByPoint(al.copy(n.center).sub(vh))),this)}equals(n){return n.center.equals(this.center)&&n.radius===this.radius}clone(){return new this.constructor().copy(this)}}const _a=new ce,_h=new ce,Kc=new ce,ar=new ce,xh=new ce,Qc=new ce,yh=new ce;class Gx{constructor(n=new ce,a=new ce(0,0,-1)){this.origin=n,this.direction=a}set(n,a){return this.origin.copy(n),this.direction.copy(a),this}copy(n){return this.origin.copy(n.origin),this.direction.copy(n.direction),this}at(n,a){return a.copy(this.origin).addScaledVector(this.direction,n)}lookAt(n){return this.direction.copy(n).sub(this.origin).normalize(),this}recast(n){return this.origin.copy(this.at(n,_a)),this}closestPointToPoint(n,a){a.subVectors(n,this.origin);const s=a.dot(this.direction);return s<0?a.copy(this.origin):a.copy(this.origin).addScaledVector(this.direction,s)}distanceToPoint(n){return Math.sqrt(this.distanceSqToPoint(n))}distanceSqToPoint(n){const a=_a.subVectors(n,this.origin).dot(this.direction);return a<0?this.origin.distanceToSquared(n):(_a.copy(this.origin).addScaledVector(this.direction,a),_a.distanceToSquared(n))}distanceSqToSegment(n,a,s,c){_h.copy(n).add(a).multiplyScalar(.5),Kc.copy(a).sub(n).normalize(),ar.copy(this.origin).sub(_h);const f=n.distanceTo(a)*.5,h=-this.direction.dot(Kc),d=ar.dot(this.direction),p=-ar.dot(Kc),v=ar.lengthSq(),S=Math.abs(1-h*h);let m,M,b,T;if(S>0)if(m=h*p-d,M=h*d-p,T=f*S,m>=0)if(M>=-T)if(M<=T){const w=1/S;m*=w,M*=w,b=m*(m+h*M+2*d)+M*(h*m+M+2*p)+v}else M=f,m=Math.max(0,-(h*M+d)),b=-m*m+M*(M+2*p)+v;else M=-f,m=Math.max(0,-(h*M+d)),b=-m*m+M*(M+2*p)+v;else M<=-T?(m=Math.max(0,-(-h*f+d)),M=m>0?-f:Math.min(Math.max(-f,-p),f),b=-m*m+M*(M+2*p)+v):M<=T?(m=0,M=Math.min(Math.max(-f,-p),f),b=M*(M+2*p)+v):(m=Math.max(0,-(h*f+d)),M=m>0?f:Math.min(Math.max(-f,-p),f),b=-m*m+M*(M+2*p)+v);else M=h>0?-f:f,m=Math.max(0,-(h*M+d)),b=-m*m+M*(M+2*p)+v;return s&&s.copy(this.origin).addScaledVector(this.direction,m),c&&c.copy(_h).addScaledVector(Kc,M),b}intersectSphere(n,a){_a.subVectors(n.center,this.origin);const s=_a.dot(this.direction),c=_a.dot(_a)-s*s,f=n.radius*n.radius;if(c>f)return null;const h=Math.sqrt(f-c),d=s-h,p=s+h;return p<0?null:d<0?this.at(p,a):this.at(d,a)}intersectsSphere(n){return this.distanceSqToPoint(n.center)<=n.radius*n.radius}distanceToPlane(n){const a=n.normal.dot(this.direction);if(a===0)return n.distanceToPoint(this.origin)===0?0:null;const s=-(this.origin.dot(n.normal)+n.constant)/a;return s>=0?s:null}intersectPlane(n,a){const s=this.distanceToPlane(n);return s===null?null:this.at(s,a)}intersectsPlane(n){const a=n.distanceToPoint(this.origin);return a===0||n.normal.dot(this.direction)*a<0}intersectBox(n,a){let s,c,f,h,d,p;const v=1/this.direction.x,S=1/this.direction.y,m=1/this.direction.z,M=this.origin;return v>=0?(s=(n.min.x-M.x)*v,c=(n.max.x-M.x)*v):(s=(n.max.x-M.x)*v,c=(n.min.x-M.x)*v),S>=0?(f=(n.min.y-M.y)*S,h=(n.max.y-M.y)*S):(f=(n.max.y-M.y)*S,h=(n.min.y-M.y)*S),s>h||f>c||((f>s||isNaN(s))&&(s=f),(h<c||isNaN(c))&&(c=h),m>=0?(d=(n.min.z-M.z)*m,p=(n.max.z-M.z)*m):(d=(n.max.z-M.z)*m,p=(n.min.z-M.z)*m),s>p||d>c)||((d>s||s!==s)&&(s=d),(p<c||c!==c)&&(c=p),c<0)?null:this.at(s>=0?s:c,a)}intersectsBox(n){return this.intersectBox(n,_a)!==null}intersectTriangle(n,a,s,c,f){xh.subVectors(a,n),Qc.subVectors(s,n),yh.crossVectors(xh,Qc);let h=this.direction.dot(yh),d;if(h>0){if(c)return null;d=1}else if(h<0)d=-1,h=-h;else return null;ar.subVectors(this.origin,n);const p=d*this.direction.dot(Qc.crossVectors(ar,Qc));if(p<0)return null;const v=d*this.direction.dot(xh.cross(ar));if(v<0||p+v>h)return null;const S=-d*ar.dot(yh);return S<0?null:this.at(S/h,f)}applyMatrix4(n){return this.origin.applyMatrix4(n),this.direction.transformDirection(n),this}equals(n){return n.origin.equals(this.origin)&&n.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class ln{constructor(n,a,s,c,f,h,d,p,v,S,m,M,b,T,w,x){ln.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],n!==void 0&&this.set(n,a,s,c,f,h,d,p,v,S,m,M,b,T,w,x)}set(n,a,s,c,f,h,d,p,v,S,m,M,b,T,w,x){const y=this.elements;return y[0]=n,y[4]=a,y[8]=s,y[12]=c,y[1]=f,y[5]=h,y[9]=d,y[13]=p,y[2]=v,y[6]=S,y[10]=m,y[14]=M,y[3]=b,y[7]=T,y[11]=w,y[15]=x,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new ln().fromArray(this.elements)}copy(n){const a=this.elements,s=n.elements;return a[0]=s[0],a[1]=s[1],a[2]=s[2],a[3]=s[3],a[4]=s[4],a[5]=s[5],a[6]=s[6],a[7]=s[7],a[8]=s[8],a[9]=s[9],a[10]=s[10],a[11]=s[11],a[12]=s[12],a[13]=s[13],a[14]=s[14],a[15]=s[15],this}copyPosition(n){const a=this.elements,s=n.elements;return a[12]=s[12],a[13]=s[13],a[14]=s[14],this}setFromMatrix3(n){const a=n.elements;return this.set(a[0],a[3],a[6],0,a[1],a[4],a[7],0,a[2],a[5],a[8],0,0,0,0,1),this}extractBasis(n,a,s){return n.setFromMatrixColumn(this,0),a.setFromMatrixColumn(this,1),s.setFromMatrixColumn(this,2),this}makeBasis(n,a,s){return this.set(n.x,a.x,s.x,0,n.y,a.y,s.y,0,n.z,a.z,s.z,0,0,0,0,1),this}extractRotation(n){const a=this.elements,s=n.elements,c=1/Gs.setFromMatrixColumn(n,0).length(),f=1/Gs.setFromMatrixColumn(n,1).length(),h=1/Gs.setFromMatrixColumn(n,2).length();return a[0]=s[0]*c,a[1]=s[1]*c,a[2]=s[2]*c,a[3]=0,a[4]=s[4]*f,a[5]=s[5]*f,a[6]=s[6]*f,a[7]=0,a[8]=s[8]*h,a[9]=s[9]*h,a[10]=s[10]*h,a[11]=0,a[12]=0,a[13]=0,a[14]=0,a[15]=1,this}makeRotationFromEuler(n){const a=this.elements,s=n.x,c=n.y,f=n.z,h=Math.cos(s),d=Math.sin(s),p=Math.cos(c),v=Math.sin(c),S=Math.cos(f),m=Math.sin(f);if(n.order==="XYZ"){const M=h*S,b=h*m,T=d*S,w=d*m;a[0]=p*S,a[4]=-p*m,a[8]=v,a[1]=b+T*v,a[5]=M-w*v,a[9]=-d*p,a[2]=w-M*v,a[6]=T+b*v,a[10]=h*p}else if(n.order==="YXZ"){const M=p*S,b=p*m,T=v*S,w=v*m;a[0]=M+w*d,a[4]=T*d-b,a[8]=h*v,a[1]=h*m,a[5]=h*S,a[9]=-d,a[2]=b*d-T,a[6]=w+M*d,a[10]=h*p}else if(n.order==="ZXY"){const M=p*S,b=p*m,T=v*S,w=v*m;a[0]=M-w*d,a[4]=-h*m,a[8]=T+b*d,a[1]=b+T*d,a[5]=h*S,a[9]=w-M*d,a[2]=-h*v,a[6]=d,a[10]=h*p}else if(n.order==="ZYX"){const M=h*S,b=h*m,T=d*S,w=d*m;a[0]=p*S,a[4]=T*v-b,a[8]=M*v+w,a[1]=p*m,a[5]=w*v+M,a[9]=b*v-T,a[2]=-v,a[6]=d*p,a[10]=h*p}else if(n.order==="YZX"){const M=h*p,b=h*v,T=d*p,w=d*v;a[0]=p*S,a[4]=w-M*m,a[8]=T*m+b,a[1]=m,a[5]=h*S,a[9]=-d*S,a[2]=-v*S,a[6]=b*m+T,a[10]=M-w*m}else if(n.order==="XZY"){const M=h*p,b=h*v,T=d*p,w=d*v;a[0]=p*S,a[4]=-m,a[8]=v*S,a[1]=M*m+w,a[5]=h*S,a[9]=b*m-T,a[2]=T*m-b,a[6]=d*S,a[10]=w*m+M}return a[3]=0,a[7]=0,a[11]=0,a[12]=0,a[13]=0,a[14]=0,a[15]=1,this}makeRotationFromQuaternion(n){return this.compose(lE,n,cE)}lookAt(n,a,s){const c=this.elements;return li.subVectors(n,a),li.lengthSq()===0&&(li.z=1),li.normalize(),rr.crossVectors(s,li),rr.lengthSq()===0&&(Math.abs(s.z)===1?li.x+=1e-4:li.z+=1e-4,li.normalize(),rr.crossVectors(s,li)),rr.normalize(),Jc.crossVectors(li,rr),c[0]=rr.x,c[4]=Jc.x,c[8]=li.x,c[1]=rr.y,c[5]=Jc.y,c[9]=li.y,c[2]=rr.z,c[6]=Jc.z,c[10]=li.z,this}multiply(n){return this.multiplyMatrices(this,n)}premultiply(n){return this.multiplyMatrices(n,this)}multiplyMatrices(n,a){const s=n.elements,c=a.elements,f=this.elements,h=s[0],d=s[4],p=s[8],v=s[12],S=s[1],m=s[5],M=s[9],b=s[13],T=s[2],w=s[6],x=s[10],y=s[14],C=s[3],O=s[7],N=s[11],j=s[15],H=c[0],B=c[4],X=c[8],z=c[12],U=c[1],V=c[5],fe=c[9],oe=c[13],ye=c[2],pe=c[6],W=c[10],re=c[14],Q=c[3],de=c[7],Se=c[11],Pe=c[15];return f[0]=h*H+d*U+p*ye+v*Q,f[4]=h*B+d*V+p*pe+v*de,f[8]=h*X+d*fe+p*W+v*Se,f[12]=h*z+d*oe+p*re+v*Pe,f[1]=S*H+m*U+M*ye+b*Q,f[5]=S*B+m*V+M*pe+b*de,f[9]=S*X+m*fe+M*W+b*Se,f[13]=S*z+m*oe+M*re+b*Pe,f[2]=T*H+w*U+x*ye+y*Q,f[6]=T*B+w*V+x*pe+y*de,f[10]=T*X+w*fe+x*W+y*Se,f[14]=T*z+w*oe+x*re+y*Pe,f[3]=C*H+O*U+N*ye+j*Q,f[7]=C*B+O*V+N*pe+j*de,f[11]=C*X+O*fe+N*W+j*Se,f[15]=C*z+O*oe+N*re+j*Pe,this}multiplyScalar(n){const a=this.elements;return a[0]*=n,a[4]*=n,a[8]*=n,a[12]*=n,a[1]*=n,a[5]*=n,a[9]*=n,a[13]*=n,a[2]*=n,a[6]*=n,a[10]*=n,a[14]*=n,a[3]*=n,a[7]*=n,a[11]*=n,a[15]*=n,this}determinant(){const n=this.elements,a=n[0],s=n[4],c=n[8],f=n[12],h=n[1],d=n[5],p=n[9],v=n[13],S=n[2],m=n[6],M=n[10],b=n[14],T=n[3],w=n[7],x=n[11],y=n[15];return T*(+f*p*m-c*v*m-f*d*M+s*v*M+c*d*b-s*p*b)+w*(+a*p*b-a*v*M+f*h*M-c*h*b+c*v*S-f*p*S)+x*(+a*v*m-a*d*b-f*h*m+s*h*b+f*d*S-s*v*S)+y*(-c*d*S-a*p*m+a*d*M+c*h*m-s*h*M+s*p*S)}transpose(){const n=this.elements;let a;return a=n[1],n[1]=n[4],n[4]=a,a=n[2],n[2]=n[8],n[8]=a,a=n[6],n[6]=n[9],n[9]=a,a=n[3],n[3]=n[12],n[12]=a,a=n[7],n[7]=n[13],n[13]=a,a=n[11],n[11]=n[14],n[14]=a,this}setPosition(n,a,s){const c=this.elements;return n.isVector3?(c[12]=n.x,c[13]=n.y,c[14]=n.z):(c[12]=n,c[13]=a,c[14]=s),this}invert(){const n=this.elements,a=n[0],s=n[1],c=n[2],f=n[3],h=n[4],d=n[5],p=n[6],v=n[7],S=n[8],m=n[9],M=n[10],b=n[11],T=n[12],w=n[13],x=n[14],y=n[15],C=m*x*v-w*M*v+w*p*b-d*x*b-m*p*y+d*M*y,O=T*M*v-S*x*v-T*p*b+h*x*b+S*p*y-h*M*y,N=S*w*v-T*m*v+T*d*b-h*w*b-S*d*y+h*m*y,j=T*m*p-S*w*p-T*d*M+h*w*M+S*d*x-h*m*x,H=a*C+s*O+c*N+f*j;if(H===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const B=1/H;return n[0]=C*B,n[1]=(w*M*f-m*x*f-w*c*b+s*x*b+m*c*y-s*M*y)*B,n[2]=(d*x*f-w*p*f+w*c*v-s*x*v-d*c*y+s*p*y)*B,n[3]=(m*p*f-d*M*f-m*c*v+s*M*v+d*c*b-s*p*b)*B,n[4]=O*B,n[5]=(S*x*f-T*M*f+T*c*b-a*x*b-S*c*y+a*M*y)*B,n[6]=(T*p*f-h*x*f-T*c*v+a*x*v+h*c*y-a*p*y)*B,n[7]=(h*M*f-S*p*f+S*c*v-a*M*v-h*c*b+a*p*b)*B,n[8]=N*B,n[9]=(T*m*f-S*w*f-T*s*b+a*w*b+S*s*y-a*m*y)*B,n[10]=(h*w*f-T*d*f+T*s*v-a*w*v-h*s*y+a*d*y)*B,n[11]=(S*d*f-h*m*f-S*s*v+a*m*v+h*s*b-a*d*b)*B,n[12]=j*B,n[13]=(S*w*c-T*m*c+T*s*M-a*w*M-S*s*x+a*m*x)*B,n[14]=(T*d*c-h*w*c-T*s*p+a*w*p+h*s*x-a*d*x)*B,n[15]=(h*m*c-S*d*c+S*s*p-a*m*p-h*s*M+a*d*M)*B,this}scale(n){const a=this.elements,s=n.x,c=n.y,f=n.z;return a[0]*=s,a[4]*=c,a[8]*=f,a[1]*=s,a[5]*=c,a[9]*=f,a[2]*=s,a[6]*=c,a[10]*=f,a[3]*=s,a[7]*=c,a[11]*=f,this}getMaxScaleOnAxis(){const n=this.elements,a=n[0]*n[0]+n[1]*n[1]+n[2]*n[2],s=n[4]*n[4]+n[5]*n[5]+n[6]*n[6],c=n[8]*n[8]+n[9]*n[9]+n[10]*n[10];return Math.sqrt(Math.max(a,s,c))}makeTranslation(n,a,s){return n.isVector3?this.set(1,0,0,n.x,0,1,0,n.y,0,0,1,n.z,0,0,0,1):this.set(1,0,0,n,0,1,0,a,0,0,1,s,0,0,0,1),this}makeRotationX(n){const a=Math.cos(n),s=Math.sin(n);return this.set(1,0,0,0,0,a,-s,0,0,s,a,0,0,0,0,1),this}makeRotationY(n){const a=Math.cos(n),s=Math.sin(n);return this.set(a,0,s,0,0,1,0,0,-s,0,a,0,0,0,0,1),this}makeRotationZ(n){const a=Math.cos(n),s=Math.sin(n);return this.set(a,-s,0,0,s,a,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(n,a){const s=Math.cos(a),c=Math.sin(a),f=1-s,h=n.x,d=n.y,p=n.z,v=f*h,S=f*d;return this.set(v*h+s,v*d-c*p,v*p+c*d,0,v*d+c*p,S*d+s,S*p-c*h,0,v*p-c*d,S*p+c*h,f*p*p+s,0,0,0,0,1),this}makeScale(n,a,s){return this.set(n,0,0,0,0,a,0,0,0,0,s,0,0,0,0,1),this}makeShear(n,a,s,c,f,h){return this.set(1,s,f,0,n,1,h,0,a,c,1,0,0,0,0,1),this}compose(n,a,s){const c=this.elements,f=a._x,h=a._y,d=a._z,p=a._w,v=f+f,S=h+h,m=d+d,M=f*v,b=f*S,T=f*m,w=h*S,x=h*m,y=d*m,C=p*v,O=p*S,N=p*m,j=s.x,H=s.y,B=s.z;return c[0]=(1-(w+y))*j,c[1]=(b+N)*j,c[2]=(T-O)*j,c[3]=0,c[4]=(b-N)*H,c[5]=(1-(M+y))*H,c[6]=(x+C)*H,c[7]=0,c[8]=(T+O)*B,c[9]=(x-C)*B,c[10]=(1-(M+w))*B,c[11]=0,c[12]=n.x,c[13]=n.y,c[14]=n.z,c[15]=1,this}decompose(n,a,s){const c=this.elements;let f=Gs.set(c[0],c[1],c[2]).length();const h=Gs.set(c[4],c[5],c[6]).length(),d=Gs.set(c[8],c[9],c[10]).length();this.determinant()<0&&(f=-f),n.x=c[12],n.y=c[13],n.z=c[14],Ui.copy(this);const v=1/f,S=1/h,m=1/d;return Ui.elements[0]*=v,Ui.elements[1]*=v,Ui.elements[2]*=v,Ui.elements[4]*=S,Ui.elements[5]*=S,Ui.elements[6]*=S,Ui.elements[8]*=m,Ui.elements[9]*=m,Ui.elements[10]*=m,a.setFromRotationMatrix(Ui),s.x=f,s.y=h,s.z=d,this}makePerspective(n,a,s,c,f,h,d=Ea){const p=this.elements,v=2*f/(a-n),S=2*f/(s-c),m=(a+n)/(a-n),M=(s+c)/(s-c);let b,T;if(d===Ea)b=-(h+f)/(h-f),T=-2*h*f/(h-f);else if(d===Tu)b=-h/(h-f),T=-h*f/(h-f);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+d);return p[0]=v,p[4]=0,p[8]=m,p[12]=0,p[1]=0,p[5]=S,p[9]=M,p[13]=0,p[2]=0,p[6]=0,p[10]=b,p[14]=T,p[3]=0,p[7]=0,p[11]=-1,p[15]=0,this}makeOrthographic(n,a,s,c,f,h,d=Ea){const p=this.elements,v=1/(a-n),S=1/(s-c),m=1/(h-f),M=(a+n)*v,b=(s+c)*S;let T,w;if(d===Ea)T=(h+f)*m,w=-2*m;else if(d===Tu)T=f*m,w=-1*m;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+d);return p[0]=2*v,p[4]=0,p[8]=0,p[12]=-M,p[1]=0,p[5]=2*S,p[9]=0,p[13]=-b,p[2]=0,p[6]=0,p[10]=w,p[14]=-T,p[3]=0,p[7]=0,p[11]=0,p[15]=1,this}equals(n){const a=this.elements,s=n.elements;for(let c=0;c<16;c++)if(a[c]!==s[c])return!1;return!0}fromArray(n,a=0){for(let s=0;s<16;s++)this.elements[s]=n[s+a];return this}toArray(n=[],a=0){const s=this.elements;return n[a]=s[0],n[a+1]=s[1],n[a+2]=s[2],n[a+3]=s[3],n[a+4]=s[4],n[a+5]=s[5],n[a+6]=s[6],n[a+7]=s[7],n[a+8]=s[8],n[a+9]=s[9],n[a+10]=s[10],n[a+11]=s[11],n[a+12]=s[12],n[a+13]=s[13],n[a+14]=s[14],n[a+15]=s[15],n}}const Gs=new ce,Ui=new ln,lE=new ce(0,0,0),cE=new ce(1,1,1),rr=new ce,Jc=new ce,li=new ce,x_=new ln,y_=new vl;class Ca{constructor(n=0,a=0,s=0,c=Ca.DEFAULT_ORDER){this.isEuler=!0,this._x=n,this._y=a,this._z=s,this._order=c}get x(){return this._x}set x(n){this._x=n,this._onChangeCallback()}get y(){return this._y}set y(n){this._y=n,this._onChangeCallback()}get z(){return this._z}set z(n){this._z=n,this._onChangeCallback()}get order(){return this._order}set order(n){this._order=n,this._onChangeCallback()}set(n,a,s,c=this._order){return this._x=n,this._y=a,this._z=s,this._order=c,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(n){return this._x=n._x,this._y=n._y,this._z=n._z,this._order=n._order,this._onChangeCallback(),this}setFromRotationMatrix(n,a=this._order,s=!0){const c=n.elements,f=c[0],h=c[4],d=c[8],p=c[1],v=c[5],S=c[9],m=c[2],M=c[6],b=c[10];switch(a){case"XYZ":this._y=Math.asin(Dt(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(-S,b),this._z=Math.atan2(-h,f)):(this._x=Math.atan2(M,v),this._z=0);break;case"YXZ":this._x=Math.asin(-Dt(S,-1,1)),Math.abs(S)<.9999999?(this._y=Math.atan2(d,b),this._z=Math.atan2(p,v)):(this._y=Math.atan2(-m,f),this._z=0);break;case"ZXY":this._x=Math.asin(Dt(M,-1,1)),Math.abs(M)<.9999999?(this._y=Math.atan2(-m,b),this._z=Math.atan2(-h,v)):(this._y=0,this._z=Math.atan2(p,f));break;case"ZYX":this._y=Math.asin(-Dt(m,-1,1)),Math.abs(m)<.9999999?(this._x=Math.atan2(M,b),this._z=Math.atan2(p,f)):(this._x=0,this._z=Math.atan2(-h,v));break;case"YZX":this._z=Math.asin(Dt(p,-1,1)),Math.abs(p)<.9999999?(this._x=Math.atan2(-S,v),this._y=Math.atan2(-m,f)):(this._x=0,this._y=Math.atan2(d,b));break;case"XZY":this._z=Math.asin(-Dt(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(M,v),this._y=Math.atan2(d,f)):(this._x=Math.atan2(-S,b),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+a)}return this._order=a,s===!0&&this._onChangeCallback(),this}setFromQuaternion(n,a,s){return x_.makeRotationFromQuaternion(n),this.setFromRotationMatrix(x_,a,s)}setFromVector3(n,a=this._order){return this.set(n.x,n.y,n.z,a)}reorder(n){return y_.setFromEuler(this),this.setFromQuaternion(y_,n)}equals(n){return n._x===this._x&&n._y===this._y&&n._z===this._z&&n._order===this._order}fromArray(n){return this._x=n[0],this._y=n[1],this._z=n[2],n[3]!==void 0&&(this._order=n[3]),this._onChangeCallback(),this}toArray(n=[],a=0){return n[a]=this._x,n[a+1]=this._y,n[a+2]=this._z,n[a+3]=this._order,n}_onChange(n){return this._onChangeCallback=n,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}Ca.DEFAULT_ORDER="XYZ";class Vx{constructor(){this.mask=1}set(n){this.mask=(1<<n|0)>>>0}enable(n){this.mask|=1<<n|0}enableAll(){this.mask=-1}toggle(n){this.mask^=1<<n|0}disable(n){this.mask&=~(1<<n|0)}disableAll(){this.mask=0}test(n){return(this.mask&n.mask)!==0}isEnabled(n){return(this.mask&(1<<n|0))!==0}}let uE=0;const S_=new ce,Vs=new vl,xa=new ln,$c=new ce,rl=new ce,fE=new ce,dE=new vl,M_=new ce(1,0,0),b_=new ce(0,1,0),E_=new ce(0,0,1),T_={type:"added"},hE={type:"removed"},js={type:"childadded",child:null},Sh={type:"childremoved",child:null};class $n extends so{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:uE++}),this.uuid=gl(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=$n.DEFAULT_UP.clone();const n=new ce,a=new Ca,s=new vl,c=new ce(1,1,1);function f(){s.setFromEuler(a,!1)}function h(){a.setFromQuaternion(s,void 0,!1)}a._onChange(f),s._onChange(h),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:n},rotation:{configurable:!0,enumerable:!0,value:a},quaternion:{configurable:!0,enumerable:!0,value:s},scale:{configurable:!0,enumerable:!0,value:c},modelViewMatrix:{value:new ln},normalMatrix:{value:new mt}}),this.matrix=new ln,this.matrixWorld=new ln,this.matrixAutoUpdate=$n.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=$n.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Vx,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(n){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(n),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(n){return this.quaternion.premultiply(n),this}setRotationFromAxisAngle(n,a){this.quaternion.setFromAxisAngle(n,a)}setRotationFromEuler(n){this.quaternion.setFromEuler(n,!0)}setRotationFromMatrix(n){this.quaternion.setFromRotationMatrix(n)}setRotationFromQuaternion(n){this.quaternion.copy(n)}rotateOnAxis(n,a){return Vs.setFromAxisAngle(n,a),this.quaternion.multiply(Vs),this}rotateOnWorldAxis(n,a){return Vs.setFromAxisAngle(n,a),this.quaternion.premultiply(Vs),this}rotateX(n){return this.rotateOnAxis(M_,n)}rotateY(n){return this.rotateOnAxis(b_,n)}rotateZ(n){return this.rotateOnAxis(E_,n)}translateOnAxis(n,a){return S_.copy(n).applyQuaternion(this.quaternion),this.position.add(S_.multiplyScalar(a)),this}translateX(n){return this.translateOnAxis(M_,n)}translateY(n){return this.translateOnAxis(b_,n)}translateZ(n){return this.translateOnAxis(E_,n)}localToWorld(n){return this.updateWorldMatrix(!0,!1),n.applyMatrix4(this.matrixWorld)}worldToLocal(n){return this.updateWorldMatrix(!0,!1),n.applyMatrix4(xa.copy(this.matrixWorld).invert())}lookAt(n,a,s){n.isVector3?$c.copy(n):$c.set(n,a,s);const c=this.parent;this.updateWorldMatrix(!0,!1),rl.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?xa.lookAt(rl,$c,this.up):xa.lookAt($c,rl,this.up),this.quaternion.setFromRotationMatrix(xa),c&&(xa.extractRotation(c.matrixWorld),Vs.setFromRotationMatrix(xa),this.quaternion.premultiply(Vs.invert()))}add(n){if(arguments.length>1){for(let a=0;a<arguments.length;a++)this.add(arguments[a]);return this}return n===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",n),this):(n&&n.isObject3D?(n.removeFromParent(),n.parent=this,this.children.push(n),n.dispatchEvent(T_),js.child=n,this.dispatchEvent(js),js.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",n),this)}remove(n){if(arguments.length>1){for(let s=0;s<arguments.length;s++)this.remove(arguments[s]);return this}const a=this.children.indexOf(n);return a!==-1&&(n.parent=null,this.children.splice(a,1),n.dispatchEvent(hE),Sh.child=n,this.dispatchEvent(Sh),Sh.child=null),this}removeFromParent(){const n=this.parent;return n!==null&&n.remove(this),this}clear(){return this.remove(...this.children)}attach(n){return this.updateWorldMatrix(!0,!1),xa.copy(this.matrixWorld).invert(),n.parent!==null&&(n.parent.updateWorldMatrix(!0,!1),xa.multiply(n.parent.matrixWorld)),n.applyMatrix4(xa),n.removeFromParent(),n.parent=this,this.children.push(n),n.updateWorldMatrix(!1,!0),n.dispatchEvent(T_),js.child=n,this.dispatchEvent(js),js.child=null,this}getObjectById(n){return this.getObjectByProperty("id",n)}getObjectByName(n){return this.getObjectByProperty("name",n)}getObjectByProperty(n,a){if(this[n]===a)return this;for(let s=0,c=this.children.length;s<c;s++){const h=this.children[s].getObjectByProperty(n,a);if(h!==void 0)return h}}getObjectsByProperty(n,a,s=[]){this[n]===a&&s.push(this);const c=this.children;for(let f=0,h=c.length;f<h;f++)c[f].getObjectsByProperty(n,a,s);return s}getWorldPosition(n){return this.updateWorldMatrix(!0,!1),n.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(n){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(rl,n,fE),n}getWorldScale(n){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(rl,dE,n),n}getWorldDirection(n){this.updateWorldMatrix(!0,!1);const a=this.matrixWorld.elements;return n.set(a[8],a[9],a[10]).normalize()}raycast(){}traverse(n){n(this);const a=this.children;for(let s=0,c=a.length;s<c;s++)a[s].traverse(n)}traverseVisible(n){if(this.visible===!1)return;n(this);const a=this.children;for(let s=0,c=a.length;s<c;s++)a[s].traverseVisible(n)}traverseAncestors(n){const a=this.parent;a!==null&&(n(a),a.traverseAncestors(n))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(n){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0);const a=this.children;for(let s=0,c=a.length;s<c;s++)a[s].updateMatrixWorld(n)}updateWorldMatrix(n,a){const s=this.parent;if(n===!0&&s!==null&&s.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),a===!0){const c=this.children;for(let f=0,h=c.length;f<h;f++)c[f].updateWorldMatrix(!1,!0)}}toJSON(n){const a=n===void 0||typeof n=="string",s={};a&&(n={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},s.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});const c={};c.uuid=this.uuid,c.type=this.type,this.name!==""&&(c.name=this.name),this.castShadow===!0&&(c.castShadow=!0),this.receiveShadow===!0&&(c.receiveShadow=!0),this.visible===!1&&(c.visible=!1),this.frustumCulled===!1&&(c.frustumCulled=!1),this.renderOrder!==0&&(c.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(c.userData=this.userData),c.layers=this.layers.mask,c.matrix=this.matrix.toArray(),c.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(c.matrixAutoUpdate=!1),this.isInstancedMesh&&(c.type="InstancedMesh",c.count=this.count,c.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(c.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(c.type="BatchedMesh",c.perObjectFrustumCulled=this.perObjectFrustumCulled,c.sortObjects=this.sortObjects,c.drawRanges=this._drawRanges,c.reservedRanges=this._reservedRanges,c.geometryInfo=this._geometryInfo.map(d=>({...d,boundingBox:d.boundingBox?{min:d.boundingBox.min.toArray(),max:d.boundingBox.max.toArray()}:void 0,boundingSphere:d.boundingSphere?{radius:d.boundingSphere.radius,center:d.boundingSphere.center.toArray()}:void 0})),c.instanceInfo=this._instanceInfo.map(d=>({...d})),c.availableInstanceIds=this._availableInstanceIds.slice(),c.availableGeometryIds=this._availableGeometryIds.slice(),c.nextIndexStart=this._nextIndexStart,c.nextVertexStart=this._nextVertexStart,c.geometryCount=this._geometryCount,c.maxInstanceCount=this._maxInstanceCount,c.maxVertexCount=this._maxVertexCount,c.maxIndexCount=this._maxIndexCount,c.geometryInitialized=this._geometryInitialized,c.matricesTexture=this._matricesTexture.toJSON(n),c.indirectTexture=this._indirectTexture.toJSON(n),this._colorsTexture!==null&&(c.colorsTexture=this._colorsTexture.toJSON(n)),this.boundingSphere!==null&&(c.boundingSphere={center:this.boundingSphere.center.toArray(),radius:this.boundingSphere.radius}),this.boundingBox!==null&&(c.boundingBox={min:this.boundingBox.min.toArray(),max:this.boundingBox.max.toArray()}));function f(d,p){return d[p.uuid]===void 0&&(d[p.uuid]=p.toJSON(n)),p.uuid}if(this.isScene)this.background&&(this.background.isColor?c.background=this.background.toJSON():this.background.isTexture&&(c.background=this.background.toJSON(n).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(c.environment=this.environment.toJSON(n).uuid);else if(this.isMesh||this.isLine||this.isPoints){c.geometry=f(n.geometries,this.geometry);const d=this.geometry.parameters;if(d!==void 0&&d.shapes!==void 0){const p=d.shapes;if(Array.isArray(p))for(let v=0,S=p.length;v<S;v++){const m=p[v];f(n.shapes,m)}else f(n.shapes,p)}}if(this.isSkinnedMesh&&(c.bindMode=this.bindMode,c.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(f(n.skeletons,this.skeleton),c.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const d=[];for(let p=0,v=this.material.length;p<v;p++)d.push(f(n.materials,this.material[p]));c.material=d}else c.material=f(n.materials,this.material);if(this.children.length>0){c.children=[];for(let d=0;d<this.children.length;d++)c.children.push(this.children[d].toJSON(n).object)}if(this.animations.length>0){c.animations=[];for(let d=0;d<this.animations.length;d++){const p=this.animations[d];c.animations.push(f(n.animations,p))}}if(a){const d=h(n.geometries),p=h(n.materials),v=h(n.textures),S=h(n.images),m=h(n.shapes),M=h(n.skeletons),b=h(n.animations),T=h(n.nodes);d.length>0&&(s.geometries=d),p.length>0&&(s.materials=p),v.length>0&&(s.textures=v),S.length>0&&(s.images=S),m.length>0&&(s.shapes=m),M.length>0&&(s.skeletons=M),b.length>0&&(s.animations=b),T.length>0&&(s.nodes=T)}return s.object=c,s;function h(d){const p=[];for(const v in d){const S=d[v];delete S.metadata,p.push(S)}return p}}clone(n){return new this.constructor().copy(this,n)}copy(n,a=!0){if(this.name=n.name,this.up.copy(n.up),this.position.copy(n.position),this.rotation.order=n.rotation.order,this.quaternion.copy(n.quaternion),this.scale.copy(n.scale),this.matrix.copy(n.matrix),this.matrixWorld.copy(n.matrixWorld),this.matrixAutoUpdate=n.matrixAutoUpdate,this.matrixWorldAutoUpdate=n.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=n.matrixWorldNeedsUpdate,this.layers.mask=n.layers.mask,this.visible=n.visible,this.castShadow=n.castShadow,this.receiveShadow=n.receiveShadow,this.frustumCulled=n.frustumCulled,this.renderOrder=n.renderOrder,this.animations=n.animations.slice(),this.userData=JSON.parse(JSON.stringify(n.userData)),a===!0)for(let s=0;s<n.children.length;s++){const c=n.children[s];this.add(c.clone())}return this}}$n.DEFAULT_UP=new ce(0,1,0);$n.DEFAULT_MATRIX_AUTO_UPDATE=!0;$n.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const Ni=new ce,ya=new ce,Mh=new ce,Sa=new ce,ks=new ce,Xs=new ce,A_=new ce,bh=new ce,Eh=new ce,Th=new ce,Ah=new on,Ch=new on,Rh=new on;class Li{constructor(n=new ce,a=new ce,s=new ce){this.a=n,this.b=a,this.c=s}static getNormal(n,a,s,c){c.subVectors(s,a),Ni.subVectors(n,a),c.cross(Ni);const f=c.lengthSq();return f>0?c.multiplyScalar(1/Math.sqrt(f)):c.set(0,0,0)}static getBarycoord(n,a,s,c,f){Ni.subVectors(c,a),ya.subVectors(s,a),Mh.subVectors(n,a);const h=Ni.dot(Ni),d=Ni.dot(ya),p=Ni.dot(Mh),v=ya.dot(ya),S=ya.dot(Mh),m=h*v-d*d;if(m===0)return f.set(0,0,0),null;const M=1/m,b=(v*p-d*S)*M,T=(h*S-d*p)*M;return f.set(1-b-T,T,b)}static containsPoint(n,a,s,c){return this.getBarycoord(n,a,s,c,Sa)===null?!1:Sa.x>=0&&Sa.y>=0&&Sa.x+Sa.y<=1}static getInterpolation(n,a,s,c,f,h,d,p){return this.getBarycoord(n,a,s,c,Sa)===null?(p.x=0,p.y=0,"z"in p&&(p.z=0),"w"in p&&(p.w=0),null):(p.setScalar(0),p.addScaledVector(f,Sa.x),p.addScaledVector(h,Sa.y),p.addScaledVector(d,Sa.z),p)}static getInterpolatedAttribute(n,a,s,c,f,h){return Ah.setScalar(0),Ch.setScalar(0),Rh.setScalar(0),Ah.fromBufferAttribute(n,a),Ch.fromBufferAttribute(n,s),Rh.fromBufferAttribute(n,c),h.setScalar(0),h.addScaledVector(Ah,f.x),h.addScaledVector(Ch,f.y),h.addScaledVector(Rh,f.z),h}static isFrontFacing(n,a,s,c){return Ni.subVectors(s,a),ya.subVectors(n,a),Ni.cross(ya).dot(c)<0}set(n,a,s){return this.a.copy(n),this.b.copy(a),this.c.copy(s),this}setFromPointsAndIndices(n,a,s,c){return this.a.copy(n[a]),this.b.copy(n[s]),this.c.copy(n[c]),this}setFromAttributeAndIndices(n,a,s,c){return this.a.fromBufferAttribute(n,a),this.b.fromBufferAttribute(n,s),this.c.fromBufferAttribute(n,c),this}clone(){return new this.constructor().copy(this)}copy(n){return this.a.copy(n.a),this.b.copy(n.b),this.c.copy(n.c),this}getArea(){return Ni.subVectors(this.c,this.b),ya.subVectors(this.a,this.b),Ni.cross(ya).length()*.5}getMidpoint(n){return n.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(n){return Li.getNormal(this.a,this.b,this.c,n)}getPlane(n){return n.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(n,a){return Li.getBarycoord(n,this.a,this.b,this.c,a)}getInterpolation(n,a,s,c,f){return Li.getInterpolation(n,this.a,this.b,this.c,a,s,c,f)}containsPoint(n){return Li.containsPoint(n,this.a,this.b,this.c)}isFrontFacing(n){return Li.isFrontFacing(this.a,this.b,this.c,n)}intersectsBox(n){return n.intersectsTriangle(this)}closestPointToPoint(n,a){const s=this.a,c=this.b,f=this.c;let h,d;ks.subVectors(c,s),Xs.subVectors(f,s),bh.subVectors(n,s);const p=ks.dot(bh),v=Xs.dot(bh);if(p<=0&&v<=0)return a.copy(s);Eh.subVectors(n,c);const S=ks.dot(Eh),m=Xs.dot(Eh);if(S>=0&&m<=S)return a.copy(c);const M=p*m-S*v;if(M<=0&&p>=0&&S<=0)return h=p/(p-S),a.copy(s).addScaledVector(ks,h);Th.subVectors(n,f);const b=ks.dot(Th),T=Xs.dot(Th);if(T>=0&&b<=T)return a.copy(f);const w=b*v-p*T;if(w<=0&&v>=0&&T<=0)return d=v/(v-T),a.copy(s).addScaledVector(Xs,d);const x=S*T-b*m;if(x<=0&&m-S>=0&&b-T>=0)return A_.subVectors(f,c),d=(m-S)/(m-S+(b-T)),a.copy(c).addScaledVector(A_,d);const y=1/(x+w+M);return h=w*y,d=M*y,a.copy(s).addScaledVector(ks,h).addScaledVector(Xs,d)}equals(n){return n.a.equals(this.a)&&n.b.equals(this.b)&&n.c.equals(this.c)}}const jx={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},sr={h:0,s:0,l:0},eu={h:0,s:0,l:0};function wh(o,n,a){return a<0&&(a+=1),a>1&&(a-=1),a<1/6?o+(n-o)*6*a:a<1/2?n:a<2/3?o+(n-o)*6*(2/3-a):o}class zt{constructor(n,a,s){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(n,a,s)}set(n,a,s){if(a===void 0&&s===void 0){const c=n;c&&c.isColor?this.copy(c):typeof c=="number"?this.setHex(c):typeof c=="string"&&this.setStyle(c)}else this.setRGB(n,a,s);return this}setScalar(n){return this.r=n,this.g=n,this.b=n,this}setHex(n,a=Si){return n=Math.floor(n),this.r=(n>>16&255)/255,this.g=(n>>8&255)/255,this.b=(n&255)/255,Ot.toWorkingColorSpace(this,a),this}setRGB(n,a,s,c=Ot.workingColorSpace){return this.r=n,this.g=a,this.b=s,Ot.toWorkingColorSpace(this,c),this}setHSL(n,a,s,c=Ot.workingColorSpace){if(n=Kb(n,1),a=Dt(a,0,1),s=Dt(s,0,1),a===0)this.r=this.g=this.b=s;else{const f=s<=.5?s*(1+a):s+a-s*a,h=2*s-f;this.r=wh(h,f,n+1/3),this.g=wh(h,f,n),this.b=wh(h,f,n-1/3)}return Ot.toWorkingColorSpace(this,c),this}setStyle(n,a=Si){function s(f){f!==void 0&&parseFloat(f)<1&&console.warn("THREE.Color: Alpha component of "+n+" will be ignored.")}let c;if(c=/^(\w+)\(([^\)]*)\)/.exec(n)){let f;const h=c[1],d=c[2];switch(h){case"rgb":case"rgba":if(f=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(d))return s(f[4]),this.setRGB(Math.min(255,parseInt(f[1],10))/255,Math.min(255,parseInt(f[2],10))/255,Math.min(255,parseInt(f[3],10))/255,a);if(f=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(d))return s(f[4]),this.setRGB(Math.min(100,parseInt(f[1],10))/100,Math.min(100,parseInt(f[2],10))/100,Math.min(100,parseInt(f[3],10))/100,a);break;case"hsl":case"hsla":if(f=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(d))return s(f[4]),this.setHSL(parseFloat(f[1])/360,parseFloat(f[2])/100,parseFloat(f[3])/100,a);break;default:console.warn("THREE.Color: Unknown color model "+n)}}else if(c=/^\#([A-Fa-f\d]+)$/.exec(n)){const f=c[1],h=f.length;if(h===3)return this.setRGB(parseInt(f.charAt(0),16)/15,parseInt(f.charAt(1),16)/15,parseInt(f.charAt(2),16)/15,a);if(h===6)return this.setHex(parseInt(f,16),a);console.warn("THREE.Color: Invalid hex color "+n)}else if(n&&n.length>0)return this.setColorName(n,a);return this}setColorName(n,a=Si){const s=jx[n.toLowerCase()];return s!==void 0?this.setHex(s,a):console.warn("THREE.Color: Unknown color "+n),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(n){return this.r=n.r,this.g=n.g,this.b=n.b,this}copySRGBToLinear(n){return this.r=Ta(n.r),this.g=Ta(n.g),this.b=Ta(n.b),this}copyLinearToSRGB(n){return this.r=$s(n.r),this.g=$s(n.g),this.b=$s(n.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(n=Si){return Ot.fromWorkingColorSpace(Bn.copy(this),n),Math.round(Dt(Bn.r*255,0,255))*65536+Math.round(Dt(Bn.g*255,0,255))*256+Math.round(Dt(Bn.b*255,0,255))}getHexString(n=Si){return("000000"+this.getHex(n).toString(16)).slice(-6)}getHSL(n,a=Ot.workingColorSpace){Ot.fromWorkingColorSpace(Bn.copy(this),a);const s=Bn.r,c=Bn.g,f=Bn.b,h=Math.max(s,c,f),d=Math.min(s,c,f);let p,v;const S=(d+h)/2;if(d===h)p=0,v=0;else{const m=h-d;switch(v=S<=.5?m/(h+d):m/(2-h-d),h){case s:p=(c-f)/m+(c<f?6:0);break;case c:p=(f-s)/m+2;break;case f:p=(s-c)/m+4;break}p/=6}return n.h=p,n.s=v,n.l=S,n}getRGB(n,a=Ot.workingColorSpace){return Ot.fromWorkingColorSpace(Bn.copy(this),a),n.r=Bn.r,n.g=Bn.g,n.b=Bn.b,n}getStyle(n=Si){Ot.fromWorkingColorSpace(Bn.copy(this),n);const a=Bn.r,s=Bn.g,c=Bn.b;return n!==Si?`color(${n} ${a.toFixed(3)} ${s.toFixed(3)} ${c.toFixed(3)})`:`rgb(${Math.round(a*255)},${Math.round(s*255)},${Math.round(c*255)})`}offsetHSL(n,a,s){return this.getHSL(sr),this.setHSL(sr.h+n,sr.s+a,sr.l+s)}add(n){return this.r+=n.r,this.g+=n.g,this.b+=n.b,this}addColors(n,a){return this.r=n.r+a.r,this.g=n.g+a.g,this.b=n.b+a.b,this}addScalar(n){return this.r+=n,this.g+=n,this.b+=n,this}sub(n){return this.r=Math.max(0,this.r-n.r),this.g=Math.max(0,this.g-n.g),this.b=Math.max(0,this.b-n.b),this}multiply(n){return this.r*=n.r,this.g*=n.g,this.b*=n.b,this}multiplyScalar(n){return this.r*=n,this.g*=n,this.b*=n,this}lerp(n,a){return this.r+=(n.r-this.r)*a,this.g+=(n.g-this.g)*a,this.b+=(n.b-this.b)*a,this}lerpColors(n,a,s){return this.r=n.r+(a.r-n.r)*s,this.g=n.g+(a.g-n.g)*s,this.b=n.b+(a.b-n.b)*s,this}lerpHSL(n,a){this.getHSL(sr),n.getHSL(eu);const s=dh(sr.h,eu.h,a),c=dh(sr.s,eu.s,a),f=dh(sr.l,eu.l,a);return this.setHSL(s,c,f),this}setFromVector3(n){return this.r=n.x,this.g=n.y,this.b=n.z,this}applyMatrix3(n){const a=this.r,s=this.g,c=this.b,f=n.elements;return this.r=f[0]*a+f[3]*s+f[6]*c,this.g=f[1]*a+f[4]*s+f[7]*c,this.b=f[2]*a+f[5]*s+f[8]*c,this}equals(n){return n.r===this.r&&n.g===this.g&&n.b===this.b}fromArray(n,a=0){return this.r=n[a],this.g=n[a+1],this.b=n[a+2],this}toArray(n=[],a=0){return n[a]=this.r,n[a+1]=this.g,n[a+2]=this.b,n}fromBufferAttribute(n,a){return this.r=n.getX(a),this.g=n.getY(a),this.b=n.getZ(a),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const Bn=new zt;zt.NAMES=jx;let pE=0;class xl extends so{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:pE++}),this.uuid=gl(),this.name="",this.type="Material",this.blending=Js,this.side=fr,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=jh,this.blendDst=kh,this.blendEquation=kr,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new zt(0,0,0),this.blendAlpha=0,this.depthFunc=eo,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=d_,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Ps,this.stencilZFail=Ps,this.stencilZPass=Ps,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(n){this._alphaTest>0!=n>0&&this.version++,this._alphaTest=n}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(n){if(n!==void 0)for(const a in n){const s=n[a];if(s===void 0){console.warn(`THREE.Material: parameter '${a}' has value of undefined.`);continue}const c=this[a];if(c===void 0){console.warn(`THREE.Material: '${a}' is not a property of THREE.${this.type}.`);continue}c&&c.isColor?c.set(s):c&&c.isVector3&&s&&s.isVector3?c.copy(s):this[a]=s}}toJSON(n){const a=n===void 0||typeof n=="string";a&&(n={textures:{},images:{}});const s={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.color&&this.color.isColor&&(s.color=this.color.getHex()),this.roughness!==void 0&&(s.roughness=this.roughness),this.metalness!==void 0&&(s.metalness=this.metalness),this.sheen!==void 0&&(s.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(s.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(s.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(s.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(s.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(s.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(s.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(s.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(s.shininess=this.shininess),this.clearcoat!==void 0&&(s.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(s.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(s.clearcoatMap=this.clearcoatMap.toJSON(n).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(s.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(n).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(s.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(n).uuid,s.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(s.dispersion=this.dispersion),this.iridescence!==void 0&&(s.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(s.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(s.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(s.iridescenceMap=this.iridescenceMap.toJSON(n).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(s.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(n).uuid),this.anisotropy!==void 0&&(s.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(s.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(s.anisotropyMap=this.anisotropyMap.toJSON(n).uuid),this.map&&this.map.isTexture&&(s.map=this.map.toJSON(n).uuid),this.matcap&&this.matcap.isTexture&&(s.matcap=this.matcap.toJSON(n).uuid),this.alphaMap&&this.alphaMap.isTexture&&(s.alphaMap=this.alphaMap.toJSON(n).uuid),this.lightMap&&this.lightMap.isTexture&&(s.lightMap=this.lightMap.toJSON(n).uuid,s.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(s.aoMap=this.aoMap.toJSON(n).uuid,s.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(s.bumpMap=this.bumpMap.toJSON(n).uuid,s.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(s.normalMap=this.normalMap.toJSON(n).uuid,s.normalMapType=this.normalMapType,s.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(s.displacementMap=this.displacementMap.toJSON(n).uuid,s.displacementScale=this.displacementScale,s.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(s.roughnessMap=this.roughnessMap.toJSON(n).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(s.metalnessMap=this.metalnessMap.toJSON(n).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(s.emissiveMap=this.emissiveMap.toJSON(n).uuid),this.specularMap&&this.specularMap.isTexture&&(s.specularMap=this.specularMap.toJSON(n).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(s.specularIntensityMap=this.specularIntensityMap.toJSON(n).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(s.specularColorMap=this.specularColorMap.toJSON(n).uuid),this.envMap&&this.envMap.isTexture&&(s.envMap=this.envMap.toJSON(n).uuid,this.combine!==void 0&&(s.combine=this.combine)),this.envMapRotation!==void 0&&(s.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(s.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(s.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(s.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(s.gradientMap=this.gradientMap.toJSON(n).uuid),this.transmission!==void 0&&(s.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(s.transmissionMap=this.transmissionMap.toJSON(n).uuid),this.thickness!==void 0&&(s.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(s.thicknessMap=this.thicknessMap.toJSON(n).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(s.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(s.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(s.size=this.size),this.shadowSide!==null&&(s.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(s.sizeAttenuation=this.sizeAttenuation),this.blending!==Js&&(s.blending=this.blending),this.side!==fr&&(s.side=this.side),this.vertexColors===!0&&(s.vertexColors=!0),this.opacity<1&&(s.opacity=this.opacity),this.transparent===!0&&(s.transparent=!0),this.blendSrc!==jh&&(s.blendSrc=this.blendSrc),this.blendDst!==kh&&(s.blendDst=this.blendDst),this.blendEquation!==kr&&(s.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(s.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(s.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(s.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(s.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(s.blendAlpha=this.blendAlpha),this.depthFunc!==eo&&(s.depthFunc=this.depthFunc),this.depthTest===!1&&(s.depthTest=this.depthTest),this.depthWrite===!1&&(s.depthWrite=this.depthWrite),this.colorWrite===!1&&(s.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(s.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==d_&&(s.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(s.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(s.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Ps&&(s.stencilFail=this.stencilFail),this.stencilZFail!==Ps&&(s.stencilZFail=this.stencilZFail),this.stencilZPass!==Ps&&(s.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(s.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(s.rotation=this.rotation),this.polygonOffset===!0&&(s.polygonOffset=!0),this.polygonOffsetFactor!==0&&(s.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(s.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(s.linewidth=this.linewidth),this.dashSize!==void 0&&(s.dashSize=this.dashSize),this.gapSize!==void 0&&(s.gapSize=this.gapSize),this.scale!==void 0&&(s.scale=this.scale),this.dithering===!0&&(s.dithering=!0),this.alphaTest>0&&(s.alphaTest=this.alphaTest),this.alphaHash===!0&&(s.alphaHash=!0),this.alphaToCoverage===!0&&(s.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(s.premultipliedAlpha=!0),this.forceSinglePass===!0&&(s.forceSinglePass=!0),this.wireframe===!0&&(s.wireframe=!0),this.wireframeLinewidth>1&&(s.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(s.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(s.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(s.flatShading=!0),this.visible===!1&&(s.visible=!1),this.toneMapped===!1&&(s.toneMapped=!1),this.fog===!1&&(s.fog=!1),Object.keys(this.userData).length>0&&(s.userData=this.userData);function c(f){const h=[];for(const d in f){const p=f[d];delete p.metadata,h.push(p)}return h}if(a){const f=c(n.textures),h=c(n.images);f.length>0&&(s.textures=f),h.length>0&&(s.images=h)}return s}clone(){return new this.constructor().copy(this)}copy(n){this.name=n.name,this.blending=n.blending,this.side=n.side,this.vertexColors=n.vertexColors,this.opacity=n.opacity,this.transparent=n.transparent,this.blendSrc=n.blendSrc,this.blendDst=n.blendDst,this.blendEquation=n.blendEquation,this.blendSrcAlpha=n.blendSrcAlpha,this.blendDstAlpha=n.blendDstAlpha,this.blendEquationAlpha=n.blendEquationAlpha,this.blendColor.copy(n.blendColor),this.blendAlpha=n.blendAlpha,this.depthFunc=n.depthFunc,this.depthTest=n.depthTest,this.depthWrite=n.depthWrite,this.stencilWriteMask=n.stencilWriteMask,this.stencilFunc=n.stencilFunc,this.stencilRef=n.stencilRef,this.stencilFuncMask=n.stencilFuncMask,this.stencilFail=n.stencilFail,this.stencilZFail=n.stencilZFail,this.stencilZPass=n.stencilZPass,this.stencilWrite=n.stencilWrite;const a=n.clippingPlanes;let s=null;if(a!==null){const c=a.length;s=new Array(c);for(let f=0;f!==c;++f)s[f]=a[f].clone()}return this.clippingPlanes=s,this.clipIntersection=n.clipIntersection,this.clipShadows=n.clipShadows,this.shadowSide=n.shadowSide,this.colorWrite=n.colorWrite,this.precision=n.precision,this.polygonOffset=n.polygonOffset,this.polygonOffsetFactor=n.polygonOffsetFactor,this.polygonOffsetUnits=n.polygonOffsetUnits,this.dithering=n.dithering,this.alphaTest=n.alphaTest,this.alphaHash=n.alphaHash,this.alphaToCoverage=n.alphaToCoverage,this.premultipliedAlpha=n.premultipliedAlpha,this.forceSinglePass=n.forceSinglePass,this.visible=n.visible,this.toneMapped=n.toneMapped,this.userData=JSON.parse(JSON.stringify(n.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(n){n===!0&&this.version++}}class Gp extends xl{constructor(n){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new zt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ca,this.combine=Rx,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(n)}copy(n){return super.copy(n),this.color.copy(n.color),this.map=n.map,this.lightMap=n.lightMap,this.lightMapIntensity=n.lightMapIntensity,this.aoMap=n.aoMap,this.aoMapIntensity=n.aoMapIntensity,this.specularMap=n.specularMap,this.alphaMap=n.alphaMap,this.envMap=n.envMap,this.envMapRotation.copy(n.envMapRotation),this.combine=n.combine,this.reflectivity=n.reflectivity,this.refractionRatio=n.refractionRatio,this.wireframe=n.wireframe,this.wireframeLinewidth=n.wireframeLinewidth,this.wireframeLinecap=n.wireframeLinecap,this.wireframeLinejoin=n.wireframeLinejoin,this.fog=n.fog,this}}const pn=new ce,tu=new kt;let mE=0;class Kn{constructor(n,a,s=!1){if(Array.isArray(n))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:mE++}),this.name="",this.array=n,this.itemSize=a,this.count=n!==void 0?n.length/a:0,this.normalized=s,this.usage=h_,this.updateRanges=[],this.gpuType=ba,this.version=0}onUploadCallback(){}set needsUpdate(n){n===!0&&this.version++}setUsage(n){return this.usage=n,this}addUpdateRange(n,a){this.updateRanges.push({start:n,count:a})}clearUpdateRanges(){this.updateRanges.length=0}copy(n){return this.name=n.name,this.array=new n.array.constructor(n.array),this.itemSize=n.itemSize,this.count=n.count,this.normalized=n.normalized,this.usage=n.usage,this.gpuType=n.gpuType,this}copyAt(n,a,s){n*=this.itemSize,s*=a.itemSize;for(let c=0,f=this.itemSize;c<f;c++)this.array[n+c]=a.array[s+c];return this}copyArray(n){return this.array.set(n),this}applyMatrix3(n){if(this.itemSize===2)for(let a=0,s=this.count;a<s;a++)tu.fromBufferAttribute(this,a),tu.applyMatrix3(n),this.setXY(a,tu.x,tu.y);else if(this.itemSize===3)for(let a=0,s=this.count;a<s;a++)pn.fromBufferAttribute(this,a),pn.applyMatrix3(n),this.setXYZ(a,pn.x,pn.y,pn.z);return this}applyMatrix4(n){for(let a=0,s=this.count;a<s;a++)pn.fromBufferAttribute(this,a),pn.applyMatrix4(n),this.setXYZ(a,pn.x,pn.y,pn.z);return this}applyNormalMatrix(n){for(let a=0,s=this.count;a<s;a++)pn.fromBufferAttribute(this,a),pn.applyNormalMatrix(n),this.setXYZ(a,pn.x,pn.y,pn.z);return this}transformDirection(n){for(let a=0,s=this.count;a<s;a++)pn.fromBufferAttribute(this,a),pn.transformDirection(n),this.setXYZ(a,pn.x,pn.y,pn.z);return this}set(n,a=0){return this.array.set(n,a),this}getComponent(n,a){let s=this.array[n*this.itemSize+a];return this.normalized&&(s=nl(s,this.array)),s}setComponent(n,a,s){return this.normalized&&(s=Zn(s,this.array)),this.array[n*this.itemSize+a]=s,this}getX(n){let a=this.array[n*this.itemSize];return this.normalized&&(a=nl(a,this.array)),a}setX(n,a){return this.normalized&&(a=Zn(a,this.array)),this.array[n*this.itemSize]=a,this}getY(n){let a=this.array[n*this.itemSize+1];return this.normalized&&(a=nl(a,this.array)),a}setY(n,a){return this.normalized&&(a=Zn(a,this.array)),this.array[n*this.itemSize+1]=a,this}getZ(n){let a=this.array[n*this.itemSize+2];return this.normalized&&(a=nl(a,this.array)),a}setZ(n,a){return this.normalized&&(a=Zn(a,this.array)),this.array[n*this.itemSize+2]=a,this}getW(n){let a=this.array[n*this.itemSize+3];return this.normalized&&(a=nl(a,this.array)),a}setW(n,a){return this.normalized&&(a=Zn(a,this.array)),this.array[n*this.itemSize+3]=a,this}setXY(n,a,s){return n*=this.itemSize,this.normalized&&(a=Zn(a,this.array),s=Zn(s,this.array)),this.array[n+0]=a,this.array[n+1]=s,this}setXYZ(n,a,s,c){return n*=this.itemSize,this.normalized&&(a=Zn(a,this.array),s=Zn(s,this.array),c=Zn(c,this.array)),this.array[n+0]=a,this.array[n+1]=s,this.array[n+2]=c,this}setXYZW(n,a,s,c,f){return n*=this.itemSize,this.normalized&&(a=Zn(a,this.array),s=Zn(s,this.array),c=Zn(c,this.array),f=Zn(f,this.array)),this.array[n+0]=a,this.array[n+1]=s,this.array[n+2]=c,this.array[n+3]=f,this}onUpload(n){return this.onUploadCallback=n,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const n={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(n.name=this.name),this.usage!==h_&&(n.usage=this.usage),n}}class kx extends Kn{constructor(n,a,s){super(new Uint16Array(n),a,s)}}class Xx extends Kn{constructor(n,a,s){super(new Uint32Array(n),a,s)}}class Ji extends Kn{constructor(n,a,s){super(new Float32Array(n),a,s)}}let gE=0;const xi=new ln,Dh=new $n,Ws=new ce,ci=new _l,sl=new _l,Tn=new ce;class bi extends so{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:gE++}),this.uuid=gl(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(n){return Array.isArray(n)?this.index=new(Fx(n)?Xx:kx)(n,1):this.index=n,this}setIndirect(n){return this.indirect=n,this}getIndirect(){return this.indirect}getAttribute(n){return this.attributes[n]}setAttribute(n,a){return this.attributes[n]=a,this}deleteAttribute(n){return delete this.attributes[n],this}hasAttribute(n){return this.attributes[n]!==void 0}addGroup(n,a,s=0){this.groups.push({start:n,count:a,materialIndex:s})}clearGroups(){this.groups=[]}setDrawRange(n,a){this.drawRange.start=n,this.drawRange.count=a}applyMatrix4(n){const a=this.attributes.position;a!==void 0&&(a.applyMatrix4(n),a.needsUpdate=!0);const s=this.attributes.normal;if(s!==void 0){const f=new mt().getNormalMatrix(n);s.applyNormalMatrix(f),s.needsUpdate=!0}const c=this.attributes.tangent;return c!==void 0&&(c.transformDirection(n),c.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(n){return xi.makeRotationFromQuaternion(n),this.applyMatrix4(xi),this}rotateX(n){return xi.makeRotationX(n),this.applyMatrix4(xi),this}rotateY(n){return xi.makeRotationY(n),this.applyMatrix4(xi),this}rotateZ(n){return xi.makeRotationZ(n),this.applyMatrix4(xi),this}translate(n,a,s){return xi.makeTranslation(n,a,s),this.applyMatrix4(xi),this}scale(n,a,s){return xi.makeScale(n,a,s),this.applyMatrix4(xi),this}lookAt(n){return Dh.lookAt(n),Dh.updateMatrix(),this.applyMatrix4(Dh.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Ws).negate(),this.translate(Ws.x,Ws.y,Ws.z),this}setFromPoints(n){const a=this.getAttribute("position");if(a===void 0){const s=[];for(let c=0,f=n.length;c<f;c++){const h=n[c];s.push(h.x,h.y,h.z||0)}this.setAttribute("position",new Ji(s,3))}else{const s=Math.min(n.length,a.count);for(let c=0;c<s;c++){const f=n[c];a.setXYZ(c,f.x,f.y,f.z||0)}n.length>a.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),a.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new _l);const n=this.attributes.position,a=this.morphAttributes.position;if(n&&n.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new ce(-1/0,-1/0,-1/0),new ce(1/0,1/0,1/0));return}if(n!==void 0){if(this.boundingBox.setFromBufferAttribute(n),a)for(let s=0,c=a.length;s<c;s++){const f=a[s];ci.setFromBufferAttribute(f),this.morphTargetsRelative?(Tn.addVectors(this.boundingBox.min,ci.min),this.boundingBox.expandByPoint(Tn),Tn.addVectors(this.boundingBox.max,ci.max),this.boundingBox.expandByPoint(Tn)):(this.boundingBox.expandByPoint(ci.min),this.boundingBox.expandByPoint(ci.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Ru);const n=this.attributes.position,a=this.morphAttributes.position;if(n&&n.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new ce,1/0);return}if(n){const s=this.boundingSphere.center;if(ci.setFromBufferAttribute(n),a)for(let f=0,h=a.length;f<h;f++){const d=a[f];sl.setFromBufferAttribute(d),this.morphTargetsRelative?(Tn.addVectors(ci.min,sl.min),ci.expandByPoint(Tn),Tn.addVectors(ci.max,sl.max),ci.expandByPoint(Tn)):(ci.expandByPoint(sl.min),ci.expandByPoint(sl.max))}ci.getCenter(s);let c=0;for(let f=0,h=n.count;f<h;f++)Tn.fromBufferAttribute(n,f),c=Math.max(c,s.distanceToSquared(Tn));if(a)for(let f=0,h=a.length;f<h;f++){const d=a[f],p=this.morphTargetsRelative;for(let v=0,S=d.count;v<S;v++)Tn.fromBufferAttribute(d,v),p&&(Ws.fromBufferAttribute(n,v),Tn.add(Ws)),c=Math.max(c,s.distanceToSquared(Tn))}this.boundingSphere.radius=Math.sqrt(c),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const n=this.index,a=this.attributes;if(n===null||a.position===void 0||a.normal===void 0||a.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const s=a.position,c=a.normal,f=a.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Kn(new Float32Array(4*s.count),4));const h=this.getAttribute("tangent"),d=[],p=[];for(let X=0;X<s.count;X++)d[X]=new ce,p[X]=new ce;const v=new ce,S=new ce,m=new ce,M=new kt,b=new kt,T=new kt,w=new ce,x=new ce;function y(X,z,U){v.fromBufferAttribute(s,X),S.fromBufferAttribute(s,z),m.fromBufferAttribute(s,U),M.fromBufferAttribute(f,X),b.fromBufferAttribute(f,z),T.fromBufferAttribute(f,U),S.sub(v),m.sub(v),b.sub(M),T.sub(M);const V=1/(b.x*T.y-T.x*b.y);isFinite(V)&&(w.copy(S).multiplyScalar(T.y).addScaledVector(m,-b.y).multiplyScalar(V),x.copy(m).multiplyScalar(b.x).addScaledVector(S,-T.x).multiplyScalar(V),d[X].add(w),d[z].add(w),d[U].add(w),p[X].add(x),p[z].add(x),p[U].add(x))}let C=this.groups;C.length===0&&(C=[{start:0,count:n.count}]);for(let X=0,z=C.length;X<z;++X){const U=C[X],V=U.start,fe=U.count;for(let oe=V,ye=V+fe;oe<ye;oe+=3)y(n.getX(oe+0),n.getX(oe+1),n.getX(oe+2))}const O=new ce,N=new ce,j=new ce,H=new ce;function B(X){j.fromBufferAttribute(c,X),H.copy(j);const z=d[X];O.copy(z),O.sub(j.multiplyScalar(j.dot(z))).normalize(),N.crossVectors(H,z);const V=N.dot(p[X])<0?-1:1;h.setXYZW(X,O.x,O.y,O.z,V)}for(let X=0,z=C.length;X<z;++X){const U=C[X],V=U.start,fe=U.count;for(let oe=V,ye=V+fe;oe<ye;oe+=3)B(n.getX(oe+0)),B(n.getX(oe+1)),B(n.getX(oe+2))}}computeVertexNormals(){const n=this.index,a=this.getAttribute("position");if(a!==void 0){let s=this.getAttribute("normal");if(s===void 0)s=new Kn(new Float32Array(a.count*3),3),this.setAttribute("normal",s);else for(let M=0,b=s.count;M<b;M++)s.setXYZ(M,0,0,0);const c=new ce,f=new ce,h=new ce,d=new ce,p=new ce,v=new ce,S=new ce,m=new ce;if(n)for(let M=0,b=n.count;M<b;M+=3){const T=n.getX(M+0),w=n.getX(M+1),x=n.getX(M+2);c.fromBufferAttribute(a,T),f.fromBufferAttribute(a,w),h.fromBufferAttribute(a,x),S.subVectors(h,f),m.subVectors(c,f),S.cross(m),d.fromBufferAttribute(s,T),p.fromBufferAttribute(s,w),v.fromBufferAttribute(s,x),d.add(S),p.add(S),v.add(S),s.setXYZ(T,d.x,d.y,d.z),s.setXYZ(w,p.x,p.y,p.z),s.setXYZ(x,v.x,v.y,v.z)}else for(let M=0,b=a.count;M<b;M+=3)c.fromBufferAttribute(a,M+0),f.fromBufferAttribute(a,M+1),h.fromBufferAttribute(a,M+2),S.subVectors(h,f),m.subVectors(c,f),S.cross(m),s.setXYZ(M+0,S.x,S.y,S.z),s.setXYZ(M+1,S.x,S.y,S.z),s.setXYZ(M+2,S.x,S.y,S.z);this.normalizeNormals(),s.needsUpdate=!0}}normalizeNormals(){const n=this.attributes.normal;for(let a=0,s=n.count;a<s;a++)Tn.fromBufferAttribute(n,a),Tn.normalize(),n.setXYZ(a,Tn.x,Tn.y,Tn.z)}toNonIndexed(){function n(d,p){const v=d.array,S=d.itemSize,m=d.normalized,M=new v.constructor(p.length*S);let b=0,T=0;for(let w=0,x=p.length;w<x;w++){d.isInterleavedBufferAttribute?b=p[w]*d.data.stride+d.offset:b=p[w]*S;for(let y=0;y<S;y++)M[T++]=v[b++]}return new Kn(M,S,m)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const a=new bi,s=this.index.array,c=this.attributes;for(const d in c){const p=c[d],v=n(p,s);a.setAttribute(d,v)}const f=this.morphAttributes;for(const d in f){const p=[],v=f[d];for(let S=0,m=v.length;S<m;S++){const M=v[S],b=n(M,s);p.push(b)}a.morphAttributes[d]=p}a.morphTargetsRelative=this.morphTargetsRelative;const h=this.groups;for(let d=0,p=h.length;d<p;d++){const v=h[d];a.addGroup(v.start,v.count,v.materialIndex)}return a}toJSON(){const n={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),Object.keys(this.userData).length>0&&(n.userData=this.userData),this.parameters!==void 0){const p=this.parameters;for(const v in p)p[v]!==void 0&&(n[v]=p[v]);return n}n.data={attributes:{}};const a=this.index;a!==null&&(n.data.index={type:a.array.constructor.name,array:Array.prototype.slice.call(a.array)});const s=this.attributes;for(const p in s){const v=s[p];n.data.attributes[p]=v.toJSON(n.data)}const c={};let f=!1;for(const p in this.morphAttributes){const v=this.morphAttributes[p],S=[];for(let m=0,M=v.length;m<M;m++){const b=v[m];S.push(b.toJSON(n.data))}S.length>0&&(c[p]=S,f=!0)}f&&(n.data.morphAttributes=c,n.data.morphTargetsRelative=this.morphTargetsRelative);const h=this.groups;h.length>0&&(n.data.groups=JSON.parse(JSON.stringify(h)));const d=this.boundingSphere;return d!==null&&(n.data.boundingSphere={center:d.center.toArray(),radius:d.radius}),n}clone(){return new this.constructor().copy(this)}copy(n){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const a={};this.name=n.name;const s=n.index;s!==null&&this.setIndex(s.clone());const c=n.attributes;for(const v in c){const S=c[v];this.setAttribute(v,S.clone(a))}const f=n.morphAttributes;for(const v in f){const S=[],m=f[v];for(let M=0,b=m.length;M<b;M++)S.push(m[M].clone(a));this.morphAttributes[v]=S}this.morphTargetsRelative=n.morphTargetsRelative;const h=n.groups;for(let v=0,S=h.length;v<S;v++){const m=h[v];this.addGroup(m.start,m.count,m.materialIndex)}const d=n.boundingBox;d!==null&&(this.boundingBox=d.clone());const p=n.boundingSphere;return p!==null&&(this.boundingSphere=p.clone()),this.drawRange.start=n.drawRange.start,this.drawRange.count=n.drawRange.count,this.userData=n.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const C_=new ln,Br=new Gx,nu=new Ru,R_=new ce,iu=new ce,au=new ce,ru=new ce,Uh=new ce,su=new ce,w_=new ce,ou=new ce;class Qi extends $n{constructor(n=new bi,a=new Gp){super(),this.isMesh=!0,this.type="Mesh",this.geometry=n,this.material=a,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(n,a){return super.copy(n,a),n.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=n.morphTargetInfluences.slice()),n.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},n.morphTargetDictionary)),this.material=Array.isArray(n.material)?n.material.slice():n.material,this.geometry=n.geometry,this}updateMorphTargets(){const a=this.geometry.morphAttributes,s=Object.keys(a);if(s.length>0){const c=a[s[0]];if(c!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let f=0,h=c.length;f<h;f++){const d=c[f].name||String(f);this.morphTargetInfluences.push(0),this.morphTargetDictionary[d]=f}}}}getVertexPosition(n,a){const s=this.geometry,c=s.attributes.position,f=s.morphAttributes.position,h=s.morphTargetsRelative;a.fromBufferAttribute(c,n);const d=this.morphTargetInfluences;if(f&&d){su.set(0,0,0);for(let p=0,v=f.length;p<v;p++){const S=d[p],m=f[p];S!==0&&(Uh.fromBufferAttribute(m,n),h?su.addScaledVector(Uh,S):su.addScaledVector(Uh.sub(a),S))}a.add(su)}return a}raycast(n,a){const s=this.geometry,c=this.material,f=this.matrixWorld;c!==void 0&&(s.boundingSphere===null&&s.computeBoundingSphere(),nu.copy(s.boundingSphere),nu.applyMatrix4(f),Br.copy(n.ray).recast(n.near),!(nu.containsPoint(Br.origin)===!1&&(Br.intersectSphere(nu,R_)===null||Br.origin.distanceToSquared(R_)>(n.far-n.near)**2))&&(C_.copy(f).invert(),Br.copy(n.ray).applyMatrix4(C_),!(s.boundingBox!==null&&Br.intersectsBox(s.boundingBox)===!1)&&this._computeIntersections(n,a,Br)))}_computeIntersections(n,a,s){let c;const f=this.geometry,h=this.material,d=f.index,p=f.attributes.position,v=f.attributes.uv,S=f.attributes.uv1,m=f.attributes.normal,M=f.groups,b=f.drawRange;if(d!==null)if(Array.isArray(h))for(let T=0,w=M.length;T<w;T++){const x=M[T],y=h[x.materialIndex],C=Math.max(x.start,b.start),O=Math.min(d.count,Math.min(x.start+x.count,b.start+b.count));for(let N=C,j=O;N<j;N+=3){const H=d.getX(N),B=d.getX(N+1),X=d.getX(N+2);c=lu(this,y,n,s,v,S,m,H,B,X),c&&(c.faceIndex=Math.floor(N/3),c.face.materialIndex=x.materialIndex,a.push(c))}}else{const T=Math.max(0,b.start),w=Math.min(d.count,b.start+b.count);for(let x=T,y=w;x<y;x+=3){const C=d.getX(x),O=d.getX(x+1),N=d.getX(x+2);c=lu(this,h,n,s,v,S,m,C,O,N),c&&(c.faceIndex=Math.floor(x/3),a.push(c))}}else if(p!==void 0)if(Array.isArray(h))for(let T=0,w=M.length;T<w;T++){const x=M[T],y=h[x.materialIndex],C=Math.max(x.start,b.start),O=Math.min(p.count,Math.min(x.start+x.count,b.start+b.count));for(let N=C,j=O;N<j;N+=3){const H=N,B=N+1,X=N+2;c=lu(this,y,n,s,v,S,m,H,B,X),c&&(c.faceIndex=Math.floor(N/3),c.face.materialIndex=x.materialIndex,a.push(c))}}else{const T=Math.max(0,b.start),w=Math.min(p.count,b.start+b.count);for(let x=T,y=w;x<y;x+=3){const C=x,O=x+1,N=x+2;c=lu(this,h,n,s,v,S,m,C,O,N),c&&(c.faceIndex=Math.floor(x/3),a.push(c))}}}}function vE(o,n,a,s,c,f,h,d){let p;if(n.side===Qn?p=s.intersectTriangle(h,f,c,!0,d):p=s.intersectTriangle(c,f,h,n.side===fr,d),p===null)return null;ou.copy(d),ou.applyMatrix4(o.matrixWorld);const v=a.ray.origin.distanceTo(ou);return v<a.near||v>a.far?null:{distance:v,point:ou.clone(),object:o}}function lu(o,n,a,s,c,f,h,d,p,v){o.getVertexPosition(d,iu),o.getVertexPosition(p,au),o.getVertexPosition(v,ru);const S=vE(o,n,a,s,iu,au,ru,w_);if(S){const m=new ce;Li.getBarycoord(w_,iu,au,ru,m),c&&(S.uv=Li.getInterpolatedAttribute(c,d,p,v,m,new kt)),f&&(S.uv1=Li.getInterpolatedAttribute(f,d,p,v,m,new kt)),h&&(S.normal=Li.getInterpolatedAttribute(h,d,p,v,m,new ce),S.normal.dot(s.direction)>0&&S.normal.multiplyScalar(-1));const M={a:d,b:p,c:v,normal:new ce,materialIndex:0};Li.getNormal(iu,au,ru,M.normal),S.face=M,S.barycoord=m}return S}class yl extends bi{constructor(n=1,a=1,s=1,c=1,f=1,h=1){super(),this.type="BoxGeometry",this.parameters={width:n,height:a,depth:s,widthSegments:c,heightSegments:f,depthSegments:h};const d=this;c=Math.floor(c),f=Math.floor(f),h=Math.floor(h);const p=[],v=[],S=[],m=[];let M=0,b=0;T("z","y","x",-1,-1,s,a,n,h,f,0),T("z","y","x",1,-1,s,a,-n,h,f,1),T("x","z","y",1,1,n,s,a,c,h,2),T("x","z","y",1,-1,n,s,-a,c,h,3),T("x","y","z",1,-1,n,a,s,c,f,4),T("x","y","z",-1,-1,n,a,-s,c,f,5),this.setIndex(p),this.setAttribute("position",new Ji(v,3)),this.setAttribute("normal",new Ji(S,3)),this.setAttribute("uv",new Ji(m,2));function T(w,x,y,C,O,N,j,H,B,X,z){const U=N/B,V=j/X,fe=N/2,oe=j/2,ye=H/2,pe=B+1,W=X+1;let re=0,Q=0;const de=new ce;for(let Se=0;Se<W;Se++){const Pe=Se*V-oe;for(let tt=0;tt<pe;tt++){const ft=tt*U-fe;de[w]=ft*C,de[x]=Pe*O,de[y]=ye,v.push(de.x,de.y,de.z),de[w]=0,de[x]=0,de[y]=H>0?1:-1,S.push(de.x,de.y,de.z),m.push(tt/B),m.push(1-Se/X),re+=1}}for(let Se=0;Se<X;Se++)for(let Pe=0;Pe<B;Pe++){const tt=M+Pe+pe*Se,ft=M+Pe+pe*(Se+1),D=M+(Pe+1)+pe*(Se+1),Z=M+(Pe+1)+pe*Se;p.push(tt,ft,Z),p.push(ft,D,Z),Q+=6}d.addGroup(b,Q,z),b+=Q,M+=re}}copy(n){return super.copy(n),this.parameters=Object.assign({},n.parameters),this}static fromJSON(n){return new yl(n.width,n.height,n.depth,n.widthSegments,n.heightSegments,n.depthSegments)}}function ao(o){const n={};for(const a in o){n[a]={};for(const s in o[a]){const c=o[a][s];c&&(c.isColor||c.isMatrix3||c.isMatrix4||c.isVector2||c.isVector3||c.isVector4||c.isTexture||c.isQuaternion)?c.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),n[a][s]=null):n[a][s]=c.clone():Array.isArray(c)?n[a][s]=c.slice():n[a][s]=c}}return n}function jn(o){const n={};for(let a=0;a<o.length;a++){const s=ao(o[a]);for(const c in s)n[c]=s[c]}return n}function _E(o){const n=[];for(let a=0;a<o.length;a++)n.push(o[a].clone());return n}function Wx(o){const n=o.getRenderTarget();return n===null?o.outputColorSpace:n.isXRRenderTarget===!0?n.texture.colorSpace:Ot.workingColorSpace}const xE={clone:ao,merge:jn};var yE=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,SE=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class dr extends xl{constructor(n){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=yE,this.fragmentShader=SE,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,n!==void 0&&this.setValues(n)}copy(n){return super.copy(n),this.fragmentShader=n.fragmentShader,this.vertexShader=n.vertexShader,this.uniforms=ao(n.uniforms),this.uniformsGroups=_E(n.uniformsGroups),this.defines=Object.assign({},n.defines),this.wireframe=n.wireframe,this.wireframeLinewidth=n.wireframeLinewidth,this.fog=n.fog,this.lights=n.lights,this.clipping=n.clipping,this.extensions=Object.assign({},n.extensions),this.glslVersion=n.glslVersion,this}toJSON(n){const a=super.toJSON(n);a.glslVersion=this.glslVersion,a.uniforms={};for(const c in this.uniforms){const h=this.uniforms[c].value;h&&h.isTexture?a.uniforms[c]={type:"t",value:h.toJSON(n).uuid}:h&&h.isColor?a.uniforms[c]={type:"c",value:h.getHex()}:h&&h.isVector2?a.uniforms[c]={type:"v2",value:h.toArray()}:h&&h.isVector3?a.uniforms[c]={type:"v3",value:h.toArray()}:h&&h.isVector4?a.uniforms[c]={type:"v4",value:h.toArray()}:h&&h.isMatrix3?a.uniforms[c]={type:"m3",value:h.toArray()}:h&&h.isMatrix4?a.uniforms[c]={type:"m4",value:h.toArray()}:a.uniforms[c]={value:h}}Object.keys(this.defines).length>0&&(a.defines=this.defines),a.vertexShader=this.vertexShader,a.fragmentShader=this.fragmentShader,a.lights=this.lights,a.clipping=this.clipping;const s={};for(const c in this.extensions)this.extensions[c]===!0&&(s[c]=!0);return Object.keys(s).length>0&&(a.extensions=s),a}}class qx extends $n{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ln,this.projectionMatrix=new ln,this.projectionMatrixInverse=new ln,this.coordinateSystem=Ea}copy(n,a){return super.copy(n,a),this.matrixWorldInverse.copy(n.matrixWorldInverse),this.projectionMatrix.copy(n.projectionMatrix),this.projectionMatrixInverse.copy(n.projectionMatrixInverse),this.coordinateSystem=n.coordinateSystem,this}getWorldDirection(n){return super.getWorldDirection(n).negate()}updateMatrixWorld(n){super.updateMatrixWorld(n),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(n,a){super.updateWorldMatrix(n,a),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const or=new ce,D_=new kt,U_=new kt;class Mi extends qx{constructor(n=50,a=1,s=.1,c=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=n,this.zoom=1,this.near=s,this.far=c,this.focus=10,this.aspect=a,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(n,a){return super.copy(n,a),this.fov=n.fov,this.zoom=n.zoom,this.near=n.near,this.far=n.far,this.focus=n.focus,this.aspect=n.aspect,this.view=n.view===null?null:Object.assign({},n.view),this.filmGauge=n.filmGauge,this.filmOffset=n.filmOffset,this}setFocalLength(n){const a=.5*this.getFilmHeight()/n;this.fov=Rp*2*Math.atan(a),this.updateProjectionMatrix()}getFocalLength(){const n=Math.tan(fh*.5*this.fov);return .5*this.getFilmHeight()/n}getEffectiveFOV(){return Rp*2*Math.atan(Math.tan(fh*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(n,a,s){or.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),a.set(or.x,or.y).multiplyScalar(-n/or.z),or.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),s.set(or.x,or.y).multiplyScalar(-n/or.z)}getViewSize(n,a){return this.getViewBounds(n,D_,U_),a.subVectors(U_,D_)}setViewOffset(n,a,s,c,f,h){this.aspect=n/a,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=n,this.view.fullHeight=a,this.view.offsetX=s,this.view.offsetY=c,this.view.width=f,this.view.height=h,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const n=this.near;let a=n*Math.tan(fh*.5*this.fov)/this.zoom,s=2*a,c=this.aspect*s,f=-.5*c;const h=this.view;if(this.view!==null&&this.view.enabled){const p=h.fullWidth,v=h.fullHeight;f+=h.offsetX*c/p,a-=h.offsetY*s/v,c*=h.width/p,s*=h.height/v}const d=this.filmOffset;d!==0&&(f+=n*d/this.getFilmWidth()),this.projectionMatrix.makePerspective(f,f+c,a,a-s,n,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(n){const a=super.toJSON(n);return a.object.fov=this.fov,a.object.zoom=this.zoom,a.object.near=this.near,a.object.far=this.far,a.object.focus=this.focus,a.object.aspect=this.aspect,this.view!==null&&(a.object.view=Object.assign({},this.view)),a.object.filmGauge=this.filmGauge,a.object.filmOffset=this.filmOffset,a}}const qs=-90,Ys=1;class ME extends $n{constructor(n,a,s){super(),this.type="CubeCamera",this.renderTarget=s,this.coordinateSystem=null,this.activeMipmapLevel=0;const c=new Mi(qs,Ys,n,a);c.layers=this.layers,this.add(c);const f=new Mi(qs,Ys,n,a);f.layers=this.layers,this.add(f);const h=new Mi(qs,Ys,n,a);h.layers=this.layers,this.add(h);const d=new Mi(qs,Ys,n,a);d.layers=this.layers,this.add(d);const p=new Mi(qs,Ys,n,a);p.layers=this.layers,this.add(p);const v=new Mi(qs,Ys,n,a);v.layers=this.layers,this.add(v)}updateCoordinateSystem(){const n=this.coordinateSystem,a=this.children.concat(),[s,c,f,h,d,p]=a;for(const v of a)this.remove(v);if(n===Ea)s.up.set(0,1,0),s.lookAt(1,0,0),c.up.set(0,1,0),c.lookAt(-1,0,0),f.up.set(0,0,-1),f.lookAt(0,1,0),h.up.set(0,0,1),h.lookAt(0,-1,0),d.up.set(0,1,0),d.lookAt(0,0,1),p.up.set(0,1,0),p.lookAt(0,0,-1);else if(n===Tu)s.up.set(0,-1,0),s.lookAt(-1,0,0),c.up.set(0,-1,0),c.lookAt(1,0,0),f.up.set(0,0,1),f.lookAt(0,1,0),h.up.set(0,0,-1),h.lookAt(0,-1,0),d.up.set(0,-1,0),d.lookAt(0,0,1),p.up.set(0,-1,0),p.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+n);for(const v of a)this.add(v),v.updateMatrixWorld()}update(n,a){this.parent===null&&this.updateMatrixWorld();const{renderTarget:s,activeMipmapLevel:c}=this;this.coordinateSystem!==n.coordinateSystem&&(this.coordinateSystem=n.coordinateSystem,this.updateCoordinateSystem());const[f,h,d,p,v,S]=this.children,m=n.getRenderTarget(),M=n.getActiveCubeFace(),b=n.getActiveMipmapLevel(),T=n.xr.enabled;n.xr.enabled=!1;const w=s.texture.generateMipmaps;s.texture.generateMipmaps=!1,n.setRenderTarget(s,0,c),n.render(a,f),n.setRenderTarget(s,1,c),n.render(a,h),n.setRenderTarget(s,2,c),n.render(a,d),n.setRenderTarget(s,3,c),n.render(a,p),n.setRenderTarget(s,4,c),n.render(a,v),s.texture.generateMipmaps=w,n.setRenderTarget(s,5,c),n.render(a,S),n.setRenderTarget(m,M,b),n.xr.enabled=T,s.texture.needsPMREMUpdate=!0}}class Yx extends Jn{constructor(n=[],a=to,s,c,f,h,d,p,v,S){super(n,a,s,c,f,h,d,p,v,S),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(n){this.image=n}}class bE extends Zr{constructor(n=1,a={}){super(n,n,a),this.isWebGLCubeRenderTarget=!0;const s={width:n,height:n,depth:1},c=[s,s,s,s,s,s];this.texture=new Yx(c,a.mapping,a.wrapS,a.wrapT,a.magFilter,a.minFilter,a.format,a.type,a.anisotropy,a.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=a.generateMipmaps!==void 0?a.generateMipmaps:!1,this.texture.minFilter=a.minFilter!==void 0?a.minFilter:Ki}fromEquirectangularTexture(n,a){this.texture.type=a.type,this.texture.colorSpace=a.colorSpace,this.texture.generateMipmaps=a.generateMipmaps,this.texture.minFilter=a.minFilter,this.texture.magFilter=a.magFilter;const s={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},c=new yl(5,5,5),f=new dr({name:"CubemapFromEquirect",uniforms:ao(s.uniforms),vertexShader:s.vertexShader,fragmentShader:s.fragmentShader,side:Qn,blending:cr});f.uniforms.tEquirect.value=a;const h=new Qi(c,f),d=a.minFilter;return a.minFilter===qr&&(a.minFilter=Ki),new ME(1,10,this).update(n,h),a.minFilter=d,h.geometry.dispose(),h.material.dispose(),this}clear(n,a=!0,s=!0,c=!0){const f=n.getRenderTarget();for(let h=0;h<6;h++)n.setRenderTarget(this,h),n.clear(a,s,c);n.setRenderTarget(f)}}class ol extends $n{constructor(){super(),this.isGroup=!0,this.type="Group"}}const EE={type:"move"};class Nh{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new ol,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new ol,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new ce,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new ce),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new ol,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new ce,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new ce),this._grip}dispatchEvent(n){return this._targetRay!==null&&this._targetRay.dispatchEvent(n),this._grip!==null&&this._grip.dispatchEvent(n),this._hand!==null&&this._hand.dispatchEvent(n),this}connect(n){if(n&&n.hand){const a=this._hand;if(a)for(const s of n.hand.values())this._getHandJoint(a,s)}return this.dispatchEvent({type:"connected",data:n}),this}disconnect(n){return this.dispatchEvent({type:"disconnected",data:n}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(n,a,s){let c=null,f=null,h=null;const d=this._targetRay,p=this._grip,v=this._hand;if(n&&a.session.visibilityState!=="visible-blurred"){if(v&&n.hand){h=!0;for(const w of n.hand.values()){const x=a.getJointPose(w,s),y=this._getHandJoint(v,w);x!==null&&(y.matrix.fromArray(x.transform.matrix),y.matrix.decompose(y.position,y.rotation,y.scale),y.matrixWorldNeedsUpdate=!0,y.jointRadius=x.radius),y.visible=x!==null}const S=v.joints["index-finger-tip"],m=v.joints["thumb-tip"],M=S.position.distanceTo(m.position),b=.02,T=.005;v.inputState.pinching&&M>b+T?(v.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:n.handedness,target:this})):!v.inputState.pinching&&M<=b-T&&(v.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:n.handedness,target:this}))}else p!==null&&n.gripSpace&&(f=a.getPose(n.gripSpace,s),f!==null&&(p.matrix.fromArray(f.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,f.linearVelocity?(p.hasLinearVelocity=!0,p.linearVelocity.copy(f.linearVelocity)):p.hasLinearVelocity=!1,f.angularVelocity?(p.hasAngularVelocity=!0,p.angularVelocity.copy(f.angularVelocity)):p.hasAngularVelocity=!1));d!==null&&(c=a.getPose(n.targetRaySpace,s),c===null&&f!==null&&(c=f),c!==null&&(d.matrix.fromArray(c.transform.matrix),d.matrix.decompose(d.position,d.rotation,d.scale),d.matrixWorldNeedsUpdate=!0,c.linearVelocity?(d.hasLinearVelocity=!0,d.linearVelocity.copy(c.linearVelocity)):d.hasLinearVelocity=!1,c.angularVelocity?(d.hasAngularVelocity=!0,d.angularVelocity.copy(c.angularVelocity)):d.hasAngularVelocity=!1,this.dispatchEvent(EE)))}return d!==null&&(d.visible=c!==null),p!==null&&(p.visible=f!==null),v!==null&&(v.visible=h!==null),this}_getHandJoint(n,a){if(n.joints[a.jointName]===void 0){const s=new ol;s.matrixAutoUpdate=!1,s.visible=!1,n.joints[a.jointName]=s,n.add(s)}return n.joints[a.jointName]}}class TE extends $n{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Ca,this.environmentIntensity=1,this.environmentRotation=new Ca,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(n,a){return super.copy(n,a),n.background!==null&&(this.background=n.background.clone()),n.environment!==null&&(this.environment=n.environment.clone()),n.fog!==null&&(this.fog=n.fog.clone()),this.backgroundBlurriness=n.backgroundBlurriness,this.backgroundIntensity=n.backgroundIntensity,this.backgroundRotation.copy(n.backgroundRotation),this.environmentIntensity=n.environmentIntensity,this.environmentRotation.copy(n.environmentRotation),n.overrideMaterial!==null&&(this.overrideMaterial=n.overrideMaterial.clone()),this.matrixAutoUpdate=n.matrixAutoUpdate,this}toJSON(n){const a=super.toJSON(n);return this.fog!==null&&(a.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(a.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(a.object.backgroundIntensity=this.backgroundIntensity),a.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(a.object.environmentIntensity=this.environmentIntensity),a.object.environmentRotation=this.environmentRotation.toArray(),a}}const Lh=new ce,AE=new ce,CE=new mt;class Vr{constructor(n=new ce(1,0,0),a=0){this.isPlane=!0,this.normal=n,this.constant=a}set(n,a){return this.normal.copy(n),this.constant=a,this}setComponents(n,a,s,c){return this.normal.set(n,a,s),this.constant=c,this}setFromNormalAndCoplanarPoint(n,a){return this.normal.copy(n),this.constant=-a.dot(this.normal),this}setFromCoplanarPoints(n,a,s){const c=Lh.subVectors(s,a).cross(AE.subVectors(n,a)).normalize();return this.setFromNormalAndCoplanarPoint(c,n),this}copy(n){return this.normal.copy(n.normal),this.constant=n.constant,this}normalize(){const n=1/this.normal.length();return this.normal.multiplyScalar(n),this.constant*=n,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(n){return this.normal.dot(n)+this.constant}distanceToSphere(n){return this.distanceToPoint(n.center)-n.radius}projectPoint(n,a){return a.copy(n).addScaledVector(this.normal,-this.distanceToPoint(n))}intersectLine(n,a){const s=n.delta(Lh),c=this.normal.dot(s);if(c===0)return this.distanceToPoint(n.start)===0?a.copy(n.start):null;const f=-(n.start.dot(this.normal)+this.constant)/c;return f<0||f>1?null:a.copy(n.start).addScaledVector(s,f)}intersectsLine(n){const a=this.distanceToPoint(n.start),s=this.distanceToPoint(n.end);return a<0&&s>0||s<0&&a>0}intersectsBox(n){return n.intersectsPlane(this)}intersectsSphere(n){return n.intersectsPlane(this)}coplanarPoint(n){return n.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(n,a){const s=a||CE.getNormalMatrix(n),c=this.coplanarPoint(Lh).applyMatrix4(n),f=this.normal.applyMatrix3(s).normalize();return this.constant=-c.dot(f),this}translate(n){return this.constant-=n.dot(this.normal),this}equals(n){return n.normal.equals(this.normal)&&n.constant===this.constant}clone(){return new this.constructor().copy(this)}}const Fr=new Ru,cu=new ce;class Zx{constructor(n=new Vr,a=new Vr,s=new Vr,c=new Vr,f=new Vr,h=new Vr){this.planes=[n,a,s,c,f,h]}set(n,a,s,c,f,h){const d=this.planes;return d[0].copy(n),d[1].copy(a),d[2].copy(s),d[3].copy(c),d[4].copy(f),d[5].copy(h),this}copy(n){const a=this.planes;for(let s=0;s<6;s++)a[s].copy(n.planes[s]);return this}setFromProjectionMatrix(n,a=Ea){const s=this.planes,c=n.elements,f=c[0],h=c[1],d=c[2],p=c[3],v=c[4],S=c[5],m=c[6],M=c[7],b=c[8],T=c[9],w=c[10],x=c[11],y=c[12],C=c[13],O=c[14],N=c[15];if(s[0].setComponents(p-f,M-v,x-b,N-y).normalize(),s[1].setComponents(p+f,M+v,x+b,N+y).normalize(),s[2].setComponents(p+h,M+S,x+T,N+C).normalize(),s[3].setComponents(p-h,M-S,x-T,N-C).normalize(),s[4].setComponents(p-d,M-m,x-w,N-O).normalize(),a===Ea)s[5].setComponents(p+d,M+m,x+w,N+O).normalize();else if(a===Tu)s[5].setComponents(d,m,w,O).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+a);return this}intersectsObject(n){if(n.boundingSphere!==void 0)n.boundingSphere===null&&n.computeBoundingSphere(),Fr.copy(n.boundingSphere).applyMatrix4(n.matrixWorld);else{const a=n.geometry;a.boundingSphere===null&&a.computeBoundingSphere(),Fr.copy(a.boundingSphere).applyMatrix4(n.matrixWorld)}return this.intersectsSphere(Fr)}intersectsSprite(n){return Fr.center.set(0,0,0),Fr.radius=.7071067811865476,Fr.applyMatrix4(n.matrixWorld),this.intersectsSphere(Fr)}intersectsSphere(n){const a=this.planes,s=n.center,c=-n.radius;for(let f=0;f<6;f++)if(a[f].distanceToPoint(s)<c)return!1;return!0}intersectsBox(n){const a=this.planes;for(let s=0;s<6;s++){const c=a[s];if(cu.x=c.normal.x>0?n.max.x:n.min.x,cu.y=c.normal.y>0?n.max.y:n.min.y,cu.z=c.normal.z>0?n.max.z:n.min.z,c.distanceToPoint(cu)<0)return!1}return!0}containsPoint(n){const a=this.planes;for(let s=0;s<6;s++)if(a[s].distanceToPoint(n)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}class Mu extends xl{constructor(n){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new zt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(n)}copy(n){return super.copy(n),this.color.copy(n.color),this.map=n.map,this.alphaMap=n.alphaMap,this.size=n.size,this.sizeAttenuation=n.sizeAttenuation,this.fog=n.fog,this}}const N_=new ln,wp=new Gx,uu=new Ru,fu=new ce;class Oh extends $n{constructor(n=new bi,a=new Mu){super(),this.isPoints=!0,this.type="Points",this.geometry=n,this.material=a,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(n,a){return super.copy(n,a),this.material=Array.isArray(n.material)?n.material.slice():n.material,this.geometry=n.geometry,this}raycast(n,a){const s=this.geometry,c=this.matrixWorld,f=n.params.Points.threshold,h=s.drawRange;if(s.boundingSphere===null&&s.computeBoundingSphere(),uu.copy(s.boundingSphere),uu.applyMatrix4(c),uu.radius+=f,n.ray.intersectsSphere(uu)===!1)return;N_.copy(c).invert(),wp.copy(n.ray).applyMatrix4(N_);const d=f/((this.scale.x+this.scale.y+this.scale.z)/3),p=d*d,v=s.index,m=s.attributes.position;if(v!==null){const M=Math.max(0,h.start),b=Math.min(v.count,h.start+h.count);for(let T=M,w=b;T<w;T++){const x=v.getX(T);fu.fromBufferAttribute(m,x),L_(fu,x,p,c,n,a,this)}}else{const M=Math.max(0,h.start),b=Math.min(m.count,h.start+h.count);for(let T=M,w=b;T<w;T++)fu.fromBufferAttribute(m,T),L_(fu,T,p,c,n,a,this)}}updateMorphTargets(){const a=this.geometry.morphAttributes,s=Object.keys(a);if(s.length>0){const c=a[s[0]];if(c!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let f=0,h=c.length;f<h;f++){const d=c[f].name||String(f);this.morphTargetInfluences.push(0),this.morphTargetDictionary[d]=f}}}}}function L_(o,n,a,s,c,f,h){const d=wp.distanceSqToPoint(o);if(d<a){const p=new ce;wp.closestPointToPoint(o,p),p.applyMatrix4(s);const v=c.ray.origin.distanceTo(p);if(v<c.near||v>c.far)return;f.push({distance:v,distanceToRay:Math.sqrt(d),point:p,index:n,face:null,faceIndex:null,barycoord:null,object:h})}}class Kx extends Jn{constructor(n,a,s=Yr,c,f,h,d=zi,p=zi,v,S=hl){if(S!==hl&&S!==pl)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");super(null,c,f,h,d,p,S,s,v),this.isDepthTexture=!0,this.image={width:n,height:a},this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(n){return super.copy(n),this.source=new Hp(Object.assign({},n.image)),this.compareFunction=n.compareFunction,this}toJSON(n){const a=super.toJSON(n);return this.compareFunction!==null&&(a.compareFunction=this.compareFunction),a}}class wu extends bi{constructor(n=1,a=1,s=1,c=1){super(),this.type="PlaneGeometry",this.parameters={width:n,height:a,widthSegments:s,heightSegments:c};const f=n/2,h=a/2,d=Math.floor(s),p=Math.floor(c),v=d+1,S=p+1,m=n/d,M=a/p,b=[],T=[],w=[],x=[];for(let y=0;y<S;y++){const C=y*M-h;for(let O=0;O<v;O++){const N=O*m-f;T.push(N,-C,0),w.push(0,0,1),x.push(O/d),x.push(1-y/p)}}for(let y=0;y<p;y++)for(let C=0;C<d;C++){const O=C+v*y,N=C+v*(y+1),j=C+1+v*(y+1),H=C+1+v*y;b.push(O,N,H),b.push(N,j,H)}this.setIndex(b),this.setAttribute("position",new Ji(T,3)),this.setAttribute("normal",new Ji(w,3)),this.setAttribute("uv",new Ji(x,2))}copy(n){return super.copy(n),this.parameters=Object.assign({},n.parameters),this}static fromJSON(n){return new wu(n.width,n.height,n.widthSegments,n.heightSegments)}}class Vp extends bi{constructor(n=.5,a=1,s=32,c=1,f=0,h=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:n,outerRadius:a,thetaSegments:s,phiSegments:c,thetaStart:f,thetaLength:h},s=Math.max(3,s),c=Math.max(1,c);const d=[],p=[],v=[],S=[];let m=n;const M=(a-n)/c,b=new ce,T=new kt;for(let w=0;w<=c;w++){for(let x=0;x<=s;x++){const y=f+x/s*h;b.x=m*Math.cos(y),b.y=m*Math.sin(y),p.push(b.x,b.y,b.z),v.push(0,0,1),T.x=(b.x/a+1)/2,T.y=(b.y/a+1)/2,S.push(T.x,T.y)}m+=M}for(let w=0;w<c;w++){const x=w*(s+1);for(let y=0;y<s;y++){const C=y+x,O=C,N=C+s+1,j=C+s+2,H=C+1;d.push(O,N,H),d.push(N,j,H)}}this.setIndex(d),this.setAttribute("position",new Ji(p,3)),this.setAttribute("normal",new Ji(v,3)),this.setAttribute("uv",new Ji(S,2))}copy(n){return super.copy(n),this.parameters=Object.assign({},n.parameters),this}static fromJSON(n){return new Vp(n.innerRadius,n.outerRadius,n.thetaSegments,n.phiSegments,n.thetaStart,n.thetaLength)}}class RE extends xl{constructor(n){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Fb,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(n)}copy(n){return super.copy(n),this.depthPacking=n.depthPacking,this.map=n.map,this.alphaMap=n.alphaMap,this.displacementMap=n.displacementMap,this.displacementScale=n.displacementScale,this.displacementBias=n.displacementBias,this.wireframe=n.wireframe,this.wireframeLinewidth=n.wireframeLinewidth,this}}class wE extends xl{constructor(n){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(n)}copy(n){return super.copy(n),this.map=n.map,this.alphaMap=n.alphaMap,this.displacementMap=n.displacementMap,this.displacementScale=n.displacementScale,this.displacementBias=n.displacementBias,this}}class DE extends qx{constructor(n=-1,a=1,s=1,c=-1,f=.1,h=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=n,this.right=a,this.top=s,this.bottom=c,this.near=f,this.far=h,this.updateProjectionMatrix()}copy(n,a){return super.copy(n,a),this.left=n.left,this.right=n.right,this.top=n.top,this.bottom=n.bottom,this.near=n.near,this.far=n.far,this.zoom=n.zoom,this.view=n.view===null?null:Object.assign({},n.view),this}setViewOffset(n,a,s,c,f,h){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=n,this.view.fullHeight=a,this.view.offsetX=s,this.view.offsetY=c,this.view.width=f,this.view.height=h,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const n=(this.right-this.left)/(2*this.zoom),a=(this.top-this.bottom)/(2*this.zoom),s=(this.right+this.left)/2,c=(this.top+this.bottom)/2;let f=s-n,h=s+n,d=c+a,p=c-a;if(this.view!==null&&this.view.enabled){const v=(this.right-this.left)/this.view.fullWidth/this.zoom,S=(this.top-this.bottom)/this.view.fullHeight/this.zoom;f+=v*this.view.offsetX,h=f+v*this.view.width,d-=S*this.view.offsetY,p=d-S*this.view.height}this.projectionMatrix.makeOrthographic(f,h,d,p,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(n){const a=super.toJSON(n);return a.object.zoom=this.zoom,a.object.left=this.left,a.object.right=this.right,a.object.top=this.top,a.object.bottom=this.bottom,a.object.near=this.near,a.object.far=this.far,this.view!==null&&(a.object.view=Object.assign({},this.view)),a}}class UE extends Mi{constructor(n=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=n}}class NE{constructor(n=!0){this.autoStart=n,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1}start(){this.startTime=O_(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let n=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){const a=O_();n=(a-this.oldTime)/1e3,this.oldTime=a,this.elapsedTime+=n}return n}}function O_(){return performance.now()}function z_(o,n,a,s){const c=LE(s);switch(a){case Lx:return o*n;case zx:return o*n/c.components*c.byteLength;case Ip:return o*n/c.components*c.byteLength;case Px:return o*n*2/c.components*c.byteLength;case Bp:return o*n*2/c.components*c.byteLength;case Ox:return o*n*3/c.components*c.byteLength;case Oi:return o*n*4/c.components*c.byteLength;case Fp:return o*n*4/c.components*c.byteLength;case gu:case vu:return Math.floor((o+3)/4)*Math.floor((n+3)/4)*8;case _u:case xu:return Math.floor((o+3)/4)*Math.floor((n+3)/4)*16;case ip:case rp:return Math.max(o,16)*Math.max(n,8)/4;case np:case ap:return Math.max(o,8)*Math.max(n,8)/2;case sp:case op:return Math.floor((o+3)/4)*Math.floor((n+3)/4)*8;case lp:return Math.floor((o+3)/4)*Math.floor((n+3)/4)*16;case cp:return Math.floor((o+3)/4)*Math.floor((n+3)/4)*16;case up:return Math.floor((o+4)/5)*Math.floor((n+3)/4)*16;case fp:return Math.floor((o+4)/5)*Math.floor((n+4)/5)*16;case dp:return Math.floor((o+5)/6)*Math.floor((n+4)/5)*16;case hp:return Math.floor((o+5)/6)*Math.floor((n+5)/6)*16;case pp:return Math.floor((o+7)/8)*Math.floor((n+4)/5)*16;case mp:return Math.floor((o+7)/8)*Math.floor((n+5)/6)*16;case gp:return Math.floor((o+7)/8)*Math.floor((n+7)/8)*16;case vp:return Math.floor((o+9)/10)*Math.floor((n+4)/5)*16;case _p:return Math.floor((o+9)/10)*Math.floor((n+5)/6)*16;case xp:return Math.floor((o+9)/10)*Math.floor((n+7)/8)*16;case yp:return Math.floor((o+9)/10)*Math.floor((n+9)/10)*16;case Sp:return Math.floor((o+11)/12)*Math.floor((n+9)/10)*16;case Mp:return Math.floor((o+11)/12)*Math.floor((n+11)/12)*16;case yu:case bp:case Ep:return Math.ceil(o/4)*Math.ceil(n/4)*16;case Ix:case Tp:return Math.ceil(o/4)*Math.ceil(n/4)*8;case Ap:case Cp:return Math.ceil(o/4)*Math.ceil(n/4)*16}throw new Error(`Unable to determine texture byte length for ${a} format.`)}function LE(o){switch(o){case Aa:case Dx:return{byteLength:1,components:1};case fl:case Ux:case ml:return{byteLength:2,components:1};case zp:case Pp:return{byteLength:2,components:4};case Yr:case Op:case ba:return{byteLength:4,components:1};case Nx:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${o}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Lp}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Lp);/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function Qx(){let o=null,n=!1,a=null,s=null;function c(f,h){a(f,h),s=o.requestAnimationFrame(c)}return{start:function(){n!==!0&&a!==null&&(s=o.requestAnimationFrame(c),n=!0)},stop:function(){o.cancelAnimationFrame(s),n=!1},setAnimationLoop:function(f){a=f},setContext:function(f){o=f}}}function OE(o){const n=new WeakMap;function a(d,p){const v=d.array,S=d.usage,m=v.byteLength,M=o.createBuffer();o.bindBuffer(p,M),o.bufferData(p,v,S),d.onUploadCallback();let b;if(v instanceof Float32Array)b=o.FLOAT;else if(v instanceof Uint16Array)d.isFloat16BufferAttribute?b=o.HALF_FLOAT:b=o.UNSIGNED_SHORT;else if(v instanceof Int16Array)b=o.SHORT;else if(v instanceof Uint32Array)b=o.UNSIGNED_INT;else if(v instanceof Int32Array)b=o.INT;else if(v instanceof Int8Array)b=o.BYTE;else if(v instanceof Uint8Array)b=o.UNSIGNED_BYTE;else if(v instanceof Uint8ClampedArray)b=o.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+v);return{buffer:M,type:b,bytesPerElement:v.BYTES_PER_ELEMENT,version:d.version,size:m}}function s(d,p,v){const S=p.array,m=p.updateRanges;if(o.bindBuffer(v,d),m.length===0)o.bufferSubData(v,0,S);else{m.sort((b,T)=>b.start-T.start);let M=0;for(let b=1;b<m.length;b++){const T=m[M],w=m[b];w.start<=T.start+T.count+1?T.count=Math.max(T.count,w.start+w.count-T.start):(++M,m[M]=w)}m.length=M+1;for(let b=0,T=m.length;b<T;b++){const w=m[b];o.bufferSubData(v,w.start*S.BYTES_PER_ELEMENT,S,w.start,w.count)}p.clearUpdateRanges()}p.onUploadCallback()}function c(d){return d.isInterleavedBufferAttribute&&(d=d.data),n.get(d)}function f(d){d.isInterleavedBufferAttribute&&(d=d.data);const p=n.get(d);p&&(o.deleteBuffer(p.buffer),n.delete(d))}function h(d,p){if(d.isInterleavedBufferAttribute&&(d=d.data),d.isGLBufferAttribute){const S=n.get(d);(!S||S.version<d.version)&&n.set(d,{buffer:d.buffer,type:d.type,bytesPerElement:d.elementSize,version:d.version});return}const v=n.get(d);if(v===void 0)n.set(d,a(d,p));else if(v.version<d.version){if(v.size!==d.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");s(v.buffer,d,p),v.version=d.version}}return{get:c,remove:f,update:h}}var zE=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,PE=`#ifdef USE_ALPHAHASH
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
#endif`,IE=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,BE=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,FE=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,HE=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,GE=`#ifdef USE_AOMAP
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
#endif`,VE=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,jE=`#ifdef USE_BATCHING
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
#endif`,kE=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,XE=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,WE=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,qE=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,YE=`#ifdef USE_IRIDESCENCE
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
#endif`,ZE=`#ifdef USE_BUMPMAP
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
#endif`,KE=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,QE=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,JE=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,$E=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,eT=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,tT=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,nT=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,iT=`#if defined( USE_COLOR_ALPHA )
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
#endif`,aT=`#define PI 3.141592653589793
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
} // validated`,rT=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,sT=`vec3 transformedNormal = objectNormal;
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
#endif`,oT=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,lT=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,cT=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,uT=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,fT="gl_FragColor = linearToOutputTexel( gl_FragColor );",dT=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,hT=`#ifdef USE_ENVMAP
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
#endif`,pT=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,mT=`#ifdef USE_ENVMAP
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
#endif`,gT=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,vT=`#ifdef USE_ENVMAP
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
#endif`,_T=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,xT=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,yT=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,ST=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,MT=`#ifdef USE_GRADIENTMAP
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
}`,bT=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,ET=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,TT=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,AT=`uniform bool receiveShadow;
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
#endif`,CT=`#ifdef USE_ENVMAP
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
#endif`,RT=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,wT=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,DT=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,UT=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,NT=`PhysicalMaterial material;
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
#endif`,LT=`struct PhysicalMaterial {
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
}`,OT=`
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
#endif`,zT=`#if defined( RE_IndirectDiffuse )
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
#endif`,PT=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,IT=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,BT=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,FT=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,HT=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,GT=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,VT=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,jT=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,kT=`#if defined( USE_POINTS_UV )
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
#endif`,XT=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,WT=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,qT=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,YT=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,ZT=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,KT=`#ifdef USE_MORPHTARGETS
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
#endif`,QT=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,JT=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,$T=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,e2=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,t2=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,n2=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,i2=`#ifdef USE_NORMALMAP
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
#endif`,a2=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,r2=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,s2=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,o2=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,l2=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,c2=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,u2=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,f2=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,d2=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,h2=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,p2=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,m2=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,g2=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,v2=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,_2=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,x2=`float getShadowMask() {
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
}`,y2=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,S2=`#ifdef USE_SKINNING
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
#endif`,M2=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,b2=`#ifdef USE_SKINNING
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
#endif`,E2=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,T2=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,A2=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,C2=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,R2=`#ifdef USE_TRANSMISSION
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
#endif`,w2=`#ifdef USE_TRANSMISSION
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
#endif`,D2=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,U2=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,N2=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,L2=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const O2=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,z2=`uniform sampler2D t2D;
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
}`,P2=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,I2=`#ifdef ENVMAP_TYPE_CUBE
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
}`,B2=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,F2=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,H2=`#include <common>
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
}`,G2=`#if DEPTH_PACKING == 3200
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
}`,V2=`#define DISTANCE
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
}`,j2=`#define DISTANCE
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
}`,k2=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,X2=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,W2=`uniform float scale;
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
}`,q2=`uniform vec3 diffuse;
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
}`,Y2=`#include <common>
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
}`,Z2=`uniform vec3 diffuse;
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
}`,K2=`#define LAMBERT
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
}`,Q2=`#define LAMBERT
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
}`,J2=`#define MATCAP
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
}`,$2=`#define MATCAP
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
}`,eA=`#define NORMAL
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
}`,tA=`#define NORMAL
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
}`,nA=`#define PHONG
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
}`,iA=`#define PHONG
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
}`,aA=`#define STANDARD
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
}`,rA=`#define STANDARD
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
}`,sA=`#define TOON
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
}`,oA=`#define TOON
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
}`,lA=`uniform float size;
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
}`,cA=`uniform vec3 diffuse;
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
}`,uA=`#include <common>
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
}`,fA=`uniform vec3 color;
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
}`,dA=`uniform float rotation;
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
}`,hA=`uniform vec3 diffuse;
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
}`,gt={alphahash_fragment:zE,alphahash_pars_fragment:PE,alphamap_fragment:IE,alphamap_pars_fragment:BE,alphatest_fragment:FE,alphatest_pars_fragment:HE,aomap_fragment:GE,aomap_pars_fragment:VE,batching_pars_vertex:jE,batching_vertex:kE,begin_vertex:XE,beginnormal_vertex:WE,bsdfs:qE,iridescence_fragment:YE,bumpmap_pars_fragment:ZE,clipping_planes_fragment:KE,clipping_planes_pars_fragment:QE,clipping_planes_pars_vertex:JE,clipping_planes_vertex:$E,color_fragment:eT,color_pars_fragment:tT,color_pars_vertex:nT,color_vertex:iT,common:aT,cube_uv_reflection_fragment:rT,defaultnormal_vertex:sT,displacementmap_pars_vertex:oT,displacementmap_vertex:lT,emissivemap_fragment:cT,emissivemap_pars_fragment:uT,colorspace_fragment:fT,colorspace_pars_fragment:dT,envmap_fragment:hT,envmap_common_pars_fragment:pT,envmap_pars_fragment:mT,envmap_pars_vertex:gT,envmap_physical_pars_fragment:CT,envmap_vertex:vT,fog_vertex:_T,fog_pars_vertex:xT,fog_fragment:yT,fog_pars_fragment:ST,gradientmap_pars_fragment:MT,lightmap_pars_fragment:bT,lights_lambert_fragment:ET,lights_lambert_pars_fragment:TT,lights_pars_begin:AT,lights_toon_fragment:RT,lights_toon_pars_fragment:wT,lights_phong_fragment:DT,lights_phong_pars_fragment:UT,lights_physical_fragment:NT,lights_physical_pars_fragment:LT,lights_fragment_begin:OT,lights_fragment_maps:zT,lights_fragment_end:PT,logdepthbuf_fragment:IT,logdepthbuf_pars_fragment:BT,logdepthbuf_pars_vertex:FT,logdepthbuf_vertex:HT,map_fragment:GT,map_pars_fragment:VT,map_particle_fragment:jT,map_particle_pars_fragment:kT,metalnessmap_fragment:XT,metalnessmap_pars_fragment:WT,morphinstance_vertex:qT,morphcolor_vertex:YT,morphnormal_vertex:ZT,morphtarget_pars_vertex:KT,morphtarget_vertex:QT,normal_fragment_begin:JT,normal_fragment_maps:$T,normal_pars_fragment:e2,normal_pars_vertex:t2,normal_vertex:n2,normalmap_pars_fragment:i2,clearcoat_normal_fragment_begin:a2,clearcoat_normal_fragment_maps:r2,clearcoat_pars_fragment:s2,iridescence_pars_fragment:o2,opaque_fragment:l2,packing:c2,premultiplied_alpha_fragment:u2,project_vertex:f2,dithering_fragment:d2,dithering_pars_fragment:h2,roughnessmap_fragment:p2,roughnessmap_pars_fragment:m2,shadowmap_pars_fragment:g2,shadowmap_pars_vertex:v2,shadowmap_vertex:_2,shadowmask_pars_fragment:x2,skinbase_vertex:y2,skinning_pars_vertex:S2,skinning_vertex:M2,skinnormal_vertex:b2,specularmap_fragment:E2,specularmap_pars_fragment:T2,tonemapping_fragment:A2,tonemapping_pars_fragment:C2,transmission_fragment:R2,transmission_pars_fragment:w2,uv_pars_fragment:D2,uv_pars_vertex:U2,uv_vertex:N2,worldpos_vertex:L2,background_vert:O2,background_frag:z2,backgroundCube_vert:P2,backgroundCube_frag:I2,cube_vert:B2,cube_frag:F2,depth_vert:H2,depth_frag:G2,distanceRGBA_vert:V2,distanceRGBA_frag:j2,equirect_vert:k2,equirect_frag:X2,linedashed_vert:W2,linedashed_frag:q2,meshbasic_vert:Y2,meshbasic_frag:Z2,meshlambert_vert:K2,meshlambert_frag:Q2,meshmatcap_vert:J2,meshmatcap_frag:$2,meshnormal_vert:eA,meshnormal_frag:tA,meshphong_vert:nA,meshphong_frag:iA,meshphysical_vert:aA,meshphysical_frag:rA,meshtoon_vert:sA,meshtoon_frag:oA,points_vert:lA,points_frag:cA,shadow_vert:uA,shadow_frag:fA,sprite_vert:dA,sprite_frag:hA},Ie={common:{diffuse:{value:new zt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new mt},alphaMap:{value:null},alphaMapTransform:{value:new mt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new mt}},envmap:{envMap:{value:null},envMapRotation:{value:new mt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new mt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new mt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new mt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new mt},normalScale:{value:new kt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new mt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new mt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new mt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new mt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new zt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new zt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new mt},alphaTest:{value:0},uvTransform:{value:new mt}},sprite:{diffuse:{value:new zt(16777215)},opacity:{value:1},center:{value:new kt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new mt},alphaMap:{value:null},alphaMapTransform:{value:new mt},alphaTest:{value:0}}},Yi={basic:{uniforms:jn([Ie.common,Ie.specularmap,Ie.envmap,Ie.aomap,Ie.lightmap,Ie.fog]),vertexShader:gt.meshbasic_vert,fragmentShader:gt.meshbasic_frag},lambert:{uniforms:jn([Ie.common,Ie.specularmap,Ie.envmap,Ie.aomap,Ie.lightmap,Ie.emissivemap,Ie.bumpmap,Ie.normalmap,Ie.displacementmap,Ie.fog,Ie.lights,{emissive:{value:new zt(0)}}]),vertexShader:gt.meshlambert_vert,fragmentShader:gt.meshlambert_frag},phong:{uniforms:jn([Ie.common,Ie.specularmap,Ie.envmap,Ie.aomap,Ie.lightmap,Ie.emissivemap,Ie.bumpmap,Ie.normalmap,Ie.displacementmap,Ie.fog,Ie.lights,{emissive:{value:new zt(0)},specular:{value:new zt(1118481)},shininess:{value:30}}]),vertexShader:gt.meshphong_vert,fragmentShader:gt.meshphong_frag},standard:{uniforms:jn([Ie.common,Ie.envmap,Ie.aomap,Ie.lightmap,Ie.emissivemap,Ie.bumpmap,Ie.normalmap,Ie.displacementmap,Ie.roughnessmap,Ie.metalnessmap,Ie.fog,Ie.lights,{emissive:{value:new zt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:gt.meshphysical_vert,fragmentShader:gt.meshphysical_frag},toon:{uniforms:jn([Ie.common,Ie.aomap,Ie.lightmap,Ie.emissivemap,Ie.bumpmap,Ie.normalmap,Ie.displacementmap,Ie.gradientmap,Ie.fog,Ie.lights,{emissive:{value:new zt(0)}}]),vertexShader:gt.meshtoon_vert,fragmentShader:gt.meshtoon_frag},matcap:{uniforms:jn([Ie.common,Ie.bumpmap,Ie.normalmap,Ie.displacementmap,Ie.fog,{matcap:{value:null}}]),vertexShader:gt.meshmatcap_vert,fragmentShader:gt.meshmatcap_frag},points:{uniforms:jn([Ie.points,Ie.fog]),vertexShader:gt.points_vert,fragmentShader:gt.points_frag},dashed:{uniforms:jn([Ie.common,Ie.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:gt.linedashed_vert,fragmentShader:gt.linedashed_frag},depth:{uniforms:jn([Ie.common,Ie.displacementmap]),vertexShader:gt.depth_vert,fragmentShader:gt.depth_frag},normal:{uniforms:jn([Ie.common,Ie.bumpmap,Ie.normalmap,Ie.displacementmap,{opacity:{value:1}}]),vertexShader:gt.meshnormal_vert,fragmentShader:gt.meshnormal_frag},sprite:{uniforms:jn([Ie.sprite,Ie.fog]),vertexShader:gt.sprite_vert,fragmentShader:gt.sprite_frag},background:{uniforms:{uvTransform:{value:new mt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:gt.background_vert,fragmentShader:gt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new mt}},vertexShader:gt.backgroundCube_vert,fragmentShader:gt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:gt.cube_vert,fragmentShader:gt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:gt.equirect_vert,fragmentShader:gt.equirect_frag},distanceRGBA:{uniforms:jn([Ie.common,Ie.displacementmap,{referencePosition:{value:new ce},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:gt.distanceRGBA_vert,fragmentShader:gt.distanceRGBA_frag},shadow:{uniforms:jn([Ie.lights,Ie.fog,{color:{value:new zt(0)},opacity:{value:1}}]),vertexShader:gt.shadow_vert,fragmentShader:gt.shadow_frag}};Yi.physical={uniforms:jn([Yi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new mt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new mt},clearcoatNormalScale:{value:new kt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new mt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new mt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new mt},sheen:{value:0},sheenColor:{value:new zt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new mt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new mt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new mt},transmissionSamplerSize:{value:new kt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new mt},attenuationDistance:{value:0},attenuationColor:{value:new zt(0)},specularColor:{value:new zt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new mt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new mt},anisotropyVector:{value:new kt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new mt}}]),vertexShader:gt.meshphysical_vert,fragmentShader:gt.meshphysical_frag};const du={r:0,b:0,g:0},Hr=new Ca,pA=new ln;function mA(o,n,a,s,c,f,h){const d=new zt(0);let p=f===!0?0:1,v,S,m=null,M=0,b=null;function T(O){let N=O.isScene===!0?O.background:null;return N&&N.isTexture&&(N=(O.backgroundBlurriness>0?a:n).get(N)),N}function w(O){let N=!1;const j=T(O);j===null?y(d,p):j&&j.isColor&&(y(j,1),N=!0);const H=o.xr.getEnvironmentBlendMode();H==="additive"?s.buffers.color.setClear(0,0,0,1,h):H==="alpha-blend"&&s.buffers.color.setClear(0,0,0,0,h),(o.autoClear||N)&&(s.buffers.depth.setTest(!0),s.buffers.depth.setMask(!0),s.buffers.color.setMask(!0),o.clear(o.autoClearColor,o.autoClearDepth,o.autoClearStencil))}function x(O,N){const j=T(N);j&&(j.isCubeTexture||j.mapping===Cu)?(S===void 0&&(S=new Qi(new yl(1,1,1),new dr({name:"BackgroundCubeMaterial",uniforms:ao(Yi.backgroundCube.uniforms),vertexShader:Yi.backgroundCube.vertexShader,fragmentShader:Yi.backgroundCube.fragmentShader,side:Qn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),S.geometry.deleteAttribute("normal"),S.geometry.deleteAttribute("uv"),S.onBeforeRender=function(H,B,X){this.matrixWorld.copyPosition(X.matrixWorld)},Object.defineProperty(S.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),c.update(S)),Hr.copy(N.backgroundRotation),Hr.x*=-1,Hr.y*=-1,Hr.z*=-1,j.isCubeTexture&&j.isRenderTargetTexture===!1&&(Hr.y*=-1,Hr.z*=-1),S.material.uniforms.envMap.value=j,S.material.uniforms.flipEnvMap.value=j.isCubeTexture&&j.isRenderTargetTexture===!1?-1:1,S.material.uniforms.backgroundBlurriness.value=N.backgroundBlurriness,S.material.uniforms.backgroundIntensity.value=N.backgroundIntensity,S.material.uniforms.backgroundRotation.value.setFromMatrix4(pA.makeRotationFromEuler(Hr)),S.material.toneMapped=Ot.getTransfer(j.colorSpace)!==jt,(m!==j||M!==j.version||b!==o.toneMapping)&&(S.material.needsUpdate=!0,m=j,M=j.version,b=o.toneMapping),S.layers.enableAll(),O.unshift(S,S.geometry,S.material,0,0,null)):j&&j.isTexture&&(v===void 0&&(v=new Qi(new wu(2,2),new dr({name:"BackgroundMaterial",uniforms:ao(Yi.background.uniforms),vertexShader:Yi.background.vertexShader,fragmentShader:Yi.background.fragmentShader,side:fr,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),v.geometry.deleteAttribute("normal"),Object.defineProperty(v.material,"map",{get:function(){return this.uniforms.t2D.value}}),c.update(v)),v.material.uniforms.t2D.value=j,v.material.uniforms.backgroundIntensity.value=N.backgroundIntensity,v.material.toneMapped=Ot.getTransfer(j.colorSpace)!==jt,j.matrixAutoUpdate===!0&&j.updateMatrix(),v.material.uniforms.uvTransform.value.copy(j.matrix),(m!==j||M!==j.version||b!==o.toneMapping)&&(v.material.needsUpdate=!0,m=j,M=j.version,b=o.toneMapping),v.layers.enableAll(),O.unshift(v,v.geometry,v.material,0,0,null))}function y(O,N){O.getRGB(du,Wx(o)),s.buffers.color.setClear(du.r,du.g,du.b,N,h)}function C(){S!==void 0&&(S.geometry.dispose(),S.material.dispose(),S=void 0),v!==void 0&&(v.geometry.dispose(),v.material.dispose(),v=void 0)}return{getClearColor:function(){return d},setClearColor:function(O,N=1){d.set(O),p=N,y(d,p)},getClearAlpha:function(){return p},setClearAlpha:function(O){p=O,y(d,p)},render:w,addToRenderList:x,dispose:C}}function gA(o,n){const a=o.getParameter(o.MAX_VERTEX_ATTRIBS),s={},c=M(null);let f=c,h=!1;function d(U,V,fe,oe,ye){let pe=!1;const W=m(oe,fe,V);f!==W&&(f=W,v(f.object)),pe=b(U,oe,fe,ye),pe&&T(U,oe,fe,ye),ye!==null&&n.update(ye,o.ELEMENT_ARRAY_BUFFER),(pe||h)&&(h=!1,N(U,V,fe,oe),ye!==null&&o.bindBuffer(o.ELEMENT_ARRAY_BUFFER,n.get(ye).buffer))}function p(){return o.createVertexArray()}function v(U){return o.bindVertexArray(U)}function S(U){return o.deleteVertexArray(U)}function m(U,V,fe){const oe=fe.wireframe===!0;let ye=s[U.id];ye===void 0&&(ye={},s[U.id]=ye);let pe=ye[V.id];pe===void 0&&(pe={},ye[V.id]=pe);let W=pe[oe];return W===void 0&&(W=M(p()),pe[oe]=W),W}function M(U){const V=[],fe=[],oe=[];for(let ye=0;ye<a;ye++)V[ye]=0,fe[ye]=0,oe[ye]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:V,enabledAttributes:fe,attributeDivisors:oe,object:U,attributes:{},index:null}}function b(U,V,fe,oe){const ye=f.attributes,pe=V.attributes;let W=0;const re=fe.getAttributes();for(const Q in re)if(re[Q].location>=0){const Se=ye[Q];let Pe=pe[Q];if(Pe===void 0&&(Q==="instanceMatrix"&&U.instanceMatrix&&(Pe=U.instanceMatrix),Q==="instanceColor"&&U.instanceColor&&(Pe=U.instanceColor)),Se===void 0||Se.attribute!==Pe||Pe&&Se.data!==Pe.data)return!0;W++}return f.attributesNum!==W||f.index!==oe}function T(U,V,fe,oe){const ye={},pe=V.attributes;let W=0;const re=fe.getAttributes();for(const Q in re)if(re[Q].location>=0){let Se=pe[Q];Se===void 0&&(Q==="instanceMatrix"&&U.instanceMatrix&&(Se=U.instanceMatrix),Q==="instanceColor"&&U.instanceColor&&(Se=U.instanceColor));const Pe={};Pe.attribute=Se,Se&&Se.data&&(Pe.data=Se.data),ye[Q]=Pe,W++}f.attributes=ye,f.attributesNum=W,f.index=oe}function w(){const U=f.newAttributes;for(let V=0,fe=U.length;V<fe;V++)U[V]=0}function x(U){y(U,0)}function y(U,V){const fe=f.newAttributes,oe=f.enabledAttributes,ye=f.attributeDivisors;fe[U]=1,oe[U]===0&&(o.enableVertexAttribArray(U),oe[U]=1),ye[U]!==V&&(o.vertexAttribDivisor(U,V),ye[U]=V)}function C(){const U=f.newAttributes,V=f.enabledAttributes;for(let fe=0,oe=V.length;fe<oe;fe++)V[fe]!==U[fe]&&(o.disableVertexAttribArray(fe),V[fe]=0)}function O(U,V,fe,oe,ye,pe,W){W===!0?o.vertexAttribIPointer(U,V,fe,ye,pe):o.vertexAttribPointer(U,V,fe,oe,ye,pe)}function N(U,V,fe,oe){w();const ye=oe.attributes,pe=fe.getAttributes(),W=V.defaultAttributeValues;for(const re in pe){const Q=pe[re];if(Q.location>=0){let de=ye[re];if(de===void 0&&(re==="instanceMatrix"&&U.instanceMatrix&&(de=U.instanceMatrix),re==="instanceColor"&&U.instanceColor&&(de=U.instanceColor)),de!==void 0){const Se=de.normalized,Pe=de.itemSize,tt=n.get(de);if(tt===void 0)continue;const ft=tt.buffer,D=tt.type,Z=tt.bytesPerElement,ve=D===o.INT||D===o.UNSIGNED_INT||de.gpuType===Op;if(de.isInterleavedBufferAttribute){const ue=de.data,Ce=ue.stride,be=de.offset;if(ue.isInstancedInterleavedBuffer){for(let Ae=0;Ae<Q.locationSize;Ae++)y(Q.location+Ae,ue.meshPerAttribute);U.isInstancedMesh!==!0&&oe._maxInstanceCount===void 0&&(oe._maxInstanceCount=ue.meshPerAttribute*ue.count)}else for(let Ae=0;Ae<Q.locationSize;Ae++)x(Q.location+Ae);o.bindBuffer(o.ARRAY_BUFFER,ft);for(let Ae=0;Ae<Q.locationSize;Ae++)O(Q.location+Ae,Pe/Q.locationSize,D,Se,Ce*Z,(be+Pe/Q.locationSize*Ae)*Z,ve)}else{if(de.isInstancedBufferAttribute){for(let ue=0;ue<Q.locationSize;ue++)y(Q.location+ue,de.meshPerAttribute);U.isInstancedMesh!==!0&&oe._maxInstanceCount===void 0&&(oe._maxInstanceCount=de.meshPerAttribute*de.count)}else for(let ue=0;ue<Q.locationSize;ue++)x(Q.location+ue);o.bindBuffer(o.ARRAY_BUFFER,ft);for(let ue=0;ue<Q.locationSize;ue++)O(Q.location+ue,Pe/Q.locationSize,D,Se,Pe*Z,Pe/Q.locationSize*ue*Z,ve)}}else if(W!==void 0){const Se=W[re];if(Se!==void 0)switch(Se.length){case 2:o.vertexAttrib2fv(Q.location,Se);break;case 3:o.vertexAttrib3fv(Q.location,Se);break;case 4:o.vertexAttrib4fv(Q.location,Se);break;default:o.vertexAttrib1fv(Q.location,Se)}}}}C()}function j(){X();for(const U in s){const V=s[U];for(const fe in V){const oe=V[fe];for(const ye in oe)S(oe[ye].object),delete oe[ye];delete V[fe]}delete s[U]}}function H(U){if(s[U.id]===void 0)return;const V=s[U.id];for(const fe in V){const oe=V[fe];for(const ye in oe)S(oe[ye].object),delete oe[ye];delete V[fe]}delete s[U.id]}function B(U){for(const V in s){const fe=s[V];if(fe[U.id]===void 0)continue;const oe=fe[U.id];for(const ye in oe)S(oe[ye].object),delete oe[ye];delete fe[U.id]}}function X(){z(),h=!0,f!==c&&(f=c,v(f.object))}function z(){c.geometry=null,c.program=null,c.wireframe=!1}return{setup:d,reset:X,resetDefaultState:z,dispose:j,releaseStatesOfGeometry:H,releaseStatesOfProgram:B,initAttributes:w,enableAttribute:x,disableUnusedAttributes:C}}function vA(o,n,a){let s;function c(v){s=v}function f(v,S){o.drawArrays(s,v,S),a.update(S,s,1)}function h(v,S,m){m!==0&&(o.drawArraysInstanced(s,v,S,m),a.update(S,s,m))}function d(v,S,m){if(m===0)return;n.get("WEBGL_multi_draw").multiDrawArraysWEBGL(s,v,0,S,0,m);let b=0;for(let T=0;T<m;T++)b+=S[T];a.update(b,s,1)}function p(v,S,m,M){if(m===0)return;const b=n.get("WEBGL_multi_draw");if(b===null)for(let T=0;T<v.length;T++)h(v[T],S[T],M[T]);else{b.multiDrawArraysInstancedWEBGL(s,v,0,S,0,M,0,m);let T=0;for(let w=0;w<m;w++)T+=S[w]*M[w];a.update(T,s,1)}}this.setMode=c,this.render=f,this.renderInstances=h,this.renderMultiDraw=d,this.renderMultiDrawInstances=p}function _A(o,n,a,s){let c;function f(){if(c!==void 0)return c;if(n.has("EXT_texture_filter_anisotropic")===!0){const B=n.get("EXT_texture_filter_anisotropic");c=o.getParameter(B.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else c=0;return c}function h(B){return!(B!==Oi&&s.convert(B)!==o.getParameter(o.IMPLEMENTATION_COLOR_READ_FORMAT))}function d(B){const X=B===ml&&(n.has("EXT_color_buffer_half_float")||n.has("EXT_color_buffer_float"));return!(B!==Aa&&s.convert(B)!==o.getParameter(o.IMPLEMENTATION_COLOR_READ_TYPE)&&B!==ba&&!X)}function p(B){if(B==="highp"){if(o.getShaderPrecisionFormat(o.VERTEX_SHADER,o.HIGH_FLOAT).precision>0&&o.getShaderPrecisionFormat(o.FRAGMENT_SHADER,o.HIGH_FLOAT).precision>0)return"highp";B="mediump"}return B==="mediump"&&o.getShaderPrecisionFormat(o.VERTEX_SHADER,o.MEDIUM_FLOAT).precision>0&&o.getShaderPrecisionFormat(o.FRAGMENT_SHADER,o.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let v=a.precision!==void 0?a.precision:"highp";const S=p(v);S!==v&&(console.warn("THREE.WebGLRenderer:",v,"not supported, using",S,"instead."),v=S);const m=a.logarithmicDepthBuffer===!0,M=a.reverseDepthBuffer===!0&&n.has("EXT_clip_control"),b=o.getParameter(o.MAX_TEXTURE_IMAGE_UNITS),T=o.getParameter(o.MAX_VERTEX_TEXTURE_IMAGE_UNITS),w=o.getParameter(o.MAX_TEXTURE_SIZE),x=o.getParameter(o.MAX_CUBE_MAP_TEXTURE_SIZE),y=o.getParameter(o.MAX_VERTEX_ATTRIBS),C=o.getParameter(o.MAX_VERTEX_UNIFORM_VECTORS),O=o.getParameter(o.MAX_VARYING_VECTORS),N=o.getParameter(o.MAX_FRAGMENT_UNIFORM_VECTORS),j=T>0,H=o.getParameter(o.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:f,getMaxPrecision:p,textureFormatReadable:h,textureTypeReadable:d,precision:v,logarithmicDepthBuffer:m,reverseDepthBuffer:M,maxTextures:b,maxVertexTextures:T,maxTextureSize:w,maxCubemapSize:x,maxAttributes:y,maxVertexUniforms:C,maxVaryings:O,maxFragmentUniforms:N,vertexTextures:j,maxSamples:H}}function xA(o){const n=this;let a=null,s=0,c=!1,f=!1;const h=new Vr,d=new mt,p={value:null,needsUpdate:!1};this.uniform=p,this.numPlanes=0,this.numIntersection=0,this.init=function(m,M){const b=m.length!==0||M||s!==0||c;return c=M,s=m.length,b},this.beginShadows=function(){f=!0,S(null)},this.endShadows=function(){f=!1},this.setGlobalState=function(m,M){a=S(m,M,0)},this.setState=function(m,M,b){const T=m.clippingPlanes,w=m.clipIntersection,x=m.clipShadows,y=o.get(m);if(!c||T===null||T.length===0||f&&!x)f?S(null):v();else{const C=f?0:s,O=C*4;let N=y.clippingState||null;p.value=N,N=S(T,M,O,b);for(let j=0;j!==O;++j)N[j]=a[j];y.clippingState=N,this.numIntersection=w?this.numPlanes:0,this.numPlanes+=C}};function v(){p.value!==a&&(p.value=a,p.needsUpdate=s>0),n.numPlanes=s,n.numIntersection=0}function S(m,M,b,T){const w=m!==null?m.length:0;let x=null;if(w!==0){if(x=p.value,T!==!0||x===null){const y=b+w*4,C=M.matrixWorldInverse;d.getNormalMatrix(C),(x===null||x.length<y)&&(x=new Float32Array(y));for(let O=0,N=b;O!==w;++O,N+=4)h.copy(m[O]).applyMatrix4(C,d),h.normal.toArray(x,N),x[N+3]=h.constant}p.value=x,p.needsUpdate=!0}return n.numPlanes=w,n.numIntersection=0,x}}function yA(o){let n=new WeakMap;function a(h,d){return d===Jh?h.mapping=to:d===$h&&(h.mapping=no),h}function s(h){if(h&&h.isTexture){const d=h.mapping;if(d===Jh||d===$h)if(n.has(h)){const p=n.get(h).texture;return a(p,h.mapping)}else{const p=h.image;if(p&&p.height>0){const v=new bE(p.height);return v.fromEquirectangularTexture(o,h),n.set(h,v),h.addEventListener("dispose",c),a(v.texture,h.mapping)}else return null}}return h}function c(h){const d=h.target;d.removeEventListener("dispose",c);const p=n.get(d);p!==void 0&&(n.delete(d),p.dispose())}function f(){n=new WeakMap}return{get:s,dispose:f}}const Ks=4,P_=[.125,.215,.35,.446,.526,.582],Xr=20,zh=new DE,I_=new zt;let Ph=null,Ih=0,Bh=0,Fh=!1;const jr=(1+Math.sqrt(5))/2,Zs=1/jr,B_=[new ce(-jr,Zs,0),new ce(jr,Zs,0),new ce(-Zs,0,jr),new ce(Zs,0,jr),new ce(0,jr,-Zs),new ce(0,jr,Zs),new ce(-1,1,-1),new ce(1,1,-1),new ce(-1,1,1),new ce(1,1,1)],SA=new ce;class F_{constructor(n){this._renderer=n,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(n,a=0,s=.1,c=100,f={}){const{size:h=256,position:d=SA}=f;Ph=this._renderer.getRenderTarget(),Ih=this._renderer.getActiveCubeFace(),Bh=this._renderer.getActiveMipmapLevel(),Fh=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(h);const p=this._allocateTargets();return p.depthBuffer=!0,this._sceneToCubeUV(n,s,c,p,d),a>0&&this._blur(p,0,0,a),this._applyPMREM(p),this._cleanup(p),p}fromEquirectangular(n,a=null){return this._fromTexture(n,a)}fromCubemap(n,a=null){return this._fromTexture(n,a)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=V_(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=G_(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(n){this._lodMax=Math.floor(Math.log2(n)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let n=0;n<this._lodPlanes.length;n++)this._lodPlanes[n].dispose()}_cleanup(n){this._renderer.setRenderTarget(Ph,Ih,Bh),this._renderer.xr.enabled=Fh,n.scissorTest=!1,hu(n,0,0,n.width,n.height)}_fromTexture(n,a){n.mapping===to||n.mapping===no?this._setSize(n.image.length===0?16:n.image[0].width||n.image[0].image.width):this._setSize(n.image.width/4),Ph=this._renderer.getRenderTarget(),Ih=this._renderer.getActiveCubeFace(),Bh=this._renderer.getActiveMipmapLevel(),Fh=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const s=a||this._allocateTargets();return this._textureToCubeUV(n,s),this._applyPMREM(s),this._cleanup(s),s}_allocateTargets(){const n=3*Math.max(this._cubeSize,112),a=4*this._cubeSize,s={magFilter:Ki,minFilter:Ki,generateMipmaps:!1,type:ml,format:Oi,colorSpace:io,depthBuffer:!1},c=H_(n,a,s);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==n||this._pingPongRenderTarget.height!==a){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=H_(n,a,s);const{_lodMax:f}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=MA(f)),this._blurMaterial=bA(f,n,a)}return c}_compileMaterial(n){const a=new Qi(this._lodPlanes[0],n);this._renderer.compile(a,zh)}_sceneToCubeUV(n,a,s,c,f){const p=new Mi(90,1,a,s),v=[1,-1,1,1,1,1],S=[1,1,1,-1,-1,-1],m=this._renderer,M=m.autoClear,b=m.toneMapping;m.getClearColor(I_),m.toneMapping=ur,m.autoClear=!1;const T=new Gp({name:"PMREM.Background",side:Qn,depthWrite:!1,depthTest:!1}),w=new Qi(new yl,T);let x=!1;const y=n.background;y?y.isColor&&(T.color.copy(y),n.background=null,x=!0):(T.color.copy(I_),x=!0);for(let C=0;C<6;C++){const O=C%3;O===0?(p.up.set(0,v[C],0),p.position.set(f.x,f.y,f.z),p.lookAt(f.x+S[C],f.y,f.z)):O===1?(p.up.set(0,0,v[C]),p.position.set(f.x,f.y,f.z),p.lookAt(f.x,f.y+S[C],f.z)):(p.up.set(0,v[C],0),p.position.set(f.x,f.y,f.z),p.lookAt(f.x,f.y,f.z+S[C]));const N=this._cubeSize;hu(c,O*N,C>2?N:0,N,N),m.setRenderTarget(c),x&&m.render(w,p),m.render(n,p)}w.geometry.dispose(),w.material.dispose(),m.toneMapping=b,m.autoClear=M,n.background=y}_textureToCubeUV(n,a){const s=this._renderer,c=n.mapping===to||n.mapping===no;c?(this._cubemapMaterial===null&&(this._cubemapMaterial=V_()),this._cubemapMaterial.uniforms.flipEnvMap.value=n.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=G_());const f=c?this._cubemapMaterial:this._equirectMaterial,h=new Qi(this._lodPlanes[0],f),d=f.uniforms;d.envMap.value=n;const p=this._cubeSize;hu(a,0,0,3*p,2*p),s.setRenderTarget(a),s.render(h,zh)}_applyPMREM(n){const a=this._renderer,s=a.autoClear;a.autoClear=!1;const c=this._lodPlanes.length;for(let f=1;f<c;f++){const h=Math.sqrt(this._sigmas[f]*this._sigmas[f]-this._sigmas[f-1]*this._sigmas[f-1]),d=B_[(c-f-1)%B_.length];this._blur(n,f-1,f,h,d)}a.autoClear=s}_blur(n,a,s,c,f){const h=this._pingPongRenderTarget;this._halfBlur(n,h,a,s,c,"latitudinal",f),this._halfBlur(h,n,s,s,c,"longitudinal",f)}_halfBlur(n,a,s,c,f,h,d){const p=this._renderer,v=this._blurMaterial;h!=="latitudinal"&&h!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const S=3,m=new Qi(this._lodPlanes[c],v),M=v.uniforms,b=this._sizeLods[s]-1,T=isFinite(f)?Math.PI/(2*b):2*Math.PI/(2*Xr-1),w=f/T,x=isFinite(f)?1+Math.floor(S*w):Xr;x>Xr&&console.warn(`sigmaRadians, ${f}, is too large and will clip, as it requested ${x} samples when the maximum is set to ${Xr}`);const y=[];let C=0;for(let B=0;B<Xr;++B){const X=B/w,z=Math.exp(-X*X/2);y.push(z),B===0?C+=z:B<x&&(C+=2*z)}for(let B=0;B<y.length;B++)y[B]=y[B]/C;M.envMap.value=n.texture,M.samples.value=x,M.weights.value=y,M.latitudinal.value=h==="latitudinal",d&&(M.poleAxis.value=d);const{_lodMax:O}=this;M.dTheta.value=T,M.mipInt.value=O-s;const N=this._sizeLods[c],j=3*N*(c>O-Ks?c-O+Ks:0),H=4*(this._cubeSize-N);hu(a,j,H,3*N,2*N),p.setRenderTarget(a),p.render(m,zh)}}function MA(o){const n=[],a=[],s=[];let c=o;const f=o-Ks+1+P_.length;for(let h=0;h<f;h++){const d=Math.pow(2,c);a.push(d);let p=1/d;h>o-Ks?p=P_[h-o+Ks-1]:h===0&&(p=0),s.push(p);const v=1/(d-2),S=-v,m=1+v,M=[S,S,m,S,m,m,S,S,m,m,S,m],b=6,T=6,w=3,x=2,y=1,C=new Float32Array(w*T*b),O=new Float32Array(x*T*b),N=new Float32Array(y*T*b);for(let H=0;H<b;H++){const B=H%3*2/3-1,X=H>2?0:-1,z=[B,X,0,B+2/3,X,0,B+2/3,X+1,0,B,X,0,B+2/3,X+1,0,B,X+1,0];C.set(z,w*T*H),O.set(M,x*T*H);const U=[H,H,H,H,H,H];N.set(U,y*T*H)}const j=new bi;j.setAttribute("position",new Kn(C,w)),j.setAttribute("uv",new Kn(O,x)),j.setAttribute("faceIndex",new Kn(N,y)),n.push(j),c>Ks&&c--}return{lodPlanes:n,sizeLods:a,sigmas:s}}function H_(o,n,a){const s=new Zr(o,n,a);return s.texture.mapping=Cu,s.texture.name="PMREM.cubeUv",s.scissorTest=!0,s}function hu(o,n,a,s,c){o.viewport.set(n,a,s,c),o.scissor.set(n,a,s,c)}function bA(o,n,a){const s=new Float32Array(Xr),c=new ce(0,1,0);return new dr({name:"SphericalGaussianBlur",defines:{n:Xr,CUBEUV_TEXEL_WIDTH:1/n,CUBEUV_TEXEL_HEIGHT:1/a,CUBEUV_MAX_MIP:`${o}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:s},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:c}},vertexShader:jp(),fragmentShader:`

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
		`,blending:cr,depthTest:!1,depthWrite:!1})}function G_(){return new dr({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:jp(),fragmentShader:`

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
		`,blending:cr,depthTest:!1,depthWrite:!1})}function V_(){return new dr({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:jp(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:cr,depthTest:!1,depthWrite:!1})}function jp(){return`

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
	`}function EA(o){let n=new WeakMap,a=null;function s(d){if(d&&d.isTexture){const p=d.mapping,v=p===Jh||p===$h,S=p===to||p===no;if(v||S){let m=n.get(d);const M=m!==void 0?m.texture.pmremVersion:0;if(d.isRenderTargetTexture&&d.pmremVersion!==M)return a===null&&(a=new F_(o)),m=v?a.fromEquirectangular(d,m):a.fromCubemap(d,m),m.texture.pmremVersion=d.pmremVersion,n.set(d,m),m.texture;if(m!==void 0)return m.texture;{const b=d.image;return v&&b&&b.height>0||S&&b&&c(b)?(a===null&&(a=new F_(o)),m=v?a.fromEquirectangular(d):a.fromCubemap(d),m.texture.pmremVersion=d.pmremVersion,n.set(d,m),d.addEventListener("dispose",f),m.texture):null}}}return d}function c(d){let p=0;const v=6;for(let S=0;S<v;S++)d[S]!==void 0&&p++;return p===v}function f(d){const p=d.target;p.removeEventListener("dispose",f);const v=n.get(p);v!==void 0&&(n.delete(p),v.dispose())}function h(){n=new WeakMap,a!==null&&(a.dispose(),a=null)}return{get:s,dispose:h}}function TA(o){const n={};function a(s){if(n[s]!==void 0)return n[s];let c;switch(s){case"WEBGL_depth_texture":c=o.getExtension("WEBGL_depth_texture")||o.getExtension("MOZ_WEBGL_depth_texture")||o.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":c=o.getExtension("EXT_texture_filter_anisotropic")||o.getExtension("MOZ_EXT_texture_filter_anisotropic")||o.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":c=o.getExtension("WEBGL_compressed_texture_s3tc")||o.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||o.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":c=o.getExtension("WEBGL_compressed_texture_pvrtc")||o.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:c=o.getExtension(s)}return n[s]=c,c}return{has:function(s){return a(s)!==null},init:function(){a("EXT_color_buffer_float"),a("WEBGL_clip_cull_distance"),a("OES_texture_float_linear"),a("EXT_color_buffer_half_float"),a("WEBGL_multisampled_render_to_texture"),a("WEBGL_render_shared_exponent")},get:function(s){const c=a(s);return c===null&&Su("THREE.WebGLRenderer: "+s+" extension not supported."),c}}}function AA(o,n,a,s){const c={},f=new WeakMap;function h(m){const M=m.target;M.index!==null&&n.remove(M.index);for(const T in M.attributes)n.remove(M.attributes[T]);M.removeEventListener("dispose",h),delete c[M.id];const b=f.get(M);b&&(n.remove(b),f.delete(M)),s.releaseStatesOfGeometry(M),M.isInstancedBufferGeometry===!0&&delete M._maxInstanceCount,a.memory.geometries--}function d(m,M){return c[M.id]===!0||(M.addEventListener("dispose",h),c[M.id]=!0,a.memory.geometries++),M}function p(m){const M=m.attributes;for(const b in M)n.update(M[b],o.ARRAY_BUFFER)}function v(m){const M=[],b=m.index,T=m.attributes.position;let w=0;if(b!==null){const C=b.array;w=b.version;for(let O=0,N=C.length;O<N;O+=3){const j=C[O+0],H=C[O+1],B=C[O+2];M.push(j,H,H,B,B,j)}}else if(T!==void 0){const C=T.array;w=T.version;for(let O=0,N=C.length/3-1;O<N;O+=3){const j=O+0,H=O+1,B=O+2;M.push(j,H,H,B,B,j)}}else return;const x=new(Fx(M)?Xx:kx)(M,1);x.version=w;const y=f.get(m);y&&n.remove(y),f.set(m,x)}function S(m){const M=f.get(m);if(M){const b=m.index;b!==null&&M.version<b.version&&v(m)}else v(m);return f.get(m)}return{get:d,update:p,getWireframeAttribute:S}}function CA(o,n,a){let s;function c(M){s=M}let f,h;function d(M){f=M.type,h=M.bytesPerElement}function p(M,b){o.drawElements(s,b,f,M*h),a.update(b,s,1)}function v(M,b,T){T!==0&&(o.drawElementsInstanced(s,b,f,M*h,T),a.update(b,s,T))}function S(M,b,T){if(T===0)return;n.get("WEBGL_multi_draw").multiDrawElementsWEBGL(s,b,0,f,M,0,T);let x=0;for(let y=0;y<T;y++)x+=b[y];a.update(x,s,1)}function m(M,b,T,w){if(T===0)return;const x=n.get("WEBGL_multi_draw");if(x===null)for(let y=0;y<M.length;y++)v(M[y]/h,b[y],w[y]);else{x.multiDrawElementsInstancedWEBGL(s,b,0,f,M,0,w,0,T);let y=0;for(let C=0;C<T;C++)y+=b[C]*w[C];a.update(y,s,1)}}this.setMode=c,this.setIndex=d,this.render=p,this.renderInstances=v,this.renderMultiDraw=S,this.renderMultiDrawInstances=m}function RA(o){const n={geometries:0,textures:0},a={frame:0,calls:0,triangles:0,points:0,lines:0};function s(f,h,d){switch(a.calls++,h){case o.TRIANGLES:a.triangles+=d*(f/3);break;case o.LINES:a.lines+=d*(f/2);break;case o.LINE_STRIP:a.lines+=d*(f-1);break;case o.LINE_LOOP:a.lines+=d*f;break;case o.POINTS:a.points+=d*f;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",h);break}}function c(){a.calls=0,a.triangles=0,a.points=0,a.lines=0}return{memory:n,render:a,programs:null,autoReset:!0,reset:c,update:s}}function wA(o,n,a){const s=new WeakMap,c=new on;function f(h,d,p){const v=h.morphTargetInfluences,S=d.morphAttributes.position||d.morphAttributes.normal||d.morphAttributes.color,m=S!==void 0?S.length:0;let M=s.get(d);if(M===void 0||M.count!==m){let U=function(){X.dispose(),s.delete(d),d.removeEventListener("dispose",U)};var b=U;M!==void 0&&M.texture.dispose();const T=d.morphAttributes.position!==void 0,w=d.morphAttributes.normal!==void 0,x=d.morphAttributes.color!==void 0,y=d.morphAttributes.position||[],C=d.morphAttributes.normal||[],O=d.morphAttributes.color||[];let N=0;T===!0&&(N=1),w===!0&&(N=2),x===!0&&(N=3);let j=d.attributes.position.count*N,H=1;j>n.maxTextureSize&&(H=Math.ceil(j/n.maxTextureSize),j=n.maxTextureSize);const B=new Float32Array(j*H*4*m),X=new Hx(B,j,H,m);X.type=ba,X.needsUpdate=!0;const z=N*4;for(let V=0;V<m;V++){const fe=y[V],oe=C[V],ye=O[V],pe=j*H*4*V;for(let W=0;W<fe.count;W++){const re=W*z;T===!0&&(c.fromBufferAttribute(fe,W),B[pe+re+0]=c.x,B[pe+re+1]=c.y,B[pe+re+2]=c.z,B[pe+re+3]=0),w===!0&&(c.fromBufferAttribute(oe,W),B[pe+re+4]=c.x,B[pe+re+5]=c.y,B[pe+re+6]=c.z,B[pe+re+7]=0),x===!0&&(c.fromBufferAttribute(ye,W),B[pe+re+8]=c.x,B[pe+re+9]=c.y,B[pe+re+10]=c.z,B[pe+re+11]=ye.itemSize===4?c.w:1)}}M={count:m,texture:X,size:new kt(j,H)},s.set(d,M),d.addEventListener("dispose",U)}if(h.isInstancedMesh===!0&&h.morphTexture!==null)p.getUniforms().setValue(o,"morphTexture",h.morphTexture,a);else{let T=0;for(let x=0;x<v.length;x++)T+=v[x];const w=d.morphTargetsRelative?1:1-T;p.getUniforms().setValue(o,"morphTargetBaseInfluence",w),p.getUniforms().setValue(o,"morphTargetInfluences",v)}p.getUniforms().setValue(o,"morphTargetsTexture",M.texture,a),p.getUniforms().setValue(o,"morphTargetsTextureSize",M.size)}return{update:f}}function DA(o,n,a,s){let c=new WeakMap;function f(p){const v=s.render.frame,S=p.geometry,m=n.get(p,S);if(c.get(m)!==v&&(n.update(m),c.set(m,v)),p.isInstancedMesh&&(p.hasEventListener("dispose",d)===!1&&p.addEventListener("dispose",d),c.get(p)!==v&&(a.update(p.instanceMatrix,o.ARRAY_BUFFER),p.instanceColor!==null&&a.update(p.instanceColor,o.ARRAY_BUFFER),c.set(p,v))),p.isSkinnedMesh){const M=p.skeleton;c.get(M)!==v&&(M.update(),c.set(M,v))}return m}function h(){c=new WeakMap}function d(p){const v=p.target;v.removeEventListener("dispose",d),a.remove(v.instanceMatrix),v.instanceColor!==null&&a.remove(v.instanceColor)}return{update:f,dispose:h}}const Jx=new Jn,j_=new Kx(1,1),$x=new Hx,ey=new sE,ty=new Yx,k_=[],X_=[],W_=new Float32Array(16),q_=new Float32Array(9),Y_=new Float32Array(4);function oo(o,n,a){const s=o[0];if(s<=0||s>0)return o;const c=n*a;let f=k_[c];if(f===void 0&&(f=new Float32Array(c),k_[c]=f),n!==0){s.toArray(f,0);for(let h=1,d=0;h!==n;++h)d+=a,o[h].toArray(f,d)}return f}function vn(o,n){if(o.length!==n.length)return!1;for(let a=0,s=o.length;a<s;a++)if(o[a]!==n[a])return!1;return!0}function _n(o,n){for(let a=0,s=n.length;a<s;a++)o[a]=n[a]}function Du(o,n){let a=X_[n];a===void 0&&(a=new Int32Array(n),X_[n]=a);for(let s=0;s!==n;++s)a[s]=o.allocateTextureUnit();return a}function UA(o,n){const a=this.cache;a[0]!==n&&(o.uniform1f(this.addr,n),a[0]=n)}function NA(o,n){const a=this.cache;if(n.x!==void 0)(a[0]!==n.x||a[1]!==n.y)&&(o.uniform2f(this.addr,n.x,n.y),a[0]=n.x,a[1]=n.y);else{if(vn(a,n))return;o.uniform2fv(this.addr,n),_n(a,n)}}function LA(o,n){const a=this.cache;if(n.x!==void 0)(a[0]!==n.x||a[1]!==n.y||a[2]!==n.z)&&(o.uniform3f(this.addr,n.x,n.y,n.z),a[0]=n.x,a[1]=n.y,a[2]=n.z);else if(n.r!==void 0)(a[0]!==n.r||a[1]!==n.g||a[2]!==n.b)&&(o.uniform3f(this.addr,n.r,n.g,n.b),a[0]=n.r,a[1]=n.g,a[2]=n.b);else{if(vn(a,n))return;o.uniform3fv(this.addr,n),_n(a,n)}}function OA(o,n){const a=this.cache;if(n.x!==void 0)(a[0]!==n.x||a[1]!==n.y||a[2]!==n.z||a[3]!==n.w)&&(o.uniform4f(this.addr,n.x,n.y,n.z,n.w),a[0]=n.x,a[1]=n.y,a[2]=n.z,a[3]=n.w);else{if(vn(a,n))return;o.uniform4fv(this.addr,n),_n(a,n)}}function zA(o,n){const a=this.cache,s=n.elements;if(s===void 0){if(vn(a,n))return;o.uniformMatrix2fv(this.addr,!1,n),_n(a,n)}else{if(vn(a,s))return;Y_.set(s),o.uniformMatrix2fv(this.addr,!1,Y_),_n(a,s)}}function PA(o,n){const a=this.cache,s=n.elements;if(s===void 0){if(vn(a,n))return;o.uniformMatrix3fv(this.addr,!1,n),_n(a,n)}else{if(vn(a,s))return;q_.set(s),o.uniformMatrix3fv(this.addr,!1,q_),_n(a,s)}}function IA(o,n){const a=this.cache,s=n.elements;if(s===void 0){if(vn(a,n))return;o.uniformMatrix4fv(this.addr,!1,n),_n(a,n)}else{if(vn(a,s))return;W_.set(s),o.uniformMatrix4fv(this.addr,!1,W_),_n(a,s)}}function BA(o,n){const a=this.cache;a[0]!==n&&(o.uniform1i(this.addr,n),a[0]=n)}function FA(o,n){const a=this.cache;if(n.x!==void 0)(a[0]!==n.x||a[1]!==n.y)&&(o.uniform2i(this.addr,n.x,n.y),a[0]=n.x,a[1]=n.y);else{if(vn(a,n))return;o.uniform2iv(this.addr,n),_n(a,n)}}function HA(o,n){const a=this.cache;if(n.x!==void 0)(a[0]!==n.x||a[1]!==n.y||a[2]!==n.z)&&(o.uniform3i(this.addr,n.x,n.y,n.z),a[0]=n.x,a[1]=n.y,a[2]=n.z);else{if(vn(a,n))return;o.uniform3iv(this.addr,n),_n(a,n)}}function GA(o,n){const a=this.cache;if(n.x!==void 0)(a[0]!==n.x||a[1]!==n.y||a[2]!==n.z||a[3]!==n.w)&&(o.uniform4i(this.addr,n.x,n.y,n.z,n.w),a[0]=n.x,a[1]=n.y,a[2]=n.z,a[3]=n.w);else{if(vn(a,n))return;o.uniform4iv(this.addr,n),_n(a,n)}}function VA(o,n){const a=this.cache;a[0]!==n&&(o.uniform1ui(this.addr,n),a[0]=n)}function jA(o,n){const a=this.cache;if(n.x!==void 0)(a[0]!==n.x||a[1]!==n.y)&&(o.uniform2ui(this.addr,n.x,n.y),a[0]=n.x,a[1]=n.y);else{if(vn(a,n))return;o.uniform2uiv(this.addr,n),_n(a,n)}}function kA(o,n){const a=this.cache;if(n.x!==void 0)(a[0]!==n.x||a[1]!==n.y||a[2]!==n.z)&&(o.uniform3ui(this.addr,n.x,n.y,n.z),a[0]=n.x,a[1]=n.y,a[2]=n.z);else{if(vn(a,n))return;o.uniform3uiv(this.addr,n),_n(a,n)}}function XA(o,n){const a=this.cache;if(n.x!==void 0)(a[0]!==n.x||a[1]!==n.y||a[2]!==n.z||a[3]!==n.w)&&(o.uniform4ui(this.addr,n.x,n.y,n.z,n.w),a[0]=n.x,a[1]=n.y,a[2]=n.z,a[3]=n.w);else{if(vn(a,n))return;o.uniform4uiv(this.addr,n),_n(a,n)}}function WA(o,n,a){const s=this.cache,c=a.allocateTextureUnit();s[0]!==c&&(o.uniform1i(this.addr,c),s[0]=c);let f;this.type===o.SAMPLER_2D_SHADOW?(j_.compareFunction=Bx,f=j_):f=Jx,a.setTexture2D(n||f,c)}function qA(o,n,a){const s=this.cache,c=a.allocateTextureUnit();s[0]!==c&&(o.uniform1i(this.addr,c),s[0]=c),a.setTexture3D(n||ey,c)}function YA(o,n,a){const s=this.cache,c=a.allocateTextureUnit();s[0]!==c&&(o.uniform1i(this.addr,c),s[0]=c),a.setTextureCube(n||ty,c)}function ZA(o,n,a){const s=this.cache,c=a.allocateTextureUnit();s[0]!==c&&(o.uniform1i(this.addr,c),s[0]=c),a.setTexture2DArray(n||$x,c)}function KA(o){switch(o){case 5126:return UA;case 35664:return NA;case 35665:return LA;case 35666:return OA;case 35674:return zA;case 35675:return PA;case 35676:return IA;case 5124:case 35670:return BA;case 35667:case 35671:return FA;case 35668:case 35672:return HA;case 35669:case 35673:return GA;case 5125:return VA;case 36294:return jA;case 36295:return kA;case 36296:return XA;case 35678:case 36198:case 36298:case 36306:case 35682:return WA;case 35679:case 36299:case 36307:return qA;case 35680:case 36300:case 36308:case 36293:return YA;case 36289:case 36303:case 36311:case 36292:return ZA}}function QA(o,n){o.uniform1fv(this.addr,n)}function JA(o,n){const a=oo(n,this.size,2);o.uniform2fv(this.addr,a)}function $A(o,n){const a=oo(n,this.size,3);o.uniform3fv(this.addr,a)}function eC(o,n){const a=oo(n,this.size,4);o.uniform4fv(this.addr,a)}function tC(o,n){const a=oo(n,this.size,4);o.uniformMatrix2fv(this.addr,!1,a)}function nC(o,n){const a=oo(n,this.size,9);o.uniformMatrix3fv(this.addr,!1,a)}function iC(o,n){const a=oo(n,this.size,16);o.uniformMatrix4fv(this.addr,!1,a)}function aC(o,n){o.uniform1iv(this.addr,n)}function rC(o,n){o.uniform2iv(this.addr,n)}function sC(o,n){o.uniform3iv(this.addr,n)}function oC(o,n){o.uniform4iv(this.addr,n)}function lC(o,n){o.uniform1uiv(this.addr,n)}function cC(o,n){o.uniform2uiv(this.addr,n)}function uC(o,n){o.uniform3uiv(this.addr,n)}function fC(o,n){o.uniform4uiv(this.addr,n)}function dC(o,n,a){const s=this.cache,c=n.length,f=Du(a,c);vn(s,f)||(o.uniform1iv(this.addr,f),_n(s,f));for(let h=0;h!==c;++h)a.setTexture2D(n[h]||Jx,f[h])}function hC(o,n,a){const s=this.cache,c=n.length,f=Du(a,c);vn(s,f)||(o.uniform1iv(this.addr,f),_n(s,f));for(let h=0;h!==c;++h)a.setTexture3D(n[h]||ey,f[h])}function pC(o,n,a){const s=this.cache,c=n.length,f=Du(a,c);vn(s,f)||(o.uniform1iv(this.addr,f),_n(s,f));for(let h=0;h!==c;++h)a.setTextureCube(n[h]||ty,f[h])}function mC(o,n,a){const s=this.cache,c=n.length,f=Du(a,c);vn(s,f)||(o.uniform1iv(this.addr,f),_n(s,f));for(let h=0;h!==c;++h)a.setTexture2DArray(n[h]||$x,f[h])}function gC(o){switch(o){case 5126:return QA;case 35664:return JA;case 35665:return $A;case 35666:return eC;case 35674:return tC;case 35675:return nC;case 35676:return iC;case 5124:case 35670:return aC;case 35667:case 35671:return rC;case 35668:case 35672:return sC;case 35669:case 35673:return oC;case 5125:return lC;case 36294:return cC;case 36295:return uC;case 36296:return fC;case 35678:case 36198:case 36298:case 36306:case 35682:return dC;case 35679:case 36299:case 36307:return hC;case 35680:case 36300:case 36308:case 36293:return pC;case 36289:case 36303:case 36311:case 36292:return mC}}class vC{constructor(n,a,s){this.id=n,this.addr=s,this.cache=[],this.type=a.type,this.setValue=KA(a.type)}}class _C{constructor(n,a,s){this.id=n,this.addr=s,this.cache=[],this.type=a.type,this.size=a.size,this.setValue=gC(a.type)}}class xC{constructor(n){this.id=n,this.seq=[],this.map={}}setValue(n,a,s){const c=this.seq;for(let f=0,h=c.length;f!==h;++f){const d=c[f];d.setValue(n,a[d.id],s)}}}const Hh=/(\w+)(\])?(\[|\.)?/g;function Z_(o,n){o.seq.push(n),o.map[n.id]=n}function yC(o,n,a){const s=o.name,c=s.length;for(Hh.lastIndex=0;;){const f=Hh.exec(s),h=Hh.lastIndex;let d=f[1];const p=f[2]==="]",v=f[3];if(p&&(d=d|0),v===void 0||v==="["&&h+2===c){Z_(a,v===void 0?new vC(d,o,n):new _C(d,o,n));break}else{let m=a.map[d];m===void 0&&(m=new xC(d),Z_(a,m)),a=m}}}class bu{constructor(n,a){this.seq=[],this.map={};const s=n.getProgramParameter(a,n.ACTIVE_UNIFORMS);for(let c=0;c<s;++c){const f=n.getActiveUniform(a,c),h=n.getUniformLocation(a,f.name);yC(f,h,this)}}setValue(n,a,s,c){const f=this.map[a];f!==void 0&&f.setValue(n,s,c)}setOptional(n,a,s){const c=a[s];c!==void 0&&this.setValue(n,s,c)}static upload(n,a,s,c){for(let f=0,h=a.length;f!==h;++f){const d=a[f],p=s[d.id];p.needsUpdate!==!1&&d.setValue(n,p.value,c)}}static seqWithValue(n,a){const s=[];for(let c=0,f=n.length;c!==f;++c){const h=n[c];h.id in a&&s.push(h)}return s}}function K_(o,n,a){const s=o.createShader(n);return o.shaderSource(s,a),o.compileShader(s),s}const SC=37297;let MC=0;function bC(o,n){const a=o.split(`
`),s=[],c=Math.max(n-6,0),f=Math.min(n+6,a.length);for(let h=c;h<f;h++){const d=h+1;s.push(`${d===n?">":" "} ${d}: ${a[h]}`)}return s.join(`
`)}const Q_=new mt;function EC(o){Ot._getMatrix(Q_,Ot.workingColorSpace,o);const n=`mat3( ${Q_.elements.map(a=>a.toFixed(4))} )`;switch(Ot.getTransfer(o)){case Eu:return[n,"LinearTransferOETF"];case jt:return[n,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",o),[n,"LinearTransferOETF"]}}function J_(o,n,a){const s=o.getShaderParameter(n,o.COMPILE_STATUS),c=o.getShaderInfoLog(n).trim();if(s&&c==="")return"";const f=/ERROR: 0:(\d+)/.exec(c);if(f){const h=parseInt(f[1]);return a.toUpperCase()+`

`+c+`

`+bC(o.getShaderSource(n),h)}else return c}function TC(o,n){const a=EC(n);return[`vec4 ${o}( vec4 value ) {`,`	return ${a[1]}( vec4( value.rgb * ${a[0]}, value.a ) );`,"}"].join(`
`)}function AC(o,n){let a;switch(n){case Ub:a="Linear";break;case Nb:a="Reinhard";break;case Lb:a="Cineon";break;case Ob:a="ACESFilmic";break;case Pb:a="AgX";break;case Ib:a="Neutral";break;case zb:a="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",n),a="Linear"}return"vec3 "+o+"( vec3 color ) { return "+a+"ToneMapping( color ); }"}const pu=new ce;function CC(){Ot.getLuminanceCoefficients(pu);const o=pu.x.toFixed(4),n=pu.y.toFixed(4),a=pu.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${o}, ${n}, ${a} );`,"	return dot( weights, rgb );","}"].join(`
`)}function RC(o){return[o.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",o.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(ll).join(`
`)}function wC(o){const n=[];for(const a in o){const s=o[a];s!==!1&&n.push("#define "+a+" "+s)}return n.join(`
`)}function DC(o,n){const a={},s=o.getProgramParameter(n,o.ACTIVE_ATTRIBUTES);for(let c=0;c<s;c++){const f=o.getActiveAttrib(n,c),h=f.name;let d=1;f.type===o.FLOAT_MAT2&&(d=2),f.type===o.FLOAT_MAT3&&(d=3),f.type===o.FLOAT_MAT4&&(d=4),a[h]={type:f.type,location:o.getAttribLocation(n,h),locationSize:d}}return a}function ll(o){return o!==""}function $_(o,n){const a=n.numSpotLightShadows+n.numSpotLightMaps-n.numSpotLightShadowsWithMaps;return o.replace(/NUM_DIR_LIGHTS/g,n.numDirLights).replace(/NUM_SPOT_LIGHTS/g,n.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,n.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,a).replace(/NUM_RECT_AREA_LIGHTS/g,n.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,n.numPointLights).replace(/NUM_HEMI_LIGHTS/g,n.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,n.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,n.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,n.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,n.numPointLightShadows)}function ex(o,n){return o.replace(/NUM_CLIPPING_PLANES/g,n.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,n.numClippingPlanes-n.numClipIntersection)}const UC=/^[ \t]*#include +<([\w\d./]+)>/gm;function Dp(o){return o.replace(UC,LC)}const NC=new Map;function LC(o,n){let a=gt[n];if(a===void 0){const s=NC.get(n);if(s!==void 0)a=gt[s],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',n,s);else throw new Error("Can not resolve #include <"+n+">")}return Dp(a)}const OC=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function tx(o){return o.replace(OC,zC)}function zC(o,n,a,s){let c="";for(let f=parseInt(n);f<parseInt(a);f++)c+=s.replace(/\[\s*i\s*\]/g,"[ "+f+" ]").replace(/UNROLLED_LOOP_INDEX/g,f);return c}function nx(o){let n=`precision ${o.precision} float;
	precision ${o.precision} int;
	precision ${o.precision} sampler2D;
	precision ${o.precision} samplerCube;
	precision ${o.precision} sampler3D;
	precision ${o.precision} sampler2DArray;
	precision ${o.precision} sampler2DShadow;
	precision ${o.precision} samplerCubeShadow;
	precision ${o.precision} sampler2DArrayShadow;
	precision ${o.precision} isampler2D;
	precision ${o.precision} isampler3D;
	precision ${o.precision} isamplerCube;
	precision ${o.precision} isampler2DArray;
	precision ${o.precision} usampler2D;
	precision ${o.precision} usampler3D;
	precision ${o.precision} usamplerCube;
	precision ${o.precision} usampler2DArray;
	`;return o.precision==="highp"?n+=`
#define HIGH_PRECISION`:o.precision==="mediump"?n+=`
#define MEDIUM_PRECISION`:o.precision==="lowp"&&(n+=`
#define LOW_PRECISION`),n}function PC(o){let n="SHADOWMAP_TYPE_BASIC";return o.shadowMapType===Cx?n="SHADOWMAP_TYPE_PCF":o.shadowMapType===ub?n="SHADOWMAP_TYPE_PCF_SOFT":o.shadowMapType===Ma&&(n="SHADOWMAP_TYPE_VSM"),n}function IC(o){let n="ENVMAP_TYPE_CUBE";if(o.envMap)switch(o.envMapMode){case to:case no:n="ENVMAP_TYPE_CUBE";break;case Cu:n="ENVMAP_TYPE_CUBE_UV";break}return n}function BC(o){let n="ENVMAP_MODE_REFLECTION";if(o.envMap)switch(o.envMapMode){case no:n="ENVMAP_MODE_REFRACTION";break}return n}function FC(o){let n="ENVMAP_BLENDING_NONE";if(o.envMap)switch(o.combine){case Rx:n="ENVMAP_BLENDING_MULTIPLY";break;case wb:n="ENVMAP_BLENDING_MIX";break;case Db:n="ENVMAP_BLENDING_ADD";break}return n}function HC(o){const n=o.envMapCubeUVHeight;if(n===null)return null;const a=Math.log2(n)-2,s=1/n;return{texelWidth:1/(3*Math.max(Math.pow(2,a),112)),texelHeight:s,maxMip:a}}function GC(o,n,a,s){const c=o.getContext(),f=a.defines;let h=a.vertexShader,d=a.fragmentShader;const p=PC(a),v=IC(a),S=BC(a),m=FC(a),M=HC(a),b=RC(a),T=wC(f),w=c.createProgram();let x,y,C=a.glslVersion?"#version "+a.glslVersion+`
`:"";a.isRawShaderMaterial?(x=["#define SHADER_TYPE "+a.shaderType,"#define SHADER_NAME "+a.shaderName,T].filter(ll).join(`
`),x.length>0&&(x+=`
`),y=["#define SHADER_TYPE "+a.shaderType,"#define SHADER_NAME "+a.shaderName,T].filter(ll).join(`
`),y.length>0&&(y+=`
`)):(x=[nx(a),"#define SHADER_TYPE "+a.shaderType,"#define SHADER_NAME "+a.shaderName,T,a.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",a.batching?"#define USE_BATCHING":"",a.batchingColor?"#define USE_BATCHING_COLOR":"",a.instancing?"#define USE_INSTANCING":"",a.instancingColor?"#define USE_INSTANCING_COLOR":"",a.instancingMorph?"#define USE_INSTANCING_MORPH":"",a.useFog&&a.fog?"#define USE_FOG":"",a.useFog&&a.fogExp2?"#define FOG_EXP2":"",a.map?"#define USE_MAP":"",a.envMap?"#define USE_ENVMAP":"",a.envMap?"#define "+S:"",a.lightMap?"#define USE_LIGHTMAP":"",a.aoMap?"#define USE_AOMAP":"",a.bumpMap?"#define USE_BUMPMAP":"",a.normalMap?"#define USE_NORMALMAP":"",a.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",a.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",a.displacementMap?"#define USE_DISPLACEMENTMAP":"",a.emissiveMap?"#define USE_EMISSIVEMAP":"",a.anisotropy?"#define USE_ANISOTROPY":"",a.anisotropyMap?"#define USE_ANISOTROPYMAP":"",a.clearcoatMap?"#define USE_CLEARCOATMAP":"",a.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",a.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",a.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",a.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",a.specularMap?"#define USE_SPECULARMAP":"",a.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",a.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",a.roughnessMap?"#define USE_ROUGHNESSMAP":"",a.metalnessMap?"#define USE_METALNESSMAP":"",a.alphaMap?"#define USE_ALPHAMAP":"",a.alphaHash?"#define USE_ALPHAHASH":"",a.transmission?"#define USE_TRANSMISSION":"",a.transmissionMap?"#define USE_TRANSMISSIONMAP":"",a.thicknessMap?"#define USE_THICKNESSMAP":"",a.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",a.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",a.mapUv?"#define MAP_UV "+a.mapUv:"",a.alphaMapUv?"#define ALPHAMAP_UV "+a.alphaMapUv:"",a.lightMapUv?"#define LIGHTMAP_UV "+a.lightMapUv:"",a.aoMapUv?"#define AOMAP_UV "+a.aoMapUv:"",a.emissiveMapUv?"#define EMISSIVEMAP_UV "+a.emissiveMapUv:"",a.bumpMapUv?"#define BUMPMAP_UV "+a.bumpMapUv:"",a.normalMapUv?"#define NORMALMAP_UV "+a.normalMapUv:"",a.displacementMapUv?"#define DISPLACEMENTMAP_UV "+a.displacementMapUv:"",a.metalnessMapUv?"#define METALNESSMAP_UV "+a.metalnessMapUv:"",a.roughnessMapUv?"#define ROUGHNESSMAP_UV "+a.roughnessMapUv:"",a.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+a.anisotropyMapUv:"",a.clearcoatMapUv?"#define CLEARCOATMAP_UV "+a.clearcoatMapUv:"",a.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+a.clearcoatNormalMapUv:"",a.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+a.clearcoatRoughnessMapUv:"",a.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+a.iridescenceMapUv:"",a.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+a.iridescenceThicknessMapUv:"",a.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+a.sheenColorMapUv:"",a.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+a.sheenRoughnessMapUv:"",a.specularMapUv?"#define SPECULARMAP_UV "+a.specularMapUv:"",a.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+a.specularColorMapUv:"",a.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+a.specularIntensityMapUv:"",a.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+a.transmissionMapUv:"",a.thicknessMapUv?"#define THICKNESSMAP_UV "+a.thicknessMapUv:"",a.vertexTangents&&a.flatShading===!1?"#define USE_TANGENT":"",a.vertexColors?"#define USE_COLOR":"",a.vertexAlphas?"#define USE_COLOR_ALPHA":"",a.vertexUv1s?"#define USE_UV1":"",a.vertexUv2s?"#define USE_UV2":"",a.vertexUv3s?"#define USE_UV3":"",a.pointsUvs?"#define USE_POINTS_UV":"",a.flatShading?"#define FLAT_SHADED":"",a.skinning?"#define USE_SKINNING":"",a.morphTargets?"#define USE_MORPHTARGETS":"",a.morphNormals&&a.flatShading===!1?"#define USE_MORPHNORMALS":"",a.morphColors?"#define USE_MORPHCOLORS":"",a.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+a.morphTextureStride:"",a.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+a.morphTargetsCount:"",a.doubleSided?"#define DOUBLE_SIDED":"",a.flipSided?"#define FLIP_SIDED":"",a.shadowMapEnabled?"#define USE_SHADOWMAP":"",a.shadowMapEnabled?"#define "+p:"",a.sizeAttenuation?"#define USE_SIZEATTENUATION":"",a.numLightProbes>0?"#define USE_LIGHT_PROBES":"",a.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",a.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(ll).join(`
`),y=[nx(a),"#define SHADER_TYPE "+a.shaderType,"#define SHADER_NAME "+a.shaderName,T,a.useFog&&a.fog?"#define USE_FOG":"",a.useFog&&a.fogExp2?"#define FOG_EXP2":"",a.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",a.map?"#define USE_MAP":"",a.matcap?"#define USE_MATCAP":"",a.envMap?"#define USE_ENVMAP":"",a.envMap?"#define "+v:"",a.envMap?"#define "+S:"",a.envMap?"#define "+m:"",M?"#define CUBEUV_TEXEL_WIDTH "+M.texelWidth:"",M?"#define CUBEUV_TEXEL_HEIGHT "+M.texelHeight:"",M?"#define CUBEUV_MAX_MIP "+M.maxMip+".0":"",a.lightMap?"#define USE_LIGHTMAP":"",a.aoMap?"#define USE_AOMAP":"",a.bumpMap?"#define USE_BUMPMAP":"",a.normalMap?"#define USE_NORMALMAP":"",a.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",a.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",a.emissiveMap?"#define USE_EMISSIVEMAP":"",a.anisotropy?"#define USE_ANISOTROPY":"",a.anisotropyMap?"#define USE_ANISOTROPYMAP":"",a.clearcoat?"#define USE_CLEARCOAT":"",a.clearcoatMap?"#define USE_CLEARCOATMAP":"",a.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",a.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",a.dispersion?"#define USE_DISPERSION":"",a.iridescence?"#define USE_IRIDESCENCE":"",a.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",a.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",a.specularMap?"#define USE_SPECULARMAP":"",a.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",a.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",a.roughnessMap?"#define USE_ROUGHNESSMAP":"",a.metalnessMap?"#define USE_METALNESSMAP":"",a.alphaMap?"#define USE_ALPHAMAP":"",a.alphaTest?"#define USE_ALPHATEST":"",a.alphaHash?"#define USE_ALPHAHASH":"",a.sheen?"#define USE_SHEEN":"",a.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",a.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",a.transmission?"#define USE_TRANSMISSION":"",a.transmissionMap?"#define USE_TRANSMISSIONMAP":"",a.thicknessMap?"#define USE_THICKNESSMAP":"",a.vertexTangents&&a.flatShading===!1?"#define USE_TANGENT":"",a.vertexColors||a.instancingColor||a.batchingColor?"#define USE_COLOR":"",a.vertexAlphas?"#define USE_COLOR_ALPHA":"",a.vertexUv1s?"#define USE_UV1":"",a.vertexUv2s?"#define USE_UV2":"",a.vertexUv3s?"#define USE_UV3":"",a.pointsUvs?"#define USE_POINTS_UV":"",a.gradientMap?"#define USE_GRADIENTMAP":"",a.flatShading?"#define FLAT_SHADED":"",a.doubleSided?"#define DOUBLE_SIDED":"",a.flipSided?"#define FLIP_SIDED":"",a.shadowMapEnabled?"#define USE_SHADOWMAP":"",a.shadowMapEnabled?"#define "+p:"",a.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",a.numLightProbes>0?"#define USE_LIGHT_PROBES":"",a.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",a.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",a.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",a.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",a.toneMapping!==ur?"#define TONE_MAPPING":"",a.toneMapping!==ur?gt.tonemapping_pars_fragment:"",a.toneMapping!==ur?AC("toneMapping",a.toneMapping):"",a.dithering?"#define DITHERING":"",a.opaque?"#define OPAQUE":"",gt.colorspace_pars_fragment,TC("linearToOutputTexel",a.outputColorSpace),CC(),a.useDepthPacking?"#define DEPTH_PACKING "+a.depthPacking:"",`
`].filter(ll).join(`
`)),h=Dp(h),h=$_(h,a),h=ex(h,a),d=Dp(d),d=$_(d,a),d=ex(d,a),h=tx(h),d=tx(d),a.isRawShaderMaterial!==!0&&(C=`#version 300 es
`,x=[b,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+x,y=["#define varying in",a.glslVersion===p_?"":"layout(location = 0) out highp vec4 pc_fragColor;",a.glslVersion===p_?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+y);const O=C+x+h,N=C+y+d,j=K_(c,c.VERTEX_SHADER,O),H=K_(c,c.FRAGMENT_SHADER,N);c.attachShader(w,j),c.attachShader(w,H),a.index0AttributeName!==void 0?c.bindAttribLocation(w,0,a.index0AttributeName):a.morphTargets===!0&&c.bindAttribLocation(w,0,"position"),c.linkProgram(w);function B(V){if(o.debug.checkShaderErrors){const fe=c.getProgramInfoLog(w).trim(),oe=c.getShaderInfoLog(j).trim(),ye=c.getShaderInfoLog(H).trim();let pe=!0,W=!0;if(c.getProgramParameter(w,c.LINK_STATUS)===!1)if(pe=!1,typeof o.debug.onShaderError=="function")o.debug.onShaderError(c,w,j,H);else{const re=J_(c,j,"vertex"),Q=J_(c,H,"fragment");console.error("THREE.WebGLProgram: Shader Error "+c.getError()+" - VALIDATE_STATUS "+c.getProgramParameter(w,c.VALIDATE_STATUS)+`

Material Name: `+V.name+`
Material Type: `+V.type+`

Program Info Log: `+fe+`
`+re+`
`+Q)}else fe!==""?console.warn("THREE.WebGLProgram: Program Info Log:",fe):(oe===""||ye==="")&&(W=!1);W&&(V.diagnostics={runnable:pe,programLog:fe,vertexShader:{log:oe,prefix:x},fragmentShader:{log:ye,prefix:y}})}c.deleteShader(j),c.deleteShader(H),X=new bu(c,w),z=DC(c,w)}let X;this.getUniforms=function(){return X===void 0&&B(this),X};let z;this.getAttributes=function(){return z===void 0&&B(this),z};let U=a.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return U===!1&&(U=c.getProgramParameter(w,SC)),U},this.destroy=function(){s.releaseStatesOfProgram(this),c.deleteProgram(w),this.program=void 0},this.type=a.shaderType,this.name=a.shaderName,this.id=MC++,this.cacheKey=n,this.usedTimes=1,this.program=w,this.vertexShader=j,this.fragmentShader=H,this}let VC=0;class jC{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(n){const a=n.vertexShader,s=n.fragmentShader,c=this._getShaderStage(a),f=this._getShaderStage(s),h=this._getShaderCacheForMaterial(n);return h.has(c)===!1&&(h.add(c),c.usedTimes++),h.has(f)===!1&&(h.add(f),f.usedTimes++),this}remove(n){const a=this.materialCache.get(n);for(const s of a)s.usedTimes--,s.usedTimes===0&&this.shaderCache.delete(s.code);return this.materialCache.delete(n),this}getVertexShaderID(n){return this._getShaderStage(n.vertexShader).id}getFragmentShaderID(n){return this._getShaderStage(n.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(n){const a=this.materialCache;let s=a.get(n);return s===void 0&&(s=new Set,a.set(n,s)),s}_getShaderStage(n){const a=this.shaderCache;let s=a.get(n);return s===void 0&&(s=new kC(n),a.set(n,s)),s}}class kC{constructor(n){this.id=VC++,this.code=n,this.usedTimes=0}}function XC(o,n,a,s,c,f,h){const d=new Vx,p=new jC,v=new Set,S=[],m=c.logarithmicDepthBuffer,M=c.vertexTextures;let b=c.precision;const T={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function w(z){return v.add(z),z===0?"uv":`uv${z}`}function x(z,U,V,fe,oe){const ye=fe.fog,pe=oe.geometry,W=z.isMeshStandardMaterial?fe.environment:null,re=(z.isMeshStandardMaterial?a:n).get(z.envMap||W),Q=re&&re.mapping===Cu?re.image.height:null,de=T[z.type];z.precision!==null&&(b=c.getMaxPrecision(z.precision),b!==z.precision&&console.warn("THREE.WebGLProgram.getParameters:",z.precision,"not supported, using",b,"instead."));const Se=pe.morphAttributes.position||pe.morphAttributes.normal||pe.morphAttributes.color,Pe=Se!==void 0?Se.length:0;let tt=0;pe.morphAttributes.position!==void 0&&(tt=1),pe.morphAttributes.normal!==void 0&&(tt=2),pe.morphAttributes.color!==void 0&&(tt=3);let ft,D,Z,ve;if(de){const Rt=Yi[de];ft=Rt.vertexShader,D=Rt.fragmentShader}else ft=z.vertexShader,D=z.fragmentShader,p.update(z),Z=p.getVertexShaderID(z),ve=p.getFragmentShaderID(z);const ue=o.getRenderTarget(),Ce=o.state.buffers.depth.getReversed(),be=oe.isInstancedMesh===!0,Ae=oe.isBatchedMesh===!0,Ee=!!z.map,F=!!z.matcap,te=!!re,L=!!z.aoMap,Re=!!z.lightMap,ke=!!z.bumpMap,qe=!!z.normalMap,Le=!!z.displacementMap,Et=!!z.emissiveMap,Ze=!!z.metalnessMap,P=!!z.roughnessMap,A=z.anisotropy>0,ie=z.clearcoat>0,xe=z.dispersion>0,Te=z.iridescence>0,_e=z.sheen>0,Ye=z.transmission>0,Be=A&&!!z.anisotropyMap,Je=ie&&!!z.clearcoatMap,it=ie&&!!z.clearcoatNormalMap,we=ie&&!!z.clearcoatRoughnessMap,Xe=Te&&!!z.iridescenceMap,at=Te&&!!z.iridescenceThicknessMap,st=_e&&!!z.sheenColorMap,je=_e&&!!z.sheenRoughnessMap,yt=!!z.specularMap,dt=!!z.specularColorMap,Gt=!!z.specularIntensityMap,k=Ye&&!!z.transmissionMap,He=Ye&&!!z.thicknessMap,he=!!z.gradientMap,Me=!!z.alphaMap,Fe=z.alphaTest>0,Ge=!!z.alphaHash,ut=!!z.extensions;let $t=ur;z.toneMapped&&(ue===null||ue.isXRRenderTarget===!0)&&($t=o.toneMapping);const xn={shaderID:de,shaderType:z.type,shaderName:z.name,vertexShader:ft,fragmentShader:D,defines:z.defines,customVertexShaderID:Z,customFragmentShaderID:ve,isRawShaderMaterial:z.isRawShaderMaterial===!0,glslVersion:z.glslVersion,precision:b,batching:Ae,batchingColor:Ae&&oe._colorsTexture!==null,instancing:be,instancingColor:be&&oe.instanceColor!==null,instancingMorph:be&&oe.morphTexture!==null,supportsVertexTextures:M,outputColorSpace:ue===null?o.outputColorSpace:ue.isXRRenderTarget===!0?ue.texture.colorSpace:io,alphaToCoverage:!!z.alphaToCoverage,map:Ee,matcap:F,envMap:te,envMapMode:te&&re.mapping,envMapCubeUVHeight:Q,aoMap:L,lightMap:Re,bumpMap:ke,normalMap:qe,displacementMap:M&&Le,emissiveMap:Et,normalMapObjectSpace:qe&&z.normalMapType===Vb,normalMapTangentSpace:qe&&z.normalMapType===Gb,metalnessMap:Ze,roughnessMap:P,anisotropy:A,anisotropyMap:Be,clearcoat:ie,clearcoatMap:Je,clearcoatNormalMap:it,clearcoatRoughnessMap:we,dispersion:xe,iridescence:Te,iridescenceMap:Xe,iridescenceThicknessMap:at,sheen:_e,sheenColorMap:st,sheenRoughnessMap:je,specularMap:yt,specularColorMap:dt,specularIntensityMap:Gt,transmission:Ye,transmissionMap:k,thicknessMap:He,gradientMap:he,opaque:z.transparent===!1&&z.blending===Js&&z.alphaToCoverage===!1,alphaMap:Me,alphaTest:Fe,alphaHash:Ge,combine:z.combine,mapUv:Ee&&w(z.map.channel),aoMapUv:L&&w(z.aoMap.channel),lightMapUv:Re&&w(z.lightMap.channel),bumpMapUv:ke&&w(z.bumpMap.channel),normalMapUv:qe&&w(z.normalMap.channel),displacementMapUv:Le&&w(z.displacementMap.channel),emissiveMapUv:Et&&w(z.emissiveMap.channel),metalnessMapUv:Ze&&w(z.metalnessMap.channel),roughnessMapUv:P&&w(z.roughnessMap.channel),anisotropyMapUv:Be&&w(z.anisotropyMap.channel),clearcoatMapUv:Je&&w(z.clearcoatMap.channel),clearcoatNormalMapUv:it&&w(z.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:we&&w(z.clearcoatRoughnessMap.channel),iridescenceMapUv:Xe&&w(z.iridescenceMap.channel),iridescenceThicknessMapUv:at&&w(z.iridescenceThicknessMap.channel),sheenColorMapUv:st&&w(z.sheenColorMap.channel),sheenRoughnessMapUv:je&&w(z.sheenRoughnessMap.channel),specularMapUv:yt&&w(z.specularMap.channel),specularColorMapUv:dt&&w(z.specularColorMap.channel),specularIntensityMapUv:Gt&&w(z.specularIntensityMap.channel),transmissionMapUv:k&&w(z.transmissionMap.channel),thicknessMapUv:He&&w(z.thicknessMap.channel),alphaMapUv:Me&&w(z.alphaMap.channel),vertexTangents:!!pe.attributes.tangent&&(qe||A),vertexColors:z.vertexColors,vertexAlphas:z.vertexColors===!0&&!!pe.attributes.color&&pe.attributes.color.itemSize===4,pointsUvs:oe.isPoints===!0&&!!pe.attributes.uv&&(Ee||Me),fog:!!ye,useFog:z.fog===!0,fogExp2:!!ye&&ye.isFogExp2,flatShading:z.flatShading===!0,sizeAttenuation:z.sizeAttenuation===!0,logarithmicDepthBuffer:m,reverseDepthBuffer:Ce,skinning:oe.isSkinnedMesh===!0,morphTargets:pe.morphAttributes.position!==void 0,morphNormals:pe.morphAttributes.normal!==void 0,morphColors:pe.morphAttributes.color!==void 0,morphTargetsCount:Pe,morphTextureStride:tt,numDirLights:U.directional.length,numPointLights:U.point.length,numSpotLights:U.spot.length,numSpotLightMaps:U.spotLightMap.length,numRectAreaLights:U.rectArea.length,numHemiLights:U.hemi.length,numDirLightShadows:U.directionalShadowMap.length,numPointLightShadows:U.pointShadowMap.length,numSpotLightShadows:U.spotShadowMap.length,numSpotLightShadowsWithMaps:U.numSpotLightShadowsWithMaps,numLightProbes:U.numLightProbes,numClippingPlanes:h.numPlanes,numClipIntersection:h.numIntersection,dithering:z.dithering,shadowMapEnabled:o.shadowMap.enabled&&V.length>0,shadowMapType:o.shadowMap.type,toneMapping:$t,decodeVideoTexture:Ee&&z.map.isVideoTexture===!0&&Ot.getTransfer(z.map.colorSpace)===jt,decodeVideoTextureEmissive:Et&&z.emissiveMap.isVideoTexture===!0&&Ot.getTransfer(z.emissiveMap.colorSpace)===jt,premultipliedAlpha:z.premultipliedAlpha,doubleSided:z.side===Zi,flipSided:z.side===Qn,useDepthPacking:z.depthPacking>=0,depthPacking:z.depthPacking||0,index0AttributeName:z.index0AttributeName,extensionClipCullDistance:ut&&z.extensions.clipCullDistance===!0&&s.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(ut&&z.extensions.multiDraw===!0||Ae)&&s.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:s.has("KHR_parallel_shader_compile"),customProgramCacheKey:z.customProgramCacheKey()};return xn.vertexUv1s=v.has(1),xn.vertexUv2s=v.has(2),xn.vertexUv3s=v.has(3),v.clear(),xn}function y(z){const U=[];if(z.shaderID?U.push(z.shaderID):(U.push(z.customVertexShaderID),U.push(z.customFragmentShaderID)),z.defines!==void 0)for(const V in z.defines)U.push(V),U.push(z.defines[V]);return z.isRawShaderMaterial===!1&&(C(U,z),O(U,z),U.push(o.outputColorSpace)),U.push(z.customProgramCacheKey),U.join()}function C(z,U){z.push(U.precision),z.push(U.outputColorSpace),z.push(U.envMapMode),z.push(U.envMapCubeUVHeight),z.push(U.mapUv),z.push(U.alphaMapUv),z.push(U.lightMapUv),z.push(U.aoMapUv),z.push(U.bumpMapUv),z.push(U.normalMapUv),z.push(U.displacementMapUv),z.push(U.emissiveMapUv),z.push(U.metalnessMapUv),z.push(U.roughnessMapUv),z.push(U.anisotropyMapUv),z.push(U.clearcoatMapUv),z.push(U.clearcoatNormalMapUv),z.push(U.clearcoatRoughnessMapUv),z.push(U.iridescenceMapUv),z.push(U.iridescenceThicknessMapUv),z.push(U.sheenColorMapUv),z.push(U.sheenRoughnessMapUv),z.push(U.specularMapUv),z.push(U.specularColorMapUv),z.push(U.specularIntensityMapUv),z.push(U.transmissionMapUv),z.push(U.thicknessMapUv),z.push(U.combine),z.push(U.fogExp2),z.push(U.sizeAttenuation),z.push(U.morphTargetsCount),z.push(U.morphAttributeCount),z.push(U.numDirLights),z.push(U.numPointLights),z.push(U.numSpotLights),z.push(U.numSpotLightMaps),z.push(U.numHemiLights),z.push(U.numRectAreaLights),z.push(U.numDirLightShadows),z.push(U.numPointLightShadows),z.push(U.numSpotLightShadows),z.push(U.numSpotLightShadowsWithMaps),z.push(U.numLightProbes),z.push(U.shadowMapType),z.push(U.toneMapping),z.push(U.numClippingPlanes),z.push(U.numClipIntersection),z.push(U.depthPacking)}function O(z,U){d.disableAll(),U.supportsVertexTextures&&d.enable(0),U.instancing&&d.enable(1),U.instancingColor&&d.enable(2),U.instancingMorph&&d.enable(3),U.matcap&&d.enable(4),U.envMap&&d.enable(5),U.normalMapObjectSpace&&d.enable(6),U.normalMapTangentSpace&&d.enable(7),U.clearcoat&&d.enable(8),U.iridescence&&d.enable(9),U.alphaTest&&d.enable(10),U.vertexColors&&d.enable(11),U.vertexAlphas&&d.enable(12),U.vertexUv1s&&d.enable(13),U.vertexUv2s&&d.enable(14),U.vertexUv3s&&d.enable(15),U.vertexTangents&&d.enable(16),U.anisotropy&&d.enable(17),U.alphaHash&&d.enable(18),U.batching&&d.enable(19),U.dispersion&&d.enable(20),U.batchingColor&&d.enable(21),z.push(d.mask),d.disableAll(),U.fog&&d.enable(0),U.useFog&&d.enable(1),U.flatShading&&d.enable(2),U.logarithmicDepthBuffer&&d.enable(3),U.reverseDepthBuffer&&d.enable(4),U.skinning&&d.enable(5),U.morphTargets&&d.enable(6),U.morphNormals&&d.enable(7),U.morphColors&&d.enable(8),U.premultipliedAlpha&&d.enable(9),U.shadowMapEnabled&&d.enable(10),U.doubleSided&&d.enable(11),U.flipSided&&d.enable(12),U.useDepthPacking&&d.enable(13),U.dithering&&d.enable(14),U.transmission&&d.enable(15),U.sheen&&d.enable(16),U.opaque&&d.enable(17),U.pointsUvs&&d.enable(18),U.decodeVideoTexture&&d.enable(19),U.decodeVideoTextureEmissive&&d.enable(20),U.alphaToCoverage&&d.enable(21),z.push(d.mask)}function N(z){const U=T[z.type];let V;if(U){const fe=Yi[U];V=xE.clone(fe.uniforms)}else V=z.uniforms;return V}function j(z,U){let V;for(let fe=0,oe=S.length;fe<oe;fe++){const ye=S[fe];if(ye.cacheKey===U){V=ye,++V.usedTimes;break}}return V===void 0&&(V=new GC(o,U,z,f),S.push(V)),V}function H(z){if(--z.usedTimes===0){const U=S.indexOf(z);S[U]=S[S.length-1],S.pop(),z.destroy()}}function B(z){p.remove(z)}function X(){p.dispose()}return{getParameters:x,getProgramCacheKey:y,getUniforms:N,acquireProgram:j,releaseProgram:H,releaseShaderCache:B,programs:S,dispose:X}}function WC(){let o=new WeakMap;function n(h){return o.has(h)}function a(h){let d=o.get(h);return d===void 0&&(d={},o.set(h,d)),d}function s(h){o.delete(h)}function c(h,d,p){o.get(h)[d]=p}function f(){o=new WeakMap}return{has:n,get:a,remove:s,update:c,dispose:f}}function qC(o,n){return o.groupOrder!==n.groupOrder?o.groupOrder-n.groupOrder:o.renderOrder!==n.renderOrder?o.renderOrder-n.renderOrder:o.material.id!==n.material.id?o.material.id-n.material.id:o.z!==n.z?o.z-n.z:o.id-n.id}function ix(o,n){return o.groupOrder!==n.groupOrder?o.groupOrder-n.groupOrder:o.renderOrder!==n.renderOrder?o.renderOrder-n.renderOrder:o.z!==n.z?n.z-o.z:o.id-n.id}function ax(){const o=[];let n=0;const a=[],s=[],c=[];function f(){n=0,a.length=0,s.length=0,c.length=0}function h(m,M,b,T,w,x){let y=o[n];return y===void 0?(y={id:m.id,object:m,geometry:M,material:b,groupOrder:T,renderOrder:m.renderOrder,z:w,group:x},o[n]=y):(y.id=m.id,y.object=m,y.geometry=M,y.material=b,y.groupOrder=T,y.renderOrder=m.renderOrder,y.z=w,y.group=x),n++,y}function d(m,M,b,T,w,x){const y=h(m,M,b,T,w,x);b.transmission>0?s.push(y):b.transparent===!0?c.push(y):a.push(y)}function p(m,M,b,T,w,x){const y=h(m,M,b,T,w,x);b.transmission>0?s.unshift(y):b.transparent===!0?c.unshift(y):a.unshift(y)}function v(m,M){a.length>1&&a.sort(m||qC),s.length>1&&s.sort(M||ix),c.length>1&&c.sort(M||ix)}function S(){for(let m=n,M=o.length;m<M;m++){const b=o[m];if(b.id===null)break;b.id=null,b.object=null,b.geometry=null,b.material=null,b.group=null}}return{opaque:a,transmissive:s,transparent:c,init:f,push:d,unshift:p,finish:S,sort:v}}function YC(){let o=new WeakMap;function n(s,c){const f=o.get(s);let h;return f===void 0?(h=new ax,o.set(s,[h])):c>=f.length?(h=new ax,f.push(h)):h=f[c],h}function a(){o=new WeakMap}return{get:n,dispose:a}}function ZC(){const o={};return{get:function(n){if(o[n.id]!==void 0)return o[n.id];let a;switch(n.type){case"DirectionalLight":a={direction:new ce,color:new zt};break;case"SpotLight":a={position:new ce,direction:new ce,color:new zt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":a={position:new ce,color:new zt,distance:0,decay:0};break;case"HemisphereLight":a={direction:new ce,skyColor:new zt,groundColor:new zt};break;case"RectAreaLight":a={color:new zt,position:new ce,halfWidth:new ce,halfHeight:new ce};break}return o[n.id]=a,a}}}function KC(){const o={};return{get:function(n){if(o[n.id]!==void 0)return o[n.id];let a;switch(n.type){case"DirectionalLight":a={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new kt};break;case"SpotLight":a={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new kt};break;case"PointLight":a={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new kt,shadowCameraNear:1,shadowCameraFar:1e3};break}return o[n.id]=a,a}}}let QC=0;function JC(o,n){return(n.castShadow?2:0)-(o.castShadow?2:0)+(n.map?1:0)-(o.map?1:0)}function $C(o){const n=new ZC,a=KC(),s={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let v=0;v<9;v++)s.probe.push(new ce);const c=new ce,f=new ln,h=new ln;function d(v){let S=0,m=0,M=0;for(let z=0;z<9;z++)s.probe[z].set(0,0,0);let b=0,T=0,w=0,x=0,y=0,C=0,O=0,N=0,j=0,H=0,B=0;v.sort(JC);for(let z=0,U=v.length;z<U;z++){const V=v[z],fe=V.color,oe=V.intensity,ye=V.distance,pe=V.shadow&&V.shadow.map?V.shadow.map.texture:null;if(V.isAmbientLight)S+=fe.r*oe,m+=fe.g*oe,M+=fe.b*oe;else if(V.isLightProbe){for(let W=0;W<9;W++)s.probe[W].addScaledVector(V.sh.coefficients[W],oe);B++}else if(V.isDirectionalLight){const W=n.get(V);if(W.color.copy(V.color).multiplyScalar(V.intensity),V.castShadow){const re=V.shadow,Q=a.get(V);Q.shadowIntensity=re.intensity,Q.shadowBias=re.bias,Q.shadowNormalBias=re.normalBias,Q.shadowRadius=re.radius,Q.shadowMapSize=re.mapSize,s.directionalShadow[b]=Q,s.directionalShadowMap[b]=pe,s.directionalShadowMatrix[b]=V.shadow.matrix,C++}s.directional[b]=W,b++}else if(V.isSpotLight){const W=n.get(V);W.position.setFromMatrixPosition(V.matrixWorld),W.color.copy(fe).multiplyScalar(oe),W.distance=ye,W.coneCos=Math.cos(V.angle),W.penumbraCos=Math.cos(V.angle*(1-V.penumbra)),W.decay=V.decay,s.spot[w]=W;const re=V.shadow;if(V.map&&(s.spotLightMap[j]=V.map,j++,re.updateMatrices(V),V.castShadow&&H++),s.spotLightMatrix[w]=re.matrix,V.castShadow){const Q=a.get(V);Q.shadowIntensity=re.intensity,Q.shadowBias=re.bias,Q.shadowNormalBias=re.normalBias,Q.shadowRadius=re.radius,Q.shadowMapSize=re.mapSize,s.spotShadow[w]=Q,s.spotShadowMap[w]=pe,N++}w++}else if(V.isRectAreaLight){const W=n.get(V);W.color.copy(fe).multiplyScalar(oe),W.halfWidth.set(V.width*.5,0,0),W.halfHeight.set(0,V.height*.5,0),s.rectArea[x]=W,x++}else if(V.isPointLight){const W=n.get(V);if(W.color.copy(V.color).multiplyScalar(V.intensity),W.distance=V.distance,W.decay=V.decay,V.castShadow){const re=V.shadow,Q=a.get(V);Q.shadowIntensity=re.intensity,Q.shadowBias=re.bias,Q.shadowNormalBias=re.normalBias,Q.shadowRadius=re.radius,Q.shadowMapSize=re.mapSize,Q.shadowCameraNear=re.camera.near,Q.shadowCameraFar=re.camera.far,s.pointShadow[T]=Q,s.pointShadowMap[T]=pe,s.pointShadowMatrix[T]=V.shadow.matrix,O++}s.point[T]=W,T++}else if(V.isHemisphereLight){const W=n.get(V);W.skyColor.copy(V.color).multiplyScalar(oe),W.groundColor.copy(V.groundColor).multiplyScalar(oe),s.hemi[y]=W,y++}}x>0&&(o.has("OES_texture_float_linear")===!0?(s.rectAreaLTC1=Ie.LTC_FLOAT_1,s.rectAreaLTC2=Ie.LTC_FLOAT_2):(s.rectAreaLTC1=Ie.LTC_HALF_1,s.rectAreaLTC2=Ie.LTC_HALF_2)),s.ambient[0]=S,s.ambient[1]=m,s.ambient[2]=M;const X=s.hash;(X.directionalLength!==b||X.pointLength!==T||X.spotLength!==w||X.rectAreaLength!==x||X.hemiLength!==y||X.numDirectionalShadows!==C||X.numPointShadows!==O||X.numSpotShadows!==N||X.numSpotMaps!==j||X.numLightProbes!==B)&&(s.directional.length=b,s.spot.length=w,s.rectArea.length=x,s.point.length=T,s.hemi.length=y,s.directionalShadow.length=C,s.directionalShadowMap.length=C,s.pointShadow.length=O,s.pointShadowMap.length=O,s.spotShadow.length=N,s.spotShadowMap.length=N,s.directionalShadowMatrix.length=C,s.pointShadowMatrix.length=O,s.spotLightMatrix.length=N+j-H,s.spotLightMap.length=j,s.numSpotLightShadowsWithMaps=H,s.numLightProbes=B,X.directionalLength=b,X.pointLength=T,X.spotLength=w,X.rectAreaLength=x,X.hemiLength=y,X.numDirectionalShadows=C,X.numPointShadows=O,X.numSpotShadows=N,X.numSpotMaps=j,X.numLightProbes=B,s.version=QC++)}function p(v,S){let m=0,M=0,b=0,T=0,w=0;const x=S.matrixWorldInverse;for(let y=0,C=v.length;y<C;y++){const O=v[y];if(O.isDirectionalLight){const N=s.directional[m];N.direction.setFromMatrixPosition(O.matrixWorld),c.setFromMatrixPosition(O.target.matrixWorld),N.direction.sub(c),N.direction.transformDirection(x),m++}else if(O.isSpotLight){const N=s.spot[b];N.position.setFromMatrixPosition(O.matrixWorld),N.position.applyMatrix4(x),N.direction.setFromMatrixPosition(O.matrixWorld),c.setFromMatrixPosition(O.target.matrixWorld),N.direction.sub(c),N.direction.transformDirection(x),b++}else if(O.isRectAreaLight){const N=s.rectArea[T];N.position.setFromMatrixPosition(O.matrixWorld),N.position.applyMatrix4(x),h.identity(),f.copy(O.matrixWorld),f.premultiply(x),h.extractRotation(f),N.halfWidth.set(O.width*.5,0,0),N.halfHeight.set(0,O.height*.5,0),N.halfWidth.applyMatrix4(h),N.halfHeight.applyMatrix4(h),T++}else if(O.isPointLight){const N=s.point[M];N.position.setFromMatrixPosition(O.matrixWorld),N.position.applyMatrix4(x),M++}else if(O.isHemisphereLight){const N=s.hemi[w];N.direction.setFromMatrixPosition(O.matrixWorld),N.direction.transformDirection(x),w++}}}return{setup:d,setupView:p,state:s}}function rx(o){const n=new $C(o),a=[],s=[];function c(S){v.camera=S,a.length=0,s.length=0}function f(S){a.push(S)}function h(S){s.push(S)}function d(){n.setup(a)}function p(S){n.setupView(a,S)}const v={lightsArray:a,shadowsArray:s,camera:null,lights:n,transmissionRenderTarget:{}};return{init:c,state:v,setupLights:d,setupLightsView:p,pushLight:f,pushShadow:h}}function eR(o){let n=new WeakMap;function a(c,f=0){const h=n.get(c);let d;return h===void 0?(d=new rx(o),n.set(c,[d])):f>=h.length?(d=new rx(o),h.push(d)):d=h[f],d}function s(){n=new WeakMap}return{get:a,dispose:s}}const tR=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,nR=`uniform sampler2D shadow_pass;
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
}`;function iR(o,n,a){let s=new Zx;const c=new kt,f=new kt,h=new on,d=new RE({depthPacking:Hb}),p=new wE,v={},S=a.maxTextureSize,m={[fr]:Qn,[Qn]:fr,[Zi]:Zi},M=new dr({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new kt},radius:{value:4}},vertexShader:tR,fragmentShader:nR}),b=M.clone();b.defines.HORIZONTAL_PASS=1;const T=new bi;T.setAttribute("position",new Kn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const w=new Qi(T,M),x=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Cx;let y=this.type;this.render=function(H,B,X){if(x.enabled===!1||x.autoUpdate===!1&&x.needsUpdate===!1||H.length===0)return;const z=o.getRenderTarget(),U=o.getActiveCubeFace(),V=o.getActiveMipmapLevel(),fe=o.state;fe.setBlending(cr),fe.buffers.color.setClear(1,1,1,1),fe.buffers.depth.setTest(!0),fe.setScissorTest(!1);const oe=y!==Ma&&this.type===Ma,ye=y===Ma&&this.type!==Ma;for(let pe=0,W=H.length;pe<W;pe++){const re=H[pe],Q=re.shadow;if(Q===void 0){console.warn("THREE.WebGLShadowMap:",re,"has no shadow.");continue}if(Q.autoUpdate===!1&&Q.needsUpdate===!1)continue;c.copy(Q.mapSize);const de=Q.getFrameExtents();if(c.multiply(de),f.copy(Q.mapSize),(c.x>S||c.y>S)&&(c.x>S&&(f.x=Math.floor(S/de.x),c.x=f.x*de.x,Q.mapSize.x=f.x),c.y>S&&(f.y=Math.floor(S/de.y),c.y=f.y*de.y,Q.mapSize.y=f.y)),Q.map===null||oe===!0||ye===!0){const Pe=this.type!==Ma?{minFilter:zi,magFilter:zi}:{};Q.map!==null&&Q.map.dispose(),Q.map=new Zr(c.x,c.y,Pe),Q.map.texture.name=re.name+".shadowMap",Q.camera.updateProjectionMatrix()}o.setRenderTarget(Q.map),o.clear();const Se=Q.getViewportCount();for(let Pe=0;Pe<Se;Pe++){const tt=Q.getViewport(Pe);h.set(f.x*tt.x,f.y*tt.y,f.x*tt.z,f.y*tt.w),fe.viewport(h),Q.updateMatrices(re,Pe),s=Q.getFrustum(),N(B,X,Q.camera,re,this.type)}Q.isPointLightShadow!==!0&&this.type===Ma&&C(Q,X),Q.needsUpdate=!1}y=this.type,x.needsUpdate=!1,o.setRenderTarget(z,U,V)};function C(H,B){const X=n.update(w);M.defines.VSM_SAMPLES!==H.blurSamples&&(M.defines.VSM_SAMPLES=H.blurSamples,b.defines.VSM_SAMPLES=H.blurSamples,M.needsUpdate=!0,b.needsUpdate=!0),H.mapPass===null&&(H.mapPass=new Zr(c.x,c.y)),M.uniforms.shadow_pass.value=H.map.texture,M.uniforms.resolution.value=H.mapSize,M.uniforms.radius.value=H.radius,o.setRenderTarget(H.mapPass),o.clear(),o.renderBufferDirect(B,null,X,M,w,null),b.uniforms.shadow_pass.value=H.mapPass.texture,b.uniforms.resolution.value=H.mapSize,b.uniforms.radius.value=H.radius,o.setRenderTarget(H.map),o.clear(),o.renderBufferDirect(B,null,X,b,w,null)}function O(H,B,X,z){let U=null;const V=X.isPointLight===!0?H.customDistanceMaterial:H.customDepthMaterial;if(V!==void 0)U=V;else if(U=X.isPointLight===!0?p:d,o.localClippingEnabled&&B.clipShadows===!0&&Array.isArray(B.clippingPlanes)&&B.clippingPlanes.length!==0||B.displacementMap&&B.displacementScale!==0||B.alphaMap&&B.alphaTest>0||B.map&&B.alphaTest>0||B.alphaToCoverage===!0){const fe=U.uuid,oe=B.uuid;let ye=v[fe];ye===void 0&&(ye={},v[fe]=ye);let pe=ye[oe];pe===void 0&&(pe=U.clone(),ye[oe]=pe,B.addEventListener("dispose",j)),U=pe}if(U.visible=B.visible,U.wireframe=B.wireframe,z===Ma?U.side=B.shadowSide!==null?B.shadowSide:B.side:U.side=B.shadowSide!==null?B.shadowSide:m[B.side],U.alphaMap=B.alphaMap,U.alphaTest=B.alphaToCoverage===!0?.5:B.alphaTest,U.map=B.map,U.clipShadows=B.clipShadows,U.clippingPlanes=B.clippingPlanes,U.clipIntersection=B.clipIntersection,U.displacementMap=B.displacementMap,U.displacementScale=B.displacementScale,U.displacementBias=B.displacementBias,U.wireframeLinewidth=B.wireframeLinewidth,U.linewidth=B.linewidth,X.isPointLight===!0&&U.isMeshDistanceMaterial===!0){const fe=o.properties.get(U);fe.light=X}return U}function N(H,B,X,z,U){if(H.visible===!1)return;if(H.layers.test(B.layers)&&(H.isMesh||H.isLine||H.isPoints)&&(H.castShadow||H.receiveShadow&&U===Ma)&&(!H.frustumCulled||s.intersectsObject(H))){H.modelViewMatrix.multiplyMatrices(X.matrixWorldInverse,H.matrixWorld);const oe=n.update(H),ye=H.material;if(Array.isArray(ye)){const pe=oe.groups;for(let W=0,re=pe.length;W<re;W++){const Q=pe[W],de=ye[Q.materialIndex];if(de&&de.visible){const Se=O(H,de,z,U);H.onBeforeShadow(o,H,B,X,oe,Se,Q),o.renderBufferDirect(X,null,oe,Se,H,Q),H.onAfterShadow(o,H,B,X,oe,Se,Q)}}}else if(ye.visible){const pe=O(H,ye,z,U);H.onBeforeShadow(o,H,B,X,oe,pe,null),o.renderBufferDirect(X,null,oe,pe,H,null),H.onAfterShadow(o,H,B,X,oe,pe,null)}}const fe=H.children;for(let oe=0,ye=fe.length;oe<ye;oe++)N(fe[oe],B,X,z,U)}function j(H){H.target.removeEventListener("dispose",j);for(const X in v){const z=v[X],U=H.target.uuid;U in z&&(z[U].dispose(),delete z[U])}}}const aR={[Xh]:Wh,[qh]:Kh,[Yh]:Qh,[eo]:Zh,[Wh]:Xh,[Kh]:qh,[Qh]:Yh,[Zh]:eo};function rR(o,n){function a(){let k=!1;const He=new on;let he=null;const Me=new on(0,0,0,0);return{setMask:function(Fe){he!==Fe&&!k&&(o.colorMask(Fe,Fe,Fe,Fe),he=Fe)},setLocked:function(Fe){k=Fe},setClear:function(Fe,Ge,ut,$t,xn){xn===!0&&(Fe*=$t,Ge*=$t,ut*=$t),He.set(Fe,Ge,ut,$t),Me.equals(He)===!1&&(o.clearColor(Fe,Ge,ut,$t),Me.copy(He))},reset:function(){k=!1,he=null,Me.set(-1,0,0,0)}}}function s(){let k=!1,He=!1,he=null,Me=null,Fe=null;return{setReversed:function(Ge){if(He!==Ge){const ut=n.get("EXT_clip_control");Ge?ut.clipControlEXT(ut.LOWER_LEFT_EXT,ut.ZERO_TO_ONE_EXT):ut.clipControlEXT(ut.LOWER_LEFT_EXT,ut.NEGATIVE_ONE_TO_ONE_EXT),He=Ge;const $t=Fe;Fe=null,this.setClear($t)}},getReversed:function(){return He},setTest:function(Ge){Ge?ue(o.DEPTH_TEST):Ce(o.DEPTH_TEST)},setMask:function(Ge){he!==Ge&&!k&&(o.depthMask(Ge),he=Ge)},setFunc:function(Ge){if(He&&(Ge=aR[Ge]),Me!==Ge){switch(Ge){case Xh:o.depthFunc(o.NEVER);break;case Wh:o.depthFunc(o.ALWAYS);break;case qh:o.depthFunc(o.LESS);break;case eo:o.depthFunc(o.LEQUAL);break;case Yh:o.depthFunc(o.EQUAL);break;case Zh:o.depthFunc(o.GEQUAL);break;case Kh:o.depthFunc(o.GREATER);break;case Qh:o.depthFunc(o.NOTEQUAL);break;default:o.depthFunc(o.LEQUAL)}Me=Ge}},setLocked:function(Ge){k=Ge},setClear:function(Ge){Fe!==Ge&&(He&&(Ge=1-Ge),o.clearDepth(Ge),Fe=Ge)},reset:function(){k=!1,he=null,Me=null,Fe=null,He=!1}}}function c(){let k=!1,He=null,he=null,Me=null,Fe=null,Ge=null,ut=null,$t=null,xn=null;return{setTest:function(Rt){k||(Rt?ue(o.STENCIL_TEST):Ce(o.STENCIL_TEST))},setMask:function(Rt){He!==Rt&&!k&&(o.stencilMask(Rt),He=Rt)},setFunc:function(Rt,Qt,yn){(he!==Rt||Me!==Qt||Fe!==yn)&&(o.stencilFunc(Rt,Qt,yn),he=Rt,Me=Qt,Fe=yn)},setOp:function(Rt,Qt,yn){(Ge!==Rt||ut!==Qt||$t!==yn)&&(o.stencilOp(Rt,Qt,yn),Ge=Rt,ut=Qt,$t=yn)},setLocked:function(Rt){k=Rt},setClear:function(Rt){xn!==Rt&&(o.clearStencil(Rt),xn=Rt)},reset:function(){k=!1,He=null,he=null,Me=null,Fe=null,Ge=null,ut=null,$t=null,xn=null}}}const f=new a,h=new s,d=new c,p=new WeakMap,v=new WeakMap;let S={},m={},M=new WeakMap,b=[],T=null,w=!1,x=null,y=null,C=null,O=null,N=null,j=null,H=null,B=new zt(0,0,0),X=0,z=!1,U=null,V=null,fe=null,oe=null,ye=null;const pe=o.getParameter(o.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let W=!1,re=0;const Q=o.getParameter(o.VERSION);Q.indexOf("WebGL")!==-1?(re=parseFloat(/^WebGL (\d)/.exec(Q)[1]),W=re>=1):Q.indexOf("OpenGL ES")!==-1&&(re=parseFloat(/^OpenGL ES (\d)/.exec(Q)[1]),W=re>=2);let de=null,Se={};const Pe=o.getParameter(o.SCISSOR_BOX),tt=o.getParameter(o.VIEWPORT),ft=new on().fromArray(Pe),D=new on().fromArray(tt);function Z(k,He,he,Me){const Fe=new Uint8Array(4),Ge=o.createTexture();o.bindTexture(k,Ge),o.texParameteri(k,o.TEXTURE_MIN_FILTER,o.NEAREST),o.texParameteri(k,o.TEXTURE_MAG_FILTER,o.NEAREST);for(let ut=0;ut<he;ut++)k===o.TEXTURE_3D||k===o.TEXTURE_2D_ARRAY?o.texImage3D(He,0,o.RGBA,1,1,Me,0,o.RGBA,o.UNSIGNED_BYTE,Fe):o.texImage2D(He+ut,0,o.RGBA,1,1,0,o.RGBA,o.UNSIGNED_BYTE,Fe);return Ge}const ve={};ve[o.TEXTURE_2D]=Z(o.TEXTURE_2D,o.TEXTURE_2D,1),ve[o.TEXTURE_CUBE_MAP]=Z(o.TEXTURE_CUBE_MAP,o.TEXTURE_CUBE_MAP_POSITIVE_X,6),ve[o.TEXTURE_2D_ARRAY]=Z(o.TEXTURE_2D_ARRAY,o.TEXTURE_2D_ARRAY,1,1),ve[o.TEXTURE_3D]=Z(o.TEXTURE_3D,o.TEXTURE_3D,1,1),f.setClear(0,0,0,1),h.setClear(1),d.setClear(0),ue(o.DEPTH_TEST),h.setFunc(eo),ke(!1),qe(c_),ue(o.CULL_FACE),L(cr);function ue(k){S[k]!==!0&&(o.enable(k),S[k]=!0)}function Ce(k){S[k]!==!1&&(o.disable(k),S[k]=!1)}function be(k,He){return m[k]!==He?(o.bindFramebuffer(k,He),m[k]=He,k===o.DRAW_FRAMEBUFFER&&(m[o.FRAMEBUFFER]=He),k===o.FRAMEBUFFER&&(m[o.DRAW_FRAMEBUFFER]=He),!0):!1}function Ae(k,He){let he=b,Me=!1;if(k){he=M.get(He),he===void 0&&(he=[],M.set(He,he));const Fe=k.textures;if(he.length!==Fe.length||he[0]!==o.COLOR_ATTACHMENT0){for(let Ge=0,ut=Fe.length;Ge<ut;Ge++)he[Ge]=o.COLOR_ATTACHMENT0+Ge;he.length=Fe.length,Me=!0}}else he[0]!==o.BACK&&(he[0]=o.BACK,Me=!0);Me&&o.drawBuffers(he)}function Ee(k){return T!==k?(o.useProgram(k),T=k,!0):!1}const F={[kr]:o.FUNC_ADD,[db]:o.FUNC_SUBTRACT,[hb]:o.FUNC_REVERSE_SUBTRACT};F[pb]=o.MIN,F[mb]=o.MAX;const te={[gb]:o.ZERO,[vb]:o.ONE,[_b]:o.SRC_COLOR,[jh]:o.SRC_ALPHA,[Eb]:o.SRC_ALPHA_SATURATE,[Mb]:o.DST_COLOR,[yb]:o.DST_ALPHA,[xb]:o.ONE_MINUS_SRC_COLOR,[kh]:o.ONE_MINUS_SRC_ALPHA,[bb]:o.ONE_MINUS_DST_COLOR,[Sb]:o.ONE_MINUS_DST_ALPHA,[Tb]:o.CONSTANT_COLOR,[Ab]:o.ONE_MINUS_CONSTANT_COLOR,[Cb]:o.CONSTANT_ALPHA,[Rb]:o.ONE_MINUS_CONSTANT_ALPHA};function L(k,He,he,Me,Fe,Ge,ut,$t,xn,Rt){if(k===cr){w===!0&&(Ce(o.BLEND),w=!1);return}if(w===!1&&(ue(o.BLEND),w=!0),k!==fb){if(k!==x||Rt!==z){if((y!==kr||N!==kr)&&(o.blendEquation(o.FUNC_ADD),y=kr,N=kr),Rt)switch(k){case Js:o.blendFuncSeparate(o.ONE,o.ONE_MINUS_SRC_ALPHA,o.ONE,o.ONE_MINUS_SRC_ALPHA);break;case cl:o.blendFunc(o.ONE,o.ONE);break;case u_:o.blendFuncSeparate(o.ZERO,o.ONE_MINUS_SRC_COLOR,o.ZERO,o.ONE);break;case f_:o.blendFuncSeparate(o.ZERO,o.SRC_COLOR,o.ZERO,o.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",k);break}else switch(k){case Js:o.blendFuncSeparate(o.SRC_ALPHA,o.ONE_MINUS_SRC_ALPHA,o.ONE,o.ONE_MINUS_SRC_ALPHA);break;case cl:o.blendFunc(o.SRC_ALPHA,o.ONE);break;case u_:o.blendFuncSeparate(o.ZERO,o.ONE_MINUS_SRC_COLOR,o.ZERO,o.ONE);break;case f_:o.blendFunc(o.ZERO,o.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",k);break}C=null,O=null,j=null,H=null,B.set(0,0,0),X=0,x=k,z=Rt}return}Fe=Fe||He,Ge=Ge||he,ut=ut||Me,(He!==y||Fe!==N)&&(o.blendEquationSeparate(F[He],F[Fe]),y=He,N=Fe),(he!==C||Me!==O||Ge!==j||ut!==H)&&(o.blendFuncSeparate(te[he],te[Me],te[Ge],te[ut]),C=he,O=Me,j=Ge,H=ut),($t.equals(B)===!1||xn!==X)&&(o.blendColor($t.r,$t.g,$t.b,xn),B.copy($t),X=xn),x=k,z=!1}function Re(k,He){k.side===Zi?Ce(o.CULL_FACE):ue(o.CULL_FACE);let he=k.side===Qn;He&&(he=!he),ke(he),k.blending===Js&&k.transparent===!1?L(cr):L(k.blending,k.blendEquation,k.blendSrc,k.blendDst,k.blendEquationAlpha,k.blendSrcAlpha,k.blendDstAlpha,k.blendColor,k.blendAlpha,k.premultipliedAlpha),h.setFunc(k.depthFunc),h.setTest(k.depthTest),h.setMask(k.depthWrite),f.setMask(k.colorWrite);const Me=k.stencilWrite;d.setTest(Me),Me&&(d.setMask(k.stencilWriteMask),d.setFunc(k.stencilFunc,k.stencilRef,k.stencilFuncMask),d.setOp(k.stencilFail,k.stencilZFail,k.stencilZPass)),Et(k.polygonOffset,k.polygonOffsetFactor,k.polygonOffsetUnits),k.alphaToCoverage===!0?ue(o.SAMPLE_ALPHA_TO_COVERAGE):Ce(o.SAMPLE_ALPHA_TO_COVERAGE)}function ke(k){U!==k&&(k?o.frontFace(o.CW):o.frontFace(o.CCW),U=k)}function qe(k){k!==lb?(ue(o.CULL_FACE),k!==V&&(k===c_?o.cullFace(o.BACK):k===cb?o.cullFace(o.FRONT):o.cullFace(o.FRONT_AND_BACK))):Ce(o.CULL_FACE),V=k}function Le(k){k!==fe&&(W&&o.lineWidth(k),fe=k)}function Et(k,He,he){k?(ue(o.POLYGON_OFFSET_FILL),(oe!==He||ye!==he)&&(o.polygonOffset(He,he),oe=He,ye=he)):Ce(o.POLYGON_OFFSET_FILL)}function Ze(k){k?ue(o.SCISSOR_TEST):Ce(o.SCISSOR_TEST)}function P(k){k===void 0&&(k=o.TEXTURE0+pe-1),de!==k&&(o.activeTexture(k),de=k)}function A(k,He,he){he===void 0&&(de===null?he=o.TEXTURE0+pe-1:he=de);let Me=Se[he];Me===void 0&&(Me={type:void 0,texture:void 0},Se[he]=Me),(Me.type!==k||Me.texture!==He)&&(de!==he&&(o.activeTexture(he),de=he),o.bindTexture(k,He||ve[k]),Me.type=k,Me.texture=He)}function ie(){const k=Se[de];k!==void 0&&k.type!==void 0&&(o.bindTexture(k.type,null),k.type=void 0,k.texture=void 0)}function xe(){try{o.compressedTexImage2D(...arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function Te(){try{o.compressedTexImage3D(...arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function _e(){try{o.texSubImage2D(...arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function Ye(){try{o.texSubImage3D(...arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function Be(){try{o.compressedTexSubImage2D(...arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function Je(){try{o.compressedTexSubImage3D(...arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function it(){try{o.texStorage2D(...arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function we(){try{o.texStorage3D(...arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function Xe(){try{o.texImage2D(...arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function at(){try{o.texImage3D(...arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function st(k){ft.equals(k)===!1&&(o.scissor(k.x,k.y,k.z,k.w),ft.copy(k))}function je(k){D.equals(k)===!1&&(o.viewport(k.x,k.y,k.z,k.w),D.copy(k))}function yt(k,He){let he=v.get(He);he===void 0&&(he=new WeakMap,v.set(He,he));let Me=he.get(k);Me===void 0&&(Me=o.getUniformBlockIndex(He,k.name),he.set(k,Me))}function dt(k,He){const Me=v.get(He).get(k);p.get(He)!==Me&&(o.uniformBlockBinding(He,Me,k.__bindingPointIndex),p.set(He,Me))}function Gt(){o.disable(o.BLEND),o.disable(o.CULL_FACE),o.disable(o.DEPTH_TEST),o.disable(o.POLYGON_OFFSET_FILL),o.disable(o.SCISSOR_TEST),o.disable(o.STENCIL_TEST),o.disable(o.SAMPLE_ALPHA_TO_COVERAGE),o.blendEquation(o.FUNC_ADD),o.blendFunc(o.ONE,o.ZERO),o.blendFuncSeparate(o.ONE,o.ZERO,o.ONE,o.ZERO),o.blendColor(0,0,0,0),o.colorMask(!0,!0,!0,!0),o.clearColor(0,0,0,0),o.depthMask(!0),o.depthFunc(o.LESS),h.setReversed(!1),o.clearDepth(1),o.stencilMask(4294967295),o.stencilFunc(o.ALWAYS,0,4294967295),o.stencilOp(o.KEEP,o.KEEP,o.KEEP),o.clearStencil(0),o.cullFace(o.BACK),o.frontFace(o.CCW),o.polygonOffset(0,0),o.activeTexture(o.TEXTURE0),o.bindFramebuffer(o.FRAMEBUFFER,null),o.bindFramebuffer(o.DRAW_FRAMEBUFFER,null),o.bindFramebuffer(o.READ_FRAMEBUFFER,null),o.useProgram(null),o.lineWidth(1),o.scissor(0,0,o.canvas.width,o.canvas.height),o.viewport(0,0,o.canvas.width,o.canvas.height),S={},de=null,Se={},m={},M=new WeakMap,b=[],T=null,w=!1,x=null,y=null,C=null,O=null,N=null,j=null,H=null,B=new zt(0,0,0),X=0,z=!1,U=null,V=null,fe=null,oe=null,ye=null,ft.set(0,0,o.canvas.width,o.canvas.height),D.set(0,0,o.canvas.width,o.canvas.height),f.reset(),h.reset(),d.reset()}return{buffers:{color:f,depth:h,stencil:d},enable:ue,disable:Ce,bindFramebuffer:be,drawBuffers:Ae,useProgram:Ee,setBlending:L,setMaterial:Re,setFlipSided:ke,setCullFace:qe,setLineWidth:Le,setPolygonOffset:Et,setScissorTest:Ze,activeTexture:P,bindTexture:A,unbindTexture:ie,compressedTexImage2D:xe,compressedTexImage3D:Te,texImage2D:Xe,texImage3D:at,updateUBOMapping:yt,uniformBlockBinding:dt,texStorage2D:it,texStorage3D:we,texSubImage2D:_e,texSubImage3D:Ye,compressedTexSubImage2D:Be,compressedTexSubImage3D:Je,scissor:st,viewport:je,reset:Gt}}function sR(o,n,a,s,c,f,h){const d=n.has("WEBGL_multisampled_render_to_texture")?n.get("WEBGL_multisampled_render_to_texture"):null,p=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),v=new kt,S=new WeakMap;let m;const M=new WeakMap;let b=!1;try{b=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function T(P,A){return b?new OffscreenCanvas(P,A):Au("canvas")}function w(P,A,ie){let xe=1;const Te=Ze(P);if((Te.width>ie||Te.height>ie)&&(xe=ie/Math.max(Te.width,Te.height)),xe<1)if(typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&P instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&P instanceof ImageBitmap||typeof VideoFrame<"u"&&P instanceof VideoFrame){const _e=Math.floor(xe*Te.width),Ye=Math.floor(xe*Te.height);m===void 0&&(m=T(_e,Ye));const Be=A?T(_e,Ye):m;return Be.width=_e,Be.height=Ye,Be.getContext("2d").drawImage(P,0,0,_e,Ye),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+Te.width+"x"+Te.height+") to ("+_e+"x"+Ye+")."),Be}else return"data"in P&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+Te.width+"x"+Te.height+")."),P;return P}function x(P){return P.generateMipmaps}function y(P){o.generateMipmap(P)}function C(P){return P.isWebGLCubeRenderTarget?o.TEXTURE_CUBE_MAP:P.isWebGL3DRenderTarget?o.TEXTURE_3D:P.isWebGLArrayRenderTarget||P.isCompressedArrayTexture?o.TEXTURE_2D_ARRAY:o.TEXTURE_2D}function O(P,A,ie,xe,Te=!1){if(P!==null){if(o[P]!==void 0)return o[P];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+P+"'")}let _e=A;if(A===o.RED&&(ie===o.FLOAT&&(_e=o.R32F),ie===o.HALF_FLOAT&&(_e=o.R16F),ie===o.UNSIGNED_BYTE&&(_e=o.R8)),A===o.RED_INTEGER&&(ie===o.UNSIGNED_BYTE&&(_e=o.R8UI),ie===o.UNSIGNED_SHORT&&(_e=o.R16UI),ie===o.UNSIGNED_INT&&(_e=o.R32UI),ie===o.BYTE&&(_e=o.R8I),ie===o.SHORT&&(_e=o.R16I),ie===o.INT&&(_e=o.R32I)),A===o.RG&&(ie===o.FLOAT&&(_e=o.RG32F),ie===o.HALF_FLOAT&&(_e=o.RG16F),ie===o.UNSIGNED_BYTE&&(_e=o.RG8)),A===o.RG_INTEGER&&(ie===o.UNSIGNED_BYTE&&(_e=o.RG8UI),ie===o.UNSIGNED_SHORT&&(_e=o.RG16UI),ie===o.UNSIGNED_INT&&(_e=o.RG32UI),ie===o.BYTE&&(_e=o.RG8I),ie===o.SHORT&&(_e=o.RG16I),ie===o.INT&&(_e=o.RG32I)),A===o.RGB_INTEGER&&(ie===o.UNSIGNED_BYTE&&(_e=o.RGB8UI),ie===o.UNSIGNED_SHORT&&(_e=o.RGB16UI),ie===o.UNSIGNED_INT&&(_e=o.RGB32UI),ie===o.BYTE&&(_e=o.RGB8I),ie===o.SHORT&&(_e=o.RGB16I),ie===o.INT&&(_e=o.RGB32I)),A===o.RGBA_INTEGER&&(ie===o.UNSIGNED_BYTE&&(_e=o.RGBA8UI),ie===o.UNSIGNED_SHORT&&(_e=o.RGBA16UI),ie===o.UNSIGNED_INT&&(_e=o.RGBA32UI),ie===o.BYTE&&(_e=o.RGBA8I),ie===o.SHORT&&(_e=o.RGBA16I),ie===o.INT&&(_e=o.RGBA32I)),A===o.RGB&&ie===o.UNSIGNED_INT_5_9_9_9_REV&&(_e=o.RGB9_E5),A===o.RGBA){const Ye=Te?Eu:Ot.getTransfer(xe);ie===o.FLOAT&&(_e=o.RGBA32F),ie===o.HALF_FLOAT&&(_e=o.RGBA16F),ie===o.UNSIGNED_BYTE&&(_e=Ye===jt?o.SRGB8_ALPHA8:o.RGBA8),ie===o.UNSIGNED_SHORT_4_4_4_4&&(_e=o.RGBA4),ie===o.UNSIGNED_SHORT_5_5_5_1&&(_e=o.RGB5_A1)}return(_e===o.R16F||_e===o.R32F||_e===o.RG16F||_e===o.RG32F||_e===o.RGBA16F||_e===o.RGBA32F)&&n.get("EXT_color_buffer_float"),_e}function N(P,A){let ie;return P?A===null||A===Yr||A===dl?ie=o.DEPTH24_STENCIL8:A===ba?ie=o.DEPTH32F_STENCIL8:A===fl&&(ie=o.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):A===null||A===Yr||A===dl?ie=o.DEPTH_COMPONENT24:A===ba?ie=o.DEPTH_COMPONENT32F:A===fl&&(ie=o.DEPTH_COMPONENT16),ie}function j(P,A){return x(P)===!0||P.isFramebufferTexture&&P.minFilter!==zi&&P.minFilter!==Ki?Math.log2(Math.max(A.width,A.height))+1:P.mipmaps!==void 0&&P.mipmaps.length>0?P.mipmaps.length:P.isCompressedTexture&&Array.isArray(P.image)?A.mipmaps.length:1}function H(P){const A=P.target;A.removeEventListener("dispose",H),X(A),A.isVideoTexture&&S.delete(A)}function B(P){const A=P.target;A.removeEventListener("dispose",B),U(A)}function X(P){const A=s.get(P);if(A.__webglInit===void 0)return;const ie=P.source,xe=M.get(ie);if(xe){const Te=xe[A.__cacheKey];Te.usedTimes--,Te.usedTimes===0&&z(P),Object.keys(xe).length===0&&M.delete(ie)}s.remove(P)}function z(P){const A=s.get(P);o.deleteTexture(A.__webglTexture);const ie=P.source,xe=M.get(ie);delete xe[A.__cacheKey],h.memory.textures--}function U(P){const A=s.get(P);if(P.depthTexture&&(P.depthTexture.dispose(),s.remove(P.depthTexture)),P.isWebGLCubeRenderTarget)for(let xe=0;xe<6;xe++){if(Array.isArray(A.__webglFramebuffer[xe]))for(let Te=0;Te<A.__webglFramebuffer[xe].length;Te++)o.deleteFramebuffer(A.__webglFramebuffer[xe][Te]);else o.deleteFramebuffer(A.__webglFramebuffer[xe]);A.__webglDepthbuffer&&o.deleteRenderbuffer(A.__webglDepthbuffer[xe])}else{if(Array.isArray(A.__webglFramebuffer))for(let xe=0;xe<A.__webglFramebuffer.length;xe++)o.deleteFramebuffer(A.__webglFramebuffer[xe]);else o.deleteFramebuffer(A.__webglFramebuffer);if(A.__webglDepthbuffer&&o.deleteRenderbuffer(A.__webglDepthbuffer),A.__webglMultisampledFramebuffer&&o.deleteFramebuffer(A.__webglMultisampledFramebuffer),A.__webglColorRenderbuffer)for(let xe=0;xe<A.__webglColorRenderbuffer.length;xe++)A.__webglColorRenderbuffer[xe]&&o.deleteRenderbuffer(A.__webglColorRenderbuffer[xe]);A.__webglDepthRenderbuffer&&o.deleteRenderbuffer(A.__webglDepthRenderbuffer)}const ie=P.textures;for(let xe=0,Te=ie.length;xe<Te;xe++){const _e=s.get(ie[xe]);_e.__webglTexture&&(o.deleteTexture(_e.__webglTexture),h.memory.textures--),s.remove(ie[xe])}s.remove(P)}let V=0;function fe(){V=0}function oe(){const P=V;return P>=c.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+P+" texture units while this GPU supports only "+c.maxTextures),V+=1,P}function ye(P){const A=[];return A.push(P.wrapS),A.push(P.wrapT),A.push(P.wrapR||0),A.push(P.magFilter),A.push(P.minFilter),A.push(P.anisotropy),A.push(P.internalFormat),A.push(P.format),A.push(P.type),A.push(P.generateMipmaps),A.push(P.premultiplyAlpha),A.push(P.flipY),A.push(P.unpackAlignment),A.push(P.colorSpace),A.join()}function pe(P,A){const ie=s.get(P);if(P.isVideoTexture&&Le(P),P.isRenderTargetTexture===!1&&P.version>0&&ie.__version!==P.version){const xe=P.image;if(xe===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(xe.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{D(ie,P,A);return}}a.bindTexture(o.TEXTURE_2D,ie.__webglTexture,o.TEXTURE0+A)}function W(P,A){const ie=s.get(P);if(P.version>0&&ie.__version!==P.version){D(ie,P,A);return}a.bindTexture(o.TEXTURE_2D_ARRAY,ie.__webglTexture,o.TEXTURE0+A)}function re(P,A){const ie=s.get(P);if(P.version>0&&ie.__version!==P.version){D(ie,P,A);return}a.bindTexture(o.TEXTURE_3D,ie.__webglTexture,o.TEXTURE0+A)}function Q(P,A){const ie=s.get(P);if(P.version>0&&ie.__version!==P.version){Z(ie,P,A);return}a.bindTexture(o.TEXTURE_CUBE_MAP,ie.__webglTexture,o.TEXTURE0+A)}const de={[ep]:o.REPEAT,[Wr]:o.CLAMP_TO_EDGE,[tp]:o.MIRRORED_REPEAT},Se={[zi]:o.NEAREST,[Bb]:o.NEAREST_MIPMAP_NEAREST,[Wc]:o.NEAREST_MIPMAP_LINEAR,[Ki]:o.LINEAR,[uh]:o.LINEAR_MIPMAP_NEAREST,[qr]:o.LINEAR_MIPMAP_LINEAR},Pe={[jb]:o.NEVER,[Zb]:o.ALWAYS,[kb]:o.LESS,[Bx]:o.LEQUAL,[Xb]:o.EQUAL,[Yb]:o.GEQUAL,[Wb]:o.GREATER,[qb]:o.NOTEQUAL};function tt(P,A){if(A.type===ba&&n.has("OES_texture_float_linear")===!1&&(A.magFilter===Ki||A.magFilter===uh||A.magFilter===Wc||A.magFilter===qr||A.minFilter===Ki||A.minFilter===uh||A.minFilter===Wc||A.minFilter===qr)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),o.texParameteri(P,o.TEXTURE_WRAP_S,de[A.wrapS]),o.texParameteri(P,o.TEXTURE_WRAP_T,de[A.wrapT]),(P===o.TEXTURE_3D||P===o.TEXTURE_2D_ARRAY)&&o.texParameteri(P,o.TEXTURE_WRAP_R,de[A.wrapR]),o.texParameteri(P,o.TEXTURE_MAG_FILTER,Se[A.magFilter]),o.texParameteri(P,o.TEXTURE_MIN_FILTER,Se[A.minFilter]),A.compareFunction&&(o.texParameteri(P,o.TEXTURE_COMPARE_MODE,o.COMPARE_REF_TO_TEXTURE),o.texParameteri(P,o.TEXTURE_COMPARE_FUNC,Pe[A.compareFunction])),n.has("EXT_texture_filter_anisotropic")===!0){if(A.magFilter===zi||A.minFilter!==Wc&&A.minFilter!==qr||A.type===ba&&n.has("OES_texture_float_linear")===!1)return;if(A.anisotropy>1||s.get(A).__currentAnisotropy){const ie=n.get("EXT_texture_filter_anisotropic");o.texParameterf(P,ie.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(A.anisotropy,c.getMaxAnisotropy())),s.get(A).__currentAnisotropy=A.anisotropy}}}function ft(P,A){let ie=!1;P.__webglInit===void 0&&(P.__webglInit=!0,A.addEventListener("dispose",H));const xe=A.source;let Te=M.get(xe);Te===void 0&&(Te={},M.set(xe,Te));const _e=ye(A);if(_e!==P.__cacheKey){Te[_e]===void 0&&(Te[_e]={texture:o.createTexture(),usedTimes:0},h.memory.textures++,ie=!0),Te[_e].usedTimes++;const Ye=Te[P.__cacheKey];Ye!==void 0&&(Te[P.__cacheKey].usedTimes--,Ye.usedTimes===0&&z(A)),P.__cacheKey=_e,P.__webglTexture=Te[_e].texture}return ie}function D(P,A,ie){let xe=o.TEXTURE_2D;(A.isDataArrayTexture||A.isCompressedArrayTexture)&&(xe=o.TEXTURE_2D_ARRAY),A.isData3DTexture&&(xe=o.TEXTURE_3D);const Te=ft(P,A),_e=A.source;a.bindTexture(xe,P.__webglTexture,o.TEXTURE0+ie);const Ye=s.get(_e);if(_e.version!==Ye.__version||Te===!0){a.activeTexture(o.TEXTURE0+ie);const Be=Ot.getPrimaries(Ot.workingColorSpace),Je=A.colorSpace===lr?null:Ot.getPrimaries(A.colorSpace),it=A.colorSpace===lr||Be===Je?o.NONE:o.BROWSER_DEFAULT_WEBGL;o.pixelStorei(o.UNPACK_FLIP_Y_WEBGL,A.flipY),o.pixelStorei(o.UNPACK_PREMULTIPLY_ALPHA_WEBGL,A.premultiplyAlpha),o.pixelStorei(o.UNPACK_ALIGNMENT,A.unpackAlignment),o.pixelStorei(o.UNPACK_COLORSPACE_CONVERSION_WEBGL,it);let we=w(A.image,!1,c.maxTextureSize);we=Et(A,we);const Xe=f.convert(A.format,A.colorSpace),at=f.convert(A.type);let st=O(A.internalFormat,Xe,at,A.colorSpace,A.isVideoTexture);tt(xe,A);let je;const yt=A.mipmaps,dt=A.isVideoTexture!==!0,Gt=Ye.__version===void 0||Te===!0,k=_e.dataReady,He=j(A,we);if(A.isDepthTexture)st=N(A.format===pl,A.type),Gt&&(dt?a.texStorage2D(o.TEXTURE_2D,1,st,we.width,we.height):a.texImage2D(o.TEXTURE_2D,0,st,we.width,we.height,0,Xe,at,null));else if(A.isDataTexture)if(yt.length>0){dt&&Gt&&a.texStorage2D(o.TEXTURE_2D,He,st,yt[0].width,yt[0].height);for(let he=0,Me=yt.length;he<Me;he++)je=yt[he],dt?k&&a.texSubImage2D(o.TEXTURE_2D,he,0,0,je.width,je.height,Xe,at,je.data):a.texImage2D(o.TEXTURE_2D,he,st,je.width,je.height,0,Xe,at,je.data);A.generateMipmaps=!1}else dt?(Gt&&a.texStorage2D(o.TEXTURE_2D,He,st,we.width,we.height),k&&a.texSubImage2D(o.TEXTURE_2D,0,0,0,we.width,we.height,Xe,at,we.data)):a.texImage2D(o.TEXTURE_2D,0,st,we.width,we.height,0,Xe,at,we.data);else if(A.isCompressedTexture)if(A.isCompressedArrayTexture){dt&&Gt&&a.texStorage3D(o.TEXTURE_2D_ARRAY,He,st,yt[0].width,yt[0].height,we.depth);for(let he=0,Me=yt.length;he<Me;he++)if(je=yt[he],A.format!==Oi)if(Xe!==null)if(dt){if(k)if(A.layerUpdates.size>0){const Fe=z_(je.width,je.height,A.format,A.type);for(const Ge of A.layerUpdates){const ut=je.data.subarray(Ge*Fe/je.data.BYTES_PER_ELEMENT,(Ge+1)*Fe/je.data.BYTES_PER_ELEMENT);a.compressedTexSubImage3D(o.TEXTURE_2D_ARRAY,he,0,0,Ge,je.width,je.height,1,Xe,ut)}A.clearLayerUpdates()}else a.compressedTexSubImage3D(o.TEXTURE_2D_ARRAY,he,0,0,0,je.width,je.height,we.depth,Xe,je.data)}else a.compressedTexImage3D(o.TEXTURE_2D_ARRAY,he,st,je.width,je.height,we.depth,0,je.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else dt?k&&a.texSubImage3D(o.TEXTURE_2D_ARRAY,he,0,0,0,je.width,je.height,we.depth,Xe,at,je.data):a.texImage3D(o.TEXTURE_2D_ARRAY,he,st,je.width,je.height,we.depth,0,Xe,at,je.data)}else{dt&&Gt&&a.texStorage2D(o.TEXTURE_2D,He,st,yt[0].width,yt[0].height);for(let he=0,Me=yt.length;he<Me;he++)je=yt[he],A.format!==Oi?Xe!==null?dt?k&&a.compressedTexSubImage2D(o.TEXTURE_2D,he,0,0,je.width,je.height,Xe,je.data):a.compressedTexImage2D(o.TEXTURE_2D,he,st,je.width,je.height,0,je.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):dt?k&&a.texSubImage2D(o.TEXTURE_2D,he,0,0,je.width,je.height,Xe,at,je.data):a.texImage2D(o.TEXTURE_2D,he,st,je.width,je.height,0,Xe,at,je.data)}else if(A.isDataArrayTexture)if(dt){if(Gt&&a.texStorage3D(o.TEXTURE_2D_ARRAY,He,st,we.width,we.height,we.depth),k)if(A.layerUpdates.size>0){const he=z_(we.width,we.height,A.format,A.type);for(const Me of A.layerUpdates){const Fe=we.data.subarray(Me*he/we.data.BYTES_PER_ELEMENT,(Me+1)*he/we.data.BYTES_PER_ELEMENT);a.texSubImage3D(o.TEXTURE_2D_ARRAY,0,0,0,Me,we.width,we.height,1,Xe,at,Fe)}A.clearLayerUpdates()}else a.texSubImage3D(o.TEXTURE_2D_ARRAY,0,0,0,0,we.width,we.height,we.depth,Xe,at,we.data)}else a.texImage3D(o.TEXTURE_2D_ARRAY,0,st,we.width,we.height,we.depth,0,Xe,at,we.data);else if(A.isData3DTexture)dt?(Gt&&a.texStorage3D(o.TEXTURE_3D,He,st,we.width,we.height,we.depth),k&&a.texSubImage3D(o.TEXTURE_3D,0,0,0,0,we.width,we.height,we.depth,Xe,at,we.data)):a.texImage3D(o.TEXTURE_3D,0,st,we.width,we.height,we.depth,0,Xe,at,we.data);else if(A.isFramebufferTexture){if(Gt)if(dt)a.texStorage2D(o.TEXTURE_2D,He,st,we.width,we.height);else{let he=we.width,Me=we.height;for(let Fe=0;Fe<He;Fe++)a.texImage2D(o.TEXTURE_2D,Fe,st,he,Me,0,Xe,at,null),he>>=1,Me>>=1}}else if(yt.length>0){if(dt&&Gt){const he=Ze(yt[0]);a.texStorage2D(o.TEXTURE_2D,He,st,he.width,he.height)}for(let he=0,Me=yt.length;he<Me;he++)je=yt[he],dt?k&&a.texSubImage2D(o.TEXTURE_2D,he,0,0,Xe,at,je):a.texImage2D(o.TEXTURE_2D,he,st,Xe,at,je);A.generateMipmaps=!1}else if(dt){if(Gt){const he=Ze(we);a.texStorage2D(o.TEXTURE_2D,He,st,he.width,he.height)}k&&a.texSubImage2D(o.TEXTURE_2D,0,0,0,Xe,at,we)}else a.texImage2D(o.TEXTURE_2D,0,st,Xe,at,we);x(A)&&y(xe),Ye.__version=_e.version,A.onUpdate&&A.onUpdate(A)}P.__version=A.version}function Z(P,A,ie){if(A.image.length!==6)return;const xe=ft(P,A),Te=A.source;a.bindTexture(o.TEXTURE_CUBE_MAP,P.__webglTexture,o.TEXTURE0+ie);const _e=s.get(Te);if(Te.version!==_e.__version||xe===!0){a.activeTexture(o.TEXTURE0+ie);const Ye=Ot.getPrimaries(Ot.workingColorSpace),Be=A.colorSpace===lr?null:Ot.getPrimaries(A.colorSpace),Je=A.colorSpace===lr||Ye===Be?o.NONE:o.BROWSER_DEFAULT_WEBGL;o.pixelStorei(o.UNPACK_FLIP_Y_WEBGL,A.flipY),o.pixelStorei(o.UNPACK_PREMULTIPLY_ALPHA_WEBGL,A.premultiplyAlpha),o.pixelStorei(o.UNPACK_ALIGNMENT,A.unpackAlignment),o.pixelStorei(o.UNPACK_COLORSPACE_CONVERSION_WEBGL,Je);const it=A.isCompressedTexture||A.image[0].isCompressedTexture,we=A.image[0]&&A.image[0].isDataTexture,Xe=[];for(let Me=0;Me<6;Me++)!it&&!we?Xe[Me]=w(A.image[Me],!0,c.maxCubemapSize):Xe[Me]=we?A.image[Me].image:A.image[Me],Xe[Me]=Et(A,Xe[Me]);const at=Xe[0],st=f.convert(A.format,A.colorSpace),je=f.convert(A.type),yt=O(A.internalFormat,st,je,A.colorSpace),dt=A.isVideoTexture!==!0,Gt=_e.__version===void 0||xe===!0,k=Te.dataReady;let He=j(A,at);tt(o.TEXTURE_CUBE_MAP,A);let he;if(it){dt&&Gt&&a.texStorage2D(o.TEXTURE_CUBE_MAP,He,yt,at.width,at.height);for(let Me=0;Me<6;Me++){he=Xe[Me].mipmaps;for(let Fe=0;Fe<he.length;Fe++){const Ge=he[Fe];A.format!==Oi?st!==null?dt?k&&a.compressedTexSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+Me,Fe,0,0,Ge.width,Ge.height,st,Ge.data):a.compressedTexImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+Me,Fe,yt,Ge.width,Ge.height,0,Ge.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):dt?k&&a.texSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+Me,Fe,0,0,Ge.width,Ge.height,st,je,Ge.data):a.texImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+Me,Fe,yt,Ge.width,Ge.height,0,st,je,Ge.data)}}}else{if(he=A.mipmaps,dt&&Gt){he.length>0&&He++;const Me=Ze(Xe[0]);a.texStorage2D(o.TEXTURE_CUBE_MAP,He,yt,Me.width,Me.height)}for(let Me=0;Me<6;Me++)if(we){dt?k&&a.texSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+Me,0,0,0,Xe[Me].width,Xe[Me].height,st,je,Xe[Me].data):a.texImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+Me,0,yt,Xe[Me].width,Xe[Me].height,0,st,je,Xe[Me].data);for(let Fe=0;Fe<he.length;Fe++){const ut=he[Fe].image[Me].image;dt?k&&a.texSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+Me,Fe+1,0,0,ut.width,ut.height,st,je,ut.data):a.texImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+Me,Fe+1,yt,ut.width,ut.height,0,st,je,ut.data)}}else{dt?k&&a.texSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+Me,0,0,0,st,je,Xe[Me]):a.texImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+Me,0,yt,st,je,Xe[Me]);for(let Fe=0;Fe<he.length;Fe++){const Ge=he[Fe];dt?k&&a.texSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+Me,Fe+1,0,0,st,je,Ge.image[Me]):a.texImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+Me,Fe+1,yt,st,je,Ge.image[Me])}}}x(A)&&y(o.TEXTURE_CUBE_MAP),_e.__version=Te.version,A.onUpdate&&A.onUpdate(A)}P.__version=A.version}function ve(P,A,ie,xe,Te,_e){const Ye=f.convert(ie.format,ie.colorSpace),Be=f.convert(ie.type),Je=O(ie.internalFormat,Ye,Be,ie.colorSpace),it=s.get(A),we=s.get(ie);if(we.__renderTarget=A,!it.__hasExternalTextures){const Xe=Math.max(1,A.width>>_e),at=Math.max(1,A.height>>_e);Te===o.TEXTURE_3D||Te===o.TEXTURE_2D_ARRAY?a.texImage3D(Te,_e,Je,Xe,at,A.depth,0,Ye,Be,null):a.texImage2D(Te,_e,Je,Xe,at,0,Ye,Be,null)}a.bindFramebuffer(o.FRAMEBUFFER,P),qe(A)?d.framebufferTexture2DMultisampleEXT(o.FRAMEBUFFER,xe,Te,we.__webglTexture,0,ke(A)):(Te===o.TEXTURE_2D||Te>=o.TEXTURE_CUBE_MAP_POSITIVE_X&&Te<=o.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&o.framebufferTexture2D(o.FRAMEBUFFER,xe,Te,we.__webglTexture,_e),a.bindFramebuffer(o.FRAMEBUFFER,null)}function ue(P,A,ie){if(o.bindRenderbuffer(o.RENDERBUFFER,P),A.depthBuffer){const xe=A.depthTexture,Te=xe&&xe.isDepthTexture?xe.type:null,_e=N(A.stencilBuffer,Te),Ye=A.stencilBuffer?o.DEPTH_STENCIL_ATTACHMENT:o.DEPTH_ATTACHMENT,Be=ke(A);qe(A)?d.renderbufferStorageMultisampleEXT(o.RENDERBUFFER,Be,_e,A.width,A.height):ie?o.renderbufferStorageMultisample(o.RENDERBUFFER,Be,_e,A.width,A.height):o.renderbufferStorage(o.RENDERBUFFER,_e,A.width,A.height),o.framebufferRenderbuffer(o.FRAMEBUFFER,Ye,o.RENDERBUFFER,P)}else{const xe=A.textures;for(let Te=0;Te<xe.length;Te++){const _e=xe[Te],Ye=f.convert(_e.format,_e.colorSpace),Be=f.convert(_e.type),Je=O(_e.internalFormat,Ye,Be,_e.colorSpace),it=ke(A);ie&&qe(A)===!1?o.renderbufferStorageMultisample(o.RENDERBUFFER,it,Je,A.width,A.height):qe(A)?d.renderbufferStorageMultisampleEXT(o.RENDERBUFFER,it,Je,A.width,A.height):o.renderbufferStorage(o.RENDERBUFFER,Je,A.width,A.height)}}o.bindRenderbuffer(o.RENDERBUFFER,null)}function Ce(P,A){if(A&&A.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(a.bindFramebuffer(o.FRAMEBUFFER,P),!(A.depthTexture&&A.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const xe=s.get(A.depthTexture);xe.__renderTarget=A,(!xe.__webglTexture||A.depthTexture.image.width!==A.width||A.depthTexture.image.height!==A.height)&&(A.depthTexture.image.width=A.width,A.depthTexture.image.height=A.height,A.depthTexture.needsUpdate=!0),pe(A.depthTexture,0);const Te=xe.__webglTexture,_e=ke(A);if(A.depthTexture.format===hl)qe(A)?d.framebufferTexture2DMultisampleEXT(o.FRAMEBUFFER,o.DEPTH_ATTACHMENT,o.TEXTURE_2D,Te,0,_e):o.framebufferTexture2D(o.FRAMEBUFFER,o.DEPTH_ATTACHMENT,o.TEXTURE_2D,Te,0);else if(A.depthTexture.format===pl)qe(A)?d.framebufferTexture2DMultisampleEXT(o.FRAMEBUFFER,o.DEPTH_STENCIL_ATTACHMENT,o.TEXTURE_2D,Te,0,_e):o.framebufferTexture2D(o.FRAMEBUFFER,o.DEPTH_STENCIL_ATTACHMENT,o.TEXTURE_2D,Te,0);else throw new Error("Unknown depthTexture format")}function be(P){const A=s.get(P),ie=P.isWebGLCubeRenderTarget===!0;if(A.__boundDepthTexture!==P.depthTexture){const xe=P.depthTexture;if(A.__depthDisposeCallback&&A.__depthDisposeCallback(),xe){const Te=()=>{delete A.__boundDepthTexture,delete A.__depthDisposeCallback,xe.removeEventListener("dispose",Te)};xe.addEventListener("dispose",Te),A.__depthDisposeCallback=Te}A.__boundDepthTexture=xe}if(P.depthTexture&&!A.__autoAllocateDepthBuffer){if(ie)throw new Error("target.depthTexture not supported in Cube render targets");const xe=P.texture.mipmaps;xe&&xe.length>0?Ce(A.__webglFramebuffer[0],P):Ce(A.__webglFramebuffer,P)}else if(ie){A.__webglDepthbuffer=[];for(let xe=0;xe<6;xe++)if(a.bindFramebuffer(o.FRAMEBUFFER,A.__webglFramebuffer[xe]),A.__webglDepthbuffer[xe]===void 0)A.__webglDepthbuffer[xe]=o.createRenderbuffer(),ue(A.__webglDepthbuffer[xe],P,!1);else{const Te=P.stencilBuffer?o.DEPTH_STENCIL_ATTACHMENT:o.DEPTH_ATTACHMENT,_e=A.__webglDepthbuffer[xe];o.bindRenderbuffer(o.RENDERBUFFER,_e),o.framebufferRenderbuffer(o.FRAMEBUFFER,Te,o.RENDERBUFFER,_e)}}else{const xe=P.texture.mipmaps;if(xe&&xe.length>0?a.bindFramebuffer(o.FRAMEBUFFER,A.__webglFramebuffer[0]):a.bindFramebuffer(o.FRAMEBUFFER,A.__webglFramebuffer),A.__webglDepthbuffer===void 0)A.__webglDepthbuffer=o.createRenderbuffer(),ue(A.__webglDepthbuffer,P,!1);else{const Te=P.stencilBuffer?o.DEPTH_STENCIL_ATTACHMENT:o.DEPTH_ATTACHMENT,_e=A.__webglDepthbuffer;o.bindRenderbuffer(o.RENDERBUFFER,_e),o.framebufferRenderbuffer(o.FRAMEBUFFER,Te,o.RENDERBUFFER,_e)}}a.bindFramebuffer(o.FRAMEBUFFER,null)}function Ae(P,A,ie){const xe=s.get(P);A!==void 0&&ve(xe.__webglFramebuffer,P,P.texture,o.COLOR_ATTACHMENT0,o.TEXTURE_2D,0),ie!==void 0&&be(P)}function Ee(P){const A=P.texture,ie=s.get(P),xe=s.get(A);P.addEventListener("dispose",B);const Te=P.textures,_e=P.isWebGLCubeRenderTarget===!0,Ye=Te.length>1;if(Ye||(xe.__webglTexture===void 0&&(xe.__webglTexture=o.createTexture()),xe.__version=A.version,h.memory.textures++),_e){ie.__webglFramebuffer=[];for(let Be=0;Be<6;Be++)if(A.mipmaps&&A.mipmaps.length>0){ie.__webglFramebuffer[Be]=[];for(let Je=0;Je<A.mipmaps.length;Je++)ie.__webglFramebuffer[Be][Je]=o.createFramebuffer()}else ie.__webglFramebuffer[Be]=o.createFramebuffer()}else{if(A.mipmaps&&A.mipmaps.length>0){ie.__webglFramebuffer=[];for(let Be=0;Be<A.mipmaps.length;Be++)ie.__webglFramebuffer[Be]=o.createFramebuffer()}else ie.__webglFramebuffer=o.createFramebuffer();if(Ye)for(let Be=0,Je=Te.length;Be<Je;Be++){const it=s.get(Te[Be]);it.__webglTexture===void 0&&(it.__webglTexture=o.createTexture(),h.memory.textures++)}if(P.samples>0&&qe(P)===!1){ie.__webglMultisampledFramebuffer=o.createFramebuffer(),ie.__webglColorRenderbuffer=[],a.bindFramebuffer(o.FRAMEBUFFER,ie.__webglMultisampledFramebuffer);for(let Be=0;Be<Te.length;Be++){const Je=Te[Be];ie.__webglColorRenderbuffer[Be]=o.createRenderbuffer(),o.bindRenderbuffer(o.RENDERBUFFER,ie.__webglColorRenderbuffer[Be]);const it=f.convert(Je.format,Je.colorSpace),we=f.convert(Je.type),Xe=O(Je.internalFormat,it,we,Je.colorSpace,P.isXRRenderTarget===!0),at=ke(P);o.renderbufferStorageMultisample(o.RENDERBUFFER,at,Xe,P.width,P.height),o.framebufferRenderbuffer(o.FRAMEBUFFER,o.COLOR_ATTACHMENT0+Be,o.RENDERBUFFER,ie.__webglColorRenderbuffer[Be])}o.bindRenderbuffer(o.RENDERBUFFER,null),P.depthBuffer&&(ie.__webglDepthRenderbuffer=o.createRenderbuffer(),ue(ie.__webglDepthRenderbuffer,P,!0)),a.bindFramebuffer(o.FRAMEBUFFER,null)}}if(_e){a.bindTexture(o.TEXTURE_CUBE_MAP,xe.__webglTexture),tt(o.TEXTURE_CUBE_MAP,A);for(let Be=0;Be<6;Be++)if(A.mipmaps&&A.mipmaps.length>0)for(let Je=0;Je<A.mipmaps.length;Je++)ve(ie.__webglFramebuffer[Be][Je],P,A,o.COLOR_ATTACHMENT0,o.TEXTURE_CUBE_MAP_POSITIVE_X+Be,Je);else ve(ie.__webglFramebuffer[Be],P,A,o.COLOR_ATTACHMENT0,o.TEXTURE_CUBE_MAP_POSITIVE_X+Be,0);x(A)&&y(o.TEXTURE_CUBE_MAP),a.unbindTexture()}else if(Ye){for(let Be=0,Je=Te.length;Be<Je;Be++){const it=Te[Be],we=s.get(it);a.bindTexture(o.TEXTURE_2D,we.__webglTexture),tt(o.TEXTURE_2D,it),ve(ie.__webglFramebuffer,P,it,o.COLOR_ATTACHMENT0+Be,o.TEXTURE_2D,0),x(it)&&y(o.TEXTURE_2D)}a.unbindTexture()}else{let Be=o.TEXTURE_2D;if((P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&(Be=P.isWebGL3DRenderTarget?o.TEXTURE_3D:o.TEXTURE_2D_ARRAY),a.bindTexture(Be,xe.__webglTexture),tt(Be,A),A.mipmaps&&A.mipmaps.length>0)for(let Je=0;Je<A.mipmaps.length;Je++)ve(ie.__webglFramebuffer[Je],P,A,o.COLOR_ATTACHMENT0,Be,Je);else ve(ie.__webglFramebuffer,P,A,o.COLOR_ATTACHMENT0,Be,0);x(A)&&y(Be),a.unbindTexture()}P.depthBuffer&&be(P)}function F(P){const A=P.textures;for(let ie=0,xe=A.length;ie<xe;ie++){const Te=A[ie];if(x(Te)){const _e=C(P),Ye=s.get(Te).__webglTexture;a.bindTexture(_e,Ye),y(_e),a.unbindTexture()}}}const te=[],L=[];function Re(P){if(P.samples>0){if(qe(P)===!1){const A=P.textures,ie=P.width,xe=P.height;let Te=o.COLOR_BUFFER_BIT;const _e=P.stencilBuffer?o.DEPTH_STENCIL_ATTACHMENT:o.DEPTH_ATTACHMENT,Ye=s.get(P),Be=A.length>1;if(Be)for(let it=0;it<A.length;it++)a.bindFramebuffer(o.FRAMEBUFFER,Ye.__webglMultisampledFramebuffer),o.framebufferRenderbuffer(o.FRAMEBUFFER,o.COLOR_ATTACHMENT0+it,o.RENDERBUFFER,null),a.bindFramebuffer(o.FRAMEBUFFER,Ye.__webglFramebuffer),o.framebufferTexture2D(o.DRAW_FRAMEBUFFER,o.COLOR_ATTACHMENT0+it,o.TEXTURE_2D,null,0);a.bindFramebuffer(o.READ_FRAMEBUFFER,Ye.__webglMultisampledFramebuffer);const Je=P.texture.mipmaps;Je&&Je.length>0?a.bindFramebuffer(o.DRAW_FRAMEBUFFER,Ye.__webglFramebuffer[0]):a.bindFramebuffer(o.DRAW_FRAMEBUFFER,Ye.__webglFramebuffer);for(let it=0;it<A.length;it++){if(P.resolveDepthBuffer&&(P.depthBuffer&&(Te|=o.DEPTH_BUFFER_BIT),P.stencilBuffer&&P.resolveStencilBuffer&&(Te|=o.STENCIL_BUFFER_BIT)),Be){o.framebufferRenderbuffer(o.READ_FRAMEBUFFER,o.COLOR_ATTACHMENT0,o.RENDERBUFFER,Ye.__webglColorRenderbuffer[it]);const we=s.get(A[it]).__webglTexture;o.framebufferTexture2D(o.DRAW_FRAMEBUFFER,o.COLOR_ATTACHMENT0,o.TEXTURE_2D,we,0)}o.blitFramebuffer(0,0,ie,xe,0,0,ie,xe,Te,o.NEAREST),p===!0&&(te.length=0,L.length=0,te.push(o.COLOR_ATTACHMENT0+it),P.depthBuffer&&P.resolveDepthBuffer===!1&&(te.push(_e),L.push(_e),o.invalidateFramebuffer(o.DRAW_FRAMEBUFFER,L)),o.invalidateFramebuffer(o.READ_FRAMEBUFFER,te))}if(a.bindFramebuffer(o.READ_FRAMEBUFFER,null),a.bindFramebuffer(o.DRAW_FRAMEBUFFER,null),Be)for(let it=0;it<A.length;it++){a.bindFramebuffer(o.FRAMEBUFFER,Ye.__webglMultisampledFramebuffer),o.framebufferRenderbuffer(o.FRAMEBUFFER,o.COLOR_ATTACHMENT0+it,o.RENDERBUFFER,Ye.__webglColorRenderbuffer[it]);const we=s.get(A[it]).__webglTexture;a.bindFramebuffer(o.FRAMEBUFFER,Ye.__webglFramebuffer),o.framebufferTexture2D(o.DRAW_FRAMEBUFFER,o.COLOR_ATTACHMENT0+it,o.TEXTURE_2D,we,0)}a.bindFramebuffer(o.DRAW_FRAMEBUFFER,Ye.__webglMultisampledFramebuffer)}else if(P.depthBuffer&&P.resolveDepthBuffer===!1&&p){const A=P.stencilBuffer?o.DEPTH_STENCIL_ATTACHMENT:o.DEPTH_ATTACHMENT;o.invalidateFramebuffer(o.DRAW_FRAMEBUFFER,[A])}}}function ke(P){return Math.min(c.maxSamples,P.samples)}function qe(P){const A=s.get(P);return P.samples>0&&n.has("WEBGL_multisampled_render_to_texture")===!0&&A.__useRenderToTexture!==!1}function Le(P){const A=h.render.frame;S.get(P)!==A&&(S.set(P,A),P.update())}function Et(P,A){const ie=P.colorSpace,xe=P.format,Te=P.type;return P.isCompressedTexture===!0||P.isVideoTexture===!0||ie!==io&&ie!==lr&&(Ot.getTransfer(ie)===jt?(xe!==Oi||Te!==Aa)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",ie)),A}function Ze(P){return typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement?(v.width=P.naturalWidth||P.width,v.height=P.naturalHeight||P.height):typeof VideoFrame<"u"&&P instanceof VideoFrame?(v.width=P.displayWidth,v.height=P.displayHeight):(v.width=P.width,v.height=P.height),v}this.allocateTextureUnit=oe,this.resetTextureUnits=fe,this.setTexture2D=pe,this.setTexture2DArray=W,this.setTexture3D=re,this.setTextureCube=Q,this.rebindTextures=Ae,this.setupRenderTarget=Ee,this.updateRenderTargetMipmap=F,this.updateMultisampleRenderTarget=Re,this.setupDepthRenderbuffer=be,this.setupFrameBufferTexture=ve,this.useMultisampledRTT=qe}function oR(o,n){function a(s,c=lr){let f;const h=Ot.getTransfer(c);if(s===Aa)return o.UNSIGNED_BYTE;if(s===zp)return o.UNSIGNED_SHORT_4_4_4_4;if(s===Pp)return o.UNSIGNED_SHORT_5_5_5_1;if(s===Nx)return o.UNSIGNED_INT_5_9_9_9_REV;if(s===Dx)return o.BYTE;if(s===Ux)return o.SHORT;if(s===fl)return o.UNSIGNED_SHORT;if(s===Op)return o.INT;if(s===Yr)return o.UNSIGNED_INT;if(s===ba)return o.FLOAT;if(s===ml)return o.HALF_FLOAT;if(s===Lx)return o.ALPHA;if(s===Ox)return o.RGB;if(s===Oi)return o.RGBA;if(s===hl)return o.DEPTH_COMPONENT;if(s===pl)return o.DEPTH_STENCIL;if(s===zx)return o.RED;if(s===Ip)return o.RED_INTEGER;if(s===Px)return o.RG;if(s===Bp)return o.RG_INTEGER;if(s===Fp)return o.RGBA_INTEGER;if(s===gu||s===vu||s===_u||s===xu)if(h===jt)if(f=n.get("WEBGL_compressed_texture_s3tc_srgb"),f!==null){if(s===gu)return f.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(s===vu)return f.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(s===_u)return f.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(s===xu)return f.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(f=n.get("WEBGL_compressed_texture_s3tc"),f!==null){if(s===gu)return f.COMPRESSED_RGB_S3TC_DXT1_EXT;if(s===vu)return f.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(s===_u)return f.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(s===xu)return f.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(s===np||s===ip||s===ap||s===rp)if(f=n.get("WEBGL_compressed_texture_pvrtc"),f!==null){if(s===np)return f.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(s===ip)return f.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(s===ap)return f.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(s===rp)return f.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(s===sp||s===op||s===lp)if(f=n.get("WEBGL_compressed_texture_etc"),f!==null){if(s===sp||s===op)return h===jt?f.COMPRESSED_SRGB8_ETC2:f.COMPRESSED_RGB8_ETC2;if(s===lp)return h===jt?f.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:f.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(s===cp||s===up||s===fp||s===dp||s===hp||s===pp||s===mp||s===gp||s===vp||s===_p||s===xp||s===yp||s===Sp||s===Mp)if(f=n.get("WEBGL_compressed_texture_astc"),f!==null){if(s===cp)return h===jt?f.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:f.COMPRESSED_RGBA_ASTC_4x4_KHR;if(s===up)return h===jt?f.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:f.COMPRESSED_RGBA_ASTC_5x4_KHR;if(s===fp)return h===jt?f.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:f.COMPRESSED_RGBA_ASTC_5x5_KHR;if(s===dp)return h===jt?f.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:f.COMPRESSED_RGBA_ASTC_6x5_KHR;if(s===hp)return h===jt?f.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:f.COMPRESSED_RGBA_ASTC_6x6_KHR;if(s===pp)return h===jt?f.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:f.COMPRESSED_RGBA_ASTC_8x5_KHR;if(s===mp)return h===jt?f.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:f.COMPRESSED_RGBA_ASTC_8x6_KHR;if(s===gp)return h===jt?f.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:f.COMPRESSED_RGBA_ASTC_8x8_KHR;if(s===vp)return h===jt?f.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:f.COMPRESSED_RGBA_ASTC_10x5_KHR;if(s===_p)return h===jt?f.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:f.COMPRESSED_RGBA_ASTC_10x6_KHR;if(s===xp)return h===jt?f.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:f.COMPRESSED_RGBA_ASTC_10x8_KHR;if(s===yp)return h===jt?f.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:f.COMPRESSED_RGBA_ASTC_10x10_KHR;if(s===Sp)return h===jt?f.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:f.COMPRESSED_RGBA_ASTC_12x10_KHR;if(s===Mp)return h===jt?f.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:f.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(s===yu||s===bp||s===Ep)if(f=n.get("EXT_texture_compression_bptc"),f!==null){if(s===yu)return h===jt?f.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:f.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(s===bp)return f.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(s===Ep)return f.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(s===Ix||s===Tp||s===Ap||s===Cp)if(f=n.get("EXT_texture_compression_rgtc"),f!==null){if(s===yu)return f.COMPRESSED_RED_RGTC1_EXT;if(s===Tp)return f.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(s===Ap)return f.COMPRESSED_RED_GREEN_RGTC2_EXT;if(s===Cp)return f.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return s===dl?o.UNSIGNED_INT_24_8:o[s]!==void 0?o[s]:null}return{convert:a}}const lR=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,cR=`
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

}`;class uR{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(n,a,s){if(this.texture===null){const c=new Jn,f=n.properties.get(c);f.__webglTexture=a.texture,(a.depthNear!==s.depthNear||a.depthFar!==s.depthFar)&&(this.depthNear=a.depthNear,this.depthFar=a.depthFar),this.texture=c}}getMesh(n){if(this.texture!==null&&this.mesh===null){const a=n.cameras[0].viewport,s=new dr({vertexShader:lR,fragmentShader:cR,uniforms:{depthColor:{value:this.texture},depthWidth:{value:a.z},depthHeight:{value:a.w}}});this.mesh=new Qi(new wu(20,20),s)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class fR extends so{constructor(n,a){super();const s=this;let c=null,f=1,h=null,d="local-floor",p=1,v=null,S=null,m=null,M=null,b=null,T=null;const w=new uR,x=a.getContextAttributes();let y=null,C=null;const O=[],N=[],j=new kt;let H=null;const B=new Mi;B.viewport=new on;const X=new Mi;X.viewport=new on;const z=[B,X],U=new UE;let V=null,fe=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(D){let Z=O[D];return Z===void 0&&(Z=new Nh,O[D]=Z),Z.getTargetRaySpace()},this.getControllerGrip=function(D){let Z=O[D];return Z===void 0&&(Z=new Nh,O[D]=Z),Z.getGripSpace()},this.getHand=function(D){let Z=O[D];return Z===void 0&&(Z=new Nh,O[D]=Z),Z.getHandSpace()};function oe(D){const Z=N.indexOf(D.inputSource);if(Z===-1)return;const ve=O[Z];ve!==void 0&&(ve.update(D.inputSource,D.frame,v||h),ve.dispatchEvent({type:D.type,data:D.inputSource}))}function ye(){c.removeEventListener("select",oe),c.removeEventListener("selectstart",oe),c.removeEventListener("selectend",oe),c.removeEventListener("squeeze",oe),c.removeEventListener("squeezestart",oe),c.removeEventListener("squeezeend",oe),c.removeEventListener("end",ye),c.removeEventListener("inputsourceschange",pe);for(let D=0;D<O.length;D++){const Z=N[D];Z!==null&&(N[D]=null,O[D].disconnect(Z))}V=null,fe=null,w.reset(),n.setRenderTarget(y),b=null,M=null,m=null,c=null,C=null,ft.stop(),s.isPresenting=!1,n.setPixelRatio(H),n.setSize(j.width,j.height,!1),s.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(D){f=D,s.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(D){d=D,s.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return v||h},this.setReferenceSpace=function(D){v=D},this.getBaseLayer=function(){return M!==null?M:b},this.getBinding=function(){return m},this.getFrame=function(){return T},this.getSession=function(){return c},this.setSession=async function(D){if(c=D,c!==null){if(y=n.getRenderTarget(),c.addEventListener("select",oe),c.addEventListener("selectstart",oe),c.addEventListener("selectend",oe),c.addEventListener("squeeze",oe),c.addEventListener("squeezestart",oe),c.addEventListener("squeezeend",oe),c.addEventListener("end",ye),c.addEventListener("inputsourceschange",pe),x.xrCompatible!==!0&&await a.makeXRCompatible(),H=n.getPixelRatio(),n.getSize(j),typeof XRWebGLBinding<"u"&&"createProjectionLayer"in XRWebGLBinding.prototype){let ve=null,ue=null,Ce=null;x.depth&&(Ce=x.stencil?a.DEPTH24_STENCIL8:a.DEPTH_COMPONENT24,ve=x.stencil?pl:hl,ue=x.stencil?dl:Yr);const be={colorFormat:a.RGBA8,depthFormat:Ce,scaleFactor:f};m=new XRWebGLBinding(c,a),M=m.createProjectionLayer(be),c.updateRenderState({layers:[M]}),n.setPixelRatio(1),n.setSize(M.textureWidth,M.textureHeight,!1),C=new Zr(M.textureWidth,M.textureHeight,{format:Oi,type:Aa,depthTexture:new Kx(M.textureWidth,M.textureHeight,ue,void 0,void 0,void 0,void 0,void 0,void 0,ve),stencilBuffer:x.stencil,colorSpace:n.outputColorSpace,samples:x.antialias?4:0,resolveDepthBuffer:M.ignoreDepthValues===!1,resolveStencilBuffer:M.ignoreDepthValues===!1})}else{const ve={antialias:x.antialias,alpha:!0,depth:x.depth,stencil:x.stencil,framebufferScaleFactor:f};b=new XRWebGLLayer(c,a,ve),c.updateRenderState({baseLayer:b}),n.setPixelRatio(1),n.setSize(b.framebufferWidth,b.framebufferHeight,!1),C=new Zr(b.framebufferWidth,b.framebufferHeight,{format:Oi,type:Aa,colorSpace:n.outputColorSpace,stencilBuffer:x.stencil,resolveDepthBuffer:b.ignoreDepthValues===!1,resolveStencilBuffer:b.ignoreDepthValues===!1})}C.isXRRenderTarget=!0,this.setFoveation(p),v=null,h=await c.requestReferenceSpace(d),ft.setContext(c),ft.start(),s.isPresenting=!0,s.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(c!==null)return c.environmentBlendMode},this.getDepthTexture=function(){return w.getDepthTexture()};function pe(D){for(let Z=0;Z<D.removed.length;Z++){const ve=D.removed[Z],ue=N.indexOf(ve);ue>=0&&(N[ue]=null,O[ue].disconnect(ve))}for(let Z=0;Z<D.added.length;Z++){const ve=D.added[Z];let ue=N.indexOf(ve);if(ue===-1){for(let be=0;be<O.length;be++)if(be>=N.length){N.push(ve),ue=be;break}else if(N[be]===null){N[be]=ve,ue=be;break}if(ue===-1)break}const Ce=O[ue];Ce&&Ce.connect(ve)}}const W=new ce,re=new ce;function Q(D,Z,ve){W.setFromMatrixPosition(Z.matrixWorld),re.setFromMatrixPosition(ve.matrixWorld);const ue=W.distanceTo(re),Ce=Z.projectionMatrix.elements,be=ve.projectionMatrix.elements,Ae=Ce[14]/(Ce[10]-1),Ee=Ce[14]/(Ce[10]+1),F=(Ce[9]+1)/Ce[5],te=(Ce[9]-1)/Ce[5],L=(Ce[8]-1)/Ce[0],Re=(be[8]+1)/be[0],ke=Ae*L,qe=Ae*Re,Le=ue/(-L+Re),Et=Le*-L;if(Z.matrixWorld.decompose(D.position,D.quaternion,D.scale),D.translateX(Et),D.translateZ(Le),D.matrixWorld.compose(D.position,D.quaternion,D.scale),D.matrixWorldInverse.copy(D.matrixWorld).invert(),Ce[10]===-1)D.projectionMatrix.copy(Z.projectionMatrix),D.projectionMatrixInverse.copy(Z.projectionMatrixInverse);else{const Ze=Ae+Le,P=Ee+Le,A=ke-Et,ie=qe+(ue-Et),xe=F*Ee/P*Ze,Te=te*Ee/P*Ze;D.projectionMatrix.makePerspective(A,ie,xe,Te,Ze,P),D.projectionMatrixInverse.copy(D.projectionMatrix).invert()}}function de(D,Z){Z===null?D.matrixWorld.copy(D.matrix):D.matrixWorld.multiplyMatrices(Z.matrixWorld,D.matrix),D.matrixWorldInverse.copy(D.matrixWorld).invert()}this.updateCamera=function(D){if(c===null)return;let Z=D.near,ve=D.far;w.texture!==null&&(w.depthNear>0&&(Z=w.depthNear),w.depthFar>0&&(ve=w.depthFar)),U.near=X.near=B.near=Z,U.far=X.far=B.far=ve,(V!==U.near||fe!==U.far)&&(c.updateRenderState({depthNear:U.near,depthFar:U.far}),V=U.near,fe=U.far),B.layers.mask=D.layers.mask|2,X.layers.mask=D.layers.mask|4,U.layers.mask=B.layers.mask|X.layers.mask;const ue=D.parent,Ce=U.cameras;de(U,ue);for(let be=0;be<Ce.length;be++)de(Ce[be],ue);Ce.length===2?Q(U,B,X):U.projectionMatrix.copy(B.projectionMatrix),Se(D,U,ue)};function Se(D,Z,ve){ve===null?D.matrix.copy(Z.matrixWorld):(D.matrix.copy(ve.matrixWorld),D.matrix.invert(),D.matrix.multiply(Z.matrixWorld)),D.matrix.decompose(D.position,D.quaternion,D.scale),D.updateMatrixWorld(!0),D.projectionMatrix.copy(Z.projectionMatrix),D.projectionMatrixInverse.copy(Z.projectionMatrixInverse),D.isPerspectiveCamera&&(D.fov=Rp*2*Math.atan(1/D.projectionMatrix.elements[5]),D.zoom=1)}this.getCamera=function(){return U},this.getFoveation=function(){if(!(M===null&&b===null))return p},this.setFoveation=function(D){p=D,M!==null&&(M.fixedFoveation=D),b!==null&&b.fixedFoveation!==void 0&&(b.fixedFoveation=D)},this.hasDepthSensing=function(){return w.texture!==null},this.getDepthSensingMesh=function(){return w.getMesh(U)};let Pe=null;function tt(D,Z){if(S=Z.getViewerPose(v||h),T=Z,S!==null){const ve=S.views;b!==null&&(n.setRenderTargetFramebuffer(C,b.framebuffer),n.setRenderTarget(C));let ue=!1;ve.length!==U.cameras.length&&(U.cameras.length=0,ue=!0);for(let Ae=0;Ae<ve.length;Ae++){const Ee=ve[Ae];let F=null;if(b!==null)F=b.getViewport(Ee);else{const L=m.getViewSubImage(M,Ee);F=L.viewport,Ae===0&&(n.setRenderTargetTextures(C,L.colorTexture,L.depthStencilTexture),n.setRenderTarget(C))}let te=z[Ae];te===void 0&&(te=new Mi,te.layers.enable(Ae),te.viewport=new on,z[Ae]=te),te.matrix.fromArray(Ee.transform.matrix),te.matrix.decompose(te.position,te.quaternion,te.scale),te.projectionMatrix.fromArray(Ee.projectionMatrix),te.projectionMatrixInverse.copy(te.projectionMatrix).invert(),te.viewport.set(F.x,F.y,F.width,F.height),Ae===0&&(U.matrix.copy(te.matrix),U.matrix.decompose(U.position,U.quaternion,U.scale)),ue===!0&&U.cameras.push(te)}const Ce=c.enabledFeatures;if(Ce&&Ce.includes("depth-sensing")&&c.depthUsage=="gpu-optimized"&&m){const Ae=m.getDepthInformation(ve[0]);Ae&&Ae.isValid&&Ae.texture&&w.init(n,Ae,c.renderState)}}for(let ve=0;ve<O.length;ve++){const ue=N[ve],Ce=O[ve];ue!==null&&Ce!==void 0&&Ce.update(ue,Z,v||h)}Pe&&Pe(D,Z),Z.detectedPlanes&&s.dispatchEvent({type:"planesdetected",data:Z}),T=null}const ft=new Qx;ft.setAnimationLoop(tt),this.setAnimationLoop=function(D){Pe=D},this.dispose=function(){}}}const Gr=new Ca,dR=new ln;function hR(o,n){function a(x,y){x.matrixAutoUpdate===!0&&x.updateMatrix(),y.value.copy(x.matrix)}function s(x,y){y.color.getRGB(x.fogColor.value,Wx(o)),y.isFog?(x.fogNear.value=y.near,x.fogFar.value=y.far):y.isFogExp2&&(x.fogDensity.value=y.density)}function c(x,y,C,O,N){y.isMeshBasicMaterial||y.isMeshLambertMaterial?f(x,y):y.isMeshToonMaterial?(f(x,y),m(x,y)):y.isMeshPhongMaterial?(f(x,y),S(x,y)):y.isMeshStandardMaterial?(f(x,y),M(x,y),y.isMeshPhysicalMaterial&&b(x,y,N)):y.isMeshMatcapMaterial?(f(x,y),T(x,y)):y.isMeshDepthMaterial?f(x,y):y.isMeshDistanceMaterial?(f(x,y),w(x,y)):y.isMeshNormalMaterial?f(x,y):y.isLineBasicMaterial?(h(x,y),y.isLineDashedMaterial&&d(x,y)):y.isPointsMaterial?p(x,y,C,O):y.isSpriteMaterial?v(x,y):y.isShadowMaterial?(x.color.value.copy(y.color),x.opacity.value=y.opacity):y.isShaderMaterial&&(y.uniformsNeedUpdate=!1)}function f(x,y){x.opacity.value=y.opacity,y.color&&x.diffuse.value.copy(y.color),y.emissive&&x.emissive.value.copy(y.emissive).multiplyScalar(y.emissiveIntensity),y.map&&(x.map.value=y.map,a(y.map,x.mapTransform)),y.alphaMap&&(x.alphaMap.value=y.alphaMap,a(y.alphaMap,x.alphaMapTransform)),y.bumpMap&&(x.bumpMap.value=y.bumpMap,a(y.bumpMap,x.bumpMapTransform),x.bumpScale.value=y.bumpScale,y.side===Qn&&(x.bumpScale.value*=-1)),y.normalMap&&(x.normalMap.value=y.normalMap,a(y.normalMap,x.normalMapTransform),x.normalScale.value.copy(y.normalScale),y.side===Qn&&x.normalScale.value.negate()),y.displacementMap&&(x.displacementMap.value=y.displacementMap,a(y.displacementMap,x.displacementMapTransform),x.displacementScale.value=y.displacementScale,x.displacementBias.value=y.displacementBias),y.emissiveMap&&(x.emissiveMap.value=y.emissiveMap,a(y.emissiveMap,x.emissiveMapTransform)),y.specularMap&&(x.specularMap.value=y.specularMap,a(y.specularMap,x.specularMapTransform)),y.alphaTest>0&&(x.alphaTest.value=y.alphaTest);const C=n.get(y),O=C.envMap,N=C.envMapRotation;O&&(x.envMap.value=O,Gr.copy(N),Gr.x*=-1,Gr.y*=-1,Gr.z*=-1,O.isCubeTexture&&O.isRenderTargetTexture===!1&&(Gr.y*=-1,Gr.z*=-1),x.envMapRotation.value.setFromMatrix4(dR.makeRotationFromEuler(Gr)),x.flipEnvMap.value=O.isCubeTexture&&O.isRenderTargetTexture===!1?-1:1,x.reflectivity.value=y.reflectivity,x.ior.value=y.ior,x.refractionRatio.value=y.refractionRatio),y.lightMap&&(x.lightMap.value=y.lightMap,x.lightMapIntensity.value=y.lightMapIntensity,a(y.lightMap,x.lightMapTransform)),y.aoMap&&(x.aoMap.value=y.aoMap,x.aoMapIntensity.value=y.aoMapIntensity,a(y.aoMap,x.aoMapTransform))}function h(x,y){x.diffuse.value.copy(y.color),x.opacity.value=y.opacity,y.map&&(x.map.value=y.map,a(y.map,x.mapTransform))}function d(x,y){x.dashSize.value=y.dashSize,x.totalSize.value=y.dashSize+y.gapSize,x.scale.value=y.scale}function p(x,y,C,O){x.diffuse.value.copy(y.color),x.opacity.value=y.opacity,x.size.value=y.size*C,x.scale.value=O*.5,y.map&&(x.map.value=y.map,a(y.map,x.uvTransform)),y.alphaMap&&(x.alphaMap.value=y.alphaMap,a(y.alphaMap,x.alphaMapTransform)),y.alphaTest>0&&(x.alphaTest.value=y.alphaTest)}function v(x,y){x.diffuse.value.copy(y.color),x.opacity.value=y.opacity,x.rotation.value=y.rotation,y.map&&(x.map.value=y.map,a(y.map,x.mapTransform)),y.alphaMap&&(x.alphaMap.value=y.alphaMap,a(y.alphaMap,x.alphaMapTransform)),y.alphaTest>0&&(x.alphaTest.value=y.alphaTest)}function S(x,y){x.specular.value.copy(y.specular),x.shininess.value=Math.max(y.shininess,1e-4)}function m(x,y){y.gradientMap&&(x.gradientMap.value=y.gradientMap)}function M(x,y){x.metalness.value=y.metalness,y.metalnessMap&&(x.metalnessMap.value=y.metalnessMap,a(y.metalnessMap,x.metalnessMapTransform)),x.roughness.value=y.roughness,y.roughnessMap&&(x.roughnessMap.value=y.roughnessMap,a(y.roughnessMap,x.roughnessMapTransform)),y.envMap&&(x.envMapIntensity.value=y.envMapIntensity)}function b(x,y,C){x.ior.value=y.ior,y.sheen>0&&(x.sheenColor.value.copy(y.sheenColor).multiplyScalar(y.sheen),x.sheenRoughness.value=y.sheenRoughness,y.sheenColorMap&&(x.sheenColorMap.value=y.sheenColorMap,a(y.sheenColorMap,x.sheenColorMapTransform)),y.sheenRoughnessMap&&(x.sheenRoughnessMap.value=y.sheenRoughnessMap,a(y.sheenRoughnessMap,x.sheenRoughnessMapTransform))),y.clearcoat>0&&(x.clearcoat.value=y.clearcoat,x.clearcoatRoughness.value=y.clearcoatRoughness,y.clearcoatMap&&(x.clearcoatMap.value=y.clearcoatMap,a(y.clearcoatMap,x.clearcoatMapTransform)),y.clearcoatRoughnessMap&&(x.clearcoatRoughnessMap.value=y.clearcoatRoughnessMap,a(y.clearcoatRoughnessMap,x.clearcoatRoughnessMapTransform)),y.clearcoatNormalMap&&(x.clearcoatNormalMap.value=y.clearcoatNormalMap,a(y.clearcoatNormalMap,x.clearcoatNormalMapTransform),x.clearcoatNormalScale.value.copy(y.clearcoatNormalScale),y.side===Qn&&x.clearcoatNormalScale.value.negate())),y.dispersion>0&&(x.dispersion.value=y.dispersion),y.iridescence>0&&(x.iridescence.value=y.iridescence,x.iridescenceIOR.value=y.iridescenceIOR,x.iridescenceThicknessMinimum.value=y.iridescenceThicknessRange[0],x.iridescenceThicknessMaximum.value=y.iridescenceThicknessRange[1],y.iridescenceMap&&(x.iridescenceMap.value=y.iridescenceMap,a(y.iridescenceMap,x.iridescenceMapTransform)),y.iridescenceThicknessMap&&(x.iridescenceThicknessMap.value=y.iridescenceThicknessMap,a(y.iridescenceThicknessMap,x.iridescenceThicknessMapTransform))),y.transmission>0&&(x.transmission.value=y.transmission,x.transmissionSamplerMap.value=C.texture,x.transmissionSamplerSize.value.set(C.width,C.height),y.transmissionMap&&(x.transmissionMap.value=y.transmissionMap,a(y.transmissionMap,x.transmissionMapTransform)),x.thickness.value=y.thickness,y.thicknessMap&&(x.thicknessMap.value=y.thicknessMap,a(y.thicknessMap,x.thicknessMapTransform)),x.attenuationDistance.value=y.attenuationDistance,x.attenuationColor.value.copy(y.attenuationColor)),y.anisotropy>0&&(x.anisotropyVector.value.set(y.anisotropy*Math.cos(y.anisotropyRotation),y.anisotropy*Math.sin(y.anisotropyRotation)),y.anisotropyMap&&(x.anisotropyMap.value=y.anisotropyMap,a(y.anisotropyMap,x.anisotropyMapTransform))),x.specularIntensity.value=y.specularIntensity,x.specularColor.value.copy(y.specularColor),y.specularColorMap&&(x.specularColorMap.value=y.specularColorMap,a(y.specularColorMap,x.specularColorMapTransform)),y.specularIntensityMap&&(x.specularIntensityMap.value=y.specularIntensityMap,a(y.specularIntensityMap,x.specularIntensityMapTransform))}function T(x,y){y.matcap&&(x.matcap.value=y.matcap)}function w(x,y){const C=n.get(y).light;x.referencePosition.value.setFromMatrixPosition(C.matrixWorld),x.nearDistance.value=C.shadow.camera.near,x.farDistance.value=C.shadow.camera.far}return{refreshFogUniforms:s,refreshMaterialUniforms:c}}function pR(o,n,a,s){let c={},f={},h=[];const d=o.getParameter(o.MAX_UNIFORM_BUFFER_BINDINGS);function p(C,O){const N=O.program;s.uniformBlockBinding(C,N)}function v(C,O){let N=c[C.id];N===void 0&&(T(C),N=S(C),c[C.id]=N,C.addEventListener("dispose",x));const j=O.program;s.updateUBOMapping(C,j);const H=n.render.frame;f[C.id]!==H&&(M(C),f[C.id]=H)}function S(C){const O=m();C.__bindingPointIndex=O;const N=o.createBuffer(),j=C.__size,H=C.usage;return o.bindBuffer(o.UNIFORM_BUFFER,N),o.bufferData(o.UNIFORM_BUFFER,j,H),o.bindBuffer(o.UNIFORM_BUFFER,null),o.bindBufferBase(o.UNIFORM_BUFFER,O,N),N}function m(){for(let C=0;C<d;C++)if(h.indexOf(C)===-1)return h.push(C),C;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function M(C){const O=c[C.id],N=C.uniforms,j=C.__cache;o.bindBuffer(o.UNIFORM_BUFFER,O);for(let H=0,B=N.length;H<B;H++){const X=Array.isArray(N[H])?N[H]:[N[H]];for(let z=0,U=X.length;z<U;z++){const V=X[z];if(b(V,H,z,j)===!0){const fe=V.__offset,oe=Array.isArray(V.value)?V.value:[V.value];let ye=0;for(let pe=0;pe<oe.length;pe++){const W=oe[pe],re=w(W);typeof W=="number"||typeof W=="boolean"?(V.__data[0]=W,o.bufferSubData(o.UNIFORM_BUFFER,fe+ye,V.__data)):W.isMatrix3?(V.__data[0]=W.elements[0],V.__data[1]=W.elements[1],V.__data[2]=W.elements[2],V.__data[3]=0,V.__data[4]=W.elements[3],V.__data[5]=W.elements[4],V.__data[6]=W.elements[5],V.__data[7]=0,V.__data[8]=W.elements[6],V.__data[9]=W.elements[7],V.__data[10]=W.elements[8],V.__data[11]=0):(W.toArray(V.__data,ye),ye+=re.storage/Float32Array.BYTES_PER_ELEMENT)}o.bufferSubData(o.UNIFORM_BUFFER,fe,V.__data)}}}o.bindBuffer(o.UNIFORM_BUFFER,null)}function b(C,O,N,j){const H=C.value,B=O+"_"+N;if(j[B]===void 0)return typeof H=="number"||typeof H=="boolean"?j[B]=H:j[B]=H.clone(),!0;{const X=j[B];if(typeof H=="number"||typeof H=="boolean"){if(X!==H)return j[B]=H,!0}else if(X.equals(H)===!1)return X.copy(H),!0}return!1}function T(C){const O=C.uniforms;let N=0;const j=16;for(let B=0,X=O.length;B<X;B++){const z=Array.isArray(O[B])?O[B]:[O[B]];for(let U=0,V=z.length;U<V;U++){const fe=z[U],oe=Array.isArray(fe.value)?fe.value:[fe.value];for(let ye=0,pe=oe.length;ye<pe;ye++){const W=oe[ye],re=w(W),Q=N%j,de=Q%re.boundary,Se=Q+de;N+=de,Se!==0&&j-Se<re.storage&&(N+=j-Se),fe.__data=new Float32Array(re.storage/Float32Array.BYTES_PER_ELEMENT),fe.__offset=N,N+=re.storage}}}const H=N%j;return H>0&&(N+=j-H),C.__size=N,C.__cache={},this}function w(C){const O={boundary:0,storage:0};return typeof C=="number"||typeof C=="boolean"?(O.boundary=4,O.storage=4):C.isVector2?(O.boundary=8,O.storage=8):C.isVector3||C.isColor?(O.boundary=16,O.storage=12):C.isVector4?(O.boundary=16,O.storage=16):C.isMatrix3?(O.boundary=48,O.storage=48):C.isMatrix4?(O.boundary=64,O.storage=64):C.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",C),O}function x(C){const O=C.target;O.removeEventListener("dispose",x);const N=h.indexOf(O.__bindingPointIndex);h.splice(N,1),o.deleteBuffer(c[O.id]),delete c[O.id],delete f[O.id]}function y(){for(const C in c)o.deleteBuffer(c[C]);h=[],c={},f={}}return{bind:p,update:v,dispose:y}}class mR{constructor(n={}){const{canvas:a=Qb(),context:s=null,depth:c=!0,stencil:f=!1,alpha:h=!1,antialias:d=!1,premultipliedAlpha:p=!0,preserveDrawingBuffer:v=!1,powerPreference:S="default",failIfMajorPerformanceCaveat:m=!1,reverseDepthBuffer:M=!1}=n;this.isWebGLRenderer=!0;let b;if(s!==null){if(typeof WebGLRenderingContext<"u"&&s instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");b=s.getContextAttributes().alpha}else b=h;const T=new Uint32Array(4),w=new Int32Array(4);let x=null,y=null;const C=[],O=[];this.domElement=a,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=ur,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const N=this;let j=!1;this._outputColorSpace=Si;let H=0,B=0,X=null,z=-1,U=null;const V=new on,fe=new on;let oe=null;const ye=new zt(0);let pe=0,W=a.width,re=a.height,Q=1,de=null,Se=null;const Pe=new on(0,0,W,re),tt=new on(0,0,W,re);let ft=!1;const D=new Zx;let Z=!1,ve=!1;const ue=new ln,Ce=new ln,be=new ce,Ae=new on,Ee={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let F=!1;function te(){return X===null?Q:1}let L=s;function Re(R,J){return a.getContext(R,J)}try{const R={alpha:!0,depth:c,stencil:f,antialias:d,premultipliedAlpha:p,preserveDrawingBuffer:v,powerPreference:S,failIfMajorPerformanceCaveat:m};if("setAttribute"in a&&a.setAttribute("data-engine",`three.js r${Lp}`),a.addEventListener("webglcontextlost",Me,!1),a.addEventListener("webglcontextrestored",Fe,!1),a.addEventListener("webglcontextcreationerror",Ge,!1),L===null){const J="webgl2";if(L=Re(J,R),L===null)throw Re(J)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(R){throw console.error("THREE.WebGLRenderer: "+R.message),R}let ke,qe,Le,Et,Ze,P,A,ie,xe,Te,_e,Ye,Be,Je,it,we,Xe,at,st,je,yt,dt,Gt,k;function He(){ke=new TA(L),ke.init(),dt=new oR(L,ke),qe=new _A(L,ke,n,dt),Le=new rR(L,ke),qe.reverseDepthBuffer&&M&&Le.buffers.depth.setReversed(!0),Et=new RA(L),Ze=new WC,P=new sR(L,ke,Le,Ze,qe,dt,Et),A=new yA(N),ie=new EA(N),xe=new OE(L),Gt=new gA(L,xe),Te=new AA(L,xe,Et,Gt),_e=new DA(L,Te,xe,Et),st=new wA(L,qe,P),we=new xA(Ze),Ye=new XC(N,A,ie,ke,qe,Gt,we),Be=new hR(N,Ze),Je=new YC,it=new eR(ke),at=new mA(N,A,ie,Le,_e,b,p),Xe=new iR(N,_e,qe),k=new pR(L,Et,qe,Le),je=new vA(L,ke,Et),yt=new CA(L,ke,Et),Et.programs=Ye.programs,N.capabilities=qe,N.extensions=ke,N.properties=Ze,N.renderLists=Je,N.shadowMap=Xe,N.state=Le,N.info=Et}He();const he=new fR(N,L);this.xr=he,this.getContext=function(){return L},this.getContextAttributes=function(){return L.getContextAttributes()},this.forceContextLoss=function(){const R=ke.get("WEBGL_lose_context");R&&R.loseContext()},this.forceContextRestore=function(){const R=ke.get("WEBGL_lose_context");R&&R.restoreContext()},this.getPixelRatio=function(){return Q},this.setPixelRatio=function(R){R!==void 0&&(Q=R,this.setSize(W,re,!1))},this.getSize=function(R){return R.set(W,re)},this.setSize=function(R,J,se=!0){if(he.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}W=R,re=J,a.width=Math.floor(R*Q),a.height=Math.floor(J*Q),se===!0&&(a.style.width=R+"px",a.style.height=J+"px"),this.setViewport(0,0,R,J)},this.getDrawingBufferSize=function(R){return R.set(W*Q,re*Q).floor()},this.setDrawingBufferSize=function(R,J,se){W=R,re=J,Q=se,a.width=Math.floor(R*se),a.height=Math.floor(J*se),this.setViewport(0,0,R,J)},this.getCurrentViewport=function(R){return R.copy(V)},this.getViewport=function(R){return R.copy(Pe)},this.setViewport=function(R,J,se,le){R.isVector4?Pe.set(R.x,R.y,R.z,R.w):Pe.set(R,J,se,le),Le.viewport(V.copy(Pe).multiplyScalar(Q).round())},this.getScissor=function(R){return R.copy(tt)},this.setScissor=function(R,J,se,le){R.isVector4?tt.set(R.x,R.y,R.z,R.w):tt.set(R,J,se,le),Le.scissor(fe.copy(tt).multiplyScalar(Q).round())},this.getScissorTest=function(){return ft},this.setScissorTest=function(R){Le.setScissorTest(ft=R)},this.setOpaqueSort=function(R){de=R},this.setTransparentSort=function(R){Se=R},this.getClearColor=function(R){return R.copy(at.getClearColor())},this.setClearColor=function(){at.setClearColor(...arguments)},this.getClearAlpha=function(){return at.getClearAlpha()},this.setClearAlpha=function(){at.setClearAlpha(...arguments)},this.clear=function(R=!0,J=!0,se=!0){let le=0;if(R){let $=!1;if(X!==null){const De=X.texture.format;$=De===Fp||De===Bp||De===Ip}if($){const De=X.texture.type,Ne=De===Aa||De===Yr||De===fl||De===dl||De===zp||De===Pp,Ue=at.getClearColor(),ze=at.getClearAlpha(),nt=Ue.r,ot=Ue.g,et=Ue.b;Ne?(T[0]=nt,T[1]=ot,T[2]=et,T[3]=ze,L.clearBufferuiv(L.COLOR,0,T)):(w[0]=nt,w[1]=ot,w[2]=et,w[3]=ze,L.clearBufferiv(L.COLOR,0,w))}else le|=L.COLOR_BUFFER_BIT}J&&(le|=L.DEPTH_BUFFER_BIT),se&&(le|=L.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),L.clear(le)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){a.removeEventListener("webglcontextlost",Me,!1),a.removeEventListener("webglcontextrestored",Fe,!1),a.removeEventListener("webglcontextcreationerror",Ge,!1),at.dispose(),Je.dispose(),it.dispose(),Ze.dispose(),A.dispose(),ie.dispose(),_e.dispose(),Gt.dispose(),k.dispose(),Ye.dispose(),he.dispose(),he.removeEventListener("sessionstart",On),he.removeEventListener("sessionend",Sl),$i.stop()};function Me(R){R.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),j=!0}function Fe(){console.log("THREE.WebGLRenderer: Context Restored."),j=!1;const R=Et.autoReset,J=Xe.enabled,se=Xe.autoUpdate,le=Xe.needsUpdate,$=Xe.type;He(),Et.autoReset=R,Xe.enabled=J,Xe.autoUpdate=se,Xe.needsUpdate=le,Xe.type=$}function Ge(R){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",R.statusMessage)}function ut(R){const J=R.target;J.removeEventListener("dispose",ut),$t(J)}function $t(R){xn(R),Ze.remove(R)}function xn(R){const J=Ze.get(R).programs;J!==void 0&&(J.forEach(function(se){Ye.releaseProgram(se)}),R.isShaderMaterial&&Ye.releaseShaderCache(R))}this.renderBufferDirect=function(R,J,se,le,$,De){J===null&&(J=Ee);const Ne=$.isMesh&&$.matrixWorld.determinant()<0,Ue=Uu(R,J,se,le,$);Le.setMaterial(le,Ne);let ze=se.index,nt=1;if(le.wireframe===!0){if(ze=Te.getWireframeAttribute(se),ze===void 0)return;nt=2}const ot=se.drawRange,et=se.attributes.position;let wt=ot.start*nt,Nt=(ot.start+ot.count)*nt;De!==null&&(wt=Math.max(wt,De.start*nt),Nt=Math.min(Nt,(De.start+De.count)*nt)),ze!==null?(wt=Math.max(wt,0),Nt=Math.min(Nt,ze.count)):et!=null&&(wt=Math.max(wt,0),Nt=Math.min(Nt,et.count));const Yt=Nt-wt;if(Yt<0||Yt===1/0)return;Gt.setup($,le,Ue,se,ze);let Xt,St=je;if(ze!==null&&(Xt=xe.get(ze),St=yt,St.setIndex(Xt)),$.isMesh)le.wireframe===!0?(Le.setLineWidth(le.wireframeLinewidth*te()),St.setMode(L.LINES)):St.setMode(L.TRIANGLES);else if($.isLine){let Ke=le.linewidth;Ke===void 0&&(Ke=1),Le.setLineWidth(Ke*te()),$.isLineSegments?St.setMode(L.LINES):$.isLineLoop?St.setMode(L.LINE_LOOP):St.setMode(L.LINE_STRIP)}else $.isPoints?St.setMode(L.POINTS):$.isSprite&&St.setMode(L.TRIANGLES);if($.isBatchedMesh)if($._multiDrawInstances!==null)Su("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),St.renderMultiDrawInstances($._multiDrawStarts,$._multiDrawCounts,$._multiDrawCount,$._multiDrawInstances);else if(ke.get("WEBGL_multi_draw"))St.renderMultiDraw($._multiDrawStarts,$._multiDrawCounts,$._multiDrawCount);else{const Ke=$._multiDrawStarts,en=$._multiDrawCounts,Tt=$._multiDrawCount,Sn=ze?xe.get(ze).bytesPerElement:1,Jt=Ze.get(le).currentProgram.getUniforms();for(let zn=0;zn<Tt;zn++)Jt.setValue(L,"_gl_DrawID",zn),St.render(Ke[zn]/Sn,en[zn])}else if($.isInstancedMesh)St.renderInstances(wt,Yt,$.count);else if(se.isInstancedBufferGeometry){const Ke=se._maxInstanceCount!==void 0?se._maxInstanceCount:1/0,en=Math.min(se.instanceCount,Ke);St.renderInstances(wt,Yt,en)}else St.render(wt,Yt)};function Rt(R,J,se){R.transparent===!0&&R.side===Zi&&R.forceSinglePass===!1?(R.side=Qn,R.needsUpdate=!0,ta(R,J,se),R.side=fr,R.needsUpdate=!0,ta(R,J,se),R.side=Zi):ta(R,J,se)}this.compile=function(R,J,se=null){se===null&&(se=R),y=it.get(se),y.init(J),O.push(y),se.traverseVisible(function($){$.isLight&&$.layers.test(J.layers)&&(y.pushLight($),$.castShadow&&y.pushShadow($))}),R!==se&&R.traverseVisible(function($){$.isLight&&$.layers.test(J.layers)&&(y.pushLight($),$.castShadow&&y.pushShadow($))}),y.setupLights();const le=new Set;return R.traverse(function($){if(!($.isMesh||$.isPoints||$.isLine||$.isSprite))return;const De=$.material;if(De)if(Array.isArray(De))for(let Ne=0;Ne<De.length;Ne++){const Ue=De[Ne];Rt(Ue,se,$),le.add(Ue)}else Rt(De,se,$),le.add(De)}),y=O.pop(),le},this.compileAsync=function(R,J,se=null){const le=this.compile(R,J,se);return new Promise($=>{function De(){if(le.forEach(function(Ne){Ze.get(Ne).currentProgram.isReady()&&le.delete(Ne)}),le.size===0){$(R);return}setTimeout(De,10)}ke.get("KHR_parallel_shader_compile")!==null?De():setTimeout(De,10)})};let Qt=null;function yn(R){Qt&&Qt(R)}function On(){$i.stop()}function Sl(){$i.start()}const $i=new Qx;$i.setAnimationLoop(yn),typeof self<"u"&&$i.setContext(self),this.setAnimationLoop=function(R){Qt=R,he.setAnimationLoop(R),R===null?$i.stop():$i.start()},he.addEventListener("sessionstart",On),he.addEventListener("sessionend",Sl),this.render=function(R,J){if(J!==void 0&&J.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(j===!0)return;if(R.matrixWorldAutoUpdate===!0&&R.updateMatrixWorld(),J.parent===null&&J.matrixWorldAutoUpdate===!0&&J.updateMatrixWorld(),he.enabled===!0&&he.isPresenting===!0&&(he.cameraAutoUpdate===!0&&he.updateCamera(J),J=he.getCamera()),R.isScene===!0&&R.onBeforeRender(N,R,J,X),y=it.get(R,O.length),y.init(J),O.push(y),Ce.multiplyMatrices(J.projectionMatrix,J.matrixWorldInverse),D.setFromProjectionMatrix(Ce),ve=this.localClippingEnabled,Z=we.init(this.clippingPlanes,ve),x=Je.get(R,C.length),x.init(),C.push(x),he.enabled===!0&&he.isPresenting===!0){const De=N.xr.getDepthSensingMesh();De!==null&&lo(De,J,-1/0,N.sortObjects)}lo(R,J,0,N.sortObjects),x.finish(),N.sortObjects===!0&&x.sort(de,Se),F=he.enabled===!1||he.isPresenting===!1||he.hasDepthSensing()===!1,F&&at.addToRenderList(x,R),this.info.render.frame++,Z===!0&&we.beginShadows();const se=y.state.shadowsArray;Xe.render(se,R,J),Z===!0&&we.endShadows(),this.info.autoReset===!0&&this.info.reset();const le=x.opaque,$=x.transmissive;if(y.setupLights(),J.isArrayCamera){const De=J.cameras;if($.length>0)for(let Ne=0,Ue=De.length;Ne<Ue;Ne++){const ze=De[Ne];pr(le,$,R,ze)}F&&at.render(R);for(let Ne=0,Ue=De.length;Ne<Ue;Ne++){const ze=De[Ne];hr(x,R,ze,ze.viewport)}}else $.length>0&&pr(le,$,R,J),F&&at.render(R),hr(x,R,J);X!==null&&B===0&&(P.updateMultisampleRenderTarget(X),P.updateRenderTargetMipmap(X)),R.isScene===!0&&R.onAfterRender(N,R,J),Gt.resetDefaultState(),z=-1,U=null,O.pop(),O.length>0?(y=O[O.length-1],Z===!0&&we.setGlobalState(N.clippingPlanes,y.state.camera)):y=null,C.pop(),C.length>0?x=C[C.length-1]:x=null};function lo(R,J,se,le){if(R.visible===!1)return;if(R.layers.test(J.layers)){if(R.isGroup)se=R.renderOrder;else if(R.isLOD)R.autoUpdate===!0&&R.update(J);else if(R.isLight)y.pushLight(R),R.castShadow&&y.pushShadow(R);else if(R.isSprite){if(!R.frustumCulled||D.intersectsSprite(R)){le&&Ae.setFromMatrixPosition(R.matrixWorld).applyMatrix4(Ce);const Ne=_e.update(R),Ue=R.material;Ue.visible&&x.push(R,Ne,Ue,se,Ae.z,null)}}else if((R.isMesh||R.isLine||R.isPoints)&&(!R.frustumCulled||D.intersectsObject(R))){const Ne=_e.update(R),Ue=R.material;if(le&&(R.boundingSphere!==void 0?(R.boundingSphere===null&&R.computeBoundingSphere(),Ae.copy(R.boundingSphere.center)):(Ne.boundingSphere===null&&Ne.computeBoundingSphere(),Ae.copy(Ne.boundingSphere.center)),Ae.applyMatrix4(R.matrixWorld).applyMatrix4(Ce)),Array.isArray(Ue)){const ze=Ne.groups;for(let nt=0,ot=ze.length;nt<ot;nt++){const et=ze[nt],wt=Ue[et.materialIndex];wt&&wt.visible&&x.push(R,Ne,wt,se,Ae.z,et)}}else Ue.visible&&x.push(R,Ne,Ue,se,Ae.z,null)}}const De=R.children;for(let Ne=0,Ue=De.length;Ne<Ue;Ne++)lo(De[Ne],J,se,le)}function hr(R,J,se,le){const $=R.opaque,De=R.transmissive,Ne=R.transparent;y.setupLightsView(se),Z===!0&&we.setGlobalState(N.clippingPlanes,se),le&&Le.viewport(V.copy(le)),$.length>0&&ea($,J,se),De.length>0&&ea(De,J,se),Ne.length>0&&ea(Ne,J,se),Le.buffers.depth.setTest(!0),Le.buffers.depth.setMask(!0),Le.buffers.color.setMask(!0),Le.setPolygonOffset(!1)}function pr(R,J,se,le){if((se.isScene===!0?se.overrideMaterial:null)!==null)return;y.state.transmissionRenderTarget[le.id]===void 0&&(y.state.transmissionRenderTarget[le.id]=new Zr(1,1,{generateMipmaps:!0,type:ke.has("EXT_color_buffer_half_float")||ke.has("EXT_color_buffer_float")?ml:Aa,minFilter:qr,samples:4,stencilBuffer:f,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:Ot.workingColorSpace}));const De=y.state.transmissionRenderTarget[le.id],Ne=le.viewport||V;De.setSize(Ne.z*N.transmissionResolutionScale,Ne.w*N.transmissionResolutionScale);const Ue=N.getRenderTarget();N.setRenderTarget(De),N.getClearColor(ye),pe=N.getClearAlpha(),pe<1&&N.setClearColor(16777215,.5),N.clear(),F&&at.render(se);const ze=N.toneMapping;N.toneMapping=ur;const nt=le.viewport;if(le.viewport!==void 0&&(le.viewport=void 0),y.setupLightsView(le),Z===!0&&we.setGlobalState(N.clippingPlanes,le),ea(R,se,le),P.updateMultisampleRenderTarget(De),P.updateRenderTargetMipmap(De),ke.has("WEBGL_multisampled_render_to_texture")===!1){let ot=!1;for(let et=0,wt=J.length;et<wt;et++){const Nt=J[et],Yt=Nt.object,Xt=Nt.geometry,St=Nt.material,Ke=Nt.group;if(St.side===Zi&&Yt.layers.test(le.layers)){const en=St.side;St.side=Qn,St.needsUpdate=!0,Pi(Yt,se,le,Xt,St,Ke),St.side=en,St.needsUpdate=!0,ot=!0}}ot===!0&&(P.updateMultisampleRenderTarget(De),P.updateRenderTargetMipmap(De))}N.setRenderTarget(Ue),N.setClearColor(ye,pe),nt!==void 0&&(le.viewport=nt),N.toneMapping=ze}function ea(R,J,se){const le=J.isScene===!0?J.overrideMaterial:null;for(let $=0,De=R.length;$<De;$++){const Ne=R[$],Ue=Ne.object,ze=Ne.geometry,nt=Ne.group;let ot=Ne.material;ot.allowOverride===!0&&le!==null&&(ot=le),Ue.layers.test(se.layers)&&Pi(Ue,J,se,ze,ot,nt)}}function Pi(R,J,se,le,$,De){R.onBeforeRender(N,J,se,le,$,De),R.modelViewMatrix.multiplyMatrices(se.matrixWorldInverse,R.matrixWorld),R.normalMatrix.getNormalMatrix(R.modelViewMatrix),$.onBeforeRender(N,J,se,le,R,De),$.transparent===!0&&$.side===Zi&&$.forceSinglePass===!1?($.side=Qn,$.needsUpdate=!0,N.renderBufferDirect(se,J,le,$,R,De),$.side=fr,$.needsUpdate=!0,N.renderBufferDirect(se,J,le,$,R,De),$.side=Zi):N.renderBufferDirect(se,J,le,$,R,De),R.onAfterRender(N,J,se,le,$,De)}function ta(R,J,se){J.isScene!==!0&&(J=Ee);const le=Ze.get(R),$=y.state.lights,De=y.state.shadowsArray,Ne=$.state.version,Ue=Ye.getParameters(R,$.state,De,J,se),ze=Ye.getProgramCacheKey(Ue);let nt=le.programs;le.environment=R.isMeshStandardMaterial?J.environment:null,le.fog=J.fog,le.envMap=(R.isMeshStandardMaterial?ie:A).get(R.envMap||le.environment),le.envMapRotation=le.environment!==null&&R.envMap===null?J.environmentRotation:R.envMapRotation,nt===void 0&&(R.addEventListener("dispose",ut),nt=new Map,le.programs=nt);let ot=nt.get(ze);if(ot!==void 0){if(le.currentProgram===ot&&le.lightsStateVersion===Ne)return co(R,Ue),ot}else Ue.uniforms=Ye.getUniforms(R),R.onBeforeCompile(Ue,N),ot=Ye.acquireProgram(Ue,ze),nt.set(ze,ot),le.uniforms=Ue.uniforms;const et=le.uniforms;return(!R.isShaderMaterial&&!R.isRawShaderMaterial||R.clipping===!0)&&(et.clippingPlanes=we.uniform),co(R,Ue),le.needsLights=uo(R),le.lightsStateVersion=Ne,le.needsLights&&(et.ambientLightColor.value=$.state.ambient,et.lightProbe.value=$.state.probe,et.directionalLights.value=$.state.directional,et.directionalLightShadows.value=$.state.directionalShadow,et.spotLights.value=$.state.spot,et.spotLightShadows.value=$.state.spotShadow,et.rectAreaLights.value=$.state.rectArea,et.ltc_1.value=$.state.rectAreaLTC1,et.ltc_2.value=$.state.rectAreaLTC2,et.pointLights.value=$.state.point,et.pointLightShadows.value=$.state.pointShadow,et.hemisphereLights.value=$.state.hemi,et.directionalShadowMap.value=$.state.directionalShadowMap,et.directionalShadowMatrix.value=$.state.directionalShadowMatrix,et.spotShadowMap.value=$.state.spotShadowMap,et.spotLightMatrix.value=$.state.spotLightMatrix,et.spotLightMap.value=$.state.spotLightMap,et.pointShadowMap.value=$.state.pointShadowMap,et.pointShadowMatrix.value=$.state.pointShadowMatrix),le.currentProgram=ot,le.uniformsList=null,ot}function Ra(R){if(R.uniformsList===null){const J=R.currentProgram.getUniforms();R.uniformsList=bu.seqWithValue(J.seq,R.uniforms)}return R.uniformsList}function co(R,J){const se=Ze.get(R);se.outputColorSpace=J.outputColorSpace,se.batching=J.batching,se.batchingColor=J.batchingColor,se.instancing=J.instancing,se.instancingColor=J.instancingColor,se.instancingMorph=J.instancingMorph,se.skinning=J.skinning,se.morphTargets=J.morphTargets,se.morphNormals=J.morphNormals,se.morphColors=J.morphColors,se.morphTargetsCount=J.morphTargetsCount,se.numClippingPlanes=J.numClippingPlanes,se.numIntersection=J.numClipIntersection,se.vertexAlphas=J.vertexAlphas,se.vertexTangents=J.vertexTangents,se.toneMapping=J.toneMapping}function Uu(R,J,se,le,$){J.isScene!==!0&&(J=Ee),P.resetTextureUnits();const De=J.fog,Ne=le.isMeshStandardMaterial?J.environment:null,Ue=X===null?N.outputColorSpace:X.isXRRenderTarget===!0?X.texture.colorSpace:io,ze=(le.isMeshStandardMaterial?ie:A).get(le.envMap||Ne),nt=le.vertexColors===!0&&!!se.attributes.color&&se.attributes.color.itemSize===4,ot=!!se.attributes.tangent&&(!!le.normalMap||le.anisotropy>0),et=!!se.morphAttributes.position,wt=!!se.morphAttributes.normal,Nt=!!se.morphAttributes.color;let Yt=ur;le.toneMapped&&(X===null||X.isXRRenderTarget===!0)&&(Yt=N.toneMapping);const Xt=se.morphAttributes.position||se.morphAttributes.normal||se.morphAttributes.color,St=Xt!==void 0?Xt.length:0,Ke=Ze.get(le),en=y.state.lights;if(Z===!0&&(ve===!0||R!==U)){const An=R===U&&le.id===z;we.setState(le,R,An)}let Tt=!1;le.version===Ke.__version?(Ke.needsLights&&Ke.lightsStateVersion!==en.state.version||Ke.outputColorSpace!==Ue||$.isBatchedMesh&&Ke.batching===!1||!$.isBatchedMesh&&Ke.batching===!0||$.isBatchedMesh&&Ke.batchingColor===!0&&$.colorTexture===null||$.isBatchedMesh&&Ke.batchingColor===!1&&$.colorTexture!==null||$.isInstancedMesh&&Ke.instancing===!1||!$.isInstancedMesh&&Ke.instancing===!0||$.isSkinnedMesh&&Ke.skinning===!1||!$.isSkinnedMesh&&Ke.skinning===!0||$.isInstancedMesh&&Ke.instancingColor===!0&&$.instanceColor===null||$.isInstancedMesh&&Ke.instancingColor===!1&&$.instanceColor!==null||$.isInstancedMesh&&Ke.instancingMorph===!0&&$.morphTexture===null||$.isInstancedMesh&&Ke.instancingMorph===!1&&$.morphTexture!==null||Ke.envMap!==ze||le.fog===!0&&Ke.fog!==De||Ke.numClippingPlanes!==void 0&&(Ke.numClippingPlanes!==we.numPlanes||Ke.numIntersection!==we.numIntersection)||Ke.vertexAlphas!==nt||Ke.vertexTangents!==ot||Ke.morphTargets!==et||Ke.morphNormals!==wt||Ke.morphColors!==Nt||Ke.toneMapping!==Yt||Ke.morphTargetsCount!==St)&&(Tt=!0):(Tt=!0,Ke.__version=le.version);let Sn=Ke.currentProgram;Tt===!0&&(Sn=ta(le,J,$));let Jt=!1,zn=!1,wa=!1;const Wt=Sn.getUniforms(),cn=Ke.uniforms;if(Le.useProgram(Sn.program)&&(Jt=!0,zn=!0,wa=!0),le.id!==z&&(z=le.id,zn=!0),Jt||U!==R){Le.buffers.depth.getReversed()?(ue.copy(R.projectionMatrix),$b(ue),eE(ue),Wt.setValue(L,"projectionMatrix",ue)):Wt.setValue(L,"projectionMatrix",R.projectionMatrix),Wt.setValue(L,"viewMatrix",R.matrixWorldInverse);const Cn=Wt.map.cameraPosition;Cn!==void 0&&Cn.setValue(L,be.setFromMatrixPosition(R.matrixWorld)),qe.logarithmicDepthBuffer&&Wt.setValue(L,"logDepthBufFC",2/(Math.log(R.far+1)/Math.LN2)),(le.isMeshPhongMaterial||le.isMeshToonMaterial||le.isMeshLambertMaterial||le.isMeshBasicMaterial||le.isMeshStandardMaterial||le.isShaderMaterial)&&Wt.setValue(L,"isOrthographic",R.isOrthographicCamera===!0),U!==R&&(U=R,zn=!0,wa=!0)}if($.isSkinnedMesh){Wt.setOptional(L,$,"bindMatrix"),Wt.setOptional(L,$,"bindMatrixInverse");const An=$.skeleton;An&&(An.boneTexture===null&&An.computeBoneTexture(),Wt.setValue(L,"boneTexture",An.boneTexture,P))}$.isBatchedMesh&&(Wt.setOptional(L,$,"batchingTexture"),Wt.setValue(L,"batchingTexture",$._matricesTexture,P),Wt.setOptional(L,$,"batchingIdTexture"),Wt.setValue(L,"batchingIdTexture",$._indirectTexture,P),Wt.setOptional(L,$,"batchingColorTexture"),$._colorsTexture!==null&&Wt.setValue(L,"batchingColorTexture",$._colorsTexture,P));const mn=se.morphAttributes;if((mn.position!==void 0||mn.normal!==void 0||mn.color!==void 0)&&st.update($,se,Sn),(zn||Ke.receiveShadow!==$.receiveShadow)&&(Ke.receiveShadow=$.receiveShadow,Wt.setValue(L,"receiveShadow",$.receiveShadow)),le.isMeshGouraudMaterial&&le.envMap!==null&&(cn.envMap.value=ze,cn.flipEnvMap.value=ze.isCubeTexture&&ze.isRenderTargetTexture===!1?-1:1),le.isMeshStandardMaterial&&le.envMap===null&&J.environment!==null&&(cn.envMapIntensity.value=J.environmentIntensity),zn&&(Wt.setValue(L,"toneMappingExposure",N.toneMappingExposure),Ke.needsLights&&Ml(cn,wa),De&&le.fog===!0&&Be.refreshFogUniforms(cn,De),Be.refreshMaterialUniforms(cn,le,Q,re,y.state.transmissionRenderTarget[R.id]),bu.upload(L,Ra(Ke),cn,P)),le.isShaderMaterial&&le.uniformsNeedUpdate===!0&&(bu.upload(L,Ra(Ke),cn,P),le.uniformsNeedUpdate=!1),le.isSpriteMaterial&&Wt.setValue(L,"center",$.center),Wt.setValue(L,"modelViewMatrix",$.modelViewMatrix),Wt.setValue(L,"normalMatrix",$.normalMatrix),Wt.setValue(L,"modelMatrix",$.matrixWorld),le.isShaderMaterial||le.isRawShaderMaterial){const An=le.uniformsGroups;for(let Cn=0,Kr=An.length;Cn<Kr;Cn++){const na=An[Cn];k.update(na,Sn),k.bind(na,Sn)}}return Sn}function Ml(R,J){R.ambientLightColor.needsUpdate=J,R.lightProbe.needsUpdate=J,R.directionalLights.needsUpdate=J,R.directionalLightShadows.needsUpdate=J,R.pointLights.needsUpdate=J,R.pointLightShadows.needsUpdate=J,R.spotLights.needsUpdate=J,R.spotLightShadows.needsUpdate=J,R.rectAreaLights.needsUpdate=J,R.hemisphereLights.needsUpdate=J}function uo(R){return R.isMeshLambertMaterial||R.isMeshToonMaterial||R.isMeshPhongMaterial||R.isMeshStandardMaterial||R.isShadowMaterial||R.isShaderMaterial&&R.lights===!0}this.getActiveCubeFace=function(){return H},this.getActiveMipmapLevel=function(){return B},this.getRenderTarget=function(){return X},this.setRenderTargetTextures=function(R,J,se){const le=Ze.get(R);le.__autoAllocateDepthBuffer=R.resolveDepthBuffer===!1,le.__autoAllocateDepthBuffer===!1&&(le.__useRenderToTexture=!1),Ze.get(R.texture).__webglTexture=J,Ze.get(R.depthTexture).__webglTexture=le.__autoAllocateDepthBuffer?void 0:se,le.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(R,J){const se=Ze.get(R);se.__webglFramebuffer=J,se.__useDefaultFramebuffer=J===void 0};const mr=L.createFramebuffer();this.setRenderTarget=function(R,J=0,se=0){X=R,H=J,B=se;let le=!0,$=null,De=!1,Ne=!1;if(R){const ze=Ze.get(R);if(ze.__useDefaultFramebuffer!==void 0)Le.bindFramebuffer(L.FRAMEBUFFER,null),le=!1;else if(ze.__webglFramebuffer===void 0)P.setupRenderTarget(R);else if(ze.__hasExternalTextures)P.rebindTextures(R,Ze.get(R.texture).__webglTexture,Ze.get(R.depthTexture).__webglTexture);else if(R.depthBuffer){const et=R.depthTexture;if(ze.__boundDepthTexture!==et){if(et!==null&&Ze.has(et)&&(R.width!==et.image.width||R.height!==et.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");P.setupDepthRenderbuffer(R)}}const nt=R.texture;(nt.isData3DTexture||nt.isDataArrayTexture||nt.isCompressedArrayTexture)&&(Ne=!0);const ot=Ze.get(R).__webglFramebuffer;R.isWebGLCubeRenderTarget?(Array.isArray(ot[J])?$=ot[J][se]:$=ot[J],De=!0):R.samples>0&&P.useMultisampledRTT(R)===!1?$=Ze.get(R).__webglMultisampledFramebuffer:Array.isArray(ot)?$=ot[se]:$=ot,V.copy(R.viewport),fe.copy(R.scissor),oe=R.scissorTest}else V.copy(Pe).multiplyScalar(Q).floor(),fe.copy(tt).multiplyScalar(Q).floor(),oe=ft;if(se!==0&&($=mr),Le.bindFramebuffer(L.FRAMEBUFFER,$)&&le&&Le.drawBuffers(R,$),Le.viewport(V),Le.scissor(fe),Le.setScissorTest(oe),De){const ze=Ze.get(R.texture);L.framebufferTexture2D(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_CUBE_MAP_POSITIVE_X+J,ze.__webglTexture,se)}else if(Ne){const ze=Ze.get(R.texture),nt=J;L.framebufferTextureLayer(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0,ze.__webglTexture,se,nt)}else if(R!==null&&se!==0){const ze=Ze.get(R.texture);L.framebufferTexture2D(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_2D,ze.__webglTexture,se)}z=-1},this.readRenderTargetPixels=function(R,J,se,le,$,De,Ne){if(!(R&&R.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ue=Ze.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&Ne!==void 0&&(Ue=Ue[Ne]),Ue){Le.bindFramebuffer(L.FRAMEBUFFER,Ue);try{const ze=R.texture,nt=ze.format,ot=ze.type;if(!qe.textureFormatReadable(nt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!qe.textureTypeReadable(ot)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}J>=0&&J<=R.width-le&&se>=0&&se<=R.height-$&&L.readPixels(J,se,le,$,dt.convert(nt),dt.convert(ot),De)}finally{const ze=X!==null?Ze.get(X).__webglFramebuffer:null;Le.bindFramebuffer(L.FRAMEBUFFER,ze)}}},this.readRenderTargetPixelsAsync=async function(R,J,se,le,$,De,Ne){if(!(R&&R.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ue=Ze.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&Ne!==void 0&&(Ue=Ue[Ne]),Ue)if(J>=0&&J<=R.width-le&&se>=0&&se<=R.height-$){Le.bindFramebuffer(L.FRAMEBUFFER,Ue);const ze=R.texture,nt=ze.format,ot=ze.type;if(!qe.textureFormatReadable(nt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!qe.textureTypeReadable(ot))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const et=L.createBuffer();L.bindBuffer(L.PIXEL_PACK_BUFFER,et),L.bufferData(L.PIXEL_PACK_BUFFER,De.byteLength,L.STREAM_READ),L.readPixels(J,se,le,$,dt.convert(nt),dt.convert(ot),0);const wt=X!==null?Ze.get(X).__webglFramebuffer:null;Le.bindFramebuffer(L.FRAMEBUFFER,wt);const Nt=L.fenceSync(L.SYNC_GPU_COMMANDS_COMPLETE,0);return L.flush(),await Jb(L,Nt,4),L.bindBuffer(L.PIXEL_PACK_BUFFER,et),L.getBufferSubData(L.PIXEL_PACK_BUFFER,0,De),L.deleteBuffer(et),L.deleteSync(Nt),De}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(R,J=null,se=0){const le=Math.pow(2,-se),$=Math.floor(R.image.width*le),De=Math.floor(R.image.height*le),Ne=J!==null?J.x:0,Ue=J!==null?J.y:0;P.setTexture2D(R,0),L.copyTexSubImage2D(L.TEXTURE_2D,se,0,0,Ne,Ue,$,De),Le.unbindTexture()};const Nu=L.createFramebuffer(),bl=L.createFramebuffer();this.copyTextureToTexture=function(R,J,se=null,le=null,$=0,De=null){De===null&&($!==0?(Su("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),De=$,$=0):De=0);let Ne,Ue,ze,nt,ot,et,wt,Nt,Yt;const Xt=R.isCompressedTexture?R.mipmaps[De]:R.image;if(se!==null)Ne=se.max.x-se.min.x,Ue=se.max.y-se.min.y,ze=se.isBox3?se.max.z-se.min.z:1,nt=se.min.x,ot=se.min.y,et=se.isBox3?se.min.z:0;else{const mn=Math.pow(2,-$);Ne=Math.floor(Xt.width*mn),Ue=Math.floor(Xt.height*mn),R.isDataArrayTexture?ze=Xt.depth:R.isData3DTexture?ze=Math.floor(Xt.depth*mn):ze=1,nt=0,ot=0,et=0}le!==null?(wt=le.x,Nt=le.y,Yt=le.z):(wt=0,Nt=0,Yt=0);const St=dt.convert(J.format),Ke=dt.convert(J.type);let en;J.isData3DTexture?(P.setTexture3D(J,0),en=L.TEXTURE_3D):J.isDataArrayTexture||J.isCompressedArrayTexture?(P.setTexture2DArray(J,0),en=L.TEXTURE_2D_ARRAY):(P.setTexture2D(J,0),en=L.TEXTURE_2D),L.pixelStorei(L.UNPACK_FLIP_Y_WEBGL,J.flipY),L.pixelStorei(L.UNPACK_PREMULTIPLY_ALPHA_WEBGL,J.premultiplyAlpha),L.pixelStorei(L.UNPACK_ALIGNMENT,J.unpackAlignment);const Tt=L.getParameter(L.UNPACK_ROW_LENGTH),Sn=L.getParameter(L.UNPACK_IMAGE_HEIGHT),Jt=L.getParameter(L.UNPACK_SKIP_PIXELS),zn=L.getParameter(L.UNPACK_SKIP_ROWS),wa=L.getParameter(L.UNPACK_SKIP_IMAGES);L.pixelStorei(L.UNPACK_ROW_LENGTH,Xt.width),L.pixelStorei(L.UNPACK_IMAGE_HEIGHT,Xt.height),L.pixelStorei(L.UNPACK_SKIP_PIXELS,nt),L.pixelStorei(L.UNPACK_SKIP_ROWS,ot),L.pixelStorei(L.UNPACK_SKIP_IMAGES,et);const Wt=R.isDataArrayTexture||R.isData3DTexture,cn=J.isDataArrayTexture||J.isData3DTexture;if(R.isDepthTexture){const mn=Ze.get(R),An=Ze.get(J),Cn=Ze.get(mn.__renderTarget),Kr=Ze.get(An.__renderTarget);Le.bindFramebuffer(L.READ_FRAMEBUFFER,Cn.__webglFramebuffer),Le.bindFramebuffer(L.DRAW_FRAMEBUFFER,Kr.__webglFramebuffer);for(let na=0;na<ze;na++)Wt&&(L.framebufferTextureLayer(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,Ze.get(R).__webglTexture,$,et+na),L.framebufferTextureLayer(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,Ze.get(J).__webglTexture,De,Yt+na)),L.blitFramebuffer(nt,ot,Ne,Ue,wt,Nt,Ne,Ue,L.DEPTH_BUFFER_BIT,L.NEAREST);Le.bindFramebuffer(L.READ_FRAMEBUFFER,null),Le.bindFramebuffer(L.DRAW_FRAMEBUFFER,null)}else if($!==0||R.isRenderTargetTexture||Ze.has(R)){const mn=Ze.get(R),An=Ze.get(J);Le.bindFramebuffer(L.READ_FRAMEBUFFER,Nu),Le.bindFramebuffer(L.DRAW_FRAMEBUFFER,bl);for(let Cn=0;Cn<ze;Cn++)Wt?L.framebufferTextureLayer(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,mn.__webglTexture,$,et+Cn):L.framebufferTexture2D(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_2D,mn.__webglTexture,$),cn?L.framebufferTextureLayer(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,An.__webglTexture,De,Yt+Cn):L.framebufferTexture2D(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_2D,An.__webglTexture,De),$!==0?L.blitFramebuffer(nt,ot,Ne,Ue,wt,Nt,Ne,Ue,L.COLOR_BUFFER_BIT,L.NEAREST):cn?L.copyTexSubImage3D(en,De,wt,Nt,Yt+Cn,nt,ot,Ne,Ue):L.copyTexSubImage2D(en,De,wt,Nt,nt,ot,Ne,Ue);Le.bindFramebuffer(L.READ_FRAMEBUFFER,null),Le.bindFramebuffer(L.DRAW_FRAMEBUFFER,null)}else cn?R.isDataTexture||R.isData3DTexture?L.texSubImage3D(en,De,wt,Nt,Yt,Ne,Ue,ze,St,Ke,Xt.data):J.isCompressedArrayTexture?L.compressedTexSubImage3D(en,De,wt,Nt,Yt,Ne,Ue,ze,St,Xt.data):L.texSubImage3D(en,De,wt,Nt,Yt,Ne,Ue,ze,St,Ke,Xt):R.isDataTexture?L.texSubImage2D(L.TEXTURE_2D,De,wt,Nt,Ne,Ue,St,Ke,Xt.data):R.isCompressedTexture?L.compressedTexSubImage2D(L.TEXTURE_2D,De,wt,Nt,Xt.width,Xt.height,St,Xt.data):L.texSubImage2D(L.TEXTURE_2D,De,wt,Nt,Ne,Ue,St,Ke,Xt);L.pixelStorei(L.UNPACK_ROW_LENGTH,Tt),L.pixelStorei(L.UNPACK_IMAGE_HEIGHT,Sn),L.pixelStorei(L.UNPACK_SKIP_PIXELS,Jt),L.pixelStorei(L.UNPACK_SKIP_ROWS,zn),L.pixelStorei(L.UNPACK_SKIP_IMAGES,wa),De===0&&J.generateMipmaps&&L.generateMipmap(en),Le.unbindTexture()},this.copyTextureToTexture3D=function(R,J,se=null,le=null,$=0){return Su('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(R,J,se,le,$)},this.initRenderTarget=function(R){Ze.get(R).__webglFramebuffer===void 0&&P.setupRenderTarget(R)},this.initTexture=function(R){R.isCubeTexture?P.setTextureCube(R,0):R.isData3DTexture?P.setTexture3D(R,0):R.isDataArrayTexture||R.isCompressedArrayTexture?P.setTexture2DArray(R,0):P.setTexture2D(R,0),Le.unbindTexture()},this.resetState=function(){H=0,B=0,X=null,Le.reset(),Gt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Ea}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(n){this._outputColorSpace=n;const a=this.getContext();a.drawingBufferColorSpace=Ot._getDrawingBufferColorSpace(n),a.unpackColorSpace=Ot._getUnpackColorSpace()}}function gR(){const o=Qe.useRef(null);return Qe.useEffect(()=>{const n=o.current;if(!n)return;const a=window.matchMedia("(prefers-reduced-motion: reduce)").matches,s=window.innerWidth<768,c=new TE,f=n.clientWidth||1200,h=n.clientHeight||480,d=new Mi(44,f/h,.1,100);d.position.set(0,.25,6.2);let p;try{p=new mR({alpha:!0,antialias:!s,powerPreference:"high-performance"})}catch{return}p.setSize(f,h),p.setPixelRatio(Math.min(window.devicePixelRatio||1,1.75)),n.appendChild(p.domElement);const v=new ol;c.add(v);const S=s?2100:3600,m=new Float32Array(S*3),M=new Float32Array(S*3),b=2.35,T=new zt("#10b981"),w=new zt("#6ee7b7"),x=new zt("#047857");for(let be=0;be<S;be++){const Ae=Math.acos(1-2*(be+.5)/S),Ee=Math.PI*(1+Math.sqrt(5))*be,F=1+.035*Math.sin(Ae*10)*Math.cos(Ee*6),te=b*F;m[be*3]=te*Math.sin(Ae)*Math.cos(Ee),m[be*3+1]=te*Math.cos(Ae),m[be*3+2]=te*Math.sin(Ae)*Math.sin(Ee);const L=(Math.sin(Ee*3)+1)*.5,Re=L>.72?w:L>.3?T:x;M[be*3]=Re.r,M[be*3+1]=Re.g,M[be*3+2]=Re.b}const y=new bi;y.setAttribute("position",new Kn(m,3)),y.setAttribute("color",new Kn(M,3));const C=new Mu({size:s?.044:.036,vertexColors:!0,transparent:!0,opacity:.9,blending:cl,depthWrite:!1}),O=new Oh(y,C);v.add(O);const N=s?420:720,j=new Float32Array(N*3);for(let be=0;be<N;be++){const Ae=Math.random(),Ee=Math.random(),F=Ae*2*Math.PI,te=Math.acos(2*Ee-1),L=b*(1.08+Math.random()*.28);j[be*3]=L*Math.sin(te)*Math.cos(F),j[be*3+1]=L*Math.cos(te),j[be*3+2]=L*Math.sin(te)*Math.sin(F)}const H=new bi;H.setAttribute("position",new Kn(j,3));const B=new Mu({size:.025,color:"#34d399",transparent:!0,opacity:.42,blending:cl,depthWrite:!1});v.add(new Oh(H,B));const X=s?360:580,z=new Float32Array(X*3),U=[-.95,0,.95];for(let be=0;be<X;be++){const Ae=U[be%3];z[be*3]=Ae+(Math.random()-.5)*.14,z[be*3+1]=(Math.random()-.5)*4.4,z[be*3+2]=(Math.random()-.5)*.14+1.15}const V=new bi;V.setAttribute("position",new Kn(z,3));const fe=new Mu({size:.028,color:"#6ee7b7",transparent:!0,opacity:.55,blending:cl,depthWrite:!1}),oe=new Oh(V,fe);c.add(oe);const ye=new Vp(2.85,2.875,96),pe=new Gp({color:"#34d399",side:Zi,transparent:!0,opacity:.24}),W=new Qi(ye,pe);W.rotation.x=Math.PI*.42,W.rotation.y=Math.PI*.12,v.add(W);let re=0,Q=0,de=0,Se=!0,Pe=null;const tt=new NE,ft=be=>{if(!Se)return;const Ae=window.innerWidth||1200,Ee=window.innerHeight||900;re=(be.clientX/Ae-.5)*.42,Q=(be.clientY/Ee-.5)*.22};window.addEventListener("pointermove",ft,{passive:!0});const D=()=>{if(!Se)return;const be=window.innerHeight||900;de=Math.min(1.2,Math.max(0,window.scrollY/be))};window.addEventListener("scroll",D,{passive:!0});const Z=()=>{if(!n)return;const be=n.clientWidth||1200,Ae=n.clientHeight||480;d.aspect=be/Ae,d.updateProjectionMatrix(),p.setSize(be,Ae)},ve=new ResizeObserver(Z);ve.observe(n);const ue=()=>{if(Pe=null,!Se)return;const be=tt.getElapsedTime();a||(v.rotation.y=be*.16+re+de*.55,v.rotation.x=Math.sin(be*.35)*.08+Q+de*.24,W.rotation.z=be*.12,oe.position.y=Math.sin(be*.8)*.08-de*.35,d.position.z=6.2+de*.85),p.render(c,d),a||(Pe=requestAnimationFrame(ue))},Ce=new IntersectionObserver(be=>{const Ae=be[0],Ee=!!(Ae!=null&&Ae.isIntersecting);Ee!==Se&&(Se=Ee,Se?(tt.getDelta(),Pe===null&&ue()):Pe!==null&&(cancelAnimationFrame(Pe),Pe=null))},{rootMargin:"120px 0px"});return Ce.observe(n),ue(),()=>{Pe!==null&&cancelAnimationFrame(Pe),Ce.disconnect(),ve.disconnect(),window.removeEventListener("pointermove",ft),window.removeEventListener("scroll",D),y.dispose(),C.dispose(),H.dispose(),B.dispose(),V.dispose(),fe.dispose(),ye.dispose(),pe.dispose(),p.dispose(),p.domElement&&p.domElement.parentNode===n&&n.removeChild(p.domElement)}},[]),g.jsx("div",{ref:o,className:"particle-globe-wrap","aria-hidden":"true"})}function vR({items:o,categoryLabel:n,onSelectItem:a}){const[s,c]=Qe.useState(0),[f,h]=Qe.useState(!1),[d,p]=Qe.useState(320),v=Qe.useRef(null);if(Qe.useEffect(()=>{c(0)},[n,o.length]),Qe.useEffect(()=>{const x=()=>{window.innerWidth<640?p(o.length<=2?145:195):window.innerWidth<1024?p(o.length<=3?240:280):p(o.length<=3?285:Math.min(410,220+o.length*36))};return x(),window.addEventListener("resize",x,{passive:!0}),()=>window.removeEventListener("resize",x)},[o.length]),Qe.useEffect(()=>{if(window.matchMedia("(prefers-reduced-motion: reduce)").matches||f||o.length<=1)return;const y=setInterval(()=>{c(C=>C+1)},3800);return()=>clearInterval(y)},[f,o.length]),!o||o.length===0)return g.jsxs("div",{style:{padding:"3rem 1.5rem",borderRadius:"20px",border:"1px dashed rgba(52, 211, 153, 0.35)",textAlign:"center",color:"var(--text-secondary)",background:"rgba(6, 15, 12, 0.6)"},children:["No works added to ",n," yet. Use the Admin Portal to upload your first piece."]});const S=o.length,m=360/S,M=(s%S+S)%S,b=(x,y)=>{if(y===M)a(x);else{const C=y-M,O=Math.abs(C)<=S/2?C:C>0?C-S:C+S;c(N=>N+O)}},T=x=>{var y,C;v.current=((C=(y=x.touches)==null?void 0:y[0])==null?void 0:C.clientX)??null},w=x=>{var O,N;if(v.current===null||S<=1)return;const y=(N=(O=x.changedTouches)==null?void 0:O[0])==null?void 0:N.clientX;if(typeof y!="number")return;const C=y-v.current;Math.abs(C)>36&&c(j=>C<0?j+1:j-1),v.current=null};return g.jsxs("div",{style:{position:"relative"},children:[g.jsxs("div",{style:{display:"flex",flexWrap:"wrap",alignItems:"center",justifyContent:"space-between",gap:"0.75rem",marginBottom:"0.75rem"},children:[g.jsxs("div",{className:"ambient-float",style:{display:"inline-flex",alignItems:"center",gap:"0.5rem",fontSize:"0.82rem",fontFamily:"var(--font-mono)",color:"var(--text-mint)",padding:"0.35rem 0.85rem",borderRadius:"999px",background:"rgba(16, 185, 129, 0.1)",border:"1px solid rgba(52, 211, 153, 0.25)"},children:[g.jsx(ul,{size:14}),g.jsxs("span",{children:["3D Rotating Workflow • ",S," ",S===1?"Work":"Works"]})]}),g.jsx("div",{style:{display:"flex",alignItems:"center",gap:"0.5rem"},children:S>1&&g.jsxs(g.Fragment,{children:[g.jsxs("button",{type:"button",onClick:()=>h(x=>!x),className:"btn-glass-pill",style:{padding:"0.45rem 0.9rem",fontSize:"0.82rem",minHeight:"40px"},children:[f?g.jsx(ZM,{size:14}):g.jsx(XM,{size:14}),g.jsx("span",{className:"hover-bold-underline",children:f?"Resume Orbit":"Pause Orbit"})]}),g.jsx("button",{type:"button","aria-label":"Previous work in 3D ring",onClick:()=>c(x=>x-1),className:"btn-glass-pill",style:{padding:"0.45rem 0.7rem",minHeight:"40px"},children:g.jsx(vx,{size:16})}),g.jsx("button",{type:"button","aria-label":"Next work in 3D ring",onClick:()=>c(x=>x+1),className:"btn-glass-pill",style:{padding:"0.45rem 0.7rem",minHeight:"40px"},children:g.jsx(_x,{size:16})})]})})]}),g.jsxs("div",{className:"carousel-3d-viewport",onMouseEnter:()=>h(!0),onMouseLeave:()=>h(!1),onTouchStart:T,onTouchEnd:w,children:[g.jsx("div",{"aria-hidden":"true",style:{position:"absolute",width:"min(520px, 90vw)",height:"180px",bottom:"16px",borderRadius:"50%",background:"radial-gradient(ellipse at center, rgba(16, 185, 129, 0.22), transparent 70%)",filter:"blur(18px)",pointerEvents:"none"}}),g.jsx("div",{className:"carousel-3d-ring",style:{transform:`translateZ(-${S===1?0:d}px) rotateY(${-s*m}deg)`},children:o.map((x,y)=>{const C=y*m,O=y===M,N=S===1?"translateZ(0px)":`rotateY(${C}deg) translateZ(${d}px)`;return g.jsxs("article",{className:`carousel-3d-card ${O?"is-front":""}`,style:{transform:N,opacity:O?1:.72},onClick:()=>b(x,y),tabIndex:0,role:"button","aria-label":`${x.title} — ${O?"Click to enlarge and inspect details":"Rotate to front"}`,onKeyDown:j=>{(j.key==="Enter"||j.key===" ")&&(j.preventDefault(),b(x,y))},children:[g.jsxs("div",{style:{position:"relative",height:"62%",overflow:"hidden",background:"#040a08"},children:[g.jsx("img",{src:x.imageUrl,alt:x.title,decoding:"async",fetchPriority:O?void 0:"low",style:{width:"100%",height:"100%",objectFit:"cover",display:"block"}}),g.jsx("div",{style:{position:"absolute",inset:0,background:"linear-gradient(180deg, transparent 45%, rgba(4, 10, 8, 0.92) 100%)"}}),g.jsx("span",{style:{position:"absolute",top:"0.75rem",left:"0.75rem",maxWidth:O?"calc(100% - 105px)":"calc(100% - 1.5rem)",overflow:"hidden",textOverflow:"ellipsis",whiteSpace:"nowrap",fontSize:"0.68rem",fontFamily:"var(--font-mono)",fontWeight:600,padding:"0.24rem 0.58rem",borderRadius:"999px",background:"rgba(3, 10, 8, 0.85)",border:"1px solid rgba(52, 211, 153, 0.4)",color:"var(--emerald-glow)"},children:x.tag}),O&&g.jsxs("button",{type:"button",onClick:j=>{j.stopPropagation(),a(x)},title:"Enlarge & view full details",style:{position:"absolute",top:"0.75rem",right:"0.75rem",display:"inline-flex",alignItems:"center",gap:"0.3rem",padding:"0.3rem 0.65rem",borderRadius:"999px",border:"1px solid rgba(167, 243, 208, 0.65)",background:"rgba(16, 185, 129, 0.25)",backdropFilter:"blur(8px)",color:"#ecfdf5",fontSize:"0.72rem",fontWeight:600,cursor:"pointer"},children:[g.jsx(bx,{size:12}),g.jsx("span",{children:"Enlarge"})]})]}),g.jsxs("div",{style:{padding:"0.9rem 1.05rem",display:"flex",flexDirection:"column",justifyContent:"space-between",flex:1},children:[g.jsxs("div",{children:[g.jsxs("div",{style:{fontSize:"0.72rem",color:"var(--emerald-bright)",fontFamily:"var(--font-mono)",marginBottom:"0.2rem"},children:[x.year," • ",x.subtitle]}),g.jsx("h3",{style:{margin:0,fontSize:"1.02rem",fontFamily:"var(--font-display)",fontWeight:600,color:"#ffffff",lineHeight:1.25},children:g.jsx("span",{className:"hover-bold-underline",children:x.title})})]}),g.jsxs("div",{style:{display:"flex",alignItems:"center",justifyContent:"space-between",marginTop:"0.6rem",paddingTop:"0.55rem",borderTop:"1px solid rgba(52, 211, 153, 0.14)",fontSize:"0.75rem",color:"var(--text-secondary)"},children:[g.jsx("span",{style:{overflow:"hidden",textOverflow:"ellipsis",whiteSpace:"nowrap",maxWidth:"64%"},children:x.tools}),g.jsx("span",{style:{color:"var(--emerald-glow)",fontWeight:600,whiteSpace:"nowrap",flexShrink:0},children:O?"Inspect →":"Focus"})]})]})]},x.id)})})]}),S>1&&g.jsx("div",{style:{display:"flex",justifyContent:"center",gap:"0.45rem",marginTop:"0.5rem"},children:o.map((x,y)=>g.jsx("button",{type:"button","aria-label":`Select ${x.title}`,onClick:()=>b(x,y),style:{width:y===M?"26px":"8px",height:"8px",borderRadius:"999px",border:"none",padding:0,cursor:"pointer",background:y===M?"var(--emerald-bright)":"rgba(148, 163, 184, 0.35)",transition:"width 0.25s ease, background-color 0.25s ease"}},x.id))})]})}let mu;function _R(){var n,a;if(mu!==void 0)return mu;if(!((a=(n=window.CSS)==null?void 0:n.supports)!=null&&a.call(n,"transition-behavior","allow-discrete"))||!document.body)return!1;const o=document.createElement("div");return o.style.cssText="transition: display 1s allow-discrete !important; display: block;",document.body.appendChild(o),getComputedStyle(o).display,o.style.display="none",mu=getComputedStyle(o).display==="block",o.remove(),mu}function xR(){var o,n;return((n=(o=window.CSS)==null?void 0:o.supports)==null?void 0:n.call(o,"overlay","auto"))&&_R()}async function ro(o){if(!(!o||!o.open)){if(!xR()){o.setAttribute("data-closing","");const n=o.getAnimations({subtree:!0});if(n.length>0&&await Promise.race([Promise.allSettled(n.map(a=>a.finished)),new Promise(a=>setTimeout(a,350))]),!o.hasAttribute("data-closing"))return;o.removeAttribute("data-closing")}o.close()}}function ny(o,n){if(!o)return()=>{};const a=[],s=c=>{c.preventDefault(),ro(o).then(()=>n==null?void 0:n())};if(o.addEventListener("cancel",s),a.push(()=>o.removeEventListener("cancel",s)),"closedBy"in HTMLDialogElement.prototype){const c=f=>{if(f.target===o){const h=o.getBoundingClientRect();f.clientX<h.left||f.clientX>h.right||f.clientY<h.top||f.clientY>h.bottom}};o.addEventListener("pointerdown",c),a.push(()=>o.removeEventListener("pointerdown",c))}else{const c=p=>{const v=o.getBoundingClientRect();return p.clientX<v.left||p.clientX>v.right||p.clientY<v.top||p.clientY>v.bottom};let f=!1;const h=p=>{f=c(p)},d=p=>{f&&c(p)&&ro(o).then(()=>n==null?void 0:n()),f=!1};o.addEventListener("pointerdown",h),o.addEventListener("pointerup",d),a.push(()=>{o.removeEventListener("pointerdown",h),o.removeEventListener("pointerup",d)})}return()=>a.forEach(c=>c())}function yR({item:o,items:n,categoryLabel:a,onClose:s,onSelectItem:c}){const f=Qe.useRef(null);Qe.useEffect(()=>{const S=f.current;S&&(o&&!S.open?S.showModal():!o&&S.open&&ro(S))},[o]),Qe.useEffect(()=>{const S=f.current;if(!S)return;const m=()=>{S.returnValue="",s()};S.addEventListener("close",m);const M=ny(S,s);return()=>{S.removeEventListener("close",m),M()}},[s]);const h=o&&n?n.findIndex(S=>S.id===o.id):-1,d=n&&n.length>1,p=()=>{if(!d||h<0)return;const S=(h-1+n.length)%n.length;c(n[S])},v=()=>{if(!d||h<0)return;const S=(h+1)%n.length;c(n[S])};return g.jsx("dialog",{ref:f,closedby:"any","aria-labelledby":"lightbox-work-title",className:"portfolio-dialog",children:o&&g.jsxs("div",{style:{display:"flex",flexDirection:"column",maxHeight:"calc(100dvh - 2rem)",overflow:"hidden"},children:[g.jsxs("div",{style:{display:"flex",alignItems:"center",justifyContent:"space-between",gap:"1rem",padding:"1rem 1.4rem",borderBottom:"1px solid rgba(52, 211, 153, 0.18)",background:"rgba(5, 13, 10, 0.9)"},children:[g.jsxs("div",{style:{display:"flex",alignItems:"center",gap:"0.65rem",flexWrap:"wrap"},children:[g.jsx("span",{style:{fontSize:"0.72rem",fontFamily:"var(--font-mono)",fontWeight:600,padding:"0.25rem 0.7rem",borderRadius:"999px",background:"rgba(16, 185, 129, 0.16)",border:"1px solid rgba(52, 211, 153, 0.35)",color:"var(--emerald-glow)"},children:a}),g.jsxs("span",{style:{fontSize:"0.8rem",color:"var(--text-secondary)",fontFamily:"var(--font-mono)"},children:[o.tag," • ",o.year]})]}),g.jsxs("div",{style:{display:"flex",alignItems:"center",gap:"0.45rem"},children:[d&&g.jsxs(g.Fragment,{children:[g.jsx("button",{type:"button",onClick:p,"aria-label":"Previous work",className:"btn-glass-pill",style:{padding:"0.45rem 0.65rem"},children:g.jsx(vx,{size:16})}),g.jsx("button",{type:"button",onClick:v,"aria-label":"Next work",className:"btn-glass-pill",style:{padding:"0.45rem 0.65rem"},children:g.jsx(_x,{size:16})})]}),g.jsx("button",{type:"button",autoFocus:!0,"aria-label":"Close enlarged view",onClick:()=>ro(f.current).then(s),className:"btn-glass-pill",style:{padding:"0.45rem 0.7rem"},children:g.jsx(Ax,{size:16})})]})]}),g.jsxs("div",{style:{overflowY:"auto",padding:"1.4rem",display:"grid",gridTemplateColumns:"repeat(auto-fit, minmax(min(100%, 260px), 1fr))",gap:"1.5rem",alignItems:"start"},children:[g.jsx("div",{style:{borderRadius:"18px",overflow:"hidden",border:"1px solid rgba(52, 211, 153, 0.3)",background:"#020504",boxShadow:"0 20px 50px rgba(0, 0, 0, 0.75)"},children:g.jsx("img",{src:o.imageUrl,alt:o.title,style:{width:"100%",maxHeight:"62vh",objectFit:"contain",display:"block",background:"#020504"}})}),g.jsxs("div",{style:{display:"flex",flexDirection:"column",gap:"1rem"},children:[g.jsxs("div",{children:[g.jsx("div",{style:{fontSize:"0.8rem",color:"var(--emerald-bright)",fontFamily:"var(--font-mono)",marginBottom:"0.35rem"},children:o.subtitle}),g.jsx("h1",{id:"lightbox-work-title",style:{margin:0,fontFamily:"var(--font-display)",fontSize:"clamp(1.45rem, 2.5vw, 2rem)",lineHeight:1.18,color:"#ffffff"},children:o.title})]}),g.jsx("p",{style:{margin:0,color:"#cbd5e1",lineHeight:1.65,fontSize:"0.96rem"},children:o.summary}),g.jsxs("div",{style:{padding:"0.85rem 1rem",borderRadius:"14px",background:"rgba(11, 25, 20, 0.8)",border:"1px solid rgba(52, 211, 153, 0.2)",display:"flex",alignItems:"center",gap:"0.65rem",fontSize:"0.88rem",color:"var(--text-mint)"},children:[g.jsx(ob,{size:16,style:{flexShrink:0,color:"var(--emerald-bright)"}}),g.jsx("span",{children:o.tools})]}),o.workflow&&o.workflow.length>0&&g.jsxs("div",{children:[g.jsxs("div",{style:{display:"flex",alignItems:"center",gap:"0.45rem",fontSize:"0.78rem",fontFamily:"var(--font-mono)",color:"var(--text-secondary)",textTransform:"uppercase",letterSpacing:"0.06em",marginBottom:"0.55rem"},children:[g.jsx(Gh,{size:14,color:"#34d399"}),g.jsx("span",{children:"Workflow & Process"})]}),g.jsx("div",{style:{display:"flex",flexWrap:"wrap",gap:"0.45rem"},children:o.workflow.map((S,m)=>g.jsxs("span",{style:{fontSize:"0.78rem",padding:"0.32rem 0.72rem",borderRadius:"999px",background:"rgba(16, 185, 129, 0.12)",border:"1px solid rgba(52, 211, 153, 0.28)",color:"#d1fae5"},children:[m+1,". ",S]},m))})]}),o.details&&o.details.length>0&&g.jsx("ul",{style:{margin:0,paddingLeft:"1.15rem",display:"flex",flexDirection:"column",gap:"0.5rem",color:"#cbd5e1",fontSize:"0.9rem",lineHeight:1.55},children:o.details.map((S,m)=>g.jsx("li",{children:S},m))}),o.projectUrl&&g.jsx("div",{style:{paddingTop:"0.5rem"},children:g.jsxs("a",{href:o.projectUrl,target:"_blank",rel:"noopener noreferrer",className:"btn-emerald-glow",style:{padding:"0.7rem 1.35rem",fontSize:"0.88rem"},children:[g.jsx("span",{children:"Open Live Project / Prototype"}),g.jsx(_M,{size:15})]})})]})]})]})})}function SR({open:o,profile:n,onClose:a}){var p,v,S,m,M,b,T,w,x,y;const s=Qe.useRef(null),[c,f]=Qe.useState(0);Qe.useEffect(()=>{const C=s.current;C&&(o&&!C.open?(f(0),C.showModal()):!o&&C.open&&ro(C))},[o]),Qe.useEffect(()=>{const C=s.current;if(!C)return;const O=()=>{C.returnValue="",a()};C.addEventListener("close",O);const N=ny(C,a);return()=>{C.removeEventListener("close",O),N()}},[a]);const h=(p=n==null?void 0:n.personalPhotos)!=null&&p.length?n.personalPhotos:[{id:"default",url:n==null?void 0:n.avatarUrl,caption:n==null?void 0:n.fullName}],d=h[c]||h[0];return g.jsx("dialog",{ref:s,closedby:"any","aria-labelledby":"profile-modal-title",className:"portfolio-dialog",children:o&&n&&g.jsxs("div",{style:{display:"flex",flexDirection:"column",maxHeight:"calc(100dvh - 2rem)",overflow:"hidden"},children:[g.jsxs("div",{style:{display:"flex",alignItems:"center",justifyContent:"space-between",padding:"1rem 1.5rem",borderBottom:"1px solid rgba(52, 211, 153, 0.2)",background:"rgba(5, 14, 11, 0.92)"},children:[g.jsxs("div",{style:{display:"flex",alignItems:"center",gap:"0.65rem"},children:[g.jsx(ul,{size:17,color:"#34d399"}),g.jsx("span",{style:{fontFamily:"var(--font-mono)",fontSize:"0.82rem",color:"var(--text-mint)"},children:"PERSONAL PROFILE & FULL CURRICULUM VITAE"})]}),g.jsx("button",{type:"button",autoFocus:!0,"aria-label":"Close personal profile",onClick:()=>ro(s.current).then(a),className:"btn-glass-pill",style:{padding:"0.45rem 0.7rem"},children:g.jsx(Ax,{size:16})})]}),g.jsxs("div",{style:{overflowY:"auto",padding:"1.5rem",display:"flex",flexDirection:"column",gap:"1.75rem"},children:[g.jsxs("div",{style:{display:"grid",gridTemplateColumns:"repeat(auto-fit, minmax(min(100%, 250px), 1fr))",gap:"1.5rem",padding:"1.35rem",borderRadius:"20px",background:"linear-gradient(145deg, rgba(11, 30, 23, 0.85), rgba(4, 10, 8, 0.95))",border:"1px solid rgba(52, 211, 153, 0.28)"},children:[g.jsxs("div",{style:{display:"flex",flexDirection:"column",gap:"0.75rem"},children:[g.jsx("div",{style:{borderRadius:"16px",overflow:"hidden",border:"1px solid rgba(110, 231, 183, 0.45)",background:"#030605",aspectRatio:"4 / 4.4"},children:g.jsx("img",{src:d==null?void 0:d.url,alt:`${n.fullName} — ${(d==null?void 0:d.caption)||"Portrait"}`,style:{width:"100%",height:"100%",objectFit:"cover",objectPosition:"top center",display:"block"}})}),h.length>1&&g.jsx("div",{style:{display:"grid",gridTemplateColumns:`repeat(${Math.min(h.length,4)}, 1fr)`,gap:"0.5rem"},children:h.map((C,O)=>g.jsx("button",{type:"button",onClick:()=>f(O),"aria-label":`View portrait: ${C.caption}`,style:{padding:0,borderRadius:"10px",overflow:"hidden",aspectRatio:"1",cursor:"pointer",border:O===c?"2px solid #6ee7b7":"1px solid rgba(52, 211, 153, 0.22)",opacity:O===c?1:.65,background:"#030605"},children:g.jsx("img",{src:C.url,alt:C.caption,style:{width:"100%",height:"100%",objectFit:"cover",objectPosition:"top center",display:"block"}})},C.id||O))})]}),g.jsxs("div",{style:{display:"flex",flexDirection:"column",justifyContent:"space-between",gap:"1rem"},children:[g.jsxs("div",{children:[g.jsx("div",{style:{display:"inline-flex",alignItems:"center",gap:"0.45rem",fontSize:"0.76rem",fontFamily:"var(--font-mono)",padding:"0.3rem 0.75rem",borderRadius:"999px",background:"rgba(16, 185, 129, 0.16)",border:"1px solid rgba(52, 211, 153, 0.35)",color:"var(--emerald-glow)",marginBottom:"0.65rem"},children:g.jsx("span",{children:n.statusText})}),g.jsx("h1",{id:"profile-modal-title",style:{margin:0,fontFamily:"var(--font-display)",fontSize:"clamp(1.85rem, 3vw, 2.5rem)",color:"#ffffff"},children:n.fullName}),g.jsx("p",{style:{margin:"0.35rem 0 0.85rem",color:"var(--emerald-bright)",fontWeight:600,fontSize:"0.96rem"},children:n.headline}),g.jsx("p",{style:{margin:0,color:"#cbd5e1",lineHeight:1.65,fontSize:"0.93rem"},children:n.bio})]}),g.jsxs("div",{style:{display:"grid",gridTemplateColumns:"repeat(auto-fit, minmax(200px, 1fr))",gap:"0.6rem"},children:[g.jsxs("a",{href:`tel:${n.phone.replace(/[^+\d]/g,"")}`,className:"btn-glass-pill",style:{justifyContent:"flex-start",padding:"0.65rem 0.95rem",fontSize:"0.84rem"},children:[g.jsx(Tx,{size:15,color:"#34d399"}),g.jsx("span",{children:n.phone})]}),g.jsxs("a",{href:`mailto:${n.email}`,className:"btn-glass-pill",style:{justifyContent:"flex-start",padding:"0.65rem 0.95rem",fontSize:"0.84rem"},children:[g.jsx(Mx,{size:15,color:"#34d399"}),g.jsx("span",{style:{overflow:"hidden",textOverflow:"ellipsis"},children:n.email})]}),g.jsxs("a",{href:n.linkedin,target:"_blank",rel:"noopener noreferrer",className:"btn-glass-pill",style:{justifyContent:"flex-start",padding:"0.65rem 0.95rem",fontSize:"0.84rem"},children:[g.jsx(Sx,{size:15,color:"#34d399"}),g.jsx("span",{children:"LinkedIn Profile"})]}),g.jsxs("a",{href:n.instagram,target:"_blank",rel:"noopener noreferrer",className:"btn-glass-pill",style:{justifyContent:"flex-start",padding:"0.65rem 0.95rem",fontSize:"0.84rem"},children:[g.jsx(yx,{size:15,color:"#34d399"}),g.jsx("span",{children:"Instagram (@worrior_nil)"})]})]}),g.jsxs("div",{style:{display:"flex",alignItems:"center",gap:"0.5rem",color:"var(--text-secondary)",fontSize:"0.84rem"},children:[g.jsx(VM,{size:15,color:"#34d399"}),g.jsx("span",{children:n.location})]})]})]}),g.jsxs("div",{style:{display:"grid",gridTemplateColumns:"repeat(auto-fit, minmax(min(100%, 250px), 1fr))",gap:"1.25rem"},children:[g.jsxs("section",{style:{padding:"1.25rem",borderRadius:"18px",background:"rgba(8, 18, 14, 0.78)",border:"1px solid rgba(52, 211, 153, 0.2)"},children:[g.jsxs("h2",{style:{margin:"0 0 1rem",display:"flex",alignItems:"center",gap:"0.55rem",fontSize:"1.08rem",fontFamily:"var(--font-display)",color:"#ffffff"},children:[g.jsx(CM,{size:18,color:"#34d399"}),g.jsx("span",{children:"Education"})]}),g.jsx("div",{style:{display:"flex",flexDirection:"column",gap:"0.75rem"},children:(v=n.education)==null?void 0:v.map(C=>g.jsxs("div",{style:{padding:"0.75rem 0.9rem",borderRadius:"12px",background:"rgba(4, 10, 8, 0.75)",border:"1px solid rgba(52, 211, 153, 0.14)"},children:[g.jsxs("div",{style:{display:"flex",justifyContent:"space-between",gap:"0.5rem",fontWeight:600,fontSize:"0.9rem",color:"#ecfdf5"},children:[g.jsx("span",{children:C.degree}),g.jsx("span",{style:{color:"#34d399",fontFamily:"var(--font-mono)",fontSize:"0.82rem",flexShrink:0},children:C.year})]}),g.jsxs("div",{style:{display:"flex",justifyContent:"space-between",gap:"0.5rem",marginTop:"0.25rem",fontSize:"0.82rem",color:"var(--text-secondary)"},children:[g.jsx("span",{children:C.institution}),g.jsx("span",{style:{color:"#a7f3d0",fontWeight:600},children:C.score})]})]},C.id))})]}),g.jsxs("section",{style:{padding:"1.25rem",borderRadius:"18px",background:"rgba(8, 18, 14, 0.78)",border:"1px solid rgba(52, 211, 153, 0.2)",display:"flex",flexDirection:"column",gap:"1.15rem"},children:[g.jsxs("div",{children:[g.jsxs("h2",{style:{margin:"0 0 0.75rem",display:"flex",alignItems:"center",gap:"0.55rem",fontSize:"1.08rem",fontFamily:"var(--font-display)",color:"#ffffff"},children:[g.jsx(cM,{size:18,color:"#34d399"}),g.jsx("span",{children:"Experience"})]}),g.jsx("div",{style:{display:"flex",flexDirection:"column",gap:"0.65rem"},children:(S=n.experience)==null?void 0:S.map(C=>g.jsxs("div",{style:{padding:"0.75rem 0.9rem",borderRadius:"12px",background:"rgba(4, 10, 8, 0.75)",border:"1px solid rgba(52, 211, 153, 0.14)"},children:[g.jsxs("div",{style:{fontWeight:600,color:"#ecfdf5",fontSize:"0.9rem"},children:[C.company," — ",g.jsx("span",{style:{color:"#34d399"},children:C.role})]}),g.jsxs("div",{style:{fontSize:"0.8rem",color:"var(--text-secondary)",marginTop:"0.2rem"},children:[C.duration," • ",C.notes]})]},C.id))})]}),g.jsxs("div",{children:[g.jsxs("h2",{style:{margin:"0 0 0.75rem",display:"flex",alignItems:"center",gap:"0.55rem",fontSize:"1.08rem",fontFamily:"var(--font-display)",color:"#ffffff"},children:[g.jsx(oM,{size:18,color:"#34d399"}),g.jsx("span",{children:"Courses & Certifications"})]}),g.jsx("div",{style:{display:"flex",flexWrap:"wrap",gap:"0.45rem"},children:(m=n.courses)==null?void 0:m.map(C=>g.jsxs("span",{style:{fontSize:"0.78rem",padding:"0.35rem 0.7rem",borderRadius:"999px",background:"rgba(16, 185, 129, 0.1)",border:"1px solid rgba(52, 211, 153, 0.25)",color:"#d1fae5"},children:[C.title," • ",g.jsx("span",{style:{color:"#34d399"},children:C.provider})]},C.id))})]})]})]}),g.jsxs("section",{style:{padding:"1.25rem",borderRadius:"18px",background:"rgba(8, 18, 14, 0.78)",border:"1px solid rgba(52, 211, 153, 0.2)"},children:[g.jsx("h2",{style:{margin:"0 0 1rem",fontSize:"1.08rem",fontFamily:"var(--font-display)",color:"#ffffff"},children:"Internships & Analytical Projects"}),g.jsx("div",{style:{display:"grid",gridTemplateColumns:"repeat(auto-fit, minmax(min(100%, 240px), 1fr))",gap:"0.9rem"},children:(M=n.internships)==null?void 0:M.map(C=>{var O;return g.jsxs("div",{style:{padding:"1rem",borderRadius:"14px",background:"rgba(4, 10, 8, 0.78)",border:"1px solid rgba(52, 211, 153, 0.16)"},children:[g.jsx("div",{style:{fontWeight:700,color:"#ffffff",fontSize:"0.95rem"},children:C.company}),g.jsx("div",{style:{color:"#34d399",fontSize:"0.82rem",fontWeight:600,marginBottom:"0.55rem"},children:C.role}),g.jsx("ul",{style:{margin:0,paddingLeft:"1.05rem",color:"#cbd5e1",fontSize:"0.82rem",lineHeight:1.5},children:(O=C.bullets)==null?void 0:O.map((N,j)=>g.jsx("li",{style:{marginBottom:"0.25rem"},children:N},j))})]},C.id)})}),n.analyticalProjects&&n.analyticalProjects.length>0&&g.jsx("div",{style:{marginTop:"1rem",display:"grid",gridTemplateColumns:"repeat(auto-fit, minmax(240px, 1fr))",gap:"0.75rem"},children:n.analyticalProjects.map(C=>g.jsxs("div",{style:{padding:"0.85rem 1rem",borderRadius:"12px",background:"rgba(11, 27, 21, 0.55)",border:"1px solid rgba(52, 211, 153, 0.18)"},children:[g.jsx("div",{style:{fontWeight:600,fontSize:"0.88rem",color:"#ecfdf5",marginBottom:"0.3rem"},children:C.title}),g.jsx("div",{style:{fontSize:"0.8rem",color:"var(--text-secondary)",lineHeight:1.45},children:C.summary})]},C.id))})]}),g.jsxs("div",{style:{display:"grid",gridTemplateColumns:"repeat(auto-fit, minmax(min(100%, 240px), 1fr))",gap:"1.1rem"},children:[g.jsxs("section",{style:{padding:"1.15rem",borderRadius:"18px",background:"rgba(8, 18, 14, 0.78)",border:"1px solid rgba(52, 211, 153, 0.2)"},children:[g.jsx("h2",{style:{margin:"0 0 0.75rem",fontSize:"1.02rem",fontFamily:"var(--font-display)",color:"#ffffff"},children:"Core Skills & Tools"}),g.jsx("div",{style:{display:"flex",flexWrap:"wrap",gap:"0.42rem"},children:[...((b=n.skills)==null?void 0:b.designAndCreative)||[],...((T=n.skills)==null?void 0:T.analyticalTools)||[],...((w=n.skills)==null?void 0:w.officeSuite)||[],...((x=n.skills)==null?void 0:x.softSkills)||[]].map((C,O)=>g.jsx("span",{style:{fontSize:"0.78rem",padding:"0.3rem 0.68rem",borderRadius:"999px",background:"rgba(16, 185, 129, 0.12)",border:"1px solid rgba(52, 211, 153, 0.22)",color:"#ecfdf5"},children:C},O))})]}),g.jsxs("section",{style:{padding:"1.15rem",borderRadius:"18px",background:"rgba(8, 18, 14, 0.78)",border:"1px solid rgba(52, 211, 153, 0.2)"},children:[g.jsxs("h2",{style:{margin:"0 0 0.75rem",display:"flex",alignItems:"center",gap:"0.5rem",fontSize:"1.02rem",fontFamily:"var(--font-display)",color:"#ffffff"},children:[g.jsx(LM,{size:17,color:"#34d399"}),g.jsx("span",{children:"Languages Known"})]}),g.jsx("div",{style:{display:"flex",flexWrap:"wrap",gap:"0.5rem"},children:(y=n.languages)==null?void 0:y.map((C,O)=>g.jsx("span",{style:{fontSize:"0.84rem",padding:"0.4rem 0.9rem",borderRadius:"999px",background:"rgba(6, 78, 59, 0.45)",border:"1px solid rgba(52, 211, 153, 0.3)",color:"#a7f3d0",fontWeight:600},children:C},O))})]})]})]})]})})}const sx=[{fontFamily:"'Playfair Display', Georgia, serif",fontStyle:"italic",fontWeight:700,tilt:"-4deg",color:"#6ee7b7"},{fontFamily:"'Syne', sans-serif",fontStyle:"normal",fontWeight:800,tilt:"3deg",color:"#ecfdf5"},{fontFamily:"'Instrument Serif', Georgia, serif",fontStyle:"italic",fontWeight:400,tilt:"-3deg",color:"#34d399"},{fontFamily:"'JetBrains Mono', monospace",fontStyle:"normal",fontWeight:700,tilt:"4deg",color:"#a7f3d0"}];function ox({text:o,as:n="h1",variant:a="hero",className:s="",style:c={}}){const[f,h]=Qe.useState(null),[d,p]=Qe.useState(null),v=Qe.useRef(null),S=Qe.useRef([]),m=Qe.useCallback(()=>{S.current.forEach(x=>clearTimeout(x)),S.current=[]},[]);Qe.useEffect(()=>m,[m]);const M=Qe.useMemo(()=>{const x=String(o||"").trim();if(!x)return[];let y=0;return x.split(/\s+/).map(C=>{const O=Array.from(C).map(N=>{const j=y;return y+=1,{ch:N,idx:j}});return y+=1,O})},[o]),b=Qe.useMemo(()=>M.reduce((x,y)=>{var C;return Math.max(x,((C=y[y.length-1])==null?void 0:C.idx)??0)},0)+1,[M]),T=Qe.useCallback(x=>{if(window.matchMedia("(prefers-reduced-motion: reduce)").matches)return;m();const C=6;for(let N=0;N<C;N++){const j=(x+N)%Math.max(b,1),H=setTimeout(()=>p(j),N*85);S.current.push(H)}const O=setTimeout(()=>p(null),C*85+220);S.current.push(O)},[m,b]),w=Qe.useCallback(x=>{var N,j;const y=(N=x.touches)==null?void 0:N[0];if(!y)return;const C=document.elementFromPoint(y.clientX,y.clientY),O=(j=C==null?void 0:C.closest)==null?void 0:j.call(C,"[data-kinetic-idx]");if(O){const H=Number(O.getAttribute("data-kinetic-idx"));Number.isNaN(H)||h(H)}},[]);return g.jsx(n,{ref:v,className:`kinetic-headline kinetic-headline--${a} ${s}`,style:c,"aria-label":o,onPointerLeave:()=>h(null),onTouchMove:w,onTouchEnd:()=>h(null),children:M.map((x,y)=>g.jsxs("span",{className:"kinetic-word","aria-hidden":"true",children:[x.map(({ch:C,idx:O})=>{const N=f===O||d===O,j=sx[O%sx.length];return g.jsxs("span",{"data-kinetic-idx":O,className:`kinetic-char ${N?"is-active":""}`,style:N?{"--deco-font":j.fontFamily,"--deco-style":j.fontStyle,"--deco-weight":j.fontWeight,"--deco-tilt":j.tilt,"--deco-color":j.color}:void 0,onPointerEnter:()=>h(O),onPointerLeave:()=>h(H=>H===O?null:H),onClick:H=>{(window.matchMedia("(hover: none)").matches||H.detail===0)&&T(O)},children:[g.jsx("span",{className:"kinetic-char-ghost",children:C}),g.jsx("span",{className:"kinetic-char-glyph",children:C})]},O)}),y<M.length-1&&g.jsx("span",{className:"kinetic-space",children:" "})]},y))})}function MR(o=!0){Qe.useEffect(()=>{if(!o)return;const n=window.matchMedia("(prefers-reduced-motion: reduce)").matches,a=Array.from(document.querySelectorAll("[data-scroll-3d]"));if(a.length===0)return;if(n){a.forEach(p=>{p.style.setProperty("--scroll-p","0"),p.style.setProperty("--scroll-abs","0"),p.classList.add("is-inview")});return}const s=new Set;let c=null;const f=()=>{c=null;const p=window.innerHeight||900,v=p*.5,S=[];s.forEach(m=>{const M=m.getBoundingClientRect(),b=M.top+M.height*.5,T=Math.max(-1,Math.min(1,(b-v)/(p*.65)));S.push([m,T])});for(let m=0;m<S.length;m++){const[M,b]=S[m];M.style.setProperty("--scroll-p",b.toFixed(4)),M.style.setProperty("--scroll-abs",Math.abs(b).toFixed(4))}},h=()=>{c===null&&s.size>0&&(c=requestAnimationFrame(f))},d=new IntersectionObserver(p=>{p.forEach(v=>{v.isIntersecting?(s.add(v.target),v.target.classList.add("is-inview")):s.delete(v.target)}),h()},{rootMargin:"120px 0px 120px 0px",threshold:0});return a.forEach(p=>d.observe(p)),window.addEventListener("scroll",h,{passive:!0}),window.addEventListener("resize",h,{passive:!0}),a.forEach(p=>s.add(p)),f(),()=>{c!==null&&cancelAnimationFrame(c),d.disconnect(),window.removeEventListener("scroll",h),window.removeEventListener("resize",h)}},[o])}const lx=["uiux","photography","drawings"],cx={photography:gx,drawings:Ex,uiux:xx};function bR({data:o,onNavigateAdmin:n}){const[a,s]=Qe.useState("uiux"),[c,f]=Qe.useState(null),[h,d]=Qe.useState(!1),{site:p,profile:v,workflowSteps:S,categories:m}=o;MR(!0);const M=m[a]||m.uiux,b=(M==null?void 0:M.items)||[],T=Qe.useMemo(()=>{var x,y,C,O,N,j;return{photography:((y=(x=m.photography)==null?void 0:x.items)==null?void 0:y.length)||0,drawings:((O=(C=m.drawings)==null?void 0:C.items)==null?void 0:O.length)||0,uiux:((j=(N=m.uiux)==null?void 0:N.items)==null?void 0:j.length)||0}},[m]),w=x=>{s(x);const y=document.getElementById("showcase-section");y&&y.scrollIntoView({behavior:"smooth",block:"start"})};return g.jsxs("div",{style:{minHeight:"100vh",position:"relative"},children:[g.jsx("header",{className:"site-header",children:g.jsxs("div",{className:"site-header-inner",children:[g.jsxs("a",{href:"#top",style:{display:"flex",alignItems:"center",gap:"0.65rem",fontFamily:"var(--font-display)",fontWeight:700,letterSpacing:"0.06em"},children:[g.jsx("span",{style:{width:"34px",height:"34px",borderRadius:"10px",display:"grid",placeItems:"center",background:"linear-gradient(135deg, rgba(16, 185, 129, 0.3), rgba(6, 78, 59, 0.7))",border:"1px solid rgba(110, 231, 183, 0.5)",boxShadow:"0 0 18px rgba(16, 185, 129, 0.35)",color:"#6ee7b7",fontSize:"0.9rem",flexShrink:0},children:"ND"}),g.jsxs("div",{children:[g.jsx("div",{style:{fontSize:"0.95rem",color:"#ffffff",lineHeight:1.1},children:g.jsx("span",{className:"hover-bold-underline",children:p.brandName})}),g.jsx("div",{style:{fontSize:"0.62rem",color:"var(--emerald-bright)",fontFamily:"var(--font-mono)",letterSpacing:"0.12em"},children:p.brandTag})]})]}),g.jsxs("nav",{"aria-label":"Portfolio sections",className:"site-nav-pill",children:[[{id:"photography",label:"Photography"},{id:"drawings",label:"Drawings"},{id:"uiux",label:"UI/UX Design"}].map(x=>{const y=a===x.id;return g.jsx("button",{type:"button",onClick:()=>w(x.id),style:{border:"none",borderRadius:"999px",padding:"0.45rem 0.95rem",fontSize:"0.84rem",fontWeight:y?700:500,cursor:"pointer",background:y?"rgba(16, 185, 129, 0.22)":"transparent",color:y?"#ecfdf5":"#94a3b8",transition:"background-color 0.2s ease, color 0.2s ease"},children:g.jsx("span",{className:"hover-bold-underline",children:x.label})},x.id)}),g.jsx("a",{href:"#workflow-section",style:{padding:"0.45rem 0.9rem",fontSize:"0.84rem",color:"#94a3b8",fontWeight:500},children:g.jsx("span",{className:"hover-bold-underline",children:"Workflow"})}),g.jsx("a",{href:"#contact-section",style:{padding:"0.45rem 0.9rem",fontSize:"0.84rem",color:"#94a3b8",fontWeight:500},children:g.jsx("span",{className:"hover-bold-underline",children:"Contact"})})]}),g.jsxs("button",{type:"button",onClick:()=>d(!0),className:"btn-glass-pill",style:{padding:"0.35rem 0.95rem 0.35rem 0.4rem",minHeight:"42px",borderColor:"rgba(110, 231, 183, 0.48)",boxShadow:"0 0 22px rgba(16, 185, 129, 0.22)"},children:[g.jsx("img",{src:v.avatarUrl,alt:v.fullName,fetchPriority:"high",decoding:"async",style:{width:"32px",height:"32px",borderRadius:"999px",objectFit:"cover",objectPosition:"top center",border:"1.5px solid #6ee7b7"}}),g.jsx("span",{className:"hover-bold-underline",style:{fontSize:"0.86rem",fontWeight:600,color:"#ffffff"},children:v.fullName})]})]})}),g.jsxs("main",{id:"top",children:[g.jsxs("section",{className:"hero-section",children:[g.jsxs("div",{"data-scroll-3d":"hero-depth",children:[g.jsxs("div",{className:"ambient-float",style:{display:"inline-flex",alignItems:"center",gap:"0.5rem",padding:"0.4rem 1rem",borderRadius:"999px",background:"rgba(9, 24, 18, 0.85)",border:"1px solid rgba(52, 211, 153, 0.32)",color:"var(--text-mint)",fontSize:"0.78rem",fontFamily:"var(--font-mono)",marginBottom:"1.25rem",maxWidth:"100%"},children:[g.jsx(ul,{size:14,color:"#34d399",style:{flexShrink:0}}),g.jsx("span",{children:p.heroBadge})]}),g.jsx(ox,{text:p.heroTitle,as:"h1",variant:"hero"}),g.jsx("p",{style:{margin:"1.15rem auto 1.85rem",maxWidth:"680px",color:"#cbd5e1",fontSize:"clamp(0.96rem, 1.5vw, 1.15rem)",lineHeight:1.65},children:p.heroSubtitle}),g.jsxs("div",{style:{display:"flex",justifyContent:"center",gap:"0.85rem",flexWrap:"wrap",position:"relative",zIndex:5},children:[g.jsxs("button",{type:"button",onClick:()=>w("uiux"),className:"btn-emerald-glow",children:[g.jsx("span",{className:"hover-bold-underline",children:p.heroPrimaryCta}),g.jsx(mx,{size:17})]}),g.jsxs("button",{type:"button",onClick:()=>d(!0),className:"btn-glass-pill",children:[g.jsx(Vh,{size:16,color:"#34d399"}),g.jsx("span",{className:"hover-bold-underline",children:p.heroSecondaryCta})]})]})]}),g.jsxs("div",{style:{position:"relative",marginTop:"-1rem"},children:[g.jsx(gR,{}),g.jsx("div",{className:"tilted-frame-wrap","data-scroll-3d":"frame-tilt",children:g.jsxs("div",{className:"tilted-showcase-frame",style:{padding:"1.35rem 1.5rem",textAlign:"left"},children:[g.jsxs("div",{style:{display:"flex",alignItems:"center",justifyContent:"space-between",flexWrap:"wrap",gap:"0.75rem",paddingBottom:"1rem",borderBottom:"1px solid rgba(52, 211, 153, 0.16)"},children:[g.jsxs("div",{style:{display:"flex",alignItems:"center",gap:"0.6rem"},children:[g.jsx("span",{style:{width:"9px",height:"9px",borderRadius:"50%",background:"#34d399",boxShadow:"0 0 10px #34d399",flexShrink:0}}),g.jsx("span",{style:{fontFamily:"var(--font-mono)",fontSize:"0.78rem",color:"var(--text-mint)"},children:"CREATIVE PORTFOLIO TERMINAL • 3 DISCIPLINES ACTIVE"})]}),g.jsx("div",{style:{fontFamily:"var(--font-mono)",fontSize:"0.76rem",color:"var(--text-secondary)"},children:"Click any discipline below to rotate & inspect"})]}),g.jsx("div",{style:{display:"grid",gridTemplateColumns:"repeat(auto-fit, minmax(min(100%, 230px), 1fr))",gap:"1rem",marginTop:"1.1rem"},children:lx.map((x,y)=>{const C=m[x],O=cx[x]||Gh,N=a===x;return g.jsxs("button",{type:"button",onClick:()=>w(x),style:{textAlign:"left",padding:"1.05rem 1.15rem",borderRadius:"16px",cursor:"pointer",background:N?"linear-gradient(155deg, rgba(16, 185, 129, 0.18), rgba(6, 20, 15, 0.92))":"rgba(6, 15, 12, 0.72)",border:N?"1px solid rgba(110, 231, 183, 0.65)":"1px solid rgba(52, 211, 153, 0.18)",transition:"transform 0.22s ease, border-color 0.22s ease"},children:[g.jsxs("div",{style:{display:"flex",alignItems:"center",justifyContent:"space-between",marginBottom:"0.55rem"},children:[g.jsx("span",{style:{width:"34px",height:"34px",borderRadius:"10px",display:"grid",placeItems:"center",background:"rgba(16, 185, 129, 0.16)",color:"#6ee7b7"},children:g.jsx(O,{size:17})}),g.jsxs("span",{style:{fontFamily:"var(--font-mono)",fontSize:"0.75rem",color:"#34d399"},children:["0",y+1," • ",T[x]," Works"]})]}),g.jsx("div",{style:{fontFamily:"var(--font-display)",fontWeight:600,fontSize:"1.02rem",color:"#ffffff"},children:g.jsx("span",{className:"hover-bold-underline",children:C.label})}),g.jsx("div",{style:{fontSize:"0.8rem",color:"var(--text-secondary)",marginTop:"0.28rem"},children:C.tagline})]},x)})})]})})]})]}),g.jsxs("section",{id:"showcase-section","data-scroll-3d":"stage-depth",style:{maxWidth:"1240px",margin:"0 auto",padding:"3.25rem 1.25rem"},children:[g.jsxs("div",{style:{textAlign:"center",maxWidth:"760px",margin:"0 auto 2.1rem"},children:[g.jsx("div",{style:{fontFamily:"var(--font-mono)",fontSize:"0.78rem",color:"var(--emerald-bright)",letterSpacing:"0.14em",textTransform:"uppercase",marginBottom:"0.5rem"},children:"Interactive 3D Portfolio Showcase"}),g.jsx("h2",{style:{margin:0,fontFamily:"var(--font-display)",fontSize:"clamp(1.75rem, 3.6vw, 2.8rem)",fontWeight:600,color:"#ffffff"},children:g.jsx("span",{className:"hover-bold-underline",children:p.showcaseHeading})}),g.jsx("p",{style:{margin:"0.75rem 0 0",color:"var(--text-secondary)",lineHeight:1.6},children:p.showcaseSubheading})]}),g.jsx("div",{role:"tablist","aria-label":"Portfolio discipline switcher",style:{display:"flex",justifyContent:"center",flexWrap:"wrap",gap:"0.85rem",marginBottom:"2.1rem"},children:lx.map(x=>{var N;const y=m[x],C=cx[x]||Gh,O=a===x;return g.jsxs("button",{type:"button",role:"tab","aria-selected":O,onClick:()=>s(x),className:`category-pill-btn ${O?"btn-emerald-glow":"btn-glass-pill"}`,style:{padding:"0.85rem 1.45rem",fontSize:"0.92rem"},children:[g.jsx(C,{size:17,style:{flexShrink:0}}),g.jsx("span",{className:"hover-bold-underline",children:y.label}),g.jsx("span",{style:{fontFamily:"var(--font-mono)",fontSize:"0.74rem",padding:"0.12rem 0.48rem",borderRadius:"999px",background:O?"rgba(2, 44, 34, 0.18)":"rgba(16, 185, 129, 0.16)",color:O?"#022c22":"#6ee7b7"},children:((N=y.items)==null?void 0:N.length)||0})]},x)})}),g.jsxs("div",{style:{padding:"1.25rem 1.5rem",borderRadius:"20px",background:"rgba(8, 19, 15, 0.72)",border:"1px solid rgba(52, 211, 153, 0.22)",marginBottom:"1.75rem",display:"flex",justifyContent:"space-between",alignItems:"center",flexWrap:"wrap",gap:"1rem"},children:[g.jsxs("div",{children:[g.jsx("h3",{style:{margin:0,fontFamily:"var(--font-display)",fontSize:"1.35rem",fontWeight:600,color:"#ffffff"},children:g.jsx("span",{className:"hover-bold-underline",children:M.label})}),g.jsx("p",{style:{margin:"0.4rem 0 0",color:"#cbd5e1",fontSize:"0.94rem",maxWidth:"720px"},children:M.description})]}),g.jsx("span",{style:{fontFamily:"var(--font-mono)",fontSize:"0.78rem",color:"#6ee7b7",padding:"0.4rem 0.85rem",borderRadius:"999px",background:"rgba(16, 185, 129, 0.12)",border:"1px solid rgba(52, 211, 153, 0.28)"},children:"Click any card to enlarge & read details"})]}),g.jsx(vR,{items:b,categoryLabel:M.label,onSelectItem:x=>f(x)}),b.length>0&&g.jsxs("div",{style:{marginTop:"2.75rem"},children:[g.jsxs("div",{style:{display:"flex",alignItems:"center",justifyContent:"space-between",marginBottom:"1.1rem",flexWrap:"wrap",gap:"0.5rem"},children:[g.jsx("h4",{style:{margin:0,fontFamily:"var(--font-display)",fontSize:"1.15rem",fontWeight:600,color:"#ecfdf5"},children:g.jsxs("span",{className:"hover-bold-underline",children:["All ",M.label," (",b.length,")"]})}),g.jsx("span",{style:{fontSize:"0.82rem",color:"var(--text-secondary)"},children:"Select any sample below to open full-size preview & workflow breakdown"})]}),g.jsx("div",{style:{display:"grid",gridTemplateColumns:"repeat(auto-fill, minmax(min(100%, 280px), 1fr))",gap:"1.25rem"},children:b.map((x,y)=>g.jsxs("article",{className:"work-card-3d","data-scroll-3d":"card-float",style:{"--depth-y":`${12+y%3*8}px`,"--tilt-y":`${(y%3-1)*2.5}deg`},onClick:()=>f(x),role:"button",tabIndex:0,onKeyDown:C=>{(C.key==="Enter"||C.key===" ")&&(C.preventDefault(),f(x))},children:[g.jsxs("div",{style:{position:"relative",aspectRatio:"16 / 10",overflow:"hidden",background:"#030605"},children:[g.jsx("img",{src:x.imageUrl,alt:x.title,loading:"lazy",decoding:"async",style:{width:"100%",height:"100%",objectFit:"cover",display:"block"}}),g.jsx("div",{style:{position:"absolute",inset:0,background:"linear-gradient(180deg, transparent 50%, rgba(4, 10, 8, 0.85) 100%)"}}),g.jsx("span",{style:{position:"absolute",top:"0.75rem",left:"0.75rem",fontSize:"0.72rem",fontFamily:"var(--font-mono)",padding:"0.25rem 0.65rem",borderRadius:"999px",background:"rgba(3, 8, 7, 0.85)",border:"1px solid rgba(52, 211, 153, 0.35)",color:"#6ee7b7"},children:x.tag}),g.jsxs("span",{style:{position:"absolute",bottom:"0.7rem",right:"0.75rem",display:"inline-flex",alignItems:"center",gap:"0.3rem",fontSize:"0.75rem",color:"#ecfdf5",background:"rgba(16, 185, 129, 0.25)",border:"1px solid rgba(110, 231, 183, 0.45)",padding:"0.28rem 0.65rem",borderRadius:"999px",backdropFilter:"blur(8px)"},children:[g.jsx(bx,{size:12}),g.jsx("span",{children:"Enlarge"})]})]}),g.jsxs("div",{style:{padding:"1.15rem"},children:[g.jsxs("div",{style:{fontSize:"0.76rem",color:"#34d399",fontFamily:"var(--font-mono)",marginBottom:"0.3rem"},children:[x.year," • ",x.subtitle]}),g.jsx("h5",{style:{margin:0,fontFamily:"var(--font-display)",fontSize:"1.12rem",fontWeight:600,color:"#ffffff"},children:g.jsx("span",{className:"hover-bold-underline",children:x.title})}),g.jsx("p",{style:{margin:"0.5rem 0 0.85rem",color:"var(--text-secondary)",fontSize:"0.88rem",lineHeight:1.55,display:"-webkit-box",WebkitLineClamp:2,WebkitBoxOrient:"vertical",overflow:"hidden"},children:x.summary}),g.jsx("div",{style:{display:"flex",flexWrap:"wrap",gap:"0.35rem"},children:(x.workflow||[]).slice(0,3).map((C,O)=>g.jsx("span",{style:{fontSize:"0.72rem",padding:"0.22rem 0.55rem",borderRadius:"999px",background:"rgba(16, 185, 129, 0.1)",border:"1px solid rgba(52, 211, 153, 0.2)",color:"#a7f3d0"},children:C},O))})]})]},x.id))})]})]}),g.jsxs("section",{id:"workflow-section",style:{maxWidth:"1240px",margin:"0 auto",padding:"3.25rem 1.25rem"},children:[g.jsxs("div",{"data-scroll-3d":"stage-depth",style:{textAlign:"center",maxWidth:"760px",margin:"0 auto 2.25rem"},children:[g.jsx("div",{style:{fontFamily:"var(--font-mono)",fontSize:"0.78rem",color:"#34d399",letterSpacing:"0.14em",textTransform:"uppercase",marginBottom:"0.45rem"},children:"Design Methodology"}),g.jsx(ox,{text:p.workflowHeading,as:"h2",variant:"workflow"}),g.jsx("p",{style:{margin:"0.7rem 0 0",color:"var(--text-secondary)",lineHeight:1.6},children:p.workflowSubheading})]}),g.jsx("div",{style:{display:"grid",gridTemplateColumns:"repeat(auto-fit, minmax(min(100%, 250px), 1fr))",gap:"1.25rem"},children:S==null?void 0:S.map((x,y)=>g.jsxs("div",{className:"work-card-3d","data-scroll-3d":"card-float",style:{padding:"1.5rem",cursor:"default","--depth-y":`${16+y*10}px`,"--tilt-y":`${(y-1)*3.5}deg`},children:[g.jsxs("div",{style:{display:"flex",alignItems:"center",justifyContent:"space-between",marginBottom:"1rem"},children:[g.jsxs("span",{style:{fontFamily:"var(--font-mono)",fontSize:"0.82rem",fontWeight:700,padding:"0.3rem 0.7rem",borderRadius:"999px",background:"rgba(16, 185, 129, 0.16)",border:"1px solid rgba(52, 211, 153, 0.35)",color:"#6ee7b7"},children:["Step ",x.stepNumber]}),g.jsx("span",{style:{fontSize:"2.1rem",fontWeight:700,fontFamily:"var(--font-display)",color:"rgba(52, 211, 153, 0.22)"},children:x.stepNumber})]}),g.jsx("h3",{style:{margin:"0 0 0.3rem",fontFamily:"var(--font-display)",fontSize:"1.25rem",fontWeight:600,color:"#ffffff"},children:g.jsx("span",{className:"hover-bold-underline",children:x.title})}),g.jsx("div",{style:{fontSize:"0.78rem",fontFamily:"var(--font-mono)",color:"#34d399",marginBottom:"0.75rem"},children:x.subtitle}),g.jsx("p",{style:{margin:0,color:"#cbd5e1",fontSize:"0.92rem",lineHeight:1.6},children:x.description})]},x.id))})]}),g.jsx("section",{id:"contact-section","data-scroll-3d":"contact-rise",style:{maxWidth:"1240px",margin:"0 auto",padding:"2.5rem 1.25rem 5rem"},children:g.jsxs("div",{style:{borderRadius:"24px",padding:"2.1rem 1.5rem",background:"linear-gradient(160deg, rgba(10, 29, 22, 0.85), rgba(4, 10, 8, 0.95))",border:"1px solid rgba(52, 211, 153, 0.28)",boxShadow:"0 20px 60px rgba(0, 0, 0, 0.65)"},children:[g.jsxs("div",{style:{display:"flex",justifyContent:"space-between",alignItems:"flex-end",flexWrap:"wrap",gap:"1.25rem",marginBottom:"1.75rem"},children:[g.jsxs("div",{children:[g.jsx("div",{style:{fontFamily:"var(--font-mono)",fontSize:"0.78rem",color:"#34d399",letterSpacing:"0.12em",textTransform:"uppercase"},children:"Available For UI/UX Designer Roles"}),g.jsx("h2",{style:{margin:"0.4rem 0 0",fontFamily:"var(--font-display)",fontSize:"clamp(1.55rem, 3vw, 2.3rem)",fontWeight:600,color:"#ffffff"},children:g.jsxs("span",{className:"hover-bold-underline",children:["Connect With ",v.fullName]})})]}),g.jsxs("button",{type:"button",onClick:()=>d(!0),className:"btn-emerald-glow",children:[g.jsx(Vh,{size:16}),g.jsx("span",{className:"hover-bold-underline",children:"Open Full CV & Profile"})]})]}),g.jsxs("div",{style:{display:"grid",gridTemplateColumns:"repeat(auto-fit, minmax(min(100%, 220px), 1fr))",gap:"0.9rem"},children:[g.jsxs("a",{href:`tel:${v.phone.replace(/[^+\d]/g,"")}`,className:"work-card-3d",style:{padding:"1.1rem 1.2rem",display:"flex",alignItems:"center",gap:"0.85rem"},children:[g.jsx("span",{style:{width:"40px",height:"40px",borderRadius:"12px",display:"grid",placeItems:"center",background:"rgba(16, 185, 129, 0.16)",color:"#6ee7b7",flexShrink:0},children:g.jsx(Tx,{size:18})}),g.jsxs("div",{children:[g.jsx("div",{style:{fontSize:"0.75rem",color:"var(--text-secondary)",fontFamily:"var(--font-mono)"},children:"PHONE"}),g.jsx("div",{className:"hover-bold-underline",style:{fontWeight:600,color:"#ffffff",fontSize:"0.92rem"},children:v.phone})]})]}),g.jsxs("a",{href:`mailto:${v.email}`,className:"work-card-3d",style:{padding:"1.1rem 1.2rem",display:"flex",alignItems:"center",gap:"0.85rem"},children:[g.jsx("span",{style:{width:"40px",height:"40px",borderRadius:"12px",display:"grid",placeItems:"center",background:"rgba(16, 185, 129, 0.16)",color:"#6ee7b7",flexShrink:0},children:g.jsx(Mx,{size:18})}),g.jsxs("div",{style:{minWidth:0},children:[g.jsx("div",{style:{fontSize:"0.75rem",color:"var(--text-secondary)",fontFamily:"var(--font-mono)"},children:"EMAIL"}),g.jsx("div",{className:"hover-bold-underline",style:{fontWeight:600,color:"#ffffff",fontSize:"0.92rem",overflow:"hidden",textOverflow:"ellipsis"},children:v.email})]})]}),g.jsxs("a",{href:v.linkedin,target:"_blank",rel:"noopener noreferrer",className:"work-card-3d",style:{padding:"1.1rem 1.2rem",display:"flex",alignItems:"center",gap:"0.85rem"},children:[g.jsx("span",{style:{width:"40px",height:"40px",borderRadius:"12px",display:"grid",placeItems:"center",background:"rgba(16, 185, 129, 0.16)",color:"#6ee7b7",flexShrink:0},children:g.jsx(Sx,{size:18})}),g.jsxs("div",{children:[g.jsx("div",{style:{fontSize:"0.75rem",color:"var(--text-secondary)",fontFamily:"var(--font-mono)"},children:"LINKEDIN"}),g.jsx("div",{className:"hover-bold-underline",style:{fontWeight:600,color:"#ffffff",fontSize:"0.92rem"},children:"Connect on LinkedIn ↗"})]})]}),g.jsxs("a",{href:v.instagram,target:"_blank",rel:"noopener noreferrer",className:"work-card-3d",style:{padding:"1.1rem 1.2rem",display:"flex",alignItems:"center",gap:"0.85rem"},children:[g.jsx("span",{style:{width:"40px",height:"40px",borderRadius:"12px",display:"grid",placeItems:"center",background:"rgba(16, 185, 129, 0.16)",color:"#6ee7b7",flexShrink:0},children:g.jsx(yx,{size:18})}),g.jsxs("div",{children:[g.jsx("div",{style:{fontSize:"0.75rem",color:"var(--text-secondary)",fontFamily:"var(--font-mono)"},children:"INSTAGRAM"}),g.jsx("div",{className:"hover-bold-underline",style:{fontWeight:600,color:"#ffffff",fontSize:"0.92rem"},children:"@worrior_nil ↗"})]})]})]})]})})]}),g.jsx("footer",{style:{borderTop:"1px solid rgba(52, 211, 153, 0.14)",padding:"1.75rem 1.25rem 6.25rem",background:"rgba(2, 5, 4, 0.9)"},children:g.jsxs("div",{style:{maxWidth:"1240px",margin:"0 auto",display:"flex",justifyContent:"space-between",alignItems:"center",flexWrap:"wrap",gap:"1rem",fontSize:"0.84rem",color:"var(--text-secondary)"},children:[g.jsx("span",{children:p.footerNote}),g.jsxs("a",{href:"/admin",onClick:x=>{x.preventDefault(),n()},style:{display:"inline-flex",alignItems:"center",gap:"0.4rem",color:"var(--text-mint)",fontFamily:"var(--font-mono)",fontSize:"0.78rem",padding:"0.4rem 0.85rem",borderRadius:"999px",border:"1px solid rgba(52, 211, 153, 0.25)",background:"rgba(16, 185, 129, 0.08)"},children:[g.jsx(eb,{size:13}),g.jsx("span",{className:"hover-bold-underline",children:"Admin Portal"})]})]})}),g.jsx("div",{className:"profile-side-dock",children:g.jsxs("button",{type:"button",onClick:()=>d(!0),className:"profile-side-btn btn-glass-pill avatar-pulse","aria-label":`Open ${v.fullName} profile and CV details`,style:{padding:"0.42rem 1rem 0.42rem 0.42rem",borderColor:"rgba(110, 231, 183, 0.6)",background:"rgba(6, 18, 14, 0.92)",boxShadow:"0 12px 36px rgba(0, 0, 0, 0.75), 0 0 24px rgba(16, 185, 129, 0.32)"},children:[g.jsx("img",{src:v.avatarUrl,alt:v.fullName,decoding:"async",style:{width:"38px",height:"38px",borderRadius:"999px",objectFit:"cover",objectPosition:"top center",border:"2px solid #6ee7b7"}}),g.jsxs("div",{style:{textAlign:"left",lineHeight:1.2},children:[g.jsx("div",{className:"hover-bold-underline",style:{fontWeight:700,fontSize:"0.86rem",color:"#ffffff"},children:v.fullName}),g.jsx("div",{className:"profile-dock-sub",style:{fontSize:"0.7rem",color:"#6ee7b7",fontFamily:"var(--font-mono)"},children:"Profile & CV ↗"})]})]})}),g.jsx(yR,{item:c,items:b,categoryLabel:M.label,onClose:()=>f(null),onSelectItem:x=>f(x)}),g.jsx(SR,{open:h,profile:v,onClose:()=>d(!1)})]})}const Up="niladri_portfolio_cms_v1";async function ER(){try{const s=await fetch("/api/portfolio",{cache:"no-store"});if(s.ok){const c=await s.json();try{localStorage.setItem(Up,JSON.stringify(c))}catch{}return{data:c,mode:"server"}}}catch{}const o=localStorage.getItem(Up);if(o)try{return{data:JSON.parse(o),mode:"local-cache"}}catch{}const n=await fetch("/portfolio.json",{cache:"no-store"});if(!n.ok)throw new Error("Failed to load portfolio data");return{data:await n.json(),mode:"static"}}async function TR(o){try{localStorage.setItem(Up,JSON.stringify(o))}catch{}try{const n=await fetch("/api/portfolio",{method:"PUT",headers:{"Content-Type":"application/json"},body:JSON.stringify(o)});if(n.ok)return n.json();if(n.status===404||n.status===405)return{ok:!0,mode:"static-browser"};const a=await n.json().catch(()=>({}));throw new Error(a.error||"Failed to save portfolio data to local server")}catch(n){if(n instanceof TypeError)return{ok:!0,mode:"static-browser"};throw n}}async function ux(o,n="samples"){const a=await new Promise((s,c)=>{const f=new FileReader;f.onload=()=>s(f.result),f.onerror=()=>c(new Error("Failed to read image file")),f.readAsDataURL(o)});try{const s=await fetch("/api/upload",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({filename:o.name,dataUrl:a,folder:n})});if(s.ok)return s.json()}catch{}return{ok:!0,url:a,filename:o.name,inlineFallback:!0}}const AR="niladri-portfolio-salt-v1:",iy="niladri_admin_auth_v1",kp="niladri_admin_session_v1",CR={email:"niladrid247@gmail.com",passwordHash:"bf81c9f8b29c54686fbfbed2227325a5609e1150fda02611df84b93280955326"};function RR(o){const n=(m,M)=>m>>>M|m<<32-M,a=Math.pow,s=a(2,32);let c="";const f=[],h=o.length*8,d=[],p=[];let v=0;const S={};for(let m=2;v<64;m++)if(!S[m]){for(let M=0;M<313;M+=m)S[M]=m;d[v]=a(m,.5)*s|0,p[v++]=a(m,1/3)*s|0}for(o+="";o.length%64-56;)o+="\0";for(let m=0;m<o.length;m++){const M=o.charCodeAt(m);f[m>>2]|=M<<(3-m)%4*8}f[f.length]=h/s|0,f[f.length]=h;for(let m=0;m<f.length;){const M=f.slice(m,m+=16),b=d.slice(0);for(let T=0;T<64;T++){const w=M[T-15],x=M[T-2],y=d[0],C=d[4],O=d[7]+(n(C,6)^n(C,11)^n(C,25))+(C&d[5]^~C&d[6])+p[T]+(M[T]=T<16?M[T]:M[T-16]+(n(w,7)^n(w,18)^w>>>3)+M[T-7]+(n(x,17)^n(x,19)^x>>>10)|0),N=(n(y,2)^n(y,13)^n(y,22))+(y&d[1]^y&d[2]^d[1]&d[2]);d[7]=d[6],d[6]=d[5],d[5]=d[4],d[4]=d[3]+O|0,d[3]=d[2],d[2]=d[1],d[1]=d[0],d[0]=O+N|0}for(let T=0;T<8;T++)d[T]=d[T]+b[T]|0}for(let m=0;m<8;m++)for(let M=3;M+1;M--){const b=d[m]>>M*8&255;c+=(b<16?"0":"")+b.toString(16)}return c}async function ay(o){var s;const n=`${AR}${o}`;if((s=window.crypto)!=null&&s.subtle){const c=new TextEncoder().encode(n),f=await window.crypto.subtle.digest("SHA-256",c);return Array.from(new Uint8Array(f)).map(h=>h.toString(16).padStart(2,"0")).join("")}const a=unescape(encodeURIComponent(n));return RR(a)}function Qs(o){const n=o==null?void 0:o.adminAuth;if(n!=null&&n.email&&(n!=null&&n.passwordHash))return{email:String(n.email).trim().toLowerCase(),passwordHash:String(n.passwordHash)};try{const a=localStorage.getItem(iy);if(a){const s=JSON.parse(a);if(s!=null&&s.email&&(s!=null&&s.passwordHash))return{email:String(s.email).trim().toLowerCase(),passwordHash:String(s.passwordHash)}}}catch{}return CR}function wR(o){try{localStorage.setItem(iy,JSON.stringify(o))}catch{}}async function fx(o,n,a){const s=Qs(a),c=String(o||"").trim().toLowerCase();return!c||c!==s.email.toLowerCase()?!1:await ay(String(n||""))===s.passwordHash}function ry(o){return`${o.email.toLowerCase()}::${o.passwordHash.slice(0,16)}`}function DR(o){try{const n=sessionStorage.getItem(kp);if(!n)return!1;const a=Qs(o);return n===ry(a)}catch{return!1}}function dx(o){try{sessionStorage.setItem(kp,ry(o))}catch{}}function UR(){try{sessionStorage.removeItem(kp)}catch{}}const ct={width:"100%",padding:"0.7rem 0.9rem",borderRadius:"12px",border:"1px solid rgba(52, 211, 153, 0.28)",background:"rgba(3, 8, 6, 0.88)",color:"#f8fafc",fontSize:"0.9rem",fontFamily:"inherit",outline:"none"},xt={display:"block",fontSize:"0.76rem",fontFamily:"var(--font-mono)",color:"#a7f3d0",marginBottom:"0.35rem",textTransform:"uppercase",letterSpacing:"0.05em"},yi={padding:"1.35rem",borderRadius:"18px",background:"rgba(8, 18, 14, 0.85)",border:"1px solid rgba(52, 211, 153, 0.22)"};function NR({data:o,onDataChange:n,onNavigateViewer:a}){const[s,c]=Qe.useState(()=>structuredClone(o)),[f,h]=Qe.useState("works"),[d,p]=Qe.useState("uiux"),[v,S]=Qe.useState(!1),[m,M]=Qe.useState(null),[b,T]=Qe.useState(""),[w,x]=Qe.useState(""),[y,C]=Qe.useState(()=>DR(o)),[O,N]=Qe.useState(""),[j,H]=Qe.useState(""),[B,X]=Qe.useState(!1),[z,U]=Qe.useState(!1),[V,fe]=Qe.useState(""),[oe,ye]=Qe.useState(()=>Qs(o).email),[pe,W]=Qe.useState(""),[re,Q]=Qe.useState(""),[de,Se]=Qe.useState({title:"",subtitle:"",tag:"",year:"2026",tools:"",imageUrl:"",summary:"",workflowText:"",detailsText:"",projectUrl:""}),Pe=async F=>{F.preventDefault(),U(!0),x("");try{if(await fx(O,j,s)){const L=Qs(s);dx(L),C(!0),H(""),ye(L.email)}else x("Access denied. Invalid admin email ID or password.")}catch{x("Unable to verify credentials.")}finally{U(!1)}},tt=()=>{UR(),C(!1),H(""),T(""),x("")};if(!y)return g.jsx("div",{style:{minHeight:"100vh",display:"grid",placeItems:"center",padding:"1.5rem"},children:g.jsxs("form",{onSubmit:Pe,style:{...yi,maxWidth:"440px",width:"100%"},children:[g.jsxs("div",{style:{textAlign:"center",marginBottom:"1.25rem"},children:[g.jsx("div",{style:{width:"52px",height:"52px",margin:"0 auto 0.85rem",borderRadius:"14px",display:"grid",placeItems:"center",background:"rgba(16, 185, 129, 0.14)",border:"1px solid rgba(52, 211, 153, 0.38)"},children:g.jsx(IM,{size:24,color:"#34d399"})}),g.jsx("h1",{style:{margin:"0 0 0.4rem",fontFamily:"var(--font-display)",fontSize:"1.55rem"},children:"Admin Portal Sign In"}),g.jsx("p",{style:{margin:0,color:"var(--text-secondary)",fontSize:"0.88rem",lineHeight:1.5},children:"Authorized administrator access only. Sign in with your official Admin Email ID and Password."})]}),g.jsxs("div",{style:{display:"flex",flexDirection:"column",gap:"0.9rem",marginBottom:"1.15rem"},children:[g.jsxs("div",{children:[g.jsx("label",{htmlFor:"admin-login-email",style:xt,children:"Admin Email ID"}),g.jsx("input",{id:"admin-login-email",type:"email",required:!0,autoComplete:"username",value:O,onChange:F=>N(F.target.value),placeholder:"Enter admin email ID",style:ct})]}),g.jsxs("div",{children:[g.jsx("label",{htmlFor:"admin-login-password",style:xt,children:"Password"}),g.jsxs("div",{style:{position:"relative"},children:[g.jsx("input",{id:"admin-login-password",type:B?"text":"password",required:!0,autoComplete:"current-password",value:j,onChange:F=>H(F.target.value),placeholder:"Enter admin password",style:{...ct,paddingRight:"2.75rem"}}),g.jsx("button",{type:"button",onClick:()=>X(F=>!F),"aria-label":B?"Hide password":"Show password",style:{position:"absolute",right:"0.6rem",top:"50%",transform:"translateY(-50%)",background:"transparent",border:"none",color:"#94a3b8",cursor:"pointer",padding:"0.25rem",display:"grid",placeItems:"center"},children:B?g.jsx(yM,{size:16}):g.jsx(MM,{size:16})})]})]})]}),g.jsxs("div",{style:{display:"flex",gap:"0.65rem",flexWrap:"wrap"},children:[g.jsx("button",{type:"submit",disabled:z,className:"btn-emerald-glow",style:{flex:1},children:z?"Verifying...":"Sign In"}),g.jsx("button",{type:"button",onClick:a,className:"btn-glass-pill",children:"Back to Portfolio"})]}),w&&g.jsx("p",{style:{color:"#f87171",marginTop:"0.9rem",marginBottom:0,fontSize:"0.86rem",textAlign:"center"},children:w})]})});const ft=async(F=s)=>{S(!0),x(""),T("");try{await TR(F),n(F),T("All changes saved to disk and live on Viewer side.")}catch(te){x(te.message||"Could not save to server.")}finally{S(!1)}},D=()=>{const F=new Blob([JSON.stringify(s,null,2)],{type:"application/json"}),te=URL.createObjectURL(F),L=document.createElement("a");L.href=te,L.download="portfolio.json",L.click(),URL.revokeObjectURL(te)},Z=async(F,te,L)=>{if(F){M(L),x("");try{const Re=await ux(F,"samples");te(Re.url),T(`Uploaded ${F.name}. Remember to click "Save All Changes" to publish.`)}catch(Re){x(Re.message||"Image upload failed")}finally{M(null)}}},ve=async F=>{if(F){M("profile-new"),x("");try{const te=await ux(F,"profile"),L=structuredClone(s),Re={id:`prof-${Date.now()}`,url:te.url,caption:F.name.replace(/\.[^.]+$/,"")};L.profile.personalPhotos=[...L.profile.personalPhotos||[],Re],c(L),T(`Added personal portrait ${F.name}. Click "Save All Changes" to publish.`)}catch(te){x(te.message||"Profile upload failed")}finally{M(null)}}},ue=async F=>{if(F.preventDefault(),!de.title.trim()||!de.imageUrl.trim()){x("Please provide at least a Title and upload or select an Image.");return}const te={id:`${d}-${Date.now()}`,title:de.title.trim(),subtitle:de.subtitle.trim()||"Featured Sample",tag:de.tag.trim()||s.categories[d].shortLabel,year:de.year.trim()||"2026",tools:de.tools.trim()||"Figma / Studio Craft",imageUrl:de.imageUrl.trim(),summary:de.summary.trim()||"Uploaded via Niladri Das Admin Studio.",workflow:de.workflowText.split(",").map(Re=>Re.trim()).filter(Boolean),details:de.detailsText.split(`
`).map(Re=>Re.trim()).filter(Boolean),projectUrl:de.projectUrl.trim()},L=structuredClone(s);L.categories[d].items.unshift(te),c(L),Se({title:"",subtitle:"",tag:"",year:"2026",tools:"",imageUrl:"",summary:"",workflowText:"",detailsText:"",projectUrl:""}),await ft(L)},Ce=(F,te,L,Re)=>{const ke=structuredClone(s);ke.categories[F].items[te][L]=Re,c(ke)},be=(F,te,L)=>{const Re=structuredClone(s),ke=Re.categories[F].items,qe=te+L;qe<0||qe>=ke.length||([ke[te],ke[qe]]=[ke[qe],ke[te]],c(Re))},Ae=(F,te)=>{const L=structuredClone(s);L.categories[F].items.splice(te,1),c(L)},Ee=s.categories[d];return g.jsxs("div",{style:{minHeight:"100vh",paddingBottom:"4rem"},children:[g.jsx("header",{style:{position:"sticky",top:0,zIndex:40,padding:"0.9rem 1.25rem",background:"rgba(3, 7, 6, 0.92)",backdropFilter:"blur(14px)",borderBottom:"1px solid rgba(52, 211, 153, 0.24)"},children:g.jsxs("div",{style:{maxWidth:"1260px",margin:"0 auto",display:"flex",alignItems:"center",justifyContent:"space-between",flexWrap:"wrap",gap:"0.9rem"},children:[g.jsxs("div",{children:[g.jsxs("div",{style:{display:"flex",alignItems:"center",gap:"0.5rem"},children:[g.jsx(ul,{size:16,color:"#34d399"}),g.jsx("span",{style:{fontFamily:"var(--font-mono)",fontSize:"0.78rem",color:"#6ee7b7",fontWeight:700},children:"NILADRI DAS • ADMIN PORTAL"})]}),g.jsx("div",{style:{fontSize:"0.82rem",color:"var(--text-secondary)"},children:"Full CMS control for texts, CV info, personal photos, and all 3 portfolio segments"})]}),g.jsxs("div",{style:{display:"flex",alignItems:"center",gap:"0.65rem",flexWrap:"wrap"},children:[g.jsxs("button",{type:"button",onClick:D,className:"btn-glass-pill",style:{padding:"0.55rem 1rem",fontSize:"0.84rem"},children:[g.jsx(gM,{size:15}),g.jsx("span",{children:"Export JSON"})]}),g.jsxs("button",{type:"button",onClick:()=>ft(s),disabled:v,className:"btn-emerald-glow",style:{padding:"0.6rem 1.25rem",fontSize:"0.86rem"},children:[g.jsx(JM,{size:15}),g.jsx("span",{children:v?"Saving...":"Save All Changes"})]}),g.jsxs("a",{href:"/",onClick:F=>{F.preventDefault(),a()},className:"btn-glass-pill",style:{padding:"0.55rem 1rem",fontSize:"0.84rem"},children:[g.jsx("span",{children:"Viewer Portfolio"}),g.jsx(mx,{size:15})]}),g.jsxs("button",{type:"button",onClick:tt,className:"btn-glass-pill",style:{padding:"0.55rem 1rem",fontSize:"0.84rem",borderColor:"rgba(248, 113, 113, 0.35)",color:"#fecaca"},children:[g.jsx(FM,{size:15}),g.jsx("span",{children:"Log Out"})]})]})]})}),g.jsxs("main",{style:{maxWidth:"1260px",margin:"0 auto",padding:"1.75rem 1.25rem"},children:[b&&g.jsxs("div",{style:{marginBottom:"1.15rem",padding:"0.85rem 1.15rem",borderRadius:"14px",background:"rgba(16, 185, 129, 0.16)",border:"1px solid rgba(110, 231, 183, 0.45)",color:"#ecfdf5",display:"flex",alignItems:"center",gap:"0.6rem",fontSize:"0.9rem"},children:[g.jsx(pM,{size:17,color:"#34d399"}),g.jsx("span",{children:b})]}),w&&g.jsx("div",{style:{marginBottom:"1.15rem",padding:"0.85rem 1.15rem",borderRadius:"14px",background:"rgba(239, 68, 68, 0.16)",border:"1px solid rgba(248, 113, 113, 0.45)",color:"#fecaca",fontSize:"0.9rem"},children:w}),g.jsx("div",{style:{display:"flex",flexWrap:"wrap",gap:"0.65rem",marginBottom:"1.75rem"},children:[{id:"works",label:"Portfolio Works & Uploads (3 Segments)",icon:o_},{id:"site",label:"Website Headings & Texts",icon:ul},{id:"profile",label:"Personal Profile & Photos",icon:Vh},{id:"cv",label:"CV: Education, Internships & Skills",icon:TM},{id:"security",label:"Security & Login",icon:l_}].map(F=>{const te=F.icon,L=f===F.id;return g.jsxs("button",{type:"button",onClick:()=>h(F.id),className:L?"btn-emerald-glow":"btn-glass-pill",style:{padding:"0.68rem 1.2rem",fontSize:"0.88rem"},children:[g.jsx(te,{size:16}),g.jsx("span",{children:F.label})]},F.id)})}),f==="works"&&g.jsxs("div",{style:{display:"flex",flexDirection:"column",gap:"1.5rem"},children:[g.jsx("div",{style:{display:"flex",flexWrap:"wrap",gap:"0.65rem"},children:[{key:"uiux",label:"UI/UX Designer Works & Projects",icon:xx},{key:"photography",label:"Photography Work & Samples",icon:gx},{key:"drawings",label:"Drawings Work & Samples",icon:Ex}].map(F=>{const te=F.icon,L=d===F.key;return g.jsxs("button",{type:"button",onClick:()=>p(F.key),className:"btn-glass-pill",style:{padding:"0.65rem 1.15rem",fontSize:"0.88rem",borderColor:L?"#6ee7b7":"rgba(52, 211, 153, 0.22)",background:L?"rgba(16, 185, 129, 0.2)":"rgba(8, 18, 14, 0.72)"},children:[g.jsx(te,{size:16,color:"#34d399"}),g.jsxs("span",{children:[F.label," (",s.categories[F.key].items.length,")"]})]},F.key)})}),g.jsxs("div",{style:yi,children:[g.jsx("h2",{style:{margin:"0 0 1rem",fontFamily:"var(--font-display)",fontSize:"1.2rem"},children:"Segment Heading & Description"}),g.jsxs("div",{style:{display:"grid",gridTemplateColumns:"repeat(auto-fit, minmax(240px, 1fr))",gap:"1rem"},children:[g.jsxs("div",{children:[g.jsx("label",{style:xt,children:"Button & Section Label"}),g.jsx("input",{style:ct,value:Ee.label,onChange:F=>{const te=structuredClone(s);te.categories[d].label=F.target.value,c(te)}})]}),g.jsxs("div",{children:[g.jsx("label",{style:xt,children:"Short Tagline"}),g.jsx("input",{style:ct,value:Ee.tagline,onChange:F=>{const te=structuredClone(s);te.categories[d].tagline=F.target.value,c(te)}})]})]}),g.jsxs("div",{style:{marginTop:"0.9rem"},children:[g.jsx("label",{style:xt,children:"Segment Description"}),g.jsx("textarea",{rows:2,style:ct,value:Ee.description,onChange:F=>{const te=structuredClone(s);te.categories[d].description=F.target.value,c(te)}})]})]}),g.jsxs("form",{onSubmit:ue,style:yi,children:[g.jsxs("h2",{style:{margin:"0 0 1rem",fontFamily:"var(--font-display)",fontSize:"1.2rem",display:"flex",alignItems:"center",gap:"0.5rem"},children:[g.jsx(kc,{size:18,color:"#34d399"}),g.jsxs("span",{children:["Upload / Add New Work to ",Ee.label]})]}),g.jsxs("div",{style:{display:"grid",gridTemplateColumns:"repeat(auto-fit, minmax(220px, 1fr))",gap:"0.9rem"},children:[g.jsxs("div",{children:[g.jsx("label",{style:xt,children:"Title *"}),g.jsx("input",{style:ct,placeholder:"e.g., E-Commerce Checkout Redesign",value:de.title,onChange:F=>Se(te=>({...te,title:F.target.value}))})]}),g.jsxs("div",{children:[g.jsx("label",{style:xt,children:"Subtitle"}),g.jsx("input",{style:ct,placeholder:"e.g., Mobile UX Case Study",value:de.subtitle,onChange:F=>Se(te=>({...te,subtitle:F.target.value}))})]}),g.jsxs("div",{children:[g.jsx("label",{style:xt,children:"Tag / Category Badge"}),g.jsx("input",{style:ct,placeholder:"e.g., Figma Prototype",value:de.tag,onChange:F=>Se(te=>({...te,tag:F.target.value}))})]}),g.jsxs("div",{children:[g.jsx("label",{style:xt,children:"Year"}),g.jsx("input",{style:ct,value:de.year,onChange:F=>Se(te=>({...te,year:F.target.value}))})]}),g.jsxs("div",{children:[g.jsx("label",{style:xt,children:"Tools / Camera / Medium"}),g.jsx("input",{style:ct,placeholder:"e.g., Figma, Auto-Layout / Canon 50mm / Charcoal",value:de.tools,onChange:F=>Se(te=>({...te,tools:F.target.value}))})]}),g.jsxs("div",{children:[g.jsx("label",{style:xt,children:"Live Link / Prototype URL (Optional)"}),g.jsx("input",{style:ct,placeholder:"https://...",value:de.projectUrl,onChange:F=>Se(te=>({...te,projectUrl:F.target.value}))})]})]}),g.jsxs("div",{style:{marginTop:"0.9rem",display:"grid",gridTemplateColumns:"repeat(auto-fit, minmax(260px, 1fr))",gap:"0.9rem",alignItems:"end"},children:[g.jsxs("div",{children:[g.jsx("label",{style:xt,children:"Upload Picture / Artwork File *"}),g.jsx("input",{type:"file",accept:"image/*",onChange:F=>{var te;return Z((te=F.target.files)==null?void 0:te[0],L=>Se(Re=>({...Re,imageUrl:L})),"new-item")},style:{...ct,padding:"0.52rem"}})]}),g.jsxs("div",{children:[g.jsx("label",{style:xt,children:"Or Image URL"}),g.jsx("input",{style:ct,placeholder:"/uploads/samples/...",value:de.imageUrl,onChange:F=>Se(te=>({...te,imageUrl:F.target.value}))})]})]}),de.imageUrl&&g.jsxs("div",{style:{marginTop:"0.85rem",display:"flex",alignItems:"center",gap:"1rem"},children:[g.jsx("img",{src:de.imageUrl,alt:"Preview",style:{width:"130px",height:"82px",objectFit:"cover",borderRadius:"10px",border:"1px solid rgba(52, 211, 153, 0.4)"}}),g.jsx("span",{style:{fontSize:"0.82rem",color:"#6ee7b7"},children:m==="new-item"?"Uploading...":"Image ready to publish!"})]}),g.jsxs("div",{style:{marginTop:"0.9rem",display:"grid",gridTemplateColumns:"repeat(auto-fit, minmax(260px, 1fr))",gap:"0.9rem"},children:[g.jsxs("div",{children:[g.jsx("label",{style:xt,children:"Summary Paragraph"}),g.jsx("textarea",{rows:3,style:ct,placeholder:"Describe the goal, concept, or design problem solved...",value:de.summary,onChange:F=>Se(te=>({...te,summary:F.target.value}))})]}),g.jsxs("div",{children:[g.jsx("label",{style:xt,children:"Workflow Steps (Comma-separated)"}),g.jsx("input",{style:{...ct,marginBottom:"0.65rem"},placeholder:"Research, Wireframe, UI Design, Prototype",value:de.workflowText,onChange:F=>Se(te=>({...te,workflowText:F.target.value}))}),g.jsx("label",{style:xt,children:"Detailed Bullet Notes (One per line)"}),g.jsx("textarea",{rows:2,style:ct,placeholder:"Key insight or outcome...",value:de.detailsText,onChange:F=>Se(te=>({...te,detailsText:F.target.value}))})]})]}),g.jsx("div",{style:{marginTop:"1rem"},children:g.jsxs("button",{type:"submit",className:"btn-emerald-glow",children:[g.jsx(kc,{size:16}),g.jsxs("span",{children:["Add & Publish to ",Ee.shortLabel]})]})})]}),g.jsxs("div",{style:{display:"flex",flexDirection:"column",gap:"1rem"},children:[g.jsxs("h3",{style:{margin:0,fontFamily:"var(--font-display)",fontSize:"1.15rem"},children:["Manage Existing ",Ee.label," (",Ee.items.length,")"]}),Ee.items.map((F,te)=>g.jsx("div",{style:yi,children:g.jsxs("div",{className:"admin-work-row",children:[g.jsxs("div",{children:[g.jsx("img",{src:F.imageUrl,alt:F.title,style:{width:"100%",aspectRatio:"16 / 10",objectFit:"cover",borderRadius:"12px",border:"1px solid rgba(52, 211, 153, 0.3)",marginBottom:"0.5rem"}}),g.jsx("label",{style:{...xt,fontSize:"0.68rem"},children:"Replace Image"}),g.jsx("input",{type:"file",accept:"image/*",onChange:L=>{var Re;return Z((Re=L.target.files)==null?void 0:Re[0],ke=>Ce(d,te,"imageUrl",ke),F.id)},style:{width:"100%",fontSize:"0.75rem",color:"#cbd5e1"}})]}),g.jsxs("div",{style:{display:"flex",flexDirection:"column",gap:"0.75rem"},children:[g.jsxs("div",{style:{display:"flex",justifyContent:"space-between",alignItems:"center",gap:"0.5rem",flexWrap:"wrap"},children:[g.jsxs("span",{style:{fontFamily:"var(--font-mono)",fontSize:"0.76rem",color:"#34d399"},children:["Item #",te+1]}),g.jsxs("div",{style:{display:"flex",gap:"0.4rem"},children:[g.jsx("button",{type:"button",onClick:()=>be(d,te,-1),className:"btn-glass-pill",style:{padding:"0.35rem 0.6rem"},title:"Move Up",children:g.jsx(rM,{size:14})}),g.jsx("button",{type:"button",onClick:()=>be(d,te,1),className:"btn-glass-pill",style:{padding:"0.35rem 0.6rem"},title:"Move Down",children:g.jsx(nM,{size:14})}),g.jsx("button",{type:"button",onClick:()=>Ae(d,te),className:"btn-glass-pill",style:{padding:"0.35rem 0.65rem",borderColor:"rgba(248, 113, 113, 0.45)",color:"#fca5a5"},title:"Delete Item",children:g.jsx(Xc,{size:14})})]})]}),g.jsxs("div",{style:{display:"grid",gridTemplateColumns:"repeat(auto-fit, minmax(180px, 1fr))",gap:"0.65rem"},children:[g.jsxs("div",{children:[g.jsx("label",{style:xt,children:"Title"}),g.jsx("input",{style:ct,value:F.title,onChange:L=>Ce(d,te,"title",L.target.value)})]}),g.jsxs("div",{children:[g.jsx("label",{style:xt,children:"Subtitle"}),g.jsx("input",{style:ct,value:F.subtitle,onChange:L=>Ce(d,te,"subtitle",L.target.value)})]}),g.jsxs("div",{children:[g.jsx("label",{style:xt,children:"Tag"}),g.jsx("input",{style:ct,value:F.tag,onChange:L=>Ce(d,te,"tag",L.target.value)})]}),g.jsxs("div",{children:[g.jsx("label",{style:xt,children:"Year"}),g.jsx("input",{style:ct,value:F.year,onChange:L=>Ce(d,te,"year",L.target.value)})]})]}),g.jsxs("div",{style:{display:"grid",gridTemplateColumns:"repeat(auto-fit, minmax(220px, 1fr))",gap:"0.65rem"},children:[g.jsxs("div",{children:[g.jsx("label",{style:xt,children:"Tools / Medium"}),g.jsx("input",{style:ct,value:F.tools,onChange:L=>Ce(d,te,"tools",L.target.value)})]}),g.jsxs("div",{children:[g.jsx("label",{style:xt,children:"Workflow Steps (Comma-separated)"}),g.jsx("input",{style:ct,value:(F.workflow||[]).join(", "),onChange:L=>Ce(d,te,"workflow",L.target.value.split(",").map(Re=>Re.trim()).filter(Boolean))})]})]}),g.jsxs("div",{children:[g.jsx("label",{style:xt,children:"Summary"}),g.jsx("textarea",{rows:2,style:ct,value:F.summary,onChange:L=>Ce(d,te,"summary",L.target.value)})]}),g.jsxs("div",{children:[g.jsx("label",{style:xt,children:"Detail Bullets (One per line)"}),g.jsx("textarea",{rows:2,style:ct,value:(F.details||[]).join(`
`),onChange:L=>Ce(d,te,"details",L.target.value.split(`
`).map(Re=>Re.trim()).filter(Boolean))})]})]})]})},F.id))]})]}),f==="site"&&g.jsxs("div",{style:{display:"flex",flexDirection:"column",gap:"1.25rem"},children:[g.jsxs("div",{style:yi,children:[g.jsx("h2",{style:{margin:"0 0 1rem",fontFamily:"var(--font-display)",fontSize:"1.2rem"},children:"Hero, Navigation & Section Copy"}),g.jsx("div",{style:{display:"grid",gridTemplateColumns:"repeat(auto-fit, minmax(250px, 1fr))",gap:"0.9rem"},children:[["brandName","Brand Name"],["brandTag","Brand Tagline"],["heroBadge","Hero Top Pill Badge"],["heroTitle","Main Hero Headline"],["heroPrimaryCta","Primary CTA Label"],["heroSecondaryCta","Secondary CTA Label"],["showcaseHeading","Showcase Section Title"],["workflowHeading","Workflow Section Title"],["footerNote","Footer Note"]].map(([F,te])=>g.jsxs("div",{children:[g.jsx("label",{style:xt,children:te}),g.jsx("input",{style:ct,value:s.site[F]||"",onChange:L=>{const Re=structuredClone(s);Re.site[F]=L.target.value,c(Re)}})]},F))}),g.jsxs("div",{style:{marginTop:"0.9rem",display:"grid",gridTemplateColumns:"repeat(auto-fit, minmax(280px, 1fr))",gap:"0.9rem"},children:[g.jsxs("div",{children:[g.jsx("label",{style:xt,children:"Hero Subtitle"}),g.jsx("textarea",{rows:3,style:ct,value:s.site.heroSubtitle,onChange:F=>{const te=structuredClone(s);te.site.heroSubtitle=F.target.value,c(te)}})]}),g.jsxs("div",{children:[g.jsx("label",{style:xt,children:"Showcase Subtitle"}),g.jsx("textarea",{rows:3,style:ct,value:s.site.showcaseSubheading,onChange:F=>{const te=structuredClone(s);te.site.showcaseSubheading=F.target.value,c(te)}})]})]})]}),g.jsxs("div",{style:yi,children:[g.jsx("h3",{style:{margin:"0 0 1rem",fontFamily:"var(--font-display)",fontSize:"1.1rem"},children:"3-Step Creative Workflow Cards"}),g.jsx("div",{style:{display:"grid",gridTemplateColumns:"repeat(auto-fit, minmax(260px, 1fr))",gap:"1rem"},children:s.workflowSteps.map((F,te)=>g.jsxs("div",{style:{padding:"1rem",borderRadius:"14px",background:"rgba(4, 10, 8, 0.75)",border:"1px solid rgba(52, 211, 153, 0.16)",display:"flex",flexDirection:"column",gap:"0.6rem"},children:[g.jsxs("label",{style:xt,children:["Step ",F.stepNumber," Title"]}),g.jsx("input",{style:ct,value:F.title,onChange:L=>{const Re=structuredClone(s);Re.workflowSteps[te].title=L.target.value,c(Re)}}),g.jsx("label",{style:xt,children:"Subtitle"}),g.jsx("input",{style:ct,value:F.subtitle,onChange:L=>{const Re=structuredClone(s);Re.workflowSteps[te].subtitle=L.target.value,c(Re)}}),g.jsx("label",{style:xt,children:"Description"}),g.jsx("textarea",{rows:3,style:ct,value:F.description,onChange:L=>{const Re=structuredClone(s);Re.workflowSteps[te].description=L.target.value,c(Re)}})]},F.id))})]})]}),f==="profile"&&g.jsxs("div",{style:{display:"flex",flexDirection:"column",gap:"1.25rem"},children:[g.jsxs("div",{style:yi,children:[g.jsx("h2",{style:{margin:"0 0 1rem",fontFamily:"var(--font-display)",fontSize:"1.2rem"},children:"Contact Details & Personal Identity"}),g.jsx("div",{style:{display:"grid",gridTemplateColumns:"repeat(auto-fit, minmax(240px, 1fr))",gap:"0.9rem"},children:[["fullName","Full Name"],["headline","Profile Headline"],["statusText","Course / Job Status Banner"],["phone","Phone Number"],["email","Email ID"],["linkedin","LinkedIn URL"],["instagram","Instagram URL"],["location","Location"]].map(([F,te])=>g.jsxs("div",{children:[g.jsx("label",{style:xt,children:te}),g.jsx("input",{style:ct,value:s.profile[F]||"",onChange:L=>{const Re=structuredClone(s);Re.profile[F]=L.target.value,c(Re)}})]},F))}),g.jsxs("div",{style:{marginTop:"0.9rem"},children:[g.jsx("label",{style:xt,children:"Biographical Sketch / About Me"}),g.jsx("textarea",{rows:4,style:ct,value:s.profile.bio,onChange:F=>{const te=structuredClone(s);te.profile.bio=F.target.value,c(te)}})]})]}),g.jsxs("div",{style:yi,children:[g.jsxs("div",{style:{display:"flex",justifyContent:"space-between",alignItems:"center",flexWrap:"wrap",gap:"1rem",marginBottom:"1rem"},children:[g.jsxs("div",{children:[g.jsx("h3",{style:{margin:0,fontFamily:"var(--font-display)",fontSize:"1.15rem"},children:"Personal Profile Portraits (Used ONLY in Profile Button & Modal)"}),g.jsx("p",{style:{margin:"0.25rem 0 0",fontSize:"0.84rem",color:"var(--text-secondary)"},children:"Select which photo appears on the floating Profile Button, or upload a new portrait."})]}),g.jsxs("label",{className:"btn-emerald-glow",style:{padding:"0.55rem 1.1rem",fontSize:"0.84rem"},children:[g.jsx(o_,{size:15}),g.jsx("span",{children:m==="profile-new"?"Uploading...":"Upload Portrait"}),g.jsx("input",{type:"file",accept:"image/*",onChange:F=>{var te;return ve((te=F.target.files)==null?void 0:te[0])},style:{display:"none"}})]})]}),g.jsx("div",{style:{display:"grid",gridTemplateColumns:"repeat(auto-fill, minmax(190px, 1fr))",gap:"1rem"},children:(s.profile.personalPhotos||[]).map((F,te)=>{const L=s.profile.avatarUrl===F.url;return g.jsxs("div",{style:{padding:"0.75rem",borderRadius:"14px",background:"rgba(4, 10, 8, 0.8)",border:L?"1.5px solid #6ee7b7":"1px solid rgba(52, 211, 153, 0.2)"},children:[g.jsx("img",{src:F.url,alt:F.caption,style:{width:"100%",aspectRatio:"1",objectFit:"cover",objectPosition:"top center",borderRadius:"10px",marginBottom:"0.6rem"}}),g.jsx("input",{style:{...ct,padding:"0.45rem 0.6rem",fontSize:"0.8rem",marginBottom:"0.5rem"},value:F.caption,onChange:Re=>{const ke=structuredClone(s);ke.profile.personalPhotos[te].caption=Re.target.value,c(ke)}}),g.jsxs("div",{style:{display:"flex",gap:"0.4rem"},children:[g.jsx("button",{type:"button",onClick:()=>{const Re=structuredClone(s);Re.profile.avatarUrl=F.url,c(Re)},className:"btn-glass-pill",style:{flex:1,padding:"0.35rem 0.5rem",fontSize:"0.74rem"},children:L?"Active Button Pic":"Set Button Pic"}),g.jsx("button",{type:"button",onClick:()=>{const Re=structuredClone(s);Re.profile.personalPhotos.splice(te,1),c(Re)},className:"btn-glass-pill",style:{padding:"0.35rem 0.5rem",color:"#fca5a5",borderColor:"rgba(248, 113, 113, 0.4)"},children:g.jsx(Xc,{size:13})})]})]},F.id||te)})})]})]}),f==="cv"&&g.jsxs("div",{style:{display:"flex",flexDirection:"column",gap:"1.25rem"},children:[g.jsxs("div",{style:yi,children:[g.jsxs("div",{style:{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:"0.9rem"},children:[g.jsx("h2",{style:{margin:0,fontFamily:"var(--font-display)",fontSize:"1.18rem"},children:"Education"}),g.jsxs("button",{type:"button",onClick:()=>{const F=structuredClone(s);F.profile.education.unshift({id:`edu-${Date.now()}`,degree:"New Course / Degree",institution:"Institution Name",score:"Completed",year:"2026"}),c(F)},className:"btn-glass-pill",style:{padding:"0.45rem 0.9rem",fontSize:"0.82rem"},children:[g.jsx(kc,{size:14})," Add Education"]})]}),g.jsx("div",{style:{display:"flex",flexDirection:"column",gap:"0.75rem"},children:s.profile.education.map((F,te)=>g.jsxs("div",{className:"admin-edu-row",children:[g.jsx("input",{style:ct,value:F.degree,onChange:L=>{const Re=structuredClone(s);Re.profile.education[te].degree=L.target.value,c(Re)}}),g.jsx("input",{style:ct,value:F.institution,onChange:L=>{const Re=structuredClone(s);Re.profile.education[te].institution=L.target.value,c(Re)}}),g.jsx("input",{style:ct,value:F.score,onChange:L=>{const Re=structuredClone(s);Re.profile.education[te].score=L.target.value,c(Re)}}),g.jsx("input",{style:ct,value:F.year,onChange:L=>{const Re=structuredClone(s);Re.profile.education[te].year=L.target.value,c(Re)}}),g.jsx("button",{type:"button",onClick:()=>{const L=structuredClone(s);L.profile.education.splice(te,1),c(L)},className:"btn-glass-pill",style:{padding:"0.55rem",color:"#fca5a5"},children:g.jsx(Xc,{size:15})})]},F.id))})]}),g.jsxs("div",{style:yi,children:[g.jsxs("div",{style:{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:"0.9rem"},children:[g.jsx("h2",{style:{margin:0,fontFamily:"var(--font-display)",fontSize:"1.18rem"},children:"Courses & Certifications"}),g.jsxs("button",{type:"button",onClick:()=>{const F=structuredClone(s);F.profile.courses.unshift({id:`crs-${Date.now()}`,title:"New Certificate",provider:"Platform"}),c(F)},className:"btn-glass-pill",style:{padding:"0.45rem 0.9rem",fontSize:"0.82rem"},children:[g.jsx(kc,{size:14})," Add Course"]})]}),g.jsx("div",{style:{display:"flex",flexDirection:"column",gap:"0.65rem"},children:s.profile.courses.map((F,te)=>g.jsxs("div",{className:"admin-course-row",children:[g.jsx("input",{style:ct,value:F.title,onChange:L=>{const Re=structuredClone(s);Re.profile.courses[te].title=L.target.value,c(Re)}}),g.jsx("input",{style:ct,value:F.provider,onChange:L=>{const Re=structuredClone(s);Re.profile.courses[te].provider=L.target.value,c(Re)}}),g.jsx("button",{type:"button",onClick:()=>{const L=structuredClone(s);L.profile.courses.splice(te,1),c(L)},className:"btn-glass-pill",style:{padding:"0.55rem",color:"#fca5a5"},children:g.jsx(Xc,{size:15})})]},F.id))})]}),g.jsxs("div",{style:yi,children:[g.jsx("h2",{style:{margin:"0 0 0.9rem",fontFamily:"var(--font-display)",fontSize:"1.18rem"},children:"Skills & Languages (Comma-separated)"}),g.jsxs("div",{style:{display:"grid",gridTemplateColumns:"repeat(auto-fit, minmax(260px, 1fr))",gap:"0.9rem"},children:[[["designAndCreative","Design & Creative Skills"],["analyticalTools","Analytical Tools"],["officeSuite","MS Office"],["softSkills","Soft Skills"]].map(([F,te])=>g.jsxs("div",{children:[g.jsx("label",{style:xt,children:te}),g.jsx("input",{style:ct,value:(s.profile.skills[F]||[]).join(", "),onChange:L=>{const Re=structuredClone(s);Re.profile.skills[F]=L.target.value.split(",").map(ke=>ke.trim()).filter(Boolean),c(Re)}})]},F)),g.jsxs("div",{children:[g.jsx("label",{style:xt,children:"Languages Known"}),g.jsx("input",{style:ct,value:(s.profile.languages||[]).join(", "),onChange:F=>{const te=structuredClone(s);te.profile.languages=F.target.value.split(",").map(L=>L.trim()).filter(Boolean),c(te)}})]})]})]})]}),f==="security"&&g.jsxs("form",{onSubmit:async F=>{F.preventDefault(),x(""),T("");const te=Qs(s);if(!await fx(te.email,V,s)){x("Current password is incorrect.");return}const Re=String(oe||"").trim().toLowerCase();if(!Re||!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(Re)){x("Please enter a valid Admin Email ID.");return}if(pe||re){if(pe.length<6){x("New password must be at least 6 characters.");return}if(pe!==re){x("New password and confirm password do not match.");return}}const ke={email:Re,passwordHash:pe?await ay(pe):te.passwordHash},qe=structuredClone(s);qe.adminAuth=ke,c(qe),wR(ke),dx(ke),await ft(qe),fe(""),W(""),Q(""),T(`Admin credentials updated (${ke.email}). Use "Export JSON" if you also need an updated static portfolio.json file.`)},style:yi,children:[g.jsxs("div",{style:{display:"flex",alignItems:"center",gap:"0.6rem",marginBottom:"0.45rem"},children:[g.jsx(UM,{size:20,color:"#34d399"}),g.jsx("h2",{style:{margin:0,fontFamily:"var(--font-display)",fontSize:"1.22rem"},children:"Admin Login Email & Password"})]}),g.jsxs("p",{style:{margin:"0 0 1.25rem",color:"var(--text-secondary)",fontSize:"0.88rem"},children:["Current Admin Email ID:"," ",g.jsx("strong",{style:{color:"#a7f3d0"},children:Qs(s).email})]}),g.jsxs("div",{style:{display:"grid",gridTemplateColumns:"repeat(auto-fit, minmax(min(100%, 240px), 1fr))",gap:"0.95rem"},children:[g.jsxs("div",{children:[g.jsx("label",{htmlFor:"sec-current-pw",style:xt,children:"Current Password *"}),g.jsx("input",{id:"sec-current-pw",type:"password",required:!0,autoComplete:"current-password",style:ct,placeholder:"Enter current password to confirm",value:V,onChange:F=>fe(F.target.value)})]}),g.jsxs("div",{children:[g.jsx("label",{htmlFor:"sec-new-email",style:xt,children:"Admin Email ID *"}),g.jsx("input",{id:"sec-new-email",type:"email",required:!0,style:ct,value:oe,onChange:F=>ye(F.target.value)})]}),g.jsxs("div",{children:[g.jsx("label",{htmlFor:"sec-new-pw",style:xt,children:"New Password (Optional)"}),g.jsx("input",{id:"sec-new-pw",type:"password",autoComplete:"new-password",style:ct,placeholder:"Leave blank to keep current password",value:pe,onChange:F=>W(F.target.value)})]}),g.jsxs("div",{children:[g.jsx("label",{htmlFor:"sec-confirm-pw",style:xt,children:"Confirm New Password"}),g.jsx("input",{id:"sec-confirm-pw",type:"password",autoComplete:"new-password",style:ct,placeholder:"Repeat new password",value:re,onChange:F=>Q(F.target.value)})]})]}),g.jsx("div",{style:{marginTop:"1.25rem",display:"flex",gap:"0.75rem",flexWrap:"wrap"},children:g.jsxs("button",{type:"submit",disabled:v,className:"btn-emerald-glow",children:[g.jsx(l_,{size:16}),g.jsx("span",{children:v?"Updating...":"Update Login Credentials"})]})})]})]})]})}function hx(){return window.location.pathname.toLowerCase().startsWith("/admin")||window.location.hash.startsWith("#/admin")?"admin":"viewer"}function LR(){const[o,n]=Qe.useState(hx),[a,s]=Qe.useState(null),[c,f]=Qe.useState("");Qe.useEffect(()=>{const d=()=>n(hx());return window.addEventListener("popstate",d),window.addEventListener("hashchange",d),()=>{window.removeEventListener("popstate",d),window.removeEventListener("hashchange",d)}},[]),Qe.useEffect(()=>{let d=!0;return ER().then(p=>{d&&s(p.data)}).catch(p=>{d&&f(p.message||"Unable to load portfolio")}),()=>{d=!1}},[]);const h=d=>{const p=d==="admin"?"/admin":"/";window.history.pushState({},"",p),n(d),window.scrollTo({top:0,behavior:"instant"})};return c?g.jsx("div",{style:{minHeight:"100vh",display:"grid",placeItems:"center",color:"#fecaca",padding:"2rem"},children:g.jsxs("div",{children:["Error loading portfolio: ",c]})}):a?o==="admin"?g.jsx(NR,{data:a,onDataChange:d=>s(d),onNavigateViewer:()=>h("viewer")}):g.jsx(bR,{data:a,onNavigateAdmin:()=>h("admin")}):g.jsx("div",{style:{minHeight:"100vh",display:"grid",placeItems:"center",color:"#6ee7b7",fontFamily:"var(--font-mono)",fontSize:"0.9rem"},children:"Initializing 3D Portfolio Environment..."})}ZS.createRoot(document.getElementById("root")).render(g.jsx(Qe.StrictMode,{children:g.jsx(LR,{})}));
