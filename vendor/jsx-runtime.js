/* esm.sh - react@18.3.1/jsx-runtime */
import*as __0$ from"react";var require=n=>{const e=m=>typeof m.default<"u"?m.default:m,c=m=>Object.assign({__esModule:true},m);switch(n){case"react":return e(__0$);default:console.error('module "'+n+'" not found');return null;}};
var x=Object.create;var _=Object.defineProperty;var O=Object.getOwnPropertyDescriptor;var a=Object.getOwnPropertyNames;var v=Object.getPrototypeOf,E=Object.prototype.hasOwnProperty;var k=(r=>typeof require<"u"?require:typeof Proxy<"u"?new Proxy(r,{get:(e,t)=>(typeof require<"u"?require:e)[t]}):r)(function(r){if(typeof require<"u")return require.apply(this,arguments);throw Error('Dynamic require of "'+r+'" is not supported')});var m=(r,e)=>()=>{try{return e||r((e={exports:{}}).exports,e),e.exports}catch(t){throw e=0,t}};var N=(r,e,t,o)=>{if(e&&typeof e=="object"||typeof e=="function")for(let s of a(e))!E.call(r,s)&&s!==t&&_(r,s,{get:()=>e[s],enumerable:!(o=O(e,s))||o.enumerable});return r};var c=(r,e,t)=>(t=r!=null?x(v(r)):{},N(e||!r||!r.__esModule?_(t,"default",{value:r,enumerable:!0}):t,r));var y=m(n=>{"use strict";var R=k("react"),S=Symbol.for("react.element"),b=Symbol.for("react.fragment"),q=Object.prototype.hasOwnProperty,w=R.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED.ReactCurrentOwner,P={key:!0,ref:!0,__self:!0,__source:!0};function d(r,e,t){var o,s={},f=null,i=null;t!==void 0&&(f=""+t),e.key!==void 0&&(f=""+e.key),e.ref!==void 0&&(i=e.ref);for(o in e)q.call(e,o)&&!P.hasOwnProperty(o)&&(s[o]=e[o]);if(r&&r.defaultProps)for(o in e=r.defaultProps,e)s[o]===void 0&&(s[o]=e[o]);return{$$typeof:S,type:r,key:f,ref:i,props:s,_owner:w.current}}n.Fragment=b;n.jsx=d;n.jsxs=d});var p=m((F,j)=>{"use strict";j.exports=y()});var u=c(p()),l=c(p()),I=u.default??u;var export_Fragment=l.Fragment;var export_jsx=l.jsx;var export_jsxs=l.jsxs;export{export_Fragment as Fragment,I as default,export_jsx as jsx,export_jsxs as jsxs};
/*! Bundled license information:

react/cjs/react-jsx-runtime.production.min.js:
  (**
   * @license React
   * react-jsx-runtime.production.min.js
   *
   * Copyright (c) Facebook, Inc. and its affiliates.
   *
   * This source code is licensed under the MIT license found in the
   * LICENSE file in the root directory of this source tree.
   *)
*/
//# sourceMappingURL=jsx-runtime.bundle.mjs.map