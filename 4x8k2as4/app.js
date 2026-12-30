(()=>{var Xp=Object.create;var Mu=Object.defineProperty;var Zp=Object.getOwnPropertyDescriptor;var qp=Object.getOwnPropertyNames;var Yp=Object.getPrototypeOf,Jp=Object.prototype.hasOwnProperty;var Kp=(i,t)=>()=>{try{return t||i((t={exports:{}}).exports,t),t.exports}catch(e){throw t=0,e}};var jp=(i,t,e,s)=>{if(t&&typeof t=="object"||typeof t=="function")for(let o of qp(t))!Jp.call(i,o)&&o!==e&&Mu(i,o,{get:()=>t[o],enumerable:!(s=Zp(t,o))||s.enumerable});return i};var $p=(i,t,e)=>(e=i!=null?Xp(Yp(i)):{},jp(t||!i||!i.__esModule?Mu(e,"default",{value:i,enumerable:!0}):e,i));var Mf=Kp((Dl,bf)=>{(function(i,t){typeof Dl=="object"&&typeof bf<"u"?t(Dl):typeof define=="function"&&define.amd?define(["exports"],t):(i=typeof globalThis<"u"?globalThis:i||self,t(i.leaflet={}))})(Dl,(function(i){"use strict";var t="1.9.4";function e(n){var r,l,u,m;for(l=1,u=arguments.length;l<u;l++){m=arguments[l];for(r in m)n[r]=m[r]}return n}var s=Object.create||(function(){function n(){}return function(r){return n.prototype=r,new n}})();function o(n,r){var l=Array.prototype.slice;if(n.bind)return n.bind.apply(n,l.call(arguments,1));var u=l.call(arguments,2);return function(){return n.apply(r,u.length?u.concat(l.call(arguments)):arguments)}}var a=0;function c(n){return"_leaflet_id"in n||(n._leaflet_id=++a),n._leaflet_id}function h(n,r,l){var u,m,E,B;return B=function(){u=!1,m&&(E.apply(l,m),m=!1)},E=function(){u?m=arguments:(n.apply(l,arguments),setTimeout(B,r),u=!0)},E}function d(n,r,l){var u=r[1],m=r[0],E=u-m;return n===u&&l?n:((n-m)%E+E)%E+m}function f(){return!1}function p(n,r){if(r===!1)return n;var l=Math.pow(10,r===void 0?6:r);return Math.round(n*l)/l}function _(n){return n.trim?n.trim():n.replace(/^\s+|\s+$/g,"")}function g(n){return _(n).split(/\s+/)}function v(n,r){Object.prototype.hasOwnProperty.call(n,"options")||(n.options=n.options?s(n.options):{});for(var l in r)n.options[l]=r[l];return n.options}function M(n,r,l){var u=[];for(var m in n)u.push(encodeURIComponent(l?m.toUpperCase():m)+"="+encodeURIComponent(n[m]));return(!r||r.indexOf("?")===-1?"?":"&")+u.join("&")}var R=/\{ *([\w_ -]+) *\}/g;function b(n,r){return n.replace(R,function(l,u){var m=r[u];if(m===void 0)throw new Error("No value provided for variable "+l);return typeof m=="function"&&(m=m(r)),m})}var y=Array.isArray||function(n){return Object.prototype.toString.call(n)==="[object Array]"};function I(n,r){for(var l=0;l<n.length;l++)if(n[l]===r)return l;return-1}var F="data:image/gif;base64,R0lGODlhAQABAAD/ACwAAAAAAQABAAACADs=";function N(n){return window["webkit"+n]||window["moz"+n]||window["ms"+n]}var O=0;function C(n){var r=+new Date,l=Math.max(0,16-(r-O));return O=r+l,window.setTimeout(n,l)}var x=window.requestAnimationFrame||N("RequestAnimationFrame")||C,P=window.cancelAnimationFrame||N("CancelAnimationFrame")||N("CancelRequestAnimationFrame")||function(n){window.clearTimeout(n)};function w(n,r,l){if(l&&x===C)n.call(r);else return x.call(window,o(n,r))}function A(n){n&&P.call(window,n)}var z={__proto__:null,extend:e,create:s,bind:o,get lastId(){return a},stamp:c,throttle:h,wrapNum:d,falseFn:f,formatNum:p,trim:_,splitWords:g,setOptions:v,getParamString:M,template:b,isArray:y,indexOf:I,emptyImageUrl:F,requestFn:x,cancelFn:P,requestAnimFrame:w,cancelAnimFrame:A};function X(){}X.extend=function(n){var r=function(){v(this),this.initialize&&this.initialize.apply(this,arguments),this.callInitHooks()},l=r.__super__=this.prototype,u=s(l);u.constructor=r,r.prototype=u;for(var m in this)Object.prototype.hasOwnProperty.call(this,m)&&m!=="prototype"&&m!=="__super__"&&(r[m]=this[m]);return n.statics&&e(r,n.statics),n.includes&&(k(n.includes),e.apply(null,[u].concat(n.includes))),e(u,n),delete u.statics,delete u.includes,u.options&&(u.options=l.options?s(l.options):{},e(u.options,n.options)),u._initHooks=[],u.callInitHooks=function(){if(!this._initHooksCalled){l.callInitHooks&&l.callInitHooks.call(this),this._initHooksCalled=!0;for(var E=0,B=u._initHooks.length;E<B;E++)u._initHooks[E].call(this)}},r},X.include=function(n){var r=this.prototype.options;return e(this.prototype,n),n.options&&(this.prototype.options=r,this.mergeOptions(n.options)),this},X.mergeOptions=function(n){return e(this.prototype.options,n),this},X.addInitHook=function(n){var r=Array.prototype.slice.call(arguments,1),l=typeof n=="function"?n:function(){this[n].apply(this,r)};return this.prototype._initHooks=this.prototype._initHooks||[],this.prototype._initHooks.push(l),this};function k(n){if(!(typeof L>"u"||!L||!L.Mixin)){n=y(n)?n:[n];for(var r=0;r<n.length;r++)n[r]===L.Mixin.Events&&console.warn("Deprecated include of L.Mixin.Events: this property will be removed in future releases, please inherit from L.Evented instead.",new Error().stack)}}var G={on:function(n,r,l){if(typeof n=="object")for(var u in n)this._on(u,n[u],r);else{n=g(n);for(var m=0,E=n.length;m<E;m++)this._on(n[m],r,l)}return this},off:function(n,r,l){if(!arguments.length)delete this._events;else if(typeof n=="object")for(var u in n)this._off(u,n[u],r);else{n=g(n);for(var m=arguments.length===1,E=0,B=n.length;E<B;E++)m?this._off(n[E]):this._off(n[E],r,l)}return this},_on:function(n,r,l,u){if(typeof r!="function"){console.warn("wrong listener type: "+typeof r);return}if(this._listens(n,r,l)===!1){l===this&&(l=void 0);var m={fn:r,ctx:l};u&&(m.once=!0),this._events=this._events||{},this._events[n]=this._events[n]||[],this._events[n].push(m)}},_off:function(n,r,l){var u,m,E;if(this._events&&(u=this._events[n],!!u)){if(arguments.length===1){if(this._firingCount)for(m=0,E=u.length;m<E;m++)u[m].fn=f;delete this._events[n];return}if(typeof r!="function"){console.warn("wrong listener type: "+typeof r);return}var B=this._listens(n,r,l);if(B!==!1){var j=u[B];this._firingCount&&(j.fn=f,this._events[n]=u=u.slice()),u.splice(B,1)}}},fire:function(n,r,l){if(!this.listens(n,l))return this;var u=e({},r,{type:n,target:this,sourceTarget:r&&r.sourceTarget||this});if(this._events){var m=this._events[n];if(m){this._firingCount=this._firingCount+1||1;for(var E=0,B=m.length;E<B;E++){var j=m[E],it=j.fn;j.once&&this.off(n,it,j.ctx),it.call(j.ctx||this,u)}this._firingCount--}}return l&&this._propagateEvent(u),this},listens:function(n,r,l,u){typeof n!="string"&&console.warn('"string" type argument expected');var m=r;typeof r!="function"&&(u=!!r,m=void 0,l=void 0);var E=this._events&&this._events[n];if(E&&E.length&&this._listens(n,m,l)!==!1)return!0;if(u){for(var B in this._eventParents)if(this._eventParents[B].listens(n,r,l,u))return!0}return!1},_listens:function(n,r,l){if(!this._events)return!1;var u=this._events[n]||[];if(!r)return!!u.length;l===this&&(l=void 0);for(var m=0,E=u.length;m<E;m++)if(u[m].fn===r&&u[m].ctx===l)return m;return!1},once:function(n,r,l){if(typeof n=="object")for(var u in n)this._on(u,n[u],r,!0);else{n=g(n);for(var m=0,E=n.length;m<E;m++)this._on(n[m],r,l,!0)}return this},addEventParent:function(n){return this._eventParents=this._eventParents||{},this._eventParents[c(n)]=n,this},removeEventParent:function(n){return this._eventParents&&delete this._eventParents[c(n)],this},_propagateEvent:function(n){for(var r in this._eventParents)this._eventParents[r].fire(n.type,e({layer:n.target,propagatedFrom:n.target},n),!0)}};G.addEventListener=G.on,G.removeEventListener=G.clearAllEventListeners=G.off,G.addOneTimeEventListener=G.once,G.fireEvent=G.fire,G.hasEventListeners=G.listens;var J=X.extend(G);function q(n,r,l){this.x=l?Math.round(n):n,this.y=l?Math.round(r):r}var nt=Math.trunc||function(n){return n>0?Math.floor(n):Math.ceil(n)};q.prototype={clone:function(){return new q(this.x,this.y)},add:function(n){return this.clone()._add(Q(n))},_add:function(n){return this.x+=n.x,this.y+=n.y,this},subtract:function(n){return this.clone()._subtract(Q(n))},_subtract:function(n){return this.x-=n.x,this.y-=n.y,this},divideBy:function(n){return this.clone()._divideBy(n)},_divideBy:function(n){return this.x/=n,this.y/=n,this},multiplyBy:function(n){return this.clone()._multiplyBy(n)},_multiplyBy:function(n){return this.x*=n,this.y*=n,this},scaleBy:function(n){return new q(this.x*n.x,this.y*n.y)},unscaleBy:function(n){return new q(this.x/n.x,this.y/n.y)},round:function(){return this.clone()._round()},_round:function(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this},floor:function(){return this.clone()._floor()},_floor:function(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this},ceil:function(){return this.clone()._ceil()},_ceil:function(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this},trunc:function(){return this.clone()._trunc()},_trunc:function(){return this.x=nt(this.x),this.y=nt(this.y),this},distanceTo:function(n){n=Q(n);var r=n.x-this.x,l=n.y-this.y;return Math.sqrt(r*r+l*l)},equals:function(n){return n=Q(n),n.x===this.x&&n.y===this.y},contains:function(n){return n=Q(n),Math.abs(n.x)<=Math.abs(this.x)&&Math.abs(n.y)<=Math.abs(this.y)},toString:function(){return"Point("+p(this.x)+", "+p(this.y)+")"}};function Q(n,r,l){return n instanceof q?n:y(n)?new q(n[0],n[1]):n==null?n:typeof n=="object"&&"x"in n&&"y"in n?new q(n.x,n.y):new q(n,r,l)}function $(n,r){if(n)for(var l=r?[n,r]:n,u=0,m=l.length;u<m;u++)this.extend(l[u])}$.prototype={extend:function(n){var r,l;if(!n)return this;if(n instanceof q||typeof n[0]=="number"||"x"in n)r=l=Q(n);else if(n=at(n),r=n.min,l=n.max,!r||!l)return this;return!this.min&&!this.max?(this.min=r.clone(),this.max=l.clone()):(this.min.x=Math.min(r.x,this.min.x),this.max.x=Math.max(l.x,this.max.x),this.min.y=Math.min(r.y,this.min.y),this.max.y=Math.max(l.y,this.max.y)),this},getCenter:function(n){return Q((this.min.x+this.max.x)/2,(this.min.y+this.max.y)/2,n)},getBottomLeft:function(){return Q(this.min.x,this.max.y)},getTopRight:function(){return Q(this.max.x,this.min.y)},getTopLeft:function(){return this.min},getBottomRight:function(){return this.max},getSize:function(){return this.max.subtract(this.min)},contains:function(n){var r,l;return typeof n[0]=="number"||n instanceof q?n=Q(n):n=at(n),n instanceof $?(r=n.min,l=n.max):r=l=n,r.x>=this.min.x&&l.x<=this.max.x&&r.y>=this.min.y&&l.y<=this.max.y},intersects:function(n){n=at(n);var r=this.min,l=this.max,u=n.min,m=n.max,E=m.x>=r.x&&u.x<=l.x,B=m.y>=r.y&&u.y<=l.y;return E&&B},overlaps:function(n){n=at(n);var r=this.min,l=this.max,u=n.min,m=n.max,E=m.x>r.x&&u.x<l.x,B=m.y>r.y&&u.y<l.y;return E&&B},isValid:function(){return!!(this.min&&this.max)},pad:function(n){var r=this.min,l=this.max,u=Math.abs(r.x-l.x)*n,m=Math.abs(r.y-l.y)*n;return at(Q(r.x-u,r.y-m),Q(l.x+u,l.y+m))},equals:function(n){return n?(n=at(n),this.min.equals(n.getTopLeft())&&this.max.equals(n.getBottomRight())):!1}};function at(n,r){return!n||n instanceof $?n:new $(n,r)}function _t(n,r){if(n)for(var l=r?[n,r]:n,u=0,m=l.length;u<m;u++)this.extend(l[u])}_t.prototype={extend:function(n){var r=this._southWest,l=this._northEast,u,m;if(n instanceof Dt)u=n,m=n;else if(n instanceof _t){if(u=n._southWest,m=n._northEast,!u||!m)return this}else return n?this.extend(tt(n)||gt(n)):this;return!r&&!l?(this._southWest=new Dt(u.lat,u.lng),this._northEast=new Dt(m.lat,m.lng)):(r.lat=Math.min(u.lat,r.lat),r.lng=Math.min(u.lng,r.lng),l.lat=Math.max(m.lat,l.lat),l.lng=Math.max(m.lng,l.lng)),this},pad:function(n){var r=this._southWest,l=this._northEast,u=Math.abs(r.lat-l.lat)*n,m=Math.abs(r.lng-l.lng)*n;return new _t(new Dt(r.lat-u,r.lng-m),new Dt(l.lat+u,l.lng+m))},getCenter:function(){return new Dt((this._southWest.lat+this._northEast.lat)/2,(this._southWest.lng+this._northEast.lng)/2)},getSouthWest:function(){return this._southWest},getNorthEast:function(){return this._northEast},getNorthWest:function(){return new Dt(this.getNorth(),this.getWest())},getSouthEast:function(){return new Dt(this.getSouth(),this.getEast())},getWest:function(){return this._southWest.lng},getSouth:function(){return this._southWest.lat},getEast:function(){return this._northEast.lng},getNorth:function(){return this._northEast.lat},contains:function(n){typeof n[0]=="number"||n instanceof Dt||"lat"in n?n=tt(n):n=gt(n);var r=this._southWest,l=this._northEast,u,m;return n instanceof _t?(u=n.getSouthWest(),m=n.getNorthEast()):u=m=n,u.lat>=r.lat&&m.lat<=l.lat&&u.lng>=r.lng&&m.lng<=l.lng},intersects:function(n){n=gt(n);var r=this._southWest,l=this._northEast,u=n.getSouthWest(),m=n.getNorthEast(),E=m.lat>=r.lat&&u.lat<=l.lat,B=m.lng>=r.lng&&u.lng<=l.lng;return E&&B},overlaps:function(n){n=gt(n);var r=this._southWest,l=this._northEast,u=n.getSouthWest(),m=n.getNorthEast(),E=m.lat>r.lat&&u.lat<l.lat,B=m.lng>r.lng&&u.lng<l.lng;return E&&B},toBBoxString:function(){return[this.getWest(),this.getSouth(),this.getEast(),this.getNorth()].join(",")},equals:function(n,r){return n?(n=gt(n),this._southWest.equals(n.getSouthWest(),r)&&this._northEast.equals(n.getNorthEast(),r)):!1},isValid:function(){return!!(this._southWest&&this._northEast)}};function gt(n,r){return n instanceof _t?n:new _t(n,r)}function Dt(n,r,l){if(isNaN(n)||isNaN(r))throw new Error("Invalid LatLng object: ("+n+", "+r+")");this.lat=+n,this.lng=+r,l!==void 0&&(this.alt=+l)}Dt.prototype={equals:function(n,r){if(!n)return!1;n=tt(n);var l=Math.max(Math.abs(this.lat-n.lat),Math.abs(this.lng-n.lng));return l<=(r===void 0?1e-9:r)},toString:function(n){return"LatLng("+p(this.lat,n)+", "+p(this.lng,n)+")"},distanceTo:function(n){return It.distance(this,tt(n))},wrap:function(){return It.wrapLatLng(this)},toBounds:function(n){var r=180*n/40075017,l=r/Math.cos(Math.PI/180*this.lat);return gt([this.lat-r,this.lng-l],[this.lat+r,this.lng+l])},clone:function(){return new Dt(this.lat,this.lng,this.alt)}};function tt(n,r,l){return n instanceof Dt?n:y(n)&&typeof n[0]!="object"?n.length===3?new Dt(n[0],n[1],n[2]):n.length===2?new Dt(n[0],n[1]):null:n==null?n:typeof n=="object"&&"lat"in n?new Dt(n.lat,"lng"in n?n.lng:n.lon,n.alt):r===void 0?null:new Dt(n,r,l)}var St={latLngToPoint:function(n,r){var l=this.projection.project(n),u=this.scale(r);return this.transformation._transform(l,u)},pointToLatLng:function(n,r){var l=this.scale(r),u=this.transformation.untransform(n,l);return this.projection.unproject(u)},project:function(n){return this.projection.project(n)},unproject:function(n){return this.projection.unproject(n)},scale:function(n){return 256*Math.pow(2,n)},zoom:function(n){return Math.log(n/256)/Math.LN2},getProjectedBounds:function(n){if(this.infinite)return null;var r=this.projection.bounds,l=this.scale(n),u=this.transformation.transform(r.min,l),m=this.transformation.transform(r.max,l);return new $(u,m)},infinite:!1,wrapLatLng:function(n){var r=this.wrapLng?d(n.lng,this.wrapLng,!0):n.lng,l=this.wrapLat?d(n.lat,this.wrapLat,!0):n.lat,u=n.alt;return new Dt(l,r,u)},wrapLatLngBounds:function(n){var r=n.getCenter(),l=this.wrapLatLng(r),u=r.lat-l.lat,m=r.lng-l.lng;if(u===0&&m===0)return n;var E=n.getSouthWest(),B=n.getNorthEast(),j=new Dt(E.lat-u,E.lng-m),it=new Dt(B.lat-u,B.lng-m);return new _t(j,it)}},It=e({},St,{wrapLng:[-180,180],R:6371e3,distance:function(n,r){var l=Math.PI/180,u=n.lat*l,m=r.lat*l,E=Math.sin((r.lat-n.lat)*l/2),B=Math.sin((r.lng-n.lng)*l/2),j=E*E+Math.cos(u)*Math.cos(m)*B*B,it=2*Math.atan2(Math.sqrt(j),Math.sqrt(1-j));return this.R*it}}),kt=6378137,At={R:kt,MAX_LATITUDE:85.0511287798,project:function(n){var r=Math.PI/180,l=this.MAX_LATITUDE,u=Math.max(Math.min(l,n.lat),-l),m=Math.sin(u*r);return new q(this.R*n.lng*r,this.R*Math.log((1+m)/(1-m))/2)},unproject:function(n){var r=180/Math.PI;return new Dt((2*Math.atan(Math.exp(n.y/this.R))-Math.PI/2)*r,n.x*r/this.R)},bounds:(function(){var n=kt*Math.PI;return new $([-n,-n],[n,n])})()};function $t(n,r,l,u){if(y(n)){this._a=n[0],this._b=n[1],this._c=n[2],this._d=n[3];return}this._a=n,this._b=r,this._c=l,this._d=u}$t.prototype={transform:function(n,r){return this._transform(n.clone(),r)},_transform:function(n,r){return r=r||1,n.x=r*(this._a*n.x+this._b),n.y=r*(this._c*n.y+this._d),n},untransform:function(n,r){return r=r||1,new q((n.x/r-this._b)/this._a,(n.y/r-this._d)/this._c)}};function Ee(n,r,l,u){return new $t(n,r,l,u)}var Ht=e({},It,{code:"EPSG:3857",projection:At,transformation:(function(){var n=.5/(Math.PI*At.R);return Ee(n,.5,-n,.5)})()}),_e=e({},Ht,{code:"EPSG:900913"});function be(n){return document.createElementNS("http://www.w3.org/2000/svg",n)}function ae(n,r){var l="",u,m,E,B,j,it;for(u=0,E=n.length;u<E;u++){for(j=n[u],m=0,B=j.length;m<B;m++)it=j[m],l+=(m?"L":"M")+it.x+" "+it.y;l+=r?rt.svg?"z":"x":""}return l||"M0 0"}var Be=document.documentElement.style,Me="ActiveXObject"in window,dn=Me&&!document.addEventListener,Se="msLaunchUri"in navigator&&!("documentMode"in document),nn=Nt("webkit"),He=Nt("android"),$e=Nt("android 2")||Nt("android 3"),fn=parseInt(/WebKit\/([0-9]+)|$/.exec(navigator.userAgent)[1],10),pn=He&&Nt("Google")&&fn<537&&!("AudioNode"in window),V=!!window.opera,sn=!Se&&Nt("chrome"),we=Nt("gecko")&&!nn&&!V&&!Me,Ae=!sn&&Nt("safari"),wt=Nt("phantom"),Fe="OTransition"in Be,Wt=navigator.platform.indexOf("Win")===0,Kt=Me&&"transition"in Be,D="WebKitCSSMatrix"in window&&"m11"in new window.WebKitCSSMatrix&&!$e,S="MozPerspective"in Be,Y=!window.L_DISABLE_3D&&(Kt||D||S)&&!Fe&&!wt,ut=typeof orientation<"u"||Nt("mobile"),ct=ut&&nn,yt=ut&&D,Tt=!window.PointerEvent&&window.MSPointerEvent,ot=!!(window.PointerEvent||Tt),lt="ontouchstart"in window||!!window.TouchEvent,bt=!window.L_NO_TOUCH&&(lt||ot),Bt=ut&&V,U=ut&&we,st=(window.devicePixelRatio||window.screen.deviceXDPI/window.screen.logicalXDPI)>1,dt=(function(){var n=!1;try{var r=Object.defineProperty({},"passive",{get:function(){n=!0}});window.addEventListener("testPassiveEventSupport",f,r),window.removeEventListener("testPassiveEventSupport",f,r)}catch{}return n})(),mt=(function(){return!!document.createElement("canvas").getContext})(),Et=!!(document.createElementNS&&be("svg").createSVGRect),Ct=!!Et&&(function(){var n=document.createElement("div");return n.innerHTML="<svg/>",(n.firstChild&&n.firstChild.namespaceURI)==="http://www.w3.org/2000/svg"})(),Xt=!Et&&(function(){try{var n=document.createElement("div");n.innerHTML='<v:shape adj="1"/>';var r=n.firstChild;return r.style.behavior="url(#default#VML)",r&&typeof r.adj=="object"}catch{return!1}})(),ft=navigator.platform.indexOf("Mac")===0,ee=navigator.platform.indexOf("Linux")===0;function Nt(n){return navigator.userAgent.toLowerCase().indexOf(n)>=0}var rt={ie:Me,ielt9:dn,edge:Se,webkit:nn,android:He,android23:$e,androidStock:pn,opera:V,chrome:sn,gecko:we,safari:Ae,phantom:wt,opera12:Fe,win:Wt,ie3d:Kt,webkit3d:D,gecko3d:S,any3d:Y,mobile:ut,mobileWebkit:ct,mobileWebkit3d:yt,msPointer:Tt,pointer:ot,touch:bt,touchNative:lt,mobileOpera:Bt,mobileGecko:U,retina:st,passiveEvents:dt,canvas:mt,svg:Et,vml:Xt,inlineSvg:Ct,mac:ft,linux:ee},ne=rt.msPointer?"MSPointerDown":"pointerdown",Ne=rt.msPointer?"MSPointerMove":"pointermove",mn=rt.msPointer?"MSPointerUp":"pointerup",fr=rt.msPointer?"MSPointerCancel":"pointercancel",es={touchstart:ne,touchmove:Ne,touchend:mn,touchcancel:fr},vo={touchstart:ss,touchmove:is,touchend:is,touchcancel:is},ui={},pr=!1;function di(n,r,l){return r==="touchstart"&&bo(),vo[r]?(l=vo[r].bind(this,l),n.addEventListener(es[r],l,!1),l):(console.warn("wrong event specified:",r),f)}function mr(n,r,l){if(!es[r]){console.warn("wrong event specified:",r);return}n.removeEventListener(es[r],l,!1)}function xo(n){ui[n.pointerId]=n}function yo(n){ui[n.pointerId]&&(ui[n.pointerId]=n)}function ns(n){delete ui[n.pointerId]}function bo(){pr||(document.addEventListener(ne,xo,!0),document.addEventListener(Ne,yo,!0),document.addEventListener(mn,ns,!0),document.addEventListener(fr,ns,!0),pr=!0)}function is(n,r){if(r.pointerType!==(r.MSPOINTER_TYPE_MOUSE||"mouse")){r.touches=[];for(var l in ui)r.touches.push(ui[l]);r.changedTouches=[r],n(r)}}function ss(n,r){r.MSPOINTER_TYPE_TOUCH&&r.pointerType===r.MSPOINTER_TYPE_TOUCH&&je(r),is(n,r)}function Fl(n){var r={},l,u;for(u in n)l=n[u],r[u]=l&&l.bind?l.bind(n):l;return n=r,r.type="dblclick",r.detail=2,r.isTrusted=!1,r._simulated=!0,r}var Mo=200;function So(n,r){n.addEventListener("dblclick",r);var l=0,u;function m(E){if(E.detail!==1){u=E.detail;return}if(!(E.pointerType==="mouse"||E.sourceCapabilities&&!E.sourceCapabilities.firesTouchEvents)){var B=Bh(E);if(!(B.some(function(it){return it instanceof HTMLLabelElement&&it.attributes.for})&&!B.some(function(it){return it instanceof HTMLInputElement||it instanceof HTMLSelectElement}))){var j=Date.now();j-l<=Mo?(u++,u===2&&r(Fl(E))):u=1,l=j}}}return n.addEventListener("click",m),{dblclick:r,simDblclick:m}}function Bl(n,r){n.removeEventListener("dblclick",r.dblclick),n.removeEventListener("click",r.simDblclick)}var gr=Te(["transform","webkitTransform","OTransform","MozTransform","msTransform"]),rs=Te(["webkitTransition","transition","OTransition","MozTransition","msTransition"]),_r=rs==="webkitTransition"||rs==="OTransition"?rs+"End":"transitionend";function T(n){return typeof n=="string"?document.getElementById(n):n}function H(n,r){var l=n.style[r]||n.currentStyle&&n.currentStyle[r];if((!l||l==="auto")&&document.defaultView){var u=document.defaultView.getComputedStyle(n,null);l=u?u[r]:null}return l==="auto"?null:l}function Z(n,r,l){var u=document.createElement(n);return u.className=r||"",l&&l.appendChild(u),u}function W(n){var r=n.parentNode;r&&r.removeChild(n)}function K(n){for(;n.firstChild;)n.removeChild(n.firstChild)}function vt(n){var r=n.parentNode;r&&r.lastChild!==n&&r.appendChild(n)}function Ot(n){var r=n.parentNode;r&&r.firstChild!==n&&r.insertBefore(n,r.firstChild)}function Mt(n,r){if(n.classList!==void 0)return n.classList.contains(r);var l=ie(n);return l.length>0&&new RegExp("(^|\\s)"+r+"(\\s|$)").test(l)}function ht(n,r){if(n.classList!==void 0)for(var l=g(r),u=0,m=l.length;u<m;u++)n.classList.add(l[u]);else if(!Mt(n,r)){var E=ie(n);Vt(n,(E?E+" ":"")+r)}}function Pt(n,r){n.classList!==void 0?n.classList.remove(r):Vt(n,_((" "+ie(n)+" ").replace(" "+r+" "," ")))}function Vt(n,r){n.className.baseVal===void 0?n.className=r:n.className.baseVal=r}function ie(n){return n.correspondingElement&&(n=n.correspondingElement),n.className.baseVal===void 0?n.className:n.className.baseVal}function Lt(n,r){"opacity"in n.style?n.style.opacity=r:"filter"in n.style&&se(n,r)}function se(n,r){var l=!1,u="DXImageTransform.Microsoft.Alpha";try{l=n.filters.item(u)}catch{if(r===1)return}r=Math.round(r*100),l?(l.Enabled=r!==100,l.Opacity=r):n.style.filter+=" progid:"+u+"(opacity="+r+")"}function Te(n){for(var r=document.documentElement.style,l=0;l<n.length;l++)if(n[l]in r)return n[l];return!1}function pe(n,r,l){var u=r||new q(0,0);n.style[gr]=(rt.ie3d?"translate("+u.x+"px,"+u.y+"px)":"translate3d("+u.x+"px,"+u.y+"px,0)")+(l?" scale("+l+")":"")}function jt(n,r){n._leaflet_pos=r,rt.any3d?pe(n,r):(n.style.left=r.x+"px",n.style.top=r.y+"px")}function Ie(n){return n._leaflet_pos||new q(0,0)}var Ft,ze,fe;if("onselectstart"in document)Ft=function(){Gt(window,"selectstart",je)},ze=function(){Ce(window,"selectstart",je)};else{var Mn=Te(["userSelect","WebkitUserSelect","OUserSelect","MozUserSelect","msUserSelect"]);Ft=function(){if(Mn){var n=document.documentElement.style;fe=n[Mn],n[Mn]="none"}},ze=function(){Mn&&(document.documentElement.style[Mn]=fe,fe=void 0)}}function Ge(){Gt(window,"dragstart",je)}function Ri(){Ce(window,"dragstart",je)}var Sn,Fn;function ue(n){for(;n.tabIndex===-1;)n=n.parentNode;n.style&&(Oe(),Sn=n,Fn=n.style.outlineStyle,n.style.outlineStyle="none",Gt(window,"keydown",Oe))}function Oe(){Sn&&(Sn.style.outlineStyle=Fn,Sn=void 0,Fn=void 0,Ce(window,"keydown",Oe))}function gn(n){do n=n.parentNode;while((!n.offsetWidth||!n.offsetHeight)&&n!==document.body);return n}function ye(n){var r=n.getBoundingClientRect();return{x:r.width/n.offsetWidth||1,y:r.height/n.offsetHeight||1,boundingClientRect:r}}var ke={__proto__:null,TRANSFORM:gr,TRANSITION:rs,TRANSITION_END:_r,get:T,getStyle:H,create:Z,remove:W,empty:K,toFront:vt,toBack:Ot,hasClass:Mt,addClass:ht,removeClass:Pt,setClass:Vt,getClass:ie,setOpacity:Lt,testProp:Te,setTransform:pe,setPosition:jt,getPosition:Ie,get disableTextSelection(){return Ft},get enableTextSelection(){return ze},disableImageDrag:Ge,enableImageDrag:Ri,preventOutline:ue,restoreOutline:Oe,getSizedParentNode:gn,getScale:ye};function Gt(n,r,l,u){if(r&&typeof r=="object")for(var m in r)kl(n,m,r[m],l);else{r=g(r);for(var E=0,B=r.length;E<B;E++)kl(n,r[E],l,u)}return this}var wn="_leaflet_events";function Ce(n,r,l,u){if(arguments.length===1)Fh(n),delete n[wn];else if(r&&typeof r=="object")for(var m in r)Hl(n,m,r[m],l);else if(r=g(r),arguments.length===2)Fh(n,function(j){return I(r,j)!==-1});else for(var E=0,B=r.length;E<B;E++)Hl(n,r[E],l,u);return this}function Fh(n,r){for(var l in n[wn]){var u=l.split(/\d/)[0];(!r||r(u))&&Hl(n,u,null,null,l)}}var zl={mouseenter:"mouseover",mouseleave:"mouseout",wheel:!("onwheel"in window)&&"mousewheel"};function kl(n,r,l,u){var m=r+c(l)+(u?"_"+c(u):"");if(n[wn]&&n[wn][m])return this;var E=function(j){return l.call(u||n,j||window.event)},B=E;!rt.touchNative&&rt.pointer&&r.indexOf("touch")===0?E=di(n,r,E):rt.touch&&r==="dblclick"?E=So(n,E):"addEventListener"in n?r==="touchstart"||r==="touchmove"||r==="wheel"||r==="mousewheel"?n.addEventListener(zl[r]||r,E,rt.passiveEvents?{passive:!1}:!1):r==="mouseenter"||r==="mouseleave"?(E=function(j){j=j||window.event,Vl(n,j)&&B(j)},n.addEventListener(zl[r],E,!1)):n.addEventListener(r,B,!1):n.attachEvent("on"+r,E),n[wn]=n[wn]||{},n[wn][m]=E}function Hl(n,r,l,u,m){m=m||r+c(l)+(u?"_"+c(u):"");var E=n[wn]&&n[wn][m];if(!E)return this;!rt.touchNative&&rt.pointer&&r.indexOf("touch")===0?mr(n,r,E):rt.touch&&r==="dblclick"?Bl(n,E):"removeEventListener"in n?n.removeEventListener(zl[r]||r,E,!1):n.detachEvent("on"+r,E),n[wn][m]=null}function os(n){return n.stopPropagation?n.stopPropagation():n.originalEvent?n.originalEvent._stopped=!0:n.cancelBubble=!0,this}function Gl(n){return kl(n,"wheel",os),this}function vr(n){return Gt(n,"mousedown touchstart dblclick contextmenu",os),n._leaflet_disable_click=!0,this}function je(n){return n.preventDefault?n.preventDefault():n.returnValue=!1,this}function as(n){return je(n),os(n),this}function Bh(n){if(n.composedPath)return n.composedPath();for(var r=[],l=n.target;l;)r.push(l),l=l.parentNode;return r}function zh(n,r){if(!r)return new q(n.clientX,n.clientY);var l=ye(r),u=l.boundingClientRect;return new q((n.clientX-u.left)/l.x-r.clientLeft,(n.clientY-u.top)/l.y-r.clientTop)}var $f=rt.linux&&rt.chrome?window.devicePixelRatio:rt.mac?window.devicePixelRatio*3:window.devicePixelRatio>0?2*window.devicePixelRatio:1;function kh(n){return rt.edge?n.wheelDeltaY/2:n.deltaY&&n.deltaMode===0?-n.deltaY/$f:n.deltaY&&n.deltaMode===1?-n.deltaY*20:n.deltaY&&n.deltaMode===2?-n.deltaY*60:n.deltaX||n.deltaZ?0:n.wheelDelta?(n.wheelDeltaY||n.wheelDelta)/2:n.detail&&Math.abs(n.detail)<32765?-n.detail*20:n.detail?n.detail/-32765*60:0}function Vl(n,r){var l=r.relatedTarget;if(!l)return!0;try{for(;l&&l!==n;)l=l.parentNode}catch{return!1}return l!==n}var Qf={__proto__:null,on:Gt,off:Ce,stopPropagation:os,disableScrollPropagation:Gl,disableClickPropagation:vr,preventDefault:je,stop:as,getPropagationPath:Bh,getMousePosition:zh,getWheelDelta:kh,isExternalTarget:Vl,addListener:Gt,removeListener:Ce},Hh=J.extend({run:function(n,r,l,u){this.stop(),this._el=n,this._inProgress=!0,this._duration=l||.25,this._easeOutPower=1/Math.max(u||.5,.2),this._startPos=Ie(n),this._offset=r.subtract(this._startPos),this._startTime=+new Date,this.fire("start"),this._animate()},stop:function(){this._inProgress&&(this._step(!0),this._complete())},_animate:function(){this._animId=w(this._animate,this),this._step()},_step:function(n){var r=+new Date-this._startTime,l=this._duration*1e3;r<l?this._runFrame(this._easeOut(r/l),n):(this._runFrame(1),this._complete())},_runFrame:function(n,r){var l=this._startPos.add(this._offset.multiplyBy(n));r&&l._round(),jt(this._el,l),this.fire("step")},_complete:function(){A(this._animId),this._inProgress=!1,this.fire("end")},_easeOut:function(n){return 1-Math.pow(1-n,this._easeOutPower)}}),me=J.extend({options:{crs:Ht,center:void 0,zoom:void 0,minZoom:void 0,maxZoom:void 0,layers:[],maxBounds:void 0,renderer:void 0,zoomAnimation:!0,zoomAnimationThreshold:4,fadeAnimation:!0,markerZoomAnimation:!0,transform3DLimit:8388608,zoomSnap:1,zoomDelta:1,trackResize:!0},initialize:function(n,r){r=v(this,r),this._handlers=[],this._layers={},this._zoomBoundLayers={},this._sizeChanged=!0,this._initContainer(n),this._initLayout(),this._onResize=o(this._onResize,this),this._initEvents(),r.maxBounds&&this.setMaxBounds(r.maxBounds),r.zoom!==void 0&&(this._zoom=this._limitZoom(r.zoom)),r.center&&r.zoom!==void 0&&this.setView(tt(r.center),r.zoom,{reset:!0}),this.callInitHooks(),this._zoomAnimated=rs&&rt.any3d&&!rt.mobileOpera&&this.options.zoomAnimation,this._zoomAnimated&&(this._createAnimProxy(),Gt(this._proxy,_r,this._catchTransitionEnd,this)),this._addLayers(this.options.layers)},setView:function(n,r,l){if(r=r===void 0?this._zoom:this._limitZoom(r),n=this._limitCenter(tt(n),r,this.options.maxBounds),l=l||{},this._stop(),this._loaded&&!l.reset&&l!==!0){l.animate!==void 0&&(l.zoom=e({animate:l.animate},l.zoom),l.pan=e({animate:l.animate,duration:l.duration},l.pan));var u=this._zoom!==r?this._tryAnimatedZoom&&this._tryAnimatedZoom(n,r,l.zoom):this._tryAnimatedPan(n,l.pan);if(u)return clearTimeout(this._sizeTimer),this}return this._resetView(n,r,l.pan&&l.pan.noMoveStart),this},setZoom:function(n,r){return this._loaded?this.setView(this.getCenter(),n,{zoom:r}):(this._zoom=n,this)},zoomIn:function(n,r){return n=n||(rt.any3d?this.options.zoomDelta:1),this.setZoom(this._zoom+n,r)},zoomOut:function(n,r){return n=n||(rt.any3d?this.options.zoomDelta:1),this.setZoom(this._zoom-n,r)},setZoomAround:function(n,r,l){var u=this.getZoomScale(r),m=this.getSize().divideBy(2),E=n instanceof q?n:this.latLngToContainerPoint(n),B=E.subtract(m).multiplyBy(1-1/u),j=this.containerPointToLatLng(m.add(B));return this.setView(j,r,{zoom:l})},_getBoundsCenterZoom:function(n,r){r=r||{},n=n.getBounds?n.getBounds():gt(n);var l=Q(r.paddingTopLeft||r.padding||[0,0]),u=Q(r.paddingBottomRight||r.padding||[0,0]),m=this.getBoundsZoom(n,!1,l.add(u));if(m=typeof r.maxZoom=="number"?Math.min(r.maxZoom,m):m,m===1/0)return{center:n.getCenter(),zoom:m};var E=u.subtract(l).divideBy(2),B=this.project(n.getSouthWest(),m),j=this.project(n.getNorthEast(),m),it=this.unproject(B.add(j).divideBy(2).add(E),m);return{center:it,zoom:m}},fitBounds:function(n,r){if(n=gt(n),!n.isValid())throw new Error("Bounds are not valid.");var l=this._getBoundsCenterZoom(n,r);return this.setView(l.center,l.zoom,r)},fitWorld:function(n){return this.fitBounds([[-90,-180],[90,180]],n)},panTo:function(n,r){return this.setView(n,this._zoom,{pan:r})},panBy:function(n,r){if(n=Q(n).round(),r=r||{},!n.x&&!n.y)return this.fire("moveend");if(r.animate!==!0&&!this.getSize().contains(n))return this._resetView(this.unproject(this.project(this.getCenter()).add(n)),this.getZoom()),this;if(this._panAnim||(this._panAnim=new Hh,this._panAnim.on({step:this._onPanTransitionStep,end:this._onPanTransitionEnd},this)),r.noMoveStart||this.fire("movestart"),r.animate!==!1){ht(this._mapPane,"leaflet-pan-anim");var l=this._getMapPanePos().subtract(n).round();this._panAnim.run(this._mapPane,l,r.duration||.25,r.easeLinearity)}else this._rawPanBy(n),this.fire("move").fire("moveend");return this},flyTo:function(n,r,l){if(l=l||{},l.animate===!1||!rt.any3d)return this.setView(n,r,l);this._stop();var u=this.project(this.getCenter()),m=this.project(n),E=this.getSize(),B=this._zoom;n=tt(n),r=r===void 0?B:r;var j=Math.max(E.x,E.y),it=j*this.getZoomScale(B,r),pt=m.distanceTo(u)||1,Ut=1.42,qt=Ut*Ut;function he(Ve){var Oo=Ve?-1:1,Hp=Ve?it:j,Gp=it*it-j*j+Oo*qt*qt*pt*pt,Vp=2*Hp*qt*pt,tc=Gp/Vp,bu=Math.sqrt(tc*tc+1)-tc,Wp=bu<1e-9?-18:Math.log(bu);return Wp}function rn(Ve){return(Math.exp(Ve)-Math.exp(-Ve))/2}function Ye(Ve){return(Math.exp(Ve)+Math.exp(-Ve))/2}function In(Ve){return rn(Ve)/Ye(Ve)}var _n=he(0);function Es(Ve){return j*(Ye(_n)/Ye(_n+Ut*Ve))}function Fp(Ve){return j*(Ye(_n)*In(_n+Ut*Ve)-rn(_n))/qt}function Bp(Ve){return 1-Math.pow(1-Ve,1.5)}var zp=Date.now(),xu=(he(1)-_n)/Ut,kp=l.duration?1e3*l.duration:1e3*xu*.8;function yu(){var Ve=(Date.now()-zp)/kp,Oo=Bp(Ve)*xu;Ve<=1?(this._flyToFrame=w(yu,this),this._move(this.unproject(u.add(m.subtract(u).multiplyBy(Fp(Oo)/pt)),B),this.getScaleZoom(j/Es(Oo),B),{flyTo:!0})):this._move(n,r)._moveEnd(!0)}return this._moveStart(!0,l.noMoveStart),yu.call(this),this},flyToBounds:function(n,r){var l=this._getBoundsCenterZoom(n,r);return this.flyTo(l.center,l.zoom,r)},setMaxBounds:function(n){return n=gt(n),this.listens("moveend",this._panInsideMaxBounds)&&this.off("moveend",this._panInsideMaxBounds),n.isValid()?(this.options.maxBounds=n,this._loaded&&this._panInsideMaxBounds(),this.on("moveend",this._panInsideMaxBounds)):(this.options.maxBounds=null,this)},setMinZoom:function(n){var r=this.options.minZoom;return this.options.minZoom=n,this._loaded&&r!==n&&(this.fire("zoomlevelschange"),this.getZoom()<this.options.minZoom)?this.setZoom(n):this},setMaxZoom:function(n){var r=this.options.maxZoom;return this.options.maxZoom=n,this._loaded&&r!==n&&(this.fire("zoomlevelschange"),this.getZoom()>this.options.maxZoom)?this.setZoom(n):this},panInsideBounds:function(n,r){this._enforcingBounds=!0;var l=this.getCenter(),u=this._limitCenter(l,this._zoom,gt(n));return l.equals(u)||this.panTo(u,r),this._enforcingBounds=!1,this},panInside:function(n,r){r=r||{};var l=Q(r.paddingTopLeft||r.padding||[0,0]),u=Q(r.paddingBottomRight||r.padding||[0,0]),m=this.project(this.getCenter()),E=this.project(n),B=this.getPixelBounds(),j=at([B.min.add(l),B.max.subtract(u)]),it=j.getSize();if(!j.contains(E)){this._enforcingBounds=!0;var pt=E.subtract(j.getCenter()),Ut=j.extend(E).getSize().subtract(it);m.x+=pt.x<0?-Ut.x:Ut.x,m.y+=pt.y<0?-Ut.y:Ut.y,this.panTo(this.unproject(m),r),this._enforcingBounds=!1}return this},invalidateSize:function(n){if(!this._loaded)return this;n=e({animate:!1,pan:!0},n===!0?{animate:!0}:n);var r=this.getSize();this._sizeChanged=!0,this._lastCenter=null;var l=this.getSize(),u=r.divideBy(2).round(),m=l.divideBy(2).round(),E=u.subtract(m);return!E.x&&!E.y?this:(n.animate&&n.pan?this.panBy(E):(n.pan&&this._rawPanBy(E),this.fire("move"),n.debounceMoveend?(clearTimeout(this._sizeTimer),this._sizeTimer=setTimeout(o(this.fire,this,"moveend"),200)):this.fire("moveend")),this.fire("resize",{oldSize:r,newSize:l}))},stop:function(){return this.setZoom(this._limitZoom(this._zoom)),this.options.zoomSnap||this.fire("viewreset"),this._stop()},locate:function(n){if(n=this._locateOptions=e({timeout:1e4,watch:!1},n),!("geolocation"in navigator))return this._handleGeolocationError({code:0,message:"Geolocation not supported."}),this;var r=o(this._handleGeolocationResponse,this),l=o(this._handleGeolocationError,this);return n.watch?this._locationWatchId=navigator.geolocation.watchPosition(r,l,n):navigator.geolocation.getCurrentPosition(r,l,n),this},stopLocate:function(){return navigator.geolocation&&navigator.geolocation.clearWatch&&navigator.geolocation.clearWatch(this._locationWatchId),this._locateOptions&&(this._locateOptions.setView=!1),this},_handleGeolocationError:function(n){if(this._container._leaflet_id){var r=n.code,l=n.message||(r===1?"permission denied":r===2?"position unavailable":"timeout");this._locateOptions.setView&&!this._loaded&&this.fitWorld(),this.fire("locationerror",{code:r,message:"Geolocation error: "+l+"."})}},_handleGeolocationResponse:function(n){if(this._container._leaflet_id){var r=n.coords.latitude,l=n.coords.longitude,u=new Dt(r,l),m=u.toBounds(n.coords.accuracy*2),E=this._locateOptions;if(E.setView){var B=this.getBoundsZoom(m);this.setView(u,E.maxZoom?Math.min(B,E.maxZoom):B)}var j={latlng:u,bounds:m,timestamp:n.timestamp};for(var it in n.coords)typeof n.coords[it]=="number"&&(j[it]=n.coords[it]);this.fire("locationfound",j)}},addHandler:function(n,r){if(!r)return this;var l=this[n]=new r(this);return this._handlers.push(l),this.options[n]&&l.enable(),this},remove:function(){if(this._initEvents(!0),this.options.maxBounds&&this.off("moveend",this._panInsideMaxBounds),this._containerId!==this._container._leaflet_id)throw new Error("Map container is being reused by another instance");try{delete this._container._leaflet_id,delete this._containerId}catch{this._container._leaflet_id=void 0,this._containerId=void 0}this._locationWatchId!==void 0&&this.stopLocate(),this._stop(),W(this._mapPane),this._clearControlPos&&this._clearControlPos(),this._resizeRequest&&(A(this._resizeRequest),this._resizeRequest=null),this._clearHandlers(),this._loaded&&this.fire("unload");var n;for(n in this._layers)this._layers[n].remove();for(n in this._panes)W(this._panes[n]);return this._layers=[],this._panes=[],delete this._mapPane,delete this._renderer,this},createPane:function(n,r){var l="leaflet-pane"+(n?" leaflet-"+n.replace("Pane","")+"-pane":""),u=Z("div",l,r||this._mapPane);return n&&(this._panes[n]=u),u},getCenter:function(){return this._checkIfLoaded(),this._lastCenter&&!this._moved()?this._lastCenter.clone():this.layerPointToLatLng(this._getCenterLayerPoint())},getZoom:function(){return this._zoom},getBounds:function(){var n=this.getPixelBounds(),r=this.unproject(n.getBottomLeft()),l=this.unproject(n.getTopRight());return new _t(r,l)},getMinZoom:function(){return this.options.minZoom===void 0?this._layersMinZoom||0:this.options.minZoom},getMaxZoom:function(){return this.options.maxZoom===void 0?this._layersMaxZoom===void 0?1/0:this._layersMaxZoom:this.options.maxZoom},getBoundsZoom:function(n,r,l){n=gt(n),l=Q(l||[0,0]);var u=this.getZoom()||0,m=this.getMinZoom(),E=this.getMaxZoom(),B=n.getNorthWest(),j=n.getSouthEast(),it=this.getSize().subtract(l),pt=at(this.project(j,u),this.project(B,u)).getSize(),Ut=rt.any3d?this.options.zoomSnap:1,qt=it.x/pt.x,he=it.y/pt.y,rn=r?Math.max(qt,he):Math.min(qt,he);return u=this.getScaleZoom(rn,u),Ut&&(u=Math.round(u/(Ut/100))*(Ut/100),u=r?Math.ceil(u/Ut)*Ut:Math.floor(u/Ut)*Ut),Math.max(m,Math.min(E,u))},getSize:function(){return(!this._size||this._sizeChanged)&&(this._size=new q(this._container.clientWidth||0,this._container.clientHeight||0),this._sizeChanged=!1),this._size.clone()},getPixelBounds:function(n,r){var l=this._getTopLeftPoint(n,r);return new $(l,l.add(this.getSize()))},getPixelOrigin:function(){return this._checkIfLoaded(),this._pixelOrigin},getPixelWorldBounds:function(n){return this.options.crs.getProjectedBounds(n===void 0?this.getZoom():n)},getPane:function(n){return typeof n=="string"?this._panes[n]:n},getPanes:function(){return this._panes},getContainer:function(){return this._container},getZoomScale:function(n,r){var l=this.options.crs;return r=r===void 0?this._zoom:r,l.scale(n)/l.scale(r)},getScaleZoom:function(n,r){var l=this.options.crs;r=r===void 0?this._zoom:r;var u=l.zoom(n*l.scale(r));return isNaN(u)?1/0:u},project:function(n,r){return r=r===void 0?this._zoom:r,this.options.crs.latLngToPoint(tt(n),r)},unproject:function(n,r){return r=r===void 0?this._zoom:r,this.options.crs.pointToLatLng(Q(n),r)},layerPointToLatLng:function(n){var r=Q(n).add(this.getPixelOrigin());return this.unproject(r)},latLngToLayerPoint:function(n){var r=this.project(tt(n))._round();return r._subtract(this.getPixelOrigin())},wrapLatLng:function(n){return this.options.crs.wrapLatLng(tt(n))},wrapLatLngBounds:function(n){return this.options.crs.wrapLatLngBounds(gt(n))},distance:function(n,r){return this.options.crs.distance(tt(n),tt(r))},containerPointToLayerPoint:function(n){return Q(n).subtract(this._getMapPanePos())},layerPointToContainerPoint:function(n){return Q(n).add(this._getMapPanePos())},containerPointToLatLng:function(n){var r=this.containerPointToLayerPoint(Q(n));return this.layerPointToLatLng(r)},latLngToContainerPoint:function(n){return this.layerPointToContainerPoint(this.latLngToLayerPoint(tt(n)))},mouseEventToContainerPoint:function(n){return zh(n,this._container)},mouseEventToLayerPoint:function(n){return this.containerPointToLayerPoint(this.mouseEventToContainerPoint(n))},mouseEventToLatLng:function(n){return this.layerPointToLatLng(this.mouseEventToLayerPoint(n))},_initContainer:function(n){var r=this._container=T(n);if(r){if(r._leaflet_id)throw new Error("Map container is already initialized.")}else throw new Error("Map container not found.");Gt(r,"scroll",this._onScroll,this),this._containerId=c(r)},_initLayout:function(){var n=this._container;this._fadeAnimated=this.options.fadeAnimation&&rt.any3d,ht(n,"leaflet-container"+(rt.touch?" leaflet-touch":"")+(rt.retina?" leaflet-retina":"")+(rt.ielt9?" leaflet-oldie":"")+(rt.safari?" leaflet-safari":"")+(this._fadeAnimated?" leaflet-fade-anim":""));var r=H(n,"position");r!=="absolute"&&r!=="relative"&&r!=="fixed"&&r!=="sticky"&&(n.style.position="relative"),this._initPanes(),this._initControlPos&&this._initControlPos()},_initPanes:function(){var n=this._panes={};this._paneRenderers={},this._mapPane=this.createPane("mapPane",this._container),jt(this._mapPane,new q(0,0)),this.createPane("tilePane"),this.createPane("overlayPane"),this.createPane("shadowPane"),this.createPane("markerPane"),this.createPane("tooltipPane"),this.createPane("popupPane"),this.options.markerZoomAnimation||(ht(n.markerPane,"leaflet-zoom-hide"),ht(n.shadowPane,"leaflet-zoom-hide"))},_resetView:function(n,r,l){jt(this._mapPane,new q(0,0));var u=!this._loaded;this._loaded=!0,r=this._limitZoom(r),this.fire("viewprereset");var m=this._zoom!==r;this._moveStart(m,l)._move(n,r)._moveEnd(m),this.fire("viewreset"),u&&this.fire("load")},_moveStart:function(n,r){return n&&this.fire("zoomstart"),r||this.fire("movestart"),this},_move:function(n,r,l,u){r===void 0&&(r=this._zoom);var m=this._zoom!==r;return this._zoom=r,this._lastCenter=n,this._pixelOrigin=this._getNewPixelOrigin(n),u?l&&l.pinch&&this.fire("zoom",l):((m||l&&l.pinch)&&this.fire("zoom",l),this.fire("move",l)),this},_moveEnd:function(n){return n&&this.fire("zoomend"),this.fire("moveend")},_stop:function(){return A(this._flyToFrame),this._panAnim&&this._panAnim.stop(),this},_rawPanBy:function(n){jt(this._mapPane,this._getMapPanePos().subtract(n))},_getZoomSpan:function(){return this.getMaxZoom()-this.getMinZoom()},_panInsideMaxBounds:function(){this._enforcingBounds||this.panInsideBounds(this.options.maxBounds)},_checkIfLoaded:function(){if(!this._loaded)throw new Error("Set map center and zoom first.")},_initEvents:function(n){this._targets={},this._targets[c(this._container)]=this;var r=n?Ce:Gt;r(this._container,"click dblclick mousedown mouseup mouseover mouseout mousemove contextmenu keypress keydown keyup",this._handleDOMEvent,this),this.options.trackResize&&r(window,"resize",this._onResize,this),rt.any3d&&this.options.transform3DLimit&&(n?this.off:this.on).call(this,"moveend",this._onMoveEnd)},_onResize:function(){A(this._resizeRequest),this._resizeRequest=w(function(){this.invalidateSize({debounceMoveend:!0})},this)},_onScroll:function(){this._container.scrollTop=0,this._container.scrollLeft=0},_onMoveEnd:function(){var n=this._getMapPanePos();Math.max(Math.abs(n.x),Math.abs(n.y))>=this.options.transform3DLimit&&this._resetView(this.getCenter(),this.getZoom())},_findEventTargets:function(n,r){for(var l=[],u,m=r==="mouseout"||r==="mouseover",E=n.target||n.srcElement,B=!1;E;){if(u=this._targets[c(E)],u&&(r==="click"||r==="preclick")&&this._draggableMoved(u)){B=!0;break}if(u&&u.listens(r,!0)&&(m&&!Vl(E,n)||(l.push(u),m))||E===this._container)break;E=E.parentNode}return!l.length&&!B&&!m&&this.listens(r,!0)&&(l=[this]),l},_isClickDisabled:function(n){for(;n&&n!==this._container;){if(n._leaflet_disable_click)return!0;n=n.parentNode}},_handleDOMEvent:function(n){var r=n.target||n.srcElement;if(!(!this._loaded||r._leaflet_disable_events||n.type==="click"&&this._isClickDisabled(r))){var l=n.type;l==="mousedown"&&ue(r),this._fireDOMEvent(n,l)}},_mouseEvents:["click","dblclick","mouseover","mouseout","contextmenu"],_fireDOMEvent:function(n,r,l){if(n.type==="click"){var u=e({},n);u.type="preclick",this._fireDOMEvent(u,u.type,l)}var m=this._findEventTargets(n,r);if(l){for(var E=[],B=0;B<l.length;B++)l[B].listens(r,!0)&&E.push(l[B]);m=E.concat(m)}if(m.length){r==="contextmenu"&&je(n);var j=m[0],it={originalEvent:n};if(n.type!=="keypress"&&n.type!=="keydown"&&n.type!=="keyup"){var pt=j.getLatLng&&(!j._radius||j._radius<=10);it.containerPoint=pt?this.latLngToContainerPoint(j.getLatLng()):this.mouseEventToContainerPoint(n),it.layerPoint=this.containerPointToLayerPoint(it.containerPoint),it.latlng=pt?j.getLatLng():this.layerPointToLatLng(it.layerPoint)}for(B=0;B<m.length;B++)if(m[B].fire(r,it,!0),it.originalEvent._stopped||m[B].options.bubblingMouseEvents===!1&&I(this._mouseEvents,r)!==-1)return}},_draggableMoved:function(n){return n=n.dragging&&n.dragging.enabled()?n:this,n.dragging&&n.dragging.moved()||this.boxZoom&&this.boxZoom.moved()},_clearHandlers:function(){for(var n=0,r=this._handlers.length;n<r;n++)this._handlers[n].disable()},whenReady:function(n,r){return this._loaded?n.call(r||this,{target:this}):this.on("load",n,r),this},_getMapPanePos:function(){return Ie(this._mapPane)||new q(0,0)},_moved:function(){var n=this._getMapPanePos();return n&&!n.equals([0,0])},_getTopLeftPoint:function(n,r){var l=n&&r!==void 0?this._getNewPixelOrigin(n,r):this.getPixelOrigin();return l.subtract(this._getMapPanePos())},_getNewPixelOrigin:function(n,r){var l=this.getSize()._divideBy(2);return this.project(n,r)._subtract(l)._add(this._getMapPanePos())._round()},_latLngToNewLayerPoint:function(n,r,l){var u=this._getNewPixelOrigin(l,r);return this.project(n,r)._subtract(u)},_latLngBoundsToNewLayerBounds:function(n,r,l){var u=this._getNewPixelOrigin(l,r);return at([this.project(n.getSouthWest(),r)._subtract(u),this.project(n.getNorthWest(),r)._subtract(u),this.project(n.getSouthEast(),r)._subtract(u),this.project(n.getNorthEast(),r)._subtract(u)])},_getCenterLayerPoint:function(){return this.containerPointToLayerPoint(this.getSize()._divideBy(2))},_getCenterOffset:function(n){return this.latLngToLayerPoint(n).subtract(this._getCenterLayerPoint())},_limitCenter:function(n,r,l){if(!l)return n;var u=this.project(n,r),m=this.getSize().divideBy(2),E=new $(u.subtract(m),u.add(m)),B=this._getBoundsOffset(E,l,r);return Math.abs(B.x)<=1&&Math.abs(B.y)<=1?n:this.unproject(u.add(B),r)},_limitOffset:function(n,r){if(!r)return n;var l=this.getPixelBounds(),u=new $(l.min.add(n),l.max.add(n));return n.add(this._getBoundsOffset(u,r))},_getBoundsOffset:function(n,r,l){var u=at(this.project(r.getNorthEast(),l),this.project(r.getSouthWest(),l)),m=u.min.subtract(n.min),E=u.max.subtract(n.max),B=this._rebound(m.x,-E.x),j=this._rebound(m.y,-E.y);return new q(B,j)},_rebound:function(n,r){return n+r>0?Math.round(n-r)/2:Math.max(0,Math.ceil(n))-Math.max(0,Math.floor(r))},_limitZoom:function(n){var r=this.getMinZoom(),l=this.getMaxZoom(),u=rt.any3d?this.options.zoomSnap:1;return u&&(n=Math.round(n/u)*u),Math.max(r,Math.min(l,n))},_onPanTransitionStep:function(){this.fire("move")},_onPanTransitionEnd:function(){Pt(this._mapPane,"leaflet-pan-anim"),this.fire("moveend")},_tryAnimatedPan:function(n,r){var l=this._getCenterOffset(n)._trunc();return(r&&r.animate)!==!0&&!this.getSize().contains(l)?!1:(this.panBy(l,r),!0)},_createAnimProxy:function(){var n=this._proxy=Z("div","leaflet-proxy leaflet-zoom-animated");this._panes.mapPane.appendChild(n),this.on("zoomanim",function(r){var l=gr,u=this._proxy.style[l];pe(this._proxy,this.project(r.center,r.zoom),this.getZoomScale(r.zoom,1)),u===this._proxy.style[l]&&this._animatingZoom&&this._onZoomTransitionEnd()},this),this.on("load moveend",this._animMoveEnd,this),this._on("unload",this._destroyAnimProxy,this)},_destroyAnimProxy:function(){W(this._proxy),this.off("load moveend",this._animMoveEnd,this),delete this._proxy},_animMoveEnd:function(){var n=this.getCenter(),r=this.getZoom();pe(this._proxy,this.project(n,r),this.getZoomScale(r,1))},_catchTransitionEnd:function(n){this._animatingZoom&&n.propertyName.indexOf("transform")>=0&&this._onZoomTransitionEnd()},_nothingToAnimate:function(){return!this._container.getElementsByClassName("leaflet-zoom-animated").length},_tryAnimatedZoom:function(n,r,l){if(this._animatingZoom)return!0;if(l=l||{},!this._zoomAnimated||l.animate===!1||this._nothingToAnimate()||Math.abs(r-this._zoom)>this.options.zoomAnimationThreshold)return!1;var u=this.getZoomScale(r),m=this._getCenterOffset(n)._divideBy(1-1/u);return l.animate!==!0&&!this.getSize().contains(m)?!1:(w(function(){this._moveStart(!0,l.noMoveStart||!1)._animateZoom(n,r,!0)},this),!0)},_animateZoom:function(n,r,l,u){this._mapPane&&(l&&(this._animatingZoom=!0,this._animateToCenter=n,this._animateToZoom=r,ht(this._mapPane,"leaflet-zoom-anim")),this.fire("zoomanim",{center:n,zoom:r,noUpdate:u}),this._tempFireZoomEvent||(this._tempFireZoomEvent=this._zoom!==this._animateToZoom),this._move(this._animateToCenter,this._animateToZoom,void 0,!0),setTimeout(o(this._onZoomTransitionEnd,this),250))},_onZoomTransitionEnd:function(){this._animatingZoom&&(this._mapPane&&Pt(this._mapPane,"leaflet-zoom-anim"),this._animatingZoom=!1,this._move(this._animateToCenter,this._animateToZoom,void 0,!0),this._tempFireZoomEvent&&this.fire("zoom"),delete this._tempFireZoomEvent,this.fire("move"),this._moveEnd(!0))}});function tp(n,r){return new me(n,r)}var Bn=X.extend({options:{position:"topright"},initialize:function(n){v(this,n)},getPosition:function(){return this.options.position},setPosition:function(n){var r=this._map;return r&&r.removeControl(this),this.options.position=n,r&&r.addControl(this),this},getContainer:function(){return this._container},addTo:function(n){this.remove(),this._map=n;var r=this._container=this.onAdd(n),l=this.getPosition(),u=n._controlCorners[l];return ht(r,"leaflet-control"),l.indexOf("bottom")!==-1?u.insertBefore(r,u.firstChild):u.appendChild(r),this._map.on("unload",this.remove,this),this},remove:function(){return this._map?(W(this._container),this.onRemove&&this.onRemove(this._map),this._map.off("unload",this.remove,this),this._map=null,this):this},_refocusOnMap:function(n){this._map&&n&&n.screenX>0&&n.screenY>0&&this._map.getContainer().focus()}}),xr=function(n){return new Bn(n)};me.include({addControl:function(n){return n.addTo(this),this},removeControl:function(n){return n.remove(),this},_initControlPos:function(){var n=this._controlCorners={},r="leaflet-",l=this._controlContainer=Z("div",r+"control-container",this._container);function u(m,E){var B=r+m+" "+r+E;n[m+E]=Z("div",B,l)}u("top","left"),u("top","right"),u("bottom","left"),u("bottom","right")},_clearControlPos:function(){for(var n in this._controlCorners)W(this._controlCorners[n]);W(this._controlContainer),delete this._controlCorners,delete this._controlContainer}});var Gh=Bn.extend({options:{collapsed:!0,position:"topright",autoZIndex:!0,hideSingleBase:!1,sortLayers:!1,sortFunction:function(n,r,l,u){return l<u?-1:u<l?1:0}},initialize:function(n,r,l){v(this,l),this._layerControlInputs=[],this._layers=[],this._lastZIndex=0,this._handlingClick=!1,this._preventClick=!1;for(var u in n)this._addLayer(n[u],u);for(u in r)this._addLayer(r[u],u,!0)},onAdd:function(n){this._initLayout(),this._update(),this._map=n,n.on("zoomend",this._checkDisabledLayers,this);for(var r=0;r<this._layers.length;r++)this._layers[r].layer.on("add remove",this._onLayerChange,this);return this._container},addTo:function(n){return Bn.prototype.addTo.call(this,n),this._expandIfNotCollapsed()},onRemove:function(){this._map.off("zoomend",this._checkDisabledLayers,this);for(var n=0;n<this._layers.length;n++)this._layers[n].layer.off("add remove",this._onLayerChange,this)},addBaseLayer:function(n,r){return this._addLayer(n,r),this._map?this._update():this},addOverlay:function(n,r){return this._addLayer(n,r,!0),this._map?this._update():this},removeLayer:function(n){n.off("add remove",this._onLayerChange,this);var r=this._getLayer(c(n));return r&&this._layers.splice(this._layers.indexOf(r),1),this._map?this._update():this},expand:function(){ht(this._container,"leaflet-control-layers-expanded"),this._section.style.height=null;var n=this._map.getSize().y-(this._container.offsetTop+50);return n<this._section.clientHeight?(ht(this._section,"leaflet-control-layers-scrollbar"),this._section.style.height=n+"px"):Pt(this._section,"leaflet-control-layers-scrollbar"),this._checkDisabledLayers(),this},collapse:function(){return Pt(this._container,"leaflet-control-layers-expanded"),this},_initLayout:function(){var n="leaflet-control-layers",r=this._container=Z("div",n),l=this.options.collapsed;r.setAttribute("aria-haspopup",!0),vr(r),Gl(r);var u=this._section=Z("section",n+"-list");l&&(this._map.on("click",this.collapse,this),Gt(r,{mouseenter:this._expandSafely,mouseleave:this.collapse},this));var m=this._layersLink=Z("a",n+"-toggle",r);m.href="#",m.title="Layers",m.setAttribute("role","button"),Gt(m,{keydown:function(E){E.keyCode===13&&this._expandSafely()},click:function(E){je(E),this._expandSafely()}},this),l||this.expand(),this._baseLayersList=Z("div",n+"-base",u),this._separator=Z("div",n+"-separator",u),this._overlaysList=Z("div",n+"-overlays",u),r.appendChild(u)},_getLayer:function(n){for(var r=0;r<this._layers.length;r++)if(this._layers[r]&&c(this._layers[r].layer)===n)return this._layers[r]},_addLayer:function(n,r,l){this._map&&n.on("add remove",this._onLayerChange,this),this._layers.push({layer:n,name:r,overlay:l}),this.options.sortLayers&&this._layers.sort(o(function(u,m){return this.options.sortFunction(u.layer,m.layer,u.name,m.name)},this)),this.options.autoZIndex&&n.setZIndex&&(this._lastZIndex++,n.setZIndex(this._lastZIndex)),this._expandIfNotCollapsed()},_update:function(){if(!this._container)return this;K(this._baseLayersList),K(this._overlaysList),this._layerControlInputs=[];var n,r,l,u,m=0;for(l=0;l<this._layers.length;l++)u=this._layers[l],this._addItem(u),r=r||u.overlay,n=n||!u.overlay,m+=u.overlay?0:1;return this.options.hideSingleBase&&(n=n&&m>1,this._baseLayersList.style.display=n?"":"none"),this._separator.style.display=r&&n?"":"none",this},_onLayerChange:function(n){this._handlingClick||this._update();var r=this._getLayer(c(n.target)),l=r.overlay?n.type==="add"?"overlayadd":"overlayremove":n.type==="add"?"baselayerchange":null;l&&this._map.fire(l,r)},_createRadioElement:function(n,r){var l='<input type="radio" class="leaflet-control-layers-selector" name="'+n+'"'+(r?' checked="checked"':"")+"/>",u=document.createElement("div");return u.innerHTML=l,u.firstChild},_addItem:function(n){var r=document.createElement("label"),l=this._map.hasLayer(n.layer),u;n.overlay?(u=document.createElement("input"),u.type="checkbox",u.className="leaflet-control-layers-selector",u.defaultChecked=l):u=this._createRadioElement("leaflet-base-layers_"+c(this),l),this._layerControlInputs.push(u),u.layerId=c(n.layer),Gt(u,"click",this._onInputClick,this);var m=document.createElement("span");m.innerHTML=" "+n.name;var E=document.createElement("span");r.appendChild(E),E.appendChild(u),E.appendChild(m);var B=n.overlay?this._overlaysList:this._baseLayersList;return B.appendChild(r),this._checkDisabledLayers(),r},_onInputClick:function(){if(!this._preventClick){var n=this._layerControlInputs,r,l,u=[],m=[];this._handlingClick=!0;for(var E=n.length-1;E>=0;E--)r=n[E],l=this._getLayer(r.layerId).layer,r.checked?u.push(l):r.checked||m.push(l);for(E=0;E<m.length;E++)this._map.hasLayer(m[E])&&this._map.removeLayer(m[E]);for(E=0;E<u.length;E++)this._map.hasLayer(u[E])||this._map.addLayer(u[E]);this._handlingClick=!1,this._refocusOnMap()}},_checkDisabledLayers:function(){for(var n=this._layerControlInputs,r,l,u=this._map.getZoom(),m=n.length-1;m>=0;m--)r=n[m],l=this._getLayer(r.layerId).layer,r.disabled=l.options.minZoom!==void 0&&u<l.options.minZoom||l.options.maxZoom!==void 0&&u>l.options.maxZoom},_expandIfNotCollapsed:function(){return this._map&&!this.options.collapsed&&this.expand(),this},_expandSafely:function(){var n=this._section;this._preventClick=!0,Gt(n,"click",je),this.expand();var r=this;setTimeout(function(){Ce(n,"click",je),r._preventClick=!1})}}),ep=function(n,r,l){return new Gh(n,r,l)},Wl=Bn.extend({options:{position:"topleft",zoomInText:'<span aria-hidden="true">+</span>',zoomInTitle:"Zoom in",zoomOutText:'<span aria-hidden="true">&#x2212;</span>',zoomOutTitle:"Zoom out"},onAdd:function(n){var r="leaflet-control-zoom",l=Z("div",r+" leaflet-bar"),u=this.options;return this._zoomInButton=this._createButton(u.zoomInText,u.zoomInTitle,r+"-in",l,this._zoomIn),this._zoomOutButton=this._createButton(u.zoomOutText,u.zoomOutTitle,r+"-out",l,this._zoomOut),this._updateDisabled(),n.on("zoomend zoomlevelschange",this._updateDisabled,this),l},onRemove:function(n){n.off("zoomend zoomlevelschange",this._updateDisabled,this)},disable:function(){return this._disabled=!0,this._updateDisabled(),this},enable:function(){return this._disabled=!1,this._updateDisabled(),this},_zoomIn:function(n){!this._disabled&&this._map._zoom<this._map.getMaxZoom()&&this._map.zoomIn(this._map.options.zoomDelta*(n.shiftKey?3:1))},_zoomOut:function(n){!this._disabled&&this._map._zoom>this._map.getMinZoom()&&this._map.zoomOut(this._map.options.zoomDelta*(n.shiftKey?3:1))},_createButton:function(n,r,l,u,m){var E=Z("a",l,u);return E.innerHTML=n,E.href="#",E.title=r,E.setAttribute("role","button"),E.setAttribute("aria-label",r),vr(E),Gt(E,"click",as),Gt(E,"click",m,this),Gt(E,"click",this._refocusOnMap,this),E},_updateDisabled:function(){var n=this._map,r="leaflet-disabled";Pt(this._zoomInButton,r),Pt(this._zoomOutButton,r),this._zoomInButton.setAttribute("aria-disabled","false"),this._zoomOutButton.setAttribute("aria-disabled","false"),(this._disabled||n._zoom===n.getMinZoom())&&(ht(this._zoomOutButton,r),this._zoomOutButton.setAttribute("aria-disabled","true")),(this._disabled||n._zoom===n.getMaxZoom())&&(ht(this._zoomInButton,r),this._zoomInButton.setAttribute("aria-disabled","true"))}});me.mergeOptions({zoomControl:!0}),me.addInitHook(function(){this.options.zoomControl&&(this.zoomControl=new Wl,this.addControl(this.zoomControl))});var np=function(n){return new Wl(n)},Vh=Bn.extend({options:{position:"bottomleft",maxWidth:100,metric:!0,imperial:!0},onAdd:function(n){var r="leaflet-control-scale",l=Z("div",r),u=this.options;return this._addScales(u,r+"-line",l),n.on(u.updateWhenIdle?"moveend":"move",this._update,this),n.whenReady(this._update,this),l},onRemove:function(n){n.off(this.options.updateWhenIdle?"moveend":"move",this._update,this)},_addScales:function(n,r,l){n.metric&&(this._mScale=Z("div",r,l)),n.imperial&&(this._iScale=Z("div",r,l))},_update:function(){var n=this._map,r=n.getSize().y/2,l=n.distance(n.containerPointToLatLng([0,r]),n.containerPointToLatLng([this.options.maxWidth,r]));this._updateScales(l)},_updateScales:function(n){this.options.metric&&n&&this._updateMetric(n),this.options.imperial&&n&&this._updateImperial(n)},_updateMetric:function(n){var r=this._getRoundNum(n),l=r<1e3?r+" m":r/1e3+" km";this._updateScale(this._mScale,l,r/n)},_updateImperial:function(n){var r=n*3.2808399,l,u,m;r>5280?(l=r/5280,u=this._getRoundNum(l),this._updateScale(this._iScale,u+" mi",u/l)):(m=this._getRoundNum(r),this._updateScale(this._iScale,m+" ft",m/r))},_updateScale:function(n,r,l){n.style.width=Math.round(this.options.maxWidth*l)+"px",n.innerHTML=r},_getRoundNum:function(n){var r=Math.pow(10,(Math.floor(n)+"").length-1),l=n/r;return l=l>=10?10:l>=5?5:l>=3?3:l>=2?2:1,r*l}}),ip=function(n){return new Vh(n)},sp='<svg aria-hidden="true" xmlns="http://www.w3.org/2000/svg" width="12" height="8" viewBox="0 0 12 8" class="leaflet-attribution-flag"><path fill="#4C7BE1" d="M0 0h12v4H0z"/><path fill="#FFD500" d="M0 4h12v3H0z"/><path fill="#E0BC00" d="M0 7h12v1H0z"/></svg>',Xl=Bn.extend({options:{position:"bottomright",prefix:'<a href="https://leafletjs.com" title="A JavaScript library for interactive maps">'+(rt.inlineSvg?sp+" ":"")+"Leaflet</a>"},initialize:function(n){v(this,n),this._attributions={}},onAdd:function(n){n.attributionControl=this,this._container=Z("div","leaflet-control-attribution"),vr(this._container);for(var r in n._layers)n._layers[r].getAttribution&&this.addAttribution(n._layers[r].getAttribution());return this._update(),n.on("layeradd",this._addAttribution,this),this._container},onRemove:function(n){n.off("layeradd",this._addAttribution,this)},_addAttribution:function(n){n.layer.getAttribution&&(this.addAttribution(n.layer.getAttribution()),n.layer.once("remove",function(){this.removeAttribution(n.layer.getAttribution())},this))},setPrefix:function(n){return this.options.prefix=n,this._update(),this},addAttribution:function(n){return n?(this._attributions[n]||(this._attributions[n]=0),this._attributions[n]++,this._update(),this):this},removeAttribution:function(n){return n?(this._attributions[n]&&(this._attributions[n]--,this._update()),this):this},_update:function(){if(this._map){var n=[];for(var r in this._attributions)this._attributions[r]&&n.push(r);var l=[];this.options.prefix&&l.push(this.options.prefix),n.length&&l.push(n.join(", ")),this._container.innerHTML=l.join(' <span aria-hidden="true">|</span> ')}}});me.mergeOptions({attributionControl:!0}),me.addInitHook(function(){this.options.attributionControl&&new Xl().addTo(this)});var rp=function(n){return new Xl(n)};Bn.Layers=Gh,Bn.Zoom=Wl,Bn.Scale=Vh,Bn.Attribution=Xl,xr.layers=ep,xr.zoom=np,xr.scale=ip,xr.attribution=rp;var Yn=X.extend({initialize:function(n){this._map=n},enable:function(){return this._enabled?this:(this._enabled=!0,this.addHooks(),this)},disable:function(){return this._enabled?(this._enabled=!1,this.removeHooks(),this):this},enabled:function(){return!!this._enabled}});Yn.addTo=function(n,r){return n.addHandler(r,this),this};var op={Events:G},Wh=rt.touch?"touchstart mousedown":"mousedown",Li=J.extend({options:{clickTolerance:3},initialize:function(n,r,l,u){v(this,u),this._element=n,this._dragStartTarget=r||n,this._preventOutline=l},enable:function(){this._enabled||(Gt(this._dragStartTarget,Wh,this._onDown,this),this._enabled=!0)},disable:function(){this._enabled&&(Li._dragging===this&&this.finishDrag(!0),Ce(this._dragStartTarget,Wh,this._onDown,this),this._enabled=!1,this._moved=!1)},_onDown:function(n){if(this._enabled&&(this._moved=!1,!Mt(this._element,"leaflet-zoom-anim"))){if(n.touches&&n.touches.length!==1){Li._dragging===this&&this.finishDrag();return}if(!(Li._dragging||n.shiftKey||n.which!==1&&n.button!==1&&!n.touches)&&(Li._dragging=this,this._preventOutline&&ue(this._element),Ge(),Ft(),!this._moving)){this.fire("down");var r=n.touches?n.touches[0]:n,l=gn(this._element);this._startPoint=new q(r.clientX,r.clientY),this._startPos=Ie(this._element),this._parentScale=ye(l);var u=n.type==="mousedown";Gt(document,u?"mousemove":"touchmove",this._onMove,this),Gt(document,u?"mouseup":"touchend touchcancel",this._onUp,this)}}},_onMove:function(n){if(this._enabled){if(n.touches&&n.touches.length>1){this._moved=!0;return}var r=n.touches&&n.touches.length===1?n.touches[0]:n,l=new q(r.clientX,r.clientY)._subtract(this._startPoint);!l.x&&!l.y||Math.abs(l.x)+Math.abs(l.y)<this.options.clickTolerance||(l.x/=this._parentScale.x,l.y/=this._parentScale.y,je(n),this._moved||(this.fire("dragstart"),this._moved=!0,ht(document.body,"leaflet-dragging"),this._lastTarget=n.target||n.srcElement,window.SVGElementInstance&&this._lastTarget instanceof window.SVGElementInstance&&(this._lastTarget=this._lastTarget.correspondingUseElement),ht(this._lastTarget,"leaflet-drag-target")),this._newPos=this._startPos.add(l),this._moving=!0,this._lastEvent=n,this._updatePosition())}},_updatePosition:function(){var n={originalEvent:this._lastEvent};this.fire("predrag",n),jt(this._element,this._newPos),this.fire("drag",n)},_onUp:function(){this._enabled&&this.finishDrag()},finishDrag:function(n){Pt(document.body,"leaflet-dragging"),this._lastTarget&&(Pt(this._lastTarget,"leaflet-drag-target"),this._lastTarget=null),Ce(document,"mousemove touchmove",this._onMove,this),Ce(document,"mouseup touchend touchcancel",this._onUp,this),Ri(),ze();var r=this._moved&&this._moving;this._moving=!1,Li._dragging=!1,r&&this.fire("dragend",{noInertia:n,distance:this._newPos.distanceTo(this._startPos)})}});function Xh(n,r,l){var u,m=[1,4,2,8],E,B,j,it,pt,Ut,qt,he;for(E=0,Ut=n.length;E<Ut;E++)n[E]._code=ls(n[E],r);for(j=0;j<4;j++){for(qt=m[j],u=[],E=0,Ut=n.length,B=Ut-1;E<Ut;B=E++)it=n[E],pt=n[B],it._code&qt?pt._code&qt||(he=wo(pt,it,qt,r,l),he._code=ls(he,r),u.push(he)):(pt._code&qt&&(he=wo(pt,it,qt,r,l),he._code=ls(he,r),u.push(he)),u.push(it));n=u}return n}function Zh(n,r){var l,u,m,E,B,j,it,pt,Ut;if(!n||n.length===0)throw new Error("latlngs not passed");Ln(n)||(console.warn("latlngs are not flat! Only the first ring will be used"),n=n[0]);var qt=tt([0,0]),he=gt(n),rn=he.getNorthWest().distanceTo(he.getSouthWest())*he.getNorthEast().distanceTo(he.getNorthWest());rn<1700&&(qt=Zl(n));var Ye=n.length,In=[];for(l=0;l<Ye;l++){var _n=tt(n[l]);In.push(r.project(tt([_n.lat-qt.lat,_n.lng-qt.lng])))}for(j=it=pt=0,l=0,u=Ye-1;l<Ye;u=l++)m=In[l],E=In[u],B=m.y*E.x-E.y*m.x,it+=(m.x+E.x)*B,pt+=(m.y+E.y)*B,j+=B*3;j===0?Ut=In[0]:Ut=[it/j,pt/j];var Es=r.unproject(Q(Ut));return tt([Es.lat+qt.lat,Es.lng+qt.lng])}function Zl(n){for(var r=0,l=0,u=0,m=0;m<n.length;m++){var E=tt(n[m]);r+=E.lat,l+=E.lng,u++}return tt([r/u,l/u])}var ap={__proto__:null,clipPolygon:Xh,polygonCenter:Zh,centroid:Zl};function qh(n,r){if(!r||!n.length)return n.slice();var l=r*r;return n=hp(n,l),n=cp(n,l),n}function Yh(n,r,l){return Math.sqrt(yr(n,r,l,!0))}function lp(n,r,l){return yr(n,r,l)}function cp(n,r){var l=n.length,u=typeof Uint8Array<"u"?Uint8Array:Array,m=new u(l);m[0]=m[l-1]=1,ql(n,m,r,0,l-1);var E,B=[];for(E=0;E<l;E++)m[E]&&B.push(n[E]);return B}function ql(n,r,l,u,m){var E=0,B,j,it;for(j=u+1;j<=m-1;j++)it=yr(n[j],n[u],n[m],!0),it>E&&(B=j,E=it);E>l&&(r[B]=1,ql(n,r,l,u,B),ql(n,r,l,B,m))}function hp(n,r){for(var l=[n[0]],u=1,m=0,E=n.length;u<E;u++)up(n[u],n[m])>r&&(l.push(n[u]),m=u);return m<E-1&&l.push(n[E-1]),l}var Jh;function Kh(n,r,l,u,m){var E=u?Jh:ls(n,l),B=ls(r,l),j,it,pt;for(Jh=B;;){if(!(E|B))return[n,r];if(E&B)return!1;j=E||B,it=wo(n,r,j,l,m),pt=ls(it,l),j===E?(n=it,E=pt):(r=it,B=pt)}}function wo(n,r,l,u,m){var E=r.x-n.x,B=r.y-n.y,j=u.min,it=u.max,pt,Ut;return l&8?(pt=n.x+E*(it.y-n.y)/B,Ut=it.y):l&4?(pt=n.x+E*(j.y-n.y)/B,Ut=j.y):l&2?(pt=it.x,Ut=n.y+B*(it.x-n.x)/E):l&1&&(pt=j.x,Ut=n.y+B*(j.x-n.x)/E),new q(pt,Ut,m)}function ls(n,r){var l=0;return n.x<r.min.x?l|=1:n.x>r.max.x&&(l|=2),n.y<r.min.y?l|=4:n.y>r.max.y&&(l|=8),l}function up(n,r){var l=r.x-n.x,u=r.y-n.y;return l*l+u*u}function yr(n,r,l,u){var m=r.x,E=r.y,B=l.x-m,j=l.y-E,it=B*B+j*j,pt;return it>0&&(pt=((n.x-m)*B+(n.y-E)*j)/it,pt>1?(m=l.x,E=l.y):pt>0&&(m+=B*pt,E+=j*pt)),B=n.x-m,j=n.y-E,u?B*B+j*j:new q(m,E)}function Ln(n){return!y(n[0])||typeof n[0][0]!="object"&&typeof n[0][0]<"u"}function jh(n){return console.warn("Deprecated use of _flat, please use L.LineUtil.isFlat instead."),Ln(n)}function $h(n,r){var l,u,m,E,B,j,it,pt;if(!n||n.length===0)throw new Error("latlngs not passed");Ln(n)||(console.warn("latlngs are not flat! Only the first ring will be used"),n=n[0]);var Ut=tt([0,0]),qt=gt(n),he=qt.getNorthWest().distanceTo(qt.getSouthWest())*qt.getNorthEast().distanceTo(qt.getNorthWest());he<1700&&(Ut=Zl(n));var rn=n.length,Ye=[];for(l=0;l<rn;l++){var In=tt(n[l]);Ye.push(r.project(tt([In.lat-Ut.lat,In.lng-Ut.lng])))}for(l=0,u=0;l<rn-1;l++)u+=Ye[l].distanceTo(Ye[l+1])/2;if(u===0)pt=Ye[0];else for(l=0,E=0;l<rn-1;l++)if(B=Ye[l],j=Ye[l+1],m=B.distanceTo(j),E+=m,E>u){it=(E-u)/m,pt=[j.x-it*(j.x-B.x),j.y-it*(j.y-B.y)];break}var _n=r.unproject(Q(pt));return tt([_n.lat+Ut.lat,_n.lng+Ut.lng])}var dp={__proto__:null,simplify:qh,pointToSegmentDistance:Yh,closestPointOnSegment:lp,clipSegment:Kh,_getEdgeIntersection:wo,_getBitCode:ls,_sqClosestPointOnSegment:yr,isFlat:Ln,_flat:jh,polylineCenter:$h},Yl={project:function(n){return new q(n.lng,n.lat)},unproject:function(n){return new Dt(n.y,n.x)},bounds:new $([-180,-90],[180,90])},Jl={R:6378137,R_MINOR:6356752314245179e-9,bounds:new $([-2003750834279e-5,-1549657073972e-5],[2003750834279e-5,1876465623138e-5]),project:function(n){var r=Math.PI/180,l=this.R,u=n.lat*r,m=this.R_MINOR/l,E=Math.sqrt(1-m*m),B=E*Math.sin(u),j=Math.tan(Math.PI/4-u/2)/Math.pow((1-B)/(1+B),E/2);return u=-l*Math.log(Math.max(j,1e-10)),new q(n.lng*r*l,u)},unproject:function(n){for(var r=180/Math.PI,l=this.R,u=this.R_MINOR/l,m=Math.sqrt(1-u*u),E=Math.exp(-n.y/l),B=Math.PI/2-2*Math.atan(E),j=0,it=.1,pt;j<15&&Math.abs(it)>1e-7;j++)pt=m*Math.sin(B),pt=Math.pow((1-pt)/(1+pt),m/2),it=Math.PI/2-2*Math.atan(E*pt)-B,B+=it;return new Dt(B*r,n.x*r/l)}},fp={__proto__:null,LonLat:Yl,Mercator:Jl,SphericalMercator:At},pp=e({},It,{code:"EPSG:3395",projection:Jl,transformation:(function(){var n=.5/(Math.PI*Jl.R);return Ee(n,.5,-n,.5)})()}),Qh=e({},It,{code:"EPSG:4326",projection:Yl,transformation:Ee(1/180,1,-1/180,.5)}),mp=e({},St,{projection:Yl,transformation:Ee(1,0,-1,0),scale:function(n){return Math.pow(2,n)},zoom:function(n){return Math.log(n)/Math.LN2},distance:function(n,r){var l=r.lng-n.lng,u=r.lat-n.lat;return Math.sqrt(l*l+u*u)},infinite:!0});St.Earth=It,St.EPSG3395=pp,St.EPSG3857=Ht,St.EPSG900913=_e,St.EPSG4326=Qh,St.Simple=mp;var zn=J.extend({options:{pane:"overlayPane",attribution:null,bubblingMouseEvents:!0},addTo:function(n){return n.addLayer(this),this},remove:function(){return this.removeFrom(this._map||this._mapToAdd)},removeFrom:function(n){return n&&n.removeLayer(this),this},getPane:function(n){return this._map.getPane(n?this.options[n]||n:this.options.pane)},addInteractiveTarget:function(n){return this._map._targets[c(n)]=this,this},removeInteractiveTarget:function(n){return delete this._map._targets[c(n)],this},getAttribution:function(){return this.options.attribution},_layerAdd:function(n){var r=n.target;if(r.hasLayer(this)){if(this._map=r,this._zoomAnimated=r._zoomAnimated,this.getEvents){var l=this.getEvents();r.on(l,this),this.once("remove",function(){r.off(l,this)},this)}this.onAdd(r),this.fire("add"),r.fire("layeradd",{layer:this})}}});me.include({addLayer:function(n){if(!n._layerAdd)throw new Error("The provided object is not a Layer.");var r=c(n);return this._layers[r]?this:(this._layers[r]=n,n._mapToAdd=this,n.beforeAdd&&n.beforeAdd(this),this.whenReady(n._layerAdd,n),this)},removeLayer:function(n){var r=c(n);return this._layers[r]?(this._loaded&&n.onRemove(this),delete this._layers[r],this._loaded&&(this.fire("layerremove",{layer:n}),n.fire("remove")),n._map=n._mapToAdd=null,this):this},hasLayer:function(n){return c(n)in this._layers},eachLayer:function(n,r){for(var l in this._layers)n.call(r,this._layers[l]);return this},_addLayers:function(n){n=n?y(n)?n:[n]:[];for(var r=0,l=n.length;r<l;r++)this.addLayer(n[r])},_addZoomLimit:function(n){(!isNaN(n.options.maxZoom)||!isNaN(n.options.minZoom))&&(this._zoomBoundLayers[c(n)]=n,this._updateZoomLevels())},_removeZoomLimit:function(n){var r=c(n);this._zoomBoundLayers[r]&&(delete this._zoomBoundLayers[r],this._updateZoomLevels())},_updateZoomLevels:function(){var n=1/0,r=-1/0,l=this._getZoomSpan();for(var u in this._zoomBoundLayers){var m=this._zoomBoundLayers[u].options;n=m.minZoom===void 0?n:Math.min(n,m.minZoom),r=m.maxZoom===void 0?r:Math.max(r,m.maxZoom)}this._layersMaxZoom=r===-1/0?void 0:r,this._layersMinZoom=n===1/0?void 0:n,l!==this._getZoomSpan()&&this.fire("zoomlevelschange"),this.options.maxZoom===void 0&&this._layersMaxZoom&&this.getZoom()>this._layersMaxZoom&&this.setZoom(this._layersMaxZoom),this.options.minZoom===void 0&&this._layersMinZoom&&this.getZoom()<this._layersMinZoom&&this.setZoom(this._layersMinZoom)}});var bs=zn.extend({initialize:function(n,r){v(this,r),this._layers={};var l,u;if(n)for(l=0,u=n.length;l<u;l++)this.addLayer(n[l])},addLayer:function(n){var r=this.getLayerId(n);return this._layers[r]=n,this._map&&this._map.addLayer(n),this},removeLayer:function(n){var r=n in this._layers?n:this.getLayerId(n);return this._map&&this._layers[r]&&this._map.removeLayer(this._layers[r]),delete this._layers[r],this},hasLayer:function(n){var r=typeof n=="number"?n:this.getLayerId(n);return r in this._layers},clearLayers:function(){return this.eachLayer(this.removeLayer,this)},invoke:function(n){var r=Array.prototype.slice.call(arguments,1),l,u;for(l in this._layers)u=this._layers[l],u[n]&&u[n].apply(u,r);return this},onAdd:function(n){this.eachLayer(n.addLayer,n)},onRemove:function(n){this.eachLayer(n.removeLayer,n)},eachLayer:function(n,r){for(var l in this._layers)n.call(r,this._layers[l]);return this},getLayer:function(n){return this._layers[n]},getLayers:function(){var n=[];return this.eachLayer(n.push,n),n},setZIndex:function(n){return this.invoke("setZIndex",n)},getLayerId:function(n){return c(n)}}),gp=function(n,r){return new bs(n,r)},fi=bs.extend({addLayer:function(n){return this.hasLayer(n)?this:(n.addEventParent(this),bs.prototype.addLayer.call(this,n),this.fire("layeradd",{layer:n}))},removeLayer:function(n){return this.hasLayer(n)?(n in this._layers&&(n=this._layers[n]),n.removeEventParent(this),bs.prototype.removeLayer.call(this,n),this.fire("layerremove",{layer:n})):this},setStyle:function(n){return this.invoke("setStyle",n)},bringToFront:function(){return this.invoke("bringToFront")},bringToBack:function(){return this.invoke("bringToBack")},getBounds:function(){var n=new _t;for(var r in this._layers){var l=this._layers[r];n.extend(l.getBounds?l.getBounds():l.getLatLng())}return n}}),_p=function(n,r){return new fi(n,r)},Ms=X.extend({options:{popupAnchor:[0,0],tooltipAnchor:[0,0],crossOrigin:!1},initialize:function(n){v(this,n)},createIcon:function(n){return this._createIcon("icon",n)},createShadow:function(n){return this._createIcon("shadow",n)},_createIcon:function(n,r){var l=this._getIconUrl(n);if(!l){if(n==="icon")throw new Error("iconUrl not set in Icon options (see the docs).");return null}var u=this._createImg(l,r&&r.tagName==="IMG"?r:null);return this._setIconStyles(u,n),(this.options.crossOrigin||this.options.crossOrigin==="")&&(u.crossOrigin=this.options.crossOrigin===!0?"":this.options.crossOrigin),u},_setIconStyles:function(n,r){var l=this.options,u=l[r+"Size"];typeof u=="number"&&(u=[u,u]);var m=Q(u),E=Q(r==="shadow"&&l.shadowAnchor||l.iconAnchor||m&&m.divideBy(2,!0));n.className="leaflet-marker-"+r+" "+(l.className||""),E&&(n.style.marginLeft=-E.x+"px",n.style.marginTop=-E.y+"px"),m&&(n.style.width=m.x+"px",n.style.height=m.y+"px")},_createImg:function(n,r){return r=r||document.createElement("img"),r.src=n,r},_getIconUrl:function(n){return rt.retina&&this.options[n+"RetinaUrl"]||this.options[n+"Url"]}});function vp(n){return new Ms(n)}var br=Ms.extend({options:{iconUrl:"marker-icon.png",iconRetinaUrl:"marker-icon-2x.png",shadowUrl:"marker-shadow.png",iconSize:[25,41],iconAnchor:[12,41],popupAnchor:[1,-34],tooltipAnchor:[16,-28],shadowSize:[41,41]},_getIconUrl:function(n){return typeof br.imagePath!="string"&&(br.imagePath=this._detectIconPath()),(this.options.imagePath||br.imagePath)+Ms.prototype._getIconUrl.call(this,n)},_stripUrl:function(n){var r=function(l,u,m){var E=u.exec(l);return E&&E[m]};return n=r(n,/^url\((['"])?(.+)\1\)$/,2),n&&r(n,/^(.*)marker-icon\.png$/,1)},_detectIconPath:function(){var n=Z("div","leaflet-default-icon-path",document.body),r=H(n,"background-image")||H(n,"backgroundImage");if(document.body.removeChild(n),r=this._stripUrl(r),r)return r;var l=document.querySelector('link[href$="leaflet.css"]');return l?l.href.substring(0,l.href.length-11-1):""}}),tu=Yn.extend({initialize:function(n){this._marker=n},addHooks:function(){var n=this._marker._icon;this._draggable||(this._draggable=new Li(n,n,!0)),this._draggable.on({dragstart:this._onDragStart,predrag:this._onPreDrag,drag:this._onDrag,dragend:this._onDragEnd},this).enable(),ht(n,"leaflet-marker-draggable")},removeHooks:function(){this._draggable.off({dragstart:this._onDragStart,predrag:this._onPreDrag,drag:this._onDrag,dragend:this._onDragEnd},this).disable(),this._marker._icon&&Pt(this._marker._icon,"leaflet-marker-draggable")},moved:function(){return this._draggable&&this._draggable._moved},_adjustPan:function(n){var r=this._marker,l=r._map,u=this._marker.options.autoPanSpeed,m=this._marker.options.autoPanPadding,E=Ie(r._icon),B=l.getPixelBounds(),j=l.getPixelOrigin(),it=at(B.min._subtract(j).add(m),B.max._subtract(j).subtract(m));if(!it.contains(E)){var pt=Q((Math.max(it.max.x,E.x)-it.max.x)/(B.max.x-it.max.x)-(Math.min(it.min.x,E.x)-it.min.x)/(B.min.x-it.min.x),(Math.max(it.max.y,E.y)-it.max.y)/(B.max.y-it.max.y)-(Math.min(it.min.y,E.y)-it.min.y)/(B.min.y-it.min.y)).multiplyBy(u);l.panBy(pt,{animate:!1}),this._draggable._newPos._add(pt),this._draggable._startPos._add(pt),jt(r._icon,this._draggable._newPos),this._onDrag(n),this._panRequest=w(this._adjustPan.bind(this,n))}},_onDragStart:function(){this._oldLatLng=this._marker.getLatLng(),this._marker.closePopup&&this._marker.closePopup(),this._marker.fire("movestart").fire("dragstart")},_onPreDrag:function(n){this._marker.options.autoPan&&(A(this._panRequest),this._panRequest=w(this._adjustPan.bind(this,n)))},_onDrag:function(n){var r=this._marker,l=r._shadow,u=Ie(r._icon),m=r._map.layerPointToLatLng(u);l&&jt(l,u),r._latlng=m,n.latlng=m,n.oldLatLng=this._oldLatLng,r.fire("move",n).fire("drag",n)},_onDragEnd:function(n){A(this._panRequest),delete this._oldLatLng,this._marker.fire("moveend").fire("dragend",n)}}),To=zn.extend({options:{icon:new br,interactive:!0,keyboard:!0,title:"",alt:"Marker",zIndexOffset:0,opacity:1,riseOnHover:!1,riseOffset:250,pane:"markerPane",shadowPane:"shadowPane",bubblingMouseEvents:!1,autoPanOnFocus:!0,draggable:!1,autoPan:!1,autoPanPadding:[50,50],autoPanSpeed:10},initialize:function(n,r){v(this,r),this._latlng=tt(n)},onAdd:function(n){this._zoomAnimated=this._zoomAnimated&&n.options.markerZoomAnimation,this._zoomAnimated&&n.on("zoomanim",this._animateZoom,this),this._initIcon(),this.update()},onRemove:function(n){this.dragging&&this.dragging.enabled()&&(this.options.draggable=!0,this.dragging.removeHooks()),delete this.dragging,this._zoomAnimated&&n.off("zoomanim",this._animateZoom,this),this._removeIcon(),this._removeShadow()},getEvents:function(){return{zoom:this.update,viewreset:this.update}},getLatLng:function(){return this._latlng},setLatLng:function(n){var r=this._latlng;return this._latlng=tt(n),this.update(),this.fire("move",{oldLatLng:r,latlng:this._latlng})},setZIndexOffset:function(n){return this.options.zIndexOffset=n,this.update()},getIcon:function(){return this.options.icon},setIcon:function(n){return this.options.icon=n,this._map&&(this._initIcon(),this.update()),this._popup&&this.bindPopup(this._popup,this._popup.options),this},getElement:function(){return this._icon},update:function(){if(this._icon&&this._map){var n=this._map.latLngToLayerPoint(this._latlng).round();this._setPos(n)}return this},_initIcon:function(){var n=this.options,r="leaflet-zoom-"+(this._zoomAnimated?"animated":"hide"),l=n.icon.createIcon(this._icon),u=!1;l!==this._icon&&(this._icon&&this._removeIcon(),u=!0,n.title&&(l.title=n.title),l.tagName==="IMG"&&(l.alt=n.alt||"")),ht(l,r),n.keyboard&&(l.tabIndex="0",l.setAttribute("role","button")),this._icon=l,n.riseOnHover&&this.on({mouseover:this._bringToFront,mouseout:this._resetZIndex}),this.options.autoPanOnFocus&&Gt(l,"focus",this._panOnFocus,this);var m=n.icon.createShadow(this._shadow),E=!1;m!==this._shadow&&(this._removeShadow(),E=!0),m&&(ht(m,r),m.alt=""),this._shadow=m,n.opacity<1&&this._updateOpacity(),u&&this.getPane().appendChild(this._icon),this._initInteraction(),m&&E&&this.getPane(n.shadowPane).appendChild(this._shadow)},_removeIcon:function(){this.options.riseOnHover&&this.off({mouseover:this._bringToFront,mouseout:this._resetZIndex}),this.options.autoPanOnFocus&&Ce(this._icon,"focus",this._panOnFocus,this),W(this._icon),this.removeInteractiveTarget(this._icon),this._icon=null},_removeShadow:function(){this._shadow&&W(this._shadow),this._shadow=null},_setPos:function(n){this._icon&&jt(this._icon,n),this._shadow&&jt(this._shadow,n),this._zIndex=n.y+this.options.zIndexOffset,this._resetZIndex()},_updateZIndex:function(n){this._icon&&(this._icon.style.zIndex=this._zIndex+n)},_animateZoom:function(n){var r=this._map._latLngToNewLayerPoint(this._latlng,n.zoom,n.center).round();this._setPos(r)},_initInteraction:function(){if(this.options.interactive&&(ht(this._icon,"leaflet-interactive"),this.addInteractiveTarget(this._icon),tu)){var n=this.options.draggable;this.dragging&&(n=this.dragging.enabled(),this.dragging.disable()),this.dragging=new tu(this),n&&this.dragging.enable()}},setOpacity:function(n){return this.options.opacity=n,this._map&&this._updateOpacity(),this},_updateOpacity:function(){var n=this.options.opacity;this._icon&&Lt(this._icon,n),this._shadow&&Lt(this._shadow,n)},_bringToFront:function(){this._updateZIndex(this.options.riseOffset)},_resetZIndex:function(){this._updateZIndex(0)},_panOnFocus:function(){var n=this._map;if(n){var r=this.options.icon.options,l=r.iconSize?Q(r.iconSize):Q(0,0),u=r.iconAnchor?Q(r.iconAnchor):Q(0,0);n.panInside(this._latlng,{paddingTopLeft:u,paddingBottomRight:l.subtract(u)})}},_getPopupAnchor:function(){return this.options.icon.options.popupAnchor},_getTooltipAnchor:function(){return this.options.icon.options.tooltipAnchor}});function xp(n,r){return new To(n,r)}var Ii=zn.extend({options:{stroke:!0,color:"#3388ff",weight:3,opacity:1,lineCap:"round",lineJoin:"round",dashArray:null,dashOffset:null,fill:!1,fillColor:null,fillOpacity:.2,fillRule:"evenodd",interactive:!0,bubblingMouseEvents:!0},beforeAdd:function(n){this._renderer=n.getRenderer(this)},onAdd:function(){this._renderer._initPath(this),this._reset(),this._renderer._addPath(this)},onRemove:function(){this._renderer._removePath(this)},redraw:function(){return this._map&&this._renderer._updatePath(this),this},setStyle:function(n){return v(this,n),this._renderer&&(this._renderer._updateStyle(this),this.options.stroke&&n&&Object.prototype.hasOwnProperty.call(n,"weight")&&this._updateBounds()),this},bringToFront:function(){return this._renderer&&this._renderer._bringToFront(this),this},bringToBack:function(){return this._renderer&&this._renderer._bringToBack(this),this},getElement:function(){return this._path},_reset:function(){this._project(),this._update()},_clickTolerance:function(){return(this.options.stroke?this.options.weight/2:0)+(this._renderer.options.tolerance||0)}}),Eo=Ii.extend({options:{fill:!0,radius:10},initialize:function(n,r){v(this,r),this._latlng=tt(n),this._radius=this.options.radius},setLatLng:function(n){var r=this._latlng;return this._latlng=tt(n),this.redraw(),this.fire("move",{oldLatLng:r,latlng:this._latlng})},getLatLng:function(){return this._latlng},setRadius:function(n){return this.options.radius=this._radius=n,this.redraw()},getRadius:function(){return this._radius},setStyle:function(n){var r=n&&n.radius||this._radius;return Ii.prototype.setStyle.call(this,n),this.setRadius(r),this},_project:function(){this._point=this._map.latLngToLayerPoint(this._latlng),this._updateBounds()},_updateBounds:function(){var n=this._radius,r=this._radiusY||n,l=this._clickTolerance(),u=[n+l,r+l];this._pxBounds=new $(this._point.subtract(u),this._point.add(u))},_update:function(){this._map&&this._updatePath()},_updatePath:function(){this._renderer._updateCircle(this)},_empty:function(){return this._radius&&!this._renderer._bounds.intersects(this._pxBounds)},_containsPoint:function(n){return n.distanceTo(this._point)<=this._radius+this._clickTolerance()}});function yp(n,r){return new Eo(n,r)}var Kl=Eo.extend({initialize:function(n,r,l){if(typeof r=="number"&&(r=e({},l,{radius:r})),v(this,r),this._latlng=tt(n),isNaN(this.options.radius))throw new Error("Circle radius cannot be NaN");this._mRadius=this.options.radius},setRadius:function(n){return this._mRadius=n,this.redraw()},getRadius:function(){return this._mRadius},getBounds:function(){var n=[this._radius,this._radiusY||this._radius];return new _t(this._map.layerPointToLatLng(this._point.subtract(n)),this._map.layerPointToLatLng(this._point.add(n)))},setStyle:Ii.prototype.setStyle,_project:function(){var n=this._latlng.lng,r=this._latlng.lat,l=this._map,u=l.options.crs;if(u.distance===It.distance){var m=Math.PI/180,E=this._mRadius/It.R/m,B=l.project([r+E,n]),j=l.project([r-E,n]),it=B.add(j).divideBy(2),pt=l.unproject(it).lat,Ut=Math.acos((Math.cos(E*m)-Math.sin(r*m)*Math.sin(pt*m))/(Math.cos(r*m)*Math.cos(pt*m)))/m;(isNaN(Ut)||Ut===0)&&(Ut=E/Math.cos(Math.PI/180*r)),this._point=it.subtract(l.getPixelOrigin()),this._radius=isNaN(Ut)?0:it.x-l.project([pt,n-Ut]).x,this._radiusY=it.y-B.y}else{var qt=u.unproject(u.project(this._latlng).subtract([this._mRadius,0]));this._point=l.latLngToLayerPoint(this._latlng),this._radius=this._point.x-l.latLngToLayerPoint(qt).x}this._updateBounds()}});function bp(n,r,l){return new Kl(n,r,l)}var pi=Ii.extend({options:{smoothFactor:1,noClip:!1},initialize:function(n,r){v(this,r),this._setLatLngs(n)},getLatLngs:function(){return this._latlngs},setLatLngs:function(n){return this._setLatLngs(n),this.redraw()},isEmpty:function(){return!this._latlngs.length},closestLayerPoint:function(n){for(var r=1/0,l=null,u=yr,m,E,B=0,j=this._parts.length;B<j;B++)for(var it=this._parts[B],pt=1,Ut=it.length;pt<Ut;pt++){m=it[pt-1],E=it[pt];var qt=u(n,m,E,!0);qt<r&&(r=qt,l=u(n,m,E))}return l&&(l.distance=Math.sqrt(r)),l},getCenter:function(){if(!this._map)throw new Error("Must add layer to map before using getCenter()");return $h(this._defaultShape(),this._map.options.crs)},getBounds:function(){return this._bounds},addLatLng:function(n,r){return r=r||this._defaultShape(),n=tt(n),r.push(n),this._bounds.extend(n),this.redraw()},_setLatLngs:function(n){this._bounds=new _t,this._latlngs=this._convertLatLngs(n)},_defaultShape:function(){return Ln(this._latlngs)?this._latlngs:this._latlngs[0]},_convertLatLngs:function(n){for(var r=[],l=Ln(n),u=0,m=n.length;u<m;u++)l?(r[u]=tt(n[u]),this._bounds.extend(r[u])):r[u]=this._convertLatLngs(n[u]);return r},_project:function(){var n=new $;this._rings=[],this._projectLatlngs(this._latlngs,this._rings,n),this._bounds.isValid()&&n.isValid()&&(this._rawPxBounds=n,this._updateBounds())},_updateBounds:function(){var n=this._clickTolerance(),r=new q(n,n);this._rawPxBounds&&(this._pxBounds=new $([this._rawPxBounds.min.subtract(r),this._rawPxBounds.max.add(r)]))},_projectLatlngs:function(n,r,l){var u=n[0]instanceof Dt,m=n.length,E,B;if(u){for(B=[],E=0;E<m;E++)B[E]=this._map.latLngToLayerPoint(n[E]),l.extend(B[E]);r.push(B)}else for(E=0;E<m;E++)this._projectLatlngs(n[E],r,l)},_clipPoints:function(){var n=this._renderer._bounds;if(this._parts=[],!(!this._pxBounds||!this._pxBounds.intersects(n))){if(this.options.noClip){this._parts=this._rings;return}var r=this._parts,l,u,m,E,B,j,it;for(l=0,m=0,E=this._rings.length;l<E;l++)for(it=this._rings[l],u=0,B=it.length;u<B-1;u++)j=Kh(it[u],it[u+1],n,u,!0),j&&(r[m]=r[m]||[],r[m].push(j[0]),(j[1]!==it[u+1]||u===B-2)&&(r[m].push(j[1]),m++))}},_simplifyPoints:function(){for(var n=this._parts,r=this.options.smoothFactor,l=0,u=n.length;l<u;l++)n[l]=qh(n[l],r)},_update:function(){this._map&&(this._clipPoints(),this._simplifyPoints(),this._updatePath())},_updatePath:function(){this._renderer._updatePoly(this)},_containsPoint:function(n,r){var l,u,m,E,B,j,it=this._clickTolerance();if(!this._pxBounds||!this._pxBounds.contains(n))return!1;for(l=0,E=this._parts.length;l<E;l++)for(j=this._parts[l],u=0,B=j.length,m=B-1;u<B;m=u++)if(!(!r&&u===0)&&Yh(n,j[m],j[u])<=it)return!0;return!1}});function Mp(n,r){return new pi(n,r)}pi._flat=jh;var Ss=pi.extend({options:{fill:!0},isEmpty:function(){return!this._latlngs.length||!this._latlngs[0].length},getCenter:function(){if(!this._map)throw new Error("Must add layer to map before using getCenter()");return Zh(this._defaultShape(),this._map.options.crs)},_convertLatLngs:function(n){var r=pi.prototype._convertLatLngs.call(this,n),l=r.length;return l>=2&&r[0]instanceof Dt&&r[0].equals(r[l-1])&&r.pop(),r},_setLatLngs:function(n){pi.prototype._setLatLngs.call(this,n),Ln(this._latlngs)&&(this._latlngs=[this._latlngs])},_defaultShape:function(){return Ln(this._latlngs[0])?this._latlngs[0]:this._latlngs[0][0]},_clipPoints:function(){var n=this._renderer._bounds,r=this.options.weight,l=new q(r,r);if(n=new $(n.min.subtract(l),n.max.add(l)),this._parts=[],!(!this._pxBounds||!this._pxBounds.intersects(n))){if(this.options.noClip){this._parts=this._rings;return}for(var u=0,m=this._rings.length,E;u<m;u++)E=Xh(this._rings[u],n,!0),E.length&&this._parts.push(E)}},_updatePath:function(){this._renderer._updatePoly(this,!0)},_containsPoint:function(n){var r=!1,l,u,m,E,B,j,it,pt;if(!this._pxBounds||!this._pxBounds.contains(n))return!1;for(E=0,it=this._parts.length;E<it;E++)for(l=this._parts[E],B=0,pt=l.length,j=pt-1;B<pt;j=B++)u=l[B],m=l[j],u.y>n.y!=m.y>n.y&&n.x<(m.x-u.x)*(n.y-u.y)/(m.y-u.y)+u.x&&(r=!r);return r||pi.prototype._containsPoint.call(this,n,!0)}});function Sp(n,r){return new Ss(n,r)}var mi=fi.extend({initialize:function(n,r){v(this,r),this._layers={},n&&this.addData(n)},addData:function(n){var r=y(n)?n:n.features,l,u,m;if(r){for(l=0,u=r.length;l<u;l++)m=r[l],(m.geometries||m.geometry||m.features||m.coordinates)&&this.addData(m);return this}var E=this.options;if(E.filter&&!E.filter(n))return this;var B=Ao(n,E);return B?(B.feature=Ro(n),B.defaultOptions=B.options,this.resetStyle(B),E.onEachFeature&&E.onEachFeature(n,B),this.addLayer(B)):this},resetStyle:function(n){return n===void 0?this.eachLayer(this.resetStyle,this):(n.options=e({},n.defaultOptions),this._setLayerStyle(n,this.options.style),this)},setStyle:function(n){return this.eachLayer(function(r){this._setLayerStyle(r,n)},this)},_setLayerStyle:function(n,r){n.setStyle&&(typeof r=="function"&&(r=r(n.feature)),n.setStyle(r))}});function Ao(n,r){var l=n.type==="Feature"?n.geometry:n,u=l?l.coordinates:null,m=[],E=r&&r.pointToLayer,B=r&&r.coordsToLatLng||jl,j,it,pt,Ut;if(!u&&!l)return null;switch(l.type){case"Point":return j=B(u),eu(E,n,j,r);case"MultiPoint":for(pt=0,Ut=u.length;pt<Ut;pt++)j=B(u[pt]),m.push(eu(E,n,j,r));return new fi(m);case"LineString":case"MultiLineString":return it=Co(u,l.type==="LineString"?0:1,B),new pi(it,r);case"Polygon":case"MultiPolygon":return it=Co(u,l.type==="Polygon"?1:2,B),new Ss(it,r);case"GeometryCollection":for(pt=0,Ut=l.geometries.length;pt<Ut;pt++){var qt=Ao({geometry:l.geometries[pt],type:"Feature",properties:n.properties},r);qt&&m.push(qt)}return new fi(m);case"FeatureCollection":for(pt=0,Ut=l.features.length;pt<Ut;pt++){var he=Ao(l.features[pt],r);he&&m.push(he)}return new fi(m);default:throw new Error("Invalid GeoJSON object.")}}function eu(n,r,l,u){return n?n(r,l):new To(l,u&&u.markersInheritOptions&&u)}function jl(n){return new Dt(n[1],n[0],n[2])}function Co(n,r,l){for(var u=[],m=0,E=n.length,B;m<E;m++)B=r?Co(n[m],r-1,l):(l||jl)(n[m]),u.push(B);return u}function $l(n,r){return n=tt(n),n.alt!==void 0?[p(n.lng,r),p(n.lat,r),p(n.alt,r)]:[p(n.lng,r),p(n.lat,r)]}function Po(n,r,l,u){for(var m=[],E=0,B=n.length;E<B;E++)m.push(r?Po(n[E],Ln(n[E])?0:r-1,l,u):$l(n[E],u));return!r&&l&&m.length>0&&m.push(m[0].slice()),m}function ws(n,r){return n.feature?e({},n.feature,{geometry:r}):Ro(r)}function Ro(n){return n.type==="Feature"||n.type==="FeatureCollection"?n:{type:"Feature",properties:{},geometry:n}}var Ql={toGeoJSON:function(n){return ws(this,{type:"Point",coordinates:$l(this.getLatLng(),n)})}};To.include(Ql),Kl.include(Ql),Eo.include(Ql),pi.include({toGeoJSON:function(n){var r=!Ln(this._latlngs),l=Po(this._latlngs,r?1:0,!1,n);return ws(this,{type:(r?"Multi":"")+"LineString",coordinates:l})}}),Ss.include({toGeoJSON:function(n){var r=!Ln(this._latlngs),l=r&&!Ln(this._latlngs[0]),u=Po(this._latlngs,l?2:r?1:0,!0,n);return r||(u=[u]),ws(this,{type:(l?"Multi":"")+"Polygon",coordinates:u})}}),bs.include({toMultiPoint:function(n){var r=[];return this.eachLayer(function(l){r.push(l.toGeoJSON(n).geometry.coordinates)}),ws(this,{type:"MultiPoint",coordinates:r})},toGeoJSON:function(n){var r=this.feature&&this.feature.geometry&&this.feature.geometry.type;if(r==="MultiPoint")return this.toMultiPoint(n);var l=r==="GeometryCollection",u=[];return this.eachLayer(function(m){if(m.toGeoJSON){var E=m.toGeoJSON(n);if(l)u.push(E.geometry);else{var B=Ro(E);B.type==="FeatureCollection"?u.push.apply(u,B.features):u.push(B)}}}),l?ws(this,{geometries:u,type:"GeometryCollection"}):{type:"FeatureCollection",features:u}}});function nu(n,r){return new mi(n,r)}var wp=nu,Lo=zn.extend({options:{opacity:1,alt:"",interactive:!1,crossOrigin:!1,errorOverlayUrl:"",zIndex:1,className:""},initialize:function(n,r,l){this._url=n,this._bounds=gt(r),v(this,l)},onAdd:function(){this._image||(this._initImage(),this.options.opacity<1&&this._updateOpacity()),this.options.interactive&&(ht(this._image,"leaflet-interactive"),this.addInteractiveTarget(this._image)),this.getPane().appendChild(this._image),this._reset()},onRemove:function(){W(this._image),this.options.interactive&&this.removeInteractiveTarget(this._image)},setOpacity:function(n){return this.options.opacity=n,this._image&&this._updateOpacity(),this},setStyle:function(n){return n.opacity&&this.setOpacity(n.opacity),this},bringToFront:function(){return this._map&&vt(this._image),this},bringToBack:function(){return this._map&&Ot(this._image),this},setUrl:function(n){return this._url=n,this._image&&(this._image.src=n),this},setBounds:function(n){return this._bounds=gt(n),this._map&&this._reset(),this},getEvents:function(){var n={zoom:this._reset,viewreset:this._reset};return this._zoomAnimated&&(n.zoomanim=this._animateZoom),n},setZIndex:function(n){return this.options.zIndex=n,this._updateZIndex(),this},getBounds:function(){return this._bounds},getElement:function(){return this._image},_initImage:function(){var n=this._url.tagName==="IMG",r=this._image=n?this._url:Z("img");if(ht(r,"leaflet-image-layer"),this._zoomAnimated&&ht(r,"leaflet-zoom-animated"),this.options.className&&ht(r,this.options.className),r.onselectstart=f,r.onmousemove=f,r.onload=o(this.fire,this,"load"),r.onerror=o(this._overlayOnError,this,"error"),(this.options.crossOrigin||this.options.crossOrigin==="")&&(r.crossOrigin=this.options.crossOrigin===!0?"":this.options.crossOrigin),this.options.zIndex&&this._updateZIndex(),n){this._url=r.src;return}r.src=this._url,r.alt=this.options.alt},_animateZoom:function(n){var r=this._map.getZoomScale(n.zoom),l=this._map._latLngBoundsToNewLayerBounds(this._bounds,n.zoom,n.center).min;pe(this._image,l,r)},_reset:function(){var n=this._image,r=new $(this._map.latLngToLayerPoint(this._bounds.getNorthWest()),this._map.latLngToLayerPoint(this._bounds.getSouthEast())),l=r.getSize();jt(n,r.min),n.style.width=l.x+"px",n.style.height=l.y+"px"},_updateOpacity:function(){Lt(this._image,this.options.opacity)},_updateZIndex:function(){this._image&&this.options.zIndex!==void 0&&this.options.zIndex!==null&&(this._image.style.zIndex=this.options.zIndex)},_overlayOnError:function(){this.fire("error");var n=this.options.errorOverlayUrl;n&&this._url!==n&&(this._url=n,this._image.src=n)},getCenter:function(){return this._bounds.getCenter()}}),Tp=function(n,r,l){return new Lo(n,r,l)},iu=Lo.extend({options:{autoplay:!0,loop:!0,keepAspectRatio:!0,muted:!1,playsInline:!0},_initImage:function(){var n=this._url.tagName==="VIDEO",r=this._image=n?this._url:Z("video");if(ht(r,"leaflet-image-layer"),this._zoomAnimated&&ht(r,"leaflet-zoom-animated"),this.options.className&&ht(r,this.options.className),r.onselectstart=f,r.onmousemove=f,r.onloadeddata=o(this.fire,this,"load"),n){for(var l=r.getElementsByTagName("source"),u=[],m=0;m<l.length;m++)u.push(l[m].src);this._url=l.length>0?u:[r.src];return}y(this._url)||(this._url=[this._url]),!this.options.keepAspectRatio&&Object.prototype.hasOwnProperty.call(r.style,"objectFit")&&(r.style.objectFit="fill"),r.autoplay=!!this.options.autoplay,r.loop=!!this.options.loop,r.muted=!!this.options.muted,r.playsInline=!!this.options.playsInline;for(var E=0;E<this._url.length;E++){var B=Z("source");B.src=this._url[E],r.appendChild(B)}}});function Ep(n,r,l){return new iu(n,r,l)}var su=Lo.extend({_initImage:function(){var n=this._image=this._url;ht(n,"leaflet-image-layer"),this._zoomAnimated&&ht(n,"leaflet-zoom-animated"),this.options.className&&ht(n,this.options.className),n.onselectstart=f,n.onmousemove=f}});function Ap(n,r,l){return new su(n,r,l)}var Jn=zn.extend({options:{interactive:!1,offset:[0,0],className:"",pane:void 0,content:""},initialize:function(n,r){n&&(n instanceof Dt||y(n))?(this._latlng=tt(n),v(this,r)):(v(this,n),this._source=r),this.options.content&&(this._content=this.options.content)},openOn:function(n){return n=arguments.length?n:this._source._map,n.hasLayer(this)||n.addLayer(this),this},close:function(){return this._map&&this._map.removeLayer(this),this},toggle:function(n){return this._map?this.close():(arguments.length?this._source=n:n=this._source,this._prepareOpen(),this.openOn(n._map)),this},onAdd:function(n){this._zoomAnimated=n._zoomAnimated,this._container||this._initLayout(),n._fadeAnimated&&Lt(this._container,0),clearTimeout(this._removeTimeout),this.getPane().appendChild(this._container),this.update(),n._fadeAnimated&&Lt(this._container,1),this.bringToFront(),this.options.interactive&&(ht(this._container,"leaflet-interactive"),this.addInteractiveTarget(this._container))},onRemove:function(n){n._fadeAnimated?(Lt(this._container,0),this._removeTimeout=setTimeout(o(W,void 0,this._container),200)):W(this._container),this.options.interactive&&(Pt(this._container,"leaflet-interactive"),this.removeInteractiveTarget(this._container))},getLatLng:function(){return this._latlng},setLatLng:function(n){return this._latlng=tt(n),this._map&&(this._updatePosition(),this._adjustPan()),this},getContent:function(){return this._content},setContent:function(n){return this._content=n,this.update(),this},getElement:function(){return this._container},update:function(){this._map&&(this._container.style.visibility="hidden",this._updateContent(),this._updateLayout(),this._updatePosition(),this._container.style.visibility="",this._adjustPan())},getEvents:function(){var n={zoom:this._updatePosition,viewreset:this._updatePosition};return this._zoomAnimated&&(n.zoomanim=this._animateZoom),n},isOpen:function(){return!!this._map&&this._map.hasLayer(this)},bringToFront:function(){return this._map&&vt(this._container),this},bringToBack:function(){return this._map&&Ot(this._container),this},_prepareOpen:function(n){var r=this._source;if(!r._map)return!1;if(r instanceof fi){r=null;var l=this._source._layers;for(var u in l)if(l[u]._map){r=l[u];break}if(!r)return!1;this._source=r}if(!n)if(r.getCenter)n=r.getCenter();else if(r.getLatLng)n=r.getLatLng();else if(r.getBounds)n=r.getBounds().getCenter();else throw new Error("Unable to get source layer LatLng.");return this.setLatLng(n),this._map&&this.update(),!0},_updateContent:function(){if(this._content){var n=this._contentNode,r=typeof this._content=="function"?this._content(this._source||this):this._content;if(typeof r=="string")n.innerHTML=r;else{for(;n.hasChildNodes();)n.removeChild(n.firstChild);n.appendChild(r)}this.fire("contentupdate")}},_updatePosition:function(){if(this._map){var n=this._map.latLngToLayerPoint(this._latlng),r=Q(this.options.offset),l=this._getAnchor();this._zoomAnimated?jt(this._container,n.add(l)):r=r.add(n).add(l);var u=this._containerBottom=-r.y,m=this._containerLeft=-Math.round(this._containerWidth/2)+r.x;this._container.style.bottom=u+"px",this._container.style.left=m+"px"}},_getAnchor:function(){return[0,0]}});me.include({_initOverlay:function(n,r,l,u){var m=r;return m instanceof n||(m=new n(u).setContent(r)),l&&m.setLatLng(l),m}}),zn.include({_initOverlay:function(n,r,l,u){var m=l;return m instanceof n?(v(m,u),m._source=this):(m=r&&!u?r:new n(u,this),m.setContent(l)),m}});var Io=Jn.extend({options:{pane:"popupPane",offset:[0,7],maxWidth:300,minWidth:50,maxHeight:null,autoPan:!0,autoPanPaddingTopLeft:null,autoPanPaddingBottomRight:null,autoPanPadding:[5,5],keepInView:!1,closeButton:!0,autoClose:!0,closeOnEscapeKey:!0,className:""},openOn:function(n){return n=arguments.length?n:this._source._map,!n.hasLayer(this)&&n._popup&&n._popup.options.autoClose&&n.removeLayer(n._popup),n._popup=this,Jn.prototype.openOn.call(this,n)},onAdd:function(n){Jn.prototype.onAdd.call(this,n),n.fire("popupopen",{popup:this}),this._source&&(this._source.fire("popupopen",{popup:this},!0),this._source instanceof Ii||this._source.on("preclick",os))},onRemove:function(n){Jn.prototype.onRemove.call(this,n),n.fire("popupclose",{popup:this}),this._source&&(this._source.fire("popupclose",{popup:this},!0),this._source instanceof Ii||this._source.off("preclick",os))},getEvents:function(){var n=Jn.prototype.getEvents.call(this);return(this.options.closeOnClick!==void 0?this.options.closeOnClick:this._map.options.closePopupOnClick)&&(n.preclick=this.close),this.options.keepInView&&(n.moveend=this._adjustPan),n},_initLayout:function(){var n="leaflet-popup",r=this._container=Z("div",n+" "+(this.options.className||"")+" leaflet-zoom-animated"),l=this._wrapper=Z("div",n+"-content-wrapper",r);if(this._contentNode=Z("div",n+"-content",l),vr(r),Gl(this._contentNode),Gt(r,"contextmenu",os),this._tipContainer=Z("div",n+"-tip-container",r),this._tip=Z("div",n+"-tip",this._tipContainer),this.options.closeButton){var u=this._closeButton=Z("a",n+"-close-button",r);u.setAttribute("role","button"),u.setAttribute("aria-label","Close popup"),u.href="#close",u.innerHTML='<span aria-hidden="true">&#215;</span>',Gt(u,"click",function(m){je(m),this.close()},this)}},_updateLayout:function(){var n=this._contentNode,r=n.style;r.width="",r.whiteSpace="nowrap";var l=n.offsetWidth;l=Math.min(l,this.options.maxWidth),l=Math.max(l,this.options.minWidth),r.width=l+1+"px",r.whiteSpace="",r.height="";var u=n.offsetHeight,m=this.options.maxHeight,E="leaflet-popup-scrolled";m&&u>m?(r.height=m+"px",ht(n,E)):Pt(n,E),this._containerWidth=this._container.offsetWidth},_animateZoom:function(n){var r=this._map._latLngToNewLayerPoint(this._latlng,n.zoom,n.center),l=this._getAnchor();jt(this._container,r.add(l))},_adjustPan:function(){if(this.options.autoPan){if(this._map._panAnim&&this._map._panAnim.stop(),this._autopanning){this._autopanning=!1;return}var n=this._map,r=parseInt(H(this._container,"marginBottom"),10)||0,l=this._container.offsetHeight+r,u=this._containerWidth,m=new q(this._containerLeft,-l-this._containerBottom);m._add(Ie(this._container));var E=n.layerPointToContainerPoint(m),B=Q(this.options.autoPanPadding),j=Q(this.options.autoPanPaddingTopLeft||B),it=Q(this.options.autoPanPaddingBottomRight||B),pt=n.getSize(),Ut=0,qt=0;E.x+u+it.x>pt.x&&(Ut=E.x+u-pt.x+it.x),E.x-Ut-j.x<0&&(Ut=E.x-j.x),E.y+l+it.y>pt.y&&(qt=E.y+l-pt.y+it.y),E.y-qt-j.y<0&&(qt=E.y-j.y),(Ut||qt)&&(this.options.keepInView&&(this._autopanning=!0),n.fire("autopanstart").panBy([Ut,qt]))}},_getAnchor:function(){return Q(this._source&&this._source._getPopupAnchor?this._source._getPopupAnchor():[0,0])}}),Cp=function(n,r){return new Io(n,r)};me.mergeOptions({closePopupOnClick:!0}),me.include({openPopup:function(n,r,l){return this._initOverlay(Io,n,r,l).openOn(this),this},closePopup:function(n){return n=arguments.length?n:this._popup,n&&n.close(),this}}),zn.include({bindPopup:function(n,r){return this._popup=this._initOverlay(Io,this._popup,n,r),this._popupHandlersAdded||(this.on({click:this._openPopup,keypress:this._onKeyPress,remove:this.closePopup,move:this._movePopup}),this._popupHandlersAdded=!0),this},unbindPopup:function(){return this._popup&&(this.off({click:this._openPopup,keypress:this._onKeyPress,remove:this.closePopup,move:this._movePopup}),this._popupHandlersAdded=!1,this._popup=null),this},openPopup:function(n){return this._popup&&(this instanceof fi||(this._popup._source=this),this._popup._prepareOpen(n||this._latlng)&&this._popup.openOn(this._map)),this},closePopup:function(){return this._popup&&this._popup.close(),this},togglePopup:function(){return this._popup&&this._popup.toggle(this),this},isPopupOpen:function(){return this._popup?this._popup.isOpen():!1},setPopupContent:function(n){return this._popup&&this._popup.setContent(n),this},getPopup:function(){return this._popup},_openPopup:function(n){if(!(!this._popup||!this._map)){as(n);var r=n.layer||n.target;if(this._popup._source===r&&!(r instanceof Ii)){this._map.hasLayer(this._popup)?this.closePopup():this.openPopup(n.latlng);return}this._popup._source=r,this.openPopup(n.latlng)}},_movePopup:function(n){this._popup.setLatLng(n.latlng)},_onKeyPress:function(n){n.originalEvent.keyCode===13&&this._openPopup(n)}});var Do=Jn.extend({options:{pane:"tooltipPane",offset:[0,0],direction:"auto",permanent:!1,sticky:!1,opacity:.9},onAdd:function(n){Jn.prototype.onAdd.call(this,n),this.setOpacity(this.options.opacity),n.fire("tooltipopen",{tooltip:this}),this._source&&(this.addEventParent(this._source),this._source.fire("tooltipopen",{tooltip:this},!0))},onRemove:function(n){Jn.prototype.onRemove.call(this,n),n.fire("tooltipclose",{tooltip:this}),this._source&&(this.removeEventParent(this._source),this._source.fire("tooltipclose",{tooltip:this},!0))},getEvents:function(){var n=Jn.prototype.getEvents.call(this);return this.options.permanent||(n.preclick=this.close),n},_initLayout:function(){var n="leaflet-tooltip",r=n+" "+(this.options.className||"")+" leaflet-zoom-"+(this._zoomAnimated?"animated":"hide");this._contentNode=this._container=Z("div",r),this._container.setAttribute("role","tooltip"),this._container.setAttribute("id","leaflet-tooltip-"+c(this))},_updateLayout:function(){},_adjustPan:function(){},_setPosition:function(n){var r,l,u=this._map,m=this._container,E=u.latLngToContainerPoint(u.getCenter()),B=u.layerPointToContainerPoint(n),j=this.options.direction,it=m.offsetWidth,pt=m.offsetHeight,Ut=Q(this.options.offset),qt=this._getAnchor();j==="top"?(r=it/2,l=pt):j==="bottom"?(r=it/2,l=0):j==="center"?(r=it/2,l=pt/2):j==="right"?(r=0,l=pt/2):j==="left"?(r=it,l=pt/2):B.x<E.x?(j="right",r=0,l=pt/2):(j="left",r=it+(Ut.x+qt.x)*2,l=pt/2),n=n.subtract(Q(r,l,!0)).add(Ut).add(qt),Pt(m,"leaflet-tooltip-right"),Pt(m,"leaflet-tooltip-left"),Pt(m,"leaflet-tooltip-top"),Pt(m,"leaflet-tooltip-bottom"),ht(m,"leaflet-tooltip-"+j),jt(m,n)},_updatePosition:function(){var n=this._map.latLngToLayerPoint(this._latlng);this._setPosition(n)},setOpacity:function(n){this.options.opacity=n,this._container&&Lt(this._container,n)},_animateZoom:function(n){var r=this._map._latLngToNewLayerPoint(this._latlng,n.zoom,n.center);this._setPosition(r)},_getAnchor:function(){return Q(this._source&&this._source._getTooltipAnchor&&!this.options.sticky?this._source._getTooltipAnchor():[0,0])}}),Pp=function(n,r){return new Do(n,r)};me.include({openTooltip:function(n,r,l){return this._initOverlay(Do,n,r,l).openOn(this),this},closeTooltip:function(n){return n.close(),this}}),zn.include({bindTooltip:function(n,r){return this._tooltip&&this.isTooltipOpen()&&this.unbindTooltip(),this._tooltip=this._initOverlay(Do,this._tooltip,n,r),this._initTooltipInteractions(),this._tooltip.options.permanent&&this._map&&this._map.hasLayer(this)&&this.openTooltip(),this},unbindTooltip:function(){return this._tooltip&&(this._initTooltipInteractions(!0),this.closeTooltip(),this._tooltip=null),this},_initTooltipInteractions:function(n){if(!(!n&&this._tooltipHandlersAdded)){var r=n?"off":"on",l={remove:this.closeTooltip,move:this._moveTooltip};this._tooltip.options.permanent?l.add=this._openTooltip:(l.mouseover=this._openTooltip,l.mouseout=this.closeTooltip,l.click=this._openTooltip,this._map?this._addFocusListeners():l.add=this._addFocusListeners),this._tooltip.options.sticky&&(l.mousemove=this._moveTooltip),this[r](l),this._tooltipHandlersAdded=!n}},openTooltip:function(n){return this._tooltip&&(this instanceof fi||(this._tooltip._source=this),this._tooltip._prepareOpen(n)&&(this._tooltip.openOn(this._map),this.getElement?this._setAriaDescribedByOnLayer(this):this.eachLayer&&this.eachLayer(this._setAriaDescribedByOnLayer,this))),this},closeTooltip:function(){if(this._tooltip)return this._tooltip.close()},toggleTooltip:function(){return this._tooltip&&this._tooltip.toggle(this),this},isTooltipOpen:function(){return this._tooltip.isOpen()},setTooltipContent:function(n){return this._tooltip&&this._tooltip.setContent(n),this},getTooltip:function(){return this._tooltip},_addFocusListeners:function(){this.getElement?this._addFocusListenersOnLayer(this):this.eachLayer&&this.eachLayer(this._addFocusListenersOnLayer,this)},_addFocusListenersOnLayer:function(n){var r=typeof n.getElement=="function"&&n.getElement();r&&(Gt(r,"focus",function(){this._tooltip._source=n,this.openTooltip()},this),Gt(r,"blur",this.closeTooltip,this))},_setAriaDescribedByOnLayer:function(n){var r=typeof n.getElement=="function"&&n.getElement();r&&r.setAttribute("aria-describedby",this._tooltip._container.id)},_openTooltip:function(n){if(!(!this._tooltip||!this._map)){if(this._map.dragging&&this._map.dragging.moving()&&!this._openOnceFlag){this._openOnceFlag=!0;var r=this;this._map.once("moveend",function(){r._openOnceFlag=!1,r._openTooltip(n)});return}this._tooltip._source=n.layer||n.target,this.openTooltip(this._tooltip.options.sticky?n.latlng:void 0)}},_moveTooltip:function(n){var r=n.latlng,l,u;this._tooltip.options.sticky&&n.originalEvent&&(l=this._map.mouseEventToContainerPoint(n.originalEvent),u=this._map.containerPointToLayerPoint(l),r=this._map.layerPointToLatLng(u)),this._tooltip.setLatLng(r)}});var ru=Ms.extend({options:{iconSize:[12,12],html:!1,bgPos:null,className:"leaflet-div-icon"},createIcon:function(n){var r=n&&n.tagName==="DIV"?n:document.createElement("div"),l=this.options;if(l.html instanceof Element?(K(r),r.appendChild(l.html)):r.innerHTML=l.html!==!1?l.html:"",l.bgPos){var u=Q(l.bgPos);r.style.backgroundPosition=-u.x+"px "+-u.y+"px"}return this._setIconStyles(r,"icon"),r},createShadow:function(){return null}});function Rp(n){return new ru(n)}Ms.Default=br;var Mr=zn.extend({options:{tileSize:256,opacity:1,updateWhenIdle:rt.mobile,updateWhenZooming:!0,updateInterval:200,zIndex:1,bounds:null,minZoom:0,maxZoom:void 0,maxNativeZoom:void 0,minNativeZoom:void 0,noWrap:!1,pane:"tilePane",className:"",keepBuffer:2},initialize:function(n){v(this,n)},onAdd:function(){this._initContainer(),this._levels={},this._tiles={},this._resetView()},beforeAdd:function(n){n._addZoomLimit(this)},onRemove:function(n){this._removeAllTiles(),W(this._container),n._removeZoomLimit(this),this._container=null,this._tileZoom=void 0},bringToFront:function(){return this._map&&(vt(this._container),this._setAutoZIndex(Math.max)),this},bringToBack:function(){return this._map&&(Ot(this._container),this._setAutoZIndex(Math.min)),this},getContainer:function(){return this._container},setOpacity:function(n){return this.options.opacity=n,this._updateOpacity(),this},setZIndex:function(n){return this.options.zIndex=n,this._updateZIndex(),this},isLoading:function(){return this._loading},redraw:function(){if(this._map){this._removeAllTiles();var n=this._clampZoom(this._map.getZoom());n!==this._tileZoom&&(this._tileZoom=n,this._updateLevels()),this._update()}return this},getEvents:function(){var n={viewprereset:this._invalidateAll,viewreset:this._resetView,zoom:this._resetView,moveend:this._onMoveEnd};return this.options.updateWhenIdle||(this._onMove||(this._onMove=h(this._onMoveEnd,this.options.updateInterval,this)),n.move=this._onMove),this._zoomAnimated&&(n.zoomanim=this._animateZoom),n},createTile:function(){return document.createElement("div")},getTileSize:function(){var n=this.options.tileSize;return n instanceof q?n:new q(n,n)},_updateZIndex:function(){this._container&&this.options.zIndex!==void 0&&this.options.zIndex!==null&&(this._container.style.zIndex=this.options.zIndex)},_setAutoZIndex:function(n){for(var r=this.getPane().children,l=-n(-1/0,1/0),u=0,m=r.length,E;u<m;u++)E=r[u].style.zIndex,r[u]!==this._container&&E&&(l=n(l,+E));isFinite(l)&&(this.options.zIndex=l+n(-1,1),this._updateZIndex())},_updateOpacity:function(){if(this._map&&!rt.ielt9){Lt(this._container,this.options.opacity);var n=+new Date,r=!1,l=!1;for(var u in this._tiles){var m=this._tiles[u];if(!(!m.current||!m.loaded)){var E=Math.min(1,(n-m.loaded)/200);Lt(m.el,E),E<1?r=!0:(m.active?l=!0:this._onOpaqueTile(m),m.active=!0)}}l&&!this._noPrune&&this._pruneTiles(),r&&(A(this._fadeFrame),this._fadeFrame=w(this._updateOpacity,this))}},_onOpaqueTile:f,_initContainer:function(){this._container||(this._container=Z("div","leaflet-layer "+(this.options.className||"")),this._updateZIndex(),this.options.opacity<1&&this._updateOpacity(),this.getPane().appendChild(this._container))},_updateLevels:function(){var n=this._tileZoom,r=this.options.maxZoom;if(n!==void 0){for(var l in this._levels)l=Number(l),this._levels[l].el.children.length||l===n?(this._levels[l].el.style.zIndex=r-Math.abs(n-l),this._onUpdateLevel(l)):(W(this._levels[l].el),this._removeTilesAtZoom(l),this._onRemoveLevel(l),delete this._levels[l]);var u=this._levels[n],m=this._map;return u||(u=this._levels[n]={},u.el=Z("div","leaflet-tile-container leaflet-zoom-animated",this._container),u.el.style.zIndex=r,u.origin=m.project(m.unproject(m.getPixelOrigin()),n).round(),u.zoom=n,this._setZoomTransform(u,m.getCenter(),m.getZoom()),f(u.el.offsetWidth),this._onCreateLevel(u)),this._level=u,u}},_onUpdateLevel:f,_onRemoveLevel:f,_onCreateLevel:f,_pruneTiles:function(){if(this._map){var n,r,l=this._map.getZoom();if(l>this.options.maxZoom||l<this.options.minZoom){this._removeAllTiles();return}for(n in this._tiles)r=this._tiles[n],r.retain=r.current;for(n in this._tiles)if(r=this._tiles[n],r.current&&!r.active){var u=r.coords;this._retainParent(u.x,u.y,u.z,u.z-5)||this._retainChildren(u.x,u.y,u.z,u.z+2)}for(n in this._tiles)this._tiles[n].retain||this._removeTile(n)}},_removeTilesAtZoom:function(n){for(var r in this._tiles)this._tiles[r].coords.z===n&&this._removeTile(r)},_removeAllTiles:function(){for(var n in this._tiles)this._removeTile(n)},_invalidateAll:function(){for(var n in this._levels)W(this._levels[n].el),this._onRemoveLevel(Number(n)),delete this._levels[n];this._removeAllTiles(),this._tileZoom=void 0},_retainParent:function(n,r,l,u){var m=Math.floor(n/2),E=Math.floor(r/2),B=l-1,j=new q(+m,+E);j.z=+B;var it=this._tileCoordsToKey(j),pt=this._tiles[it];return pt&&pt.active?(pt.retain=!0,!0):(pt&&pt.loaded&&(pt.retain=!0),B>u?this._retainParent(m,E,B,u):!1)},_retainChildren:function(n,r,l,u){for(var m=2*n;m<2*n+2;m++)for(var E=2*r;E<2*r+2;E++){var B=new q(m,E);B.z=l+1;var j=this._tileCoordsToKey(B),it=this._tiles[j];if(it&&it.active){it.retain=!0;continue}else it&&it.loaded&&(it.retain=!0);l+1<u&&this._retainChildren(m,E,l+1,u)}},_resetView:function(n){var r=n&&(n.pinch||n.flyTo);this._setView(this._map.getCenter(),this._map.getZoom(),r,r)},_animateZoom:function(n){this._setView(n.center,n.zoom,!0,n.noUpdate)},_clampZoom:function(n){var r=this.options;return r.minNativeZoom!==void 0&&n<r.minNativeZoom?r.minNativeZoom:r.maxNativeZoom!==void 0&&r.maxNativeZoom<n?r.maxNativeZoom:n},_setView:function(n,r,l,u){var m=Math.round(r);this.options.maxZoom!==void 0&&m>this.options.maxZoom||this.options.minZoom!==void 0&&m<this.options.minZoom?m=void 0:m=this._clampZoom(m);var E=this.options.updateWhenZooming&&m!==this._tileZoom;(!u||E)&&(this._tileZoom=m,this._abortLoading&&this._abortLoading(),this._updateLevels(),this._resetGrid(),m!==void 0&&this._update(n),l||this._pruneTiles(),this._noPrune=!!l),this._setZoomTransforms(n,r)},_setZoomTransforms:function(n,r){for(var l in this._levels)this._setZoomTransform(this._levels[l],n,r)},_setZoomTransform:function(n,r,l){var u=this._map.getZoomScale(l,n.zoom),m=n.origin.multiplyBy(u).subtract(this._map._getNewPixelOrigin(r,l)).round();rt.any3d?pe(n.el,m,u):jt(n.el,m)},_resetGrid:function(){var n=this._map,r=n.options.crs,l=this._tileSize=this.getTileSize(),u=this._tileZoom,m=this._map.getPixelWorldBounds(this._tileZoom);m&&(this._globalTileRange=this._pxBoundsToTileRange(m)),this._wrapX=r.wrapLng&&!this.options.noWrap&&[Math.floor(n.project([0,r.wrapLng[0]],u).x/l.x),Math.ceil(n.project([0,r.wrapLng[1]],u).x/l.y)],this._wrapY=r.wrapLat&&!this.options.noWrap&&[Math.floor(n.project([r.wrapLat[0],0],u).y/l.x),Math.ceil(n.project([r.wrapLat[1],0],u).y/l.y)]},_onMoveEnd:function(){!this._map||this._map._animatingZoom||this._update()},_getTiledPixelBounds:function(n){var r=this._map,l=r._animatingZoom?Math.max(r._animateToZoom,r.getZoom()):r.getZoom(),u=r.getZoomScale(l,this._tileZoom),m=r.project(n,this._tileZoom).floor(),E=r.getSize().divideBy(u*2);return new $(m.subtract(E),m.add(E))},_update:function(n){var r=this._map;if(r){var l=this._clampZoom(r.getZoom());if(n===void 0&&(n=r.getCenter()),this._tileZoom!==void 0){var u=this._getTiledPixelBounds(n),m=this._pxBoundsToTileRange(u),E=m.getCenter(),B=[],j=this.options.keepBuffer,it=new $(m.getBottomLeft().subtract([j,-j]),m.getTopRight().add([j,-j]));if(!(isFinite(m.min.x)&&isFinite(m.min.y)&&isFinite(m.max.x)&&isFinite(m.max.y)))throw new Error("Attempted to load an infinite number of tiles");for(var pt in this._tiles){var Ut=this._tiles[pt].coords;(Ut.z!==this._tileZoom||!it.contains(new q(Ut.x,Ut.y)))&&(this._tiles[pt].current=!1)}if(Math.abs(l-this._tileZoom)>1){this._setView(n,l);return}for(var qt=m.min.y;qt<=m.max.y;qt++)for(var he=m.min.x;he<=m.max.x;he++){var rn=new q(he,qt);if(rn.z=this._tileZoom,!!this._isValidTile(rn)){var Ye=this._tiles[this._tileCoordsToKey(rn)];Ye?Ye.current=!0:B.push(rn)}}if(B.sort(function(_n,Es){return _n.distanceTo(E)-Es.distanceTo(E)}),B.length!==0){this._loading||(this._loading=!0,this.fire("loading"));var In=document.createDocumentFragment();for(he=0;he<B.length;he++)this._addTile(B[he],In);this._level.el.appendChild(In)}}}},_isValidTile:function(n){var r=this._map.options.crs;if(!r.infinite){var l=this._globalTileRange;if(!r.wrapLng&&(n.x<l.min.x||n.x>l.max.x)||!r.wrapLat&&(n.y<l.min.y||n.y>l.max.y))return!1}if(!this.options.bounds)return!0;var u=this._tileCoordsToBounds(n);return gt(this.options.bounds).overlaps(u)},_keyToBounds:function(n){return this._tileCoordsToBounds(this._keyToTileCoords(n))},_tileCoordsToNwSe:function(n){var r=this._map,l=this.getTileSize(),u=n.scaleBy(l),m=u.add(l),E=r.unproject(u,n.z),B=r.unproject(m,n.z);return[E,B]},_tileCoordsToBounds:function(n){var r=this._tileCoordsToNwSe(n),l=new _t(r[0],r[1]);return this.options.noWrap||(l=this._map.wrapLatLngBounds(l)),l},_tileCoordsToKey:function(n){return n.x+":"+n.y+":"+n.z},_keyToTileCoords:function(n){var r=n.split(":"),l=new q(+r[0],+r[1]);return l.z=+r[2],l},_removeTile:function(n){var r=this._tiles[n];r&&(W(r.el),delete this._tiles[n],this.fire("tileunload",{tile:r.el,coords:this._keyToTileCoords(n)}))},_initTile:function(n){ht(n,"leaflet-tile");var r=this.getTileSize();n.style.width=r.x+"px",n.style.height=r.y+"px",n.onselectstart=f,n.onmousemove=f,rt.ielt9&&this.options.opacity<1&&Lt(n,this.options.opacity)},_addTile:function(n,r){var l=this._getTilePos(n),u=this._tileCoordsToKey(n),m=this.createTile(this._wrapCoords(n),o(this._tileReady,this,n));this._initTile(m),this.createTile.length<2&&w(o(this._tileReady,this,n,null,m)),jt(m,l),this._tiles[u]={el:m,coords:n,current:!0},r.appendChild(m),this.fire("tileloadstart",{tile:m,coords:n})},_tileReady:function(n,r,l){r&&this.fire("tileerror",{error:r,tile:l,coords:n});var u=this._tileCoordsToKey(n);l=this._tiles[u],l&&(l.loaded=+new Date,this._map._fadeAnimated?(Lt(l.el,0),A(this._fadeFrame),this._fadeFrame=w(this._updateOpacity,this)):(l.active=!0,this._pruneTiles()),r||(ht(l.el,"leaflet-tile-loaded"),this.fire("tileload",{tile:l.el,coords:n})),this._noTilesToLoad()&&(this._loading=!1,this.fire("load"),rt.ielt9||!this._map._fadeAnimated?w(this._pruneTiles,this):setTimeout(o(this._pruneTiles,this),250)))},_getTilePos:function(n){return n.scaleBy(this.getTileSize()).subtract(this._level.origin)},_wrapCoords:function(n){var r=new q(this._wrapX?d(n.x,this._wrapX):n.x,this._wrapY?d(n.y,this._wrapY):n.y);return r.z=n.z,r},_pxBoundsToTileRange:function(n){var r=this.getTileSize();return new $(n.min.unscaleBy(r).floor(),n.max.unscaleBy(r).ceil().subtract([1,1]))},_noTilesToLoad:function(){for(var n in this._tiles)if(!this._tiles[n].loaded)return!1;return!0}});function Lp(n){return new Mr(n)}var Ts=Mr.extend({options:{minZoom:0,maxZoom:18,subdomains:"abc",errorTileUrl:"",zoomOffset:0,tms:!1,zoomReverse:!1,detectRetina:!1,crossOrigin:!1,referrerPolicy:!1},initialize:function(n,r){this._url=n,r=v(this,r),r.detectRetina&&rt.retina&&r.maxZoom>0?(r.tileSize=Math.floor(r.tileSize/2),r.zoomReverse?(r.zoomOffset--,r.minZoom=Math.min(r.maxZoom,r.minZoom+1)):(r.zoomOffset++,r.maxZoom=Math.max(r.minZoom,r.maxZoom-1)),r.minZoom=Math.max(0,r.minZoom)):r.zoomReverse?r.minZoom=Math.min(r.maxZoom,r.minZoom):r.maxZoom=Math.max(r.minZoom,r.maxZoom),typeof r.subdomains=="string"&&(r.subdomains=r.subdomains.split("")),this.on("tileunload",this._onTileRemove)},setUrl:function(n,r){return this._url===n&&r===void 0&&(r=!0),this._url=n,r||this.redraw(),this},createTile:function(n,r){var l=document.createElement("img");return Gt(l,"load",o(this._tileOnLoad,this,r,l)),Gt(l,"error",o(this._tileOnError,this,r,l)),(this.options.crossOrigin||this.options.crossOrigin==="")&&(l.crossOrigin=this.options.crossOrigin===!0?"":this.options.crossOrigin),typeof this.options.referrerPolicy=="string"&&(l.referrerPolicy=this.options.referrerPolicy),l.alt="",l.src=this.getTileUrl(n),l},getTileUrl:function(n){var r={r:rt.retina?"@2x":"",s:this._getSubdomain(n),x:n.x,y:n.y,z:this._getZoomForUrl()};if(this._map&&!this._map.options.crs.infinite){var l=this._globalTileRange.max.y-n.y;this.options.tms&&(r.y=l),r["-y"]=l}return b(this._url,e(r,this.options))},_tileOnLoad:function(n,r){rt.ielt9?setTimeout(o(n,this,null,r),0):n(null,r)},_tileOnError:function(n,r,l){var u=this.options.errorTileUrl;u&&r.getAttribute("src")!==u&&(r.src=u),n(l,r)},_onTileRemove:function(n){n.tile.onload=null},_getZoomForUrl:function(){var n=this._tileZoom,r=this.options.maxZoom,l=this.options.zoomReverse,u=this.options.zoomOffset;return l&&(n=r-n),n+u},_getSubdomain:function(n){var r=Math.abs(n.x+n.y)%this.options.subdomains.length;return this.options.subdomains[r]},_abortLoading:function(){var n,r;for(n in this._tiles)if(this._tiles[n].coords.z!==this._tileZoom&&(r=this._tiles[n].el,r.onload=f,r.onerror=f,!r.complete)){r.src=F;var l=this._tiles[n].coords;W(r),delete this._tiles[n],this.fire("tileabort",{tile:r,coords:l})}},_removeTile:function(n){var r=this._tiles[n];if(r)return r.el.setAttribute("src",F),Mr.prototype._removeTile.call(this,n)},_tileReady:function(n,r,l){if(!(!this._map||l&&l.getAttribute("src")===F))return Mr.prototype._tileReady.call(this,n,r,l)}});function ou(n,r){return new Ts(n,r)}var au=Ts.extend({defaultWmsParams:{service:"WMS",request:"GetMap",layers:"",styles:"",format:"image/jpeg",transparent:!1,version:"1.1.1"},options:{crs:null,uppercase:!1},initialize:function(n,r){this._url=n;var l=e({},this.defaultWmsParams);for(var u in r)u in this.options||(l[u]=r[u]);r=v(this,r);var m=r.detectRetina&&rt.retina?2:1,E=this.getTileSize();l.width=E.x*m,l.height=E.y*m,this.wmsParams=l},onAdd:function(n){this._crs=this.options.crs||n.options.crs,this._wmsVersion=parseFloat(this.wmsParams.version);var r=this._wmsVersion>=1.3?"crs":"srs";this.wmsParams[r]=this._crs.code,Ts.prototype.onAdd.call(this,n)},getTileUrl:function(n){var r=this._tileCoordsToNwSe(n),l=this._crs,u=at(l.project(r[0]),l.project(r[1])),m=u.min,E=u.max,B=(this._wmsVersion>=1.3&&this._crs===Qh?[m.y,m.x,E.y,E.x]:[m.x,m.y,E.x,E.y]).join(","),j=Ts.prototype.getTileUrl.call(this,n);return j+M(this.wmsParams,j,this.options.uppercase)+(this.options.uppercase?"&BBOX=":"&bbox=")+B},setParams:function(n,r){return e(this.wmsParams,n),r||this.redraw(),this}});function Ip(n,r){return new au(n,r)}Ts.WMS=au,ou.wms=Ip;var gi=zn.extend({options:{padding:.1},initialize:function(n){v(this,n),c(this),this._layers=this._layers||{}},onAdd:function(){this._container||(this._initContainer(),ht(this._container,"leaflet-zoom-animated")),this.getPane().appendChild(this._container),this._update(),this.on("update",this._updatePaths,this)},onRemove:function(){this.off("update",this._updatePaths,this),this._destroyContainer()},getEvents:function(){var n={viewreset:this._reset,zoom:this._onZoom,moveend:this._update,zoomend:this._onZoomEnd};return this._zoomAnimated&&(n.zoomanim=this._onAnimZoom),n},_onAnimZoom:function(n){this._updateTransform(n.center,n.zoom)},_onZoom:function(){this._updateTransform(this._map.getCenter(),this._map.getZoom())},_updateTransform:function(n,r){var l=this._map.getZoomScale(r,this._zoom),u=this._map.getSize().multiplyBy(.5+this.options.padding),m=this._map.project(this._center,r),E=u.multiplyBy(-l).add(m).subtract(this._map._getNewPixelOrigin(n,r));rt.any3d?pe(this._container,E,l):jt(this._container,E)},_reset:function(){this._update(),this._updateTransform(this._center,this._zoom);for(var n in this._layers)this._layers[n]._reset()},_onZoomEnd:function(){for(var n in this._layers)this._layers[n]._project()},_updatePaths:function(){for(var n in this._layers)this._layers[n]._update()},_update:function(){var n=this.options.padding,r=this._map.getSize(),l=this._map.containerPointToLayerPoint(r.multiplyBy(-n)).round();this._bounds=new $(l,l.add(r.multiplyBy(1+n*2)).round()),this._center=this._map.getCenter(),this._zoom=this._map.getZoom()}}),lu=gi.extend({options:{tolerance:0},getEvents:function(){var n=gi.prototype.getEvents.call(this);return n.viewprereset=this._onViewPreReset,n},_onViewPreReset:function(){this._postponeUpdatePaths=!0},onAdd:function(){gi.prototype.onAdd.call(this),this._draw()},_initContainer:function(){var n=this._container=document.createElement("canvas");Gt(n,"mousemove",this._onMouseMove,this),Gt(n,"click dblclick mousedown mouseup contextmenu",this._onClick,this),Gt(n,"mouseout",this._handleMouseOut,this),n._leaflet_disable_events=!0,this._ctx=n.getContext("2d")},_destroyContainer:function(){A(this._redrawRequest),delete this._ctx,W(this._container),Ce(this._container),delete this._container},_updatePaths:function(){if(!this._postponeUpdatePaths){var n;this._redrawBounds=null;for(var r in this._layers)n=this._layers[r],n._update();this._redraw()}},_update:function(){if(!(this._map._animatingZoom&&this._bounds)){gi.prototype._update.call(this);var n=this._bounds,r=this._container,l=n.getSize(),u=rt.retina?2:1;jt(r,n.min),r.width=u*l.x,r.height=u*l.y,r.style.width=l.x+"px",r.style.height=l.y+"px",rt.retina&&this._ctx.scale(2,2),this._ctx.translate(-n.min.x,-n.min.y),this.fire("update")}},_reset:function(){gi.prototype._reset.call(this),this._postponeUpdatePaths&&(this._postponeUpdatePaths=!1,this._updatePaths())},_initPath:function(n){this._updateDashArray(n),this._layers[c(n)]=n;var r=n._order={layer:n,prev:this._drawLast,next:null};this._drawLast&&(this._drawLast.next=r),this._drawLast=r,this._drawFirst=this._drawFirst||this._drawLast},_addPath:function(n){this._requestRedraw(n)},_removePath:function(n){var r=n._order,l=r.next,u=r.prev;l?l.prev=u:this._drawLast=u,u?u.next=l:this._drawFirst=l,delete n._order,delete this._layers[c(n)],this._requestRedraw(n)},_updatePath:function(n){this._extendRedrawBounds(n),n._project(),n._update(),this._requestRedraw(n)},_updateStyle:function(n){this._updateDashArray(n),this._requestRedraw(n)},_updateDashArray:function(n){if(typeof n.options.dashArray=="string"){var r=n.options.dashArray.split(/[, ]+/),l=[],u,m;for(m=0;m<r.length;m++){if(u=Number(r[m]),isNaN(u))return;l.push(u)}n.options._dashArray=l}else n.options._dashArray=n.options.dashArray},_requestRedraw:function(n){this._map&&(this._extendRedrawBounds(n),this._redrawRequest=this._redrawRequest||w(this._redraw,this))},_extendRedrawBounds:function(n){if(n._pxBounds){var r=(n.options.weight||0)+1;this._redrawBounds=this._redrawBounds||new $,this._redrawBounds.extend(n._pxBounds.min.subtract([r,r])),this._redrawBounds.extend(n._pxBounds.max.add([r,r]))}},_redraw:function(){this._redrawRequest=null,this._redrawBounds&&(this._redrawBounds.min._floor(),this._redrawBounds.max._ceil()),this._clear(),this._draw(),this._redrawBounds=null},_clear:function(){var n=this._redrawBounds;if(n){var r=n.getSize();this._ctx.clearRect(n.min.x,n.min.y,r.x,r.y)}else this._ctx.save(),this._ctx.setTransform(1,0,0,1,0,0),this._ctx.clearRect(0,0,this._container.width,this._container.height),this._ctx.restore()},_draw:function(){var n,r=this._redrawBounds;if(this._ctx.save(),r){var l=r.getSize();this._ctx.beginPath(),this._ctx.rect(r.min.x,r.min.y,l.x,l.y),this._ctx.clip()}this._drawing=!0;for(var u=this._drawFirst;u;u=u.next)n=u.layer,(!r||n._pxBounds&&n._pxBounds.intersects(r))&&n._updatePath();this._drawing=!1,this._ctx.restore()},_updatePoly:function(n,r){if(this._drawing){var l,u,m,E,B=n._parts,j=B.length,it=this._ctx;if(j){for(it.beginPath(),l=0;l<j;l++){for(u=0,m=B[l].length;u<m;u++)E=B[l][u],it[u?"lineTo":"moveTo"](E.x,E.y);r&&it.closePath()}this._fillStroke(it,n)}}},_updateCircle:function(n){if(!(!this._drawing||n._empty())){var r=n._point,l=this._ctx,u=Math.max(Math.round(n._radius),1),m=(Math.max(Math.round(n._radiusY),1)||u)/u;m!==1&&(l.save(),l.scale(1,m)),l.beginPath(),l.arc(r.x,r.y/m,u,0,Math.PI*2,!1),m!==1&&l.restore(),this._fillStroke(l,n)}},_fillStroke:function(n,r){var l=r.options;l.fill&&(n.globalAlpha=l.fillOpacity,n.fillStyle=l.fillColor||l.color,n.fill(l.fillRule||"evenodd")),l.stroke&&l.weight!==0&&(n.setLineDash&&n.setLineDash(r.options&&r.options._dashArray||[]),n.globalAlpha=l.opacity,n.lineWidth=l.weight,n.strokeStyle=l.color,n.lineCap=l.lineCap,n.lineJoin=l.lineJoin,n.stroke())},_onClick:function(n){for(var r=this._map.mouseEventToLayerPoint(n),l,u,m=this._drawFirst;m;m=m.next)l=m.layer,l.options.interactive&&l._containsPoint(r)&&(!(n.type==="click"||n.type==="preclick")||!this._map._draggableMoved(l))&&(u=l);this._fireEvent(u?[u]:!1,n)},_onMouseMove:function(n){if(!(!this._map||this._map.dragging.moving()||this._map._animatingZoom)){var r=this._map.mouseEventToLayerPoint(n);this._handleMouseHover(n,r)}},_handleMouseOut:function(n){var r=this._hoveredLayer;r&&(Pt(this._container,"leaflet-interactive"),this._fireEvent([r],n,"mouseout"),this._hoveredLayer=null,this._mouseHoverThrottled=!1)},_handleMouseHover:function(n,r){if(!this._mouseHoverThrottled){for(var l,u,m=this._drawFirst;m;m=m.next)l=m.layer,l.options.interactive&&l._containsPoint(r)&&(u=l);u!==this._hoveredLayer&&(this._handleMouseOut(n),u&&(ht(this._container,"leaflet-interactive"),this._fireEvent([u],n,"mouseover"),this._hoveredLayer=u)),this._fireEvent(this._hoveredLayer?[this._hoveredLayer]:!1,n),this._mouseHoverThrottled=!0,setTimeout(o(function(){this._mouseHoverThrottled=!1},this),32)}},_fireEvent:function(n,r,l){this._map._fireDOMEvent(r,l||r.type,n)},_bringToFront:function(n){var r=n._order;if(r){var l=r.next,u=r.prev;if(l)l.prev=u;else return;u?u.next=l:l&&(this._drawFirst=l),r.prev=this._drawLast,this._drawLast.next=r,r.next=null,this._drawLast=r,this._requestRedraw(n)}},_bringToBack:function(n){var r=n._order;if(r){var l=r.next,u=r.prev;if(u)u.next=l;else return;l?l.prev=u:u&&(this._drawLast=u),r.prev=null,r.next=this._drawFirst,this._drawFirst.prev=r,this._drawFirst=r,this._requestRedraw(n)}}});function cu(n){return rt.canvas?new lu(n):null}var Sr=(function(){try{return document.namespaces.add("lvml","urn:schemas-microsoft-com:vml"),function(n){return document.createElement("<lvml:"+n+' class="lvml">')}}catch{}return function(n){return document.createElement("<"+n+' xmlns="urn:schemas-microsoft.com:vml" class="lvml">')}})(),Dp={_initContainer:function(){this._container=Z("div","leaflet-vml-container")},_update:function(){this._map._animatingZoom||(gi.prototype._update.call(this),this.fire("update"))},_initPath:function(n){var r=n._container=Sr("shape");ht(r,"leaflet-vml-shape "+(this.options.className||"")),r.coordsize="1 1",n._path=Sr("path"),r.appendChild(n._path),this._updateStyle(n),this._layers[c(n)]=n},_addPath:function(n){var r=n._container;this._container.appendChild(r),n.options.interactive&&n.addInteractiveTarget(r)},_removePath:function(n){var r=n._container;W(r),n.removeInteractiveTarget(r),delete this._layers[c(n)]},_updateStyle:function(n){var r=n._stroke,l=n._fill,u=n.options,m=n._container;m.stroked=!!u.stroke,m.filled=!!u.fill,u.stroke?(r||(r=n._stroke=Sr("stroke")),m.appendChild(r),r.weight=u.weight+"px",r.color=u.color,r.opacity=u.opacity,u.dashArray?r.dashStyle=y(u.dashArray)?u.dashArray.join(" "):u.dashArray.replace(/( *, *)/g," "):r.dashStyle="",r.endcap=u.lineCap.replace("butt","flat"),r.joinstyle=u.lineJoin):r&&(m.removeChild(r),n._stroke=null),u.fill?(l||(l=n._fill=Sr("fill")),m.appendChild(l),l.color=u.fillColor||u.color,l.opacity=u.fillOpacity):l&&(m.removeChild(l),n._fill=null)},_updateCircle:function(n){var r=n._point.round(),l=Math.round(n._radius),u=Math.round(n._radiusY||l);this._setPath(n,n._empty()?"M0 0":"AL "+r.x+","+r.y+" "+l+","+u+" 0,"+65535*360)},_setPath:function(n,r){n._path.v=r},_bringToFront:function(n){vt(n._container)},_bringToBack:function(n){Ot(n._container)}},No=rt.vml?Sr:be,wr=gi.extend({_initContainer:function(){this._container=No("svg"),this._container.setAttribute("pointer-events","none"),this._rootGroup=No("g"),this._container.appendChild(this._rootGroup)},_destroyContainer:function(){W(this._container),Ce(this._container),delete this._container,delete this._rootGroup,delete this._svgSize},_update:function(){if(!(this._map._animatingZoom&&this._bounds)){gi.prototype._update.call(this);var n=this._bounds,r=n.getSize(),l=this._container;(!this._svgSize||!this._svgSize.equals(r))&&(this._svgSize=r,l.setAttribute("width",r.x),l.setAttribute("height",r.y)),jt(l,n.min),l.setAttribute("viewBox",[n.min.x,n.min.y,r.x,r.y].join(" ")),this.fire("update")}},_initPath:function(n){var r=n._path=No("path");n.options.className&&ht(r,n.options.className),n.options.interactive&&ht(r,"leaflet-interactive"),this._updateStyle(n),this._layers[c(n)]=n},_addPath:function(n){this._rootGroup||this._initContainer(),this._rootGroup.appendChild(n._path),n.addInteractiveTarget(n._path)},_removePath:function(n){W(n._path),n.removeInteractiveTarget(n._path),delete this._layers[c(n)]},_updatePath:function(n){n._project(),n._update()},_updateStyle:function(n){var r=n._path,l=n.options;r&&(l.stroke?(r.setAttribute("stroke",l.color),r.setAttribute("stroke-opacity",l.opacity),r.setAttribute("stroke-width",l.weight),r.setAttribute("stroke-linecap",l.lineCap),r.setAttribute("stroke-linejoin",l.lineJoin),l.dashArray?r.setAttribute("stroke-dasharray",l.dashArray):r.removeAttribute("stroke-dasharray"),l.dashOffset?r.setAttribute("stroke-dashoffset",l.dashOffset):r.removeAttribute("stroke-dashoffset")):r.setAttribute("stroke","none"),l.fill?(r.setAttribute("fill",l.fillColor||l.color),r.setAttribute("fill-opacity",l.fillOpacity),r.setAttribute("fill-rule",l.fillRule||"evenodd")):r.setAttribute("fill","none"))},_updatePoly:function(n,r){this._setPath(n,ae(n._parts,r))},_updateCircle:function(n){var r=n._point,l=Math.max(Math.round(n._radius),1),u=Math.max(Math.round(n._radiusY),1)||l,m="a"+l+","+u+" 0 1,0 ",E=n._empty()?"M0 0":"M"+(r.x-l)+","+r.y+m+l*2+",0 "+m+-l*2+",0 ";this._setPath(n,E)},_setPath:function(n,r){n._path.setAttribute("d",r)},_bringToFront:function(n){vt(n._path)},_bringToBack:function(n){Ot(n._path)}});rt.vml&&wr.include(Dp);function hu(n){return rt.svg||rt.vml?new wr(n):null}me.include({getRenderer:function(n){var r=n.options.renderer||this._getPaneRenderer(n.options.pane)||this.options.renderer||this._renderer;return r||(r=this._renderer=this._createRenderer()),this.hasLayer(r)||this.addLayer(r),r},_getPaneRenderer:function(n){if(n==="overlayPane"||n===void 0)return!1;var r=this._paneRenderers[n];return r===void 0&&(r=this._createRenderer({pane:n}),this._paneRenderers[n]=r),r},_createRenderer:function(n){return this.options.preferCanvas&&cu(n)||hu(n)}});var uu=Ss.extend({initialize:function(n,r){Ss.prototype.initialize.call(this,this._boundsToLatLngs(n),r)},setBounds:function(n){return this.setLatLngs(this._boundsToLatLngs(n))},_boundsToLatLngs:function(n){return n=gt(n),[n.getSouthWest(),n.getNorthWest(),n.getNorthEast(),n.getSouthEast()]}});function Np(n,r){return new uu(n,r)}wr.create=No,wr.pointsToPath=ae,mi.geometryToLayer=Ao,mi.coordsToLatLng=jl,mi.coordsToLatLngs=Co,mi.latLngToCoords=$l,mi.latLngsToCoords=Po,mi.getFeature=ws,mi.asFeature=Ro,me.mergeOptions({boxZoom:!0});var du=Yn.extend({initialize:function(n){this._map=n,this._container=n._container,this._pane=n._panes.overlayPane,this._resetStateTimeout=0,n.on("unload",this._destroy,this)},addHooks:function(){Gt(this._container,"mousedown",this._onMouseDown,this)},removeHooks:function(){Ce(this._container,"mousedown",this._onMouseDown,this)},moved:function(){return this._moved},_destroy:function(){W(this._pane),delete this._pane},_resetState:function(){this._resetStateTimeout=0,this._moved=!1},_clearDeferredResetState:function(){this._resetStateTimeout!==0&&(clearTimeout(this._resetStateTimeout),this._resetStateTimeout=0)},_onMouseDown:function(n){if(!n.shiftKey||n.which!==1&&n.button!==1)return!1;this._clearDeferredResetState(),this._resetState(),Ft(),Ge(),this._startPoint=this._map.mouseEventToContainerPoint(n),Gt(document,{contextmenu:as,mousemove:this._onMouseMove,mouseup:this._onMouseUp,keydown:this._onKeyDown},this)},_onMouseMove:function(n){this._moved||(this._moved=!0,this._box=Z("div","leaflet-zoom-box",this._container),ht(this._container,"leaflet-crosshair"),this._map.fire("boxzoomstart")),this._point=this._map.mouseEventToContainerPoint(n);var r=new $(this._point,this._startPoint),l=r.getSize();jt(this._box,r.min),this._box.style.width=l.x+"px",this._box.style.height=l.y+"px"},_finish:function(){this._moved&&(W(this._box),Pt(this._container,"leaflet-crosshair")),ze(),Ri(),Ce(document,{contextmenu:as,mousemove:this._onMouseMove,mouseup:this._onMouseUp,keydown:this._onKeyDown},this)},_onMouseUp:function(n){if(!(n.which!==1&&n.button!==1)&&(this._finish(),!!this._moved)){this._clearDeferredResetState(),this._resetStateTimeout=setTimeout(o(this._resetState,this),0);var r=new _t(this._map.containerPointToLatLng(this._startPoint),this._map.containerPointToLatLng(this._point));this._map.fitBounds(r).fire("boxzoomend",{boxZoomBounds:r})}},_onKeyDown:function(n){n.keyCode===27&&(this._finish(),this._clearDeferredResetState(),this._resetState())}});me.addInitHook("addHandler","boxZoom",du),me.mergeOptions({doubleClickZoom:!0});var fu=Yn.extend({addHooks:function(){this._map.on("dblclick",this._onDoubleClick,this)},removeHooks:function(){this._map.off("dblclick",this._onDoubleClick,this)},_onDoubleClick:function(n){var r=this._map,l=r.getZoom(),u=r.options.zoomDelta,m=n.originalEvent.shiftKey?l-u:l+u;r.options.doubleClickZoom==="center"?r.setZoom(m):r.setZoomAround(n.containerPoint,m)}});me.addInitHook("addHandler","doubleClickZoom",fu),me.mergeOptions({dragging:!0,inertia:!0,inertiaDeceleration:3400,inertiaMaxSpeed:1/0,easeLinearity:.2,worldCopyJump:!1,maxBoundsViscosity:0});var pu=Yn.extend({addHooks:function(){if(!this._draggable){var n=this._map;this._draggable=new Li(n._mapPane,n._container),this._draggable.on({dragstart:this._onDragStart,drag:this._onDrag,dragend:this._onDragEnd},this),this._draggable.on("predrag",this._onPreDragLimit,this),n.options.worldCopyJump&&(this._draggable.on("predrag",this._onPreDragWrap,this),n.on("zoomend",this._onZoomEnd,this),n.whenReady(this._onZoomEnd,this))}ht(this._map._container,"leaflet-grab leaflet-touch-drag"),this._draggable.enable(),this._positions=[],this._times=[]},removeHooks:function(){Pt(this._map._container,"leaflet-grab"),Pt(this._map._container,"leaflet-touch-drag"),this._draggable.disable()},moved:function(){return this._draggable&&this._draggable._moved},moving:function(){return this._draggable&&this._draggable._moving},_onDragStart:function(){var n=this._map;if(n._stop(),this._map.options.maxBounds&&this._map.options.maxBoundsViscosity){var r=gt(this._map.options.maxBounds);this._offsetLimit=at(this._map.latLngToContainerPoint(r.getNorthWest()).multiplyBy(-1),this._map.latLngToContainerPoint(r.getSouthEast()).multiplyBy(-1).add(this._map.getSize())),this._viscosity=Math.min(1,Math.max(0,this._map.options.maxBoundsViscosity))}else this._offsetLimit=null;n.fire("movestart").fire("dragstart"),n.options.inertia&&(this._positions=[],this._times=[])},_onDrag:function(n){if(this._map.options.inertia){var r=this._lastTime=+new Date,l=this._lastPos=this._draggable._absPos||this._draggable._newPos;this._positions.push(l),this._times.push(r),this._prunePositions(r)}this._map.fire("move",n).fire("drag",n)},_prunePositions:function(n){for(;this._positions.length>1&&n-this._times[0]>50;)this._positions.shift(),this._times.shift()},_onZoomEnd:function(){var n=this._map.getSize().divideBy(2),r=this._map.latLngToLayerPoint([0,0]);this._initialWorldOffset=r.subtract(n).x,this._worldWidth=this._map.getPixelWorldBounds().getSize().x},_viscousLimit:function(n,r){return n-(n-r)*this._viscosity},_onPreDragLimit:function(){if(!(!this._viscosity||!this._offsetLimit)){var n=this._draggable._newPos.subtract(this._draggable._startPos),r=this._offsetLimit;n.x<r.min.x&&(n.x=this._viscousLimit(n.x,r.min.x)),n.y<r.min.y&&(n.y=this._viscousLimit(n.y,r.min.y)),n.x>r.max.x&&(n.x=this._viscousLimit(n.x,r.max.x)),n.y>r.max.y&&(n.y=this._viscousLimit(n.y,r.max.y)),this._draggable._newPos=this._draggable._startPos.add(n)}},_onPreDragWrap:function(){var n=this._worldWidth,r=Math.round(n/2),l=this._initialWorldOffset,u=this._draggable._newPos.x,m=(u-r+l)%n+r-l,E=(u+r+l)%n-r-l,B=Math.abs(m+l)<Math.abs(E+l)?m:E;this._draggable._absPos=this._draggable._newPos.clone(),this._draggable._newPos.x=B},_onDragEnd:function(n){var r=this._map,l=r.options,u=!l.inertia||n.noInertia||this._times.length<2;if(r.fire("dragend",n),u)r.fire("moveend");else{this._prunePositions(+new Date);var m=this._lastPos.subtract(this._positions[0]),E=(this._lastTime-this._times[0])/1e3,B=l.easeLinearity,j=m.multiplyBy(B/E),it=j.distanceTo([0,0]),pt=Math.min(l.inertiaMaxSpeed,it),Ut=j.multiplyBy(pt/it),qt=pt/(l.inertiaDeceleration*B),he=Ut.multiplyBy(-qt/2).round();!he.x&&!he.y?r.fire("moveend"):(he=r._limitOffset(he,r.options.maxBounds),w(function(){r.panBy(he,{duration:qt,easeLinearity:B,noMoveStart:!0,animate:!0})}))}}});me.addInitHook("addHandler","dragging",pu),me.mergeOptions({keyboard:!0,keyboardPanDelta:80});var mu=Yn.extend({keyCodes:{left:[37],right:[39],down:[40],up:[38],zoomIn:[187,107,61,171],zoomOut:[189,109,54,173]},initialize:function(n){this._map=n,this._setPanDelta(n.options.keyboardPanDelta),this._setZoomDelta(n.options.zoomDelta)},addHooks:function(){var n=this._map._container;n.tabIndex<=0&&(n.tabIndex="0"),Gt(n,{focus:this._onFocus,blur:this._onBlur,mousedown:this._onMouseDown},this),this._map.on({focus:this._addHooks,blur:this._removeHooks},this)},removeHooks:function(){this._removeHooks(),Ce(this._map._container,{focus:this._onFocus,blur:this._onBlur,mousedown:this._onMouseDown},this),this._map.off({focus:this._addHooks,blur:this._removeHooks},this)},_onMouseDown:function(){if(!this._focused){var n=document.body,r=document.documentElement,l=n.scrollTop||r.scrollTop,u=n.scrollLeft||r.scrollLeft;this._map._container.focus(),window.scrollTo(u,l)}},_onFocus:function(){this._focused=!0,this._map.fire("focus")},_onBlur:function(){this._focused=!1,this._map.fire("blur")},_setPanDelta:function(n){var r=this._panKeys={},l=this.keyCodes,u,m;for(u=0,m=l.left.length;u<m;u++)r[l.left[u]]=[-1*n,0];for(u=0,m=l.right.length;u<m;u++)r[l.right[u]]=[n,0];for(u=0,m=l.down.length;u<m;u++)r[l.down[u]]=[0,n];for(u=0,m=l.up.length;u<m;u++)r[l.up[u]]=[0,-1*n]},_setZoomDelta:function(n){var r=this._zoomKeys={},l=this.keyCodes,u,m;for(u=0,m=l.zoomIn.length;u<m;u++)r[l.zoomIn[u]]=n;for(u=0,m=l.zoomOut.length;u<m;u++)r[l.zoomOut[u]]=-n},_addHooks:function(){Gt(document,"keydown",this._onKeyDown,this)},_removeHooks:function(){Ce(document,"keydown",this._onKeyDown,this)},_onKeyDown:function(n){if(!(n.altKey||n.ctrlKey||n.metaKey)){var r=n.keyCode,l=this._map,u;if(r in this._panKeys){if(!l._panAnim||!l._panAnim._inProgress)if(u=this._panKeys[r],n.shiftKey&&(u=Q(u).multiplyBy(3)),l.options.maxBounds&&(u=l._limitOffset(Q(u),l.options.maxBounds)),l.options.worldCopyJump){var m=l.wrapLatLng(l.unproject(l.project(l.getCenter()).add(u)));l.panTo(m)}else l.panBy(u)}else if(r in this._zoomKeys)l.setZoom(l.getZoom()+(n.shiftKey?3:1)*this._zoomKeys[r]);else if(r===27&&l._popup&&l._popup.options.closeOnEscapeKey)l.closePopup();else return;as(n)}}});me.addInitHook("addHandler","keyboard",mu),me.mergeOptions({scrollWheelZoom:!0,wheelDebounceTime:40,wheelPxPerZoomLevel:60});var gu=Yn.extend({addHooks:function(){Gt(this._map._container,"wheel",this._onWheelScroll,this),this._delta=0},removeHooks:function(){Ce(this._map._container,"wheel",this._onWheelScroll,this)},_onWheelScroll:function(n){var r=kh(n),l=this._map.options.wheelDebounceTime;this._delta+=r,this._lastMousePos=this._map.mouseEventToContainerPoint(n),this._startTime||(this._startTime=+new Date);var u=Math.max(l-(+new Date-this._startTime),0);clearTimeout(this._timer),this._timer=setTimeout(o(this._performZoom,this),u),as(n)},_performZoom:function(){var n=this._map,r=n.getZoom(),l=this._map.options.zoomSnap||0;n._stop();var u=this._delta/(this._map.options.wheelPxPerZoomLevel*4),m=4*Math.log(2/(1+Math.exp(-Math.abs(u))))/Math.LN2,E=l?Math.ceil(m/l)*l:m,B=n._limitZoom(r+(this._delta>0?E:-E))-r;this._delta=0,this._startTime=null,B&&(n.options.scrollWheelZoom==="center"?n.setZoom(r+B):n.setZoomAround(this._lastMousePos,r+B))}});me.addInitHook("addHandler","scrollWheelZoom",gu);var Op=600;me.mergeOptions({tapHold:rt.touchNative&&rt.safari&&rt.mobile,tapTolerance:15});var _u=Yn.extend({addHooks:function(){Gt(this._map._container,"touchstart",this._onDown,this)},removeHooks:function(){Ce(this._map._container,"touchstart",this._onDown,this)},_onDown:function(n){if(clearTimeout(this._holdTimeout),n.touches.length===1){var r=n.touches[0];this._startPos=this._newPos=new q(r.clientX,r.clientY),this._holdTimeout=setTimeout(o(function(){this._cancel(),this._isTapValid()&&(Gt(document,"touchend",je),Gt(document,"touchend touchcancel",this._cancelClickPrevent),this._simulateEvent("contextmenu",r))},this),Op),Gt(document,"touchend touchcancel contextmenu",this._cancel,this),Gt(document,"touchmove",this._onMove,this)}},_cancelClickPrevent:function n(){Ce(document,"touchend",je),Ce(document,"touchend touchcancel",n)},_cancel:function(){clearTimeout(this._holdTimeout),Ce(document,"touchend touchcancel contextmenu",this._cancel,this),Ce(document,"touchmove",this._onMove,this)},_onMove:function(n){var r=n.touches[0];this._newPos=new q(r.clientX,r.clientY)},_isTapValid:function(){return this._newPos.distanceTo(this._startPos)<=this._map.options.tapTolerance},_simulateEvent:function(n,r){var l=new MouseEvent(n,{bubbles:!0,cancelable:!0,view:window,screenX:r.screenX,screenY:r.screenY,clientX:r.clientX,clientY:r.clientY});l._simulated=!0,r.target.dispatchEvent(l)}});me.addInitHook("addHandler","tapHold",_u),me.mergeOptions({touchZoom:rt.touch,bounceAtZoomLimits:!0});var vu=Yn.extend({addHooks:function(){ht(this._map._container,"leaflet-touch-zoom"),Gt(this._map._container,"touchstart",this._onTouchStart,this)},removeHooks:function(){Pt(this._map._container,"leaflet-touch-zoom"),Ce(this._map._container,"touchstart",this._onTouchStart,this)},_onTouchStart:function(n){var r=this._map;if(!(!n.touches||n.touches.length!==2||r._animatingZoom||this._zooming)){var l=r.mouseEventToContainerPoint(n.touches[0]),u=r.mouseEventToContainerPoint(n.touches[1]);this._centerPoint=r.getSize()._divideBy(2),this._startLatLng=r.containerPointToLatLng(this._centerPoint),r.options.touchZoom!=="center"&&(this._pinchStartLatLng=r.containerPointToLatLng(l.add(u)._divideBy(2))),this._startDist=l.distanceTo(u),this._startZoom=r.getZoom(),this._moved=!1,this._zooming=!0,r._stop(),Gt(document,"touchmove",this._onTouchMove,this),Gt(document,"touchend touchcancel",this._onTouchEnd,this),je(n)}},_onTouchMove:function(n){if(!(!n.touches||n.touches.length!==2||!this._zooming)){var r=this._map,l=r.mouseEventToContainerPoint(n.touches[0]),u=r.mouseEventToContainerPoint(n.touches[1]),m=l.distanceTo(u)/this._startDist;if(this._zoom=r.getScaleZoom(m,this._startZoom),!r.options.bounceAtZoomLimits&&(this._zoom<r.getMinZoom()&&m<1||this._zoom>r.getMaxZoom()&&m>1)&&(this._zoom=r._limitZoom(this._zoom)),r.options.touchZoom==="center"){if(this._center=this._startLatLng,m===1)return}else{var E=l._add(u)._divideBy(2)._subtract(this._centerPoint);if(m===1&&E.x===0&&E.y===0)return;this._center=r.unproject(r.project(this._pinchStartLatLng,this._zoom).subtract(E),this._zoom)}this._moved||(r._moveStart(!0,!1),this._moved=!0),A(this._animRequest);var B=o(r._move,r,this._center,this._zoom,{pinch:!0,round:!1},void 0);this._animRequest=w(B,this,!0),je(n)}},_onTouchEnd:function(){if(!this._moved||!this._zooming){this._zooming=!1;return}this._zooming=!1,A(this._animRequest),Ce(document,"touchmove",this._onTouchMove,this),Ce(document,"touchend touchcancel",this._onTouchEnd,this),this._map.options.zoomAnimation?this._map._animateZoom(this._center,this._map._limitZoom(this._zoom),!0,this._map.options.zoomSnap):this._map._resetView(this._center,this._map._limitZoom(this._zoom))}});me.addInitHook("addHandler","touchZoom",vu),me.BoxZoom=du,me.DoubleClickZoom=fu,me.Drag=pu,me.Keyboard=mu,me.ScrollWheelZoom=gu,me.TapHold=_u,me.TouchZoom=vu,i.Bounds=$,i.Browser=rt,i.CRS=St,i.Canvas=lu,i.Circle=Kl,i.CircleMarker=Eo,i.Class=X,i.Control=Bn,i.DivIcon=ru,i.DivOverlay=Jn,i.DomEvent=Qf,i.DomUtil=ke,i.Draggable=Li,i.Evented=J,i.FeatureGroup=fi,i.GeoJSON=mi,i.GridLayer=Mr,i.Handler=Yn,i.Icon=Ms,i.ImageOverlay=Lo,i.LatLng=Dt,i.LatLngBounds=_t,i.Layer=zn,i.LayerGroup=bs,i.LineUtil=dp,i.Map=me,i.Marker=To,i.Mixin=op,i.Path=Ii,i.Point=q,i.PolyUtil=ap,i.Polygon=Ss,i.Polyline=pi,i.Popup=Io,i.PosAnimation=Hh,i.Projection=fp,i.Rectangle=uu,i.Renderer=gi,i.SVG=wr,i.SVGOverlay=su,i.TileLayer=Ts,i.Tooltip=Do,i.Transformation=$t,i.Util=z,i.VideoOverlay=iu,i.bind=o,i.bounds=at,i.canvas=cu,i.circle=bp,i.circleMarker=yp,i.control=xr,i.divIcon=Rp,i.extend=e,i.featureGroup=_p,i.geoJSON=nu,i.geoJson=wp,i.gridLayer=Lp,i.icon=vp,i.imageOverlay=Tp,i.latLng=tt,i.latLngBounds=gt,i.layerGroup=gp,i.map=tp,i.marker=xp,i.point=Q,i.polygon=Sp,i.polyline=Mp,i.popup=Cp,i.rectangle=Np,i.setOptions=v,i.stamp=c,i.svg=hu,i.svgOverlay=Ap,i.tileLayer=ou,i.tooltip=Pp,i.transformation=Ee,i.version=t,i.videoOverlay=Ep;var Up=window.L;i.noConflict=function(){return window.L=Up,this},window.L=i}))});var Xi={LEFT:0,MIDDLE:1,RIGHT:2,ROTATE:0,DOLLY:1,PAN:2},Zi={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},Ku=0,Rc=1,ju=2;var ms=1,$u=2,$s=3,qi=0,hn=1,ii=2,gs=0,Qs=1,Lc=2,Ic=3,Dc=4,Qu=5;var _s=100,td=101,ed=102,nd=103,id=104,sd=200,rd=201,od=202,ad=203,Nc=204,Oc=205,ld=206,cd=207,hd=208,ud=209,dd=210,fd=211,pd=212,md=213,gd=214,ca=0,ha=1,ua=2,Hs=3,da=4,fa=5,pa=6,ma=7,Uc=0,_d=1,vd=2,si=0,Fc=1,Bc=2,zc=3,kc=4,Hc=5,Gc=6,Vc=7;var Wc=300,Ai=301,Yi=302,Qr=303,to=304,Gs=1e3,$n=1001,ga=1002,Ue=1003,za=1004;var Xc=1005;var ln=1006,xd=1007;var vs=1008;var yn=1009,Zc=1010,qc=1011,tr=1012,ka=1013,Xn=1014,Un=1015,Zn=1016,Ha=1017,Ga=1018,xs=1020,Yc=35902,Jc=35899,Kc=1021,jc=1022,qn=1023,ei=1026,ri=1027,$c=1028,Va=1029,Ji=1030,Wa=1031;var Xa=1033,eo=33776,no=33777,io=33778,so=33779,Za=35840,qa=35841,Ya=35842,Ja=35843,Ka=36196,ja=37492,$a=37496,Qa=37488,tl=37489,ro=37490,el=37491,nl=37808,il=37809,sl=37810,rl=37811,ol=37812,al=37813,ll=37814,cl=37815,hl=37816,ul=37817,dl=37818,fl=37819,pl=37820,ml=37821,gl=36492,_l=36494,vl=36495,xl=36283,yl=36284,oo=36285,bl=36286;var Lr=2300,_a=2301,aa=2302,Sc=2303,wc=2400,Tc=2401,Ec=2402;var yd=3200;var Ml=0,bd=1,Ci="",on="srgb",Ir="srgb-linear",Dr="linear",xe="srgb";var la=7680;var Md=519,Sd=512,wd=513,Td=514,Qc=515,Ed=516,Ad=517,th=518,eh=519,Cd=35044;var nh="300 es",Nn=2e3,Vs=2001;function Qp(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}var tm={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(tm.Float16Array=Float16Array);function em(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function Nr(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Pd(){let i=Nr("canvas");return i.style.display="block",i}var Su={},Ws=null;function ih(...i){let t="THREE."+i.shift();Ws?Ws("log",t,...i):console.log(t,...i)}function Rd(i){let t=i[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=i[1];e&&e.isStackTrace?i[0]+=" "+e.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function Jt(...i){i=Rd(i);let t="THREE."+i.shift();if(Ws)Ws("warn",t,...i);else{let e=i[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...i)}}function Yt(...i){i=Rd(i);let t="THREE."+i.shift();if(Ws)Ws("error",t,...i);else{let e=i[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...i)}}function Qn(...i){let t=i.join(" ");t in Su||(Su[t]=!0,Jt(...i))}function Ld(i,t,e){return new Promise(function(s,o){function a(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:o();break;case i.TIMEOUT_EXPIRED:setTimeout(a,e);break;default:s()}}setTimeout(a,e)})}var Id={[ca]:ca,[ua]:pa,[da]:da,[Hs]:fa,[ha]:ha,[pa]:ua,[ma]:ma,[fa]:Hs},Wn=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let s=this._listeners;s[t]===void 0&&(s[t]=[]),s[t].indexOf(e)===-1&&s[t].push(e)}hasEventListener(t,e){let s=this._listeners;return s===void 0?!1:s[t]!==void 0&&s[t].indexOf(e)!==-1}removeEventListener(t,e){let s=this._listeners;if(s===void 0)return;let o=s[t];if(o!==void 0){let a=o.indexOf(e);a!==-1&&o.splice(a,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let s=e[t.type];if(s!==void 0){t.target=this;let o=s.slice(0);for(let a=0,c=o.length;a<c;a++)o[a].call(this,t);t.target=null}}},Qe=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],wu=1234567,Pr=Math.PI/180,Xs=180/Math.PI;function er(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,s=Math.random()*4294967295|0;return(Qe[i&255]+Qe[i>>8&255]+Qe[i>>16&255]+Qe[i>>24&255]+"-"+Qe[t&255]+Qe[t>>8&255]+"-"+Qe[t>>16&15|64]+Qe[t>>24&255]+"-"+Qe[e&63|128]+Qe[e>>8&255]+"-"+Qe[e>>16&255]+Qe[e>>24&255]+Qe[s&255]+Qe[s>>8&255]+Qe[s>>16&255]+Qe[s>>24&255]).toLowerCase()}function le(i,t,e){return Math.max(t,Math.min(e,i))}function sh(i,t){return(i%t+t)%t}function nm(i,t,e,s,o){return s+(i-t)*(o-s)/(e-t)}function im(i,t,e){return i!==t?(e-i)/(t-i):0}function Rr(i,t,e){return(1-e)*i+e*t}function sm(i,t,e,s){return Rr(i,t,1-Math.exp(-e*s))}function rm(i,t=1){return t-Math.abs(sh(i,t*2)-t)}function om(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*(3-2*i))}function am(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*i*(i*(i*6-15)+10))}function lm(i,t){return i+Math.floor(Math.random()*(t-i+1))}function cm(i,t){return i+Math.random()*(t-i)}function hm(i){return i*(.5-Math.random())}function um(i){i!==void 0&&(wu=i);let t=wu+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function dm(i){return i*Pr}function fm(i){return i*Xs}function pm(i){return i>0&&Number.isInteger(i)&&2**Math.round(Math.log2(i))===i}function mm(i){return Math.pow(2,Math.ceil(Math.log2(i)))}function ao(i){return Math.pow(2,Math.floor(Math.log2(i)))}function gm(i,t,e,s,o){let a=Math.cos,c=Math.sin,h=a(e/2),d=c(e/2),f=a((t+s)/2),p=c((t+s)/2),_=a((t-s)/2),g=c((t-s)/2),v=a((s-t)/2),M=c((s-t)/2);switch(o){case"XYX":i.set(h*p,d*_,d*g,h*f);break;case"YZY":i.set(d*g,h*p,d*_,h*f);break;case"ZXZ":i.set(d*_,d*g,h*p,h*f);break;case"XZX":i.set(h*p,d*M,d*v,h*f);break;case"YXY":i.set(d*v,h*p,d*M,h*f);break;case"ZYZ":i.set(d*M,d*v,h*p,h*f);break;default:Jt("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+o)}}function rh(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Dd(i,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return i;let e=rh(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/e,-1)}function Nd(i,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return i;let e=rh(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*e)}var oh={DEG2RAD:Pr,RAD2DEG:Xs,generateUUID:er,clamp:le,euclideanModulo:sh,mapLinear:nm,inverseLerp:im,lerp:Rr,damp:sm,pingpong:rm,smoothstep:om,smootherstep:am,randInt:lm,randFloat:cm,randFloatSpread:hm,seededRandom:um,degToRad:dm,radToDeg:fm,isPowerOfTwo:pm,ceilPowerOfTwo:mm,floorPowerOfTwo:ao,setQuaternionFromProperEuler:gm,normalize:Nd,denormalize:Dd},Zt=class{static{this.prototype.isVector2=!0}constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,s=this.y,o=t.elements;return this.x=o[0]*e+o[3]*s+o[6],this.y=o[1]*e+o[4]*s+o[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=le(this.x,t.x,e.x),this.y=le(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=le(this.x,t,e),this.y=le(this.y,t,e),this}clampLength(t,e){let s=this.length();return this.divideScalar(s||1).multiplyScalar(le(s,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let s=this.dot(t)/e;return Math.acos(le(s,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,s=this.y-t.y;return e*e+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,s){return this.x=t.x+(e.x-t.x)*s,this.y=t.y+(e.y-t.y)*s,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let s=Math.cos(e),o=Math.sin(e),a=this.x-t.x,c=this.y-t.y;return this.x=a*s-c*o+t.x,this.y=a*o+c*s+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Cn=class{constructor(t=0,e=0,s=0,o=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=s,this._w=o}static slerpFlat(t,e,s,o,a,c,h){let d=s[o+0],f=s[o+1],p=s[o+2],_=s[o+3],g=a[c+0],v=a[c+1],M=a[c+2],R=a[c+3];if(_!==R||d!==g||f!==v||p!==M){let b=d*g+f*v+p*M+_*R;b<0&&(g=-g,v=-v,M=-M,R=-R,b=-b);let y=1-h;if(b<.9995){let I=Math.acos(b),F=Math.sin(I);y=Math.sin(y*I)/F,h=Math.sin(h*I)/F,d=d*y+g*h,f=f*y+v*h,p=p*y+M*h,_=_*y+R*h}else{d=d*y+g*h,f=f*y+v*h,p=p*y+M*h,_=_*y+R*h;let I=1/Math.sqrt(d*d+f*f+p*p+_*_);d*=I,f*=I,p*=I,_*=I}}t[e]=d,t[e+1]=f,t[e+2]=p,t[e+3]=_}static multiplyQuaternionsFlat(t,e,s,o,a,c){let h=s[o],d=s[o+1],f=s[o+2],p=s[o+3],_=a[c],g=a[c+1],v=a[c+2],M=a[c+3];return t[e]=h*M+p*_+d*v-f*g,t[e+1]=d*M+p*g+f*_-h*v,t[e+2]=f*M+p*v+h*g-d*_,t[e+3]=p*M-h*_-d*g-f*v,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,s,o){return this._x=t,this._y=e,this._z=s,this._w=o,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let s=t._x,o=t._y,a=t._z,c=t._order,h=Math.cos,d=Math.sin,f=h(s/2),p=h(o/2),_=h(a/2),g=d(s/2),v=d(o/2),M=d(a/2);switch(c){case"XYZ":this._x=g*p*_+f*v*M,this._y=f*v*_-g*p*M,this._z=f*p*M+g*v*_,this._w=f*p*_-g*v*M;break;case"YXZ":this._x=g*p*_+f*v*M,this._y=f*v*_-g*p*M,this._z=f*p*M-g*v*_,this._w=f*p*_+g*v*M;break;case"ZXY":this._x=g*p*_-f*v*M,this._y=f*v*_+g*p*M,this._z=f*p*M+g*v*_,this._w=f*p*_-g*v*M;break;case"ZYX":this._x=g*p*_-f*v*M,this._y=f*v*_+g*p*M,this._z=f*p*M-g*v*_,this._w=f*p*_+g*v*M;break;case"YZX":this._x=g*p*_+f*v*M,this._y=f*v*_+g*p*M,this._z=f*p*M-g*v*_,this._w=f*p*_-g*v*M;break;case"XZY":this._x=g*p*_-f*v*M,this._y=f*v*_-g*p*M,this._z=f*p*M+g*v*_,this._w=f*p*_+g*v*M;break;default:Jt("Quaternion: .setFromEuler() encountered an unknown order: "+c)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let s=e/2,o=Math.sin(s);return this._x=t.x*o,this._y=t.y*o,this._z=t.z*o,this._w=Math.cos(s),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,s=e[0],o=e[4],a=e[8],c=e[1],h=e[5],d=e[9],f=e[2],p=e[6],_=e[10],g=s+h+_;if(g>0){let v=.5/Math.sqrt(g+1);this._w=.25/v,this._x=(p-d)*v,this._y=(a-f)*v,this._z=(c-o)*v}else if(s>h&&s>_){let v=2*Math.sqrt(1+s-h-_);this._w=(p-d)/v,this._x=.25*v,this._y=(o+c)/v,this._z=(a+f)/v}else if(h>_){let v=2*Math.sqrt(1+h-s-_);this._w=(a-f)/v,this._x=(o+c)/v,this._y=.25*v,this._z=(d+p)/v}else{let v=2*Math.sqrt(1+_-s-h);this._w=(c-o)/v,this._x=(a+f)/v,this._y=(d+p)/v,this._z=.25*v}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let s=t.dot(e)+1;return s<1e-8?(s=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=s):(this._x=0,this._y=-t.z,this._z=t.y,this._w=s)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=s),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(le(this.dot(t),-1,1)))}rotateTowards(t,e){let s=this.angleTo(t);if(s===0)return this;let o=Math.min(1,e/s);return this.slerp(t,o),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let s=t._x,o=t._y,a=t._z,c=t._w,h=e._x,d=e._y,f=e._z,p=e._w;return this._x=s*p+c*h+o*f-a*d,this._y=o*p+c*d+a*h-s*f,this._z=a*p+c*f+s*d-o*h,this._w=c*p-s*h-o*d-a*f,this._onChangeCallback(),this}slerp(t,e){let s=t._x,o=t._y,a=t._z,c=t._w,h=this.dot(t);h<0&&(s=-s,o=-o,a=-a,c=-c,h=-h);let d=1-e;if(h<.9995){let f=Math.acos(h),p=Math.sin(f);d=Math.sin(d*f)/p,e=Math.sin(e*f)/p,this._x=this._x*d+s*e,this._y=this._y*d+o*e,this._z=this._z*d+a*e,this._w=this._w*d+c*e,this._onChangeCallback()}else this._x=this._x*d+s*e,this._y=this._y*d+o*e,this._z=this._z*d+a*e,this._w=this._w*d+c*e,this.normalize();return this}slerpQuaternions(t,e,s){return this.copy(t).slerp(e,s)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),s=Math.random(),o=Math.sqrt(1-s),a=Math.sqrt(s);return this.set(o*Math.sin(t),o*Math.cos(t),a*Math.sin(e),a*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},et=class{static{this.prototype.isVector3=!0}constructor(t=0,e=0,s=0){this.x=t,this.y=e,this.z=s}set(t,e,s){return s===void 0&&(s=this.z),this.x=t,this.y=e,this.z=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Tu.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Tu.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,s=this.y,o=this.z,a=t.elements;return this.x=a[0]*e+a[3]*s+a[6]*o,this.y=a[1]*e+a[4]*s+a[7]*o,this.z=a[2]*e+a[5]*s+a[8]*o,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,s=this.y,o=this.z,a=t.elements,c=1/(a[3]*e+a[7]*s+a[11]*o+a[15]);return this.x=(a[0]*e+a[4]*s+a[8]*o+a[12])*c,this.y=(a[1]*e+a[5]*s+a[9]*o+a[13])*c,this.z=(a[2]*e+a[6]*s+a[10]*o+a[14])*c,this}applyQuaternion(t){let e=this.x,s=this.y,o=this.z,a=t.x,c=t.y,h=t.z,d=t.w,f=2*(c*o-h*s),p=2*(h*e-a*o),_=2*(a*s-c*e);return this.x=e+d*f+c*_-h*p,this.y=s+d*p+h*f-a*_,this.z=o+d*_+a*p-c*f,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,s=this.y,o=this.z,a=t.elements;return this.x=a[0]*e+a[4]*s+a[8]*o,this.y=a[1]*e+a[5]*s+a[9]*o,this.z=a[2]*e+a[6]*s+a[10]*o,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=le(this.x,t.x,e.x),this.y=le(this.y,t.y,e.y),this.z=le(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=le(this.x,t,e),this.y=le(this.y,t,e),this.z=le(this.z,t,e),this}clampLength(t,e){let s=this.length();return this.divideScalar(s||1).multiplyScalar(le(s,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,s){return this.x=t.x+(e.x-t.x)*s,this.y=t.y+(e.y-t.y)*s,this.z=t.z+(e.z-t.z)*s,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let s=t.x,o=t.y,a=t.z,c=e.x,h=e.y,d=e.z;return this.x=o*d-a*h,this.y=a*c-s*d,this.z=s*h-o*c,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let s=t.dot(this)/e;return this.copy(t).multiplyScalar(s)}projectOnPlane(t){return ec.copy(this).projectOnVector(t),this.sub(ec)}reflect(t){return this.sub(ec.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let s=this.dot(t)/e;return Math.acos(le(s,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,s=this.y-t.y,o=this.z-t.z;return e*e+s*s+o*o}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,s){let o=Math.sin(e)*t;return this.x=o*Math.sin(s),this.y=Math.cos(e)*t,this.z=o*Math.cos(s),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,s){return this.x=t*Math.sin(e),this.y=s,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),s=this.setFromMatrixColumn(t,1).length(),o=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=s,this.z=o,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,s=Math.sqrt(1-e*e);return this.x=s*Math.cos(t),this.y=e,this.z=s*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},ec=new et,Tu=new Cn,te=class{static{this.prototype.isMatrix3=!0}constructor(t,e,s,o,a,c,h,d,f){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,s,o,a,c,h,d,f)}set(t,e,s,o,a,c,h,d,f){let p=this.elements;return p[0]=t,p[1]=o,p[2]=h,p[3]=e,p[4]=a,p[5]=d,p[6]=s,p[7]=c,p[8]=f,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,s=t.elements;return e[0]=s[0],e[1]=s[1],e[2]=s[2],e[3]=s[3],e[4]=s[4],e[5]=s[5],e[6]=s[6],e[7]=s[7],e[8]=s[8],this}extractBasis(t,e,s){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),s.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let s=t.elements,o=e.elements,a=this.elements,c=s[0],h=s[3],d=s[6],f=s[1],p=s[4],_=s[7],g=s[2],v=s[5],M=s[8],R=o[0],b=o[3],y=o[6],I=o[1],F=o[4],N=o[7],O=o[2],C=o[5],x=o[8];return a[0]=c*R+h*I+d*O,a[3]=c*b+h*F+d*C,a[6]=c*y+h*N+d*x,a[1]=f*R+p*I+_*O,a[4]=f*b+p*F+_*C,a[7]=f*y+p*N+_*x,a[2]=g*R+v*I+M*O,a[5]=g*b+v*F+M*C,a[8]=g*y+v*N+M*x,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],s=t[1],o=t[2],a=t[3],c=t[4],h=t[5],d=t[6],f=t[7],p=t[8];return e*c*p-e*h*f-s*a*p+s*h*d+o*a*f-o*c*d}invert(){let t=this.elements,e=t[0],s=t[1],o=t[2],a=t[3],c=t[4],h=t[5],d=t[6],f=t[7],p=t[8],_=p*c-h*f,g=h*d-p*a,v=f*a-c*d,M=e*_+s*g+o*v;if(M===0)return this.set(0,0,0,0,0,0,0,0,0);let R=1/M;return t[0]=_*R,t[1]=(o*f-p*s)*R,t[2]=(h*s-o*c)*R,t[3]=g*R,t[4]=(p*e-o*d)*R,t[5]=(o*a-h*e)*R,t[6]=v*R,t[7]=(s*d-f*e)*R,t[8]=(c*e-s*a)*R,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,s,o,a,c,h){let d=Math.cos(a),f=Math.sin(a);return this.set(s*d,s*f,-s*(d*c+f*h)+c+t,-o*f,o*d,-o*(-f*c+d*h)+h+e,0,0,1),this}scale(t,e){return Qn("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(nc.makeScale(t,e)),this}rotate(t){return Qn("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(nc.makeRotation(-t)),this}translate(t,e){return Qn("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(nc.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),s=Math.sin(t);return this.set(e,-s,0,s,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,s=t.elements;for(let o=0;o<9;o++)if(e[o]!==s[o])return!1;return!0}fromArray(t,e=0){for(let s=0;s<9;s++)this.elements[s]=t[s+e];return this}toArray(t=[],e=0){let s=this.elements;return t[e]=s[0],t[e+1]=s[1],t[e+2]=s[2],t[e+3]=s[3],t[e+4]=s[4],t[e+5]=s[5],t[e+6]=s[6],t[e+7]=s[7],t[e+8]=s[8],t}clone(){return new this.constructor().fromArray(this.elements)}},nc=new te,Eu=new te().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Au=new te().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function _m(){let i={enabled:!0,workingColorSpace:Ir,spaces:{},convert:function(o,a,c){return this.enabled===!1||a===c||!a||!c||(this.spaces[a].transfer===xe&&(o.r=Mi(o.r),o.g=Mi(o.g),o.b=Mi(o.b)),this.spaces[a].primaries!==this.spaces[c].primaries&&(o.applyMatrix3(this.spaces[a].toXYZ),o.applyMatrix3(this.spaces[c].fromXYZ)),this.spaces[c].transfer===xe&&(o.r=ks(o.r),o.g=ks(o.g),o.b=ks(o.b))),o},workingToColorSpace:function(o,a){return this.convert(o,this.workingColorSpace,a)},colorSpaceToWorking:function(o,a){return this.convert(o,a,this.workingColorSpace)},getPrimaries:function(o){return this.spaces[o].primaries},getTransfer:function(o){return o===Ci?Dr:this.spaces[o].transfer},getToneMappingMode:function(o){return this.spaces[o].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(o,a=this.workingColorSpace){return o.fromArray(this.spaces[a].luminanceCoefficients)},define:function(o){Object.assign(this.spaces,o)},_getMatrix:function(o,a,c){return o.copy(this.spaces[c].fromXYZ).multiply(this.spaces[a].toXYZ)},_getDrawingBufferColorSpace:function(o){return this.spaces[o].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(o=this.workingColorSpace){return this.spaces[o].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],s=[.3127,.329];return i.define({[Ir]:{primaries:t,whitePoint:s,transfer:Dr,toXYZ:Eu,fromXYZ:Au,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:on},outputColorSpaceConfig:{drawingBufferColorSpace:on}},[on]:{primaries:t,whitePoint:s,transfer:xe,toXYZ:Eu,fromXYZ:Au,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:on}}}),i}var de=_m();function Mi(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function ks(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var As,va=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let s;if(t instanceof HTMLCanvasElement)s=t;else{As===void 0&&(As=Nr("canvas")),As.width=t.width,As.height=t.height;let o=As.getContext("2d");t instanceof ImageData?o.putImageData(t,0,0):o.drawImage(t,0,0,t.width,t.height),s=As}return s.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=Nr("canvas");e.width=t.width,e.height=t.height;let s=e.getContext("2d");s.drawImage(t,0,0,t.width,t.height);let o=s.getImageData(0,0,t.width,t.height),a=o.data;for(let c=0;c<a.length;c++)a[c]=Mi(a[c]/255)*255;return s.putImageData(o,0,0),e}else if(t.data){let e=t.data.slice(0);for(let s=0;s<e.length;s++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[s]=Math.floor(Mi(e[s]/255)*255):e[s]=Mi(e[s]);return{data:e,width:t.width,height:t.height}}else return Jt("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},vm=0,Zs=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:vm++}),this.uuid=er(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let s={uuid:this.uuid,url:""},o=this.data;if(o!==null){let a;if(Array.isArray(o)){a=[];for(let c=0,h=o.length;c<h;c++)o[c].isDataTexture?a.push(ic(o[c].image)):a.push(ic(o[c]))}else a=ic(o);s.url=a}return e||(t.images[this.uuid]=s),s}};function ic(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?va.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(Jt("Texture: Unable to serialize Texture."),{})}var xm=0,sc=new et,cn=class i extends Wn{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,s=$n,o=$n,a=ln,c=vs,h=qn,d=yn,f=i.DEFAULT_ANISOTROPY,p=Ci){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:xm++}),this.uuid=er(),this.name="",this.source=new Zs(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=s,this.wrapT=o,this.magFilter=a,this.minFilter=c,this.anisotropy=f,this.format=h,this.internalFormat=null,this.type=d,this.offset=new Zt(0,0),this.repeat=new Zt(1,1),this.center=new Zt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new te,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=p,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(sc).x}get height(){return this.source.getSize(sc).y}get depth(){return this.source.getSize(sc).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let s=t[e];if(s===void 0){Jt(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let o=this[e];if(o===void 0){Jt(`Texture.setValues(): property '${e}' does not exist.`);continue}o&&s&&o.isVector2&&s.isVector2||o&&s&&o.isVector3&&s.isVector3||o&&s&&o.isMatrix3&&s.isMatrix3?o.copy(s):this[e]=s}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let s={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(s.userData=this.userData),e||(t.textures[this.uuid]=s),s}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Wc)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Gs:t.x=t.x-Math.floor(t.x);break;case $n:t.x=t.x<0?0:1;break;case ga:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Gs:t.y=t.y-Math.floor(t.y);break;case $n:t.y=t.y<0?0:1;break;case ga:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};cn.DEFAULT_IMAGE=null;cn.DEFAULT_MAPPING=Wc;cn.DEFAULT_ANISOTROPY=1;var Pe=class{static{this.prototype.isVector4=!0}constructor(t=0,e=0,s=0,o=1){this.x=t,this.y=e,this.z=s,this.w=o}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,s,o){return this.x=t,this.y=e,this.z=s,this.w=o,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,s=this.y,o=this.z,a=this.w,c=t.elements;return this.x=c[0]*e+c[4]*s+c[8]*o+c[12]*a,this.y=c[1]*e+c[5]*s+c[9]*o+c[13]*a,this.z=c[2]*e+c[6]*s+c[10]*o+c[14]*a,this.w=c[3]*e+c[7]*s+c[11]*o+c[15]*a,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){let e=le(t.w,-1,1);this.w=2*Math.acos(e);let s=Math.sqrt(1-e*e);return s<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/s,this.y=t.y/s,this.z=t.z/s),this}setAxisAngleFromRotationMatrix(t){let e,s,o,a,d=t.elements,f=d[0],p=d[4],_=d[8],g=d[1],v=d[5],M=d[9],R=d[2],b=d[6],y=d[10];if(Math.abs(p-g)<.01&&Math.abs(_-R)<.01&&Math.abs(M-b)<.01){if(Math.abs(p+g)<.1&&Math.abs(_+R)<.1&&Math.abs(M+b)<.1&&Math.abs(f+v+y-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let F=(f+1)/2,N=(v+1)/2,O=(y+1)/2,C=(p+g)/4,x=(_+R)/4,P=(M+b)/4;return F>N&&F>O?F<.01?(s=0,o=.707106781,a=.707106781):(s=Math.sqrt(F),o=C/s,a=x/s):N>O?N<.01?(s=.707106781,o=0,a=.707106781):(o=Math.sqrt(N),s=C/o,a=P/o):O<.01?(s=.707106781,o=.707106781,a=0):(a=Math.sqrt(O),s=x/a,o=P/a),this.set(s,o,a,e),this}let I=Math.sqrt((b-M)*(b-M)+(_-R)*(_-R)+(g-p)*(g-p));return Math.abs(I)<.001&&(I=1),this.x=(b-M)/I,this.y=(_-R)/I,this.z=(g-p)/I,this.w=Math.acos((f+v+y-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=le(this.x,t.x,e.x),this.y=le(this.y,t.y,e.y),this.z=le(this.z,t.z,e.z),this.w=le(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=le(this.x,t,e),this.y=le(this.y,t,e),this.z=le(this.z,t,e),this.w=le(this.w,t,e),this}clampLength(t,e){let s=this.length();return this.divideScalar(s||1).multiplyScalar(le(s,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,s){return this.x=t.x+(e.x-t.x)*s,this.y=t.y+(e.y-t.y)*s,this.z=t.z+(e.z-t.z)*s,this.w=t.w+(e.w-t.w)*s,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},xa=class extends Wn{constructor(t=1,e=1,s={}){super(),s=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:ln,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},s),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=s.depth,this.scissor=new Pe(0,0,t,e),this.scissorTest=!1,this.viewport=new Pe(0,0,t,e),this.textures=[];let o=s.count;for(let a=0;a<o;a++)this.textures[a]=new cn({width:t,height:e,depth:s.depth}),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(s),this.depthBuffer=s.depthBuffer,this.stencilBuffer=s.stencilBuffer,this.resolveColorBuffer=s.resolveColorBuffer,this.resolveDepthBuffer=s.resolveDepthBuffer,this.resolveStencilBuffer=s.resolveStencilBuffer,this.storeMultisampledColorBuffer=s.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=s.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=s.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=s.depthTexture,this.samples=s.samples,this.multiview=s.multiview,this.useArrayDepthTexture=s.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:ln,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let s=0;s<this.textures.length;s++)this.textures[s].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,s=1){if(this.width!==t||this.height!==e||this.depth!==s){this.width=t,this.height=e,this.depth=s;for(let a=0,c=this.textures.length;a<c;a++){let h=this.textures[a],d=h.images?h.images[0]:h.image;d.width=t,d.height=e,d.depth=s,h.isData3DTexture!==!0&&(h.isArrayTexture=d.depth>1)}let o=this._depthTexture;this.textures.length===0&&o!==null&&o.renderTarget===this&&(o.image.width=t,o.image.height=e,o.image.depth=s),this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,s=t.textures.length;e<s;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let o=Object.assign({},t.textures[e].image);this.textures[e].source=new Zs(o)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},Pn=class extends xa{constructor(t=1,e=1,s={}){super(t,e,s),this.isWebGLRenderTarget=!0}},Or=class extends cn{constructor(t=null,e=1,s=1,o=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:s,depth:o},this.magFilter=Ue,this.minFilter=Ue,this.wrapR=$n,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var ya=class extends cn{constructor(t=null,e=1,s=1,o=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:s,depth:o},this.magFilter=Ue,this.minFilter=Ue,this.wrapR=$n,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var De=class i{static{this.prototype.isMatrix4=!0}constructor(t,e,s,o,a,c,h,d,f,p,_,g,v,M,R,b){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,s,o,a,c,h,d,f,p,_,g,v,M,R,b)}set(t,e,s,o,a,c,h,d,f,p,_,g,v,M,R,b){let y=this.elements;return y[0]=t,y[4]=e,y[8]=s,y[12]=o,y[1]=a,y[5]=c,y[9]=h,y[13]=d,y[2]=f,y[6]=p,y[10]=_,y[14]=g,y[3]=v,y[7]=M,y[11]=R,y[15]=b,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(t){let e=this.elements,s=t.elements;return e[0]=s[0],e[1]=s[1],e[2]=s[2],e[3]=s[3],e[4]=s[4],e[5]=s[5],e[6]=s[6],e[7]=s[7],e[8]=s[8],e[9]=s[9],e[10]=s[10],e[11]=s[11],e[12]=s[12],e[13]=s[13],e[14]=s[14],e[15]=s[15],this}copyPosition(t){let e=this.elements,s=t.elements;return e[12]=s[12],e[13]=s[13],e[14]=s[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,s){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),s.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),s.setFromMatrixColumn(this,2),this)}makeBasis(t,e,s){return this.set(t.x,e.x,s.x,0,t.y,e.y,s.y,0,t.z,e.z,s.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,s=t.elements,o=1/Cs.setFromMatrixColumn(t,0).length(),a=1/Cs.setFromMatrixColumn(t,1).length(),c=1/Cs.setFromMatrixColumn(t,2).length();return e[0]=s[0]*o,e[1]=s[1]*o,e[2]=s[2]*o,e[3]=0,e[4]=s[4]*a,e[5]=s[5]*a,e[6]=s[6]*a,e[7]=0,e[8]=s[8]*c,e[9]=s[9]*c,e[10]=s[10]*c,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,s=t.x,o=t.y,a=t.z,c=Math.cos(s),h=Math.sin(s),d=Math.cos(o),f=Math.sin(o),p=Math.cos(a),_=Math.sin(a);if(t.order==="XYZ"){let g=c*p,v=c*_,M=h*p,R=h*_;e[0]=d*p,e[4]=-d*_,e[8]=f,e[1]=v+M*f,e[5]=g-R*f,e[9]=-h*d,e[2]=R-g*f,e[6]=M+v*f,e[10]=c*d}else if(t.order==="YXZ"){let g=d*p,v=d*_,M=f*p,R=f*_;e[0]=g+R*h,e[4]=M*h-v,e[8]=c*f,e[1]=c*_,e[5]=c*p,e[9]=-h,e[2]=v*h-M,e[6]=R+g*h,e[10]=c*d}else if(t.order==="ZXY"){let g=d*p,v=d*_,M=f*p,R=f*_;e[0]=g-R*h,e[4]=-c*_,e[8]=M+v*h,e[1]=v+M*h,e[5]=c*p,e[9]=R-g*h,e[2]=-c*f,e[6]=h,e[10]=c*d}else if(t.order==="ZYX"){let g=c*p,v=c*_,M=h*p,R=h*_;e[0]=d*p,e[4]=M*f-v,e[8]=g*f+R,e[1]=d*_,e[5]=R*f+g,e[9]=v*f-M,e[2]=-f,e[6]=h*d,e[10]=c*d}else if(t.order==="YZX"){let g=c*d,v=c*f,M=h*d,R=h*f;e[0]=d*p,e[4]=R-g*_,e[8]=M*_+v,e[1]=_,e[5]=c*p,e[9]=-h*p,e[2]=-f*p,e[6]=v*_+M,e[10]=g-R*_}else if(t.order==="XZY"){let g=c*d,v=c*f,M=h*d,R=h*f;e[0]=d*p,e[4]=-_,e[8]=f*p,e[1]=g*_+R,e[5]=c*p,e[9]=v*_-M,e[2]=M*_-v,e[6]=h*p,e[10]=R*_+g}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(ym,t,bm)}lookAt(t,e,s){let o=this.elements;return Tn.subVectors(t,e),Tn.lengthSq()===0&&(Tn.z=1),Tn.normalize(),Di.crossVectors(s,Tn),Di.lengthSq()===0&&(Math.abs(s.z)===1?Tn.x+=1e-4:Tn.z+=1e-4,Tn.normalize(),Di.crossVectors(s,Tn)),Di.normalize(),Uo.crossVectors(Tn,Di),o[0]=Di.x,o[4]=Uo.x,o[8]=Tn.x,o[1]=Di.y,o[5]=Uo.y,o[9]=Tn.y,o[2]=Di.z,o[6]=Uo.z,o[10]=Tn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let s=t.elements,o=e.elements,a=this.elements,c=s[0],h=s[4],d=s[8],f=s[12],p=s[1],_=s[5],g=s[9],v=s[13],M=s[2],R=s[6],b=s[10],y=s[14],I=s[3],F=s[7],N=s[11],O=s[15],C=o[0],x=o[4],P=o[8],w=o[12],A=o[1],z=o[5],X=o[9],k=o[13],G=o[2],J=o[6],q=o[10],nt=o[14],Q=o[3],$=o[7],at=o[11],_t=o[15];return a[0]=c*C+h*A+d*G+f*Q,a[4]=c*x+h*z+d*J+f*$,a[8]=c*P+h*X+d*q+f*at,a[12]=c*w+h*k+d*nt+f*_t,a[1]=p*C+_*A+g*G+v*Q,a[5]=p*x+_*z+g*J+v*$,a[9]=p*P+_*X+g*q+v*at,a[13]=p*w+_*k+g*nt+v*_t,a[2]=M*C+R*A+b*G+y*Q,a[6]=M*x+R*z+b*J+y*$,a[10]=M*P+R*X+b*q+y*at,a[14]=M*w+R*k+b*nt+y*_t,a[3]=I*C+F*A+N*G+O*Q,a[7]=I*x+F*z+N*J+O*$,a[11]=I*P+F*X+N*q+O*at,a[15]=I*w+F*k+N*nt+O*_t,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],s=t[4],o=t[8],a=t[12],c=t[1],h=t[5],d=t[9],f=t[13],p=t[2],_=t[6],g=t[10],v=t[14],M=t[3],R=t[7],b=t[11],y=t[15],I=d*v-f*g,F=h*v-f*_,N=h*g-d*_,O=c*v-f*p,C=c*g-d*p,x=c*_-h*p;return e*(R*I-b*F+y*N)-s*(M*I-b*O+y*C)+o*(M*F-R*O+y*x)-a*(M*N-R*C+b*x)}determinantAffine(){let t=this.elements,e=t[0],s=t[4],o=t[8],a=t[1],c=t[5],h=t[9],d=t[2],f=t[6],p=t[10];return e*(c*p-h*f)-s*(a*p-h*d)+o*(a*f-c*d)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,s){let o=this.elements;return t.isVector3?(o[12]=t.x,o[13]=t.y,o[14]=t.z):(o[12]=t,o[13]=e,o[14]=s),this}invert(){let t=this.elements,e=t[0],s=t[1],o=t[2],a=t[3],c=t[4],h=t[5],d=t[6],f=t[7],p=t[8],_=t[9],g=t[10],v=t[11],M=t[12],R=t[13],b=t[14],y=t[15],I=e*h-s*c,F=e*d-o*c,N=e*f-a*c,O=s*d-o*h,C=s*f-a*h,x=o*f-a*d,P=p*R-_*M,w=p*b-g*M,A=p*y-v*M,z=_*b-g*R,X=_*y-v*R,k=g*y-v*b,G=I*k-F*X+N*z+O*A-C*w+x*P;if(G===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let J=1/G;return t[0]=(h*k-d*X+f*z)*J,t[1]=(o*X-s*k-a*z)*J,t[2]=(R*x-b*C+y*O)*J,t[3]=(g*C-_*x-v*O)*J,t[4]=(d*A-c*k-f*w)*J,t[5]=(e*k-o*A+a*w)*J,t[6]=(b*N-M*x-y*F)*J,t[7]=(p*x-g*N+v*F)*J,t[8]=(c*X-h*A+f*P)*J,t[9]=(s*A-e*X-a*P)*J,t[10]=(M*C-R*N+y*I)*J,t[11]=(_*N-p*C-v*I)*J,t[12]=(h*w-c*z-d*P)*J,t[13]=(e*z-s*w+o*P)*J,t[14]=(R*F-M*O-b*I)*J,t[15]=(p*O-_*F+g*I)*J,this}scale(t){let e=this.elements,s=t.x,o=t.y,a=t.z;return e[0]*=s,e[4]*=o,e[8]*=a,e[1]*=s,e[5]*=o,e[9]*=a,e[2]*=s,e[6]*=o,e[10]*=a,e[3]*=s,e[7]*=o,e[11]*=a,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],s=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],o=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,s,o))}makeTranslation(t,e,s){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,s,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),s=Math.sin(t);return this.set(1,0,0,0,0,e,-s,0,0,s,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),s=Math.sin(t);return this.set(e,0,s,0,0,1,0,0,-s,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),s=Math.sin(t);return this.set(e,-s,0,0,s,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let s=Math.cos(e),o=Math.sin(e),a=1-s,c=t.x,h=t.y,d=t.z,f=a*c,p=a*h;return this.set(f*c+s,f*h-o*d,f*d+o*h,0,f*h+o*d,p*h+s,p*d-o*c,0,f*d-o*h,p*d+o*c,a*d*d+s,0,0,0,0,1),this}makeScale(t,e,s){return this.set(t,0,0,0,0,e,0,0,0,0,s,0,0,0,0,1),this}makeShear(t,e,s,o,a,c){return this.set(1,s,a,0,t,1,c,0,e,o,1,0,0,0,0,1),this}compose(t,e,s){let o=this.elements,a=e._x,c=e._y,h=e._z,d=e._w,f=a+a,p=c+c,_=h+h,g=a*f,v=a*p,M=a*_,R=c*p,b=c*_,y=h*_,I=d*f,F=d*p,N=d*_,O=s.x,C=s.y,x=s.z;return o[0]=(1-(R+y))*O,o[1]=(v+N)*O,o[2]=(M-F)*O,o[3]=0,o[4]=(v-N)*C,o[5]=(1-(g+y))*C,o[6]=(b+I)*C,o[7]=0,o[8]=(M+F)*x,o[9]=(b-I)*x,o[10]=(1-(g+R))*x,o[11]=0,o[12]=t.x,o[13]=t.y,o[14]=t.z,o[15]=1,this}decompose(t,e,s){let o=this.elements;t.x=o[12],t.y=o[13],t.z=o[14];let a=this.determinantAffine();if(a===0)return s.set(1,1,1),e.identity(),this;let c=Cs.set(o[0],o[1],o[2]).length(),h=Cs.set(o[4],o[5],o[6]).length(),d=Cs.set(o[8],o[9],o[10]).length();a<0&&(c=-c),kn.copy(this);let f=1/c,p=1/h,_=1/d;return kn.elements[0]*=f,kn.elements[1]*=f,kn.elements[2]*=f,kn.elements[4]*=p,kn.elements[5]*=p,kn.elements[6]*=p,kn.elements[8]*=_,kn.elements[9]*=_,kn.elements[10]*=_,e.setFromRotationMatrix(kn),s.x=c,s.y=h,s.z=d,this}makePerspective(t,e,s,o,a,c,h=Nn,d=!1){let f=this.elements,p=2*a/(e-t),_=2*a/(s-o),g=(e+t)/(e-t),v=(s+o)/(s-o),M,R;if(d)M=a/(c-a),R=c*a/(c-a);else if(h===Nn)M=-(c+a)/(c-a),R=-2*c*a/(c-a);else if(h===Vs)M=-c/(c-a),R=-c*a/(c-a);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+h);return f[0]=p,f[4]=0,f[8]=g,f[12]=0,f[1]=0,f[5]=_,f[9]=v,f[13]=0,f[2]=0,f[6]=0,f[10]=M,f[14]=R,f[3]=0,f[7]=0,f[11]=-1,f[15]=0,this}makeOrthographic(t,e,s,o,a,c,h=Nn,d=!1){let f=this.elements,p=2/(e-t),_=2/(s-o),g=-(e+t)/(e-t),v=-(s+o)/(s-o),M,R;if(d)M=1/(c-a),R=c/(c-a);else if(h===Nn)M=-2/(c-a),R=-(c+a)/(c-a);else if(h===Vs)M=-1/(c-a),R=-a/(c-a);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+h);return f[0]=p,f[4]=0,f[8]=0,f[12]=g,f[1]=0,f[5]=_,f[9]=0,f[13]=v,f[2]=0,f[6]=0,f[10]=M,f[14]=R,f[3]=0,f[7]=0,f[11]=0,f[15]=1,this}equals(t){let e=this.elements,s=t.elements;for(let o=0;o<16;o++)if(e[o]!==s[o])return!1;return!0}fromArray(t,e=0){for(let s=0;s<16;s++)this.elements[s]=t[s+e];return this}toArray(t=[],e=0){let s=this.elements;return t[e]=s[0],t[e+1]=s[1],t[e+2]=s[2],t[e+3]=s[3],t[e+4]=s[4],t[e+5]=s[5],t[e+6]=s[6],t[e+7]=s[7],t[e+8]=s[8],t[e+9]=s[9],t[e+10]=s[10],t[e+11]=s[11],t[e+12]=s[12],t[e+13]=s[13],t[e+14]=s[14],t[e+15]=s[15],t}},Cs=new et,kn=new De,ym=new et(0,0,0),bm=new et(1,1,1),Di=new et,Uo=new et,Tn=new et,Cu=new De,Pu=new Cn,Si=class i{constructor(t=0,e=0,s=0,o=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=s,this._order=o}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,s,o=this._order){return this._x=t,this._y=e,this._z=s,this._order=o,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,s=!0){let o=t.elements,a=o[0],c=o[4],h=o[8],d=o[1],f=o[5],p=o[9],_=o[2],g=o[6],v=o[10];switch(e){case"XYZ":this._y=Math.asin(le(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(-p,v),this._z=Math.atan2(-c,a)):(this._x=Math.atan2(g,f),this._z=0);break;case"YXZ":this._x=Math.asin(-le(p,-1,1)),Math.abs(p)<.9999999?(this._y=Math.atan2(h,v),this._z=Math.atan2(d,f)):(this._y=Math.atan2(-_,a),this._z=0);break;case"ZXY":this._x=Math.asin(le(g,-1,1)),Math.abs(g)<.9999999?(this._y=Math.atan2(-_,v),this._z=Math.atan2(-c,f)):(this._y=0,this._z=Math.atan2(d,a));break;case"ZYX":this._y=Math.asin(-le(_,-1,1)),Math.abs(_)<.9999999?(this._x=Math.atan2(g,v),this._z=Math.atan2(d,a)):(this._x=0,this._z=Math.atan2(-c,f));break;case"YZX":this._z=Math.asin(le(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(-p,f),this._y=Math.atan2(-_,a)):(this._x=0,this._y=Math.atan2(h,v));break;case"XZY":this._z=Math.asin(-le(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(g,f),this._y=Math.atan2(h,a)):(this._x=Math.atan2(-p,v),this._y=0);break;default:Jt("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,s===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,s){return Cu.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Cu,e,s)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Pu.setFromEuler(this),this.setFromQuaternion(Pu,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Si.DEFAULT_ORDER="XYZ";var Ur=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},Mm=0,Ru=new et,Ps=new Cn,_i=new De,Fo=new et,Tr=new et,Sm=new et,wm=new Cn,Lu=new et(1,0,0),Iu=new et(0,1,0),Du=new et(0,0,1),Nu={type:"added"},Tm={type:"removed"},Rs={type:"childadded",child:null},rc={type:"childremoved",child:null},oc=!0,ac=!0,vn=class i extends Wn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Mm++}),this.uuid=er(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new et,e=new Si,s=new Cn,o=new et(1,1,1);function a(){s.setFromEuler(e,!1)}function c(){e.setFromQuaternion(s,void 0,!1)}e._onChange(a),s._onChange(c),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:s},scale:{configurable:!0,enumerable:!0,value:o},modelViewMatrix:{value:new De},normalMatrix:{value:new te}}),this.matrix=new De,this.matrixWorld=new De,this.matrixAutoUpdate=oc,this.matrixWorldAutoUpdate=ac,this.matrixWorldNeedsUpdate=!1,this.layers=new Ur,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Ps.setFromAxisAngle(t,e),this.quaternion.multiply(Ps),this}rotateOnWorldAxis(t,e){return Ps.setFromAxisAngle(t,e),this.quaternion.premultiply(Ps),this}rotateX(t){return this.rotateOnAxis(Lu,t)}rotateY(t){return this.rotateOnAxis(Iu,t)}rotateZ(t){return this.rotateOnAxis(Du,t)}translateOnAxis(t,e){return Ru.copy(t).applyQuaternion(this.quaternion),this.position.add(Ru.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Lu,t)}translateY(t){return this.translateOnAxis(Iu,t)}translateZ(t){return this.translateOnAxis(Du,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(_i.copy(this.matrixWorld).invert())}lookAt(t,e,s){t.isVector3?Fo.copy(t):Fo.set(t,e,s);let o=this.parent;this.updateWorldMatrix(!0,!1),Tr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?_i.lookAt(Tr,Fo,this.up):_i.lookAt(Fo,Tr,this.up),this.quaternion.setFromRotationMatrix(_i),o&&(_i.extractRotation(o.matrixWorld),Ps.setFromRotationMatrix(_i),this.quaternion.premultiply(Ps.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(Yt("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Nu),Rs.child=t,this.dispatchEvent(Rs),Rs.child=null):Yt("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let s=0;s<arguments.length;s++)this.remove(arguments[s]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Tm),rc.child=t,this.dispatchEvent(rc),rc.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),_i.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),_i.multiply(t.parent.matrixWorld)),t.applyMatrix4(_i),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Nu),Rs.child=t,this.dispatchEvent(Rs),Rs.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let s=0,o=this.children.length;s<o;s++){let c=this.children[s].getObjectByProperty(t,e);if(c!==void 0)return c}}getObjectsByProperty(t,e,s=[]){this[t]===e&&s.push(this);let o=this.children;for(let a=0,c=o.length;a<c;a++)o[a].getObjectsByProperty(t,e,s);return s}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Tr,t,Sm),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Tr,wm,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let s=0,o=e.length;s<o;s++)e[s].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let s=0,o=e.length;s<o;s++)e[s].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,s=t.y,o=t.z,a=this.matrix.elements;a[12]+=e-a[0]*e-a[4]*s-a[8]*o,a[13]+=s-a[1]*e-a[5]*s-a[9]*o,a[14]+=o-a[2]*e-a[6]*s-a[10]*o}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let s=0,o=e.length;s<o;s++)e[s].updateMatrixWorld(t)}updateWorldMatrix(t,e,s=!1){let o=this.parent;if(t===!0&&o!==null&&o.updateWorldMatrix(!0,!1)===!0&&(s=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||s)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,s=!0),e===!0){let a=this.children;for(let c=0,h=a.length;c<h;c++)a[c].updateWorldMatrix(!1,!0,s)}return s}toJSON(t){let e=t===void 0||typeof t=="string",s={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},s.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let o={};o.uuid=this.uuid,o.type=this.type,o.name=this.name,o.castShadow=this.castShadow,o.receiveShadow=this.receiveShadow,o.visible=this.visible,o.frustumCulled=this.frustumCulled,o.renderOrder=this.renderOrder,o.static=this.static,o.matrixAutoUpdate=this.matrixAutoUpdate,o.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(o.userData=this.userData),o.layers=this.layers.mask,o.matrix=this.matrix.toArray(),o.up=this.up.toArray(),this.pivot!==null&&(o.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(o.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(o.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(o.count=this.count),this.isInstancedMesh&&(o.type="InstancedMesh",o.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(o.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(o.morphTexture=this.morphTexture.toJSON(t))),this.isBatchedMesh&&(o.type="BatchedMesh",o.perObjectFrustumCulled=this.perObjectFrustumCulled,o.sortObjects=this.sortObjects,o.drawRanges=this._drawRanges,o.reservedRanges=this._reservedRanges,o.geometryInfo=this._geometryInfo.map(h=>({...h,boundingBox:h.boundingBox?h.boundingBox.toJSON():void 0,boundingSphere:h.boundingSphere?h.boundingSphere.toJSON():void 0})),o.instanceInfo=this._instanceInfo.map(h=>({...h})),o.availableInstanceIds=this._availableInstanceIds.slice(),o.availableGeometryIds=this._availableGeometryIds.slice(),o.nextIndexStart=this._nextIndexStart,o.nextVertexStart=this._nextVertexStart,o.geometryCount=this._geometryCount,o.maxInstanceCount=this._maxInstanceCount,o.maxVertexCount=this._maxVertexCount,o.maxIndexCount=this._maxIndexCount,o.geometryInitialized=this._geometryInitialized,o.matricesTexture=this._matricesTexture.toJSON(t),o.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(o.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(o.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(o.boundingBox=this.boundingBox.toJSON()));function a(h,d){return h[d.uuid]===void 0&&(h[d.uuid]=d.toJSON(t)),d.uuid}if(this.isScene)this.background&&(this.background.isColor?o.background=this.background.toJSON():this.background.isTexture&&(o.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(o.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){o.geometry=a(t.geometries,this.geometry);let h=this.geometry.parameters;if(h!==void 0&&h.shapes!==void 0){let d=h.shapes;if(Array.isArray(d))for(let f=0,p=d.length;f<p;f++){let _=d[f];a(t.shapes,_)}else a(t.shapes,d)}}if(this.isSkinnedMesh&&(o.bindMode=this.bindMode,o.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(a(t.skeletons,this.skeleton),o.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let h=[];for(let d=0,f=this.material.length;d<f;d++)h.push(a(t.materials,this.material[d]));o.material=h}else o.material=a(t.materials,this.material);if(this.children.length>0){o.children=[];for(let h=0;h<this.children.length;h++)o.children.push(this.children[h].toJSON(t).object)}if(this.animations.length>0){o.animations=[];for(let h=0;h<this.animations.length;h++){let d=this.animations[h];o.animations.push(a(t.animations,d))}}if(e){let h=c(t.geometries),d=c(t.materials),f=c(t.textures),p=c(t.images),_=c(t.shapes),g=c(t.skeletons),v=c(t.animations),M=c(t.nodes);h.length>0&&(s.geometries=h),d.length>0&&(s.materials=d),f.length>0&&(s.textures=f),p.length>0&&(s.images=p),_.length>0&&(s.shapes=_),g.length>0&&(s.skeletons=g),v.length>0&&(s.animations=v),M.length>0&&(s.nodes=M)}return s.object=o,s;function c(h){let d=[];for(let f in h){let p=h[f];delete p.metadata,d.push(p)}return d}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let s=0;s<t.children.length;s++){let o=t.children[s];this.add(o.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return Qn('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),oc}static set DEFAULT_MATRIX_AUTO_UPDATE(t){Qn('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),oc=t}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return Qn('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),ac}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(t){Qn('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),ac=t}};vn.DEFAULT_UP=new et(0,1,0);var ps=class extends vn{constructor(){super(),this.isGroup=!0,this.type="Group"}},Em={type:"move"},qs=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new ps,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new ps,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new et,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new et),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new ps,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new et,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new et,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let s of t.hand.values())this._getHandJoint(e,s)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,s){let o=null,a=null,c=null,h=this._targetRay,d=this._grip,f=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(f&&t.hand){c=!0;for(let R of t.hand.values()){let b=e.getJointPose(R,s),y=this._getHandJoint(f,R);b!==null&&(y.matrix.fromArray(b.transform.matrix),y.matrix.decompose(y.position,y.quaternion,y.scale),y.matrixWorldNeedsUpdate=!0,y.jointRadius=b.radius),y.visible=b!==null}let p=f.joints["index-finger-tip"],_=f.joints["thumb-tip"],g=p.position.distanceTo(_.position),v=.02,M=.005;f.inputState.pinching&&g>v+M?(f.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!f.inputState.pinching&&g<=v-M&&(f.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else d!==null&&t.gripSpace&&(a=e.getPose(t.gripSpace,s),a!==null&&(d.matrix.fromArray(a.transform.matrix),d.matrix.decompose(d.position,d.quaternion,d.scale),d.matrixWorldNeedsUpdate=!0,a.linearVelocity?(d.hasLinearVelocity=!0,d.linearVelocity.copy(a.linearVelocity)):d.hasLinearVelocity=!1,a.angularVelocity?(d.hasAngularVelocity=!0,d.angularVelocity.copy(a.angularVelocity)):d.hasAngularVelocity=!1,d.eventsEnabled&&d.dispatchEvent({type:"gripUpdated",data:t,target:this})));h!==null&&(o=e.getPose(t.targetRaySpace,s),o===null&&a!==null&&(o=a),o!==null&&(h.matrix.fromArray(o.transform.matrix),h.matrix.decompose(h.position,h.quaternion,h.scale),h.matrixWorldNeedsUpdate=!0,o.linearVelocity?(h.hasLinearVelocity=!0,h.linearVelocity.copy(o.linearVelocity)):h.hasLinearVelocity=!1,o.angularVelocity?(h.hasAngularVelocity=!0,h.angularVelocity.copy(o.angularVelocity)):h.hasAngularVelocity=!1,this.dispatchEvent(Em)))}return h!==null&&(h.visible=o!==null),d!==null&&(d.visible=a!==null),f!==null&&(f.visible=c!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let s=new ps;s.matrixAutoUpdate=!1,s.visible=!1,t.joints[e.jointName]=s,t.add(s)}return t.joints[e.jointName]}},Od={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Hn={h:0,s:0,l:0},cs={h:0,s:0,l:0};function lc(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var re=class{constructor(t,e,s){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,s)}set(t,e,s){if(e===void 0&&s===void 0){let o=t;o&&o.isColor?this.copy(o):typeof o=="number"?this.setHex(o):typeof o=="string"&&this.setStyle(o)}else this.setRGB(t,e,s);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=on){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,de.colorSpaceToWorking(this,e),this}setRGB(t,e,s,o=de.workingColorSpace){return this.r=t,this.g=e,this.b=s,de.colorSpaceToWorking(this,o),this}setHSL(t,e,s,o=de.workingColorSpace){if(t=sh(t,1),e=le(e,0,1),s=le(s,0,1),e===0)this.r=this.g=this.b=s;else{let a=s<=.5?s*(1+e):s+e-s*e,c=2*s-a;this.r=lc(c,a,t+1/3),this.g=lc(c,a,t),this.b=lc(c,a,t-1/3)}return de.colorSpaceToWorking(this,o),this}setStyle(t,e=on){function s(a){a!==void 0&&parseFloat(a)<1&&Jt("Color: Alpha component of "+t+" will be ignored.")}let o;if(o=/^(\w+)\(([^\)]*)\)/.exec(t)){let a,c=o[1],h=o[2];switch(c){case"rgb":case"rgba":if(a=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(h))return s(a[4]),this.setRGB(Math.min(255,parseInt(a[1],10))/255,Math.min(255,parseInt(a[2],10))/255,Math.min(255,parseInt(a[3],10))/255,e);if(a=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(h))return s(a[4]),this.setRGB(Math.min(100,parseFloat(a[1]))/100,Math.min(100,parseFloat(a[2]))/100,Math.min(100,parseFloat(a[3]))/100,e);break;case"hsl":case"hsla":if(a=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(h))return s(a[4]),this.setHSL(parseFloat(a[1])/360,parseFloat(a[2])/100,parseFloat(a[3])/100,e);break;default:Jt("Color: Unknown color model "+t)}}else if(o=/^\#([A-Fa-f\d]+)$/.exec(t)){let a=o[1],c=a.length;if(c===3)return this.setRGB(parseInt(a.charAt(0),16)/15,parseInt(a.charAt(1),16)/15,parseInt(a.charAt(2),16)/15,e);if(c===6)return this.setHex(parseInt(a,16),e);Jt("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=on){let s=Od[t.toLowerCase()];return s!==void 0?this.setHex(s,e):Jt("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Mi(t.r),this.g=Mi(t.g),this.b=Mi(t.b),this}copyLinearToSRGB(t){return this.r=ks(t.r),this.g=ks(t.g),this.b=ks(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=on){return de.workingToColorSpace(tn.copy(this),t),Math.round(le(tn.r*255,0,255))*65536+Math.round(le(tn.g*255,0,255))*256+Math.round(le(tn.b*255,0,255))}getHexString(t=on){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=de.workingColorSpace){de.workingToColorSpace(tn.copy(this),e);let s=tn.r,o=tn.g,a=tn.b,c=Math.max(s,o,a),h=Math.min(s,o,a),d,f,p=(h+c)/2;if(h===c)d=0,f=0;else{let _=c-h;switch(f=p<=.5?_/(c+h):_/(2-c-h),c){case s:d=(o-a)/_+(o<a?6:0);break;case o:d=(a-s)/_+2;break;case a:d=(s-o)/_+4;break}d/=6}return t.h=d,t.s=f,t.l=p,t}getRGB(t,e=de.workingColorSpace){return de.workingToColorSpace(tn.copy(this),e),t.r=tn.r,t.g=tn.g,t.b=tn.b,t}getStyle(t=on){de.workingToColorSpace(tn.copy(this),t);let e=tn.r,s=tn.g,o=tn.b;return t!==on?`color(${t} ${e.toFixed(3)} ${s.toFixed(3)} ${o.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(s*255)},${Math.round(o*255)})`}offsetHSL(t,e,s){return this.getHSL(Hn),this.setHSL(Hn.h+t,Hn.s+e,Hn.l+s)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,s){return this.r=t.r+(e.r-t.r)*s,this.g=t.g+(e.g-t.g)*s,this.b=t.b+(e.b-t.b)*s,this}lerpHSL(t,e){this.getHSL(Hn),t.getHSL(cs),Hn.s===0&&(Hn.h=cs.h),cs.s===0&&(cs.h=Hn.h);let s=Rr(Hn.h,cs.h,e),o=Rr(Hn.s,cs.s,e),a=Rr(Hn.l,cs.l,e);return this.setHSL(s,o,a),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,s=this.g,o=this.b,a=t.elements;return this.r=a[0]*e+a[3]*s+a[6]*o,this.g=a[1]*e+a[4]*s+a[7]*o,this.b=a[2]*e+a[5]*s+a[8]*o,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},tn=new re;re.NAMES=Od;var Fr=class extends vn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Si,this.environmentIntensity=1,this.environmentRotation=new Si,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},Gn=new et,vi=new et,cc=new et,xi=new et,Ls=new et,Is=new et,Ou=new et,hc=new et,uc=new et,dc=new et,fc=new Pe,pc=new Pe,mc=new Pe,Br=class i{constructor(t=new et,e=new et,s=new et){this.a=t,this.b=e,this.c=s}static getNormal(t,e,s,o){o.subVectors(s,e),Gn.subVectors(t,e),o.cross(Gn);let a=o.lengthSq();return a>0?o.multiplyScalar(1/Math.sqrt(a)):o.set(0,0,0)}static getBarycoord(t,e,s,o,a){Gn.subVectors(o,e),vi.subVectors(s,e),cc.subVectors(t,e);let c=Gn.dot(Gn),h=Gn.dot(vi),d=Gn.dot(cc),f=vi.dot(vi),p=vi.dot(cc),_=c*f-h*h;if(_===0)return a.set(0,0,0),null;let g=1/_,v=(f*d-h*p)*g,M=(c*p-h*d)*g;return a.set(1-v-M,M,v)}static containsPoint(t,e,s,o){return this.getBarycoord(t,e,s,o,xi)===null?!1:xi.x>=0&&xi.y>=0&&xi.x+xi.y<=1}static getInterpolation(t,e,s,o,a,c,h,d){return this.getBarycoord(t,e,s,o,xi)===null?(d.x=0,d.y=0,"z"in d&&(d.z=0),"w"in d&&(d.w=0),null):(d.setScalar(0),d.addScaledVector(a,xi.x),d.addScaledVector(c,xi.y),d.addScaledVector(h,xi.z),d)}static getInterpolatedAttribute(t,e,s,o,a,c){return fc.setScalar(0),pc.setScalar(0),mc.setScalar(0),fc.fromBufferAttribute(t,e),pc.fromBufferAttribute(t,s),mc.fromBufferAttribute(t,o),c.setScalar(0),c.addScaledVector(fc,a.x),c.addScaledVector(pc,a.y),c.addScaledVector(mc,a.z),c}static isFrontFacing(t,e,s,o){return Gn.subVectors(s,e),vi.subVectors(t,e),Gn.cross(vi).dot(o)<0}set(t,e,s){return this.a.copy(t),this.b.copy(e),this.c.copy(s),this}setFromPointsAndIndices(t,e,s,o){return this.a.copy(t[e]),this.b.copy(t[s]),this.c.copy(t[o]),this}setFromAttributeAndIndices(t,e,s,o){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,s),this.c.fromBufferAttribute(t,o),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Gn.subVectors(this.c,this.b),vi.subVectors(this.a,this.b),Gn.cross(vi).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,s,o,a){return i.getInterpolation(t,this.a,this.b,this.c,e,s,o,a)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let s=this.a,o=this.b,a=this.c,c,h;Ls.subVectors(o,s),Is.subVectors(a,s),hc.subVectors(t,s);let d=Ls.dot(hc),f=Is.dot(hc);if(d<=0&&f<=0)return e.copy(s);uc.subVectors(t,o);let p=Ls.dot(uc),_=Is.dot(uc);if(p>=0&&_<=p)return e.copy(o);let g=d*_-p*f;if(g<=0&&d>=0&&p<=0&&d-p>0)return c=d/(d-p),e.copy(s).addScaledVector(Ls,c);dc.subVectors(t,a);let v=Ls.dot(dc),M=Is.dot(dc);if(M>=0&&v<=M)return e.copy(a);let R=v*f-d*M;if(R<=0&&f>=0&&M<=0)return h=f/(f-M),e.copy(s).addScaledVector(Is,h);let b=p*M-v*_;if(b<=0&&_-p>=0&&v-M>=0)return Ou.subVectors(a,o),h=(_-p)/(_-p+(v-M)),e.copy(o).addScaledVector(Ou,h);let y=1/(b+R+g);return c=R*y,h=g*y,e.copy(s).addScaledVector(Ls,c).addScaledVector(Is,h)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Fi=class{constructor(t=new et(1/0,1/0,1/0),e=new et(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,s=t.length;e<s;e+=3)this.expandByPoint(Vn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,s=t.count;e<s;e++)this.expandByPoint(Vn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,s=t.length;e<s;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let s=Vn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(s),this.max.copy(t).add(s),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let s=t.geometry;if(s!==void 0){let a=s.getAttribute("position");if(e===!0&&a!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let c=0,h=a.count;c<h;c++)t.isMesh===!0?t.getVertexPosition(c,Vn):Vn.fromBufferAttribute(a,c),Vn.applyMatrix4(t.matrixWorld),this.expandByPoint(Vn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Bo.copy(t.boundingBox)):(s.boundingBox===null&&s.computeBoundingBox(),Bo.copy(s.boundingBox)),Bo.applyMatrix4(t.matrixWorld),this.union(Bo)}let o=t.children;for(let a=0,c=o.length;a<c;a++)this.expandByObject(o[a],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return t.isEmpty()?!1:(this.clampPoint(t.center,Vn),Vn.distanceToSquared(t.center)<=t.radius*t.radius)}intersectsPlane(t){let e,s;return t.normal.x>0?(e=t.normal.x*this.min.x,s=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,s=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,s+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,s+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,s+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,s+=t.normal.z*this.min.z),e<=-t.constant&&s>=-t.constant}intersectsTriangle(t){if(this.isEmpty()||(this.getCenter(Er),zo.subVectors(this.max,Er),Ds.subVectors(t.a,Er),Ns.subVectors(t.b,Er),Os.subVectors(t.c,Er),!gc(Am,Ds,Ns,Os,zo)))return!1;Ni.subVectors(Ns,Ds),Oi.subVectors(Os,Ns),hs.subVectors(Ds,Os);let e=[0,-Ni.z,Ni.y,0,-Oi.z,Oi.y,0,-hs.z,hs.y,Ni.z,0,-Ni.x,Oi.z,0,-Oi.x,hs.z,0,-hs.x,-Ni.y,Ni.x,0,-Oi.y,Oi.x,0,-hs.y,hs.x,0];return gc(e,Ds,Ns,Os,zo)?(ko.crossVectors(Ni,Oi),e=[ko.x,ko.y,ko.z],gc(e,Ds,Ns,Os,zo)):!1}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Vn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Vn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(yi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),yi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),yi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),yi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),yi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),yi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),yi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),yi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(yi),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},yi=[new et,new et,new et,new et,new et,new et,new et,new et],Vn=new et,Bo=new Fi,Ds=new et,Ns=new et,Os=new et,Ni=new et,Oi=new et,hs=new et,Er=new et,zo=new et,ko=new et,us=new et,Am=[1,0,0,0,1,0,0,0,1];function gc(i,t,e,s,o){for(let a=0,c=i.length-3;a<=c;a+=3){us.fromArray(i,a);let h=o.x*Math.abs(us.x)+o.y*Math.abs(us.y)+o.z*Math.abs(us.z),d=t.dot(us),f=e.dot(us),p=s.dot(us);if(Math.max(-Math.max(d,f,p),Math.min(d,f,p))>h)return!1}return!0}var We=new et,Ho=new Zt,Cm=0,ti=class extends Wn{constructor(t,e,s=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Cm++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=s,this.usage=Cd,this.updateRanges=[],this.gpuType=Un,this.version=0,this._normalizationScale=t!==void 0?rh(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,s){t*=this.itemSize,s*=e.itemSize;for(let o=0,a=this.itemSize;o<a;o++)this.array[t+o]=e.array[s+o];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,s=this.count;e<s;e++)Ho.fromBufferAttribute(this,e),Ho.applyMatrix3(t),this.setXY(e,Ho.x,Ho.y);else if(this.itemSize===3)for(let e=0,s=this.count;e<s;e++)We.fromBufferAttribute(this,e),We.applyMatrix3(t),this.setXYZ(e,We.x,We.y,We.z);return this}applyMatrix4(t){for(let e=0,s=this.count;e<s;e++)We.fromBufferAttribute(this,e),We.applyMatrix4(t),this.setXYZ(e,We.x,We.y,We.z);return this}applyNormalMatrix(t){for(let e=0,s=this.count;e<s;e++)We.fromBufferAttribute(this,e),We.applyNormalMatrix(t),this.setXYZ(e,We.x,We.y,We.z);return this}transformDirection(t){for(let e=0,s=this.count;e<s;e++)We.fromBufferAttribute(this,e),We.transformDirection(t),this.setXYZ(e,We.x,We.y,We.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let s=this.array[t*this.itemSize+e];return this.normalized&&(s=this._denormalize(s)),s}setComponent(t,e,s){return this.normalized&&(s=this._normalize(s)),this.array[t*this.itemSize+e]=s,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,s){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),s=this._normalize(s)),this.array[t+0]=e,this.array[t+1]=s,this}setXYZ(t,e,s,o){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),s=this._normalize(s),o=this._normalize(o)),this.array[t+0]=e,this.array[t+1]=s,this.array[t+2]=o,this}setXYZW(t,e,s,o,a){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),s=this._normalize(s),o=this._normalize(o),a=this._normalize(a)),this.array[t+0]=e,this.array[t+1]=s,this.array[t+2]=o,this.array[t+3]=a,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):Dd(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):Nd(t,this.array)}};var zr=class extends ti{constructor(t,e,s){super(new Uint16Array(t),e,s)}};var kr=class extends ti{constructor(t,e,s){super(new Uint32Array(t),e,s)}};var On=class extends ti{constructor(t,e,s){super(new Float32Array(t),e,s)}},Pm=new Fi,Ar=new et,_c=new et,Ys=class{constructor(t=new et,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let s=this.center;e!==void 0?s.copy(e):Pm.setFromPoints(t).getCenter(s);let o=0;for(let a=0,c=t.length;a<c;a++)o=Math.max(o,s.distanceToSquared(t[a]));return this.radius=Math.sqrt(o),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return this.radius>=0&&t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){if(this.isEmpty()||t.isEmpty())return!1;let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let s=this.center.distanceToSquared(t);return e.copy(t),s>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Ar.subVectors(t,this.center);let e=Ar.lengthSq();if(e>this.radius*this.radius){let s=Math.sqrt(e),o=(s-this.radius)*.5;this.center.addScaledVector(Ar,o/s),this.radius+=o}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(_c.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Ar.copy(t.center).add(_c)),this.expandByPoint(Ar.copy(t.center).sub(_c))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},Rm=0,Dn=new De,vc=new vn,Us=new et,En=new Fi,Cr=new Fi,Kn=new et,Go=new et,Vo=new et,Bi=class i extends Wn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Rm++}),this.uuid=er(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Qp(t)?kr:zr)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,s=0){this.groups.push({start:t,count:e,materialIndex:s})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let s=this.attributes.normal;if(s!==void 0){let a=new te().getNormalMatrix(t);s.applyNormalMatrix(a),s.needsUpdate=!0}let o=this.attributes.tangent;return o!==void 0&&(o.transformDirection(t),o.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return Dn.makeRotationFromQuaternion(t),this.applyMatrix4(Dn),this}rotateX(t){return Dn.makeRotationX(t),this.applyMatrix4(Dn),this}rotateY(t){return Dn.makeRotationY(t),this.applyMatrix4(Dn),this}rotateZ(t){return Dn.makeRotationZ(t),this.applyMatrix4(Dn),this}translate(t,e,s){return Dn.makeTranslation(t,e,s),this.applyMatrix4(Dn),this}scale(t,e,s){return Dn.makeScale(t,e,s),this.applyMatrix4(Dn),this}lookAt(t){return vc.lookAt(t),vc.updateMatrix(),this.applyMatrix4(vc.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Us).negate(),this.translate(Us.x,Us.y,Us.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let s=[];for(let o=0,a=t.length;o<a;o++){let c=t[o];s.push(c.x,c.y,c.z||0)}this.setAttribute("position",new On(s,3))}else{let s=Math.min(t.length,e.count);for(let o=0;o<s;o++){let a=t[o];e.setXYZ(o,a.x,a.y,a.z||0)}t.length>e.count&&Jt("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Fi);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Yt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new et(-1/0,-1/0,-1/0),new et(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let s=0,o=e.length;s<o;s++){let a=e[s];En.setFromBufferAttribute(a),this.morphTargetsRelative?(Go.addVectors(this.boundingBox.min,En.min),Vo.addVectors(this.boundingBox.max,En.max),this.boundingBox.expandByPoint(Go),this.boundingBox.expandByPoint(Vo)):(this.boundingBox.expandByPoint(En.min),this.boundingBox.expandByPoint(En.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Yt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Ys);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Yt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new et,1/0);return}if(t){let s=this.boundingSphere.center;if(En.setFromBufferAttribute(t),e)for(let a=0,c=e.length;a<c;a++){let h=e[a];Cr.setFromBufferAttribute(h),this.morphTargetsRelative?(Go.addVectors(En.min,Cr.min),Vo.addVectors(En.max,Cr.max),En.expandByPoint(Go),En.expandByPoint(Vo)):(En.expandByPoint(Cr.min),En.expandByPoint(Cr.max))}En.getCenter(s);let o=0;for(let a=0,c=t.count;a<c;a++)Kn.fromBufferAttribute(t,a),o=Math.max(o,s.distanceToSquared(Kn));if(e)for(let a=0,c=e.length;a<c;a++){let h=e[a],d=this.morphTargetsRelative;for(let f=0,p=h.count;f<p;f++)Kn.fromBufferAttribute(h,f),d&&(Us.fromBufferAttribute(t,f),Kn.add(Us)),o=Math.max(o,s.distanceToSquared(Kn))}this.boundingSphere.radius=Math.sqrt(o),isNaN(this.boundingSphere.radius)&&Yt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){Yt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let s=e.position,o=e.normal,a=e.uv,c=this.getAttribute("tangent");(c===void 0||c.count!==s.count)&&(c=new ti(new Float32Array(4*s.count),4),this.setAttribute("tangent",c));let h=[],d=[],f=new Uint8Array(s.count);for(let w=0;w<s.count;w++)h[w]=new et,d[w]=new et;let p=new et,_=new et,g=new et,v=new Zt,M=new Zt,R=new Zt,b=new et,y=new et;function I(w,A,z){f[w]=f[A]=f[z]=1,p.fromBufferAttribute(s,w),_.fromBufferAttribute(s,A),g.fromBufferAttribute(s,z),v.fromBufferAttribute(a,w),M.fromBufferAttribute(a,A),R.fromBufferAttribute(a,z),_.sub(p),g.sub(p),M.sub(v),R.sub(v);let X=1/(M.x*R.y-R.x*M.y);isFinite(X)&&(b.copy(_).multiplyScalar(R.y).addScaledVector(g,-M.y).multiplyScalar(X),y.copy(g).multiplyScalar(M.x).addScaledVector(_,-R.x).multiplyScalar(X),h[w].add(b),h[A].add(b),h[z].add(b),d[w].add(y),d[A].add(y),d[z].add(y))}let F=this.groups;F.length===0&&(F=[{start:0,count:t.count}]);for(let w=0,A=F.length;w<A;++w){let z=F[w],X=z.start,k=z.count;for(let G=X,J=Math.min(t.count,X+k);G<J;G+=3)I(t.getX(G+0),t.getX(G+1),t.getX(G+2))}let N=new et,O=new et,C=new et,x=new et;function P(w){C.fromBufferAttribute(o,w),x.copy(C);let A=h[w];N.copy(A),N.sub(C.multiplyScalar(C.dot(A))).normalize(),N.lengthSq()===0&&(Math.abs(x.x)<.9?N.set(1,0,0):N.set(0,1,0),N.crossVectors(x,N).normalize()),O.crossVectors(x,A);let X=O.dot(d[w])<0?-1:1;c.setXYZW(w,N.x,N.y,N.z,X)}for(let w=0,A=s.count;w<A;++w)f[w]&&P(w);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let s=this.getAttribute("normal");if(s===void 0||s.count!==e.count)s=new ti(new Float32Array(e.count*3),3),this.setAttribute("normal",s);else for(let g=0,v=s.count;g<v;g++)s.setXYZ(g,0,0,0);let o=new et,a=new et,c=new et,h=new et,d=new et,f=new et,p=new et,_=new et;if(t)for(let g=0,v=t.count;g<v;g+=3){let M=t.getX(g+0),R=t.getX(g+1),b=t.getX(g+2);o.fromBufferAttribute(e,M),a.fromBufferAttribute(e,R),c.fromBufferAttribute(e,b),p.subVectors(c,a),_.subVectors(o,a),p.cross(_),h.fromBufferAttribute(s,M),d.fromBufferAttribute(s,R),f.fromBufferAttribute(s,b),h.add(p),d.add(p),f.add(p),s.setXYZ(M,h.x,h.y,h.z),s.setXYZ(R,d.x,d.y,d.z),s.setXYZ(b,f.x,f.y,f.z)}else for(let g=0,v=e.count;g<v;g+=3)o.fromBufferAttribute(e,g+0),a.fromBufferAttribute(e,g+1),c.fromBufferAttribute(e,g+2),p.subVectors(c,a),_.subVectors(o,a),p.cross(_),s.setXYZ(g+0,p.x,p.y,p.z),s.setXYZ(g+1,p.x,p.y,p.z),s.setXYZ(g+2,p.x,p.y,p.z);this.normalizeNormals(),s.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,s=t.count;e<s;e++)Kn.fromBufferAttribute(t,e),Kn.normalize(),t.setXYZ(e,Kn.x,Kn.y,Kn.z)}toNonIndexed(){function t(h,d){let f=h.array,p=h.itemSize,_=h.normalized,g=new f.constructor(d.length*p),v=0,M=0;for(let R=0,b=d.length;R<b;R++){h.isInterleavedBufferAttribute?v=d[R]*h.data.stride+h.offset:v=d[R]*p;for(let y=0;y<p;y++)g[M++]=f[v++]}return new ti(g,p,_)}if(this.index===null)return Jt("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,s=this.index.array,o=this.attributes;for(let h in o){let d=o[h],f=t(d,s);e.setAttribute(h,f)}let a=this.morphAttributes;for(let h in a){let d=[],f=a[h];for(let p=0,_=f.length;p<_;p++){let g=f[p],v=t(g,s);d.push(v)}e.morphAttributes[h]=d}e.morphTargetsRelative=this.morphTargetsRelative;let c=this.groups;for(let h=0,d=c.length;h<d;h++){let f=c[h];e.addGroup(f.start,f.count,f.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let d=this.parameters;for(let f in d)d[f]!==void 0&&(t[f]=d[f]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let s=this.attributes;for(let d in s){let f=s[d];t.data.attributes[d]=f.toJSON(t.data)}let o={},a=!1;for(let d in this.morphAttributes){let f=this.morphAttributes[d],p=[];for(let _=0,g=f.length;_<g;_++){let v=f[_];p.push(v.toJSON(t.data))}p.length>0&&(o[d]=p,a=!0)}a&&(t.data.morphAttributes=o,t.data.morphTargetsRelative=this.morphTargetsRelative);let c=this.groups;c.length>0&&(t.data.groups=JSON.parse(JSON.stringify(c)));let h=this.boundingSphere;return h!==null&&(t.data.boundingSphere=h.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let s=t.index;s!==null&&this.setIndex(s.clone());let o=t.attributes;for(let f in o){let p=o[f];this.setAttribute(f,p.clone(e))}let a=t.morphAttributes;for(let f in a){let p=[],_=a[f];for(let g=0,v=_.length;g<v;g++)p.push(_[g].clone(e));this.morphAttributes[f]=p}this.morphTargetsRelative=t.morphTargetsRelative;let c=t.groups;for(let f=0,p=c.length;f<p;f++){let _=c[f];this.addGroup(_.start,_.count,_.materialIndex)}let h=t.boundingBox;h!==null&&(this.boundingBox=h.clone());let d=t.boundingSphere;return d!==null&&(this.boundingSphere=d.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var xc=new et,Lm=new et,Im=new te,An=class{constructor(t=new et(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,s,o){return this.normal.set(t,e,s),this.constant=o,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,s){let o=xc.subVectors(s,e).cross(Lm.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(o,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,s=!0){let o=t.delta(xc),a=this.normal.dot(o);if(a===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let c=-(t.start.dot(this.normal)+this.constant)/a;return s===!0&&(c<0||c>1)?null:e.copy(t.start).addScaledVector(o,c)}intersectsLine(t){let e=this.distanceToPoint(t.start),s=this.distanceToPoint(t.end);return e<0&&s>0||s<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let s=e||Im.getNormalMatrix(t),o=this.coplanarPoint(xc).applyMatrix4(t),a=this.normal.applyMatrix3(s).normalize();return this.constant=-o.dot(a),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},Dm=0,wi=class extends Wn{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Dm++}),this.uuid=er(),this.name="",this.type="Material",this.blending=Qs,this.side=qi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Nc,this.blendDst=Oc,this.blendEquation=_s,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new re(0,0,0),this.blendAlpha=0,this.depthFunc=Hs,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Md,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=la,this.stencilZFail=la,this.stencilZPass=la,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let s=t[e];if(s===void 0){Jt(`Material: parameter '${e}' has value of undefined.`);continue}let o=this[e];if(o===void 0){Jt(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}o&&o.isColor?o.set(s):o&&o.isVector2&&s&&s.isVector2||o&&o.isEuler&&s&&s.isEuler||o&&o.isVector3&&s&&s.isVector3?o.copy(s):this[e]=s}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let s={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};s.uuid=this.uuid,s.type=this.type,s.blending=this.blending,s.side=this.side,s.shadowSide=this.shadowSide,s.vertexColors=this.vertexColors,s.opacity=this.opacity,s.transparent=this.transparent,s.blendSrc=this.blendSrc,s.blendDst=this.blendDst,s.blendEquation=this.blendEquation,s.blendSrcAlpha=this.blendSrcAlpha,s.blendDstAlpha=this.blendDstAlpha,s.blendEquationAlpha=this.blendEquationAlpha,s.blendColor=this.blendColor.getHex(),s.blendAlpha=this.blendAlpha,s.depthFunc=this.depthFunc,s.depthTest=this.depthTest,s.depthWrite=this.depthWrite,s.colorWrite=this.colorWrite,s.clipIntersection=this.clipIntersection,s.clipShadows=this.clipShadows,s.stencilWriteMask=this.stencilWriteMask,s.stencilFunc=this.stencilFunc,s.stencilRef=this.stencilRef,s.stencilFuncMask=this.stencilFuncMask,s.stencilFail=this.stencilFail,s.stencilZFail=this.stencilZFail,s.stencilZPass=this.stencilZPass,s.stencilWrite=this.stencilWrite,s.polygonOffset=this.polygonOffset,s.polygonOffsetFactor=this.polygonOffsetFactor,s.polygonOffsetUnits=this.polygonOffsetUnits,s.dithering=this.dithering,s.alphaTest=this.alphaTest,s.alphaHash=this.alphaHash,s.alphaToCoverage=this.alphaToCoverage,s.premultipliedAlpha=this.premultipliedAlpha,s.forceSinglePass=this.forceSinglePass,s.allowOverride=this.allowOverride,s.visible=this.visible,s.toneMapped=this.toneMapped,s.name=this.name,this.color&&this.color.isColor&&(s.color=this.color.getHex()),this.roughness!==void 0&&(s.roughness=this.roughness),this.metalness!==void 0&&(s.metalness=this.metalness),this.sheen!==void 0&&(s.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(s.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(s.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(s.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(s.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(s.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(s.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(s.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(s.shininess=this.shininess),this.clearcoat!==void 0&&(s.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(s.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(s.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(s.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(s.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(s.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(s.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,s.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(s.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(s.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(s.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(s.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(s.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(s.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(s.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(s.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(s.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(s.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(s.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(s.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(s.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(s.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(s.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(s.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(s.lightMap=this.lightMap.toJSON(t).uuid,s.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(s.aoMap=this.aoMap.toJSON(t).uuid,s.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(s.bumpMap=this.bumpMap.toJSON(t).uuid,s.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(s.normalMap=this.normalMap.toJSON(t).uuid,s.normalMapType=this.normalMapType,s.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(s.displacementMap=this.displacementMap.toJSON(t).uuid,s.displacementScale=this.displacementScale,s.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(s.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(s.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(s.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(s.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(s.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(s.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(s.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(s.combine=this.combine)),this.envMapRotation!==void 0&&(s.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(s.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(s.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(s.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(s.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(s.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(s.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(s.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(s.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(s.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(s.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(s.size=this.size),this.sizeAttenuation!==void 0&&(s.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(s.clippingPlanes=this.clippingPlanes.map(a=>a.toJSON())),this.rotation!==void 0&&(s.rotation=this.rotation),this.depthPacking!==void 0&&(s.depthPacking=this.depthPacking),this.linewidth!==void 0&&(s.linewidth=this.linewidth),this.linecap!==void 0&&(s.linecap=this.linecap),this.linejoin!==void 0&&(s.linejoin=this.linejoin),this.dashSize!==void 0&&(s.dashSize=this.dashSize),this.gapSize!==void 0&&(s.gapSize=this.gapSize),this.scale!==void 0&&(s.scale=this.scale),this.wireframe!==void 0&&(s.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(s.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(s.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(s.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(s.flatShading=this.flatShading),this.fog!==void 0&&(s.fog=this.fog),Object.keys(this.userData).length>0&&(s.userData=this.userData);function o(a){let c=[];for(let h in a){let d=a[h];delete d.metadata,c.push(d)}return c}if(e){let a=o(t.textures),c=o(t.images);a.length>0&&(s.textures=a),c.length>0&&(s.images=c)}return s}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new re().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance===null?1/0:t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(s=>new An().fromJSON(s))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let s=t.normalScale;Array.isArray(s)===!1&&(s=[s,s]),this.normalScale=new Zt().fromArray(s)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Zt().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,s=null;if(e!==null){let o=e.length;s=new Array(o);for(let a=0;a!==o;++a)s[a]=e[a].clone()}return this.clippingPlanes=s,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}};var bi=new et,yc=new et,Wo=new et,Xo=new et,Js=class{constructor(t=new et,e=new et(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,bi)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let s=e.dot(this.direction);return s<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,s)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=bi.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(bi.copy(this.origin).addScaledVector(this.direction,e),bi.distanceToSquared(t))}distanceSqToSegment(t,e,s,o){yc.copy(t).add(e).multiplyScalar(.5),Wo.copy(e).sub(t).normalize(),Xo.copy(this.origin).sub(yc);let a=t.distanceTo(e)*.5,c=-this.direction.dot(Wo),h=Xo.dot(this.direction),d=-Xo.dot(Wo),f=Xo.lengthSq(),p=Math.abs(1-c*c),_,g,v,M;if(p>0)if(_=c*d-h,g=c*h-d,M=a*p,_>=0)if(g>=-M)if(g<=M){let R=1/p;_*=R,g*=R,v=_*(_+c*g+2*h)+g*(c*_+g+2*d)+f}else g=a,_=Math.max(0,-(c*g+h)),v=-_*_+g*(g+2*d)+f;else g=-a,_=Math.max(0,-(c*g+h)),v=-_*_+g*(g+2*d)+f;else g<=-M?(_=Math.max(0,-(-c*a+h)),g=_>0?-a:Math.min(Math.max(-a,-d),a),v=-_*_+g*(g+2*d)+f):g<=M?(_=0,g=Math.min(Math.max(-a,-d),a),v=g*(g+2*d)+f):(_=Math.max(0,-(c*a+h)),g=_>0?a:Math.min(Math.max(-a,-d),a),v=-_*_+g*(g+2*d)+f);else g=c>0?-a:a,_=Math.max(0,-(c*g+h)),v=-_*_+g*(g+2*d)+f;return s&&s.copy(this.origin).addScaledVector(this.direction,_),o&&o.copy(yc).addScaledVector(Wo,g),v}intersectSphere(t,e){if(t.radius<0)return null;bi.subVectors(t.center,this.origin);let s=bi.dot(this.direction),o=bi.dot(bi)-s*s,a=t.radius*t.radius;if(o>a)return null;let c=Math.sqrt(a-o),h=s-c,d=s+c;return d<0?null:h<0?this.at(d,e):this.at(h,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let s=-(this.origin.dot(t.normal)+t.constant)/e;return s>=0?s:null}intersectPlane(t,e){let s=this.distanceToPlane(t);return s===null?null:this.at(s,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let s,o,a,c,h,d,f=1/this.direction.x,p=1/this.direction.y,_=1/this.direction.z,g=this.origin;return f>=0?(s=(t.min.x-g.x)*f,o=(t.max.x-g.x)*f):(s=(t.max.x-g.x)*f,o=(t.min.x-g.x)*f),p>=0?(a=(t.min.y-g.y)*p,c=(t.max.y-g.y)*p):(a=(t.max.y-g.y)*p,c=(t.min.y-g.y)*p),s>c||a>o||((a>s||isNaN(s))&&(s=a),(c<o||isNaN(o))&&(o=c),_>=0?(h=(t.min.z-g.z)*_,d=(t.max.z-g.z)*_):(h=(t.max.z-g.z)*_,d=(t.min.z-g.z)*_),s>d||h>o)||((h>s||s!==s)&&(s=h),(d<o||o!==o)&&(o=d),o<0)?null:this.at(s>=0?s:o,e)}intersectsBox(t){return this.intersectBox(t,bi)!==null}intersectTriangle(t,e,s,o,a){let c=this.origin,h=this.direction,d=h.x,f=h.y,p=h.z,_=t.x-c.x,g=t.y-c.y,v=t.z-c.z,M=e.x-c.x,R=e.y-c.y,b=e.z-c.z,y=s.x-c.x,I=s.y-c.y,F=s.z-c.z,N=Math.abs(d),O=Math.abs(f),C=Math.abs(p),x,P,w,A,z,X,k,G,J,q,nt,Q;if(N>=O&&N>=C?(w=d,X=_,J=M,Q=y,d>=0?(x=f,P=p,A=g,z=v,k=R,G=b,q=I,nt=F):(x=p,P=f,A=v,z=g,k=b,G=R,q=F,nt=I)):O>=C?(w=f,X=g,J=R,Q=I,f>=0?(x=p,P=d,A=v,z=_,k=b,G=M,q=F,nt=y):(x=d,P=p,A=_,z=v,k=M,G=b,q=y,nt=F)):(w=p,X=v,J=b,Q=F,p>=0?(x=d,P=f,A=_,z=g,k=M,G=R,q=y,nt=I):(x=f,P=d,A=g,z=_,k=R,G=M,q=I,nt=y)),w===0)return null;let $=x/w,at=P/w,_t=1/w,gt=A-$*X,Dt=z-at*X,tt=k-$*J,St=G-at*J,It=q-$*Q,kt=nt-at*Q,At=It*St-kt*tt,$t=gt*kt-Dt*It,Ee=tt*Dt-St*gt;if(o){if(At<0||$t<0||Ee<0)return null}else if((At<0||$t<0||Ee<0)&&(At>0||$t>0||Ee>0))return null;let Ht=At+$t+Ee;if(Ht===0)return null;let _e=_t*(At*X+$t*J+Ee*Q);return(Ht>0?_e<0:_e>0)?null:this.at(_e/Ht,a)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},ba=class extends wi{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new re(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Si,this.combine=Uc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},Uu=new De,ds=new Js,Zo=new Ys,Fu=new et,qo=new et,Yo=new et,Jo=new et,Bu=new et,zu=new et,ku=new et,Ko=new Zt,jo=new Zt,$o=new Zt,bc=new Pe,Qo=new Pe,Hu=new et,ta=new et,xn=class extends vn{constructor(t=new Bi,e=new ba){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this.count=t.count,this}updateMorphTargets(){let e=this.geometry.morphAttributes,s=Object.keys(e);if(s.length>0){let o=e[s[0]];if(o!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let a=0,c=o.length;a<c;a++){let h=o[a].name||String(a);this.morphTargetInfluences.push(0),this.morphTargetDictionary[h]=a}}}}getVertexPosition(t,e){return this.getVertexAttribute("position",t,e)}getVertexAttribute(t,e,s){let o=this.geometry,a=o.attributes[t],c=o.morphAttributes[t],h=o.morphTargetsRelative;s.fromBufferAttribute(a,e);let d=this.morphTargetInfluences;if(c&&d){Qo.setScalar(0);for(let f=0,p=c.length;f<p;f++){let _=d[f];_!==0&&(bc.fromBufferAttribute(c[f],e),h?Qo.addScaledVector(bc,_):Qo.addScaledVector(bc.sub(s),_))}s.add(Qo)}return s}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let s=this.geometry,o=this.material,a=this.matrixWorld;o!==void 0&&(s.boundingSphere===null&&s.computeBoundingSphere(),Zo.copy(s.boundingSphere),Zo.applyMatrix4(a),ds.copy(t.ray).recast(t.near),!(Zo.containsPoint(ds.origin)===!1&&(ds.intersectSphere(Zo,Fu)===null||ds.origin.distanceToSquared(Fu)>(t.far-t.near)**2))&&(Uu.copy(a).invert(),ds.copy(t.ray).applyMatrix4(Uu),!(s.boundingBox!==null&&ds.intersectsBox(s.boundingBox)===!1)&&this._computeIntersections(t,e,ds)))}_computeIntersections(t,e,s){let o,a=this.geometry,c=this.material,h=a.index,d=a.attributes.position,f=a.attributes.uv,p=a.attributes.uv1,_=a.attributes.normal,g=a.groups,v=a.drawRange;if(h!==null)if(Array.isArray(c))for(let M=0,R=g.length;M<R;M++){let b=g[M],y=c[b.materialIndex],I=Math.max(b.start,v.start),F=Math.min(h.count,Math.min(b.start+b.count,v.start+v.count));for(let N=I,O=F;N<O;N+=3){let C=h.getX(N),x=h.getX(N+1),P=h.getX(N+2);o=ea(this,y,t,s,f,p,_,C,x,P),o&&(o.faceIndex=Math.floor(N/3),o.face.materialIndex=b.materialIndex,e.push(o))}}else{let M=Math.max(0,v.start),R=Math.min(h.count,v.start+v.count);for(let b=M,y=R;b<y;b+=3){let I=h.getX(b),F=h.getX(b+1),N=h.getX(b+2);o=ea(this,c,t,s,f,p,_,I,F,N),o&&(o.faceIndex=Math.floor(b/3),e.push(o))}}else if(d!==void 0)if(Array.isArray(c))for(let M=0,R=g.length;M<R;M++){let b=g[M],y=c[b.materialIndex],I=Math.max(b.start,v.start),F=Math.min(d.count,Math.min(b.start+b.count,v.start+v.count));for(let N=I,O=F;N<O;N+=3){let C=N,x=N+1,P=N+2;o=ea(this,y,t,s,f,p,_,C,x,P),o&&(o.faceIndex=Math.floor(N/3),o.face.materialIndex=b.materialIndex,e.push(o))}}else{let M=Math.max(0,v.start),R=Math.min(d.count,v.start+v.count);for(let b=M,y=R;b<y;b+=3){let I=b,F=b+1,N=b+2;o=ea(this,c,t,s,f,p,_,I,F,N),o&&(o.faceIndex=Math.floor(b/3),e.push(o))}}}};function Nm(i,t,e,s,o,a,c,h){let d;if(t.side===hn?d=s.intersectTriangle(c,a,o,!0,h):d=s.intersectTriangle(o,a,c,t.side===qi,h),d===null)return null;ta.copy(h),ta.applyMatrix4(i.matrixWorld);let f=e.ray.origin.distanceTo(ta);return f<e.near||f>e.far?null:{distance:f,point:ta.clone(),object:i}}function ea(i,t,e,s,o,a,c,h,d,f){i.getVertexAttribute("position",h,qo),i.getVertexAttribute("position",d,Yo),i.getVertexAttribute("position",f,Jo);let p=Nm(i,t,e,s,qo,Yo,Jo,Hu);if(p){let _=new et;Br.getBarycoord(Hu,qo,Yo,Jo,_),o&&(i.getVertexAttribute("uv",h,Ko),i.getVertexAttribute("uv",d,jo),i.getVertexAttribute("uv",f,$o),p.uv=new Zt().addScaledVector(Ko,_.x).addScaledVector(jo,_.y).addScaledVector($o,_.z)),a&&(i.getVertexAttribute("uv1",h,Ko),i.getVertexAttribute("uv1",d,jo),i.getVertexAttribute("uv1",f,$o),p.uv1=new Zt().addScaledVector(Ko,_.x).addScaledVector(jo,_.y).addScaledVector($o,_.z)),c&&(i.getVertexAttribute("normal",h,Bu),i.getVertexAttribute("normal",d,zu),i.getVertexAttribute("normal",f,ku),p.normal=new et().addScaledVector(Bu,_.x).addScaledVector(zu,_.y).addScaledVector(ku,_.z),p.normal.dot(s.direction)>0&&p.normal.multiplyScalar(-1));let g={a:h,b:d,c:f,normal:new et,materialIndex:0};Br.getNormal(qo,Yo,Jo,g.normal),p.face=g,p.barycoord=_}return p}var Ma=class extends cn{constructor(t=null,e=1,s=1,o,a,c,h,d,f=Ue,p=Ue,_,g){super(null,c,h,d,f,p,o,a,_,g),this.isDataTexture=!0,this.image={data:t,width:e,height:s},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var fs=new Ys,Om=new Zt(.5,.5),na=new et,zi=class{constructor(t=new An,e=new An,s=new An,o=new An,a=new An,c=new An){this.planes=[t,e,s,o,a,c]}set(t,e,s,o,a,c){let h=this.planes;return h[0].copy(t),h[1].copy(e),h[2].copy(s),h[3].copy(o),h[4].copy(a),h[5].copy(c),this}copy(t){let e=this.planes;for(let s=0;s<6;s++)e[s].copy(t.planes[s]);return this}setFromProjectionMatrix(t,e=Nn,s=!1){let o=this.planes,a=t.elements,c=a[0],h=a[1],d=a[2],f=a[3],p=a[4],_=a[5],g=a[6],v=a[7],M=a[8],R=a[9],b=a[10],y=a[11],I=a[12],F=a[13],N=a[14],O=a[15];if(o[0].setComponents(f-c,v-p,y-M,O-I).normalize(),o[1].setComponents(f+c,v+p,y+M,O+I).normalize(),o[2].setComponents(f+h,v+_,y+R,O+F).normalize(),o[3].setComponents(f-h,v-_,y-R,O-F).normalize(),s)o[4].setComponents(d,g,b,N).normalize(),o[5].setComponents(f-d,v-g,y-b,O-N).normalize();else if(o[4].setComponents(f-d,v-g,y-b,O-N).normalize(),e===Nn)o[5].setComponents(f+d,v+g,y+b,O+N).normalize();else if(e===Vs)o[5].setComponents(d,g,b,N).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),fs.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),fs.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(fs)}intersectsSprite(t){fs.center.set(0,0,0);let e=Om.distanceTo(t.center);return fs.radius=.7071067811865476+e,fs.applyMatrix4(t.matrixWorld),this.intersectsSphere(fs)}intersectsSphere(t){let e=this.planes,s=t.center,o=-t.radius;for(let a=0;a<6;a++)if(e[a].distanceToPoint(s)<o)return!1;return!0}intersectsBox(t){let e=this.planes;for(let s=0;s<6;s++){let o=e[s];if(na.x=o.normal.x>0?t.max.x:t.min.x,na.y=o.normal.y>0?t.max.y:t.min.y,na.z=o.normal.z>0?t.max.z:t.min.z,o.distanceToPoint(na)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let s=0;s<6;s++)if(e[s].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Gu=new De,Sa=class i{constructor(){this.coordinateSystem=Nn,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,s=this._frustums;for(let o=0;o<e.length;o++){let a=e[o];Gu.multiplyMatrices(a.projectionMatrix,a.matrixWorldInverse),s[o]===void 0&&(s[o]=new zi),s[o].setFromProjectionMatrix(Gu,a.coordinateSystem,a.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let s=0;s<this._count;s++)if(e[s].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let s=0;s<this._count;s++)if(e[s].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let s=0;s<this._count;s++)if(e[s].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let s=0;s<this._count;s++)if(e[s].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let s=0;s<this._count;s++)if(e[s].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,s=t._frustums;for(let o=0;o<t._count;o++)e[o]===void 0&&(e[o]=new zi),e[o].copy(s[o]);return this._count=t._count,this}clone(){return new i().copy(this)}};var Hr=class extends cn{constructor(t=[],e=Ai,s,o,a,c,h,d,f,p){super(t,e,s,o,a,c,h,d,f,p),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},Gr=class extends cn{constructor(t,e,s,o,a,c,h,d,f){super(t,e,s,o,a,c,h,d,f),this.isCanvasTexture=!0,this.needsUpdate=!0}};var Ti=class extends cn{constructor(t,e,s=Xn,o,a,c,h=Ue,d=Ue,f,p=ei,_=1){if(p!==ei&&p!==ri)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let g={width:t,height:e,depth:_};super(g,o,a,c,h,d,p,s,f),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new Zs(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},Vr=class extends Ti{constructor(t,e=Xn,s=Ai,o,a,c=Ue,h=Ue,d,f=ei){let p={width:t,height:t,depth:1},_=[p,p,p,p,p,p];super(t,t,e,s,o,a,c,h,d,f),this.image=_,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},Wr=class extends cn{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},ki=class i extends Bi{constructor(t=1,e=1,s=1,o=1,a=1,c=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:s,widthSegments:o,heightSegments:a,depthSegments:c};let h=this;o=Math.floor(o),a=Math.floor(a),c=Math.floor(c);let d=[],f=[],p=[],_=[],g=0,v=0;M("z","y","x",-1,-1,s,e,t,c,a,0),M("z","y","x",1,-1,s,e,-t,c,a,1),M("x","z","y",1,1,t,s,e,o,c,2),M("x","z","y",1,-1,t,s,-e,o,c,3),M("x","y","z",1,-1,t,e,s,o,a,4),M("x","y","z",-1,-1,t,e,-s,o,a,5),this.setIndex(d),this.setAttribute("position",new On(f,3)),this.setAttribute("normal",new On(p,3)),this.setAttribute("uv",new On(_,2));function M(R,b,y,I,F,N,O,C,x,P,w){let A=N/x,z=O/P,X=N/2,k=O/2,G=C/2,J=x+1,q=P+1,nt=0,Q=0,$=new et;for(let at=0;at<q;at++){let _t=at*z-k;for(let gt=0;gt<J;gt++){let Dt=gt*A-X;$[R]=Dt*I,$[b]=_t*F,$[y]=G,f.push($.x,$.y,$.z),$[R]=0,$[b]=0,$[y]=C>0?1:-1,p.push($.x,$.y,$.z),_.push(gt/x),_.push(1-at/P),nt+=1}}for(let at=0;at<P;at++)for(let _t=0;_t<x;_t++){let gt=g+_t+J*at,Dt=g+_t+J*(at+1),tt=g+(_t+1)+J*(at+1),St=g+(_t+1)+J*at;d.push(gt,Dt,St),d.push(Dt,tt,St),Q+=6}h.addGroup(v,Q,w),v+=Q,g+=nt}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};var Hi=class i extends Bi{constructor(t=1,e=1,s=1,o=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:s,heightSegments:o};let a=t/2,c=e/2,h=Math.floor(s),d=Math.floor(o),f=h+1,p=d+1,_=t/h,g=e/d,v=[],M=[],R=[],b=[];for(let y=0;y<p;y++){let I=y*g-c;for(let F=0;F<f;F++){let N=F*_-a;M.push(N,-I,0),R.push(0,0,1),b.push(F/h),b.push(1-y/d)}}for(let y=0;y<d;y++)for(let I=0;I<h;I++){let F=I+f*y,N=I+f*(y+1),O=I+1+f*(y+1),C=I+1+f*y;v.push(F,N,C),v.push(N,O,C)}this.setIndex(v),this.setAttribute("position",new On(M,3)),this.setAttribute("normal",new On(R,3)),this.setAttribute("uv",new On(b,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}};var Xr=class extends wi{constructor(t){super(),this.isShadowMaterial=!0,this.type="ShadowMaterial",this.color=new re(0),this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.fog=t.fog,this}};function ys(i){let t={};for(let e in i){t[e]={};for(let s in i[e]){let o=i[e][s];if(Vu(o))o.isRenderTargetTexture?(Jt("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][s]=null):t[e][s]=o.clone();else if(Array.isArray(o))if(Vu(o[0])){let a=[];for(let c=0,h=o.length;c<h;c++)a[c]=o[c].clone();t[e][s]=a}else t[e][s]=o.slice();else t[e][s]=o}}return t}function en(i){let t={};for(let e=0;e<i.length;e++){let s=ys(i[e]);for(let o in s)t[o]=s[o]}return t}function Vu(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function Um(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function ah(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:de.workingColorSpace}var Ud={clone:ys,merge:en},Fm=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Bm=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,ni=class extends wi{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Fm,this.fragmentShader=Bm,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=ys(t.uniforms),this.uniformsGroups=Um(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.linewidth=t.linewidth,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let o in this.uniforms){let c=this.uniforms[o].value;c&&c.isTexture?e.uniforms[o]={type:"t",value:c.toJSON(t).uuid}:c&&c.isColor?e.uniforms[o]={type:"c",value:c.getHex()}:c&&c.isVector2?e.uniforms[o]={type:"v2",value:c.toArray()}:c&&c.isVector3?e.uniforms[o]={type:"v3",value:c.toArray()}:c&&c.isVector4?e.uniforms[o]={type:"v4",value:c.toArray()}:c&&c.isMatrix3?e.uniforms[o]={type:"m3",value:c.toArray()}:c&&c.isMatrix4?e.uniforms[o]={type:"m4",value:c.toArray()}:e.uniforms[o]={value:c}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let s={};for(let o in this.extensions)this.extensions[o]===!0&&(s[o]=!0);return Object.keys(s).length>0&&(e.extensions=s),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let s in t.uniforms){let o=t.uniforms[s];switch(this.uniforms[s]={},o.type){case"t":this.uniforms[s].value=e[o.value]||null;break;case"c":this.uniforms[s].value=new re().setHex(o.value);break;case"v2":this.uniforms[s].value=new Zt().fromArray(o.value);break;case"v3":this.uniforms[s].value=new et().fromArray(o.value);break;case"v4":this.uniforms[s].value=new Pe().fromArray(o.value);break;case"m3":this.uniforms[s].value=new te().fromArray(o.value);break;case"m4":this.uniforms[s].value=new De().fromArray(o.value);break;default:this.uniforms[s].value=o.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let s in t.extensions)this.extensions[s]=t.extensions[s];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},wa=class extends ni{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},Ei=class extends wi{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new re(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new re(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Ml,this.normalScale=new Zt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Si,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};var Ta=class extends wi{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=yd,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},Ea=class extends wi{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function Fs(i,t){return!i||i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function ia(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}var Gi=class{constructor(t,e,s,o){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=o!==void 0?o:new e.constructor(s),this.sampleValues=e,this.valueSize=s,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,s=this._cachedIndex,o=e[s],a=e[s-1];n:{t:{let c;e:{i:if(!(t<o)){for(let h=s+2;;){if(o===void 0){if(t<a)break i;return s=e.length,this._cachedIndex=s,this.copySampleValue_(s-1)}if(s===h)break;if(a=o,o=e[++s],t<o)break t}c=e.length;break e}if(!(t>=a)){let h=e[1];t<h&&(s=2,a=h);for(let d=s-2;;){if(a===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===d)break;if(o=a,a=e[--s-1],t>=a)break t}c=s,s=0;break e}break n}for(;s<c;){let h=s+c>>>1;t<e[h]?c=h:s=h+1}if(o=e[s],a=e[s-1],a===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(o===void 0)return s=e.length,this._cachedIndex=s,this.copySampleValue_(s-1)}this._cachedIndex=s,this.intervalChanged_(s,a,o)}return this.interpolate_(s,a,t,o)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,s=this.sampleValues,o=this.valueSize,a=t*o;for(let c=0;c!==o;++c)e[c]=s[a+c];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Aa=class extends Gi{constructor(t,e,s,o){super(t,e,s,o),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:wc,endingEnd:wc}}intervalChanged_(t,e,s){let o=this.parameterPositions,a=t-2,c=t+1,h=o[a],d=o[c];if(h===void 0)switch(this.getSettings_().endingStart){case Tc:a=t,h=2*e-s;break;case Ec:a=o.length-2,h=e+o[a]-o[a+1];break;default:a=t,h=s}if(d===void 0)switch(this.getSettings_().endingEnd){case Tc:c=t,d=2*s-e;break;case Ec:c=1,d=s+o[1]-o[0];break;default:c=t-1,d=e}let f=(s-e)*.5,p=this.valueSize;this._weightPrev=f/(e-h),this._weightNext=f/(d-s),this._offsetPrev=a*p,this._offsetNext=c*p}interpolate_(t,e,s,o){let a=this.resultBuffer,c=this.sampleValues,h=this.valueSize,d=t*h,f=d-h,p=this._offsetPrev,_=this._offsetNext,g=this._weightPrev,v=this._weightNext,M=(s-e)/(o-e),R=M*M,b=R*M,y=-g*b+2*g*R-g*M,I=(1+g)*b+(-1.5-2*g)*R+(-.5+g)*M+1,F=(-1-v)*b+(1.5+v)*R+.5*M,N=v*b-v*R;for(let O=0;O!==h;++O)a[O]=y*c[p+O]+I*c[f+O]+F*c[d+O]+N*c[_+O];return a}},Ca=class extends Gi{constructor(t,e,s,o){super(t,e,s,o)}interpolate_(t,e,s,o){let a=this.resultBuffer,c=this.sampleValues,h=this.valueSize,d=t*h,f=d-h,p=(s-e)/(o-e),_=1-p;for(let g=0;g!==h;++g)a[g]=c[f+g]*_+c[d+g]*p;return a}},Pa=class extends Gi{constructor(t,e,s,o){super(t,e,s,o)}interpolate_(t){return this.copySampleValue_(t-1)}},Ra=class extends Gi{interpolate_(t,e,s,o){let a=this.resultBuffer,c=this.sampleValues,h=this.valueSize,d=t*h,f=d-h,p=this.inTangents,_=this.outTangents;if(!p||!_){let M=(s-e)/(o-e),R=1-M;for(let b=0;b!==h;++b)a[b]=c[f+b]*R+c[d+b]*M;return a}let g=h*2,v=t-1;for(let M=0;M!==h;++M){let R=c[f+M],b=c[d+M],y=v*g+M*2,I=_[y],F=_[y+1],N=t*g+M*2,O=p[N],C=p[N+1],x=km(s,e,I,O,o);a[M]=Fd(x,R,F,C,b)}return a}};function Fd(i,t,e,s,o){let a=1-i;return a*a*a*t+3*a*a*i*e+3*a*i*i*s+i*i*i*o}function zm(i,t,e,s,o){let a=1-i;return 3*a*a*(e-t)+6*a*i*(s-e)+3*i*i*(o-s)}function km(i,t,e,s,o){let a=(i-t)/(o-t);for(let c=0;c<8;c++){let h=Fd(a,t,e,s,o)-i;if(Math.abs(h)<1e-10)break;let d=zm(a,t,e,s,o);if(Math.abs(d)<1e-10)break;a=Math.max(0,Math.min(1,a-h/d))}return a}var Rn=class{constructor(t,e,s,o){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Fs(e,this.TimeBufferType),this.values=Fs(s,this.ValueBufferType),this.setInterpolation(o||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,s;if(e.toJSON!==this.toJSON)s=e.toJSON(t);else{s={name:t.name,times:Fs(t.times,Array),values:Fs(t.values,Array)};let o=t.getInterpolation();o!==t.DefaultInterpolation&&(s.interpolation=o),ia(t.settings)&&(s.settings={inTangents:Fs(t.settings.inTangents,Array),outTangents:Fs(t.settings.outTangents,Array)})}return s.type=t.ValueTypeName,s}InterpolantFactoryMethodDiscrete(t){return new Pa(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Ca(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Aa(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new Ra(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case Lr:e=this.InterpolantFactoryMethodDiscrete;break;case _a:e=this.InterpolantFactoryMethodLinear;break;case aa:e=this.InterpolantFactoryMethodSmooth;break;case Sc:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let s="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(s);return Jt("KeyframeTrack:",s),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Lr;case this.InterpolantFactoryMethodLinear:return _a;case this.InterpolantFactoryMethodSmooth:return aa;case this.InterpolantFactoryMethodBezier:return Sc}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let s=0,o=e.length;s!==o;++s)e[s]+=t;ia(this.settings)&&(Wu(this.settings.inTangents,t),Wu(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let s=0,o=e.length;s!==o;++s)e[s]*=t;ia(this.settings)&&(Xu(this.settings.inTangents,t),Xu(this.settings.outTangents,t))}return this}trim(t,e){let s=this.times,o=s.length,a=0,c=o-1;for(;a!==o&&s[a]<t;)++a;for(;c!==-1&&s[c]>e;)--c;if(++c,a!==0||c!==o){a>=c&&(c=Math.max(c,1),a=c-1);let h=this.getValueSize();this.times=s.slice(a,c),this.values=this.values.slice(a*h,c*h)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(Yt("KeyframeTrack: Invalid value size in track.",this),t=!1);let s=this.times,o=this.values,a=s.length;a===0&&(Yt("KeyframeTrack: Track is empty.",this),t=!1);let c=null;for(let h=0;h!==a;h++){let d=s[h];if(typeof d=="number"&&isNaN(d)){Yt("KeyframeTrack: Time is not a valid number.",this,h,d),t=!1;break}if(c!==null&&c>d){Yt("KeyframeTrack: Out of order keys.",this,h,d,c),t=!1;break}c=d}if(o!==void 0&&em(o))for(let h=0,d=o.length;h!==d;++h){let f=o[h];if(isNaN(f)){Yt("KeyframeTrack: Value is not a valid number.",this,h,f),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),s=this.getValueSize(),o=this.getInterpolation()===aa,a=t.length-1,c=1;for(let h=1;h<a;++h){let d=!1,f=t[h],p=t[h+1];if(f!==p&&(h!==1||f!==t[0]))if(o)d=!0;else{let _=h*s,g=_-s,v=_+s;for(let M=0;M!==s;++M){let R=e[_+M];if(R!==e[g+M]||R!==e[v+M]){d=!0;break}}}if(d){if(h!==c){t[c]=t[h];let _=h*s,g=c*s;for(let v=0;v!==s;++v)e[g+v]=e[_+v]}++c}}if(a>0){t[c]=t[a];for(let h=a*s,d=c*s,f=0;f!==s;++f)e[d+f]=e[h+f];++c}return c!==t.length?(this.times=t.slice(0,c),this.values=e.slice(0,c*s)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),s=this.constructor,o=new s(this.name,t,e);return o.createInterpolant=this.createInterpolant,ia(this.settings)&&(o.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),o}};function Wu(i,t){for(let e=0,s=i.length;e!==s;e+=2)i[e]+=t}function Xu(i,t){for(let e=0,s=i.length;e!==s;e+=2)i[e]*=t}Rn.prototype.ValueTypeName="";Rn.prototype.TimeBufferType=Float32Array;Rn.prototype.ValueBufferType=Float32Array;Rn.prototype.DefaultInterpolation=_a;var Vi=class extends Rn{constructor(t,e,s){super(t,e,s)}};Vi.prototype.ValueTypeName="bool";Vi.prototype.ValueBufferType=Array;Vi.prototype.DefaultInterpolation=Lr;Vi.prototype.InterpolantFactoryMethodLinear=void 0;Vi.prototype.InterpolantFactoryMethodSmooth=void 0;var La=class extends Rn{constructor(t,e,s,o){super(t,e,s,o)}};La.prototype.ValueTypeName="color";var Ia=class extends Rn{constructor(t,e,s,o){super(t,e,s,o)}};Ia.prototype.ValueTypeName="number";var Da=class extends Gi{constructor(t,e,s,o){super(t,e,s,o)}interpolate_(t,e,s,o){let a=this.resultBuffer,c=this.sampleValues,h=this.valueSize,d=(s-e)/(o-e),f=t*h;for(let p=f+h;f!==p;f+=4)Cn.slerpFlat(a,0,c,f-h,c,f,d);return a}},Zr=class extends Rn{constructor(t,e,s,o){super(t,e,s,o)}InterpolantFactoryMethodLinear(t){return new Da(this.times,this.values,this.getValueSize(),t)}};Zr.prototype.ValueTypeName="quaternion";Zr.prototype.InterpolantFactoryMethodSmooth=void 0;var Wi=class extends Rn{constructor(t,e,s){super(t,e,s)}};Wi.prototype.ValueTypeName="string";Wi.prototype.ValueBufferType=Array;Wi.prototype.DefaultInterpolation=Lr;Wi.prototype.InterpolantFactoryMethodLinear=void 0;Wi.prototype.InterpolantFactoryMethodSmooth=void 0;var Na=class extends Rn{constructor(t,e,s,o){super(t,e,s,o)}};Na.prototype.ValueTypeName="vector";var Oa=class{constructor(t,e,s){let o=this,a=!1,c=0,h=0,d,f=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=s,this._abortController=null,this.itemStart=function(p){h++,a===!1&&o.onStart!==void 0&&o.onStart(p,c,h),a=!0},this.itemEnd=function(p){c++,o.onProgress!==void 0&&o.onProgress(p,c,h),c===h&&(a=!1,o.onLoad!==void 0&&o.onLoad())},this.itemError=function(p){o.onError!==void 0&&o.onError(p)},this.resolveURL=function(p){return p=p.normalize("NFC"),d?d(p):p},this.setURLModifier=function(p){return d=p,this},this.addHandler=function(p,_){return f.push(p,_),this},this.removeHandler=function(p){let _=f.indexOf(p);return _!==-1&&f.splice(_,2),this},this.getHandler=function(p){for(let _=0,g=f.length;_<g;_+=2){let v=f[_],M=f[_+1];if(v.global&&(v.lastIndex=0),v.test(p))return M}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Bd=new Oa,Ua=class{constructor(t){this.manager=t!==void 0?t:Bd,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let s=this;return new Promise(function(o,a){s.load(t,o,e,a)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};Ua.DEFAULT_MATERIAL_NAME="__DEFAULT";var qr=class extends vn{static registerNode(t){this.prototype._lightNode=t}constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new re(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}},Yr=class extends qr{constructor(t,e,s){super(t,s),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(vn.DEFAULT_UP),this.updateMatrix(),this.groundColor=new re(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}toJSON(t){let e=super.toJSON(t);return e.object.groundColor=this.groundColor.getHex(),e}},Mc=new De,Zu=new et,qu=new et,Fa=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Zt(512,512),this.mapType=yn,this.map=null,this.mapPass=null,this.matrix=new De,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new zi,this._frameExtents=new Zt(1,1),this._viewportCount=1,this._viewports=[new Pe(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera;Zu.setFromMatrixPosition(t.matrixWorld),e.position.copy(Zu),qu.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(qu),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,s,o){Mc.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),s.setFromProjectionMatrix(Mc,t.coordinateSystem,t.reversedDepth);let a=this._frameExtents,c=o?o.z/a.x:1,h=o?o.w/a.y:1,d=o?o.x/a.x:0,f=o?o.y/a.y:0;t.coordinateSystem===Vs||t.reversedDepth?e.set(.5*c,0,0,.5*c+d,0,.5*h,0,.5*h+f,0,0,1,0,0,0,0,1):e.set(.5*c,0,0,.5*c+d,0,.5*h,0,.5*h+f,0,0,.5,.5,0,0,0,1),e.multiply(Mc)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this.filterNode=t.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.autoUpdate=this.autoUpdate,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},sa=new et,ra=new Cn,jn=new et,Jr=class extends vn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new De,this.projectionMatrix=new De,this.projectionMatrixInverse=new De,this.coordinateSystem=Nn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(sa,ra,jn),jn.x===1&&jn.y===1&&jn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(sa,ra,jn.set(1,1,1)).invert()}updateWorldMatrix(t,e,s=!1){let o=super.updateWorldMatrix(t,e,s);return this.matrixWorld.decompose(sa,ra,jn),jn.x===1&&jn.y===1&&jn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(sa,ra,jn.set(1,1,1)).invert(),o}clone(){return new this.constructor().copy(this)}},Ui=new et,Yu=new Zt,Ju=new Zt,an=class extends Jr{constructor(t=50,e=1,s=.1,o=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=s,this.far=o,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=Xs*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(Pr*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Xs*2*Math.atan(Math.tan(Pr*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,s){Ui.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Ui.x,Ui.y).multiplyScalar(-t/Ui.z),Ui.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),s.set(Ui.x,Ui.y).multiplyScalar(-t/Ui.z)}getViewSize(t,e){return this.getViewBounds(t,Yu,Ju),e.subVectors(Ju,Yu)}setViewOffset(t,e,s,o,a,c){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=s,this.view.offsetY=o,this.view.width=a,this.view.height=c,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(Pr*.5*this.fov)/this.zoom,s=2*e,o=this.aspect*s,a=-.5*o,c=this.view;if(this.view!==null&&this.view.enabled){let d=c.fullWidth,f=c.fullHeight;a+=c.offsetX*o/d,e-=c.offsetY*s/f,o*=c.width/d,s*=c.height/f}let h=this.filmOffset;h!==0&&(a+=t*h/this.getFilmWidth()),this.projectionMatrix.makePerspective(a,a+o,e,e-s,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}};var Kr=class extends Jr{constructor(t=-1,e=1,s=1,o=-1,a=.1,c=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=s,this.bottom=o,this.near=a,this.far=c,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,s,o,a,c){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=s,this.view.offsetY=o,this.view.width=a,this.view.height=c,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),s=(this.right+this.left)/2,o=(this.top+this.bottom)/2,a=s-t,c=s+t,h=o+e,d=o-e;if(this.view!==null&&this.view.enabled){let f=(this.right-this.left)/this.view.fullWidth/this.zoom,p=(this.top-this.bottom)/this.view.fullHeight/this.zoom;a+=f*this.view.offsetX,c=a+f*this.view.width,h-=p*this.view.offsetY,d=h-p*this.view.height}this.projectionMatrix.makeOrthographic(a,c,h,d,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},Ac=class extends Fa{constructor(){super(new Kr(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},jr=class extends qr{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(vn.DEFAULT_UP),this.updateMatrix(),this.target=new vn,this.shadow=new Ac}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}};var Bs=-90,zs=1,Ks=class extends vn{constructor(t,e,s){super(),this.type="CubeCamera",this.renderTarget=s,this.coordinateSystem=null,this.activeMipmapLevel=0;let o=new an(Bs,zs,t,e);o.layers=this.layers,this.add(o);let a=new an(Bs,zs,t,e);a.layers=this.layers,this.add(a);let c=new an(Bs,zs,t,e);c.layers=this.layers,this.add(c);let h=new an(Bs,zs,t,e);h.layers=this.layers,this.add(h);let d=new an(Bs,zs,t,e);d.layers=this.layers,this.add(d);let f=new an(Bs,zs,t,e);f.layers=this.layers,this.add(f)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[s,o,a,c,h,d]=e;for(let f of e)this.remove(f);if(t===Nn)s.up.set(0,1,0),s.lookAt(1,0,0),o.up.set(0,1,0),o.lookAt(-1,0,0),a.up.set(0,0,-1),a.lookAt(0,1,0),c.up.set(0,0,1),c.lookAt(0,-1,0),h.up.set(0,1,0),h.lookAt(0,0,1),d.up.set(0,1,0),d.lookAt(0,0,-1);else if(t===Vs)s.up.set(0,-1,0),s.lookAt(-1,0,0),o.up.set(0,-1,0),o.lookAt(1,0,0),a.up.set(0,0,1),a.lookAt(0,1,0),c.up.set(0,0,-1),c.lookAt(0,-1,0),h.up.set(0,-1,0),h.lookAt(0,0,1),d.up.set(0,-1,0),d.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let f of e)this.add(f),f.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:s,activeMipmapLevel:o}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[a,c,h,d,f,p]=this.children,_=t.getRenderTarget(),g=t.getActiveCubeFace(),v=t.getActiveMipmapLevel(),M=t.xr.enabled;t.xr.enabled=!1;let R=s.texture.mipmapsAutoUpdate;s.texture.mipmapsAutoUpdate=!1;let b=!1;t.isWebGLRenderer===!0?b=t.state.buffers.depth.getReversed():b=t.reversedDepthBuffer,t.setRenderTarget(s,0,o),b&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(s,1,o),b&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),t.setRenderTarget(s,2,o),b&&t.autoClear===!1&&t.clearDepth(),t.render(e,h),t.setRenderTarget(s,3,o),b&&t.autoClear===!1&&t.clearDepth(),t.render(e,d),t.setRenderTarget(s,4,o),b&&t.autoClear===!1&&t.clearDepth(),t.render(e,f),s.texture.mipmapsAutoUpdate=R,t.setRenderTarget(s,5,o),b&&t.autoClear===!1&&t.clearDepth(),t.render(e,p),t.setRenderTarget(_,g,v),t.xr.enabled=M,s.texture.needsPMREMUpdate=!0}},Ba=class extends an{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}};var lh="\\[\\]\\.:\\/",Hm=new RegExp("["+lh+"]","g"),ch="[^"+lh+"]",Gm="[^"+lh.replace("\\.","")+"]",Vm=/((?:WC+[\/:])*)/.source.replace("WC",ch),Wm=/(WCOD+)?/.source.replace("WCOD",Gm),Xm=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",ch),Zm=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",ch),qm=new RegExp("^"+Vm+Wm+Xm+Zm+"$"),Ym=["material","materials","bones","map"],oa=["__proto__","constructor","prototype"],Cc=class{constructor(t,e,s){let o=s||Re.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,o)}getValue(t,e){this.bind();let s=this._targetGroup.nCachedObjects_,o=this._bindings[s];o!==void 0&&o.getValue(t,e)}setValue(t,e){let s=this._bindings;for(let o=this._targetGroup.nCachedObjects_,a=s.length;o!==a;++o)s[o].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,s=t.length;e!==s;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,s=t.length;e!==s;++e)t[e].unbind()}},Re=class i{constructor(t,e,s){this.path=e,this.parsedPath=s||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,s){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,s):new i(t,e,s)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(Hm,"")}static parseTrackName(t){let e=qm.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let s={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},o=s.nodeName&&s.nodeName.lastIndexOf(".");if(o!==void 0&&o!==-1){let a=s.nodeName.substring(o+1);Ym.indexOf(a)!==-1&&(s.nodeName=s.nodeName.substring(0,o),s.objectName=a)}if(s.propertyName===null||s.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return s}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let s=t.skeleton.getBoneByName(e);if(s!==void 0)return s}if(t.children){let s=function(a){for(let c=0;c<a.length;c++){let h=a[c];if(h.name===e||h.uuid===e)return h;let d=s(h.children);if(d)return d}return null},o=s(t.children);if(o)return o}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let s=this.resolvedProperty;for(let o=0,a=s.length;o!==a;++o)t[e++]=s[o]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let s=this.resolvedProperty;for(let o=0,a=s.length;o!==a;++o)s[o]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let s=this.resolvedProperty;for(let o=0,a=s.length;o!==a;++o)s[o]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let s=this.resolvedProperty;for(let o=0,a=s.length;o!==a;++o)s[o]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,s=e.objectName,o=e.propertyName,a=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){Jt("PropertyBinding: No target node found for track: "+this.path+".");return}if(oa.includes(s)||oa.includes(e.objectIndex)||oa.includes(o)||oa.includes(a)){Yt("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(s){let f=e.objectIndex;switch(s){case"materials":if(!t.material){Yt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){Yt("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){Yt("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let p=0;p<t.length;p++)if(t[p].name===f){f=p;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){Yt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){Yt("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[s]===void 0){Yt("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[s]}if(f!==void 0){if(t[f]===void 0){Yt("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[f]}}let c=t[o];if(c===void 0){let f=e.nodeName;Yt("PropertyBinding: Trying to update property for track: "+f+"."+o+" but it wasn't found.",t);return}let h=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?h=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(h=this.Versioning.MatrixWorldNeedsUpdate);let d=this.BindingType.Direct;if(a!==void 0){if(o==="morphTargetInfluences"){if(!t.geometry){Yt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){Yt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[a]!==void 0&&(a=t.morphTargetDictionary[a])}if(c[a]===void 0){Yt("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",t);return}d=this.BindingType.ArrayElement,this.resolvedProperty=c,this.propertyIndex=a}else c.fromArray!==void 0&&c.toArray!==void 0?(d=this.BindingType.HasFromToArray,this.resolvedProperty=c):Array.isArray(c)?(d=this.BindingType.EntireArray,this.resolvedProperty=c):this.propertyName=o;this.getValue=this.GetterByBindingType[d],this.setValue=this.SetterByBindingTypeAndVersioning[d][h]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Re.Composite=Cc;Re.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Re.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Re.prototype.GetterByBindingType=[Re.prototype._getValue_direct,Re.prototype._getValue_array,Re.prototype._getValue_arrayElement,Re.prototype._getValue_toArray];Re.prototype.SetterByBindingTypeAndVersioning=[[Re.prototype._setValue_direct,Re.prototype._setValue_direct_setNeedsUpdate,Re.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Re.prototype._setValue_array,Re.prototype._setValue_array_setNeedsUpdate,Re.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Re.prototype._setValue_arrayElement,Re.prototype._setValue_arrayElement_setNeedsUpdate,Re.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Re.prototype._setValue_fromArray,Re.prototype._setValue_fromArray_setNeedsUpdate,Re.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var wy=new Float32Array(1);var js=class{constructor(t=1,e=0,s=0){this.radius=t,this.phi=e,this.theta=s}set(t,e,s){return this.radius=t,this.phi=e,this.theta=s,this}copy(t){return this.radius=t.radius,this.phi=t.phi,this.theta=t.theta,this}makeSafe(){return this.phi=le(this.phi,1e-6,Math.PI-1e-6),this}setFromVector3(t){return this.setFromCartesianCoords(t.x,t.y,t.z)}setFromCartesianCoords(t,e,s){return this.radius=Math.sqrt(t*t+e*e+s*s),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(t,s),this.phi=Math.acos(le(e/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}};var Pc=class{static{this.prototype.isMatrix2=!0}constructor(t,e,s,o){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,s,o)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let s=0;s<4;s++)this.elements[s]=t[s+e];return this}set(t,e,s,o){let a=this.elements;return a[0]=t,a[2]=e,a[1]=s,a[3]=o,this}};var $r=class extends Wn{constructor(t,e=null){super(),this.object=t,this.domElement=e,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(t){this.domElement!==null&&this.disconnect(),this.domElement=t}disconnect(){}dispose(){}update(){}};function hh(i,t,e,s){let o=Jm(s);switch(e){case Kc:return i*t;case $c:return i*t/o.components*o.byteLength;case Va:return i*t/o.components*o.byteLength;case Ji:return i*t*2/o.components*o.byteLength;case Wa:return i*t*2/o.components*o.byteLength;case jc:return i*t*3/o.components*o.byteLength;case qn:return i*t*4/o.components*o.byteLength;case Xa:return i*t*4/o.components*o.byteLength;case eo:case no:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case io:case so:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case qa:case Ja:return Math.max(i,16)*Math.max(t,8)/4;case Za:case Ya:return Math.max(i,8)*Math.max(t,8)/2;case Ka:case ja:case Qa:case tl:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case $a:case ro:case el:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case nl:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case il:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case sl:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case rl:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case ol:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case al:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case ll:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case cl:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case hl:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case ul:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case dl:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case fl:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case pl:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case ml:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case gl:case _l:case vl:return Math.ceil(i/4)*Math.ceil(t/4)*16;case xl:case yl:return Math.ceil(i/4)*Math.ceil(t/4)*8;case oo:case bl:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function Jm(i){switch(i){case yn:case Zc:return{byteLength:1,components:1};case tr:case qc:case Zn:return{byteLength:2,components:1};case Ha:case Ga:return{byteLength:2,components:4};case Xn:case ka:case Un:return{byteLength:4,components:1};case Yc:case Jc:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?Jt("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function af(){let i=null,t=!1,e=null,s=null;function o(a,c){s=i.requestAnimationFrame(o),e(a,c)}return{start:function(){t!==!0&&e!==null&&i!==null&&(s=i.requestAnimationFrame(o),t=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(s),t=!1},setAnimationLoop:function(a){e=a},setContext:function(a){i=a}}}function jm(i){let t=new WeakMap;function e(d,f){let p=d.array,_=d.usage,g=p.byteLength,v=i.createBuffer();i.bindBuffer(f,v),i.bufferData(f,p,_),d.onUploadCallback();let M;if(p instanceof Float32Array)M=i.FLOAT;else if(typeof Float16Array<"u"&&p instanceof Float16Array)M=i.HALF_FLOAT;else if(p instanceof Uint16Array)M=i.UNSIGNED_SHORT;else if(p instanceof Int16Array)M=i.SHORT;else if(p instanceof Uint32Array)M=i.UNSIGNED_INT;else if(p instanceof Int32Array)M=i.INT;else if(p instanceof Int8Array)M=i.BYTE;else if(p instanceof Uint8Array)M=i.UNSIGNED_BYTE;else if(p instanceof Uint8ClampedArray)M=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+p);return{buffer:v,type:M,bytesPerElement:p.BYTES_PER_ELEMENT,version:d.version,size:g}}function s(d,f,p){let _=f.array,g=f.updateRanges;if(i.bindBuffer(p,d),g.length===0)i.bufferSubData(p,0,_);else{g.sort(o);let v=0;for(let M=1;M<g.length;M++){let R=g[v],b=g[M];b.start<=R.start+R.count+1?R.count=Math.max(R.count,b.start+b.count-R.start):(++v,g[v]=b)}g.length=v+1;for(let M=0,R=g.length;M<R;M++){let b=g[M];i.bufferSubData(p,b.start*_.BYTES_PER_ELEMENT,_,b.start,b.count)}f.clearUpdateRanges()}f.onUploadCallback()}function o(d,f){return d.start-f.start}function a(d){return d.isInterleavedBufferAttribute&&(d=d.data),t.get(d)}function c(d){d.isInterleavedBufferAttribute&&(d=d.data);let f=t.get(d);f&&(i.deleteBuffer(f.buffer),t.delete(d))}function h(d,f){if(d.isInterleavedBufferAttribute&&(d=d.data),d.isGLBufferAttribute){let _=t.get(d);(!_||_.version<d.version)&&t.set(d,{buffer:d.buffer,type:d.type,bytesPerElement:d.elementSize,version:d.version});return}let p=t.get(d);if(p===void 0)t.set(d,e(d,f));else if(p.version<d.version){if(p.size!==d.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");s(p.buffer,d,f),p.version=d.version}}return{get:a,remove:c,update:h}}var $m=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Qm=`#ifdef USE_ALPHAHASH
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
#endif`,tg=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,eg=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,ng=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,ig=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,sg=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	#if defined( STANDARD )
		reflectedLight.indirectDiffuse *= computeMultiBounceOcclusion( ambientOcclusion, material.diffuseContribution );
	#else
		reflectedLight.indirectDiffuse *= ambientOcclusion;
	#endif
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= computeSpecularOcclusion( saturate( dot( geometryClearcoatNormal, geometryViewDir ) ), ambientOcclusion, material.clearcoatRoughness );
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		float specularOcclusion = computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
		reflectedLight.indirectSpecular *= computeMultiBounceOcclusion( specularOcclusion, material.specularColorBlended );
	#endif
#endif`,rg=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,og=`#ifdef USE_BATCHING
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
	vec4 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 );
	}
#endif`,ag=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,lg=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,cg=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,hg=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,ug=`#ifdef USE_IRIDESCENCE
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
#endif`,dg=`#ifdef USE_BUMPMAP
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
#endif`,fg=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,pg=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,mg=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,gg=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,_g=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,vg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,xg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,yg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec4( 1.0 );
#endif
#ifdef USE_COLOR_ALPHA
	vColor *= color;
#elif defined( USE_COLOR )
	vColor.rgb *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.rgb *= instanceColor.rgb;
#endif
#ifdef USE_BATCHING_COLOR
	vColor *= getBatchingColor( getIndirectIndex( gl_DrawID ) );
#endif`,bg=`#define PI 3.141592653589793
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
#define inverseTransformDirection transformDirectionByInverseViewMatrix
vec3 transformNormalByInverseViewMatrix( in vec3 normal, in mat4 viewMatrix ) {
	return normalize( ( vec4( normal, 0.0 ) * viewMatrix ).xyz );
}
vec3 transformDirectionByInverseViewMatrix( in vec3 dir, in mat4 viewMatrix ) {
	return normalize( ( vec4( dir, 0.0 ) * viewMatrix ).xyz );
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
} // validated`,Mg=`vec3 transformedNormal = objectNormal;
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
#endif`,Sg=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,wg=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Tg=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Eg=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Ag="gl_FragColor = linearToOutputTexel( gl_FragColor );",Cg=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Pg=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * reflectVec );
		#ifdef ENVMAP_BLENDING_MULTIPLY
			outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_MIX )
			outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_ADD )
			outgoingLight += envColor.xyz * specularStrength * reflectivity;
		#endif
	#endif
#endif`,Rg=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,Lg=`#ifdef USE_ENVMAP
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
#endif`,Ig=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Dg=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,Ng=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Og=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Ug=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Fg=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Bg=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( textureLod( gradientMap, coord, 0.0 ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,zg=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,kg=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Hg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Gg=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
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
#if NUM_SUN_LIGHTS > 0
	struct SunLight {
		vec3 direction;
		vec3 color;
	};
	uniform SunLight sunLights[ NUM_SUN_LIGHTS ];
	void getSunLightInfo( const in SunLight sunLight, out IncidentLight light ) {
		light.color = sunLight.color;
		light.direction = sunLight.direction;
		light.visible = true;
	}
#endif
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
	vec3 getHemisphereLightRadiance( const in HemisphereLight hemiLight, const in vec3 radianceVec, const in float roughness ) {
		float alpha = pow2( roughness );
		float t = 2.0 * alpha / ( 1.0 + alpha );
		float dotRL = dot( radianceVec, hemiLight.direction );
		float pixelHalfWidth = 0.5 * length( vec2( dFdx( dotRL ), dFdy( dotRL ) ) );
		float lobeWidth2 = pow2( t ) * ( 1.0 - pow2( dotRL ) );
		float upper = sqrt( pow2( dotRL + pixelHalfWidth ) + lobeWidth2 );
		float lower = sqrt( pow2( dotRL - pixelHalfWidth ) + lobeWidth2 );
		float hemiSpecularWeight = saturate( dotRL / max( upper + lower, 2e-4 ) + 0.5 );
		return mix( hemiLight.groundColor, hemiLight.skyColor, hemiSpecularWeight ) * RECIPROCAL_PI;
	}
#endif
vec3 getIndirectLightRadiance( const in vec3 lookupVec, const in vec3 lookupNormal, const in float roughness ) {
	vec3 radiance = getAmbientLightIrradiance( ambientLightColor ) * RECIPROCAL_PI;
	#if ( NUM_HEMI_LIGHTS > 0 )
		vec3 radianceVec = normalize( mix( lookupVec, lookupNormal, pow4( roughness ) ) );
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			radiance += getHemisphereLightRadiance( hemisphereLights[ i ], radianceVec, roughness );
		}
		#pragma unroll_loop_end
	#endif
	return radiance;
}
#include <lightprobes_pars_fragment>`,Vg=`#ifdef USE_ANISOTROPY
	vec3 getAnisotropyBentNormal( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
		vec3 bentNormal = cross( bitangent, viewDir );
		bentNormal = normalize( cross( bentNormal, bitangent ) );
		return normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
	}
#endif
#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * worldNormal, ENVMAP_MAX_LOD );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, pow4( roughness ) ) );
			reflectVec = transformDirectionByInverseViewMatrix( reflectVec, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * reflectVec, roughnessToMip( roughness ) );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_RETROREFLECTION
		vec3 getIBLRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 retroVec = normalize( mix( viewDir, normal, pow4( roughness ) ) );
				retroVec = transformDirectionByInverseViewMatrix( retroVec, viewMatrix );
				vec4 envMapColor = textureLod( envMap, envMapRotation * retroVec, roughnessToMip( roughness ) );
				return envMapColor.rgb * envMapIntensity;
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_PMREM
				return getIBLRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_PMREM
					return getIBLRetroRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
	#endif
#endif`,Wg=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Xg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Zg=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,qg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Yg=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.diffuseContribution = diffuseColor.rgb * ( 1.0 - metalnessFactor );
material.metalness = metalnessFactor;
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.045 );
material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef USE_DIFFUSE_ROUGHNESS
	float diffuseRoughnessFactor = diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		diffuseRoughnessFactor *= texture2D( diffuseRoughnessMap, vDiffuseRoughnessMapUv ).r;
	#endif
	material.diffuseRoughness = saturate( diffuseRoughnessFactor );
#endif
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
	material.specularColor = min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor;
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = vec3( 0.04 );
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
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
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.045 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_RETROREFLECTION
	material.retroreflectivity = retroreflectivity;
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
	material.sheenRoughness = clamp( sheenRoughness, 0.0001, 1.0 );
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
#endif`,Jg=`uniform sampler2D dfgLUT;
struct PhysicalMaterial {
	vec3 diffuseColor;
	vec3 diffuseContribution;
	vec3 specularColor;
	vec3 specularColorBlended;
	float roughness;
	float metalness;
	float specularF90;
	float dispersion;
	vec2 dfg;
	vec3 multiScatteringCompensation;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float diffuseRoughness;
	#endif
	#ifdef USE_RETROREFLECTION
		float retroreflectivity;
	#endif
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
		vec3 iridescenceF0Dielectric;
		vec3 iridescenceF0Metallic;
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
#ifdef USE_DIFFUSE_ROUGHNESS
	const float EON_EPSILON = 1e-7;
	float FON_DirectionalAlbedo( const in float mu, const in float roughness, const in float A ) {
		float muComp = 1.0 - mu;
		float gOverPi = muComp * ( 0.0571085289 + muComp * ( 0.491881867 + muComp * ( - 0.332181442 + muComp * 0.0714429953 ) ) );
		return A * ( 1.0 + roughness * gOverPi );
	}
	vec3 BRDF_EON( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 diffuseColor, const in float roughness ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return BRDF_Lambert( rho );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float s = dot( lightDir, viewDir ) - dotNL * dotNV;
		float sOverT = ( s > 0.0 ) ? s / max( max( dotNL, dotNV ), EON_EPSILON ) : s;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		vec3 singleScatter = rho * RECIPROCAL_PI * A * ( 1.0 + roughness * sOverT );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		float albedoV = FON_DirectionalAlbedo( dotNV, roughness, A );
		float albedoL = FON_DirectionalAlbedo( dotNL, roughness, A );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		vec3 multiScatter = rhoMultiScatter * RECIPROCAL_PI
			* max( EON_EPSILON, 1.0 - albedoV )
			* max( EON_EPSILON, 1.0 - albedoL )
			/ max( EON_EPSILON, 1.0 - averageAlbedo );
		return singleScatter + multiScatter;
	}
	vec3 EON_DirectionalAlbedo( const in vec3 diffuseColor, const in float roughness, const in float dotNV ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return rho;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		float directionalAlbedo = FON_DirectionalAlbedo( dotNV, roughness, A );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		return rho * directionalAlbedo + rhoMultiScatter * ( 1.0 - directionalAlbedo );
	}
#endif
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
		return 0.5 / max( gv + gl, EPSILON );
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
		float roughness = max( material.clearcoatRoughness, 0.045 );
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
	vec3 f0 = material.specularColorBlended;
	float f90 = material.specularF90;
	float roughness = max( material.roughness, 0.045 );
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
		float alphaT = max( material.alphaT, alpha );
		float V = V_GGX_SmithCorrelated_Anisotropic( alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( alphaT, alpha, dotNH, dotTH, dotBH );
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
	mat3 mat = mInv * transpose( mat3( T1, T2, N ) );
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
	float rInv = 1.0 / ( roughness + 0.1 );
	float a = -1.9362 + 1.0678 * roughness + 0.4573 * r2 - 0.8469 * rInv;
	float b = -0.6014 + 0.5538 * roughness - 0.4670 * r2 - 0.1255 * rInv;
	float DG = exp( a * dotNV + b );
	return saturate( DG );
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 fab = textureLod( dfgLUT, vec2( roughness, dotNV ), 0.0 ).rg;
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec2 fab, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec2 fab, const in vec3 specularColor, const in float specularF90, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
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
		vec4 t1 = textureLod( ltc_1, uv, 0.0 );
		vec4 t2 = textureLod( ltc_2, uv, 0.0 );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColorBlended * t2.x + ( material.specularF90 - material.specularColorBlended ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseContribution * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
		#ifdef USE_CLEARCOAT
			vec3 Ncc = geometryClearcoatNormal;
			vec2 uvClearcoat = LTC_Uv( Ncc, viewDir, material.clearcoatRoughness );
			vec4 t1Clearcoat = textureLod( ltc_1, uvClearcoat, 0.0 );
			vec4 t2Clearcoat = textureLod( ltc_2, uvClearcoat, 0.0 );
			mat3 mInvClearcoat = mat3(
				vec3( t1Clearcoat.x, 0, t1Clearcoat.y ),
				vec3(             0, 1,             0 ),
				vec3( t1Clearcoat.z, 0, t1Clearcoat.w )
			);
			vec3 fresnelClearcoat = material.clearcoatF0 * t2Clearcoat.x + ( material.clearcoatF90 - material.clearcoatF0 ) * t2Clearcoat.y;
			clearcoatSpecularDirect += lightColor * fresnelClearcoat * LTC_Evaluate( Ncc, viewDir, position, mInvClearcoat, rectCoords );
		#endif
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
 
 		float sheenAlbedoV = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
 		float sheenAlbedoL = IBLSheenBRDF( geometryNormal, directLight.direction, material.sheenRoughness );
 
 		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * max( sheenAlbedoV, sheenAlbedoL );
 
 		irradiance *= sheenEnergyComp;
 
 	#endif
	vec3 specularBRDF = BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	#ifdef USE_RETROREFLECTION
		vec3 retroViewDir = reflect( - geometryViewDir, geometryNormal );
		vec3 retroSpecularBRDF = BRDF_GGX( directLight.direction, retroViewDir, geometryNormal, material );
		specularBRDF = mix( specularBRDF, retroSpecularBRDF, saturate( material.retroreflectivity ) );
	#endif
	reflectedLight.directSpecular += irradiance * specularBRDF * material.multiScatteringCompensation;
	vec3 halfDir = normalize( directLight.direction + geometryViewDir );
	float dotVH = saturate( dot( geometryViewDir, halfDir ) );
	vec3 F = F_Schlick( material.specularColor, material.specularF90, dotVH );
	#ifdef USE_RETROREFLECTION
		vec3 retroHalfDir = normalize( directLight.direction + retroViewDir );
		float dotRetroVH = saturate( dot( retroViewDir, retroHalfDir ) );
		vec3 retroF = F_Schlick( material.specularColor, material.specularF90, dotRetroVH );
		F = mix( F, retroF, saturate( material.retroreflectivity ) );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		vec3 diffuseBRDF = BRDF_EON( directLight.direction, geometryViewDir, geometryNormal, material.diffuseColor, material.diffuseRoughness ) * ( 1.0 - material.metalness );
	#else
		vec3 diffuseBRDF = BRDF_Lambert( material.diffuseContribution );
	#endif
	reflectedLight.directDiffuse += irradiance * diffuseBRDF * ( 1.0 - F );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScattering, multiScattering );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScattering, multiScattering );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuseAlbedo = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness );
		vec3 diffuse = irradiance * RECIPROCAL_PI * diffuseAlbedo * ( 1.0 - singleScattering - multiScattering );
	#else
		vec3 diffuse = irradiance * BRDF_Lambert( material.diffuseContribution ) * ( 1.0 - singleScattering - multiScattering );
	#endif
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		sheenSpecularIndirect += irradiance * material.sheenColor * sheenAlbedo * RECIPROCAL_PI;
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		diffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectDiffuse += diffuse;
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	vec3 singleScatteringDielectric = vec3( 0.0 );
	vec3 multiScatteringDielectric = vec3( 0.0 );
	vec3 singleScatteringMetallic = vec3( 0.0 );
	vec3 multiScatteringMetallic = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscatteringIridescence( material.dfg, material.diffuseColor, material.specularF90, material.iridescence, material.iridescenceF0Metallic, singleScatteringMetallic, multiScatteringMetallic );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscattering( material.dfg, material.diffuseColor, material.specularF90, singleScatteringMetallic, multiScatteringMetallic );
	#endif
	vec3 singleScattering = mix( singleScatteringDielectric, singleScatteringMetallic, material.metalness );
	vec3 multiScattering = mix( multiScatteringDielectric, multiScatteringMetallic, material.metalness );
	vec3 indirectSpecular = radiance * ( singleScattering + multiScattering );
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}
vec3 computeMultiBounceOcclusion( const in float visibility, const in vec3 albedo ) {
	vec3 a = 2.0404 * albedo - 0.3324;
	vec3 b = - 4.7951 * albedo + 0.6417;
	vec3 c = 2.7552 * albedo + 0.6903;
	return max( vec3( visibility ), ( ( visibility * a + b ) * visibility + c ) * visibility );
}`,Kg=`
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
		vec3 iridescenceFresnelDielectric = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		vec3 iridescenceFresnelMetallic = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.diffuseColor );
		material.iridescenceFresnel = mix( iridescenceFresnelDielectric, iridescenceFresnelMetallic, material.metalness );
		material.iridescenceF0Dielectric = Schlick_to_F0( iridescenceFresnelDielectric, 1.0, dotNVi );
		material.iridescenceF0Metallic = Schlick_to_F0( iridescenceFresnelMetallic, 1.0, dotNVi );
	}
#endif
#ifdef STANDARD
	float dotNVms = saturate( dot( geometryNormal, geometryViewDir ) );
	material.dfg = textureLod( dfgLUT, vec2( material.roughness, dotNVms ), 0.0 ).rg;
	#if ( NUM_SUN_LIGHTS > 0 || NUM_DIR_LIGHTS > 0 || NUM_POINT_LIGHTS > 0 || NUM_SPOT_LIGHTS > 0 )
		float EssMs = material.dfg.x + material.dfg.y;
		material.multiScatteringCompensation = 1.0 + material.specularColorBlended * ( 1.0 / EssMs - 1.0 );
	#endif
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
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS ) && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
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
#if ( NUM_SUN_LIGHTS > 0 ) && defined( RE_Direct )
	SunLight sunLight;
	#if defined( USE_SHADOWMAP ) && NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHTS; i ++ ) {
		sunLight = sunLights[ i ];
		getSunLightInfo( sunLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SUN_LIGHT_SHADOWS )
		sunLightShadow = sunLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getSunShadow( sunShadowMap[ i ], sunLightShadow, UNROLLED_LOOP_INDEX ) : 1.0;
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
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_LIGHT_PROBE_GRIDS > 0
		vec3 probeWorldPos = ( ( vec4( geometryPosition, 1.0 ) - viewMatrix[ 3 ] ) * viewMatrix ).xyz;
		vec3 probeWorldNormal = transformNormalByInverseViewMatrix( geometryNormal, viewMatrix );
		int probeGrid = - 1;
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( isInsideLightProbeGrid( probeWorldPos, probeWorldNormal, probesMin[ i ], probesMax[ i ], probesResolution[ i ] ) ) probeGrid = UNROLLED_LOOP_INDEX;
		}
		#pragma unroll_loop_end
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( probeGrid == UNROLLED_LOOP_INDEX ) irradiance += getLightProbeGridIrradiance( probesSH[ i ], probesMin[ i ], probesMax[ i ], probesResolution[ i ], probeWorldPos, probeWorldNormal ) * probesIntensity[ i ];
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 radianceNormal = getAnisotropyBentNormal( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 radianceNormal = geometryNormal;
	#endif
	vec3 radiance = getIndirectLightRadiance( reflect( - geometryViewDir, radianceNormal ), radianceNormal, material.roughness );
	#ifdef USE_RETROREFLECTION
		radiance = mix( radiance, getIndirectLightRadiance( geometryViewDir, radianceNormal, material.roughness ), saturate( material.retroreflectivity ) );
	#endif
	vec3 clearcoatRadiance = vec3( 0.0 );
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIndirectLightRadiance( reflect( - geometryViewDir, geometryClearcoatNormal ), geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,jg=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_PMREM )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			irradiance += getIBLIrradiance( geometryNormal );
		#endif
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 iblRadiance = getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 iblRadiance = getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_RETROREFLECTION
		#ifdef USE_ANISOTROPY
			vec3 retroIBLRadiance = getIBLAnisotropyRetroRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
		#else
			vec3 retroIBLRadiance = getIBLRetroRadiance( geometryViewDir, geometryNormal, material.roughness );
		#endif
		iblRadiance = mix( iblRadiance, retroIBLRadiance, saturate( material.retroreflectivity ) );
	#endif
	radiance += iblRadiance;
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,$g=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Qg=`#if NUM_LIGHT_PROBE_GRIDS > 0
uniform highp sampler3D probesSH[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMin[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMax[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesResolution[ NUM_LIGHT_PROBE_GRIDS ];
uniform float probesIntensity[ NUM_LIGHT_PROBE_GRIDS ];
bool isInsideLightProbeGrid( vec3 worldPos, vec3 worldNormal, vec3 probesMin, vec3 probesMax, vec3 probesResolution ) {
	vec3 spacing = ( probesMax - probesMin ) / probesResolution;
	vec3 samplePos = worldPos + worldNormal * spacing * 0.5 * step( 1.5, probesResolution );
	vec3 margin = spacing * 0.01;
	return all( greaterThanEqual( samplePos, probesMin - margin ) ) && all( lessThanEqual( samplePos, probesMax + margin ) );
}
vec3 getLightProbeGridIrradiance( highp sampler3D probesSH, vec3 probesMin, vec3 probesMax, vec3 probesResolution, vec3 worldPos, vec3 worldNormal ) {
	vec3 res = probesResolution;
	vec3 gridRange = probesMax - probesMin;
	vec3 probeSpacing = gridRange / res;
	vec3 samplePos = worldPos + worldNormal * probeSpacing * 0.5;
	vec3 uvw = clamp( ( samplePos - probesMin ) / gridRange, 0.5 / res, 1.0 - 0.5 / res );
	float nz          = res.z;
	float paddedSlices = nz + 2.0;
	float atlasDepth  = 7.0 * paddedSlices;
	float uvZBase     = uvw.z * nz + 1.0;
	vec4 s0 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ), 0.0 );
	vec4 s1 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s2 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s3 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s4 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s5 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s6 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec3 c0 = s0.xyz;
	vec3 c1 = vec3( s0.w, s1.xy );
	vec3 c2 = vec3( s1.zw, s2.x );
	vec3 c3 = s2.yzw;
	vec3 c4 = s3.xyz;
	vec3 c5 = vec3( s3.w, s4.xy );
	vec3 c6 = vec3( s4.zw, s5.x );
	vec3 c7 = s5.yzw;
	vec3 c8 = s6.xyz;
	float x = worldNormal.x, y = worldNormal.y, z = worldNormal.z;
	vec3 result = c0 * 0.886227;
	result += c1 * 2.0 * 0.511664 * y;
	result += c2 * 2.0 * 0.511664 * z;
	result += c3 * 2.0 * 0.511664 * x;
	result += c4 * 2.0 * 0.429043 * x * y;
	result += c5 * 2.0 * 0.429043 * y * z;
	result += c6 * ( 0.743125 * z * z - 0.247708 );
	result += c7 * 2.0 * 0.429043 * x * z;
	result += c8 * 0.429043 * ( x * x - y * y );
	return max( result, vec3( 0.0 ) );
}
#endif`,t_=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,e_=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,n_=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,i_=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,s_=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,r_=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,o_=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,a_=`#if defined( USE_POINTS_UV )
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
#endif`,l_=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,c_=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,h_=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,u_=`#if defined( USE_MORPHCOLORS )
	#if defined( USE_COLOR_ALPHA )
		vColor *= morphTargetBaseInfluence;
	#elif defined( USE_COLOR )
		vColor.rgb *= morphTargetBaseInfluence;
	#endif
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor.rgb += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,d_=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,f_=`#ifdef USE_MORPHTARGETS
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
#endif`,p_=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,m_=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
	#ifdef DOUBLE_SIDED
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
	#ifdef DOUBLE_SIDED
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,g_=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
	#if defined( USE_PACKED_NORMALMAP )
		mapN = vec3( mapN.xy, sqrt( saturate( 1.0 - dot( mapN.xy, mapN.xy ) ) ) );
	#endif
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,__=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,v_=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,x_=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,y_=`#ifdef USE_NORMALMAP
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
#endif`,b_=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,M_=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,S_=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,w_=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,T_=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,E_=`vec3 packNormalToRGB( const in vec3 normal ) {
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
	#ifdef USE_REVERSED_DEPTH_BUFFER
	
		return depth * ( far - near ) - far;
	#else
		return depth * ( near - far ) - near;
	#endif
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	
	#ifdef USE_REVERSED_DEPTH_BUFFER
		return ( near * far ) / ( ( near - far ) * depth - near );
	#else
		return ( near * far ) / ( ( far - near ) * depth - far );
	#endif
}`,A_=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,C_=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,P_=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,R_=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,L_=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,I_=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,D_=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		#define SUN_LIGHT_CASCADES 2
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#else
			uniform sampler2D sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#endif
		uniform mat4 sunShadowMatrix[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		uniform vec4 sunShadowCascade[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
		struct SunLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SunLightShadow sunLightShadows[ NUM_SUN_LIGHT_SHADOWS ];
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#else
			uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#endif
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
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#else
			uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#endif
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
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform samplerCubeShadow pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#elif defined( SHADOWMAP_TYPE_BASIC )
			uniform samplerCube pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#endif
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
	#if defined( SHADOWMAP_TYPE_PCF )
		float interleavedGradientNoise( vec2 position ) {
			return fract( 52.9829189 * fract( dot( position, vec2( 0.06711056, 0.00583715 ) ) ) );
		}
		vec2 vogelDiskSample( int sampleIndex, int samplesCount, float phi ) {
			const float goldenAngle = 2.399963229728653;
			float r = sqrt( ( float( sampleIndex ) + 0.5 ) / float( samplesCount ) );
			float theta = float( sampleIndex ) * goldenAngle + phi;
			return vec2( cos( theta ), sin( theta ) ) * r;
		}
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float getShadow( sampler2DShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
				vec2 radius = shadowRadius * texelSize;
				float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
				shadow = (
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 0, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 1, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 2, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 3, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 4, 5, phi ) * radius, shadowCoord.z ) )
				) * 0.2;
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#elif defined( SHADOWMAP_TYPE_VSM )
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 distribution = textureLod( shadowMap, shadowCoord.xy, 0.0 ).rg;
				float mean = distribution.x;
				float variance = distribution.y * distribution.y;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					float hard_shadow = step( mean, shadowCoord.z );
				#else
					float hard_shadow = step( shadowCoord.z, mean );
				#endif
				
				if ( hard_shadow == 1.0 ) {
					shadow = 1.0;
				} else {
					variance = max( variance, 0.0000001 );
					float d = shadowCoord.z - mean;
					float p_max = variance / ( variance + d * d );
					p_max = clamp( ( p_max - 0.3 ) / 0.65, 0.0, 1.0 );
					shadow = max( hard_shadow, p_max );
				}
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#else
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				float depth = textureLod( shadowMap, shadowCoord.xy, 0.0 ).r;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					shadow = step( depth, shadowCoord.z );
				#else
					shadow = step( shadowCoord.z, depth );
				#endif
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#endif
	#if NUM_SUN_LIGHT_SHADOWS > 0
		float getSunShadow(
			#if defined( SHADOWMAP_TYPE_PCF )
				sampler2DShadow shadowMap,
			#else
				sampler2D shadowMap,
			#endif
			SunLightShadow sunLightShadow,
			int shadowIndex
		) {
			vec4 shadowWorldPosition = vec4( vSunShadowWorldPosition.xyz + vSunShadowWorldNormal * sunLightShadow.shadowNormalBias, 1.0 );
			float viewDepth = vSunShadowWorldPosition.w;
			int cascadeOffset = shadowIndex * SUN_LIGHT_CASCADES;
			float shadow = 1.0;
			for ( int i = SUN_LIGHT_CASCADES - 1; i >= 0; i -- ) {
				vec4 cascade = sunShadowCascade[ cascadeOffset + i ];
				if ( viewDepth >= cascade.x && viewDepth < cascade.y ) {
					float cascadeShadow = getShadow(
						shadowMap,
						sunLightShadow.shadowMapSize,
						sunLightShadow.shadowIntensity,
						sunLightShadow.shadowBias,
						sunLightShadow.shadowRadius,
						sunShadowMatrix[ cascadeOffset + i ] * shadowWorldPosition
					);
					shadow = mix( cascadeShadow, shadow, smoothstep( cascade.z, cascade.y, viewDepth ) );
				}
			}
			return shadow;
		}
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	#if defined( SHADOWMAP_TYPE_PCF )
	float getPointShadow( samplerCubeShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 bd3D = normalize( lightToPosition );
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float lightDistance = length( lightToPosition );
			float depthRange = shadowCameraFar - shadowCameraNear;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				float depthA = - shadowCameraNear / depthRange - shadowBias;
				float depthB = shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#else
				float depthA = shadowCameraFar / depthRange + shadowBias;
				float depthB = - shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#endif
			float texelSize = shadowRadius / shadowMapSize.x;
			vec3 absDir = abs( bd3D );
			vec3 tangent = absDir.x > absDir.z ? vec3( 0.0, 1.0, 0.0 ) : vec3( 1.0, 0.0, 0.0 );
			tangent = normalize( cross( bd3D, tangent ) );
			vec3 bitangent = cross( bd3D, tangent );
			float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
			shadow = 0.0;
			for ( int i = 0; i < 5; i ++ ) {
				vec2 offset = vogelDiskSample( i, 5, phi );
				vec3 direction = bd3D + ( tangent * offset.x + bitangent * offset.y ) * texelSize;
				vec3 absDirection = abs( direction );
				float dp = depthA + depthB / max( max( absDirection.x, absDirection.y ), absDirection.z );
				shadow += texture( shadowMap, vec4( direction, dp ) );
			}
			shadow *= 0.2;
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#elif defined( SHADOWMAP_TYPE_BASIC )
	float getPointShadow( samplerCube shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			float depth = textureLod( shadowMap, bd3D, 0.0 ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,N_=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
	#endif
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
#endif`,O_=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	#ifdef HAS_NORMAL
		vec3 shadowWorldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
	#else
		vec3 shadowWorldNormal = vec3( 0.0 );
	#endif
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_SUN_LIGHT_SHADOWS > 0
		vSunShadowWorldPosition = vec4( worldPosition.xyz, - mvPosition.z );
		vSunShadowWorldNormal = shadowWorldNormal;
	#endif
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
#endif`,U_=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHT_SHADOWS; i ++ ) {
		sunLight = sunLightShadows[ i ];
		shadow *= receiveShadow ? getSunShadow( sunShadowMap[ i ], sunLight, UNROLLED_LOOP_INDEX ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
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
	#if NUM_POINT_LIGHT_SHADOWS > 0 && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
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
}`,F_=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,B_=`#ifdef USE_SKINNING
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
#endif`,z_=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,k_=`#ifdef USE_SKINNING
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
#endif`,H_=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,G_=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,V_=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,W_=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,X_=`#ifdef USE_TRANSMISSION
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
	vec3 n = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseContribution, material.specularColorBlended, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,Z_=`#ifdef USE_TRANSMISSION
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
#endif`,q_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	varying vec2 vDiffuseRoughnessMapUv;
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
#endif`,Y_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	uniform mat3 diffuseRoughnessMapTransform;
	varying vec2 vDiffuseRoughnessMapUv;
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
#endif`,J_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	vDiffuseRoughnessMapUv = ( diffuseRoughnessMapTransform * vec3( DIFFUSE_ROUGHNESSMAP_UV, 1 ) ).xy;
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
#endif`,K_=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,j_=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,$_=`uniform sampler2D t2D;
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
}`,Q_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,t0=`uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <envmap_common_pars_fragment>
#ifndef ENVMAP_TYPE_PMREM
vec3 cubeDirection( int axis, float side, vec2 uv ) {
	vec3 d = vec3( 2.0 * uv - 1.0, side );
	return axis == 0 ? d.zxy : axis == 1 ? d.yzx : d;
}
vec4 sampleBlurred( vec3 direction ) {
	vec3 a = abs( direction );
	int axis = a.x > a.z && a.x > a.y ? 0 : a.z > a.y ? 2 : 1;
	vec3 d = direction / max( max( a.x, a.y ), a.z );
	float side = d[ axis ];
	vec2 uv = 0.5 * ( axis == 0 ? d.yz : axis == 1 ? d.zx : d.xy ) + 0.5;
	float size = float( textureSize( envMap, 0 ).x );
	vec2 p = uv * size - 0.5;
	vec2 i = floor( p );
	vec2 f = p - i;
	vec2 s1 = ( 1.0 + f * ( 3.0 + f * ( 3.0 - 2.0 * f ) ) ) / 6.0;
	vec2 s0 = 1.0 - s1;
	vec2 q = 1.0 - f;
	vec2 t0 = ( i + 0.5 - q * q * q / ( 6.0 * s0 ) ) / size;
	vec2 t1 = ( i + 1.5 + f * f * f / ( 6.0 * s1 ) ) / size;
	return mix(
		mix( textureCube( envMap, cubeDirection( axis, side, t0 ) ), textureCube( envMap, cubeDirection( axis, side, vec2( t1.x, t0.y ) ) ), s1.x ),
		mix( textureCube( envMap, cubeDirection( axis, side, vec2( t0.x, t1.y ) ) ), textureCube( envMap, cubeDirection( axis, side, t1 ) ), s1.x ),
		s1.y
	);
}
#endif
void main() {
	#ifdef ENVMAP_TYPE_PMREM
		vec4 texColor = textureLod( envMap, backgroundRotation * vWorldDirection, roughnessToMip( backgroundBlurriness ) );
	#else
		vec3 direction = backgroundRotation * vWorldDirection;
		vec4 texColor;
		if ( backgroundBlurriness > 0.0 ) {
			texColor = sampleBlurred( direction );
		} else {
			texColor = textureCube( envMap, direction );
		}
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,e0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,n0=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,i0=`#include <common>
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
}`,s0=`#if DEPTH_PACKING == 3200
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
	#ifdef USE_REVERSED_DEPTH_BUFFER
		float fragCoordZ = vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ];
	#else
		float fragCoordZ = 0.5 * vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ] + 0.5;
	#endif
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,r0=`#define DISTANCE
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
}`,o0=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = vec4( dist, 0.0, 0.0, 1.0 );
}`,a0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,l0=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,c0=`uniform float scale;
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
}`,h0=`uniform vec3 diffuse;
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
}`,u0=`#include <common>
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
}`,d0=`uniform vec3 diffuse;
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
}`,f0=`#define LAMBERT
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
}`,p0=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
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
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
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
}`,m0=`#define MATCAP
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
}`,g0=`#define MATCAP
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
}`,_0=`#define NORMAL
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
}`,v0=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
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
	gl_FragColor = vec4( normalize( normal ) * 0.5 + 0.5, diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,x0=`#define PHONG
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
}`,y0=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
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
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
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
}`,b0=`#define STANDARD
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
}`,M0=`#define STANDARD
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
#ifdef USE_DIFFUSE_ROUGHNESS
	uniform float diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		uniform sampler2D diffuseRoughnessMap;
	#endif
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_RETROREFLECTION
	uniform float retroreflectivity;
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
 
		outgoingLight = outgoingLight + sheenSpecularDirect + sheenSpecularIndirect;
 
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
}`,S0=`#define TOON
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
}`,w0=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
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
}`,T0=`uniform float size;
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
}`,E0=`uniform vec3 diffuse;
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
}`,A0=`#include <common>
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
}`,C0=`uniform vec3 color;
uniform float opacity;
#include <common>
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
	#include <premultiplied_alpha_fragment>
}`,P0=`uniform float rotation;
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
}`,R0=`uniform vec3 diffuse;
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
}`,oe={alphahash_fragment:$m,alphahash_pars_fragment:Qm,alphamap_fragment:tg,alphamap_pars_fragment:eg,alphatest_fragment:ng,alphatest_pars_fragment:ig,aomap_fragment:sg,aomap_pars_fragment:rg,batching_pars_vertex:og,batching_vertex:ag,begin_vertex:lg,beginnormal_vertex:cg,bsdfs:hg,iridescence_fragment:ug,bumpmap_pars_fragment:dg,clipping_planes_fragment:fg,clipping_planes_pars_fragment:pg,clipping_planes_pars_vertex:mg,clipping_planes_vertex:gg,color_fragment:_g,color_pars_fragment:vg,color_pars_vertex:xg,color_vertex:yg,common:bg,defaultnormal_vertex:Mg,displacementmap_pars_vertex:Sg,displacementmap_vertex:wg,emissivemap_fragment:Tg,emissivemap_pars_fragment:Eg,colorspace_fragment:Ag,colorspace_pars_fragment:Cg,envmap_fragment:Pg,envmap_common_pars_fragment:Rg,envmap_pars_fragment:Lg,envmap_pars_vertex:Ig,envmap_physical_pars_fragment:Vg,envmap_vertex:Dg,fog_vertex:Ng,fog_pars_vertex:Og,fog_fragment:Ug,fog_pars_fragment:Fg,gradientmap_pars_fragment:Bg,lightmap_pars_fragment:zg,lights_lambert_fragment:kg,lights_lambert_pars_fragment:Hg,lights_pars_begin:Gg,lights_toon_fragment:Wg,lights_toon_pars_fragment:Xg,lights_phong_fragment:Zg,lights_phong_pars_fragment:qg,lights_physical_fragment:Yg,lights_physical_pars_fragment:Jg,lights_fragment_begin:Kg,lights_fragment_maps:jg,lights_fragment_end:$g,lightprobes_pars_fragment:Qg,logdepthbuf_fragment:t_,logdepthbuf_pars_fragment:e_,logdepthbuf_pars_vertex:n_,logdepthbuf_vertex:i_,map_fragment:s_,map_pars_fragment:r_,map_particle_fragment:o_,map_particle_pars_fragment:a_,metalnessmap_fragment:l_,metalnessmap_pars_fragment:c_,morphinstance_vertex:h_,morphcolor_vertex:u_,morphnormal_vertex:d_,morphtarget_pars_vertex:f_,morphtarget_vertex:p_,normal_fragment_begin:m_,normal_fragment_maps:g_,normal_pars_fragment:__,normal_pars_vertex:v_,normal_vertex:x_,normalmap_pars_fragment:y_,clearcoat_normal_fragment_begin:b_,clearcoat_normal_fragment_maps:M_,clearcoat_pars_fragment:S_,iridescence_pars_fragment:w_,opaque_fragment:T_,packing:E_,premultiplied_alpha_fragment:A_,project_vertex:C_,dithering_fragment:P_,dithering_pars_fragment:R_,roughnessmap_fragment:L_,roughnessmap_pars_fragment:I_,shadowmap_pars_fragment:D_,shadowmap_pars_vertex:N_,shadowmap_vertex:O_,shadowmask_pars_fragment:U_,skinbase_vertex:F_,skinning_pars_vertex:B_,skinning_vertex:z_,skinnormal_vertex:k_,specularmap_fragment:H_,specularmap_pars_fragment:G_,tonemapping_fragment:V_,tonemapping_pars_fragment:W_,transmission_fragment:X_,transmission_pars_fragment:Z_,uv_pars_fragment:q_,uv_pars_vertex:Y_,uv_vertex:J_,worldpos_vertex:K_,background_vert:j_,background_frag:$_,backgroundCube_vert:Q_,backgroundCube_frag:t0,cube_vert:e0,cube_frag:n0,depth_vert:i0,depth_frag:s0,distance_vert:r0,distance_frag:o0,equirect_vert:a0,equirect_frag:l0,linedashed_vert:c0,linedashed_frag:h0,meshbasic_vert:u0,meshbasic_frag:d0,meshlambert_vert:f0,meshlambert_frag:p0,meshmatcap_vert:m0,meshmatcap_frag:g0,meshnormal_vert:_0,meshnormal_frag:v0,meshphong_vert:x0,meshphong_frag:y0,meshphysical_vert:b0,meshphysical_frag:M0,meshtoon_vert:S0,meshtoon_frag:w0,points_vert:T0,points_frag:E0,shadow_vert:A0,shadow_frag:C0,sprite_vert:P0,sprite_frag:R0},ho=class extends Pn{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let s={width:t,height:t,depth:1},o=[s,s,s,s,s,s];this.texture=new Hr(o),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let s={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},o=new ki(5,5,5),a=new ni({name:"CubemapFromEquirect",uniforms:ys(s.uniforms),vertexShader:s.vertexShader,fragmentShader:s.fragmentShader,side:hn,blending:gs});a.uniforms.tEquirect.value=e;let c=new xn(o,a),h=e.minFilter;return e.minFilter===vs&&(e.minFilter=ln),new Ks(1,10,this).update(t,c),e.minFilter=h,c.geometry.dispose(),c.material.dispose(),this}clear(t,e=!0,s=!0,o=!0){let a=t.getRenderTarget();for(let c=0;c<6;c++)t.setRenderTarget(this,c),t.clear(e,s,o);t.setRenderTarget(a)}},Tl=class{constructor(t,e){this._renderer=t,this._name=e,this._cubeCamera=new Ks(1,10,null),this._boxMesh=new xn(new ki(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(t,e){let s;return t.mapping===Ai||t.mapping===Yi?(this._cubemapMaterial===null&&(this._cubemapMaterial=kd(this._name)),s=this._cubemapMaterial,s.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=zd(this._name)),s=this._equirectMaterial),s.uniforms.envMap.value=t,this.render(e,0,s),e}render(t,e,s){let o=this._boxMesh,a=this._cubeCamera;o.material=s,a.renderTarget=t,a.activeMipmapLevel=e;let c=t.width>>e;t.viewport.set(0,0,c,c),a.update(this._renderer,o),t.viewport.set(0,0,t.width,t.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=kd(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=zd(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function El(i,t,e){return new ho(i,{minFilter:vs,generateMipmaps:t,type:Zn,colorSpace:Ir,depthBuffer:e})}function ir(i,t,e){return new ni({name:i,uniforms:t,vertexShader:oe.cube_vert,fragmentShader:e,side:hn,blending:gs,depthTest:!1,depthWrite:!1})}function zd(i){return ir(i+"EquirectangularToCubemap",{envMap:{value:null}},`

		varying vec3 vWorldDirection;

		uniform sampler2D envMap;

		#include <common>

		void main() {

			// Average four subpixel samples to preserve small, bright features.
			vec3 direction = normalize( vWorldDirection );
			vec3 dx = dFdx( direction ) * 0.25;
			vec3 dy = dFdy( direction ) * 0.25;

			vec3 color = textureLod( envMap, equirectUv( normalize( direction - dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction - dx + dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx + dy ) ), 0.0 ).rgb;
			gl_FragColor = vec4( color * 0.25, 1.0 );

		}
	`)}function kd(i){return ir(i+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var L0=256,Hd=256,I0=512,fh=class{constructor(t){this._cubeMapGenerator=new Tl(t,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(t,e,s=null){let o=e*9-1,a=(o<0?Math.max(o+1,0):Math.pow(2,o))/64,c=Math.min(Math.max(ao(6/a),16),L0),h=Math.min(2*c,Hd),d=2/h,f=2/c,p=Math.max(Math.sqrt(Math.max(a*a-f*f/3-d*d/6,0)),.25*f);s!==null&&s.width!==c&&(s.dispose(),s=null),s===null&&(s=El(c,!1,!1),s.texture.minFilter=ln);let _=this._getSourceTarget(t);this._blurMaterial===null&&(this._blurMaterial=D0());let g=this._blurMaterial.uniforms;return g.envMap.value=_.texture,g.falloff.value=-.5/(p*p),g.level.value=Math.log2(_.width/h),g.sourceSize.value=h,g.radius.value=c>16?Math.ceil(4*p/d):0,this._cubeMapGenerator.render(s,0,this._blurMaterial),s}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(t){let e=t.image,o=t.mapping===Ai||t.mapping===Yi?e[0].width||e[0].image.width:e.width/8,a=Math.min(Math.max(ao(o),Hd),I0);return this._sourceTarget!==null&&this._sourceTarget.width!==a&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=El(a,!0,!1)),this._cubeMapGenerator.fromTexture(t,this._sourceTarget),this._sourceTarget}};function D0(){return ir("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

		#include <common>

		uniform samplerCube envMap;
		uniform float falloff;
		uniform float level;
		uniform int sourceSize;
		uniform int radius;

		varying vec3 vWorldDirection;

		// The texels of a cube map get smaller towards the edges of a face.
		// Taps read a coarser level there, so that they do not skip texels.
		vec3 sampleSource( vec3 tap ) {

			vec3 a = abs( tap );

			float m = max( a.x, max( a.y, a.z ) );

			return textureLod( envMap, tap, m < 1.0 ? level - 2.0 * log2( m ) : level ).rgb;

		}

		void main() {

			vec3 direction = normalize( vWorldDirection );
			float spacing = 2.0 / float( sourceSize );
			vec3 color = vec3( 0.0 );
			float weightSum = 0.0;

			if ( radius > 0 ) {

				vec3 up = abs( direction.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
				vec3 tangent = normalize( cross( up, direction ) );
				vec3 bitangent = cross( direction, tangent );

				// Weight tangent-plane taps by angular Gaussian and solid angle.
				// Uniform bounds prevent loop unrolling.
				int radius2 = radius * radius;

				for ( int i = - radius; i <= radius; i ++ ) {

					int jMax = int( sqrt( float( radius2 - i * i ) + 0.5 ) );
					float ox = float( i ) * spacing;
					vec3 row = direction + ox * tangent;

					for ( int j = 0; j <= jMax; j ++ ) {

						float oy = float( j ) * spacing;
						float r2 = ox * ox + oy * oy;
						float theta = atan( sqrt( r2 ) );
						float invR = inversesqrt( 1.0 + r2 );
						float weight = exp( falloff * theta * theta ) * invR * invR * invR;
						vec3 dy = oy * bitangent;

						color += weight * sampleSource( row + dy );
						weightSum += weight;

						// Mirrored taps share Gaussian and solid angle weights.
						if ( j > 0 ) {

							color += weight * sampleSource( row - dy );
							weightSum += weight;

						}

					}

				}

			} else {

				// Wide blurs pair every texel of the source with its antipode.
				for ( int axis = 0; axis < 3; axis ++ ) {

					for ( int y = 0; y < sourceSize; y ++ ) {

						for ( int x = 0; x < sourceSize; x ++ ) {

							vec2 st = ( vec2( float( x ), float( y ) ) + 0.5 ) * spacing - 1.0;

							vec3 d = axis == 0 ? vec3( 1.0, st ) : axis == 1 ? vec3( st.x, 1.0, st.y ) : vec3( st, 1.0 );
							float r2 = dot( d, d );
							float solidAngle = inversesqrt( r2 * r2 * r2 );
							float theta = acos( clamp( dot( direction, d * inversesqrt( r2 ) ), - 1.0, 1.0 ) );
							float weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, d, level ).rgb;
							weightSum += weight;

							theta = PI - theta;
							weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, - d, level ).rgb;
							weightSum += weight;

						}

					}

				}

			}

			gl_FragColor = vec4( color / weightSum, 1.0 );

		}
	`)}var Rt={common:{diffuse:{value:new re(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new te},alphaMap:{value:null},alphaMapTransform:{value:new te},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new te}},envmap:{envMap:{value:null},envMapRotation:{value:new te},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new te}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new te}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new te},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new te},normalScale:{value:new Zt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new te},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new te}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new te}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new te}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new re(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new re(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new te},alphaTest:{value:0},uvTransform:{value:new te}},sprite:{diffuse:{value:new re(16777215)},opacity:{value:1},center:{value:new Zt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new te},alphaMap:{value:null},alphaMapTransform:{value:new te},alphaTest:{value:0}}},ai={basic:{uniforms:en([Rt.common,Rt.specularmap,Rt.envmap,Rt.aomap,Rt.lightmap,Rt.fog]),vertexShader:oe.meshbasic_vert,fragmentShader:oe.meshbasic_frag},lambert:{uniforms:en([Rt.common,Rt.specularmap,Rt.envmap,Rt.aomap,Rt.lightmap,Rt.emissivemap,Rt.bumpmap,Rt.normalmap,Rt.displacementmap,Rt.fog,Rt.lights,{emissive:{value:new re(0)},envMapIntensity:{value:1}}]),vertexShader:oe.meshlambert_vert,fragmentShader:oe.meshlambert_frag},phong:{uniforms:en([Rt.common,Rt.specularmap,Rt.envmap,Rt.aomap,Rt.lightmap,Rt.emissivemap,Rt.bumpmap,Rt.normalmap,Rt.displacementmap,Rt.fog,Rt.lights,{emissive:{value:new re(0)},specular:{value:new re(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:oe.meshphong_vert,fragmentShader:oe.meshphong_frag},standard:{uniforms:en([Rt.common,Rt.envmap,Rt.aomap,Rt.lightmap,Rt.emissivemap,Rt.bumpmap,Rt.normalmap,Rt.displacementmap,Rt.roughnessmap,Rt.metalnessmap,Rt.fog,Rt.lights,{emissive:{value:new re(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:oe.meshphysical_vert,fragmentShader:oe.meshphysical_frag},toon:{uniforms:en([Rt.common,Rt.aomap,Rt.lightmap,Rt.emissivemap,Rt.bumpmap,Rt.normalmap,Rt.displacementmap,Rt.gradientmap,Rt.fog,Rt.lights,{emissive:{value:new re(0)}}]),vertexShader:oe.meshtoon_vert,fragmentShader:oe.meshtoon_frag},matcap:{uniforms:en([Rt.common,Rt.bumpmap,Rt.normalmap,Rt.displacementmap,Rt.fog,{matcap:{value:null}}]),vertexShader:oe.meshmatcap_vert,fragmentShader:oe.meshmatcap_frag},points:{uniforms:en([Rt.points,Rt.fog]),vertexShader:oe.points_vert,fragmentShader:oe.points_frag},dashed:{uniforms:en([Rt.common,Rt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:oe.linedashed_vert,fragmentShader:oe.linedashed_frag},depth:{uniforms:en([Rt.common,Rt.displacementmap]),vertexShader:oe.depth_vert,fragmentShader:oe.depth_frag},normal:{uniforms:en([Rt.common,Rt.bumpmap,Rt.normalmap,Rt.displacementmap,{opacity:{value:1}}]),vertexShader:oe.meshnormal_vert,fragmentShader:oe.meshnormal_frag},sprite:{uniforms:en([Rt.sprite,Rt.fog]),vertexShader:oe.sprite_vert,fragmentShader:oe.sprite_frag},background:{uniforms:{uvTransform:{value:new te},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:oe.background_vert,fragmentShader:oe.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new te}},vertexShader:oe.backgroundCube_vert,fragmentShader:oe.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:oe.cube_vert,fragmentShader:oe.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:oe.equirect_vert,fragmentShader:oe.equirect_frag},distance:{uniforms:en([Rt.common,Rt.displacementmap,{referencePosition:{value:new et},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:oe.distance_vert,fragmentShader:oe.distance_frag},shadow:{uniforms:en([Rt.lights,Rt.fog,{color:{value:new re(0)},opacity:{value:1}}]),vertexShader:oe.shadow_vert,fragmentShader:oe.shadow_frag}};ai.physical={uniforms:en([ai.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new te},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new te},clearcoatNormalScale:{value:new Zt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new te},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new te},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new te},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new te},sheen:{value:0},sheenColor:{value:new re(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new te},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new te},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new te},transmissionSamplerSize:{value:new Zt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new te},attenuationDistance:{value:0},attenuationColor:{value:new re(0)},specularColor:{value:new re(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new te},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new te},anisotropyVector:{value:new Zt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new te}}]),vertexShader:oe.meshphysical_vert,fragmentShader:oe.meshphysical_frag};var Sl={r:0,b:0,g:0},N0=new De,lf=new te;lf.set(-1,0,0,0,1,0,0,0,1);function O0(i,t,e,s,o,a){let c=new re(0),h=o===!0?0:1,d,f,p=null,_=0,g=null,v=new WeakMap,M=null;function R(O){let C=O.isScene===!0?O.background:null;if(C&&C.isTexture){let x=C.mapping;(x===Ai||x===Yi||x===Qr||x===to)&&O.backgroundBlurriness>0&&C.isPMREMTexture===!1?C=b(O):C=t.get(C)}return C}function b(O){let C=O.background,x=v.get(O);x===void 0&&(x={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){x.texture.removeEventListener("dispose",x.onTextureDispose),x.texture=null,x.renderTarget.dispose(),x.renderTarget=null}},v.set(O,x));let P=O.backgroundBlurriness;if(x.texture!==C||x.version!==C.pmremVersion||x.blurriness!==P){let w=C.image;if(!(w&&(C.isCubeTexture===!0?w.length===6&&w.includes(void 0)===!1:w.height>0)))return null;M===null&&(M=new fh(i)),x.renderTarget=M.fromTexture(C,P,x.renderTarget),x.texture!==C&&(x.texture!==null&&x.texture.removeEventListener("dispose",x.onTextureDispose),C.addEventListener("dispose",x.onTextureDispose),x.texture=C),x.version=C.pmremVersion,x.blurriness=P}return x.renderTarget.texture}function y(O){let C=!1,x=R(O);x===null?F(c,h):x&&x.isColor&&(F(x,1),C=!0);let P=i.xr.getEnvironmentBlendMode();P==="additive"?e.buffers.color.setClear(0,0,0,1,a):P==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,a),(i.autoClear||C)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function I(O,C){let x=R(C);x&&x.isCubeTexture?(f===void 0&&(f=new xn(new ki(1,1,1),new ni({name:"BackgroundCubeMaterial",uniforms:ys(ai.backgroundCube.uniforms),vertexShader:ai.backgroundCube.vertexShader,fragmentShader:ai.backgroundCube.fragmentShader,side:hn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),f.geometry.deleteAttribute("normal"),f.geometry.deleteAttribute("uv"),f.onBeforeRender=function(P,w,A){this.matrixWorld.copyPosition(A.matrixWorld)},Object.defineProperty(f.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(f)),f.material.uniforms.envMap.value=x,f.material.uniforms.backgroundBlurriness.value=C.backgroundBlurriness,f.material.uniforms.backgroundIntensity.value=C.backgroundIntensity,f.material.uniforms.backgroundRotation.value.setFromMatrix4(N0.makeRotationFromEuler(C.backgroundRotation)).transpose(),x.isRenderTargetTexture===!1&&f.material.uniforms.backgroundRotation.value.premultiply(lf),f.material.toneMapped=de.getTransfer(x.colorSpace)!==xe,(p!==x||_!==x.version||g!==i.toneMapping)&&(f.material.needsUpdate=!0,p=x,_=x.version,g=i.toneMapping),f.layers.enableAll(),O.unshift(f,f.geometry,f.material,0,0,null)):x&&x.isTexture&&(d===void 0&&(d=new xn(new Hi(2,2),new ni({name:"BackgroundMaterial",uniforms:ys(ai.background.uniforms),vertexShader:ai.background.vertexShader,fragmentShader:ai.background.fragmentShader,side:qi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),d.geometry.deleteAttribute("normal"),Object.defineProperty(d.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(d)),d.material.uniforms.t2D.value=x,d.material.uniforms.backgroundIntensity.value=C.backgroundIntensity,d.material.toneMapped=de.getTransfer(x.colorSpace)!==xe,x.matrixAutoUpdate===!0&&x.updateMatrix(),d.material.uniforms.uvTransform.value.copy(x.matrix),(p!==x||_!==x.version||g!==i.toneMapping)&&(d.material.needsUpdate=!0,p=x,_=x.version,g=i.toneMapping),d.layers.enableAll(),O.unshift(d,d.geometry,d.material,0,0,null))}function F(O,C){O.getRGB(Sl,ah(i)),e.buffers.color.setClear(Sl.r,Sl.g,Sl.b,C,a)}function N(){f!==void 0&&(f.geometry.dispose(),f.material.dispose(),f=void 0),d!==void 0&&(d.geometry.dispose(),d.material.dispose(),d=void 0),v=new WeakMap,M!==null&&(M.dispose(),M=null)}return{getClearColor:function(){return c},setClearColor:function(O,C=1){c.set(O),h=C,F(c,h)},getClearAlpha:function(){return h},setClearAlpha:function(O){h=O,F(c,h)},render:y,addToRenderList:I,dispose:N}}function U0(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),s={},o=g(null),a=o,c=!1;function h(z,X,k,G,J){let q=!1,nt=_(z,G,k,X);a!==nt&&(a=nt,f(a.object)),q=v(z,G,k,J),q&&M(z,G,k,J),J!==null&&t.update(J,i.ELEMENT_ARRAY_BUFFER),(q||c)&&(c=!1,N(z,X,k,G),J!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(J).buffer))}function d(){return i.createVertexArray()}function f(z){return i.bindVertexArray(z)}function p(z){return i.deleteVertexArray(z)}function _(z,X,k,G){let J=G.wireframe===!0,q=s[X.id];q===void 0&&(q={},s[X.id]=q);let nt=z.isInstancedMesh===!0?z.id:0,Q=q[nt];Q===void 0&&(Q={},q[nt]=Q);let $=Q[k.id];$===void 0&&($={},Q[k.id]=$);let at=$[J];return at===void 0&&(at=g(d()),$[J]=at),at}function g(z){let X=[],k=[],G=[];for(let J=0;J<e;J++)X[J]=0,k[J]=0,G[J]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:X,enabledAttributes:k,attributeDivisors:G,object:z,attributes:{},index:null}}function v(z,X,k,G){let J=a.attributes,q=X.attributes,nt=0,Q=k.getAttributes();for(let $ in Q)if(Q[$].location>=0){let _t=J[$],gt=q[$];if(gt===void 0&&($==="instanceMatrix"&&z.instanceMatrix&&(gt=z.instanceMatrix),$==="instanceColor"&&z.instanceColor&&(gt=z.instanceColor)),_t===void 0||_t.attribute!==gt||gt&&_t.data!==gt.data)return!0;nt++}return a.attributesNum!==nt||a.index!==G}function M(z,X,k,G){let J={},q=X.attributes,nt=0,Q=k.getAttributes();for(let $ in Q)if(Q[$].location>=0){let _t=q[$];_t===void 0&&($==="instanceMatrix"&&z.instanceMatrix&&(_t=z.instanceMatrix),$==="instanceColor"&&z.instanceColor&&(_t=z.instanceColor));let gt={};gt.attribute=_t,_t&&_t.data&&(gt.data=_t.data),J[$]=gt,nt++}a.attributes=J,a.attributesNum=nt,a.index=G}function R(){let z=a.newAttributes;for(let X=0,k=z.length;X<k;X++)z[X]=0}function b(z){y(z,0)}function y(z,X){let k=a.newAttributes,G=a.enabledAttributes,J=a.attributeDivisors;k[z]=1,G[z]===0&&(i.enableVertexAttribArray(z),G[z]=1),J[z]!==X&&(i.vertexAttribDivisor(z,X),J[z]=X)}function I(){let z=a.newAttributes,X=a.enabledAttributes;for(let k=0,G=X.length;k<G;k++)X[k]!==z[k]&&(i.disableVertexAttribArray(k),X[k]=0)}function F(z,X,k,G,J,q,nt){nt===!0?i.vertexAttribIPointer(z,X,k,J,q):i.vertexAttribPointer(z,X,k,G,J,q)}function N(z,X,k,G){R();let J=G.attributes,q=k.getAttributes(),nt=X.defaultAttributeValues;for(let Q in q){let $=q[Q];if($.location>=0){let at=J[Q];if(at===void 0&&(Q==="instanceMatrix"&&z.instanceMatrix&&(at=z.instanceMatrix),Q==="instanceColor"&&z.instanceColor&&(at=z.instanceColor)),at!==void 0){let _t=at.normalized,gt=at.itemSize,Dt=t.get(at);if(Dt===void 0)continue;let tt=Dt.buffer,St=Dt.type,It=Dt.bytesPerElement,kt=St===i.INT||St===i.UNSIGNED_INT||at.gpuType===ka;if(at.isInterleavedBufferAttribute){let At=at.data,$t=At.isInterleavedBuffer===!0?At.stride:At.itemSize,Ee=at.offset;if(At.isInstancedInterleavedBuffer||At.isInstancedBufferAttribute){for(let Ht=0;Ht<$.locationSize;Ht++)y($.location+Ht,At.meshPerAttribute);z.isInstancedMesh!==!0&&G._maxInstanceCount===void 0&&(G._maxInstanceCount=At.meshPerAttribute*At.count)}else for(let Ht=0;Ht<$.locationSize;Ht++)b($.location+Ht);i.bindBuffer(i.ARRAY_BUFFER,tt);for(let Ht=0;Ht<$.locationSize;Ht++)F($.location+Ht,gt/$.locationSize,St,_t,$t*It,(Ee+gt/$.locationSize*Ht)*It,kt)}else{if(at.isInstancedBufferAttribute){for(let At=0;At<$.locationSize;At++)y($.location+At,at.meshPerAttribute);z.isInstancedMesh!==!0&&G._maxInstanceCount===void 0&&(G._maxInstanceCount=at.meshPerAttribute*at.count)}else for(let At=0;At<$.locationSize;At++)b($.location+At);i.bindBuffer(i.ARRAY_BUFFER,tt);for(let At=0;At<$.locationSize;At++)F($.location+At,gt/$.locationSize,St,_t,gt*It,gt/$.locationSize*At*It,kt)}}else if(nt!==void 0){let _t=nt[Q];if(_t!==void 0)switch(_t.length){case 2:i.vertexAttrib2fv($.location,_t);break;case 3:i.vertexAttrib3fv($.location,_t);break;case 4:i.vertexAttrib4fv($.location,_t);break;default:i.vertexAttrib1fv($.location,_t)}}}}I()}function O(){w();for(let z in s){let X=s[z];for(let k in X){let G=X[k];for(let J in G){let q=G[J];for(let nt in q)p(q[nt].object),delete q[nt];delete G[J]}}delete s[z]}}function C(z){if(s[z.id]===void 0)return;let X=s[z.id];for(let k in X){let G=X[k];for(let J in G){let q=G[J];for(let nt in q)p(q[nt].object),delete q[nt];delete G[J]}}delete s[z.id]}function x(z){for(let X in s){let k=s[X];for(let G in k){let J=k[G];if(J[z.id]===void 0)continue;let q=J[z.id];for(let nt in q)p(q[nt].object),delete q[nt];delete J[z.id]}}}function P(z){for(let X in s){let k=s[X],G=z.isInstancedMesh===!0?z.id:0,J=k[G];if(J!==void 0){for(let q in J){let nt=J[q];for(let Q in nt)p(nt[Q].object),delete nt[Q];delete J[q]}delete k[G],Object.keys(k).length===0&&delete s[X]}}}function w(){A(),c=!0,a!==o&&(a=o,f(a.object))}function A(){o.geometry=null,o.program=null,o.wireframe=!1}return{setup:h,reset:w,resetDefaultState:A,dispose:O,releaseStatesOfGeometry:C,releaseStatesOfObject:P,releaseStatesOfProgram:x,initAttributes:R,enableAttribute:b,disableUnusedAttributes:I}}function F0(i,t,e){let s;function o(d){s=d}function a(d,f){i.drawArrays(s,d,f),e.update(f,s,1)}function c(d,f,p){p!==0&&(i.drawArraysInstanced(s,d,f,p),e.update(f,s,p))}function h(d,f,p){if(p===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(s,d,0,f,0,p);let g=0;for(let v=0;v<p;v++)g+=f[v];e.update(g,s,1)}this.setMode=o,this.render=a,this.renderInstances=c,this.renderMultiDraw=h}function B0(i,t,e,s){let o;function a(){if(o!==void 0)return o;if(t.has("EXT_texture_filter_anisotropic")===!0){let x=t.get("EXT_texture_filter_anisotropic");o=i.getParameter(x.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else o=0;return o}function c(x){return!(x!==qn&&s.convert(x)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function h(x){let P=x===Zn&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(x!==yn&&x!==Un&&!P&&s.convert(x)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function d(x){if(x==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";x="mediump"}return x==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let f=e.precision!==void 0?e.precision:"highp",p=d(f);p!==f&&(Jt("WebGLRenderer:",f,"not supported, using",p,"instead."),f=p);let _=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),g=e.logarithmicDepthBuffer===!0&&_===!1;e.reversedDepthBuffer===!0&&_===!1&&Jt("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&_===!0&&Jt("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let v=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),M=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),R=i.getParameter(i.MAX_TEXTURE_SIZE),b=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),y=i.getParameter(i.MAX_VERTEX_ATTRIBS),I=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),F=i.getParameter(i.MAX_VARYING_VECTORS),N=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),O=i.getParameter(i.MAX_SAMPLES),C=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:a,getMaxPrecision:d,textureFormatReadable:c,textureTypeReadable:h,precision:f,logarithmicDepthBuffer:g,reversedDepthBuffer:_,maxTextures:v,maxVertexTextures:M,maxTextureSize:R,maxCubemapSize:b,maxAttributes:y,maxVertexUniforms:I,maxVaryings:F,maxFragmentUniforms:N,maxSamples:O,samples:C}}function z0(i){let t=this,e=null,s=0,o=!1,a=!1,c=new An,h=new te,d={value:null,needsUpdate:!1};this.uniform=d,this.numPlanes=0,this.numIntersection=0,this.init=function(_,g){let v=_.length!==0||g||s!==0||o;return o=g,s=_.length,v},this.beginShadows=function(){a=!0,p(null)},this.endShadows=function(){a=!1},this.setGlobalState=function(_,g){e=p(_,g,0)},this.setState=function(_,g,v){let M=_.clippingPlanes,R=_.clipIntersection,b=_.clipShadows,y=i.get(_);if(!o||M===null||M.length===0||a&&!b)a?p(null):f();else{let I=a?0:s,F=I*4,N=y.clippingState||null;d.value=N,N=p(M,g,F,v);for(let O=0;O!==F;++O)N[O]=e[O];y.clippingState=N,this.numIntersection=R?this.numPlanes:0,this.numPlanes+=I}};function f(){d.value!==e&&(d.value=e,d.needsUpdate=s>0),t.numPlanes=s,t.numIntersection=0}function p(_,g,v,M){let R=_!==null?_.length:0,b=null;if(R!==0){if(b=d.value,M!==!0||b===null){let y=v+R*4,I=g.matrixWorldInverse;h.getNormalMatrix(I),(b===null||b.length<y)&&(b=new Float32Array(y));for(let F=0,N=v;F!==R;++F,N+=4)c.copy(_[F]).applyMatrix4(I,h),c.normal.toArray(b,N),b[N+3]=c.constant}d.value=b,d.needsUpdate=!0}return t.numPlanes=R,t.numIntersection=0,b}}var Gd=256,k0=3,H0=20,cf=256,hf=16,G0=3,V0=new et,W0=new re,Al=class i{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new Tl(t,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,s=.1,o=100,a={}){let{size:c=256,position:h=V0}=a,d=this._renderer;this._setSize(c);let f=this._allocateTarget(),p=this._getSourceTarget(!0);e>0&&(p.texture.mipmapsAutoUpdate=!1);let _=d.autoClear,g=d.autoClearColor,v=d.autoClearDepth,M=d.autoClearStencil,R=t.background;d.autoClear=!0,d.autoClearColor=!0,d.autoClearDepth=!0,d.autoClearStencil=!0,R===null&&(t.background=d.getClearColor(W0));let b=new Ks(s,o,p);return b.position.copy(h),b.update(d,t),d.autoClear=_,d.autoClearColor=g,d.autoClearDepth=v,d.autoClearStencil=M,t.background=R,e>0&&(p.texture.mipmapsAutoUpdate=!0,this._blur(f,e)),this._applyPMREM(f),f}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(Gd,ao(t))}_fromTexture(t,e){t.mapping===Ai||t.mapping===Yi?this._setSize(t.image.length===0?Gd:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let s=e||this._allocateTarget();return this._cubeMapGenerator.fromTexture(t,this._getSourceTarget()),this._applyPMREM(s),s}_allocateTarget(){let t=this._cubeSize,e=El(t,!1,!1),s=Math.log2(t)-k0;for(let o=0;o<=s;o++)e.texture.mipmaps.push({width:t>>o,height:t>>o});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,s=this._sourceTarget;return(s===null||s.width!==e||t&&s.depthBuffer===!1)&&(s!==null&&s.dispose(),this._sourceTarget=El(e,!0,t)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=X0(),this._integrationMaterial=Z0());let e=this._cubeSize,s=t.texture.mipmaps.length-1,o=this._ggxMaterial.uniforms;o.envMap.value=this._sourceTarget.texture;let a=this._integrationMaterial.uniforms;a.envMap.value=this._sourceTarget.texture,a.sourceLod.value=Math.log2(e/hf);for(let c=0;c<=s;c++){let h=i.lodToRoughness(c,s);if(c>s-G0)a.roughness.value=h,this._cubeMapGenerator.render(t,c,this._integrationMaterial);else{let d=h>0?Math.log2(e)+.5*Math.log2(6/(cf*Math.pow(h,4)))+.5:0;o.roughness.value=h,o.lodBias.value=d,this._cubeMapGenerator.render(t,c,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=q0());let s=this._blurMaterial,o=s.uniforms,a=this._sourceTarget;o.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,o.envMap.value=a.texture,this._cubeMapGenerator.render(t,0,s),o.envMap.value=t.texture,this._cubeMapGenerator.render(a,0,s)}};function X0(){return ir("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${cf}u

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float lodBias;

		#include <common>

		// Van der Corput radical inverse
		float radicalInverse_VdC( uint bits ) {

			bits = ( bits << 16u ) | ( bits >> 16u );
			bits = ( ( bits & 0x55555555u ) << 1u ) | ( ( bits & 0xAAAAAAAAu ) >> 1u );
			bits = ( ( bits & 0x33333333u ) << 2u ) | ( ( bits & 0xCCCCCCCCu ) >> 2u );
			bits = ( ( bits & 0x0F0F0F0Fu ) << 4u ) | ( ( bits & 0xF0F0F0F0u ) >> 4u );
			bits = ( ( bits & 0x00FF00FFu ) << 8u ) | ( ( bits & 0xFF00FF00u ) >> 8u );
			return float( bits ) * 2.3283064365386963e-10; // / 0x100000000

		}

		// Hammersley sequence
		vec2 hammersley( uint i, uint N ) {

			return vec2( float( i ) / float( N ), radicalInverse_VdC( i ) );

		}

		void main() {

			vec3 N = normalize( vWorldDirection );

			// For very low roughness, just sample the environment directly
			if ( roughness < 0.001 ) {

				gl_FragColor = vec4( textureLod( envMap, N, 0.0 ).rgb, 1.0 );
				return;

			}

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			// Tangent space basis for VNDF sampling
			vec3 up = abs( N.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, N ) );
			vec3 bitangent = cross( N, tangent );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			for ( uint i = 0u; i < GGX_SAMPLES; i ++ ) {

				vec2 Xi = hammersley( i, GGX_SAMPLES );

				// With V = N, sample the reflected direction directly.
				float invQ = 1.0 / ( 1.0 - Xi.x + alpha2 * Xi.x );
				float NdotL = ( 1.0 - Xi.x - alpha2 * Xi.x ) * invQ;

				if ( NdotL > 0.0 ) {

					float phi = 2.0 * PI * Xi.y;
					float sinTheta = 2.0 * alpha * sqrt( Xi.x * ( 1.0 - Xi.x ) ) * invQ;
					vec3 L = N * NdotL + ( tangent * cos( phi ) + bitangent * sin( phi ) ) * sinTheta;

					// Match the source mip to the sample's solid angle. The terms
					// independent of the sample are precomputed in lodBias.
					float d = alpha2 * invQ;
					float lod = max( log2( d ) + lodBias, 0.0 );

					// Weight by NdotL for the split-sum approximation
					prefilteredColor += textureLod( envMap, L, lod ).rgb * NdotL;
					totalWeight += NdotL;

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function Z0(){return ir("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:hf}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float sourceLod;
		uniform int sourceSize;

		void main() {

			vec3 N = normalize( vWorldDirection );

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			float texelSize = 2.0 / float( sourceSize );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			// Pair opposite texels: only the one in N's hemisphere contributes.
			for ( int face = 0; face < 3; face ++ ) {

				for ( int y = 0; y < sourceSize; y ++ ) {

					for ( int x = 0; x < sourceSize; x ++ ) {

						vec2 uv = ( vec2( x, y ) + 0.5 ) * texelSize - 1.0;
						vec3 texelDirection = face == 0 ? vec3( 1.0, uv ) : ( face == 1 ? vec3( uv.x, 1.0, uv.y ) : vec3( uv, 1.0 ) );

						float invDistance = inversesqrt( 1.0 + dot( uv, uv ) );
						float NdotL = dot( N, texelDirection );
						texelDirection *= NdotL < 0.0 ? - 1.0 : 1.0;
						NdotL = abs( NdotL ) * invDistance;

						// With V = N, NdotH squared is ( 1 + NdotL ) / 2. Common factors
						// in the GGX distribution and texel solid angle cancel when normalized.
						float d = 1.0 + alpha2 + ( alpha2 - 1.0 ) * NdotL;
						float weight = NdotL * invDistance * invDistance * invDistance / ( d * d );

						prefilteredColor += textureLod( envMap, texelDirection, sourceLod ).rgb * weight;
						totalWeight += weight;

					}

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function q0(){return ir("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${H0}
		#define GOLDEN_ANGLE 2.39996322973

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float sigma;

		#include <common>

		void main() {

			vec3 outputDirection = normalize( vWorldDirection );

			vec3 up = abs( outputDirection.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, outputDirection ) );
			vec3 bitangent = cross( outputDirection, tangent );

			// Truncate the kernel at three standard deviations or at the antipode.
			float thetaMax = min( 3.0 * sigma, PI );
			float truncation = 1.0 - exp( - 0.5 * thetaMax * thetaMax / ( sigma * sigma ) );

			vec3 accumColor = vec3( 0.0 );
			float accumWeight = 0.0;

			for ( int i = 0; i < SAMPLES; i ++ ) {

				// Stratified inverse-CDF sampling of the Gaussian, placed on a golden-angle spiral.
				float stratum = ( float( i ) + 0.5 ) / float( SAMPLES );
				float theta = sigma * sqrt( - 2.0 * log( 1.0 - stratum * truncation ) );
				float phi = float( i ) * GOLDEN_ANGLE;

				vec3 offset = cos( phi ) * tangent + sin( phi ) * bitangent;
				vec3 sampleDirection = cos( theta ) * outputDirection + sin( theta ) * offset;

				// Correct the planar sample density to solid angle.
				float weight = sin( theta ) / theta;

				accumColor += weight * textureLod( envMap, sampleDirection, 0.0 ).rgb;
				accumWeight += weight;

			}

			gl_FragColor = vec4( accumColor / accumWeight, 1.0 );

		}
	`)}function Y0(i){let t=new WeakMap,e=new WeakMap,s=null;function o(g,v=!1){return g==null?null:v?c(g):a(g)}function a(g){if(g&&g.isTexture){let v=g.mapping;if(v===Qr||v===to)if(t.has(g)){let M=t.get(g).texture;return h(M,g.mapping)}else{let M=g.image;if(M&&M.height>0){let R=new ho(M.height);return R.fromEquirectangularTexture(i,g),t.set(g,R),g.addEventListener("dispose",f),h(R.texture,g.mapping)}else return null}}return g}function c(g){if(g&&g.isTexture&&g.isPMREMTexture!==!0){let v=g.mapping,M=v===Qr||v===to,R=v===Ai||v===Yi;if(M||R){let b=e.get(g),y=b!==void 0?b.texture.pmremVersion:0;if(g.isRenderTargetTexture&&g.pmremVersion!==y)return s===null&&(s=new Al(i)),b=M?s.fromEquirectangular(g,b):s.fromCubemap(g,b),b.texture.pmremVersion=g.pmremVersion,e.set(g,b),b.texture;if(b!==void 0)return b.texture;{let I=g.image;return M&&I&&I.height>0||R&&I&&d(I)?(s===null&&(s=new Al(i)),b=M?s.fromEquirectangular(g):s.fromCubemap(g),b.texture.pmremVersion=g.pmremVersion,e.set(g,b),g.addEventListener("dispose",p),b.texture):null}}}return g}function h(g,v){return v===Qr?g.mapping=Ai:v===to&&(g.mapping=Yi),g}function d(g){let v=0,M=6;for(let R=0;R<M;R++)g[R]!==void 0&&v++;return v===M}function f(g){let v=g.target;v.removeEventListener("dispose",f);let M=t.get(v);M!==void 0&&(t.delete(v),M.dispose())}function p(g){let v=g.target;v.removeEventListener("dispose",p);let M=e.get(v);M!==void 0&&(e.delete(v),M.dispose())}function _(){t=new WeakMap,e=new WeakMap,s!==null&&(s.dispose(),s=null)}return{get:o,dispose:_}}function J0(i){let t={};function e(s){if(t[s]!==void 0)return t[s];let o=i.getExtension(s);return t[s]=o,o}return{has:function(s){return e(s)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(s){let o=e(s);return o===null&&Qn("WebGLRenderer: "+s+" extension not supported."),o}}}function K0(i,t,e,s){let o={},a=new WeakMap,c=new FinalizationRegistry(M=>delete o[M]);function h(M){d(M.target)}function d(M){M.index!==null&&t.remove(M.index);for(let b in M.attributes)t.remove(M.attributes[b]);M.removeEventListener("dispose",h),delete o[M.id],c.unregister(M);let R=a.get(M);R&&(t.remove(R),a.delete(M)),s.releaseStatesOfGeometry(M),M.isInstancedBufferGeometry===!0&&delete M._maxInstanceCount,e.memory.geometries--}function f(M,R){return o[R.id]!==void 0||(R.addEventListener("dispose",h),o[R.id]=new WeakRef(R),c.register(R,R.id,R),e.memory.geometries++),R}function p(M){let R=M.attributes;for(let b in R)t.update(R[b],i.ARRAY_BUFFER)}function _(M){let R=M.index,b=M.attributes.position,y=0;if(b===void 0)return;let I=R!==null?R.count:b.count-1,F=b.count>=65535?kr:zr,N=new F(Math.ceil(I/3)*6,1),O=N.array;if(R!==null){let x=R.array;y=R.version;for(let P=0,w=0;P<I;P+=3){let A=x[P+0],z=x[P+1],X=x[P+2];O[w++]=A,O[w++]=z,O[w++]=z,O[w++]=X,O[w++]=X,O[w++]=A}}else{y=b.version;for(let x=0,P=0;x<I;x+=3){let w=x+0,A=x+1,z=x+2;O[P++]=w,O[P++]=A,O[P++]=A,O[P++]=z,O[P++]=z,O[P++]=w}}N.version=y;let C=a.get(M);C&&t.remove(C),a.set(M,N)}function g(M){let R=a.get(M);if(R){let b=M.index;b!==null&&R.version<b.version&&_(M)}else _(M);return a.get(M)}function v(){for(let M in o){let R=o[M].deref();R!==void 0&&d(R)}}return{get:f,update:p,getWireframeAttribute:g,dispose:v}}function j0(i,t,e){let s;function o(_){s=_}let a,c;function h(_){a=_.type,c=_.bytesPerElement}function d(_,g){i.drawElements(s,g,a,_*c),e.update(g,s,1)}function f(_,g,v){v!==0&&(i.drawElementsInstanced(s,g,a,_*c,v),e.update(g,s,v))}function p(_,g,v){if(v===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(s,g,0,a,_,0,v);let R=0;for(let b=0;b<v;b++)R+=g[b];e.update(R,s,1)}this.setMode=o,this.setIndex=h,this.render=d,this.renderInstances=f,this.renderMultiDraw=p}function $0(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function s(a,c,h){switch(e.calls++,c){case i.TRIANGLES:e.triangles+=h*(a/3);break;case i.LINES:e.lines+=h*(a/2);break;case i.LINE_STRIP:e.lines+=h*(a-1);break;case i.LINE_LOOP:e.lines+=h*a;break;case i.POINTS:e.points+=h*a;break;default:Yt("WebGLInfo: Unknown draw mode:",c);break}}function o(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:o,update:s}}function Q0(i,t,e){let s=new WeakMap,o=new Pe;function a(c,h,d){let f=c.morphTargetInfluences,p=h.morphAttributes.position||h.morphAttributes.normal||h.morphAttributes.color,_=p!==void 0?p.length:0,g=s.get(h);if(g===void 0||g.count!==_){let w=function(){x.dispose(),s.delete(h),h.removeEventListener("dispose",w)};g!==void 0&&g.texture.dispose();let v=h.morphAttributes.position!==void 0,M=h.morphAttributes.normal!==void 0,R=h.morphAttributes.color!==void 0,b=h.morphAttributes.position||[],y=h.morphAttributes.normal||[],I=h.morphAttributes.color||[],F=0;v===!0&&(F=1),M===!0&&(F=2),R===!0&&(F=3);let N=h.attributes.position.count*F,O=1;N>t.maxTextureSize&&(O=Math.ceil(N/t.maxTextureSize),N=t.maxTextureSize);let C=new Float32Array(N*O*4*_),x=new Or(C,N,O,_);x.type=Un,x.needsUpdate=!0;let P=F*4;for(let A=0;A<_;A++){let z=b[A],X=y[A],k=I[A],G=N*O*4*A;for(let J=0;J<z.count;J++){let q=J*P;v===!0&&(o.fromBufferAttribute(z,J),C[G+q+0]=o.x,C[G+q+1]=o.y,C[G+q+2]=o.z,C[G+q+3]=0),M===!0&&(o.fromBufferAttribute(X,J),C[G+q+4]=o.x,C[G+q+5]=o.y,C[G+q+6]=o.z,C[G+q+7]=0),R===!0&&(o.fromBufferAttribute(k,J),C[G+q+8]=o.x,C[G+q+9]=o.y,C[G+q+10]=o.z,C[G+q+11]=k.itemSize===4?o.w:1)}}g={count:_,texture:x,size:new Zt(N,O)},s.set(h,g),h.addEventListener("dispose",w)}if(c.isInstancedMesh===!0&&c.morphTexture!==null)d.getUniforms().setValue(i,"morphTexture",c.morphTexture,e);else{let v=0;for(let R=0;R<f.length;R++)v+=f[R];let M=h.morphTargetsRelative?1:1-v;d.getUniforms().setValue(i,"morphTargetBaseInfluence",M),d.getUniforms().setValue(i,"morphTargetInfluences",f)}d.getUniforms().setValue(i,"morphTargetsTexture",g.texture,e),d.getUniforms().setValue(i,"morphTargetsTextureSize",g.size)}return{update:a}}function tv(i,t,e,s,o){let a=new WeakMap;function c(f){let p=o.render.frame,_=f.geometry,g=t.get(f,_);if(a.get(g)!==p&&(t.update(g),a.set(g,p)),f.isInstancedMesh&&(f.hasEventListener("dispose",d)===!1&&f.addEventListener("dispose",d),a.get(f)!==p&&(e.update(f.instanceMatrix,i.ARRAY_BUFFER),f.instanceColor!==null&&e.update(f.instanceColor,i.ARRAY_BUFFER),a.set(f,p))),f.isSkinnedMesh){let v=f.skeleton;a.get(v)!==p&&(v.update(),a.set(v,p))}return g}function h(){a=new WeakMap}function d(f){let p=f.target;p.removeEventListener("dispose",d),s.releaseStatesOfObject(p),e.remove(p.instanceMatrix),p.instanceColor!==null&&e.remove(p.instanceColor)}return{update:c,dispose:h}}var ev={[Fc]:"LINEAR_TONE_MAPPING",[Bc]:"REINHARD_TONE_MAPPING",[zc]:"CINEON_TONE_MAPPING",[kc]:"ACES_FILMIC_TONE_MAPPING",[Gc]:"AGX_TONE_MAPPING",[Vc]:"NEUTRAL_TONE_MAPPING",[Hc]:"CUSTOM_TONE_MAPPING"};function nv(i,t,e,s,o,a){let c=new Pn(t,e,{type:i,depthBuffer:o,stencilBuffer:a,samples:s?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),h=null,d=null,f=null,p=new Bi;p.setAttribute("position",new On([-1,3,0,-1,-1,0,3,-1,0],3)),p.setAttribute("uv",new On([0,2,0,0,2,0],2));let _=new wa({uniforms:{tDiffuse:{value:null}},vertexShader:`
			precision highp float;

			uniform mat4 modelViewMatrix;
			uniform mat4 projectionMatrix;

			attribute vec3 position;
			attribute vec2 uv;

			varying vec2 vUv;

			void main() {
				vUv = uv;
				gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
			}`,fragmentShader:`
			precision highp float;

			uniform sampler2D tDiffuse;

			varying vec2 vUv;

			#include <tonemapping_pars_fragment>
			#include <colorspace_pars_fragment>

			void main() {
				gl_FragColor = texture2D( tDiffuse, vUv );

				#ifdef LINEAR_TONE_MAPPING
					gl_FragColor.rgb = LinearToneMapping( gl_FragColor.rgb );
				#elif defined( REINHARD_TONE_MAPPING )
					gl_FragColor.rgb = ReinhardToneMapping( gl_FragColor.rgb );
				#elif defined( CINEON_TONE_MAPPING )
					gl_FragColor.rgb = CineonToneMapping( gl_FragColor.rgb );
				#elif defined( ACES_FILMIC_TONE_MAPPING )
					gl_FragColor.rgb = ACESFilmicToneMapping( gl_FragColor.rgb );
				#elif defined( AGX_TONE_MAPPING )
					gl_FragColor.rgb = AgXToneMapping( gl_FragColor.rgb );
				#elif defined( NEUTRAL_TONE_MAPPING )
					gl_FragColor.rgb = NeutralToneMapping( gl_FragColor.rgb );
				#elif defined( CUSTOM_TONE_MAPPING )
					gl_FragColor.rgb = CustomToneMapping( gl_FragColor.rgb );
				#endif

				#ifdef SRGB_TRANSFER
					gl_FragColor = sRGBTransferOETF( gl_FragColor );
				#endif
			}`,depthTest:!1,depthWrite:!1}),g=new xn(p,_),v=new Kr(-1,1,1,-1,0,1),M=null,R=null,b=!1,y,I=null,F=[],N=!1,O=performance.now();this.setSize=function(C,x){c.setSize(C,x),h!==null&&h.setSize(C,x),d!==null&&d.setSize(C,x);for(let P=0;P<F.length;P++){let w=F[P];w.setSize&&w.setSize(C,x)}},this.setEffects=function(C){F=C,N=F.length>0&&F[0].isRenderPass===!0;let x=c.width,P=c.height;F.length>0&&h===null&&(h=new Pn(x,P,{type:Zn,depthBuffer:!1,stencilBuffer:!1}),d=new Pn(x,P,{type:Zn,depthBuffer:!1,stencilBuffer:!1}));let w=o===!0&&F.some(A=>A.needsDepthTexture===!0);w!==(c.depthTexture!==null)&&(w===!0&&f===null&&(f=new Ti(x,P),a===!0&&(f.format=ri,f.type=xs)),c.dispose(),c.depthTexture=w?f:null,c.resolveDepthBuffer=w,c.storeMultisampledDepthBuffer=w);for(let A=0;A<F.length;A++){let z=F[A];z.setSize&&z.setSize(x,P),w&&z.needsDepthTexture===!0&&z.setDepthTexture&&z.setDepthTexture(f)}},this.begin=function(C,x){if(b||C.toneMapping===si&&F.length===0)return!1;if(I=x,x!==null){let P=x.width,w=x.height;(c.width!==P||c.height!==w)&&this.setSize(P,w)}return N===!1&&C.setRenderTarget(c),y=C.toneMapping,C.toneMapping=si,!0},this.hasRenderPass=function(){return N},this.end=function(C){C.toneMapping=y,b=!0;let x=performance.now(),P=(x-O)/1e3;O=x;let w=c,A=h;for(let z=0;z<F.length;z++){let X=F[z];X.enabled!==!1&&(X.render(C,A,w,P),X.needsSwap!==!1&&(w=A,A=A===h?d:h))}if(M!==C.outputColorSpace||R!==C.toneMapping){M=C.outputColorSpace,R=C.toneMapping,_.defines={},de.getTransfer(M)===xe&&(_.defines.SRGB_TRANSFER="");let z=ev[R];z&&(_.defines[z]=""),_.needsUpdate=!0}_.uniforms.tDiffuse.value=w.texture,C.setRenderTarget(I),C.render(g,v),I=null,b=!1},this.isCompositing=function(){return b},this.dispose=function(){c.dispose(),h!==null&&h.dispose(),d!==null&&d.dispose(),f!==null&&f.dispose(),p.dispose(),_.dispose()}}var uf=new cn,df=new Ti(1,1),ff=new Vr(1),pf=new Or,mf=new ya,gf=new Hr,Vd=[],Wd=[],Xd=new Float32Array(16),Zd=new Float32Array(9),qd=new Float32Array(4);function sr(i,t,e){let s=i[0];if(s<=0||s>0)return i;let o=t*e,a=Vd[o];if(a===void 0&&(a=new Float32Array(o),Vd[o]=a),t!==0){s.toArray(a,0);for(let c=1,h=0;c!==t;++c)h+=e,i[c].toArray(a,h)}return a}function Xe(i,t){if(i.length!==t.length)return!1;for(let e=0,s=i.length;e<s;e++)if(i[e]!==t[e])return!1;return!0}function Ze(i,t){for(let e=0,s=t.length;e<s;e++)i[e]=t[e]}function Pl(i,t){let e=Wd[t];e===void 0&&(e=new Int32Array(t),Wd[t]=e);for(let s=0;s!==t;++s)e[s]=i.allocateTextureUnit();return e}function iv(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function sv(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Xe(e,t))return;i.uniform2fv(this.addr,t),Ze(e,t)}}function rv(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Xe(e,t))return;i.uniform3fv(this.addr,t),Ze(e,t)}}function ov(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Xe(e,t))return;i.uniform4fv(this.addr,t),Ze(e,t)}}function av(i,t){let e=this.cache,s=t.elements;if(s===void 0){if(Xe(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),Ze(e,t)}else{if(Xe(e,s))return;qd.set(s),i.uniformMatrix2fv(this.addr,!1,qd),Ze(e,s)}}function lv(i,t){let e=this.cache,s=t.elements;if(s===void 0){if(Xe(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),Ze(e,t)}else{if(Xe(e,s))return;Zd.set(s),i.uniformMatrix3fv(this.addr,!1,Zd),Ze(e,s)}}function cv(i,t){let e=this.cache,s=t.elements;if(s===void 0){if(Xe(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),Ze(e,t)}else{if(Xe(e,s))return;Xd.set(s),i.uniformMatrix4fv(this.addr,!1,Xd),Ze(e,s)}}function hv(i,t){let e=this.cache;t=Number(t),e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function uv(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Xe(e,t))return;i.uniform2iv(this.addr,t),Ze(e,t)}}function dv(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Xe(e,t))return;i.uniform3iv(this.addr,t),Ze(e,t)}}function fv(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Xe(e,t))return;i.uniform4iv(this.addr,t),Ze(e,t)}}function pv(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function mv(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Xe(e,t))return;i.uniform2uiv(this.addr,t),Ze(e,t)}}function gv(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Xe(e,t))return;i.uniform3uiv(this.addr,t),Ze(e,t)}}function _v(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Xe(e,t))return;i.uniform4uiv(this.addr,t),Ze(e,t)}}function Rl(i){return i.version===0&&(i.compareFunction=eh,i.needsUpdate=!0),i}function vv(i,t,e){let s=this.cache,o=e.allocateTextureUnit();s[0]!==o&&(i.uniform1i(this.addr,o),s[0]=o);let a;this.type===i.SAMPLER_2D_SHADOW?a=Rl(df):a=uf,e.setTexture2D(t||a,o)}function xv(i,t,e){let s=this.cache,o=e.allocateTextureUnit();s[0]!==o&&(i.uniform1i(this.addr,o),s[0]=o),e.setTexture3D(t||mf,o)}function yv(i,t,e){let s=this.cache,o=e.allocateTextureUnit();s[0]!==o&&(i.uniform1i(this.addr,o),s[0]=o);let a;this.type===i.SAMPLER_CUBE_SHADOW?a=Rl(ff):a=gf,e.setTextureCube(t||a,o)}function bv(i,t,e){let s=this.cache,o=e.allocateTextureUnit();s[0]!==o&&(i.uniform1i(this.addr,o),s[0]=o),e.setTexture2DArray(t||pf,o)}function Mv(i){switch(i){case 5126:return iv;case 35664:return sv;case 35665:return rv;case 35666:return ov;case 35674:return av;case 35675:return lv;case 35676:return cv;case 5124:case 35670:return hv;case 35667:case 35671:return uv;case 35668:case 35672:return dv;case 35669:case 35673:return fv;case 5125:return pv;case 36294:return mv;case 36295:return gv;case 36296:return _v;case 35678:case 36198:case 36298:case 36306:case 35682:return vv;case 35679:case 36299:case 36307:return xv;case 35680:case 36300:case 36308:case 36293:return yv;case 36289:case 36303:case 36311:case 36292:return bv}}function Sv(i,t){i.uniform1fv(this.addr,t)}function wv(i,t){let e=sr(t,this.size,2);i.uniform2fv(this.addr,e)}function Tv(i,t){let e=sr(t,this.size,3);i.uniform3fv(this.addr,e)}function Ev(i,t){let e=sr(t,this.size,4);i.uniform4fv(this.addr,e)}function Av(i,t){let e=sr(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function Cv(i,t){let e=sr(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function Pv(i,t){let e=sr(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function Rv(i,t){i.uniform1iv(this.addr,t)}function Lv(i,t){i.uniform2iv(this.addr,t)}function Iv(i,t){i.uniform3iv(this.addr,t)}function Dv(i,t){i.uniform4iv(this.addr,t)}function Nv(i,t){i.uniform1uiv(this.addr,t)}function Ov(i,t){i.uniform2uiv(this.addr,t)}function Uv(i,t){i.uniform3uiv(this.addr,t)}function Fv(i,t){i.uniform4uiv(this.addr,t)}function Bv(i,t,e){let s=this.cache,o=t.length,a=Pl(e,o);Xe(s,a)||(i.uniform1iv(this.addr,a),Ze(s,a));let c;this.type===i.SAMPLER_2D_SHADOW?c=Rl(df):c=uf;for(let h=0;h!==o;++h)e.setTexture2D(t[h]||c,a[h])}function zv(i,t,e){let s=this.cache,o=t.length,a=Pl(e,o);Xe(s,a)||(i.uniform1iv(this.addr,a),Ze(s,a));for(let c=0;c!==o;++c)e.setTexture3D(t[c]||mf,a[c])}function kv(i,t,e){let s=this.cache,o=t.length,a=Pl(e,o);Xe(s,a)||(i.uniform1iv(this.addr,a),Ze(s,a));let c;this.type===i.SAMPLER_CUBE_SHADOW?c=Rl(ff):c=gf;for(let h=0;h!==o;++h)e.setTextureCube(t[h]||c,a[h])}function Hv(i,t,e){let s=this.cache,o=t.length,a=Pl(e,o);Xe(s,a)||(i.uniform1iv(this.addr,a),Ze(s,a));for(let c=0;c!==o;++c)e.setTexture2DArray(t[c]||pf,a[c])}function Gv(i){switch(i){case 5126:return Sv;case 35664:return wv;case 35665:return Tv;case 35666:return Ev;case 35674:return Av;case 35675:return Cv;case 35676:return Pv;case 5124:case 35670:return Rv;case 35667:case 35671:return Lv;case 35668:case 35672:return Iv;case 35669:case 35673:return Dv;case 5125:return Nv;case 36294:return Ov;case 36295:return Uv;case 36296:return Fv;case 35678:case 36198:case 36298:case 36306:case 35682:return Bv;case 35679:case 36299:case 36307:return zv;case 35680:case 36300:case 36308:case 36293:return kv;case 36289:case 36303:case 36311:case 36292:return Hv}}var ph=class{constructor(t,e,s){this.id=t,this.addr=s,this.cache=[],this.type=e.type,this.setValue=Mv(e.type)}},mh=class{constructor(t,e,s){this.id=t,this.addr=s,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=Gv(e.type)}},gh=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,s){let o=this.seq;for(let a=0,c=o.length;a!==c;++a){let h=o[a];h.setValue(t,e[h.id],s)}}},uh=/(\w+)(\])?(\[|\.)?/g;function Yd(i,t){i.seq.push(t),i.map[t.id]=t}function Vv(i,t,e){let s=i.name,o=s.length;for(uh.lastIndex=0;;){let a=uh.exec(s),c=uh.lastIndex,h=a[1],d=a[2]==="]",f=a[3];if(d&&(h=h|0),f===void 0||f==="["&&c+2===o){Yd(e,f===void 0?new ph(h,i,t):new mh(h,i,t));break}else{let _=e.map[h];_===void 0&&(_=new gh(h),Yd(e,_)),e=_}}}var nr=class{constructor(t,e){this.seq=[],this.map={};let s=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let c=0;c<s;++c){let h=t.getActiveUniform(e,c),d=t.getUniformLocation(e,h.name);Vv(h,d,this)}let o=[],a=[];for(let c of this.seq)c.type===t.SAMPLER_2D_SHADOW||c.type===t.SAMPLER_CUBE_SHADOW||c.type===t.SAMPLER_2D_ARRAY_SHADOW?o.push(c):a.push(c);o.length>0&&(this.seq=o.concat(a))}setValue(t,e,s,o){let a=this.map[e];a!==void 0&&a.setValue(t,s,o)}setOptional(t,e,s){let o=e[s];o!==void 0&&this.setValue(t,s,o)}static upload(t,e,s,o){for(let a=0,c=e.length;a!==c;++a){let h=e[a],d=s[h.id];d.needsUpdate!==!1&&h.setValue(t,d.value,o)}}static seqWithValue(t,e){let s=[];for(let o=0,a=t.length;o!==a;++o){let c=t[o];c.id in e&&s.push(c)}return s}};function Jd(i,t,e){let s=i.createShader(t);return i.shaderSource(s,e),i.compileShader(s),s}var Wv=37297,Xv=0;function Zv(i,t){let e=i.split(`
`),s=[],o=Math.max(t-6,0),a=Math.min(t+6,e.length);for(let c=o;c<a;c++){let h=c+1;s.push(`${h===t?">":" "} ${h}: ${e[c]}`)}return s.join(`
`)}var Kd=new te;function qv(i){de._getMatrix(Kd,de.workingColorSpace,i);let t=`mat3( ${Kd.elements.map(e=>e.toFixed(4))} )`;switch(de.getTransfer(i)){case Dr:return[t,"LinearTransferOETF"];case xe:return[t,"sRGBTransferOETF"];default:return Jt("WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function jd(i,t,e){let s=i.getShaderParameter(t,i.COMPILE_STATUS),a=(i.getShaderInfoLog(t)||"").trim();if(s&&a==="")return"";let c=/ERROR: 0:(\d+)/.exec(a);if(c){let h=parseInt(c[1]);return e.toUpperCase()+`

`+a+`

`+Zv(i.getShaderSource(t),h)}else return a}function Yv(i,t){let e=qv(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var Jv={[Fc]:"Linear",[Bc]:"Reinhard",[zc]:"Cineon",[kc]:"ACESFilmic",[Gc]:"AgX",[Vc]:"Neutral",[Hc]:"Custom"};function Kv(i,t){let e=Jv[t];return e===void 0?(Jt("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var wl=new et;function jv(){de.getLuminanceCoefficients(wl);let i=wl.x.toFixed(4),t=wl.y.toFixed(4),e=wl.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function $v(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(co).join(`
`)}function Qv(i){let t=[];for(let e in i){let s=i[e];s!==!1&&t.push("#define "+e+" "+s)}return t.join(`
`)}function tx(i,t){let e={},s=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let o=0;o<s;o++){let a=i.getActiveAttrib(t,o),c=a.name,h=1;a.type===i.FLOAT_MAT2&&(h=2),a.type===i.FLOAT_MAT3&&(h=3),a.type===i.FLOAT_MAT4&&(h=4),e[c]={type:a.type,location:i.getAttribLocation(t,c),locationSize:h}}return e}function co(i){return i!==""}function $d(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function Qd(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var ex=/^[ \t]*#include +<([\w\d./]+)>/gm;function _h(i){return i.replace(ex,nx)}function nx(i,t){let e=oe[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return _h(e)}var ix=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function tf(i){return i.replace(ix,sx)}function sx(i,t,e,s){let o="";for(let a=parseInt(t);a<parseInt(e);a++)o+=s.replace(/\[\s*i\s*\]/g,"[ "+a+" ]").replace(/UNROLLED_LOOP_INDEX/g,a);return o}function ef(i){let t=`precision ${i.precision} float;
	precision ${i.precision} int;
	precision ${i.precision} sampler2D;
	precision ${i.precision} samplerCube;
	precision ${i.precision} sampler3D;
	precision ${i.precision} sampler2DArray;
	precision ${i.precision} sampler2DShadow;
	precision ${i.precision} samplerCubeShadow;
	precision ${i.precision} sampler2DArrayShadow;
	precision ${i.precision} isampler2D;
	precision ${i.precision} isampler3D;
	precision ${i.precision} isamplerCube;
	precision ${i.precision} isampler2DArray;
	precision ${i.precision} usampler2D;
	precision ${i.precision} usampler3D;
	precision ${i.precision} usamplerCube;
	precision ${i.precision} usampler2DArray;
	`;return i.precision==="highp"?t+=`
#define HIGH_PRECISION`:i.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:i.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}var rx={[ms]:"SHADOWMAP_TYPE_PCF",[$s]:"SHADOWMAP_TYPE_VSM"};function ox(i){return rx[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var ax={[Yi]:"ENVMAP_MODE_REFRACTION"};function lx(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":ax[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var cx={[Uc]:"ENVMAP_BLENDING_MULTIPLY",[_d]:"ENVMAP_BLENDING_MIX",[vd]:"ENVMAP_BLENDING_ADD"};function hx(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":cx[i.combine]||"ENVMAP_BLENDING_NONE"}function ux(i,t,e,s){let o=i.getContext(),a=e.defines,c=e.vertexShader,h=e.fragmentShader,d=ox(e),f=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",p=lx(e),_=hx(e),g=$v(e),v=Qv(a),M=o.createProgram(),R,b,y=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(R=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,v].filter(co).join(`
`),R.length>0&&(R+=`
`),b=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,v].filter(co).join(`
`),b.length>0&&(b+=`
`)):(R=[ef(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,v,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+p:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+d:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(co).join(`
`),b=[ef(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,v,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+f:"",e.envMap?"#define "+p:"",e.envMap?"#define "+_:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+d:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==si?"#define TONE_MAPPING":"",e.toneMapping!==si?oe.tonemapping_pars_fragment:"",e.toneMapping!==si?Kv("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",oe.colorspace_pars_fragment,Yv("linearToOutputTexel",e.outputColorSpace),jv(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(co).join(`
`)),c=_h(c),c=$d(c,e),c=Qd(c,e),h=_h(h),h=$d(h,e),h=Qd(h,e),c=tf(c),h=tf(h),e.isRawShaderMaterial!==!0&&(y=`#version 300 es
`,R=[g,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+R,b=["#define varying in",e.glslVersion===nh?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===nh?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+b);let I=y+R+c,F=y+b+h,N=Jd(o,o.VERTEX_SHADER,I),O=Jd(o,o.FRAGMENT_SHADER,F);o.attachShader(M,N),o.attachShader(M,O),e.index0AttributeName!==void 0?o.bindAttribLocation(M,0,e.index0AttributeName):e.hasPositionAttribute===!0&&o.bindAttribLocation(M,0,"position"),o.linkProgram(M);function C(A){if(i.debug.checkShaderErrors){let z=o.getProgramInfoLog(M)||"",X=o.getShaderInfoLog(N)||"",k=o.getShaderInfoLog(O)||"",G=z.trim(),J=X.trim(),q=k.trim(),nt=!0,Q=!0;if(o.getProgramParameter(M,o.LINK_STATUS)===!1)if(nt=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(o,M,N,O);else{let $=jd(o,N,"vertex"),at=jd(o,O,"fragment");Yt("WebGLProgram: Shader Error "+o.getError()+" - VALIDATE_STATUS "+o.getProgramParameter(M,o.VALIDATE_STATUS)+`

Material Name: `+A.name+`
Material Type: `+A.type+`

Program Info Log: `+G+`
`+$+`
`+at)}else G!==""?Jt("WebGLProgram: Program Info Log:",G):(J===""||q==="")&&(Q=!1);Q&&(A.diagnostics={runnable:nt,programLog:G,vertexShader:{log:J,prefix:R},fragmentShader:{log:q,prefix:b}})}o.deleteShader(N),o.deleteShader(O),x=new nr(o,M),P=tx(o,M)}let x;this.getUniforms=function(){return x===void 0&&C(this),x};let P;this.getAttributes=function(){return P===void 0&&C(this),P};let w=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return w===!1&&(w=o.getProgramParameter(M,Wv)),w},this.destroy=function(){s.releaseStatesOfProgram(this),o.deleteProgram(M),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=Xv++,this.cacheKey=t,this.usedTimes=1,this.program=M,this.vertexShader=N,this.fragmentShader=O,this}var dx=0,vh=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,s){let o=this._getShaderCacheForMaterial(t);return o.has(e)===!1&&(o.add(e),e.usedTimes++),o.has(s)===!1&&(o.add(s),s.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let s of e)s.usedTimes--,s.usedTimes===0&&this.shaderCache.delete(s.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,s=e.get(t);return s===void 0&&(s=new Set,e.set(t,s)),s}_getShaderStage(t){let e=this.shaderCache,s=e.get(t);return s===void 0&&(s=new xh(t),e.set(t,s)),s}},xh=class{constructor(t){this.id=dx++,this.code=t,this.usedTimes=0}};function fx(i){return i===Ji||i===ro||i===oo}function px(i,t,e,s,o,a){let c=new Ur,h=new vh,d=new Set,f=[],p=new Map,_=s.logarithmicDepthBuffer,g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function v(x){return d.add(x),x===0?"uv":`uv${x}`}function M(x,P,w,A,z,X){let k=A.fog,G=z.geometry,J=x.isMeshStandardMaterial||x.isMeshLambertMaterial||x.isMeshPhongMaterial?A.environment:null,q=x.isMeshStandardMaterial||x.isMeshLambertMaterial&&!x.envMap||x.isMeshPhongMaterial&&!x.envMap,nt=t.get(x.envMap||J,q),Q=g[x.type],$=s.precision;x.precision!==null&&($=s.getMaxPrecision(x.precision),$!==x.precision&&Jt("WebGLProgram.getParameters:",x.precision,"not supported, using",$,"instead."));let at=G.morphAttributes.position||G.morphAttributes.normal||G.morphAttributes.color,_t=at!==void 0?at.length:0,gt=0;G.morphAttributes.position!==void 0&&(gt=1),G.morphAttributes.normal!==void 0&&(gt=2),G.morphAttributes.color!==void 0&&(gt=3);let Dt,tt,St,It;if(Q){let rt=ai[Q];Dt=rt.vertexShader,tt=rt.fragmentShader}else{Dt=x.vertexShader,tt=x.fragmentShader;let rt=h.getVertexShaderStage(x),ne=h.getFragmentShaderStage(x);h.update(x,rt,ne),St=rt.id,It=ne.id}let kt=i.getRenderTarget(),At=i.state.buffers.depth.getReversed(),$t=z.isInstancedMesh===!0,Ee=z.isBatchedMesh===!0,Ht=!!x.map,_e=!!x.matcap,be=!!nt,ae=be&&nt.isPMREMTexture===!0,Be=!!x.aoMap,Me=!!x.lightMap,dn=!!x.bumpMap&&x.wireframe===!1,Se=!!x.normalMap,nn=!!x.displacementMap,He=!!x.emissiveMap,$e=!!x.metalnessMap,fn=!!x.roughnessMap,pn=x.anisotropy>0,V=x.clearcoat>0,sn=x.diffuseRoughness>0,we=x.dispersion>0,Ae=x.retroreflectivity>0,wt=x.iridescence>0,Fe=x.sheen>0,Wt=x.transmission>0,Kt=pn&&!!x.anisotropyMap,D=V&&!!x.clearcoatMap,S=V&&!!x.clearcoatNormalMap,Y=V&&!!x.clearcoatRoughnessMap,ut=sn&&!!x.diffuseRoughnessMap,ct=wt&&!!x.iridescenceMap,yt=wt&&!!x.iridescenceThicknessMap,Tt=Fe&&!!x.sheenColorMap,ot=Fe&&!!x.sheenRoughnessMap,lt=!!x.specularMap,bt=!!x.specularColorMap,Bt=!!x.specularIntensityMap,U=Wt&&!!x.transmissionMap,st=Wt&&!!x.thicknessMap,dt=!!x.gradientMap,mt=!!x.alphaMap,Et=x.alphaTest>0,Ct=!!x.alphaHash,Xt=!!x.extensions,ft=si;x.toneMapped&&(kt===null||kt.isXRRenderTarget===!0)&&(ft=i.toneMapping);let ee=ae?nt.isCompressedCubeTexture?nt.image[0].mipmaps:nt.mipmaps:null,Nt={shaderID:Q,shaderType:x.type,shaderName:x.name,vertexShader:Dt,fragmentShader:tt,defines:x.defines,customVertexShaderID:St,customFragmentShaderID:It,isRawShaderMaterial:x.isRawShaderMaterial===!0,glslVersion:x.glslVersion,precision:$,batching:Ee,batchingColor:Ee&&z._colorsTexture!==null,instancing:$t,instancingColor:$t&&z.instanceColor!==null,instancingMorph:$t&&z.morphTexture!==null,outputColorSpace:kt===null?i.outputColorSpace:kt.isXRRenderTarget===!0?kt.texture.colorSpace:de.workingColorSpace,alphaToCoverage:!!x.alphaToCoverage,map:Ht,matcap:_e,envMap:be,envMapMode:be&&nt.mapping,envMapPMREM:ae,envMapMaxLod:ae?ee.length-1:null,envMapSize:ae?ee[0].width:null,aoMap:Be,lightMap:Me,bumpMap:dn,normalMap:Se,displacementMap:nn,emissiveMap:He,normalMapObjectSpace:Se&&x.normalMapType===bd,normalMapTangentSpace:Se&&x.normalMapType===Ml,packedNormalMap:Se&&x.normalMapType===Ml&&fx(x.normalMap.format),metalnessMap:$e,roughnessMap:fn,anisotropy:pn,anisotropyMap:Kt,clearcoat:V,clearcoatMap:D,clearcoatNormalMap:S,clearcoatRoughnessMap:Y,diffuseRoughness:sn,diffuseRoughnessMap:ut,dispersion:we,retroreflection:Ae,iridescence:wt,iridescenceMap:ct,iridescenceThicknessMap:yt,sheen:Fe,sheenColorMap:Tt,sheenRoughnessMap:ot,specularMap:lt,specularColorMap:bt,specularIntensityMap:Bt,transmission:Wt,transmissionMap:U,thicknessMap:st,gradientMap:dt,opaque:x.transparent===!1&&x.blending===Qs&&x.alphaToCoverage===!1,alphaMap:mt,alphaTest:Et,alphaHash:Ct,combine:x.combine,mapUv:Ht&&v(x.map.channel),aoMapUv:Be&&v(x.aoMap.channel),lightMapUv:Me&&v(x.lightMap.channel),bumpMapUv:dn&&v(x.bumpMap.channel),normalMapUv:Se&&v(x.normalMap.channel),displacementMapUv:nn&&v(x.displacementMap.channel),emissiveMapUv:He&&v(x.emissiveMap.channel),metalnessMapUv:$e&&v(x.metalnessMap.channel),roughnessMapUv:fn&&v(x.roughnessMap.channel),anisotropyMapUv:Kt&&v(x.anisotropyMap.channel),clearcoatMapUv:D&&v(x.clearcoatMap.channel),clearcoatNormalMapUv:S&&v(x.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Y&&v(x.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:ut&&v(x.diffuseRoughnessMap.channel),iridescenceMapUv:ct&&v(x.iridescenceMap.channel),iridescenceThicknessMapUv:yt&&v(x.iridescenceThicknessMap.channel),sheenColorMapUv:Tt&&v(x.sheenColorMap.channel),sheenRoughnessMapUv:ot&&v(x.sheenRoughnessMap.channel),specularMapUv:lt&&v(x.specularMap.channel),specularColorMapUv:bt&&v(x.specularColorMap.channel),specularIntensityMapUv:Bt&&v(x.specularIntensityMap.channel),transmissionMapUv:U&&v(x.transmissionMap.channel),thicknessMapUv:st&&v(x.thicknessMap.channel),alphaMapUv:mt&&v(x.alphaMap.channel),vertexTangents:!!G.attributes.tangent&&(Se||pn),vertexNormals:!!G.attributes.normal,vertexColors:x.vertexColors,vertexAlphas:x.vertexColors===!0&&!!G.attributes.color&&G.attributes.color.itemSize===4,pointsUvs:z.isPoints===!0&&!!G.attributes.uv&&(Ht||mt),fog:!!k,useFog:x.fog===!0,fogExp2:!!k&&k.isFogExp2,flatShading:x.wireframe===!1&&(x.flatShading===!0||G.attributes.normal===void 0&&Se===!1&&(x.isMeshLambertMaterial||x.isMeshPhongMaterial||x.isMeshStandardMaterial||x.isMeshPhysicalMaterial)),sizeAttenuation:x.sizeAttenuation===!0,logarithmicDepthBuffer:_,reversedDepthBuffer:At,skinning:z.isSkinnedMesh===!0,hasPositionAttribute:G.attributes.position!==void 0,morphTargets:G.morphAttributes.position!==void 0,morphNormals:G.morphAttributes.normal!==void 0,morphColors:G.morphAttributes.color!==void 0,morphTargetsCount:_t,morphTextureStride:gt,numSunLights:P.sun.length,numDirLights:P.directional.length,numPointLights:P.point.length,numSpotLights:P.spot.length,numSpotLightMaps:P.spotLightMap.length,numRectAreaLights:P.rectArea.length,numHemiLights:P.hemi.length,numSunLightShadows:P.sunShadowMap.length,numDirLightShadows:P.directionalShadowMap.length,numPointLightShadows:P.pointShadowMap.length,numSpotLightShadows:P.spotShadowMap.length,numSpotLightShadowsWithMaps:P.numSpotLightShadowsWithMaps,numLightProbeGrids:X.filter(rt=>rt.texture!==null).length,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:x.dithering,shadowMapEnabled:i.shadowMap.enabled&&w.length>0,shadowMapType:i.shadowMap.type,toneMapping:ft,decodeVideoTexture:Ht&&x.map.isVideoTexture===!0&&de.getTransfer(x.map.colorSpace)===xe,decodeVideoTextureEmissive:He&&x.emissiveMap.isVideoTexture===!0&&de.getTransfer(x.emissiveMap.colorSpace)===xe,premultipliedAlpha:x.premultipliedAlpha,doubleSided:x.side===ii,flipSided:x.side===hn,useDepthPacking:x.depthPacking>=0,depthPacking:x.depthPacking||0,index0AttributeName:x.index0AttributeName,extensionClipCullDistance:Xt&&x.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Xt&&x.extensions.multiDraw===!0||Ee)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:x.customProgramCacheKey()};return Nt.vertexUv1s=d.has(1),Nt.vertexUv2s=d.has(2),Nt.vertexUv3s=d.has(3),d.clear(),Nt}function R(x){let P=[];if(x.shaderID?P.push(x.shaderID):(P.push(x.customVertexShaderID),P.push(x.customFragmentShaderID)),x.defines!==void 0)for(let w in x.defines)P.push(w),P.push(x.defines[w]);return x.isRawShaderMaterial===!1&&(b(P,x),y(P,x)),P.push(x.customProgramCacheKey),P.join()}function b(x,P){x.push(P.precision),x.push(P.outputColorSpace),x.push(P.envMapMode),x.push(P.envMapPMREM),x.push(P.envMapMaxLod),x.push(P.envMapSize),x.push(P.mapUv),x.push(P.alphaMapUv),x.push(P.lightMapUv),x.push(P.aoMapUv),x.push(P.bumpMapUv),x.push(P.normalMapUv),x.push(P.displacementMapUv),x.push(P.emissiveMapUv),x.push(P.metalnessMapUv),x.push(P.roughnessMapUv),x.push(P.anisotropyMapUv),x.push(P.clearcoatMapUv),x.push(P.clearcoatNormalMapUv),x.push(P.clearcoatRoughnessMapUv),x.push(P.diffuseRoughnessMapUv),x.push(P.iridescenceMapUv),x.push(P.iridescenceThicknessMapUv),x.push(P.sheenColorMapUv),x.push(P.sheenRoughnessMapUv),x.push(P.specularMapUv),x.push(P.specularColorMapUv),x.push(P.specularIntensityMapUv),x.push(P.transmissionMapUv),x.push(P.thicknessMapUv),x.push(P.combine),x.push(P.fogExp2),x.push(P.sizeAttenuation),x.push(P.morphTargetsCount),x.push(P.numSunLights),x.push(P.numDirLights),x.push(P.numPointLights),x.push(P.numSpotLights),x.push(P.numSpotLightMaps),x.push(P.numHemiLights),x.push(P.numRectAreaLights),x.push(P.numSunLightShadows),x.push(P.numDirLightShadows),x.push(P.numPointLightShadows),x.push(P.numSpotLightShadows),x.push(P.numSpotLightShadowsWithMaps),x.push(P.numLightProbeGrids),x.push(P.shadowMapType),x.push(P.toneMapping),x.push(P.numClippingPlanes),x.push(P.numClipIntersection),x.push(P.depthPacking)}function y(x,P){c.disableAll(),P.instancing&&c.enable(0),P.instancingColor&&c.enable(1),P.instancingMorph&&c.enable(2),P.matcap&&c.enable(3),P.envMap&&c.enable(4),P.normalMapObjectSpace&&c.enable(5),P.normalMapTangentSpace&&c.enable(6),P.clearcoat&&c.enable(7),P.iridescence&&c.enable(8),P.alphaTest&&c.enable(9),P.vertexColors&&c.enable(10),P.vertexAlphas&&c.enable(11),P.vertexUv1s&&c.enable(12),P.vertexUv2s&&c.enable(13),P.vertexUv3s&&c.enable(14),P.vertexTangents&&c.enable(15),P.anisotropy&&c.enable(16),P.alphaHash&&c.enable(17),P.batching&&c.enable(18),P.dispersion&&c.enable(19),P.retroreflection&&c.enable(24),P.diffuseRoughness&&c.enable(25),P.batchingColor&&c.enable(20),P.gradientMap&&c.enable(21),P.packedNormalMap&&c.enable(22),P.vertexNormals&&c.enable(23),x.push(c.mask),c.disableAll(),P.fog&&c.enable(0),P.useFog&&c.enable(1),P.flatShading&&c.enable(2),P.logarithmicDepthBuffer&&c.enable(3),P.reversedDepthBuffer&&c.enable(4),P.skinning&&c.enable(5),P.morphTargets&&c.enable(6),P.morphNormals&&c.enable(7),P.morphColors&&c.enable(8),P.premultipliedAlpha&&c.enable(9),P.shadowMapEnabled&&c.enable(10),P.doubleSided&&c.enable(11),P.flipSided&&c.enable(12),P.useDepthPacking&&c.enable(13),P.dithering&&c.enable(14),P.transmission&&c.enable(15),P.sheen&&c.enable(16),P.opaque&&c.enable(17),P.pointsUvs&&c.enable(18),P.decodeVideoTexture&&c.enable(19),P.decodeVideoTextureEmissive&&c.enable(20),P.alphaToCoverage&&c.enable(21),P.numLightProbeGrids>0&&c.enable(22),P.hasPositionAttribute&&c.enable(23),x.push(c.mask)}function I(x){let P=g[x.type],w;if(P){let A=ai[P];w=Ud.clone(A.uniforms)}else w=x.uniforms;return w}function F(x,P){let w=p.get(P);return w!==void 0?++w.usedTimes:(w=new ux(i,P,x,o),f.push(w),p.set(P,w)),w}function N(x){if(--x.usedTimes===0){let P=f.indexOf(x);f[P]=f[f.length-1],f.pop(),p.delete(x.cacheKey),x.destroy()}}function O(x){h.remove(x)}function C(){h.dispose()}return{getParameters:M,getProgramCacheKey:R,getUniforms:I,acquireProgram:F,releaseProgram:N,releaseShaderCache:O,programs:f,dispose:C}}function mx(){let i=new WeakMap;function t(c){return i.has(c)}function e(c){let h=i.get(c);return h===void 0&&(h={},i.set(c,h)),h}function s(c){i.delete(c)}function o(c,h,d){i.get(c)[h]=d}function a(){i=new WeakMap}return{has:t,get:e,remove:s,update:o,dispose:a}}function gx(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.materialVariant!==t.materialVariant?i.materialVariant-t.materialVariant:i.z!==t.z?i.z-t.z:i.id-t.id}function nf(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function sf(){let i=[],t=0,e=[],s=[],o=[];function a(){t=0,e.length=0,s.length=0,o.length=0}function c(g){let v=0;return g.isInstancedMesh&&(v+=2),g.isSkinnedMesh&&(v+=1),v}function h(g,v,M,R,b,y){let I=i[t];return I===void 0?(I={id:g.id,object:g,geometry:v,material:M,materialVariant:c(g),groupOrder:R,renderOrder:g.renderOrder,z:b,group:y},i[t]=I):(I.id=g.id,I.object=g,I.geometry=v,I.material=M,I.materialVariant=c(g),I.groupOrder=R,I.renderOrder=g.renderOrder,I.z=b,I.group=y),t++,I}function d(g,v,M,R,b,y,I){I.reversedDepth===!0&&(b=-b);let F=h(g,v,M,R,b,y);M.transmission>0?s.push(F):M.transparent===!0?o.push(F):e.push(F)}function f(g,v,M,R,b,y){let I=h(g,v,M,R,b,y);M.transmission>0?s.unshift(I):M.transparent===!0?o.unshift(I):e.unshift(I)}function p(g,v){e.length>1&&e.sort(g||gx),s.length>1&&s.sort(v||nf),o.length>1&&o.sort(v||nf)}function _(){for(let g=t,v=i.length;g<v;g++){let M=i[g];if(M.id===null)break;M.id=null,M.object=null,M.geometry=null,M.material=null,M.group=null}}return{opaque:e,transmissive:s,transparent:o,init:a,push:d,unshift:f,finish:_,sort:p}}function _x(){let i=new WeakMap;function t(s,o){let a=i.get(s),c;return a===void 0?(c=new sf,i.set(s,[c])):o>=a.length?(c=new sf,a.push(c)):c=a[o],c}function e(){i=new WeakMap}return{get:t,dispose:e}}function vx(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new et,color:new re};break;case"SpotLight":e={position:new et,direction:new et,color:new re,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new et,color:new re,distance:0,decay:0};break;case"HemisphereLight":e={direction:new et,skyColor:new re,groundColor:new re};break;case"RectAreaLight":e={color:new re,position:new et,halfWidth:new et,halfHeight:new et};break}return i[t.id]=e,e}}}function xx(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Zt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Zt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Zt,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var yx=0;function bx(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function Mx(i){let t=new vx,e=xx(),s={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},o=new et,a=new De,c=new De;function h(f){let p=0,_=0,g=0,v=0,M=0,R=0,b=0,y=0,I=0,F=0,N=0,O=0,C=0,x=0,P=0,w=0;f.sort(bx);for(let z=0,X=f.length;z<X;z++){let k=f[z],G=k.color,J=k.intensity,q=k.distance,nt=null;if(k.shadow&&k.shadow.map&&(k.shadow.map.texture.format===Ji?nt=k.shadow.map.texture:nt=k.shadow.map.depthTexture||k.shadow.map.texture),k.isAmbientLight)p+=G.r*J,_+=G.g*J,g+=G.b*J;else if(k.isSunLight){let Q=t.get(k);if(Q.color.copy(k.color).multiplyScalar(k.intensity),k.castShadow){let $=k.shadow,at=e.get(k);at.shadowIntensity=$.intensity,at.shadowBias=$.bias,at.shadowNormalBias=$.normalBias,at.shadowRadius=$.radius,at.shadowMapSize.copy($.mapSize).multiply($.getFrameExtents()),s.sunShadow[M]=at,s.sunShadowMap[M]=nt;let _t=$.getViewportCount();for(let gt=0;gt<_t;gt++)s.sunShadowMatrix[R+gt]=$.getMatrix(gt),s.sunShadowCascade[R+gt]=$._cascadeData[gt];R+=_t,M++}s.sun[v]=Q,v++}else if(k.isDirectionalLight){let Q=t.get(k);if(Q.color.copy(k.color).multiplyScalar(k.intensity),k.castShadow){let $=k.shadow,at=e.get(k);at.shadowIntensity=$.intensity,at.shadowBias=$.bias,at.shadowNormalBias=$.normalBias,at.shadowRadius=$.radius,at.shadowMapSize=$.mapSize,s.directionalShadow[b]=at,s.directionalShadowMap[b]=nt,s.directionalShadowMatrix[b]=k.shadow.matrix,O++}s.directional[b]=Q,b++}else if(k.isSpotLight){let Q=t.get(k);Q.position.setFromMatrixPosition(k.matrixWorld),Q.color.copy(G).multiplyScalar(J),Q.distance=q,Q.coneCos=Math.cos(k.angle),Q.penumbraCos=Math.cos(k.angle*(1-k.penumbra)),Q.decay=k.decay,s.spot[I]=Q;let $=k.shadow;if(k.map&&(s.spotLightMap[P]=k.map,P++,$.updateMatrices(k),k.castShadow&&w++),s.spotLightMatrix[I]=$.matrix,k.castShadow){let at=e.get(k);at.shadowIntensity=$.intensity,at.shadowBias=$.bias,at.shadowNormalBias=$.normalBias,at.shadowRadius=$.radius,at.shadowMapSize=$.mapSize,s.spotShadow[I]=at,s.spotShadowMap[I]=nt,x++}I++}else if(k.isRectAreaLight){let Q=t.get(k);Q.color.copy(G).multiplyScalar(J),Q.halfWidth.set(k.width*.5,0,0),Q.halfHeight.set(0,k.height*.5,0),s.rectArea[F]=Q,F++}else if(k.isPointLight){let Q=t.get(k);if(Q.color.copy(k.color).multiplyScalar(k.intensity),Q.distance=k.distance,Q.decay=k.decay,k.castShadow){let $=k.shadow,at=e.get(k);at.shadowIntensity=$.intensity,at.shadowBias=$.bias,at.shadowNormalBias=$.normalBias,at.shadowRadius=$.radius,at.shadowMapSize=$.mapSize,at.shadowCameraNear=$.camera.near,at.shadowCameraFar=$.camera.far,s.pointShadow[y]=at,s.pointShadowMap[y]=nt,s.pointShadowMatrix[y]=k.shadow.matrix,C++}s.point[y]=Q,y++}else if(k.isHemisphereLight){let Q=t.get(k);Q.skyColor.copy(k.color).multiplyScalar(J),Q.groundColor.copy(k.groundColor).multiplyScalar(J),s.hemi[N]=Q,N++}}F>0&&(i.has("OES_texture_float_linear")===!0?(s.rectAreaLTC1=Rt.LTC_FLOAT_1,s.rectAreaLTC2=Rt.LTC_FLOAT_2):(s.rectAreaLTC1=Rt.LTC_HALF_1,s.rectAreaLTC2=Rt.LTC_HALF_2)),s.ambient[0]=p,s.ambient[1]=_,s.ambient[2]=g;let A=s.hash;(A.sunLength!==v||A.directionalLength!==b||A.pointLength!==y||A.spotLength!==I||A.rectAreaLength!==F||A.hemiLength!==N||A.numSunShadows!==M||A.numDirectionalShadows!==O||A.numPointShadows!==C||A.numSpotShadows!==x||A.numSpotMaps!==P)&&(s.sun.length=v,s.directional.length=b,s.spot.length=I,s.rectArea.length=F,s.point.length=y,s.hemi.length=N,s.sunShadow.length=M,s.sunShadowMap.length=M,s.sunShadowMatrix.length=R,s.sunShadowCascade.length=R,s.directionalShadow.length=O,s.directionalShadowMap.length=O,s.directionalShadowMatrix.length=O,s.pointShadow.length=C,s.pointShadowMap.length=C,s.pointShadowMatrix.length=C,s.spotShadow.length=x,s.spotShadowMap.length=x,s.spotLightMatrix.length=x+P-w,s.spotLightMap.length=P,s.numSpotLightShadowsWithMaps=w,A.sunLength=v,A.directionalLength=b,A.pointLength=y,A.spotLength=I,A.rectAreaLength=F,A.hemiLength=N,A.numSunShadows=M,A.numDirectionalShadows=O,A.numPointShadows=C,A.numSpotShadows=x,A.numSpotMaps=P,s.version=yx++)}function d(f,p){let _=0,g=0,v=0,M=0,R=0,b=0,y=p.matrixWorldInverse;for(let I=0,F=f.length;I<F;I++){let N=f[I];if(N.isSunLight){let O=s.sun[_];O.direction.setFromMatrixPosition(N.matrixWorld),O.direction.transformDirection(y),_++}else if(N.isDirectionalLight){let O=s.directional[g];O.direction.setFromMatrixPosition(N.matrixWorld),o.setFromMatrixPosition(N.target.matrixWorld),O.direction.sub(o),O.direction.transformDirection(y),g++}else if(N.isSpotLight){let O=s.spot[M];O.position.setFromMatrixPosition(N.matrixWorld),O.position.applyMatrix4(y),O.direction.setFromMatrixPosition(N.matrixWorld),o.setFromMatrixPosition(N.target.matrixWorld),O.direction.sub(o),O.direction.transformDirection(y),M++}else if(N.isRectAreaLight){let O=s.rectArea[R];O.position.setFromMatrixPosition(N.matrixWorld),O.position.applyMatrix4(y),c.identity(),a.copy(N.matrixWorld),a.premultiply(y),c.extractRotation(a),O.halfWidth.set(N.width*.5,0,0),O.halfHeight.set(0,N.height*.5,0),O.halfWidth.applyMatrix4(c),O.halfHeight.applyMatrix4(c),R++}else if(N.isPointLight){let O=s.point[v];O.position.setFromMatrixPosition(N.matrixWorld),O.position.applyMatrix4(y),v++}else if(N.isHemisphereLight){let O=s.hemi[b];O.direction.setFromMatrixPosition(N.matrixWorld),O.direction.transformDirection(y),b++}}}return{setup:h,setupView:d,state:s}}function rf(i){let t=new Mx(i),e=[],s=[],o=[];function a(_){p.camera=_,e.length=0,s.length=0,o.length=0}function c(_){_.isLightProbeGrid?o.push(_):e.push(_)}function h(_){s.push(_)}function d(){t.setup(e),o.sort((_,g)=>_.priority-g.priority||_.id-g.id)}function f(_){t.setupView(e,_)}let p={lightsArray:e,shadowsArray:s,lightProbeGridArray:o,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:a,state:p,setupLights:d,setupLightsView:f,pushLight:c,pushShadow:h}}function Sx(i){let t=new WeakMap;function e(o,a=0){let c=t.get(o),h;return c===void 0?(h=new rf(i),t.set(o,[h])):a>=c.length?(h=new rf(i),c.push(h)):h=c[a],h}function s(){t=new WeakMap}return{get:e,dispose:s}}var wx=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Tx=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution, 0.0 ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution, 0.0 ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,Ex=[new et(1,0,0),new et(-1,0,0),new et(0,1,0),new et(0,-1,0),new et(0,0,1),new et(0,0,-1)],Ax=[new et(0,-1,0),new et(0,-1,0),new et(0,0,1),new et(0,0,-1),new et(0,-1,0),new et(0,-1,0)],of=new De,lo=new et,dh=new et;function Cx(i,t,e){let s=new zi,o=new Zt,a=new Zt,c=new Pe,h=new Ta,d=new Ea,f={},p=e.maxTextureSize,_={[qi]:hn,[hn]:qi,[ii]:ii},g=new ni({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Zt},radius:{value:4}},vertexShader:wx,fragmentShader:Tx}),v=g.clone();v.defines.HORIZONTAL_PASS=1;let M=new Bi;M.setAttribute("position",new ti(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let R=new xn(M,g),b=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=ms;let y=this.type;this.render=function(C,x,P){if(b.enabled===!1||b.autoUpdate===!1&&b.needsUpdate===!1||C.length===0)return;this.type===$u&&(Jt("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=ms);let w=i.getRenderTarget(),A=i.getActiveCubeFace(),z=i.getActiveMipmapLevel(),X=i.state;X.setBlending(gs),X.buffers.depth.getReversed()===!0?X.buffers.color.setClear(0,0,0,0):X.buffers.color.setClear(1,1,1,1),X.buffers.depth.setTest(!0),X.setScissorTest(!1);let k=y!==this.type;k&&x.traverse(function(G){G.material&&(Array.isArray(G.material)?G.material.forEach(J=>J.needsUpdate=!0):G.material.needsUpdate=!0)});for(let G=0,J=C.length;G<J;G++){let q=C[G],nt=q.shadow;if(nt===void 0){Jt("WebGLShadowMap:",q,"has no shadow.");continue}if(nt.autoUpdate===!1&&nt.needsUpdate===!1)continue;o.copy(nt.mapSize);let Q=nt.getFrameExtents();o.multiply(Q),a.copy(nt.mapSize),(o.x>p||o.y>p)&&(o.x>p&&(a.x=Math.floor(p/Q.x),o.x=a.x*Q.x,nt.mapSize.x=a.x),o.y>p&&(a.y=Math.floor(p/Q.y),o.y=a.y*Q.y,nt.mapSize.y=a.y));let $=i.state.buffers.depth.getReversed();if(nt.camera._reversedDepth=$,nt.map===null||k===!0){if(nt.map!==null&&(nt.map.depthTexture!==null&&(nt.map.depthTexture.dispose(),nt.map.depthTexture=null),nt.map.dispose()),this.type===$s){if(q.isPointLight){Jt("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}nt.map=new Pn(o.x,o.y,{format:Ji,type:Zn,minFilter:ln,magFilter:ln,generateMipmaps:!1}),nt.map.texture.name=q.name+".shadowMap",nt.map.depthTexture=new Ti(o.x,o.y,Un),nt.map.depthTexture.name=q.name+".shadowMapDepth",nt.map.depthTexture.format=ei,nt.map.depthTexture.compareFunction=null,nt.map.depthTexture.minFilter=Ue,nt.map.depthTexture.magFilter=Ue}else q.isPointLight?(nt.map=new ho(o.x),nt.map.depthTexture=new Vr(o.x,Xn)):(nt.map=new Pn(o.x,o.y),nt.map.depthTexture=new Ti(o.x,o.y,Xn)),nt.map.depthTexture.name=q.name+".shadowMap",nt.map.depthTexture.format=ei,this.type===ms?(nt.map.depthTexture.compareFunction=$?th:Qc,nt.map.depthTexture.minFilter=ln,nt.map.depthTexture.magFilter=ln):(nt.map.depthTexture.compareFunction=null,nt.map.depthTexture.minFilter=Ue,nt.map.depthTexture.magFilter=Ue);nt.camera.updateProjectionMatrix()}nt.map.isWebGLCubeRenderTarget!==!0&&(nt.map.width!==o.x||nt.map.height!==o.y)&&nt.map.setSize(o.x,o.y);let at=nt.map.isWebGLCubeRenderTarget?6:nt.getViewportCount();q.isPointLight!==!0&&nt.updateMatrices(q,P);let _t=(nt.camera.layers.mask&4294967294)!==0?nt.camera.layers:P.layers;for(let gt=0;gt<at;gt++){let Dt=nt.getCamera(gt);if(q.isPointLight){let tt=nt.camera,St=nt.matrix,It=q.distance||tt.far;It!==tt.far&&(tt.far=It,tt.updateProjectionMatrix()),lo.setFromMatrixPosition(q.matrixWorld),tt.position.copy(lo),dh.copy(tt.position),dh.add(Ex[gt]),tt.up.copy(Ax[gt]),tt.lookAt(dh),tt.updateMatrixWorld(),St.makeTranslation(-lo.x,-lo.y,-lo.z),of.multiplyMatrices(tt.projectionMatrix,tt.matrixWorldInverse),nt._frustum.setFromProjectionMatrix(of,tt.coordinateSystem,tt.reversedDepth)}if(nt.map.isWebGLCubeRenderTarget)i.setRenderTarget(nt.map,gt),i.clear();else{gt===0&&(i.setRenderTarget(nt.map),i.clear());let tt=nt.getViewport(gt);c.set(a.x*tt.x,a.y*tt.y,a.x*tt.z,a.y*tt.w),X.viewport(c)}s=nt.getFrustum(gt),N(x,P,Dt,q,_t,this.type)}nt.isPointLightShadow!==!0&&this.type===$s&&I(nt,P),nt.needsUpdate=!1}y=this.type,b.needsUpdate=!1,i.setRenderTarget(w,A,z)};function I(C,x){let P=t.update(R);g.defines.VSM_SAMPLES!==C.blurSamples&&(g.defines.VSM_SAMPLES=C.blurSamples,v.defines.VSM_SAMPLES=C.blurSamples,g.needsUpdate=!0,v.needsUpdate=!0),C.mapPass===null?C.mapPass=new Pn(o.x,o.y,{format:Ji,type:Zn}):(C.mapPass.width!==C.map.width||C.mapPass.height!==C.map.height)&&C.mapPass.setSize(C.map.width,C.map.height),g.uniforms.shadow_pass.value=C.map.depthTexture,g.uniforms.resolution.value.set(C.map.width,C.map.height),g.uniforms.radius.value=C.radius,i.setRenderTarget(C.mapPass),i.clear(),i.renderBufferDirect(x,null,P,g,R,null),v.uniforms.shadow_pass.value=C.mapPass.texture,v.uniforms.resolution.value.set(C.map.width,C.map.height),v.uniforms.radius.value=C.radius,i.setRenderTarget(C.map),i.clear(),i.renderBufferDirect(x,null,P,v,R,null)}function F(C,x,P,w){let A=null,z=P.isPointLight===!0?C.customDistanceMaterial:C.customDepthMaterial;if(z!==void 0)A=z;else if(A=P.isPointLight===!0?d:h,i.localClippingEnabled&&x.clipShadows===!0&&Array.isArray(x.clippingPlanes)&&x.clippingPlanes.length!==0||x.displacementMap&&x.displacementScale!==0||x.alphaMap&&x.alphaTest>0||x.map&&x.alphaTest>0||x.alphaToCoverage===!0){let X=A.uuid,k=x.uuid,G=f[X];G===void 0&&(G={},f[X]=G);let J=G[k];J===void 0&&(J=A.clone(),G[k]=J,x.addEventListener("dispose",O)),A=J}if(A.visible=x.visible,A.wireframe=x.wireframe,w===$s?A.side=x.shadowSide!==null?x.shadowSide:x.side:A.side=x.shadowSide!==null?x.shadowSide:_[x.side],A.alphaMap=x.alphaMap,A.alphaTest=x.alphaToCoverage===!0?.5:x.alphaTest,A.map=x.map,A.clipShadows=x.clipShadows,A.clippingPlanes=x.clippingPlanes,A.clipIntersection=x.clipIntersection,A.displacementMap=x.displacementMap,A.displacementScale=x.displacementScale,A.displacementBias=x.displacementBias,A.wireframeLinewidth=x.wireframeLinewidth,A.linewidth=x.linewidth,P.isPointLight===!0&&A.isMeshDistanceMaterial===!0){let X=i.properties.get(A);X.light=P}return A}function N(C,x,P,w,A,z){if(C.visible===!1)return;if(C.layers.test(A)&&(C.isMesh||C.isLine||C.isPoints)&&(C.castShadow||C.receiveShadow&&z===$s)&&(!C.frustumCulled||C.intersectsFrustum(s))){C.modelViewMatrix.multiplyMatrices(P.matrixWorldInverse,C.matrixWorld);let G=t.update(C),J=C.material;if(Array.isArray(J)){let q=G.groups;for(let nt=0,Q=q.length;nt<Q;nt++){let $=q[nt],at=J[$.materialIndex];if(at&&at.visible){let _t=F(C,at,w,z);C.onBeforeShadow(i,C,x,P,G,_t,$),i.renderBufferDirect(P,null,G,_t,C,$),C.onAfterShadow(i,C,x,P,G,_t,$)}}}else if(J.visible){let q=F(C,J,w,z);C.onBeforeShadow(i,C,x,P,G,q,null),i.renderBufferDirect(P,null,G,q,C,null),C.onAfterShadow(i,C,x,P,G,q,null)}}let k=C.children;for(let G=0,J=k.length;G<J;G++)N(k[G],x,P,w,A,z)}function O(C){C.target.removeEventListener("dispose",O);for(let P in f){let w=f[P],A=C.target.uuid;A in w&&(w[A].dispose(),delete w[A])}}}function Px(i,t){function e(){let U=!1,st=new Pe,dt=null,mt=new Pe(0,0,0,0);return{setMask:function(Et){dt!==Et&&!U&&(i.colorMask(Et,Et,Et,Et),dt=Et)},setLocked:function(Et){U=Et},setClear:function(Et,Ct,Xt,ft,ee){ee===!0&&(Et*=ft,Ct*=ft,Xt*=ft),st.set(Et,Ct,Xt,ft),mt.equals(st)===!1&&(i.clearColor(Et,Ct,Xt,ft),mt.copy(st))},reset:function(){U=!1,dt=null,mt.set(-1,0,0,0)}}}function s(){let U=!1,st=!1,dt=null,mt=null,Et=null;return{setReversed:function(Ct){if(st!==Ct){let Xt=t.get("EXT_clip_control");Ct?Xt.clipControlEXT(Xt.LOWER_LEFT_EXT,Xt.ZERO_TO_ONE_EXT):Xt.clipControlEXT(Xt.LOWER_LEFT_EXT,Xt.NEGATIVE_ONE_TO_ONE_EXT),st=Ct;let ft=Et;Et=null,this.setClear(ft)}},getReversed:function(){return st},setTest:function(Ct){Ct?At(i.DEPTH_TEST):$t(i.DEPTH_TEST)},setMask:function(Ct){dt!==Ct&&!U&&(i.depthMask(Ct),dt=Ct)},setFunc:function(Ct){if(st&&(Ct=Id[Ct]),mt!==Ct){switch(Ct){case ca:i.depthFunc(i.NEVER);break;case ha:i.depthFunc(i.ALWAYS);break;case ua:i.depthFunc(i.LESS);break;case Hs:i.depthFunc(i.LEQUAL);break;case da:i.depthFunc(i.EQUAL);break;case fa:i.depthFunc(i.GEQUAL);break;case pa:i.depthFunc(i.GREATER);break;case ma:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}mt=Ct}},setLocked:function(Ct){U=Ct},setClear:function(Ct){Et!==Ct&&(Et=Ct,st&&(Ct=1-Ct),i.clearDepth(Ct))},reset:function(){U=!1,dt=null,mt=null,Et=null,st=!1}}}function o(){let U=!1,st=null,dt=null,mt=null,Et=null,Ct=null,Xt=null,ft=null,ee=null;return{setTest:function(Nt){U||(Nt?At(i.STENCIL_TEST):$t(i.STENCIL_TEST))},setMask:function(Nt){st!==Nt&&!U&&(i.stencilMask(Nt),st=Nt)},setFunc:function(Nt,rt,ne){(dt!==Nt||mt!==rt||Et!==ne)&&(i.stencilFunc(Nt,rt,ne),dt=Nt,mt=rt,Et=ne)},setOp:function(Nt,rt,ne){(Ct!==Nt||Xt!==rt||ft!==ne)&&(i.stencilOp(Nt,rt,ne),Ct=Nt,Xt=rt,ft=ne)},setLocked:function(Nt){U=Nt},setClear:function(Nt){ee!==Nt&&(i.clearStencil(Nt),ee=Nt)},reset:function(){U=!1,st=null,dt=null,mt=null,Et=null,Ct=null,Xt=null,ft=null,ee=null}}}let a=new e,c=new s,h=new o,d={},f=new WeakMap,p={},_={},g={},v=new WeakMap,M=[],R=null,b=!1,y=null,I=null,F=null,N=null,O=null,C=null,x=null,P=new re(0,0,0),w=0,A=!1,z=null,X=null,k=null,G=null,J=null,q=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),nt=!1,Q=0,$=i.getParameter(i.VERSION);$.indexOf("WebGL")!==-1?(Q=parseFloat(/^WebGL (\d)/.exec($)[1]),nt=Q>=1):$.indexOf("OpenGL ES")!==-1&&(Q=parseFloat(/^OpenGL ES (\d)/.exec($)[1]),nt=Q>=2);let at=null,_t={},gt=i.getParameter(i.SCISSOR_BOX),Dt=i.getParameter(i.VIEWPORT),tt=new Pe().fromArray(gt),St=new Pe().fromArray(Dt);function It(U,st,dt,mt){let Et=new Uint8Array(4),Ct=i.createTexture();i.bindTexture(U,Ct),i.texParameteri(U,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(U,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Xt=0;Xt<dt;Xt++)U===i.TEXTURE_3D||U===i.TEXTURE_2D_ARRAY?i.texImage3D(st,0,i.RGBA,1,1,mt,0,i.RGBA,i.UNSIGNED_BYTE,Et):i.texImage2D(st+Xt,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,Et);return Ct}let kt={};kt[i.TEXTURE_2D]=It(i.TEXTURE_2D,i.TEXTURE_2D,1),kt[i.TEXTURE_CUBE_MAP]=It(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),kt[i.TEXTURE_2D_ARRAY]=It(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),kt[i.TEXTURE_3D]=It(i.TEXTURE_3D,i.TEXTURE_3D,1,1),a.setClear(0,0,0,1),c.setClear(1),h.setClear(0),At(i.DEPTH_TEST),c.setFunc(Hs),Se(!1),nn(Rc),At(i.CULL_FACE),Me(gs);function At(U){p[U]!==!0&&(i.enable(U),p[U]=!0)}function $t(U){p[U]!==!1&&(i.disable(U),p[U]=!1)}function Ee(U,st){return U===i.FRAMEBUFFER?g[i.DRAW_FRAMEBUFFER]===st&&g[i.READ_FRAMEBUFFER]===st?!1:(i.bindFramebuffer(i.FRAMEBUFFER,st),g[i.DRAW_FRAMEBUFFER]=st,g[i.READ_FRAMEBUFFER]=st,!0):g[U]===st?!1:(i.bindFramebuffer(U,st),g[U]=st,!0)}function Ht(U){return U===i.FRAMEBUFFER&&(U=i.DRAW_FRAMEBUFFER),g[U]||null}function _e(U,st){let dt=M,mt=!1;if(U){dt=v.get(st),dt===void 0&&(dt=[],v.set(st,dt));let Et=U.textures;if(dt.length!==Et.length||dt[0]!==i.COLOR_ATTACHMENT0){for(let Ct=0,Xt=Et.length;Ct<Xt;Ct++)dt[Ct]=i.COLOR_ATTACHMENT0+Ct;dt.length=Et.length,mt=!0}}else dt[0]!==i.BACK&&(dt[0]=i.BACK,mt=!0);mt&&i.drawBuffers(dt)}function be(U){return R!==U?(i.useProgram(U),R=U,!0):!1}let ae={[_s]:i.FUNC_ADD,[td]:i.FUNC_SUBTRACT,[ed]:i.FUNC_REVERSE_SUBTRACT};ae[nd]=i.MIN,ae[id]=i.MAX;let Be={[sd]:i.ZERO,[rd]:i.ONE,[od]:i.SRC_COLOR,[Nc]:i.SRC_ALPHA,[dd]:i.SRC_ALPHA_SATURATE,[hd]:i.DST_COLOR,[ld]:i.DST_ALPHA,[ad]:i.ONE_MINUS_SRC_COLOR,[Oc]:i.ONE_MINUS_SRC_ALPHA,[ud]:i.ONE_MINUS_DST_COLOR,[cd]:i.ONE_MINUS_DST_ALPHA,[fd]:i.CONSTANT_COLOR,[pd]:i.ONE_MINUS_CONSTANT_COLOR,[md]:i.CONSTANT_ALPHA,[gd]:i.ONE_MINUS_CONSTANT_ALPHA};function Me(U,st,dt,mt,Et,Ct,Xt,ft,ee,Nt){if(U===gs){b===!0&&($t(i.BLEND),b=!1);return}if(b===!1&&(At(i.BLEND),b=!0),U!==Qu){if(U!==y||Nt!==A){if((I!==_s||O!==_s)&&(i.blendEquation(i.FUNC_ADD),I=_s,O=_s),Nt)switch(U){case Qs:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Lc:i.blendFunc(i.ONE,i.ONE);break;case Ic:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Dc:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:Yt("WebGLState: Invalid blending: ",U);break}else switch(U){case Qs:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Lc:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case Ic:Yt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Dc:Yt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Yt("WebGLState: Invalid blending: ",U);break}F=null,N=null,C=null,x=null,P.set(0,0,0),w=0,y=U,A=Nt}return}Et=Et||st,Ct=Ct||dt,Xt=Xt||mt,(st!==I||Et!==O)&&(i.blendEquationSeparate(ae[st],ae[Et]),I=st,O=Et),(dt!==F||mt!==N||Ct!==C||Xt!==x)&&(i.blendFuncSeparate(Be[dt],Be[mt],Be[Ct],Be[Xt]),F=dt,N=mt,C=Ct,x=Xt),(ft.equals(P)===!1||ee!==w)&&(i.blendColor(ft.r,ft.g,ft.b,ee),P.copy(ft),w=ee),y=U,A=!1}function dn(U,st){U.side===ii?$t(i.CULL_FACE):At(i.CULL_FACE);let dt=U.side===hn;st&&(dt=!dt),Se(dt),U.blending===Qs&&U.transparent===!1?Me(gs):Me(U.blending,U.blendEquation,U.blendSrc,U.blendDst,U.blendEquationAlpha,U.blendSrcAlpha,U.blendDstAlpha,U.blendColor,U.blendAlpha,U.premultipliedAlpha),c.setFunc(U.depthFunc),c.setTest(U.depthTest),c.setMask(U.depthWrite),a.setMask(U.colorWrite);let mt=U.stencilWrite;h.setTest(mt),mt&&(h.setMask(U.stencilWriteMask),h.setFunc(U.stencilFunc,U.stencilRef,U.stencilFuncMask),h.setOp(U.stencilFail,U.stencilZFail,U.stencilZPass)),$e(U.polygonOffset,U.polygonOffsetFactor,U.polygonOffsetUnits),U.alphaToCoverage===!0?At(i.SAMPLE_ALPHA_TO_COVERAGE):$t(i.SAMPLE_ALPHA_TO_COVERAGE)}function Se(U){z!==U&&(U?i.frontFace(i.CW):i.frontFace(i.CCW),z=U)}function nn(U){U!==Ku?(At(i.CULL_FACE),U!==X&&(U===Rc?i.cullFace(i.BACK):U===ju?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):$t(i.CULL_FACE),X=U}function He(U){U!==k&&(nt&&i.lineWidth(U),k=U)}function $e(U,st,dt){U?(At(i.POLYGON_OFFSET_FILL),(G!==st||J!==dt)&&(G=st,J=dt,c.getReversed()&&(st=-st,dt=-dt),i.polygonOffset(st,dt))):$t(i.POLYGON_OFFSET_FILL)}function fn(U){U?At(i.SCISSOR_TEST):$t(i.SCISSOR_TEST)}function pn(U){U===void 0&&(U=i.TEXTURE0+q-1),at!==U&&(i.activeTexture(U),at=U)}function V(U,st,dt){dt===void 0&&(at===null?dt=i.TEXTURE0+q-1:dt=at);let mt=_t[dt];mt===void 0&&(mt={type:void 0,texture:void 0},_t[dt]=mt),(mt.type!==U||mt.texture!==st)&&(at!==dt&&(i.activeTexture(dt),at=dt),i.bindTexture(U,st||kt[U]),mt.type=U,mt.texture=st)}function sn(){let U=_t[at];U!==void 0&&U.type!==void 0&&(i.bindTexture(U.type,null),U.type=void 0,U.texture=void 0)}function we(){try{i.compressedTexImage2D(...arguments)}catch(U){Yt("WebGLState:",U)}}function Ae(){try{i.compressedTexImage3D(...arguments)}catch(U){Yt("WebGLState:",U)}}function wt(){try{i.texSubImage2D(...arguments)}catch(U){Yt("WebGLState:",U)}}function Fe(){try{i.texSubImage3D(...arguments)}catch(U){Yt("WebGLState:",U)}}function Wt(){try{i.compressedTexSubImage2D(...arguments)}catch(U){Yt("WebGLState:",U)}}function Kt(){try{i.compressedTexSubImage3D(...arguments)}catch(U){Yt("WebGLState:",U)}}function D(){try{i.texStorage2D(...arguments)}catch(U){Yt("WebGLState:",U)}}function S(){try{i.texStorage3D(...arguments)}catch(U){Yt("WebGLState:",U)}}function Y(){try{i.texImage2D(...arguments)}catch(U){Yt("WebGLState:",U)}}function ut(){try{i.texImage3D(...arguments)}catch(U){Yt("WebGLState:",U)}}function ct(U){return _[U]!==void 0?_[U]:i.getParameter(U)}function yt(U,st){_[U]!==st&&(i.pixelStorei(U,st),_[U]=st)}function Tt(U){tt.equals(U)===!1&&(i.scissor(U.x,U.y,U.z,U.w),tt.copy(U))}function ot(U){St.equals(U)===!1&&(i.viewport(U.x,U.y,U.z,U.w),St.copy(U))}function lt(U,st){let dt=f.get(st);dt===void 0&&(dt=new WeakMap,f.set(st,dt));let mt=dt.get(U);mt===void 0&&(mt=i.getUniformBlockIndex(st,U.name),i.uniformBlockBinding(st,mt,mt),dt.set(U,mt))}function bt(U,st,dt){let Et=f.get(st).get(U);d[Et]!==dt&&(i.bindBufferBase(i.UNIFORM_BUFFER,Et,dt),d[Et]=dt)}function Bt(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),c.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),p={},_={},at=null,_t={},g={},d={},v=new WeakMap,M=[],R=null,b=!1,y=null,I=null,F=null,N=null,O=null,C=null,x=null,P=new re(0,0,0),w=0,A=!1,z=null,X=null,k=null,G=null,J=null,tt.set(0,0,i.canvas.width,i.canvas.height),St.set(0,0,i.canvas.width,i.canvas.height),a.reset(),c.reset(),h.reset()}return{buffers:{color:a,depth:c,stencil:h},enable:At,disable:$t,bindFramebuffer:Ee,getBoundFramebuffer:Ht,drawBuffers:_e,useProgram:be,setBlending:Me,setMaterial:dn,setFlipSided:Se,setCullFace:nn,setLineWidth:He,setPolygonOffset:$e,setScissorTest:fn,activeTexture:pn,bindTexture:V,unbindTexture:sn,compressedTexImage2D:we,compressedTexImage3D:Ae,texImage2D:Y,texImage3D:ut,pixelStorei:yt,getParameter:ct,updateUBOMapping:lt,uniformBlockBinding:bt,texStorage2D:D,texStorage3D:S,texSubImage2D:wt,texSubImage3D:Fe,compressedTexSubImage2D:Wt,compressedTexSubImage3D:Kt,scissor:Tt,viewport:ot,reset:Bt}}function Rx(i,t,e,s,o,a,c){let h=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,d=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),f=new Zt,p=new WeakMap,_=new Set,g,v=new WeakMap,M=new Set,R=new FinalizationRegistry(D=>M.delete(D)),b=!1;try{b=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function y(D,S){return b?new OffscreenCanvas(D,S):Nr("canvas")}function I(D,S,Y){let ut=1,ct=Kt(D);if((ct.width>Y||ct.height>Y)&&(ut=Y/Math.max(ct.width,ct.height)),ut<1)if(typeof HTMLImageElement<"u"&&D instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&D instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&D instanceof ImageBitmap||typeof VideoFrame<"u"&&D instanceof VideoFrame){let yt=Math.floor(ut*ct.width),Tt=Math.floor(ut*ct.height);g===void 0&&(g=y(yt,Tt));let ot=S?y(yt,Tt):g;return ot.width=yt,ot.height=Tt,ot.getContext("2d").drawImage(D,0,0,yt,Tt),Jt("WebGLRenderer: Texture has been resized from ("+ct.width+"x"+ct.height+") to ("+yt+"x"+Tt+")."),ot}else return"data"in D&&Jt("WebGLRenderer: Image in DataTexture is too big ("+ct.width+"x"+ct.height+")."),D;return D}function F(D){return D.type===Un&&(t.has("OES_texture_float_linear")===!1||t.has("EXT_color_buffer_float")===!1)?!1:D.generateMipmaps}function N(D){i.generateMipmap(D)}function O(D){return D.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:D.isWebGL3DRenderTarget?i.TEXTURE_3D:D.isWebGLArrayRenderTarget||D.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function C(D,S,Y,ut,ct,yt=!1){if(D!==null){if(i[D]!==void 0)return i[D];Jt("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+D+"'")}let Tt;ut&&(Tt=t.get("EXT_texture_norm16"),Tt||Jt("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let ot=S;if(S===i.RED&&(Y===i.FLOAT&&(ot=i.R32F),Y===i.HALF_FLOAT&&(ot=i.R16F),Y===i.UNSIGNED_BYTE&&(ot=i.R8),Y===i.UNSIGNED_SHORT&&Tt&&(ot=Tt.R16_EXT),Y===i.SHORT&&Tt&&(ot=Tt.R16_SNORM_EXT)),S===i.RED_INTEGER&&(Y===i.UNSIGNED_BYTE&&(ot=i.R8UI),Y===i.UNSIGNED_SHORT&&(ot=i.R16UI),Y===i.UNSIGNED_INT&&(ot=i.R32UI),Y===i.BYTE&&(ot=i.R8I),Y===i.SHORT&&(ot=i.R16I),Y===i.INT&&(ot=i.R32I)),S===i.RG&&(Y===i.FLOAT&&(ot=i.RG32F),Y===i.HALF_FLOAT&&(ot=i.RG16F),Y===i.UNSIGNED_BYTE&&(ot=i.RG8),Y===i.UNSIGNED_SHORT&&Tt&&(ot=Tt.RG16_EXT),Y===i.SHORT&&Tt&&(ot=Tt.RG16_SNORM_EXT)),S===i.RG_INTEGER&&(Y===i.UNSIGNED_BYTE&&(ot=i.RG8UI),Y===i.UNSIGNED_SHORT&&(ot=i.RG16UI),Y===i.UNSIGNED_INT&&(ot=i.RG32UI),Y===i.BYTE&&(ot=i.RG8I),Y===i.SHORT&&(ot=i.RG16I),Y===i.INT&&(ot=i.RG32I)),S===i.RGB_INTEGER&&(Y===i.UNSIGNED_BYTE&&(ot=i.RGB8UI),Y===i.UNSIGNED_SHORT&&(ot=i.RGB16UI),Y===i.UNSIGNED_INT&&(ot=i.RGB32UI),Y===i.BYTE&&(ot=i.RGB8I),Y===i.SHORT&&(ot=i.RGB16I),Y===i.INT&&(ot=i.RGB32I)),S===i.RGBA_INTEGER&&(Y===i.UNSIGNED_BYTE&&(ot=i.RGBA8UI),Y===i.UNSIGNED_SHORT&&(ot=i.RGBA16UI),Y===i.UNSIGNED_INT&&(ot=i.RGBA32UI),Y===i.BYTE&&(ot=i.RGBA8I),Y===i.SHORT&&(ot=i.RGBA16I),Y===i.INT&&(ot=i.RGBA32I)),S===i.RGB&&(Y===i.UNSIGNED_SHORT&&Tt&&(ot=Tt.RGB16_EXT),Y===i.SHORT&&Tt&&(ot=Tt.RGB16_SNORM_EXT),Y===i.UNSIGNED_INT_5_9_9_9_REV&&(ot=i.RGB9_E5),Y===i.UNSIGNED_INT_10F_11F_11F_REV&&(ot=i.R11F_G11F_B10F)),S===i.RGBA){let lt=yt?Dr:de.getTransfer(ct);Y===i.FLOAT&&(ot=i.RGBA32F),Y===i.HALF_FLOAT&&(ot=i.RGBA16F),Y===i.UNSIGNED_BYTE&&(ot=lt===xe?i.SRGB8_ALPHA8:i.RGBA8),Y===i.UNSIGNED_SHORT&&Tt&&(ot=Tt.RGBA16_EXT),Y===i.SHORT&&Tt&&(ot=Tt.RGBA16_SNORM_EXT),Y===i.UNSIGNED_SHORT_4_4_4_4&&(ot=i.RGBA4),Y===i.UNSIGNED_SHORT_5_5_5_1&&(ot=i.RGB5_A1)}return(ot===i.R16F||ot===i.R32F||ot===i.RG16F||ot===i.RG32F||ot===i.RGBA16F||ot===i.RGBA32F)&&t.get("EXT_color_buffer_float"),ot}function x(D,S){let Y;return D?S===null||S===Xn||S===xs?Y=i.DEPTH24_STENCIL8:S===Un?Y=i.DEPTH32F_STENCIL8:S===tr&&(Y=i.DEPTH24_STENCIL8,Jt("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):S===null||S===Xn||S===xs?Y=i.DEPTH_COMPONENT24:S===Un?Y=i.DEPTH_COMPONENT32F:S===tr&&(Y=i.DEPTH_COMPONENT16),Y}function P(D,S){return F(D)===!0||D.isFramebufferTexture&&D.minFilter!==Ue&&D.minFilter!==ln?Math.log2(Math.max(S.width,S.height))+1:D.mipmaps.length>0?D.mipmaps.length:D.isCompressedTexture&&Array.isArray(D.image)?S.mipmaps.length:1}function w(D){let S=new WeakRef(D);s.get(D).__ref=S,M.add(S),R.register(D,S,S)}function A(D){let S=s.get(D).__ref;S!==void 0&&(M.delete(S),R.unregister(S))}function z(D){k(D.target)}function X(D){G(D.target)}function k(D){D.removeEventListener("dispose",z),A(D),q(D),D.isVideoTexture&&p.delete(D),D.isHTMLTexture&&_.delete(D)}function G(D){D.removeEventListener("dispose",X),A(D),Q(D)}function J(){for(let D of M){let S=D.deref();S!==void 0&&(S.isRenderTarget===!0?G(S):k(S))}M.clear(),_.clear()}function q(D){let S=s.get(D);if(S.__webglInit===void 0)return;let Y=D.source,ut=v.get(Y);if(ut){let ct=ut[S.__cacheKey];ct.usedTimes--,ct.usedTimes===0&&nt(D),Object.keys(ut).length===0&&v.delete(Y)}s.remove(D)}function nt(D){let S=s.get(D);i.deleteTexture(S.__webglTexture);let Y=D.source,ut=v.get(Y);delete ut[S.__cacheKey],c.memory.textures--}function Q(D){let S=s.get(D);S.__depthDisposeCallback&&S.__depthDisposeCallback();let Y=D.depthTexture;if(Y&&Y.renderTarget===D&&k(Y),D.isWebGLCubeRenderTarget)for(let ct=0;ct<6;ct++){if(Array.isArray(S.__webglFramebuffer[ct]))for(let yt=0;yt<S.__webglFramebuffer[ct].length;yt++)i.deleteFramebuffer(S.__webglFramebuffer[ct][yt]);else i.deleteFramebuffer(S.__webglFramebuffer[ct]);S.__webglDepthbuffer&&i.deleteRenderbuffer(S.__webglDepthbuffer[ct])}else{if(Array.isArray(S.__webglFramebuffer))for(let ct=0;ct<S.__webglFramebuffer.length;ct++)i.deleteFramebuffer(S.__webglFramebuffer[ct]);else i.deleteFramebuffer(S.__webglFramebuffer);if(S.__webglDepthbuffer&&i.deleteRenderbuffer(S.__webglDepthbuffer),S.__webglMultisampledFramebuffer&&i.deleteFramebuffer(S.__webglMultisampledFramebuffer),S.__webglColorRenderbuffer)for(let ct=0;ct<S.__webglColorRenderbuffer.length;ct++)S.__webglColorRenderbuffer[ct]&&i.deleteRenderbuffer(S.__webglColorRenderbuffer[ct]);S.__webglDepthRenderbuffer&&i.deleteRenderbuffer(S.__webglDepthRenderbuffer)}let ut=D.textures;for(let ct=0,yt=ut.length;ct<yt;ct++){let Tt=s.get(ut[ct]);Tt.__webglTexture&&(i.deleteTexture(Tt.__webglTexture),c.memory.textures--),s.remove(ut[ct])}s.remove(D)}let $=0;function at(){$=0}function _t(){return $}function gt(D){$=D}function Dt(){let D=$;return D>=o.maxTextures&&Jt("WebGLTextures: Trying to use "+(D+1)+" texture units while this GPU supports only "+o.maxTextures),$+=1,D}function tt(D){let S=[];return S.push(D.wrapS),S.push(D.wrapT),S.push(D.wrapR||0),S.push(D.magFilter),S.push(D.minFilter),S.push(D.anisotropy),S.push(D.internalFormat),S.push(D.format),S.push(D.type),S.push(D.generateMipmaps),S.push(D.mipmapsAutoUpdate),S.push(D.premultiplyAlpha),S.push(D.flipY),S.push(D.unpackAlignment),S.push(D.colorSpace),S.join()}function St(D,S){let Y=s.get(D);if(D.isVideoTexture&&Fe(D),D.isRenderTargetTexture===!1&&D.isExternalTexture!==!0&&D.version>0&&Y.__version!==D.version){let ut=D.image;if(ut===null)Jt("WebGLRenderer: Texture marked for update but no image data found.");else if(ut.complete===!1)Jt("WebGLRenderer: Texture marked for update but image is incomplete");else{Me(Y,D,S);return}}else D.isExternalTexture&&(Y.__webglTexture=D.sourceTexture?D.sourceTexture:null);e.bindTexture(i.TEXTURE_2D,Y.__webglTexture,i.TEXTURE0+S)}function It(D,S){let Y=s.get(D);if(D.isRenderTargetTexture===!1&&D.version>0&&Y.__version!==D.version){Me(Y,D,S);return}else D.isExternalTexture&&(Y.__webglTexture=D.sourceTexture?D.sourceTexture:null);e.bindTexture(i.TEXTURE_2D_ARRAY,Y.__webglTexture,i.TEXTURE0+S)}function kt(D,S){let Y=s.get(D);if(D.isRenderTargetTexture===!1&&D.version>0&&Y.__version!==D.version){Me(Y,D,S);return}e.bindTexture(i.TEXTURE_3D,Y.__webglTexture,i.TEXTURE0+S)}function At(D,S){let Y=s.get(D);if(D.version>0&&Y.__version!==D.version){dn(Y,D,S);return}e.bindTexture(i.TEXTURE_CUBE_MAP,Y.__webglTexture,i.TEXTURE0+S)}let $t={[Gs]:i.REPEAT,[$n]:i.CLAMP_TO_EDGE,[ga]:i.MIRRORED_REPEAT},Ee={[Ue]:i.NEAREST,[za]:i.NEAREST_MIPMAP_NEAREST,[Xc]:i.NEAREST_MIPMAP_LINEAR,[ln]:i.LINEAR,[xd]:i.LINEAR_MIPMAP_NEAREST,[vs]:i.LINEAR_MIPMAP_LINEAR},Ht={[Sd]:i.NEVER,[eh]:i.ALWAYS,[wd]:i.LESS,[Qc]:i.LEQUAL,[Td]:i.EQUAL,[th]:i.GEQUAL,[Ed]:i.GREATER,[Ad]:i.NOTEQUAL};function _e(D,S){let Y=S.magFilter,ut=S.minFilter;if(S.type===Un&&S.format!==ei&&S.format!==ri&&t.has("OES_texture_float_linear")===!1&&((Y!==Ue||ut!==Ue&&ut!==za)&&Qn("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),Y=Ue,ut=ut!==Ue&&ut!==ln&&S.mipmaps.length>0?za:Ue),i.texParameteri(D,i.TEXTURE_WRAP_S,$t[S.wrapS]),i.texParameteri(D,i.TEXTURE_WRAP_T,$t[S.wrapT]),(D===i.TEXTURE_3D||D===i.TEXTURE_2D_ARRAY)&&i.texParameteri(D,i.TEXTURE_WRAP_R,$t[S.wrapR]),i.texParameteri(D,i.TEXTURE_MAG_FILTER,Ee[Y]),i.texParameteri(D,i.TEXTURE_MIN_FILTER,Ee[ut]),S.compareFunction&&(i.texParameteri(D,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(D,i.TEXTURE_COMPARE_FUNC,Ht[S.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(S.magFilter===Ue||S.minFilter!==Xc&&S.minFilter!==vs||S.type===Un&&t.has("OES_texture_float_linear")===!1)return;if(S.anisotropy>1||s.get(S).__currentAnisotropy){let ct=t.get("EXT_texture_filter_anisotropic");i.texParameterf(D,ct.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(S.anisotropy,o.getMaxAnisotropy())),s.get(S).__currentAnisotropy=S.anisotropy}}}function be(D,S){let Y=!1;D.__webglInit===void 0&&(D.__webglInit=!0,S.addEventListener("dispose",z),w(S));let ut=S.source,ct=v.get(ut);ct===void 0&&(ct={},v.set(ut,ct));let yt=tt(S);if(yt!==D.__cacheKey){ct[yt]===void 0&&(ct[yt]={texture:i.createTexture(),usedTimes:0},c.memory.textures++,Y=!0),ct[yt].usedTimes++;let Tt=ct[D.__cacheKey];Tt!==void 0&&(ct[D.__cacheKey].usedTimes--,Tt.usedTimes===0&&nt(S)),D.__cacheKey=yt,D.__webglTexture=ct[yt].texture}return Y}function ae(D,S,Y){return Math.floor(Math.floor(D/Y)/S)}function Be(D,S,Y,ut){let yt=D.updateRanges;if(yt.length===0)e.texSubImage2D(i.TEXTURE_2D,0,0,0,S.width,S.height,Y,ut,S.data);else{yt.sort((Bt,U)=>Bt.start-U.start);let Tt=0;for(let Bt=1;Bt<yt.length;Bt++){let U=yt[Tt],st=yt[Bt],dt=U.start+U.count,mt=ae(st.start,S.width,4),Et=ae(U.start,S.width,4);st.start<=dt+1&&mt===Et&&ae(st.start+st.count-1,S.width,4)===mt?U.count=Math.max(U.count,st.start+st.count-U.start):(++Tt,yt[Tt]=st)}yt.length=Tt+1;let ot=e.getParameter(i.UNPACK_ROW_LENGTH),lt=e.getParameter(i.UNPACK_SKIP_PIXELS),bt=e.getParameter(i.UNPACK_SKIP_ROWS);e.pixelStorei(i.UNPACK_ROW_LENGTH,S.width);for(let Bt=0,U=yt.length;Bt<U;Bt++){let st=yt[Bt],dt=Math.floor(st.start/4),mt=Math.ceil(st.count/4),Et=dt%S.width,Ct=Math.floor(dt/S.width),Xt=mt,ft=1;e.pixelStorei(i.UNPACK_SKIP_PIXELS,Et),e.pixelStorei(i.UNPACK_SKIP_ROWS,Ct),e.texSubImage2D(i.TEXTURE_2D,0,Et,Ct,Xt,ft,Y,ut,S.data)}D.clearUpdateRanges(),e.pixelStorei(i.UNPACK_ROW_LENGTH,ot),e.pixelStorei(i.UNPACK_SKIP_PIXELS,lt),e.pixelStorei(i.UNPACK_SKIP_ROWS,bt)}}function Me(D,S,Y){let ut=i.TEXTURE_2D;(S.isDataArrayTexture||S.isCompressedArrayTexture)&&(ut=i.TEXTURE_2D_ARRAY),S.isData3DTexture&&(ut=i.TEXTURE_3D);let ct=be(D,S),yt=S.source;e.bindTexture(ut,D.__webglTexture,i.TEXTURE0+Y);let Tt=s.get(yt);if(yt.version!==Tt.__version||ct===!0){if(e.activeTexture(i.TEXTURE0+Y),(typeof ImageBitmap<"u"&&S.image instanceof ImageBitmap)===!1){let ft=de.getPrimaries(de.workingColorSpace),ee=S.colorSpace===Ci?null:de.getPrimaries(S.colorSpace),Nt=S.colorSpace===Ci||ft===ee?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,S.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Nt)}e.pixelStorei(i.UNPACK_ALIGNMENT,S.unpackAlignment);let lt=I(S.image,!1,o.maxTextureSize);lt=Wt(S,lt);let bt=a.convert(S.format,S.colorSpace),Bt=a.convert(S.type),U=C(S.internalFormat,bt,Bt,S.normalized,S.colorSpace,S.isVideoTexture);_e(ut,S);let st,dt=S.mipmaps,mt=S.isVideoTexture!==!0,Et=Tt.__version===void 0||ct===!0,Ct=yt.dataReady,Xt=P(S,lt);if(S.isDepthTexture)U=x(S.format===ri,S.type),Et&&(mt?e.texStorage2D(i.TEXTURE_2D,1,U,lt.width,lt.height):e.texImage2D(i.TEXTURE_2D,0,U,lt.width,lt.height,0,bt,Bt,null));else if(S.isDataTexture)if(dt.length>0){mt&&Et&&e.texStorage2D(i.TEXTURE_2D,Xt,U,dt[0].width,dt[0].height);for(let ft=0,ee=dt.length;ft<ee;ft++)st=dt[ft],mt?Ct&&e.texSubImage2D(i.TEXTURE_2D,ft,0,0,st.width,st.height,bt,Bt,st.data):e.texImage2D(i.TEXTURE_2D,ft,U,st.width,st.height,0,bt,Bt,st.data);S.generateMipmaps=!1}else mt?(Et&&e.texStorage2D(i.TEXTURE_2D,Xt,U,lt.width,lt.height),Ct&&Be(S,lt,bt,Bt)):e.texImage2D(i.TEXTURE_2D,0,U,lt.width,lt.height,0,bt,Bt,lt.data);else if(S.isCompressedTexture)if(S.isCompressedArrayTexture){mt&&Et&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Xt,U,dt[0].width,dt[0].height,lt.depth);for(let ft=0,ee=dt.length;ft<ee;ft++)if(st=dt[ft],S.format!==qn)if(bt!==null)if(mt){if(Ct)if(S.layerUpdates.size>0){let Nt=hh(st.width,st.height,S.format,S.type);for(let rt of S.layerUpdates){let ne=st.data.subarray(rt*Nt/st.data.BYTES_PER_ELEMENT,(rt+1)*Nt/st.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ft,0,0,rt,st.width,st.height,1,bt,ne)}}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ft,0,0,0,st.width,st.height,lt.depth,bt,st.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,ft,U,st.width,st.height,lt.depth,0,st.data,0,0);else Jt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else mt?Ct&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,ft,0,0,0,st.width,st.height,lt.depth,bt,Bt,st.data):e.texImage3D(i.TEXTURE_2D_ARRAY,ft,U,st.width,st.height,lt.depth,0,bt,Bt,st.data);S.layerUpdates.size>0&&S.clearLayerUpdates()}else{mt&&Et&&e.texStorage2D(i.TEXTURE_2D,Xt,U,dt[0].width,dt[0].height);for(let ft=0,ee=dt.length;ft<ee;ft++)st=dt[ft],S.format!==qn?bt!==null?mt?Ct&&e.compressedTexSubImage2D(i.TEXTURE_2D,ft,0,0,st.width,st.height,bt,st.data):e.compressedTexImage2D(i.TEXTURE_2D,ft,U,st.width,st.height,0,st.data):Jt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):mt?Ct&&e.texSubImage2D(i.TEXTURE_2D,ft,0,0,st.width,st.height,bt,Bt,st.data):e.texImage2D(i.TEXTURE_2D,ft,U,st.width,st.height,0,bt,Bt,st.data)}else if(S.isDataArrayTexture)if(mt){if(Et&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Xt,U,lt.width,lt.height,lt.depth),Ct)if(S.layerUpdates.size>0){let ft=hh(lt.width,lt.height,S.format,S.type);for(let ee of S.layerUpdates){let Nt=lt.data.subarray(ee*ft/lt.data.BYTES_PER_ELEMENT,(ee+1)*ft/lt.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,ee,lt.width,lt.height,1,bt,Bt,Nt)}S.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,lt.width,lt.height,lt.depth,bt,Bt,lt.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,U,lt.width,lt.height,lt.depth,0,bt,Bt,lt.data);else if(S.isData3DTexture)mt?(Et&&e.texStorage3D(i.TEXTURE_3D,Xt,U,lt.width,lt.height,lt.depth),Ct&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,lt.width,lt.height,lt.depth,bt,Bt,lt.data)):e.texImage3D(i.TEXTURE_3D,0,U,lt.width,lt.height,lt.depth,0,bt,Bt,lt.data);else if(S.isFramebufferTexture){if(Et)if(mt)e.texStorage2D(i.TEXTURE_2D,Xt,U,lt.width,lt.height);else{let ft=lt.width,ee=lt.height;for(let Nt=0;Nt<Xt;Nt++)e.texImage2D(i.TEXTURE_2D,Nt,U,ft,ee,0,bt,Bt,null),ft>>=1,ee>>=1}}else if(S.isHTMLTexture){if(typeof i.texElementSubImage2D=="function"){let ft=i.canvas;if(ft.getAttribute("content")!=="drawable"&&ft.setAttribute("content","drawable"),lt.hasAttribute("drawable")||lt.setAttribute("drawable",""),lt.parentNode!==ft){ft.appendChild(lt),_.add(S),ft.onpaint=ne=>{let Ne=ne.changedElements;for(let mn of _)Ne.includes(mn.image)&&(mn.needsUpdate=!0)},ft.requestPaint();return}let ee;try{ee=ft.getElementImageDefaultSize(lt)}catch(ne){if(ne.name!=="InvalidStateError")throw ne;ft.requestPaint();return}let Nt=Math.ceil(ee.width),rt=Math.ceil(ee.height);if(Nt===0||rt===0)return;(Et||D.__width!==Nt||D.__height!==rt)&&(e.texImage2D(i.TEXTURE_2D,0,i.RGBA8,Nt,rt,0,i.RGBA,i.UNSIGNED_BYTE,null),D.__width=Nt,D.__height=rt),i.texElementSubImage2D(i.TEXTURE_2D,0,0,0,lt,{width:Nt,height:rt}),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(dt.length>0){if(mt&&Et){let ft=Kt(dt[0]);e.texStorage2D(i.TEXTURE_2D,Xt,U,ft.width,ft.height)}for(let ft=0,ee=dt.length;ft<ee;ft++)st=dt[ft],mt?Ct&&e.texSubImage2D(i.TEXTURE_2D,ft,0,0,bt,Bt,st):e.texImage2D(i.TEXTURE_2D,ft,U,bt,Bt,st);S.generateMipmaps=!1}else if(mt){if(Et){let ft=Kt(lt);e.texStorage2D(i.TEXTURE_2D,Xt,U,ft.width,ft.height)}Ct&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,bt,Bt,lt)}else e.texImage2D(i.TEXTURE_2D,0,U,bt,Bt,lt);F(S)&&S.mipmapsAutoUpdate===!0&&N(ut),Tt.__version=yt.version,S.onUpdate&&S.onUpdate(S)}D.__version=S.version}function dn(D,S,Y){if(S.image.length!==6)return;let ut=be(D,S),ct=S.source;e.bindTexture(i.TEXTURE_CUBE_MAP,D.__webglTexture,i.TEXTURE0+Y);let yt=s.get(ct);if(ct.version!==yt.__version||ut===!0){e.activeTexture(i.TEXTURE0+Y);let Tt=de.getPrimaries(de.workingColorSpace),ot=S.colorSpace===Ci?null:de.getPrimaries(S.colorSpace),lt=S.colorSpace===Ci||Tt===ot?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,S.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),e.pixelStorei(i.UNPACK_ALIGNMENT,S.unpackAlignment),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,lt);let bt=S.isCompressedTexture||S.image[0].isCompressedTexture,Bt=S.image[0]&&S.image[0].isDataTexture,U=[];for(let rt=0;rt<6;rt++)!bt&&!Bt?U[rt]=I(S.image[rt],!0,o.maxCubemapSize):U[rt]=Bt?S.image[rt].image:S.image[rt],U[rt]=Wt(S,U[rt]);let st=U[0],dt=a.convert(S.format,S.colorSpace),mt=a.convert(S.type),Et=C(S.internalFormat,dt,mt,S.normalized,S.colorSpace),Ct=S.isVideoTexture!==!0,Xt=yt.__version===void 0||ut===!0,ft=ct.dataReady,ee=P(S,st);_e(i.TEXTURE_CUBE_MAP,S);let Nt;if(S.isDepthTexture){if(Et=x(S.format===ri,S.type),Xt)if(Ct)e.texStorage2D(i.TEXTURE_CUBE_MAP,1,Et,st.width,st.height);else for(let rt=0;rt<6;rt++)e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+rt,0,Et,st.width,st.height,0,dt,mt,null)}else if(bt){Ct&&Xt&&e.texStorage2D(i.TEXTURE_CUBE_MAP,ee,Et,st.width,st.height);for(let rt=0;rt<6;rt++){Nt=U[rt].mipmaps;for(let ne=0;ne<Nt.length;ne++){let Ne=Nt[ne];S.format!==qn?dt!==null?Ct?ft&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+rt,ne,0,0,Ne.width,Ne.height,dt,Ne.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+rt,ne,Et,Ne.width,Ne.height,0,Ne.data):Jt("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Ct?ft&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+rt,ne,0,0,Ne.width,Ne.height,dt,mt,Ne.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+rt,ne,Et,Ne.width,Ne.height,0,dt,mt,Ne.data)}}}else{if(Nt=S.mipmaps,Ct&&Xt){Nt.length>0&&ee++;let rt=Kt(U[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,ee,Et,rt.width,rt.height)}for(let rt=0;rt<6;rt++)if(Bt){Ct?ft&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+rt,0,0,0,U[rt].width,U[rt].height,dt,mt,U[rt].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+rt,0,Et,U[rt].width,U[rt].height,0,dt,mt,U[rt].data);for(let ne=0;ne<Nt.length;ne++){let mn=Nt[ne].image[rt].image;Ct?ft&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+rt,ne+1,0,0,mn.width,mn.height,dt,mt,mn.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+rt,ne+1,Et,mn.width,mn.height,0,dt,mt,mn.data)}}else{Ct?ft&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+rt,0,0,0,dt,mt,U[rt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+rt,0,Et,dt,mt,U[rt]);for(let ne=0;ne<Nt.length;ne++){let Ne=Nt[ne];Ct?ft&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+rt,ne+1,0,0,dt,mt,Ne.image[rt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+rt,ne+1,Et,dt,mt,Ne.image[rt])}}}F(S)&&S.mipmapsAutoUpdate===!0&&N(i.TEXTURE_CUBE_MAP),yt.__version=ct.version,S.onUpdate&&S.onUpdate(S)}D.__version=S.version}function Se(D,S,Y,ut,ct,yt){let Tt=a.convert(Y.format,Y.colorSpace),ot=a.convert(Y.type),lt=C(Y.internalFormat,Tt,ot,Y.normalized,Y.colorSpace),bt=s.get(S),Bt=s.get(Y);if(Bt.__renderTarget=S,!bt.__hasExternalTextures){let U=Math.max(1,S.width>>yt),st=Math.max(1,S.height>>yt);ct===i.TEXTURE_3D||ct===i.TEXTURE_2D_ARRAY?e.texImage3D(ct,yt,lt,U,st,S.depth,0,Tt,ot,null):e.texImage2D(ct,yt,lt,U,st,0,Tt,ot,null)}e.bindFramebuffer(i.FRAMEBUFFER,D),wt(S)?h.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ut,ct,Bt.__webglTexture,0,Ae(S)):(ct===i.TEXTURE_2D||ct>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&ct<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,ut,ct,Bt.__webglTexture,yt),e.bindFramebuffer(i.FRAMEBUFFER,null)}function nn(D,S,Y){if(i.bindRenderbuffer(i.RENDERBUFFER,D),S.depthBuffer){let ut=S.depthTexture,ct=ut&&ut.isDepthTexture?ut.type:null,yt=x(S.stencilBuffer,ct),Tt=S.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;wt(S)?h.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Ae(S),yt,S.width,S.height):Y?i.renderbufferStorageMultisample(i.RENDERBUFFER,Ae(S),yt,S.width,S.height):i.renderbufferStorage(i.RENDERBUFFER,yt,S.width,S.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Tt,i.RENDERBUFFER,D)}else{let ut=S.textures;for(let ct=0;ct<ut.length;ct++){let yt=ut[ct],Tt=a.convert(yt.format,yt.colorSpace),ot=a.convert(yt.type),lt=C(yt.internalFormat,Tt,ot,yt.normalized,yt.colorSpace);wt(S)?h.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Ae(S),lt,S.width,S.height):Y?i.renderbufferStorageMultisample(i.RENDERBUFFER,Ae(S),lt,S.width,S.height):i.renderbufferStorage(i.RENDERBUFFER,lt,S.width,S.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function He(D,S,Y){let ut=S.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(i.FRAMEBUFFER,D),!(S.depthTexture&&S.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let ct=s.get(S.depthTexture);ct.__renderTarget=S;let yt=ut?S.depthTexture.image[0]:S.depthTexture.image;(!ct.__webglTexture||yt.width!==S.width||yt.height!==S.height)&&(yt.width=S.width,yt.height=S.height,S.depthTexture.needsUpdate=!0),ut?At(S.depthTexture,0):St(S.depthTexture,0);let Tt=ct.__webglTexture,ot=Ae(S),lt=ut?i.TEXTURE_CUBE_MAP_POSITIVE_X+Y:i.TEXTURE_2D,bt=S.depthTexture.format===ri?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(S.depthTexture.format===ei)wt(S)?h.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,bt,lt,Tt,0,ot):i.framebufferTexture2D(i.FRAMEBUFFER,bt,lt,Tt,0);else if(S.depthTexture.format===ri)wt(S)?h.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,bt,lt,Tt,0,ot):i.framebufferTexture2D(i.FRAMEBUFFER,bt,lt,Tt,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function $e(D){let S=s.get(D),Y=D.isWebGLCubeRenderTarget===!0;if(S.__boundDepthTexture!==D.depthTexture){let ut=D.depthTexture;if(S.__depthDisposeCallback&&S.__depthDisposeCallback(),ut){let ct=()=>{delete S.__boundDepthTexture,delete S.__depthDisposeCallback,ut.removeEventListener("dispose",ct)};ut.addEventListener("dispose",ct),S.__depthDisposeCallback=ct}S.__boundDepthTexture=ut}if(D.depthTexture&&!S.__autoAllocateDepthBuffer)if(Y)for(let ut=0;ut<6;ut++)He(S.__webglFramebuffer[ut],D,ut);else D.texture.mipmaps.length>0?He(S.__webglFramebuffer[0],D,0):He(S.__webglFramebuffer,D,0);else if(Y){S.__webglDepthbuffer=[];for(let ut=0;ut<6;ut++)if(e.bindFramebuffer(i.FRAMEBUFFER,S.__webglFramebuffer[ut]),S.__webglDepthbuffer[ut]===void 0)S.__webglDepthbuffer[ut]=i.createRenderbuffer(),nn(S.__webglDepthbuffer[ut],D,!1);else{let ct=D.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,yt=S.__webglDepthbuffer[ut];i.bindRenderbuffer(i.RENDERBUFFER,yt),i.framebufferRenderbuffer(i.FRAMEBUFFER,ct,i.RENDERBUFFER,yt)}}else if(D.texture.mipmaps.length>0?e.bindFramebuffer(i.FRAMEBUFFER,S.__webglFramebuffer[0]):e.bindFramebuffer(i.FRAMEBUFFER,S.__webglFramebuffer),S.__webglDepthbuffer===void 0)S.__webglDepthbuffer=i.createRenderbuffer(),nn(S.__webglDepthbuffer,D,!1);else{let ct=D.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,yt=S.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,yt),i.framebufferRenderbuffer(i.FRAMEBUFFER,ct,i.RENDERBUFFER,yt)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function fn(D,S,Y){let ut=s.get(D);S!==void 0&&Se(ut.__webglFramebuffer,D,D.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),Y!==void 0&&$e(D)}function pn(D){let S=D.texture,Y=s.get(D),ut=s.get(S);D.addEventListener("dispose",X),w(D);let ct=D.textures,yt=D.isWebGLCubeRenderTarget===!0,Tt=ct.length>1;if(Tt||(ut.__webglTexture===void 0&&(ut.__webglTexture=i.createTexture()),ut.__version=S.version,c.memory.textures++),yt){Y.__webglFramebuffer=[];for(let ot=0;ot<6;ot++)if(S.mipmaps.length>0){Y.__webglFramebuffer[ot]=[];for(let lt=0;lt<S.mipmaps.length;lt++)Y.__webglFramebuffer[ot][lt]=i.createFramebuffer()}else Y.__webglFramebuffer[ot]=i.createFramebuffer()}else{if(S.mipmaps.length>0){Y.__webglFramebuffer=[];for(let ot=0;ot<S.mipmaps.length;ot++)Y.__webglFramebuffer[ot]=i.createFramebuffer()}else Y.__webglFramebuffer=i.createFramebuffer();if(Tt)for(let ot=0,lt=ct.length;ot<lt;ot++){let bt=s.get(ct[ot]);bt.__webglTexture===void 0&&(bt.__webglTexture=i.createTexture(),c.memory.textures++)}if(D.samples>0&&wt(D)===!1){Y.__webglMultisampledFramebuffer=i.createFramebuffer(),Y.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,Y.__webglMultisampledFramebuffer);for(let ot=0;ot<ct.length;ot++){let lt=ct[ot];Y.__webglColorRenderbuffer[ot]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,Y.__webglColorRenderbuffer[ot]);let bt=a.convert(lt.format,lt.colorSpace),Bt=a.convert(lt.type),U=C(lt.internalFormat,bt,Bt,lt.normalized,lt.colorSpace,D.isXRRenderTarget===!0),st=Ae(D);i.renderbufferStorageMultisample(i.RENDERBUFFER,st,U,D.width,D.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ot,i.RENDERBUFFER,Y.__webglColorRenderbuffer[ot])}i.bindRenderbuffer(i.RENDERBUFFER,null),D.depthBuffer&&(Y.__webglDepthRenderbuffer=i.createRenderbuffer(),nn(Y.__webglDepthRenderbuffer,D,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(yt){e.bindTexture(i.TEXTURE_CUBE_MAP,ut.__webglTexture),_e(i.TEXTURE_CUBE_MAP,S);for(let ot=0;ot<6;ot++)if(S.mipmaps.length>0)for(let lt=0;lt<S.mipmaps.length;lt++)Se(Y.__webglFramebuffer[ot][lt],D,S,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ot,lt);else Se(Y.__webglFramebuffer[ot],D,S,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ot,0);F(S)?N(i.TEXTURE_CUBE_MAP):S.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,S.mipmaps.length-1),e.unbindTexture()}else if(Tt){for(let ot=0,lt=ct.length;ot<lt;ot++){let bt=ct[ot],Bt=s.get(bt),U=i.TEXTURE_2D;(D.isWebGL3DRenderTarget||D.isWebGLArrayRenderTarget)&&(U=D.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(U,Bt.__webglTexture),_e(U,bt),Se(Y.__webglFramebuffer,D,bt,i.COLOR_ATTACHMENT0+ot,U,0),F(bt)&&N(U)}e.unbindTexture()}else{let ot=i.TEXTURE_2D;if((D.isWebGL3DRenderTarget||D.isWebGLArrayRenderTarget)&&(ot=D.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(ot,ut.__webglTexture),_e(ot,S),S.mipmaps.length>0)for(let lt=0;lt<S.mipmaps.length;lt++)Se(Y.__webglFramebuffer[lt],D,S,i.COLOR_ATTACHMENT0,ot,lt);else Se(Y.__webglFramebuffer,D,S,i.COLOR_ATTACHMENT0,ot,0);F(S)?N(ot):S.mipmaps.length>0&&i.texParameteri(ot,i.TEXTURE_MAX_LEVEL,S.mipmaps.length-1),e.unbindTexture()}D.depthBuffer&&$e(D)}function V(D){let S=D.textures;for(let Y=0,ut=S.length;Y<ut;Y++){let ct=S[Y];if(F(ct)&&ct.mipmapsAutoUpdate===!0){let yt=O(D),Tt=s.get(ct).__webglTexture;e.bindTexture(yt,Tt),N(yt),e.unbindTexture()}}}let sn=[];function we(D){if(D.samples>0){if(wt(D)===!1){let S=D.textures,Y=D.width,ut=D.height,ct=i.COLOR_BUFFER_BIT,yt=D.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Tt=s.get(D),ot=S.length>1;if(ot)for(let bt=0;bt<S.length;bt++)e.bindFramebuffer(i.FRAMEBUFFER,Tt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+bt,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,Tt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+bt,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,Tt.__webglMultisampledFramebuffer),D.texture.mipmaps.length>0?e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Tt.__webglFramebuffer[0]):e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Tt.__webglFramebuffer);for(let bt=0;bt<S.length;bt++){if(D.resolveDepthBuffer&&(D.depthBuffer&&(ct|=i.DEPTH_BUFFER_BIT),D.stencilBuffer&&D.resolveStencilBuffer&&(ct|=i.STENCIL_BUFFER_BIT)),ot){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Tt.__webglColorRenderbuffer[bt]);let Bt=s.get(S[bt]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,Bt,0)}i.blitFramebuffer(0,0,Y,ut,0,0,Y,ut,ct,i.NEAREST),d===!0&&(sn.length=0,sn.push(i.COLOR_ATTACHMENT0+bt),D.depthBuffer&&D.storeMultisampledDepthBuffer===!1&&sn.push(yt),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,sn))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),ot)for(let bt=0;bt<S.length;bt++){e.bindFramebuffer(i.FRAMEBUFFER,Tt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+bt,i.RENDERBUFFER,Tt.__webglColorRenderbuffer[bt]);let Bt=s.get(S[bt]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,Tt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+bt,i.TEXTURE_2D,Bt,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Tt.__webglMultisampledFramebuffer)}else if(D.depthBuffer&&D.storeMultisampledDepthBuffer===!1&&d){let S=D.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[S])}}}function Ae(D){return Math.min(o.maxSamples,D.samples)}function wt(D){let S=s.get(D);return D.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&S.__useRenderToTexture!==!1}function Fe(D){let S=c.render.frame;p.get(D)!==S&&(p.set(D,S),D.update())}function Wt(D,S){let Y=D.colorSpace,ut=D.format,ct=D.type;return D.isCompressedTexture===!0||D.isVideoTexture===!0||Y!==Ir&&Y!==Ci&&(de.getTransfer(Y)===xe?(ut!==qn||ct!==yn)&&Jt("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Yt("WebGLTextures: Unsupported texture color space:",Y)),S}function Kt(D){return typeof HTMLImageElement<"u"&&D instanceof HTMLImageElement?(f.width=D.naturalWidth||D.width,f.height=D.naturalHeight||D.height):typeof VideoFrame<"u"&&D instanceof VideoFrame?(f.width=D.displayWidth,f.height=D.displayHeight):(f.width=D.width,f.height=D.height),f}this.allocateTextureUnit=Dt,this.resetTextureUnits=at,this.getTextureUnits=_t,this.setTextureUnits=gt,this.setTexture2D=St,this.setTexture2DArray=It,this.setTexture3D=kt,this.setTextureCube=At,this.rebindTextures=fn,this.setupRenderTarget=pn,this.updateRenderTargetMipmap=V,this.updateMultisampleRenderTarget=we,this.setupDepthRenderbuffer=$e,this.setupFrameBufferTexture=Se,this.useMultisampledRTT=wt,this.dispose=J}function Lx(i,t){function e(s,o=Ci){let a,c=de.getTransfer(o);if(s===yn)return i.UNSIGNED_BYTE;if(s===Ha)return i.UNSIGNED_SHORT_4_4_4_4;if(s===Ga)return i.UNSIGNED_SHORT_5_5_5_1;if(s===Yc)return i.UNSIGNED_INT_5_9_9_9_REV;if(s===Jc)return i.UNSIGNED_INT_10F_11F_11F_REV;if(s===Zc)return i.BYTE;if(s===qc)return i.SHORT;if(s===tr)return i.UNSIGNED_SHORT;if(s===ka)return i.INT;if(s===Xn)return i.UNSIGNED_INT;if(s===Un)return i.FLOAT;if(s===Zn)return i.HALF_FLOAT;if(s===Kc)return i.ALPHA;if(s===jc)return i.RGB;if(s===qn)return i.RGBA;if(s===ei)return i.DEPTH_COMPONENT;if(s===ri)return i.DEPTH_STENCIL;if(s===$c)return i.RED;if(s===Va)return i.RED_INTEGER;if(s===Ji)return i.RG;if(s===Wa)return i.RG_INTEGER;if(s===Xa)return i.RGBA_INTEGER;if(s===eo||s===no||s===io||s===so)if(c===xe)if(a=t.get("WEBGL_compressed_texture_s3tc_srgb"),a!==null){if(s===eo)return a.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(s===no)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(s===io)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(s===so)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(a=t.get("WEBGL_compressed_texture_s3tc"),a!==null){if(s===eo)return a.COMPRESSED_RGB_S3TC_DXT1_EXT;if(s===no)return a.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(s===io)return a.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(s===so)return a.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(s===Za||s===qa||s===Ya||s===Ja)if(a=t.get("WEBGL_compressed_texture_pvrtc"),a!==null){if(s===Za)return a.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(s===qa)return a.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(s===Ya)return a.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(s===Ja)return a.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(s===Ka||s===ja||s===$a||s===Qa||s===tl||s===ro||s===el)if(a=t.get("WEBGL_compressed_texture_etc"),a!==null){if(s===Ka||s===ja)return c===xe?a.COMPRESSED_SRGB8_ETC2:a.COMPRESSED_RGB8_ETC2;if(s===$a)return c===xe?a.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:a.COMPRESSED_RGBA8_ETC2_EAC;if(s===Qa)return a.COMPRESSED_R11_EAC;if(s===tl)return a.COMPRESSED_SIGNED_R11_EAC;if(s===ro)return a.COMPRESSED_RG11_EAC;if(s===el)return a.COMPRESSED_SIGNED_RG11_EAC}else return null;if(s===nl||s===il||s===sl||s===rl||s===ol||s===al||s===ll||s===cl||s===hl||s===ul||s===dl||s===fl||s===pl||s===ml)if(a=t.get("WEBGL_compressed_texture_astc"),a!==null){if(s===nl)return c===xe?a.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:a.COMPRESSED_RGBA_ASTC_4x4_KHR;if(s===il)return c===xe?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:a.COMPRESSED_RGBA_ASTC_5x4_KHR;if(s===sl)return c===xe?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:a.COMPRESSED_RGBA_ASTC_5x5_KHR;if(s===rl)return c===xe?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:a.COMPRESSED_RGBA_ASTC_6x5_KHR;if(s===ol)return c===xe?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:a.COMPRESSED_RGBA_ASTC_6x6_KHR;if(s===al)return c===xe?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:a.COMPRESSED_RGBA_ASTC_8x5_KHR;if(s===ll)return c===xe?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:a.COMPRESSED_RGBA_ASTC_8x6_KHR;if(s===cl)return c===xe?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:a.COMPRESSED_RGBA_ASTC_8x8_KHR;if(s===hl)return c===xe?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:a.COMPRESSED_RGBA_ASTC_10x5_KHR;if(s===ul)return c===xe?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:a.COMPRESSED_RGBA_ASTC_10x6_KHR;if(s===dl)return c===xe?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:a.COMPRESSED_RGBA_ASTC_10x8_KHR;if(s===fl)return c===xe?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:a.COMPRESSED_RGBA_ASTC_10x10_KHR;if(s===pl)return c===xe?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:a.COMPRESSED_RGBA_ASTC_12x10_KHR;if(s===ml)return c===xe?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:a.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(s===gl||s===_l||s===vl)if(a=t.get("EXT_texture_compression_bptc"),a!==null){if(s===gl)return c===xe?a.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:a.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(s===_l)return a.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(s===vl)return a.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(s===xl||s===yl||s===oo||s===bl)if(a=t.get("EXT_texture_compression_rgtc"),a!==null){if(s===xl)return a.COMPRESSED_RED_RGTC1_EXT;if(s===yl)return a.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(s===oo)return a.COMPRESSED_RED_GREEN_RGTC2_EXT;if(s===bl)return a.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return s===xs?i.UNSIGNED_INT_24_8:i[s]!==void 0?i[s]:null}return{convert:e}}var Ix=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Dx=`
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

}`,yh=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let s=new Wr(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=s}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,s=new ni({vertexShader:Ix,fragmentShader:Dx,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new xn(new Hi(20,20),s)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},bh=class extends Wn{constructor(t,e){super();let s=this,o=null,a=1,c=null,h="local-floor",d=1,f=null,p=null,_=null,g=null,v=null,M=null,R=typeof XRWebGLBinding<"u",b=new yh,y={},I=e.getContextAttributes(),F=null,N=null,O=[],C=[],x=new Zt,P=null,w=null,A=new an;A.viewport=new Pe;let z=new an;z.viewport=new Pe;let X=[A,z],k=new Ba,G=null,J=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(tt){let St=O[tt];return St===void 0&&(St=new qs,O[tt]=St),St.getTargetRaySpace()},this.getControllerGrip=function(tt){let St=O[tt];return St===void 0&&(St=new qs,O[tt]=St),St.getGripSpace()},this.getHand=function(tt){let St=O[tt];return St===void 0&&(St=new qs,O[tt]=St),St.getHandSpace()};function q(tt){let St=C.indexOf(tt.inputSource);if(St===-1)return;let It=O[St];It!==void 0&&(It.update(tt.inputSource,tt.frame,f||c),It.dispatchEvent({type:tt.type,data:tt.inputSource}))}function nt(){o.removeEventListener("select",q),o.removeEventListener("selectstart",q),o.removeEventListener("selectend",q),o.removeEventListener("squeeze",q),o.removeEventListener("squeezestart",q),o.removeEventListener("squeezeend",q),o.removeEventListener("end",nt),o.removeEventListener("inputsourceschange",Q);for(let tt=0;tt<O.length;tt++){let St=C[tt];St!==null&&(C[tt]=null,O[tt].disconnect(St))}G=null,J=null,b.reset();for(let tt in y)delete y[tt];if(t.setRenderTarget(F),v=null,g=null,_=null,o=null,N=null,Dt.stop(),s.isPresenting=!1,t.setPixelRatio(P),t.setSize(x.width,x.height,!1),w!==null){let tt=w.camera;tt.fov=w.fov,tt.zoom=w.zoom,tt.updateProjectionMatrix(),w=null}s.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(tt){a=tt,s.isPresenting===!0&&Jt("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(tt){h=tt,s.isPresenting===!0&&Jt("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return f||c},this.setReferenceSpace=function(tt){f=tt},this.getBaseLayer=function(){return g!==null?g:v},this.getBinding=function(){return _===null&&R&&(_=new XRWebGLBinding(o,e)),_},this.getFrame=function(){return M},this.getSession=function(){return o},this.setSession=async function(tt){if(o=tt,o!==null){if(F=t.getRenderTarget(),o.addEventListener("select",q),o.addEventListener("selectstart",q),o.addEventListener("selectend",q),o.addEventListener("squeeze",q),o.addEventListener("squeezestart",q),o.addEventListener("squeezeend",q),o.addEventListener("end",nt),o.addEventListener("inputsourceschange",Q),I.xrCompatible!==!0&&await e.makeXRCompatible(),P=t.getPixelRatio(),t.getSize(x),R&&"createProjectionLayer"in XRWebGLBinding.prototype){let It=null,kt=null,At=null;I.depth&&(At=I.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,It=I.stencil?ri:ei,kt=I.stencil?xs:Xn);let $t={colorFormat:e.RGBA8,depthFormat:At,scaleFactor:a};_=this.getBinding(),g=_.createProjectionLayer($t),o.updateRenderState({layers:[g]}),t.setPixelRatio(1),t.setSize(g.textureWidth,g.textureHeight,!1),N=new Pn(g.textureWidth,g.textureHeight,{format:qn,type:yn,depthTexture:new Ti(g.textureWidth,g.textureHeight,kt,void 0,void 0,void 0,void 0,void 0,void 0,It),stencilBuffer:I.stencil,colorSpace:t.outputColorSpace,samples:I.antialias?4:0,resolveDepthBuffer:g.ignoreDepthValues===!1,resolveStencilBuffer:g.ignoreDepthValues===!1,storeMultisampledDepthBuffer:g.ignoreDepthValues===!1,storeMultisampledStencilBuffer:g.ignoreDepthValues===!1})}else{let It={antialias:I.antialias,alpha:!0,depth:I.depth,stencil:I.stencil,framebufferScaleFactor:a};v=new XRWebGLLayer(o,e,It),o.updateRenderState({baseLayer:v}),t.setPixelRatio(1),t.setSize(v.framebufferWidth,v.framebufferHeight,!1),N=new Pn(v.framebufferWidth,v.framebufferHeight,{format:qn,type:yn,colorSpace:t.outputColorSpace,stencilBuffer:I.stencil,resolveDepthBuffer:v.ignoreDepthValues===!1,resolveStencilBuffer:v.ignoreDepthValues===!1,storeMultisampledDepthBuffer:v.ignoreDepthValues===!1,storeMultisampledStencilBuffer:v.ignoreDepthValues===!1})}N.isXRRenderTarget=!0,this.setFoveation(d),f=null,c=await o.requestReferenceSpace(h),Dt.setContext(o),Dt.start(),s.isPresenting=!0,s.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(o!==null)return o.environmentBlendMode},this.getDepthTexture=function(){return b.getDepthTexture()};function Q(tt){for(let St=0;St<tt.removed.length;St++){let It=tt.removed[St],kt=C.indexOf(It);kt>=0&&(C[kt]=null,O[kt].disconnect(It))}for(let St=0;St<tt.added.length;St++){let It=tt.added[St],kt=C.indexOf(It);if(kt===-1){for(let $t=0;$t<O.length;$t++)if($t>=C.length){C.push(It),kt=$t;break}else if(C[$t]===null){C[$t]=It,kt=$t;break}if(kt===-1)break}let At=O[kt];At&&At.connect(It)}}function $(tt,St){St===null?tt.matrixWorld.copy(tt.matrix):tt.matrixWorld.multiplyMatrices(St.matrixWorld,tt.matrix),tt.matrixWorldInverse.copy(tt.matrixWorld).invert()}this.updateCamera=function(tt){if(o===null)return;let St=tt.near,It=tt.far;b.texture!==null&&(b.depthNear>0&&(St=b.depthNear),b.depthFar>0&&(It=b.depthFar)),k.near=z.near=A.near=St,k.far=z.far=A.far=It,(G!==k.near||J!==k.far)&&(o.updateRenderState({depthNear:k.near,depthFar:k.far}),G=k.near,J=k.far),k.layers.mask=tt.layers.mask|6,A.layers.mask=k.layers.mask&-5,z.layers.mask=k.layers.mask&-3;let kt=tt.parent,At=k.cameras;$(k,kt);for(let $t=0;$t<At.length;$t++)$(At[$t],kt);k.projectionMatrix.copy(A.projectionMatrix),k.projectionMatrixInverse.copy(A.projectionMatrixInverse),w===null&&tt.isPerspectiveCamera&&(w={camera:tt,fov:tt.fov,zoom:tt.zoom}),at(tt,k,kt)};function at(tt,St,It){It===null?tt.matrix.copy(St.matrixWorld):(tt.matrix.copy(It.matrixWorld),tt.matrix.invert(),tt.matrix.multiply(St.matrixWorld)),tt.matrix.decompose(tt.position,tt.quaternion,tt.scale),tt.updateMatrixWorld(!0),tt.projectionMatrix.copy(St.projectionMatrix),tt.projectionMatrixInverse.copy(St.projectionMatrixInverse),tt.isPerspectiveCamera&&(tt.fov=Xs*2*Math.atan(1/tt.projectionMatrix.elements[5]),tt.zoom=1)}this.getCamera=function(){return k},this.getFoveation=function(){if(!(g===null&&v===null))return d},this.setFoveation=function(tt){d=tt,g!==null&&(g.fixedFoveation=tt),v!==null&&v.fixedFoveation!==void 0&&(v.fixedFoveation=tt)},this.hasDepthSensing=function(){return b.texture!==null},this.getDepthSensingMesh=function(){return b.getMesh(k)},this.getCameraTexture=function(tt){return y[tt]};let _t=null;function gt(tt,St){if(p=St.getViewerPose(f||c),M=St,p!==null){let It=p.views;v!==null&&(t.setRenderTargetFramebuffer(N,v.framebuffer),t.setRenderTarget(N));let kt=!1;It.length!==k.cameras.length&&(k.cameras.length=0,kt=!0);for(let Ht=0;Ht<It.length;Ht++){let _e=It[Ht],be=null;if(v!==null)be=v.getViewport(_e);else{let Be=_.getViewSubImage(g,_e);be=Be.viewport,Ht===0&&(t.setRenderTargetTextures(N,Be.colorTexture,Be.depthStencilTexture),t.setRenderTarget(N))}let ae=X[Ht];ae===void 0&&(ae=new an,ae.layers.enable(Ht),ae.viewport=new Pe,X[Ht]=ae),ae.matrix.fromArray(_e.transform.matrix),ae.matrix.decompose(ae.position,ae.quaternion,ae.scale),ae.projectionMatrix.fromArray(_e.projectionMatrix),ae.projectionMatrixInverse.copy(ae.projectionMatrix).invert(),ae.viewport.set(be.x,be.y,be.width,be.height),Ht===0&&(k.matrix.copy(ae.matrix),k.matrix.decompose(k.position,k.quaternion,k.scale)),kt===!0&&k.cameras.push(ae)}let At=o.enabledFeatures;if(At&&At.includes("depth-sensing")&&o.depthUsage=="gpu-optimized"&&R){_=s.getBinding();let Ht=_.getDepthInformation(It[0]);Ht&&Ht.isValid&&Ht.texture&&b.init(Ht,o.renderState)}if(At&&At.includes("camera-access")&&R){t.state.unbindTexture(),_=s.getBinding();for(let Ht=0;Ht<It.length;Ht++){let _e=It[Ht].camera;if(_e){let be=y[_e];be||(be=new Wr,y[_e]=be);let ae=_.getCameraImage(_e);be.sourceTexture=ae}}}}for(let It=0;It<O.length;It++){let kt=C[It],At=O[It];kt!==null&&At!==void 0&&At.update(kt,St,f||c)}_t&&_t(tt,St),St.detectedPlanes&&s.dispatchEvent({type:"planesdetected",data:St}),M=null}let Dt=new af;Dt.setAnimationLoop(gt),this.setAnimationLoop=function(tt){_t=tt},this.dispose=function(){}}},Nx=new De,_f=new te;_f.set(-1,0,0,0,1,0,0,0,1);function Ox(i,t){function e(b,y){b.matrixAutoUpdate===!0&&b.updateMatrix(),y.value.copy(b.matrix)}function s(b,y){y.color.getRGB(b.fogColor.value,ah(i)),y.isFog?(b.fogNear.value=y.near,b.fogFar.value=y.far):y.isFogExp2&&(b.fogDensity.value=y.density)}function o(b,y,I,F,N){y.isNodeMaterial?y.uniformsNeedUpdate=!1:y.isMeshBasicMaterial?a(b,y):y.isMeshLambertMaterial?(a(b,y),y.envMap&&(b.envMapIntensity.value=y.envMapIntensity)):y.isMeshToonMaterial?(a(b,y),_(b,y)):y.isMeshPhongMaterial?(a(b,y),p(b,y),y.envMap&&(b.envMapIntensity.value=y.envMapIntensity)):y.isMeshStandardMaterial?(a(b,y),g(b,y),y.isMeshPhysicalMaterial&&v(b,y,N)):y.isMeshMatcapMaterial?(a(b,y),M(b,y)):y.isMeshDepthMaterial?a(b,y):y.isMeshDistanceMaterial?(a(b,y),R(b,y)):y.isMeshNormalMaterial?a(b,y):y.isLineBasicMaterial?(c(b,y),y.isLineDashedMaterial&&h(b,y)):y.isPointsMaterial?d(b,y,I,F):y.isSpriteMaterial?f(b,y):y.isShadowMaterial?(b.color.value.copy(y.color),b.opacity.value=y.opacity):y.isShaderMaterial&&(y.uniformsNeedUpdate=!1)}function a(b,y){b.opacity.value=y.opacity,y.color&&b.diffuse.value.copy(y.color),y.emissive&&b.emissive.value.copy(y.emissive).multiplyScalar(y.emissiveIntensity),y.map&&(b.map.value=y.map,e(y.map,b.mapTransform)),y.alphaMap&&(b.alphaMap.value=y.alphaMap,e(y.alphaMap,b.alphaMapTransform)),y.bumpMap&&(b.bumpMap.value=y.bumpMap,e(y.bumpMap,b.bumpMapTransform),b.bumpScale.value=y.bumpScale,y.side===hn&&(b.bumpScale.value*=-1)),y.normalMap&&(b.normalMap.value=y.normalMap,e(y.normalMap,b.normalMapTransform),b.normalScale.value.copy(y.normalScale),y.side===hn&&b.normalScale.value.negate()),y.displacementMap&&(b.displacementMap.value=y.displacementMap,e(y.displacementMap,b.displacementMapTransform),b.displacementScale.value=y.displacementScale,b.displacementBias.value=y.displacementBias),y.emissiveMap&&(b.emissiveMap.value=y.emissiveMap,e(y.emissiveMap,b.emissiveMapTransform)),y.specularMap&&(b.specularMap.value=y.specularMap,e(y.specularMap,b.specularMapTransform)),y.alphaTest>0&&(b.alphaTest.value=y.alphaTest);let I=t.get(y),F=I.envMap,N=I.envMapRotation;F&&(b.envMap.value=F,b.envMapRotation.value.setFromMatrix4(Nx.makeRotationFromEuler(N)).transpose(),F.isCubeTexture&&F.isRenderTargetTexture===!1&&b.envMapRotation.value.premultiply(_f),b.reflectivity.value=y.reflectivity,b.ior.value=y.ior,b.refractionRatio.value=y.refractionRatio),y.lightMap&&(b.lightMap.value=y.lightMap,b.lightMapIntensity.value=y.lightMapIntensity,e(y.lightMap,b.lightMapTransform)),y.aoMap&&(b.aoMap.value=y.aoMap,b.aoMapIntensity.value=y.aoMapIntensity,e(y.aoMap,b.aoMapTransform))}function c(b,y){b.diffuse.value.copy(y.color),b.opacity.value=y.opacity,y.map&&(b.map.value=y.map,e(y.map,b.mapTransform))}function h(b,y){b.dashSize.value=y.dashSize,b.totalSize.value=y.dashSize+y.gapSize,b.scale.value=y.scale}function d(b,y,I,F){b.diffuse.value.copy(y.color),b.opacity.value=y.opacity,b.size.value=y.size*I,b.scale.value=F*.5,y.map&&(b.map.value=y.map,e(y.map,b.uvTransform)),y.alphaMap&&(b.alphaMap.value=y.alphaMap,e(y.alphaMap,b.alphaMapTransform)),y.alphaTest>0&&(b.alphaTest.value=y.alphaTest)}function f(b,y){b.diffuse.value.copy(y.color),b.opacity.value=y.opacity,b.rotation.value=y.rotation,y.map&&(b.map.value=y.map,e(y.map,b.mapTransform)),y.alphaMap&&(b.alphaMap.value=y.alphaMap,e(y.alphaMap,b.alphaMapTransform)),y.alphaTest>0&&(b.alphaTest.value=y.alphaTest)}function p(b,y){b.specular.value.copy(y.specular),b.shininess.value=Math.max(y.shininess,1e-4)}function _(b,y){y.gradientMap&&(b.gradientMap.value=y.gradientMap)}function g(b,y){b.metalness.value=y.metalness,y.metalnessMap&&(b.metalnessMap.value=y.metalnessMap,e(y.metalnessMap,b.metalnessMapTransform)),b.roughness.value=y.roughness,y.roughnessMap&&(b.roughnessMap.value=y.roughnessMap,e(y.roughnessMap,b.roughnessMapTransform)),y.envMap&&(b.envMapIntensity.value=y.envMapIntensity)}function v(b,y,I){b.ior.value=y.ior,y.diffuseRoughness>0&&(b.diffuseRoughness.value=y.diffuseRoughness,y.diffuseRoughnessMap&&(b.diffuseRoughnessMap.value=y.diffuseRoughnessMap,e(y.diffuseRoughnessMap,b.diffuseRoughnessMapTransform))),y.sheen>0&&(b.sheenColor.value.copy(y.sheenColor).multiplyScalar(y.sheen),b.sheenRoughness.value=y.sheenRoughness,y.sheenColorMap&&(b.sheenColorMap.value=y.sheenColorMap,e(y.sheenColorMap,b.sheenColorMapTransform)),y.sheenRoughnessMap&&(b.sheenRoughnessMap.value=y.sheenRoughnessMap,e(y.sheenRoughnessMap,b.sheenRoughnessMapTransform))),y.clearcoat>0&&(b.clearcoat.value=y.clearcoat,b.clearcoatRoughness.value=y.clearcoatRoughness,y.clearcoatMap&&(b.clearcoatMap.value=y.clearcoatMap,e(y.clearcoatMap,b.clearcoatMapTransform)),y.clearcoatRoughnessMap&&(b.clearcoatRoughnessMap.value=y.clearcoatRoughnessMap,e(y.clearcoatRoughnessMap,b.clearcoatRoughnessMapTransform)),y.clearcoatNormalMap&&(b.clearcoatNormalMap.value=y.clearcoatNormalMap,e(y.clearcoatNormalMap,b.clearcoatNormalMapTransform),b.clearcoatNormalScale.value.copy(y.clearcoatNormalScale),y.side===hn&&b.clearcoatNormalScale.value.negate())),y.dispersion>0&&(b.dispersion.value=y.dispersion),y.retroreflectivity>0&&(b.retroreflectivity.value=y.retroreflectivity),y.iridescence>0&&(b.iridescence.value=y.iridescence,b.iridescenceIOR.value=y.iridescenceIOR,b.iridescenceThicknessMinimum.value=y.iridescenceThicknessMinimum,b.iridescenceThicknessMaximum.value=y.iridescenceThicknessMaximum,y.iridescenceMap&&(b.iridescenceMap.value=y.iridescenceMap,e(y.iridescenceMap,b.iridescenceMapTransform)),y.iridescenceThicknessMap&&(b.iridescenceThicknessMap.value=y.iridescenceThicknessMap,e(y.iridescenceThicknessMap,b.iridescenceThicknessMapTransform))),y.transmission>0&&(b.transmission.value=y.transmission,b.transmissionSamplerMap.value=I.texture,b.transmissionSamplerSize.value.set(I.width,I.height),y.transmissionMap&&(b.transmissionMap.value=y.transmissionMap,e(y.transmissionMap,b.transmissionMapTransform)),b.thickness.value=y.thickness,y.thicknessMap&&(b.thicknessMap.value=y.thicknessMap,e(y.thicknessMap,b.thicknessMapTransform)),b.attenuationDistance.value=y.attenuationDistance,b.attenuationColor.value.copy(y.attenuationColor)),y.anisotropy>0&&(b.anisotropyVector.value.set(y.anisotropy*Math.cos(y.anisotropyRotation),y.anisotropy*Math.sin(y.anisotropyRotation)),y.anisotropyMap&&(b.anisotropyMap.value=y.anisotropyMap,e(y.anisotropyMap,b.anisotropyMapTransform))),b.specularIntensity.value=y.specularIntensity,b.specularColor.value.copy(y.specularColor),y.specularColorMap&&(b.specularColorMap.value=y.specularColorMap,e(y.specularColorMap,b.specularColorMapTransform)),y.specularIntensityMap&&(b.specularIntensityMap.value=y.specularIntensityMap,e(y.specularIntensityMap,b.specularIntensityMapTransform))}function M(b,y){y.matcap&&(b.matcap.value=y.matcap)}function R(b,y){let I=t.get(y).light;b.referencePosition.value.setFromMatrixPosition(I.matrixWorld),b.nearDistance.value=I.shadow.camera.near,b.farDistance.value=I.shadow.camera.far}return{refreshFogUniforms:s,refreshMaterialUniforms:o}}function Ux(i,t,e,s){let o={},a={};function c(I,F){let N=F.program;s.uniformBlockBinding(I,N,o[I.id])}function h(I,F){let N=o[I.id];N===void 0&&(M(I),N=d(I),o[I.id]=N,I.addEventListener("dispose",b));let O=F.program;s.updateUBOMapping(I,O);let C=t.render.frame;a[I.id]!==C&&(f(I),a[I.id]=C)}function d(I){let F=i.createBuffer(),N=I.__size,O=I.usage;return i.bindBuffer(i.UNIFORM_BUFFER,F),i.bufferData(i.UNIFORM_BUFFER,N,O),i.bindBuffer(i.UNIFORM_BUFFER,null),F}function f(I){let F=o[I.id],N=I.uniforms,O=I.__cache;i.bindBuffer(i.UNIFORM_BUFFER,F);for(let C=0,x=N.length;C<x;C++){let P=N[C];if(Array.isArray(P))for(let w=0,A=P.length;w<A;w++)p(P[w],C,w,O);else p(P,C,0,O)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function p(I,F,N,O){if(g(I,F,N,O)===!0){let C=I.__offset,x=I.value;if(Array.isArray(x)){let P=0;for(let w=0;w<x.length;w++){let A=x[w],z=R(A,!0);_(A,I.__data,P),P+=z.storage/Float32Array.BYTES_PER_ELEMENT}}else _(x,I.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,C,I.__data)}}function _(I,F,N){typeof I=="number"||typeof I=="boolean"?F[N]=I:I.isMatrix3?(F[N]=I.elements[0],F[N+1]=I.elements[1],F[N+2]=I.elements[2],F[N+3]=0,F[N+4]=I.elements[3],F[N+5]=I.elements[4],F[N+6]=I.elements[5],F[N+7]=0,F[N+8]=I.elements[6],F[N+9]=I.elements[7],F[N+10]=I.elements[8],F[N+11]=0):ArrayBuffer.isView(I)?F.set(I.subarray(0,F.length-N),N):I.toArray(F,N)}function g(I,F,N,O){let C=I.value,x=F+"_"+N;if(Array.isArray(C)){O[x]===void 0&&(O[x]=[]);let P=O[x],w=!1;for(let A=0;A<C.length;A++)v(C[A],P,A)===!0&&(w=!0);return w}return v(C,O,x)}function v(I,F,N){if(F[N]===void 0)return typeof I=="number"||typeof I=="boolean"?F[N]=I:ArrayBuffer.isView(I)?F[N]=I.slice():F[N]=I.clone(),!0;{let O=F[N];if(typeof I=="number"||typeof I=="boolean"){if(O!==I)return F[N]=I,!0}else{if(ArrayBuffer.isView(I))return!0;if(O.equals(I)===!1)return O.copy(I),!0}}return!1}function M(I){let F=I.uniforms,N=0,O=16;for(let x=0,P=F.length;x<P;x++){let w=Array.isArray(F[x])?F[x]:[F[x]];for(let A=0,z=w.length;A<z;A++){let X=w[A],k=Array.isArray(X.value)?X.value:[X.value],G=Array.isArray(F[x])||Array.isArray(X.value),J=N;for(let nt=0,Q=k.length;nt<Q;nt++){let $=k[nt],at=R($,G),_t=N%O,gt=_t%at.boundary,Dt=_t+gt;N+=gt,Dt!==0&&O-Dt<at.storage&&(N+=O-Dt),nt===0&&(J=N),N+=at.storage}let q=X.type==="int"?Int32Array:X.type==="uint"?Uint32Array:Float32Array;X.__data=new q((N-J)/Float32Array.BYTES_PER_ELEMENT),X.__offset=J}}let C=N%O;return C>0&&(N+=O-C),I.__size=N,I.__cache={},this}function R(I,F){let N={boundary:0,storage:0};return typeof I=="number"||typeof I=="boolean"?(N.boundary=4,N.storage=4):I.isVector2?(N.boundary=8,N.storage=8):I.isVector3||I.isColor?(N.boundary=16,N.storage=12):I.isVector4?(N.boundary=16,N.storage=16):I.isMatrix3?(N.boundary=16,N.storage=48):I.isMatrix4?(N.boundary=16,N.storage=64):I.isTexture?Jt("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(I)?(N.boundary=16,N.storage=I.byteLength):Jt("WebGLRenderer: Unsupported uniform value type.",I),F===!0&&(N.boundary=16,N.storage=Math.ceil(N.storage/16)*16),N}function b(I){let F=I.target;F.removeEventListener("dispose",b),i.deleteBuffer(o[F.id]),delete o[F.id],delete a[F.id]}function y(){for(let I in o)i.deleteBuffer(o[I]);o={},a={}}return{bind:c,update:h,dispose:y}}var Fx=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),oi=null;function Bx(){return oi===null&&(oi=new Ma(Fx,16,16,Ji,Zn),oi.name="DFG_LUT",oi.minFilter=ln,oi.magFilter=ln,oi.wrapS=$n,oi.wrapT=$n,oi.generateMipmaps=!1,oi.needsUpdate=!0),oi}var Cl=class{constructor(t={}){let{canvas:e=Pd(),context:s=null,depth:o=!0,stencil:a=!1,alpha:c=!1,antialias:h=!1,premultipliedAlpha:d=!0,preserveDrawingBuffer:f=!1,powerPreference:p="default",failIfMajorPerformanceCaveat:_=!1,reversedDepthBuffer:g=!1,outputBufferType:v=yn}=t;this.isWebGLRenderer=!0;let M;if(s!==null){if(typeof WebGLRenderingContext<"u"&&s instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");M=s.getContextAttributes().alpha}else M=c;let R=v,b=new Set([Xa,Wa,Va]),y=new Set([yn,Xn,tr,xs,Ha,Ga]),I=new Uint32Array(4),F=new Int32Array(4),N={textures:[],min:[],max:[],resolution:[],intensity:[]},O=null,C=null,x=[],P=[],w=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=si,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let A=this,z=!1,X=null,k=null,G=null,J=null;this._outputColorSpace=on;let q=0,nt=0,Q=null,$=-1,at=null,_t=new Pe,gt=new Pe,Dt=null,tt=new re(0),St=0,It=e.width,kt=e.height,At=1,$t=null,Ee=null,Ht=new Pe(0,0,It,kt),_e=new Pe(0,0,It,kt),be=!1,ae=new zi,Be=new Sa,Me=!1,dn=!1,Se=new De,nn=new et,He=new Pe,$e={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},fn=!1;function pn(){return Q===null?At:1}let V=s;function sn(T,H){return e.getContext(T,H)}let we,Ae,wt,Fe,Wt,Kt,D,S,Y,ut,ct,yt,Tt,ot,lt,bt,Bt,U,st,dt,mt,Et,Ct;try{let T={alpha:!0,depth:o,stencil:a,antialias:h,premultipliedAlpha:d,preserveDrawingBuffer:f,powerPreference:p,failIfMajorPerformanceCaveat:_};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"188"}`),e.addEventListener("webglcontextlost",ee,!1),e.addEventListener("webglcontextrestored",Nt,!1),e.addEventListener("webglcontextcreationerror",rt,!1),V===null){let H="webgl2";if(V=sn(H,T),V===null)throw sn(H)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Xt()}catch(T){throw e.removeEventListener("webglcontextlost",ee,!1),e.removeEventListener("webglcontextrestored",Nt,!1),e.removeEventListener("webglcontextcreationerror",rt,!1),Yt("WebGLRenderer: "+T.message),T}function Xt(){we=new J0(V),we.init(),mt=new Lx(V,we),Ae=new B0(V,we,t,mt),wt=new Px(V,we),Ae.reversedDepthBuffer&&g&&wt.buffers.depth.setReversed(!0),k=V.createFramebuffer(),G=V.createFramebuffer(),J=V.createFramebuffer(),Fe=new $0(V),Wt=new mx,Kt=new Rx(V,we,wt,Wt,Ae,mt,Fe),D=new Y0(A),S=new jm(V),Et=new U0(V,S),Y=new K0(V,S,Fe,Et),ut=new tv(V,Y,S,Et,Fe),U=new Q0(V,Ae,Kt),lt=new z0(Wt),ct=new px(A,D,we,Ae,Et,lt),yt=new Ox(A,Wt),Tt=new _x,ot=new Sx(we),Bt=new O0(A,D,wt,ut,M,d),bt=new Cx(A,ut,Ae),Ct=new Ux(V,Fe,Ae,wt),st=new F0(V,we,Fe),dt=new j0(V,we,Fe),Fe.programs=ct.programs,A.capabilities=Ae,A.extensions=we,A.properties=Wt,A.renderLists=Tt,A.shadowMap=bt,A.state=wt,A.info=Fe}R!==yn&&(w=new nv(R,e.width,e.height,h,o,a));let ft=new bh(A,V);this.xr=ft,this.getContext=function(){return V},this.getContextAttributes=function(){return V.getContextAttributes()},this.forceContextLoss=function(){let T=we.get("WEBGL_lose_context");T&&T.loseContext()},this.forceContextRestore=function(){let T=we.get("WEBGL_lose_context");T&&T.restoreContext()},this.getPixelRatio=function(){return At},this.setPixelRatio=function(T){T===void 0||T===At||(At=T,this.setSize(It,kt,!1))},this.getSize=function(T){return T.set(It,kt)},this.setSize=function(T,H,Z=!0){if(ft.isPresenting){Jt("WebGLRenderer: Can't change size while VR device is presenting.");return}It=T,kt=H,e.width=Math.floor(T*At),e.height=Math.floor(H*At),Z===!0&&(e.style.width=T+"px",e.style.height=H+"px"),w!==null&&w.setSize(e.width,e.height),this.setViewport(0,0,T,H)},this.getDrawingBufferSize=function(T){return T.set(It*At,kt*At).floor()},this.setDrawingBufferSize=function(T,H,Z){It=T,kt=H,At=Z,e.width=Math.floor(T*Z),e.height=Math.floor(H*Z),w!==null&&w.setSize(e.width,e.height),this.setViewport(0,0,T,H)},this.setEffects=function(T){if(R===yn){Yt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(T){for(let H=0;H<T.length;H++)if(T[H].isOutputPass===!0){Jt("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}w.setEffects(T||[])},this.getCurrentViewport=function(T){return T.copy(_t)},this.getViewport=function(T){return T.copy(Ht)},this.setViewport=function(T,H,Z,W){T.isVector4?Ht.set(T.x,T.y,T.z,T.w):Ht.set(T,H,Z,W),wt.viewport(_t.copy(Ht).multiplyScalar(pn()).round())},this.getScissor=function(T){return T.copy(_e)},this.setScissor=function(T,H,Z,W){T.isVector4?_e.set(T.x,T.y,T.z,T.w):_e.set(T,H,Z,W),wt.scissor(gt.copy(_e).multiplyScalar(pn()).round())},this.getScissorTest=function(){return be},this.setScissorTest=function(T){wt.setScissorTest(be=T)},this.setOpaqueSort=function(T){$t=T},this.setTransparentSort=function(T){Ee=T},this.getClearColor=function(T){return T.copy(Bt.getClearColor())},this.setClearColor=function(){Bt.setClearColor(...arguments)},this.getClearAlpha=function(){return Bt.getClearAlpha()},this.setClearAlpha=function(){Bt.setClearAlpha(...arguments)},this.clear=function(T=!0,H=!0,Z=!0){let W=0;if(T){let K=!1;if(Q!==null){let vt=Q.texture.format;K=b.has(vt)}if(K){let vt=Q.texture.type,Ot=y.has(vt),Mt=Bt.getClearColor(),ht=Bt.getClearAlpha(),Pt=Mt.r,Vt=Mt.g,ie=Mt.b;Ot?(I[0]=Pt,I[1]=Vt,I[2]=ie,I[3]=ht,V.clearBufferuiv(V.COLOR,0,I)):(F[0]=Pt,F[1]=Vt,F[2]=ie,F[3]=ht,V.clearBufferiv(V.COLOR,0,F))}else W|=V.COLOR_BUFFER_BIT}H&&(W|=V.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),Z&&(W|=V.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),W!==0&&V.clear(W)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(T){T.setRenderer(this),X=T},this.dispose=function(){e.removeEventListener("webglcontextlost",ee,!1),e.removeEventListener("webglcontextrestored",Nt,!1),e.removeEventListener("webglcontextcreationerror",rt,!1),w!==null&&w.dispose(),Bt.dispose(),Tt.dispose(),ot.dispose(),Kt.dispose(),Wt.dispose(),D.dispose(),ut.dispose(),Y.dispose(),Et.dispose(),Ct.dispose(),ct.dispose(),ft.dispose(),ft.removeEventListener("sessionstart",ui),ft.removeEventListener("sessionend",pr),di.stop()};function ee(T){T.preventDefault(),ih("WebGLRenderer: Context Lost."),z=!0}function Nt(){ih("WebGLRenderer: Context Restored."),z=!1;let T=Fe.autoReset,H=bt.enabled,Z=bt.autoUpdate,W=bt.needsUpdate,K=bt.type;Xt(),Fe.autoReset=T,bt.enabled=H,bt.autoUpdate=Z,bt.needsUpdate=W,bt.type=K}function rt(T){Yt("WebGLRenderer: A WebGL context could not be created. Reason: ",T.statusMessage)}function ne(T){let H=T.target;H.removeEventListener("dispose",ne),Ne(H)}function Ne(T){mn(T),Wt.remove(T)}function mn(T){let H=Wt.get(T).programs;H!==void 0&&(H.forEach(function(Z){ct.releaseProgram(Z)}),(T.isShaderMaterial||T.isNodeMaterial)&&ct.releaseShaderCache(T))}this.renderBufferDirect=function(T,H,Z,W,K,vt){H===null&&(H=$e);let Ot=K.isMesh&&K.matrixWorld.determinantAffine()<0,Mt=Bl(T,H,Z,W,K);wt.setMaterial(W,Ot);let ht=Z.index,Pt=1;if(W.wireframe===!0){if(ht=Y.getWireframeAttribute(Z),ht===void 0)return;Pt=2}let Vt=Z.drawRange,ie=Z.attributes.position,Lt=Vt.start*Pt,se=(Vt.start+Vt.count)*Pt;vt!==null&&(Lt=Math.max(Lt,vt.start*Pt),se=Math.min(se,(vt.start+vt.count)*Pt)),ht!==null?(Lt=Math.max(Lt,0),se=Math.min(se,ht.count)):ie!=null&&(Lt=Math.max(Lt,0),se=Math.min(se,ie.count));let Te=se-Lt;if(Te<0||Te===1/0)return;Et.setup(K,W,Mt,Z,ht);let pe,jt=st;if(ht!==null&&(pe=S.get(ht),jt=dt,jt.setIndex(pe)),K.isMesh)W.wireframe===!0?(wt.setLineWidth(W.wireframeLinewidth*pn()),jt.setMode(V.LINES)):jt.setMode(V.TRIANGLES);else if(K.isLine){let Ie=W.linewidth;Ie===void 0&&(Ie=1),wt.setLineWidth(Ie*pn()),K.isLineSegments?jt.setMode(V.LINES):K.isLineLoop?jt.setMode(V.LINE_LOOP):jt.setMode(V.LINE_STRIP)}else K.isPoints?jt.setMode(V.POINTS):K.isSprite&&jt.setMode(V.TRIANGLES);if(K.isBatchedMesh)if(we.get("WEBGL_multi_draw"))jt.renderMultiDraw(K._multiDrawStarts,K._multiDrawCounts,K._multiDrawCount);else{let Ie=K._multiDrawStarts,Ft=K._multiDrawCounts,ze=K._multiDrawCount,fe=ht?S.get(ht).bytesPerElement:1,Mn=Wt.get(W).currentProgram.getUniforms();for(let Ge=0;Ge<ze;Ge++)Mn.setValue(V,"_gl_DrawID",Ge),jt.render(Ie[Ge]/fe,Ft[Ge])}else if(K.isInstancedMesh)jt.renderInstances(Lt,Te,K.count);else if(Z.isInstancedBufferGeometry){let Ie=Z._maxInstanceCount!==void 0?Z._maxInstanceCount:1/0,Ft=Math.min(Z.instanceCount,Ie);jt.renderInstances(Lt,Te,Ft)}else jt.render(Lt,Te)};function fr(T,H,Z,W){X!==null&&T.isNodeMaterial&&X.setObject(W,T),Me===!0&&lt.setState(T,Z,!1),T.transparent===!0&&T.side===ii&&T.forceSinglePass===!1?(T.side=hn,T.needsUpdate=!0,ss(T,H,W),T.side=qi,T.needsUpdate=!0,ss(T,H,W),T.side=ii):ss(T,H,W)}this.compile=function(T,H,Z=null){Z===null&&(Z=T),X!==null&&X.renderStart(T,H,Z),C=ot.get(Z),C.init(H),P.push(C),Z.traverseVisible(function(K){K.isLight&&K.layers.test(H.layers)&&(C.pushLight(K),K.castShadow&&C.pushShadow(K))}),T!==Z&&T.traverseVisible(function(K){K.isLight&&K.layers.test(H.layers)&&(C.pushLight(K),K.castShadow&&C.pushShadow(K))}),C.setupLights(),X!==null&&X.updateLights(C.state.lightsArray),dn=this.localClippingEnabled,Me=lt.init(this.clippingPlanes,dn),Me===!0&&lt.setGlobalState(this.clippingPlanes,H),X!==null&&bt.render(C.state.shadowsArray,Z,H);let W=new Set;return T.traverse(function(K){if(!(K.isMesh||K.isPoints||K.isLine||K.isSprite))return;let vt=K.material;if(vt)if(Array.isArray(vt))for(let Ot=0;Ot<vt.length;Ot++){let Mt=vt[Ot];fr(Mt,Z,H,K),W.add(Mt)}else fr(vt,Z,H,K),W.add(vt)}),C=P.pop(),X!==null&&X.renderEnd(),W},this.compileAsync=function(T,H,Z=null){let W=this.compile(T,H,Z);return new Promise(K=>{function vt(){if(W.forEach(function(Ot){let ht=Wt.get(Ot).currentProgram;(ht===void 0||ht.isReady())&&W.delete(Ot)}),W.size===0){K(T);return}setTimeout(vt,10)}we.get("KHR_parallel_shader_compile")!==null?vt():setTimeout(vt,10)})};let es=null;function vo(T){es&&es(T)}function ui(){di.stop()}function pr(){di.start()}let di=new af;di.setAnimationLoop(vo),typeof self<"u"&&di.setContext(self),this.setAnimationLoop=function(T){es=T,ft.setAnimationLoop(T),T===null?di.stop():di.start()},ft.addEventListener("sessionstart",ui),ft.addEventListener("sessionend",pr),this.render=function(T,H){if(H!==void 0&&H.isCamera!==!0){Yt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(z===!0)return;X!==null&&X.renderStart(T,H);let Z=ft.enabled===!0&&ft.isPresenting===!0,W=w!==null&&(Q===null||Z)&&w.begin(A,Q);if(T.matrixWorldAutoUpdate===!0&&T.updateMatrixWorld(),H.parent===null&&H.matrixWorldAutoUpdate===!0&&H.updateMatrixWorld(),ft.enabled===!0&&ft.isPresenting===!0&&(w===null||w.isCompositing()===!1)&&(ft.cameraAutoUpdate===!0&&ft.updateCamera(H),H=ft.getCamera()),T.isScene===!0&&T.onBeforeRender(A,T,H,Q),C=ot.get(T,P.length),C.init(H),C.state.textureUnits=Kt.getTextureUnits(),P.push(C),Se.multiplyMatrices(H.projectionMatrix,H.matrixWorldInverse),H.isArrayCamera?Be.setFromArrayCamera(H):ae.setFromProjectionMatrix(Se,Nn,H.reversedDepth),dn=this.localClippingEnabled,Me=lt.init(this.clippingPlanes,dn),O=Tt.get(T,x.length),O.init(),x.push(O),this.info.render.frame++,ft.enabled===!0&&ft.isPresenting===!0){let Ot=A.xr.getDepthSensingMesh();Ot!==null&&mr(Ot,H,-1/0,A.sortObjects)}mr(T,H,0,A.sortObjects),O.finish(),X!==null&&X.updateLights(C.state.lightsArray),A.sortObjects===!0&&O.sort($t,Ee),fn=ft.enabled===!1||ft.isPresenting===!1||ft.hasDepthSensing()===!1,fn&&Bt.addToRenderList(O,T),this.info.autoReset===!0&&this.info.reset(),Me===!0&&lt.beginShadows();let K=C.state.shadowsArray;if(bt.render(K,T,H),Me===!0&&lt.endShadows(),(W&&w.hasRenderPass())===!1){let Ot=O.opaque,Mt=O.transmissive;if(C.setupLights(),H.isArrayCamera){let ht=H.cameras;if(Mt.length>0)for(let Pt=0,Vt=ht.length;Pt<Vt;Pt++){let ie=ht[Pt];yo(Ot,Mt,T,ie)}fn&&Bt.render(T);for(let Pt=0,Vt=ht.length;Pt<Vt;Pt++){let ie=ht[Pt];xo(O,T,ie,ie.viewport)}}else Mt.length>0&&yo(Ot,Mt,T,H),fn&&Bt.render(T),xo(O,T,H)}Q!==null&&nt===0&&(Kt.updateMultisampleRenderTarget(Q),Kt.updateRenderTargetMipmap(Q)),W&&w.end(A),T.isScene===!0&&T.onAfterRender(A,T,H),Et.resetDefaultState(),$=-1,at=null,P.pop(),P.length>0?(C=P[P.length-1],Kt.setTextureUnits(C.state.textureUnits),Me===!0&&lt.setGlobalState(A.clippingPlanes,C.state.camera)):C=null,x.pop(),x.length>0?O=x[x.length-1]:O=null,X!==null&&X.renderEnd()};function mr(T,H,Z,W){if(T.visible===!1)return;if(T.layers.test(H.layers)){if(T.isGroup)Z=T.renderOrder;else if(T.isLOD)T.autoUpdate===!0&&T.update(H);else if(T.isLight)C.pushLight(T),T.castShadow&&C.pushShadow(T);else if(T.isSprite){let Ot=H.isArrayCamera?Be:ae;if(!T.frustumCulled||T.intersectsFrustum(Ot)){W&&He.setFromMatrixPosition(T.matrixWorld).applyMatrix4(Se);let Mt=ut.update(T),ht=T.material;ht.visible&&O.push(T,Mt,ht,Z,He.z,null,H)}}else if(T.isMesh||T.isLine||T.isPoints){let Ot=H.isArrayCamera?Be:ae;if(!T.frustumCulled||T.intersectsFrustum(Ot)){let Mt=ut.update(T),ht=T.material;if(W&&(T.boundingSphere!==void 0?(T.boundingSphere===null&&T.computeBoundingSphere(),He.copy(T.boundingSphere.center)):(Mt.boundingSphere===null&&Mt.computeBoundingSphere(),He.copy(Mt.boundingSphere.center)),He.applyMatrix4(T.matrixWorld).applyMatrix4(Se)),Array.isArray(ht)){let Pt=Mt.groups;for(let Vt=0,ie=Pt.length;Vt<ie;Vt++){let Lt=Pt[Vt],se=ht[Lt.materialIndex];se&&se.visible&&O.push(T,Mt,se,Z,He.z,Lt,H)}}else ht.visible&&O.push(T,Mt,ht,Z,He.z,null,H)}}}let vt=T.children;for(let Ot=0,Mt=vt.length;Ot<Mt;Ot++)mr(vt[Ot],H,Z,W)}function xo(T,H,Z,W){let{opaque:K,transmissive:vt,transparent:Ot}=T;C.setupLightsView(Z),Me===!0&&lt.setGlobalState(A.clippingPlanes,Z),W&&wt.viewport(_t.copy(W)),K.length>0&&ns(K,H,Z),vt.length>0&&ns(vt,H,Z),Ot.length>0&&ns(Ot,H,Z),wt.buffers.depth.setTest(!0),wt.buffers.depth.setMask(!0),wt.buffers.color.setMask(!0),wt.setPolygonOffset(!1)}function yo(T,H,Z,W){if((Z.isScene===!0?Z.overrideMaterial:null)!==null)return;if(C.state.transmissionRenderTarget[W.id]===void 0){let Lt=we.has("EXT_color_buffer_half_float")||we.has("EXT_color_buffer_float");C.state.transmissionRenderTarget[W.id]=new Pn(1,1,{generateMipmaps:!0,type:Lt?Zn:yn,minFilter:vs,samples:Math.max(4,Ae.samples),stencilBuffer:a,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:de.workingColorSpace})}let vt=C.state.transmissionRenderTarget[W.id],Ot=W.viewport||_t;vt.setSize(Ot.z*A.transmissionResolutionScale,Ot.w*A.transmissionResolutionScale);let Mt=A.getRenderTarget(),ht=A.getActiveCubeFace(),Pt=A.getActiveMipmapLevel();A.setRenderTarget(vt),A.getClearColor(tt),St=A.getClearAlpha(),St<1&&A.setClearColor(16777215,.5),A.clear(),fn&&Bt.render(Z);let Vt=A.toneMapping;A.toneMapping=si;let ie=W.viewport;if(W.viewport!==void 0&&(W.viewport=void 0),C.setupLightsView(W),Me===!0&&lt.setGlobalState(A.clippingPlanes,W),ns(T,Z,W),Kt.updateMultisampleRenderTarget(vt),Kt.updateRenderTargetMipmap(vt),we.has("WEBGL_multisampled_render_to_texture")===!1){let Lt=!1;for(let se=0,Te=H.length;se<Te;se++){let pe=H[se],{object:jt,geometry:Ie,material:Ft,group:ze}=pe;if(Ft.side===ii&&jt.layers.test(W.layers)){let fe=Ft.side;Ft.side=hn,Ft.needsUpdate=!0,bo(jt,Z,W,Ie,Ft,ze),Ft.side=fe,Ft.needsUpdate=!0,Lt=!0}}Lt===!0&&(Kt.updateMultisampleRenderTarget(vt),Kt.updateRenderTargetMipmap(vt))}A.setRenderTarget(Mt,ht,Pt),A.setClearColor(tt,St),ie!==void 0&&(W.viewport=ie),A.toneMapping=Vt}function ns(T,H,Z){let W=H.isScene===!0?H.overrideMaterial:null;for(let K=0,vt=T.length;K<vt;K++){let Ot=T[K],{object:Mt,geometry:ht,group:Pt}=Ot,Vt=Ot.material;Vt.allowOverride===!0&&W!==null&&(Vt=W),Mt.layers.test(Z.layers)&&bo(Mt,H,Z,ht,Vt,Pt)}}function bo(T,H,Z,W,K,vt){X!==null&&K.isNodeMaterial&&X.setObject(T,K),T.onBeforeRender(A,H,Z,W,K,vt),T.modelViewMatrix.multiplyMatrices(Z.matrixWorldInverse,T.matrixWorld),T.normalMatrix.getNormalMatrix(T.modelViewMatrix),K.onBeforeRender(A,H,Z,W,T,vt),K.transparent===!0&&K.side===ii&&K.forceSinglePass===!1?(K.side=hn,K.needsUpdate=!0,A.renderBufferDirect(Z,H,W,K,T,vt),K.side=qi,K.needsUpdate=!0,A.renderBufferDirect(Z,H,W,K,T,vt),K.side=ii):A.renderBufferDirect(Z,H,W,K,T,vt),T.onAfterRender(A,H,Z,W,K,vt)}function is(T){let H=0;for(let Z of T)Z.texture!==null&&H++;return H}function ss(T,H,Z){H.isScene!==!0&&(H=$e);let W=Wt.get(T),K=C.state.lights,vt=C.state.shadowsArray,Ot=K.state.version,Mt=ct.getParameters(T,K.state,vt,H,Z,C.state.lightProbeGridArray),ht=ct.getProgramCacheKey(Mt),Pt=W.programs;W.environment=T.isMeshStandardMaterial||T.isMeshLambertMaterial||T.isMeshPhongMaterial?H.environment:null,W.fog=H.fog;let Vt=T.isMeshStandardMaterial||T.isMeshLambertMaterial&&!T.envMap||T.isMeshPhongMaterial&&!T.envMap;W.envMap=D.get(T.envMap||W.environment,Vt),W.envMapRotation=W.environment!==null&&T.envMap===null?H.environmentRotation:T.envMapRotation,Pt===void 0&&(T.addEventListener("dispose",ne),Pt=new Map,W.programs=Pt,W.programVariants=new Map);let ie=Pt.get(ht);if(ie!==void 0){if(W.currentProgram===ie&&W.lightsStateVersion===Ot)return So(T,Mt),ie}else Mt.uniforms=ct.getUniforms(T),X!==null&&T.isNodeMaterial&&X.build(T,Z,Mt),T.onBeforeCompile(Mt,A),ie=ct.acquireProgram(Mt,ht),Pt.set(ht,ie),W.uniforms=Mt.uniforms;let Lt=W.uniforms;return(!T.isShaderMaterial&&!T.isRawShaderMaterial||T.clipping===!0)&&(Lt.clippingPlanes=lt.uniform),So(T,Mt),W.needsLights=rs(T),W.lightsStateVersion=Ot,W.needsLights&&(Lt.ambientLightColor.value=K.state.ambient,Lt.sunLights.value=K.state.sun,Lt.sunLightShadows.value=K.state.sunShadow,Lt.directionalLights.value=K.state.directional,Lt.directionalLightShadows.value=K.state.directionalShadow,Lt.spotLights.value=K.state.spot,Lt.spotLightShadows.value=K.state.spotShadow,Lt.rectAreaLights.value=K.state.rectArea,Lt.ltc_1.value=K.state.rectAreaLTC1,Lt.ltc_2.value=K.state.rectAreaLTC2,Lt.pointLights.value=K.state.point,Lt.pointLightShadows.value=K.state.pointShadow,Lt.hemisphereLights.value=K.state.hemi,Lt.sunShadowMatrix.value=K.state.sunShadowMatrix,Lt.sunShadowCascade.value=K.state.sunShadowCascade,Lt.directionalShadowMatrix.value=K.state.directionalShadowMatrix,Lt.spotLightMatrix.value=K.state.spotLightMatrix,Lt.spotLightMap.value=K.state.spotLightMap,Lt.pointShadowMatrix.value=K.state.pointShadowMatrix),W.numLightProbeGrids=is(C.state.lightProbeGridArray),W.currentProgram=ie,W.uniformsList=null,ie}function Fl(T,H,Z,W,K){let vt=Wt.get(T),Ot=vt.currentProgram.id+","+W+","+K,Mt=vt.programVariants.get(Ot);return Mt===void 0?(Mt=ss(T,H,Z),vt.programVariants.set(Ot,Mt)):(vt.currentProgram=Mt,vt.uniformsList=null,vt.outputColorSpace=W,vt.toneMapping=K),Mt}function Mo(T){if(T.uniformsList===null){let H=T.currentProgram.getUniforms();T.uniformsList=nr.seqWithValue(H.seq,T.uniforms)}return T.uniformsList}function So(T,H){let Z=Wt.get(T);Z.outputColorSpace=H.outputColorSpace,Z.batching=H.batching,Z.batchingColor=H.batchingColor,Z.instancing=H.instancing,Z.instancingColor=H.instancingColor,Z.instancingMorph=H.instancingMorph,Z.skinning=H.skinning,Z.morphTargets=H.morphTargets,Z.morphNormals=H.morphNormals,Z.morphColors=H.morphColors,Z.morphTargetsCount=H.morphTargetsCount,Z.numClippingPlanes=H.numClippingPlanes,Z.numIntersection=H.numClipIntersection,Z.vertexAlphas=H.vertexAlphas,Z.vertexTangents=H.vertexTangents,Z.toneMapping=H.toneMapping}function Bl(T,H,Z,W,K){H.isScene!==!0&&(H=$e),Kt.resetTextureUnits();let vt=H.fog,Ot=W.isMeshStandardMaterial||W.isMeshLambertMaterial||W.isMeshPhongMaterial?H.environment:null,Mt=Q===null?A.outputColorSpace:Q.isXRRenderTarget===!0?Q.texture.colorSpace:de.workingColorSpace,ht=W.isMeshStandardMaterial||W.isMeshLambertMaterial&&!W.envMap||W.isMeshPhongMaterial&&!W.envMap,Pt=D.get(W.envMap||Ot,ht),Vt=W.vertexColors===!0&&!!Z.attributes.color&&Z.attributes.color.itemSize===4,ie=!!Z.attributes.tangent&&(!!W.normalMap||W.anisotropy>0),Lt=!!Z.morphAttributes.position,se=!!Z.morphAttributes.normal,Te=!!Z.morphAttributes.color,pe=si;W.toneMapped&&(Q===null||Q.isXRRenderTarget===!0)&&(pe=A.toneMapping);let jt=Z.morphAttributes.position||Z.morphAttributes.normal||Z.morphAttributes.color,Ie=jt!==void 0?jt.length:0,Ft=Wt.get(W),ze=C.state.lights;if(Me===!0&&(dn===!0||T!==at)){let ye=T===at&&W.id===$;lt.setState(W,T,ye)}let fe=!1,Mn=!1;W.version===Ft.__version?Ft.needsLights&&Ft.lightsStateVersion!==ze.state.version||K.isBatchedMesh&&Ft.batching===!1||!K.isBatchedMesh&&Ft.batching===!0||K.isBatchedMesh&&Ft.batchingColor===!0&&K._colorsTexture===null||K.isBatchedMesh&&Ft.batchingColor===!1&&K._colorsTexture!==null||K.isInstancedMesh&&Ft.instancing===!1||!K.isInstancedMesh&&Ft.instancing===!0||K.isSkinnedMesh&&Ft.skinning===!1||!K.isSkinnedMesh&&Ft.skinning===!0||K.isInstancedMesh&&Ft.instancingColor===!0&&K.instanceColor===null||K.isInstancedMesh&&Ft.instancingColor===!1&&K.instanceColor!==null||K.isInstancedMesh&&Ft.instancingMorph===!0&&K.morphTexture===null||K.isInstancedMesh&&Ft.instancingMorph===!1&&K.morphTexture!==null||Ft.envMap!==Pt||W.fog===!0&&Ft.fog!==vt||Ft.numClippingPlanes!==void 0&&(Ft.numClippingPlanes!==lt.numPlanes||Ft.numIntersection!==lt.numIntersection)||Ft.vertexAlphas!==Vt||Ft.vertexTangents!==ie||Ft.morphTargets!==Lt||Ft.morphNormals!==se||Ft.morphColors!==Te||Ft.morphTargetsCount!==Ie||Ft.numLightProbeGrids!==is(C.state.lightProbeGridArray)?fe=!0:(Ft.outputColorSpace!==Mt||Ft.toneMapping!==pe)&&(Mn=!0):(fe=!0,Ft.__version=W.version);let Ge=Ft.currentProgram;(fe===!0||Mn===!0)&&(Ge=Mn===!0?Fl(W,H,K,Mt,pe):ss(W,H,K),X&&W.isNodeMaterial&&X.onUpdateProgram(W,Ge,Ft));let Ri=!1,Sn=!1,Fn=!1,ue=Ge.getUniforms(),Oe=Ft.uniforms;if(wt.useProgram(Ge.program)&&(Ri=!0,Sn=!0,Fn=!0),W.id!==$&&($=W.id,Sn=!0),Ri||at!==T){wt.buffers.depth.getReversed()&&T.reversedDepth!==!0&&(T._reversedDepth=!0,T.updateProjectionMatrix()),ue.setValue(V,"projectionMatrix",T.projectionMatrix),ue.setValue(V,"viewMatrix",T.matrixWorldInverse);let ke=ue.map.cameraPosition;ke!==void 0&&ke.setValue(V,nn.setFromMatrixPosition(T.matrixWorld)),Ae.logarithmicDepthBuffer&&ue.setValue(V,"logDepthBufFC",2/(Math.log(T.far+1)/Math.LN2)),(W.isMeshPhongMaterial||W.isMeshToonMaterial||W.isMeshLambertMaterial||W.isMeshBasicMaterial||W.isMeshStandardMaterial||W.isShaderMaterial)&&ue.setValue(V,"isOrthographic",T.isOrthographicCamera===!0),at!==T&&(at=T,Sn=!0,Fn=!0)}if(Ft.needsLights&&(ze.state.sunShadowMap.length>0&&ue.setValue(V,"sunShadowMap",ze.state.sunShadowMap,Kt),ze.state.directionalShadowMap.length>0&&ue.setValue(V,"directionalShadowMap",ze.state.directionalShadowMap,Kt),ze.state.spotShadowMap.length>0&&ue.setValue(V,"spotShadowMap",ze.state.spotShadowMap,Kt),ze.state.pointShadowMap.length>0&&ue.setValue(V,"pointShadowMap",ze.state.pointShadowMap,Kt)),K.isSkinnedMesh){ue.setOptional(V,K,"bindMatrix"),ue.setOptional(V,K,"bindMatrixInverse");let ye=K.skeleton;ye&&(ye.boneTexture===null&&ye.computeBoneTexture(),ue.setValue(V,"boneTexture",ye.boneTexture,Kt))}K.isBatchedMesh&&(ue.setOptional(V,K,"batchingTexture"),ue.setValue(V,"batchingTexture",K._matricesTexture,Kt),ue.setOptional(V,K,"batchingIdTexture"),ue.setValue(V,"batchingIdTexture",K._indirectTexture,Kt),ue.setOptional(V,K,"batchingColorTexture"),K._colorsTexture!==null&&ue.setValue(V,"batchingColorTexture",K._colorsTexture,Kt));let gn=Z.morphAttributes;if((gn.position!==void 0||gn.normal!==void 0||gn.color!==void 0)&&U.update(K,Z,Ge),(Sn||Ft.receiveShadow!==K.receiveShadow)&&(Ft.receiveShadow=K.receiveShadow,ue.setValue(V,"receiveShadow",K.receiveShadow)),(W.isMeshStandardMaterial||W.isMeshLambertMaterial||W.isMeshPhongMaterial)&&W.envMap===null&&H.environment!==null&&(Oe.envMapIntensity.value=H.environmentIntensity),Oe.dfgLUT!==void 0&&(Oe.dfgLUT.value=Bx()),Sn){if(ue.setValue(V,"toneMappingExposure",A.toneMappingExposure),Ft.needsLights&&gr(Oe,Fn),vt&&W.fog===!0&&yt.refreshFogUniforms(Oe,vt),yt.refreshMaterialUniforms(Oe,W,At,kt,C.state.transmissionRenderTarget[T.id]),Ft.needsLights&&Ft.numLightProbeGrids>0){let ye=N,ke=0;for(let Gt of C.state.lightProbeGridArray)Gt.texture!==null&&(ye.textures[ke]=Gt.texture,ye.min[ke]=Gt.boundingBox.min,ye.max[ke]=Gt.boundingBox.max,ye.resolution[ke]=Gt.resolution,ye.intensity[ke]=Gt.intensity,ke++);for(let Gt in ye)ye[Gt].length=ke;Oe.probesSH.value=ye.textures,Oe.probesMin.value=ye.min,Oe.probesMax.value=ye.max,Oe.probesResolution.value=ye.resolution,Oe.probesIntensity.value=ye.intensity}nr.upload(V,Mo(Ft),Oe,Kt)}if(W.isShaderMaterial&&W.uniformsNeedUpdate===!0&&(nr.upload(V,Mo(Ft),Oe,Kt),W.uniformsNeedUpdate=!1),W.isSpriteMaterial&&ue.setValue(V,"center",K.center),ue.setValue(V,"modelViewMatrix",K.modelViewMatrix),ue.setValue(V,"normalMatrix",K.normalMatrix),ue.setValue(V,"modelMatrix",K.matrixWorld),W.uniformsGroups!==void 0){let ye=W.uniformsGroups;for(let ke=0,Gt=ye.length;ke<Gt;ke++){let wn=ye[ke];Ct.update(wn,Ge),Ct.bind(wn,Ge)}}return Ge}function gr(T,H){T.ambientLightColor.needsUpdate=H,T.sunLights.needsUpdate=H,T.sunLightShadows.needsUpdate=H,T.directionalLights.needsUpdate=H,T.directionalLightShadows.needsUpdate=H,T.pointLights.needsUpdate=H,T.pointLightShadows.needsUpdate=H,T.spotLights.needsUpdate=H,T.spotLightShadows.needsUpdate=H,T.rectAreaLights.needsUpdate=H,T.hemisphereLights.needsUpdate=H}function rs(T){return T.isMeshLambertMaterial||T.isMeshToonMaterial||T.isMeshPhongMaterial||T.isMeshStandardMaterial||T.isShadowMaterial||T.isShaderMaterial&&T.lights===!0}this.getActiveCubeFace=function(){return q},this.getActiveMipmapLevel=function(){return nt},this.getRenderTarget=function(){return Q},this.setRenderTargetTextures=function(T,H,Z){let W=Wt.get(T);W.__autoAllocateDepthBuffer=T.resolveDepthBuffer===!1,W.__autoAllocateDepthBuffer===!1&&(W.__useRenderToTexture=!1),Wt.get(T.texture).__webglTexture=H,Wt.get(T.depthTexture).__webglTexture=W.__autoAllocateDepthBuffer?void 0:Z,W.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(T,H){let Z=Wt.get(T);Z.__webglFramebuffer=H,Z.__useDefaultFramebuffer=H===void 0},this.setRenderTarget=function(T,H=0,Z=0){Q=T,q=H,nt=Z;let W=null,K=!1,vt=!1;if(T){let Mt=Wt.get(T);if(Mt.__useDefaultFramebuffer!==void 0){wt.bindFramebuffer(V.FRAMEBUFFER,Mt.__webglFramebuffer),_t.copy(T.viewport),gt.copy(T.scissor),Dt=T.scissorTest,wt.viewport(_t),wt.scissor(gt),wt.setScissorTest(Dt),$=-1;return}else if(Mt.__webglFramebuffer===void 0)Kt.setupRenderTarget(T);else if(Mt.__hasExternalTextures)Kt.rebindTextures(T,Wt.get(T.texture).__webglTexture,Wt.get(T.depthTexture).__webglTexture);else if(T.depthBuffer){let Vt=T.depthTexture;if(Mt.__boundDepthTexture!==Vt){if(Vt!==null&&Wt.has(Vt)&&(T.width!==Vt.image.width||T.height!==Vt.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Kt.setupDepthRenderbuffer(T)}}let ht=T.texture;(ht.isData3DTexture||ht.isDataArrayTexture||ht.isCompressedArrayTexture)&&(vt=!0);let Pt=Wt.get(T).__webglFramebuffer;T.isWebGLCubeRenderTarget?(Array.isArray(Pt[H])?W=Pt[H][Z]:W=Pt[H],K=!0):T.samples>0&&Kt.useMultisampledRTT(T)===!1?W=Wt.get(T).__webglMultisampledFramebuffer:Array.isArray(Pt)?W=Pt[Z]:W=Pt,_t.copy(T.viewport),gt.copy(T.scissor),Dt=T.scissorTest}else _t.copy(Ht).multiplyScalar(At).round(),gt.copy(_e).multiplyScalar(At).round(),Dt=be;if(Z!==0&&(W=k),wt.bindFramebuffer(V.FRAMEBUFFER,W)&&wt.drawBuffers(T,W),wt.viewport(_t),wt.scissor(gt),wt.setScissorTest(Dt),K){let Mt=Wt.get(T.texture);V.framebufferTexture2D(V.FRAMEBUFFER,V.COLOR_ATTACHMENT0,V.TEXTURE_CUBE_MAP_POSITIVE_X+H,Mt.__webglTexture,Z)}else if(vt){let Mt=H;for(let ht=0;ht<T.textures.length;ht++){let Pt=Wt.get(T.textures[ht]);V.framebufferTextureLayer(V.FRAMEBUFFER,V.COLOR_ATTACHMENT0+ht,Pt.__webglTexture,Z,Mt)}}else if(T!==null&&Z!==0){let Mt=Wt.get(T.texture);V.framebufferTexture2D(V.FRAMEBUFFER,V.COLOR_ATTACHMENT0,V.TEXTURE_2D,Mt.__webglTexture,Z)}$=-1};function _r(T){let H=Wt.get(T);return(H.__readFormat!==T.format||H.__readType!==T.type)&&(H.__readFormat=T.format,H.__readType=T.type,H.__formatReadable=Ae.textureFormatReadable(T.format),H.__typeReadable=Ae.textureTypeReadable(T.type)),H}this.readRenderTargetPixels=function(T,H,Z,W,K,vt,Ot,Mt=0){if(!(T&&T.isWebGLRenderTarget)){Yt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let ht=Wt.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&Ot!==void 0&&(ht=ht[Ot]),Array.isArray(ht)&&(ht=ht[0]),ht){let Pt=wt.getBoundFramebuffer(V.READ_FRAMEBUFFER);wt.bindFramebuffer(V.READ_FRAMEBUFFER,ht);try{let Vt=T.textures[Mt],ie=Vt.format,Lt=Vt.type;T.textures.length>1&&V.readBuffer(V.COLOR_ATTACHMENT0+Mt);let se=_r(Vt);if(se.__formatReadable===!1){Yt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(se.__typeReadable===!1){Yt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}H>=0&&H<=T.width-W&&Z>=0&&Z<=T.height-K&&V.readPixels(H,Z,W,K,mt.convert(ie),mt.convert(Lt),vt)}finally{wt.bindFramebuffer(V.READ_FRAMEBUFFER,Pt)}}},this.readRenderTargetPixelsAsync=async function(T,H,Z,W,K,vt,Ot,Mt=0){if(!(T&&T.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let ht=Wt.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&Ot!==void 0&&(ht=ht[Ot]),Array.isArray(ht)&&(ht=ht[0]),ht)if(H>=0&&H<=T.width-W&&Z>=0&&Z<=T.height-K){let Pt=wt.getBoundFramebuffer(V.READ_FRAMEBUFFER);wt.bindFramebuffer(V.READ_FRAMEBUFFER,ht);let Vt=T.textures[Mt],ie=Vt.format,Lt=Vt.type;T.textures.length>1&&V.readBuffer(V.COLOR_ATTACHMENT0+Mt);let se=_r(Vt);if(se.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(se.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Te=V.createBuffer();V.bindBuffer(V.PIXEL_PACK_BUFFER,Te),V.bufferData(V.PIXEL_PACK_BUFFER,vt.byteLength,V.STREAM_READ),V.readPixels(H,Z,W,K,mt.convert(ie),mt.convert(Lt),0),V.bindBuffer(V.PIXEL_PACK_BUFFER,null),wt.bindFramebuffer(V.READ_FRAMEBUFFER,Pt);let pe=V.fenceSync(V.SYNC_GPU_COMMANDS_COMPLETE,0);return V.flush(),await Ld(V,pe,4),V.bindBuffer(V.PIXEL_PACK_BUFFER,Te),V.getBufferSubData(V.PIXEL_PACK_BUFFER,0,vt),V.bindBuffer(V.PIXEL_PACK_BUFFER,null),V.deleteBuffer(Te),V.deleteSync(pe),vt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(T,H=null,Z=0){let W=Math.pow(2,-Z),K=Math.floor(T.image.width*W),vt=Math.floor(T.image.height*W),Ot=H!==null?H.x:0,Mt=H!==null?H.y:0;Kt.setTexture2D(T,0),wt.activeTexture(V.TEXTURE0),V.copyTexSubImage2D(V.TEXTURE_2D,Z,0,0,Ot,Mt,K,vt),wt.unbindTexture()},this.copyTextureToTexture=function(T,H,Z=null,W=null,K=0,vt=0){let Ot,Mt,ht,Pt,Vt,ie,Lt,se,Te,pe=T.isCompressedTexture?T.mipmaps[vt]:T.image;if(Z!==null)Ot=Z.max.x-Z.min.x,Mt=Z.max.y-Z.min.y,ht=Z.isBox3?Z.max.z-Z.min.z:1,Pt=Z.min.x,Vt=Z.min.y,ie=Z.isBox3?Z.min.z:0;else{let ue=Math.pow(2,-K);Ot=Math.floor(T.width*ue),Mt=Math.floor(T.height*ue),T.isDataArrayTexture?ht=pe.depth:T.isData3DTexture?ht=Math.floor(pe.depth*ue):ht=1,Pt=0,Vt=0,ie=0}W!==null?(Lt=W.x,se=W.y,Te=W.z):(Lt=0,se=0,Te=0);let jt=mt.convert(H.format),Ie=mt.convert(H.type),Ft;H.isData3DTexture?(Kt.setTexture3D(H,0),Ft=V.TEXTURE_3D):H.isDataArrayTexture||H.isCompressedArrayTexture?(Kt.setTexture2DArray(H,0),Ft=V.TEXTURE_2D_ARRAY):(Kt.setTexture2D(H,0),Ft=V.TEXTURE_2D),wt.activeTexture(V.TEXTURE0),wt.pixelStorei(V.UNPACK_FLIP_Y_WEBGL,H.flipY),wt.pixelStorei(V.UNPACK_PREMULTIPLY_ALPHA_WEBGL,H.premultiplyAlpha),wt.pixelStorei(V.UNPACK_ALIGNMENT,H.unpackAlignment);let ze=wt.getParameter(V.UNPACK_ROW_LENGTH),fe=wt.getParameter(V.UNPACK_IMAGE_HEIGHT),Mn=wt.getParameter(V.UNPACK_SKIP_PIXELS),Ge=wt.getParameter(V.UNPACK_SKIP_ROWS),Ri=wt.getParameter(V.UNPACK_SKIP_IMAGES);wt.pixelStorei(V.UNPACK_ROW_LENGTH,pe.width),wt.pixelStorei(V.UNPACK_IMAGE_HEIGHT,pe.height),wt.pixelStorei(V.UNPACK_SKIP_PIXELS,Pt),wt.pixelStorei(V.UNPACK_SKIP_ROWS,Vt),wt.pixelStorei(V.UNPACK_SKIP_IMAGES,ie);let Sn=T.isDataArrayTexture||T.isData3DTexture,Fn=H.isDataArrayTexture||H.isData3DTexture;if(T.isDepthTexture){let ue=Wt.get(T),Oe=Wt.get(H),gn=Wt.get(ue.__renderTarget),ye=Wt.get(Oe.__renderTarget);wt.bindFramebuffer(V.READ_FRAMEBUFFER,gn.__webglFramebuffer),wt.bindFramebuffer(V.DRAW_FRAMEBUFFER,ye.__webglFramebuffer);for(let ke=0;ke<ht;ke++)Sn&&(V.framebufferTextureLayer(V.READ_FRAMEBUFFER,V.COLOR_ATTACHMENT0,Wt.get(T).__webglTexture,K,ie+ke),V.framebufferTextureLayer(V.DRAW_FRAMEBUFFER,V.COLOR_ATTACHMENT0,Wt.get(H).__webglTexture,vt,Te+ke)),V.blitFramebuffer(Pt,Vt,Pt+Ot,Vt+Mt,Lt,se,Lt+Ot,se+Mt,V.DEPTH_BUFFER_BIT,V.NEAREST);wt.bindFramebuffer(V.READ_FRAMEBUFFER,null),wt.bindFramebuffer(V.DRAW_FRAMEBUFFER,null)}else if(K!==0||T.isRenderTargetTexture||Wt.has(T)){let ue=Wt.get(T),Oe=Wt.get(H);wt.bindFramebuffer(V.READ_FRAMEBUFFER,G),wt.bindFramebuffer(V.DRAW_FRAMEBUFFER,J);for(let gn=0;gn<ht;gn++)Sn?V.framebufferTextureLayer(V.READ_FRAMEBUFFER,V.COLOR_ATTACHMENT0,ue.__webglTexture,K,ie+gn):V.framebufferTexture2D(V.READ_FRAMEBUFFER,V.COLOR_ATTACHMENT0,V.TEXTURE_2D,ue.__webglTexture,K),Fn?V.framebufferTextureLayer(V.DRAW_FRAMEBUFFER,V.COLOR_ATTACHMENT0,Oe.__webglTexture,vt,Te+gn):V.framebufferTexture2D(V.DRAW_FRAMEBUFFER,V.COLOR_ATTACHMENT0,V.TEXTURE_2D,Oe.__webglTexture,vt),K!==0?V.blitFramebuffer(Pt,Vt,Pt+Ot,Vt+Mt,Lt,se,Lt+Ot,se+Mt,V.COLOR_BUFFER_BIT,V.NEAREST):Fn?V.copyTexSubImage3D(Ft,vt,Lt,se,Te+gn,Pt,Vt,Ot,Mt):V.copyTexSubImage2D(Ft,vt,Lt,se,Pt,Vt,Ot,Mt);wt.bindFramebuffer(V.READ_FRAMEBUFFER,null),wt.bindFramebuffer(V.DRAW_FRAMEBUFFER,null)}else Fn?T.isDataTexture||T.isData3DTexture?V.texSubImage3D(Ft,vt,Lt,se,Te,Ot,Mt,ht,jt,Ie,pe.data):H.isCompressedArrayTexture?V.compressedTexSubImage3D(Ft,vt,Lt,se,Te,pe.width,pe.height,ht,jt,pe.data):V.texSubImage3D(Ft,vt,Lt,se,Te,Ot,Mt,ht,jt,Ie,pe):T.isDataTexture?V.texSubImage2D(V.TEXTURE_2D,vt,Lt,se,Ot,Mt,jt,Ie,pe.data):T.isCompressedTexture?V.compressedTexSubImage2D(V.TEXTURE_2D,vt,Lt,se,pe.width,pe.height,jt,pe.data):V.texSubImage2D(V.TEXTURE_2D,vt,Lt,se,Ot,Mt,jt,Ie,pe);wt.pixelStorei(V.UNPACK_ROW_LENGTH,ze),wt.pixelStorei(V.UNPACK_IMAGE_HEIGHT,fe),wt.pixelStorei(V.UNPACK_SKIP_PIXELS,Mn),wt.pixelStorei(V.UNPACK_SKIP_ROWS,Ge),wt.pixelStorei(V.UNPACK_SKIP_IMAGES,Ri),vt===0&&H.generateMipmaps===!0&&H.mipmapsAutoUpdate===!0&&V.generateMipmap(Ft),wt.unbindTexture()},this.initRenderTarget=function(T){Wt.get(T).__webglFramebuffer===void 0&&Kt.setupRenderTarget(T)},this.initTexture=function(T){T.isCubeTexture?Kt.setTextureCube(T,0):T.isData3DTexture?Kt.setTexture3D(T,0):T.isDataArrayTexture||T.isCompressedArrayTexture?Kt.setTexture2DArray(T,0):Kt.setTexture2D(T,0),wt.unbindTexture()},this.resetState=function(){q=0,nt=0,Q=null,wt.reset(),Et.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Nn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=de._getDrawingBufferColorSpace(t),e.unpackColorSpace=de._getUnpackColorSpace()}};var vf={type:"change"},Sh={type:"start"},yf={type:"end"},Ll=new Js,xf=new An,kx=Math.cos(70*oh.DEG2RAD),qe=new et,bn=2*Math.PI,ve={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},Mh=1e-6,Il=class extends $r{constructor(t,e=null){super(t,e),this.state=ve.NONE,this.target=new et,this.cursor=new et,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.keyRotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:Xi.ROTATE,MIDDLE:Xi.DOLLY,RIGHT:Xi.PAN},this.touches={ONE:Zi.ROTATE,TWO:Zi.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._cursorStyle="",this._domElementKeyEvents=null,this._lastPosition=new et,this._lastQuaternion=new Cn,this._lastTargetPosition=new et,this._quat=new Cn().setFromUnitVectors(t.up,new et(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new js,this._sphericalDelta=new js,this._scale=1,this._panOffset=new et,this._rotateStart=new Zt,this._rotateEnd=new Zt,this._rotateDelta=new Zt,this._panStart=new Zt,this._panEnd=new Zt,this._panDelta=new Zt,this._dollyStart=new Zt,this._dollyEnd=new Zt,this._dollyDelta=new Zt,this._dollyDirection=new et,this._mouse=new Zt,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=Gx.bind(this),this._onPointerDown=Hx.bind(this),this._onPointerUp=Vx.bind(this),this._onContextMenu=Kx.bind(this),this._onMouseWheel=Zx.bind(this),this._onKeyDown=qx.bind(this),this._onTouchStart=Yx.bind(this),this._onTouchMove=Jx.bind(this),this._onMouseDown=Wx.bind(this),this._onMouseMove=Xx.bind(this),this._interceptControlDown=jx.bind(this),this._interceptControlUp=$x.bind(this),this.domElement!==null&&this.connect(this.domElement),this.update()}set cursorStyle(t){this._cursorStyle=t,t==="grab"?this.domElement.style.cursor="grab":this.domElement.style.cursor=""}get cursorStyle(){return this._cursorStyle}connect(t){super.connect(t),this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.ownerDocument.addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.state=ve.NONE,this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.ownerDocument.removeEventListener("keydown",this._interceptControlDown,{capture:!0}),this.domElement.ownerDocument.removeEventListener("keyup",this._interceptControlUp,{capture:!0}),this._controlActive=!1,this._pointers.length=0,this._pointerPositions={},this.domElement.style.touchAction="",this._cursorStyle==="grab"&&(this.domElement.style.cursor="")}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(t){t.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=t}stopListenToKeyEvents(){this._domElementKeyEvents!==null&&(this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null)}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0),this.object.updateProjectionMatrix(),this.dispatchEvent(vf),this.update(),this.state=ve.NONE}pan(t,e){this._pan(t,e),this.update()}dollyIn(t){this._dollyIn(t),this.update()}dollyOut(t){this._dollyOut(t),this.update()}rotateLeft(t){this._rotateLeft(t),this.update()}rotateUp(t){this._rotateUp(t),this.update()}update(t=null){let e=this.object.position;qe.copy(e).sub(this.target),qe.applyQuaternion(this._quat),this._spherical.setFromVector3(qe),this.autoRotate&&this.state===ve.NONE&&this._rotateLeft(this._getAutoRotationAngle(t)),this.enableDamping?(this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor):(this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi);let s=this.minAzimuthAngle,o=this.maxAzimuthAngle;isFinite(s)&&isFinite(o)&&(s<-Math.PI?s+=bn:s>Math.PI&&(s-=bn),o<-Math.PI?o+=bn:o>Math.PI&&(o-=bn),s<=o?this._spherical.theta=Math.max(s,Math.min(o,this._spherical.theta)):this._spherical.theta=this._spherical.theta>(s+o)/2?Math.max(s,this._spherical.theta):Math.min(o,this._spherical.theta)),this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0?this.target.addScaledVector(this._panOffset,this.dampingFactor):this.target.add(this._panOffset),this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let a=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{let c=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),a=c!=this._spherical.radius}if(qe.setFromSpherical(this._spherical),qe.applyQuaternion(this._quatInverse),e.copy(this.target).add(qe),this.object.lookAt(this.target),this.enableDamping===!0?(this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor)):(this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0)),this.zoomToCursor&&this._performCursorZoom){let c=null;if(this.object.isPerspectiveCamera){let h=qe.length();c=this._clampDistance(h*this._scale);let d=h-c;this.object.position.addScaledVector(this._dollyDirection,d),this.object.updateMatrixWorld(),a=!!d}else if(this.object.isOrthographicCamera){let h=new et(this._mouse.x,this._mouse.y,0);h.unproject(this.object);let d=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),a=d!==this.object.zoom;let f=new et(this._mouse.x,this._mouse.y,0);f.unproject(this.object),this.object.position.sub(f).add(h),this.object.updateMatrixWorld(),c=qe.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;c!==null&&(this.screenSpacePanning?this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(c).add(this.object.position):(Ll.origin.copy(this.object.position),Ll.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(Ll.direction))<kx?this.object.lookAt(this.target):(xf.setFromNormalAndCoplanarPoint(this.object.up,this.target),Ll.intersectPlane(xf,this.target))))}else if(this.object.isOrthographicCamera){let c=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),c!==this.object.zoom&&(this.object.updateProjectionMatrix(),a=!0)}return this._scale=1,this._performCursorZoom=!1,a||this._lastPosition.distanceToSquared(this.object.position)>Mh||8*(1-this._lastQuaternion.dot(this.object.quaternion))>Mh||this._lastTargetPosition.distanceToSquared(this.target)>Mh?(this.dispatchEvent(vf),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0):!1}_getAutoRotationAngle(t){return t!==null?bn/60*this.autoRotateSpeed*t:bn/60/60*this.autoRotateSpeed}_getZoomScale(t){let e=Math.abs(t*.01);return Math.pow(.95,this.zoomSpeed*e)}_rotateLeft(t){this._sphericalDelta.theta-=t}_rotateUp(t){this._sphericalDelta.phi-=t}_panLeft(t,e){qe.setFromMatrixColumn(e,0),qe.multiplyScalar(-t),this._panOffset.add(qe)}_panUp(t,e){this.screenSpacePanning===!0?qe.setFromMatrixColumn(e,1):(qe.setFromMatrixColumn(e,0),qe.crossVectors(this.object.up,qe)),qe.multiplyScalar(t),this._panOffset.add(qe)}_pan(t,e){let s=this.domElement;if(this.object.isPerspectiveCamera){let o=this.object.position;qe.copy(o).sub(this.target);let a=qe.length();a*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*t*a/s.clientHeight,this.object.matrix),this._panUp(2*e*a/s.clientHeight,this.object.matrix)}else this.object.isOrthographicCamera?(this._panLeft(t*(this.object.right-this.object.left)/this.object.zoom/s.clientWidth,this.object.matrix),this._panUp(e*(this.object.top-this.object.bottom)/this.object.zoom/s.clientHeight,this.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1)}_dollyOut(t){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale/=t:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_dollyIn(t){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale*=t:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_updateZoomParameters(t,e){if(!this.zoomToCursor)return;this._performCursorZoom=!0;let s=this.domElement.getBoundingClientRect(),o=t-s.left,a=e-s.top,c=s.width,h=s.height;this._mouse.x=o/c*2-1,this._mouse.y=-(a/h)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(t){return Math.max(this.minDistance,Math.min(this.maxDistance,t))}_handleMouseDownRotate(t){this._rotateStart.set(t.clientX,t.clientY)}_handleMouseDownDolly(t){this._updateZoomParameters(t.clientX,t.clientY),this._dollyStart.set(t.clientX,t.clientY)}_handleMouseDownPan(t){this._panStart.set(t.clientX,t.clientY)}_handleMouseMoveRotate(t){this._rotateEnd.set(t.clientX,t.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let e=this.domElement;this._rotateLeft(bn*this._rotateDelta.x/e.clientHeight),this._rotateUp(bn*this._rotateDelta.y/e.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(t){this._dollyEnd.set(t.clientX,t.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0?this._dollyOut(this._getZoomScale(this._dollyDelta.y)):this._dollyDelta.y<0&&this._dollyIn(this._getZoomScale(this._dollyDelta.y)),this._dollyStart.copy(this._dollyEnd),this.zoomToCursor&&(this._performCursorZoom=!0,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()),this.update()}_handleMouseMovePan(t){this._panEnd.set(t.clientX,t.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(t){this._updateZoomParameters(t.clientX,t.clientY),t.deltaY<0?this._dollyIn(this._getZoomScale(t.deltaY)):t.deltaY>0&&this._dollyOut(this._getZoomScale(t.deltaY)),this.update()}_handleKeyDown(t){let e=!1;switch(t.code){case this.keys.UP:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateUp(bn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,this.keyPanSpeed),e=!0;break;case this.keys.BOTTOM:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateUp(-bn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,-this.keyPanSpeed),e=!0;break;case this.keys.LEFT:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateLeft(bn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(this.keyPanSpeed,0),e=!0;break;case this.keys.RIGHT:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateLeft(-bn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(-this.keyPanSpeed,0),e=!0;break}e&&(t.preventDefault(),this.update())}_handleTouchStartRotate(t){if(this._pointers.length===1)this._rotateStart.set(t.pageX,t.pageY);else{let e=this._getSecondPointerPosition(t),s=.5*(t.pageX+e.x),o=.5*(t.pageY+e.y);this._rotateStart.set(s,o)}}_handleTouchStartPan(t){if(this._pointers.length===1)this._panStart.set(t.pageX,t.pageY);else{let e=this._getSecondPointerPosition(t),s=.5*(t.pageX+e.x),o=.5*(t.pageY+e.y);this._panStart.set(s,o)}}_handleTouchStartDolly(t){let e=this._getSecondPointerPosition(t),s=t.pageX-e.x,o=t.pageY-e.y,a=Math.sqrt(s*s+o*o);this._dollyStart.set(0,a)}_handleTouchStartDollyPan(t){this.enableZoom&&this._handleTouchStartDolly(t),this.enablePan&&this._handleTouchStartPan(t)}_handleTouchStartDollyRotate(t){this.enableZoom&&this._handleTouchStartDolly(t),this.enableRotate&&this._handleTouchStartRotate(t)}_handleTouchMoveRotate(t){if(this._pointers.length==1)this._rotateEnd.set(t.pageX,t.pageY);else{let s=this._getSecondPointerPosition(t),o=.5*(t.pageX+s.x),a=.5*(t.pageY+s.y);this._rotateEnd.set(o,a)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let e=this.domElement;this._rotateLeft(bn*this._rotateDelta.x/e.clientHeight),this._rotateUp(bn*this._rotateDelta.y/e.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(t){if(this._pointers.length===1)this._panEnd.set(t.pageX,t.pageY);else{let e=this._getSecondPointerPosition(t),s=.5*(t.pageX+e.x),o=.5*(t.pageY+e.y);this._panEnd.set(s,o)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(t){let e=this._getSecondPointerPosition(t),s=t.pageX-e.x,o=t.pageY-e.y,a=Math.sqrt(s*s+o*o);this._dollyEnd.set(0,a),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);let c=(t.pageX+e.x)*.5,h=(t.pageY+e.y)*.5;this._updateZoomParameters(c,h)}_handleTouchMoveDollyPan(t){this.enableZoom&&this._handleTouchMoveDolly(t),this.enablePan&&this._handleTouchMovePan(t)}_handleTouchMoveDollyRotate(t){this.enableZoom&&this._handleTouchMoveDolly(t),this.enableRotate&&this._handleTouchMoveRotate(t)}_addPointer(t){this._pointers.push(t.pointerId)}_removePointer(t){delete this._pointerPositions[t.pointerId];for(let e=0;e<this._pointers.length;e++)if(this._pointers[e]==t.pointerId){this._pointers.splice(e,1);return}}_isTrackingPointer(t){for(let e=0;e<this._pointers.length;e++)if(this._pointers[e]==t.pointerId)return!0;return!1}_trackPointer(t){let e=this._pointerPositions[t.pointerId];e===void 0&&(e=new Zt,this._pointerPositions[t.pointerId]=e),e.set(t.pageX,t.pageY)}_getSecondPointerPosition(t){let e=t.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[e]}_customWheelEvent(t){let e=t.deltaMode,s={clientX:t.clientX,clientY:t.clientY,deltaY:t.deltaY};switch(e){case 1:s.deltaY*=16;break;case 2:s.deltaY*=100;break}return t.ctrlKey&&!this._controlActive&&(s.deltaY*=10),s}};function Hx(i){this.enabled!==!1&&(this._pointers.length===0&&(this.domElement.setPointerCapture(i.pointerId),this.domElement.ownerDocument.addEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.addEventListener("pointerup",this._onPointerUp)),!this._isTrackingPointer(i)&&(this._addPointer(i),i.pointerType==="touch"?this._onTouchStart(i):this._onMouseDown(i),this._cursorStyle==="grab"&&(this.domElement.style.cursor="grabbing")))}function Gx(i){this.enabled!==!1&&(i.pointerType==="touch"?this._onTouchMove(i):this._onMouseMove(i))}function Vx(i){switch(this._removePointer(i),this._pointers.length){case 0:this.domElement.releasePointerCapture(i.pointerId),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(yf),this.state=ve.NONE,this._cursorStyle==="grab"&&(this.domElement.style.cursor="grab");break;case 1:let t=this._pointers[0],e=this._pointerPositions[t];this._onTouchStart({pointerId:t,pageX:e.x,pageY:e.y});break}}function Wx(i){let t;switch(i.button){case 0:t=this.mouseButtons.LEFT;break;case 1:t=this.mouseButtons.MIDDLE;break;case 2:t=this.mouseButtons.RIGHT;break;default:t=-1}switch(t){case Xi.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(i),this.state=ve.DOLLY;break;case Xi.ROTATE:if(i.ctrlKey||i.metaKey||i.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(i),this.state=ve.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(i),this.state=ve.ROTATE}break;case Xi.PAN:if(i.ctrlKey||i.metaKey||i.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(i),this.state=ve.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(i),this.state=ve.PAN}break;default:this.state=ve.NONE}this.state!==ve.NONE&&this.dispatchEvent(Sh)}function Xx(i){switch(this.state){case ve.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(i);break;case ve.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(i);break;case ve.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(i);break}}function Zx(i){this.enabled===!1||this.enableZoom===!1||this.state!==ve.NONE||(i.preventDefault(),this.dispatchEvent(Sh),this._handleMouseWheel(this._customWheelEvent(i)),this.dispatchEvent(yf))}function qx(i){this.enabled!==!1&&this._handleKeyDown(i)}function Yx(i){switch(this._trackPointer(i),this._pointers.length){case 1:switch(this.touches.ONE){case Zi.ROTATE:if(this.enableRotate===!1){this.state=ve.NONE;break}this._handleTouchStartRotate(i),this.state=ve.TOUCH_ROTATE;break;case Zi.PAN:if(this.enablePan===!1){this.state=ve.NONE;break}this._handleTouchStartPan(i),this.state=ve.TOUCH_PAN;break;default:this.state=ve.NONE}break;case 2:switch(this.touches.TWO){case Zi.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(i),this.state=ve.TOUCH_DOLLY_PAN;break;case Zi.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(i),this.state=ve.TOUCH_DOLLY_ROTATE;break;default:this.state=ve.NONE}break;default:this.state=ve.NONE}this.state!==ve.NONE&&this.dispatchEvent(Sh)}function Jx(i){switch(this._trackPointer(i),this.state){case ve.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(i),this.update();break;case ve.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(i),this.update();break;case ve.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(i),this.update();break;case ve.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(i),this.update();break;default:this.state=ve.NONE}}function Kx(i){this.enabled!==!1&&i.preventDefault()}function jx(i){i.key==="Control"&&(this._controlActive=!0,this.domElement.ownerDocument.addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function $x(i){i.key==="Control"&&(this._controlActive=!1,this.domElement.ownerDocument.removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}var Uf=$p(Mf());var Sf=`/* required styles */\r
\r
.leaflet-pane,\r
.leaflet-tile,\r
.leaflet-marker-icon,\r
.leaflet-marker-shadow,\r
.leaflet-tile-container,\r
.leaflet-pane > svg,\r
.leaflet-pane > canvas,\r
.leaflet-zoom-box,\r
.leaflet-image-layer,\r
.leaflet-layer {\r
	position: absolute;\r
	left: 0;\r
	top: 0;\r
	}\r
.leaflet-container {\r
	overflow: hidden;\r
	}\r
.leaflet-tile,\r
.leaflet-marker-icon,\r
.leaflet-marker-shadow {\r
	-webkit-user-select: none;\r
	   -moz-user-select: none;\r
	        user-select: none;\r
	  -webkit-user-drag: none;\r
	}\r
/* Prevents IE11 from highlighting tiles in blue */\r
.leaflet-tile::selection {\r
	background: transparent;\r
}\r
/* Safari renders non-retina tile on retina better with this, but Chrome is worse */\r
.leaflet-safari .leaflet-tile {\r
	image-rendering: -webkit-optimize-contrast;\r
	}\r
/* hack that prevents hw layers "stretching" when loading new tiles */\r
.leaflet-safari .leaflet-tile-container {\r
	width: 1600px;\r
	height: 1600px;\r
	-webkit-transform-origin: 0 0;\r
	}\r
.leaflet-marker-icon,\r
.leaflet-marker-shadow {\r
	display: block;\r
	}\r
/* .leaflet-container svg: reset svg max-width decleration shipped in Joomla! (joomla.org) 3.x */\r
/* .leaflet-container img: map is broken in FF if you have max-width: 100% on tiles */\r
.leaflet-container .leaflet-overlay-pane svg {\r
	max-width: none !important;\r
	max-height: none !important;\r
	}\r
.leaflet-container .leaflet-marker-pane img,\r
.leaflet-container .leaflet-shadow-pane img,\r
.leaflet-container .leaflet-tile-pane img,\r
.leaflet-container img.leaflet-image-layer,\r
.leaflet-container .leaflet-tile {\r
	max-width: none !important;\r
	max-height: none !important;\r
	width: auto;\r
	padding: 0;\r
	}\r
\r
.leaflet-container img.leaflet-tile {\r
	/* See: https://bugs.chromium.org/p/chromium/issues/detail?id=600120 */\r
	mix-blend-mode: plus-lighter;\r
}\r
\r
.leaflet-container.leaflet-touch-zoom {\r
	-ms-touch-action: pan-x pan-y;\r
	touch-action: pan-x pan-y;\r
	}\r
.leaflet-container.leaflet-touch-drag {\r
	-ms-touch-action: pinch-zoom;\r
	/* Fallback for FF which doesn't support pinch-zoom */\r
	touch-action: none;\r
	touch-action: pinch-zoom;\r
}\r
.leaflet-container.leaflet-touch-drag.leaflet-touch-zoom {\r
	-ms-touch-action: none;\r
	touch-action: none;\r
}\r
.leaflet-container {\r
	-webkit-tap-highlight-color: transparent;\r
}\r
.leaflet-container a {\r
	-webkit-tap-highlight-color: rgba(51, 181, 229, 0.4);\r
}\r
.leaflet-tile {\r
	filter: inherit;\r
	visibility: hidden;\r
	}\r
.leaflet-tile-loaded {\r
	visibility: inherit;\r
	}\r
.leaflet-zoom-box {\r
	width: 0;\r
	height: 0;\r
	-moz-box-sizing: border-box;\r
	     box-sizing: border-box;\r
	z-index: 800;\r
	}\r
/* workaround for https://bugzilla.mozilla.org/show_bug.cgi?id=888319 */\r
.leaflet-overlay-pane svg {\r
	-moz-user-select: none;\r
	}\r
\r
.leaflet-pane         { z-index: 400; }\r
\r
.leaflet-tile-pane    { z-index: 200; }\r
.leaflet-overlay-pane { z-index: 400; }\r
.leaflet-shadow-pane  { z-index: 500; }\r
.leaflet-marker-pane  { z-index: 600; }\r
.leaflet-tooltip-pane   { z-index: 650; }\r
.leaflet-popup-pane   { z-index: 700; }\r
\r
.leaflet-map-pane canvas { z-index: 100; }\r
.leaflet-map-pane svg    { z-index: 200; }\r
\r
.leaflet-vml-shape {\r
	width: 1px;\r
	height: 1px;\r
	}\r
.lvml {\r
	behavior: url(#default#VML);\r
	display: inline-block;\r
	position: absolute;\r
	}\r
\r
\r
/* control positioning */\r
\r
.leaflet-control {\r
	position: relative;\r
	z-index: 800;\r
	pointer-events: visiblePainted; /* IE 9-10 doesn't have auto */\r
	pointer-events: auto;\r
	}\r
.leaflet-top,\r
.leaflet-bottom {\r
	position: absolute;\r
	z-index: 1000;\r
	pointer-events: none;\r
	}\r
.leaflet-top {\r
	top: 0;\r
	}\r
.leaflet-right {\r
	right: 0;\r
	}\r
.leaflet-bottom {\r
	bottom: 0;\r
	}\r
.leaflet-left {\r
	left: 0;\r
	}\r
.leaflet-control {\r
	float: left;\r
	clear: both;\r
	}\r
.leaflet-right .leaflet-control {\r
	float: right;\r
	}\r
.leaflet-top .leaflet-control {\r
	margin-top: 10px;\r
	}\r
.leaflet-bottom .leaflet-control {\r
	margin-bottom: 10px;\r
	}\r
.leaflet-left .leaflet-control {\r
	margin-left: 10px;\r
	}\r
.leaflet-right .leaflet-control {\r
	margin-right: 10px;\r
	}\r
\r
\r
/* zoom and fade animations */\r
\r
.leaflet-fade-anim .leaflet-popup {\r
	opacity: 0;\r
	-webkit-transition: opacity 0.2s linear;\r
	   -moz-transition: opacity 0.2s linear;\r
	        transition: opacity 0.2s linear;\r
	}\r
.leaflet-fade-anim .leaflet-map-pane .leaflet-popup {\r
	opacity: 1;\r
	}\r
.leaflet-zoom-animated {\r
	-webkit-transform-origin: 0 0;\r
	    -ms-transform-origin: 0 0;\r
	        transform-origin: 0 0;\r
	}\r
svg.leaflet-zoom-animated {\r
	will-change: transform;\r
}\r
\r
.leaflet-zoom-anim .leaflet-zoom-animated {\r
	-webkit-transition: -webkit-transform 0.25s cubic-bezier(0,0,0.25,1);\r
	   -moz-transition:    -moz-transform 0.25s cubic-bezier(0,0,0.25,1);\r
	        transition:         transform 0.25s cubic-bezier(0,0,0.25,1);\r
	}\r
.leaflet-zoom-anim .leaflet-tile,\r
.leaflet-pan-anim .leaflet-tile {\r
	-webkit-transition: none;\r
	   -moz-transition: none;\r
	        transition: none;\r
	}\r
\r
.leaflet-zoom-anim .leaflet-zoom-hide {\r
	visibility: hidden;\r
	}\r
\r
\r
/* cursors */\r
\r
.leaflet-interactive {\r
	cursor: pointer;\r
	}\r
.leaflet-grab {\r
	cursor: -webkit-grab;\r
	cursor:    -moz-grab;\r
	cursor:         grab;\r
	}\r
.leaflet-crosshair,\r
.leaflet-crosshair .leaflet-interactive {\r
	cursor: crosshair;\r
	}\r
.leaflet-popup-pane,\r
.leaflet-control {\r
	cursor: auto;\r
	}\r
.leaflet-dragging .leaflet-grab,\r
.leaflet-dragging .leaflet-grab .leaflet-interactive,\r
.leaflet-dragging .leaflet-marker-draggable {\r
	cursor: move;\r
	cursor: -webkit-grabbing;\r
	cursor:    -moz-grabbing;\r
	cursor:         grabbing;\r
	}\r
\r
/* marker & overlays interactivity */\r
.leaflet-marker-icon,\r
.leaflet-marker-shadow,\r
.leaflet-image-layer,\r
.leaflet-pane > svg path,\r
.leaflet-tile-container {\r
	pointer-events: none;\r
	}\r
\r
.leaflet-marker-icon.leaflet-interactive,\r
.leaflet-image-layer.leaflet-interactive,\r
.leaflet-pane > svg path.leaflet-interactive,\r
svg.leaflet-image-layer.leaflet-interactive path {\r
	pointer-events: visiblePainted; /* IE 9-10 doesn't have auto */\r
	pointer-events: auto;\r
	}\r
\r
/* visual tweaks */\r
\r
.leaflet-container {\r
	background: #ddd;\r
	outline-offset: 1px;\r
	}\r
.leaflet-container a {\r
	color: #0078A8;\r
	}\r
.leaflet-zoom-box {\r
	border: 2px dotted #38f;\r
	background: rgba(255,255,255,0.5);\r
	}\r
\r
\r
/* general typography */\r
.leaflet-container {\r
	font-family: "Helvetica Neue", Arial, Helvetica, sans-serif;\r
	font-size: 12px;\r
	font-size: 0.75rem;\r
	line-height: 1.5;\r
	}\r
\r
\r
/* general toolbar styles */\r
\r
.leaflet-bar {\r
	box-shadow: 0 1px 5px rgba(0,0,0,0.65);\r
	border-radius: 4px;\r
	}\r
.leaflet-bar a {\r
	background-color: #fff;\r
	border-bottom: 1px solid #ccc;\r
	width: 26px;\r
	height: 26px;\r
	line-height: 26px;\r
	display: block;\r
	text-align: center;\r
	text-decoration: none;\r
	color: black;\r
	}\r
.leaflet-bar a,\r
.leaflet-control-layers-toggle {\r
	background-position: 50% 50%;\r
	background-repeat: no-repeat;\r
	display: block;\r
	}\r
.leaflet-bar a:hover,\r
.leaflet-bar a:focus {\r
	background-color: #f4f4f4;\r
	}\r
.leaflet-bar a:first-child {\r
	border-top-left-radius: 4px;\r
	border-top-right-radius: 4px;\r
	}\r
.leaflet-bar a:last-child {\r
	border-bottom-left-radius: 4px;\r
	border-bottom-right-radius: 4px;\r
	border-bottom: none;\r
	}\r
.leaflet-bar a.leaflet-disabled {\r
	cursor: default;\r
	background-color: #f4f4f4;\r
	color: #bbb;\r
	}\r
\r
.leaflet-touch .leaflet-bar a {\r
	width: 30px;\r
	height: 30px;\r
	line-height: 30px;\r
	}\r
.leaflet-touch .leaflet-bar a:first-child {\r
	border-top-left-radius: 2px;\r
	border-top-right-radius: 2px;\r
	}\r
.leaflet-touch .leaflet-bar a:last-child {\r
	border-bottom-left-radius: 2px;\r
	border-bottom-right-radius: 2px;\r
	}\r
\r
/* zoom control */\r
\r
.leaflet-control-zoom-in,\r
.leaflet-control-zoom-out {\r
	font: bold 18px 'Lucida Console', Monaco, monospace;\r
	text-indent: 1px;\r
	}\r
\r
.leaflet-touch .leaflet-control-zoom-in, .leaflet-touch .leaflet-control-zoom-out  {\r
	font-size: 22px;\r
	}\r
\r
\r
/* layers control */\r
\r
.leaflet-control-layers {\r
	box-shadow: 0 1px 5px rgba(0,0,0,0.4);\r
	background: #fff;\r
	border-radius: 5px;\r
	}\r
.leaflet-control-layers-toggle {\r
	background-image: url(images/layers.png);\r
	width: 36px;\r
	height: 36px;\r
	}\r
.leaflet-retina .leaflet-control-layers-toggle {\r
	background-image: url(images/layers-2x.png);\r
	background-size: 26px 26px;\r
	}\r
.leaflet-touch .leaflet-control-layers-toggle {\r
	width: 44px;\r
	height: 44px;\r
	}\r
.leaflet-control-layers .leaflet-control-layers-list,\r
.leaflet-control-layers-expanded .leaflet-control-layers-toggle {\r
	display: none;\r
	}\r
.leaflet-control-layers-expanded .leaflet-control-layers-list {\r
	display: block;\r
	position: relative;\r
	}\r
.leaflet-control-layers-expanded {\r
	padding: 6px 10px 6px 6px;\r
	color: #333;\r
	background: #fff;\r
	}\r
.leaflet-control-layers-scrollbar {\r
	overflow-y: scroll;\r
	overflow-x: hidden;\r
	padding-right: 5px;\r
	}\r
.leaflet-control-layers-selector {\r
	margin-top: 2px;\r
	position: relative;\r
	top: 1px;\r
	}\r
.leaflet-control-layers label {\r
	display: block;\r
	font-size: 13px;\r
	font-size: 1.08333em;\r
	}\r
.leaflet-control-layers-separator {\r
	height: 0;\r
	border-top: 1px solid #ddd;\r
	margin: 5px -10px 5px -6px;\r
	}\r
\r
/* Default icon URLs */\r
.leaflet-default-icon-path { /* used only in path-guessing heuristic, see L.Icon.Default */\r
	background-image: url(images/marker-icon.png);\r
	}\r
\r
\r
/* attribution and scale controls */\r
\r
.leaflet-container .leaflet-control-attribution {\r
	background: #fff;\r
	background: rgba(255, 255, 255, 0.8);\r
	margin: 0;\r
	}\r
.leaflet-control-attribution,\r
.leaflet-control-scale-line {\r
	padding: 0 5px;\r
	color: #333;\r
	line-height: 1.4;\r
	}\r
.leaflet-control-attribution a {\r
	text-decoration: none;\r
	}\r
.leaflet-control-attribution a:hover,\r
.leaflet-control-attribution a:focus {\r
	text-decoration: underline;\r
	}\r
.leaflet-attribution-flag {\r
	display: inline !important;\r
	vertical-align: baseline !important;\r
	width: 1em;\r
	height: 0.6669em;\r
	}\r
.leaflet-left .leaflet-control-scale {\r
	margin-left: 5px;\r
	}\r
.leaflet-bottom .leaflet-control-scale {\r
	margin-bottom: 5px;\r
	}\r
.leaflet-control-scale-line {\r
	border: 2px solid #777;\r
	border-top: none;\r
	line-height: 1.1;\r
	padding: 2px 5px 1px;\r
	white-space: nowrap;\r
	-moz-box-sizing: border-box;\r
	     box-sizing: border-box;\r
	background: rgba(255, 255, 255, 0.8);\r
	text-shadow: 1px 1px #fff;\r
	}\r
.leaflet-control-scale-line:not(:first-child) {\r
	border-top: 2px solid #777;\r
	border-bottom: none;\r
	margin-top: -2px;\r
	}\r
.leaflet-control-scale-line:not(:first-child):not(:last-child) {\r
	border-bottom: 2px solid #777;\r
	}\r
\r
.leaflet-touch .leaflet-control-attribution,\r
.leaflet-touch .leaflet-control-layers,\r
.leaflet-touch .leaflet-bar {\r
	box-shadow: none;\r
	}\r
.leaflet-touch .leaflet-control-layers,\r
.leaflet-touch .leaflet-bar {\r
	border: 2px solid rgba(0,0,0,0.2);\r
	background-clip: padding-box;\r
	}\r
\r
\r
/* popup */\r
\r
.leaflet-popup {\r
	position: absolute;\r
	text-align: center;\r
	margin-bottom: 20px;\r
	}\r
.leaflet-popup-content-wrapper {\r
	padding: 1px;\r
	text-align: left;\r
	border-radius: 12px;\r
	}\r
.leaflet-popup-content {\r
	margin: 13px 24px 13px 20px;\r
	line-height: 1.3;\r
	font-size: 13px;\r
	font-size: 1.08333em;\r
	min-height: 1px;\r
	}\r
.leaflet-popup-content p {\r
	margin: 17px 0;\r
	margin: 1.3em 0;\r
	}\r
.leaflet-popup-tip-container {\r
	width: 40px;\r
	height: 20px;\r
	position: absolute;\r
	left: 50%;\r
	margin-top: -1px;\r
	margin-left: -20px;\r
	overflow: hidden;\r
	pointer-events: none;\r
	}\r
.leaflet-popup-tip {\r
	width: 17px;\r
	height: 17px;\r
	padding: 1px;\r
\r
	margin: -10px auto 0;\r
	pointer-events: auto;\r
\r
	-webkit-transform: rotate(45deg);\r
	   -moz-transform: rotate(45deg);\r
	    -ms-transform: rotate(45deg);\r
	        transform: rotate(45deg);\r
	}\r
.leaflet-popup-content-wrapper,\r
.leaflet-popup-tip {\r
	background: white;\r
	color: #333;\r
	box-shadow: 0 3px 14px rgba(0,0,0,0.4);\r
	}\r
.leaflet-container a.leaflet-popup-close-button {\r
	position: absolute;\r
	top: 0;\r
	right: 0;\r
	border: none;\r
	text-align: center;\r
	width: 24px;\r
	height: 24px;\r
	font: 16px/24px Tahoma, Verdana, sans-serif;\r
	color: #757575;\r
	text-decoration: none;\r
	background: transparent;\r
	}\r
.leaflet-container a.leaflet-popup-close-button:hover,\r
.leaflet-container a.leaflet-popup-close-button:focus {\r
	color: #585858;\r
	}\r
.leaflet-popup-scrolled {\r
	overflow: auto;\r
	}\r
\r
.leaflet-oldie .leaflet-popup-content-wrapper {\r
	-ms-zoom: 1;\r
	}\r
.leaflet-oldie .leaflet-popup-tip {\r
	width: 24px;\r
	margin: 0 auto;\r
\r
	-ms-filter: "progid:DXImageTransform.Microsoft.Matrix(M11=0.70710678, M12=0.70710678, M21=-0.70710678, M22=0.70710678)";\r
	filter: progid:DXImageTransform.Microsoft.Matrix(M11=0.70710678, M12=0.70710678, M21=-0.70710678, M22=0.70710678);\r
	}\r
\r
.leaflet-oldie .leaflet-control-zoom,\r
.leaflet-oldie .leaflet-control-layers,\r
.leaflet-oldie .leaflet-popup-content-wrapper,\r
.leaflet-oldie .leaflet-popup-tip {\r
	border: 1px solid #999;\r
	}\r
\r
\r
/* div icon */\r
\r
.leaflet-div-icon {\r
	background: #fff;\r
	border: 1px solid #666;\r
	}\r
\r
\r
/* Tooltip */\r
/* Base styles for the element that has a tooltip */\r
.leaflet-tooltip {\r
	position: absolute;\r
	padding: 6px;\r
	background-color: #fff;\r
	border: 1px solid #fff;\r
	border-radius: 3px;\r
	color: #222;\r
	white-space: nowrap;\r
	-webkit-user-select: none;\r
	-moz-user-select: none;\r
	-ms-user-select: none;\r
	user-select: none;\r
	pointer-events: none;\r
	box-shadow: 0 1px 3px rgba(0,0,0,0.4);\r
	}\r
.leaflet-tooltip.leaflet-interactive {\r
	cursor: pointer;\r
	pointer-events: auto;\r
	}\r
.leaflet-tooltip-top:before,\r
.leaflet-tooltip-bottom:before,\r
.leaflet-tooltip-left:before,\r
.leaflet-tooltip-right:before {\r
	position: absolute;\r
	pointer-events: none;\r
	border: 6px solid transparent;\r
	background: transparent;\r
	content: "";\r
	}\r
\r
/* Directions */\r
\r
.leaflet-tooltip-bottom {\r
	margin-top: 6px;\r
}\r
.leaflet-tooltip-top {\r
	margin-top: -6px;\r
}\r
.leaflet-tooltip-bottom:before,\r
.leaflet-tooltip-top:before {\r
	left: 50%;\r
	margin-left: -6px;\r
	}\r
.leaflet-tooltip-top:before {\r
	bottom: 0;\r
	margin-bottom: -12px;\r
	border-top-color: #fff;\r
	}\r
.leaflet-tooltip-bottom:before {\r
	top: 0;\r
	margin-top: -12px;\r
	margin-left: -6px;\r
	border-bottom-color: #fff;\r
	}\r
.leaflet-tooltip-left {\r
	margin-left: -6px;\r
}\r
.leaflet-tooltip-right {\r
	margin-left: 6px;\r
}\r
.leaflet-tooltip-left:before,\r
.leaflet-tooltip-right:before {\r
	top: 50%;\r
	margin-top: -6px;\r
	}\r
.leaflet-tooltip-left:before {\r
	right: 0;\r
	margin-right: -12px;\r
	border-left-color: #fff;\r
	}\r
.leaflet-tooltip-right:before {\r
	left: 0;\r
	margin-left: -12px;\r
	border-right-color: #fff;\r
	}\r
\r
/* Printing */\r
\r
@media print {\r
	/* Prevent printers from removing background-images of controls. */\r
	.leaflet-control {\r
		-webkit-print-color-adjust: exact;\r
		print-color-adjust: exact;\r
		}\r
	}\r
`;var ty={"calendar-arrow-down":'<path d="m15 18 3 3v-6" /> <path d="M16 2v3" /> <path d="m18 21 3-3" /> <path d="M21 12.343V5a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h7.37" /> <path d="M3 9h18" /> <path d="M8 2v3" />',"building-2":'<path d="M10 12h4" /> <path d="M10 8h4" /> <path d="M14 21v-3a2 2 0 0 0-4 0v3" /> <path d="M6 10H4a2 2 0 0 0-2 2v7a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V9a2 2 0 0 0-2-2h-2" /> <path d="M6 21V5a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2v16" />',hammer:'<path d="m15 12-9.373 9.373a1 1 0 0 1-3.001-3L12 9" /> <path d="m18 15 4-4" /> <path d="m21.5 11.5-1.914-1.914A2 2 0 0 1 19 8.172v-.344a2 2 0 0 0-.586-1.414l-1.657-1.657A6 6 0 0 0 12.516 3H9l1.243 1.243A6 6 0 0 1 12 8.485V10l2 2h1.172a2 2 0 0 1 1.414.586L18.5 14.5" />',wrench:'<path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.106-3.105c.32-.322.863-.22.983.218a6 6 0 0 1-8.259 7.057l-7.91 7.91a1 1 0 0 1-2.999-3l7.91-7.91a6 6 0 0 1 7.057-8.259c.438.12.54.662.219.984z" />',"chevron-right":'<path d="m9 18 6-6-6-6" />',phone:'<path d="M13.832 16.568a1 1 0 0 0 1.213-.303l.355-.465A2 2 0 0 1 17 15h3a2 2 0 0 1 2 2v3a2 2 0 0 1-2 2A18 18 0 0 1 2 4a2 2 0 0 1 2-2h3a2 2 0 0 1 2 2v3a2 2 0 0 1-.8 1.6l-.468.351a1 1 0 0 0-.292 1.233 14 14 0 0 0 6.392 6.384" />',search:'<path d="m21 21-4.34-4.34" /> <circle cx="11" cy="11" r="8" />',bell:'<path d="M10.268 21a2 2 0 0 0 3.464 0" /> <path d="M3.262 15.326A1 1 0 0 0 4 17h16a1 1 0 0 0 .74-1.673C19.41 13.956 18 12.499 18 8A6 6 0 0 0 6 8c0 4.499-1.411 5.956-2.738 7.326" />',"chevron-down":'<path d="m6 9 6 6 6-6" />',"trash-2":'<path d="M10 11v6" /> <path d="M14 11v6" /> <path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6" /> <path d="M3 6h18" /> <path d="M8 6V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2" />',calendar:'<path d="M8 2v3" /> <path d="M16 2v3" /> <rect x="3" y="3" width="18" height="18" rx="2" /> <path d="M3 9h18" />',save:'<path d="M15.2 3a2 2 0 0 1 1.4.6l3.8 3.8a2 2 0 0 1 .6 1.4V19a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2z" /> <path d="M17 21v-7a1 1 0 0 0-1-1H8a1 1 0 0 0-1 1v7" /> <path d="M7 3v4a1 1 0 0 0 1 1h7" />',x:'<path d="M18 6 6 18" /> <path d="m6 6 12 12" />',"grip-vertical":'<circle cx="9" cy="12" r="1" /> <circle cx="9" cy="5" r="1" /> <circle cx="9" cy="19" r="1" /> <circle cx="15" cy="12" r="1" /> <circle cx="15" cy="5" r="1" /> <circle cx="15" cy="19" r="1" />',zap:'<path d="M15.914 4a1.5 1.5 0 0 0-2.474-1.561l-9 9A1.5 1.5 0 0 0 5.5 14h4.002a.5.5 0 0 1 .471.666L8.086 20a1.5 1.5 0 0 0 2.475 1.56l9-9A1.5 1.5 0 0 0 18.5 10h-3.997a.5.5 0 0 1-.472-.667z" />',"clipboard-list":'<rect width="8" height="4" x="8" y="2" rx="1" ry="1" /> <path d="M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2" /> <path d="M12 11h4" /> <path d="M12 16h4" /> <path d="M8 11h.01" /> <path d="M8 16h.01" />',car:'<path d="M19 17h2c.6 0 1-.4 1-1v-3c0-.9-.7-1.7-1.5-1.9C18.7 10.6 16 10 16 10s-1.3-1.4-2.2-2.3c-.5-.4-1.1-.7-1.8-.7H5c-.6 0-1.1.4-1.4.9l-1.4 2.9A3.7 3.7 0 0 0 2 12v4c0 .6.4 1 1 1h2" /> <circle cx="7" cy="17" r="2" /> <path d="M9 17h6" /> <circle cx="17" cy="17" r="2" />',minus:'<path d="M5 12h14" />',"rotate-ccw":'<path d="M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8" /> <path d="M3 3v5h5" />',"undo-2":'<path d="M9 14 4 9l5-5" /> <path d="M4 9h10.5a5.5 5.5 0 0 1 5.5 5.5 5.5 5.5 0 0 1-5.5 5.5H11" />',"map-pin":'<path d="M20 10c0 4.993-5.539 10.193-7.399 11.799a1 1 0 0 1-1.202 0C9.539 20.193 4 14.993 4 10a8 8 0 0 1 16 0" /> <circle cx="12" cy="10" r="3" />',navigation:'<path d="M10.03 15.76a3 3 0 0 0-1.8-1.8l-5.71-2.08a1 1 0 0 1 .1-1.8l17-7a1 1 0 0 1 1.3 1.3l-7 17a1 1 0 0 1-1.86-.04z" />',pencil:'<path d="M21.174 6.812a1 1 0 0 0-3.986-3.987L3.842 16.174a2 2 0 0 0-.5.83l-1.321 4.352a.5.5 0 0 0 .623.622l4.353-1.32a2 2 0 0 0 .83-.497z" /> <path d="m15 5 4 4" />',upload:'<path d="M12 3v12" /> <path d="m17 8-5-5-5 5" /> <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />',download:'<path d="M12 15V3" /> <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" /> <path d="m7 10 5 5 5-5" />',box:'<path d="M21 8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16Z" /> <path d="m3.3 7 8.7 5 8.7-5" /> <path d="M12 22V12" />',calculator:'<rect width="16" height="20" x="4" y="2" rx="2" /> <line x1="8" x2="16" y1="6" y2="6" /> <line x1="16" x2="16" y1="14" y2="18" /> <path d="M16 10h.01" /> <path d="M12 10h.01" /> <path d="M8 10h.01" /> <path d="M12 14h.01" /> <path d="M8 14h.01" /> <path d="M12 18h.01" /> <path d="M8 18h.01" />',folder:'<path d="M20 20a2 2 0 0 0 2-2V8a2 2 0 0 0-2-2h-7.9a2 2 0 0 1-1.69-.9L9.6 3.9A2 2 0 0 0 7.93 3H4a2 2 0 0 0-2 2v13a2 2 0 0 0 2 2Z" />',"chevron-left":'<path d="m15 18-6-6 6-6" />',check:'<path d="M20 6 9 17l-5-5" />',monitor:'<rect width="20" height="14" x="2" y="3" rx="2" /> <line x1="8" x2="16" y1="21" y2="21" /> <line x1="12" x2="12" y1="17" y2="21" />',smartphone:'<rect x="6" y="2" width="12" height="20" rx="2" ry="2" /> <path d="M12 18h.01" />',"pencil-ruler":'<path d="M13 7 8.7 2.7a2.41 2.41 0 0 0-3.4 0L2.7 5.3a2.41 2.41 0 0 0 0 3.4L7 13" /> <path d="m8 6 2-2" /> <path d="m18 16 2-2" /> <path d="m17 11 4.3 4.3c.94.94.94 2.46 0 3.4l-2.6 2.6c-.94.94-2.46.94-3.4 0L11 17" /> <path d="M21.174 6.812a1 1 0 0 0-3.986-3.987L3.842 16.174a2 2 0 0 0-.5.83l-1.321 4.352a.5.5 0 0 0 .623.622l4.353-1.32a2 2 0 0 0 .83-.497z" /> <path d="m15 5 4 4" />',plus:'<path d="M5 12h14" /> <path d="M12 5v14" />'},Qt=i=>'<svg class="ic" viewBox="0 0 24 24" aria-hidden="true">'+ty[i]+"</svg>",xt=(i,t=document)=>t.querySelector(i),ge=(i,t=document)=>[...t.querySelectorAll(i)],hr={대기실:[0,0,5e3,4e3,36.27],상담실:[5100,0,8e3,4e3,31.23],원장실:[8100,0,12e3,4e3,33.03],복도:[0,4100,12e3,5600,49.05],진료실1:[0,5700,3500,9e3,27.93],진료실2:[3600,5700,7100,9e3,27.93],"X-ray실":[7200,5700,9400,9e3,24.09],소독실:[9500,5700,12e3,9e3,25.95]},Ph=[[1e3,-200,2800,0],[3e3,4e3,4500,4100],[6e3,4e3,6900,4100],[9500,4e3,10400,4100],[1200,5600,2300,5700],[4800,5600,5900,5700],[7800,5600,8900,5700],[10200,5600,11100,5700]],Rh=[[8800,-200,11300,0],[800,9e3,2800,9200],[4400,9e3,6400,9200]],Lh=i=>(i[2]-i[0])*(i[3]-i[1])/1e6,un=i=>Math.round(i).toLocaleString("ko-KR"),Ff=i=>9e3-i,wh=(i,t)=>'<rect class="'+t+'" x="'+i[0]+'" y="'+Ff(i[3])+'" width="'+(i[2]-i[0])+'" height="'+(i[3]-i[1])+'"/>';function wf(i){let t='<svg class="plan" viewBox="-450 -450 12900 9900" role="'+(i?"group":"img")+'" aria-label="샘플 평면도"><rect class="wall" x="-200" y="-200" width="12400" height="9400"/>';for(let e in hr){let s=hr[e],o=(s[0]+s[2])/2,a=Ff((s[1]+s[3])/2);t+=i?'<g class="room" data-r="'+e+'" tabindex="0" role="button" aria-label="'+e+'">':"<g>",t+=wh(s,"fl")+'<text x="'+o+'" y="'+(a-30)+'" class="rn">'+e+'</text><text x="'+o+'" y="'+(a+390)+'" class="ra">'+Lh(s).toFixed(1)+"㎡</text></g>"}return Ph.forEach(e=>t+=wh(e,"door")),Rh.forEach(e=>t+=wh(e,"win")),t+"</svg>"}var ey=[["A-01","바닥재",103.81,"㎡",2e4,1],["A-02","벽 석고보드",255.48,"㎡",1e4,1],["A-03","벽 도장",255.48,"㎡",1e4,1],["A-04","천장 석고보드",103.81,"㎡",1e4,1],["A-05","천장 도장",103.81,"㎡",1e4,1],["A-06","문",8,"개",1e5,0],["B-01","전기",1,"식",1e6,0],["B-02","설비",1,"식",1e6,0],["B-03","철거",1,"식",1e6,0]],ny=()=>ey.map(i=>({no:i[0],nm:i[1],u:i[3],l:i[5],v:[{q:i[2],p:i[4]},{q:i[2],p:i[4]}]})),Bf=["도면","검토","견적","완료"],or=i=>({nm:"",ty:"",st:0,ad:"",ad2:"",zip:"",bld:"",ll:null,th:"",dt:"오늘",who:"",tel:"",logo:"",bud:0,beg:"",opn:"",memo:"",todo:[],ex:[],q:ny(),loss:10,ver:1,...i}),zf=()=>{let i=[or({nm:"예시 치과",ty:"치과",st:2,ad:"서울 서초구 남부순환로 2584",ll:[37.4836087,127.0327736],th:"img/t0.jpg",who:"원장님",tel:"010-0000-0000",logo:"예시 치과 (갈색 글자)",bud:15e6,opn:"2027-03-02",memo:"대기실 바닥은 밝은 나무색으로 하고 싶어 하심.",todo:[{t:"바닥재 단가 다시 확인",d:Date.now()-864e5,a:"",f:0,x:0},{t:"로고 파일 받기",d:Date.now()-2592e5,a:"",f:Date.now()-864e5,x:0}]}),or({nm:"예시 성형외과",ty:"성형외과",st:1,ad:"서울 송파구 올림픽로 326",ll:[37.5145656,127.1060321]}),or({nm:"예시 의원",ty:"의원",st:2,ad:"경기 성남시 중원구 성남대로 997",ll:[37.420094,127.1266095],th:"img/t2.jpg",dt:"어제"}),or({nm:"예시 피부과",ty:"피부과",ad:"경기 수원시 팔달구 효원로 241",ll:[37.2634787,127.0287097],dt:"12월 24일",bud:2e7}),or({nm:"예시 한의원",ty:"한의원",st:3,ad:"경기 고양시 덕양구 고양시청로 10",ll:[37.658378,126.8319401],th:"img/t4.jpg",dt:"12월 11일"})];return i[0].q[0].v[1].p=3e4,i},kf="hesed-demo-1",zt;try{zt=JSON.parse(localStorage.getItem(kf))}catch{}(!Array.isArray(zt)||!zt.length)&&(zt=zf());zt.forEach(i=>{["아직 없음","시안 보는 중","확정"].includes(i.logo)&&(i.logo="")});zt.forEach(i=>i.todo=i.todo.map(t=>Array.isArray(t)?{t:t[0],d:Date.now(),a:"",f:t[1]?Date.now():0,x:0}:t));var Tf={"예시 성형외과":[["상담실 유리문 사양 확인",0,[1,9]],["수술실 콘센트 위치 원장님께 문의",2],["현장 실측",5,0,3]],"예시 의원":[["2차 견적서 발송",1,[2,14]],["간판 시안 요청",3],["철거 일정 조율",4],[`엘리베이터 사용 시간 관리실에 문의
자재 반입은 오전만 가능한지, 폐기물은 어디에 모아 두는지, 주차는 몇 대까지 되는지 확인`,6]],"예시 피부과":[["건물 도면 요청",1,[-1,10]]],"예시 한의원":[["보수: 대기실 벽 도장 들뜸",0,[2,10]],["보수: 진료실 문 닫힘 조정",12,0,8]]},iy=(i,t)=>{let e=new Date;e.setDate(e.getDate()+i),e.setHours(t,0,0,0);let s=o=>String(o).padStart(2,"0");return e.getFullYear()+"-"+s(e.getMonth()+1)+"-"+s(e.getDate())+"T"+s(t)+":00"},Hf=()=>zt.forEach(i=>{!i.todo.length&&Tf[i.nm]&&(i.todo=Tf[i.nm].map(([t,e,s,o])=>({t,d:Date.now()-e*864e5,a:s?iy(...s):"",f:o?Date.now()-o*864e5:0,x:0})))});Hf();var Gf=()=>zt.forEach(i=>i.todo.forEach(t=>{t.g===void 0&&(t.g=/^보수:/.test(t.t)?"보수":"",t.t=t.t.replace(/^보수:\s*/,""))}));Gf();var ur=0,Le=()=>zt[ur],$i=()=>{try{localStorage.setItem(kf,JSON.stringify(zt))}catch{}},ar=()=>{Le().dt="오늘",$i()},sy=(i,t)=>i.q.filter(e=>e.v[t]),Nh=(i,t,e=Le())=>i.v[t]?i.v[t].q*(i.l?1+e.loss/100:1)*i.v[t].p:0,lr=(i,t=Le())=>t.q.reduce((e,s)=>e+Nh(s,i,t),0),li=i=>parseFloat(String(i).replace(/[^\d.]/g,""))||0,ry={"0-1":[9,8.3,"}}wcFebjfWXdGeDb@wKktAyr@{pBsg@aeCcB}Cmu@ym@iAOiGzA}@mSeD{UiNal@`DcAd@xBu@Z"],"0-2":[17,14.4,"}}wcFebjfWXdGeDb@}JuqAsLm]l@oBzi@eV|zBoyBfGyE|YqNxJsD|Ks@~JfAvW~Gl]~AhM}@nXgOrHyHhFwHrHcQt`@alAhOa\\M{n@rEyuBhAkArKd@TvP}HL?}D"],"0-3":[30,29.6,"}}wcFebjfWXdGeDb@{@eL^oCnUgUpNeDbb@DbLi@hKiFfPwPnM`Tr@bCc@vAuDSEkBdAgBxlBidBzq@se@|yBuzBtNuMrDiA`Cf@xJlGrRnOxn@`b@ta@zS`EhAdo@rE`LtBdzAjf@|\\dBnz@gDtPC|VvFd`@pN|UhExWj@dc@yBpOr@xS`Gj`@hTzQjEnGf@nRe@|O_DtUcKne@gW~BUhAdAtDbLbI~HdD~GnAhMmAlPrGnBjDjCdl@`v@`FlBtJ`@nL~E|BE`L{CrDDj~A|d@{ChTe@Ka@fCwA_@Cu@"],"1-2":[15,12,"qa~cFkmxfWt@[e@yB~NyE~SjYriBk_BvY{Mp_Aw^`HS``BlFxKKjOsB`fAoBrcAsKpVsA~XlBpe@p@TvP}HL?}D"],"1-3":[35,34.7,"qa~cFkmxfWt@[e@yB~NyE~SjY`oAehAzToRhImFvrAmi@hHc@x]x@l\\zz@~Ebg@l@rMqDv~@rI~h@aAnD{Cx@qAgAWwD|@kCvAaAj}@{QdQeBjKhAtHrBrc@|XjPbIvEn@xOJbf@yHrJOvOfAzHxAhOrF|wB`wAjd@`Upr@vF`LtBxrA~c@lLpBzV~@nz@gDtPC|VvFd`@pN|UhExWj@dc@yBpOr@xS`Gj`@hTxUdFrSEjSqDtUcKne@gW~BUhAdAtDbLbI~HdD~GnAhMmAlPrGnBjDjCdl@`v@`FlBtJ`@nL~E|BE`L{CrDDj~A|d@{ChTe@Ka@fCwA_@Cu@"],"2-3":[27,22.8,"gtkcFel|fW?|D|HM@eP`Dk@njABdOxAd\\{AtLpAtm@^vF~@`F~BjHhHviAdhBfC~BpCh@nlAO`X}BnTWj`DAjGp[xElPlv@xyA~M`NrVzMvF~EhEtGvRt`@hMxYp@g@`m@hL~BtCpJ`Zdq@lz@xC|B~FdBl_@vEjJjPbKn\\~AvBdeAn]sOb|@e@Ka@fCwA_@Cu@"],"0-4":[35,30.4,"}}wcFebjfWXdGeDb@_A{Kc@VtKjwA`Jbd@ihBls@yHbCuPfCuTjOiTzGy`Al_@wWdDkNdIqXzA_RbMsHzIkB~@sQt@m[iI_JYiaAz^cC`@aJa@uPdFq@f@fCpFzAtIfHnKvFhTSxBuBfDiBhAaL|B_b@jXgZvYge@lh@iT|QaKbMeOlHqTxTgSvVeHrDuLt@oBv@wGrGaInCaJpKoFhCeCze@AfOer@`l@aPv[uJt_@wNnRuN`HaFhOej@zt@_BtHDd]iRhm@yL`XgdAtnB{M|ZsJnKsEtRkPpTyGx\\{G~e@kCvKiN|@?t@"],"1-4":[37,33.4,"qa~cFkmxfWm@TOkCsBt@xN`n@dCbQnAdW`A`UcAx_AcZpE}Gc@_Cd^i@la@cA~GkBnDkOjO_Qj]sOxQsBnEwd@tpCQbFjApLnBtEbEdFGz@iy@hh@}IpBkPb@yN|Ecx@dm@}DrI[rFRxHc@hCiXxA~K|w@k@~XtCzi@`D|HxBtKnEjF`B~DnElQSxB}ChEcNdD_b@jXgZvYge@lh@iT|QaKbMeOlHqTxTgSvVeHrDuLt@oBv@wGrGaInCaJpK{FvCyBle@AfOer@`l@aPv[uJt_@wNnRuN`HaFhOej@zt@_BtHDd]iRhm@yL`XgdAtnB{M|ZsJnKsEtRkPpTyGx\\{G~e@kCvKiN|@?t@"],"2-4":[48,44.4,"gtkcFel|fW?|D|HM@ePbKg@Ag@mk@Q{\\{B}]rBxCn[IlHcApCgFfAsh@wC}n@sQ{^V}X~Aun@iAwMdBeMlFqeAvr@_ElG{BrN}ClGo_@jYyHpHsLdXcIlWib@rgB_Ipm@iEhKyDpDiGnCe[hDmRp@yHzC}JjAmO~D{NvMwFxI_NzXsOxQ_BbDsIfi@uGt[aRbkAQbFjApLnBtEbEdFGz@iy@hh@}IpBkPb@yN|Ecx@dm@}DrI[rFRxHc@hCiXxA~K|w@k@~XtCzi@`D|HxBtKnEjF`B~DnElQSxB}ChEcNdD_b@jXgZvYge@lh@iT|QaKbMeOlHqTxTgSvVeHrDuLt@oBv@wGrGaInCaJpK{FvCyBle@AfOer@`l@aPv[uJt_@wNnRuN`HaFhOej@zt@_BtHDd]iRhm@yL`XgdAtnB{M|ZsJnKsEtRkPpTyGx\\{G~e@kCvKiN|@?t@"],"3-4":[55,55.4,"y_mbFqeifWBt@vA^XiBb@LcCjQosA}_@uKgAaXvJqe@|TeBfCaHnUsF`K{n@|p@gIfLqZzk@a\\daA{EjHcEbDiIlC{]z@g^zFsP`Gyn@f\\ea@bIuXlQyl@xYuGjEaUdSkn@|s@uChB{G~Agl@lCy\\|Mmv@d^mz@viA_Odi@eChFq_@pc@cKtGen@dYqBbDgFrSaDtImSpXkHfHcS~Ioj@fKiOzBoWSJtWi@^qnAdc@m[rNkEXiJwBkEn@ocBvuAiVpLoUrHe\\`Hgh@rFmH^mJw@uz@oRe_@_RkP}FeG}Acc@uFwLqEeEmCyGqIeEeJcFwPcCoEeFcFoIsE_JaAgFl@ca@~N_PbI{F`@cOmGk_A}e@{@aB|@cBbDE\\dBgOrQ{BbEcaExoIkKrMg{@bo@{BdFcJ|e@aCxE_DDuJwH{JkCmBnCcJ~UuEnFmj@nW}Cr@wEAaGgAeL_GaD_G{FcQ{DqFkFcEcnBsj@}BwCg@aDjAyPgFqC}TiFsRXgJdA?t@"]},rr="on",ce=i=>String(i).replace(/[&<>"]/g,t=>"&#"+t.charCodeAt(0)+";"),go=i=>"https://map.naver.com/p/search/"+encodeURIComponent(i.ad),Qi="naver";try{Qi=localStorage.getItem("hesed-nav")||Qi}catch{}var oy=[["naver","네이버지도"],["tmap","티맵"],["kakao","카카오맵"]];function Vf(i){let t=zt[i],e=t.ll,s=encodeURIComponent(t.nm),o=navigator.userAgent,a=/Android/.test(o),c=a||/iPhone|iPad/.test(o);if(!t.ad)return hi("주소를 먼저 입력해 주세요");if(!e)return open(go(t),"_blank");if(Qi==="kakao")return open("https://map.kakao.com/link/to/"+s+","+e[0]+","+e[1],"_blank");if(!c)return Qi==="tmap"?hi("티맵은 모바일에서 실행됩니다"):open(go(t),"_blank");if(Qi==="tmap"){location.href="tmap://route?goalname="+s+"&goalx="+e[1]+"&goaly="+e[0];return}let h="navigation?dlat="+e[0]+"&dlng="+e[1]+"&dname="+s+"&appname="+encodeURIComponent(location.origin+location.pathname);location.href=a?"intent://"+h+"#Intent;scheme=nmap;action=android.intent.action.VIEW;category=android.intent.category.BROWSABLE;package=com.nhn.android.nmap;end":"nmap://"+h}var ay=[["info","현황","clipboard-list"],["plan","도면","pencil-ruler"],["3d","3D","box"],["cost","견적","calculator"],["files","파일","folder"]],Oh=xt("#app"),Ke=xt("#view"),uo=null,Ef,hi=i=>{let t=xt("#say");t.textContent=i,t.classList.add("on"),clearTimeout(Ef),Ef=setTimeout(()=>t.classList.remove("on"),2200)},Pi=i=>"#/s/"+ur+"/"+i,fo=i=>{history.replaceState(null,"",i),dr()},ly=i=>'<nav class="tabs" aria-label="현장 메뉴">'+ay.map(t=>'<a data-rp href="'+Pi(t[0])+'"'+(t[0]===i?' aria-current="page"':"")+">"+Qt(t[2])+"<span>"+t[1]+"</span></a>").join("")+"</nav>",cy=()=>{let i=Le().st,t=["up","check","cost","info"];return'<nav class="steps" aria-label="진행 순서">'+Bf.map((e,s)=>'<a data-rp href="'+Pi(s<=i?t[s]:"info")+'" class="'+(s<i||i===3?"done":s===i?"now":"")+'"'+(s===i?' aria-current="step"':"")+(s===3?" data-fin":"")+">"+(s<i||i===3?Qt("check"):"")+e+"</a>").join("")+"</nav>"},Wf=()=>'<button class="back" aria-label="뒤로">'+Qt("chevron-left")+"</button>",ci=i=>'<div class="sh">'+Wf()+"<div><h1>"+ce(Le().nm)+'</h1><p class="st">'+Xf(Le())+'</p></div><button class="btn line gd" data-go="'+ur+'">'+Qt("navigation")+"<span>길안내</span></button></div>"+cy()+ly(i),Xf=i=>i.ad?'<a href="'+go(i)+'" target="_blank" rel="noopener">'+ce([i.ad,i.ad2].filter(Boolean).join(" "))+"</a>":"주소 없음",Th=(i,t,e)=>'<div class="none">'+Qt("box")+"<p>"+i+'</p><a class="btn" data-rp href="'+Pi(e)+'">'+t+"</a></div>";Ke.addEventListener("click",i=>{let t=i.target.closest("[data-go]");if(t)return i.preventDefault(),Vf(+t.dataset.go);if(i.target.closest("[data-fin]")){i.preventDefault(),ts();let s=Le().st;return s<2?hi("도면 검토 후 완료 처리할 수 있습니다"):(Ih(s===3?2:3),dr(),hi(s===3?"진행 중으로 변경했습니다":"완료 처리했습니다. 다시 누르면 취소됩니다"))}let e=i.target.closest("[data-rp]");if(e)return i.preventDefault(),fo(e.getAttribute("href"));i.target.closest(".back")&&(Dh?history.back():fo("#/"))});var Ih=i=>{Le().st=i,i>1&&!Le().th&&(Le().th="img/t0.jpg"),ar()},_o=i=>i.todo.filter(t=>!t.f&&!t.x).sort((t,e)=>e.d-t.d),hy=i=>i.todo.filter(t=>t.f&&!t.x).sort((t,e)=>e.f-t.f),Af=i=>{let t=new Date(i);return t.getMonth()+1+"월 "+t.getDate()+"일"},uy=i=>{let t=new Date(i),e=t.getHours();return(e<12?"오전 ":"오후 ")+(e%12||12)+":"+String(t.getMinutes()).padStart(2,"0")},Cf=i=>new Date(i-i.getTimezoneOffset()*6e4).toISOString().slice(0,16),Pf=i=>_o(i).some(t=>t.g),Eh=i=>{if(!i.st)return"도면 미등록";if(i.st===1)return"레이어 검토";let t=_o(i);return t.length?(t[0].g?t[0].g+": ":"")+t[0].t.split(`
`)[0]+(t.length>1?" 외 "+(t.length-1):""):""},po=null,ts=()=>{po&&po()};function Ah(i,t){let e=Le(),s=()=>{i.classList.remove("ed"),i.innerHTML=t.read()+'<button class="pb" aria-label="'+t.l+' 수정">'+Qt(t.ic||"pencil")+"</button>";let c=t.open?()=>{ts(),t.open(i,s)}:a;xt(".pb",i).onclick=c;let h=xt(".vl",i);h&&h.tagName!=="A"&&(h.onclick=c)};i.re=s;let o=()=>{ts(),hi("저장했습니다");let c=xt(".pb",i);c&&c.focus({preventScroll:!0})},a=()=>{ts(),i.classList.add("ed"),i.innerHTML=t.form()+'<button class="pb sv" aria-label="'+t.l+' 저장">'+Qt("save")+"</button>",xt("[data-f]",i).focus(),t.on&&t.on(i),po=()=>{po=null;let c=ge("[data-f]",i).map(h=>h.value.trim());e.dt="오늘",t.put(c)!==!1&&s(),$i()},xt(".sv",i).onclick=o};return i.onkeydown=c=>{!i.classList.contains("ed")||c.isComposing||(c.key==="Escape"?(po=null,s(),xt(".pb",i).focus()):c.key==="Enter"&&c.target.tagName!=="TEXTAREA"&&(c.preventDefault(),o()))},s(),a}function Zf(i,t){xt(".cl",i).onclick=()=>i.close(),i.onclick=o=>{o.target===i&&i.close()};let e=document.documentElement.classList.contains("flat"),s=scrollY;if(i.onclose=()=>{i.remove(),e&&scrollTo(0,s)},e&&(i.style.top=s+"px"),i.showModal(),e){let o=innerHeight>400?s+24:t.getBoundingClientRect().top+scrollY-120;i.style.top=Math.max(12,Math.min(o,document.documentElement.scrollHeight-i.offsetHeight-12))+"px",scrollTo(0,s)}}var Ch=null,dy=()=>Ch||(Ch=new Promise((i,t)=>{let e=document.createElement("script");e.src="https://t1.kakaocdn.net/mapjsapi/bundle/postcode/prod/postcode.v2.js",e.onload=()=>i(window.kakao&&window.kakao.Postcode||window.daum.Postcode),e.onerror=()=>{Ch=null,e.remove(),t()},document.head.append(e)}));function Rf(i,t,e){let s=document.createElement("dialog");s.className="sheet ads";let o=null;s.innerHTML='<form><div class="s0"><h2>주소 검색</h2><button type="button" class="cl" aria-label="닫기">'+Qt("x")+'</button></div><div class="pc"><p class="hint">불러오는 중</p></div><div class="gt" hidden><p><b></b><small></small></p><button type="button" class="btn line">다시 검색</button></div><label class="dt0" hidden><span>상세주소</span><input placeholder="예) 3층 301호" value="'+ce(i.ad2||"")+'"></label><div class="s1" hidden><button class="btn">저장</button></div></form>',Oh.append(s);let a=xt(".pc",s),c=f=>{a.hidden=f,[".gt",".dt0",".s1"].forEach(p=>xt(p,s).hidden=!f)},h=f=>{o=f,xt(".gt b",s).textContent=f.ad,xt(".gt small",s).textContent=[f.zip,f.bld].filter(Boolean).join(" · "),c(!0),xt(".dt0 input",s).focus({preventScroll:!0})},d=()=>{c(!1),a.innerHTML='<p class="hint">불러오는 중</p>',dy().then(f=>{s.isConnected&&(a.innerHTML="",new f({width:"100%",height:"100%",oncomplete:p=>h({ad:p.roadAddress||p.jibunAddress||p.address,zip:p.zonecode,bld:p.buildingName||""})}).embed(a,{autoClose:!1}))}).catch(()=>{a.innerHTML='<p class="hint">주소 검색을 불러오지 못했습니다. 인터넷 연결을 확인해 주세요.</p>'})};xt(".gt .btn",s).onclick=d,xt("form",s).onsubmit=f=>{f.preventDefault(),o&&(o.ad!==i.ad&&(i.ll=null),Object.assign(i,o,{ad2:xt(".dt0 input",s).value.trim()}),s.close(),e(),hi("저장했습니다"))},Zf(s,t),i.ad?h({ad:i.ad,zip:i.zip||"",bld:i.bld||""}):d()}var Ki=0,Nl=0,ji=new Set;function Lf(i){let t=0,e=h=>zt.find(d=>d.todo.includes(h)),s=h=>{h.dt="오늘",$i(),qf()},o=(h,d)=>i?h(i):Ki?zt.flatMap(h).sort((f,p)=>p[d]-f[d]):zt.map(h).filter(f=>f.length).sort((f,p)=>p[0][d]-f[0][d]).flat(),a=()=>{let h=p=>p===1?o(hy,"f"):i?_o(i):o(_=>_o(_).filter(g=>!!g.g==(p===2)),"d"),d=t?1:!i&&Nl?2:0,f=h(d);ge(".tt button").forEach(p=>{let _=+p.dataset.t;p.innerHTML=[i?"할 일":"진행 중","완료","보수"][_]+" <i>"+h(_).length+"</i>",p.setAttribute("aria-pressed",_===d)}),xt("#tn").hidden=!!(i&&t),ge(".tv button").forEach((p,_)=>{p.setAttribute("aria-pressed",_===Ki),_&&(xt("span",p).textContent=t?"완료일순":"등록일순")}),xt(".td0").className="td0"+(!i&&Ki?" by":"")+(t?" dn":""),xt(".td0").innerHTML=(!i&&Ki&&f.length?'<li class="th1"><span>현장</span><span>할 일</span>'+(t?"":"<span>알림</span>")+"<span>"+(t?"완료일":"등록일")+"</span></li>":"")+(f.map((p,_)=>(!i&&!Ki&&(!_||e(f[_-1])!==e(p))?'<li class="gh"><button class="gb" data-g="'+zt.indexOf(e(p))+'" aria-expanded="'+ji.has(e(p))+'">'+ce(e(p).nm)+"<i>"+f.filter(g=>e(g)===e(p)).length+"</i>"+Qt("chevron-down")+"</button>"+(ji.has(e(p))?'<a href="#/s/'+zt.indexOf(e(p))+'/info">현장 보기</a>':"")+"</li>":"")+'<li data-i="'+_+'"'+(!i&&!Ki&&!ji.has(e(p))?" hidden":"")+'><span class="sw">'+Qt(t?"undo-2":"check")+(t?"완료 취소":"완료")+'</span><div class="it"><button class="ck'+(t?" on":"")+'" aria-label="'+(t?"완료 취소":"완료")+'"><i>'+Qt("check")+'</i></button><button class="tx">'+(!i&&Ki?'<span class="sn">'+ce(e(p).nm)+"</span>":"")+"<b>"+(p.g&&(i||t)?'<span class="tag">'+p.g+"</span>":"")+ce(p.t)+"</b>"+(!t&&p.a?"<em"+(new Date(p.a)<new Date?' class="ov"':"")+">"+Qt("bell")+Af(p.a)+" "+uy(p.a)+"</em>":"")+'<span class="dd">'+Af(t?p.f:p.d)+(t?" 완료":"")+"</span></button>"+(t?'<button class="rm" aria-label="삭제">'+Qt("trash-2")+"</button>":"")+"</div></li>").join("")||'<li class="no0">'+(t?"완료한 할 일이 없습니다":"등록된 할 일이 없습니다")+"</li>"),ge(".gb").forEach(p=>p.onclick=()=>{let _=zt[p.dataset.g];ji.has(_)?ji.delete(_):ji.add(_),a(),xt('.gb[data-g="'+p.dataset.g+'"]').focus({preventScroll:!0})}),ge(".tv button").forEach((p,_)=>p.onclick=()=>{Ki=_,a()}),ge(".td0 li[data-i]").forEach(p=>{let _=f[p.dataset.i],g=xt(".it",p),v=!1,M=()=>{_.f=t?0:Date.now(),s(e(_)),p.style.height=p.offsetHeight+"px",p.classList.add("go"),setTimeout(()=>{a();let R=xt('.tt [data-t="'+(t?!i&&_.g?2:0:1)+'"]');R&&(R.classList.add("hit"),setTimeout(()=>R.classList.remove("hit"),700))},180)};xt(".ck",p).onclick=()=>{v||M()},xt(".tx",p).onclick=R=>{v||(t?R.currentTarget.classList.toggle("all"):c(_,R.currentTarget))},t&&(xt(".rm",p).onclick=()=>{v||(_.x=Date.now(),s(e(_)),a(),hi("삭제했습니다"))}),g.onpointerdown=R=>{if(v=!1,R.pointerType==="mouse")return;let b=R.clientX,y=R.clientY,I=0,F=!1,N=C=>{if(I=C.clientX-b,!F){if(Math.abs(I)<10||Math.abs(I)<Math.abs(C.clientY-y))return;F=v=!0,g.setPointerCapture(R.pointerId),p.classList.add("sl")}g.style.transform="translateX("+I+"px)",p.classList.toggle("rt",I<0),p.classList.toggle("ok",Math.abs(I)>90)},O=C=>{g.removeEventListener("pointermove",N),g.removeEventListener("pointerup",O),g.removeEventListener("pointercancel",O),F&&(C.type==="pointerup"&&Math.abs(I)>90?(g.style.transition="transform .16s",g.style.transform="translateX("+(I<0?-110:110)+"%)",M()):(g.style.transition="transform .16s",g.style.transform="",setTimeout(()=>{g.style.transition="",p.classList.remove("sl","rt","ok")},170)),setTimeout(()=>v=!1,60))};g.addEventListener("pointermove",N),g.addEventListener("pointerup",O),g.addEventListener("pointercancel",O)}})},c=(h,d)=>{let f=document.createElement("dialog");f.className="sheet";let p=h&&h.a?"at":"no",_=new Date;_.setDate(_.getDate()+1),_.setHours(9,0,0,0),f.innerHTML='<form><div class="s0"><h2>'+(h?"할 일 수정":"할 일 추가")+'</h2><button type="button" class="cl" aria-label="닫기">'+Qt("x")+"</button></div>"+(i||h?"":'<label class="dt0 ws"><span>현장</span><select aria-label="현장">'+zt.map((C,x)=>'<option value="'+x+'">'+ce(C.nm)+(C.st>2?" (완료)":"")+"</option>").join("")+"</select></label>")+'<div class="dt0 wt"><span>구분</span><div class="seg" role="group" aria-label="구분"><button type="button" data-g="">'+Qt("hammer")+'진행 중</button><button type="button" data-g="보수">'+Qt("wrench")+'보수</button></div></div><textarea rows="4" aria-label="할 일" placeholder="할 일">'+(h?ce(h.t):"")+'</textarea><p class="al">'+Qt("bell")+'알림</p><div class="seg am0" role="group" aria-label="알림"><button type="button" data-m="no">없음</button><button type="button" data-m="nine">내일 오전 9시</button><button type="button" data-m="at">직접 지정</button></div><input type="datetime-local" aria-label="알림 일시" value="'+(h&&h.a||Cf(_))+'"><div class="s1"><button class="btn">저장</button></div></form>',Oh.append(f);let g=xt("textarea",f),v=xt("input",f),M=C=>{p=C,ge("[data-m]",f).forEach(x=>x.setAttribute("aria-pressed",x.dataset.m===C)),v.hidden=C!=="at"};M(p),ge("[data-m]",f).forEach(C=>C.onclick=()=>M(C.dataset.m));let R=xt(".ws select",f),b=!1,y="",I=ge(".wt button",f),F=C=>{y=C,I.forEach(x=>x.setAttribute("aria-pressed",x.dataset.g===C))};I.forEach(C=>C.onclick=()=>{b=!0,F(C.dataset.g)});let N=()=>{b||F(h?h.g:(i||zt[+R.value]).st>2||!i&&Nl?"보수":"")};N(),R&&(R.onchange=N);let O=()=>{let C=g.value.trim();if(!C)return g.focus(),!1;let x=p==="no"?"":p==="nine"?Cf(_):v.value,P=h?e(h):i||zt[+R.value];return h?(h.t=C,h.a=x,h.g=y):(P.todo.push({t:C,g:y,d:Date.now(),a:x,f:0,x:0}),ji.add(P)),i||(t=0,Nl=y?1:0),s(P),a(),hi(x?"저장했습니다. 예시 화면에서는 알림이 발송되지 않습니다":"저장했습니다"),!0};xt("form",f).onsubmit=C=>{C.preventDefault(),O()&&f.close()},Zf(f,d),g.focus({preventScroll:!0})};ge(".tt button").forEach(h=>h.onclick=()=>{let d=+h.dataset.t;t=d===1?1:0,d!==1&&(Nl=d?1:0),a()}),xt("#tn").onclick=h=>{ts(),c(null,h.currentTarget)},a()}var fy=i=>{let t=i.replace(/\D/g,"").slice(0,12),e=t.startsWith("02")?2:/^05\d|^1[5-8]/.test(t)?4:3;if(t.length<=e)return t;if(/^1[5-8]/.test(t))return t.slice(0,4)+"-"+t.slice(4,8);let s=t.slice(e);return t.slice(0,e)+"-"+(s.length<5?s:s.length<8?s.slice(0,3)+"-"+s.slice(3):s.slice(0,4)+"-"+s.slice(4,8))},py=i=>i?i.split("-").map(Number).map((t,e)=>t+"년월일"[e]).join(" "):"",Ul={home(){let i=zt.filter(e=>e.st<3).length;Ke.innerHTML='<div class="hh"><h1>현장</h1><a class="btn pl" href="#/new" aria-label="현장 등록">'+Qt("plus")+'현장</a></div><div class="hb"><div class="seg" role="group" aria-label="현장 필터">'+[["on","진행 중 "+i],["re","보수 "+zt.filter(Pf).length],["end","완료 "+(zt.length-i)],["all","전체 "+zt.length]].map(e=>'<button data-f="'+e[0]+'">'+e[1]+"</button>").join("")+'</div></div><div class="list"><div class="row rh"><span></span><span>현장</span><span>단계</span><span>확인 사항</span><span>수정일</span></div><div id="rows"></div></div><button class="rs">예시 초기화</button>';let t=()=>{ge(".hb button").forEach(s=>s.setAttribute("aria-pressed",s.dataset.f===rr));let e=s=>zt[s].st===3?2:Eh(zt[s])?0:1;xt("#rows").innerHTML=zt.map((s,o)=>o).filter(s=>rr==="all"||(rr==="re"?Pf(zt[s]):rr==="end"==(zt[s].st===3))).sort((s,o)=>e(s)-e(o)||s-o).map(s=>{let o=zt[s],a="#/s/"+s+"/";return'<div class="row" data-n="'+s+'">'+(o.th?'<a class="th" href="'+a+'3d" aria-label="'+ce(o.nm)+' 3D 보기"><img src="'+o.th+'" alt=""></a>':'<span class="th no3">'+Qt("box")+"</span>")+'<a class="nm" href="'+a+'info"><b>'+ce(o.nm)+"</b></a>"+(o.ad?'<a class="ad" href="'+go(o)+'" target="_blank" rel="noopener" aria-label="'+ce(o.ad)+' 네이버지도에서 보기">'+Qt("map-pin")+"<span>"+ce(o.ad)+"</span></a>":'<span class="ad">주소 없음</span>')+'<span class="stp" style="--n:'+(o.st+1)+'"><i></i>'+Bf[o.st]+'</span><span class="td">'+(Eh(o)?"<mark>"+ce(Eh(o))+"</mark>":"")+'</span><span class="dt">'+o.dt+"</span></div>"}).join("")||'<p class="hint em">등록된 현장이 없습니다.</p>'};ge(".hb button").forEach(e=>e.onclick=()=>{rr=e.dataset.f,t()}),xt(".rs").onclick=()=>{zt=zf(),Hf(),Gf(),ji.clear(),$i(),Je=null,dr(),hi("초기화했습니다")},t()},new(){Ke.innerHTML='<div class="sh">'+Wf()+'<div><h1>현장 등록</h1></div></div><form class="card nf"><p class="hint">현장명만 입력해도 등록할 수 있습니다.</p>'+[["nm","현장명"],["ad","주소"],["bud","예산"]].map(e=>e[0]==="ad"?'<div class="f"><span>주소</span><button type="button" class="fad">'+Qt("search")+"<b>주소 검색</b></button></div>":'<label class="f"><span>'+e[1]+'</span><input name="'+e[0]+'"'+(e[0]==="bud"?' inputmode="numeric"':"")+(e[0]==="nm"?" required":"")+"></label>").join("")+'<button class="btn wide">등록</button></form>';let i=xt(".nf"),t={ad:"",ad2:"",zip:"",bld:""};xt(".fad").onclick=e=>Rf(t,e.currentTarget,()=>xt(".fad b").textContent=[t.ad,t.ad2].filter(Boolean).join(" ")),i.bud.oninput=()=>i.bud.value=li(i.bud.value)?un(li(i.bud.value)):"",i.onsubmit=e=>{e.preventDefault(),i.nm.value.trim()&&(zt.push(or({nm:i.nm.value.trim(),...t,bud:li(i.bud.value)})),$i(),rr="on",fo("#/s/"+(zt.length-1)+"/info"))},i.nm.focus()},map(){uo=yy()},todo(){Ke.innerHTML='<div class="tda"><section class="card tdc"><div class="tb"><div class="tt" role="group" aria-label="구분"><button data-t="0"></button><button data-t="2"></button><button data-t="1"></button></div><div class="seg tv" role="group" aria-label="정렬"><button>'+Qt("building-2")+"<span>현장별</span></button><button>"+Qt("calendar-arrow-down")+'<span>등록일순</span></button></div><button class="btn pl" id="tn" aria-label="할 일 추가">'+Qt("plus")+'할 일</button></div><ul class="td0"></ul></section></div>',Lf(null)},info(){let i=Le(),t=i.st>1,e=[["nm","현장명"],["ad","주소"],["tel","연락처"],["logo","상표"],["who","계약자"],["beg","착공일"],["opn","개원일"]],s=4,o=(h,d,f)=>'<a class="im emp" data-rp href="'+Pi(f)+'">'+Qt(h)+"<b>"+d+"</b></a>";Ke.innerHTML=ci("info")+'<div class="inf"><section class="card nx">'+(t?'<a class="im" data-rp href="'+Pi("3d")+'" aria-label="3D 보기"><img src="'+i.th+'" alt=""></a>':i.st?o("pencil-ruler","도면 검토","check"):o("upload","도면 등록","up"))+'<div class="bg0"><div class="f" data-k="bud"></div><a class="gap" data-rp href="'+Pi("cost")+'"></a></div></section><section class="card fs"><h2>현장 정보</h2><div id="fa">'+e.map((h,d)=>'<div class="f'+(d<s?"":" mo")+'" data-k="'+h[0]+'"></div>'+(d===s-1?'<div class="f mm"></div>':"")).join("")+'<div id="ex" class="mo"></div><button class="btn line mo pl" id="exa" aria-label="항목 추가">'+Qt("plus")+'항목</button></div><button class="more" aria-expanded="false" aria-controls="fa"><span>더보기</span>'+Qt("chevron-down")+'</button></section><section class="card tdc"><div class="th0"><div class="tt" role="group" aria-label="할 일 구분"><button data-t="0"></button><button data-t="1"></button></div><button class="btn pl" id="tn" aria-label="할 일 추가">'+Qt("plus")+'할 일</button></div><ul class="td0"></ul></section></div>';let a=()=>{let h=xt(".gap"),d=t?lr(1):0,f=d-i.bud;if(h.hidden=!t||!i.bud,h.hidden)return;let p=Math.max(d,i.bud);h.className="gap"+(f>0?" ov":""),h.innerHTML='<i><u style="width:'+Math.min(d,i.bud)/p*100+'%"></u>'+(f>0?'<s style="width:'+Math.max(f/p*100,1.5)+'%"></s>':"")+"</i><b>"+(Math.round(f)?un(Math.abs(f))+"원 "+(f>0?"초과":"잔여"):"예산 일치")+"</b>"};[["bud","예산"],...e].forEach(([h,d])=>{let f=()=>h==="bud"?i.bud?un(i.bud)+"원":"":h==="beg"||h==="opn"?py(i[h]):h==="ad"?[i.ad,i.ad2].filter(Boolean).join(" "):i[h];Ah(xt('.f[data-k="'+h+'"]'),{l:d,read:()=>"<span>"+d+"</span>"+(f()&&h==="ad"?'<a class="vl ln" href="'+go(i)+'" target="_blank" rel="noopener" aria-label="'+ce(f())+' 네이버지도에서 보기">'+Qt("map-pin")+"<span>"+ce(f())+"</span></a>":f()&&h==="tel"?'<a class="vl ln" href="tel:'+i.tel.replace(/[^\d+]/g,"")+'" aria-label="'+ce(f())+' 전화 걸기">'+Qt("phone")+'<span class="nb">'+ce(f())+"</span>"+(i.who?"<small>"+ce(i.who)+"</small>":"")+"</span></a>":'<div class="vl'+(f()?"":" em0")+'">'+(ce(f())||(h==="logo"?"미정":"미입력"))+"</div>"),ic:h==="ad"?"search":"",open:h==="ad"?(p,_)=>Rf(i,p,()=>{i.dt="오늘",$i(),_(),xt(".sh .st").innerHTML=Xf(i)}):null,form:()=>"<span>"+d+"</span>"+('<input data-f aria-label="'+d+'" value="'+ce(h==="bud"?i.bud?un(i.bud):"":i[h])+'"'+(h==="bud"?' inputmode="numeric"':h==="tel"?' inputmode="tel"':h==="beg"||h==="opn"?' type="date"':"")+">"),on:p=>{h==="bud"&&(xt("input",p).oninput=_=>_.target.value=li(_.target.value)?un(li(_.target.value)):""),h==="tel"&&(xt("input",p).oninput=_=>_.target.value=fy(_.target.value))},put:([p])=>{h==="nm"?(p&&(i.nm=p),xt(".sh h1").textContent=i.nm):h==="bud"?(i.bud=li(p),a()):(i[h]=p,h==="who"&&xt('.f[data-k="tel"]').re())}})}),a(),Ah(xt(".mm"),{l:"메모",read:()=>'<span>메모</span><div class="vl'+(i.memo?"":" em0")+'">'+(ce(i.memo)||"미입력")+"</div>",form:()=>'<span>메모</span><textarea data-f rows="4" aria-label="메모">'+ce(i.memo)+"</textarea>",put:([h])=>{i.memo=h}});let c=h=>{xt("#ex").innerHTML=i.ex.map(()=>'<div class="f"></div>').join(""),ge("#ex .f").forEach((d,f)=>{let p=i.ex[f],_=Ah(d,{l:ce(p[0]||"항목"),read:()=>"<span>"+ce(p[0]||"항목명 없음")+'</span><div class="vl'+(p[1]?"":" em0")+'">'+(ce(p[1])||"미입력")+"</div>",form:()=>'<input class="k0" data-f value="'+ce(p[0])+'" placeholder="항목명" aria-label="항목명"><input data-f value="'+ce(p[1])+'" placeholder="내용" aria-label="내용">',put:([g,v])=>{if(p[0]=g,p[1]=v,!g&&!v)return i.ex.splice(i.ex.indexOf(p),1),c(),!1}});f===h&&_()})};c(),xt("#exa").onclick=()=>{ts(),i.ex.push(["",""]),c(i.ex.length-1)},xt(".more").onclick=h=>{ts();let d=h.currentTarget,f=xt(".nx"),p=f.offsetHeight,_=xt(".fs").classList.toggle("open"),g=xt(".mm");xt(".inf").classList.toggle("op",_),f.style.setProperty("--h",p+"px"),_?xt("#exa").before(g):ge("#fa>.f")[s-1].after(g),d.setAttribute("aria-expanded",_),xt("span",d).textContent=_?"접기":"더보기"},Lf(i)},up(){Ke.innerHTML=ci("plan")+'<div class="up"><label class="drop">'+Qt("upload")+"<b>"+(Le().st?"수정한 도면 파일을":"DWG 파일을")+' 끌어다 놓거나 선택해 주세요</b><span>예시 화면입니다. 파일은 전송되지 않으며 샘플 도면이 열립니다</span><input type="file" id="f"></label><button class="btn" id="try">샘플 도면 사용</button></div>';let i=()=>{Le().st||Ih(1),fo(Pi("check"))},t=xt(".drop");t.ondragover=e=>{e.preventDefault(),t.classList.add("on")},t.ondragleave=()=>t.classList.remove("on"),t.ondrop=e=>{e.preventDefault(),i()},xt("#f").onchange=i,xt("#try").onclick=i},check(){if(!Le().st)return Ul.up();let i=[["WALL","선 106개","벽"],["DOOR","도형 8개","문"],["WINDOW","도형 3개","창"],["TEXT","글자 8개","공간명"]];Ke.innerHTML=ci("plan")+'<div class="split"><div class="pane mark">'+wf(!1)+'</div><aside><h2>레이어 검토</h2><p class="lead">레이어 인식 결과입니다. 잘못 분류된 항목만 수정해 주세요.</p><ul class="lay">'+i.map((t,e)=>'<li><i class="k k'+e+'"></i><div><b>'+t[0]+"</b><span>"+t[1]+'</span></div><select aria-label="'+t[0]+' 종류">'+["벽","문","창","공간명","제외"].map(s=>"<option"+(s===t[2]?" selected":"")+">"+s+"</option>").join("")+"</select></li>").join("")+'</ul><button class="btn wide" id="okc">'+Qt("check")+"검토 완료</button></aside></div>",xt("#okc").onclick=()=>{Le().st<2&&Ih(2),fo(Pi("plan"))}},plan(){if(Le().st<2)return Ul[Le().st?"check":"up"]();Ke.innerHTML=ci("plan")+'<div class="split"><div class="pane">'+wf(!0)+'</div><aside id="info"></aside></div>';let i=t=>{ge(".room").forEach(s=>s.classList.toggle("on",s.dataset.r===t));let e=hr[t];xt("#info").innerHTML="<h2>"+t+"</h2><dl><dt>크기</dt><dd>"+((e[2]-e[0])/1e3).toFixed(1)+" × "+((e[3]-e[1])/1e3).toFixed(1)+"m</dd><dt>바닥</dt><dd>"+Lh(e).toFixed(2)+"㎡</dd><dt>벽 마감</dt><dd>"+e[4].toFixed(2)+"㎡</dd><dt>천장</dt><dd>"+Lh(e).toFixed(2)+'㎡</dd></dl><p class="hint">공간을 선택하면 물량이 표시됩니다. 벽 마감은 문과 창을 제외한 면적입니다.</p>'};ge(".room").forEach(t=>{t.onclick=()=>i(t.dataset.r),t.onkeydown=e=>{(e.key==="Enter"||e.key===" ")&&(e.preventDefault(),i(t.dataset.r))}}),i("대기실")},"3d"(){if(Le().st<2){Ke.innerHTML=ci("3d")+Th("도면을 등록하고 검토를 마치면 3D가 생성됩니다.",Le().st?"도면 검토":"도면 등록",Le().st?"check":"up");return}Ke.innerHTML=ci("3d")+'<div class="v3"><div id="gl"></div><div id="lb" aria-hidden="true"></div><div class="seg vs"><button data-v="iso" aria-pressed="true">투시도</button><button data-v="top" aria-pressed="false">평면도</button></div><div class="zm" role="group" aria-label="확대"><button data-z=".8" aria-label="확대">'+Qt("plus")+'</button><button data-z="1.25" aria-label="축소">'+Qt("minus")+'</button><button data-z="0" aria-label="시점 초기화">'+Qt("rotate-ccw")+'</button></div><p class="tip">'+(Jf()?"좌우로 밀어 회전, 두 손가락으로 확대":"드래그하여 회전")+"</p></div>",uo=My()},cost(){let i=Le(),t='<label class="bud"><span>예산</span><span class="bi"><input id="bud" inputmode="numeric" placeholder="미입력" value="'+(i.bud?un(i.bud):"")+'">원</span><b id="gap"></b></label>',e=()=>{let c=xt("#gap"),h=i.st<2?0:lr(i.ver)-i.bud;c.className="",c.textContent=!i.bud||i.st<2?"":h>0?un(h)+"원 초과":un(-h)+"원 잔여",c.classList.toggle("ov",h>0)},s=()=>{xt("#bud").oninput=c=>{i.bud=li(c.target.value),c.target.value=i.bud?un(i.bud):"",ar(),e()},e()};if(i.st<2){Ke.innerHTML=ci("cost")+'<div class="cost">'+t+"</div>"+Th("도면을 등록하고 검토를 마치면 물량이 산출됩니다.",i.st?"도면 검토":"도면 등록",i.st?"check":"up"),s();return}Ke.innerHTML=ci("cost")+'<div class="cost">'+t+'<div class="bar"><div class="seg" role="group" aria-label="견적 차수"><button data-n="0">1차</button><button data-n="1">2차</button></div><label class="loss">로스율 <input id="loss" inputmode="decimal" value="'+i.loss+'"> %</label><button class="btn line" id="xl">'+Qt("download")+'엑셀</button></div><div class="qt" id="qt"></div><button class="btn line pl" id="qa" aria-label="항목 추가">'+Qt("plus")+'항목</button><div class="tot"><span>합계 <small>부가세 별도</small></span><div><b id="sum"></b><em id="dif"></em></div></div><p class="hint">물량은 샘플 도면에서 산출한 값이며, 단가와 전기, 설비, 철거 금액은 예시입니다.</p></div>';let o=()=>{let c=i.ver;xt("#sum").textContent=un(lr(c))+"원";let h=lr(1)-lr(0);xt("#dif").textContent=c?Math.round(h)?"1차 대비 "+(h<0?"-":"+")+un(Math.abs(h))+"원":"1차와 동일":"",i.q.forEach((d,f)=>{let p=xt("#r"+f);if(!p)return;let _=d.v[0],g=d.v[1],v=c&&(!_||_.q!==g.q||_.p!==g.p);xt(".am",p).textContent=un(Nh(d,c)),xt(".pr small",p).textContent=v?_?_.p!==g.p?"1차 "+un(_.p):"1차 "+_.q+d.u:"신규":"",p.classList.toggle("chg",!!v)}),e()},a=()=>{let c=i.ver,h=c?"":" readonly";ge(".bar .seg button").forEach(d=>d.setAttribute("aria-pressed",+d.dataset.n===c)),xt("#qa").hidden=!c,xt("#qt").innerHTML='<div class="q qh"><span>번호</span><span>항목</span><span>물량</span><span>단가</span><span>금액</span><span></span></div>'+i.q.map((d,f)=>d.v[c]?'<div class="q" id="r'+f+'" data-i="'+f+'"><span class="no">'+d.no+'</span><span class="nm"><input data-c="nm" value="'+ce(d.nm)+'" placeholder="항목명" aria-label="항목명"'+h+'></span><span class="qy"><input data-c="q" inputmode="decimal" value="'+d.v[c].q+'" aria-label="'+ce(d.nm)+' 물량"'+h+">"+(d.nw&&c?'<select data-c="u" aria-label="단위">'+["㎡","m","개","식"].map(p=>"<option"+(p===d.u?" selected":"")+">"+p+"</option>").join("")+"</select>":"<i>"+d.u+"</i>")+'</span><span class="pr"><input data-c="p" inputmode="numeric" aria-label="'+ce(d.nm)+' 단가" value="'+un(d.v[c].p)+'"'+h+'><small></small></span><span class="am"></span>'+(c?'<button class="qx" aria-label="'+ce(d.nm)+' 삭제">'+Qt("x")+"</button>":"")+"</div>":"").join(""),c&&ge("#qt .q[data-i]").forEach(d=>{let f=i.q[d.dataset.i];ge("[data-c]",d).forEach(p=>p.oninput=()=>{let _=p.dataset.c;_==="nm"?f.nm=p.value:_==="u"?f.u=p.value:_==="q"?f.v[1].q=li(p.value):(f.v[1].p=li(p.value),p.value=un(f.v[1].p)),ar(),o()}),xt(".qx",d).onclick=()=>{f.v[1]=null,f.v[0]||i.q.splice(d.dataset.i,1),ar(),a()}}),o()};ge(".bar .seg button").forEach(c=>c.onclick=()=>{i.ver=+c.dataset.n,$i(),a()}),xt("#loss").oninput=c=>{i.loss=li(c.target.value),ar(),o()},xt("#xl").onclick=Of,xt("#qa").onclick=()=>{let c=i.q.filter(h=>h.nw).length?Math.max(...i.q.filter(h=>h.nw).map(h=>+h.no.slice(2)))+1:1;i.q.push({no:"C-"+String(c).padStart(2,"0"),nm:"",u:"개",l:0,nw:1,v:[null,{q:1,p:0}]}),ar(),a(),xt("#r"+(i.q.length-1)+" input").focus()},s(),a()},files(){if(!Le().st){Ke.innerHTML=ci("files")+Th("등록된 파일이 없습니다.","도면 등록","up");return}let i=[["CAD 도면","샘플평면도.dxf","DXF","files/plan.dxf"],["스케치업","샘플평면도.skp","SKP","files/model.skp"],["견적서","견적서_"+(Le().ver+1)+"차.xlsx","XLSX",""]].slice(0,Le().st<2?1:3);Ke.innerHTML=ci("files")+'<div class="files">'+i.map((t,e)=>'<section><p class="cap">'+t[0]+'</p><div class="fr"><div><b>'+t[1]+"</b>"+(e?"":"<span>실제 서비스에서는 DWG로 제공</span>")+"</div>"+(t[3]?'<a class="btn line" download="'+t[1]+'" href="'+t[3]+'">':'<button class="btn line" id="xl">')+Qt("download")+t[2]+(t[3]?"</a>":"</button>")+"</div></section>").join("")+'<a class="btn pl" data-rp href="'+Pi("up")+'" aria-label="수정 파일 등록">'+Qt("plus")+'파일</a><p class="hint">다시 등록하면 기존 파일은 보존되고 다음 차수로 저장됩니다.</p></div>',xt("#xl")&&(xt("#xl").onclick=Of)}};function qf(){let i=zt.reduce((e,s)=>e+_o(s).length,0),t=xt("#tc");t&&(t.textContent=i||"",t.hidden=!i)}var If=null,Dh=!1;function dr(){ts(),ge("dialog").forEach(s=>s.remove()),uo&&(uo(),uo=null);let i=location.hash.replace(/^#\/?/,"").split("/"),t=i[0]||"home";if(t==="s"){let s=isNaN(parseInt(i[1]));ur=s?0:+i[1],t=(s?i[1]:i[2])||"info",zt[ur]||(t="home")}Ul[t]||(t="home");let e=t!=="home"&&t!=="map"&&t!=="todo";e&&If===!1&&(Dh=!0),e||(Dh=!1),If=e,Ul[t](),qf(),Oh.dataset.p=e&&t!=="new"?"site":"",ge("header nav a").forEach(s=>s.toggleAttribute("data-on",s.getAttribute("href")===(t==="map"||t==="todo"?"#/"+t:"#/"))),Ke.scrollTop=0,document.documentElement.classList.contains("flat")&&scrollTo(0,0)}addEventListener("hashchange",dr);function Yf(i,t){let e=!1;i.addEventListener("wheel",s=>{s.ctrlKey||s.metaKey||!s.target.closest(t)||(s.stopPropagation(),e||(e=!0,hi((/Mac/.test(navigator.platform)?"⌘":"Ctrl")+" 키를 누른 채 스크롤하면 확대됩니다")))},{capture:!0,passive:!0})}var Jf=()=>matchMedia("(pointer:coarse)").matches,Je=null,cr=(i,t)=>{let e=!zt[i].mv&&!zt[t].mv&&ry[i<t?i+"-"+t:t+"-"+i];if(e)return e;let s=zt[i].ll,o=zt[t].ll;return[0,Math.round(Math.hypot((s[0]-o[0])*111,(s[1]-o[1])*88.5)*10)/10,null,[s,o]]},mo=i=>i.slice(1).reduce((t,e,s)=>t+cr(i[s],e)[0],0),my="panxg48rx1",Ol=null,Df=!1,gy=()=>Ol||(Ol=new Promise(i=>{if(Df)return i(null);let t=document.createElement("script"),e=o=>{clearTimeout(s),o||(Ol=null),i(o)},s=setTimeout(()=>e(null),8e3);window.navermap_authFailure=()=>{Df=!0,Ol=null,e(null),location.hash.startsWith("#/map")&&dr()},window.nready=()=>e(_y(window.naver.maps)),t.src="https://oapi.map.naver.com/openapi/v3/maps.js?ncpKeyId="+my+"&submodules=geocoder&callback=nready",t.onerror=()=>{t.remove(),e(null)},document.head.append(t)}));function _y(i){let t=o=>Array.isArray(o)?new i.LatLng(o[0],o[1]):o,e=o=>({x:o.x,y:o.y,add:([a,c])=>e({x:o.x+a,y:o.y+c})}),s=o=>({o,addTo(a){return o.setMap(a.m),a.a&&a.a.push(o),this},setLatLng(a){return o.setPosition(t(a)),this},on(a,c){return i.Event.addListener(o,a,c),this}});return{naver:i,map(o,a){let c=xt("#"+o),h=new i.Map(c,{center:new i.LatLng(37.45,127.07),zoom:10,draggable:a.dragging,scrollWheel:!0,zoomControl:!0,zoomControlOptions:{position:i.Position.TOP_RIGHT,style:i.ZoomControlStyle.SMALL},mapDataControl:!1,scaleControl:!1,logoControlOptions:{position:i.Position.BOTTOM_LEFT}});return{m:h,latLngToContainerPoint:d=>e(h.getProjection().fromCoordToOffset(t(d))),containerPointToLatLng:d=>h.getProjection().fromOffsetToCoord(new i.Point(d.x,d.y)),fitBounds:(d,f)=>h.fitBounds(d.b(),{top:f.padding[1]+14,bottom:f.padding[1],left:f.padding[0],right:f.padding[0],maxZoom:f.maxZoom}),setView(){},on:(d,f)=>i.Event.addListener(h,"idle",f),invalidateSize:()=>h.setSize(new i.Size(c.clientWidth,c.clientHeight)),remove:()=>h.destroy()}},layerGroup:()=>({a:[],addTo(o){return this.m=o.m,this},clearLayers(){this.a.forEach(o=>{i.Event.clearInstanceListeners(o),o.setMap(null)}),this.a=[]}}),latLngBounds(o){let a=[...o];return{extend(c){a.push(c)},b:()=>{let c=a.map(d=>d[0]),h=a.map(d=>d[1]);return new i.LatLngBounds(new i.LatLng(Math.min(...c),Math.min(...h)),new i.LatLng(Math.max(...c),Math.max(...h)))}}},divIcon:o=>o.html,polyline:(o,a)=>s(new i.Polyline({path:o.map(t),strokeColor:a.color,strokeWeight:a.weight,strokeOpacity:a.opacity||1,strokeStyle:a.dashArray?"shortdash":"solid",strokeLineCap:"round",strokeLineJoin:"round",clickable:!1})),marker:(o,a)=>s(new i.Marker({position:t(o),title:a.title||"",clickable:a.interactive!==!1,zIndex:a.zIndexOffset,icon:{content:'<div style="position:relative;width:0;height:0">'+a.icon+"</div>",anchor:new i.Point(0,0)}}))}}var vy=(i,t)=>new Promise(e=>i.Service.geocode({query:t.ad},(s,o)=>{let a=s===i.Service.Status.OK&&o.v2.addresses[0];a&&(t.ll=[+a.y,+a.x],t.mv=1,$i()),e(!!a)})),Nf=i=>i.length?Kf(i).sort((t,e)=>mo(t)-mo(e))[0]:[],Kf=i=>i.length<2?[i]:i.flatMap((t,e)=>Kf([...i.slice(0,e),...i.slice(e+1)]).map(s=>[t,...s])),xy=i=>{let t=[],e=0,s=0,o=0,a=()=>{let c,h=0,d=0;do c=i.charCodeAt(e++)-63,d|=(c&31)<<h,h+=5;while(c>=32);return d&1?~(d>>1):d>>1};for(;e<i.length;)s+=a(),o+=a(),t.push([s/1e5,o/1e5]);return t};function yy(){let i=!1,t=null;return Ke.innerHTML='<div class="mp"><div id="map" aria-label="현장 지도"></div><aside id="side"></aside></div>',gy().then(e=>{i||(t=by(e||Uf.default,e&&e.naver))}),()=>{i=!0,t&&t()}}function by(i,t){if(!t&&!xt("#lcss")){let g=document.createElement("style");g.id="lcss",g.textContent=Sf,document.head.prepend(g)}Ke.innerHTML='<div class="mp"><div id="map" aria-label="현장 지도"></div><aside id="side"></aside></div>';let e=i.map("map",{zoomSnap:.25,zoomControl:!1,attributionControl:!0,dragging:!Jf()});Yf(xt(".mp"),"#map"),xt("#map").classList.toggle("nv0",!!t),t||(i.control.zoom({position:"topright",zoomInTitle:"확대",zoomOutTitle:"축소"}).addTo(e),e.attributionControl.setPrefix(!1),i.tileLayer("https://tile.openstreetmap.org/{z}/{x}/{y}.png",{maxZoom:19,attribution:"© OpenStreetMap"}).addTo(e));let s=i.layerGroup().addTo(e),o=[],a=null,c=[],h=()=>{let g=c.map(v=>e.latLngToContainerPoint(v));for(let v of o){let M=null,R=-1;for(let b of[.5,.42,.58,.34,.66,.26,.74]){let y=v.pts[Math.round((v.pts.length-1)*b)],I=e.latLngToContainerPoint(y),F=Math.min(99,...g.map(N=>Math.hypot((N.x-I.x)*.6,N.y-I.y)));F>R+4&&(R=F,M=[y,I])}if(R<34){let b=M[1];for(let[y,I]of[[-46,0],[46,0],[0,-34],[0,34],[-46,-26],[46,-26]]){let F=b.add([y,I]),N=Math.min(99,...g.map(O=>Math.hypot((O.x-F.x)*.6,O.y-F.y)));N>R+4&&(R=N,M=[e.containerPointToLatLng(F),F])}}v.mk.setLatLng(M[0]),g.push(M[1])}},d=()=>{a&&e.fitBounds(a,{padding:[46,46],animate:!1,maxZoom:15}),h()},f=()=>{s.clearLayers(),o=[];let g=zt.map((w,A)=>A).filter(w=>zt[w].st<3&&zt[w].ll);Je||(Je=Nf(g.slice(0,3))),Je=Je.filter(w=>g.includes(w));let v=Je,M=Nf(Je),R=mo(Je)-mo(M),b=[];for(let w=0;w<v.length;w++)for(let A=w+1;A<v.length;A++)b.push([w,A,cr(v[w],v[A]),A===w+1]);v.length>2&&b.forEach(w=>{!w[0]&&w[1]===v.length-1&&(w[0]=v.length-1,w[1]=0)});let y=v.length>3;a=Je.length?i.latLngBounds(Je.map(w=>zt[w].ll)):null,b.filter(w=>!y||w[3]).sort((w,A)=>w[3]-A[3]).forEach(w=>{let A=w[2][3]||xy(w[2][2]);A.forEach(G=>a.extend(G)),i.polyline(A,{color:"#fff",weight:w[3]?9:6,opacity:.8,interactive:!1}).addTo(s),i.polyline(A,{color:w[3]?"#5b4c3d":"#b07a45",weight:w[3]?5:3,dashArray:w[3]&&!w[2][3]?null:"2 7",interactive:!1}).addTo(s);let z=[0];A.slice(1).forEach((G,J)=>z.push(z[J]+Math.hypot(G[0]-A[J][0],(G[1]-A[J][1])*.79)));let X=[...Array(41)].map((G,J)=>A[z.findIndex(q=>q>=z.at(-1)*J/40-1e-12)]);if(w[2][3])return;let k=i.marker(X[20],{interactive:!1,keyboard:!1,zIndexOffset:w[3]?500:400,icon:i.divIcon({className:"",iconSize:[0,0],html:'<span class="tg'+(w[3]?" m":"")+'">'+w[2][0]+"분</span>"})}).addTo(s);o.push({mk:k,pts:X,m:w[3]})}),o.sort((w,A)=>A.m-w.m),c=v.map(w=>zt[w].ll),v.forEach((w,A)=>i.marker(zt[w].ll,{title:zt[w].nm+" 길안내",zIndexOffset:1e3,icon:i.divIcon({className:"",iconSize:[0,0],html:'<span class="pn'+(y?" n":"")+'"><b>'+(A+1)+"</b>"+(y?"":"<em>"+ce(zt[w].nm.replace("예시 ",""))+"</em>")+"</span>"})}).on("click",()=>Vf(w)).addTo(s));let I=w=>ce(zt[w].nm.replace("예시 ","")),F=v.slice(1).reduce((w,A,z)=>w+cr(v[z],A)[1],0),N=zt.filter(w=>w.st<3&&!w.ll).length,O=(w,A,z,X)=>'<li class="mv '+w+'"><i></i><p>'+Qt(A)+(z?"<span>"+z+"</span>":"")+(X[3]?"<small>직선 "+X[1]+"km</small>":"<b>"+X[0]+"분</b><small>"+X[1]+"km</small>")+"</p></li>",C=v.some((w,A)=>A&&cr(v[A-1],w)[3]),x=v.length>2?cr(v.at(-1),v[0]):null;xt("#side").innerHTML='<h1>방문 순서</h1><p class="hint">현장을 선택한 순서대로 표시됩니다.</p><div class="chips" role="group" aria-label="방문 현장 선택">'+g.map(w=>{let A=v.indexOf(w)+1;return'<button data-s="'+w+'" aria-pressed="'+!!A+'">'+(A?"<i>"+A+"</i>":Qt("plus"))+I(w)+"</button>"}).join("")+"</div>"+(N?'<p class="hint">위치가 확인되지 않은 현장 '+N+"곳은 제외했습니다.</p>":"")+(v.length>1&&!C?'<div class="ord"><p><b>'+mo(v)+"분</b> "+Math.round(F*10)/10+"km</p>"+(R>0?'<button class="btn" id="qk">'+Qt("zap")+"최적 순서 적용 <span>-"+R+"분</span></button>":'<span class="okq">'+Qt("check")+"최적 순서</span>")+"</div>":"")+'<ol class="trip">'+v.map((w,A)=>(A?O("","car","",cr(v[A-1],w)):"")+'<li class="stop" data-k="'+A+'"><i>'+(A+1)+'</i><a href="#/s/'+w+'/info"><b>'+ce(zt[w].nm)+"</b><small>"+ce(zt[w].ad)+'</small></a><button class="btn line gd" data-go="'+w+'" aria-label="'+ce(zt[w].nm)+' 길안내">'+Qt("navigation")+"</button>"+(v.length>1?'<button class="grip" aria-label="'+ce(zt[w].nm)+' 순서 변경. 위아래 화살표 키로 이동">'+Qt("grip-vertical")+"</button>":"<span></span>")+"</li>").join("")+(x?O("bk","undo-2",I(v[0])+" 복귀",x):"")+"</ol>"+(v.length<2?'<p class="hint">현장을 두 곳 이상 선택하면 경로와 소요 시간이 표시됩니다.</p>':"")+'<p class="nl">내비게이션 앱</p><div class="seg nv" role="group" aria-label="내비게이션 앱">'+oy.map(w=>'<button data-v="'+w[0]+'" aria-pressed="'+(w[0]===Qi)+'">'+w[1]+"</button>").join("")+'</div><p class="hint">소요 시간은 교통 상황을 반영하지 않은 예시입니다.</p>',ge(".chips button").forEach(w=>w.onclick=()=>{let A=+w.dataset.s;Je=Je.includes(A)?Je.filter(z=>z!==A):[...Je,A],f(),xt('.chips [data-s="'+A+'"]').focus({preventScroll:!0})}),xt("#qk")&&(xt("#qk").onclick=()=>{Je=M,f()});let P=(w,A)=>{if(A<0||A>=Je.length||w===A)return;let z=[...Je],[X]=z.splice(w,1);z.splice(A,0,X),Je=z,f(),ge(".grip")[A].focus({preventScroll:!0})};ge(".grip").forEach((w,A)=>{w.onkeydown=z=>{let X={ArrowUp:-1,ArrowDown:1}[z.key];X&&(z.preventDefault(),P(A,A+X))},w.onpointerdown=z=>{z.preventDefault(),w.setPointerCapture(z.pointerId);let X=w.closest("li"),k=ge(".stop"),G=k.map($=>{let at=$.getBoundingClientRect();return at.top+at.height/2}),J=z.clientY,q=()=>Ke.scrollTop+scrollY,nt=q(),Q=A;X.classList.add("drag"),w.onpointermove=$=>{let at=$.clientY-J+q()-nt,_t=G[A]+at;X.style.transform="translateY("+at+"px)",Q=G.reduce((gt,Dt,tt)=>tt===A?gt:gt+(_t>Dt?1:0),0),k.forEach((gt,Dt)=>gt.classList.toggle("over",Dt!==A&&Dt===Q))},w.onpointerup=()=>{w.onpointermove=w.onpointerup=w.onpointercancel=null,X.classList.remove("drag"),X.style.transform="",Q===A?k.forEach($=>$.classList.remove("over")):P(A,Q)},w.onpointercancel=()=>{w.onpointermove=w.onpointerup=w.onpointercancel=null,f()}}}),ge(".nv button").forEach(w=>w.onclick=()=>{Qi=w.dataset.v;try{localStorage.setItem("hesed-nav",Qi)}catch{}ge(".nv button").forEach(A=>A.setAttribute("aria-pressed",A===w))}),d()};e.setView([37.45,127.07],10),f(),e.on("zoomend",h);let p=!1;t&&(async()=>{for(let g of zt)g.st<3&&g.ad&&!g.ll&&!p&&await vy(t,g)&&!p&&f()})();let _=new ResizeObserver(()=>{e.invalidateSize({animate:!1}),d()});return _.observe(xt("#map")),()=>{p=!0,_.disconnect(),e.remove()}}function My(){let i=xt("#gl"),t=xt("#lb"),e=new Fr;e.background=new re(15723235);let s=new Cl({antialias:!0});s.setPixelRatio(Math.min(devicePixelRatio,2)),s.shadowMap.enabled=!0,s.shadowMap.type=ms,i.append(s.domElement);let o=new an(35,1,.1,200),a=new Il(o,s.domElement);a.maxPolarAngle=1.45,a.minDistance=5,a.maxDistance=45,s.domElement.style.touchAction="pan-y",Yf(i,"canvas"),e.add(new Yr(16777215,14207931,2.1));let c=new jr(16773598,2.2);c.position.set(-9,15,7),c.castShadow=!0,c.shadow.mapSize.set(2048,2048),c.shadow.radius=4,c.shadow.normalBias=.03,Object.assign(c.shadow.camera,{left:-11,right:11,top:11,bottom:-11,near:1,far:40}),e.add(c);let h=new Ei({color:16447474,roughness:.95}),d=new Ei({color:7167051,roughness:1}),f=new Ei({color:12177620,transparent:!0,opacity:.45,roughness:.1}),p=(w,A,z,X,k=!0)=>{let G=new ki((w[2]-w[0])/1e3,(z-A)/1e3,(w[3]-w[1])/1e3),J=new xn(G,X);J.position.set((w[0]+w[2])/2e3-6,(A+z)/2e3,4.5-(w[1]+w[3])/2e3),J.castShadow=k,J.receiveShadow=!0,e.add(J)},_=[h,h,d,h,h,h],g=[...Object.values(hr),...Ph,...Rh],v=[...new Set([-200,12200,...g.flatMap(w=>[w[0],w[2]])])].sort((w,A)=>w-A),M=[...new Set([-200,9200,...g.flatMap(w=>[w[1],w[3]])])].sort((w,A)=>w-A),R=(w,A,z)=>A>w[0]&&A<w[2]&&z>w[1]&&z<w[3];for(let w=0;w<M.length-1;w++){let A=null;for(let z=0;z<v.length;z++){let X=(v[z]+v[z+1])/2,k=(M[w]+M[w+1])/2,G=z<v.length-1&&!g.some(J=>R(J,X,k));G&&A===null&&(A=v[z]),!G&&A!==null&&(p([A,M[w],v[z],M[w+1]],0,2400,_),A=null)}}Ph.forEach(w=>p(w,2100,2400,_)),Rh.forEach(w=>{p(w,0,900,_),p(w,2100,2400,_);let A=(w[1]+w[3])/2;p([w[0],A-15,w[2],A+15],900,2100,f,!1)});let b=(()=>{let w=document.createElement("canvas");w.width=w.height=512;let A=w.getContext("2d"),z=7,X=()=>(z=z*16807%2147483647)/2147483647;for(let G=0;G<8;G++){let J=-X()*200;for(;J<512;){let q=180+X()*160,nt=66+X()*7;A.fillStyle="hsl(31 32% "+nt+"%)",A.fillRect(J,G*64,q,64),A.fillStyle="rgba(90,65,40,.25)",A.fillRect(J,G*64,1.5,64),J+=q}A.fillRect(0,G*64,512,1.5)}let k=new Gr(w);return k.wrapS=k.wrapT=Gs,k.colorSpace=on,k.anisotropy=8,k})(),y=[];for(let w in hr){let A=hr[w],z=(A[2]-A[0])/1e3,X=(A[3]-A[1])/1e3,k;if(["대기실","상담실","원장실"].includes(w)){let q=b.clone();q.repeat.set(z/1.6,X/1.6),k=new Ei({map:q,roughness:.8})}else k=new Ei({color:14538186,roughness:.9});let G=new xn(new Hi(z,X),k);G.rotation.x=-Math.PI/2,G.position.set((A[0]+A[2])/2e3-6,.012,4.5-(A[1]+A[3])/2e3),G.receiveShadow=!0,e.add(G);let J=document.createElement("span");J.textContent=w,t.append(J),y.push([J,new et(G.position.x,1,G.position.z)])}let I=new xn(new Hi(200,200),new Xr({color:5983293,opacity:.22}));I.rotation.x=-Math.PI/2,I.position.y=-.01,I.receiveShadow=!0,e.add(I);let F=0,N=0,O="iso",C=()=>{s.render(e,o);for(let[w,A]of y){let z=A.clone().project(o);w.style.transform="translate("+(z.x+1)/2*F+"px,"+(1-z.y)/2*N+"px) translate(-50%,-50%)"}},x=()=>{let w=Math.max(1,1.35/o.aspect);O==="top"?o.position.set(0,19*w,.01):o.position.set(-7.5*w,14.5*w,13.5*w),a.target.set(0,0,0),a.update(),C()};a.addEventListener("change",C),ge(".zm button").forEach(w=>w.onclick=()=>{let A=+w.dataset.z;if(!A)return x();o.position.sub(a.target).multiplyScalar(A).add(a.target),a.update(),C()});let P=new ResizeObserver(()=>{let w=i.clientWidth,A=i.clientHeight;!w||!A||w===F&&A===N||(F=w,N=A,s.setSize(w,A),o.aspect=w/A,o.updateProjectionMatrix(),x())});return P.observe(i),ge(".vs button").forEach(w=>w.onclick=()=>{O=w.dataset.v,ge(".vs button").forEach(A=>A.setAttribute("aria-pressed",A===w)),x()}),()=>{P.disconnect(),a.dispose(),e.traverse(w=>{w.geometry&&w.geometry.dispose()}),s.dispose(),s.forceContextLoss()}}function Of(){let i=zt[ur],t=i.ver,e=i.loss,s=sy(i,t),o=new TextEncoder,a=(P,w)=>'<c r="'+P+'" t="inlineStr"><is><t>'+w+"</t></is></c>",c=(P,w)=>'<c r="'+P+'"><v>'+w+"</v></c>",h=(P,w,A)=>'<c r="'+P+'"><f>'+w+"</f><v>"+A+"</v></c>",d='<row r="1">'+a("A1",ce(i.nm)+" 견적 "+(t+1)+"차 (단가는 예시)")+a("F1","로스율(%)")+c("G1",e)+'</row><row r="2">'+["번호","항목","물량","단위","로스 적용","단가","금액"].map((P,w)=>a("ABCDEFG"[w]+2,P)).join("")+"</row>";s.forEach((P,w)=>{let A=w+3;d+='<row r="'+A+'">'+a("A"+A,P.no)+a("B"+A,ce(P.nm))+c("C"+A,P.v[t].q)+a("D"+A,P.u)+c("E"+A,P.l)+c("F"+A,P.v[t].p)+h("G"+A,"C"+A+"*(1+E"+A+"*$G$1/100)*F"+A,Nh(P,t))+"</row>"});let f=s.length+3;d+='<row r="'+f+'">'+a("B"+f,"합계")+h("G"+f,"SUM(G3:G"+(f-1)+")",lr(t))+"</row>";let p='<?xml version="1.0" encoding="UTF-8" standalone="yes"?>',_="http://schemas.openxmlformats.org/",g=_+"spreadsheetml/2006/main",v=_+"officeDocument/2006/relationships",M=_+"package/2006/relationships",R="application/vnd.openxmlformats-officedocument.spreadsheetml.",b=[["[Content_Types].xml",p+'<Types xmlns="'+_+'package/2006/content-types"><Default Extension="rels" ContentType="application/vnd.openxmlformats-package.relationships+xml"/><Default Extension="xml" ContentType="application/xml"/><Override PartName="/xl/workbook.xml" ContentType="'+R+'sheet.main+xml"/><Override PartName="/xl/worksheets/sheet1.xml" ContentType="'+R+'worksheet+xml"/></Types>'],["_rels/.rels",p+'<Relationships xmlns="'+M+'"><Relationship Id="rId1" Type="'+v+'/officeDocument" Target="xl/workbook.xml"/></Relationships>'],["xl/workbook.xml",p+'<workbook xmlns="'+g+'" xmlns:r="'+v+'"><sheets><sheet name="견적" sheetId="1" r:id="rId1"/></sheets></workbook>'],["xl/_rels/workbook.xml.rels",p+'<Relationships xmlns="'+M+'"><Relationship Id="rId1" Type="'+v+'/worksheet" Target="worksheets/sheet1.xml"/></Relationships>'],["xl/worksheets/sheet1.xml",p+'<worksheet xmlns="'+g+'"><cols><col min="1" max="1" width="9" customWidth="1"/><col min="2" max="2" width="18" customWidth="1"/><col min="3" max="7" width="13" customWidth="1"/></cols><sheetData>'+d+"</sheetData></worksheet>"]],y=P=>{let w=-1;for(let A of P){w^=A;for(let z=0;z<8;z++)w=w>>>1^(w&1?3988292384:0)}return(w^-1)>>>0},I=[],F=[],N=0,O=0;for(let[P,w]of b){let A=o.encode(P),z=o.encode(w),X=y(z),k=new DataView(new ArrayBuffer(30));k.setUint32(0,67324752,!0),k.setUint16(4,20,!0),k.setUint16(6,2048,!0),k.setUint16(12,23453,!0),k.setUint32(14,X,!0),k.setUint32(18,z.length,!0),k.setUint32(22,z.length,!0),k.setUint16(26,A.length,!0);let G=new DataView(new ArrayBuffer(46));G.setUint32(0,33639248,!0),G.setUint16(4,20,!0),G.setUint16(6,20,!0),G.setUint16(8,2048,!0),G.setUint16(14,23453,!0),G.setUint32(16,X,!0),G.setUint32(20,z.length,!0),G.setUint32(24,z.length,!0),G.setUint16(28,A.length,!0),G.setUint32(42,N,!0),I.push(k,A,z),F.push(G,A),N+=30+A.length+z.length,O+=46+A.length}let C=new DataView(new ArrayBuffer(22));C.setUint32(0,101010256,!0),C.setUint16(8,b.length,!0),C.setUint16(10,b.length,!0),C.setUint32(12,O,!0),C.setUint32(16,N,!0);let x=document.createElement("a");x.href=URL.createObjectURL(new Blob([...I,...F,C],{type:R+"sheet"})),x.download="견적서_"+(t+1)+"차.xlsx",x.click(),setTimeout(()=>URL.revokeObjectURL(x.href),5e3)}ge("[data-i]").forEach(i=>i.insertAdjacentHTML("afterbegin",Qt(i.dataset.i)));ge("#dev button").forEach(i=>i.onclick=()=>{document.body.classList.toggle("ph",i.dataset.d==="ph"),ge("#dev button").forEach(t=>t.setAttribute("aria-pressed",t===i))});var Uh=document.createElement("i");Uh.style.cssText="position:absolute;visibility:hidden;width:0;height:100vh;height:100dvh";document.body.append(Uh);var jf=()=>document.documentElement.classList.toggle("flat",Uh.offsetHeight<200);jf();addEventListener("resize",()=>{/INPUT|TEXTAREA/.test(document.activeElement.tagName)||jf()});dr();})();
/*! Bundled license information:

leaflet/dist/leaflet-src.js:
  (* @preserve
   * Leaflet 1.9.4, a JS library for interactive maps. https://leafletjs.com
   * (c) 2010-2023 Vladimir Agafonkin, (c) 2010-2011 CloudMade
   *)

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
