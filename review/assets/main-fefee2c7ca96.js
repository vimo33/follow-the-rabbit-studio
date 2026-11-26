(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const i of document.querySelectorAll('link[rel="modulepreload"]'))n(i);new MutationObserver(i=>{for(const s of i)if(s.type==="childList")for(const o of s.addedNodes)o.tagName==="LINK"&&o.rel==="modulepreload"&&n(o)}).observe(document,{childList:!0,subtree:!0});function t(i){const s={};return i.integrity&&(s.integrity=i.integrity),i.referrerPolicy&&(s.referrerPolicy=i.referrerPolicy),i.crossOrigin==="use-credentials"?s.credentials="include":i.crossOrigin==="anonymous"?s.credentials="omit":s.credentials="same-origin",s}function n(i){if(i.ep)return;i.ep=!0;const s=t(i);fetch(i.href,s)}})();/**
 * @license
 * Copyright 2010-2024 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const hh="170",p0=0,Ed=1,m0=2,Mm=1,_0=2,gi=3,Ri=0,kt=1,Hn=2,Qi=0,er=1,Td=2,Ad=3,wd=4,g0=5,Ar=100,v0=101,x0=102,y0=103,S0=104,M0=200,b0=201,E0=202,T0=203,Kc=204,jc=205,A0=206,w0=207,R0=208,C0=209,P0=210,L0=211,I0=212,D0=213,N0=214,Jc=0,Qc=1,eu=2,ws=3,tu=4,nu=5,iu=6,ru=7,bm=0,U0=1,F0=2,tr=0,O0=1,B0=2,k0=3,z0=4,H0=5,V0=6,G0=7,Rd="attached",W0="detached",Em=300,Rs=301,Cs=302,su=303,ou=304,bl=306,Ps=1e3,Yi=1001,ol=1002,Qt=1003,Tm=1004,uo=1005,xn=1006,Ha=1007,Mi=1008,Ci=1009,Am=1010,wm=1011,To=1012,dh=1013,Br=1014,Wn=1015,zo=1016,fh=1017,ph=1018,Ls=1020,Rm=35902,Cm=1021,Pm=1022,In=1023,Lm=1024,Im=1025,vs=1026,Is=1027,mh=1028,_h=1029,Dm=1030,gh=1031,vh=1033,Va=33776,Ga=33777,Wa=33778,Xa=33779,au=35840,lu=35841,cu=35842,uu=35843,hu=36196,du=37492,fu=37496,pu=37808,mu=37809,_u=37810,gu=37811,vu=37812,xu=37813,yu=37814,Su=37815,Mu=37816,bu=37817,Eu=37818,Tu=37819,Au=37820,wu=37821,qa=36492,Ru=36494,Cu=36495,Nm=36283,Pu=36284,Lu=36285,Iu=36286,X0=2200,q0=2201,Y0=2202,Ao=2300,wo=2301,Ol=2302,fs=2400,ps=2401,al=2402,xh=2500,$0=2501,Z0=0,Um=1,Du=2,K0=3200,j0=3201,Fm=0,J0=1,Xi="",Ot="srgb",Ht="srgb-linear",El="linear",ct="srgb",Gr=7680,Cd=519,Q0=512,ev=513,tv=514,Om=515,nv=516,iv=517,rv=518,sv=519,Nu=35044,Pd="300 es",bi=2e3,ll=2001;class zr{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){if(this._listeners===void 0)return!1;const n=this._listeners;return n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){if(this._listeners===void 0)return;const i=this._listeners[e];if(i!==void 0){const s=i.indexOf(t);s!==-1&&i.splice(s,1)}}dispatchEvent(e){if(this._listeners===void 0)return;const n=this._listeners[e.type];if(n!==void 0){e.target=this;const i=n.slice(0);for(let s=0,o=i.length;s<o;s++)i[s].call(this,e);e.target=null}}}const Gt=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let Ld=1234567;const _o=Math.PI/180,Ds=180/Math.PI;function qn(){const r=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Gt[r&255]+Gt[r>>8&255]+Gt[r>>16&255]+Gt[r>>24&255]+"-"+Gt[e&255]+Gt[e>>8&255]+"-"+Gt[e>>16&15|64]+Gt[e>>24&255]+"-"+Gt[t&63|128]+Gt[t>>8&255]+"-"+Gt[t>>16&255]+Gt[t>>24&255]+Gt[n&255]+Gt[n>>8&255]+Gt[n>>16&255]+Gt[n>>24&255]).toLowerCase()}function qt(r,e,t){return Math.max(e,Math.min(t,r))}function yh(r,e){return(r%e+e)%e}function ov(r,e,t,n,i){return n+(r-e)*(i-n)/(t-e)}function av(r,e,t){return r!==e?(t-r)/(e-r):0}function go(r,e,t){return(1-t)*r+t*e}function lv(r,e,t,n){return go(r,e,1-Math.exp(-t*n))}function cv(r,e=1){return e-Math.abs(yh(r,e*2)-e)}function uv(r,e,t){return r<=e?0:r>=t?1:(r=(r-e)/(t-e),r*r*(3-2*r))}function hv(r,e,t){return r<=e?0:r>=t?1:(r=(r-e)/(t-e),r*r*r*(r*(r*6-15)+10))}function dv(r,e){return r+Math.floor(Math.random()*(e-r+1))}function fv(r,e){return r+Math.random()*(e-r)}function pv(r){return r*(.5-Math.random())}function mv(r){r!==void 0&&(Ld=r);let e=Ld+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function _v(r){return r*_o}function gv(r){return r*Ds}function vv(r){return(r&r-1)===0&&r!==0}function xv(r){return Math.pow(2,Math.ceil(Math.log(r)/Math.LN2))}function yv(r){return Math.pow(2,Math.floor(Math.log(r)/Math.LN2))}function Sv(r,e,t,n,i){const s=Math.cos,o=Math.sin,a=s(t/2),l=o(t/2),c=s((e+n)/2),u=o((e+n)/2),h=s((e-n)/2),d=o((e-n)/2),f=s((n-e)/2),_=o((n-e)/2);switch(i){case"XYX":r.set(a*u,l*h,l*d,a*c);break;case"YZY":r.set(l*d,a*u,l*h,a*c);break;case"ZXZ":r.set(l*h,l*d,a*u,a*c);break;case"XZX":r.set(a*u,l*_,l*f,a*c);break;case"YXY":r.set(l*f,a*u,l*_,a*c);break;case"ZYZ":r.set(l*_,l*f,a*u,a*c);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+i)}}function Vn(r,e){switch(e.constructor){case Float32Array:return r;case Uint32Array:return r/4294967295;case Uint16Array:return r/65535;case Uint8Array:return r/255;case Int32Array:return Math.max(r/2147483647,-1);case Int16Array:return Math.max(r/32767,-1);case Int8Array:return Math.max(r/127,-1);default:throw new Error("Invalid component type.")}}function lt(r,e){switch(e.constructor){case Float32Array:return r;case Uint32Array:return Math.round(r*4294967295);case Uint16Array:return Math.round(r*65535);case Uint8Array:return Math.round(r*255);case Int32Array:return Math.round(r*2147483647);case Int16Array:return Math.round(r*32767);case Int8Array:return Math.round(r*127);default:throw new Error("Invalid component type.")}}const Mv={DEG2RAD:_o,RAD2DEG:Ds,generateUUID:qn,clamp:qt,euclideanModulo:yh,mapLinear:ov,inverseLerp:av,lerp:go,damp:lv,pingpong:cv,smoothstep:uv,smootherstep:hv,randInt:dv,randFloat:fv,randFloatSpread:pv,seededRandom:mv,degToRad:_v,radToDeg:gv,isPowerOfTwo:vv,ceilPowerOfTwo:xv,floorPowerOfTwo:yv,setQuaternionFromProperEuler:Sv,normalize:lt,denormalize:Vn};class ke{constructor(e=0,t=0){ke.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const t=this.x,n=this.y,i=e.elements;return this.x=i[0]*t+i[3]*n+i[6],this.y=i[1]*t+i[4]*n+i[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const n=this.dot(e)/t;return Math.acos(qt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){const n=Math.cos(t),i=Math.sin(t),s=this.x-e.x,o=this.y-e.y;return this.x=s*n-o*i+e.x,this.y=s*i+o*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class Ge{constructor(e,t,n,i,s,o,a,l,c){Ge.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,i,s,o,a,l,c)}set(e,t,n,i,s,o,a,l,c){const u=this.elements;return u[0]=e,u[1]=i,u[2]=a,u[3]=t,u[4]=s,u[5]=l,u[6]=n,u[7]=o,u[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const n=e.elements,i=t.elements,s=this.elements,o=n[0],a=n[3],l=n[6],c=n[1],u=n[4],h=n[7],d=n[2],f=n[5],_=n[8],g=i[0],m=i[3],p=i[6],v=i[1],y=i[4],x=i[7],E=i[2],b=i[5],T=i[8];return s[0]=o*g+a*v+l*E,s[3]=o*m+a*y+l*b,s[6]=o*p+a*x+l*T,s[1]=c*g+u*v+h*E,s[4]=c*m+u*y+h*b,s[7]=c*p+u*x+h*T,s[2]=d*g+f*v+_*E,s[5]=d*m+f*y+_*b,s[8]=d*p+f*x+_*T,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){const e=this.elements,t=e[0],n=e[1],i=e[2],s=e[3],o=e[4],a=e[5],l=e[6],c=e[7],u=e[8];return t*o*u-t*a*c-n*s*u+n*a*l+i*s*c-i*o*l}invert(){const e=this.elements,t=e[0],n=e[1],i=e[2],s=e[3],o=e[4],a=e[5],l=e[6],c=e[7],u=e[8],h=u*o-a*c,d=a*l-u*s,f=c*s-o*l,_=t*h+n*d+i*f;if(_===0)return this.set(0,0,0,0,0,0,0,0,0);const g=1/_;return e[0]=h*g,e[1]=(i*c-u*n)*g,e[2]=(a*n-i*o)*g,e[3]=d*g,e[4]=(u*t-i*l)*g,e[5]=(i*s-a*t)*g,e[6]=f*g,e[7]=(n*l-c*t)*g,e[8]=(o*t-n*s)*g,this}transpose(){let e;const t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,i,s,o,a){const l=Math.cos(s),c=Math.sin(s);return this.set(n*l,n*c,-n*(l*o+c*a)+o+e,-i*c,i*l,-i*(-c*o+l*a)+a+t,0,0,1),this}scale(e,t){return this.premultiply(Bl.makeScale(e,t)),this}rotate(e){return this.premultiply(Bl.makeRotation(-e)),this}translate(e,t){return this.premultiply(Bl.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){const t=this.elements,n=e.elements;for(let i=0;i<9;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){const n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}}const Bl=new Ge;function Bm(r){for(let e=r.length-1;e>=0;--e)if(r[e]>=65535)return!0;return!1}function Ro(r){return document.createElementNS("http://www.w3.org/1999/xhtml",r)}function bv(){const r=Ro("canvas");return r.style.display="block",r}const Id={};function ho(r){r in Id||(Id[r]=!0,console.warn(r))}function Ev(r,e,t){return new Promise(function(n,i){function s(){switch(r.clientWaitSync(e,r.SYNC_FLUSH_COMMANDS_BIT,0)){case r.WAIT_FAILED:i();break;case r.TIMEOUT_EXPIRED:setTimeout(s,t);break;default:n()}}setTimeout(s,t)})}function Tv(r){const e=r.elements;e[2]=.5*e[2]+.5*e[3],e[6]=.5*e[6]+.5*e[7],e[10]=.5*e[10]+.5*e[11],e[14]=.5*e[14]+.5*e[15]}function Av(r){const e=r.elements;e[11]===-1?(e[10]=-e[10]-1,e[14]=-e[14]):(e[10]=-e[10],e[14]=-e[14]+1)}const Ze={enabled:!0,workingColorSpace:Ht,spaces:{},convert:function(r,e,t){return this.enabled===!1||e===t||!e||!t||(this.spaces[e].transfer===ct&&(r.r=Ai(r.r),r.g=Ai(r.g),r.b=Ai(r.b)),this.spaces[e].primaries!==this.spaces[t].primaries&&(r.applyMatrix3(this.spaces[e].toXYZ),r.applyMatrix3(this.spaces[t].fromXYZ)),this.spaces[t].transfer===ct&&(r.r=xs(r.r),r.g=xs(r.g),r.b=xs(r.b))),r},fromWorkingColorSpace:function(r,e){return this.convert(r,this.workingColorSpace,e)},toWorkingColorSpace:function(r,e){return this.convert(r,e,this.workingColorSpace)},getPrimaries:function(r){return this.spaces[r].primaries},getTransfer:function(r){return r===Xi?El:this.spaces[r].transfer},getLuminanceCoefficients:function(r,e=this.workingColorSpace){return r.fromArray(this.spaces[e].luminanceCoefficients)},define:function(r){Object.assign(this.spaces,r)},_getMatrix:function(r,e,t){return r.copy(this.spaces[e].toXYZ).multiply(this.spaces[t].fromXYZ)},_getDrawingBufferColorSpace:function(r){return this.spaces[r].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(r=this.workingColorSpace){return this.spaces[r].workingColorSpaceConfig.unpackColorSpace}};function Ai(r){return r<.04045?r*.0773993808:Math.pow(r*.9478672986+.0521327014,2.4)}function xs(r){return r<.0031308?r*12.92:1.055*Math.pow(r,.41666)-.055}const Dd=[.64,.33,.3,.6,.15,.06],Nd=[.2126,.7152,.0722],Ud=[.3127,.329],Fd=new Ge().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Od=new Ge().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);Ze.define({[Ht]:{primaries:Dd,whitePoint:Ud,transfer:El,toXYZ:Fd,fromXYZ:Od,luminanceCoefficients:Nd,workingColorSpaceConfig:{unpackColorSpace:Ot},outputColorSpaceConfig:{drawingBufferColorSpace:Ot}},[Ot]:{primaries:Dd,whitePoint:Ud,transfer:ct,toXYZ:Fd,fromXYZ:Od,luminanceCoefficients:Nd,outputColorSpaceConfig:{drawingBufferColorSpace:Ot}}});let Wr;class wv{static getDataURL(e){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let t;if(e instanceof HTMLCanvasElement)t=e;else{Wr===void 0&&(Wr=Ro("canvas")),Wr.width=e.width,Wr.height=e.height;const n=Wr.getContext("2d");e instanceof ImageData?n.putImageData(e,0,0):n.drawImage(e,0,0,e.width,e.height),t=Wr}return t.width>2048||t.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",e),t.toDataURL("image/jpeg",.6)):t.toDataURL("image/png")}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const t=Ro("canvas");t.width=e.width,t.height=e.height;const n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);const i=n.getImageData(0,0,e.width,e.height),s=i.data;for(let o=0;o<s.length;o++)s[o]=Ai(s[o]/255)*255;return n.putImageData(i,0,0),t}else if(e.data){const t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(Ai(t[n]/255)*255):t[n]=Ai(t[n]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let Rv=0;class km{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Rv++}),this.uuid=qn(),this.data=e,this.dataReady=!0,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let s;if(Array.isArray(i)){s=[];for(let o=0,a=i.length;o<a;o++)i[o].isDataTexture?s.push(kl(i[o].image)):s.push(kl(i[o]))}else s=kl(i);n.url=s}return t||(e.images[this.uuid]=n),n}}function kl(r){return typeof HTMLImageElement<"u"&&r instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&r instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&r instanceof ImageBitmap?wv.getDataURL(r):r.data?{data:Array.from(r.data),width:r.width,height:r.height,type:r.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let Cv=0;class Dt extends zr{constructor(e=Dt.DEFAULT_IMAGE,t=Dt.DEFAULT_MAPPING,n=Yi,i=Yi,s=xn,o=Mi,a=In,l=Ci,c=Dt.DEFAULT_ANISOTROPY,u=Xi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Cv++}),this.uuid=qn(),this.name="",this.source=new km(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=s,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new ke(0,0),this.repeat=new ke(1,1),this.center=new ke(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Ge,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Em)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Ps:e.x=e.x-Math.floor(e.x);break;case Yi:e.x=e.x<0?0:1;break;case ol:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Ps:e.y=e.y-Math.floor(e.y);break;case Yi:e.y=e.y<0?0:1;break;case ol:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}Dt.DEFAULT_IMAGE=null;Dt.DEFAULT_MAPPING=Em;Dt.DEFAULT_ANISOTROPY=1;class nt{constructor(e=0,t=0,n=0,i=1){nt.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=i}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,i){return this.x=e,this.y=t,this.z=n,this.w=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const t=this.x,n=this.y,i=this.z,s=this.w,o=e.elements;return this.x=o[0]*t+o[4]*n+o[8]*i+o[12]*s,this.y=o[1]*t+o[5]*n+o[9]*i+o[13]*s,this.z=o[2]*t+o[6]*n+o[10]*i+o[14]*s,this.w=o[3]*t+o[7]*n+o[11]*i+o[15]*s,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);const t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,i,s;const l=e.elements,c=l[0],u=l[4],h=l[8],d=l[1],f=l[5],_=l[9],g=l[2],m=l[6],p=l[10];if(Math.abs(u-d)<.01&&Math.abs(h-g)<.01&&Math.abs(_-m)<.01){if(Math.abs(u+d)<.1&&Math.abs(h+g)<.1&&Math.abs(_+m)<.1&&Math.abs(c+f+p-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;const y=(c+1)/2,x=(f+1)/2,E=(p+1)/2,b=(u+d)/4,T=(h+g)/4,w=(_+m)/4;return y>x&&y>E?y<.01?(n=0,i=.707106781,s=.707106781):(n=Math.sqrt(y),i=b/n,s=T/n):x>E?x<.01?(n=.707106781,i=0,s=.707106781):(i=Math.sqrt(x),n=b/i,s=w/i):E<.01?(n=.707106781,i=.707106781,s=0):(s=Math.sqrt(E),n=T/s,i=w/s),this.set(n,i,s,t),this}let v=Math.sqrt((m-_)*(m-_)+(h-g)*(h-g)+(d-u)*(d-u));return Math.abs(v)<.001&&(v=1),this.x=(m-_)/v,this.y=(h-g)/v,this.z=(d-u)/v,this.w=Math.acos((c+f+p-1)/2),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this.w=Math.max(e.w,Math.min(t.w,this.w)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this.w=Math.max(e,Math.min(t,this.w)),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class Pv extends zr{constructor(e=1,t=1,n={}){super(),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=1,this.scissor=new nt(0,0,e,t),this.scissorTest=!1,this.viewport=new nt(0,0,e,t);const i={width:e,height:t,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:xn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);const s=new Dt(i,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);s.flipY=!1,s.generateMipmaps=n.generateMipmaps,s.internalFormat=n.internalFormat,this.textures=[];const o=n.count;for(let a=0;a<o;a++)this.textures[a]=s.clone(),this.textures[a].isRenderTargetTexture=!0;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let i=0,s=this.textures.length;i<s;i++)this.textures[i].image.width=e,this.textures[i].image.height=t,this.textures[i].image.depth=n;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let n=0,i=e.textures.length;n<i;n++)this.textures[n]=e.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0;const t=Object.assign({},e.texture.image);return this.texture.source=new km(t),this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class kr extends Pv{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}}class zm extends Dt{constructor(e=null,t=1,n=1,i=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=Qt,this.minFilter=Qt,this.wrapR=Yi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class Lv extends Dt{constructor(e=null,t=1,n=1,i=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=Qt,this.minFilter=Qt,this.wrapR=Yi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Un{constructor(e=0,t=0,n=0,i=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=i}static slerpFlat(e,t,n,i,s,o,a){let l=n[i+0],c=n[i+1],u=n[i+2],h=n[i+3];const d=s[o+0],f=s[o+1],_=s[o+2],g=s[o+3];if(a===0){e[t+0]=l,e[t+1]=c,e[t+2]=u,e[t+3]=h;return}if(a===1){e[t+0]=d,e[t+1]=f,e[t+2]=_,e[t+3]=g;return}if(h!==g||l!==d||c!==f||u!==_){let m=1-a;const p=l*d+c*f+u*_+h*g,v=p>=0?1:-1,y=1-p*p;if(y>Number.EPSILON){const E=Math.sqrt(y),b=Math.atan2(E,p*v);m=Math.sin(m*b)/E,a=Math.sin(a*b)/E}const x=a*v;if(l=l*m+d*x,c=c*m+f*x,u=u*m+_*x,h=h*m+g*x,m===1-a){const E=1/Math.sqrt(l*l+c*c+u*u+h*h);l*=E,c*=E,u*=E,h*=E}}e[t]=l,e[t+1]=c,e[t+2]=u,e[t+3]=h}static multiplyQuaternionsFlat(e,t,n,i,s,o){const a=n[i],l=n[i+1],c=n[i+2],u=n[i+3],h=s[o],d=s[o+1],f=s[o+2],_=s[o+3];return e[t]=a*_+u*h+l*f-c*d,e[t+1]=l*_+u*d+c*h-a*f,e[t+2]=c*_+u*f+a*d-l*h,e[t+3]=u*_-a*h-l*d-c*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,i){return this._x=e,this._y=t,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){const n=e._x,i=e._y,s=e._z,o=e._order,a=Math.cos,l=Math.sin,c=a(n/2),u=a(i/2),h=a(s/2),d=l(n/2),f=l(i/2),_=l(s/2);switch(o){case"XYZ":this._x=d*u*h+c*f*_,this._y=c*f*h-d*u*_,this._z=c*u*_+d*f*h,this._w=c*u*h-d*f*_;break;case"YXZ":this._x=d*u*h+c*f*_,this._y=c*f*h-d*u*_,this._z=c*u*_-d*f*h,this._w=c*u*h+d*f*_;break;case"ZXY":this._x=d*u*h-c*f*_,this._y=c*f*h+d*u*_,this._z=c*u*_+d*f*h,this._w=c*u*h-d*f*_;break;case"ZYX":this._x=d*u*h-c*f*_,this._y=c*f*h+d*u*_,this._z=c*u*_-d*f*h,this._w=c*u*h+d*f*_;break;case"YZX":this._x=d*u*h+c*f*_,this._y=c*f*h+d*u*_,this._z=c*u*_-d*f*h,this._w=c*u*h-d*f*_;break;case"XZY":this._x=d*u*h-c*f*_,this._y=c*f*h-d*u*_,this._z=c*u*_+d*f*h,this._w=c*u*h+d*f*_;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){const n=t/2,i=Math.sin(n);return this._x=e.x*i,this._y=e.y*i,this._z=e.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){const t=e.elements,n=t[0],i=t[4],s=t[8],o=t[1],a=t[5],l=t[9],c=t[2],u=t[6],h=t[10],d=n+a+h;if(d>0){const f=.5/Math.sqrt(d+1);this._w=.25/f,this._x=(u-l)*f,this._y=(s-c)*f,this._z=(o-i)*f}else if(n>a&&n>h){const f=2*Math.sqrt(1+n-a-h);this._w=(u-l)/f,this._x=.25*f,this._y=(i+o)/f,this._z=(s+c)/f}else if(a>h){const f=2*Math.sqrt(1+a-n-h);this._w=(s-c)/f,this._x=(i+o)/f,this._y=.25*f,this._z=(l+u)/f}else{const f=2*Math.sqrt(1+h-n-a);this._w=(o-i)/f,this._x=(s+c)/f,this._y=(l+u)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<Number.EPSILON?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(qt(this.dot(e),-1,1)))}rotateTowards(e,t){const n=this.angleTo(e);if(n===0)return this;const i=Math.min(1,t/n);return this.slerp(e,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){const n=e._x,i=e._y,s=e._z,o=e._w,a=t._x,l=t._y,c=t._z,u=t._w;return this._x=n*u+o*a+i*c-s*l,this._y=i*u+o*l+s*a-n*c,this._z=s*u+o*c+n*l-i*a,this._w=o*u-n*a-i*l-s*c,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);const n=this._x,i=this._y,s=this._z,o=this._w;let a=o*e._w+n*e._x+i*e._y+s*e._z;if(a<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,a=-a):this.copy(e),a>=1)return this._w=o,this._x=n,this._y=i,this._z=s,this;const l=1-a*a;if(l<=Number.EPSILON){const f=1-t;return this._w=f*o+t*this._w,this._x=f*n+t*this._x,this._y=f*i+t*this._y,this._z=f*s+t*this._z,this.normalize(),this}const c=Math.sqrt(l),u=Math.atan2(c,a),h=Math.sin((1-t)*u)/c,d=Math.sin(t*u)/c;return this._w=o*h+this._w*d,this._x=n*h+this._x*d,this._y=i*h+this._y*d,this._z=s*h+this._z*d,this._onChangeCallback(),this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){const e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),i=Math.sqrt(1-n),s=Math.sqrt(n);return this.set(i*Math.sin(e),i*Math.cos(e),s*Math.sin(t),s*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class N{constructor(e=0,t=0,n=0){N.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Bd.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Bd.setFromAxisAngle(e,t))}applyMatrix3(e){const t=this.x,n=this.y,i=this.z,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6]*i,this.y=s[1]*t+s[4]*n+s[7]*i,this.z=s[2]*t+s[5]*n+s[8]*i,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const t=this.x,n=this.y,i=this.z,s=e.elements,o=1/(s[3]*t+s[7]*n+s[11]*i+s[15]);return this.x=(s[0]*t+s[4]*n+s[8]*i+s[12])*o,this.y=(s[1]*t+s[5]*n+s[9]*i+s[13])*o,this.z=(s[2]*t+s[6]*n+s[10]*i+s[14])*o,this}applyQuaternion(e){const t=this.x,n=this.y,i=this.z,s=e.x,o=e.y,a=e.z,l=e.w,c=2*(o*i-a*n),u=2*(a*t-s*i),h=2*(s*n-o*t);return this.x=t+l*c+o*h-a*u,this.y=n+l*u+a*c-s*h,this.z=i+l*h+s*u-o*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const t=this.x,n=this.y,i=this.z,s=e.elements;return this.x=s[0]*t+s[4]*n+s[8]*i,this.y=s[1]*t+s[5]*n+s[9]*i,this.z=s[2]*t+s[6]*n+s[10]*i,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){const n=e.x,i=e.y,s=e.z,o=t.x,a=t.y,l=t.z;return this.x=i*l-s*a,this.y=s*o-n*l,this.z=n*a-i*o,this}projectOnVector(e){const t=e.lengthSq();if(t===0)return this.set(0,0,0);const n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return zl.copy(this).projectOnVector(e),this.sub(zl)}reflect(e){return this.sub(zl.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const n=this.dot(e)/t;return Math.acos(qt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,n=this.y-e.y,i=this.z-e.z;return t*t+n*n+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){const i=Math.sin(t)*e;return this.x=i*Math.sin(n),this.y=Math.cos(t)*e,this.z=i*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){const t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),i=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=i,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const zl=new N,Bd=new Un;class Ii{constructor(e=new N(1/0,1/0,1/0),t=new N(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(Bn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(Bn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){const n=Bn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);const n=e.geometry;if(n!==void 0){const s=n.getAttribute("position");if(t===!0&&s!==void 0&&e.isInstancedMesh!==!0)for(let o=0,a=s.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,Bn):Bn.fromBufferAttribute(s,o),Bn.applyMatrix4(e.matrixWorld),this.expandByPoint(Bn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Jo.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Jo.copy(n.boundingBox)),Jo.applyMatrix4(e.matrixWorld),this.union(Jo)}const i=e.children;for(let s=0,o=i.length;s<o;s++)this.expandByObject(i[s],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Bn),Bn.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(js),Qo.subVectors(this.max,js),Xr.subVectors(e.a,js),qr.subVectors(e.b,js),Yr.subVectors(e.c,js),Ui.subVectors(qr,Xr),Fi.subVectors(Yr,qr),ur.subVectors(Xr,Yr);let t=[0,-Ui.z,Ui.y,0,-Fi.z,Fi.y,0,-ur.z,ur.y,Ui.z,0,-Ui.x,Fi.z,0,-Fi.x,ur.z,0,-ur.x,-Ui.y,Ui.x,0,-Fi.y,Fi.x,0,-ur.y,ur.x,0];return!Hl(t,Xr,qr,Yr,Qo)||(t=[1,0,0,0,1,0,0,0,1],!Hl(t,Xr,qr,Yr,Qo))?!1:(ea.crossVectors(Ui,Fi),t=[ea.x,ea.y,ea.z],Hl(t,Xr,qr,Yr,Qo))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Bn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Bn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(ui[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),ui[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),ui[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),ui[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),ui[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),ui[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),ui[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),ui[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(ui),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}}const ui=[new N,new N,new N,new N,new N,new N,new N,new N],Bn=new N,Jo=new Ii,Xr=new N,qr=new N,Yr=new N,Ui=new N,Fi=new N,ur=new N,js=new N,Qo=new N,ea=new N,hr=new N;function Hl(r,e,t,n,i){for(let s=0,o=r.length-3;s<=o;s+=3){hr.fromArray(r,s);const a=i.x*Math.abs(hr.x)+i.y*Math.abs(hr.y)+i.z*Math.abs(hr.z),l=e.dot(hr),c=t.dot(hr),u=n.dot(hr);if(Math.max(-Math.max(l,c,u),Math.min(l,c,u))>a)return!1}return!0}const Iv=new Ii,Js=new N,Vl=new N;class si{constructor(e=new N,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){const n=this.center;t!==void 0?n.copy(t):Iv.setFromPoints(e).getCenter(n);let i=0;for(let s=0,o=e.length;s<o;s++)i=Math.max(i,n.distanceToSquared(e[s]));return this.radius=Math.sqrt(i),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){const t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){const n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Js.subVectors(e,this.center);const t=Js.lengthSq();if(t>this.radius*this.radius){const n=Math.sqrt(t),i=(n-this.radius)*.5;this.center.addScaledVector(Js,i/n),this.radius+=i}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Vl.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Js.copy(e.center).add(Vl)),this.expandByPoint(Js.copy(e.center).sub(Vl))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}}const hi=new N,Gl=new N,ta=new N,Oi=new N,Wl=new N,na=new N,Xl=new N;class Ho{constructor(e=new N,t=new N(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,hi)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);const n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const t=hi.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(hi.copy(this.origin).addScaledVector(this.direction,t),hi.distanceToSquared(e))}distanceSqToSegment(e,t,n,i){Gl.copy(e).add(t).multiplyScalar(.5),ta.copy(t).sub(e).normalize(),Oi.copy(this.origin).sub(Gl);const s=e.distanceTo(t)*.5,o=-this.direction.dot(ta),a=Oi.dot(this.direction),l=-Oi.dot(ta),c=Oi.lengthSq(),u=Math.abs(1-o*o);let h,d,f,_;if(u>0)if(h=o*l-a,d=o*a-l,_=s*u,h>=0)if(d>=-_)if(d<=_){const g=1/u;h*=g,d*=g,f=h*(h+o*d+2*a)+d*(o*h+d+2*l)+c}else d=s,h=Math.max(0,-(o*d+a)),f=-h*h+d*(d+2*l)+c;else d=-s,h=Math.max(0,-(o*d+a)),f=-h*h+d*(d+2*l)+c;else d<=-_?(h=Math.max(0,-(-o*s+a)),d=h>0?-s:Math.min(Math.max(-s,-l),s),f=-h*h+d*(d+2*l)+c):d<=_?(h=0,d=Math.min(Math.max(-s,-l),s),f=d*(d+2*l)+c):(h=Math.max(0,-(o*s+a)),d=h>0?s:Math.min(Math.max(-s,-l),s),f=-h*h+d*(d+2*l)+c);else d=o>0?-s:s,h=Math.max(0,-(o*d+a)),f=-h*h+d*(d+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,h),i&&i.copy(Gl).addScaledVector(ta,d),f}intersectSphere(e,t){hi.subVectors(e.center,this.origin);const n=hi.dot(this.direction),i=hi.dot(hi)-n*n,s=e.radius*e.radius;if(i>s)return null;const o=Math.sqrt(s-i),a=n-o,l=n+o;return l<0?null:a<0?this.at(l,t):this.at(a,t)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){const n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){const t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,i,s,o,a,l;const c=1/this.direction.x,u=1/this.direction.y,h=1/this.direction.z,d=this.origin;return c>=0?(n=(e.min.x-d.x)*c,i=(e.max.x-d.x)*c):(n=(e.max.x-d.x)*c,i=(e.min.x-d.x)*c),u>=0?(s=(e.min.y-d.y)*u,o=(e.max.y-d.y)*u):(s=(e.max.y-d.y)*u,o=(e.min.y-d.y)*u),n>o||s>i||((s>n||isNaN(n))&&(n=s),(o<i||isNaN(i))&&(i=o),h>=0?(a=(e.min.z-d.z)*h,l=(e.max.z-d.z)*h):(a=(e.max.z-d.z)*h,l=(e.min.z-d.z)*h),n>l||a>i)||((a>n||n!==n)&&(n=a),(l<i||i!==i)&&(i=l),i<0)?null:this.at(n>=0?n:i,t)}intersectsBox(e){return this.intersectBox(e,hi)!==null}intersectTriangle(e,t,n,i,s){Wl.subVectors(t,e),na.subVectors(n,e),Xl.crossVectors(Wl,na);let o=this.direction.dot(Xl),a;if(o>0){if(i)return null;a=1}else if(o<0)a=-1,o=-o;else return null;Oi.subVectors(this.origin,e);const l=a*this.direction.dot(na.crossVectors(Oi,na));if(l<0)return null;const c=a*this.direction.dot(Wl.cross(Oi));if(c<0||l+c>o)return null;const u=-a*Oi.dot(Xl);return u<0?null:this.at(u/o,s)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class ze{constructor(e,t,n,i,s,o,a,l,c,u,h,d,f,_,g,m){ze.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,i,s,o,a,l,c,u,h,d,f,_,g,m)}set(e,t,n,i,s,o,a,l,c,u,h,d,f,_,g,m){const p=this.elements;return p[0]=e,p[4]=t,p[8]=n,p[12]=i,p[1]=s,p[5]=o,p[9]=a,p[13]=l,p[2]=c,p[6]=u,p[10]=h,p[14]=d,p[3]=f,p[7]=_,p[11]=g,p[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new ze().fromArray(this.elements)}copy(e){const t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){const t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){const t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){const t=this.elements,n=e.elements,i=1/$r.setFromMatrixColumn(e,0).length(),s=1/$r.setFromMatrixColumn(e,1).length(),o=1/$r.setFromMatrixColumn(e,2).length();return t[0]=n[0]*i,t[1]=n[1]*i,t[2]=n[2]*i,t[3]=0,t[4]=n[4]*s,t[5]=n[5]*s,t[6]=n[6]*s,t[7]=0,t[8]=n[8]*o,t[9]=n[9]*o,t[10]=n[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){const t=this.elements,n=e.x,i=e.y,s=e.z,o=Math.cos(n),a=Math.sin(n),l=Math.cos(i),c=Math.sin(i),u=Math.cos(s),h=Math.sin(s);if(e.order==="XYZ"){const d=o*u,f=o*h,_=a*u,g=a*h;t[0]=l*u,t[4]=-l*h,t[8]=c,t[1]=f+_*c,t[5]=d-g*c,t[9]=-a*l,t[2]=g-d*c,t[6]=_+f*c,t[10]=o*l}else if(e.order==="YXZ"){const d=l*u,f=l*h,_=c*u,g=c*h;t[0]=d+g*a,t[4]=_*a-f,t[8]=o*c,t[1]=o*h,t[5]=o*u,t[9]=-a,t[2]=f*a-_,t[6]=g+d*a,t[10]=o*l}else if(e.order==="ZXY"){const d=l*u,f=l*h,_=c*u,g=c*h;t[0]=d-g*a,t[4]=-o*h,t[8]=_+f*a,t[1]=f+_*a,t[5]=o*u,t[9]=g-d*a,t[2]=-o*c,t[6]=a,t[10]=o*l}else if(e.order==="ZYX"){const d=o*u,f=o*h,_=a*u,g=a*h;t[0]=l*u,t[4]=_*c-f,t[8]=d*c+g,t[1]=l*h,t[5]=g*c+d,t[9]=f*c-_,t[2]=-c,t[6]=a*l,t[10]=o*l}else if(e.order==="YZX"){const d=o*l,f=o*c,_=a*l,g=a*c;t[0]=l*u,t[4]=g-d*h,t[8]=_*h+f,t[1]=h,t[5]=o*u,t[9]=-a*u,t[2]=-c*u,t[6]=f*h+_,t[10]=d-g*h}else if(e.order==="XZY"){const d=o*l,f=o*c,_=a*l,g=a*c;t[0]=l*u,t[4]=-h,t[8]=c*u,t[1]=d*h+g,t[5]=o*u,t[9]=f*h-_,t[2]=_*h-f,t[6]=a*u,t[10]=g*h+d}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Dv,e,Nv)}lookAt(e,t,n){const i=this.elements;return pn.subVectors(e,t),pn.lengthSq()===0&&(pn.z=1),pn.normalize(),Bi.crossVectors(n,pn),Bi.lengthSq()===0&&(Math.abs(n.z)===1?pn.x+=1e-4:pn.z+=1e-4,pn.normalize(),Bi.crossVectors(n,pn)),Bi.normalize(),ia.crossVectors(pn,Bi),i[0]=Bi.x,i[4]=ia.x,i[8]=pn.x,i[1]=Bi.y,i[5]=ia.y,i[9]=pn.y,i[2]=Bi.z,i[6]=ia.z,i[10]=pn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const n=e.elements,i=t.elements,s=this.elements,o=n[0],a=n[4],l=n[8],c=n[12],u=n[1],h=n[5],d=n[9],f=n[13],_=n[2],g=n[6],m=n[10],p=n[14],v=n[3],y=n[7],x=n[11],E=n[15],b=i[0],T=i[4],w=i[8],M=i[12],S=i[1],R=i[5],D=i[9],P=i[13],U=i[2],k=i[6],z=i[10],X=i[14],W=i[3],te=i[7],ie=i[11],re=i[15];return s[0]=o*b+a*S+l*U+c*W,s[4]=o*T+a*R+l*k+c*te,s[8]=o*w+a*D+l*z+c*ie,s[12]=o*M+a*P+l*X+c*re,s[1]=u*b+h*S+d*U+f*W,s[5]=u*T+h*R+d*k+f*te,s[9]=u*w+h*D+d*z+f*ie,s[13]=u*M+h*P+d*X+f*re,s[2]=_*b+g*S+m*U+p*W,s[6]=_*T+g*R+m*k+p*te,s[10]=_*w+g*D+m*z+p*ie,s[14]=_*M+g*P+m*X+p*re,s[3]=v*b+y*S+x*U+E*W,s[7]=v*T+y*R+x*k+E*te,s[11]=v*w+y*D+x*z+E*ie,s[15]=v*M+y*P+x*X+E*re,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){const e=this.elements,t=e[0],n=e[4],i=e[8],s=e[12],o=e[1],a=e[5],l=e[9],c=e[13],u=e[2],h=e[6],d=e[10],f=e[14],_=e[3],g=e[7],m=e[11],p=e[15];return _*(+s*l*h-i*c*h-s*a*d+n*c*d+i*a*f-n*l*f)+g*(+t*l*f-t*c*d+s*o*d-i*o*f+i*c*u-s*l*u)+m*(+t*c*h-t*a*f-s*o*h+n*o*f+s*a*u-n*c*u)+p*(-i*a*u-t*l*h+t*a*d+i*o*h-n*o*d+n*l*u)}transpose(){const e=this.elements;let t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){const i=this.elements;return e.isVector3?(i[12]=e.x,i[13]=e.y,i[14]=e.z):(i[12]=e,i[13]=t,i[14]=n),this}invert(){const e=this.elements,t=e[0],n=e[1],i=e[2],s=e[3],o=e[4],a=e[5],l=e[6],c=e[7],u=e[8],h=e[9],d=e[10],f=e[11],_=e[12],g=e[13],m=e[14],p=e[15],v=h*m*c-g*d*c+g*l*f-a*m*f-h*l*p+a*d*p,y=_*d*c-u*m*c-_*l*f+o*m*f+u*l*p-o*d*p,x=u*g*c-_*h*c+_*a*f-o*g*f-u*a*p+o*h*p,E=_*h*l-u*g*l-_*a*d+o*g*d+u*a*m-o*h*m,b=t*v+n*y+i*x+s*E;if(b===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const T=1/b;return e[0]=v*T,e[1]=(g*d*s-h*m*s-g*i*f+n*m*f+h*i*p-n*d*p)*T,e[2]=(a*m*s-g*l*s+g*i*c-n*m*c-a*i*p+n*l*p)*T,e[3]=(h*l*s-a*d*s-h*i*c+n*d*c+a*i*f-n*l*f)*T,e[4]=y*T,e[5]=(u*m*s-_*d*s+_*i*f-t*m*f-u*i*p+t*d*p)*T,e[6]=(_*l*s-o*m*s-_*i*c+t*m*c+o*i*p-t*l*p)*T,e[7]=(o*d*s-u*l*s+u*i*c-t*d*c-o*i*f+t*l*f)*T,e[8]=x*T,e[9]=(_*h*s-u*g*s-_*n*f+t*g*f+u*n*p-t*h*p)*T,e[10]=(o*g*s-_*a*s+_*n*c-t*g*c-o*n*p+t*a*p)*T,e[11]=(u*a*s-o*h*s-u*n*c+t*h*c+o*n*f-t*a*f)*T,e[12]=E*T,e[13]=(u*g*i-_*h*i+_*n*d-t*g*d-u*n*m+t*h*m)*T,e[14]=(_*a*i-o*g*i-_*n*l+t*g*l+o*n*m-t*a*m)*T,e[15]=(o*h*i-u*a*i+u*n*l-t*h*l-o*n*d+t*a*d)*T,this}scale(e){const t=this.elements,n=e.x,i=e.y,s=e.z;return t[0]*=n,t[4]*=i,t[8]*=s,t[1]*=n,t[5]*=i,t[9]*=s,t[2]*=n,t[6]*=i,t[10]*=s,t[3]*=n,t[7]*=i,t[11]*=s,this}getMaxScaleOnAxis(){const e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],i=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,i))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){const t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){const n=Math.cos(t),i=Math.sin(t),s=1-n,o=e.x,a=e.y,l=e.z,c=s*o,u=s*a;return this.set(c*o+n,c*a-i*l,c*l+i*a,0,c*a+i*l,u*a+n,u*l-i*o,0,c*l-i*a,u*l+i*o,s*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,i,s,o){return this.set(1,n,s,0,e,1,o,0,t,i,1,0,0,0,0,1),this}compose(e,t,n){const i=this.elements,s=t._x,o=t._y,a=t._z,l=t._w,c=s+s,u=o+o,h=a+a,d=s*c,f=s*u,_=s*h,g=o*u,m=o*h,p=a*h,v=l*c,y=l*u,x=l*h,E=n.x,b=n.y,T=n.z;return i[0]=(1-(g+p))*E,i[1]=(f+x)*E,i[2]=(_-y)*E,i[3]=0,i[4]=(f-x)*b,i[5]=(1-(d+p))*b,i[6]=(m+v)*b,i[7]=0,i[8]=(_+y)*T,i[9]=(m-v)*T,i[10]=(1-(d+g))*T,i[11]=0,i[12]=e.x,i[13]=e.y,i[14]=e.z,i[15]=1,this}decompose(e,t,n){const i=this.elements;let s=$r.set(i[0],i[1],i[2]).length();const o=$r.set(i[4],i[5],i[6]).length(),a=$r.set(i[8],i[9],i[10]).length();this.determinant()<0&&(s=-s),e.x=i[12],e.y=i[13],e.z=i[14],kn.copy(this);const c=1/s,u=1/o,h=1/a;return kn.elements[0]*=c,kn.elements[1]*=c,kn.elements[2]*=c,kn.elements[4]*=u,kn.elements[5]*=u,kn.elements[6]*=u,kn.elements[8]*=h,kn.elements[9]*=h,kn.elements[10]*=h,t.setFromRotationMatrix(kn),n.x=s,n.y=o,n.z=a,this}makePerspective(e,t,n,i,s,o,a=bi){const l=this.elements,c=2*s/(t-e),u=2*s/(n-i),h=(t+e)/(t-e),d=(n+i)/(n-i);let f,_;if(a===bi)f=-(o+s)/(o-s),_=-2*o*s/(o-s);else if(a===ll)f=-o/(o-s),_=-o*s/(o-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=c,l[4]=0,l[8]=h,l[12]=0,l[1]=0,l[5]=u,l[9]=d,l[13]=0,l[2]=0,l[6]=0,l[10]=f,l[14]=_,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,n,i,s,o,a=bi){const l=this.elements,c=1/(t-e),u=1/(n-i),h=1/(o-s),d=(t+e)*c,f=(n+i)*u;let _,g;if(a===bi)_=(o+s)*h,g=-2*h;else if(a===ll)_=s*h,g=-1*h;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=2*c,l[4]=0,l[8]=0,l[12]=-d,l[1]=0,l[5]=2*u,l[9]=0,l[13]=-f,l[2]=0,l[6]=0,l[10]=g,l[14]=-_,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){const t=this.elements,n=e.elements;for(let i=0;i<16;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){const n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}}const $r=new N,kn=new ze,Dv=new N(0,0,0),Nv=new N(1,1,1),Bi=new N,ia=new N,pn=new N,kd=new ze,zd=new Un;class Yn{constructor(e=0,t=0,n=0,i=Yn.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=i}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,i=this._order){return this._x=e,this._y=t,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){const i=e.elements,s=i[0],o=i[4],a=i[8],l=i[1],c=i[5],u=i[9],h=i[2],d=i[6],f=i[10];switch(t){case"XYZ":this._y=Math.asin(qt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-u,f),this._z=Math.atan2(-o,s)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-qt(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(a,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-h,s),this._z=0);break;case"ZXY":this._x=Math.asin(qt(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-h,f),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,s));break;case"ZYX":this._y=Math.asin(-qt(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(l,s)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(qt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-u,c),this._y=Math.atan2(-h,s)):(this._x=0,this._y=Math.atan2(a,f));break;case"XZY":this._z=Math.asin(-qt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(a,s)):(this._x=Math.atan2(-u,f),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return kd.makeRotationFromQuaternion(e),this.setFromRotationMatrix(kd,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return zd.setFromEuler(this),this.setFromQuaternion(zd,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}Yn.DEFAULT_ORDER="XYZ";class Sh{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let Uv=0;const Hd=new N,Zr=new Un,di=new ze,ra=new N,Qs=new N,Fv=new N,Ov=new Un,Vd=new N(1,0,0),Gd=new N(0,1,0),Wd=new N(0,0,1),Xd={type:"added"},Bv={type:"removed"},Kr={type:"childadded",child:null},ql={type:"childremoved",child:null};class St extends zr{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Uv++}),this.uuid=qn(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=St.DEFAULT_UP.clone();const e=new N,t=new Yn,n=new Un,i=new N(1,1,1);function s(){n.setFromEuler(t,!1)}function o(){t.setFromQuaternion(n,void 0,!1)}t._onChange(s),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new ze},normalMatrix:{value:new Ge}}),this.matrix=new ze,this.matrixWorld=new ze,this.matrixAutoUpdate=St.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=St.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Sh,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Zr.setFromAxisAngle(e,t),this.quaternion.multiply(Zr),this}rotateOnWorldAxis(e,t){return Zr.setFromAxisAngle(e,t),this.quaternion.premultiply(Zr),this}rotateX(e){return this.rotateOnAxis(Vd,e)}rotateY(e){return this.rotateOnAxis(Gd,e)}rotateZ(e){return this.rotateOnAxis(Wd,e)}translateOnAxis(e,t){return Hd.copy(e).applyQuaternion(this.quaternion),this.position.add(Hd.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Vd,e)}translateY(e){return this.translateOnAxis(Gd,e)}translateZ(e){return this.translateOnAxis(Wd,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(di.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?ra.copy(e):ra.set(e,t,n);const i=this.parent;this.updateWorldMatrix(!0,!1),Qs.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?di.lookAt(Qs,ra,this.up):di.lookAt(ra,Qs,this.up),this.quaternion.setFromRotationMatrix(di),i&&(di.extractRotation(i.matrixWorld),Zr.setFromRotationMatrix(di),this.quaternion.premultiply(Zr.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Xd),Kr.child=e,this.dispatchEvent(Kr),Kr.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Bv),ql.child=e,this.dispatchEvent(ql),ql.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),di.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),di.multiply(e.parent.matrixWorld)),e.applyMatrix4(di),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Xd),Kr.child=e,this.dispatchEvent(Kr),Kr.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,i=this.children.length;n<i;n++){const o=this.children[n].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);const i=this.children;for(let s=0,o=i.length;s<o;s++)i[s].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Qs,e,Fv),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Qs,Ov,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);const t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverseVisible(e)}traverseAncestors(e){const t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t){const n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){const i=this.children;for(let s=0,o=i.length;s<o;s++)i[s].updateWorldMatrix(!1,!0)}}toJSON(e){const t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});const i={};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.castShadow===!0&&(i.castShadow=!0),this.receiveShadow===!0&&(i.receiveShadow=!0),this.visible===!1&&(i.visible=!1),this.frustumCulled===!1&&(i.frustumCulled=!1),this.renderOrder!==0&&(i.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(i.matrixAutoUpdate=!1),this.isInstancedMesh&&(i.type="InstancedMesh",i.count=this.count,i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(i.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.visibility=this._visibility,i.active=this._active,i.bounds=this._bounds.map(a=>({boxInitialized:a.boxInitialized,boxMin:a.box.min.toArray(),boxMax:a.box.max.toArray(),sphereInitialized:a.sphereInitialized,sphereRadius:a.sphere.radius,sphereCenter:a.sphere.center.toArray()})),i.maxInstanceCount=this._maxInstanceCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.geometryCount=this._geometryCount,i.matricesTexture=this._matricesTexture.toJSON(e),this._colorsTexture!==null&&(i.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(i.boundingSphere={center:i.boundingSphere.center.toArray(),radius:i.boundingSphere.radius}),this.boundingBox!==null&&(i.boundingBox={min:i.boundingBox.min.toArray(),max:i.boundingBox.max.toArray()}));function s(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?i.background=this.background.toJSON():this.background.isTexture&&(i.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(i.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){i.geometry=s(e.geometries,this.geometry);const a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){const l=a.shapes;if(Array.isArray(l))for(let c=0,u=l.length;c<u;c++){const h=l[c];s(e.shapes,h)}else s(e.shapes,l)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(e.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(s(e.materials,this.material[l]));i.material=a}else i.material=s(e.materials,this.material);if(this.children.length>0){i.children=[];for(let a=0;a<this.children.length;a++)i.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){i.animations=[];for(let a=0;a<this.animations.length;a++){const l=this.animations[a];i.animations.push(s(e.animations,l))}}if(t){const a=o(e.geometries),l=o(e.materials),c=o(e.textures),u=o(e.images),h=o(e.shapes),d=o(e.skeletons),f=o(e.animations),_=o(e.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),u.length>0&&(n.images=u),h.length>0&&(n.shapes=h),d.length>0&&(n.skeletons=d),f.length>0&&(n.animations=f),_.length>0&&(n.nodes=_)}return n.object=i,n;function o(a){const l=[];for(const c in a){const u=a[c];delete u.metadata,l.push(u)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){const i=e.children[n];this.add(i.clone())}return this}}St.DEFAULT_UP=new N(0,1,0);St.DEFAULT_MATRIX_AUTO_UPDATE=!0;St.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const zn=new N,fi=new N,Yl=new N,pi=new N,jr=new N,Jr=new N,qd=new N,$l=new N,Zl=new N,Kl=new N,jl=new nt,Jl=new nt,Ql=new nt;class Gn{constructor(e=new N,t=new N,n=new N){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,i){i.subVectors(n,t),zn.subVectors(e,t),i.cross(zn);const s=i.lengthSq();return s>0?i.multiplyScalar(1/Math.sqrt(s)):i.set(0,0,0)}static getBarycoord(e,t,n,i,s){zn.subVectors(i,t),fi.subVectors(n,t),Yl.subVectors(e,t);const o=zn.dot(zn),a=zn.dot(fi),l=zn.dot(Yl),c=fi.dot(fi),u=fi.dot(Yl),h=o*c-a*a;if(h===0)return s.set(0,0,0),null;const d=1/h,f=(c*l-a*u)*d,_=(o*u-a*l)*d;return s.set(1-f-_,_,f)}static containsPoint(e,t,n,i){return this.getBarycoord(e,t,n,i,pi)===null?!1:pi.x>=0&&pi.y>=0&&pi.x+pi.y<=1}static getInterpolation(e,t,n,i,s,o,a,l){return this.getBarycoord(e,t,n,i,pi)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(s,pi.x),l.addScaledVector(o,pi.y),l.addScaledVector(a,pi.z),l)}static getInterpolatedAttribute(e,t,n,i,s,o){return jl.setScalar(0),Jl.setScalar(0),Ql.setScalar(0),jl.fromBufferAttribute(e,t),Jl.fromBufferAttribute(e,n),Ql.fromBufferAttribute(e,i),o.setScalar(0),o.addScaledVector(jl,s.x),o.addScaledVector(Jl,s.y),o.addScaledVector(Ql,s.z),o}static isFrontFacing(e,t,n,i){return zn.subVectors(n,t),fi.subVectors(e,t),zn.cross(fi).dot(i)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,i){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[i]),this}setFromAttributeAndIndices(e,t,n,i){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,i),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return zn.subVectors(this.c,this.b),fi.subVectors(this.a,this.b),zn.cross(fi).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return Gn.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return Gn.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,i,s){return Gn.getInterpolation(e,this.a,this.b,this.c,t,n,i,s)}containsPoint(e){return Gn.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return Gn.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){const n=this.a,i=this.b,s=this.c;let o,a;jr.subVectors(i,n),Jr.subVectors(s,n),$l.subVectors(e,n);const l=jr.dot($l),c=Jr.dot($l);if(l<=0&&c<=0)return t.copy(n);Zl.subVectors(e,i);const u=jr.dot(Zl),h=Jr.dot(Zl);if(u>=0&&h<=u)return t.copy(i);const d=l*h-u*c;if(d<=0&&l>=0&&u<=0)return o=l/(l-u),t.copy(n).addScaledVector(jr,o);Kl.subVectors(e,s);const f=jr.dot(Kl),_=Jr.dot(Kl);if(_>=0&&f<=_)return t.copy(s);const g=f*c-l*_;if(g<=0&&c>=0&&_<=0)return a=c/(c-_),t.copy(n).addScaledVector(Jr,a);const m=u*_-f*h;if(m<=0&&h-u>=0&&f-_>=0)return qd.subVectors(s,i),a=(h-u)/(h-u+(f-_)),t.copy(i).addScaledVector(qd,a);const p=1/(m+g+d);return o=g*p,a=d*p,t.copy(n).addScaledVector(jr,o).addScaledVector(Jr,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}const Hm={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},ki={h:0,s:0,l:0},sa={h:0,s:0,l:0};function ec(r,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?r+(e-r)*6*t:t<1/2?e:t<2/3?r+(e-r)*6*(2/3-t):r}class Ce{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){const i=e;i&&i.isColor?this.copy(i):typeof i=="number"?this.setHex(i):typeof i=="string"&&this.setStyle(i)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Ot){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Ze.toWorkingColorSpace(this,t),this}setRGB(e,t,n,i=Ze.workingColorSpace){return this.r=e,this.g=t,this.b=n,Ze.toWorkingColorSpace(this,i),this}setHSL(e,t,n,i=Ze.workingColorSpace){if(e=yh(e,1),t=qt(t,0,1),n=qt(n,0,1),t===0)this.r=this.g=this.b=n;else{const s=n<=.5?n*(1+t):n+t-n*t,o=2*n-s;this.r=ec(o,s,e+1/3),this.g=ec(o,s,e),this.b=ec(o,s,e-1/3)}return Ze.toWorkingColorSpace(this,i),this}setStyle(e,t=Ot){function n(s){s!==void 0&&parseFloat(s)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(e)){let s;const o=i[1],a=i[2];switch(o){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,t);if(s=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(s[4]),this.setRGB(Math.min(100,parseInt(s[1],10))/100,Math.min(100,parseInt(s[2],10))/100,Math.min(100,parseInt(s[3],10))/100,t);break;case"hsl":case"hsla":if(s=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(e)){const s=i[1],o=s.length;if(o===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(s,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Ot){const n=Hm[e.toLowerCase()];return n!==void 0?this.setHex(n,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Ai(e.r),this.g=Ai(e.g),this.b=Ai(e.b),this}copyLinearToSRGB(e){return this.r=xs(e.r),this.g=xs(e.g),this.b=xs(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Ot){return Ze.fromWorkingColorSpace(Wt.copy(this),e),Math.round(qt(Wt.r*255,0,255))*65536+Math.round(qt(Wt.g*255,0,255))*256+Math.round(qt(Wt.b*255,0,255))}getHexString(e=Ot){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=Ze.workingColorSpace){Ze.fromWorkingColorSpace(Wt.copy(this),t);const n=Wt.r,i=Wt.g,s=Wt.b,o=Math.max(n,i,s),a=Math.min(n,i,s);let l,c;const u=(a+o)/2;if(a===o)l=0,c=0;else{const h=o-a;switch(c=u<=.5?h/(o+a):h/(2-o-a),o){case n:l=(i-s)/h+(i<s?6:0);break;case i:l=(s-n)/h+2;break;case s:l=(n-i)/h+4;break}l/=6}return e.h=l,e.s=c,e.l=u,e}getRGB(e,t=Ze.workingColorSpace){return Ze.fromWorkingColorSpace(Wt.copy(this),t),e.r=Wt.r,e.g=Wt.g,e.b=Wt.b,e}getStyle(e=Ot){Ze.fromWorkingColorSpace(Wt.copy(this),e);const t=Wt.r,n=Wt.g,i=Wt.b;return e!==Ot?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(i*255)})`}offsetHSL(e,t,n){return this.getHSL(ki),this.setHSL(ki.h+e,ki.s+t,ki.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(ki),e.getHSL(sa);const n=go(ki.h,sa.h,t),i=go(ki.s,sa.s,t),s=go(ki.l,sa.l,t);return this.setHSL(n,i,s),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const t=this.r,n=this.g,i=this.b,s=e.elements;return this.r=s[0]*t+s[3]*n+s[6]*i,this.g=s[1]*t+s[4]*n+s[7]*i,this.b=s[2]*t+s[5]*n+s[8]*i,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const Wt=new Ce;Ce.NAMES=Hm;let kv=0;class ii extends zr{static get type(){return"Material"}get type(){return this.constructor.type}set type(e){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:kv++}),this.uuid=qn(),this.name="",this.blending=er,this.side=Ri,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Kc,this.blendDst=jc,this.blendEquation=Ar,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ce(0,0,0),this.blendAlpha=0,this.depthFunc=ws,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Cd,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Gr,this.stencilZFail=Gr,this.stencilZPass=Gr,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const t in e){const n=e[t];if(n===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}const i=this[t];if(i===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}i&&i.isColor?i.set(n):i&&i.isVector3&&n&&n.isVector3?i.copy(n):this[t]=n}}toJSON(e){const t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});const n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==er&&(n.blending=this.blending),this.side!==Ri&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==Kc&&(n.blendSrc=this.blendSrc),this.blendDst!==jc&&(n.blendDst=this.blendDst),this.blendEquation!==Ar&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==ws&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Cd&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Gr&&(n.stencilFail=this.stencilFail),this.stencilZFail!==Gr&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==Gr&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function i(s){const o=[];for(const a in s){const l=s[a];delete l.metadata,o.push(l)}return o}if(t){const s=i(e.textures),o=i(e.images);s.length>0&&(n.textures=s),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const t=e.clippingPlanes;let n=null;if(t!==null){const i=t.length;n=new Array(i);for(let s=0;s!==i;++s)n[s]=t[s].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}}class Ei extends ii{static get type(){return"MeshBasicMaterial"}constructor(e){super(),this.isMeshBasicMaterial=!0,this.color=new Ce(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Yn,this.combine=bm,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const At=new N,oa=new ke;class Nt{constructor(e,t,n=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=Nu,this.updateRanges=[],this.gpuType=Wn,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let i=0,s=this.itemSize;i<s;i++)this.array[e+i]=t.array[n+i];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)oa.fromBufferAttribute(this,t),oa.applyMatrix3(e),this.setXY(t,oa.x,oa.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)At.fromBufferAttribute(this,t),At.applyMatrix3(e),this.setXYZ(t,At.x,At.y,At.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)At.fromBufferAttribute(this,t),At.applyMatrix4(e),this.setXYZ(t,At.x,At.y,At.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)At.fromBufferAttribute(this,t),At.applyNormalMatrix(e),this.setXYZ(t,At.x,At.y,At.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)At.fromBufferAttribute(this,t),At.transformDirection(e),this.setXYZ(t,At.x,At.y,At.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=Vn(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=lt(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=Vn(t,this.array)),t}setX(e,t){return this.normalized&&(t=lt(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=Vn(t,this.array)),t}setY(e,t){return this.normalized&&(t=lt(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=Vn(t,this.array)),t}setZ(e,t){return this.normalized&&(t=lt(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=Vn(t,this.array)),t}setW(e,t){return this.normalized&&(t=lt(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=lt(t,this.array),n=lt(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,i){return e*=this.itemSize,this.normalized&&(t=lt(t,this.array),n=lt(n,this.array),i=lt(i,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this}setXYZW(e,t,n,i,s){return e*=this.itemSize,this.normalized&&(t=lt(t,this.array),n=lt(n,this.array),i=lt(i,this.array),s=lt(s,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this.array[e+3]=s,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==Nu&&(e.usage=this.usage),e}}class Vm extends Nt{constructor(e,t,n){super(new Uint16Array(e),t,n)}}class Gm extends Nt{constructor(e,t,n){super(new Uint32Array(e),t,n)}}class en extends Nt{constructor(e,t,n){super(new Float32Array(e),t,n)}}let zv=0;const Rn=new ze,tc=new St,Qr=new N,mn=new Ii,eo=new Ii,It=new N;class tn extends zr{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:zv++}),this.uuid=qn(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Bm(e)?Gm:Vm)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){const t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const s=new Ge().getNormalMatrix(e);n.applyNormalMatrix(s),n.needsUpdate=!0}const i=this.attributes.tangent;return i!==void 0&&(i.transformDirection(e),i.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return Rn.makeRotationFromQuaternion(e),this.applyMatrix4(Rn),this}rotateX(e){return Rn.makeRotationX(e),this.applyMatrix4(Rn),this}rotateY(e){return Rn.makeRotationY(e),this.applyMatrix4(Rn),this}rotateZ(e){return Rn.makeRotationZ(e),this.applyMatrix4(Rn),this}translate(e,t,n){return Rn.makeTranslation(e,t,n),this.applyMatrix4(Rn),this}scale(e,t,n){return Rn.makeScale(e,t,n),this.applyMatrix4(Rn),this}lookAt(e){return tc.lookAt(e),tc.updateMatrix(),this.applyMatrix4(tc.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Qr).negate(),this.translate(Qr.x,Qr.y,Qr.z),this}setFromPoints(e){const t=this.getAttribute("position");if(t===void 0){const n=[];for(let i=0,s=e.length;i<s;i++){const o=e[i];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new en(n,3))}else{for(let n=0,i=t.count;n<i;n++){const s=e[n];t.setXYZ(n,s.x,s.y,s.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Ii);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new N(-1/0,-1/0,-1/0),new N(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,i=t.length;n<i;n++){const s=t[n];mn.setFromBufferAttribute(s),this.morphTargetsRelative?(It.addVectors(this.boundingBox.min,mn.min),this.boundingBox.expandByPoint(It),It.addVectors(this.boundingBox.max,mn.max),this.boundingBox.expandByPoint(It)):(this.boundingBox.expandByPoint(mn.min),this.boundingBox.expandByPoint(mn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new si);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new N,1/0);return}if(e){const n=this.boundingSphere.center;if(mn.setFromBufferAttribute(e),t)for(let s=0,o=t.length;s<o;s++){const a=t[s];eo.setFromBufferAttribute(a),this.morphTargetsRelative?(It.addVectors(mn.min,eo.min),mn.expandByPoint(It),It.addVectors(mn.max,eo.max),mn.expandByPoint(It)):(mn.expandByPoint(eo.min),mn.expandByPoint(eo.max))}mn.getCenter(n);let i=0;for(let s=0,o=e.count;s<o;s++)It.fromBufferAttribute(e,s),i=Math.max(i,n.distanceToSquared(It));if(t)for(let s=0,o=t.length;s<o;s++){const a=t[s],l=this.morphTargetsRelative;for(let c=0,u=a.count;c<u;c++)It.fromBufferAttribute(a,c),l&&(Qr.fromBufferAttribute(e,c),It.add(Qr)),i=Math.max(i,n.distanceToSquared(It))}this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=t.position,i=t.normal,s=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Nt(new Float32Array(4*n.count),4));const o=this.getAttribute("tangent"),a=[],l=[];for(let w=0;w<n.count;w++)a[w]=new N,l[w]=new N;const c=new N,u=new N,h=new N,d=new ke,f=new ke,_=new ke,g=new N,m=new N;function p(w,M,S){c.fromBufferAttribute(n,w),u.fromBufferAttribute(n,M),h.fromBufferAttribute(n,S),d.fromBufferAttribute(s,w),f.fromBufferAttribute(s,M),_.fromBufferAttribute(s,S),u.sub(c),h.sub(c),f.sub(d),_.sub(d);const R=1/(f.x*_.y-_.x*f.y);isFinite(R)&&(g.copy(u).multiplyScalar(_.y).addScaledVector(h,-f.y).multiplyScalar(R),m.copy(h).multiplyScalar(f.x).addScaledVector(u,-_.x).multiplyScalar(R),a[w].add(g),a[M].add(g),a[S].add(g),l[w].add(m),l[M].add(m),l[S].add(m))}let v=this.groups;v.length===0&&(v=[{start:0,count:e.count}]);for(let w=0,M=v.length;w<M;++w){const S=v[w],R=S.start,D=S.count;for(let P=R,U=R+D;P<U;P+=3)p(e.getX(P+0),e.getX(P+1),e.getX(P+2))}const y=new N,x=new N,E=new N,b=new N;function T(w){E.fromBufferAttribute(i,w),b.copy(E);const M=a[w];y.copy(M),y.sub(E.multiplyScalar(E.dot(M))).normalize(),x.crossVectors(b,M);const R=x.dot(l[w])<0?-1:1;o.setXYZW(w,y.x,y.y,y.z,R)}for(let w=0,M=v.length;w<M;++w){const S=v[w],R=S.start,D=S.count;for(let P=R,U=R+D;P<U;P+=3)T(e.getX(P+0)),T(e.getX(P+1)),T(e.getX(P+2))}}computeVertexNormals(){const e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new Nt(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let d=0,f=n.count;d<f;d++)n.setXYZ(d,0,0,0);const i=new N,s=new N,o=new N,a=new N,l=new N,c=new N,u=new N,h=new N;if(e)for(let d=0,f=e.count;d<f;d+=3){const _=e.getX(d+0),g=e.getX(d+1),m=e.getX(d+2);i.fromBufferAttribute(t,_),s.fromBufferAttribute(t,g),o.fromBufferAttribute(t,m),u.subVectors(o,s),h.subVectors(i,s),u.cross(h),a.fromBufferAttribute(n,_),l.fromBufferAttribute(n,g),c.fromBufferAttribute(n,m),a.add(u),l.add(u),c.add(u),n.setXYZ(_,a.x,a.y,a.z),n.setXYZ(g,l.x,l.y,l.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let d=0,f=t.count;d<f;d+=3)i.fromBufferAttribute(t,d+0),s.fromBufferAttribute(t,d+1),o.fromBufferAttribute(t,d+2),u.subVectors(o,s),h.subVectors(i,s),u.cross(h),n.setXYZ(d+0,u.x,u.y,u.z),n.setXYZ(d+1,u.x,u.y,u.z),n.setXYZ(d+2,u.x,u.y,u.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)It.fromBufferAttribute(e,t),It.normalize(),e.setXYZ(t,It.x,It.y,It.z)}toNonIndexed(){function e(a,l){const c=a.array,u=a.itemSize,h=a.normalized,d=new c.constructor(l.length*u);let f=0,_=0;for(let g=0,m=l.length;g<m;g++){a.isInterleavedBufferAttribute?f=l[g]*a.data.stride+a.offset:f=l[g]*u;for(let p=0;p<u;p++)d[_++]=c[f++]}return new Nt(d,u,h)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const t=new tn,n=this.index.array,i=this.attributes;for(const a in i){const l=i[a],c=e(l,n);t.setAttribute(a,c)}const s=this.morphAttributes;for(const a in s){const l=[],c=s[a];for(let u=0,h=c.length;u<h;u++){const d=c[u],f=e(d,n);l.push(f)}t.morphAttributes[a]=l}t.morphTargetsRelative=this.morphTargetsRelative;const o=this.groups;for(let a=0,l=o.length;a<l;a++){const c=o[a];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){const e={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){const l=this.parameters;for(const c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};const t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});const n=this.attributes;for(const l in n){const c=n[l];e.data.attributes[l]=c.toJSON(e.data)}const i={};let s=!1;for(const l in this.morphAttributes){const c=this.morphAttributes[l],u=[];for(let h=0,d=c.length;h<d;h++){const f=c[h];u.push(f.toJSON(e.data))}u.length>0&&(i[l]=u,s=!0)}s&&(e.data.morphAttributes=i,e.data.morphTargetsRelative=this.morphTargetsRelative);const o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));const a=this.boundingSphere;return a!==null&&(e.data.boundingSphere={center:a.center.toArray(),radius:a.radius}),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const t={};this.name=e.name;const n=e.index;n!==null&&this.setIndex(n.clone(t));const i=e.attributes;for(const c in i){const u=i[c];this.setAttribute(c,u.clone(t))}const s=e.morphAttributes;for(const c in s){const u=[],h=s[c];for(let d=0,f=h.length;d<f;d++)u.push(h[d].clone(t));this.morphAttributes[c]=u}this.morphTargetsRelative=e.morphTargetsRelative;const o=e.groups;for(let c=0,u=o.length;c<u;c++){const h=o[c];this.addGroup(h.start,h.count,h.materialIndex)}const a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());const l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const Yd=new ze,dr=new Ho,aa=new si,$d=new N,la=new N,ca=new N,ua=new N,nc=new N,ha=new N,Zd=new N,da=new N;class Ct extends St{constructor(e=new tn,t=new Ei){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=i.length;s<o;s++){const a=i[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}getVertexPosition(e,t){const n=this.geometry,i=n.attributes.position,s=n.morphAttributes.position,o=n.morphTargetsRelative;t.fromBufferAttribute(i,e);const a=this.morphTargetInfluences;if(s&&a){ha.set(0,0,0);for(let l=0,c=s.length;l<c;l++){const u=a[l],h=s[l];u!==0&&(nc.fromBufferAttribute(h,e),o?ha.addScaledVector(nc,u):ha.addScaledVector(nc.sub(t),u))}t.add(ha)}return t}raycast(e,t){const n=this.geometry,i=this.material,s=this.matrixWorld;i!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),aa.copy(n.boundingSphere),aa.applyMatrix4(s),dr.copy(e.ray).recast(e.near),!(aa.containsPoint(dr.origin)===!1&&(dr.intersectSphere(aa,$d)===null||dr.origin.distanceToSquared($d)>(e.far-e.near)**2))&&(Yd.copy(s).invert(),dr.copy(e.ray).applyMatrix4(Yd),!(n.boundingBox!==null&&dr.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,dr)))}_computeIntersections(e,t,n){let i;const s=this.geometry,o=this.material,a=s.index,l=s.attributes.position,c=s.attributes.uv,u=s.attributes.uv1,h=s.attributes.normal,d=s.groups,f=s.drawRange;if(a!==null)if(Array.isArray(o))for(let _=0,g=d.length;_<g;_++){const m=d[_],p=o[m.materialIndex],v=Math.max(m.start,f.start),y=Math.min(a.count,Math.min(m.start+m.count,f.start+f.count));for(let x=v,E=y;x<E;x+=3){const b=a.getX(x),T=a.getX(x+1),w=a.getX(x+2);i=fa(this,p,e,n,c,u,h,b,T,w),i&&(i.faceIndex=Math.floor(x/3),i.face.materialIndex=m.materialIndex,t.push(i))}}else{const _=Math.max(0,f.start),g=Math.min(a.count,f.start+f.count);for(let m=_,p=g;m<p;m+=3){const v=a.getX(m),y=a.getX(m+1),x=a.getX(m+2);i=fa(this,o,e,n,c,u,h,v,y,x),i&&(i.faceIndex=Math.floor(m/3),t.push(i))}}else if(l!==void 0)if(Array.isArray(o))for(let _=0,g=d.length;_<g;_++){const m=d[_],p=o[m.materialIndex],v=Math.max(m.start,f.start),y=Math.min(l.count,Math.min(m.start+m.count,f.start+f.count));for(let x=v,E=y;x<E;x+=3){const b=x,T=x+1,w=x+2;i=fa(this,p,e,n,c,u,h,b,T,w),i&&(i.faceIndex=Math.floor(x/3),i.face.materialIndex=m.materialIndex,t.push(i))}}else{const _=Math.max(0,f.start),g=Math.min(l.count,f.start+f.count);for(let m=_,p=g;m<p;m+=3){const v=m,y=m+1,x=m+2;i=fa(this,o,e,n,c,u,h,v,y,x),i&&(i.faceIndex=Math.floor(m/3),t.push(i))}}}}function Hv(r,e,t,n,i,s,o,a){let l;if(e.side===kt?l=n.intersectTriangle(o,s,i,!0,a):l=n.intersectTriangle(i,s,o,e.side===Ri,a),l===null)return null;da.copy(a),da.applyMatrix4(r.matrixWorld);const c=t.ray.origin.distanceTo(da);return c<t.near||c>t.far?null:{distance:c,point:da.clone(),object:r}}function fa(r,e,t,n,i,s,o,a,l,c){r.getVertexPosition(a,la),r.getVertexPosition(l,ca),r.getVertexPosition(c,ua);const u=Hv(r,e,t,n,la,ca,ua,Zd);if(u){const h=new N;Gn.getBarycoord(Zd,la,ca,ua,h),i&&(u.uv=Gn.getInterpolatedAttribute(i,a,l,c,h,new ke)),s&&(u.uv1=Gn.getInterpolatedAttribute(s,a,l,c,h,new ke)),o&&(u.normal=Gn.getInterpolatedAttribute(o,a,l,c,h,new N),u.normal.dot(n.direction)>0&&u.normal.multiplyScalar(-1));const d={a,b:l,c,normal:new N,materialIndex:0};Gn.getNormal(la,ca,ua,d.normal),u.face=d,u.barycoord=h}return u}class Vo extends tn{constructor(e=1,t=1,n=1,i=1,s=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:i,heightSegments:s,depthSegments:o};const a=this;i=Math.floor(i),s=Math.floor(s),o=Math.floor(o);const l=[],c=[],u=[],h=[];let d=0,f=0;_("z","y","x",-1,-1,n,t,e,o,s,0),_("z","y","x",1,-1,n,t,-e,o,s,1),_("x","z","y",1,1,e,n,t,i,o,2),_("x","z","y",1,-1,e,n,-t,i,o,3),_("x","y","z",1,-1,e,t,n,i,s,4),_("x","y","z",-1,-1,e,t,-n,i,s,5),this.setIndex(l),this.setAttribute("position",new en(c,3)),this.setAttribute("normal",new en(u,3)),this.setAttribute("uv",new en(h,2));function _(g,m,p,v,y,x,E,b,T,w,M){const S=x/T,R=E/w,D=x/2,P=E/2,U=b/2,k=T+1,z=w+1;let X=0,W=0;const te=new N;for(let ie=0;ie<z;ie++){const re=ie*R-P;for(let ae=0;ae<k;ae++){const q=ae*S-D;te[g]=q*v,te[m]=re*y,te[p]=U,c.push(te.x,te.y,te.z),te[g]=0,te[m]=0,te[p]=b>0?1:-1,u.push(te.x,te.y,te.z),h.push(ae/T),h.push(1-ie/w),X+=1}}for(let ie=0;ie<w;ie++)for(let re=0;re<T;re++){const ae=d+re+k*ie,q=d+re+k*(ie+1),G=d+(re+1)+k*(ie+1),Z=d+(re+1)+k*ie;l.push(ae,q,Z),l.push(q,G,Z),W+=6}a.addGroup(f,W,M),f+=W,d+=X}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Vo(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}function Ns(r){const e={};for(const t in r){e[t]={};for(const n in r[t]){const i=r[t][n];i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)?i.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=i.clone():Array.isArray(i)?e[t][n]=i.slice():e[t][n]=i}}return e}function jt(r){const e={};for(let t=0;t<r.length;t++){const n=Ns(r[t]);for(const i in n)e[i]=n[i]}return e}function Vv(r){const e=[];for(let t=0;t<r.length;t++)e.push(r[t].clone());return e}function Wm(r){const e=r.getRenderTarget();return e===null?r.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:Ze.workingColorSpace}const Gv={clone:Ns,merge:jt};var Wv=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Xv=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class Zt extends ii{static get type(){return"ShaderMaterial"}constructor(e){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Wv,this.fragmentShader=Xv,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Ns(e.uniforms),this.uniformsGroups=Vv(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){const t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(const i in this.uniforms){const o=this.uniforms[i].value;o&&o.isTexture?t.uniforms[i]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[i]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[i]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[i]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[i]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[i]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[i]={type:"m4",value:o.toArray()}:t.uniforms[i]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;const n={};for(const i in this.extensions)this.extensions[i]===!0&&(n[i]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}}class Xm extends St{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ze,this.projectionMatrix=new ze,this.projectionMatrixInverse=new ze,this.coordinateSystem=bi}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const zi=new N,Kd=new ke,jd=new ke;class Bt extends Xm{constructor(e=50,t=1,n=.1,i=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=i,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const t=.5*this.getFilmHeight()/e;this.fov=Ds*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(_o*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Ds*2*Math.atan(Math.tan(_o*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){zi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(zi.x,zi.y).multiplyScalar(-e/zi.z),zi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(zi.x,zi.y).multiplyScalar(-e/zi.z)}getViewSize(e,t){return this.getViewBounds(e,Kd,jd),t.subVectors(jd,Kd)}setViewOffset(e,t,n,i,s,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=i,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let t=e*Math.tan(_o*.5*this.fov)/this.zoom,n=2*t,i=this.aspect*n,s=-.5*i;const o=this.view;if(this.view!==null&&this.view.enabled){const l=o.fullWidth,c=o.fullHeight;s+=o.offsetX*i/l,t-=o.offsetY*n/c,i*=o.width/l,n*=o.height/c}const a=this.filmOffset;a!==0&&(s+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+i,t,t-n,e,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}}const es=-90,ts=1;class qv extends St{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;const i=new Bt(es,ts,e,t);i.layers=this.layers,this.add(i);const s=new Bt(es,ts,e,t);s.layers=this.layers,this.add(s);const o=new Bt(es,ts,e,t);o.layers=this.layers,this.add(o);const a=new Bt(es,ts,e,t);a.layers=this.layers,this.add(a);const l=new Bt(es,ts,e,t);l.layers=this.layers,this.add(l);const c=new Bt(es,ts,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){const e=this.coordinateSystem,t=this.children.concat(),[n,i,s,o,a,l]=t;for(const c of t)this.remove(c);if(e===bi)n.up.set(0,1,0),n.lookAt(1,0,0),i.up.set(0,1,0),i.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===ll)n.up.set(0,-1,0),n.lookAt(-1,0,0),i.up.set(0,-1,0),i.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();const{renderTarget:n,activeMipmapLevel:i}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[s,o,a,l,c,u]=this.children,h=e.getRenderTarget(),d=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),_=e.xr.enabled;e.xr.enabled=!1;const g=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0,i),e.render(t,s),e.setRenderTarget(n,1,i),e.render(t,o),e.setRenderTarget(n,2,i),e.render(t,a),e.setRenderTarget(n,3,i),e.render(t,l),e.setRenderTarget(n,4,i),e.render(t,c),n.texture.generateMipmaps=g,e.setRenderTarget(n,5,i),e.render(t,u),e.setRenderTarget(h,d,f),e.xr.enabled=_,n.texture.needsPMREMUpdate=!0}}class qm extends Dt{constructor(e,t,n,i,s,o,a,l,c,u){e=e!==void 0?e:[],t=t!==void 0?t:Rs,super(e,t,n,i,s,o,a,l,c,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class Yv extends kr{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;const n={width:e,height:e,depth:1},i=[n,n,n,n,n,n];this.texture=new qm(i,t.mapping,t.wrapS,t.wrapT,t.magFilter,t.minFilter,t.format,t.type,t.anisotropy,t.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=t.generateMipmaps!==void 0?t.generateMipmaps:!1,this.texture.minFilter=t.minFilter!==void 0?t.minFilter:xn}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},i=new Vo(5,5,5),s=new Zt({name:"CubemapFromEquirect",uniforms:Ns(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:kt,blending:Qi});s.uniforms.tEquirect.value=t;const o=new Ct(i,s),a=t.minFilter;return t.minFilter===Mi&&(t.minFilter=xn),new qv(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t,n,i){const s=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,n,i);e.setRenderTarget(s)}}const ic=new N,$v=new N,Zv=new Ge;class yr{constructor(e=new N(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,i){return this.normal.set(e,t,n),this.constant=i,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){const i=ic.subVectors(n,t).cross($v.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(i,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){const n=e.delta(ic),i=this.normal.dot(n);if(i===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;const s=-(e.start.dot(this.normal)+this.constant)/i;return s<0||s>1?null:t.copy(e.start).addScaledVector(n,s)}intersectsLine(e){const t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){const n=t||Zv.getNormalMatrix(e),i=this.coplanarPoint(ic).applyMatrix4(e),s=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(s),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}}const fr=new si,pa=new N;class Mh{constructor(e=new yr,t=new yr,n=new yr,i=new yr,s=new yr,o=new yr){this.planes=[e,t,n,i,s,o]}set(e,t,n,i,s,o){const a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(n),a[3].copy(i),a[4].copy(s),a[5].copy(o),this}copy(e){const t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=bi){const n=this.planes,i=e.elements,s=i[0],o=i[1],a=i[2],l=i[3],c=i[4],u=i[5],h=i[6],d=i[7],f=i[8],_=i[9],g=i[10],m=i[11],p=i[12],v=i[13],y=i[14],x=i[15];if(n[0].setComponents(l-s,d-c,m-f,x-p).normalize(),n[1].setComponents(l+s,d+c,m+f,x+p).normalize(),n[2].setComponents(l+o,d+u,m+_,x+v).normalize(),n[3].setComponents(l-o,d-u,m-_,x-v).normalize(),n[4].setComponents(l-a,d-h,m-g,x-y).normalize(),t===bi)n[5].setComponents(l+a,d+h,m+g,x+y).normalize();else if(t===ll)n[5].setComponents(a,h,g,y).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),fr.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),fr.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(fr)}intersectsSprite(e){return fr.center.set(0,0,0),fr.radius=.7071067811865476,fr.applyMatrix4(e.matrixWorld),this.intersectsSphere(fr)}intersectsSphere(e){const t=this.planes,n=e.center,i=-e.radius;for(let s=0;s<6;s++)if(t[s].distanceToPoint(n)<i)return!1;return!0}intersectsBox(e){const t=this.planes;for(let n=0;n<6;n++){const i=t[n];if(pa.x=i.normal.x>0?e.max.x:e.min.x,pa.y=i.normal.y>0?e.max.y:e.min.y,pa.z=i.normal.z>0?e.max.z:e.min.z,i.distanceToPoint(pa)<0)return!1}return!0}containsPoint(e){const t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}function Ym(){let r=null,e=!1,t=null,n=null;function i(s,o){t(s,o),n=r.requestAnimationFrame(i)}return{start:function(){e!==!0&&t!==null&&(n=r.requestAnimationFrame(i),e=!0)},stop:function(){r.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(s){t=s},setContext:function(s){r=s}}}function Kv(r){const e=new WeakMap;function t(a,l){const c=a.array,u=a.usage,h=c.byteLength,d=r.createBuffer();r.bindBuffer(l,d),r.bufferData(l,c,u),a.onUploadCallback();let f;if(c instanceof Float32Array)f=r.FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?f=r.HALF_FLOAT:f=r.UNSIGNED_SHORT;else if(c instanceof Int16Array)f=r.SHORT;else if(c instanceof Uint32Array)f=r.UNSIGNED_INT;else if(c instanceof Int32Array)f=r.INT;else if(c instanceof Int8Array)f=r.BYTE;else if(c instanceof Uint8Array)f=r.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)f=r.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:d,type:f,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:h}}function n(a,l,c){const u=l.array,h=l.updateRanges;if(r.bindBuffer(c,a),h.length===0)r.bufferSubData(c,0,u);else{h.sort((f,_)=>f.start-_.start);let d=0;for(let f=1;f<h.length;f++){const _=h[d],g=h[f];g.start<=_.start+_.count+1?_.count=Math.max(_.count,g.start+g.count-_.start):(++d,h[d]=g)}h.length=d+1;for(let f=0,_=h.length;f<_;f++){const g=h[f];r.bufferSubData(c,g.start*u.BYTES_PER_ELEMENT,u,g.start,g.count)}l.clearUpdateRanges()}l.onUploadCallback()}function i(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function s(a){a.isInterleavedBufferAttribute&&(a=a.data);const l=e.get(a);l&&(r.deleteBuffer(l.buffer),e.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){const u=e.get(a);(!u||u.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}const c=e.get(a);if(c===void 0)e.set(a,t(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,a,l),c.version=a.version}}return{get:i,remove:s,update:o}}class Ws extends tn{constructor(e=1,t=1,n=1,i=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:i};const s=e/2,o=t/2,a=Math.floor(n),l=Math.floor(i),c=a+1,u=l+1,h=e/a,d=t/l,f=[],_=[],g=[],m=[];for(let p=0;p<u;p++){const v=p*d-o;for(let y=0;y<c;y++){const x=y*h-s;_.push(x,-v,0),g.push(0,0,1),m.push(y/a),m.push(1-p/l)}}for(let p=0;p<l;p++)for(let v=0;v<a;v++){const y=v+c*p,x=v+c*(p+1),E=v+1+c*(p+1),b=v+1+c*p;f.push(y,x,b),f.push(x,E,b)}this.setIndex(f),this.setAttribute("position",new en(_,3)),this.setAttribute("normal",new en(g,3)),this.setAttribute("uv",new en(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Ws(e.width,e.height,e.widthSegments,e.heightSegments)}}var jv=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Jv=`#ifdef USE_ALPHAHASH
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
#endif`,Qv=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,ex=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,tx=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,nx=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,ix=`#ifdef USE_AOMAP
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
#endif`,rx=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,sx=`#ifdef USE_BATCHING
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
#endif`,ox=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,ax=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,lx=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,cx=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,ux=`#ifdef USE_IRIDESCENCE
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
#endif`,hx=`#ifdef USE_BUMPMAP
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
#endif`,dx=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,fx=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,px=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,mx=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,_x=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,gx=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,vx=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,xx=`#if defined( USE_COLOR_ALPHA )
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
#endif`,yx=`#define PI 3.141592653589793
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
} // validated`,Sx=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Mx=`vec3 transformedNormal = objectNormal;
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
#endif`,bx=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Ex=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Tx=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Ax=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,wx="gl_FragColor = linearToOutputTexel( gl_FragColor );",Rx=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Cx=`#ifdef USE_ENVMAP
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
#endif`,Px=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Lx=`#ifdef USE_ENVMAP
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
#endif`,Ix=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Dx=`#ifdef USE_ENVMAP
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
#endif`,Nx=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Ux=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Fx=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Ox=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Bx=`#ifdef USE_GRADIENTMAP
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
}`,kx=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,zx=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Hx=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Vx=`uniform bool receiveShadow;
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
#endif`,Gx=`#ifdef USE_ENVMAP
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
#endif`,Wx=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Xx=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,qx=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Yx=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,$x=`PhysicalMaterial material;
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
#endif`,Zx=`struct PhysicalMaterial {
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
}`,Kx=`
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
#endif`,jx=`#if defined( RE_IndirectDiffuse )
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
#endif`,Jx=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Qx=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,ey=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,ty=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,ny=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,iy=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,ry=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,sy=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,oy=`#if defined( USE_POINTS_UV )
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
#endif`,ay=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,ly=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,cy=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,uy=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,hy=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,dy=`#ifdef USE_MORPHTARGETS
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
#endif`,fy=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,py=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,my=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,_y=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,gy=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,vy=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,xy=`#ifdef USE_NORMALMAP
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
#endif`,yy=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Sy=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,My=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,by=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Ey=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Ty=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Ay=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,wy=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Ry=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Cy=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Py=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Ly=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Iy=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Dy=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Ny=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Uy=`float getShadowMask() {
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
}`,Fy=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Oy=`#ifdef USE_SKINNING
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
#endif`,By=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,ky=`#ifdef USE_SKINNING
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
#endif`,zy=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Hy=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Vy=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Gy=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Wy=`#ifdef USE_TRANSMISSION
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
#endif`,Xy=`#ifdef USE_TRANSMISSION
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
#endif`,qy=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Yy=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,$y=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Zy=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const Ky=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,jy=`uniform sampler2D t2D;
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
}`,Jy=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Qy=`#ifdef ENVMAP_TYPE_CUBE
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
}`,eS=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,tS=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,nS=`#include <common>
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
}`,iS=`#if DEPTH_PACKING == 3200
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
}`,rS=`#define DISTANCE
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
}`,sS=`#define DISTANCE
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
}`,oS=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,aS=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,lS=`uniform float scale;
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
}`,cS=`uniform vec3 diffuse;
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
}`,uS=`#include <common>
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
}`,hS=`uniform vec3 diffuse;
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
}`,dS=`#define LAMBERT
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
}`,fS=`#define LAMBERT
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
}`,pS=`#define MATCAP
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
}`,mS=`#define MATCAP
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
}`,_S=`#define NORMAL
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
}`,gS=`#define NORMAL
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
}`,vS=`#define PHONG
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
}`,xS=`#define PHONG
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
}`,yS=`#define STANDARD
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
}`,SS=`#define STANDARD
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
}`,MS=`#define TOON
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
}`,bS=`#define TOON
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
}`,ES=`uniform float size;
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
}`,TS=`uniform vec3 diffuse;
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
}`,AS=`#include <common>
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
}`,wS=`uniform vec3 color;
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
}`,RS=`uniform float rotation;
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
}`,CS=`uniform vec3 diffuse;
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
}`,Xe={alphahash_fragment:jv,alphahash_pars_fragment:Jv,alphamap_fragment:Qv,alphamap_pars_fragment:ex,alphatest_fragment:tx,alphatest_pars_fragment:nx,aomap_fragment:ix,aomap_pars_fragment:rx,batching_pars_vertex:sx,batching_vertex:ox,begin_vertex:ax,beginnormal_vertex:lx,bsdfs:cx,iridescence_fragment:ux,bumpmap_pars_fragment:hx,clipping_planes_fragment:dx,clipping_planes_pars_fragment:fx,clipping_planes_pars_vertex:px,clipping_planes_vertex:mx,color_fragment:_x,color_pars_fragment:gx,color_pars_vertex:vx,color_vertex:xx,common:yx,cube_uv_reflection_fragment:Sx,defaultnormal_vertex:Mx,displacementmap_pars_vertex:bx,displacementmap_vertex:Ex,emissivemap_fragment:Tx,emissivemap_pars_fragment:Ax,colorspace_fragment:wx,colorspace_pars_fragment:Rx,envmap_fragment:Cx,envmap_common_pars_fragment:Px,envmap_pars_fragment:Lx,envmap_pars_vertex:Ix,envmap_physical_pars_fragment:Gx,envmap_vertex:Dx,fog_vertex:Nx,fog_pars_vertex:Ux,fog_fragment:Fx,fog_pars_fragment:Ox,gradientmap_pars_fragment:Bx,lightmap_pars_fragment:kx,lights_lambert_fragment:zx,lights_lambert_pars_fragment:Hx,lights_pars_begin:Vx,lights_toon_fragment:Wx,lights_toon_pars_fragment:Xx,lights_phong_fragment:qx,lights_phong_pars_fragment:Yx,lights_physical_fragment:$x,lights_physical_pars_fragment:Zx,lights_fragment_begin:Kx,lights_fragment_maps:jx,lights_fragment_end:Jx,logdepthbuf_fragment:Qx,logdepthbuf_pars_fragment:ey,logdepthbuf_pars_vertex:ty,logdepthbuf_vertex:ny,map_fragment:iy,map_pars_fragment:ry,map_particle_fragment:sy,map_particle_pars_fragment:oy,metalnessmap_fragment:ay,metalnessmap_pars_fragment:ly,morphinstance_vertex:cy,morphcolor_vertex:uy,morphnormal_vertex:hy,morphtarget_pars_vertex:dy,morphtarget_vertex:fy,normal_fragment_begin:py,normal_fragment_maps:my,normal_pars_fragment:_y,normal_pars_vertex:gy,normal_vertex:vy,normalmap_pars_fragment:xy,clearcoat_normal_fragment_begin:yy,clearcoat_normal_fragment_maps:Sy,clearcoat_pars_fragment:My,iridescence_pars_fragment:by,opaque_fragment:Ey,packing:Ty,premultiplied_alpha_fragment:Ay,project_vertex:wy,dithering_fragment:Ry,dithering_pars_fragment:Cy,roughnessmap_fragment:Py,roughnessmap_pars_fragment:Ly,shadowmap_pars_fragment:Iy,shadowmap_pars_vertex:Dy,shadowmap_vertex:Ny,shadowmask_pars_fragment:Uy,skinbase_vertex:Fy,skinning_pars_vertex:Oy,skinning_vertex:By,skinnormal_vertex:ky,specularmap_fragment:zy,specularmap_pars_fragment:Hy,tonemapping_fragment:Vy,tonemapping_pars_fragment:Gy,transmission_fragment:Wy,transmission_pars_fragment:Xy,uv_pars_fragment:qy,uv_pars_vertex:Yy,uv_vertex:$y,worldpos_vertex:Zy,background_vert:Ky,background_frag:jy,backgroundCube_vert:Jy,backgroundCube_frag:Qy,cube_vert:eS,cube_frag:tS,depth_vert:nS,depth_frag:iS,distanceRGBA_vert:rS,distanceRGBA_frag:sS,equirect_vert:oS,equirect_frag:aS,linedashed_vert:lS,linedashed_frag:cS,meshbasic_vert:uS,meshbasic_frag:hS,meshlambert_vert:dS,meshlambert_frag:fS,meshmatcap_vert:pS,meshmatcap_frag:mS,meshnormal_vert:_S,meshnormal_frag:gS,meshphong_vert:vS,meshphong_frag:xS,meshphysical_vert:yS,meshphysical_frag:SS,meshtoon_vert:MS,meshtoon_frag:bS,points_vert:ES,points_frag:TS,shadow_vert:AS,shadow_frag:wS,sprite_vert:RS,sprite_frag:CS},he={common:{diffuse:{value:new Ce(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Ge},alphaMap:{value:null},alphaMapTransform:{value:new Ge},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Ge}},envmap:{envMap:{value:null},envMapRotation:{value:new Ge},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Ge}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Ge}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Ge},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Ge},normalScale:{value:new ke(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Ge},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Ge}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Ge}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Ge}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ce(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Ce(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Ge},alphaTest:{value:0},uvTransform:{value:new Ge}},sprite:{diffuse:{value:new Ce(16777215)},opacity:{value:1},center:{value:new ke(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Ge},alphaMap:{value:null},alphaMapTransform:{value:new Ge},alphaTest:{value:0}}},jn={basic:{uniforms:jt([he.common,he.specularmap,he.envmap,he.aomap,he.lightmap,he.fog]),vertexShader:Xe.meshbasic_vert,fragmentShader:Xe.meshbasic_frag},lambert:{uniforms:jt([he.common,he.specularmap,he.envmap,he.aomap,he.lightmap,he.emissivemap,he.bumpmap,he.normalmap,he.displacementmap,he.fog,he.lights,{emissive:{value:new Ce(0)}}]),vertexShader:Xe.meshlambert_vert,fragmentShader:Xe.meshlambert_frag},phong:{uniforms:jt([he.common,he.specularmap,he.envmap,he.aomap,he.lightmap,he.emissivemap,he.bumpmap,he.normalmap,he.displacementmap,he.fog,he.lights,{emissive:{value:new Ce(0)},specular:{value:new Ce(1118481)},shininess:{value:30}}]),vertexShader:Xe.meshphong_vert,fragmentShader:Xe.meshphong_frag},standard:{uniforms:jt([he.common,he.envmap,he.aomap,he.lightmap,he.emissivemap,he.bumpmap,he.normalmap,he.displacementmap,he.roughnessmap,he.metalnessmap,he.fog,he.lights,{emissive:{value:new Ce(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Xe.meshphysical_vert,fragmentShader:Xe.meshphysical_frag},toon:{uniforms:jt([he.common,he.aomap,he.lightmap,he.emissivemap,he.bumpmap,he.normalmap,he.displacementmap,he.gradientmap,he.fog,he.lights,{emissive:{value:new Ce(0)}}]),vertexShader:Xe.meshtoon_vert,fragmentShader:Xe.meshtoon_frag},matcap:{uniforms:jt([he.common,he.bumpmap,he.normalmap,he.displacementmap,he.fog,{matcap:{value:null}}]),vertexShader:Xe.meshmatcap_vert,fragmentShader:Xe.meshmatcap_frag},points:{uniforms:jt([he.points,he.fog]),vertexShader:Xe.points_vert,fragmentShader:Xe.points_frag},dashed:{uniforms:jt([he.common,he.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Xe.linedashed_vert,fragmentShader:Xe.linedashed_frag},depth:{uniforms:jt([he.common,he.displacementmap]),vertexShader:Xe.depth_vert,fragmentShader:Xe.depth_frag},normal:{uniforms:jt([he.common,he.bumpmap,he.normalmap,he.displacementmap,{opacity:{value:1}}]),vertexShader:Xe.meshnormal_vert,fragmentShader:Xe.meshnormal_frag},sprite:{uniforms:jt([he.sprite,he.fog]),vertexShader:Xe.sprite_vert,fragmentShader:Xe.sprite_frag},background:{uniforms:{uvTransform:{value:new Ge},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Xe.background_vert,fragmentShader:Xe.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Ge}},vertexShader:Xe.backgroundCube_vert,fragmentShader:Xe.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Xe.cube_vert,fragmentShader:Xe.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Xe.equirect_vert,fragmentShader:Xe.equirect_frag},distanceRGBA:{uniforms:jt([he.common,he.displacementmap,{referencePosition:{value:new N},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Xe.distanceRGBA_vert,fragmentShader:Xe.distanceRGBA_frag},shadow:{uniforms:jt([he.lights,he.fog,{color:{value:new Ce(0)},opacity:{value:1}}]),vertexShader:Xe.shadow_vert,fragmentShader:Xe.shadow_frag}};jn.physical={uniforms:jt([jn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Ge},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Ge},clearcoatNormalScale:{value:new ke(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Ge},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Ge},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Ge},sheen:{value:0},sheenColor:{value:new Ce(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Ge},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Ge},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Ge},transmissionSamplerSize:{value:new ke},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Ge},attenuationDistance:{value:0},attenuationColor:{value:new Ce(0)},specularColor:{value:new Ce(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Ge},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Ge},anisotropyVector:{value:new ke},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Ge}}]),vertexShader:Xe.meshphysical_vert,fragmentShader:Xe.meshphysical_frag};const ma={r:0,b:0,g:0},pr=new Yn,PS=new ze;function LS(r,e,t,n,i,s,o){const a=new Ce(0);let l=s===!0?0:1,c,u,h=null,d=0,f=null;function _(v){let y=v.isScene===!0?v.background:null;return y&&y.isTexture&&(y=(v.backgroundBlurriness>0?t:e).get(y)),y}function g(v){let y=!1;const x=_(v);x===null?p(a,l):x&&x.isColor&&(p(x,1),y=!0);const E=r.xr.getEnvironmentBlendMode();E==="additive"?n.buffers.color.setClear(0,0,0,1,o):E==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(r.autoClear||y)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),r.clear(r.autoClearColor,r.autoClearDepth,r.autoClearStencil))}function m(v,y){const x=_(y);x&&(x.isCubeTexture||x.mapping===bl)?(u===void 0&&(u=new Ct(new Vo(1,1,1),new Zt({name:"BackgroundCubeMaterial",uniforms:Ns(jn.backgroundCube.uniforms),vertexShader:jn.backgroundCube.vertexShader,fragmentShader:jn.backgroundCube.fragmentShader,side:kt,depthTest:!1,depthWrite:!1,fog:!1})),u.geometry.deleteAttribute("normal"),u.geometry.deleteAttribute("uv"),u.onBeforeRender=function(E,b,T){this.matrixWorld.copyPosition(T.matrixWorld)},Object.defineProperty(u.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(u)),pr.copy(y.backgroundRotation),pr.x*=-1,pr.y*=-1,pr.z*=-1,x.isCubeTexture&&x.isRenderTargetTexture===!1&&(pr.y*=-1,pr.z*=-1),u.material.uniforms.envMap.value=x,u.material.uniforms.flipEnvMap.value=x.isCubeTexture&&x.isRenderTargetTexture===!1?-1:1,u.material.uniforms.backgroundBlurriness.value=y.backgroundBlurriness,u.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,u.material.uniforms.backgroundRotation.value.setFromMatrix4(PS.makeRotationFromEuler(pr)),u.material.toneMapped=Ze.getTransfer(x.colorSpace)!==ct,(h!==x||d!==x.version||f!==r.toneMapping)&&(u.material.needsUpdate=!0,h=x,d=x.version,f=r.toneMapping),u.layers.enableAll(),v.unshift(u,u.geometry,u.material,0,0,null)):x&&x.isTexture&&(c===void 0&&(c=new Ct(new Ws(2,2),new Zt({name:"BackgroundMaterial",uniforms:Ns(jn.background.uniforms),vertexShader:jn.background.vertexShader,fragmentShader:jn.background.fragmentShader,side:Ri,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(c)),c.material.uniforms.t2D.value=x,c.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,c.material.toneMapped=Ze.getTransfer(x.colorSpace)!==ct,x.matrixAutoUpdate===!0&&x.updateMatrix(),c.material.uniforms.uvTransform.value.copy(x.matrix),(h!==x||d!==x.version||f!==r.toneMapping)&&(c.material.needsUpdate=!0,h=x,d=x.version,f=r.toneMapping),c.layers.enableAll(),v.unshift(c,c.geometry,c.material,0,0,null))}function p(v,y){v.getRGB(ma,Wm(r)),n.buffers.color.setClear(ma.r,ma.g,ma.b,y,o)}return{getClearColor:function(){return a},setClearColor:function(v,y=1){a.set(v),l=y,p(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(v){l=v,p(a,l)},render:g,addToRenderList:m}}function IS(r,e){const t=r.getParameter(r.MAX_VERTEX_ATTRIBS),n={},i=d(null);let s=i,o=!1;function a(S,R,D,P,U){let k=!1;const z=h(P,D,R);s!==z&&(s=z,c(s.object)),k=f(S,P,D,U),k&&_(S,P,D,U),U!==null&&e.update(U,r.ELEMENT_ARRAY_BUFFER),(k||o)&&(o=!1,x(S,R,D,P),U!==null&&r.bindBuffer(r.ELEMENT_ARRAY_BUFFER,e.get(U).buffer))}function l(){return r.createVertexArray()}function c(S){return r.bindVertexArray(S)}function u(S){return r.deleteVertexArray(S)}function h(S,R,D){const P=D.wireframe===!0;let U=n[S.id];U===void 0&&(U={},n[S.id]=U);let k=U[R.id];k===void 0&&(k={},U[R.id]=k);let z=k[P];return z===void 0&&(z=d(l()),k[P]=z),z}function d(S){const R=[],D=[],P=[];for(let U=0;U<t;U++)R[U]=0,D[U]=0,P[U]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:R,enabledAttributes:D,attributeDivisors:P,object:S,attributes:{},index:null}}function f(S,R,D,P){const U=s.attributes,k=R.attributes;let z=0;const X=D.getAttributes();for(const W in X)if(X[W].location>=0){const ie=U[W];let re=k[W];if(re===void 0&&(W==="instanceMatrix"&&S.instanceMatrix&&(re=S.instanceMatrix),W==="instanceColor"&&S.instanceColor&&(re=S.instanceColor)),ie===void 0||ie.attribute!==re||re&&ie.data!==re.data)return!0;z++}return s.attributesNum!==z||s.index!==P}function _(S,R,D,P){const U={},k=R.attributes;let z=0;const X=D.getAttributes();for(const W in X)if(X[W].location>=0){let ie=k[W];ie===void 0&&(W==="instanceMatrix"&&S.instanceMatrix&&(ie=S.instanceMatrix),W==="instanceColor"&&S.instanceColor&&(ie=S.instanceColor));const re={};re.attribute=ie,ie&&ie.data&&(re.data=ie.data),U[W]=re,z++}s.attributes=U,s.attributesNum=z,s.index=P}function g(){const S=s.newAttributes;for(let R=0,D=S.length;R<D;R++)S[R]=0}function m(S){p(S,0)}function p(S,R){const D=s.newAttributes,P=s.enabledAttributes,U=s.attributeDivisors;D[S]=1,P[S]===0&&(r.enableVertexAttribArray(S),P[S]=1),U[S]!==R&&(r.vertexAttribDivisor(S,R),U[S]=R)}function v(){const S=s.newAttributes,R=s.enabledAttributes;for(let D=0,P=R.length;D<P;D++)R[D]!==S[D]&&(r.disableVertexAttribArray(D),R[D]=0)}function y(S,R,D,P,U,k,z){z===!0?r.vertexAttribIPointer(S,R,D,U,k):r.vertexAttribPointer(S,R,D,P,U,k)}function x(S,R,D,P){g();const U=P.attributes,k=D.getAttributes(),z=R.defaultAttributeValues;for(const X in k){const W=k[X];if(W.location>=0){let te=U[X];if(te===void 0&&(X==="instanceMatrix"&&S.instanceMatrix&&(te=S.instanceMatrix),X==="instanceColor"&&S.instanceColor&&(te=S.instanceColor)),te!==void 0){const ie=te.normalized,re=te.itemSize,ae=e.get(te);if(ae===void 0)continue;const q=ae.buffer,G=ae.type,Z=ae.bytesPerElement,le=G===r.INT||G===r.UNSIGNED_INT||te.gpuType===dh;if(te.isInterleavedBufferAttribute){const K=te.data,ce=K.stride,ge=te.offset;if(K.isInstancedInterleavedBuffer){for(let be=0;be<W.locationSize;be++)p(W.location+be,K.meshPerAttribute);S.isInstancedMesh!==!0&&P._maxInstanceCount===void 0&&(P._maxInstanceCount=K.meshPerAttribute*K.count)}else for(let be=0;be<W.locationSize;be++)m(W.location+be);r.bindBuffer(r.ARRAY_BUFFER,q);for(let be=0;be<W.locationSize;be++)y(W.location+be,re/W.locationSize,G,ie,ce*Z,(ge+re/W.locationSize*be)*Z,le)}else{if(te.isInstancedBufferAttribute){for(let K=0;K<W.locationSize;K++)p(W.location+K,te.meshPerAttribute);S.isInstancedMesh!==!0&&P._maxInstanceCount===void 0&&(P._maxInstanceCount=te.meshPerAttribute*te.count)}else for(let K=0;K<W.locationSize;K++)m(W.location+K);r.bindBuffer(r.ARRAY_BUFFER,q);for(let K=0;K<W.locationSize;K++)y(W.location+K,re/W.locationSize,G,ie,re*Z,re/W.locationSize*K*Z,le)}}else if(z!==void 0){const ie=z[X];if(ie!==void 0)switch(ie.length){case 2:r.vertexAttrib2fv(W.location,ie);break;case 3:r.vertexAttrib3fv(W.location,ie);break;case 4:r.vertexAttrib4fv(W.location,ie);break;default:r.vertexAttrib1fv(W.location,ie)}}}}v()}function E(){w();for(const S in n){const R=n[S];for(const D in R){const P=R[D];for(const U in P)u(P[U].object),delete P[U];delete R[D]}delete n[S]}}function b(S){if(n[S.id]===void 0)return;const R=n[S.id];for(const D in R){const P=R[D];for(const U in P)u(P[U].object),delete P[U];delete R[D]}delete n[S.id]}function T(S){for(const R in n){const D=n[R];if(D[S.id]===void 0)continue;const P=D[S.id];for(const U in P)u(P[U].object),delete P[U];delete D[S.id]}}function w(){M(),o=!0,s!==i&&(s=i,c(s.object))}function M(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:a,reset:w,resetDefaultState:M,dispose:E,releaseStatesOfGeometry:b,releaseStatesOfProgram:T,initAttributes:g,enableAttribute:m,disableUnusedAttributes:v}}function DS(r,e,t){let n;function i(c){n=c}function s(c,u){r.drawArrays(n,c,u),t.update(u,n,1)}function o(c,u,h){h!==0&&(r.drawArraysInstanced(n,c,u,h),t.update(u,n,h))}function a(c,u,h){if(h===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,u,0,h);let f=0;for(let _=0;_<h;_++)f+=u[_];t.update(f,n,1)}function l(c,u,h,d){if(h===0)return;const f=e.get("WEBGL_multi_draw");if(f===null)for(let _=0;_<c.length;_++)o(c[_],u[_],d[_]);else{f.multiDrawArraysInstancedWEBGL(n,c,0,u,0,d,0,h);let _=0;for(let g=0;g<h;g++)_+=u[g]*d[g];t.update(_,n,1)}}this.setMode=i,this.render=s,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=l}function NS(r,e,t,n){let i;function s(){if(i!==void 0)return i;if(e.has("EXT_texture_filter_anisotropic")===!0){const T=e.get("EXT_texture_filter_anisotropic");i=r.getParameter(T.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function o(T){return!(T!==In&&n.convert(T)!==r.getParameter(r.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(T){const w=T===zo&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(T!==Ci&&n.convert(T)!==r.getParameter(r.IMPLEMENTATION_COLOR_READ_TYPE)&&T!==Wn&&!w)}function l(T){if(T==="highp"){if(r.getShaderPrecisionFormat(r.VERTEX_SHADER,r.HIGH_FLOAT).precision>0&&r.getShaderPrecisionFormat(r.FRAGMENT_SHADER,r.HIGH_FLOAT).precision>0)return"highp";T="mediump"}return T==="mediump"&&r.getShaderPrecisionFormat(r.VERTEX_SHADER,r.MEDIUM_FLOAT).precision>0&&r.getShaderPrecisionFormat(r.FRAGMENT_SHADER,r.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp";const u=l(c);u!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",u,"instead."),c=u);const h=t.logarithmicDepthBuffer===!0,d=t.reverseDepthBuffer===!0&&e.has("EXT_clip_control"),f=r.getParameter(r.MAX_TEXTURE_IMAGE_UNITS),_=r.getParameter(r.MAX_VERTEX_TEXTURE_IMAGE_UNITS),g=r.getParameter(r.MAX_TEXTURE_SIZE),m=r.getParameter(r.MAX_CUBE_MAP_TEXTURE_SIZE),p=r.getParameter(r.MAX_VERTEX_ATTRIBS),v=r.getParameter(r.MAX_VERTEX_UNIFORM_VECTORS),y=r.getParameter(r.MAX_VARYING_VECTORS),x=r.getParameter(r.MAX_FRAGMENT_UNIFORM_VECTORS),E=_>0,b=r.getParameter(r.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:h,reverseDepthBuffer:d,maxTextures:f,maxVertexTextures:_,maxTextureSize:g,maxCubemapSize:m,maxAttributes:p,maxVertexUniforms:v,maxVaryings:y,maxFragmentUniforms:x,vertexTextures:E,maxSamples:b}}function US(r){const e=this;let t=null,n=0,i=!1,s=!1;const o=new yr,a=new Ge,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(h,d){const f=h.length!==0||d||n!==0||i;return i=d,n=h.length,f},this.beginShadows=function(){s=!0,u(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(h,d){t=u(h,d,0)},this.setState=function(h,d,f){const _=h.clippingPlanes,g=h.clipIntersection,m=h.clipShadows,p=r.get(h);if(!i||_===null||_.length===0||s&&!m)s?u(null):c();else{const v=s?0:n,y=v*4;let x=p.clippingState||null;l.value=x,x=u(_,d,y,f);for(let E=0;E!==y;++E)x[E]=t[E];p.clippingState=x,this.numIntersection=g?this.numPlanes:0,this.numPlanes+=v}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function u(h,d,f,_){const g=h!==null?h.length:0;let m=null;if(g!==0){if(m=l.value,_!==!0||m===null){const p=f+g*4,v=d.matrixWorldInverse;a.getNormalMatrix(v),(m===null||m.length<p)&&(m=new Float32Array(p));for(let y=0,x=f;y!==g;++y,x+=4)o.copy(h[y]).applyMatrix4(v,a),o.normal.toArray(m,x),m[x+3]=o.constant}l.value=m,l.needsUpdate=!0}return e.numPlanes=g,e.numIntersection=0,m}}function FS(r){let e=new WeakMap;function t(o,a){return a===su?o.mapping=Rs:a===ou&&(o.mapping=Cs),o}function n(o){if(o&&o.isTexture){const a=o.mapping;if(a===su||a===ou)if(e.has(o)){const l=e.get(o).texture;return t(l,o.mapping)}else{const l=o.image;if(l&&l.height>0){const c=new Yv(l.height);return c.fromEquirectangularTexture(r,o),e.set(o,c),o.addEventListener("dispose",i),t(c.texture,o.mapping)}else return null}}return o}function i(o){const a=o.target;a.removeEventListener("dispose",i);const l=e.get(a);l!==void 0&&(e.delete(a),l.dispose())}function s(){e=new WeakMap}return{get:n,dispose:s}}class bh extends Xm{constructor(e=-1,t=1,n=1,i=-1,s=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=i,this.near=s,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,i,s,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=i,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,i=(this.top+this.bottom)/2;let s=n-e,o=n+e,a=i+t,l=i-t;if(this.view!==null&&this.view.enabled){const c=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=c*this.view.offsetX,o=s+c*this.view.width,a-=u*this.view.offsetY,l=a-u*this.view.height}this.projectionMatrix.makeOrthographic(s,o,a,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}}const ms=4,Jd=[.125,.215,.35,.446,.526,.582],wr=20,rc=new bh,Qd=new Ce;let sc=null,oc=0,ac=0,lc=!1;const Sr=(1+Math.sqrt(5))/2,ns=1/Sr,ef=[new N(-Sr,ns,0),new N(Sr,ns,0),new N(-ns,0,Sr),new N(ns,0,Sr),new N(0,Sr,-ns),new N(0,Sr,ns),new N(-1,1,-1),new N(1,1,-1),new N(-1,1,1),new N(1,1,1)];class tf{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,n=.1,i=100){sc=this._renderer.getRenderTarget(),oc=this._renderer.getActiveCubeFace(),ac=this._renderer.getActiveMipmapLevel(),lc=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);const s=this._allocateTargets();return s.depthBuffer=!0,this._sceneToCubeUV(e,n,i,s),t>0&&this._blur(s,0,0,t),this._applyPMREM(s),this._cleanup(s),s}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=sf(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=rf(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(sc,oc,ac),this._renderer.xr.enabled=lc,e.scissorTest=!1,_a(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===Rs||e.mapping===Cs?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),sc=this._renderer.getRenderTarget(),oc=this._renderer.getActiveCubeFace(),ac=this._renderer.getActiveMipmapLevel(),lc=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){const e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:xn,minFilter:xn,generateMipmaps:!1,type:zo,format:In,colorSpace:Ht,depthBuffer:!1},i=nf(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=nf(e,t,n);const{_lodMax:s}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=OS(s)),this._blurMaterial=BS(s,e,t)}return i}_compileMaterial(e){const t=new Ct(this._lodPlanes[0],e);this._renderer.compile(t,rc)}_sceneToCubeUV(e,t,n,i){const a=new Bt(90,1,t,n),l=[1,-1,1,1,1,1],c=[1,1,1,-1,-1,-1],u=this._renderer,h=u.autoClear,d=u.toneMapping;u.getClearColor(Qd),u.toneMapping=tr,u.autoClear=!1;const f=new Ei({name:"PMREM.Background",side:kt,depthWrite:!1,depthTest:!1}),_=new Ct(new Vo,f);let g=!1;const m=e.background;m?m.isColor&&(f.color.copy(m),e.background=null,g=!0):(f.color.copy(Qd),g=!0);for(let p=0;p<6;p++){const v=p%3;v===0?(a.up.set(0,l[p],0),a.lookAt(c[p],0,0)):v===1?(a.up.set(0,0,l[p]),a.lookAt(0,c[p],0)):(a.up.set(0,l[p],0),a.lookAt(0,0,c[p]));const y=this._cubeSize;_a(i,v*y,p>2?y:0,y,y),u.setRenderTarget(i),g&&u.render(_,a),u.render(e,a)}_.geometry.dispose(),_.material.dispose(),u.toneMapping=d,u.autoClear=h,e.background=m}_textureToCubeUV(e,t){const n=this._renderer,i=e.mapping===Rs||e.mapping===Cs;i?(this._cubemapMaterial===null&&(this._cubemapMaterial=sf()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=rf());const s=i?this._cubemapMaterial:this._equirectMaterial,o=new Ct(this._lodPlanes[0],s),a=s.uniforms;a.envMap.value=e;const l=this._cubeSize;_a(t,0,0,3*l,2*l),n.setRenderTarget(t),n.render(o,rc)}_applyPMREM(e){const t=this._renderer,n=t.autoClear;t.autoClear=!1;const i=this._lodPlanes.length;for(let s=1;s<i;s++){const o=Math.sqrt(this._sigmas[s]*this._sigmas[s]-this._sigmas[s-1]*this._sigmas[s-1]),a=ef[(i-s-1)%ef.length];this._blur(e,s-1,s,o,a)}t.autoClear=n}_blur(e,t,n,i,s){const o=this._pingPongRenderTarget;this._halfBlur(e,o,t,n,i,"latitudinal",s),this._halfBlur(o,e,n,n,i,"longitudinal",s)}_halfBlur(e,t,n,i,s,o,a){const l=this._renderer,c=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const u=3,h=new Ct(this._lodPlanes[i],c),d=c.uniforms,f=this._sizeLods[n]-1,_=isFinite(s)?Math.PI/(2*f):2*Math.PI/(2*wr-1),g=s/_,m=isFinite(s)?1+Math.floor(u*g):wr;m>wr&&console.warn(`sigmaRadians, ${s}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${wr}`);const p=[];let v=0;for(let T=0;T<wr;++T){const w=T/g,M=Math.exp(-w*w/2);p.push(M),T===0?v+=M:T<m&&(v+=2*M)}for(let T=0;T<p.length;T++)p[T]=p[T]/v;d.envMap.value=e.texture,d.samples.value=m,d.weights.value=p,d.latitudinal.value=o==="latitudinal",a&&(d.poleAxis.value=a);const{_lodMax:y}=this;d.dTheta.value=_,d.mipInt.value=y-n;const x=this._sizeLods[i],E=3*x*(i>y-ms?i-y+ms:0),b=4*(this._cubeSize-x);_a(t,E,b,3*x,2*x),l.setRenderTarget(t),l.render(h,rc)}}function OS(r){const e=[],t=[],n=[];let i=r;const s=r-ms+1+Jd.length;for(let o=0;o<s;o++){const a=Math.pow(2,i);t.push(a);let l=1/a;o>r-ms?l=Jd[o-r+ms-1]:o===0&&(l=0),n.push(l);const c=1/(a-2),u=-c,h=1+c,d=[u,u,h,u,h,h,u,u,h,h,u,h],f=6,_=6,g=3,m=2,p=1,v=new Float32Array(g*_*f),y=new Float32Array(m*_*f),x=new Float32Array(p*_*f);for(let b=0;b<f;b++){const T=b%3*2/3-1,w=b>2?0:-1,M=[T,w,0,T+2/3,w,0,T+2/3,w+1,0,T,w,0,T+2/3,w+1,0,T,w+1,0];v.set(M,g*_*b),y.set(d,m*_*b);const S=[b,b,b,b,b,b];x.set(S,p*_*b)}const E=new tn;E.setAttribute("position",new Nt(v,g)),E.setAttribute("uv",new Nt(y,m)),E.setAttribute("faceIndex",new Nt(x,p)),e.push(E),i>ms&&i--}return{lodPlanes:e,sizeLods:t,sigmas:n}}function nf(r,e,t){const n=new kr(r,e,t);return n.texture.mapping=bl,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function _a(r,e,t,n,i){r.viewport.set(e,t,n,i),r.scissor.set(e,t,n,i)}function BS(r,e,t){const n=new Float32Array(wr),i=new N(0,1,0);return new Zt({name:"SphericalGaussianBlur",defines:{n:wr,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${r}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:i}},vertexShader:Eh(),fragmentShader:`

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
		`,blending:Qi,depthTest:!1,depthWrite:!1})}function rf(){return new Zt({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Eh(),fragmentShader:`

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
		`,blending:Qi,depthTest:!1,depthWrite:!1})}function sf(){return new Zt({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Eh(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Qi,depthTest:!1,depthWrite:!1})}function Eh(){return`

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
	`}function kS(r){let e=new WeakMap,t=null;function n(a){if(a&&a.isTexture){const l=a.mapping,c=l===su||l===ou,u=l===Rs||l===Cs;if(c||u){let h=e.get(a);const d=h!==void 0?h.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==d)return t===null&&(t=new tf(r)),h=c?t.fromEquirectangular(a,h):t.fromCubemap(a,h),h.texture.pmremVersion=a.pmremVersion,e.set(a,h),h.texture;if(h!==void 0)return h.texture;{const f=a.image;return c&&f&&f.height>0||u&&f&&i(f)?(t===null&&(t=new tf(r)),h=c?t.fromEquirectangular(a):t.fromCubemap(a),h.texture.pmremVersion=a.pmremVersion,e.set(a,h),a.addEventListener("dispose",s),h.texture):null}}}return a}function i(a){let l=0;const c=6;for(let u=0;u<c;u++)a[u]!==void 0&&l++;return l===c}function s(a){const l=a.target;l.removeEventListener("dispose",s);const c=e.get(l);c!==void 0&&(e.delete(l),c.dispose())}function o(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:n,dispose:o}}function zS(r){const e={};function t(n){if(e[n]!==void 0)return e[n];let i;switch(n){case"WEBGL_depth_texture":i=r.getExtension("WEBGL_depth_texture")||r.getExtension("MOZ_WEBGL_depth_texture")||r.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":i=r.getExtension("EXT_texture_filter_anisotropic")||r.getExtension("MOZ_EXT_texture_filter_anisotropic")||r.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":i=r.getExtension("WEBGL_compressed_texture_s3tc")||r.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||r.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":i=r.getExtension("WEBGL_compressed_texture_pvrtc")||r.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:i=r.getExtension(n)}return e[n]=i,i}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){const i=t(n);return i===null&&ho("THREE.WebGLRenderer: "+n+" extension not supported."),i}}}function HS(r,e,t,n){const i={},s=new WeakMap;function o(h){const d=h.target;d.index!==null&&e.remove(d.index);for(const _ in d.attributes)e.remove(d.attributes[_]);for(const _ in d.morphAttributes){const g=d.morphAttributes[_];for(let m=0,p=g.length;m<p;m++)e.remove(g[m])}d.removeEventListener("dispose",o),delete i[d.id];const f=s.get(d);f&&(e.remove(f),s.delete(d)),n.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,t.memory.geometries--}function a(h,d){return i[d.id]===!0||(d.addEventListener("dispose",o),i[d.id]=!0,t.memory.geometries++),d}function l(h){const d=h.attributes;for(const _ in d)e.update(d[_],r.ARRAY_BUFFER);const f=h.morphAttributes;for(const _ in f){const g=f[_];for(let m=0,p=g.length;m<p;m++)e.update(g[m],r.ARRAY_BUFFER)}}function c(h){const d=[],f=h.index,_=h.attributes.position;let g=0;if(f!==null){const v=f.array;g=f.version;for(let y=0,x=v.length;y<x;y+=3){const E=v[y+0],b=v[y+1],T=v[y+2];d.push(E,b,b,T,T,E)}}else if(_!==void 0){const v=_.array;g=_.version;for(let y=0,x=v.length/3-1;y<x;y+=3){const E=y+0,b=y+1,T=y+2;d.push(E,b,b,T,T,E)}}else return;const m=new(Bm(d)?Gm:Vm)(d,1);m.version=g;const p=s.get(h);p&&e.remove(p),s.set(h,m)}function u(h){const d=s.get(h);if(d){const f=h.index;f!==null&&d.version<f.version&&c(h)}else c(h);return s.get(h)}return{get:a,update:l,getWireframeAttribute:u}}function VS(r,e,t){let n;function i(d){n=d}let s,o;function a(d){s=d.type,o=d.bytesPerElement}function l(d,f){r.drawElements(n,f,s,d*o),t.update(f,n,1)}function c(d,f,_){_!==0&&(r.drawElementsInstanced(n,f,s,d*o,_),t.update(f,n,_))}function u(d,f,_){if(_===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,f,0,s,d,0,_);let m=0;for(let p=0;p<_;p++)m+=f[p];t.update(m,n,1)}function h(d,f,_,g){if(_===0)return;const m=e.get("WEBGL_multi_draw");if(m===null)for(let p=0;p<d.length;p++)c(d[p]/o,f[p],g[p]);else{m.multiDrawElementsInstancedWEBGL(n,f,0,s,d,0,g,0,_);let p=0;for(let v=0;v<_;v++)p+=f[v]*g[v];t.update(p,n,1)}}this.setMode=i,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=u,this.renderMultiDrawInstances=h}function GS(r){const e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(s,o,a){switch(t.calls++,o){case r.TRIANGLES:t.triangles+=a*(s/3);break;case r.LINES:t.lines+=a*(s/2);break;case r.LINE_STRIP:t.lines+=a*(s-1);break;case r.LINE_LOOP:t.lines+=a*s;break;case r.POINTS:t.points+=a*s;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function i(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:i,update:n}}function WS(r,e,t){const n=new WeakMap,i=new nt;function s(o,a,l){const c=o.morphTargetInfluences,u=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,h=u!==void 0?u.length:0;let d=n.get(a);if(d===void 0||d.count!==h){let S=function(){w.dispose(),n.delete(a),a.removeEventListener("dispose",S)};var f=S;d!==void 0&&d.texture.dispose();const _=a.morphAttributes.position!==void 0,g=a.morphAttributes.normal!==void 0,m=a.morphAttributes.color!==void 0,p=a.morphAttributes.position||[],v=a.morphAttributes.normal||[],y=a.morphAttributes.color||[];let x=0;_===!0&&(x=1),g===!0&&(x=2),m===!0&&(x=3);let E=a.attributes.position.count*x,b=1;E>e.maxTextureSize&&(b=Math.ceil(E/e.maxTextureSize),E=e.maxTextureSize);const T=new Float32Array(E*b*4*h),w=new zm(T,E,b,h);w.type=Wn,w.needsUpdate=!0;const M=x*4;for(let R=0;R<h;R++){const D=p[R],P=v[R],U=y[R],k=E*b*4*R;for(let z=0;z<D.count;z++){const X=z*M;_===!0&&(i.fromBufferAttribute(D,z),T[k+X+0]=i.x,T[k+X+1]=i.y,T[k+X+2]=i.z,T[k+X+3]=0),g===!0&&(i.fromBufferAttribute(P,z),T[k+X+4]=i.x,T[k+X+5]=i.y,T[k+X+6]=i.z,T[k+X+7]=0),m===!0&&(i.fromBufferAttribute(U,z),T[k+X+8]=i.x,T[k+X+9]=i.y,T[k+X+10]=i.z,T[k+X+11]=U.itemSize===4?i.w:1)}}d={count:h,texture:w,size:new ke(E,b)},n.set(a,d),a.addEventListener("dispose",S)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(r,"morphTexture",o.morphTexture,t);else{let _=0;for(let m=0;m<c.length;m++)_+=c[m];const g=a.morphTargetsRelative?1:1-_;l.getUniforms().setValue(r,"morphTargetBaseInfluence",g),l.getUniforms().setValue(r,"morphTargetInfluences",c)}l.getUniforms().setValue(r,"morphTargetsTexture",d.texture,t),l.getUniforms().setValue(r,"morphTargetsTextureSize",d.size)}return{update:s}}function XS(r,e,t,n){let i=new WeakMap;function s(l){const c=n.render.frame,u=l.geometry,h=e.get(l,u);if(i.get(h)!==c&&(e.update(h),i.set(h,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",a)===!1&&l.addEventListener("dispose",a),i.get(l)!==c&&(t.update(l.instanceMatrix,r.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,r.ARRAY_BUFFER),i.set(l,c))),l.isSkinnedMesh){const d=l.skeleton;i.get(d)!==c&&(d.update(),i.set(d,c))}return h}function o(){i=new WeakMap}function a(l){const c=l.target;c.removeEventListener("dispose",a),t.remove(c.instanceMatrix),c.instanceColor!==null&&t.remove(c.instanceColor)}return{update:s,dispose:o}}class $m extends Dt{constructor(e,t,n,i,s,o,a,l,c,u=vs){if(u!==vs&&u!==Is)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&u===vs&&(n=Br),n===void 0&&u===Is&&(n=Ls),super(null,i,s,o,a,l,u,n,c),this.isDepthTexture=!0,this.image={width:e,height:t},this.magFilter=a!==void 0?a:Qt,this.minFilter=l!==void 0?l:Qt,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.compareFunction=e.compareFunction,this}toJSON(e){const t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}}const Zm=new Dt,of=new $m(1,1),Km=new zm,jm=new Lv,Jm=new qm,af=[],lf=[],cf=new Float32Array(16),uf=new Float32Array(9),hf=new Float32Array(4);function Xs(r,e,t){const n=r[0];if(n<=0||n>0)return r;const i=e*t;let s=af[i];if(s===void 0&&(s=new Float32Array(i),af[i]=s),e!==0){n.toArray(s,0);for(let o=1,a=0;o!==e;++o)a+=t,r[o].toArray(s,a)}return s}function Pt(r,e){if(r.length!==e.length)return!1;for(let t=0,n=r.length;t<n;t++)if(r[t]!==e[t])return!1;return!0}function Lt(r,e){for(let t=0,n=e.length;t<n;t++)r[t]=e[t]}function Tl(r,e){let t=lf[e];t===void 0&&(t=new Int32Array(e),lf[e]=t);for(let n=0;n!==e;++n)t[n]=r.allocateTextureUnit();return t}function qS(r,e){const t=this.cache;t[0]!==e&&(r.uniform1f(this.addr,e),t[0]=e)}function YS(r,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(r.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Pt(t,e))return;r.uniform2fv(this.addr,e),Lt(t,e)}}function $S(r,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(r.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(r.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Pt(t,e))return;r.uniform3fv(this.addr,e),Lt(t,e)}}function ZS(r,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(r.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Pt(t,e))return;r.uniform4fv(this.addr,e),Lt(t,e)}}function KS(r,e){const t=this.cache,n=e.elements;if(n===void 0){if(Pt(t,e))return;r.uniformMatrix2fv(this.addr,!1,e),Lt(t,e)}else{if(Pt(t,n))return;hf.set(n),r.uniformMatrix2fv(this.addr,!1,hf),Lt(t,n)}}function jS(r,e){const t=this.cache,n=e.elements;if(n===void 0){if(Pt(t,e))return;r.uniformMatrix3fv(this.addr,!1,e),Lt(t,e)}else{if(Pt(t,n))return;uf.set(n),r.uniformMatrix3fv(this.addr,!1,uf),Lt(t,n)}}function JS(r,e){const t=this.cache,n=e.elements;if(n===void 0){if(Pt(t,e))return;r.uniformMatrix4fv(this.addr,!1,e),Lt(t,e)}else{if(Pt(t,n))return;cf.set(n),r.uniformMatrix4fv(this.addr,!1,cf),Lt(t,n)}}function QS(r,e){const t=this.cache;t[0]!==e&&(r.uniform1i(this.addr,e),t[0]=e)}function eM(r,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(r.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Pt(t,e))return;r.uniform2iv(this.addr,e),Lt(t,e)}}function tM(r,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(r.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Pt(t,e))return;r.uniform3iv(this.addr,e),Lt(t,e)}}function nM(r,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(r.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Pt(t,e))return;r.uniform4iv(this.addr,e),Lt(t,e)}}function iM(r,e){const t=this.cache;t[0]!==e&&(r.uniform1ui(this.addr,e),t[0]=e)}function rM(r,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(r.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Pt(t,e))return;r.uniform2uiv(this.addr,e),Lt(t,e)}}function sM(r,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(r.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Pt(t,e))return;r.uniform3uiv(this.addr,e),Lt(t,e)}}function oM(r,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(r.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Pt(t,e))return;r.uniform4uiv(this.addr,e),Lt(t,e)}}function aM(r,e,t){const n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(r.uniform1i(this.addr,i),n[0]=i);let s;this.type===r.SAMPLER_2D_SHADOW?(of.compareFunction=Om,s=of):s=Zm,t.setTexture2D(e||s,i)}function lM(r,e,t){const n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(r.uniform1i(this.addr,i),n[0]=i),t.setTexture3D(e||jm,i)}function cM(r,e,t){const n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(r.uniform1i(this.addr,i),n[0]=i),t.setTextureCube(e||Jm,i)}function uM(r,e,t){const n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(r.uniform1i(this.addr,i),n[0]=i),t.setTexture2DArray(e||Km,i)}function hM(r){switch(r){case 5126:return qS;case 35664:return YS;case 35665:return $S;case 35666:return ZS;case 35674:return KS;case 35675:return jS;case 35676:return JS;case 5124:case 35670:return QS;case 35667:case 35671:return eM;case 35668:case 35672:return tM;case 35669:case 35673:return nM;case 5125:return iM;case 36294:return rM;case 36295:return sM;case 36296:return oM;case 35678:case 36198:case 36298:case 36306:case 35682:return aM;case 35679:case 36299:case 36307:return lM;case 35680:case 36300:case 36308:case 36293:return cM;case 36289:case 36303:case 36311:case 36292:return uM}}function dM(r,e){r.uniform1fv(this.addr,e)}function fM(r,e){const t=Xs(e,this.size,2);r.uniform2fv(this.addr,t)}function pM(r,e){const t=Xs(e,this.size,3);r.uniform3fv(this.addr,t)}function mM(r,e){const t=Xs(e,this.size,4);r.uniform4fv(this.addr,t)}function _M(r,e){const t=Xs(e,this.size,4);r.uniformMatrix2fv(this.addr,!1,t)}function gM(r,e){const t=Xs(e,this.size,9);r.uniformMatrix3fv(this.addr,!1,t)}function vM(r,e){const t=Xs(e,this.size,16);r.uniformMatrix4fv(this.addr,!1,t)}function xM(r,e){r.uniform1iv(this.addr,e)}function yM(r,e){r.uniform2iv(this.addr,e)}function SM(r,e){r.uniform3iv(this.addr,e)}function MM(r,e){r.uniform4iv(this.addr,e)}function bM(r,e){r.uniform1uiv(this.addr,e)}function EM(r,e){r.uniform2uiv(this.addr,e)}function TM(r,e){r.uniform3uiv(this.addr,e)}function AM(r,e){r.uniform4uiv(this.addr,e)}function wM(r,e,t){const n=this.cache,i=e.length,s=Tl(t,i);Pt(n,s)||(r.uniform1iv(this.addr,s),Lt(n,s));for(let o=0;o!==i;++o)t.setTexture2D(e[o]||Zm,s[o])}function RM(r,e,t){const n=this.cache,i=e.length,s=Tl(t,i);Pt(n,s)||(r.uniform1iv(this.addr,s),Lt(n,s));for(let o=0;o!==i;++o)t.setTexture3D(e[o]||jm,s[o])}function CM(r,e,t){const n=this.cache,i=e.length,s=Tl(t,i);Pt(n,s)||(r.uniform1iv(this.addr,s),Lt(n,s));for(let o=0;o!==i;++o)t.setTextureCube(e[o]||Jm,s[o])}function PM(r,e,t){const n=this.cache,i=e.length,s=Tl(t,i);Pt(n,s)||(r.uniform1iv(this.addr,s),Lt(n,s));for(let o=0;o!==i;++o)t.setTexture2DArray(e[o]||Km,s[o])}function LM(r){switch(r){case 5126:return dM;case 35664:return fM;case 35665:return pM;case 35666:return mM;case 35674:return _M;case 35675:return gM;case 35676:return vM;case 5124:case 35670:return xM;case 35667:case 35671:return yM;case 35668:case 35672:return SM;case 35669:case 35673:return MM;case 5125:return bM;case 36294:return EM;case 36295:return TM;case 36296:return AM;case 35678:case 36198:case 36298:case 36306:case 35682:return wM;case 35679:case 36299:case 36307:return RM;case 35680:case 36300:case 36308:case 36293:return CM;case 36289:case 36303:case 36311:case 36292:return PM}}class IM{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=hM(t.type)}}class DM{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=LM(t.type)}}class NM{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){const i=this.seq;for(let s=0,o=i.length;s!==o;++s){const a=i[s];a.setValue(e,t[a.id],n)}}}const cc=/(\w+)(\])?(\[|\.)?/g;function df(r,e){r.seq.push(e),r.map[e.id]=e}function UM(r,e,t){const n=r.name,i=n.length;for(cc.lastIndex=0;;){const s=cc.exec(n),o=cc.lastIndex;let a=s[1];const l=s[2]==="]",c=s[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===i){df(t,c===void 0?new IM(a,r,e):new DM(a,r,e));break}else{let h=t.map[a];h===void 0&&(h=new NM(a),df(t,h)),t=h}}}class Ya{constructor(e,t){this.seq=[],this.map={};const n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let i=0;i<n;++i){const s=e.getActiveUniform(t,i),o=e.getUniformLocation(t,s.name);UM(s,o,this)}}setValue(e,t,n,i){const s=this.map[t];s!==void 0&&s.setValue(e,n,i)}setOptional(e,t,n){const i=t[n];i!==void 0&&this.setValue(e,n,i)}static upload(e,t,n,i){for(let s=0,o=t.length;s!==o;++s){const a=t[s],l=n[a.id];l.needsUpdate!==!1&&a.setValue(e,l.value,i)}}static seqWithValue(e,t){const n=[];for(let i=0,s=e.length;i!==s;++i){const o=e[i];o.id in t&&n.push(o)}return n}}function ff(r,e,t){const n=r.createShader(e);return r.shaderSource(n,t),r.compileShader(n),n}const FM=37297;let OM=0;function BM(r,e){const t=r.split(`
`),n=[],i=Math.max(e-6,0),s=Math.min(e+6,t.length);for(let o=i;o<s;o++){const a=o+1;n.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return n.join(`
`)}const pf=new Ge;function kM(r){Ze._getMatrix(pf,Ze.workingColorSpace,r);const e=`mat3( ${pf.elements.map(t=>t.toFixed(4))} )`;switch(Ze.getTransfer(r)){case El:return[e,"LinearTransferOETF"];case ct:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",r),[e,"LinearTransferOETF"]}}function mf(r,e,t){const n=r.getShaderParameter(e,r.COMPILE_STATUS),i=r.getShaderInfoLog(e).trim();if(n&&i==="")return"";const s=/ERROR: 0:(\d+)/.exec(i);if(s){const o=parseInt(s[1]);return t.toUpperCase()+`

`+i+`

`+BM(r.getShaderSource(e),o)}else return i}function zM(r,e){const t=kM(e);return[`vec4 ${r}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function HM(r,e){let t;switch(e){case O0:t="Linear";break;case B0:t="Reinhard";break;case k0:t="Cineon";break;case z0:t="ACESFilmic";break;case V0:t="AgX";break;case G0:t="Neutral";break;case H0:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+r+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}const ga=new N;function VM(){Ze.getLuminanceCoefficients(ga);const r=ga.x.toFixed(4),e=ga.y.toFixed(4),t=ga.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${r}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function GM(r){return[r.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",r.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(fo).join(`
`)}function WM(r){const e=[];for(const t in r){const n=r[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function XM(r,e){const t={},n=r.getProgramParameter(e,r.ACTIVE_ATTRIBUTES);for(let i=0;i<n;i++){const s=r.getActiveAttrib(e,i),o=s.name;let a=1;s.type===r.FLOAT_MAT2&&(a=2),s.type===r.FLOAT_MAT3&&(a=3),s.type===r.FLOAT_MAT4&&(a=4),t[o]={type:s.type,location:r.getAttribLocation(e,o),locationSize:a}}return t}function fo(r){return r!==""}function _f(r,e){const t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return r.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function gf(r,e){return r.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const qM=/^[ \t]*#include +<([\w\d./]+)>/gm;function Uu(r){return r.replace(qM,$M)}const YM=new Map;function $M(r,e){let t=Xe[e];if(t===void 0){const n=YM.get(e);if(n!==void 0)t=Xe[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n);else throw new Error("Can not resolve #include <"+e+">")}return Uu(t)}const ZM=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function vf(r){return r.replace(ZM,KM)}function KM(r,e,t,n){let i="";for(let s=parseInt(e);s<parseInt(t);s++)i+=n.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return i}function xf(r){let e=`precision ${r.precision} float;
	precision ${r.precision} int;
	precision ${r.precision} sampler2D;
	precision ${r.precision} samplerCube;
	precision ${r.precision} sampler3D;
	precision ${r.precision} sampler2DArray;
	precision ${r.precision} sampler2DShadow;
	precision ${r.precision} samplerCubeShadow;
	precision ${r.precision} sampler2DArrayShadow;
	precision ${r.precision} isampler2D;
	precision ${r.precision} isampler3D;
	precision ${r.precision} isamplerCube;
	precision ${r.precision} isampler2DArray;
	precision ${r.precision} usampler2D;
	precision ${r.precision} usampler3D;
	precision ${r.precision} usamplerCube;
	precision ${r.precision} usampler2DArray;
	`;return r.precision==="highp"?e+=`
#define HIGH_PRECISION`:r.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:r.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}function jM(r){let e="SHADOWMAP_TYPE_BASIC";return r.shadowMapType===Mm?e="SHADOWMAP_TYPE_PCF":r.shadowMapType===_0?e="SHADOWMAP_TYPE_PCF_SOFT":r.shadowMapType===gi&&(e="SHADOWMAP_TYPE_VSM"),e}function JM(r){let e="ENVMAP_TYPE_CUBE";if(r.envMap)switch(r.envMapMode){case Rs:case Cs:e="ENVMAP_TYPE_CUBE";break;case bl:e="ENVMAP_TYPE_CUBE_UV";break}return e}function QM(r){let e="ENVMAP_MODE_REFLECTION";if(r.envMap)switch(r.envMapMode){case Cs:e="ENVMAP_MODE_REFRACTION";break}return e}function eb(r){let e="ENVMAP_BLENDING_NONE";if(r.envMap)switch(r.combine){case bm:e="ENVMAP_BLENDING_MULTIPLY";break;case U0:e="ENVMAP_BLENDING_MIX";break;case F0:e="ENVMAP_BLENDING_ADD";break}return e}function tb(r){const e=r.envMapCubeUVHeight;if(e===null)return null;const t=Math.log2(e)-2,n=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:n,maxMip:t}}function nb(r,e,t,n){const i=r.getContext(),s=t.defines;let o=t.vertexShader,a=t.fragmentShader;const l=jM(t),c=JM(t),u=QM(t),h=eb(t),d=tb(t),f=GM(t),_=WM(s),g=i.createProgram();let m,p,v=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,_].filter(fo).join(`
`),m.length>0&&(m+=`
`),p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,_].filter(fo).join(`
`),p.length>0&&(p+=`
`)):(m=[xf(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,_,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(fo).join(`
`),p=[xf(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,_,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+u:"",t.envMap?"#define "+h:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==tr?"#define TONE_MAPPING":"",t.toneMapping!==tr?Xe.tonemapping_pars_fragment:"",t.toneMapping!==tr?HM("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",Xe.colorspace_pars_fragment,zM("linearToOutputTexel",t.outputColorSpace),VM(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(fo).join(`
`)),o=Uu(o),o=_f(o,t),o=gf(o,t),a=Uu(a),a=_f(a,t),a=gf(a,t),o=vf(o),a=vf(a),t.isRawShaderMaterial!==!0&&(v=`#version 300 es
`,m=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,p=["#define varying in",t.glslVersion===Pd?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Pd?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);const y=v+m+o,x=v+p+a,E=ff(i,i.VERTEX_SHADER,y),b=ff(i,i.FRAGMENT_SHADER,x);i.attachShader(g,E),i.attachShader(g,b),t.index0AttributeName!==void 0?i.bindAttribLocation(g,0,t.index0AttributeName):t.morphTargets===!0&&i.bindAttribLocation(g,0,"position"),i.linkProgram(g);function T(R){if(r.debug.checkShaderErrors){const D=i.getProgramInfoLog(g).trim(),P=i.getShaderInfoLog(E).trim(),U=i.getShaderInfoLog(b).trim();let k=!0,z=!0;if(i.getProgramParameter(g,i.LINK_STATUS)===!1)if(k=!1,typeof r.debug.onShaderError=="function")r.debug.onShaderError(i,g,E,b);else{const X=mf(i,E,"vertex"),W=mf(i,b,"fragment");console.error("THREE.WebGLProgram: Shader Error "+i.getError()+" - VALIDATE_STATUS "+i.getProgramParameter(g,i.VALIDATE_STATUS)+`

Material Name: `+R.name+`
Material Type: `+R.type+`

Program Info Log: `+D+`
`+X+`
`+W)}else D!==""?console.warn("THREE.WebGLProgram: Program Info Log:",D):(P===""||U==="")&&(z=!1);z&&(R.diagnostics={runnable:k,programLog:D,vertexShader:{log:P,prefix:m},fragmentShader:{log:U,prefix:p}})}i.deleteShader(E),i.deleteShader(b),w=new Ya(i,g),M=XM(i,g)}let w;this.getUniforms=function(){return w===void 0&&T(this),w};let M;this.getAttributes=function(){return M===void 0&&T(this),M};let S=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return S===!1&&(S=i.getProgramParameter(g,FM)),S},this.destroy=function(){n.releaseStatesOfProgram(this),i.deleteProgram(g),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=OM++,this.cacheKey=e,this.usedTimes=1,this.program=g,this.vertexShader=E,this.fragmentShader=b,this}let ib=0;class rb{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){const t=e.vertexShader,n=e.fragmentShader,i=this._getShaderStage(t),s=this._getShaderStage(n),o=this._getShaderCacheForMaterial(e);return o.has(i)===!1&&(o.add(i),i.usedTimes++),o.has(s)===!1&&(o.add(s),s.usedTimes++),this}remove(e){const t=this.materialCache.get(e);for(const n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const t=this.materialCache;let n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){const t=this.shaderCache;let n=t.get(e);return n===void 0&&(n=new sb(e),t.set(e,n)),n}}class sb{constructor(e){this.id=ib++,this.code=e,this.usedTimes=0}}function ob(r,e,t,n,i,s,o){const a=new Sh,l=new rb,c=new Set,u=[],h=i.logarithmicDepthBuffer,d=i.vertexTextures;let f=i.precision;const _={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function g(M){return c.add(M),M===0?"uv":`uv${M}`}function m(M,S,R,D,P){const U=D.fog,k=P.geometry,z=M.isMeshStandardMaterial?D.environment:null,X=(M.isMeshStandardMaterial?t:e).get(M.envMap||z),W=X&&X.mapping===bl?X.image.height:null,te=_[M.type];M.precision!==null&&(f=i.getMaxPrecision(M.precision),f!==M.precision&&console.warn("THREE.WebGLProgram.getParameters:",M.precision,"not supported, using",f,"instead."));const ie=k.morphAttributes.position||k.morphAttributes.normal||k.morphAttributes.color,re=ie!==void 0?ie.length:0;let ae=0;k.morphAttributes.position!==void 0&&(ae=1),k.morphAttributes.normal!==void 0&&(ae=2),k.morphAttributes.color!==void 0&&(ae=3);let q,G,Z,le;if(te){const at=jn[te];q=at.vertexShader,G=at.fragmentShader}else q=M.vertexShader,G=M.fragmentShader,l.update(M),Z=l.getVertexShaderID(M),le=l.getFragmentShaderID(M);const K=r.getRenderTarget(),ce=r.state.buffers.depth.getReversed(),ge=P.isInstancedMesh===!0,be=P.isBatchedMesh===!0,Je=!!M.map,Fe=!!M.matcap,tt=!!X,B=!!M.aoMap,$e=!!M.lightMap,Le=!!M.bumpMap,xe=!!M.normalMap,de=!!M.displacementMap,Ne=!!M.emissiveMap,Ee=!!M.metalnessMap,L=!!M.roughnessMap,A=M.anisotropy>0,F=M.clearcoat>0,j=M.dispersion>0,ee=M.iridescence>0,Q=M.sheen>0,ye=M.transmission>0,ue=A&&!!M.anisotropyMap,ve=F&&!!M.clearcoatMap,Qe=F&&!!M.clearcoatNormalMap,se=F&&!!M.clearcoatRoughnessMap,Se=ee&&!!M.iridescenceMap,Ie=ee&&!!M.iridescenceThicknessMap,De=Q&&!!M.sheenColorMap,Me=Q&&!!M.sheenRoughnessMap,je=!!M.specularMap,We=!!M.specularColorMap,dt=!!M.specularIntensityMap,O=ye&&!!M.transmissionMap,fe=ye&&!!M.thicknessMap,J=!!M.gradientMap,ne=!!M.alphaMap,_e=M.alphaTest>0,pe=!!M.alphaHash,He=!!M.extensions;let Mt=tr;M.toneMapped&&(K===null||K.isXRRenderTarget===!0)&&(Mt=r.toneMapping);const Vt={shaderID:te,shaderType:M.type,shaderName:M.name,vertexShader:q,fragmentShader:G,defines:M.defines,customVertexShaderID:Z,customFragmentShaderID:le,isRawShaderMaterial:M.isRawShaderMaterial===!0,glslVersion:M.glslVersion,precision:f,batching:be,batchingColor:be&&P._colorsTexture!==null,instancing:ge,instancingColor:ge&&P.instanceColor!==null,instancingMorph:ge&&P.morphTexture!==null,supportsVertexTextures:d,outputColorSpace:K===null?r.outputColorSpace:K.isXRRenderTarget===!0?K.texture.colorSpace:Ht,alphaToCoverage:!!M.alphaToCoverage,map:Je,matcap:Fe,envMap:tt,envMapMode:tt&&X.mapping,envMapCubeUVHeight:W,aoMap:B,lightMap:$e,bumpMap:Le,normalMap:xe,displacementMap:d&&de,emissiveMap:Ne,normalMapObjectSpace:xe&&M.normalMapType===J0,normalMapTangentSpace:xe&&M.normalMapType===Fm,metalnessMap:Ee,roughnessMap:L,anisotropy:A,anisotropyMap:ue,clearcoat:F,clearcoatMap:ve,clearcoatNormalMap:Qe,clearcoatRoughnessMap:se,dispersion:j,iridescence:ee,iridescenceMap:Se,iridescenceThicknessMap:Ie,sheen:Q,sheenColorMap:De,sheenRoughnessMap:Me,specularMap:je,specularColorMap:We,specularIntensityMap:dt,transmission:ye,transmissionMap:O,thicknessMap:fe,gradientMap:J,opaque:M.transparent===!1&&M.blending===er&&M.alphaToCoverage===!1,alphaMap:ne,alphaTest:_e,alphaHash:pe,combine:M.combine,mapUv:Je&&g(M.map.channel),aoMapUv:B&&g(M.aoMap.channel),lightMapUv:$e&&g(M.lightMap.channel),bumpMapUv:Le&&g(M.bumpMap.channel),normalMapUv:xe&&g(M.normalMap.channel),displacementMapUv:de&&g(M.displacementMap.channel),emissiveMapUv:Ne&&g(M.emissiveMap.channel),metalnessMapUv:Ee&&g(M.metalnessMap.channel),roughnessMapUv:L&&g(M.roughnessMap.channel),anisotropyMapUv:ue&&g(M.anisotropyMap.channel),clearcoatMapUv:ve&&g(M.clearcoatMap.channel),clearcoatNormalMapUv:Qe&&g(M.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:se&&g(M.clearcoatRoughnessMap.channel),iridescenceMapUv:Se&&g(M.iridescenceMap.channel),iridescenceThicknessMapUv:Ie&&g(M.iridescenceThicknessMap.channel),sheenColorMapUv:De&&g(M.sheenColorMap.channel),sheenRoughnessMapUv:Me&&g(M.sheenRoughnessMap.channel),specularMapUv:je&&g(M.specularMap.channel),specularColorMapUv:We&&g(M.specularColorMap.channel),specularIntensityMapUv:dt&&g(M.specularIntensityMap.channel),transmissionMapUv:O&&g(M.transmissionMap.channel),thicknessMapUv:fe&&g(M.thicknessMap.channel),alphaMapUv:ne&&g(M.alphaMap.channel),vertexTangents:!!k.attributes.tangent&&(xe||A),vertexColors:M.vertexColors,vertexAlphas:M.vertexColors===!0&&!!k.attributes.color&&k.attributes.color.itemSize===4,pointsUvs:P.isPoints===!0&&!!k.attributes.uv&&(Je||ne),fog:!!U,useFog:M.fog===!0,fogExp2:!!U&&U.isFogExp2,flatShading:M.flatShading===!0,sizeAttenuation:M.sizeAttenuation===!0,logarithmicDepthBuffer:h,reverseDepthBuffer:ce,skinning:P.isSkinnedMesh===!0,morphTargets:k.morphAttributes.position!==void 0,morphNormals:k.morphAttributes.normal!==void 0,morphColors:k.morphAttributes.color!==void 0,morphTargetsCount:re,morphTextureStride:ae,numDirLights:S.directional.length,numPointLights:S.point.length,numSpotLights:S.spot.length,numSpotLightMaps:S.spotLightMap.length,numRectAreaLights:S.rectArea.length,numHemiLights:S.hemi.length,numDirLightShadows:S.directionalShadowMap.length,numPointLightShadows:S.pointShadowMap.length,numSpotLightShadows:S.spotShadowMap.length,numSpotLightShadowsWithMaps:S.numSpotLightShadowsWithMaps,numLightProbes:S.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:M.dithering,shadowMapEnabled:r.shadowMap.enabled&&R.length>0,shadowMapType:r.shadowMap.type,toneMapping:Mt,decodeVideoTexture:Je&&M.map.isVideoTexture===!0&&Ze.getTransfer(M.map.colorSpace)===ct,decodeVideoTextureEmissive:Ne&&M.emissiveMap.isVideoTexture===!0&&Ze.getTransfer(M.emissiveMap.colorSpace)===ct,premultipliedAlpha:M.premultipliedAlpha,doubleSided:M.side===Hn,flipSided:M.side===kt,useDepthPacking:M.depthPacking>=0,depthPacking:M.depthPacking||0,index0AttributeName:M.index0AttributeName,extensionClipCullDistance:He&&M.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(He&&M.extensions.multiDraw===!0||be)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:M.customProgramCacheKey()};return Vt.vertexUv1s=c.has(1),Vt.vertexUv2s=c.has(2),Vt.vertexUv3s=c.has(3),c.clear(),Vt}function p(M){const S=[];if(M.shaderID?S.push(M.shaderID):(S.push(M.customVertexShaderID),S.push(M.customFragmentShaderID)),M.defines!==void 0)for(const R in M.defines)S.push(R),S.push(M.defines[R]);return M.isRawShaderMaterial===!1&&(v(S,M),y(S,M),S.push(r.outputColorSpace)),S.push(M.customProgramCacheKey),S.join()}function v(M,S){M.push(S.precision),M.push(S.outputColorSpace),M.push(S.envMapMode),M.push(S.envMapCubeUVHeight),M.push(S.mapUv),M.push(S.alphaMapUv),M.push(S.lightMapUv),M.push(S.aoMapUv),M.push(S.bumpMapUv),M.push(S.normalMapUv),M.push(S.displacementMapUv),M.push(S.emissiveMapUv),M.push(S.metalnessMapUv),M.push(S.roughnessMapUv),M.push(S.anisotropyMapUv),M.push(S.clearcoatMapUv),M.push(S.clearcoatNormalMapUv),M.push(S.clearcoatRoughnessMapUv),M.push(S.iridescenceMapUv),M.push(S.iridescenceThicknessMapUv),M.push(S.sheenColorMapUv),M.push(S.sheenRoughnessMapUv),M.push(S.specularMapUv),M.push(S.specularColorMapUv),M.push(S.specularIntensityMapUv),M.push(S.transmissionMapUv),M.push(S.thicknessMapUv),M.push(S.combine),M.push(S.fogExp2),M.push(S.sizeAttenuation),M.push(S.morphTargetsCount),M.push(S.morphAttributeCount),M.push(S.numDirLights),M.push(S.numPointLights),M.push(S.numSpotLights),M.push(S.numSpotLightMaps),M.push(S.numHemiLights),M.push(S.numRectAreaLights),M.push(S.numDirLightShadows),M.push(S.numPointLightShadows),M.push(S.numSpotLightShadows),M.push(S.numSpotLightShadowsWithMaps),M.push(S.numLightProbes),M.push(S.shadowMapType),M.push(S.toneMapping),M.push(S.numClippingPlanes),M.push(S.numClipIntersection),M.push(S.depthPacking)}function y(M,S){a.disableAll(),S.supportsVertexTextures&&a.enable(0),S.instancing&&a.enable(1),S.instancingColor&&a.enable(2),S.instancingMorph&&a.enable(3),S.matcap&&a.enable(4),S.envMap&&a.enable(5),S.normalMapObjectSpace&&a.enable(6),S.normalMapTangentSpace&&a.enable(7),S.clearcoat&&a.enable(8),S.iridescence&&a.enable(9),S.alphaTest&&a.enable(10),S.vertexColors&&a.enable(11),S.vertexAlphas&&a.enable(12),S.vertexUv1s&&a.enable(13),S.vertexUv2s&&a.enable(14),S.vertexUv3s&&a.enable(15),S.vertexTangents&&a.enable(16),S.anisotropy&&a.enable(17),S.alphaHash&&a.enable(18),S.batching&&a.enable(19),S.dispersion&&a.enable(20),S.batchingColor&&a.enable(21),M.push(a.mask),a.disableAll(),S.fog&&a.enable(0),S.useFog&&a.enable(1),S.flatShading&&a.enable(2),S.logarithmicDepthBuffer&&a.enable(3),S.reverseDepthBuffer&&a.enable(4),S.skinning&&a.enable(5),S.morphTargets&&a.enable(6),S.morphNormals&&a.enable(7),S.morphColors&&a.enable(8),S.premultipliedAlpha&&a.enable(9),S.shadowMapEnabled&&a.enable(10),S.doubleSided&&a.enable(11),S.flipSided&&a.enable(12),S.useDepthPacking&&a.enable(13),S.dithering&&a.enable(14),S.transmission&&a.enable(15),S.sheen&&a.enable(16),S.opaque&&a.enable(17),S.pointsUvs&&a.enable(18),S.decodeVideoTexture&&a.enable(19),S.decodeVideoTextureEmissive&&a.enable(20),S.alphaToCoverage&&a.enable(21),M.push(a.mask)}function x(M){const S=_[M.type];let R;if(S){const D=jn[S];R=Gv.clone(D.uniforms)}else R=M.uniforms;return R}function E(M,S){let R;for(let D=0,P=u.length;D<P;D++){const U=u[D];if(U.cacheKey===S){R=U,++R.usedTimes;break}}return R===void 0&&(R=new nb(r,S,M,s),u.push(R)),R}function b(M){if(--M.usedTimes===0){const S=u.indexOf(M);u[S]=u[u.length-1],u.pop(),M.destroy()}}function T(M){l.remove(M)}function w(){l.dispose()}return{getParameters:m,getProgramCacheKey:p,getUniforms:x,acquireProgram:E,releaseProgram:b,releaseShaderCache:T,programs:u,dispose:w}}function ab(){let r=new WeakMap;function e(o){return r.has(o)}function t(o){let a=r.get(o);return a===void 0&&(a={},r.set(o,a)),a}function n(o){r.delete(o)}function i(o,a,l){r.get(o)[a]=l}function s(){r=new WeakMap}return{has:e,get:t,remove:n,update:i,dispose:s}}function lb(r,e){return r.groupOrder!==e.groupOrder?r.groupOrder-e.groupOrder:r.renderOrder!==e.renderOrder?r.renderOrder-e.renderOrder:r.material.id!==e.material.id?r.material.id-e.material.id:r.z!==e.z?r.z-e.z:r.id-e.id}function yf(r,e){return r.groupOrder!==e.groupOrder?r.groupOrder-e.groupOrder:r.renderOrder!==e.renderOrder?r.renderOrder-e.renderOrder:r.z!==e.z?e.z-r.z:r.id-e.id}function Sf(){const r=[];let e=0;const t=[],n=[],i=[];function s(){e=0,t.length=0,n.length=0,i.length=0}function o(h,d,f,_,g,m){let p=r[e];return p===void 0?(p={id:h.id,object:h,geometry:d,material:f,groupOrder:_,renderOrder:h.renderOrder,z:g,group:m},r[e]=p):(p.id=h.id,p.object=h,p.geometry=d,p.material=f,p.groupOrder=_,p.renderOrder=h.renderOrder,p.z=g,p.group=m),e++,p}function a(h,d,f,_,g,m){const p=o(h,d,f,_,g,m);f.transmission>0?n.push(p):f.transparent===!0?i.push(p):t.push(p)}function l(h,d,f,_,g,m){const p=o(h,d,f,_,g,m);f.transmission>0?n.unshift(p):f.transparent===!0?i.unshift(p):t.unshift(p)}function c(h,d){t.length>1&&t.sort(h||lb),n.length>1&&n.sort(d||yf),i.length>1&&i.sort(d||yf)}function u(){for(let h=e,d=r.length;h<d;h++){const f=r[h];if(f.id===null)break;f.id=null,f.object=null,f.geometry=null,f.material=null,f.group=null}}return{opaque:t,transmissive:n,transparent:i,init:s,push:a,unshift:l,finish:u,sort:c}}function cb(){let r=new WeakMap;function e(n,i){const s=r.get(n);let o;return s===void 0?(o=new Sf,r.set(n,[o])):i>=s.length?(o=new Sf,s.push(o)):o=s[i],o}function t(){r=new WeakMap}return{get:e,dispose:t}}function ub(){const r={};return{get:function(e){if(r[e.id]!==void 0)return r[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new N,color:new Ce};break;case"SpotLight":t={position:new N,direction:new N,color:new Ce,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new N,color:new Ce,distance:0,decay:0};break;case"HemisphereLight":t={direction:new N,skyColor:new Ce,groundColor:new Ce};break;case"RectAreaLight":t={color:new Ce,position:new N,halfWidth:new N,halfHeight:new N};break}return r[e.id]=t,t}}}function hb(){const r={};return{get:function(e){if(r[e.id]!==void 0)return r[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ke};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ke};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ke,shadowCameraNear:1,shadowCameraFar:1e3};break}return r[e.id]=t,t}}}let db=0;function fb(r,e){return(e.castShadow?2:0)-(r.castShadow?2:0)+(e.map?1:0)-(r.map?1:0)}function pb(r){const e=new ub,t=hb(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new N);const i=new N,s=new ze,o=new ze;function a(c){let u=0,h=0,d=0;for(let M=0;M<9;M++)n.probe[M].set(0,0,0);let f=0,_=0,g=0,m=0,p=0,v=0,y=0,x=0,E=0,b=0,T=0;c.sort(fb);for(let M=0,S=c.length;M<S;M++){const R=c[M],D=R.color,P=R.intensity,U=R.distance,k=R.shadow&&R.shadow.map?R.shadow.map.texture:null;if(R.isAmbientLight)u+=D.r*P,h+=D.g*P,d+=D.b*P;else if(R.isLightProbe){for(let z=0;z<9;z++)n.probe[z].addScaledVector(R.sh.coefficients[z],P);T++}else if(R.isDirectionalLight){const z=e.get(R);if(z.color.copy(R.color).multiplyScalar(R.intensity),R.castShadow){const X=R.shadow,W=t.get(R);W.shadowIntensity=X.intensity,W.shadowBias=X.bias,W.shadowNormalBias=X.normalBias,W.shadowRadius=X.radius,W.shadowMapSize=X.mapSize,n.directionalShadow[f]=W,n.directionalShadowMap[f]=k,n.directionalShadowMatrix[f]=R.shadow.matrix,v++}n.directional[f]=z,f++}else if(R.isSpotLight){const z=e.get(R);z.position.setFromMatrixPosition(R.matrixWorld),z.color.copy(D).multiplyScalar(P),z.distance=U,z.coneCos=Math.cos(R.angle),z.penumbraCos=Math.cos(R.angle*(1-R.penumbra)),z.decay=R.decay,n.spot[g]=z;const X=R.shadow;if(R.map&&(n.spotLightMap[E]=R.map,E++,X.updateMatrices(R),R.castShadow&&b++),n.spotLightMatrix[g]=X.matrix,R.castShadow){const W=t.get(R);W.shadowIntensity=X.intensity,W.shadowBias=X.bias,W.shadowNormalBias=X.normalBias,W.shadowRadius=X.radius,W.shadowMapSize=X.mapSize,n.spotShadow[g]=W,n.spotShadowMap[g]=k,x++}g++}else if(R.isRectAreaLight){const z=e.get(R);z.color.copy(D).multiplyScalar(P),z.halfWidth.set(R.width*.5,0,0),z.halfHeight.set(0,R.height*.5,0),n.rectArea[m]=z,m++}else if(R.isPointLight){const z=e.get(R);if(z.color.copy(R.color).multiplyScalar(R.intensity),z.distance=R.distance,z.decay=R.decay,R.castShadow){const X=R.shadow,W=t.get(R);W.shadowIntensity=X.intensity,W.shadowBias=X.bias,W.shadowNormalBias=X.normalBias,W.shadowRadius=X.radius,W.shadowMapSize=X.mapSize,W.shadowCameraNear=X.camera.near,W.shadowCameraFar=X.camera.far,n.pointShadow[_]=W,n.pointShadowMap[_]=k,n.pointShadowMatrix[_]=R.shadow.matrix,y++}n.point[_]=z,_++}else if(R.isHemisphereLight){const z=e.get(R);z.skyColor.copy(R.color).multiplyScalar(P),z.groundColor.copy(R.groundColor).multiplyScalar(P),n.hemi[p]=z,p++}}m>0&&(r.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=he.LTC_FLOAT_1,n.rectAreaLTC2=he.LTC_FLOAT_2):(n.rectAreaLTC1=he.LTC_HALF_1,n.rectAreaLTC2=he.LTC_HALF_2)),n.ambient[0]=u,n.ambient[1]=h,n.ambient[2]=d;const w=n.hash;(w.directionalLength!==f||w.pointLength!==_||w.spotLength!==g||w.rectAreaLength!==m||w.hemiLength!==p||w.numDirectionalShadows!==v||w.numPointShadows!==y||w.numSpotShadows!==x||w.numSpotMaps!==E||w.numLightProbes!==T)&&(n.directional.length=f,n.spot.length=g,n.rectArea.length=m,n.point.length=_,n.hemi.length=p,n.directionalShadow.length=v,n.directionalShadowMap.length=v,n.pointShadow.length=y,n.pointShadowMap.length=y,n.spotShadow.length=x,n.spotShadowMap.length=x,n.directionalShadowMatrix.length=v,n.pointShadowMatrix.length=y,n.spotLightMatrix.length=x+E-b,n.spotLightMap.length=E,n.numSpotLightShadowsWithMaps=b,n.numLightProbes=T,w.directionalLength=f,w.pointLength=_,w.spotLength=g,w.rectAreaLength=m,w.hemiLength=p,w.numDirectionalShadows=v,w.numPointShadows=y,w.numSpotShadows=x,w.numSpotMaps=E,w.numLightProbes=T,n.version=db++)}function l(c,u){let h=0,d=0,f=0,_=0,g=0;const m=u.matrixWorldInverse;for(let p=0,v=c.length;p<v;p++){const y=c[p];if(y.isDirectionalLight){const x=n.directional[h];x.direction.setFromMatrixPosition(y.matrixWorld),i.setFromMatrixPosition(y.target.matrixWorld),x.direction.sub(i),x.direction.transformDirection(m),h++}else if(y.isSpotLight){const x=n.spot[f];x.position.setFromMatrixPosition(y.matrixWorld),x.position.applyMatrix4(m),x.direction.setFromMatrixPosition(y.matrixWorld),i.setFromMatrixPosition(y.target.matrixWorld),x.direction.sub(i),x.direction.transformDirection(m),f++}else if(y.isRectAreaLight){const x=n.rectArea[_];x.position.setFromMatrixPosition(y.matrixWorld),x.position.applyMatrix4(m),o.identity(),s.copy(y.matrixWorld),s.premultiply(m),o.extractRotation(s),x.halfWidth.set(y.width*.5,0,0),x.halfHeight.set(0,y.height*.5,0),x.halfWidth.applyMatrix4(o),x.halfHeight.applyMatrix4(o),_++}else if(y.isPointLight){const x=n.point[d];x.position.setFromMatrixPosition(y.matrixWorld),x.position.applyMatrix4(m),d++}else if(y.isHemisphereLight){const x=n.hemi[g];x.direction.setFromMatrixPosition(y.matrixWorld),x.direction.transformDirection(m),g++}}}return{setup:a,setupView:l,state:n}}function Mf(r){const e=new pb(r),t=[],n=[];function i(u){c.camera=u,t.length=0,n.length=0}function s(u){t.push(u)}function o(u){n.push(u)}function a(){e.setup(t)}function l(u){e.setupView(t,u)}const c={lightsArray:t,shadowsArray:n,camera:null,lights:e,transmissionRenderTarget:{}};return{init:i,state:c,setupLights:a,setupLightsView:l,pushLight:s,pushShadow:o}}function mb(r){let e=new WeakMap;function t(i,s=0){const o=e.get(i);let a;return o===void 0?(a=new Mf(r),e.set(i,[a])):s>=o.length?(a=new Mf(r),o.push(a)):a=o[s],a}function n(){e=new WeakMap}return{get:t,dispose:n}}class _b extends ii{static get type(){return"MeshDepthMaterial"}constructor(e){super(),this.isMeshDepthMaterial=!0,this.depthPacking=K0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class gb extends ii{static get type(){return"MeshDistanceMaterial"}constructor(e){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}const vb=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,xb=`uniform sampler2D shadow_pass;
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
}`;function yb(r,e,t){let n=new Mh;const i=new ke,s=new ke,o=new nt,a=new _b({depthPacking:j0}),l=new gb,c={},u=t.maxTextureSize,h={[Ri]:kt,[kt]:Ri,[Hn]:Hn},d=new Zt({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ke},radius:{value:4}},vertexShader:vb,fragmentShader:xb}),f=d.clone();f.defines.HORIZONTAL_PASS=1;const _=new tn;_.setAttribute("position",new Nt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const g=new Ct(_,d),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Mm;let p=this.type;this.render=function(b,T,w){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||b.length===0)return;const M=r.getRenderTarget(),S=r.getActiveCubeFace(),R=r.getActiveMipmapLevel(),D=r.state;D.setBlending(Qi),D.buffers.color.setClear(1,1,1,1),D.buffers.depth.setTest(!0),D.setScissorTest(!1);const P=p!==gi&&this.type===gi,U=p===gi&&this.type!==gi;for(let k=0,z=b.length;k<z;k++){const X=b[k],W=X.shadow;if(W===void 0){console.warn("THREE.WebGLShadowMap:",X,"has no shadow.");continue}if(W.autoUpdate===!1&&W.needsUpdate===!1)continue;i.copy(W.mapSize);const te=W.getFrameExtents();if(i.multiply(te),s.copy(W.mapSize),(i.x>u||i.y>u)&&(i.x>u&&(s.x=Math.floor(u/te.x),i.x=s.x*te.x,W.mapSize.x=s.x),i.y>u&&(s.y=Math.floor(u/te.y),i.y=s.y*te.y,W.mapSize.y=s.y)),W.map===null||P===!0||U===!0){const re=this.type!==gi?{minFilter:Qt,magFilter:Qt}:{};W.map!==null&&W.map.dispose(),W.map=new kr(i.x,i.y,re),W.map.texture.name=X.name+".shadowMap",W.camera.updateProjectionMatrix()}r.setRenderTarget(W.map),r.clear();const ie=W.getViewportCount();for(let re=0;re<ie;re++){const ae=W.getViewport(re);o.set(s.x*ae.x,s.y*ae.y,s.x*ae.z,s.y*ae.w),D.viewport(o),W.updateMatrices(X,re),n=W.getFrustum(),x(T,w,W.camera,X,this.type)}W.isPointLightShadow!==!0&&this.type===gi&&v(W,w),W.needsUpdate=!1}p=this.type,m.needsUpdate=!1,r.setRenderTarget(M,S,R)};function v(b,T){const w=e.update(g);d.defines.VSM_SAMPLES!==b.blurSamples&&(d.defines.VSM_SAMPLES=b.blurSamples,f.defines.VSM_SAMPLES=b.blurSamples,d.needsUpdate=!0,f.needsUpdate=!0),b.mapPass===null&&(b.mapPass=new kr(i.x,i.y)),d.uniforms.shadow_pass.value=b.map.texture,d.uniforms.resolution.value=b.mapSize,d.uniforms.radius.value=b.radius,r.setRenderTarget(b.mapPass),r.clear(),r.renderBufferDirect(T,null,w,d,g,null),f.uniforms.shadow_pass.value=b.mapPass.texture,f.uniforms.resolution.value=b.mapSize,f.uniforms.radius.value=b.radius,r.setRenderTarget(b.map),r.clear(),r.renderBufferDirect(T,null,w,f,g,null)}function y(b,T,w,M){let S=null;const R=w.isPointLight===!0?b.customDistanceMaterial:b.customDepthMaterial;if(R!==void 0)S=R;else if(S=w.isPointLight===!0?l:a,r.localClippingEnabled&&T.clipShadows===!0&&Array.isArray(T.clippingPlanes)&&T.clippingPlanes.length!==0||T.displacementMap&&T.displacementScale!==0||T.alphaMap&&T.alphaTest>0||T.map&&T.alphaTest>0){const D=S.uuid,P=T.uuid;let U=c[D];U===void 0&&(U={},c[D]=U);let k=U[P];k===void 0&&(k=S.clone(),U[P]=k,T.addEventListener("dispose",E)),S=k}if(S.visible=T.visible,S.wireframe=T.wireframe,M===gi?S.side=T.shadowSide!==null?T.shadowSide:T.side:S.side=T.shadowSide!==null?T.shadowSide:h[T.side],S.alphaMap=T.alphaMap,S.alphaTest=T.alphaTest,S.map=T.map,S.clipShadows=T.clipShadows,S.clippingPlanes=T.clippingPlanes,S.clipIntersection=T.clipIntersection,S.displacementMap=T.displacementMap,S.displacementScale=T.displacementScale,S.displacementBias=T.displacementBias,S.wireframeLinewidth=T.wireframeLinewidth,S.linewidth=T.linewidth,w.isPointLight===!0&&S.isMeshDistanceMaterial===!0){const D=r.properties.get(S);D.light=w}return S}function x(b,T,w,M,S){if(b.visible===!1)return;if(b.layers.test(T.layers)&&(b.isMesh||b.isLine||b.isPoints)&&(b.castShadow||b.receiveShadow&&S===gi)&&(!b.frustumCulled||n.intersectsObject(b))){b.modelViewMatrix.multiplyMatrices(w.matrixWorldInverse,b.matrixWorld);const P=e.update(b),U=b.material;if(Array.isArray(U)){const k=P.groups;for(let z=0,X=k.length;z<X;z++){const W=k[z],te=U[W.materialIndex];if(te&&te.visible){const ie=y(b,te,M,S);b.onBeforeShadow(r,b,T,w,P,ie,W),r.renderBufferDirect(w,null,P,ie,b,W),b.onAfterShadow(r,b,T,w,P,ie,W)}}}else if(U.visible){const k=y(b,U,M,S);b.onBeforeShadow(r,b,T,w,P,k,null),r.renderBufferDirect(w,null,P,k,b,null),b.onAfterShadow(r,b,T,w,P,k,null)}}const D=b.children;for(let P=0,U=D.length;P<U;P++)x(D[P],T,w,M,S)}function E(b){b.target.removeEventListener("dispose",E);for(const w in c){const M=c[w],S=b.target.uuid;S in M&&(M[S].dispose(),delete M[S])}}}const Sb={[Jc]:Qc,[eu]:iu,[tu]:ru,[ws]:nu,[Qc]:Jc,[iu]:eu,[ru]:tu,[nu]:ws};function Mb(r,e){function t(){let O=!1;const fe=new nt;let J=null;const ne=new nt(0,0,0,0);return{setMask:function(_e){J!==_e&&!O&&(r.colorMask(_e,_e,_e,_e),J=_e)},setLocked:function(_e){O=_e},setClear:function(_e,pe,He,Mt,Vt){Vt===!0&&(_e*=Mt,pe*=Mt,He*=Mt),fe.set(_e,pe,He,Mt),ne.equals(fe)===!1&&(r.clearColor(_e,pe,He,Mt),ne.copy(fe))},reset:function(){O=!1,J=null,ne.set(-1,0,0,0)}}}function n(){let O=!1,fe=!1,J=null,ne=null,_e=null;return{setReversed:function(pe){if(fe!==pe){const He=e.get("EXT_clip_control");fe?He.clipControlEXT(He.LOWER_LEFT_EXT,He.ZERO_TO_ONE_EXT):He.clipControlEXT(He.LOWER_LEFT_EXT,He.NEGATIVE_ONE_TO_ONE_EXT);const Mt=_e;_e=null,this.setClear(Mt)}fe=pe},getReversed:function(){return fe},setTest:function(pe){pe?K(r.DEPTH_TEST):ce(r.DEPTH_TEST)},setMask:function(pe){J!==pe&&!O&&(r.depthMask(pe),J=pe)},setFunc:function(pe){if(fe&&(pe=Sb[pe]),ne!==pe){switch(pe){case Jc:r.depthFunc(r.NEVER);break;case Qc:r.depthFunc(r.ALWAYS);break;case eu:r.depthFunc(r.LESS);break;case ws:r.depthFunc(r.LEQUAL);break;case tu:r.depthFunc(r.EQUAL);break;case nu:r.depthFunc(r.GEQUAL);break;case iu:r.depthFunc(r.GREATER);break;case ru:r.depthFunc(r.NOTEQUAL);break;default:r.depthFunc(r.LEQUAL)}ne=pe}},setLocked:function(pe){O=pe},setClear:function(pe){_e!==pe&&(fe&&(pe=1-pe),r.clearDepth(pe),_e=pe)},reset:function(){O=!1,J=null,ne=null,_e=null,fe=!1}}}function i(){let O=!1,fe=null,J=null,ne=null,_e=null,pe=null,He=null,Mt=null,Vt=null;return{setTest:function(at){O||(at?K(r.STENCIL_TEST):ce(r.STENCIL_TEST))},setMask:function(at){fe!==at&&!O&&(r.stencilMask(at),fe=at)},setFunc:function(at,Fn,li){(J!==at||ne!==Fn||_e!==li)&&(r.stencilFunc(at,Fn,li),J=at,ne=Fn,_e=li)},setOp:function(at,Fn,li){(pe!==at||He!==Fn||Mt!==li)&&(r.stencilOp(at,Fn,li),pe=at,He=Fn,Mt=li)},setLocked:function(at){O=at},setClear:function(at){Vt!==at&&(r.clearStencil(at),Vt=at)},reset:function(){O=!1,fe=null,J=null,ne=null,_e=null,pe=null,He=null,Mt=null,Vt=null}}}const s=new t,o=new n,a=new i,l=new WeakMap,c=new WeakMap;let u={},h={},d=new WeakMap,f=[],_=null,g=!1,m=null,p=null,v=null,y=null,x=null,E=null,b=null,T=new Ce(0,0,0),w=0,M=!1,S=null,R=null,D=null,P=null,U=null;const k=r.getParameter(r.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let z=!1,X=0;const W=r.getParameter(r.VERSION);W.indexOf("WebGL")!==-1?(X=parseFloat(/^WebGL (\d)/.exec(W)[1]),z=X>=1):W.indexOf("OpenGL ES")!==-1&&(X=parseFloat(/^OpenGL ES (\d)/.exec(W)[1]),z=X>=2);let te=null,ie={};const re=r.getParameter(r.SCISSOR_BOX),ae=r.getParameter(r.VIEWPORT),q=new nt().fromArray(re),G=new nt().fromArray(ae);function Z(O,fe,J,ne){const _e=new Uint8Array(4),pe=r.createTexture();r.bindTexture(O,pe),r.texParameteri(O,r.TEXTURE_MIN_FILTER,r.NEAREST),r.texParameteri(O,r.TEXTURE_MAG_FILTER,r.NEAREST);for(let He=0;He<J;He++)O===r.TEXTURE_3D||O===r.TEXTURE_2D_ARRAY?r.texImage3D(fe,0,r.RGBA,1,1,ne,0,r.RGBA,r.UNSIGNED_BYTE,_e):r.texImage2D(fe+He,0,r.RGBA,1,1,0,r.RGBA,r.UNSIGNED_BYTE,_e);return pe}const le={};le[r.TEXTURE_2D]=Z(r.TEXTURE_2D,r.TEXTURE_2D,1),le[r.TEXTURE_CUBE_MAP]=Z(r.TEXTURE_CUBE_MAP,r.TEXTURE_CUBE_MAP_POSITIVE_X,6),le[r.TEXTURE_2D_ARRAY]=Z(r.TEXTURE_2D_ARRAY,r.TEXTURE_2D_ARRAY,1,1),le[r.TEXTURE_3D]=Z(r.TEXTURE_3D,r.TEXTURE_3D,1,1),s.setClear(0,0,0,1),o.setClear(1),a.setClear(0),K(r.DEPTH_TEST),o.setFunc(ws),Le(!1),xe(Ed),K(r.CULL_FACE),B(Qi);function K(O){u[O]!==!0&&(r.enable(O),u[O]=!0)}function ce(O){u[O]!==!1&&(r.disable(O),u[O]=!1)}function ge(O,fe){return h[O]!==fe?(r.bindFramebuffer(O,fe),h[O]=fe,O===r.DRAW_FRAMEBUFFER&&(h[r.FRAMEBUFFER]=fe),O===r.FRAMEBUFFER&&(h[r.DRAW_FRAMEBUFFER]=fe),!0):!1}function be(O,fe){let J=f,ne=!1;if(O){J=d.get(fe),J===void 0&&(J=[],d.set(fe,J));const _e=O.textures;if(J.length!==_e.length||J[0]!==r.COLOR_ATTACHMENT0){for(let pe=0,He=_e.length;pe<He;pe++)J[pe]=r.COLOR_ATTACHMENT0+pe;J.length=_e.length,ne=!0}}else J[0]!==r.BACK&&(J[0]=r.BACK,ne=!0);ne&&r.drawBuffers(J)}function Je(O){return _!==O?(r.useProgram(O),_=O,!0):!1}const Fe={[Ar]:r.FUNC_ADD,[v0]:r.FUNC_SUBTRACT,[x0]:r.FUNC_REVERSE_SUBTRACT};Fe[y0]=r.MIN,Fe[S0]=r.MAX;const tt={[M0]:r.ZERO,[b0]:r.ONE,[E0]:r.SRC_COLOR,[Kc]:r.SRC_ALPHA,[P0]:r.SRC_ALPHA_SATURATE,[R0]:r.DST_COLOR,[A0]:r.DST_ALPHA,[T0]:r.ONE_MINUS_SRC_COLOR,[jc]:r.ONE_MINUS_SRC_ALPHA,[C0]:r.ONE_MINUS_DST_COLOR,[w0]:r.ONE_MINUS_DST_ALPHA,[L0]:r.CONSTANT_COLOR,[I0]:r.ONE_MINUS_CONSTANT_COLOR,[D0]:r.CONSTANT_ALPHA,[N0]:r.ONE_MINUS_CONSTANT_ALPHA};function B(O,fe,J,ne,_e,pe,He,Mt,Vt,at){if(O===Qi){g===!0&&(ce(r.BLEND),g=!1);return}if(g===!1&&(K(r.BLEND),g=!0),O!==g0){if(O!==m||at!==M){if((p!==Ar||x!==Ar)&&(r.blendEquation(r.FUNC_ADD),p=Ar,x=Ar),at)switch(O){case er:r.blendFuncSeparate(r.ONE,r.ONE_MINUS_SRC_ALPHA,r.ONE,r.ONE_MINUS_SRC_ALPHA);break;case Td:r.blendFunc(r.ONE,r.ONE);break;case Ad:r.blendFuncSeparate(r.ZERO,r.ONE_MINUS_SRC_COLOR,r.ZERO,r.ONE);break;case wd:r.blendFuncSeparate(r.ZERO,r.SRC_COLOR,r.ZERO,r.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",O);break}else switch(O){case er:r.blendFuncSeparate(r.SRC_ALPHA,r.ONE_MINUS_SRC_ALPHA,r.ONE,r.ONE_MINUS_SRC_ALPHA);break;case Td:r.blendFunc(r.SRC_ALPHA,r.ONE);break;case Ad:r.blendFuncSeparate(r.ZERO,r.ONE_MINUS_SRC_COLOR,r.ZERO,r.ONE);break;case wd:r.blendFunc(r.ZERO,r.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",O);break}v=null,y=null,E=null,b=null,T.set(0,0,0),w=0,m=O,M=at}return}_e=_e||fe,pe=pe||J,He=He||ne,(fe!==p||_e!==x)&&(r.blendEquationSeparate(Fe[fe],Fe[_e]),p=fe,x=_e),(J!==v||ne!==y||pe!==E||He!==b)&&(r.blendFuncSeparate(tt[J],tt[ne],tt[pe],tt[He]),v=J,y=ne,E=pe,b=He),(Mt.equals(T)===!1||Vt!==w)&&(r.blendColor(Mt.r,Mt.g,Mt.b,Vt),T.copy(Mt),w=Vt),m=O,M=!1}function $e(O,fe){O.side===Hn?ce(r.CULL_FACE):K(r.CULL_FACE);let J=O.side===kt;fe&&(J=!J),Le(J),O.blending===er&&O.transparent===!1?B(Qi):B(O.blending,O.blendEquation,O.blendSrc,O.blendDst,O.blendEquationAlpha,O.blendSrcAlpha,O.blendDstAlpha,O.blendColor,O.blendAlpha,O.premultipliedAlpha),o.setFunc(O.depthFunc),o.setTest(O.depthTest),o.setMask(O.depthWrite),s.setMask(O.colorWrite);const ne=O.stencilWrite;a.setTest(ne),ne&&(a.setMask(O.stencilWriteMask),a.setFunc(O.stencilFunc,O.stencilRef,O.stencilFuncMask),a.setOp(O.stencilFail,O.stencilZFail,O.stencilZPass)),Ne(O.polygonOffset,O.polygonOffsetFactor,O.polygonOffsetUnits),O.alphaToCoverage===!0?K(r.SAMPLE_ALPHA_TO_COVERAGE):ce(r.SAMPLE_ALPHA_TO_COVERAGE)}function Le(O){S!==O&&(O?r.frontFace(r.CW):r.frontFace(r.CCW),S=O)}function xe(O){O!==p0?(K(r.CULL_FACE),O!==R&&(O===Ed?r.cullFace(r.BACK):O===m0?r.cullFace(r.FRONT):r.cullFace(r.FRONT_AND_BACK))):ce(r.CULL_FACE),R=O}function de(O){O!==D&&(z&&r.lineWidth(O),D=O)}function Ne(O,fe,J){O?(K(r.POLYGON_OFFSET_FILL),(P!==fe||U!==J)&&(r.polygonOffset(fe,J),P=fe,U=J)):ce(r.POLYGON_OFFSET_FILL)}function Ee(O){O?K(r.SCISSOR_TEST):ce(r.SCISSOR_TEST)}function L(O){O===void 0&&(O=r.TEXTURE0+k-1),te!==O&&(r.activeTexture(O),te=O)}function A(O,fe,J){J===void 0&&(te===null?J=r.TEXTURE0+k-1:J=te);let ne=ie[J];ne===void 0&&(ne={type:void 0,texture:void 0},ie[J]=ne),(ne.type!==O||ne.texture!==fe)&&(te!==J&&(r.activeTexture(J),te=J),r.bindTexture(O,fe||le[O]),ne.type=O,ne.texture=fe)}function F(){const O=ie[te];O!==void 0&&O.type!==void 0&&(r.bindTexture(O.type,null),O.type=void 0,O.texture=void 0)}function j(){try{r.compressedTexImage2D.apply(r,arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function ee(){try{r.compressedTexImage3D.apply(r,arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function Q(){try{r.texSubImage2D.apply(r,arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function ye(){try{r.texSubImage3D.apply(r,arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function ue(){try{r.compressedTexSubImage2D.apply(r,arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function ve(){try{r.compressedTexSubImage3D.apply(r,arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function Qe(){try{r.texStorage2D.apply(r,arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function se(){try{r.texStorage3D.apply(r,arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function Se(){try{r.texImage2D.apply(r,arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function Ie(){try{r.texImage3D.apply(r,arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function De(O){q.equals(O)===!1&&(r.scissor(O.x,O.y,O.z,O.w),q.copy(O))}function Me(O){G.equals(O)===!1&&(r.viewport(O.x,O.y,O.z,O.w),G.copy(O))}function je(O,fe){let J=c.get(fe);J===void 0&&(J=new WeakMap,c.set(fe,J));let ne=J.get(O);ne===void 0&&(ne=r.getUniformBlockIndex(fe,O.name),J.set(O,ne))}function We(O,fe){const ne=c.get(fe).get(O);l.get(fe)!==ne&&(r.uniformBlockBinding(fe,ne,O.__bindingPointIndex),l.set(fe,ne))}function dt(){r.disable(r.BLEND),r.disable(r.CULL_FACE),r.disable(r.DEPTH_TEST),r.disable(r.POLYGON_OFFSET_FILL),r.disable(r.SCISSOR_TEST),r.disable(r.STENCIL_TEST),r.disable(r.SAMPLE_ALPHA_TO_COVERAGE),r.blendEquation(r.FUNC_ADD),r.blendFunc(r.ONE,r.ZERO),r.blendFuncSeparate(r.ONE,r.ZERO,r.ONE,r.ZERO),r.blendColor(0,0,0,0),r.colorMask(!0,!0,!0,!0),r.clearColor(0,0,0,0),r.depthMask(!0),r.depthFunc(r.LESS),o.setReversed(!1),r.clearDepth(1),r.stencilMask(4294967295),r.stencilFunc(r.ALWAYS,0,4294967295),r.stencilOp(r.KEEP,r.KEEP,r.KEEP),r.clearStencil(0),r.cullFace(r.BACK),r.frontFace(r.CCW),r.polygonOffset(0,0),r.activeTexture(r.TEXTURE0),r.bindFramebuffer(r.FRAMEBUFFER,null),r.bindFramebuffer(r.DRAW_FRAMEBUFFER,null),r.bindFramebuffer(r.READ_FRAMEBUFFER,null),r.useProgram(null),r.lineWidth(1),r.scissor(0,0,r.canvas.width,r.canvas.height),r.viewport(0,0,r.canvas.width,r.canvas.height),u={},te=null,ie={},h={},d=new WeakMap,f=[],_=null,g=!1,m=null,p=null,v=null,y=null,x=null,E=null,b=null,T=new Ce(0,0,0),w=0,M=!1,S=null,R=null,D=null,P=null,U=null,q.set(0,0,r.canvas.width,r.canvas.height),G.set(0,0,r.canvas.width,r.canvas.height),s.reset(),o.reset(),a.reset()}return{buffers:{color:s,depth:o,stencil:a},enable:K,disable:ce,bindFramebuffer:ge,drawBuffers:be,useProgram:Je,setBlending:B,setMaterial:$e,setFlipSided:Le,setCullFace:xe,setLineWidth:de,setPolygonOffset:Ne,setScissorTest:Ee,activeTexture:L,bindTexture:A,unbindTexture:F,compressedTexImage2D:j,compressedTexImage3D:ee,texImage2D:Se,texImage3D:Ie,updateUBOMapping:je,uniformBlockBinding:We,texStorage2D:Qe,texStorage3D:se,texSubImage2D:Q,texSubImage3D:ye,compressedTexSubImage2D:ue,compressedTexSubImage3D:ve,scissor:De,viewport:Me,reset:dt}}function bf(r,e,t,n){const i=bb(n);switch(t){case Cm:return r*e;case Lm:return r*e;case Im:return r*e*2;case mh:return r*e/i.components*i.byteLength;case _h:return r*e/i.components*i.byteLength;case Dm:return r*e*2/i.components*i.byteLength;case gh:return r*e*2/i.components*i.byteLength;case Pm:return r*e*3/i.components*i.byteLength;case In:return r*e*4/i.components*i.byteLength;case vh:return r*e*4/i.components*i.byteLength;case Va:case Ga:return Math.floor((r+3)/4)*Math.floor((e+3)/4)*8;case Wa:case Xa:return Math.floor((r+3)/4)*Math.floor((e+3)/4)*16;case lu:case uu:return Math.max(r,16)*Math.max(e,8)/4;case au:case cu:return Math.max(r,8)*Math.max(e,8)/2;case hu:case du:return Math.floor((r+3)/4)*Math.floor((e+3)/4)*8;case fu:return Math.floor((r+3)/4)*Math.floor((e+3)/4)*16;case pu:return Math.floor((r+3)/4)*Math.floor((e+3)/4)*16;case mu:return Math.floor((r+4)/5)*Math.floor((e+3)/4)*16;case _u:return Math.floor((r+4)/5)*Math.floor((e+4)/5)*16;case gu:return Math.floor((r+5)/6)*Math.floor((e+4)/5)*16;case vu:return Math.floor((r+5)/6)*Math.floor((e+5)/6)*16;case xu:return Math.floor((r+7)/8)*Math.floor((e+4)/5)*16;case yu:return Math.floor((r+7)/8)*Math.floor((e+5)/6)*16;case Su:return Math.floor((r+7)/8)*Math.floor((e+7)/8)*16;case Mu:return Math.floor((r+9)/10)*Math.floor((e+4)/5)*16;case bu:return Math.floor((r+9)/10)*Math.floor((e+5)/6)*16;case Eu:return Math.floor((r+9)/10)*Math.floor((e+7)/8)*16;case Tu:return Math.floor((r+9)/10)*Math.floor((e+9)/10)*16;case Au:return Math.floor((r+11)/12)*Math.floor((e+9)/10)*16;case wu:return Math.floor((r+11)/12)*Math.floor((e+11)/12)*16;case qa:case Ru:case Cu:return Math.ceil(r/4)*Math.ceil(e/4)*16;case Nm:case Pu:return Math.ceil(r/4)*Math.ceil(e/4)*8;case Lu:case Iu:return Math.ceil(r/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function bb(r){switch(r){case Ci:case Am:return{byteLength:1,components:1};case To:case wm:case zo:return{byteLength:2,components:1};case fh:case ph:return{byteLength:2,components:4};case Br:case dh:case Wn:return{byteLength:4,components:1};case Rm:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${r}.`)}function Eb(r,e,t,n,i,s,o){const a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new ke,u=new WeakMap;let h;const d=new WeakMap;let f=!1;try{f=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function _(L,A){return f?new OffscreenCanvas(L,A):Ro("canvas")}function g(L,A,F){let j=1;const ee=Ee(L);if((ee.width>F||ee.height>F)&&(j=F/Math.max(ee.width,ee.height)),j<1)if(typeof HTMLImageElement<"u"&&L instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&L instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&L instanceof ImageBitmap||typeof VideoFrame<"u"&&L instanceof VideoFrame){const Q=Math.floor(j*ee.width),ye=Math.floor(j*ee.height);h===void 0&&(h=_(Q,ye));const ue=A?_(Q,ye):h;return ue.width=Q,ue.height=ye,ue.getContext("2d").drawImage(L,0,0,Q,ye),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+ee.width+"x"+ee.height+") to ("+Q+"x"+ye+")."),ue}else return"data"in L&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+ee.width+"x"+ee.height+")."),L;return L}function m(L){return L.generateMipmaps}function p(L){r.generateMipmap(L)}function v(L){return L.isWebGLCubeRenderTarget?r.TEXTURE_CUBE_MAP:L.isWebGL3DRenderTarget?r.TEXTURE_3D:L.isWebGLArrayRenderTarget||L.isCompressedArrayTexture?r.TEXTURE_2D_ARRAY:r.TEXTURE_2D}function y(L,A,F,j,ee=!1){if(L!==null){if(r[L]!==void 0)return r[L];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+L+"'")}let Q=A;if(A===r.RED&&(F===r.FLOAT&&(Q=r.R32F),F===r.HALF_FLOAT&&(Q=r.R16F),F===r.UNSIGNED_BYTE&&(Q=r.R8)),A===r.RED_INTEGER&&(F===r.UNSIGNED_BYTE&&(Q=r.R8UI),F===r.UNSIGNED_SHORT&&(Q=r.R16UI),F===r.UNSIGNED_INT&&(Q=r.R32UI),F===r.BYTE&&(Q=r.R8I),F===r.SHORT&&(Q=r.R16I),F===r.INT&&(Q=r.R32I)),A===r.RG&&(F===r.FLOAT&&(Q=r.RG32F),F===r.HALF_FLOAT&&(Q=r.RG16F),F===r.UNSIGNED_BYTE&&(Q=r.RG8)),A===r.RG_INTEGER&&(F===r.UNSIGNED_BYTE&&(Q=r.RG8UI),F===r.UNSIGNED_SHORT&&(Q=r.RG16UI),F===r.UNSIGNED_INT&&(Q=r.RG32UI),F===r.BYTE&&(Q=r.RG8I),F===r.SHORT&&(Q=r.RG16I),F===r.INT&&(Q=r.RG32I)),A===r.RGB_INTEGER&&(F===r.UNSIGNED_BYTE&&(Q=r.RGB8UI),F===r.UNSIGNED_SHORT&&(Q=r.RGB16UI),F===r.UNSIGNED_INT&&(Q=r.RGB32UI),F===r.BYTE&&(Q=r.RGB8I),F===r.SHORT&&(Q=r.RGB16I),F===r.INT&&(Q=r.RGB32I)),A===r.RGBA_INTEGER&&(F===r.UNSIGNED_BYTE&&(Q=r.RGBA8UI),F===r.UNSIGNED_SHORT&&(Q=r.RGBA16UI),F===r.UNSIGNED_INT&&(Q=r.RGBA32UI),F===r.BYTE&&(Q=r.RGBA8I),F===r.SHORT&&(Q=r.RGBA16I),F===r.INT&&(Q=r.RGBA32I)),A===r.RGB&&F===r.UNSIGNED_INT_5_9_9_9_REV&&(Q=r.RGB9_E5),A===r.RGBA){const ye=ee?El:Ze.getTransfer(j);F===r.FLOAT&&(Q=r.RGBA32F),F===r.HALF_FLOAT&&(Q=r.RGBA16F),F===r.UNSIGNED_BYTE&&(Q=ye===ct?r.SRGB8_ALPHA8:r.RGBA8),F===r.UNSIGNED_SHORT_4_4_4_4&&(Q=r.RGBA4),F===r.UNSIGNED_SHORT_5_5_5_1&&(Q=r.RGB5_A1)}return(Q===r.R16F||Q===r.R32F||Q===r.RG16F||Q===r.RG32F||Q===r.RGBA16F||Q===r.RGBA32F)&&e.get("EXT_color_buffer_float"),Q}function x(L,A){let F;return L?A===null||A===Br||A===Ls?F=r.DEPTH24_STENCIL8:A===Wn?F=r.DEPTH32F_STENCIL8:A===To&&(F=r.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):A===null||A===Br||A===Ls?F=r.DEPTH_COMPONENT24:A===Wn?F=r.DEPTH_COMPONENT32F:A===To&&(F=r.DEPTH_COMPONENT16),F}function E(L,A){return m(L)===!0||L.isFramebufferTexture&&L.minFilter!==Qt&&L.minFilter!==xn?Math.log2(Math.max(A.width,A.height))+1:L.mipmaps!==void 0&&L.mipmaps.length>0?L.mipmaps.length:L.isCompressedTexture&&Array.isArray(L.image)?A.mipmaps.length:1}function b(L){const A=L.target;A.removeEventListener("dispose",b),w(A),A.isVideoTexture&&u.delete(A)}function T(L){const A=L.target;A.removeEventListener("dispose",T),S(A)}function w(L){const A=n.get(L);if(A.__webglInit===void 0)return;const F=L.source,j=d.get(F);if(j){const ee=j[A.__cacheKey];ee.usedTimes--,ee.usedTimes===0&&M(L),Object.keys(j).length===0&&d.delete(F)}n.remove(L)}function M(L){const A=n.get(L);r.deleteTexture(A.__webglTexture);const F=L.source,j=d.get(F);delete j[A.__cacheKey],o.memory.textures--}function S(L){const A=n.get(L);if(L.depthTexture&&(L.depthTexture.dispose(),n.remove(L.depthTexture)),L.isWebGLCubeRenderTarget)for(let j=0;j<6;j++){if(Array.isArray(A.__webglFramebuffer[j]))for(let ee=0;ee<A.__webglFramebuffer[j].length;ee++)r.deleteFramebuffer(A.__webglFramebuffer[j][ee]);else r.deleteFramebuffer(A.__webglFramebuffer[j]);A.__webglDepthbuffer&&r.deleteRenderbuffer(A.__webglDepthbuffer[j])}else{if(Array.isArray(A.__webglFramebuffer))for(let j=0;j<A.__webglFramebuffer.length;j++)r.deleteFramebuffer(A.__webglFramebuffer[j]);else r.deleteFramebuffer(A.__webglFramebuffer);if(A.__webglDepthbuffer&&r.deleteRenderbuffer(A.__webglDepthbuffer),A.__webglMultisampledFramebuffer&&r.deleteFramebuffer(A.__webglMultisampledFramebuffer),A.__webglColorRenderbuffer)for(let j=0;j<A.__webglColorRenderbuffer.length;j++)A.__webglColorRenderbuffer[j]&&r.deleteRenderbuffer(A.__webglColorRenderbuffer[j]);A.__webglDepthRenderbuffer&&r.deleteRenderbuffer(A.__webglDepthRenderbuffer)}const F=L.textures;for(let j=0,ee=F.length;j<ee;j++){const Q=n.get(F[j]);Q.__webglTexture&&(r.deleteTexture(Q.__webglTexture),o.memory.textures--),n.remove(F[j])}n.remove(L)}let R=0;function D(){R=0}function P(){const L=R;return L>=i.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+L+" texture units while this GPU supports only "+i.maxTextures),R+=1,L}function U(L){const A=[];return A.push(L.wrapS),A.push(L.wrapT),A.push(L.wrapR||0),A.push(L.magFilter),A.push(L.minFilter),A.push(L.anisotropy),A.push(L.internalFormat),A.push(L.format),A.push(L.type),A.push(L.generateMipmaps),A.push(L.premultiplyAlpha),A.push(L.flipY),A.push(L.unpackAlignment),A.push(L.colorSpace),A.join()}function k(L,A){const F=n.get(L);if(L.isVideoTexture&&de(L),L.isRenderTargetTexture===!1&&L.version>0&&F.__version!==L.version){const j=L.image;if(j===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(j.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{G(F,L,A);return}}t.bindTexture(r.TEXTURE_2D,F.__webglTexture,r.TEXTURE0+A)}function z(L,A){const F=n.get(L);if(L.version>0&&F.__version!==L.version){G(F,L,A);return}t.bindTexture(r.TEXTURE_2D_ARRAY,F.__webglTexture,r.TEXTURE0+A)}function X(L,A){const F=n.get(L);if(L.version>0&&F.__version!==L.version){G(F,L,A);return}t.bindTexture(r.TEXTURE_3D,F.__webglTexture,r.TEXTURE0+A)}function W(L,A){const F=n.get(L);if(L.version>0&&F.__version!==L.version){Z(F,L,A);return}t.bindTexture(r.TEXTURE_CUBE_MAP,F.__webglTexture,r.TEXTURE0+A)}const te={[Ps]:r.REPEAT,[Yi]:r.CLAMP_TO_EDGE,[ol]:r.MIRRORED_REPEAT},ie={[Qt]:r.NEAREST,[Tm]:r.NEAREST_MIPMAP_NEAREST,[uo]:r.NEAREST_MIPMAP_LINEAR,[xn]:r.LINEAR,[Ha]:r.LINEAR_MIPMAP_NEAREST,[Mi]:r.LINEAR_MIPMAP_LINEAR},re={[Q0]:r.NEVER,[sv]:r.ALWAYS,[ev]:r.LESS,[Om]:r.LEQUAL,[tv]:r.EQUAL,[rv]:r.GEQUAL,[nv]:r.GREATER,[iv]:r.NOTEQUAL};function ae(L,A){if(A.type===Wn&&e.has("OES_texture_float_linear")===!1&&(A.magFilter===xn||A.magFilter===Ha||A.magFilter===uo||A.magFilter===Mi||A.minFilter===xn||A.minFilter===Ha||A.minFilter===uo||A.minFilter===Mi)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),r.texParameteri(L,r.TEXTURE_WRAP_S,te[A.wrapS]),r.texParameteri(L,r.TEXTURE_WRAP_T,te[A.wrapT]),(L===r.TEXTURE_3D||L===r.TEXTURE_2D_ARRAY)&&r.texParameteri(L,r.TEXTURE_WRAP_R,te[A.wrapR]),r.texParameteri(L,r.TEXTURE_MAG_FILTER,ie[A.magFilter]),r.texParameteri(L,r.TEXTURE_MIN_FILTER,ie[A.minFilter]),A.compareFunction&&(r.texParameteri(L,r.TEXTURE_COMPARE_MODE,r.COMPARE_REF_TO_TEXTURE),r.texParameteri(L,r.TEXTURE_COMPARE_FUNC,re[A.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(A.magFilter===Qt||A.minFilter!==uo&&A.minFilter!==Mi||A.type===Wn&&e.has("OES_texture_float_linear")===!1)return;if(A.anisotropy>1||n.get(A).__currentAnisotropy){const F=e.get("EXT_texture_filter_anisotropic");r.texParameterf(L,F.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(A.anisotropy,i.getMaxAnisotropy())),n.get(A).__currentAnisotropy=A.anisotropy}}}function q(L,A){let F=!1;L.__webglInit===void 0&&(L.__webglInit=!0,A.addEventListener("dispose",b));const j=A.source;let ee=d.get(j);ee===void 0&&(ee={},d.set(j,ee));const Q=U(A);if(Q!==L.__cacheKey){ee[Q]===void 0&&(ee[Q]={texture:r.createTexture(),usedTimes:0},o.memory.textures++,F=!0),ee[Q].usedTimes++;const ye=ee[L.__cacheKey];ye!==void 0&&(ee[L.__cacheKey].usedTimes--,ye.usedTimes===0&&M(A)),L.__cacheKey=Q,L.__webglTexture=ee[Q].texture}return F}function G(L,A,F){let j=r.TEXTURE_2D;(A.isDataArrayTexture||A.isCompressedArrayTexture)&&(j=r.TEXTURE_2D_ARRAY),A.isData3DTexture&&(j=r.TEXTURE_3D);const ee=q(L,A),Q=A.source;t.bindTexture(j,L.__webglTexture,r.TEXTURE0+F);const ye=n.get(Q);if(Q.version!==ye.__version||ee===!0){t.activeTexture(r.TEXTURE0+F);const ue=Ze.getPrimaries(Ze.workingColorSpace),ve=A.colorSpace===Xi?null:Ze.getPrimaries(A.colorSpace),Qe=A.colorSpace===Xi||ue===ve?r.NONE:r.BROWSER_DEFAULT_WEBGL;r.pixelStorei(r.UNPACK_FLIP_Y_WEBGL,A.flipY),r.pixelStorei(r.UNPACK_PREMULTIPLY_ALPHA_WEBGL,A.premultiplyAlpha),r.pixelStorei(r.UNPACK_ALIGNMENT,A.unpackAlignment),r.pixelStorei(r.UNPACK_COLORSPACE_CONVERSION_WEBGL,Qe);let se=g(A.image,!1,i.maxTextureSize);se=Ne(A,se);const Se=s.convert(A.format,A.colorSpace),Ie=s.convert(A.type);let De=y(A.internalFormat,Se,Ie,A.colorSpace,A.isVideoTexture);ae(j,A);let Me;const je=A.mipmaps,We=A.isVideoTexture!==!0,dt=ye.__version===void 0||ee===!0,O=Q.dataReady,fe=E(A,se);if(A.isDepthTexture)De=x(A.format===Is,A.type),dt&&(We?t.texStorage2D(r.TEXTURE_2D,1,De,se.width,se.height):t.texImage2D(r.TEXTURE_2D,0,De,se.width,se.height,0,Se,Ie,null));else if(A.isDataTexture)if(je.length>0){We&&dt&&t.texStorage2D(r.TEXTURE_2D,fe,De,je[0].width,je[0].height);for(let J=0,ne=je.length;J<ne;J++)Me=je[J],We?O&&t.texSubImage2D(r.TEXTURE_2D,J,0,0,Me.width,Me.height,Se,Ie,Me.data):t.texImage2D(r.TEXTURE_2D,J,De,Me.width,Me.height,0,Se,Ie,Me.data);A.generateMipmaps=!1}else We?(dt&&t.texStorage2D(r.TEXTURE_2D,fe,De,se.width,se.height),O&&t.texSubImage2D(r.TEXTURE_2D,0,0,0,se.width,se.height,Se,Ie,se.data)):t.texImage2D(r.TEXTURE_2D,0,De,se.width,se.height,0,Se,Ie,se.data);else if(A.isCompressedTexture)if(A.isCompressedArrayTexture){We&&dt&&t.texStorage3D(r.TEXTURE_2D_ARRAY,fe,De,je[0].width,je[0].height,se.depth);for(let J=0,ne=je.length;J<ne;J++)if(Me=je[J],A.format!==In)if(Se!==null)if(We){if(O)if(A.layerUpdates.size>0){const _e=bf(Me.width,Me.height,A.format,A.type);for(const pe of A.layerUpdates){const He=Me.data.subarray(pe*_e/Me.data.BYTES_PER_ELEMENT,(pe+1)*_e/Me.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(r.TEXTURE_2D_ARRAY,J,0,0,pe,Me.width,Me.height,1,Se,He)}A.clearLayerUpdates()}else t.compressedTexSubImage3D(r.TEXTURE_2D_ARRAY,J,0,0,0,Me.width,Me.height,se.depth,Se,Me.data)}else t.compressedTexImage3D(r.TEXTURE_2D_ARRAY,J,De,Me.width,Me.height,se.depth,0,Me.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else We?O&&t.texSubImage3D(r.TEXTURE_2D_ARRAY,J,0,0,0,Me.width,Me.height,se.depth,Se,Ie,Me.data):t.texImage3D(r.TEXTURE_2D_ARRAY,J,De,Me.width,Me.height,se.depth,0,Se,Ie,Me.data)}else{We&&dt&&t.texStorage2D(r.TEXTURE_2D,fe,De,je[0].width,je[0].height);for(let J=0,ne=je.length;J<ne;J++)Me=je[J],A.format!==In?Se!==null?We?O&&t.compressedTexSubImage2D(r.TEXTURE_2D,J,0,0,Me.width,Me.height,Se,Me.data):t.compressedTexImage2D(r.TEXTURE_2D,J,De,Me.width,Me.height,0,Me.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):We?O&&t.texSubImage2D(r.TEXTURE_2D,J,0,0,Me.width,Me.height,Se,Ie,Me.data):t.texImage2D(r.TEXTURE_2D,J,De,Me.width,Me.height,0,Se,Ie,Me.data)}else if(A.isDataArrayTexture)if(We){if(dt&&t.texStorage3D(r.TEXTURE_2D_ARRAY,fe,De,se.width,se.height,se.depth),O)if(A.layerUpdates.size>0){const J=bf(se.width,se.height,A.format,A.type);for(const ne of A.layerUpdates){const _e=se.data.subarray(ne*J/se.data.BYTES_PER_ELEMENT,(ne+1)*J/se.data.BYTES_PER_ELEMENT);t.texSubImage3D(r.TEXTURE_2D_ARRAY,0,0,0,ne,se.width,se.height,1,Se,Ie,_e)}A.clearLayerUpdates()}else t.texSubImage3D(r.TEXTURE_2D_ARRAY,0,0,0,0,se.width,se.height,se.depth,Se,Ie,se.data)}else t.texImage3D(r.TEXTURE_2D_ARRAY,0,De,se.width,se.height,se.depth,0,Se,Ie,se.data);else if(A.isData3DTexture)We?(dt&&t.texStorage3D(r.TEXTURE_3D,fe,De,se.width,se.height,se.depth),O&&t.texSubImage3D(r.TEXTURE_3D,0,0,0,0,se.width,se.height,se.depth,Se,Ie,se.data)):t.texImage3D(r.TEXTURE_3D,0,De,se.width,se.height,se.depth,0,Se,Ie,se.data);else if(A.isFramebufferTexture){if(dt)if(We)t.texStorage2D(r.TEXTURE_2D,fe,De,se.width,se.height);else{let J=se.width,ne=se.height;for(let _e=0;_e<fe;_e++)t.texImage2D(r.TEXTURE_2D,_e,De,J,ne,0,Se,Ie,null),J>>=1,ne>>=1}}else if(je.length>0){if(We&&dt){const J=Ee(je[0]);t.texStorage2D(r.TEXTURE_2D,fe,De,J.width,J.height)}for(let J=0,ne=je.length;J<ne;J++)Me=je[J],We?O&&t.texSubImage2D(r.TEXTURE_2D,J,0,0,Se,Ie,Me):t.texImage2D(r.TEXTURE_2D,J,De,Se,Ie,Me);A.generateMipmaps=!1}else if(We){if(dt){const J=Ee(se);t.texStorage2D(r.TEXTURE_2D,fe,De,J.width,J.height)}O&&t.texSubImage2D(r.TEXTURE_2D,0,0,0,Se,Ie,se)}else t.texImage2D(r.TEXTURE_2D,0,De,Se,Ie,se);m(A)&&p(j),ye.__version=Q.version,A.onUpdate&&A.onUpdate(A)}L.__version=A.version}function Z(L,A,F){if(A.image.length!==6)return;const j=q(L,A),ee=A.source;t.bindTexture(r.TEXTURE_CUBE_MAP,L.__webglTexture,r.TEXTURE0+F);const Q=n.get(ee);if(ee.version!==Q.__version||j===!0){t.activeTexture(r.TEXTURE0+F);const ye=Ze.getPrimaries(Ze.workingColorSpace),ue=A.colorSpace===Xi?null:Ze.getPrimaries(A.colorSpace),ve=A.colorSpace===Xi||ye===ue?r.NONE:r.BROWSER_DEFAULT_WEBGL;r.pixelStorei(r.UNPACK_FLIP_Y_WEBGL,A.flipY),r.pixelStorei(r.UNPACK_PREMULTIPLY_ALPHA_WEBGL,A.premultiplyAlpha),r.pixelStorei(r.UNPACK_ALIGNMENT,A.unpackAlignment),r.pixelStorei(r.UNPACK_COLORSPACE_CONVERSION_WEBGL,ve);const Qe=A.isCompressedTexture||A.image[0].isCompressedTexture,se=A.image[0]&&A.image[0].isDataTexture,Se=[];for(let ne=0;ne<6;ne++)!Qe&&!se?Se[ne]=g(A.image[ne],!0,i.maxCubemapSize):Se[ne]=se?A.image[ne].image:A.image[ne],Se[ne]=Ne(A,Se[ne]);const Ie=Se[0],De=s.convert(A.format,A.colorSpace),Me=s.convert(A.type),je=y(A.internalFormat,De,Me,A.colorSpace),We=A.isVideoTexture!==!0,dt=Q.__version===void 0||j===!0,O=ee.dataReady;let fe=E(A,Ie);ae(r.TEXTURE_CUBE_MAP,A);let J;if(Qe){We&&dt&&t.texStorage2D(r.TEXTURE_CUBE_MAP,fe,je,Ie.width,Ie.height);for(let ne=0;ne<6;ne++){J=Se[ne].mipmaps;for(let _e=0;_e<J.length;_e++){const pe=J[_e];A.format!==In?De!==null?We?O&&t.compressedTexSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+ne,_e,0,0,pe.width,pe.height,De,pe.data):t.compressedTexImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+ne,_e,je,pe.width,pe.height,0,pe.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):We?O&&t.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+ne,_e,0,0,pe.width,pe.height,De,Me,pe.data):t.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+ne,_e,je,pe.width,pe.height,0,De,Me,pe.data)}}}else{if(J=A.mipmaps,We&&dt){J.length>0&&fe++;const ne=Ee(Se[0]);t.texStorage2D(r.TEXTURE_CUBE_MAP,fe,je,ne.width,ne.height)}for(let ne=0;ne<6;ne++)if(se){We?O&&t.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+ne,0,0,0,Se[ne].width,Se[ne].height,De,Me,Se[ne].data):t.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+ne,0,je,Se[ne].width,Se[ne].height,0,De,Me,Se[ne].data);for(let _e=0;_e<J.length;_e++){const He=J[_e].image[ne].image;We?O&&t.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+ne,_e+1,0,0,He.width,He.height,De,Me,He.data):t.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+ne,_e+1,je,He.width,He.height,0,De,Me,He.data)}}else{We?O&&t.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+ne,0,0,0,De,Me,Se[ne]):t.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+ne,0,je,De,Me,Se[ne]);for(let _e=0;_e<J.length;_e++){const pe=J[_e];We?O&&t.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+ne,_e+1,0,0,De,Me,pe.image[ne]):t.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+ne,_e+1,je,De,Me,pe.image[ne])}}}m(A)&&p(r.TEXTURE_CUBE_MAP),Q.__version=ee.version,A.onUpdate&&A.onUpdate(A)}L.__version=A.version}function le(L,A,F,j,ee,Q){const ye=s.convert(F.format,F.colorSpace),ue=s.convert(F.type),ve=y(F.internalFormat,ye,ue,F.colorSpace),Qe=n.get(A),se=n.get(F);if(se.__renderTarget=A,!Qe.__hasExternalTextures){const Se=Math.max(1,A.width>>Q),Ie=Math.max(1,A.height>>Q);ee===r.TEXTURE_3D||ee===r.TEXTURE_2D_ARRAY?t.texImage3D(ee,Q,ve,Se,Ie,A.depth,0,ye,ue,null):t.texImage2D(ee,Q,ve,Se,Ie,0,ye,ue,null)}t.bindFramebuffer(r.FRAMEBUFFER,L),xe(A)?a.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,j,ee,se.__webglTexture,0,Le(A)):(ee===r.TEXTURE_2D||ee>=r.TEXTURE_CUBE_MAP_POSITIVE_X&&ee<=r.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&r.framebufferTexture2D(r.FRAMEBUFFER,j,ee,se.__webglTexture,Q),t.bindFramebuffer(r.FRAMEBUFFER,null)}function K(L,A,F){if(r.bindRenderbuffer(r.RENDERBUFFER,L),A.depthBuffer){const j=A.depthTexture,ee=j&&j.isDepthTexture?j.type:null,Q=x(A.stencilBuffer,ee),ye=A.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,ue=Le(A);xe(A)?a.renderbufferStorageMultisampleEXT(r.RENDERBUFFER,ue,Q,A.width,A.height):F?r.renderbufferStorageMultisample(r.RENDERBUFFER,ue,Q,A.width,A.height):r.renderbufferStorage(r.RENDERBUFFER,Q,A.width,A.height),r.framebufferRenderbuffer(r.FRAMEBUFFER,ye,r.RENDERBUFFER,L)}else{const j=A.textures;for(let ee=0;ee<j.length;ee++){const Q=j[ee],ye=s.convert(Q.format,Q.colorSpace),ue=s.convert(Q.type),ve=y(Q.internalFormat,ye,ue,Q.colorSpace),Qe=Le(A);F&&xe(A)===!1?r.renderbufferStorageMultisample(r.RENDERBUFFER,Qe,ve,A.width,A.height):xe(A)?a.renderbufferStorageMultisampleEXT(r.RENDERBUFFER,Qe,ve,A.width,A.height):r.renderbufferStorage(r.RENDERBUFFER,ve,A.width,A.height)}}r.bindRenderbuffer(r.RENDERBUFFER,null)}function ce(L,A){if(A&&A.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(r.FRAMEBUFFER,L),!(A.depthTexture&&A.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const j=n.get(A.depthTexture);j.__renderTarget=A,(!j.__webglTexture||A.depthTexture.image.width!==A.width||A.depthTexture.image.height!==A.height)&&(A.depthTexture.image.width=A.width,A.depthTexture.image.height=A.height,A.depthTexture.needsUpdate=!0),k(A.depthTexture,0);const ee=j.__webglTexture,Q=Le(A);if(A.depthTexture.format===vs)xe(A)?a.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,r.DEPTH_ATTACHMENT,r.TEXTURE_2D,ee,0,Q):r.framebufferTexture2D(r.FRAMEBUFFER,r.DEPTH_ATTACHMENT,r.TEXTURE_2D,ee,0);else if(A.depthTexture.format===Is)xe(A)?a.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,r.DEPTH_STENCIL_ATTACHMENT,r.TEXTURE_2D,ee,0,Q):r.framebufferTexture2D(r.FRAMEBUFFER,r.DEPTH_STENCIL_ATTACHMENT,r.TEXTURE_2D,ee,0);else throw new Error("Unknown depthTexture format")}function ge(L){const A=n.get(L),F=L.isWebGLCubeRenderTarget===!0;if(A.__boundDepthTexture!==L.depthTexture){const j=L.depthTexture;if(A.__depthDisposeCallback&&A.__depthDisposeCallback(),j){const ee=()=>{delete A.__boundDepthTexture,delete A.__depthDisposeCallback,j.removeEventListener("dispose",ee)};j.addEventListener("dispose",ee),A.__depthDisposeCallback=ee}A.__boundDepthTexture=j}if(L.depthTexture&&!A.__autoAllocateDepthBuffer){if(F)throw new Error("target.depthTexture not supported in Cube render targets");ce(A.__webglFramebuffer,L)}else if(F){A.__webglDepthbuffer=[];for(let j=0;j<6;j++)if(t.bindFramebuffer(r.FRAMEBUFFER,A.__webglFramebuffer[j]),A.__webglDepthbuffer[j]===void 0)A.__webglDepthbuffer[j]=r.createRenderbuffer(),K(A.__webglDepthbuffer[j],L,!1);else{const ee=L.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,Q=A.__webglDepthbuffer[j];r.bindRenderbuffer(r.RENDERBUFFER,Q),r.framebufferRenderbuffer(r.FRAMEBUFFER,ee,r.RENDERBUFFER,Q)}}else if(t.bindFramebuffer(r.FRAMEBUFFER,A.__webglFramebuffer),A.__webglDepthbuffer===void 0)A.__webglDepthbuffer=r.createRenderbuffer(),K(A.__webglDepthbuffer,L,!1);else{const j=L.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,ee=A.__webglDepthbuffer;r.bindRenderbuffer(r.RENDERBUFFER,ee),r.framebufferRenderbuffer(r.FRAMEBUFFER,j,r.RENDERBUFFER,ee)}t.bindFramebuffer(r.FRAMEBUFFER,null)}function be(L,A,F){const j=n.get(L);A!==void 0&&le(j.__webglFramebuffer,L,L.texture,r.COLOR_ATTACHMENT0,r.TEXTURE_2D,0),F!==void 0&&ge(L)}function Je(L){const A=L.texture,F=n.get(L),j=n.get(A);L.addEventListener("dispose",T);const ee=L.textures,Q=L.isWebGLCubeRenderTarget===!0,ye=ee.length>1;if(ye||(j.__webglTexture===void 0&&(j.__webglTexture=r.createTexture()),j.__version=A.version,o.memory.textures++),Q){F.__webglFramebuffer=[];for(let ue=0;ue<6;ue++)if(A.mipmaps&&A.mipmaps.length>0){F.__webglFramebuffer[ue]=[];for(let ve=0;ve<A.mipmaps.length;ve++)F.__webglFramebuffer[ue][ve]=r.createFramebuffer()}else F.__webglFramebuffer[ue]=r.createFramebuffer()}else{if(A.mipmaps&&A.mipmaps.length>0){F.__webglFramebuffer=[];for(let ue=0;ue<A.mipmaps.length;ue++)F.__webglFramebuffer[ue]=r.createFramebuffer()}else F.__webglFramebuffer=r.createFramebuffer();if(ye)for(let ue=0,ve=ee.length;ue<ve;ue++){const Qe=n.get(ee[ue]);Qe.__webglTexture===void 0&&(Qe.__webglTexture=r.createTexture(),o.memory.textures++)}if(L.samples>0&&xe(L)===!1){F.__webglMultisampledFramebuffer=r.createFramebuffer(),F.__webglColorRenderbuffer=[],t.bindFramebuffer(r.FRAMEBUFFER,F.__webglMultisampledFramebuffer);for(let ue=0;ue<ee.length;ue++){const ve=ee[ue];F.__webglColorRenderbuffer[ue]=r.createRenderbuffer(),r.bindRenderbuffer(r.RENDERBUFFER,F.__webglColorRenderbuffer[ue]);const Qe=s.convert(ve.format,ve.colorSpace),se=s.convert(ve.type),Se=y(ve.internalFormat,Qe,se,ve.colorSpace,L.isXRRenderTarget===!0),Ie=Le(L);r.renderbufferStorageMultisample(r.RENDERBUFFER,Ie,Se,L.width,L.height),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+ue,r.RENDERBUFFER,F.__webglColorRenderbuffer[ue])}r.bindRenderbuffer(r.RENDERBUFFER,null),L.depthBuffer&&(F.__webglDepthRenderbuffer=r.createRenderbuffer(),K(F.__webglDepthRenderbuffer,L,!0)),t.bindFramebuffer(r.FRAMEBUFFER,null)}}if(Q){t.bindTexture(r.TEXTURE_CUBE_MAP,j.__webglTexture),ae(r.TEXTURE_CUBE_MAP,A);for(let ue=0;ue<6;ue++)if(A.mipmaps&&A.mipmaps.length>0)for(let ve=0;ve<A.mipmaps.length;ve++)le(F.__webglFramebuffer[ue][ve],L,A,r.COLOR_ATTACHMENT0,r.TEXTURE_CUBE_MAP_POSITIVE_X+ue,ve);else le(F.__webglFramebuffer[ue],L,A,r.COLOR_ATTACHMENT0,r.TEXTURE_CUBE_MAP_POSITIVE_X+ue,0);m(A)&&p(r.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(ye){for(let ue=0,ve=ee.length;ue<ve;ue++){const Qe=ee[ue],se=n.get(Qe);t.bindTexture(r.TEXTURE_2D,se.__webglTexture),ae(r.TEXTURE_2D,Qe),le(F.__webglFramebuffer,L,Qe,r.COLOR_ATTACHMENT0+ue,r.TEXTURE_2D,0),m(Qe)&&p(r.TEXTURE_2D)}t.unbindTexture()}else{let ue=r.TEXTURE_2D;if((L.isWebGL3DRenderTarget||L.isWebGLArrayRenderTarget)&&(ue=L.isWebGL3DRenderTarget?r.TEXTURE_3D:r.TEXTURE_2D_ARRAY),t.bindTexture(ue,j.__webglTexture),ae(ue,A),A.mipmaps&&A.mipmaps.length>0)for(let ve=0;ve<A.mipmaps.length;ve++)le(F.__webglFramebuffer[ve],L,A,r.COLOR_ATTACHMENT0,ue,ve);else le(F.__webglFramebuffer,L,A,r.COLOR_ATTACHMENT0,ue,0);m(A)&&p(ue),t.unbindTexture()}L.depthBuffer&&ge(L)}function Fe(L){const A=L.textures;for(let F=0,j=A.length;F<j;F++){const ee=A[F];if(m(ee)){const Q=v(L),ye=n.get(ee).__webglTexture;t.bindTexture(Q,ye),p(Q),t.unbindTexture()}}}const tt=[],B=[];function $e(L){if(L.samples>0){if(xe(L)===!1){const A=L.textures,F=L.width,j=L.height;let ee=r.COLOR_BUFFER_BIT;const Q=L.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,ye=n.get(L),ue=A.length>1;if(ue)for(let ve=0;ve<A.length;ve++)t.bindFramebuffer(r.FRAMEBUFFER,ye.__webglMultisampledFramebuffer),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+ve,r.RENDERBUFFER,null),t.bindFramebuffer(r.FRAMEBUFFER,ye.__webglFramebuffer),r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0+ve,r.TEXTURE_2D,null,0);t.bindFramebuffer(r.READ_FRAMEBUFFER,ye.__webglMultisampledFramebuffer),t.bindFramebuffer(r.DRAW_FRAMEBUFFER,ye.__webglFramebuffer);for(let ve=0;ve<A.length;ve++){if(L.resolveDepthBuffer&&(L.depthBuffer&&(ee|=r.DEPTH_BUFFER_BIT),L.stencilBuffer&&L.resolveStencilBuffer&&(ee|=r.STENCIL_BUFFER_BIT)),ue){r.framebufferRenderbuffer(r.READ_FRAMEBUFFER,r.COLOR_ATTACHMENT0,r.RENDERBUFFER,ye.__webglColorRenderbuffer[ve]);const Qe=n.get(A[ve]).__webglTexture;r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0,r.TEXTURE_2D,Qe,0)}r.blitFramebuffer(0,0,F,j,0,0,F,j,ee,r.NEAREST),l===!0&&(tt.length=0,B.length=0,tt.push(r.COLOR_ATTACHMENT0+ve),L.depthBuffer&&L.resolveDepthBuffer===!1&&(tt.push(Q),B.push(Q),r.invalidateFramebuffer(r.DRAW_FRAMEBUFFER,B)),r.invalidateFramebuffer(r.READ_FRAMEBUFFER,tt))}if(t.bindFramebuffer(r.READ_FRAMEBUFFER,null),t.bindFramebuffer(r.DRAW_FRAMEBUFFER,null),ue)for(let ve=0;ve<A.length;ve++){t.bindFramebuffer(r.FRAMEBUFFER,ye.__webglMultisampledFramebuffer),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+ve,r.RENDERBUFFER,ye.__webglColorRenderbuffer[ve]);const Qe=n.get(A[ve]).__webglTexture;t.bindFramebuffer(r.FRAMEBUFFER,ye.__webglFramebuffer),r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0+ve,r.TEXTURE_2D,Qe,0)}t.bindFramebuffer(r.DRAW_FRAMEBUFFER,ye.__webglMultisampledFramebuffer)}else if(L.depthBuffer&&L.resolveDepthBuffer===!1&&l){const A=L.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT;r.invalidateFramebuffer(r.DRAW_FRAMEBUFFER,[A])}}}function Le(L){return Math.min(i.maxSamples,L.samples)}function xe(L){const A=n.get(L);return L.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&A.__useRenderToTexture!==!1}function de(L){const A=o.render.frame;u.get(L)!==A&&(u.set(L,A),L.update())}function Ne(L,A){const F=L.colorSpace,j=L.format,ee=L.type;return L.isCompressedTexture===!0||L.isVideoTexture===!0||F!==Ht&&F!==Xi&&(Ze.getTransfer(F)===ct?(j!==In||ee!==Ci)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",F)),A}function Ee(L){return typeof HTMLImageElement<"u"&&L instanceof HTMLImageElement?(c.width=L.naturalWidth||L.width,c.height=L.naturalHeight||L.height):typeof VideoFrame<"u"&&L instanceof VideoFrame?(c.width=L.displayWidth,c.height=L.displayHeight):(c.width=L.width,c.height=L.height),c}this.allocateTextureUnit=P,this.resetTextureUnits=D,this.setTexture2D=k,this.setTexture2DArray=z,this.setTexture3D=X,this.setTextureCube=W,this.rebindTextures=be,this.setupRenderTarget=Je,this.updateRenderTargetMipmap=Fe,this.updateMultisampleRenderTarget=$e,this.setupDepthRenderbuffer=ge,this.setupFrameBufferTexture=le,this.useMultisampledRTT=xe}function Tb(r,e){function t(n,i=Xi){let s;const o=Ze.getTransfer(i);if(n===Ci)return r.UNSIGNED_BYTE;if(n===fh)return r.UNSIGNED_SHORT_4_4_4_4;if(n===ph)return r.UNSIGNED_SHORT_5_5_5_1;if(n===Rm)return r.UNSIGNED_INT_5_9_9_9_REV;if(n===Am)return r.BYTE;if(n===wm)return r.SHORT;if(n===To)return r.UNSIGNED_SHORT;if(n===dh)return r.INT;if(n===Br)return r.UNSIGNED_INT;if(n===Wn)return r.FLOAT;if(n===zo)return r.HALF_FLOAT;if(n===Cm)return r.ALPHA;if(n===Pm)return r.RGB;if(n===In)return r.RGBA;if(n===Lm)return r.LUMINANCE;if(n===Im)return r.LUMINANCE_ALPHA;if(n===vs)return r.DEPTH_COMPONENT;if(n===Is)return r.DEPTH_STENCIL;if(n===mh)return r.RED;if(n===_h)return r.RED_INTEGER;if(n===Dm)return r.RG;if(n===gh)return r.RG_INTEGER;if(n===vh)return r.RGBA_INTEGER;if(n===Va||n===Ga||n===Wa||n===Xa)if(o===ct)if(s=e.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(n===Va)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Ga)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Wa)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Xa)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=e.get("WEBGL_compressed_texture_s3tc"),s!==null){if(n===Va)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Ga)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Wa)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Xa)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===au||n===lu||n===cu||n===uu)if(s=e.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(n===au)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===lu)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===cu)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===uu)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===hu||n===du||n===fu)if(s=e.get("WEBGL_compressed_texture_etc"),s!==null){if(n===hu||n===du)return o===ct?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(n===fu)return o===ct?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===pu||n===mu||n===_u||n===gu||n===vu||n===xu||n===yu||n===Su||n===Mu||n===bu||n===Eu||n===Tu||n===Au||n===wu)if(s=e.get("WEBGL_compressed_texture_astc"),s!==null){if(n===pu)return o===ct?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===mu)return o===ct?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===_u)return o===ct?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===gu)return o===ct?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===vu)return o===ct?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===xu)return o===ct?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===yu)return o===ct?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Su)return o===ct?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Mu)return o===ct?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===bu)return o===ct?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Eu)return o===ct?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Tu)return o===ct?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Au)return o===ct?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===wu)return o===ct?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===qa||n===Ru||n===Cu)if(s=e.get("EXT_texture_compression_bptc"),s!==null){if(n===qa)return o===ct?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Ru)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Cu)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Nm||n===Pu||n===Lu||n===Iu)if(s=e.get("EXT_texture_compression_rgtc"),s!==null){if(n===qa)return s.COMPRESSED_RED_RGTC1_EXT;if(n===Pu)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Lu)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Iu)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Ls?r.UNSIGNED_INT_24_8:r[n]!==void 0?r[n]:null}return{convert:t}}class Ab extends Bt{constructor(e=[]){super(),this.isArrayCamera=!0,this.cameras=e}}class Xn extends St{constructor(){super(),this.isGroup=!0,this.type="Group"}}const wb={type:"move"};class uc{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Xn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Xn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new N,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new N),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Xn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new N,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new N),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const t=this._hand;if(t)for(const n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let i=null,s=null,o=null;const a=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){o=!0;for(const g of e.hand.values()){const m=t.getJointPose(g,n),p=this._getHandJoint(c,g);m!==null&&(p.matrix.fromArray(m.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=m.radius),p.visible=m!==null}const u=c.joints["index-finger-tip"],h=c.joints["thumb-tip"],d=u.position.distanceTo(h.position),f=.02,_=.005;c.inputState.pinching&&d>f+_?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&d<=f-_&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(s=t.getPose(e.gripSpace,n),s!==null&&(l.matrix.fromArray(s.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,s.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(s.linearVelocity)):l.hasLinearVelocity=!1,s.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(s.angularVelocity)):l.hasAngularVelocity=!1));a!==null&&(i=t.getPose(e.targetRaySpace,n),i===null&&s!==null&&(i=s),i!==null&&(a.matrix.fromArray(i.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,i.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(i.linearVelocity)):a.hasLinearVelocity=!1,i.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(i.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(wb)))}return a!==null&&(a.visible=i!==null),l!==null&&(l.visible=s!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){const n=new Xn;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}}const Rb=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Cb=`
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

}`;class Pb{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t,n){if(this.texture===null){const i=new Dt,s=e.properties.get(i);s.__webglTexture=t.texture,(t.depthNear!=n.depthNear||t.depthFar!=n.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=i}}getMesh(e){if(this.texture!==null&&this.mesh===null){const t=e.cameras[0].viewport,n=new Zt({vertexShader:Rb,fragmentShader:Cb,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Ct(new Ws(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class Lb extends zr{constructor(e,t){super();const n=this;let i=null,s=1,o=null,a="local-floor",l=1,c=null,u=null,h=null,d=null,f=null,_=null;const g=new Pb,m=t.getContextAttributes();let p=null,v=null;const y=[],x=[],E=new ke;let b=null;const T=new Bt;T.viewport=new nt;const w=new Bt;w.viewport=new nt;const M=[T,w],S=new Ab;let R=null,D=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(G){let Z=y[G];return Z===void 0&&(Z=new uc,y[G]=Z),Z.getTargetRaySpace()},this.getControllerGrip=function(G){let Z=y[G];return Z===void 0&&(Z=new uc,y[G]=Z),Z.getGripSpace()},this.getHand=function(G){let Z=y[G];return Z===void 0&&(Z=new uc,y[G]=Z),Z.getHandSpace()};function P(G){const Z=x.indexOf(G.inputSource);if(Z===-1)return;const le=y[Z];le!==void 0&&(le.update(G.inputSource,G.frame,c||o),le.dispatchEvent({type:G.type,data:G.inputSource}))}function U(){i.removeEventListener("select",P),i.removeEventListener("selectstart",P),i.removeEventListener("selectend",P),i.removeEventListener("squeeze",P),i.removeEventListener("squeezestart",P),i.removeEventListener("squeezeend",P),i.removeEventListener("end",U),i.removeEventListener("inputsourceschange",k);for(let G=0;G<y.length;G++){const Z=x[G];Z!==null&&(x[G]=null,y[G].disconnect(Z))}R=null,D=null,g.reset(),e.setRenderTarget(p),f=null,d=null,h=null,i=null,v=null,q.stop(),n.isPresenting=!1,e.setPixelRatio(b),e.setSize(E.width,E.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(G){s=G,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(G){a=G,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(G){c=G},this.getBaseLayer=function(){return d!==null?d:f},this.getBinding=function(){return h},this.getFrame=function(){return _},this.getSession=function(){return i},this.setSession=async function(G){if(i=G,i!==null){if(p=e.getRenderTarget(),i.addEventListener("select",P),i.addEventListener("selectstart",P),i.addEventListener("selectend",P),i.addEventListener("squeeze",P),i.addEventListener("squeezestart",P),i.addEventListener("squeezeend",P),i.addEventListener("end",U),i.addEventListener("inputsourceschange",k),m.xrCompatible!==!0&&await t.makeXRCompatible(),b=e.getPixelRatio(),e.getSize(E),i.renderState.layers===void 0){const Z={antialias:m.antialias,alpha:!0,depth:m.depth,stencil:m.stencil,framebufferScaleFactor:s};f=new XRWebGLLayer(i,t,Z),i.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),v=new kr(f.framebufferWidth,f.framebufferHeight,{format:In,type:Ci,colorSpace:e.outputColorSpace,stencilBuffer:m.stencil})}else{let Z=null,le=null,K=null;m.depth&&(K=m.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,Z=m.stencil?Is:vs,le=m.stencil?Ls:Br);const ce={colorFormat:t.RGBA8,depthFormat:K,scaleFactor:s};h=new XRWebGLBinding(i,t),d=h.createProjectionLayer(ce),i.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),v=new kr(d.textureWidth,d.textureHeight,{format:In,type:Ci,depthTexture:new $m(d.textureWidth,d.textureHeight,le,void 0,void 0,void 0,void 0,void 0,void 0,Z),stencilBuffer:m.stencil,colorSpace:e.outputColorSpace,samples:m.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1})}v.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await i.requestReferenceSpace(a),q.setContext(i),q.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function k(G){for(let Z=0;Z<G.removed.length;Z++){const le=G.removed[Z],K=x.indexOf(le);K>=0&&(x[K]=null,y[K].disconnect(le))}for(let Z=0;Z<G.added.length;Z++){const le=G.added[Z];let K=x.indexOf(le);if(K===-1){for(let ge=0;ge<y.length;ge++)if(ge>=x.length){x.push(le),K=ge;break}else if(x[ge]===null){x[ge]=le,K=ge;break}if(K===-1)break}const ce=y[K];ce&&ce.connect(le)}}const z=new N,X=new N;function W(G,Z,le){z.setFromMatrixPosition(Z.matrixWorld),X.setFromMatrixPosition(le.matrixWorld);const K=z.distanceTo(X),ce=Z.projectionMatrix.elements,ge=le.projectionMatrix.elements,be=ce[14]/(ce[10]-1),Je=ce[14]/(ce[10]+1),Fe=(ce[9]+1)/ce[5],tt=(ce[9]-1)/ce[5],B=(ce[8]-1)/ce[0],$e=(ge[8]+1)/ge[0],Le=be*B,xe=be*$e,de=K/(-B+$e),Ne=de*-B;if(Z.matrixWorld.decompose(G.position,G.quaternion,G.scale),G.translateX(Ne),G.translateZ(de),G.matrixWorld.compose(G.position,G.quaternion,G.scale),G.matrixWorldInverse.copy(G.matrixWorld).invert(),ce[10]===-1)G.projectionMatrix.copy(Z.projectionMatrix),G.projectionMatrixInverse.copy(Z.projectionMatrixInverse);else{const Ee=be+de,L=Je+de,A=Le-Ne,F=xe+(K-Ne),j=Fe*Je/L*Ee,ee=tt*Je/L*Ee;G.projectionMatrix.makePerspective(A,F,j,ee,Ee,L),G.projectionMatrixInverse.copy(G.projectionMatrix).invert()}}function te(G,Z){Z===null?G.matrixWorld.copy(G.matrix):G.matrixWorld.multiplyMatrices(Z.matrixWorld,G.matrix),G.matrixWorldInverse.copy(G.matrixWorld).invert()}this.updateCamera=function(G){if(i===null)return;let Z=G.near,le=G.far;g.texture!==null&&(g.depthNear>0&&(Z=g.depthNear),g.depthFar>0&&(le=g.depthFar)),S.near=w.near=T.near=Z,S.far=w.far=T.far=le,(R!==S.near||D!==S.far)&&(i.updateRenderState({depthNear:S.near,depthFar:S.far}),R=S.near,D=S.far),T.layers.mask=G.layers.mask|2,w.layers.mask=G.layers.mask|4,S.layers.mask=T.layers.mask|w.layers.mask;const K=G.parent,ce=S.cameras;te(S,K);for(let ge=0;ge<ce.length;ge++)te(ce[ge],K);ce.length===2?W(S,T,w):S.projectionMatrix.copy(T.projectionMatrix),ie(G,S,K)};function ie(G,Z,le){le===null?G.matrix.copy(Z.matrixWorld):(G.matrix.copy(le.matrixWorld),G.matrix.invert(),G.matrix.multiply(Z.matrixWorld)),G.matrix.decompose(G.position,G.quaternion,G.scale),G.updateMatrixWorld(!0),G.projectionMatrix.copy(Z.projectionMatrix),G.projectionMatrixInverse.copy(Z.projectionMatrixInverse),G.isPerspectiveCamera&&(G.fov=Ds*2*Math.atan(1/G.projectionMatrix.elements[5]),G.zoom=1)}this.getCamera=function(){return S},this.getFoveation=function(){if(!(d===null&&f===null))return l},this.setFoveation=function(G){l=G,d!==null&&(d.fixedFoveation=G),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=G)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(S)};let re=null;function ae(G,Z){if(u=Z.getViewerPose(c||o),_=Z,u!==null){const le=u.views;f!==null&&(e.setRenderTargetFramebuffer(v,f.framebuffer),e.setRenderTarget(v));let K=!1;le.length!==S.cameras.length&&(S.cameras.length=0,K=!0);for(let ge=0;ge<le.length;ge++){const be=le[ge];let Je=null;if(f!==null)Je=f.getViewport(be);else{const tt=h.getViewSubImage(d,be);Je=tt.viewport,ge===0&&(e.setRenderTargetTextures(v,tt.colorTexture,d.ignoreDepthValues?void 0:tt.depthStencilTexture),e.setRenderTarget(v))}let Fe=M[ge];Fe===void 0&&(Fe=new Bt,Fe.layers.enable(ge),Fe.viewport=new nt,M[ge]=Fe),Fe.matrix.fromArray(be.transform.matrix),Fe.matrix.decompose(Fe.position,Fe.quaternion,Fe.scale),Fe.projectionMatrix.fromArray(be.projectionMatrix),Fe.projectionMatrixInverse.copy(Fe.projectionMatrix).invert(),Fe.viewport.set(Je.x,Je.y,Je.width,Je.height),ge===0&&(S.matrix.copy(Fe.matrix),S.matrix.decompose(S.position,S.quaternion,S.scale)),K===!0&&S.cameras.push(Fe)}const ce=i.enabledFeatures;if(ce&&ce.includes("depth-sensing")){const ge=h.getDepthInformation(le[0]);ge&&ge.isValid&&ge.texture&&g.init(e,ge,i.renderState)}}for(let le=0;le<y.length;le++){const K=x[le],ce=y[le];K!==null&&ce!==void 0&&ce.update(K,Z,c||o)}re&&re(G,Z),Z.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:Z}),_=null}const q=new Ym;q.setAnimationLoop(ae),this.setAnimationLoop=function(G){re=G},this.dispose=function(){}}}const mr=new Yn,Ib=new ze;function Db(r,e){function t(m,p){m.matrixAutoUpdate===!0&&m.updateMatrix(),p.value.copy(m.matrix)}function n(m,p){p.color.getRGB(m.fogColor.value,Wm(r)),p.isFog?(m.fogNear.value=p.near,m.fogFar.value=p.far):p.isFogExp2&&(m.fogDensity.value=p.density)}function i(m,p,v,y,x){p.isMeshBasicMaterial||p.isMeshLambertMaterial?s(m,p):p.isMeshToonMaterial?(s(m,p),h(m,p)):p.isMeshPhongMaterial?(s(m,p),u(m,p)):p.isMeshStandardMaterial?(s(m,p),d(m,p),p.isMeshPhysicalMaterial&&f(m,p,x)):p.isMeshMatcapMaterial?(s(m,p),_(m,p)):p.isMeshDepthMaterial?s(m,p):p.isMeshDistanceMaterial?(s(m,p),g(m,p)):p.isMeshNormalMaterial?s(m,p):p.isLineBasicMaterial?(o(m,p),p.isLineDashedMaterial&&a(m,p)):p.isPointsMaterial?l(m,p,v,y):p.isSpriteMaterial?c(m,p):p.isShadowMaterial?(m.color.value.copy(p.color),m.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function s(m,p){m.opacity.value=p.opacity,p.color&&m.diffuse.value.copy(p.color),p.emissive&&m.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(m.map.value=p.map,t(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.bumpMap&&(m.bumpMap.value=p.bumpMap,t(p.bumpMap,m.bumpMapTransform),m.bumpScale.value=p.bumpScale,p.side===kt&&(m.bumpScale.value*=-1)),p.normalMap&&(m.normalMap.value=p.normalMap,t(p.normalMap,m.normalMapTransform),m.normalScale.value.copy(p.normalScale),p.side===kt&&m.normalScale.value.negate()),p.displacementMap&&(m.displacementMap.value=p.displacementMap,t(p.displacementMap,m.displacementMapTransform),m.displacementScale.value=p.displacementScale,m.displacementBias.value=p.displacementBias),p.emissiveMap&&(m.emissiveMap.value=p.emissiveMap,t(p.emissiveMap,m.emissiveMapTransform)),p.specularMap&&(m.specularMap.value=p.specularMap,t(p.specularMap,m.specularMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest);const v=e.get(p),y=v.envMap,x=v.envMapRotation;y&&(m.envMap.value=y,mr.copy(x),mr.x*=-1,mr.y*=-1,mr.z*=-1,y.isCubeTexture&&y.isRenderTargetTexture===!1&&(mr.y*=-1,mr.z*=-1),m.envMapRotation.value.setFromMatrix4(Ib.makeRotationFromEuler(mr)),m.flipEnvMap.value=y.isCubeTexture&&y.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=p.reflectivity,m.ior.value=p.ior,m.refractionRatio.value=p.refractionRatio),p.lightMap&&(m.lightMap.value=p.lightMap,m.lightMapIntensity.value=p.lightMapIntensity,t(p.lightMap,m.lightMapTransform)),p.aoMap&&(m.aoMap.value=p.aoMap,m.aoMapIntensity.value=p.aoMapIntensity,t(p.aoMap,m.aoMapTransform))}function o(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,p.map&&(m.map.value=p.map,t(p.map,m.mapTransform))}function a(m,p){m.dashSize.value=p.dashSize,m.totalSize.value=p.dashSize+p.gapSize,m.scale.value=p.scale}function l(m,p,v,y){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.size.value=p.size*v,m.scale.value=y*.5,p.map&&(m.map.value=p.map,t(p.map,m.uvTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function c(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.rotation.value=p.rotation,p.map&&(m.map.value=p.map,t(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function u(m,p){m.specular.value.copy(p.specular),m.shininess.value=Math.max(p.shininess,1e-4)}function h(m,p){p.gradientMap&&(m.gradientMap.value=p.gradientMap)}function d(m,p){m.metalness.value=p.metalness,p.metalnessMap&&(m.metalnessMap.value=p.metalnessMap,t(p.metalnessMap,m.metalnessMapTransform)),m.roughness.value=p.roughness,p.roughnessMap&&(m.roughnessMap.value=p.roughnessMap,t(p.roughnessMap,m.roughnessMapTransform)),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)}function f(m,p,v){m.ior.value=p.ior,p.sheen>0&&(m.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),m.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(m.sheenColorMap.value=p.sheenColorMap,t(p.sheenColorMap,m.sheenColorMapTransform)),p.sheenRoughnessMap&&(m.sheenRoughnessMap.value=p.sheenRoughnessMap,t(p.sheenRoughnessMap,m.sheenRoughnessMapTransform))),p.clearcoat>0&&(m.clearcoat.value=p.clearcoat,m.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(m.clearcoatMap.value=p.clearcoatMap,t(p.clearcoatMap,m.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,t(p.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(m.clearcoatNormalMap.value=p.clearcoatNormalMap,t(p.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===kt&&m.clearcoatNormalScale.value.negate())),p.dispersion>0&&(m.dispersion.value=p.dispersion),p.iridescence>0&&(m.iridescence.value=p.iridescence,m.iridescenceIOR.value=p.iridescenceIOR,m.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(m.iridescenceMap.value=p.iridescenceMap,t(p.iridescenceMap,m.iridescenceMapTransform)),p.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=p.iridescenceThicknessMap,t(p.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),p.transmission>0&&(m.transmission.value=p.transmission,m.transmissionSamplerMap.value=v.texture,m.transmissionSamplerSize.value.set(v.width,v.height),p.transmissionMap&&(m.transmissionMap.value=p.transmissionMap,t(p.transmissionMap,m.transmissionMapTransform)),m.thickness.value=p.thickness,p.thicknessMap&&(m.thicknessMap.value=p.thicknessMap,t(p.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=p.attenuationDistance,m.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(m.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(m.anisotropyMap.value=p.anisotropyMap,t(p.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=p.specularIntensity,m.specularColor.value.copy(p.specularColor),p.specularColorMap&&(m.specularColorMap.value=p.specularColorMap,t(p.specularColorMap,m.specularColorMapTransform)),p.specularIntensityMap&&(m.specularIntensityMap.value=p.specularIntensityMap,t(p.specularIntensityMap,m.specularIntensityMapTransform))}function _(m,p){p.matcap&&(m.matcap.value=p.matcap)}function g(m,p){const v=e.get(p).light;m.referencePosition.value.setFromMatrixPosition(v.matrixWorld),m.nearDistance.value=v.shadow.camera.near,m.farDistance.value=v.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:i}}function Nb(r,e,t,n){let i={},s={},o=[];const a=r.getParameter(r.MAX_UNIFORM_BUFFER_BINDINGS);function l(v,y){const x=y.program;n.uniformBlockBinding(v,x)}function c(v,y){let x=i[v.id];x===void 0&&(_(v),x=u(v),i[v.id]=x,v.addEventListener("dispose",m));const E=y.program;n.updateUBOMapping(v,E);const b=e.render.frame;s[v.id]!==b&&(d(v),s[v.id]=b)}function u(v){const y=h();v.__bindingPointIndex=y;const x=r.createBuffer(),E=v.__size,b=v.usage;return r.bindBuffer(r.UNIFORM_BUFFER,x),r.bufferData(r.UNIFORM_BUFFER,E,b),r.bindBuffer(r.UNIFORM_BUFFER,null),r.bindBufferBase(r.UNIFORM_BUFFER,y,x),x}function h(){for(let v=0;v<a;v++)if(o.indexOf(v)===-1)return o.push(v),v;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(v){const y=i[v.id],x=v.uniforms,E=v.__cache;r.bindBuffer(r.UNIFORM_BUFFER,y);for(let b=0,T=x.length;b<T;b++){const w=Array.isArray(x[b])?x[b]:[x[b]];for(let M=0,S=w.length;M<S;M++){const R=w[M];if(f(R,b,M,E)===!0){const D=R.__offset,P=Array.isArray(R.value)?R.value:[R.value];let U=0;for(let k=0;k<P.length;k++){const z=P[k],X=g(z);typeof z=="number"||typeof z=="boolean"?(R.__data[0]=z,r.bufferSubData(r.UNIFORM_BUFFER,D+U,R.__data)):z.isMatrix3?(R.__data[0]=z.elements[0],R.__data[1]=z.elements[1],R.__data[2]=z.elements[2],R.__data[3]=0,R.__data[4]=z.elements[3],R.__data[5]=z.elements[4],R.__data[6]=z.elements[5],R.__data[7]=0,R.__data[8]=z.elements[6],R.__data[9]=z.elements[7],R.__data[10]=z.elements[8],R.__data[11]=0):(z.toArray(R.__data,U),U+=X.storage/Float32Array.BYTES_PER_ELEMENT)}r.bufferSubData(r.UNIFORM_BUFFER,D,R.__data)}}}r.bindBuffer(r.UNIFORM_BUFFER,null)}function f(v,y,x,E){const b=v.value,T=y+"_"+x;if(E[T]===void 0)return typeof b=="number"||typeof b=="boolean"?E[T]=b:E[T]=b.clone(),!0;{const w=E[T];if(typeof b=="number"||typeof b=="boolean"){if(w!==b)return E[T]=b,!0}else if(w.equals(b)===!1)return w.copy(b),!0}return!1}function _(v){const y=v.uniforms;let x=0;const E=16;for(let T=0,w=y.length;T<w;T++){const M=Array.isArray(y[T])?y[T]:[y[T]];for(let S=0,R=M.length;S<R;S++){const D=M[S],P=Array.isArray(D.value)?D.value:[D.value];for(let U=0,k=P.length;U<k;U++){const z=P[U],X=g(z),W=x%E,te=W%X.boundary,ie=W+te;x+=te,ie!==0&&E-ie<X.storage&&(x+=E-ie),D.__data=new Float32Array(X.storage/Float32Array.BYTES_PER_ELEMENT),D.__offset=x,x+=X.storage}}}const b=x%E;return b>0&&(x+=E-b),v.__size=x,v.__cache={},this}function g(v){const y={boundary:0,storage:0};return typeof v=="number"||typeof v=="boolean"?(y.boundary=4,y.storage=4):v.isVector2?(y.boundary=8,y.storage=8):v.isVector3||v.isColor?(y.boundary=16,y.storage=12):v.isVector4?(y.boundary=16,y.storage=16):v.isMatrix3?(y.boundary=48,y.storage=48):v.isMatrix4?(y.boundary=64,y.storage=64):v.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",v),y}function m(v){const y=v.target;y.removeEventListener("dispose",m);const x=o.indexOf(y.__bindingPointIndex);o.splice(x,1),r.deleteBuffer(i[y.id]),delete i[y.id],delete s[y.id]}function p(){for(const v in i)r.deleteBuffer(i[v]);o=[],i={},s={}}return{bind:l,update:c,dispose:p}}class Th{constructor(e={}){const{canvas:t=bv(),context:n=null,depth:i=!0,stencil:s=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:h=!1,reverseDepthBuffer:d=!1}=e;this.isWebGLRenderer=!0;let f;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");f=n.getContextAttributes().alpha}else f=o;const _=new Uint32Array(4),g=new Int32Array(4);let m=null,p=null;const v=[],y=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=Ot,this.toneMapping=tr,this.toneMappingExposure=1;const x=this;let E=!1,b=0,T=0,w=null,M=-1,S=null;const R=new nt,D=new nt;let P=null;const U=new Ce(0);let k=0,z=t.width,X=t.height,W=1,te=null,ie=null;const re=new nt(0,0,z,X),ae=new nt(0,0,z,X);let q=!1;const G=new Mh;let Z=!1,le=!1;const K=new ze,ce=new ze,ge=new N,be=new nt,Je={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let Fe=!1;function tt(){return w===null?W:1}let B=n;function $e(C,H){return t.getContext(C,H)}try{const C={alpha:!0,depth:i,stencil:s,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:u,failIfMajorPerformanceCaveat:h};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${hh}`),t.addEventListener("webglcontextlost",ne,!1),t.addEventListener("webglcontextrestored",_e,!1),t.addEventListener("webglcontextcreationerror",pe,!1),B===null){const H="webgl2";if(B=$e(H,C),B===null)throw $e(H)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(C){throw console.error("THREE.WebGLRenderer: "+C.message),C}let Le,xe,de,Ne,Ee,L,A,F,j,ee,Q,ye,ue,ve,Qe,se,Se,Ie,De,Me,je,We,dt,O;function fe(){Le=new zS(B),Le.init(),We=new Tb(B,Le),xe=new NS(B,Le,e,We),de=new Mb(B,Le),xe.reverseDepthBuffer&&d&&de.buffers.depth.setReversed(!0),Ne=new GS(B),Ee=new ab,L=new Eb(B,Le,de,Ee,xe,We,Ne),A=new FS(x),F=new kS(x),j=new Kv(B),dt=new IS(B,j),ee=new HS(B,j,Ne,dt),Q=new XS(B,ee,j,Ne),De=new WS(B,xe,L),se=new US(Ee),ye=new ob(x,A,F,Le,xe,dt,se),ue=new Db(x,Ee),ve=new cb,Qe=new mb(Le),Ie=new LS(x,A,F,de,Q,f,l),Se=new yb(x,Q,xe),O=new Nb(B,Ne,xe,de),Me=new DS(B,Le,Ne),je=new VS(B,Le,Ne),Ne.programs=ye.programs,x.capabilities=xe,x.extensions=Le,x.properties=Ee,x.renderLists=ve,x.shadowMap=Se,x.state=de,x.info=Ne}fe();const J=new Lb(x,B);this.xr=J,this.getContext=function(){return B},this.getContextAttributes=function(){return B.getContextAttributes()},this.forceContextLoss=function(){const C=Le.get("WEBGL_lose_context");C&&C.loseContext()},this.forceContextRestore=function(){const C=Le.get("WEBGL_lose_context");C&&C.restoreContext()},this.getPixelRatio=function(){return W},this.setPixelRatio=function(C){C!==void 0&&(W=C,this.setSize(z,X,!1))},this.getSize=function(C){return C.set(z,X)},this.setSize=function(C,H,Y=!0){if(J.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}z=C,X=H,t.width=Math.floor(C*W),t.height=Math.floor(H*W),Y===!0&&(t.style.width=C+"px",t.style.height=H+"px"),this.setViewport(0,0,C,H)},this.getDrawingBufferSize=function(C){return C.set(z*W,X*W).floor()},this.setDrawingBufferSize=function(C,H,Y){z=C,X=H,W=Y,t.width=Math.floor(C*Y),t.height=Math.floor(H*Y),this.setViewport(0,0,C,H)},this.getCurrentViewport=function(C){return C.copy(R)},this.getViewport=function(C){return C.copy(re)},this.setViewport=function(C,H,Y,$){C.isVector4?re.set(C.x,C.y,C.z,C.w):re.set(C,H,Y,$),de.viewport(R.copy(re).multiplyScalar(W).round())},this.getScissor=function(C){return C.copy(ae)},this.setScissor=function(C,H,Y,$){C.isVector4?ae.set(C.x,C.y,C.z,C.w):ae.set(C,H,Y,$),de.scissor(D.copy(ae).multiplyScalar(W).round())},this.getScissorTest=function(){return q},this.setScissorTest=function(C){de.setScissorTest(q=C)},this.setOpaqueSort=function(C){te=C},this.setTransparentSort=function(C){ie=C},this.getClearColor=function(C){return C.copy(Ie.getClearColor())},this.setClearColor=function(){Ie.setClearColor.apply(Ie,arguments)},this.getClearAlpha=function(){return Ie.getClearAlpha()},this.setClearAlpha=function(){Ie.setClearAlpha.apply(Ie,arguments)},this.clear=function(C=!0,H=!0,Y=!0){let $=0;if(C){let V=!1;if(w!==null){const oe=w.texture.format;V=oe===vh||oe===gh||oe===_h}if(V){const oe=w.texture.type,me=oe===Ci||oe===Br||oe===To||oe===Ls||oe===fh||oe===ph,Te=Ie.getClearColor(),Ae=Ie.getClearAlpha(),Ue=Te.r,Ve=Te.g,we=Te.b;me?(_[0]=Ue,_[1]=Ve,_[2]=we,_[3]=Ae,B.clearBufferuiv(B.COLOR,0,_)):(g[0]=Ue,g[1]=Ve,g[2]=we,g[3]=Ae,B.clearBufferiv(B.COLOR,0,g))}else $|=B.COLOR_BUFFER_BIT}H&&($|=B.DEPTH_BUFFER_BIT),Y&&($|=B.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),B.clear($)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",ne,!1),t.removeEventListener("webglcontextrestored",_e,!1),t.removeEventListener("webglcontextcreationerror",pe,!1),ve.dispose(),Qe.dispose(),Ee.dispose(),A.dispose(),F.dispose(),Q.dispose(),dt.dispose(),O.dispose(),ye.dispose(),J.dispose(),J.removeEventListener("sessionstart",_d),J.removeEventListener("sessionend",gd),cr.stop()};function ne(C){C.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),E=!0}function _e(){console.log("THREE.WebGLRenderer: Context Restored."),E=!1;const C=Ne.autoReset,H=Se.enabled,Y=Se.autoUpdate,$=Se.needsUpdate,V=Se.type;fe(),Ne.autoReset=C,Se.enabled=H,Se.autoUpdate=Y,Se.needsUpdate=$,Se.type=V}function pe(C){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",C.statusMessage)}function He(C){const H=C.target;H.removeEventListener("dispose",He),Mt(H)}function Mt(C){Vt(C),Ee.remove(C)}function Vt(C){const H=Ee.get(C).programs;H!==void 0&&(H.forEach(function(Y){ye.releaseProgram(Y)}),C.isShaderMaterial&&ye.releaseShaderCache(C))}this.renderBufferDirect=function(C,H,Y,$,V,oe){H===null&&(H=Je);const me=V.isMesh&&V.matrixWorld.determinant()<0,Te=h0(C,H,Y,$,V);de.setMaterial($,me);let Ae=Y.index,Ue=1;if($.wireframe===!0){if(Ae=ee.getWireframeAttribute(Y),Ae===void 0)return;Ue=2}const Ve=Y.drawRange,we=Y.attributes.position;let et=Ve.start*Ue,ft=(Ve.start+Ve.count)*Ue;oe!==null&&(et=Math.max(et,oe.start*Ue),ft=Math.min(ft,(oe.start+oe.count)*Ue)),Ae!==null?(et=Math.max(et,0),ft=Math.min(ft,Ae.count)):we!=null&&(et=Math.max(et,0),ft=Math.min(ft,we.count));const pt=ft-et;if(pt<0||pt===1/0)return;dt.setup(V,$,Te,Y,Ae);let rn,it=Me;if(Ae!==null&&(rn=j.get(Ae),it=je,it.setIndex(rn)),V.isMesh)$.wireframe===!0?(de.setLineWidth($.wireframeLinewidth*tt()),it.setMode(B.LINES)):it.setMode(B.TRIANGLES);else if(V.isLine){let Re=$.linewidth;Re===void 0&&(Re=1),de.setLineWidth(Re*tt()),V.isLineSegments?it.setMode(B.LINES):V.isLineLoop?it.setMode(B.LINE_LOOP):it.setMode(B.LINE_STRIP)}else V.isPoints?it.setMode(B.POINTS):V.isSprite&&it.setMode(B.TRIANGLES);if(V.isBatchedMesh)if(V._multiDrawInstances!==null)it.renderMultiDrawInstances(V._multiDrawStarts,V._multiDrawCounts,V._multiDrawCount,V._multiDrawInstances);else if(Le.get("WEBGL_multi_draw"))it.renderMultiDraw(V._multiDrawStarts,V._multiDrawCounts,V._multiDrawCount);else{const Re=V._multiDrawStarts,ci=V._multiDrawCounts,rt=V._multiDrawCount,On=Ae?j.get(Ae).bytesPerElement:1,Vr=Ee.get($).currentProgram.getUniforms();for(let fn=0;fn<rt;fn++)Vr.setValue(B,"_gl_DrawID",fn),it.render(Re[fn]/On,ci[fn])}else if(V.isInstancedMesh)it.renderInstances(et,pt,V.count);else if(Y.isInstancedBufferGeometry){const Re=Y._maxInstanceCount!==void 0?Y._maxInstanceCount:1/0,ci=Math.min(Y.instanceCount,Re);it.renderInstances(et,pt,ci)}else it.render(et,pt)};function at(C,H,Y){C.transparent===!0&&C.side===Hn&&C.forceSinglePass===!1?(C.side=kt,C.needsUpdate=!0,jo(C,H,Y),C.side=Ri,C.needsUpdate=!0,jo(C,H,Y),C.side=Hn):jo(C,H,Y)}this.compile=function(C,H,Y=null){Y===null&&(Y=C),p=Qe.get(Y),p.init(H),y.push(p),Y.traverseVisible(function(V){V.isLight&&V.layers.test(H.layers)&&(p.pushLight(V),V.castShadow&&p.pushShadow(V))}),C!==Y&&C.traverseVisible(function(V){V.isLight&&V.layers.test(H.layers)&&(p.pushLight(V),V.castShadow&&p.pushShadow(V))}),p.setupLights();const $=new Set;return C.traverse(function(V){if(!(V.isMesh||V.isPoints||V.isLine||V.isSprite))return;const oe=V.material;if(oe)if(Array.isArray(oe))for(let me=0;me<oe.length;me++){const Te=oe[me];at(Te,Y,V),$.add(Te)}else at(oe,Y,V),$.add(oe)}),y.pop(),p=null,$},this.compileAsync=function(C,H,Y=null){const $=this.compile(C,H,Y);return new Promise(V=>{function oe(){if($.forEach(function(me){Ee.get(me).currentProgram.isReady()&&$.delete(me)}),$.size===0){V(C);return}setTimeout(oe,10)}Le.get("KHR_parallel_shader_compile")!==null?oe():setTimeout(oe,10)})};let Fn=null;function li(C){Fn&&Fn(C)}function _d(){cr.stop()}function gd(){cr.start()}const cr=new Ym;cr.setAnimationLoop(li),typeof self<"u"&&cr.setContext(self),this.setAnimationLoop=function(C){Fn=C,J.setAnimationLoop(C),C===null?cr.stop():cr.start()},J.addEventListener("sessionstart",_d),J.addEventListener("sessionend",gd),this.render=function(C,H){if(H!==void 0&&H.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(E===!0)return;if(C.matrixWorldAutoUpdate===!0&&C.updateMatrixWorld(),H.parent===null&&H.matrixWorldAutoUpdate===!0&&H.updateMatrixWorld(),J.enabled===!0&&J.isPresenting===!0&&(J.cameraAutoUpdate===!0&&J.updateCamera(H),H=J.getCamera()),C.isScene===!0&&C.onBeforeRender(x,C,H,w),p=Qe.get(C,y.length),p.init(H),y.push(p),ce.multiplyMatrices(H.projectionMatrix,H.matrixWorldInverse),G.setFromProjectionMatrix(ce),le=this.localClippingEnabled,Z=se.init(this.clippingPlanes,le),m=ve.get(C,v.length),m.init(),v.push(m),J.enabled===!0&&J.isPresenting===!0){const oe=x.xr.getDepthSensingMesh();oe!==null&&Fl(oe,H,-1/0,x.sortObjects)}Fl(C,H,0,x.sortObjects),m.finish(),x.sortObjects===!0&&m.sort(te,ie),Fe=J.enabled===!1||J.isPresenting===!1||J.hasDepthSensing()===!1,Fe&&Ie.addToRenderList(m,C),this.info.render.frame++,Z===!0&&se.beginShadows();const Y=p.state.shadowsArray;Se.render(Y,C,H),Z===!0&&se.endShadows(),this.info.autoReset===!0&&this.info.reset();const $=m.opaque,V=m.transmissive;if(p.setupLights(),H.isArrayCamera){const oe=H.cameras;if(V.length>0)for(let me=0,Te=oe.length;me<Te;me++){const Ae=oe[me];xd($,V,C,Ae)}Fe&&Ie.render(C);for(let me=0,Te=oe.length;me<Te;me++){const Ae=oe[me];vd(m,C,Ae,Ae.viewport)}}else V.length>0&&xd($,V,C,H),Fe&&Ie.render(C),vd(m,C,H);w!==null&&(L.updateMultisampleRenderTarget(w),L.updateRenderTargetMipmap(w)),C.isScene===!0&&C.onAfterRender(x,C,H),dt.resetDefaultState(),M=-1,S=null,y.pop(),y.length>0?(p=y[y.length-1],Z===!0&&se.setGlobalState(x.clippingPlanes,p.state.camera)):p=null,v.pop(),v.length>0?m=v[v.length-1]:m=null};function Fl(C,H,Y,$){if(C.visible===!1)return;if(C.layers.test(H.layers)){if(C.isGroup)Y=C.renderOrder;else if(C.isLOD)C.autoUpdate===!0&&C.update(H);else if(C.isLight)p.pushLight(C),C.castShadow&&p.pushShadow(C);else if(C.isSprite){if(!C.frustumCulled||G.intersectsSprite(C)){$&&be.setFromMatrixPosition(C.matrixWorld).applyMatrix4(ce);const me=Q.update(C),Te=C.material;Te.visible&&m.push(C,me,Te,Y,be.z,null)}}else if((C.isMesh||C.isLine||C.isPoints)&&(!C.frustumCulled||G.intersectsObject(C))){const me=Q.update(C),Te=C.material;if($&&(C.boundingSphere!==void 0?(C.boundingSphere===null&&C.computeBoundingSphere(),be.copy(C.boundingSphere.center)):(me.boundingSphere===null&&me.computeBoundingSphere(),be.copy(me.boundingSphere.center)),be.applyMatrix4(C.matrixWorld).applyMatrix4(ce)),Array.isArray(Te)){const Ae=me.groups;for(let Ue=0,Ve=Ae.length;Ue<Ve;Ue++){const we=Ae[Ue],et=Te[we.materialIndex];et&&et.visible&&m.push(C,me,et,Y,be.z,we)}}else Te.visible&&m.push(C,me,Te,Y,be.z,null)}}const oe=C.children;for(let me=0,Te=oe.length;me<Te;me++)Fl(oe[me],H,Y,$)}function vd(C,H,Y,$){const V=C.opaque,oe=C.transmissive,me=C.transparent;p.setupLightsView(Y),Z===!0&&se.setGlobalState(x.clippingPlanes,Y),$&&de.viewport(R.copy($)),V.length>0&&Ko(V,H,Y),oe.length>0&&Ko(oe,H,Y),me.length>0&&Ko(me,H,Y),de.buffers.depth.setTest(!0),de.buffers.depth.setMask(!0),de.buffers.color.setMask(!0),de.setPolygonOffset(!1)}function xd(C,H,Y,$){if((Y.isScene===!0?Y.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[$.id]===void 0&&(p.state.transmissionRenderTarget[$.id]=new kr(1,1,{generateMipmaps:!0,type:Le.has("EXT_color_buffer_half_float")||Le.has("EXT_color_buffer_float")?zo:Ci,minFilter:Mi,samples:4,stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:Ze.workingColorSpace}));const oe=p.state.transmissionRenderTarget[$.id],me=$.viewport||R;oe.setSize(me.z,me.w);const Te=x.getRenderTarget();x.setRenderTarget(oe),x.getClearColor(U),k=x.getClearAlpha(),k<1&&x.setClearColor(16777215,.5),x.clear(),Fe&&Ie.render(Y);const Ae=x.toneMapping;x.toneMapping=tr;const Ue=$.viewport;if($.viewport!==void 0&&($.viewport=void 0),p.setupLightsView($),Z===!0&&se.setGlobalState(x.clippingPlanes,$),Ko(C,Y,$),L.updateMultisampleRenderTarget(oe),L.updateRenderTargetMipmap(oe),Le.has("WEBGL_multisampled_render_to_texture")===!1){let Ve=!1;for(let we=0,et=H.length;we<et;we++){const ft=H[we],pt=ft.object,rn=ft.geometry,it=ft.material,Re=ft.group;if(it.side===Hn&&pt.layers.test($.layers)){const ci=it.side;it.side=kt,it.needsUpdate=!0,yd(pt,Y,$,rn,it,Re),it.side=ci,it.needsUpdate=!0,Ve=!0}}Ve===!0&&(L.updateMultisampleRenderTarget(oe),L.updateRenderTargetMipmap(oe))}x.setRenderTarget(Te),x.setClearColor(U,k),Ue!==void 0&&($.viewport=Ue),x.toneMapping=Ae}function Ko(C,H,Y){const $=H.isScene===!0?H.overrideMaterial:null;for(let V=0,oe=C.length;V<oe;V++){const me=C[V],Te=me.object,Ae=me.geometry,Ue=$===null?me.material:$,Ve=me.group;Te.layers.test(Y.layers)&&yd(Te,H,Y,Ae,Ue,Ve)}}function yd(C,H,Y,$,V,oe){C.onBeforeRender(x,H,Y,$,V,oe),C.modelViewMatrix.multiplyMatrices(Y.matrixWorldInverse,C.matrixWorld),C.normalMatrix.getNormalMatrix(C.modelViewMatrix),V.onBeforeRender(x,H,Y,$,C,oe),V.transparent===!0&&V.side===Hn&&V.forceSinglePass===!1?(V.side=kt,V.needsUpdate=!0,x.renderBufferDirect(Y,H,$,V,C,oe),V.side=Ri,V.needsUpdate=!0,x.renderBufferDirect(Y,H,$,V,C,oe),V.side=Hn):x.renderBufferDirect(Y,H,$,V,C,oe),C.onAfterRender(x,H,Y,$,V,oe)}function jo(C,H,Y){H.isScene!==!0&&(H=Je);const $=Ee.get(C),V=p.state.lights,oe=p.state.shadowsArray,me=V.state.version,Te=ye.getParameters(C,V.state,oe,H,Y),Ae=ye.getProgramCacheKey(Te);let Ue=$.programs;$.environment=C.isMeshStandardMaterial?H.environment:null,$.fog=H.fog,$.envMap=(C.isMeshStandardMaterial?F:A).get(C.envMap||$.environment),$.envMapRotation=$.environment!==null&&C.envMap===null?H.environmentRotation:C.envMapRotation,Ue===void 0&&(C.addEventListener("dispose",He),Ue=new Map,$.programs=Ue);let Ve=Ue.get(Ae);if(Ve!==void 0){if($.currentProgram===Ve&&$.lightsStateVersion===me)return Md(C,Te),Ve}else Te.uniforms=ye.getUniforms(C),C.onBeforeCompile(Te,x),Ve=ye.acquireProgram(Te,Ae),Ue.set(Ae,Ve),$.uniforms=Te.uniforms;const we=$.uniforms;return(!C.isShaderMaterial&&!C.isRawShaderMaterial||C.clipping===!0)&&(we.clippingPlanes=se.uniform),Md(C,Te),$.needsLights=f0(C),$.lightsStateVersion=me,$.needsLights&&(we.ambientLightColor.value=V.state.ambient,we.lightProbe.value=V.state.probe,we.directionalLights.value=V.state.directional,we.directionalLightShadows.value=V.state.directionalShadow,we.spotLights.value=V.state.spot,we.spotLightShadows.value=V.state.spotShadow,we.rectAreaLights.value=V.state.rectArea,we.ltc_1.value=V.state.rectAreaLTC1,we.ltc_2.value=V.state.rectAreaLTC2,we.pointLights.value=V.state.point,we.pointLightShadows.value=V.state.pointShadow,we.hemisphereLights.value=V.state.hemi,we.directionalShadowMap.value=V.state.directionalShadowMap,we.directionalShadowMatrix.value=V.state.directionalShadowMatrix,we.spotShadowMap.value=V.state.spotShadowMap,we.spotLightMatrix.value=V.state.spotLightMatrix,we.spotLightMap.value=V.state.spotLightMap,we.pointShadowMap.value=V.state.pointShadowMap,we.pointShadowMatrix.value=V.state.pointShadowMatrix),$.currentProgram=Ve,$.uniformsList=null,Ve}function Sd(C){if(C.uniformsList===null){const H=C.currentProgram.getUniforms();C.uniformsList=Ya.seqWithValue(H.seq,C.uniforms)}return C.uniformsList}function Md(C,H){const Y=Ee.get(C);Y.outputColorSpace=H.outputColorSpace,Y.batching=H.batching,Y.batchingColor=H.batchingColor,Y.instancing=H.instancing,Y.instancingColor=H.instancingColor,Y.instancingMorph=H.instancingMorph,Y.skinning=H.skinning,Y.morphTargets=H.morphTargets,Y.morphNormals=H.morphNormals,Y.morphColors=H.morphColors,Y.morphTargetsCount=H.morphTargetsCount,Y.numClippingPlanes=H.numClippingPlanes,Y.numIntersection=H.numClipIntersection,Y.vertexAlphas=H.vertexAlphas,Y.vertexTangents=H.vertexTangents,Y.toneMapping=H.toneMapping}function h0(C,H,Y,$,V){H.isScene!==!0&&(H=Je),L.resetTextureUnits();const oe=H.fog,me=$.isMeshStandardMaterial?H.environment:null,Te=w===null?x.outputColorSpace:w.isXRRenderTarget===!0?w.texture.colorSpace:Ht,Ae=($.isMeshStandardMaterial?F:A).get($.envMap||me),Ue=$.vertexColors===!0&&!!Y.attributes.color&&Y.attributes.color.itemSize===4,Ve=!!Y.attributes.tangent&&(!!$.normalMap||$.anisotropy>0),we=!!Y.morphAttributes.position,et=!!Y.morphAttributes.normal,ft=!!Y.morphAttributes.color;let pt=tr;$.toneMapped&&(w===null||w.isXRRenderTarget===!0)&&(pt=x.toneMapping);const rn=Y.morphAttributes.position||Y.morphAttributes.normal||Y.morphAttributes.color,it=rn!==void 0?rn.length:0,Re=Ee.get($),ci=p.state.lights;if(Z===!0&&(le===!0||C!==S)){const wn=C===S&&$.id===M;se.setState($,C,wn)}let rt=!1;$.version===Re.__version?(Re.needsLights&&Re.lightsStateVersion!==ci.state.version||Re.outputColorSpace!==Te||V.isBatchedMesh&&Re.batching===!1||!V.isBatchedMesh&&Re.batching===!0||V.isBatchedMesh&&Re.batchingColor===!0&&V.colorTexture===null||V.isBatchedMesh&&Re.batchingColor===!1&&V.colorTexture!==null||V.isInstancedMesh&&Re.instancing===!1||!V.isInstancedMesh&&Re.instancing===!0||V.isSkinnedMesh&&Re.skinning===!1||!V.isSkinnedMesh&&Re.skinning===!0||V.isInstancedMesh&&Re.instancingColor===!0&&V.instanceColor===null||V.isInstancedMesh&&Re.instancingColor===!1&&V.instanceColor!==null||V.isInstancedMesh&&Re.instancingMorph===!0&&V.morphTexture===null||V.isInstancedMesh&&Re.instancingMorph===!1&&V.morphTexture!==null||Re.envMap!==Ae||$.fog===!0&&Re.fog!==oe||Re.numClippingPlanes!==void 0&&(Re.numClippingPlanes!==se.numPlanes||Re.numIntersection!==se.numIntersection)||Re.vertexAlphas!==Ue||Re.vertexTangents!==Ve||Re.morphTargets!==we||Re.morphNormals!==et||Re.morphColors!==ft||Re.toneMapping!==pt||Re.morphTargetsCount!==it)&&(rt=!0):(rt=!0,Re.__version=$.version);let On=Re.currentProgram;rt===!0&&(On=jo($,H,V));let Vr=!1,fn=!1,Zs=!1;const mt=On.getUniforms(),Zn=Re.uniforms;if(de.useProgram(On.program)&&(Vr=!0,fn=!0,Zs=!0),$.id!==M&&(M=$.id,fn=!0),Vr||S!==C){de.buffers.depth.getReversed()?(K.copy(C.projectionMatrix),Tv(K),Av(K),mt.setValue(B,"projectionMatrix",K)):mt.setValue(B,"projectionMatrix",C.projectionMatrix),mt.setValue(B,"viewMatrix",C.matrixWorldInverse);const Di=mt.map.cameraPosition;Di!==void 0&&Di.setValue(B,ge.setFromMatrixPosition(C.matrixWorld)),xe.logarithmicDepthBuffer&&mt.setValue(B,"logDepthBufFC",2/(Math.log(C.far+1)/Math.LN2)),($.isMeshPhongMaterial||$.isMeshToonMaterial||$.isMeshLambertMaterial||$.isMeshBasicMaterial||$.isMeshStandardMaterial||$.isShaderMaterial)&&mt.setValue(B,"isOrthographic",C.isOrthographicCamera===!0),S!==C&&(S=C,fn=!0,Zs=!0)}if(V.isSkinnedMesh){mt.setOptional(B,V,"bindMatrix"),mt.setOptional(B,V,"bindMatrixInverse");const wn=V.skeleton;wn&&(wn.boneTexture===null&&wn.computeBoneTexture(),mt.setValue(B,"boneTexture",wn.boneTexture,L))}V.isBatchedMesh&&(mt.setOptional(B,V,"batchingTexture"),mt.setValue(B,"batchingTexture",V._matricesTexture,L),mt.setOptional(B,V,"batchingIdTexture"),mt.setValue(B,"batchingIdTexture",V._indirectTexture,L),mt.setOptional(B,V,"batchingColorTexture"),V._colorsTexture!==null&&mt.setValue(B,"batchingColorTexture",V._colorsTexture,L));const Ks=Y.morphAttributes;if((Ks.position!==void 0||Ks.normal!==void 0||Ks.color!==void 0)&&De.update(V,Y,On),(fn||Re.receiveShadow!==V.receiveShadow)&&(Re.receiveShadow=V.receiveShadow,mt.setValue(B,"receiveShadow",V.receiveShadow)),$.isMeshGouraudMaterial&&$.envMap!==null&&(Zn.envMap.value=Ae,Zn.flipEnvMap.value=Ae.isCubeTexture&&Ae.isRenderTargetTexture===!1?-1:1),$.isMeshStandardMaterial&&$.envMap===null&&H.environment!==null&&(Zn.envMapIntensity.value=H.environmentIntensity),fn&&(mt.setValue(B,"toneMappingExposure",x.toneMappingExposure),Re.needsLights&&d0(Zn,Zs),oe&&$.fog===!0&&ue.refreshFogUniforms(Zn,oe),ue.refreshMaterialUniforms(Zn,$,W,X,p.state.transmissionRenderTarget[C.id]),Ya.upload(B,Sd(Re),Zn,L)),$.isShaderMaterial&&$.uniformsNeedUpdate===!0&&(Ya.upload(B,Sd(Re),Zn,L),$.uniformsNeedUpdate=!1),$.isSpriteMaterial&&mt.setValue(B,"center",V.center),mt.setValue(B,"modelViewMatrix",V.modelViewMatrix),mt.setValue(B,"normalMatrix",V.normalMatrix),mt.setValue(B,"modelMatrix",V.matrixWorld),$.isShaderMaterial||$.isRawShaderMaterial){const wn=$.uniformsGroups;for(let Di=0,Ni=wn.length;Di<Ni;Di++){const bd=wn[Di];O.update(bd,On),O.bind(bd,On)}}return On}function d0(C,H){C.ambientLightColor.needsUpdate=H,C.lightProbe.needsUpdate=H,C.directionalLights.needsUpdate=H,C.directionalLightShadows.needsUpdate=H,C.pointLights.needsUpdate=H,C.pointLightShadows.needsUpdate=H,C.spotLights.needsUpdate=H,C.spotLightShadows.needsUpdate=H,C.rectAreaLights.needsUpdate=H,C.hemisphereLights.needsUpdate=H}function f0(C){return C.isMeshLambertMaterial||C.isMeshToonMaterial||C.isMeshPhongMaterial||C.isMeshStandardMaterial||C.isShadowMaterial||C.isShaderMaterial&&C.lights===!0}this.getActiveCubeFace=function(){return b},this.getActiveMipmapLevel=function(){return T},this.getRenderTarget=function(){return w},this.setRenderTargetTextures=function(C,H,Y){Ee.get(C.texture).__webglTexture=H,Ee.get(C.depthTexture).__webglTexture=Y;const $=Ee.get(C);$.__hasExternalTextures=!0,$.__autoAllocateDepthBuffer=Y===void 0,$.__autoAllocateDepthBuffer||Le.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),$.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(C,H){const Y=Ee.get(C);Y.__webglFramebuffer=H,Y.__useDefaultFramebuffer=H===void 0},this.setRenderTarget=function(C,H=0,Y=0){w=C,b=H,T=Y;let $=!0,V=null,oe=!1,me=!1;if(C){const Ae=Ee.get(C);if(Ae.__useDefaultFramebuffer!==void 0)de.bindFramebuffer(B.FRAMEBUFFER,null),$=!1;else if(Ae.__webglFramebuffer===void 0)L.setupRenderTarget(C);else if(Ae.__hasExternalTextures)L.rebindTextures(C,Ee.get(C.texture).__webglTexture,Ee.get(C.depthTexture).__webglTexture);else if(C.depthBuffer){const we=C.depthTexture;if(Ae.__boundDepthTexture!==we){if(we!==null&&Ee.has(we)&&(C.width!==we.image.width||C.height!==we.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");L.setupDepthRenderbuffer(C)}}const Ue=C.texture;(Ue.isData3DTexture||Ue.isDataArrayTexture||Ue.isCompressedArrayTexture)&&(me=!0);const Ve=Ee.get(C).__webglFramebuffer;C.isWebGLCubeRenderTarget?(Array.isArray(Ve[H])?V=Ve[H][Y]:V=Ve[H],oe=!0):C.samples>0&&L.useMultisampledRTT(C)===!1?V=Ee.get(C).__webglMultisampledFramebuffer:Array.isArray(Ve)?V=Ve[Y]:V=Ve,R.copy(C.viewport),D.copy(C.scissor),P=C.scissorTest}else R.copy(re).multiplyScalar(W).floor(),D.copy(ae).multiplyScalar(W).floor(),P=q;if(de.bindFramebuffer(B.FRAMEBUFFER,V)&&$&&de.drawBuffers(C,V),de.viewport(R),de.scissor(D),de.setScissorTest(P),oe){const Ae=Ee.get(C.texture);B.framebufferTexture2D(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_CUBE_MAP_POSITIVE_X+H,Ae.__webglTexture,Y)}else if(me){const Ae=Ee.get(C.texture),Ue=H||0;B.framebufferTextureLayer(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0,Ae.__webglTexture,Y||0,Ue)}M=-1},this.readRenderTargetPixels=function(C,H,Y,$,V,oe,me){if(!(C&&C.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Te=Ee.get(C).__webglFramebuffer;if(C.isWebGLCubeRenderTarget&&me!==void 0&&(Te=Te[me]),Te){de.bindFramebuffer(B.FRAMEBUFFER,Te);try{const Ae=C.texture,Ue=Ae.format,Ve=Ae.type;if(!xe.textureFormatReadable(Ue)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!xe.textureTypeReadable(Ve)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}H>=0&&H<=C.width-$&&Y>=0&&Y<=C.height-V&&B.readPixels(H,Y,$,V,We.convert(Ue),We.convert(Ve),oe)}finally{const Ae=w!==null?Ee.get(w).__webglFramebuffer:null;de.bindFramebuffer(B.FRAMEBUFFER,Ae)}}},this.readRenderTargetPixelsAsync=async function(C,H,Y,$,V,oe,me){if(!(C&&C.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Te=Ee.get(C).__webglFramebuffer;if(C.isWebGLCubeRenderTarget&&me!==void 0&&(Te=Te[me]),Te){const Ae=C.texture,Ue=Ae.format,Ve=Ae.type;if(!xe.textureFormatReadable(Ue))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!xe.textureTypeReadable(Ve))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(H>=0&&H<=C.width-$&&Y>=0&&Y<=C.height-V){de.bindFramebuffer(B.FRAMEBUFFER,Te);const we=B.createBuffer();B.bindBuffer(B.PIXEL_PACK_BUFFER,we),B.bufferData(B.PIXEL_PACK_BUFFER,oe.byteLength,B.STREAM_READ),B.readPixels(H,Y,$,V,We.convert(Ue),We.convert(Ve),0);const et=w!==null?Ee.get(w).__webglFramebuffer:null;de.bindFramebuffer(B.FRAMEBUFFER,et);const ft=B.fenceSync(B.SYNC_GPU_COMMANDS_COMPLETE,0);return B.flush(),await Ev(B,ft,4),B.bindBuffer(B.PIXEL_PACK_BUFFER,we),B.getBufferSubData(B.PIXEL_PACK_BUFFER,0,oe),B.deleteBuffer(we),B.deleteSync(ft),oe}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(C,H=null,Y=0){C.isTexture!==!0&&(ho("WebGLRenderer: copyFramebufferToTexture function signature has changed."),H=arguments[0]||null,C=arguments[1]);const $=Math.pow(2,-Y),V=Math.floor(C.image.width*$),oe=Math.floor(C.image.height*$),me=H!==null?H.x:0,Te=H!==null?H.y:0;L.setTexture2D(C,0),B.copyTexSubImage2D(B.TEXTURE_2D,Y,0,0,me,Te,V,oe),de.unbindTexture()},this.copyTextureToTexture=function(C,H,Y=null,$=null,V=0){C.isTexture!==!0&&(ho("WebGLRenderer: copyTextureToTexture function signature has changed."),$=arguments[0]||null,C=arguments[1],H=arguments[2],V=arguments[3]||0,Y=null);let oe,me,Te,Ae,Ue,Ve,we,et,ft;const pt=C.isCompressedTexture?C.mipmaps[V]:C.image;Y!==null?(oe=Y.max.x-Y.min.x,me=Y.max.y-Y.min.y,Te=Y.isBox3?Y.max.z-Y.min.z:1,Ae=Y.min.x,Ue=Y.min.y,Ve=Y.isBox3?Y.min.z:0):(oe=pt.width,me=pt.height,Te=pt.depth||1,Ae=0,Ue=0,Ve=0),$!==null?(we=$.x,et=$.y,ft=$.z):(we=0,et=0,ft=0);const rn=We.convert(H.format),it=We.convert(H.type);let Re;H.isData3DTexture?(L.setTexture3D(H,0),Re=B.TEXTURE_3D):H.isDataArrayTexture||H.isCompressedArrayTexture?(L.setTexture2DArray(H,0),Re=B.TEXTURE_2D_ARRAY):(L.setTexture2D(H,0),Re=B.TEXTURE_2D),B.pixelStorei(B.UNPACK_FLIP_Y_WEBGL,H.flipY),B.pixelStorei(B.UNPACK_PREMULTIPLY_ALPHA_WEBGL,H.premultiplyAlpha),B.pixelStorei(B.UNPACK_ALIGNMENT,H.unpackAlignment);const ci=B.getParameter(B.UNPACK_ROW_LENGTH),rt=B.getParameter(B.UNPACK_IMAGE_HEIGHT),On=B.getParameter(B.UNPACK_SKIP_PIXELS),Vr=B.getParameter(B.UNPACK_SKIP_ROWS),fn=B.getParameter(B.UNPACK_SKIP_IMAGES);B.pixelStorei(B.UNPACK_ROW_LENGTH,pt.width),B.pixelStorei(B.UNPACK_IMAGE_HEIGHT,pt.height),B.pixelStorei(B.UNPACK_SKIP_PIXELS,Ae),B.pixelStorei(B.UNPACK_SKIP_ROWS,Ue),B.pixelStorei(B.UNPACK_SKIP_IMAGES,Ve);const Zs=C.isDataArrayTexture||C.isData3DTexture,mt=H.isDataArrayTexture||H.isData3DTexture;if(C.isRenderTargetTexture||C.isDepthTexture){const Zn=Ee.get(C),Ks=Ee.get(H),wn=Ee.get(Zn.__renderTarget),Di=Ee.get(Ks.__renderTarget);de.bindFramebuffer(B.READ_FRAMEBUFFER,wn.__webglFramebuffer),de.bindFramebuffer(B.DRAW_FRAMEBUFFER,Di.__webglFramebuffer);for(let Ni=0;Ni<Te;Ni++)Zs&&B.framebufferTextureLayer(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,Ee.get(C).__webglTexture,V,Ve+Ni),C.isDepthTexture?(mt&&B.framebufferTextureLayer(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,Ee.get(H).__webglTexture,V,ft+Ni),B.blitFramebuffer(Ae,Ue,oe,me,we,et,oe,me,B.DEPTH_BUFFER_BIT,B.NEAREST)):mt?B.copyTexSubImage3D(Re,V,we,et,ft+Ni,Ae,Ue,oe,me):B.copyTexSubImage2D(Re,V,we,et,ft+Ni,Ae,Ue,oe,me);de.bindFramebuffer(B.READ_FRAMEBUFFER,null),de.bindFramebuffer(B.DRAW_FRAMEBUFFER,null)}else mt?C.isDataTexture||C.isData3DTexture?B.texSubImage3D(Re,V,we,et,ft,oe,me,Te,rn,it,pt.data):H.isCompressedArrayTexture?B.compressedTexSubImage3D(Re,V,we,et,ft,oe,me,Te,rn,pt.data):B.texSubImage3D(Re,V,we,et,ft,oe,me,Te,rn,it,pt):C.isDataTexture?B.texSubImage2D(B.TEXTURE_2D,V,we,et,oe,me,rn,it,pt.data):C.isCompressedTexture?B.compressedTexSubImage2D(B.TEXTURE_2D,V,we,et,pt.width,pt.height,rn,pt.data):B.texSubImage2D(B.TEXTURE_2D,V,we,et,oe,me,rn,it,pt);B.pixelStorei(B.UNPACK_ROW_LENGTH,ci),B.pixelStorei(B.UNPACK_IMAGE_HEIGHT,rt),B.pixelStorei(B.UNPACK_SKIP_PIXELS,On),B.pixelStorei(B.UNPACK_SKIP_ROWS,Vr),B.pixelStorei(B.UNPACK_SKIP_IMAGES,fn),V===0&&H.generateMipmaps&&B.generateMipmap(Re),de.unbindTexture()},this.copyTextureToTexture3D=function(C,H,Y=null,$=null,V=0){return C.isTexture!==!0&&(ho("WebGLRenderer: copyTextureToTexture3D function signature has changed."),Y=arguments[0]||null,$=arguments[1]||null,C=arguments[2],H=arguments[3],V=arguments[4]||0),ho('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(C,H,Y,$,V)},this.initRenderTarget=function(C){Ee.get(C).__webglFramebuffer===void 0&&L.setupRenderTarget(C)},this.initTexture=function(C){C.isCubeTexture?L.setTextureCube(C,0):C.isData3DTexture?L.setTexture3D(C,0):C.isDataArrayTexture||C.isCompressedArrayTexture?L.setTexture2DArray(C,0):L.setTexture2D(C,0),de.unbindTexture()},this.resetState=function(){b=0,T=0,w=null,de.reset(),dt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return bi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const t=this.getContext();t.drawingBufferColorspace=Ze._getDrawingBufferColorSpace(e),t.unpackColorSpace=Ze._getUnpackColorSpace()}}class Ah extends St{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Yn,this.environmentIntensity=1,this.environmentRotation=new Yn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}}class Ub{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=Nu,this.updateRanges=[],this.version=0,this.uuid=qn()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let i=0,s=this.stride;i<s;i++)this.array[e+i]=t.array[n+i];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=qn()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);const t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(t,this.stride);return n.setUsage(this.usage),n}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=qn()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}}const Kt=new N;class wh{constructor(e,t,n,i=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=i}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)Kt.fromBufferAttribute(this,t),Kt.applyMatrix4(e),this.setXYZ(t,Kt.x,Kt.y,Kt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Kt.fromBufferAttribute(this,t),Kt.applyNormalMatrix(e),this.setXYZ(t,Kt.x,Kt.y,Kt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Kt.fromBufferAttribute(this,t),Kt.transformDirection(e),this.setXYZ(t,Kt.x,Kt.y,Kt.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=Vn(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=lt(n,this.array)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=lt(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=lt(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=lt(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=lt(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=Vn(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=Vn(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=Vn(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=Vn(t,this.array)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=lt(t,this.array),n=lt(n,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=lt(t,this.array),n=lt(n,this.array),i=lt(i,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=i,this}setXYZW(e,t,n,i,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=lt(t,this.array),n=lt(n,this.array),i=lt(i,this.array),s=lt(s,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=i,this.data.array[e+3]=s,this}clone(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const t=[];for(let n=0;n<this.count;n++){const i=n*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)t.push(this.data.array[i+s])}return new Nt(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new wh(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const t=[];for(let n=0;n<this.count;n++){const i=n*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)t.push(this.data.array[i+s])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}}const Ef=new N,Tf=new nt,Af=new nt,Fb=new N,wf=new ze,va=new N,hc=new si,Rf=new ze,dc=new Ho;class Qm extends Ct{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=Rd,this.bindMatrix=new ze,this.bindMatrixInverse=new ze,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){const e=this.geometry;this.boundingBox===null&&(this.boundingBox=new Ii),this.boundingBox.makeEmpty();const t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,va),this.boundingBox.expandByPoint(va)}computeBoundingSphere(){const e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new si),this.boundingSphere.makeEmpty();const t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,va),this.boundingSphere.expandByPoint(va)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}raycast(e,t){const n=this.material,i=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),hc.copy(this.boundingSphere),hc.applyMatrix4(i),e.ray.intersectsSphere(hc)!==!1&&(Rf.copy(i).invert(),dc.copy(e.ray).applyMatrix4(Rf),!(this.boundingBox!==null&&dc.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(e,t,dc)))}getVertexPosition(e,t){return super.getVertexPosition(e,t),this.applyBoneTransform(e,t),t}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){const e=new nt,t=this.geometry.attributes.skinWeight;for(let n=0,i=t.count;n<i;n++){e.fromBufferAttribute(t,n);const s=1/e.manhattanLength();s!==1/0?e.multiplyScalar(s):e.set(1,0,0,0),t.setXYZW(n,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===Rd?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===W0?this.bindMatrixInverse.copy(this.bindMatrix).invert():console.warn("THREE.SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){const n=this.skeleton,i=this.geometry;Tf.fromBufferAttribute(i.attributes.skinIndex,e),Af.fromBufferAttribute(i.attributes.skinWeight,e),Ef.copy(t).applyMatrix4(this.bindMatrix),t.set(0,0,0);for(let s=0;s<4;s++){const o=Af.getComponent(s);if(o!==0){const a=Tf.getComponent(s);wf.multiplyMatrices(n.bones[a].matrixWorld,n.boneInverses[a]),t.addScaledVector(Fb.copy(Ef).applyMatrix4(wf),o)}}return t.applyMatrix4(this.bindMatrixInverse)}}class e_ extends St{constructor(){super(),this.isBone=!0,this.type="Bone"}}class t_ extends Dt{constructor(e=null,t=1,n=1,i,s,o,a,l,c=Qt,u=Qt,h,d){super(null,o,a,l,c,u,i,s,h,d),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}const Cf=new ze,Ob=new ze;class Rh{constructor(e=[],t=[]){this.uuid=qn(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.boneTexture=null,this.init()}init(){const e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){console.warn("THREE.Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,i=this.bones.length;n<i;n++)this.boneInverses.push(new ze)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){const n=new ze;this.bones[e]&&n.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){const n=this.bones[e];n&&n.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){const n=this.bones[e];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){const e=this.bones,t=this.boneInverses,n=this.boneMatrices,i=this.boneTexture;for(let s=0,o=e.length;s<o;s++){const a=e[s]?e[s].matrixWorld:Ob;Cf.multiplyMatrices(a,t[s]),Cf.toArray(n,s*16)}i!==null&&(i.needsUpdate=!0)}clone(){return new Rh(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);const t=new Float32Array(e*e*4);t.set(this.boneMatrices);const n=new t_(t,e,e,In,Wn);return n.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=n,this}getBoneByName(e){for(let t=0,n=this.bones.length;t<n;t++){const i=this.bones[t];if(i.name===e)return i}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let n=0,i=e.bones.length;n<i;n++){const s=e.bones[n];let o=t[s];o===void 0&&(console.warn("THREE.Skeleton: No bone found with UUID:",s),o=new e_),this.bones.push(o),this.boneInverses.push(new ze().fromArray(e.boneInverses[n]))}return this.init(),this}toJSON(){const e={metadata:{version:4.6,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;const t=this.bones,n=this.boneInverses;for(let i=0,s=t.length;i<s;i++){const o=t[i];e.bones.push(o.uuid);const a=n[i];e.boneInverses.push(a.toArray())}return e}}class Fu extends Nt{constructor(e,t,n,i=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=i}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){const e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}}const is=new ze,Pf=new ze,xa=[],Lf=new Ii,Bb=new ze,to=new Ct,no=new si;class kb extends Ct{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Fu(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let i=0;i<n;i++)this.setMatrixAt(i,Bb)}computeBoundingBox(){const e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Ii),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,is),Lf.copy(e.boundingBox).applyMatrix4(is),this.boundingBox.union(Lf)}computeBoundingSphere(){const e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new si),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,is),no.copy(e.boundingSphere).applyMatrix4(is),this.boundingSphere.union(no)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){const n=t.morphTargetInfluences,i=this.morphTexture.source.data.data,s=n.length+1,o=e*s+1;for(let a=0;a<n.length;a++)n[a]=i[o+a]}raycast(e,t){const n=this.matrixWorld,i=this.count;if(to.geometry=this.geometry,to.material=this.material,to.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),no.copy(this.boundingSphere),no.applyMatrix4(n),e.ray.intersectsSphere(no)!==!1))for(let s=0;s<i;s++){this.getMatrixAt(s,is),Pf.multiplyMatrices(n,is),to.matrixWorld=Pf,to.raycast(e,xa);for(let o=0,a=xa.length;o<a;o++){const l=xa[o];l.instanceId=s,l.object=this,t.push(l)}xa.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new Fu(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}setMorphAt(e,t){const n=t.morphTargetInfluences,i=n.length+1;this.morphTexture===null&&(this.morphTexture=new t_(new Float32Array(i*this.count),i,this.count,mh,Wn));const s=this.morphTexture.source.data.data;let o=0;for(let c=0;c<n.length;c++)o+=n[c];const a=this.geometry.morphTargetsRelative?1:1-o,l=i*e;s[l]=a,s.set(n,l+1)}updateMorphTargets(){}dispose(){return this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this}}class n_ extends ii{static get type(){return"LineBasicMaterial"}constructor(e){super(),this.isLineBasicMaterial=!0,this.color=new Ce(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}}const cl=new N,ul=new N,If=new ze,io=new Ho,ya=new si,fc=new N,Df=new N;class Ch extends St{constructor(e=new tn,t=new n_){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){const e=this.geometry;if(e.index===null){const t=e.attributes.position,n=[0];for(let i=1,s=t.count;i<s;i++)cl.fromBufferAttribute(t,i-1),ul.fromBufferAttribute(t,i),n[i]=n[i-1],n[i]+=cl.distanceTo(ul);e.setAttribute("lineDistance",new en(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){const n=this.geometry,i=this.matrixWorld,s=e.params.Line.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),ya.copy(n.boundingSphere),ya.applyMatrix4(i),ya.radius+=s,e.ray.intersectsSphere(ya)===!1)return;If.copy(i).invert(),io.copy(e.ray).applyMatrix4(If);const a=s/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=this.isLineSegments?2:1,u=n.index,d=n.attributes.position;if(u!==null){const f=Math.max(0,o.start),_=Math.min(u.count,o.start+o.count);for(let g=f,m=_-1;g<m;g+=c){const p=u.getX(g),v=u.getX(g+1),y=Sa(this,e,io,l,p,v);y&&t.push(y)}if(this.isLineLoop){const g=u.getX(_-1),m=u.getX(f),p=Sa(this,e,io,l,g,m);p&&t.push(p)}}else{const f=Math.max(0,o.start),_=Math.min(d.count,o.start+o.count);for(let g=f,m=_-1;g<m;g+=c){const p=Sa(this,e,io,l,g,g+1);p&&t.push(p)}if(this.isLineLoop){const g=Sa(this,e,io,l,_-1,f);g&&t.push(g)}}}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=i.length;s<o;s++){const a=i[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}}function Sa(r,e,t,n,i,s){const o=r.geometry.attributes.position;if(cl.fromBufferAttribute(o,i),ul.fromBufferAttribute(o,s),t.distanceSqToSegment(cl,ul,fc,Df)>n)return;fc.applyMatrix4(r.matrixWorld);const l=e.ray.origin.distanceTo(fc);if(!(l<e.near||l>e.far))return{distance:l,point:Df.clone().applyMatrix4(r.matrixWorld),index:i,face:null,faceIndex:null,barycoord:null,object:r}}const Nf=new N,Uf=new N;class zb extends Ch{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){const e=this.geometry;if(e.index===null){const t=e.attributes.position,n=[];for(let i=0,s=t.count;i<s;i+=2)Nf.fromBufferAttribute(t,i),Uf.fromBufferAttribute(t,i+1),n[i]=i===0?0:n[i-1],n[i+1]=n[i]+Nf.distanceTo(Uf);e.setAttribute("lineDistance",new en(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}}class Hb extends Ch{constructor(e,t){super(e,t),this.isLineLoop=!0,this.type="LineLoop"}}class Al extends ii{static get type(){return"PointsMaterial"}constructor(e){super(),this.isPointsMaterial=!0,this.color=new Ce(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}}const Ff=new ze,Ou=new Ho,Ma=new si,ba=new N;class Go extends St{constructor(e=new tn,t=new Al){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){const n=this.geometry,i=this.matrixWorld,s=e.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Ma.copy(n.boundingSphere),Ma.applyMatrix4(i),Ma.radius+=s,e.ray.intersectsSphere(Ma)===!1)return;Ff.copy(i).invert(),Ou.copy(e.ray).applyMatrix4(Ff);const a=s/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=n.index,h=n.attributes.position;if(c!==null){const d=Math.max(0,o.start),f=Math.min(c.count,o.start+o.count);for(let _=d,g=f;_<g;_++){const m=c.getX(_);ba.fromBufferAttribute(h,m),Of(ba,m,l,i,e,t,this)}}else{const d=Math.max(0,o.start),f=Math.min(h.count,o.start+o.count);for(let _=d,g=f;_<g;_++)ba.fromBufferAttribute(h,_),Of(ba,_,l,i,e,t,this)}}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=i.length;s<o;s++){const a=i[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}}function Of(r,e,t,n,i,s,o){const a=Ou.distanceSqToPoint(r);if(a<t){const l=new N;Ou.closestPointToPoint(r,l),l.applyMatrix4(n);const c=i.ray.origin.distanceTo(l);if(c<i.near||c>i.far)return;s.push({distance:c,distanceToRay:Math.sqrt(a),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:o})}}class Wo extends tn{constructor(e=1,t=1,n=1,i=32,s=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:i,heightSegments:s,openEnded:o,thetaStart:a,thetaLength:l};const c=this;i=Math.floor(i),s=Math.floor(s);const u=[],h=[],d=[],f=[];let _=0;const g=[],m=n/2;let p=0;v(),o===!1&&(e>0&&y(!0),t>0&&y(!1)),this.setIndex(u),this.setAttribute("position",new en(h,3)),this.setAttribute("normal",new en(d,3)),this.setAttribute("uv",new en(f,2));function v(){const x=new N,E=new N;let b=0;const T=(t-e)/n;for(let w=0;w<=s;w++){const M=[],S=w/s,R=S*(t-e)+e;for(let D=0;D<=i;D++){const P=D/i,U=P*l+a,k=Math.sin(U),z=Math.cos(U);E.x=R*k,E.y=-S*n+m,E.z=R*z,h.push(E.x,E.y,E.z),x.set(k,T,z).normalize(),d.push(x.x,x.y,x.z),f.push(P,1-S),M.push(_++)}g.push(M)}for(let w=0;w<i;w++)for(let M=0;M<s;M++){const S=g[M][w],R=g[M+1][w],D=g[M+1][w+1],P=g[M][w+1];(e>0||M!==0)&&(u.push(S,R,P),b+=3),(t>0||M!==s-1)&&(u.push(R,D,P),b+=3)}c.addGroup(p,b,0),p+=b}function y(x){const E=_,b=new ke,T=new N;let w=0;const M=x===!0?e:t,S=x===!0?1:-1;for(let D=1;D<=i;D++)h.push(0,m*S,0),d.push(0,S,0),f.push(.5,.5),_++;const R=_;for(let D=0;D<=i;D++){const U=D/i*l+a,k=Math.cos(U),z=Math.sin(U);T.x=M*z,T.y=m*S,T.z=M*k,h.push(T.x,T.y,T.z),d.push(0,S,0),b.x=k*.5+.5,b.y=z*.5*S+.5,f.push(b.x,b.y),_++}for(let D=0;D<i;D++){const P=E+D,U=R+D;x===!0?u.push(U,U+1,P):u.push(U+1,U,P),w+=3}c.addGroup(p,w,x===!0?1:2),p+=w}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Wo(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class Ph extends tn{constructor(e=[],t=[],n=1,i=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:n,detail:i};const s=[],o=[];a(i),c(n),u(),this.setAttribute("position",new en(s,3)),this.setAttribute("normal",new en(s.slice(),3)),this.setAttribute("uv",new en(o,2)),i===0?this.computeVertexNormals():this.normalizeNormals();function a(v){const y=new N,x=new N,E=new N;for(let b=0;b<t.length;b+=3)f(t[b+0],y),f(t[b+1],x),f(t[b+2],E),l(y,x,E,v)}function l(v,y,x,E){const b=E+1,T=[];for(let w=0;w<=b;w++){T[w]=[];const M=v.clone().lerp(x,w/b),S=y.clone().lerp(x,w/b),R=b-w;for(let D=0;D<=R;D++)D===0&&w===b?T[w][D]=M:T[w][D]=M.clone().lerp(S,D/R)}for(let w=0;w<b;w++)for(let M=0;M<2*(b-w)-1;M++){const S=Math.floor(M/2);M%2===0?(d(T[w][S+1]),d(T[w+1][S]),d(T[w][S])):(d(T[w][S+1]),d(T[w+1][S+1]),d(T[w+1][S]))}}function c(v){const y=new N;for(let x=0;x<s.length;x+=3)y.x=s[x+0],y.y=s[x+1],y.z=s[x+2],y.normalize().multiplyScalar(v),s[x+0]=y.x,s[x+1]=y.y,s[x+2]=y.z}function u(){const v=new N;for(let y=0;y<s.length;y+=3){v.x=s[y+0],v.y=s[y+1],v.z=s[y+2];const x=m(v)/2/Math.PI+.5,E=p(v)/Math.PI+.5;o.push(x,1-E)}_(),h()}function h(){for(let v=0;v<o.length;v+=6){const y=o[v+0],x=o[v+2],E=o[v+4],b=Math.max(y,x,E),T=Math.min(y,x,E);b>.9&&T<.1&&(y<.2&&(o[v+0]+=1),x<.2&&(o[v+2]+=1),E<.2&&(o[v+4]+=1))}}function d(v){s.push(v.x,v.y,v.z)}function f(v,y){const x=v*3;y.x=e[x+0],y.y=e[x+1],y.z=e[x+2]}function _(){const v=new N,y=new N,x=new N,E=new N,b=new ke,T=new ke,w=new ke;for(let M=0,S=0;M<s.length;M+=9,S+=6){v.set(s[M+0],s[M+1],s[M+2]),y.set(s[M+3],s[M+4],s[M+5]),x.set(s[M+6],s[M+7],s[M+8]),b.set(o[S+0],o[S+1]),T.set(o[S+2],o[S+3]),w.set(o[S+4],o[S+5]),E.copy(v).add(y).add(x).divideScalar(3);const R=m(E);g(b,S+0,v,R),g(T,S+2,y,R),g(w,S+4,x,R)}}function g(v,y,x,E){E<0&&v.x===1&&(o[y]=v.x-1),x.x===0&&x.z===0&&(o[y]=E/2/Math.PI+.5)}function m(v){return Math.atan2(v.z,-v.x)}function p(v){return Math.atan2(-v.y,Math.sqrt(v.x*v.x+v.z*v.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Ph(e.vertices,e.indices,e.radius,e.details)}}class Lh extends Ph{constructor(e=1,t=0){const n=(1+Math.sqrt(5))/2,i=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],s=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(i,s,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new Lh(e.radius,e.detail)}}class Ih extends ii{static get type(){return"MeshStandardMaterial"}constructor(e){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.color=new Ce(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ce(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Fm,this.normalScale=new ke(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Yn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class oi extends Ih{static get type(){return"MeshPhysicalMaterial"}constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new ke(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return qt(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new Ce(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Ce(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Ce(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessRange=[...e.iridescenceThicknessRange],this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}}function Ea(r,e,t){return!r||!t&&r.constructor===e?r:typeof e.BYTES_PER_ELEMENT=="number"?new e(r):Array.prototype.slice.call(r)}function Vb(r){return ArrayBuffer.isView(r)&&!(r instanceof DataView)}function Gb(r){function e(i,s){return r[i]-r[s]}const t=r.length,n=new Array(t);for(let i=0;i!==t;++i)n[i]=i;return n.sort(e),n}function Bf(r,e,t){const n=r.length,i=new r.constructor(n);for(let s=0,o=0;o!==n;++s){const a=t[s]*e;for(let l=0;l!==e;++l)i[o++]=r[a+l]}return i}function i_(r,e,t,n){let i=1,s=r[0];for(;s!==void 0&&s[n]===void 0;)s=r[i++];if(s===void 0)return;let o=s[n];if(o!==void 0)if(Array.isArray(o))do o=s[n],o!==void 0&&(e.push(s.time),t.push.apply(t,o)),s=r[i++];while(s!==void 0);else if(o.toArray!==void 0)do o=s[n],o!==void 0&&(e.push(s.time),o.toArray(t,t.length)),s=r[i++];while(s!==void 0);else do o=s[n],o!==void 0&&(e.push(s.time),t.push(o)),s=r[i++];while(s!==void 0)}class Xo{constructor(e,t,n,i){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=i!==void 0?i:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){const t=this.parameterPositions;let n=this._cachedIndex,i=t[n],s=t[n-1];e:{t:{let o;n:{i:if(!(e<i)){for(let a=n+2;;){if(i===void 0){if(e<s)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(s=i,i=t[++n],e<i)break t}o=t.length;break n}if(!(e>=s)){const a=t[1];e<a&&(n=2,s=a);for(let l=n-2;;){if(s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(i=s,s=t[--n-1],e>=s)break t}o=n,n=0;break n}break e}for(;n<o;){const a=n+o>>>1;e<t[a]?o=a:n=a+1}if(i=t[n],s=t[n-1],s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,s,i)}return this.interpolate_(n,s,e,i)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){const t=this.resultBuffer,n=this.sampleValues,i=this.valueSize,s=e*i;for(let o=0;o!==i;++o)t[o]=n[s+o];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}}class Wb extends Xo{constructor(e,t,n,i){super(e,t,n,i),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:fs,endingEnd:fs}}intervalChanged_(e,t,n){const i=this.parameterPositions;let s=e-2,o=e+1,a=i[s],l=i[o];if(a===void 0)switch(this.getSettings_().endingStart){case ps:s=e,a=2*t-n;break;case al:s=i.length-2,a=t+i[s]-i[s+1];break;default:s=e,a=n}if(l===void 0)switch(this.getSettings_().endingEnd){case ps:o=e,l=2*n-t;break;case al:o=1,l=n+i[1]-i[0];break;default:o=e-1,l=t}const c=(n-t)*.5,u=this.valueSize;this._weightPrev=c/(t-a),this._weightNext=c/(l-n),this._offsetPrev=s*u,this._offsetNext=o*u}interpolate_(e,t,n,i){const s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,u=this._offsetPrev,h=this._offsetNext,d=this._weightPrev,f=this._weightNext,_=(n-t)/(i-t),g=_*_,m=g*_,p=-d*m+2*d*g-d*_,v=(1+d)*m+(-1.5-2*d)*g+(-.5+d)*_+1,y=(-1-f)*m+(1.5+f)*g+.5*_,x=f*m-f*g;for(let E=0;E!==a;++E)s[E]=p*o[u+E]+v*o[c+E]+y*o[l+E]+x*o[h+E];return s}}class r_ extends Xo{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e,t,n,i){const s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,u=(n-t)/(i-t),h=1-u;for(let d=0;d!==a;++d)s[d]=o[c+d]*h+o[l+d]*u;return s}}class Xb extends Xo{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e){return this.copySampleValue_(e-1)}}class ai{constructor(e,t,n,i){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Ea(t,this.TimeBufferType),this.values=Ea(n,this.ValueBufferType),this.setInterpolation(i||this.DefaultInterpolation)}static toJSON(e){const t=e.constructor;let n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:Ea(e.times,Array),values:Ea(e.values,Array)};const i=e.getInterpolation();i!==e.DefaultInterpolation&&(n.interpolation=i)}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new Xb(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new r_(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Wb(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case Ao:t=this.InterpolantFactoryMethodDiscrete;break;case wo:t=this.InterpolantFactoryMethodLinear;break;case Ol:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){const n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Ao;case this.InterpolantFactoryMethodLinear:return wo;case this.InterpolantFactoryMethodSmooth:return Ol}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){const t=this.times;for(let n=0,i=t.length;n!==i;++n)t[n]+=e}return this}scale(e){if(e!==1){const t=this.times;for(let n=0,i=t.length;n!==i;++n)t[n]*=e}return this}trim(e,t){const n=this.times,i=n.length;let s=0,o=i-1;for(;s!==i&&n[s]<e;)++s;for(;o!==-1&&n[o]>t;)--o;if(++o,s!==0||o!==i){s>=o&&(o=Math.max(o,1),s=o-1);const a=this.getValueSize();this.times=n.slice(s,o),this.values=this.values.slice(s*a,o*a)}return this}validate(){let e=!0;const t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);const n=this.times,i=this.values,s=n.length;s===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let a=0;a!==s;a++){const l=n[a];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,l),e=!1;break}if(o!==null&&o>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,l,o),e=!1;break}o=l}if(i!==void 0&&Vb(i))for(let a=0,l=i.length;a!==l;++a){const c=i[a];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,c),e=!1;break}}return e}optimize(){const e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),i=this.getInterpolation()===Ol,s=e.length-1;let o=1;for(let a=1;a<s;++a){let l=!1;const c=e[a],u=e[a+1];if(c!==u&&(a!==1||c!==e[0]))if(i)l=!0;else{const h=a*n,d=h-n,f=h+n;for(let _=0;_!==n;++_){const g=t[h+_];if(g!==t[d+_]||g!==t[f+_]){l=!0;break}}}if(l){if(a!==o){e[o]=e[a];const h=a*n,d=o*n;for(let f=0;f!==n;++f)t[d+f]=t[h+f]}++o}}if(s>0){e[o]=e[s];for(let a=s*n,l=o*n,c=0;c!==n;++c)t[l+c]=t[a+c];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*n)):(this.times=e,this.values=t),this}clone(){const e=this.times.slice(),t=this.values.slice(),n=this.constructor,i=new n(this.name,e,t);return i.createInterpolant=this.createInterpolant,i}}ai.prototype.TimeBufferType=Float32Array;ai.prototype.ValueBufferType=Float32Array;ai.prototype.DefaultInterpolation=wo;class qs extends ai{constructor(e,t,n){super(e,t,n)}}qs.prototype.ValueTypeName="bool";qs.prototype.ValueBufferType=Array;qs.prototype.DefaultInterpolation=Ao;qs.prototype.InterpolantFactoryMethodLinear=void 0;qs.prototype.InterpolantFactoryMethodSmooth=void 0;class s_ extends ai{}s_.prototype.ValueTypeName="color";class Us extends ai{}Us.prototype.ValueTypeName="number";class qb extends Xo{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e,t,n,i){const s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(n-t)/(i-t);let c=e*a;for(let u=c+a;c!==u;c+=4)Un.slerpFlat(s,0,o,c-a,o,c,l);return s}}class Fs extends ai{InterpolantFactoryMethodLinear(e){return new qb(this.times,this.values,this.getValueSize(),e)}}Fs.prototype.ValueTypeName="quaternion";Fs.prototype.InterpolantFactoryMethodSmooth=void 0;class Ys extends ai{constructor(e,t,n){super(e,t,n)}}Ys.prototype.ValueTypeName="string";Ys.prototype.ValueBufferType=Array;Ys.prototype.DefaultInterpolation=Ao;Ys.prototype.InterpolantFactoryMethodLinear=void 0;Ys.prototype.InterpolantFactoryMethodSmooth=void 0;class Os extends ai{}Os.prototype.ValueTypeName="vector";class Bu{constructor(e="",t=-1,n=[],i=xh){this.name=e,this.tracks=n,this.duration=t,this.blendMode=i,this.uuid=qn(),this.duration<0&&this.resetDuration()}static parse(e){const t=[],n=e.tracks,i=1/(e.fps||1);for(let o=0,a=n.length;o!==a;++o)t.push($b(n[o]).scale(i));const s=new this(e.name,e.duration,t,e.blendMode);return s.uuid=e.uuid,s}static toJSON(e){const t=[],n=e.tracks,i={name:e.name,duration:e.duration,tracks:t,uuid:e.uuid,blendMode:e.blendMode};for(let s=0,o=n.length;s!==o;++s)t.push(ai.toJSON(n[s]));return i}static CreateFromMorphTargetSequence(e,t,n,i){const s=t.length,o=[];for(let a=0;a<s;a++){let l=[],c=[];l.push((a+s-1)%s,a,(a+1)%s),c.push(0,1,0);const u=Gb(l);l=Bf(l,1,u),c=Bf(c,1,u),!i&&l[0]===0&&(l.push(s),c.push(c[0])),o.push(new Us(".morphTargetInfluences["+t[a].name+"]",l,c).scale(1/n))}return new this(e,-1,o)}static findByName(e,t){let n=e;if(!Array.isArray(e)){const i=e;n=i.geometry&&i.geometry.animations||i.animations}for(let i=0;i<n.length;i++)if(n[i].name===t)return n[i];return null}static CreateClipsFromMorphTargetSequences(e,t,n){const i={},s=/^([\w-]*?)([\d]+)$/;for(let a=0,l=e.length;a<l;a++){const c=e[a],u=c.name.match(s);if(u&&u.length>1){const h=u[1];let d=i[h];d||(i[h]=d=[]),d.push(c)}}const o=[];for(const a in i)o.push(this.CreateFromMorphTargetSequence(a,i[a],t,n));return o}static parseAnimation(e,t){if(!e)return console.error("THREE.AnimationClip: No animation in JSONLoader data."),null;const n=function(h,d,f,_,g){if(f.length!==0){const m=[],p=[];i_(f,m,p,_),m.length!==0&&g.push(new h(d,m,p))}},i=[],s=e.name||"default",o=e.fps||30,a=e.blendMode;let l=e.length||-1;const c=e.hierarchy||[];for(let h=0;h<c.length;h++){const d=c[h].keys;if(!(!d||d.length===0))if(d[0].morphTargets){const f={};let _;for(_=0;_<d.length;_++)if(d[_].morphTargets)for(let g=0;g<d[_].morphTargets.length;g++)f[d[_].morphTargets[g]]=-1;for(const g in f){const m=[],p=[];for(let v=0;v!==d[_].morphTargets.length;++v){const y=d[_];m.push(y.time),p.push(y.morphTarget===g?1:0)}i.push(new Us(".morphTargetInfluence["+g+"]",m,p))}l=f.length*o}else{const f=".bones["+t[h].name+"]";n(Os,f+".position",d,"pos",i),n(Fs,f+".quaternion",d,"rot",i),n(Os,f+".scale",d,"scl",i)}}return i.length===0?null:new this(s,l,i,a)}resetDuration(){const e=this.tracks;let t=0;for(let n=0,i=e.length;n!==i;++n){const s=this.tracks[n];t=Math.max(t,s.times[s.times.length-1])}return this.duration=t,this}trim(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].trim(0,this.duration);return this}validate(){let e=!0;for(let t=0;t<this.tracks.length;t++)e=e&&this.tracks[t].validate();return e}optimize(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].optimize();return this}clone(){const e=[];for(let t=0;t<this.tracks.length;t++)e.push(this.tracks[t].clone());return new this.constructor(this.name,this.duration,e,this.blendMode)}toJSON(){return this.constructor.toJSON(this)}}function Yb(r){switch(r.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return Us;case"vector":case"vector2":case"vector3":case"vector4":return Os;case"color":return s_;case"quaternion":return Fs;case"bool":case"boolean":return qs;case"string":return Ys}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+r)}function $b(r){if(r.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");const e=Yb(r.type);if(r.times===void 0){const t=[],n=[];i_(r.keys,t,n,"value"),r.times=t,r.values=n}return e.parse!==void 0?e.parse(r):new e(r.name,r.times,r.values,r.interpolation)}const $i={enabled:!1,files:{},add:function(r,e){this.enabled!==!1&&(this.files[r]=e)},get:function(r){if(this.enabled!==!1)return this.files[r]},remove:function(r){delete this.files[r]},clear:function(){this.files={}}};class Zb{constructor(e,t,n){const i=this;let s=!1,o=0,a=0,l;const c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this.itemStart=function(u){a++,s===!1&&i.onStart!==void 0&&i.onStart(u,o,a),s=!0},this.itemEnd=function(u){o++,i.onProgress!==void 0&&i.onProgress(u,o,a),o===a&&(s=!1,i.onLoad!==void 0&&i.onLoad())},this.itemError=function(u){i.onError!==void 0&&i.onError(u)},this.resolveURL=function(u){return l?l(u):u},this.setURLModifier=function(u){return l=u,this},this.addHandler=function(u,h){return c.push(u,h),this},this.removeHandler=function(u){const h=c.indexOf(u);return h!==-1&&c.splice(h,2),this},this.getHandler=function(u){for(let h=0,d=c.length;h<d;h+=2){const f=c[h],_=c[h+1];if(f.global&&(f.lastIndex=0),f.test(u))return _}return null}}}const Kb=new Zb;class $s{constructor(e){this.manager=e!==void 0?e:Kb,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){const n=this;return new Promise(function(i,s){n.load(e,i,t,s)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}}$s.DEFAULT_MATERIAL_NAME="__DEFAULT";const mi={};class jb extends Error{constructor(e,t){super(e),this.response=t}}class o_ extends $s{constructor(e){super(e)}load(e,t,n,i){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);const s=$i.get(e);if(s!==void 0)return this.manager.itemStart(e),setTimeout(()=>{t&&t(s),this.manager.itemEnd(e)},0),s;if(mi[e]!==void 0){mi[e].push({onLoad:t,onProgress:n,onError:i});return}mi[e]=[],mi[e].push({onLoad:t,onProgress:n,onError:i});const o=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin"}),a=this.mimeType,l=this.responseType;fetch(o).then(c=>{if(c.status===200||c.status===0){if(c.status===0&&console.warn("THREE.FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||c.body===void 0||c.body.getReader===void 0)return c;const u=mi[e],h=c.body.getReader(),d=c.headers.get("X-File-Size")||c.headers.get("Content-Length"),f=d?parseInt(d):0,_=f!==0;let g=0;const m=new ReadableStream({start(p){v();function v(){h.read().then(({done:y,value:x})=>{if(y)p.close();else{g+=x.byteLength;const E=new ProgressEvent("progress",{lengthComputable:_,loaded:g,total:f});for(let b=0,T=u.length;b<T;b++){const w=u[b];w.onProgress&&w.onProgress(E)}p.enqueue(x),v()}},y=>{p.error(y)})}}});return new Response(m)}else throw new jb(`fetch for "${c.url}" responded with ${c.status}: ${c.statusText}`,c)}).then(c=>{switch(l){case"arraybuffer":return c.arrayBuffer();case"blob":return c.blob();case"document":return c.text().then(u=>new DOMParser().parseFromString(u,a));case"json":return c.json();default:if(a===void 0)return c.text();{const h=/charset="?([^;"\s]*)"?/i.exec(a),d=h&&h[1]?h[1].toLowerCase():void 0,f=new TextDecoder(d);return c.arrayBuffer().then(_=>f.decode(_))}}}).then(c=>{$i.add(e,c);const u=mi[e];delete mi[e];for(let h=0,d=u.length;h<d;h++){const f=u[h];f.onLoad&&f.onLoad(c)}}).catch(c=>{const u=mi[e];if(u===void 0)throw this.manager.itemError(e),c;delete mi[e];for(let h=0,d=u.length;h<d;h++){const f=u[h];f.onError&&f.onError(c)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}}class Jb extends $s{constructor(e){super(e)}load(e,t,n,i){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);const s=this,o=$i.get(e);if(o!==void 0)return s.manager.itemStart(e),setTimeout(function(){t&&t(o),s.manager.itemEnd(e)},0),o;const a=Ro("img");function l(){u(),$i.add(e,this),t&&t(this),s.manager.itemEnd(e)}function c(h){u(),i&&i(h),s.manager.itemError(e),s.manager.itemEnd(e)}function u(){a.removeEventListener("load",l,!1),a.removeEventListener("error",c,!1)}return a.addEventListener("load",l,!1),a.addEventListener("error",c,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),s.manager.itemStart(e),a.src=e,a}}class Qb extends $s{constructor(e){super(e)}load(e,t,n,i){const s=new Dt,o=new Jb(this.manager);return o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(e,function(a){s.image=a,s.needsUpdate=!0,t!==void 0&&t(s)},n,i),s}}class Dh extends St{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Ce(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){const t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}}const pc=new ze,kf=new N,zf=new N;class Nh{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new ke(512,512),this.map=null,this.mapPass=null,this.matrix=new ze,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Mh,this._frameExtents=new ke(1,1),this._viewportCount=1,this._viewports=[new nt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){const t=this.camera,n=this.matrix;kf.setFromMatrixPosition(e.matrixWorld),t.position.copy(kf),zf.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(zf),t.updateMatrixWorld(),pc.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(pc),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(pc)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}}class eE extends Nh{constructor(){super(new Bt(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1}updateMatrices(e){const t=this.camera,n=Ds*2*e.angle*this.focus,i=this.mapSize.width/this.mapSize.height,s=e.distance||t.far;(n!==t.fov||i!==t.aspect||s!==t.far)&&(t.fov=n,t.aspect=i,t.far=s,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this}}class tE extends Dh{constructor(e,t,n=0,i=Math.PI/3,s=0,o=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(St.DEFAULT_UP),this.updateMatrix(),this.target=new St,this.distance=n,this.angle=i,this.penumbra=s,this.decay=o,this.map=null,this.shadow=new eE}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}}const Hf=new ze,ro=new N,mc=new N;class nE extends Nh{constructor(){super(new Bt(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new ke(4,2),this._viewportCount=6,this._viewports=[new nt(2,1,1,1),new nt(0,1,1,1),new nt(3,1,1,1),new nt(1,1,1,1),new nt(3,0,1,1),new nt(1,0,1,1)],this._cubeDirections=[new N(1,0,0),new N(-1,0,0),new N(0,0,1),new N(0,0,-1),new N(0,1,0),new N(0,-1,0)],this._cubeUps=[new N(0,1,0),new N(0,1,0),new N(0,1,0),new N(0,1,0),new N(0,0,1),new N(0,0,-1)]}updateMatrices(e,t=0){const n=this.camera,i=this.matrix,s=e.distance||n.far;s!==n.far&&(n.far=s,n.updateProjectionMatrix()),ro.setFromMatrixPosition(e.matrixWorld),n.position.copy(ro),mc.copy(n.position),mc.add(this._cubeDirections[t]),n.up.copy(this._cubeUps[t]),n.lookAt(mc),n.updateMatrixWorld(),i.makeTranslation(-ro.x,-ro.y,-ro.z),Hf.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Hf)}}class iE extends Dh{constructor(e,t,n=0,i=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=i,this.shadow=new nE}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}}class rE extends Nh{constructor(){super(new bh(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class sE extends Dh{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(St.DEFAULT_UP),this.updateMatrix(),this.target=new St,this.shadow=new rE}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}}class vo{static decodeText(e){if(console.warn("THREE.LoaderUtils: decodeText() has been deprecated with r165 and will be removed with r175. Use TextDecoder instead."),typeof TextDecoder<"u")return new TextDecoder().decode(e);let t="";for(let n=0,i=e.length;n<i;n++)t+=String.fromCharCode(e[n]);try{return decodeURIComponent(escape(t))}catch{return t}}static extractUrlBase(e){const t=e.lastIndexOf("/");return t===-1?"./":e.slice(0,t+1)}static resolveURL(e,t){return typeof e!="string"||e===""?"":(/^https?:\/\//i.test(t)&&/^\//.test(e)&&(t=t.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(e)||/^data:.*,.*$/i.test(e)||/^blob:.*$/i.test(e)?e:t+e)}}class oE extends $s{constructor(e){super(e),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&console.warn("THREE.ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&console.warn("THREE.ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"}}setOptions(e){return this.options=e,this}load(e,t,n,i){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);const s=this,o=$i.get(e);if(o!==void 0){if(s.manager.itemStart(e),o.then){o.then(c=>{t&&t(c),s.manager.itemEnd(e)}).catch(c=>{i&&i(c)});return}return setTimeout(function(){t&&t(o),s.manager.itemEnd(e)},0),o}const a={};a.credentials=this.crossOrigin==="anonymous"?"same-origin":"include",a.headers=this.requestHeader;const l=fetch(e,a).then(function(c){return c.blob()}).then(function(c){return createImageBitmap(c,Object.assign(s.options,{colorSpaceConversion:"none"}))}).then(function(c){return $i.add(e,c),t&&t(c),s.manager.itemEnd(e),c}).catch(function(c){i&&i(c),$i.remove(e),s.manager.itemError(e),s.manager.itemEnd(e)});$i.add(e,l),s.manager.itemStart(e)}}class aE{constructor(e=!0){this.autoStart=e,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1}start(){this.startTime=Vf(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let e=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){const t=Vf();e=(t-this.oldTime)/1e3,this.oldTime=t,this.elapsedTime+=e}return e}}function Vf(){return performance.now()}class lE{constructor(e,t,n){this.binding=e,this.valueSize=n;let i,s,o;switch(t){case"quaternion":i=this._slerp,s=this._slerpAdditive,o=this._setAdditiveIdentityQuaternion,this.buffer=new Float64Array(n*6),this._workIndex=5;break;case"string":case"bool":i=this._select,s=this._select,o=this._setAdditiveIdentityOther,this.buffer=new Array(n*5);break;default:i=this._lerp,s=this._lerpAdditive,o=this._setAdditiveIdentityNumeric,this.buffer=new Float64Array(n*5)}this._mixBufferRegion=i,this._mixBufferRegionAdditive=s,this._setIdentity=o,this._origIndex=3,this._addIndex=4,this.cumulativeWeight=0,this.cumulativeWeightAdditive=0,this.useCount=0,this.referenceCount=0}accumulate(e,t){const n=this.buffer,i=this.valueSize,s=e*i+i;let o=this.cumulativeWeight;if(o===0){for(let a=0;a!==i;++a)n[s+a]=n[a];o=t}else{o+=t;const a=t/o;this._mixBufferRegion(n,s,0,a,i)}this.cumulativeWeight=o}accumulateAdditive(e){const t=this.buffer,n=this.valueSize,i=n*this._addIndex;this.cumulativeWeightAdditive===0&&this._setIdentity(),this._mixBufferRegionAdditive(t,i,0,e,n),this.cumulativeWeightAdditive+=e}apply(e){const t=this.valueSize,n=this.buffer,i=e*t+t,s=this.cumulativeWeight,o=this.cumulativeWeightAdditive,a=this.binding;if(this.cumulativeWeight=0,this.cumulativeWeightAdditive=0,s<1){const l=t*this._origIndex;this._mixBufferRegion(n,i,l,1-s,t)}o>0&&this._mixBufferRegionAdditive(n,i,this._addIndex*t,1,t);for(let l=t,c=t+t;l!==c;++l)if(n[l]!==n[l+t]){a.setValue(n,i);break}}saveOriginalState(){const e=this.binding,t=this.buffer,n=this.valueSize,i=n*this._origIndex;e.getValue(t,i);for(let s=n,o=i;s!==o;++s)t[s]=t[i+s%n];this._setIdentity(),this.cumulativeWeight=0,this.cumulativeWeightAdditive=0}restoreOriginalState(){const e=this.valueSize*3;this.binding.setValue(this.buffer,e)}_setAdditiveIdentityNumeric(){const e=this._addIndex*this.valueSize,t=e+this.valueSize;for(let n=e;n<t;n++)this.buffer[n]=0}_setAdditiveIdentityQuaternion(){this._setAdditiveIdentityNumeric(),this.buffer[this._addIndex*this.valueSize+3]=1}_setAdditiveIdentityOther(){const e=this._origIndex*this.valueSize,t=this._addIndex*this.valueSize;for(let n=0;n<this.valueSize;n++)this.buffer[t+n]=this.buffer[e+n]}_select(e,t,n,i,s){if(i>=.5)for(let o=0;o!==s;++o)e[t+o]=e[n+o]}_slerp(e,t,n,i){Un.slerpFlat(e,t,e,t,e,n,i)}_slerpAdditive(e,t,n,i,s){const o=this._workIndex*s;Un.multiplyQuaternionsFlat(e,o,e,t,e,n),Un.slerpFlat(e,t,e,t,e,o,i)}_lerp(e,t,n,i,s){const o=1-i;for(let a=0;a!==s;++a){const l=t+a;e[l]=e[l]*o+e[n+a]*i}}_lerpAdditive(e,t,n,i,s){for(let o=0;o!==s;++o){const a=t+o;e[a]=e[a]+e[n+o]*i}}}const Uh="\\[\\]\\.:\\/",cE=new RegExp("["+Uh+"]","g"),Fh="[^"+Uh+"]",uE="[^"+Uh.replace("\\.","")+"]",hE=/((?:WC+[\/:])*)/.source.replace("WC",Fh),dE=/(WCOD+)?/.source.replace("WCOD",uE),fE=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Fh),pE=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Fh),mE=new RegExp("^"+hE+dE+fE+pE+"$"),_E=["material","materials","bones","map"];class gE{constructor(e,t,n){const i=n||ot.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,i)}getValue(e,t){this.bind();const n=this._targetGroup.nCachedObjects_,i=this._bindings[n];i!==void 0&&i.getValue(e,t)}setValue(e,t){const n=this._bindings;for(let i=this._targetGroup.nCachedObjects_,s=n.length;i!==s;++i)n[i].setValue(e,t)}bind(){const e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){const e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}}class ot{constructor(e,t,n){this.path=t,this.parsedPath=n||ot.parseTrackName(t),this.node=ot.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new ot.Composite(e,t,n):new ot(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(cE,"")}static parseTrackName(e){const t=mE.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);const n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},i=n.nodeName&&n.nodeName.lastIndexOf(".");if(i!==void 0&&i!==-1){const s=n.nodeName.substring(i+1);_E.indexOf(s)!==-1&&(n.nodeName=n.nodeName.substring(0,i),n.objectName=s)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){const n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){const n=function(s){for(let o=0;o<s.length;o++){const a=s[o];if(a.name===t||a.uuid===t)return a;const l=n(a.children);if(l)return l}return null},i=n(e.children);if(i)return i}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){const n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)e[t++]=n[i]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){const n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=e[t++]}_setValue_array_setNeedsUpdate(e,t){const n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){const n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node;const t=this.parsedPath,n=t.objectName,i=t.propertyName;let s=t.propertyIndex;if(e||(e=ot.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=t.objectIndex;switch(n){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let u=0;u<e.length;u++)if(e[u].name===c){c=u;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(c!==void 0){if(e[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}const o=e[i];if(o===void 0){const c=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+i+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.needsUpdate!==void 0?a=this.Versioning.NeedsUpdate:e.matrixWorldNeedsUpdate!==void 0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(s!==void 0){if(i==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[s]!==void 0&&(s=e.morphTargetDictionary[s])}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=s}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=i;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}}ot.Composite=gE;ot.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};ot.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};ot.prototype.GetterByBindingType=[ot.prototype._getValue_direct,ot.prototype._getValue_array,ot.prototype._getValue_arrayElement,ot.prototype._getValue_toArray];ot.prototype.SetterByBindingTypeAndVersioning=[[ot.prototype._setValue_direct,ot.prototype._setValue_direct_setNeedsUpdate,ot.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[ot.prototype._setValue_array,ot.prototype._setValue_array_setNeedsUpdate,ot.prototype._setValue_array_setMatrixWorldNeedsUpdate],[ot.prototype._setValue_arrayElement,ot.prototype._setValue_arrayElement_setNeedsUpdate,ot.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[ot.prototype._setValue_fromArray,ot.prototype._setValue_fromArray_setNeedsUpdate,ot.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];class vE{constructor(e,t,n=null,i=t.blendMode){this._mixer=e,this._clip=t,this._localRoot=n,this.blendMode=i;const s=t.tracks,o=s.length,a=new Array(o),l={endingStart:fs,endingEnd:fs};for(let c=0;c!==o;++c){const u=s[c].createInterpolant(null);a[c]=u,u.settings=l}this._interpolantSettings=l,this._interpolants=a,this._propertyBindings=new Array(o),this._cacheIndex=null,this._byClipCacheIndex=null,this._timeScaleInterpolant=null,this._weightInterpolant=null,this.loop=q0,this._loopCount=-1,this._startTime=null,this.time=0,this.timeScale=1,this._effectiveTimeScale=1,this.weight=1,this._effectiveWeight=1,this.repetitions=1/0,this.paused=!1,this.enabled=!0,this.clampWhenFinished=!1,this.zeroSlopeAtStart=!0,this.zeroSlopeAtEnd=!0}play(){return this._mixer._activateAction(this),this}stop(){return this._mixer._deactivateAction(this),this.reset()}reset(){return this.paused=!1,this.enabled=!0,this.time=0,this._loopCount=-1,this._startTime=null,this.stopFading().stopWarping()}isRunning(){return this.enabled&&!this.paused&&this.timeScale!==0&&this._startTime===null&&this._mixer._isActiveAction(this)}isScheduled(){return this._mixer._isActiveAction(this)}startAt(e){return this._startTime=e,this}setLoop(e,t){return this.loop=e,this.repetitions=t,this}setEffectiveWeight(e){return this.weight=e,this._effectiveWeight=this.enabled?e:0,this.stopFading()}getEffectiveWeight(){return this._effectiveWeight}fadeIn(e){return this._scheduleFading(e,0,1)}fadeOut(e){return this._scheduleFading(e,1,0)}crossFadeFrom(e,t,n){if(e.fadeOut(t),this.fadeIn(t),n){const i=this._clip.duration,s=e._clip.duration,o=s/i,a=i/s;e.warp(1,o,t),this.warp(a,1,t)}return this}crossFadeTo(e,t,n){return e.crossFadeFrom(this,t,n)}stopFading(){const e=this._weightInterpolant;return e!==null&&(this._weightInterpolant=null,this._mixer._takeBackControlInterpolant(e)),this}setEffectiveTimeScale(e){return this.timeScale=e,this._effectiveTimeScale=this.paused?0:e,this.stopWarping()}getEffectiveTimeScale(){return this._effectiveTimeScale}setDuration(e){return this.timeScale=this._clip.duration/e,this.stopWarping()}syncWith(e){return this.time=e.time,this.timeScale=e.timeScale,this.stopWarping()}halt(e){return this.warp(this._effectiveTimeScale,0,e)}warp(e,t,n){const i=this._mixer,s=i.time,o=this.timeScale;let a=this._timeScaleInterpolant;a===null&&(a=i._lendControlInterpolant(),this._timeScaleInterpolant=a);const l=a.parameterPositions,c=a.sampleValues;return l[0]=s,l[1]=s+n,c[0]=e/o,c[1]=t/o,this}stopWarping(){const e=this._timeScaleInterpolant;return e!==null&&(this._timeScaleInterpolant=null,this._mixer._takeBackControlInterpolant(e)),this}getMixer(){return this._mixer}getClip(){return this._clip}getRoot(){return this._localRoot||this._mixer._root}_update(e,t,n,i){if(!this.enabled){this._updateWeight(e);return}const s=this._startTime;if(s!==null){const l=(e-s)*n;l<0||n===0?t=0:(this._startTime=null,t=n*l)}t*=this._updateTimeScale(e);const o=this._updateTime(t),a=this._updateWeight(e);if(a>0){const l=this._interpolants,c=this._propertyBindings;switch(this.blendMode){case $0:for(let u=0,h=l.length;u!==h;++u)l[u].evaluate(o),c[u].accumulateAdditive(a);break;case xh:default:for(let u=0,h=l.length;u!==h;++u)l[u].evaluate(o),c[u].accumulate(i,a)}}}_updateWeight(e){let t=0;if(this.enabled){t=this.weight;const n=this._weightInterpolant;if(n!==null){const i=n.evaluate(e)[0];t*=i,e>n.parameterPositions[1]&&(this.stopFading(),i===0&&(this.enabled=!1))}}return this._effectiveWeight=t,t}_updateTimeScale(e){let t=0;if(!this.paused){t=this.timeScale;const n=this._timeScaleInterpolant;if(n!==null){const i=n.evaluate(e)[0];t*=i,e>n.parameterPositions[1]&&(this.stopWarping(),t===0?this.paused=!0:this.timeScale=t)}}return this._effectiveTimeScale=t,t}_updateTime(e){const t=this._clip.duration,n=this.loop;let i=this.time+e,s=this._loopCount;const o=n===Y0;if(e===0)return s===-1?i:o&&(s&1)===1?t-i:i;if(n===X0){s===-1&&(this._loopCount=0,this._setEndings(!0,!0,!1));e:{if(i>=t)i=t;else if(i<0)i=0;else{this.time=i;break e}this.clampWhenFinished?this.paused=!0:this.enabled=!1,this.time=i,this._mixer.dispatchEvent({type:"finished",action:this,direction:e<0?-1:1})}}else{if(s===-1&&(e>=0?(s=0,this._setEndings(!0,this.repetitions===0,o)):this._setEndings(this.repetitions===0,!0,o)),i>=t||i<0){const a=Math.floor(i/t);i-=t*a,s+=Math.abs(a);const l=this.repetitions-s;if(l<=0)this.clampWhenFinished?this.paused=!0:this.enabled=!1,i=e>0?t:0,this.time=i,this._mixer.dispatchEvent({type:"finished",action:this,direction:e>0?1:-1});else{if(l===1){const c=e<0;this._setEndings(c,!c,o)}else this._setEndings(!1,!1,o);this._loopCount=s,this.time=i,this._mixer.dispatchEvent({type:"loop",action:this,loopDelta:a})}}else this.time=i;if(o&&(s&1)===1)return t-i}return i}_setEndings(e,t,n){const i=this._interpolantSettings;n?(i.endingStart=ps,i.endingEnd=ps):(e?i.endingStart=this.zeroSlopeAtStart?ps:fs:i.endingStart=al,t?i.endingEnd=this.zeroSlopeAtEnd?ps:fs:i.endingEnd=al)}_scheduleFading(e,t,n){const i=this._mixer,s=i.time;let o=this._weightInterpolant;o===null&&(o=i._lendControlInterpolant(),this._weightInterpolant=o);const a=o.parameterPositions,l=o.sampleValues;return a[0]=s,l[0]=t,a[1]=s+e,l[1]=n,this}}const xE=new Float32Array(1);class yE extends zr{constructor(e){super(),this._root=e,this._initMemoryManager(),this._accuIndex=0,this.time=0,this.timeScale=1}_bindAction(e,t){const n=e._localRoot||this._root,i=e._clip.tracks,s=i.length,o=e._propertyBindings,a=e._interpolants,l=n.uuid,c=this._bindingsByRootAndName;let u=c[l];u===void 0&&(u={},c[l]=u);for(let h=0;h!==s;++h){const d=i[h],f=d.name;let _=u[f];if(_!==void 0)++_.referenceCount,o[h]=_;else{if(_=o[h],_!==void 0){_._cacheIndex===null&&(++_.referenceCount,this._addInactiveBinding(_,l,f));continue}const g=t&&t._propertyBindings[h].binding.parsedPath;_=new lE(ot.create(n,f,g),d.ValueTypeName,d.getValueSize()),++_.referenceCount,this._addInactiveBinding(_,l,f),o[h]=_}a[h].resultBuffer=_.buffer}}_activateAction(e){if(!this._isActiveAction(e)){if(e._cacheIndex===null){const n=(e._localRoot||this._root).uuid,i=e._clip.uuid,s=this._actionsByClip[i];this._bindAction(e,s&&s.knownActions[0]),this._addInactiveAction(e,i,n)}const t=e._propertyBindings;for(let n=0,i=t.length;n!==i;++n){const s=t[n];s.useCount++===0&&(this._lendBinding(s),s.saveOriginalState())}this._lendAction(e)}}_deactivateAction(e){if(this._isActiveAction(e)){const t=e._propertyBindings;for(let n=0,i=t.length;n!==i;++n){const s=t[n];--s.useCount===0&&(s.restoreOriginalState(),this._takeBackBinding(s))}this._takeBackAction(e)}}_initMemoryManager(){this._actions=[],this._nActiveActions=0,this._actionsByClip={},this._bindings=[],this._nActiveBindings=0,this._bindingsByRootAndName={},this._controlInterpolants=[],this._nActiveControlInterpolants=0;const e=this;this.stats={actions:{get total(){return e._actions.length},get inUse(){return e._nActiveActions}},bindings:{get total(){return e._bindings.length},get inUse(){return e._nActiveBindings}},controlInterpolants:{get total(){return e._controlInterpolants.length},get inUse(){return e._nActiveControlInterpolants}}}}_isActiveAction(e){const t=e._cacheIndex;return t!==null&&t<this._nActiveActions}_addInactiveAction(e,t,n){const i=this._actions,s=this._actionsByClip;let o=s[t];if(o===void 0)o={knownActions:[e],actionByRoot:{}},e._byClipCacheIndex=0,s[t]=o;else{const a=o.knownActions;e._byClipCacheIndex=a.length,a.push(e)}e._cacheIndex=i.length,i.push(e),o.actionByRoot[n]=e}_removeInactiveAction(e){const t=this._actions,n=t[t.length-1],i=e._cacheIndex;n._cacheIndex=i,t[i]=n,t.pop(),e._cacheIndex=null;const s=e._clip.uuid,o=this._actionsByClip,a=o[s],l=a.knownActions,c=l[l.length-1],u=e._byClipCacheIndex;c._byClipCacheIndex=u,l[u]=c,l.pop(),e._byClipCacheIndex=null;const h=a.actionByRoot,d=(e._localRoot||this._root).uuid;delete h[d],l.length===0&&delete o[s],this._removeInactiveBindingsForAction(e)}_removeInactiveBindingsForAction(e){const t=e._propertyBindings;for(let n=0,i=t.length;n!==i;++n){const s=t[n];--s.referenceCount===0&&this._removeInactiveBinding(s)}}_lendAction(e){const t=this._actions,n=e._cacheIndex,i=this._nActiveActions++,s=t[i];e._cacheIndex=i,t[i]=e,s._cacheIndex=n,t[n]=s}_takeBackAction(e){const t=this._actions,n=e._cacheIndex,i=--this._nActiveActions,s=t[i];e._cacheIndex=i,t[i]=e,s._cacheIndex=n,t[n]=s}_addInactiveBinding(e,t,n){const i=this._bindingsByRootAndName,s=this._bindings;let o=i[t];o===void 0&&(o={},i[t]=o),o[n]=e,e._cacheIndex=s.length,s.push(e)}_removeInactiveBinding(e){const t=this._bindings,n=e.binding,i=n.rootNode.uuid,s=n.path,o=this._bindingsByRootAndName,a=o[i],l=t[t.length-1],c=e._cacheIndex;l._cacheIndex=c,t[c]=l,t.pop(),delete a[s],Object.keys(a).length===0&&delete o[i]}_lendBinding(e){const t=this._bindings,n=e._cacheIndex,i=this._nActiveBindings++,s=t[i];e._cacheIndex=i,t[i]=e,s._cacheIndex=n,t[n]=s}_takeBackBinding(e){const t=this._bindings,n=e._cacheIndex,i=--this._nActiveBindings,s=t[i];e._cacheIndex=i,t[i]=e,s._cacheIndex=n,t[n]=s}_lendControlInterpolant(){const e=this._controlInterpolants,t=this._nActiveControlInterpolants++;let n=e[t];return n===void 0&&(n=new r_(new Float32Array(2),new Float32Array(2),1,xE),n.__cacheIndex=t,e[t]=n),n}_takeBackControlInterpolant(e){const t=this._controlInterpolants,n=e.__cacheIndex,i=--this._nActiveControlInterpolants,s=t[i];e.__cacheIndex=i,t[i]=e,s.__cacheIndex=n,t[n]=s}clipAction(e,t,n){const i=t||this._root,s=i.uuid;let o=typeof e=="string"?Bu.findByName(i,e):e;const a=o!==null?o.uuid:e,l=this._actionsByClip[a];let c=null;if(n===void 0&&(o!==null?n=o.blendMode:n=xh),l!==void 0){const h=l.actionByRoot[s];if(h!==void 0&&h.blendMode===n)return h;c=l.knownActions[0],o===null&&(o=c._clip)}if(o===null)return null;const u=new vE(this,o,t,n);return this._bindAction(u,c),this._addInactiveAction(u,a,s),u}existingAction(e,t){const n=t||this._root,i=n.uuid,s=typeof e=="string"?Bu.findByName(n,e):e,o=s?s.uuid:e,a=this._actionsByClip[o];return a!==void 0&&a.actionByRoot[i]||null}stopAllAction(){const e=this._actions,t=this._nActiveActions;for(let n=t-1;n>=0;--n)e[n].stop();return this}update(e){e*=this.timeScale;const t=this._actions,n=this._nActiveActions,i=this.time+=e,s=Math.sign(e),o=this._accuIndex^=1;for(let c=0;c!==n;++c)t[c]._update(i,e,s,o);const a=this._bindings,l=this._nActiveBindings;for(let c=0;c!==l;++c)a[c].apply(o);return this}setTime(e){this.time=0;for(let t=0;t<this._actions.length;t++)this._actions[t].time=0;return this.update(e)}getRoot(){return this._root}uncacheClip(e){const t=this._actions,n=e.uuid,i=this._actionsByClip,s=i[n];if(s!==void 0){const o=s.knownActions;for(let a=0,l=o.length;a!==l;++a){const c=o[a];this._deactivateAction(c);const u=c._cacheIndex,h=t[t.length-1];c._cacheIndex=null,c._byClipCacheIndex=null,h._cacheIndex=u,t[u]=h,t.pop(),this._removeInactiveBindingsForAction(c)}delete i[n]}}uncacheRoot(e){const t=e.uuid,n=this._actionsByClip;for(const o in n){const a=n[o].actionByRoot,l=a[t];l!==void 0&&(this._deactivateAction(l),this._removeInactiveAction(l))}const i=this._bindingsByRootAndName,s=i[t];if(s!==void 0)for(const o in s){const a=s[o];a.restoreOriginalState(),this._removeInactiveBinding(a)}}uncacheAction(e,t){const n=this.existingAction(e,t);n!==null&&(this._deactivateAction(n),this._removeInactiveAction(n))}}const Gf=new ze;class SE{constructor(e,t,n=0,i=1/0){this.ray=new Ho(e,t),this.near=n,this.far=i,this.camera=null,this.layers=new Sh,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,(t.near+t.far)/(t.near-t.far)).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):console.error("THREE.Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return Gf.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Gf),this}intersectObject(e,t=!0,n=[]){return ku(e,this,n,t),n.sort(Wf),n}intersectObjects(e,t=!0,n=[]){for(let i=0,s=e.length;i<s;i++)ku(e[i],this,n,t);return n.sort(Wf),n}}function Wf(r,e){return r.distance-e.distance}function ku(r,e,t,n){let i=!0;if(r.layers.test(e.layers)&&r.raycast(e,t)===!1&&(i=!1),i===!0&&n===!0){const s=r.children;for(let o=0,a=s.length;o<a;o++)ku(s[o],e,t,!0)}}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:hh}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=hh);const wl=`
vec3 mod289(vec3 x) { return x - floor(x * (1.0 / 289.0)) * 289.0; }
vec2 mod289(vec2 x) { return x - floor(x * (1.0 / 289.0)) * 289.0; }
vec3 permute(vec3 x) { return mod289(((x * 34.0) + 1.0) * x); }
float snoise(vec2 v) {
  const vec4 C = vec4(0.211324865405187, 0.366025403784439,
                     -0.577350269189626, 0.024390243902439);
  vec2 i = floor(v + dot(v, C.yy));
  vec2 x0 = v - i + dot(i, C.xx);
  vec2 i1 = (x0.x > x0.y) ? vec2(1.0, 0.0) : vec2(0.0, 1.0);
  vec4 x12 = x0.xyxy + C.xxzz;
  x12.xy -= i1;
  i = mod289(i);
  vec3 p = permute(permute(i.y + vec3(0.0, i1.y, 1.0))
                + i.x + vec3(0.0, i1.x, 1.0));
  vec3 m = max(0.5 - vec3(dot(x0, x0), dot(x12.xy, x12.xy), dot(x12.zw, x12.zw)),
               0.0);
  m = m * m;
  m = m * m;
  vec3 x = 2.0 * fract(p * C.www) - 1.0;
  vec3 h = abs(x) - 0.5;
  vec3 ox = floor(x + 0.5);
  vec3 a0 = x - ox;
  m *= 1.79284291400159 - 0.85373472095314 * (a0 * a0 + h * h);
  vec3 g;
  g.x  = a0.x  * x0.x  + h.x  * x0.y;
  g.yz = a0.yz * x12.xz + h.yz * x12.yw;
  return 130.0 * dot(m, g);
}
`,a_=`
${wl}
uniform float uTime;
uniform float uNoiseScale;
uniform float uDisplacement;
uniform float uFocusX;
uniform float uFocusZ;
uniform float uWaveFalloff;
uniform float uBaseAmplitude;
uniform float uBaseSpeed;
uniform float uBaseWavelength;
uniform float uCorridorWidth;
uniform float uCorridorHeight;
uniform float uCorridorSharpness;
uniform float uParticleLift;
uniform float uParticleSize;
uniform float uParticleSizeMax;
uniform float uParticleXZJitter;
uniform float uParticleYJitter;
uniform float uCameraZ;
uniform float uParticleZRange;
uniform float uTunnelProgress;
uniform float uTunnelRadius;
uniform float uTunnelCenterX;
uniform float uTunnelCenterY;
uniform float uTunnelScatter;
uniform float uTunnelSpiralTurns;
uniform float uTunnelSpiralPitch;
uniform float uTunnelRotSpeed;
uniform float uTunnelWiggle;
uniform float uTunnelPulseSpeed;
uniform float uTunnelPulseWidth;
uniform float uTunnelPulseBoost;
uniform float uTunnelPulsePeriod;
uniform float uTunnelBreathAmp;
uniform float uTunnelBreathSpeed;
uniform float uIntroLinear;
// Ambient-Swell (User 2026-08-21: „floatiges Gefühl in allen
// Sections"): globale Dünung, unabhängig von Maus und Fokus-Welle.
uniform float uSwellAmp;
uniform float uSwellSpeed;
uniform float uPassIndex;
// Outro-Zerstäuben: 0..1 über das Dissolve-Fenster (main.js).
uniform float uDissolve;
// Tunnelende (Outro): Partikel mit Welt-Z < uEndZ (vor der Kamera,
// Fahrtrichtung −Z) sind unsichtbar — weiche Kante uEndSoft.
uniform float uEndZ;
uniform float uEndSoft;
// CTA-Hase (2026-10-14): Loch im Teppich, wo er sich herauszieht —
// Welt-XZ-Mitte, Radius, Stärke 0..1 (main.js aus ctaRabbit.pull()).
uniform vec2 uPullCenter;
uniform float uPullRadius;
uniform float uPullAmt;
// Gerichtete Tunnel-Uhr (main.js): läuft mit der FAHRTRICHTUNG — rückwärts
// laufen Spiral-Rotation und Puls-Wellen von der Kamera weg statt auf
// sie zu (User 2026-09-08: „rückwärts soll alles nur reversed sein").
uniform float uFlow;
// NDC-Bullseye-Hover: Cursor in NDC, Aktivität von der Maus-
// geschwindigkeit getrieben; nur im Tunnelmodus aktiv.
uniform vec2 uCursorNDC;
uniform float uHoverNActive;
uniform float uHoverNRadius;
uniform float uHoverNScale;
uniform float uHoverNRepel;
attribute float aRandom;
varying float vAlphaScale;
varying float vFocusR;
varying float vCamForward;
varying float vTunnelMix;
varying float vHoverFall;

// Terrain-Höhe: 2-Oktaven-Simplex + zeitgetriebener Träger vom
// Fokuspunkt + Korridor-Wände (Tal entlang der Kamera-X-Achse).
float computeDisplacement(vec2 posXZ) {
  float n1 = snoise(posXZ * uNoiseScale);
  float n2 = snoise(posXZ * uNoiseScale * 2.5) * 0.45;
  float disp = (n1 + n2) * uDisplacement;
  float focusR = length(posXZ - vec2(uFocusX, uFocusZ));
  float falloffFocus = exp(-focusR * uWaveFalloff);
  float baseWl = max(uBaseWavelength, 0.0001);
  float basePhase = focusR * (6.2831853 / baseWl) - uTime * uBaseSpeed;
  disp += sin(basePhase) * uBaseAmplitude * falloffFocus;
  // Ambient-Swell: zwei kreuzende Wanderwellen über die GANZE Ebene
  // (kein Falloff) — das Feld atmet auch bei ruhender Maus. Frequenzen
  // bewusst inkommensurabel, damit kein sichtbares Gitter-Muster
  // entsteht; die zweite Welle läuft gegenläufig.
  disp += (sin(posXZ.x * 1.13 + posXZ.y * 0.41 + uTime * uSwellSpeed)
    * 0.6
    + sin(posXZ.y * 0.79 - posXZ.x * 0.33 - uTime * uSwellSpeed * 0.77)
    * 0.4) * uSwellAmp;
  if (uCorridorHeight > 0.0001) {
    float d = max(abs(posXZ.x) - uCorridorWidth, 0.0);
    disp += pow(d, max(uCorridorSharpness, 0.001)) * uCorridorHeight;
  }
  return disp;
}

void main() {
  vec3 localPos = position;
  // Pass-verschobener Zufall — Duplikat-Passes streuen anders.
  float effRandom = fract(aRandom + uPassIndex * 0.3759);
  float r1 = fract(effRandom * 13.31);
  float r2 = fract(effRandom * 71.17);
  localPos.xz += (vec2(r1, r2) - 0.5) * uParticleXZJitter;

  // Z-Wrap: Partikel bleibt immer in ±zRange/2 um die Kamera.
  float worldX = localPos.x;
  float worldZ = localPos.z;
  float zRange = max(uParticleZRange, 1.0);
  float relZ = worldZ - uCameraZ;
  relZ = mod(relZ + zRange * 0.5, zRange) - zRange * 0.5;
  worldZ = uCameraZ + relZ;

  float disp = computeDisplacement(vec2(worldX, worldZ));
  float worldY = disp + uParticleLift
    + (fract(effRandom * 91.7) - 0.5) * uParticleYJitter;
  vec3 worldXYZ = vec3(worldX, worldY, worldZ);

  // Tunnel-Morph: Spiral-Zylinder um (uTunnelCenterX/Y, worldZ).
  if (uTunnelProgress > 0.0001) {
    float scatter = (fract(effRandom * 41.7) - 0.5) * uTunnelScatter;
    float tRad = uTunnelRadius + scatter;
    float baseAngle = effRandom * 6.2831853;
    // STATISCHES position.z, nicht das gewrappte worldZ — sonst
    // kämpft die Spiralstruktur mit der Scrollrichtung.
    float zAngle = position.z * uTunnelSpiralPitch;
    float turnAngle = baseAngle * uTunnelSpiralTurns + zAngle
      + uFlow * uTunnelRotSpeed;
    vec3 wiggle = vec3(
      sin(uTime * 0.73 + effRandom * 17.0),
      sin(uTime * 0.97 + effRandom * 31.0),
      sin(uTime * 1.11 + effRandom * 23.0)
    ) * uTunnelWiggle * uTunnelProgress;
    vec3 tunnelXYZ = vec3(
      uTunnelCenterX + cos(turnAngle) * tRad,
      uTunnelCenterY + sin(turnAngle) * tRad,
      worldZ
    ) + wiggle;
    worldXYZ = mix(worldXYZ, tunnelXYZ, uTunnelProgress);
  }

  // Zerstäuben (Outro): die Formation verliert den Halt — Drift
  // radial von der Tunnelachse weg + Sog nach vorne, pro Partikel
  // über effRandom gestaffelt (delay 0..0.45 wie der Hero-Hasen-
  // Dissolve). Reine Funktion von uDissolve ⇒ rückwärts scrollen
  // setzt den Tunnel wieder zusammen.
  float dissolveT = 0.0;
  if (uDissolve > 0.0001 && uTunnelProgress > 0.0001) {
    float dDelay = fract(effRandom * 57.13) * 0.45;
    dissolveT = clamp(
      (uDissolve - dDelay) / max(1.0 - dDelay, 0.0001), 0.0, 1.0);
    // Feld-Rückkehr der CTA: sinkt der Tunnel-Progress, klingt der
    // Dissolve WEICH aus (Alpha/Size kehren zurück) statt bei
    // progress≈0 hart zu poppen — der Staub morpht sichtbar ins Feld.
    dissolveT *= smoothstep(0.0, 0.4, uTunnelProgress);
    float dd = dissolveT * dissolveT;
    vec2 fromAxis = worldXYZ.xy - vec2(uTunnelCenterX, uTunnelCenterY);
    vec2 radial = fromAxis / max(length(fromAxis), 0.0001);
    vec3 drift = vec3(
      radial * (2.0 + fract(effRandom * 3.77) * 5.0),
      -(1.0 + fract(effRandom * 9.13) * 2.0)
    );
    worldXYZ += drift * dd * uTunnelProgress;
  }

  vec4 mvPos = viewMatrix * vec4(worldXYZ, 1.0);
  gl_Position = projectionMatrix * mvPos;
  vCamForward = cameraPosition.z - worldXYZ.z;
  vTunnelMix = clamp(uTunnelProgress, 0.0, 1.0);

  // Pixel-direkte Größe + geflattete Perspektive im Tunnel.
  // Groessen-Mix (User 2026-08-21, ersetzt den symmetrischen
  // ±Jitter): der bisherige Look ist die UNTERKANTE (1.0), nach oben
  // bis uParticleSizeMax (3x). Eigener Hash statt effRandom, damit
  // die Groesse nicht mit Scatter/Winkel korreliert; pow 1.8 biased
  // zur Unterkante — die grossen Punkte sind Akzente, nicht die Masse.
  float sizeRand = mix(1.0, uParticleSizeMax,
                       pow(fract(effRandom * 57.31), 1.8));
  float depthAtten = clamp(8.0 / max(-mvPos.z, 0.5), 0.4, 1.6);
  depthAtten = mix(depthAtten, 1.0, uTunnelProgress);

  // Puls-Band: rast von der Kamera in die Tiefe, wrappt pro Periode.
  float tPeriod = max(uTunnelPulsePeriod, 0.0001);
  float tTau = mod(uFlow, tPeriod) / tPeriod;
  float bandDist = tTau * tPeriod * uTunnelPulseSpeed;
  float bandZ = uCameraZ - bandDist;
  float bandDelta = abs(worldZ - bandZ);
  float bandBell = smoothstep(max(uTunnelPulseWidth, 0.0001), 0.0, bandDelta);
  float tunnelPulse = bandBell * uTunnelPulseBoost * uTunnelProgress;

  // Breathing: langsames per-Partikel-Pumpen im Tunnel.
  float breath = sin(uTime * uTunnelBreathSpeed + effRandom * 6.2831853);
  float breathMul = 1.0 + breath * uTunnelBreathAmp * uTunnelProgress;

  // NDC-Bullseye-Hover — Falloff exp(-d²/r²) über die NDC-Distanz
  // plus Radial-Bell + Tangential-Swirl-PUSH, damit Partikel um den
  // Cursor herumgleiten statt stumpf weggeschoben zu werden.
  float hoverFall = 0.0;
  vec2 pushNDC = vec2(0.0);
  if (uHoverNActive > 0.0 && uTunnelProgress > 0.0001) {
    vec2 partNDC = gl_Position.xy / max(gl_Position.w, 0.0001);
    vec2 toCursor = partNDC - uCursorNDC;
    float dn = length(toCursor);
    hoverFall = exp(
      -(dn * dn) / max(uHoverNRadius * uHoverNRadius, 0.0001)
    ) * uHoverNActive;
    if (uHoverNRepel > 0.0001) {
      float r = max(uHoverNRadius, 0.0001);
      float t2 = dn / r;
      float radial = t2 * exp(1.0 - t2 * t2);
      vec2 dir = toCursor / max(dn, 0.0001);
      vec2 tangent = vec2(-dir.y, dir.x);
      pushNDC = (dir * radial + tangent * radial * 0.35)
        * uHoverNRepel * 0.5 * uHoverNActive;
    }
  }
  gl_Position.xy += pushNDC * gl_Position.w;
  float hoverMul = 1.0 + hoverFall * uHoverNScale;
  vHoverFall = hoverFall;

  gl_PointSize = uParticleSize * sizeRand * depthAtten
    * (1.0 + tunnelPulse) * breathMul * hoverMul
    * (1.0 - 0.6 * dissolveT);

  vAlphaScale = clamp(1.0 - (-mvPos.z) * 0.05, 0.2, 1.0);
  float tunnelAlphaPulse = 1.0
    + (tunnelPulse + breath * uTunnelBreathAmp) * 0.4 * uTunnelProgress;
  vAlphaScale *= tunnelAlphaPulse;

  // Intro-Sweep: radiale Welle blendet das Feld von der Kamera aus ein.
  float distFromCam = length(vec2(worldX, worldZ - uCameraZ));
  float waveR = uIntroLinear * 50.0;
  vAlphaScale *= 1.0 - smoothstep(waveR, waveR + 4.0, distFromCam);
  // Zerstäuben: Staub fadet über die zweite Hälfte seines Drifts.
  vAlphaScale *= 1.0 - smoothstep(0.35, 1.0, dissolveT);
  // Tunnelende: alles jenseits der Endebene ist weg (schwarzer Raum).
  vAlphaScale *= smoothstep(uEndZ - uEndSoft, uEndZ, worldXYZ.z);
  // Loch um die Füsse des CTA-Hasen: der Teppich gibt dort Partikel ab.
  float pullD = length(worldXYZ.xz - uPullCenter);
  vAlphaScale *= 1.0 - uPullAmt
    * (1.0 - smoothstep(uPullRadius * 0.45, uPullRadius, pullD));

  vFocusR = length(vec2(worldX, worldZ) - vec2(uFocusX, uFocusZ));
}
`,l_=`
uniform vec3 uParticleColor;
uniform vec3 uParticleColorFar;
uniform float uParticleGradStart;
uniform float uParticleGradEnd;
uniform float uParticleOpacity;
uniform float uFogInner;
uniform float uFogOuter;
uniform vec3 uPLightDir;
uniform float uPAmbient;
uniform float uPDiffuse;
uniform float uPSpec;
uniform float uPSpecPower;
// Hover-Tönung — Partikel unterm Cursor-Halo lehnen zu dieser Farbe.
uniform vec3 uParticleHoverColor;
uniform float uParticleHoverStrength;
varying float vAlphaScale;
varying float vFocusR;
varying float vCamForward;
varying float vTunnelMix;
varying float vHoverFall;

void main() {
  // highp erzwingen — Safari-Default mediump kollabiert die
  // Hemisphären-Normale (siehe Original-Kommentar).
  highp vec2 pc = gl_PointCoord;
  vec2 c = pc - vec2(0.5);
  float d = length(c);
  if (d > 0.5) discard;
  float fogFactor = smoothstep(uFogInner, uFogOuter, vFocusR);
  float alpha = (1.0 - smoothstep(0.35, 0.5, d))
              * uParticleOpacity * vAlphaScale * (1.0 - fogFactor);
  // Hemisphären-Normale aus der Sprite-Koordinate → Lambert + Blinn.
  vec2 n2 = vec2(c.x, -c.y) * 2.0;
  float nz2 = clamp(1.0 - dot(n2, n2), 0.0, 1.0);
  vec3 N = vec3(n2, sqrt(nz2));
  vec3 L = normalize(uPLightDir);
  float diff = max(dot(N, L), 0.0);
  vec3 V = vec3(0.0, 0.0, 1.0);
  vec3 H = normalize(L + V);
  float spec = pow(max(dot(N, H), 0.0), max(uPSpecPower, 0.001));
  float shade = uPAmbient + uPDiffuse * diff;
  // Tiefen-Gradient — nur im Tunnelmodus (vTunnelMix).
  float gradT = clamp(
    (vCamForward - uParticleGradStart)
      / max(uParticleGradEnd - uParticleGradStart, 0.0001),
    0.0, 1.0);
  vec3 baseCol = mix(uParticleColor, uParticleColorFar, gradT * vTunnelMix);
  // Hover-Tint VOR der Beleuchtung, damit die Hover-Farbe belichtet wird.
  baseCol = mix(baseCol, uParticleHoverColor,
    clamp(vHoverFall * uParticleHoverStrength, 0.0, 1.0));
  vec3 col = baseCol * shade + vec3(uPSpec * spec);
  gl_FragColor = vec4(col, alpha);
}
`,c_=`
${wl}
uniform float uTime;
uniform float uNoiseAmp;
uniform float uNoiseScale;
uniform float uNoiseSpeed;
// Hover-Delle: Linien beulen sich am Cursor-Auftreffpunkt radial ein.
uniform vec3 uHoverPos;
uniform float uHoverActivity;
uniform float uHoverRadius;
uniform float uHoverStrength;
varying vec2 vUv;
varying float vWorldZ;
void main() {
  vUv = uv;
  vec4 wp = modelMatrix * vec4(position, 1.0);
  // Radiale Richtung von der Tunnelachse nach außen.
  vec3 meshO = (modelMatrix * vec4(0.0, 0.0, 0.0, 1.0)).xyz;
  vec2 radialXY = wp.xy - meshO.xy;
  float rLen = length(radialXY);
  vec3 radialDir = rLen > 0.0001
    ? vec3(radialXY / rLen, 0.0)
    : vec3(0.0);
  // Noise in (Winkel, WeltZ) — kachelt sauber um die Röhre und
  // wandert mit der Zeit; drückt Vertices radial rein/raus.
  float ang = atan(radialXY.y, radialXY.x);
  float t = uTime * uNoiseSpeed;
  vec2 nUv = vec2(
    ang * 1.6 + t * 0.7,
    wp.z * uNoiseScale - t
  );
  float n = snoise(nUv) * 0.7
    + snoise(nUv * 2.3 + vec2(11.0, 5.0)) * 0.3;
  wp.xyz += radialDir * n * uNoiseAmp;
  float d = distance(wp.xyz, uHoverPos);
  float r = max(uHoverRadius, 0.0001);
  float bell = exp(-(d * d) / (r * r));
  wp.xyz += radialDir
    * (uHoverStrength * uHoverActivity * bell);
  vWorldZ = wp.z;
  gl_Position = projectionMatrix * viewMatrix * wp;
}
`,ME=`
uniform float uTunnelProgress;
uniform vec3 uWireColor;
uniform float uGridU;
uniform float uGridV;
uniform float uLineWidth;
uniform float uLineSoftness;
uniform float uWireOpacity;
uniform float uTwist;
uniform float uFogStart;
uniform float uFogEnd;
uniform float uFogNearStart;
uniform float uFogNearEnd;
uniform float uCameraZ;
uniform float uCylLen;
uniform float uReveal;
uniform float uRevealEdge;
uniform float uTime;
uniform float uRotSpeed;
uniform float uFlow;
uniform float uEndZ;
uniform float uEndSoft;
varying vec2 vUv;
varying float vWorldZ;
void main() {
  float cylActive = smoothstep(0.92, 1.0, uTunnelProgress);
  if (cylActive < 0.001) discard;
  // V an WELT-Z verankert — Linien stehen im Raum und ziehen an der
  // Kamera vorbei. uGridV = Linien pro CylLen Welteinheiten.
  float worldV = vWorldZ * (uGridV / max(uCylLen, 0.001));
  // Twist verschiebt U als Funktion von WeltV; Zeitterm dreht die
  // Spirale in Partikelrichtung. vUv.x ∈ [0,1] = einmal rum.
  float rot = uFlow * uRotSpeed / 6.2831853;
  float uTwisted =
    (vUv.x + rot) * uGridU + worldV * uTwist;
  // Nur Spiralen — Abstand zur nächsten U-Linie, keine Querringe.
  float f = fract(uTwisted) - 0.5;
  float dist = abs(f);
  float soft = max(uLineSoftness, 0.00001);
  float line = 1.0 - smoothstep(
    uLineWidth, uLineWidth + soft, dist);
  if (line < 0.001) discard;
  // Nah- und Fern-Fade relativ zur Kamera.
  float dz = abs(vWorldZ - uCameraZ);
  float farFog = 1.0 - smoothstep(uFogStart, uFogEnd, dz);
  float nearFog = smoothstep(uFogNearEnd, uFogNearStart, dz);
  float fog = farFog * nearFog;
  // Wipe — Linien erscheinen zuerst an der Kamera und wachsen
  // symmetrisch nach vorn/hinten, uReveal 0→1.
  float revealDist = uReveal * (uCylLen * 0.5 + uRevealEdge);
  float wipe = 1.0 - smoothstep(
    revealDist - uRevealEdge, revealDist, dz);
  float a = line * uWireOpacity * cylActive * fog * wipe;
  // Tunnelende (Outro) — Linien enden an der Endebene.
  a *= smoothstep(uEndZ - uEndSoft, uEndZ, vWorldZ);
  if (a < 0.001) discard;
  gl_FragColor = vec4(uWireColor, a);
}
`,bE=`
uniform float uTunnelProgress;
uniform vec3 uWireColor;
uniform float uWireOpacity;
uniform float uEndZ;
uniform float uEndSoft;
uniform float uFogStart;
uniform float uFogEnd;
uniform float uFogNearStart;
uniform float uFogNearEnd;
uniform float uCameraZ;
uniform float uCylLen;
uniform float uReveal;
uniform float uRevealEdge;
varying vec2 vUv;
varying float vWorldZ;
void main() {
  float cylActive = smoothstep(0.92, 1.0, uTunnelProgress);
  if (cylActive < 0.001) discard;
  float dz = abs(vWorldZ - uCameraZ);
  float farFog = 1.0 - smoothstep(uFogStart, uFogEnd, dz);
  float nearFog = smoothstep(uFogNearEnd, uFogNearStart, dz);
  float fog = farFog * nearFog;
  float revealDist = uReveal * (uCylLen * 0.5 + uRevealEdge);
  float wipe = 1.0 - smoothstep(
    revealDist - uRevealEdge, revealDist, dz);
  float a = uWireOpacity * cylActive * fog * wipe;
  a *= smoothstep(uEndZ - uEndSoft, uEndZ, vWorldZ);
  if (a < 0.001) discard;
  gl_FragColor = vec4(uWireColor, a);
}
`,EE=`
${wl}
uniform float uTime;
uniform float uFlow;
uniform float uCylLen;
uniform float uScale;
uniform float uDeform;
uniform float uSpeed;
uniform float uRotSpeed;
varying vec2 vUv;
varying float vN;
varying float vWorldZ;
void main() {
  vUv = uv;
  vec4 wp = modelMatrix * vec4(position, 1.0);
  vec3 meshO = (modelMatrix * vec4(0.0, 0.0, 0.0, 1.0)).xyz;
  vec2 rXY = wp.xy - meshO.xy;
  float rLen = length(rXY);
  vec2 unit = rLen > 0.0001 ? rXY / rLen : vec2(1.0, 0.0);
  // Der GESAMPELTE Einheitsvektor rotiert mit der Zeit — die Textur
  // dreht sich um die Achse, ohne das Mesh zu bewegen.
  float rotAng = uFlow * uRotSpeed;
  float cr = cos(rotAng), sr = sin(rotAng);
  vec2 rotUnit = vec2(
    unit.x * cr - unit.y * sr,
    unit.x * sr + unit.y * cr);
  float worldV = wp.z * (1.0 / max(uCylLen, 0.001));
  float k = max(uScale, 0.0001);
  float t = worldV * 40.0 - uFlow * uSpeed;
  float n1 = snoise(vec2(rotUnit.x * k * 2.0, t));
  float n2 = snoise(vec2(rotUnit.y * k * 2.0, t + 17.0));
  float n3 = snoise(vec2(rotUnit.x * k * 4.2, t * 1.3 - 9.0)) * 0.5;
  float n4 = snoise(vec2(rotUnit.y * k * 4.2, t * 1.3 + 5.0)) * 0.5;
  float n = (n1 + n2 + n3 + n4) / 3.0;
  vN = n * 0.5 + 0.5;
  vec3 radialDir = vec3(unit, 0.0);
  wp.xyz += radialDir * n * uDeform;
  vWorldZ = wp.z;
  gl_Position = projectionMatrix * viewMatrix * wp;
}
`,TE=`
uniform vec3 uColor;
uniform float uOpacity;
uniform float uTunnelProgress;
uniform float uCameraZ;
uniform float uFogNearStart;
uniform float uFogNearEnd;
uniform float uFogFarStart;
uniform float uFogFarEnd;
uniform float uRevealDist;
uniform float uRevealEdge;
uniform float uEndZ;
uniform float uEndSoft;
varying vec2 vUv;
varying float vN;
varying float vWorldZ;
void main() {
  float cylActive = smoothstep(0.92, 1.0, uTunnelProgress);
  if (cylActive < 0.001) discard;
  float dz = abs(vWorldZ - uCameraZ);
  // Nah- + Fern-Fenster.
  float farFog =
    smoothstep(uFogFarStart, uFogFarEnd, dz);
  float nearFog = 1.0 -
    smoothstep(uFogNearEnd, uFogNearStart, dz);
  float visible = (1.0 - farFog) * (1.0 - nearFog);
  // Wellen-Reveal — sichtbar wo dz > uRevealDist; die Front startet
  // hinten am Loch und flutet zur Kamera (uRevealDist → 0).
  float reveal =
    smoothstep(
      uRevealDist - uRevealEdge,
      uRevealDist + uRevealEdge,
      dz);
  float a = vN * uOpacity * cylActive * visible * reveal;
  // Tunnelende (Outro) — Nebel endet an der Endebene.
  a *= smoothstep(uEndZ - uEndSoft, uEndZ, vWorldZ);
  if (a < 0.002) discard;
  gl_FragColor = vec4(uColor * (0.6 + vN * 0.6), a);
}
`,AE=`
varying vec3 vWorld;
void main() {
  vec4 wp = modelMatrix * vec4(position, 1.0);
  vWorld = wp.xyz;
  gl_Position = projectionMatrix * viewMatrix * wp;
}
`,wE=`
${wl}
uniform float uTime;
uniform vec3 uColor;
uniform float uOpacity;
uniform float uActive;
uniform vec3 uCamPos;
uniform float uScale;
uniform vec2 uDrift;
uniform float uFadeR;
uniform float uSeed;
varying vec3 vWorld;
void main() {
  if (uActive < 0.001) discard;
  // Zwei gegenläufig driftende Oktaven — weiche, ziehende Schwaden.
  // uSeed versetzt die Noise-Domäne pro LAGE (Volumen-Stack).
  vec2 p = vWorld.xz * uScale + uSeed;
  float n1 = snoise(p + uDrift * uTime);
  float n2 = snoise(p * 2.3 - uDrift.yx * uTime * 1.6 + 31.0) * 0.5;
  float n = (n1 + n2) / 1.5 * 0.5 + 0.5;
  n = smoothstep(0.38, 0.92, n);
  // Ränder + Nahbereich weich auslaufen lassen.
  float dist = length(vWorld.xz - uCamPos.xz);
  float edge = 1.0 - smoothstep(uFadeR * 0.45, uFadeR, dist);
  float nearFade = smoothstep(1.0, 3.2, dist);
  float a = n * uOpacity * uActive * edge * nearFade;
  if (a < 0.002) discard;
  gl_FragColor = vec4(uColor * (0.55 + n * 0.6), a);
}
`,u_=`
varying vec3 vN;
void main() {
  vN = normalMatrix * normal;
  gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
}
`,h_=`
uniform vec3 uColor;
uniform float uOpacity;
// Hero-Brocken-Landung: blendet die Facetten auf VOLLES Lime — im
// Swap-Frame muss der Screen exakt das DOM-#ecff3e tragen, keine
// Schattierung (sonst poppt die Naht).
uniform float uFlat;
// Bühnen-Brocken (stageshards.js): kräftigere Facetten-Schattierung,
// damit die Steine AUF Lime lesen (Tunnel: 0 = bisheriger Look).
uniform float uContrast;
varying vec3 vN;
void main() {
  if (uOpacity < 0.003) discard;
  vec3 n = normalize(vN);
  float d = max(dot(n, normalize(vec3(0.35, 0.7, 0.62))), 0.0);
  float lum = mix(0.45 + 0.55 * d, 0.12 + 0.88 * d, uContrast);
  lum = mix(lum, 1.0, uFlat);
  gl_FragColor = vec4(uColor * lum, uOpacity);
}
`;function Xf(r,e){if(e===Z0)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),r;if(e===Du||e===Um){let t=r.getIndex();if(t===null){const o=[],a=r.getAttribute("position");if(a!==void 0){for(let l=0;l<a.count;l++)o.push(l);r.setIndex(o),t=r.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),r}const n=t.count-2,i=[];if(e===Du)for(let o=1;o<=n;o++)i.push(t.getX(0)),i.push(t.getX(o)),i.push(t.getX(o+1));else for(let o=0;o<n;o++)o%2===0?(i.push(t.getX(o)),i.push(t.getX(o+1)),i.push(t.getX(o+2))):(i.push(t.getX(o+2)),i.push(t.getX(o+1)),i.push(t.getX(o)));i.length/3!==n&&console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles.");const s=r.clone();return s.setIndex(i),s.clearGroups(),s}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",e),r}class RE extends $s{constructor(e){super(e),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(t){return new DE(t)}),this.register(function(t){return new NE(t)}),this.register(function(t){return new GE(t)}),this.register(function(t){return new WE(t)}),this.register(function(t){return new XE(t)}),this.register(function(t){return new FE(t)}),this.register(function(t){return new OE(t)}),this.register(function(t){return new BE(t)}),this.register(function(t){return new kE(t)}),this.register(function(t){return new IE(t)}),this.register(function(t){return new zE(t)}),this.register(function(t){return new UE(t)}),this.register(function(t){return new VE(t)}),this.register(function(t){return new HE(t)}),this.register(function(t){return new PE(t)}),this.register(function(t){return new qE(t)}),this.register(function(t){return new YE(t)})}load(e,t,n,i){const s=this;let o;if(this.resourcePath!=="")o=this.resourcePath;else if(this.path!==""){const c=vo.extractUrlBase(e);o=vo.resolveURL(c,this.path)}else o=vo.extractUrlBase(e);this.manager.itemStart(e);const a=function(c){i?i(c):console.error(c),s.manager.itemError(e),s.manager.itemEnd(e)},l=new o_(this.manager);l.setPath(this.path),l.setResponseType("arraybuffer"),l.setRequestHeader(this.requestHeader),l.setWithCredentials(this.withCredentials),l.load(e,function(c){try{s.parse(c,o,function(u){t(u),s.manager.itemEnd(e)},a)}catch(u){a(u)}},n,a)}setDRACOLoader(e){return this.dracoLoader=e,this}setKTX2Loader(e){return this.ktx2Loader=e,this}setMeshoptDecoder(e){return this.meshoptDecoder=e,this}register(e){return this.pluginCallbacks.indexOf(e)===-1&&this.pluginCallbacks.push(e),this}unregister(e){return this.pluginCallbacks.indexOf(e)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(e),1),this}parse(e,t,n,i){let s;const o={},a={},l=new TextDecoder;if(typeof e=="string")s=JSON.parse(e);else if(e instanceof ArrayBuffer)if(l.decode(new Uint8Array(e,0,4))===d_){try{o[qe.KHR_BINARY_GLTF]=new $E(e)}catch(h){i&&i(h);return}s=JSON.parse(o[qe.KHR_BINARY_GLTF].content)}else s=JSON.parse(l.decode(e));else s=e;if(s.asset===void 0||s.asset.version[0]<2){i&&i(new Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}const c=new aT(s,{path:t||this.resourcePath||"",crossOrigin:this.crossOrigin,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});c.fileLoader.setRequestHeader(this.requestHeader);for(let u=0;u<this.pluginCallbacks.length;u++){const h=this.pluginCallbacks[u](c);h.name||console.error("THREE.GLTFLoader: Invalid plugin found: missing name"),a[h.name]=h,o[h.name]=!0}if(s.extensionsUsed)for(let u=0;u<s.extensionsUsed.length;++u){const h=s.extensionsUsed[u],d=s.extensionsRequired||[];switch(h){case qe.KHR_MATERIALS_UNLIT:o[h]=new LE;break;case qe.KHR_DRACO_MESH_COMPRESSION:o[h]=new ZE(s,this.dracoLoader);break;case qe.KHR_TEXTURE_TRANSFORM:o[h]=new KE;break;case qe.KHR_MESH_QUANTIZATION:o[h]=new jE;break;default:d.indexOf(h)>=0&&a[h]===void 0&&console.warn('THREE.GLTFLoader: Unknown extension "'+h+'".')}}c.setExtensions(o),c.setPlugins(a),c.parse(n,i)}parseAsync(e,t){const n=this;return new Promise(function(i,s){n.parse(e,t,i,s)})}}function CE(){let r={};return{get:function(e){return r[e]},add:function(e,t){r[e]=t},remove:function(e){delete r[e]},removeAll:function(){r={}}}}const qe={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_DISPERSION:"KHR_materials_dispersion",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"};class PE{constructor(e){this.parser=e,this.name=qe.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){const e=this.parser,t=this.parser.json.nodes||[];for(let n=0,i=t.length;n<i;n++){const s=t[n];s.extensions&&s.extensions[this.name]&&s.extensions[this.name].light!==void 0&&e._addNodeRef(this.cache,s.extensions[this.name].light)}}_loadLight(e){const t=this.parser,n="light:"+e;let i=t.cache.get(n);if(i)return i;const s=t.json,l=((s.extensions&&s.extensions[this.name]||{}).lights||[])[e];let c;const u=new Ce(16777215);l.color!==void 0&&u.setRGB(l.color[0],l.color[1],l.color[2],Ht);const h=l.range!==void 0?l.range:0;switch(l.type){case"directional":c=new sE(u),c.target.position.set(0,0,-1),c.add(c.target);break;case"point":c=new iE(u),c.distance=h;break;case"spot":c=new tE(u),c.distance=h,l.spot=l.spot||{},l.spot.innerConeAngle=l.spot.innerConeAngle!==void 0?l.spot.innerConeAngle:0,l.spot.outerConeAngle=l.spot.outerConeAngle!==void 0?l.spot.outerConeAngle:Math.PI/4,c.angle=l.spot.outerConeAngle,c.penumbra=1-l.spot.innerConeAngle/l.spot.outerConeAngle,c.target.position.set(0,0,-1),c.add(c.target);break;default:throw new Error("THREE.GLTFLoader: Unexpected light type: "+l.type)}return c.position.set(0,0,0),c.decay=2,vi(c,l),l.intensity!==void 0&&(c.intensity=l.intensity),c.name=t.createUniqueName(l.name||"light_"+e),i=Promise.resolve(c),t.cache.add(n,i),i}getDependency(e,t){if(e==="light")return this._loadLight(t)}createNodeAttachment(e){const t=this,n=this.parser,s=n.json.nodes[e],a=(s.extensions&&s.extensions[this.name]||{}).light;return a===void 0?null:this._loadLight(a).then(function(l){return n._getNodeRef(t.cache,a,l)})}}class LE{constructor(){this.name=qe.KHR_MATERIALS_UNLIT}getMaterialType(){return Ei}extendParams(e,t,n){const i=[];e.color=new Ce(1,1,1),e.opacity=1;const s=t.pbrMetallicRoughness;if(s){if(Array.isArray(s.baseColorFactor)){const o=s.baseColorFactor;e.color.setRGB(o[0],o[1],o[2],Ht),e.opacity=o[3]}s.baseColorTexture!==void 0&&i.push(n.assignTexture(e,"map",s.baseColorTexture,Ot))}return Promise.all(i)}}class IE{constructor(e){this.parser=e,this.name=qe.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(e,t){const i=this.parser.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const s=i.extensions[this.name].emissiveStrength;return s!==void 0&&(t.emissiveIntensity=s),Promise.resolve()}}class DE{constructor(e){this.parser=e,this.name=qe.KHR_MATERIALS_CLEARCOAT}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:oi}extendMaterialParams(e,t){const n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const s=[],o=i.extensions[this.name];if(o.clearcoatFactor!==void 0&&(t.clearcoat=o.clearcoatFactor),o.clearcoatTexture!==void 0&&s.push(n.assignTexture(t,"clearcoatMap",o.clearcoatTexture)),o.clearcoatRoughnessFactor!==void 0&&(t.clearcoatRoughness=o.clearcoatRoughnessFactor),o.clearcoatRoughnessTexture!==void 0&&s.push(n.assignTexture(t,"clearcoatRoughnessMap",o.clearcoatRoughnessTexture)),o.clearcoatNormalTexture!==void 0&&(s.push(n.assignTexture(t,"clearcoatNormalMap",o.clearcoatNormalTexture)),o.clearcoatNormalTexture.scale!==void 0)){const a=o.clearcoatNormalTexture.scale;t.clearcoatNormalScale=new ke(a,a)}return Promise.all(s)}}class NE{constructor(e){this.parser=e,this.name=qe.KHR_MATERIALS_DISPERSION}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:oi}extendMaterialParams(e,t){const i=this.parser.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const s=i.extensions[this.name];return t.dispersion=s.dispersion!==void 0?s.dispersion:0,Promise.resolve()}}class UE{constructor(e){this.parser=e,this.name=qe.KHR_MATERIALS_IRIDESCENCE}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:oi}extendMaterialParams(e,t){const n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const s=[],o=i.extensions[this.name];return o.iridescenceFactor!==void 0&&(t.iridescence=o.iridescenceFactor),o.iridescenceTexture!==void 0&&s.push(n.assignTexture(t,"iridescenceMap",o.iridescenceTexture)),o.iridescenceIor!==void 0&&(t.iridescenceIOR=o.iridescenceIor),t.iridescenceThicknessRange===void 0&&(t.iridescenceThicknessRange=[100,400]),o.iridescenceThicknessMinimum!==void 0&&(t.iridescenceThicknessRange[0]=o.iridescenceThicknessMinimum),o.iridescenceThicknessMaximum!==void 0&&(t.iridescenceThicknessRange[1]=o.iridescenceThicknessMaximum),o.iridescenceThicknessTexture!==void 0&&s.push(n.assignTexture(t,"iridescenceThicknessMap",o.iridescenceThicknessTexture)),Promise.all(s)}}class FE{constructor(e){this.parser=e,this.name=qe.KHR_MATERIALS_SHEEN}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:oi}extendMaterialParams(e,t){const n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const s=[];t.sheenColor=new Ce(0,0,0),t.sheenRoughness=0,t.sheen=1;const o=i.extensions[this.name];if(o.sheenColorFactor!==void 0){const a=o.sheenColorFactor;t.sheenColor.setRGB(a[0],a[1],a[2],Ht)}return o.sheenRoughnessFactor!==void 0&&(t.sheenRoughness=o.sheenRoughnessFactor),o.sheenColorTexture!==void 0&&s.push(n.assignTexture(t,"sheenColorMap",o.sheenColorTexture,Ot)),o.sheenRoughnessTexture!==void 0&&s.push(n.assignTexture(t,"sheenRoughnessMap",o.sheenRoughnessTexture)),Promise.all(s)}}class OE{constructor(e){this.parser=e,this.name=qe.KHR_MATERIALS_TRANSMISSION}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:oi}extendMaterialParams(e,t){const n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const s=[],o=i.extensions[this.name];return o.transmissionFactor!==void 0&&(t.transmission=o.transmissionFactor),o.transmissionTexture!==void 0&&s.push(n.assignTexture(t,"transmissionMap",o.transmissionTexture)),Promise.all(s)}}class BE{constructor(e){this.parser=e,this.name=qe.KHR_MATERIALS_VOLUME}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:oi}extendMaterialParams(e,t){const n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const s=[],o=i.extensions[this.name];t.thickness=o.thicknessFactor!==void 0?o.thicknessFactor:0,o.thicknessTexture!==void 0&&s.push(n.assignTexture(t,"thicknessMap",o.thicknessTexture)),t.attenuationDistance=o.attenuationDistance||1/0;const a=o.attenuationColor||[1,1,1];return t.attenuationColor=new Ce().setRGB(a[0],a[1],a[2],Ht),Promise.all(s)}}class kE{constructor(e){this.parser=e,this.name=qe.KHR_MATERIALS_IOR}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:oi}extendMaterialParams(e,t){const i=this.parser.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const s=i.extensions[this.name];return t.ior=s.ior!==void 0?s.ior:1.5,Promise.resolve()}}class zE{constructor(e){this.parser=e,this.name=qe.KHR_MATERIALS_SPECULAR}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:oi}extendMaterialParams(e,t){const n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const s=[],o=i.extensions[this.name];t.specularIntensity=o.specularFactor!==void 0?o.specularFactor:1,o.specularTexture!==void 0&&s.push(n.assignTexture(t,"specularIntensityMap",o.specularTexture));const a=o.specularColorFactor||[1,1,1];return t.specularColor=new Ce().setRGB(a[0],a[1],a[2],Ht),o.specularColorTexture!==void 0&&s.push(n.assignTexture(t,"specularColorMap",o.specularColorTexture,Ot)),Promise.all(s)}}class HE{constructor(e){this.parser=e,this.name=qe.EXT_MATERIALS_BUMP}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:oi}extendMaterialParams(e,t){const n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const s=[],o=i.extensions[this.name];return t.bumpScale=o.bumpFactor!==void 0?o.bumpFactor:1,o.bumpTexture!==void 0&&s.push(n.assignTexture(t,"bumpMap",o.bumpTexture)),Promise.all(s)}}class VE{constructor(e){this.parser=e,this.name=qe.KHR_MATERIALS_ANISOTROPY}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:oi}extendMaterialParams(e,t){const n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const s=[],o=i.extensions[this.name];return o.anisotropyStrength!==void 0&&(t.anisotropy=o.anisotropyStrength),o.anisotropyRotation!==void 0&&(t.anisotropyRotation=o.anisotropyRotation),o.anisotropyTexture!==void 0&&s.push(n.assignTexture(t,"anisotropyMap",o.anisotropyTexture)),Promise.all(s)}}class GE{constructor(e){this.parser=e,this.name=qe.KHR_TEXTURE_BASISU}loadTexture(e){const t=this.parser,n=t.json,i=n.textures[e];if(!i.extensions||!i.extensions[this.name])return null;const s=i.extensions[this.name],o=t.options.ktx2Loader;if(!o){if(n.extensionsRequired&&n.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");return null}return t.loadTextureImage(e,s.source,o)}}class WE{constructor(e){this.parser=e,this.name=qe.EXT_TEXTURE_WEBP,this.isSupported=null}loadTexture(e){const t=this.name,n=this.parser,i=n.json,s=i.textures[e];if(!s.extensions||!s.extensions[t])return null;const o=s.extensions[t],a=i.images[o.source];let l=n.textureLoader;if(a.uri){const c=n.options.manager.getHandler(a.uri);c!==null&&(l=c)}return this.detectSupport().then(function(c){if(c)return n.loadTextureImage(e,o.source,l);if(i.extensionsRequired&&i.extensionsRequired.indexOf(t)>=0)throw new Error("THREE.GLTFLoader: WebP required by asset but unsupported.");return n.loadTexture(e)})}detectSupport(){return this.isSupported||(this.isSupported=new Promise(function(e){const t=new Image;t.src="data:image/webp;base64,UklGRiIAAABXRUJQVlA4IBYAAAAwAQCdASoBAAEADsD+JaQAA3AAAAAA",t.onload=t.onerror=function(){e(t.height===1)}})),this.isSupported}}class XE{constructor(e){this.parser=e,this.name=qe.EXT_TEXTURE_AVIF,this.isSupported=null}loadTexture(e){const t=this.name,n=this.parser,i=n.json,s=i.textures[e];if(!s.extensions||!s.extensions[t])return null;const o=s.extensions[t],a=i.images[o.source];let l=n.textureLoader;if(a.uri){const c=n.options.manager.getHandler(a.uri);c!==null&&(l=c)}return this.detectSupport().then(function(c){if(c)return n.loadTextureImage(e,o.source,l);if(i.extensionsRequired&&i.extensionsRequired.indexOf(t)>=0)throw new Error("THREE.GLTFLoader: AVIF required by asset but unsupported.");return n.loadTexture(e)})}detectSupport(){return this.isSupported||(this.isSupported=new Promise(function(e){const t=new Image;t.src="data:image/avif;base64,AAAAIGZ0eXBhdmlmAAAAAGF2aWZtaWYxbWlhZk1BMUIAAADybWV0YQAAAAAAAAAoaGRscgAAAAAAAAAAcGljdAAAAAAAAAAAAAAAAGxpYmF2aWYAAAAADnBpdG0AAAAAAAEAAAAeaWxvYwAAAABEAAABAAEAAAABAAABGgAAABcAAAAoaWluZgAAAAAAAQAAABppbmZlAgAAAAABAABhdjAxQ29sb3IAAAAAamlwcnAAAABLaXBjbwAAABRpc3BlAAAAAAAAAAEAAAABAAAAEHBpeGkAAAAAAwgICAAAAAxhdjFDgQAMAAAAABNjb2xybmNseAACAAIABoAAAAAXaXBtYQAAAAAAAAABAAEEAQKDBAAAAB9tZGF0EgAKCBgABogQEDQgMgkQAAAAB8dSLfI=",t.onload=t.onerror=function(){e(t.height===1)}})),this.isSupported}}class qE{constructor(e){this.name=qe.EXT_MESHOPT_COMPRESSION,this.parser=e}loadBufferView(e){const t=this.parser.json,n=t.bufferViews[e];if(n.extensions&&n.extensions[this.name]){const i=n.extensions[this.name],s=this.parser.getDependency("buffer",i.buffer),o=this.parser.options.meshoptDecoder;if(!o||!o.supported){if(t.extensionsRequired&&t.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");return null}return s.then(function(a){const l=i.byteOffset||0,c=i.byteLength||0,u=i.count,h=i.byteStride,d=new Uint8Array(a,l,c);return o.decodeGltfBufferAsync?o.decodeGltfBufferAsync(u,h,d,i.mode,i.filter).then(function(f){return f.buffer}):o.ready.then(function(){const f=new ArrayBuffer(u*h);return o.decodeGltfBuffer(new Uint8Array(f),u,h,d,i.mode,i.filter),f})})}else return null}}class YE{constructor(e){this.name=qe.EXT_MESH_GPU_INSTANCING,this.parser=e}createNodeMesh(e){const t=this.parser.json,n=t.nodes[e];if(!n.extensions||!n.extensions[this.name]||n.mesh===void 0)return null;const i=t.meshes[n.mesh];for(const c of i.primitives)if(c.mode!==Pn.TRIANGLES&&c.mode!==Pn.TRIANGLE_STRIP&&c.mode!==Pn.TRIANGLE_FAN&&c.mode!==void 0)return null;const o=n.extensions[this.name].attributes,a=[],l={};for(const c in o)a.push(this.parser.getDependency("accessor",o[c]).then(u=>(l[c]=u,l[c])));return a.length<1?null:(a.push(this.parser.createNodeMesh(e)),Promise.all(a).then(c=>{const u=c.pop(),h=u.isGroup?u.children:[u],d=c[0].count,f=[];for(const _ of h){const g=new ze,m=new N,p=new Un,v=new N(1,1,1),y=new kb(_.geometry,_.material,d);for(let x=0;x<d;x++)l.TRANSLATION&&m.fromBufferAttribute(l.TRANSLATION,x),l.ROTATION&&p.fromBufferAttribute(l.ROTATION,x),l.SCALE&&v.fromBufferAttribute(l.SCALE,x),y.setMatrixAt(x,g.compose(m,p,v));for(const x in l)if(x==="_COLOR_0"){const E=l[x];y.instanceColor=new Fu(E.array,E.itemSize,E.normalized)}else x!=="TRANSLATION"&&x!=="ROTATION"&&x!=="SCALE"&&_.geometry.setAttribute(x,l[x]);St.prototype.copy.call(y,_),this.parser.assignFinalMaterial(y),f.push(y)}return u.isGroup?(u.clear(),u.add(...f),u):f[0]}))}}const d_="glTF",so=12,qf={JSON:1313821514,BIN:5130562};class $E{constructor(e){this.name=qe.KHR_BINARY_GLTF,this.content=null,this.body=null;const t=new DataView(e,0,so),n=new TextDecoder;if(this.header={magic:n.decode(new Uint8Array(e.slice(0,4))),version:t.getUint32(4,!0),length:t.getUint32(8,!0)},this.header.magic!==d_)throw new Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");if(this.header.version<2)throw new Error("THREE.GLTFLoader: Legacy binary file detected.");const i=this.header.length-so,s=new DataView(e,so);let o=0;for(;o<i;){const a=s.getUint32(o,!0);o+=4;const l=s.getUint32(o,!0);if(o+=4,l===qf.JSON){const c=new Uint8Array(e,so+o,a);this.content=n.decode(c)}else if(l===qf.BIN){const c=so+o;this.body=e.slice(c,c+a)}o+=a}if(this.content===null)throw new Error("THREE.GLTFLoader: JSON content not found.")}}class ZE{constructor(e,t){if(!t)throw new Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=qe.KHR_DRACO_MESH_COMPRESSION,this.json=e,this.dracoLoader=t,this.dracoLoader.preload()}decodePrimitive(e,t){const n=this.json,i=this.dracoLoader,s=e.extensions[this.name].bufferView,o=e.extensions[this.name].attributes,a={},l={},c={};for(const u in o){const h=zu[u]||u.toLowerCase();a[h]=o[u]}for(const u in e.attributes){const h=zu[u]||u.toLowerCase();if(o[u]!==void 0){const d=n.accessors[e.attributes[u]],f=ys[d.componentType];c[h]=f.name,l[h]=d.normalized===!0}}return t.getDependency("bufferView",s).then(function(u){return new Promise(function(h,d){i.decodeDracoFile(u,function(f){for(const _ in f.attributes){const g=f.attributes[_],m=l[_];m!==void 0&&(g.normalized=m)}h(f)},a,c,Ht,d)})})}}class KE{constructor(){this.name=qe.KHR_TEXTURE_TRANSFORM}extendTexture(e,t){return(t.texCoord===void 0||t.texCoord===e.channel)&&t.offset===void 0&&t.rotation===void 0&&t.scale===void 0||(e=e.clone(),t.texCoord!==void 0&&(e.channel=t.texCoord),t.offset!==void 0&&e.offset.fromArray(t.offset),t.rotation!==void 0&&(e.rotation=t.rotation),t.scale!==void 0&&e.repeat.fromArray(t.scale),e.needsUpdate=!0),e}}class jE{constructor(){this.name=qe.KHR_MESH_QUANTIZATION}}class f_ extends Xo{constructor(e,t,n,i){super(e,t,n,i)}copySampleValue_(e){const t=this.resultBuffer,n=this.sampleValues,i=this.valueSize,s=e*i*3+i;for(let o=0;o!==i;o++)t[o]=n[s+o];return t}interpolate_(e,t,n,i){const s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=a*2,c=a*3,u=i-t,h=(n-t)/u,d=h*h,f=d*h,_=e*c,g=_-c,m=-2*f+3*d,p=f-d,v=1-m,y=p-d+h;for(let x=0;x!==a;x++){const E=o[g+x+a],b=o[g+x+l]*u,T=o[_+x+a],w=o[_+x]*u;s[x]=v*E+y*b+m*T+p*w}return s}}const JE=new Un;class QE extends f_{interpolate_(e,t,n,i){const s=super.interpolate_(e,t,n,i);return JE.fromArray(s).normalize().toArray(s),s}}const Pn={POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6},ys={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},Yf={9728:Qt,9729:xn,9984:Tm,9985:Ha,9986:uo,9987:Mi},$f={33071:Yi,33648:ol,10497:Ps},_c={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},zu={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},Hi={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},eT={CUBICSPLINE:void 0,LINEAR:wo,STEP:Ao},gc={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};function tT(r){return r.DefaultMaterial===void 0&&(r.DefaultMaterial=new Ih({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:Ri})),r.DefaultMaterial}function _r(r,e,t){for(const n in t.extensions)r[n]===void 0&&(e.userData.gltfExtensions=e.userData.gltfExtensions||{},e.userData.gltfExtensions[n]=t.extensions[n])}function vi(r,e){e.extras!==void 0&&(typeof e.extras=="object"?Object.assign(r.userData,e.extras):console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+e.extras))}function nT(r,e,t){let n=!1,i=!1,s=!1;for(let c=0,u=e.length;c<u;c++){const h=e[c];if(h.POSITION!==void 0&&(n=!0),h.NORMAL!==void 0&&(i=!0),h.COLOR_0!==void 0&&(s=!0),n&&i&&s)break}if(!n&&!i&&!s)return Promise.resolve(r);const o=[],a=[],l=[];for(let c=0,u=e.length;c<u;c++){const h=e[c];if(n){const d=h.POSITION!==void 0?t.getDependency("accessor",h.POSITION):r.attributes.position;o.push(d)}if(i){const d=h.NORMAL!==void 0?t.getDependency("accessor",h.NORMAL):r.attributes.normal;a.push(d)}if(s){const d=h.COLOR_0!==void 0?t.getDependency("accessor",h.COLOR_0):r.attributes.color;l.push(d)}}return Promise.all([Promise.all(o),Promise.all(a),Promise.all(l)]).then(function(c){const u=c[0],h=c[1],d=c[2];return n&&(r.morphAttributes.position=u),i&&(r.morphAttributes.normal=h),s&&(r.morphAttributes.color=d),r.morphTargetsRelative=!0,r})}function iT(r,e){if(r.updateMorphTargets(),e.weights!==void 0)for(let t=0,n=e.weights.length;t<n;t++)r.morphTargetInfluences[t]=e.weights[t];if(e.extras&&Array.isArray(e.extras.targetNames)){const t=e.extras.targetNames;if(r.morphTargetInfluences.length===t.length){r.morphTargetDictionary={};for(let n=0,i=t.length;n<i;n++)r.morphTargetDictionary[t[n]]=n}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function rT(r){let e;const t=r.extensions&&r.extensions[qe.KHR_DRACO_MESH_COMPRESSION];if(t?e="draco:"+t.bufferView+":"+t.indices+":"+vc(t.attributes):e=r.indices+":"+vc(r.attributes)+":"+r.mode,r.targets!==void 0)for(let n=0,i=r.targets.length;n<i;n++)e+=":"+vc(r.targets[n]);return e}function vc(r){let e="";const t=Object.keys(r).sort();for(let n=0,i=t.length;n<i;n++)e+=t[n]+":"+r[t[n]]+";";return e}function Hu(r){switch(r){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw new Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function sT(r){return r.search(/\.jpe?g($|\?)/i)>0||r.search(/^data\:image\/jpeg/)===0?"image/jpeg":r.search(/\.webp($|\?)/i)>0||r.search(/^data\:image\/webp/)===0?"image/webp":r.search(/\.ktx2($|\?)/i)>0||r.search(/^data\:image\/ktx2/)===0?"image/ktx2":"image/png"}const oT=new ze;class aT{constructor(e={},t={}){this.json=e,this.extensions={},this.plugins={},this.options=t,this.cache=new CE,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed={};let n=!1,i=-1,s=!1,o=-1;if(typeof navigator<"u"){const a=navigator.userAgent;n=/^((?!chrome|android).)*safari/i.test(a)===!0;const l=a.match(/Version\/(\d+)/);i=n&&l?parseInt(l[1],10):-1,s=a.indexOf("Firefox")>-1,o=s?a.match(/Firefox\/([0-9]+)\./)[1]:-1}typeof createImageBitmap>"u"||n&&i<17||s&&o<98?this.textureLoader=new Qb(this.options.manager):this.textureLoader=new oE(this.options.manager),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new o_(this.options.manager),this.fileLoader.setResponseType("arraybuffer"),this.options.crossOrigin==="use-credentials"&&this.fileLoader.setWithCredentials(!0)}setExtensions(e){this.extensions=e}setPlugins(e){this.plugins=e}parse(e,t){const n=this,i=this.json,s=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(o){return o._markDefs&&o._markDefs()}),Promise.all(this._invokeAll(function(o){return o.beforeRoot&&o.beforeRoot()})).then(function(){return Promise.all([n.getDependencies("scene"),n.getDependencies("animation"),n.getDependencies("camera")])}).then(function(o){const a={scene:o[0][i.scene||0],scenes:o[0],animations:o[1],cameras:o[2],asset:i.asset,parser:n,userData:{}};return _r(s,a,i),vi(a,i),Promise.all(n._invokeAll(function(l){return l.afterRoot&&l.afterRoot(a)})).then(function(){for(const l of a.scenes)l.updateMatrixWorld();e(a)})}).catch(t)}_markDefs(){const e=this.json.nodes||[],t=this.json.skins||[],n=this.json.meshes||[];for(let i=0,s=t.length;i<s;i++){const o=t[i].joints;for(let a=0,l=o.length;a<l;a++)e[o[a]].isBone=!0}for(let i=0,s=e.length;i<s;i++){const o=e[i];o.mesh!==void 0&&(this._addNodeRef(this.meshCache,o.mesh),o.skin!==void 0&&(n[o.mesh].isSkinnedMesh=!0)),o.camera!==void 0&&this._addNodeRef(this.cameraCache,o.camera)}}_addNodeRef(e,t){t!==void 0&&(e.refs[t]===void 0&&(e.refs[t]=e.uses[t]=0),e.refs[t]++)}_getNodeRef(e,t,n){if(e.refs[t]<=1)return n;const i=n.clone(),s=(o,a)=>{const l=this.associations.get(o);l!=null&&this.associations.set(a,l);for(const[c,u]of o.children.entries())s(u,a.children[c])};return s(n,i),i.name+="_instance_"+e.uses[t]++,i}_invokeOne(e){const t=Object.values(this.plugins);t.push(this);for(let n=0;n<t.length;n++){const i=e(t[n]);if(i)return i}return null}_invokeAll(e){const t=Object.values(this.plugins);t.unshift(this);const n=[];for(let i=0;i<t.length;i++){const s=e(t[i]);s&&n.push(s)}return n}getDependency(e,t){const n=e+":"+t;let i=this.cache.get(n);if(!i){switch(e){case"scene":i=this.loadScene(t);break;case"node":i=this._invokeOne(function(s){return s.loadNode&&s.loadNode(t)});break;case"mesh":i=this._invokeOne(function(s){return s.loadMesh&&s.loadMesh(t)});break;case"accessor":i=this.loadAccessor(t);break;case"bufferView":i=this._invokeOne(function(s){return s.loadBufferView&&s.loadBufferView(t)});break;case"buffer":i=this.loadBuffer(t);break;case"material":i=this._invokeOne(function(s){return s.loadMaterial&&s.loadMaterial(t)});break;case"texture":i=this._invokeOne(function(s){return s.loadTexture&&s.loadTexture(t)});break;case"skin":i=this.loadSkin(t);break;case"animation":i=this._invokeOne(function(s){return s.loadAnimation&&s.loadAnimation(t)});break;case"camera":i=this.loadCamera(t);break;default:if(i=this._invokeOne(function(s){return s!=this&&s.getDependency&&s.getDependency(e,t)}),!i)throw new Error("Unknown type: "+e);break}this.cache.add(n,i)}return i}getDependencies(e){let t=this.cache.get(e);if(!t){const n=this,i=this.json[e+(e==="mesh"?"es":"s")]||[];t=Promise.all(i.map(function(s,o){return n.getDependency(e,o)})),this.cache.add(e,t)}return t}loadBuffer(e){const t=this.json.buffers[e],n=this.fileLoader;if(t.type&&t.type!=="arraybuffer")throw new Error("THREE.GLTFLoader: "+t.type+" buffer type is not supported.");if(t.uri===void 0&&e===0)return Promise.resolve(this.extensions[qe.KHR_BINARY_GLTF].body);const i=this.options;return new Promise(function(s,o){n.load(vo.resolveURL(t.uri,i.path),s,void 0,function(){o(new Error('THREE.GLTFLoader: Failed to load buffer "'+t.uri+'".'))})})}loadBufferView(e){const t=this.json.bufferViews[e];return this.getDependency("buffer",t.buffer).then(function(n){const i=t.byteLength||0,s=t.byteOffset||0;return n.slice(s,s+i)})}loadAccessor(e){const t=this,n=this.json,i=this.json.accessors[e];if(i.bufferView===void 0&&i.sparse===void 0){const o=_c[i.type],a=ys[i.componentType],l=i.normalized===!0,c=new a(i.count*o);return Promise.resolve(new Nt(c,o,l))}const s=[];return i.bufferView!==void 0?s.push(this.getDependency("bufferView",i.bufferView)):s.push(null),i.sparse!==void 0&&(s.push(this.getDependency("bufferView",i.sparse.indices.bufferView)),s.push(this.getDependency("bufferView",i.sparse.values.bufferView))),Promise.all(s).then(function(o){const a=o[0],l=_c[i.type],c=ys[i.componentType],u=c.BYTES_PER_ELEMENT,h=u*l,d=i.byteOffset||0,f=i.bufferView!==void 0?n.bufferViews[i.bufferView].byteStride:void 0,_=i.normalized===!0;let g,m;if(f&&f!==h){const p=Math.floor(d/f),v="InterleavedBuffer:"+i.bufferView+":"+i.componentType+":"+p+":"+i.count;let y=t.cache.get(v);y||(g=new c(a,p*f,i.count*f/u),y=new Ub(g,f/u),t.cache.add(v,y)),m=new wh(y,l,d%f/u,_)}else a===null?g=new c(i.count*l):g=new c(a,d,i.count*l),m=new Nt(g,l,_);if(i.sparse!==void 0){const p=_c.SCALAR,v=ys[i.sparse.indices.componentType],y=i.sparse.indices.byteOffset||0,x=i.sparse.values.byteOffset||0,E=new v(o[1],y,i.sparse.count*p),b=new c(o[2],x,i.sparse.count*l);a!==null&&(m=new Nt(m.array.slice(),m.itemSize,m.normalized)),m.normalized=!1;for(let T=0,w=E.length;T<w;T++){const M=E[T];if(m.setX(M,b[T*l]),l>=2&&m.setY(M,b[T*l+1]),l>=3&&m.setZ(M,b[T*l+2]),l>=4&&m.setW(M,b[T*l+3]),l>=5)throw new Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}m.normalized=_}return m})}loadTexture(e){const t=this.json,n=this.options,s=t.textures[e].source,o=t.images[s];let a=this.textureLoader;if(o.uri){const l=n.manager.getHandler(o.uri);l!==null&&(a=l)}return this.loadTextureImage(e,s,a)}loadTextureImage(e,t,n){const i=this,s=this.json,o=s.textures[e],a=s.images[t],l=(a.uri||a.bufferView)+":"+o.sampler;if(this.textureCache[l])return this.textureCache[l];const c=this.loadImageSource(t,n).then(function(u){u.flipY=!1,u.name=o.name||a.name||"",u.name===""&&typeof a.uri=="string"&&a.uri.startsWith("data:image/")===!1&&(u.name=a.uri);const d=(s.samplers||{})[o.sampler]||{};return u.magFilter=Yf[d.magFilter]||xn,u.minFilter=Yf[d.minFilter]||Mi,u.wrapS=$f[d.wrapS]||Ps,u.wrapT=$f[d.wrapT]||Ps,u.generateMipmaps=!u.isCompressedTexture&&u.minFilter!==Qt&&u.minFilter!==xn,i.associations.set(u,{textures:e}),u}).catch(function(){return null});return this.textureCache[l]=c,c}loadImageSource(e,t){const n=this,i=this.json,s=this.options;if(this.sourceCache[e]!==void 0)return this.sourceCache[e].then(h=>h.clone());const o=i.images[e],a=self.URL||self.webkitURL;let l=o.uri||"",c=!1;if(o.bufferView!==void 0)l=n.getDependency("bufferView",o.bufferView).then(function(h){c=!0;const d=new Blob([h],{type:o.mimeType});return l=a.createObjectURL(d),l});else if(o.uri===void 0)throw new Error("THREE.GLTFLoader: Image "+e+" is missing URI and bufferView");const u=Promise.resolve(l).then(function(h){return new Promise(function(d,f){let _=d;t.isImageBitmapLoader===!0&&(_=function(g){const m=new Dt(g);m.needsUpdate=!0,d(m)}),t.load(vo.resolveURL(h,s.path),_,void 0,f)})}).then(function(h){return c===!0&&a.revokeObjectURL(l),vi(h,o),h.userData.mimeType=o.mimeType||sT(o.uri),h}).catch(function(h){throw console.error("THREE.GLTFLoader: Couldn't load texture",l),h});return this.sourceCache[e]=u,u}assignTexture(e,t,n,i){const s=this;return this.getDependency("texture",n.index).then(function(o){if(!o)return null;if(n.texCoord!==void 0&&n.texCoord>0&&(o=o.clone(),o.channel=n.texCoord),s.extensions[qe.KHR_TEXTURE_TRANSFORM]){const a=n.extensions!==void 0?n.extensions[qe.KHR_TEXTURE_TRANSFORM]:void 0;if(a){const l=s.associations.get(o);o=s.extensions[qe.KHR_TEXTURE_TRANSFORM].extendTexture(o,a),s.associations.set(o,l)}}return i!==void 0&&(o.colorSpace=i),e[t]=o,o})}assignFinalMaterial(e){const t=e.geometry;let n=e.material;const i=t.attributes.tangent===void 0,s=t.attributes.color!==void 0,o=t.attributes.normal===void 0;if(e.isPoints){const a="PointsMaterial:"+n.uuid;let l=this.cache.get(a);l||(l=new Al,ii.prototype.copy.call(l,n),l.color.copy(n.color),l.map=n.map,l.sizeAttenuation=!1,this.cache.add(a,l)),n=l}else if(e.isLine){const a="LineBasicMaterial:"+n.uuid;let l=this.cache.get(a);l||(l=new n_,ii.prototype.copy.call(l,n),l.color.copy(n.color),l.map=n.map,this.cache.add(a,l)),n=l}if(i||s||o){let a="ClonedMaterial:"+n.uuid+":";i&&(a+="derivative-tangents:"),s&&(a+="vertex-colors:"),o&&(a+="flat-shading:");let l=this.cache.get(a);l||(l=n.clone(),s&&(l.vertexColors=!0),o&&(l.flatShading=!0),i&&(l.normalScale&&(l.normalScale.y*=-1),l.clearcoatNormalScale&&(l.clearcoatNormalScale.y*=-1)),this.cache.add(a,l),this.associations.set(l,this.associations.get(n))),n=l}e.material=n}getMaterialType(){return Ih}loadMaterial(e){const t=this,n=this.json,i=this.extensions,s=n.materials[e];let o;const a={},l=s.extensions||{},c=[];if(l[qe.KHR_MATERIALS_UNLIT]){const h=i[qe.KHR_MATERIALS_UNLIT];o=h.getMaterialType(),c.push(h.extendParams(a,s,t))}else{const h=s.pbrMetallicRoughness||{};if(a.color=new Ce(1,1,1),a.opacity=1,Array.isArray(h.baseColorFactor)){const d=h.baseColorFactor;a.color.setRGB(d[0],d[1],d[2],Ht),a.opacity=d[3]}h.baseColorTexture!==void 0&&c.push(t.assignTexture(a,"map",h.baseColorTexture,Ot)),a.metalness=h.metallicFactor!==void 0?h.metallicFactor:1,a.roughness=h.roughnessFactor!==void 0?h.roughnessFactor:1,h.metallicRoughnessTexture!==void 0&&(c.push(t.assignTexture(a,"metalnessMap",h.metallicRoughnessTexture)),c.push(t.assignTexture(a,"roughnessMap",h.metallicRoughnessTexture))),o=this._invokeOne(function(d){return d.getMaterialType&&d.getMaterialType(e)}),c.push(Promise.all(this._invokeAll(function(d){return d.extendMaterialParams&&d.extendMaterialParams(e,a)})))}s.doubleSided===!0&&(a.side=Hn);const u=s.alphaMode||gc.OPAQUE;if(u===gc.BLEND?(a.transparent=!0,a.depthWrite=!1):(a.transparent=!1,u===gc.MASK&&(a.alphaTest=s.alphaCutoff!==void 0?s.alphaCutoff:.5)),s.normalTexture!==void 0&&o!==Ei&&(c.push(t.assignTexture(a,"normalMap",s.normalTexture)),a.normalScale=new ke(1,1),s.normalTexture.scale!==void 0)){const h=s.normalTexture.scale;a.normalScale.set(h,h)}if(s.occlusionTexture!==void 0&&o!==Ei&&(c.push(t.assignTexture(a,"aoMap",s.occlusionTexture)),s.occlusionTexture.strength!==void 0&&(a.aoMapIntensity=s.occlusionTexture.strength)),s.emissiveFactor!==void 0&&o!==Ei){const h=s.emissiveFactor;a.emissive=new Ce().setRGB(h[0],h[1],h[2],Ht)}return s.emissiveTexture!==void 0&&o!==Ei&&c.push(t.assignTexture(a,"emissiveMap",s.emissiveTexture,Ot)),Promise.all(c).then(function(){const h=new o(a);return s.name&&(h.name=s.name),vi(h,s),t.associations.set(h,{materials:e}),s.extensions&&_r(i,h,s),h})}createUniqueName(e){const t=ot.sanitizeNodeName(e||"");return t in this.nodeNamesUsed?t+"_"+ ++this.nodeNamesUsed[t]:(this.nodeNamesUsed[t]=0,t)}loadGeometries(e){const t=this,n=this.extensions,i=this.primitiveCache;function s(a){return n[qe.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(a,t).then(function(l){return Zf(l,a,t)})}const o=[];for(let a=0,l=e.length;a<l;a++){const c=e[a],u=rT(c),h=i[u];if(h)o.push(h.promise);else{let d;c.extensions&&c.extensions[qe.KHR_DRACO_MESH_COMPRESSION]?d=s(c):d=Zf(new tn,c,t),i[u]={primitive:c,promise:d},o.push(d)}}return Promise.all(o)}loadMesh(e){const t=this,n=this.json,i=this.extensions,s=n.meshes[e],o=s.primitives,a=[];for(let l=0,c=o.length;l<c;l++){const u=o[l].material===void 0?tT(this.cache):this.getDependency("material",o[l].material);a.push(u)}return a.push(t.loadGeometries(o)),Promise.all(a).then(function(l){const c=l.slice(0,l.length-1),u=l[l.length-1],h=[];for(let f=0,_=u.length;f<_;f++){const g=u[f],m=o[f];let p;const v=c[f];if(m.mode===Pn.TRIANGLES||m.mode===Pn.TRIANGLE_STRIP||m.mode===Pn.TRIANGLE_FAN||m.mode===void 0)p=s.isSkinnedMesh===!0?new Qm(g,v):new Ct(g,v),p.isSkinnedMesh===!0&&p.normalizeSkinWeights(),m.mode===Pn.TRIANGLE_STRIP?p.geometry=Xf(p.geometry,Um):m.mode===Pn.TRIANGLE_FAN&&(p.geometry=Xf(p.geometry,Du));else if(m.mode===Pn.LINES)p=new zb(g,v);else if(m.mode===Pn.LINE_STRIP)p=new Ch(g,v);else if(m.mode===Pn.LINE_LOOP)p=new Hb(g,v);else if(m.mode===Pn.POINTS)p=new Go(g,v);else throw new Error("THREE.GLTFLoader: Primitive mode unsupported: "+m.mode);Object.keys(p.geometry.morphAttributes).length>0&&iT(p,s),p.name=t.createUniqueName(s.name||"mesh_"+e),vi(p,s),m.extensions&&_r(i,p,m),t.assignFinalMaterial(p),h.push(p)}for(let f=0,_=h.length;f<_;f++)t.associations.set(h[f],{meshes:e,primitives:f});if(h.length===1)return s.extensions&&_r(i,h[0],s),h[0];const d=new Xn;s.extensions&&_r(i,d,s),t.associations.set(d,{meshes:e});for(let f=0,_=h.length;f<_;f++)d.add(h[f]);return d})}loadCamera(e){let t;const n=this.json.cameras[e],i=n[n.type];if(!i){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}return n.type==="perspective"?t=new Bt(Mv.radToDeg(i.yfov),i.aspectRatio||1,i.znear||1,i.zfar||2e6):n.type==="orthographic"&&(t=new bh(-i.xmag,i.xmag,i.ymag,-i.ymag,i.znear,i.zfar)),n.name&&(t.name=this.createUniqueName(n.name)),vi(t,n),Promise.resolve(t)}loadSkin(e){const t=this.json.skins[e],n=[];for(let i=0,s=t.joints.length;i<s;i++)n.push(this._loadNodeShallow(t.joints[i]));return t.inverseBindMatrices!==void 0?n.push(this.getDependency("accessor",t.inverseBindMatrices)):n.push(null),Promise.all(n).then(function(i){const s=i.pop(),o=i,a=[],l=[];for(let c=0,u=o.length;c<u;c++){const h=o[c];if(h){a.push(h);const d=new ze;s!==null&&d.fromArray(s.array,c*16),l.push(d)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',t.joints[c])}return new Rh(a,l)})}loadAnimation(e){const t=this.json,n=this,i=t.animations[e],s=i.name?i.name:"animation_"+e,o=[],a=[],l=[],c=[],u=[];for(let h=0,d=i.channels.length;h<d;h++){const f=i.channels[h],_=i.samplers[f.sampler],g=f.target,m=g.node,p=i.parameters!==void 0?i.parameters[_.input]:_.input,v=i.parameters!==void 0?i.parameters[_.output]:_.output;g.node!==void 0&&(o.push(this.getDependency("node",m)),a.push(this.getDependency("accessor",p)),l.push(this.getDependency("accessor",v)),c.push(_),u.push(g))}return Promise.all([Promise.all(o),Promise.all(a),Promise.all(l),Promise.all(c),Promise.all(u)]).then(function(h){const d=h[0],f=h[1],_=h[2],g=h[3],m=h[4],p=[];for(let v=0,y=d.length;v<y;v++){const x=d[v],E=f[v],b=_[v],T=g[v],w=m[v];if(x===void 0)continue;x.updateMatrix&&x.updateMatrix();const M=n._createAnimationTracks(x,E,b,T,w);if(M)for(let S=0;S<M.length;S++)p.push(M[S])}return new Bu(s,void 0,p)})}createNodeMesh(e){const t=this.json,n=this,i=t.nodes[e];return i.mesh===void 0?null:n.getDependency("mesh",i.mesh).then(function(s){const o=n._getNodeRef(n.meshCache,i.mesh,s);return i.weights!==void 0&&o.traverse(function(a){if(a.isMesh)for(let l=0,c=i.weights.length;l<c;l++)a.morphTargetInfluences[l]=i.weights[l]}),o})}loadNode(e){const t=this.json,n=this,i=t.nodes[e],s=n._loadNodeShallow(e),o=[],a=i.children||[];for(let c=0,u=a.length;c<u;c++)o.push(n.getDependency("node",a[c]));const l=i.skin===void 0?Promise.resolve(null):n.getDependency("skin",i.skin);return Promise.all([s,Promise.all(o),l]).then(function(c){const u=c[0],h=c[1],d=c[2];d!==null&&u.traverse(function(f){f.isSkinnedMesh&&f.bind(d,oT)});for(let f=0,_=h.length;f<_;f++)u.add(h[f]);return u})}_loadNodeShallow(e){const t=this.json,n=this.extensions,i=this;if(this.nodeCache[e]!==void 0)return this.nodeCache[e];const s=t.nodes[e],o=s.name?i.createUniqueName(s.name):"",a=[],l=i._invokeOne(function(c){return c.createNodeMesh&&c.createNodeMesh(e)});return l&&a.push(l),s.camera!==void 0&&a.push(i.getDependency("camera",s.camera).then(function(c){return i._getNodeRef(i.cameraCache,s.camera,c)})),i._invokeAll(function(c){return c.createNodeAttachment&&c.createNodeAttachment(e)}).forEach(function(c){a.push(c)}),this.nodeCache[e]=Promise.all(a).then(function(c){let u;if(s.isBone===!0?u=new e_:c.length>1?u=new Xn:c.length===1?u=c[0]:u=new St,u!==c[0])for(let h=0,d=c.length;h<d;h++)u.add(c[h]);if(s.name&&(u.userData.name=s.name,u.name=o),vi(u,s),s.extensions&&_r(n,u,s),s.matrix!==void 0){const h=new ze;h.fromArray(s.matrix),u.applyMatrix4(h)}else s.translation!==void 0&&u.position.fromArray(s.translation),s.rotation!==void 0&&u.quaternion.fromArray(s.rotation),s.scale!==void 0&&u.scale.fromArray(s.scale);return i.associations.has(u)||i.associations.set(u,{}),i.associations.get(u).nodes=e,u}),this.nodeCache[e]}loadScene(e){const t=this.extensions,n=this.json.scenes[e],i=this,s=new Xn;n.name&&(s.name=i.createUniqueName(n.name)),vi(s,n),n.extensions&&_r(t,s,n);const o=n.nodes||[],a=[];for(let l=0,c=o.length;l<c;l++)a.push(i.getDependency("node",o[l]));return Promise.all(a).then(function(l){for(let u=0,h=l.length;u<h;u++)s.add(l[u]);const c=u=>{const h=new Map;for(const[d,f]of i.associations)(d instanceof ii||d instanceof Dt)&&h.set(d,f);return u.traverse(d=>{const f=i.associations.get(d);f!=null&&h.set(d,f)}),h};return i.associations=c(s),s})}_createAnimationTracks(e,t,n,i,s){const o=[],a=e.name?e.name:e.uuid,l=[];Hi[s.path]===Hi.weights?e.traverse(function(d){d.morphTargetInfluences&&l.push(d.name?d.name:d.uuid)}):l.push(a);let c;switch(Hi[s.path]){case Hi.weights:c=Us;break;case Hi.rotation:c=Fs;break;case Hi.position:case Hi.scale:c=Os;break;default:switch(n.itemSize){case 1:c=Us;break;case 2:case 3:default:c=Os;break}break}const u=i.interpolation!==void 0?eT[i.interpolation]:wo,h=this._getArrayFromAccessor(n);for(let d=0,f=l.length;d<f;d++){const _=new c(l[d]+"."+Hi[s.path],t.array,h,u);i.interpolation==="CUBICSPLINE"&&this._createCubicSplineTrackInterpolant(_),o.push(_)}return o}_getArrayFromAccessor(e){let t=e.array;if(e.normalized){const n=Hu(t.constructor),i=new Float32Array(t.length);for(let s=0,o=t.length;s<o;s++)i[s]=t[s]*n;t=i}return t}_createCubicSplineTrackInterpolant(e){e.createInterpolant=function(n){const i=this instanceof Fs?QE:f_;return new i(this.times,this.values,this.getValueSize()/3,n)},e.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}}function lT(r,e,t){const n=e.attributes,i=new Ii;if(n.POSITION!==void 0){const a=t.json.accessors[n.POSITION],l=a.min,c=a.max;if(l!==void 0&&c!==void 0){if(i.set(new N(l[0],l[1],l[2]),new N(c[0],c[1],c[2])),a.normalized){const u=Hu(ys[a.componentType]);i.min.multiplyScalar(u),i.max.multiplyScalar(u)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;const s=e.targets;if(s!==void 0){const a=new N,l=new N;for(let c=0,u=s.length;c<u;c++){const h=s[c];if(h.POSITION!==void 0){const d=t.json.accessors[h.POSITION],f=d.min,_=d.max;if(f!==void 0&&_!==void 0){if(l.setX(Math.max(Math.abs(f[0]),Math.abs(_[0]))),l.setY(Math.max(Math.abs(f[1]),Math.abs(_[1]))),l.setZ(Math.max(Math.abs(f[2]),Math.abs(_[2]))),d.normalized){const g=Hu(ys[d.componentType]);l.multiplyScalar(g)}a.max(l)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}i.expandByVector(a)}r.boundingBox=i;const o=new si;i.getCenter(o.center),o.radius=i.min.distanceTo(i.max)/2,r.boundingSphere=o}function Zf(r,e,t){const n=e.attributes,i=[];function s(o,a){return t.getDependency("accessor",o).then(function(l){r.setAttribute(a,l)})}for(const o in n){const a=zu[o]||o.toLowerCase();a in r.attributes||i.push(s(n[o],a))}if(e.indices!==void 0&&!r.index){const o=t.getDependency("accessor",e.indices).then(function(a){r.setIndex(a)});i.push(o)}return Ze.workingColorSpace!==Ht&&"COLOR_0"in n&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${Ze.workingColorSpace}" not supported.`),vi(r,e),lT(r,e,t),Promise.all(i).then(function(){return e.targets!==void 0?nT(r,e.targets,t):r})}const cT=r=>r.split("|").pop()||r,Qn=r=>Math.max(0,Math.min(1,r)),Bs=r=>r*r*(3-2*r),Ln=(r,e,t)=>Bs(Qn((t-r)/(e-r))),uT=r=>r<.5?4*r*r*r:1-Math.pow(-2*r+2,3)/2,$a=(r,e,t)=>r+(e-r)*t,_i={speedScale:.15,cadenceBase:.55,cadenceGain:1.6,stepRate:9,audioMinSpeed:.06,burstCap:3,strengthBase:.35,strengthGain:.85};function Oh(r,e){new RE().load(r.url,t=>{const n=t.scene;n.rotation.set(0,0,0);const i=new Ei({color:new Ce(r.color),wireframe:!0,transparent:!0,opacity:r.alpha,depthTest:!1,depthWrite:!1}),s=new Ei({colorWrite:!1,depthWrite:!0,transparent:!1,polygonOffset:!0,polygonOffsetFactor:1,polygonOffsetUnits:1}),o=[];n.traverse(c=>{c.isMesh&&(c.material=i,c.raycast=()=>{},o.push(c))});for(const c of o){let u;c.isSkinnedMesh?(u=new Qm(c.geometry,s),u.bind(c.skeleton,c.bindMatrix)):u=new Ct(c.geometry,s),u.position.copy(c.position),u.rotation.copy(c.rotation),u.scale.copy(c.scale),u.renderOrder=-1,u.raycast=()=>{},c.parent&&c.parent.add(u)}const a=new yE(n),l={};t.animations.forEach(c=>{l[cT(c.name)]=a.clipAction(c)}),e({inner:n,mixer:a,actions:l,skinMat:i})})}function hT(r,e){const t=new Xn;t.visible=!1,r.add(t);let n=null,i=null,s=null,o=null;return Oh(e,a=>{n=a.inner,i=a.mixer,o=a.skinMat,s=a.actions.Run||Object.values(a.actions)[0]||null,s&&s.play(),t.add(n)}),{group:t,update(a,l){if(!n)return;if(l.cylActive<=.001){t.visible=!1;return}t.visible=!0,i.update(a),n.rotation.set(0,0,0),s&&(s.timeScale=Math.min(Math.max(e.runBase+l.kick*e.runKick,.6),3));const c=Bs(l.cylActive);o.opacity=e.alpha*c;const u=Math.sin(l.time*.6)*.4+Math.sin(l.time*1.37)*.12,h=Math.cos(l.time*.6)*.24+Math.cos(l.time*1.37)*.164,d=Math.abs(Math.sin(l.time*5.2))*.05;t.position.set(l.centerX+u,l.centerY-e.tunnelRadius+e.floorLift+d,l.camZ-e.ahead);const f=Math.max(-.15,Math.min(.15,-h*.5));t.rotation.set(0,e.rotY,f),t.scale.setScalar(e.scale*(.6+.4*c))}}}function dT(r,e){const t=new Xn;t.visible=!1,r.add(t);let n=null,i=null,s=null;Oh(e,v=>{n=v;const y=Object.keys(v.actions),x=y.find(E=>/idle/i.test(E))||y.find(E=>E!=="Run")||y[0];s=x?v.actions[x]:null,s&&(s.timeScale=e.idleTimeScale),i=v.actions.Walk||v.actions.Run||null,t.add(v.inner)});let o=null;const a=v=>{if(o===v)return;const y=v==="walk"?i:s,x=v==="walk"?s:i;y&&y.reset().fadeIn(.25).play(),x&&x.fadeOut(.25),o=v};let l=0,c=!1;const u={x:0,z:0,amount:0};let h=0,d=null,f=null;const _=new N,g=()=>{if(f)return;const v=[];n.inner.traverse(ae=>{ae.isMesh&&ae.material===n.skinMat&&v.push(ae)});let y=0;for(const ae of v)y+=ae.geometry.attributes.position.count;const x=Math.max(1,Math.ceil(y/e.cloudMaxPoints)),E=t.position.clone(),b=t.rotation.y,T=t.scale.x;t.position.set(0,0,0),t.rotation.set(0,0,0),t.scale.setScalar(1),t.updateMatrixWorld(!0);const w=[];for(const ae of v){const q=ae.geometry.attributes.position.count;for(let G=0;G<q;G+=x)ae.getVertexPosition(G,_).applyMatrix4(ae.matrixWorld),w.push(_.x,_.y,_.z)}t.position.copy(E),t.rotation.set(0,b,0),t.scale.setScalar(T);const M=w.length/3,S=new Float32Array(w),R=new Float32Array(M*3),D=new Float32Array(M),P=1/e.scale,U=Math.cos(-e.rotY),k=Math.sin(-e.rotY);for(let ae=0;ae<M;ae++){const q=Math.random()*2-1,G=Math.random()*2-1,Z=Math.random()*2-1+.8,le=e.cloudSpread*(.35+.65*Math.random())/Math.hypot(q,G,Z)*P;R[ae*3]=(q*U+Z*k)*le,R[ae*3+1]=G*le,R[ae*3+2]=(-q*k+Z*U)*le,D[ae]=Math.random()*e.cloudDelayMax}const z=new Float32Array(M*3),X=new Float32Array(M);for(let ae=0;ae<M;ae++){const q=(Math.random()*2-1)*.5,G=(Math.random()*2-1)*.5+.15,Z=-(1+Math.random()*.8),le=e.outSpread/Math.hypot(q,G,Z)*P;z[ae*3]=(q*U+Z*k)*le,z[ae*3+1]=G*le,z[ae*3+2]=(-q*k+Z*U)*le,X[ae]=Math.random()*.45}const W=new tn,te=new Nt(S.slice(),3);W.setAttribute("position",te);const ie=new Al({color:new Ce(e.color),size:e.cloudPointSize,sizeAttenuation:!0,transparent:!0,opacity:0,depthTest:!1,depthWrite:!1}),re=new Go(W,ie);re.frustumCulled=!1,re.visible=!1,t.add(re),f={points:re,basePos:S,dir:R,delay:D,outDir:z,outDelay:X,posAttr:te,mat:ie,n:M,startPos:new Float32Array(M*3)}},m=()=>{const v=f.points.visible,y=f.posAttr.array;f.startPos.set(v?y:f.basePos),d={d:0,mesh:n.inner.visible?n.skinMat.opacity:0,cloudA:Math.max(v?f.mat.opacity:0,e.alpha*(n.inner.visible?1:0)),hole:u.amount}},p=v=>{d.d=Math.min(1,d.d+v/e.outDuration);const y=d.d;if(y>=1){t.visible=!1,f.points.visible=!1,u.amount=0,l=0,o=null,h=0,d=null;return}const x=1-Ln(0,.45,y);n.inner.visible=d.mesh>0&&x>.001,n.inner.visible&&(n.mixer.update(v),n.inner.rotation.set(0,0,0),n.skinMat.opacity=d.mesh*x),u.amount=d.hole*(1-Ln(0,.3,y)),f.points.visible=!0;const E=f.posAttr.array;for(let b=0;b<f.n;b++){const T=Qn((y-f.outDelay[b])/(1-f.outDelay[b])),w=T*T;E[b*3]=f.startPos[b*3]+f.outDir[b*3]*w,E[b*3+1]=f.startPos[b*3+1]+f.outDir[b*3+1]*w,E[b*3+2]=f.startPos[b*3+2]+f.outDir[b*3+2]*w}f.posAttr.needsUpdate=!0,f.mat.opacity=d.cloudA*Ln(0,.12,y)*(1-Ln(.6,1,y))};return{pull:()=>u,takeFormStart(){const v=c;return c=!1,v},update(v,{reveal:y,armed:x,camZ:E,leaving:b}){if(!n)return;if(d){p(v);return}if(b&&t.visible&&f){m(),p(v);return}x&&!b&&(l===0&&(c=!0),l=Math.min(e.runDuration,l+v));const T=l/e.runDuration,w=1-Math.pow(1-Qn(T/e.condenseEnd),3),M=x?w:w*Qn(y);if(M<=.001){t.visible=!1,u.amount=0,x||(l=0,o=null,h=0);return}t.visible=!0;const S=Qn((T-e.walkStart)/(1-e.walkStart)),R=Bs(S),D=Math.sin(e.rotY),P=-Math.cos(e.rotY),U=(1-R)*e.stepDist;t.position.set(e.posX-D*U,e.posY,E-(e.endAhead-P*U)),t.rotation.set(e.rotX||0,e.rotY,e.rotZ||0),t.scale.setScalar(e.scale),M<1&&(u.x=t.position.x,u.z=t.position.z),x&&T>=1&&(h=Math.min(e.holeClose,h+v)),u.amount=Ln(0,.5,M)*(1-Bs(h/e.holeClose)),n.skinMat.depthTest=!1,f||(s&&s.play(),n.mixer.update(0),n.inner.rotation.set(0,0,0),g());const k=S>0&&S<1?6*S*(1-S)/1.5:0;a(k>e.idleBelow?"walk":"idle"),i&&(i.timeScale=$a(e.walkTimeScaleMin,e.walkTimeScaleMax,k));const z=Ln(e.meshInStart,1,M);n.inner.visible=z>.001,n.mixer.update(v),n.inner.rotation.set(0,0,0);const X=n.skinMat.depthTest?Math.min(1,e.alpha*e.backAlphaGain):e.alpha;n.skinMat.opacity=X*z;const W=Ln(0,.12,M)*(1-z);if(f.points.visible=W>.001,f.points.visible){const te=f.posAttr.array;for(let ie=0;ie<f.n;ie++){const re=f.delay[ie],ae=Qn((M-re)/Math.max(1-re,1e-4)),q=(1-ae)*(1-ae);te[ie*3]=f.basePos[ie*3]+f.dir[ie*3]*q,te[ie*3+1]=f.basePos[ie*3+1]+f.dir[ie*3+1]*q,te[ie*3+2]=f.basePos[ie*3+2]+f.dir[ie*3+2]*q}f.posAttr.needsUpdate=!0,f.mat.opacity=e.alpha*W}}}}function fT(r,e){const t=new Xn;t.visible=!1,t.rotation.y=e.rotY,t.scale.setScalar(e.scale),r.add(t);let n=null,i=null,s=null;Oh(e,p=>{n=p;const v=Object.keys(p.actions),y=v.find(x=>/idle/i.test(x))||v.find(x=>x!=="Run")||v[0];s=y?p.actions[y]:null,s&&(s.timeScale=e.idleTimeScale),i=p.actions.Run||null,i&&(i.timeScale=e.stepRunTimeScale),t.add(p.inner)});let o=null,a=null,l=0,c=0;const u=new N;let h=!1;const d=p=>{if(o===p)return;const v=p==="run"?i:s,y=p==="run"?s:i;v&&v.reset().fadeIn(.15).play(),y&&y.fadeOut(.15),o=p};let f=null,_=0;const g=new N,m=()=>{if(f)return;const p=[];n.inner.traverse(P=>{P.isMesh&&P.material===n.skinMat&&p.push(P)});let v=0;for(const P of p)v+=P.geometry.attributes.position.count;const y=Math.max(1,Math.ceil(v/e.cloudMaxPoints));t.updateMatrixWorld(!0);const x=[];for(const P of p){const U=P.geometry.attributes.position.count;for(let k=0;k<U;k+=y)P.getVertexPosition(k,g).applyMatrix4(P.matrixWorld),x.push(g.x,g.y,g.z)}const E=x.length/3,b=new Float32Array(x),T=new Float32Array(E*3),w=new Float32Array(E);for(let P=0;P<E;P++){const U=b[P*3],k=(Math.random()*2-1)*.5-U*.08,z=(Math.random()*2-1)*.5+.15,X=-(1+Math.random()*.8),W=Math.hypot(k,z,X);T[P*3]=k/W*e.cloudSpread,T[P*3+1]=z/W*e.cloudSpread,T[P*3+2]=X/W*e.cloudSpread,w[P]=Math.random()*.45}const M=new tn,S=new Nt(b.slice(),3);M.setAttribute("position",S);const R=new Al({color:new Ce(e.color),size:e.cloudPointSize,sizeAttenuation:!0,transparent:!0,opacity:0,depthTest:!1,depthWrite:!1}),D=new Go(M,R);D.frustumCulled=!1,D.visible=!1,r.add(D),f={points:D,basePos:b,dir:T,delay:w,posAttr:S,mat:R,n:E,sampleDive:e.runDive*_}};return{update(p,v){if(!n)return;const y=v.introTime-e.appearDelay,x=Bs(Qn(y/e.fadeInS)),E=Ln(e.dissolveStart,e.dissolveEnd,v.scrollPx);if(_=E,x<=.001||E>=1){t.visible=!1,f&&(f.points.visible=!1);return}t.visible=!0;const b=a===null?0:Math.abs(v.scrollPx-a);a=v.scrollPx;const T=b>.05,w=1-Ln(0,.45,E);if(n.inner.visible=w>.001,n.inner.visible){n.mixer.update(p),n.inner.rotation.set(0,0,0);const S=n.skinMat.depthTest?Math.min(1,e.alpha*e.backAlphaGain):e.alpha;n.skinMat.opacity=S*x*w;const R=Math.min(v.scrollPx,e.dissolveStart),D=Qn((R-e.runStart)/(e.dissolveStart-e.runStart));if(D>0){const P=Ln(e.runStart,e.runStart+e.runTurnPx,R);t.rotation.y=$a(e.rotY,-Math.PI,P),n.skinMat.depthTest=P>.4;const U=Bs(D),k=e.runLinear*D+(1-e.runLinear)*D*D;t.position.set(e.posX*(1-U),$a(e.posY,e.runEndY,U),e.posZ-e.runDepth*k-e.runDive*E),t.scale.setScalar(e.scale),i&&(i.timeScale=$a(e.runSpeedMin,e.runSpeedMax,D)),d(E>0||T&&D<1?"run":"idle")}else{t.rotation.y=e.rotY,n.skinMat.depthTest=!1,i&&(i.timeScale=e.stepRunTimeScale);const P=Qn(y/e.stepDuration),U=uT(P),k=e.stepDist*(1-U);t.position.set(e.posX-Math.sin(e.rotY)*k,e.posY,e.posZ-Math.cos(e.rotY)*k),t.scale.setScalar(e.scale*(.89+.11*U)),d(P>.05&&P<.95?"run":"idle")}if(v.onStep){const P=h?u.distanceTo(t.position):0,U=P>2?0:P;u.copy(t.position),h=!0;const k=Math.min(1,U/Math.max(p,1e-4)*_i.speedScale);if(o==="run"&&k>_i.audioMinSpeed){l+=p*(_i.cadenceBase+k*_i.cadenceGain);const z=Math.floor(l*_i.stepRate/Math.PI);if(z>c){const X=Math.min(z-c,_i.burstCap),W=(_i.strengthBase+k*_i.strengthGain)*x*w;for(let te=0;te<X;te++)v.onStep(W)}c=z}else c=Math.floor(l*_i.stepRate/Math.PI)}}if(E>0){m(),f.points.visible=!0;const M=f.posAttr.array;for(let S=0;S<f.n;S++){const R=Qn((E-f.delay[S])/(1-f.delay[S])),D=R*R;M[S*3]=f.basePos[S*3]+f.dir[S*3]*D,M[S*3+1]=f.basePos[S*3+1]+f.dir[S*3+1]*D,M[S*3+2]=f.basePos[S*3+2]+f.dir[S*3+2]*D-(e.runDive*E-f.sampleDive)}f.posAttr.needsUpdate=!0,f.mat.opacity=e.alpha*x*Ln(0,.12,E)*(1-Ln(.6,1,E))}else f&&(r.remove(f.points),f.points.geometry.dispose(),f.mat.dispose(),f=null)}}}const pT=[{src:"/follow-the-rabbit-studio/review/audio/jungle.mp3",mix:.55},{src:"/follow-the-rabbit-studio/review/audio/cinematic.ogg",mix:.4}],xc="/follow-the-rabbit-studio/review/audio/passby-3.mp3",mT=.9,_T=1.4,yc="/follow-the-rabbit-studio/review/audio/dissolve-hit.mp3",gT=.9,vT=.38,xT={pitchMin:.92,pitchMax:1.08,volMin:.85,volMax:1.15,sub:{freqStartHz:95,freqEndHz:48,pitchSweepSec:.11,gain:.5,attackSec:.014,decaySec:.18,stopOffsetSec:.22},body:{freqStartHz:180,freqEndHz:120,pitchSweepSec:.08,gain:.18,attackSec:.012,decaySec:.1,stopOffsetSec:.13},earth:{durSec:.045,envExp:4,lowpassHz:320,lowpassQ:.5,gain:.09}},Kf=.18,yT=600,jf=400,ST=250,MT=500,bT=.6;function ET(r,e,t,n){const i=e.duration,s=Math.min(Math.max(.05,n),i/4),o=i-s,a=[];let l=r.currentTime+.05,c=!0;const u=d=>{const f=r.createBufferSource();f.buffer=e;const _=r.createGain(),g=l,m=g+i;d?_.gain.setValueAtTime(1,g):(_.gain.setValueAtTime(0,g),_.gain.linearRampToValueAtTime(1,g+s)),_.gain.setValueAtTime(1,m-s),_.gain.linearRampToValueAtTime(0,m),f.connect(_),_.connect(t),f.start(g),f.stop(m+.05);const p={src:f,gain:_};a.push(p),f.onended=()=>{f.disconnect(),_.disconnect();const v=a.indexOf(p);v>=0&&a.splice(v,1)},l+=o};u(!0),u(!1),u(!1);const h=window.setInterval(()=>{if(c)for(;l<r.currentTime+5;)u(!1)},1e3);return{stop:()=>{c=!1,window.clearInterval(h),a.forEach(({src:d,gain:f})=>{try{d.stop()}catch{}d.disconnect(),f.disconnect()}),a.length=0}}}function TT(){let r=null,e=null,t=null,n=!1,i=!1,s=null,o=null;const a=()=>{if(r)return r;const h=window.AudioContext||window.webkitAudioContext;return h?(r=new h,e=r.createGain(),e.gain.value=0,t=r.createAnalyser(),t.fftSize=1024,t.smoothingTimeConstant=.3,e.connect(t),t.connect(r.destination),r):null},l=async()=>{if(!i){i=!0;for(const h of pT)try{const d=await fetch(h.src);if(!d.ok)throw new Error(`fetch ${h.src}: ${d.status}`);const f=await r.decodeAudioData(await d.arrayBuffer()),_=r.createGain();_.gain.value=h.mix,_.connect(e),ET(r,f,_,bT)}catch(d){console.warn("[audio] Ambient-Track fehlgeschlagen",h.src,d)}try{const h=await fetch(xc);if(!h.ok)throw new Error(`fetch ${xc}: ${h.status}`);s=await r.decodeAudioData(await h.arrayBuffer())}catch(h){console.warn("[audio] Passby-SFX fehlgeschlagen",xc,h)}try{const h=await fetch(yc);if(!h.ok)throw new Error(`fetch ${yc}: ${h.status}`);o=await r.decodeAudioData(await h.arrayBuffer())}catch(h){console.warn("[audio] Dissolve-SFX fehlgeschlagen",yc,h)}}},c=(h,d,f,_)=>{if(!n||!r||!h)return;const g=r.currentTime;let m=g,p=0;if(typeof _=="number"&&Number.isFinite(_)){const x=_-f;x>=0?m=g+x:p=Math.min(-x,h.duration-.25)}const v=r.createBufferSource();v.buffer=h;const y=r.createGain();p>.01?(y.gain.setValueAtTime(0,m),y.gain.linearRampToValueAtTime(d,m+.06)):y.gain.value=d,v.connect(y),y.connect(e),v.onended=()=>{v.disconnect(),y.disconnect()},v.start(m,p)},u=(h,d)=>{if(!r||!e)return;const f=r.currentTime;e.gain.cancelScheduledValues(f),e.gain.setValueAtTime(e.gain.value,f),e.gain.linearRampToValueAtTime(h,f+d/1e3)};return document.addEventListener("visibilitychange",()=>{n&&(document.hidden?u(0,ST):u(Kf,MT))}),{get enabled(){return n},async toggle(){if(n)n=!1,u(0,jf),window.setTimeout(()=>{n||r==null||r.suspend()},jf+50);else{if(!a())return;if(r.state==="suspended")try{await r.resume()}catch{return}n=!0,u(Kf,yT),l()}},playPassby(h){c(s,mT,_T,h)},playDissolve(h){c(o,gT,vT,h)},playFootstep(h){if(!n||!r||r.state!=="running")return;const d=r.currentTime,f=Math.min(1,Math.max(0,h)),_=xT,g=_.pitchMin+Math.random()*(_.pitchMax-_.pitchMin),m=_.volMin+Math.random()*(_.volMax-_.volMin),p=r.createOscillator();p.type="sine",p.frequency.setValueAtTime(_.sub.freqStartHz*g,d),p.frequency.exponentialRampToValueAtTime(_.sub.freqEndHz*g,d+_.sub.pitchSweepSec);const v=r.createGain();v.gain.setValueAtTime(0,d),v.gain.linearRampToValueAtTime(_.sub.gain*f*m,d+_.sub.attackSec),v.gain.exponentialRampToValueAtTime(.001,d+_.sub.decaySec),p.connect(v).connect(e),p.start(d),p.stop(d+_.sub.stopOffsetSec);const y=r.createOscillator();y.type="triangle",y.frequency.setValueAtTime(_.body.freqStartHz*g,d),y.frequency.exponentialRampToValueAtTime(_.body.freqEndHz*g,d+_.body.pitchSweepSec);const x=r.createGain();x.gain.setValueAtTime(0,d),x.gain.linearRampToValueAtTime(_.body.gain*f*m,d+_.body.attackSec),x.gain.exponentialRampToValueAtTime(.001,d+_.body.decaySec),y.connect(x).connect(e),y.start(d),y.stop(d+_.body.stopOffsetSec);const E=Math.floor(r.sampleRate*_.earth.durSec),b=r.createBuffer(1,E,r.sampleRate),T=b.getChannelData(0);for(let R=0;R<E;R++)T[R]=(Math.random()*2-1)*Math.pow(1-R/E,_.earth.envExp);const w=r.createBufferSource();w.buffer=b;const M=r.createBiquadFilter();M.type="lowpass",M.frequency.value=_.earth.lowpassHz*g,M.Q.value=_.earth.lowpassQ;const S=r.createGain();S.gain.value=_.earth.gain*f*m,w.connect(M).connect(S).connect(e),w.start(d)},readWaveform(h){if(!t)return!1;const d=new Uint8Array(t.fftSize);t.getByteTimeDomainData(d);const f=d.length/h.length;for(let _=0;_<h.length;_++)h[_]=d[Math.floor(_*f)];return!0}}}const nn=document.documentElement.classList.contains("is-mobile"),AT=2e3,wT=1400,RT=200;function CT({holdMs:r=AT}={}){var a;const e=document.getElementById("curtain");let t=-1;const n=e.querySelector(".intro-curtain__line"),i=n==null?void 0:n.dataset.mobileBreak;if(nn&&n&&i){const l=n.textContent,c=l.indexOf(i+" ");if(c>=0){const u=c+i.length;n.textContent="",n.append(l.slice(0,u),document.createElement("br"),l.slice(u+1))}}const s=new Promise(l=>setTimeout(l,r)),o=((a=document.fonts)==null?void 0:a.ready)??Promise.resolve();return o.then(()=>e.classList.add("is-ready")),Promise.all([s,o]).then(()=>{e.classList.add("is-revealing"),t=performance.now(),setTimeout(()=>e.remove(),wT+RT)}),{introTime(){return t<0?0:(performance.now()-t)/1e3}}}const PT=.6,LT=.5,IT=.55;function Ta({overlay:r,side:e="right",geo:t,U:n,CFG:i,fov:s,maxDpr:o}){const a=e==="left",l=document.createElement("canvas");l.className=a?"nav-carpet nav-carpet--left":"nav-carpet",l.setAttribute("aria-hidden","true"),r.prepend(l);const c=new Th({canvas:l,alpha:!0,antialias:!0});c.setPixelRatio(Math.min(window.devicePixelRatio,o)),c.setClearColor(0,0);const u=new Bt(s,1,i.camNear,i.camFar),h=a?-1:1;u.position.set(1.6*h,.75,3.4),u.lookAt(-.6*h,0,.2);const d={...n,uTime:{value:0},uFlow:{value:0},uIntroLinear:{value:1},uTunnelProgress:{value:0},uDissolve:{value:0},uFocusX:{value:0},uFocusZ:{value:.4},uCameraZ:{value:i.camStart.z},uHoverNActive:{value:0},uEndZ:{value:-1e6},uPullAmt:{value:0},uPassIndex:{value:0},uParticleOpacity:{value:i.particleOpacity}},f=new Zt({vertexShader:a_,fragmentShader:l_,uniforms:d,transparent:!0,depthWrite:!1,blending:er}),_=new Go(t,f);_.frustumCulled=!1;const g=new Ah;g.add(_);const m=()=>{const w=window.innerWidth,M=window.innerHeight,S=Math.round(w*LT),R=Math.round(M*IT);c.setSize(S,R,!1),l.style.width=`${S}px`,l.style.height=`${R}px`,u.aspect=S/R,u.updateProjectionMatrix()};m(),window.addEventListener("resize",m);const p=window.matchMedia("(prefers-reduced-motion: reduce)").matches;let v=0,y=0;const x=w=>{const M=(w-y)/1e3*PT+20;d.uTime.value=M,d.uFlow.value=M,c.render(g,u),v=p?0:requestAnimationFrame(x)},E=()=>{v||(y=performance.now(),v=requestAnimationFrame(x))};let b=0;const T=()=>{clearTimeout(b),b=setTimeout(()=>{r.classList.contains("is-open")||(cancelAnimationFrame(v),v=0)},1100)};new MutationObserver(()=>{r.classList.contains("is-open")?(clearTimeout(b),E()):T()}).observe(r,{attributes:!0,attributeFilter:["class"]})}const Co=document.documentElement.lang.toLowerCase().startsWith("de")?"de":"en",Jf={en:{"sound.on":"Sound: on","sound.off":"Sound: off","sound.enable":"Enable sound","sound.mute":"Mute sound","sound.cursor.on":"Sound On","sound.cursor.off":"Sound Off","menu.open":"Open menu","menu.close":"Close menu","gl.line":"The 3D view didn't start.","gl.note":"Your browser blocked the graphics. Reload the page. If that doesn't help, restart your device.","gl.reload":"Reload page","book.close":"Close booking","legal.close":"Close","sector.close":"Close use cases","case.close":"Close case study","book.direct":"Open booking on Cal.com","book.loading":"Loading available times …","book.failed":"The booking calendar couldn’t load. You can book the call directly on Cal.com instead.","book.missing":"Online booking isn’t available right now. Write to us at hello@followtherabbit.studio and we’ll find a time.","book.missing.dev":"Placeholder: no public Cal.com event link set yet. Add the 30-minute discovery call link (https://cal.com/…) to CAL_EVENT_URL in src/calembed.js."},de:{"sound.on":"Ton: an","sound.off":"Ton: aus","sound.enable":"Ton einschalten","sound.mute":"Ton ausschalten","sound.cursor.on":"Ton an","sound.cursor.off":"Ton aus","menu.open":"Menü öffnen","menu.close":"Menü schliessen","gl.line":"Die 3D-Ansicht ist nicht gestartet.","gl.note":"Euer Browser hat die Grafik blockiert. Ladet die Seite neu. Hilft das nicht, startet das Gerät neu.","gl.reload":"Seite neu laden","book.close":"Buchung schliessen","legal.close":"Schliessen","sector.close":"Use Cases schliessen","case.close":"Fallstudie schliessen","book.direct":"Buchung direkt bei Cal.com öffnen","book.loading":"Freie Termine werden geladen …","book.failed":"Der Buchungskalender konnte nicht geladen werden. Du kannst den Termin direkt bei Cal.com buchen.","book.missing":"Die Online-Buchung ist gerade nicht verfügbar. Schreib uns an hello@followtherabbit.studio, wir finden einen Termin.","book.missing.dev":"Platzhalter: Noch kein öffentlicher Cal.com-Event-Link hinterlegt. Link zum 30-Minuten-Discovery-Call (https://cal.com/…) in src/calembed.js bei CAL_EVENT_URL eintragen."}},Jt=r=>Jf[Co][r]??Jf.en[r]??r,Ss=8,p_=Array.from({length:Ss},(r,e)=>1+e*8/(Ss-1)),DT=[5.11,4.9,4.74,4.71,4.82,5.02,5.21,5.3],NT=DT.map((r,e)=>`${p_[e].toFixed(2)},${r.toFixed(2)}`).join(" ");function UT(r){let e="";for(let t=0;t<Ss;t++)t>0&&(e+=" "),e+=`${p_[t].toFixed(2)},${r[t].toFixed(2)}`;return e}function FT(r,{progressMax:e}){const t=document.getElementById("footer-progress"),n=document.getElementById("footer-progress-fill"),i=document.getElementById("sound-toggle"),s=i.querySelector(".sound-toggle__label"),o=i.querySelector("polyline");let a=-1,l=-1;const c=new Uint8Array(Ss),u=new Float32Array(Ss),h=()=>{i.classList.toggle("is-on",r.enabled),i.setAttribute("aria-pressed",String(r.enabled)),i.setAttribute("aria-label",Jt(r.enabled?"sound.mute":"sound.enable")),s.textContent=Jt(r.enabled?"sound.on":"sound.off"),r.enabled||o.setAttribute("points",NT)};return i.addEventListener("click",async()=>{await r.toggle(),h()}),{syncSound:h,update(d){const f=Math.min(1,Math.max(0,d/e));Math.abs(f-a)>5e-4&&(n.style.width=`${(f*100).toFixed(2)}%`,a=f);const _=Math.round(f*100);if(_!==l&&(t.setAttribute("aria-valuenow",String(_)),l=_),r.enabled&&r.readWaveform(c)){for(let g=0;g<Ss;g++){let p=5-(c[g]-128)/128*4;p<2.5?p=2.5:p>7.5&&(p=7.5),u[g]=p}o.setAttribute("points",UT(u))}}}}const OT=r=>Math.max(0,Math.min(1,r)),Qf=12,BT=600,kT=900,zT=780,HT=35,VT=180,GT=5,WT=40,XT=.5,ep=24,qT=40;function Ye(r,{baseMs:e,stepMs:t,perWord:n}){const i=r.textContent;r.textContent="",r.classList.add("roll-blur"),r.style.setProperty("--roll-base",`${e}ms`);let s=0;const o=(a,l)=>{const c=document.createElement("span");c.className="hero__ch";const u=document.createElement("span");u.className="hero__ch-inner",u.textContent=l,u.style.transitionDelay=`${e+t*s++}ms`,c.appendChild(u),a.appendChild(c)};if(n){const a=i.split(" ");a.forEach((l,c)=>{const u=document.createElement("span");u.className="hero__word";for(const h of l)o(u,h);if(r.appendChild(u),c<a.length-1){const h=document.createElement("span");h.className="hero__gap",h.textContent=" ",r.appendChild(h)}})}else for(const a of i)o(r,a===" "?" ":a)}function YT(r){const e=r.dataset.mobileLines;if(!e)return;const t=e.split("|").map(i=>i.trim()).filter(Boolean);if(!t.length)return;const n=["a","b","c","d","e","f"];r.textContent="",t.forEach((i,s)=>{const o=document.createElement("span");o.className=`hero__line hero__line--${n[s]??s}`;const a=document.createElement("span");a.className="hero__line-inner",a.textContent=i,o.appendChild(a),r.appendChild(o)})}function Po(r,e){if(!e)return;const n=[...r.querySelectorAll(".hero__word")].find(s=>s.textContent===e),i=n&&n.nextElementSibling;i&&i.classList.contains("hero__gap")&&(i.textContent="",i.style.display="block",i.style.height="0")}function $T(){var h;const r=document.getElementById("hero"),e=document.querySelector(".hero__headline"),t=document.querySelector(".hero__lede"),n=nn;n&&YT(e),n&&t.dataset.mobileText&&(t.textContent=t.dataset.mobileText);const i=[...e.querySelectorAll(".hero__line-inner")];i.forEach((d,f)=>Ye(d,{baseMs:f*VT,stepMs:HT,perWord:!1})),Ye(t,{baseMs:WT,stepMs:GT,perWord:!0}),Po(t,t.dataset.breakAfter);const s=n?"0px":"var(--headline-indent)",o=d=>{const f=d.querySelectorAll(".hero__ch");if(!f.length)return 0;const _=f[0],g=f[f.length-1];return g.offsetLeft+g.offsetWidth-_.offsetLeft},a=document.getElementById("site-nav");let l=Qf;const c=()=>{const d=window.innerWidth;let f;if(n){const _=i.reduce((g,m)=>Math.max(g,o(m)),0);f=(d-_)/2-ep}else{const _=a?a.getBoundingClientRect().left:d;f=1/0,i.forEach((g,m)=>{const p=o(g)/2;f=Math.min(f,m%2===0?d/2-p-ep:_-qT-(d/2+p))})}l=Math.max(0,Math.min(Qf,f/d*100)),window.__heroFit={vw:d,freePx:Math.round(f),restVw:+l.toFixed(2)}};c(),(h=document.fonts)!=null&&h.ready&&document.fonts.ready.then(c),window.addEventListener("resize",c);let u="below";return{update(d,f){u==="below"&&f>=XT?(u="in",r.classList.add("hero--in")):u==="in"&&d>kT?(u="above",r.classList.add("hero--above")):u==="above"&&d<zT&&(u="in",r.classList.remove("hero--above"));const _=1-Math.pow(1-OT(d/BT),3),g=l*(1-_);i.forEach((m,p)=>{const v=(p%2===0?-1:1)*g;m.style.transform=p===0?`translateX(calc(${v}vw + ${_.toFixed(4)} * ${s}))`:`translateX(${v}vw)`})}}}function xi(r){if(r===void 0)throw new ReferenceError("this hasn't been initialised - super() hasn't been called");return r}function m_(r,e){r.prototype=Object.create(e.prototype),r.prototype.constructor=r,r.__proto__=e}/*!
 * GSAP 3.15.0
 * https://gsap.com
 *
 * @license Copyright 2008-2026, GreenSock. All rights reserved.
 * Subject to the terms at https://gsap.com/standard-license
 * @author: Jack Doyle, jack@greensock.com
*/var Mn={autoSleep:120,force3D:"auto",nullTargetWarn:1,units:{lineHeight:""}},Lo={duration:.5,overwrite:!1,delay:0},Bh,zt,_t,Dn=1e8,ht=1/Dn,Vu=Math.PI*2,ZT=Vu/4,KT=0,__=Math.sqrt,jT=Math.cos,JT=Math.sin,Ut=function(e){return typeof e=="string"},Et=function(e){return typeof e=="function"},Pi=function(e){return typeof e=="number"},kh=function(e){return typeof e>"u"},ri=function(e){return typeof e=="object"},ln=function(e){return e!==!1},zh=function(){return typeof window<"u"},Aa=function(e){return Et(e)||Ut(e)},g_=typeof ArrayBuffer=="function"&&ArrayBuffer.isView||function(){},$t=Array.isArray,QT=/random\([^)]+\)/g,e1=/,\s*/g,tp=/(?:-?\.?\d|\.)+/gi,v_=/[-+=.]*\d+[.e\-+]*\d*[e\-+]*\d*/g,_s=/[-+=.]*\d+[.e-]*\d*[a-z%]*/g,Sc=/[-+=.]*\d+\.?\d*(?:e-|e\+)?\d*/gi,x_=/[+-]=-?[.\d]+/,t1=/[^,'"\[\]\s]+/gi,n1=/^[+\-=e\s\d]*\d+[.\d]*([a-z]*|%)\s*$/i,xt,Kn,Gu,Hh,bn={},hl={},y_,S_=function(e){return(hl=ks(e,bn))&&dn},Vh=function(e,t){return console.warn("Invalid property",e,"set to",t,"Missing plugin? gsap.registerPlugin()")},Io=function(e,t){return!t&&console.warn(e)},M_=function(e,t){return e&&(bn[e]=t)&&hl&&(hl[e]=t)||bn},Do=function(){return 0},i1={suppressEvents:!0,isStart:!0,kill:!1},Za={suppressEvents:!0,kill:!1},r1={suppressEvents:!0},Gh={},nr=[],Wu={},b_,gn={},Mc={},np=30,Ka=[],Wh="",Xh=function(e){var t=e[0],n,i;if(ri(t)||Et(t)||(e=[e]),!(n=(t._gsap||{}).harness)){for(i=Ka.length;i--&&!Ka[i].targetTest(t););n=Ka[i]}for(i=e.length;i--;)e[i]&&(e[i]._gsap||(e[i]._gsap=new X_(e[i],n)))||e.splice(i,1);return e},Dr=function(e){return e._gsap||Xh(Nn(e))[0]._gsap},E_=function(e,t,n){return(n=e[t])&&Et(n)?e[t]():kh(n)&&e.getAttribute&&e.getAttribute(t)||n},cn=function(e,t){return(e=e.split(",")).forEach(t)||e},Tt=function(e){return Math.round(e*1e5)/1e5||0},vt=function(e){return Math.round(e*1e7)/1e7||0},Ms=function(e,t){var n=t.charAt(0),i=parseFloat(t.substr(2));return e=parseFloat(e),n==="+"?e+i:n==="-"?e-i:n==="*"?e*i:e/i},s1=function(e,t){for(var n=t.length,i=0;e.indexOf(t[i])<0&&++i<n;);return i<n},dl=function(){var e=nr.length,t=nr.slice(0),n,i;for(Wu={},nr.length=0,n=0;n<e;n++)i=t[n],i&&i._lazy&&(i.render(i._lazy[0],i._lazy[1],!0)._lazy=0)},qh=function(e){return!!(e._initted||e._startAt||e.add)},T_=function(e,t,n,i){nr.length&&!zt&&dl(),e.render(t,n,!!(zt&&t<0&&qh(e))),nr.length&&!zt&&dl()},A_=function(e){var t=parseFloat(e);return(t||t===0)&&(e+"").match(t1).length<2?t:Ut(e)?e.trim():e},w_=function(e){return e},En=function(e,t){for(var n in t)n in e||(e[n]=t[n]);return e},o1=function(e){return function(t,n){for(var i in n)i in t||i==="duration"&&e||i==="ease"||(t[i]=n[i])}},ks=function(e,t){for(var n in t)e[n]=t[n];return e},ip=function r(e,t){for(var n in t)n!=="__proto__"&&n!=="constructor"&&n!=="prototype"&&(e[n]=ri(t[n])?r(e[n]||(e[n]={}),t[n]):t[n]);return e},fl=function(e,t){var n={},i;for(i in e)i in t||(n[i]=e[i]);return n},xo=function(e){var t=e.parent||xt,n=e.keyframes?o1($t(e.keyframes)):En;if(ln(e.inherit))for(;t;)n(e,t.vars.defaults),t=t.parent||t._dp;return e},a1=function(e,t){for(var n=e.length,i=n===t.length;i&&n--&&e[n]===t[n];);return n<0},R_=function(e,t,n,i,s){var o=e[i],a;if(s)for(a=t[s];o&&o[s]>a;)o=o._prev;return o?(t._next=o._next,o._next=t):(t._next=e[n],e[n]=t),t._next?t._next._prev=t:e[i]=t,t._prev=o,t.parent=t._dp=e,t},Rl=function(e,t,n,i){n===void 0&&(n="_first"),i===void 0&&(i="_last");var s=t._prev,o=t._next;s?s._next=o:e[n]===t&&(e[n]=o),o?o._prev=s:e[i]===t&&(e[i]=s),t._next=t._prev=t.parent=null},sr=function(e,t){e.parent&&(!t||e.parent.autoRemoveChildren)&&e.parent.remove&&e.parent.remove(e),e._act=0},Nr=function(e,t){if(e&&(!t||t._end>e._dur||t._start<0))for(var n=e;n;)n._dirty=1,n=n.parent;return e},l1=function(e){for(var t=e.parent;t&&t.parent;)t._dirty=1,t.totalDuration(),t=t.parent;return e},Xu=function(e,t,n,i){return e._startAt&&(zt?e._startAt.revert(Za):e.vars.immediateRender&&!e.vars.autoRevert||e._startAt.render(t,!0,i))},c1=function r(e){return!e||e._ts&&r(e.parent)},rp=function(e){return e._repeat?zs(e._tTime,e=e.duration()+e._rDelay)*e:0},zs=function(e,t){var n=Math.floor(e=vt(e/t));return e&&n===e?n-1:n},pl=function(e,t){return(e-t._start)*t._ts+(t._ts>=0?0:t._dirty?t.totalDuration():t._tDur)},Cl=function(e){return e._end=vt(e._start+(e._tDur/Math.abs(e._ts||e._rts||ht)||0))},Pl=function(e,t){var n=e._dp;return n&&n.smoothChildTiming&&e._ts&&(e._start=vt(n._time-(e._ts>0?t/e._ts:((e._dirty?e.totalDuration():e._tDur)-t)/-e._ts)),Cl(e),n._dirty||Nr(n,e)),e},C_=function(e,t){var n;if((t._time||!t._dur&&t._initted||t._start<e._time&&(t._dur||!t.add))&&(n=pl(e.rawTime(),t),(!t._dur||qo(0,t.totalDuration(),n)-t._tTime>ht)&&t.render(n,!0)),Nr(e,t)._dp&&e._initted&&e._time>=e._dur&&e._ts){if(e._dur<e.duration())for(n=e;n._dp;)n.rawTime()>=0&&n.totalTime(n._tTime),n=n._dp;e._zTime=-ht}},ei=function(e,t,n,i){return t.parent&&sr(t),t._start=vt((Pi(n)?n:n||e!==xt?Cn(e,n,t):e._time)+t._delay),t._end=vt(t._start+(t.totalDuration()/Math.abs(t.timeScale())||0)),R_(e,t,"_first","_last",e._sort?"_start":0),qu(t)||(e._recent=t),i||C_(e,t),e._ts<0&&Pl(e,e._tTime),e},P_=function(e,t){return(bn.ScrollTrigger||Vh("scrollTrigger",t))&&bn.ScrollTrigger.create(t,e)},L_=function(e,t,n,i,s){if($h(e,t,s),!e._initted)return 1;if(!n&&e._pt&&!zt&&(e._dur&&e.vars.lazy!==!1||!e._dur&&e.vars.lazy)&&b_!==vn.frame)return nr.push(e),e._lazy=[s,i],1},u1=function r(e){var t=e.parent;return t&&t._ts&&t._initted&&!t._lock&&(t.rawTime()<0||r(t))},qu=function(e){var t=e.data;return t==="isFromStart"||t==="isStart"},h1=function(e,t,n,i){var s=e.ratio,o=t<0||!t&&(!e._start&&u1(e)&&!(!e._initted&&qu(e))||(e._ts<0||e._dp._ts<0)&&!qu(e))?0:1,a=e._rDelay,l=0,c,u,h;if(a&&e._repeat&&(l=qo(0,e._tDur,t),u=zs(l,a),e._yoyo&&u&1&&(o=1-o),u!==zs(e._tTime,a)&&(s=1-o,e.vars.repeatRefresh&&e._initted&&e.invalidate())),o!==s||zt||i||e._zTime===ht||!t&&e._zTime){if(!e._initted&&L_(e,t,i,n,l))return;for(h=e._zTime,e._zTime=t||(n?ht:0),n||(n=t&&!h),e.ratio=o,e._from&&(o=1-o),e._time=0,e._tTime=l,c=e._pt;c;)c.r(o,c.d),c=c._next;t<0&&Xu(e,t,n,!0),e._onUpdate&&!n&&yn(e,"onUpdate"),l&&e._repeat&&!n&&e.parent&&yn(e,"onRepeat"),(t>=e._tDur||t<0)&&e.ratio===o&&(o&&sr(e,1),!n&&!zt&&(yn(e,o?"onComplete":"onReverseComplete",!0),e._prom&&e._prom()))}else e._zTime||(e._zTime=t)},d1=function(e,t,n){var i;if(n>t)for(i=e._first;i&&i._start<=n;){if(i.data==="isPause"&&i._start>t)return i;i=i._next}else for(i=e._last;i&&i._start>=n;){if(i.data==="isPause"&&i._start<t)return i;i=i._prev}},Hs=function(e,t,n,i){var s=e._repeat,o=vt(t)||0,a=e._tTime/e._tDur;return a&&!i&&(e._time*=o/e._dur),e._dur=o,e._tDur=s?s<0?1e10:vt(o*(s+1)+e._rDelay*s):o,a>0&&!i&&Pl(e,e._tTime=e._tDur*a),e.parent&&Cl(e),n||Nr(e.parent,e),e},sp=function(e){return e instanceof an?Nr(e):Hs(e,e._dur)},f1={_start:0,endTime:Do,totalDuration:Do},Cn=function r(e,t,n){var i=e.labels,s=e._recent||f1,o=e.duration()>=Dn?s.endTime(!1):e._dur,a,l,c;return Ut(t)&&(isNaN(t)||t in i)?(l=t.charAt(0),c=t.substr(-1)==="%",a=t.indexOf("="),l==="<"||l===">"?(a>=0&&(t=t.replace(/=/,"")),(l==="<"?s._start:s.endTime(s._repeat>=0))+(parseFloat(t.substr(1))||0)*(c?(a<0?s:n).totalDuration()/100:1)):a<0?(t in i||(i[t]=o),i[t]):(l=parseFloat(t.charAt(a-1)+t.substr(a+1)),c&&n&&(l=l/100*($t(n)?n[0]:n).totalDuration()),a>1?r(e,t.substr(0,a-1),n)+l:o+l)):t==null?o:+t},yo=function(e,t,n){var i=Pi(t[1]),s=(i?2:1)+(e<2?0:1),o=t[s],a,l;if(i&&(o.duration=t[1]),o.parent=n,e){for(a=o,l=n;l&&!("immediateRender"in a);)a=l.vars.defaults||{},l=ln(l.vars.inherit)&&l.parent;o.immediateRender=ln(a.immediateRender),e<2?o.runBackwards=1:o.startAt=t[s-1]}return new Rt(t[0],o,t[s+1])},lr=function(e,t){return e||e===0?t(e):t},qo=function(e,t,n){return n<e?e:n>t?t:n},Yt=function(e,t){return!Ut(e)||!(t=n1.exec(e))?"":t[1]},p1=function(e,t,n){return lr(n,function(i){return qo(e,t,i)})},Yu=[].slice,I_=function(e,t){return e&&ri(e)&&"length"in e&&(!t&&!e.length||e.length-1 in e&&ri(e[0]))&&!e.nodeType&&e!==Kn},m1=function(e,t,n){return n===void 0&&(n=[]),e.forEach(function(i){var s;return Ut(i)&&!t||I_(i,1)?(s=n).push.apply(s,Nn(i)):n.push(i)})||n},Nn=function(e,t,n){return _t&&!t&&_t.selector?_t.selector(e):Ut(e)&&!n&&(Gu||!Vs())?Yu.call((t||Hh).querySelectorAll(e),0):$t(e)?m1(e,n):I_(e)?Yu.call(e,0):e?[e]:[]},$u=function(e){return e=Nn(e)[0]||Io("Invalid scope")||{},function(t){var n=e.current||e.nativeElement||e;return Nn(t,n.querySelectorAll?n:n===e?Io("Invalid scope")||Hh.createElement("div"):e)}},D_=function(e){return e.sort(function(){return .5-Math.random()})},N_=function(e){if(Et(e))return e;var t=ri(e)?e:{each:e},n=Ur(t.ease),i=t.from||0,s=parseFloat(t.base)||0,o={},a=i>0&&i<1,l=isNaN(i)||a,c=t.axis,u=i,h=i;return Ut(i)?u=h={center:.5,edges:.5,end:1}[i]||0:!a&&l&&(u=i[0],h=i[1]),function(d,f,_){var g=(_||t).length,m=o[g],p,v,y,x,E,b,T,w,M;if(!m){if(M=t.grid==="auto"?0:(t.grid||[1,Dn])[1],!M){for(T=-Dn;T<(T=_[M++].getBoundingClientRect().left)&&M<g;);M<g&&M--}for(m=o[g]=[],p=l?Math.min(M,g)*u-.5:i%M,v=M===Dn?0:l?g*h/M-.5:i/M|0,T=0,w=Dn,b=0;b<g;b++)y=b%M-p,x=v-(b/M|0),m[b]=E=c?Math.abs(c==="y"?x:y):__(y*y+x*x),E>T&&(T=E),E<w&&(w=E);i==="random"&&D_(m),m.max=T-w,m.min=w,m.v=g=(parseFloat(t.amount)||parseFloat(t.each)*(M>g?g-1:c?c==="y"?g/M:M:Math.max(M,g/M))||0)*(i==="edges"?-1:1),m.b=g<0?s-g:s,m.u=Yt(t.amount||t.each)||0,n=n&&g<0?R1(n):n}return g=(m[d]-m.min)/m.max||0,vt(m.b+(n?n(g):g)*m.v)+m.u}},Zu=function(e){var t=Math.pow(10,((e+"").split(".")[1]||"").length);return function(n){var i=vt(Math.round(parseFloat(n)/e)*e*t);return(i-i%1)/t+(Pi(n)?0:Yt(n))}},U_=function(e,t){var n=$t(e),i,s;return!n&&ri(e)&&(i=n=e.radius||Dn,e.values?(e=Nn(e.values),(s=!Pi(e[0]))&&(i*=i)):e=Zu(e.increment)),lr(t,n?Et(e)?function(o){return s=e(o),Math.abs(s-o)<=i?s:o}:function(o){for(var a=parseFloat(s?o.x:o),l=parseFloat(s?o.y:0),c=Dn,u=0,h=e.length,d,f;h--;)s?(d=e[h].x-a,f=e[h].y-l,d=d*d+f*f):d=Math.abs(e[h]-a),d<c&&(c=d,u=h);return u=!i||c<=i?e[u]:o,s||u===o||Pi(o)?u:u+Yt(o)}:Zu(e))},F_=function(e,t,n,i){return lr($t(e)?!t:n===!0?!!(n=0):!i,function(){return $t(e)?e[~~(Math.random()*e.length)]:(n=n||1e-5)&&(i=n<1?Math.pow(10,(n+"").length-2):1)&&Math.floor(Math.round((e-n/2+Math.random()*(t-e+n*.99))/n)*n*i)/i})},_1=function(){for(var e=arguments.length,t=new Array(e),n=0;n<e;n++)t[n]=arguments[n];return function(i){return t.reduce(function(s,o){return o(s)},i)}},g1=function(e,t){return function(n){return e(parseFloat(n))+(t||Yt(n))}},v1=function(e,t,n){return B_(e,t,0,1,n)},O_=function(e,t,n){return lr(n,function(i){return e[~~t(i)]})},x1=function r(e,t,n){var i=t-e;return $t(e)?O_(e,r(0,e.length),t):lr(n,function(s){return(i+(s-e)%i)%i+e})},y1=function r(e,t,n){var i=t-e,s=i*2;return $t(e)?O_(e,r(0,e.length-1),t):lr(n,function(o){return o=(s+(o-e)%s)%s||0,e+(o>i?s-o:o)})},No=function(e){return e.replace(QT,function(t){var n=t.indexOf("[")+1,i=t.substring(n||7,n?t.indexOf("]"):t.length-1).split(e1);return F_(n?i:+i[0],n?0:+i[1],+i[2]||1e-5)})},B_=function(e,t,n,i,s){var o=t-e,a=i-n;return lr(s,function(l){return n+((l-e)/o*a||0)})},S1=function r(e,t,n,i){var s=isNaN(e+t)?0:function(f){return(1-f)*e+f*t};if(!s){var o=Ut(e),a={},l,c,u,h,d;if(n===!0&&(i=1)&&(n=null),o)e={p:e},t={p:t};else if($t(e)&&!$t(t)){for(u=[],h=e.length,d=h-2,c=1;c<h;c++)u.push(r(e[c-1],e[c]));h--,s=function(_){_*=h;var g=Math.min(d,~~_);return u[g](_-g)},n=t}else i||(e=ks($t(e)?[]:{},e));if(!u){for(l in t)Yh.call(a,e,l,"get",t[l]);s=function(_){return jh(_,a)||(o?e.p:e)}}}return lr(n,s)},op=function(e,t,n){var i=e.labels,s=Dn,o,a,l;for(o in i)a=i[o]-t,a<0==!!n&&a&&s>(a=Math.abs(a))&&(l=o,s=a);return l},yn=function(e,t,n){var i=e.vars,s=i[t],o=_t,a=e._ctx,l,c,u;if(s)return l=i[t+"Params"],c=i.callbackScope||e,n&&nr.length&&dl(),a&&(_t=a),u=l?s.apply(c,l):s.call(c),_t=o,u},po=function(e){return sr(e),e.scrollTrigger&&e.scrollTrigger.kill(!!zt),e.progress()<1&&yn(e,"onInterrupt"),e},gs,k_=[],z_=function(e){if(e)if(e=!e.name&&e.default||e,zh()||e.headless){var t=e.name,n=Et(e),i=t&&!n&&e.init?function(){this._props=[]}:e,s={init:Do,render:jh,add:Yh,kill:B1,modifier:O1,rawVars:0},o={targetTest:0,get:0,getSetter:Kh,aliases:{},register:0};if(Vs(),e!==i){if(gn[t])return;En(i,En(fl(e,s),o)),ks(i.prototype,ks(s,fl(e,o))),gn[i.prop=t]=i,e.targetTest&&(Ka.push(i),Gh[t]=1),t=(t==="css"?"CSS":t.charAt(0).toUpperCase()+t.substr(1))+"Plugin"}M_(t,i),e.register&&e.register(dn,i,un)}else k_.push(e)},ut=255,mo={aqua:[0,ut,ut],lime:[0,ut,0],silver:[192,192,192],black:[0,0,0],maroon:[128,0,0],teal:[0,128,128],blue:[0,0,ut],navy:[0,0,128],white:[ut,ut,ut],olive:[128,128,0],yellow:[ut,ut,0],orange:[ut,165,0],gray:[128,128,128],purple:[128,0,128],green:[0,128,0],red:[ut,0,0],pink:[ut,192,203],cyan:[0,ut,ut],transparent:[ut,ut,ut,0]},bc=function(e,t,n){return e+=e<0?1:e>1?-1:0,(e*6<1?t+(n-t)*e*6:e<.5?n:e*3<2?t+(n-t)*(2/3-e)*6:t)*ut+.5|0},H_=function(e,t,n){var i=e?Pi(e)?[e>>16,e>>8&ut,e&ut]:0:mo.black,s,o,a,l,c,u,h,d,f,_;if(!i){if(e.substr(-1)===","&&(e=e.substr(0,e.length-1)),mo[e])i=mo[e];else if(e.charAt(0)==="#"){if(e.length<6&&(s=e.charAt(1),o=e.charAt(2),a=e.charAt(3),e="#"+s+s+o+o+a+a+(e.length===5?e.charAt(4)+e.charAt(4):"")),e.length===9)return i=parseInt(e.substr(1,6),16),[i>>16,i>>8&ut,i&ut,parseInt(e.substr(7),16)/255];e=parseInt(e.substr(1),16),i=[e>>16,e>>8&ut,e&ut]}else if(e.substr(0,3)==="hsl"){if(i=_=e.match(tp),!t)l=+i[0]%360/360,c=+i[1]/100,u=+i[2]/100,o=u<=.5?u*(c+1):u+c-u*c,s=u*2-o,i.length>3&&(i[3]*=1),i[0]=bc(l+1/3,s,o),i[1]=bc(l,s,o),i[2]=bc(l-1/3,s,o);else if(~e.indexOf("="))return i=e.match(v_),n&&i.length<4&&(i[3]=1),i}else i=e.match(tp)||mo.transparent;i=i.map(Number)}return t&&!_&&(s=i[0]/ut,o=i[1]/ut,a=i[2]/ut,h=Math.max(s,o,a),d=Math.min(s,o,a),u=(h+d)/2,h===d?l=c=0:(f=h-d,c=u>.5?f/(2-h-d):f/(h+d),l=h===s?(o-a)/f+(o<a?6:0):h===o?(a-s)/f+2:(s-o)/f+4,l*=60),i[0]=~~(l+.5),i[1]=~~(c*100+.5),i[2]=~~(u*100+.5)),n&&i.length<4&&(i[3]=1),i},V_=function(e){var t=[],n=[],i=-1;return e.split(ir).forEach(function(s){var o=s.match(_s)||[];t.push.apply(t,o),n.push(i+=o.length+1)}),t.c=n,t},ap=function(e,t,n){var i="",s=(e+i).match(ir),o=t?"hsla(":"rgba(",a=0,l,c,u,h;if(!s)return e;if(s=s.map(function(d){return(d=H_(d,t,1))&&o+(t?d[0]+","+d[1]+"%,"+d[2]+"%,"+d[3]:d.join(","))+")"}),n&&(u=V_(e),l=n.c,l.join(i)!==u.c.join(i)))for(c=e.replace(ir,"1").split(_s),h=c.length-1;a<h;a++)i+=c[a]+(~l.indexOf(a)?s.shift()||o+"0,0,0,0)":(u.length?u:s.length?s:n).shift());if(!c)for(c=e.split(ir),h=c.length-1;a<h;a++)i+=c[a]+s[a];return i+c[h]},ir=(function(){var r="(?:\\b(?:(?:rgb|rgba|hsl|hsla)\\(.+?\\))|\\B#(?:[0-9a-f]{3,4}){1,2}\\b",e;for(e in mo)r+="|"+e+"\\b";return new RegExp(r+")","gi")})(),M1=/hsl[a]?\(/,G_=function(e){var t=e.join(" "),n;if(ir.lastIndex=0,ir.test(t))return n=M1.test(t),e[1]=ap(e[1],n),e[0]=ap(e[0],n,V_(e[1])),!0},Uo,vn=(function(){var r=Date.now,e=500,t=33,n=r(),i=n,s=1e3/240,o=s,a=[],l,c,u,h,d,f,_=function g(m){var p=r()-i,v=m===!0,y,x,E,b;if((p>e||p<0)&&(n+=p-t),i+=p,E=i-n,y=E-o,(y>0||v)&&(b=++h.frame,d=E-h.time*1e3,h.time=E=E/1e3,o+=y+(y>=s?4:s-y),x=1),v||(l=c(g)),x)for(f=0;f<a.length;f++)a[f](E,d,b,m)};return h={time:0,frame:0,tick:function(){_(!0)},deltaRatio:function(m){return d/(1e3/(m||60))},wake:function(){y_&&(!Gu&&zh()&&(Kn=Gu=window,Hh=Kn.document||{},bn.gsap=dn,(Kn.gsapVersions||(Kn.gsapVersions=[])).push(dn.version),S_(hl||Kn.GreenSockGlobals||!Kn.gsap&&Kn||{}),k_.forEach(z_)),u=typeof requestAnimationFrame<"u"&&requestAnimationFrame,l&&h.sleep(),c=u||function(m){return setTimeout(m,o-h.time*1e3+1|0)},Uo=1,_(2))},sleep:function(){(u?cancelAnimationFrame:clearTimeout)(l),Uo=0,c=Do},lagSmoothing:function(m,p){e=m||1/0,t=Math.min(p||33,e)},fps:function(m){s=1e3/(m||240),o=h.time*1e3+s},add:function(m,p,v){var y=p?function(x,E,b,T){m(x,E,b,T),h.remove(y)}:m;return h.remove(m),a[v?"unshift":"push"](y),Vs(),y},remove:function(m,p){~(p=a.indexOf(m))&&a.splice(p,1)&&f>=p&&f--},_listeners:a},h})(),Vs=function(){return!Uo&&vn.wake()},Ke={},b1=/^[\d.\-M][\d.\-,\s]/,E1=/["']/g,T1=function(e){for(var t={},n=e.substr(1,e.length-3).split(":"),i=n[0],s=1,o=n.length,a,l,c;s<o;s++)l=n[s],a=s!==o-1?l.lastIndexOf(","):l.length,c=l.substr(0,a),t[i]=isNaN(c)?c.replace(E1,"").trim():+c,i=l.substr(a+1).trim();return t},A1=function(e){var t=e.indexOf("(")+1,n=e.indexOf(")"),i=e.indexOf("(",t);return e.substring(t,~i&&i<n?e.indexOf(")",n+1):n)},w1=function(e){var t=(e+"").split("("),n=Ke[t[0]];return n&&t.length>1&&n.config?n.config.apply(null,~e.indexOf("{")?[T1(t[1])]:A1(e).split(",").map(A_)):Ke._CE&&b1.test(e)?Ke._CE("",e):n},R1=function(e){return function(t){return 1-e(1-t)}},Ur=function(e,t){return e&&(Et(e)?e:Ke[e]||w1(e))||t},Hr=function(e,t,n,i){n===void 0&&(n=function(l){return 1-t(1-l)}),i===void 0&&(i=function(l){return l<.5?t(l*2)/2:1-t((1-l)*2)/2});var s={easeIn:t,easeOut:n,easeInOut:i},o;return cn(e,function(a){Ke[a]=bn[a]=s,Ke[o=a.toLowerCase()]=n;for(var l in s)Ke[o+(l==="easeIn"?".in":l==="easeOut"?".out":".inOut")]=Ke[a+"."+l]=s[l]}),s},W_=function(e){return function(t){return t<.5?(1-e(1-t*2))/2:.5+e((t-.5)*2)/2}},Ec=function r(e,t,n){var i=t>=1?t:1,s=(n||(e?.3:.45))/(t<1?t:1),o=s/Vu*(Math.asin(1/i)||0),a=function(u){return u===1?1:i*Math.pow(2,-10*u)*JT((u-o)*s)+1},l=e==="out"?a:e==="in"?function(c){return 1-a(1-c)}:W_(a);return s=Vu/s,l.config=function(c,u){return r(e,c,u)},l},Tc=function r(e,t){t===void 0&&(t=1.70158);var n=function(o){return o?--o*o*((t+1)*o+t)+1:0},i=e==="out"?n:e==="in"?function(s){return 1-n(1-s)}:W_(n);return i.config=function(s){return r(e,s)},i};cn("Linear,Quad,Cubic,Quart,Quint,Strong",function(r,e){var t=e<5?e+1:e;Hr(r+",Power"+(t-1),e?function(n){return Math.pow(n,t)}:function(n){return n},function(n){return 1-Math.pow(1-n,t)},function(n){return n<.5?Math.pow(n*2,t)/2:1-Math.pow((1-n)*2,t)/2})});Ke.Linear.easeNone=Ke.none=Ke.Linear.easeIn;Hr("Elastic",Ec("in"),Ec("out"),Ec());(function(r,e){var t=1/e,n=2*t,i=2.5*t,s=function(a){return a<t?r*a*a:a<n?r*Math.pow(a-1.5/e,2)+.75:a<i?r*(a-=2.25/e)*a+.9375:r*Math.pow(a-2.625/e,2)+.984375};Hr("Bounce",function(o){return 1-s(1-o)},s)})(7.5625,2.75);Hr("Expo",function(r){return Math.pow(2,10*(r-1))*r+r*r*r*r*r*r*(1-r)});Hr("Circ",function(r){return-(__(1-r*r)-1)});Hr("Sine",function(r){return r===1?1:-jT(r*ZT)+1});Hr("Back",Tc("in"),Tc("out"),Tc());Ke.SteppedEase=Ke.steps=bn.SteppedEase={config:function(e,t){e===void 0&&(e=1);var n=1/e,i=e+(t?0:1),s=t?1:0,o=1-ht;return function(a){return((i*qo(0,o,a)|0)+s)*n}}};Lo.ease=Ke["quad.out"];cn("onComplete,onUpdate,onStart,onRepeat,onReverseComplete,onInterrupt",function(r){return Wh+=r+","+r+"Params,"});var X_=function(e,t){this.id=KT++,e._gsap=this,this.target=e,this.harness=t,this.get=t?t.get:E_,this.set=t?t.getSetter:Kh},Fo=(function(){function r(t){this.vars=t,this._delay=+t.delay||0,(this._repeat=t.repeat===1/0?-2:t.repeat||0)&&(this._rDelay=t.repeatDelay||0,this._yoyo=!!t.yoyo||!!t.yoyoEase),this._ts=1,Hs(this,+t.duration,1,1),this.data=t.data,_t&&(this._ctx=_t,_t.data.push(this)),Uo||vn.wake()}var e=r.prototype;return e.delay=function(n){return n||n===0?(this.parent&&this.parent.smoothChildTiming&&this.startTime(this._start+n-this._delay),this._delay=n,this):this._delay},e.duration=function(n){return arguments.length?this.totalDuration(this._repeat>0?n+(n+this._rDelay)*this._repeat:n):this.totalDuration()&&this._dur},e.totalDuration=function(n){return arguments.length?(this._dirty=0,Hs(this,this._repeat<0?n:(n-this._repeat*this._rDelay)/(this._repeat+1))):this._tDur},e.totalTime=function(n,i){if(Vs(),!arguments.length)return this._tTime;var s=this._dp;if(s&&s.smoothChildTiming&&this._ts){for(Pl(this,n),!s._dp||s.parent||C_(s,this);s&&s.parent;)s.parent._time!==s._start+(s._ts>=0?s._tTime/s._ts:(s.totalDuration()-s._tTime)/-s._ts)&&s.totalTime(s._tTime,!0),s=s.parent;!this.parent&&this._dp.autoRemoveChildren&&(this._ts>0&&n<this._tDur||this._ts<0&&n>0||!this._tDur&&!n)&&ei(this._dp,this,this._start-this._delay)}return(this._tTime!==n||!this._dur&&!i||this._initted&&Math.abs(this._zTime)===ht||!this._initted&&this._dur&&n||!n&&!this._initted&&(this.add||this._ptLookup))&&(this._ts||(this._pTime=n),T_(this,n,i)),this},e.time=function(n,i){return arguments.length?this.totalTime(Math.min(this.totalDuration(),n+rp(this))%(this._dur+this._rDelay)||(n?this._dur:0),i):this._time},e.totalProgress=function(n,i){return arguments.length?this.totalTime(this.totalDuration()*n,i):this.totalDuration()?Math.min(1,this._tTime/this._tDur):this.rawTime()>=0&&this._initted?1:0},e.progress=function(n,i){return arguments.length?this.totalTime(this.duration()*(this._yoyo&&!(this.iteration()&1)?1-n:n)+rp(this),i):this.duration()?Math.min(1,this._time/this._dur):this.rawTime()>0?1:0},e.iteration=function(n,i){var s=this.duration()+this._rDelay;return arguments.length?this.totalTime(this._time+(n-1)*s,i):this._repeat?zs(this._tTime,s)+1:1},e.timeScale=function(n,i){if(!arguments.length)return this._rts===-ht?0:this._rts;if(this._rts===n)return this;var s=this.parent&&this._ts?pl(this.parent._time,this):this._tTime;return this._rts=+n||0,this._ts=this._ps||n===-ht?0:this._rts,this.totalTime(qo(-Math.abs(this._delay),this.totalDuration(),s),i!==!1),Cl(this),l1(this)},e.paused=function(n){return arguments.length?(this._ps!==n&&(this._ps=n,n?(this._pTime=this._tTime||Math.max(-this._delay,this.rawTime()),this._ts=this._act=0):(Vs(),this._ts=this._rts,this.totalTime(this.parent&&!this.parent.smoothChildTiming?this.rawTime():this._tTime||this._pTime,this.progress()===1&&Math.abs(this._zTime)!==ht&&(this._tTime-=ht)))),this):this._ps},e.startTime=function(n){if(arguments.length){this._start=vt(n);var i=this.parent||this._dp;return i&&(i._sort||!this.parent)&&ei(i,this,this._start-this._delay),this}return this._start},e.endTime=function(n){return this._start+(ln(n)?this.totalDuration():this.duration())/Math.abs(this._ts||1)},e.rawTime=function(n){var i=this.parent||this._dp;return i?n&&(!this._ts||this._repeat&&this._time&&this.totalProgress()<1)?this._tTime%(this._dur+this._rDelay):this._ts?pl(i.rawTime(n),this):this._tTime:this._tTime},e.revert=function(n){n===void 0&&(n=r1);var i=zt;return zt=n,qh(this)&&(this.timeline&&this.timeline.revert(n),this.totalTime(-.01,n.suppressEvents)),this.data!=="nested"&&n.kill!==!1&&this.kill(),zt=i,this},e.globalTime=function(n){for(var i=this,s=arguments.length?n:i.rawTime();i;)s=i._start+s/(Math.abs(i._ts)||1),i=i._dp;return!this.parent&&this._sat?this._sat.globalTime(n):s},e.repeat=function(n){return arguments.length?(this._repeat=n===1/0?-2:n,sp(this)):this._repeat===-2?1/0:this._repeat},e.repeatDelay=function(n){if(arguments.length){var i=this._time;return this._rDelay=n,sp(this),i?this.time(i):this}return this._rDelay},e.yoyo=function(n){return arguments.length?(this._yoyo=n,this):this._yoyo},e.seek=function(n,i){return this.totalTime(Cn(this,n),ln(i))},e.restart=function(n,i){return this.play().totalTime(n?-this._delay:0,ln(i)),this._dur||(this._zTime=-ht),this},e.play=function(n,i){return n!=null&&this.seek(n,i),this.reversed(!1).paused(!1)},e.reverse=function(n,i){return n!=null&&this.seek(n||this.totalDuration(),i),this.reversed(!0).paused(!1)},e.pause=function(n,i){return n!=null&&this.seek(n,i),this.paused(!0)},e.resume=function(){return this.paused(!1)},e.reversed=function(n){return arguments.length?(!!n!==this.reversed()&&this.timeScale(-this._rts||(n?-ht:0)),this):this._rts<0},e.invalidate=function(){return this._initted=this._act=0,this._zTime=-ht,this},e.isActive=function(){var n=this.parent||this._dp,i=this._start,s;return!!(!n||this._ts&&this._initted&&n.isActive()&&(s=n.rawTime(!0))>=i&&s<this.endTime(!0)-ht)},e.eventCallback=function(n,i,s){var o=this.vars;return arguments.length>1?(i?(o[n]=i,s&&(o[n+"Params"]=s),n==="onUpdate"&&(this._onUpdate=i)):delete o[n],this):o[n]},e.then=function(n){var i=this,s=i._prom;return new Promise(function(o){var a=Et(n)?n:w_,l=function(){var u=i.then;i.then=null,s&&s(),Et(a)&&(a=a(i))&&(a.then||a===i)&&(i.then=u),o(a),i.then=u};i._initted&&i.totalProgress()===1&&i._ts>=0||!i._tTime&&i._ts<0?l():i._prom=l})},e.kill=function(){po(this)},r})();En(Fo.prototype,{_time:0,_start:0,_end:0,_tTime:0,_tDur:0,_dirty:0,_repeat:0,_yoyo:!1,parent:null,_initted:!1,_rDelay:0,_ts:1,_dp:0,ratio:0,_zTime:-ht,_prom:0,_ps:!1,_rts:1});var an=(function(r){m_(e,r);function e(n,i){var s;return n===void 0&&(n={}),s=r.call(this,n)||this,s.labels={},s.smoothChildTiming=!!n.smoothChildTiming,s.autoRemoveChildren=!!n.autoRemoveChildren,s._sort=ln(n.sortChildren),xt&&ei(n.parent||xt,xi(s),i),n.reversed&&s.reverse(),n.paused&&s.paused(!0),n.scrollTrigger&&P_(xi(s),n.scrollTrigger),s}var t=e.prototype;return t.to=function(i,s,o){return yo(0,arguments,this),this},t.from=function(i,s,o){return yo(1,arguments,this),this},t.fromTo=function(i,s,o,a){return yo(2,arguments,this),this},t.set=function(i,s,o){return s.duration=0,s.parent=this,xo(s).repeatDelay||(s.repeat=0),s.immediateRender=!!s.immediateRender,new Rt(i,s,Cn(this,o),1),this},t.call=function(i,s,o){return ei(this,Rt.delayedCall(0,i,s),o)},t.staggerTo=function(i,s,o,a,l,c,u){return o.duration=s,o.stagger=o.stagger||a,o.onComplete=c,o.onCompleteParams=u,o.parent=this,new Rt(i,o,Cn(this,l)),this},t.staggerFrom=function(i,s,o,a,l,c,u){return o.runBackwards=1,xo(o).immediateRender=ln(o.immediateRender),this.staggerTo(i,s,o,a,l,c,u)},t.staggerFromTo=function(i,s,o,a,l,c,u,h){return a.startAt=o,xo(a).immediateRender=ln(a.immediateRender),this.staggerTo(i,s,a,l,c,u,h)},t.render=function(i,s,o){var a=this._time,l=this._dirty?this.totalDuration():this._tDur,c=this._dur,u=i<=0?0:vt(i),h=this._zTime<0!=i<0&&(this._initted||!c),d,f,_,g,m,p,v,y,x,E,b,T;if(this!==xt&&u>l&&i>=0&&(u=l),u!==this._tTime||o||h){if(a!==this._time&&c&&(u+=this._time-a,i+=this._time-a),d=u,x=this._start,y=this._ts,p=!y,h&&(c||(a=this._zTime),(i||!s)&&(this._zTime=i)),this._repeat){if(b=this._yoyo,m=c+this._rDelay,this._repeat<-1&&i<0)return this.totalTime(m*100+i,s,o);if(d=vt(u%m),u===l?(g=this._repeat,d=c):(E=vt(u/m),g=~~E,g&&g===E&&(d=c,g--),d>c&&(d=c)),E=zs(this._tTime,m),!a&&this._tTime&&E!==g&&this._tTime-E*m-this._dur<=0&&(E=g),b&&g&1&&(d=c-d,T=1),g!==E&&!this._lock){var w=b&&E&1,M=w===(b&&g&1);if(g<E&&(w=!w),a=w?0:u%c?c:u,this._lock=1,this.render(a||(T?0:vt(g*m)),s,!c)._lock=0,this._tTime=u,!s&&this.parent&&yn(this,"onRepeat"),this.vars.repeatRefresh&&!T&&(this.invalidate()._lock=1,E=g),a&&a!==this._time||p!==!this._ts||this.vars.onRepeat&&!this.parent&&!this._act)return this;if(c=this._dur,l=this._tDur,M&&(this._lock=2,a=w?c:-1e-4,this.render(a,!0),this.vars.repeatRefresh&&!T&&this.invalidate()),this._lock=0,!this._ts&&!p)return this}}if(this._hasPause&&!this._forcing&&this._lock<2&&(v=d1(this,vt(a),vt(d)),v&&(u-=d-(d=v._start))),this._tTime=u,this._time=d,this._act=!!y,this._initted||(this._onUpdate=this.vars.onUpdate,this._initted=1,this._zTime=i,a=0),!a&&u&&c&&!s&&!E&&(yn(this,"onStart"),this._tTime!==u))return this;if(d>=a&&i>=0)for(f=this._first;f;){if(_=f._next,(f._act||d>=f._start)&&f._ts&&v!==f){if(f.parent!==this)return this.render(i,s,o);if(f.render(f._ts>0?(d-f._start)*f._ts:(f._dirty?f.totalDuration():f._tDur)+(d-f._start)*f._ts,s,o),d!==this._time||!this._ts&&!p){v=0,_&&(u+=this._zTime=-ht);break}}f=_}else{f=this._last;for(var S=i<0?i:d;f;){if(_=f._prev,(f._act||S<=f._end)&&f._ts&&v!==f){if(f.parent!==this)return this.render(i,s,o);if(f.render(f._ts>0?(S-f._start)*f._ts:(f._dirty?f.totalDuration():f._tDur)+(S-f._start)*f._ts,s,o||zt&&qh(f)),d!==this._time||!this._ts&&!p){v=0,_&&(u+=this._zTime=S?-ht:ht);break}}f=_}}if(v&&!s&&(this.pause(),v.render(d>=a?0:-ht)._zTime=d>=a?1:-1,this._ts))return this._start=x,Cl(this),this.render(i,s,o);this._onUpdate&&!s&&yn(this,"onUpdate",!0),(u===l&&this._tTime>=this.totalDuration()||!u&&a)&&(x===this._start||Math.abs(y)!==Math.abs(this._ts))&&(this._lock||((i||!c)&&(u===l&&this._ts>0||!u&&this._ts<0)&&sr(this,1),!s&&!(i<0&&!a)&&(u||a||!l)&&(yn(this,u===l&&i>=0?"onComplete":"onReverseComplete",!0),this._prom&&!(u<l&&this.timeScale()>0)&&this._prom())))}return this},t.add=function(i,s){var o=this;if(Pi(s)||(s=Cn(this,s,i)),!(i instanceof Fo)){if($t(i))return i.forEach(function(a){return o.add(a,s)}),this;if(Ut(i))return this.addLabel(i,s);if(Et(i))i=Rt.delayedCall(0,i);else return this}return this!==i?ei(this,i,s):this},t.getChildren=function(i,s,o,a){i===void 0&&(i=!0),s===void 0&&(s=!0),o===void 0&&(o=!0),a===void 0&&(a=-Dn);for(var l=[],c=this._first;c;)c._start>=a&&(c instanceof Rt?s&&l.push(c):(o&&l.push(c),i&&l.push.apply(l,c.getChildren(!0,s,o)))),c=c._next;return l},t.getById=function(i){for(var s=this.getChildren(1,1,1),o=s.length;o--;)if(s[o].vars.id===i)return s[o]},t.remove=function(i){return Ut(i)?this.removeLabel(i):Et(i)?this.killTweensOf(i):(i.parent===this&&Rl(this,i),i===this._recent&&(this._recent=this._last),Nr(this))},t.totalTime=function(i,s){return arguments.length?(this._forcing=1,!this._dp&&this._ts&&(this._start=vt(vn.time-(this._ts>0?i/this._ts:(this.totalDuration()-i)/-this._ts))),r.prototype.totalTime.call(this,i,s),this._forcing=0,this):this._tTime},t.addLabel=function(i,s){return this.labels[i]=Cn(this,s),this},t.removeLabel=function(i){return delete this.labels[i],this},t.addPause=function(i,s,o){var a=Rt.delayedCall(0,s||Do,o);return a.data="isPause",this._hasPause=1,ei(this,a,Cn(this,i))},t.removePause=function(i){var s=this._first;for(i=Cn(this,i);s;)s._start===i&&s.data==="isPause"&&sr(s),s=s._next},t.killTweensOf=function(i,s,o){for(var a=this.getTweensOf(i,o),l=a.length;l--;)Zi!==a[l]&&a[l].kill(i,s);return this},t.getTweensOf=function(i,s){for(var o=[],a=Nn(i),l=this._first,c=Pi(s),u;l;)l instanceof Rt?s1(l._targets,a)&&(c?(!Zi||l._initted&&l._ts)&&l.globalTime(0)<=s&&l.globalTime(l.totalDuration())>s:!s||l.isActive())&&o.push(l):(u=l.getTweensOf(a,s)).length&&o.push.apply(o,u),l=l._next;return o},t.tweenTo=function(i,s){s=s||{};var o=this,a=Cn(o,i),l=s,c=l.startAt,u=l.onStart,h=l.onStartParams,d=l.immediateRender,f,_=Rt.to(o,En({ease:s.ease||"none",lazy:!1,immediateRender:!1,time:a,overwrite:"auto",duration:s.duration||Math.abs((a-(c&&"time"in c?c.time:o._time))/o.timeScale())||ht,onStart:function(){if(o.pause(),!f){var m=s.duration||Math.abs((a-(c&&"time"in c?c.time:o._time))/o.timeScale());_._dur!==m&&Hs(_,m,0,1).render(_._time,!0,!0),f=1}u&&u.apply(_,h||[])}},s));return d?_.render(0):_},t.tweenFromTo=function(i,s,o){return this.tweenTo(s,En({startAt:{time:Cn(this,i)}},o))},t.recent=function(){return this._recent},t.nextLabel=function(i){return i===void 0&&(i=this._time),op(this,Cn(this,i))},t.previousLabel=function(i){return i===void 0&&(i=this._time),op(this,Cn(this,i),1)},t.currentLabel=function(i){return arguments.length?this.seek(i,!0):this.previousLabel(this._time+ht)},t.shiftChildren=function(i,s,o){o===void 0&&(o=0);var a=this._first,l=this.labels,c;for(i=vt(i);a;)a._start>=o&&(a._start+=i,a._end+=i),a=a._next;if(s)for(c in l)l[c]>=o&&(l[c]+=i);return Nr(this)},t.invalidate=function(i){var s=this._first;for(this._lock=0;s;)s.invalidate(i),s=s._next;return r.prototype.invalidate.call(this,i)},t.clear=function(i){i===void 0&&(i=!0);for(var s=this._first,o;s;)o=s._next,this.remove(s),s=o;return this._dp&&(this._time=this._tTime=this._pTime=0),i&&(this.labels={}),Nr(this)},t.totalDuration=function(i){var s=0,o=this,a=o._last,l=Dn,c,u,h;if(arguments.length)return o.timeScale((o._repeat<0?o.duration():o.totalDuration())/(o.reversed()?-i:i));if(o._dirty){for(h=o.parent;a;)c=a._prev,a._dirty&&a.totalDuration(),u=a._start,u>l&&o._sort&&a._ts&&!o._lock?(o._lock=1,ei(o,a,u-a._delay,1)._lock=0):l=u,u<0&&a._ts&&(s-=u,(!h&&!o._dp||h&&h.smoothChildTiming)&&(o._start+=vt(u/o._ts),o._time-=u,o._tTime-=u),o.shiftChildren(-u,!1,-1/0),l=0),a._end>s&&a._ts&&(s=a._end),a=c;Hs(o,o===xt&&o._time>s?o._time:s,1,1),o._dirty=0}return o._tDur},e.updateRoot=function(i){if(xt._ts&&(T_(xt,pl(i,xt)),b_=vn.frame),vn.frame>=np){np+=Mn.autoSleep||120;var s=xt._first;if((!s||!s._ts)&&Mn.autoSleep&&vn._listeners.length<2){for(;s&&!s._ts;)s=s._next;s||vn.sleep()}}},e})(Fo);En(an.prototype,{_lock:0,_hasPause:0,_forcing:0});var C1=function(e,t,n,i,s,o,a){var l=new un(this._pt,e,t,0,1,j_,null,s),c=0,u=0,h,d,f,_,g,m,p,v;for(l.b=n,l.e=i,n+="",i+="",(p=~i.indexOf("random("))&&(i=No(i)),o&&(v=[n,i],o(v,e,t),n=v[0],i=v[1]),d=n.match(Sc)||[];h=Sc.exec(i);)_=h[0],g=i.substring(c,h.index),f?f=(f+1)%5:g.substr(-5)==="rgba("&&(f=1),_!==d[u++]&&(m=parseFloat(d[u-1])||0,l._pt={_next:l._pt,p:g||u===1?g:",",s:m,c:_.charAt(1)==="="?Ms(m,_)-m:parseFloat(_)-m,m:f&&f<4?Math.round:0},c=Sc.lastIndex);return l.c=c<i.length?i.substring(c,i.length):"",l.fp=a,(x_.test(i)||p)&&(l.e=0),this._pt=l,l},Yh=function(e,t,n,i,s,o,a,l,c,u){Et(i)&&(i=i(s||0,e,o));var h=e[t],d=n!=="get"?n:Et(h)?c?e[t.indexOf("set")||!Et(e["get"+t.substr(3)])?t:"get"+t.substr(3)](c):e[t]():h,f=Et(h)?c?N1:Z_:Zh,_;if(Ut(i)&&(~i.indexOf("random(")&&(i=No(i)),i.charAt(1)==="="&&(_=Ms(d,i)+(Yt(d)||0),(_||_===0)&&(i=_))),!u||d!==i||Ku)return!isNaN(d*i)&&i!==""?(_=new un(this._pt,e,t,+d||0,i-(d||0),typeof h=="boolean"?F1:K_,0,f),c&&(_.fp=c),a&&_.modifier(a,this,e),this._pt=_):(!h&&!(t in e)&&Vh(t,i),C1.call(this,e,t,d,i,f,l||Mn.stringFilter,c))},P1=function(e,t,n,i,s){if(Et(e)&&(e=So(e,s,t,n,i)),!ri(e)||e.style&&e.nodeType||$t(e)||g_(e))return Ut(e)?So(e,s,t,n,i):e;var o={},a;for(a in e)o[a]=So(e[a],s,t,n,i);return o},q_=function(e,t,n,i,s,o){var a,l,c,u;if(gn[e]&&(a=new gn[e]).init(s,a.rawVars?t[e]:P1(t[e],i,s,o,n),n,i,o)!==!1&&(n._pt=l=new un(n._pt,s,e,0,1,a.render,a,0,a.priority),n!==gs))for(c=n._ptLookup[n._targets.indexOf(s)],u=a._props.length;u--;)c[a._props[u]]=l;return a},Zi,Ku,$h=function r(e,t,n){var i=e.vars,s=i.ease,o=i.startAt,a=i.immediateRender,l=i.lazy,c=i.onUpdate,u=i.runBackwards,h=i.yoyoEase,d=i.keyframes,f=i.autoRevert,_=e._dur,g=e._startAt,m=e._targets,p=e.parent,v=p&&p.data==="nested"?p.vars.targets:m,y=e._overwrite==="auto"&&!Bh,x=e.timeline,E=i.easeReverse||h,b,T,w,M,S,R,D,P,U,k,z,X,W;if(x&&(!d||!s)&&(s="none"),e._ease=Ur(s,Lo.ease),e._rEase=E&&(Ur(E)||e._ease),e._from=!x&&!!i.runBackwards,e._from&&(e.ratio=1),!x||d&&!i.stagger){if(P=m[0]?Dr(m[0]).harness:0,X=P&&i[P.prop],b=fl(i,Gh),g&&(g._zTime<0&&g.progress(1),t<0&&u&&a&&!f?g.render(-1,!0):g.revert(u&&_?Za:i1),g._lazy=0),o){if(sr(e._startAt=Rt.set(m,En({data:"isStart",overwrite:!1,parent:p,immediateRender:!0,lazy:!g&&ln(l),startAt:null,delay:0,onUpdate:c&&function(){return yn(e,"onUpdate")},stagger:0},o))),e._startAt._dp=0,e._startAt._sat=e,t<0&&(zt||!a&&!f)&&e._startAt.revert(Za),a&&_&&t<=0&&n<=0){t&&(e._zTime=t);return}}else if(u&&_&&!g){if(t&&(a=!1),w=En({overwrite:!1,data:"isFromStart",lazy:a&&!g&&ln(l),immediateRender:a,stagger:0,parent:p},b),X&&(w[P.prop]=X),sr(e._startAt=Rt.set(m,w)),e._startAt._dp=0,e._startAt._sat=e,t<0&&(zt?e._startAt.revert(Za):e._startAt.render(-1,!0)),e._zTime=t,!a)r(e._startAt,ht,ht);else if(!t)return}for(e._pt=e._ptCache=0,l=_&&ln(l)||l&&!_,T=0;T<m.length;T++){if(S=m[T],D=S._gsap||Xh(m)[T]._gsap,e._ptLookup[T]=k={},Wu[D.id]&&nr.length&&dl(),z=v===m?T:v.indexOf(S),P&&(U=new P).init(S,X||b,e,z,v)!==!1&&(e._pt=M=new un(e._pt,S,U.name,0,1,U.render,U,0,U.priority),U._props.forEach(function(te){k[te]=M}),U.priority&&(R=1)),!P||X)for(w in b)gn[w]&&(U=q_(w,b,e,z,S,v))?U.priority&&(R=1):k[w]=M=Yh.call(e,S,w,"get",b[w],z,v,0,i.stringFilter);e._op&&e._op[T]&&e.kill(S,e._op[T]),y&&e._pt&&(Zi=e,xt.killTweensOf(S,k,e.globalTime(t)),W=!e.parent,Zi=0),e._pt&&l&&(Wu[D.id]=1)}R&&J_(e),e._onInit&&e._onInit(e)}e._onUpdate=c,e._initted=(!e._op||e._pt)&&!W,d&&t<=0&&x.render(Dn,!0,!0)},L1=function(e,t,n,i,s,o,a,l){var c=(e._pt&&e._ptCache||(e._ptCache={}))[t],u,h,d,f;if(!c)for(c=e._ptCache[t]=[],d=e._ptLookup,f=e._targets.length;f--;){if(u=d[f][t],u&&u.d&&u.d._pt)for(u=u.d._pt;u&&u.p!==t&&u.fp!==t;)u=u._next;if(!u)return Ku=1,e.vars[t]="+=0",$h(e,a),Ku=0,l?Io(t+" not eligible for reset. Try splitting into individual properties"):1;c.push(u)}for(f=c.length;f--;)h=c[f],u=h._pt||h,u.s=(i||i===0)&&!s?i:u.s+(i||0)+o*u.c,u.c=n-u.s,h.e&&(h.e=Tt(n)+Yt(h.e)),h.b&&(h.b=u.s+Yt(h.b))},I1=function(e,t){var n=e[0]?Dr(e[0]).harness:0,i=n&&n.aliases,s,o,a,l;if(!i)return t;s=ks({},t);for(o in i)if(o in s)for(l=i[o].split(","),a=l.length;a--;)s[l[a]]=s[o];return s},D1=function(e,t,n,i){var s=t.ease||i||"power1.inOut",o,a;if($t(t))a=n[e]||(n[e]=[]),t.forEach(function(l,c){return a.push({t:c/(t.length-1)*100,v:l,e:s})});else for(o in t)a=n[o]||(n[o]=[]),o==="ease"||a.push({t:parseFloat(e),v:t[o],e:s})},So=function(e,t,n,i,s){return Et(e)?e.call(t,n,i,s):Ut(e)&&~e.indexOf("random(")?No(e):e},Y_=Wh+"repeat,repeatDelay,yoyo,repeatRefresh,yoyoEase,easeReverse,autoRevert",$_={};cn(Y_+",id,stagger,delay,duration,paused,scrollTrigger",function(r){return $_[r]=1});var Rt=(function(r){m_(e,r);function e(n,i,s,o){var a;typeof i=="number"&&(s.duration=i,i=s,s=null),a=r.call(this,o?i:xo(i))||this;var l=a.vars,c=l.duration,u=l.delay,h=l.immediateRender,d=l.stagger,f=l.overwrite,_=l.keyframes,g=l.defaults,m=l.scrollTrigger,p=i.parent||xt,v=($t(n)||g_(n)?Pi(n[0]):"length"in i)?[n]:Nn(n),y,x,E,b,T,w,M,S;if(a._targets=v.length?Xh(v):Io("GSAP target "+n+" not found. https://gsap.com",!Mn.nullTargetWarn)||[],a._ptLookup=[],a._overwrite=f,_||d||Aa(c)||Aa(u)){i=a.vars;var R=i.easeReverse||i.yoyoEase;if(y=a.timeline=new an({data:"nested",defaults:g||{},targets:p&&p.data==="nested"?p.vars.targets:v}),y.kill(),y.parent=y._dp=xi(a),y._start=0,d||Aa(c)||Aa(u)){if(b=v.length,M=d&&N_(d),ri(d))for(T in d)~Y_.indexOf(T)&&(S||(S={}),S[T]=d[T]);for(x=0;x<b;x++)E=fl(i,$_),E.stagger=0,R&&(E.easeReverse=R),S&&ks(E,S),w=v[x],E.duration=+So(c,xi(a),x,w,v),E.delay=(+So(u,xi(a),x,w,v)||0)-a._delay,!d&&b===1&&E.delay&&(a._delay=u=E.delay,a._start+=u,E.delay=0),y.to(w,E,M?M(x,w,v):0),y._ease=Ke.none;y.duration()?c=u=0:a.timeline=0}else if(_){xo(En(y.vars.defaults,{ease:"none"})),y._ease=Ur(_.ease||i.ease||"none");var D=0,P,U,k;if($t(_))_.forEach(function(z){return y.to(v,z,">")}),y.duration();else{E={};for(T in _)T==="ease"||T==="easeEach"||D1(T,_[T],E,_.easeEach);for(T in E)for(P=E[T].sort(function(z,X){return z.t-X.t}),D=0,x=0;x<P.length;x++)U=P[x],k={ease:U.e,duration:(U.t-(x?P[x-1].t:0))/100*c},k[T]=U.v,y.to(v,k,D),D+=k.duration;y.duration()<c&&y.to({},{duration:c-y.duration()})}}c||a.duration(c=y.duration())}else a.timeline=0;return f===!0&&!Bh&&(Zi=xi(a),xt.killTweensOf(v),Zi=0),ei(p,xi(a),s),i.reversed&&a.reverse(),i.paused&&a.paused(!0),(h||!c&&!_&&a._start===vt(p._time)&&ln(h)&&c1(xi(a))&&p.data!=="nested")&&(a._tTime=-ht,a.render(Math.max(0,-u)||0)),m&&P_(xi(a),m),a}var t=e.prototype;return t.render=function(i,s,o){var a=this._time,l=this._tDur,c=this._dur,u=i<0,h=i>l-ht&&!u?l:i<ht?0:i,d,f,_,g,m,p,v,y;if(!c)h1(this,i,s,o);else if(h!==this._tTime||!i||o||!this._initted&&this._tTime||this._startAt&&this._zTime<0!==u||this._lazy){if(d=h,y=this.timeline,this._repeat){if(g=c+this._rDelay,this._repeat<-1&&u)return this.totalTime(g*100+i,s,o);if(d=vt(h%g),h===l?(_=this._repeat,d=c):(m=vt(h/g),_=~~m,_&&_===m?(d=c,_--):d>c&&(d=c)),p=this._yoyo&&_&1,p&&(d=c-d),m=zs(this._tTime,g),d===a&&!o&&this._initted&&_===m)return this._tTime=h,this;_!==m&&this.vars.repeatRefresh&&!p&&!this._lock&&d!==g&&this._initted&&(this._lock=o=1,this.render(vt(g*_),!0).invalidate()._lock=0)}if(!this._initted){if(L_(this,u?i:d,o,s,h))return this._tTime=0,this;if(a!==this._time&&!(o&&this.vars.repeatRefresh&&_!==m))return this;if(c!==this._dur)return this.render(i,s,o)}if(this._rEase){var x=d<a;if(x!==this._inv){var E=x?a:c-a;this._inv=x,this._from&&(this.ratio=1-this.ratio),this._invRatio=this.ratio,this._invTime=a,this._invRecip=E?(x?-1:1)/E:0,this._invScale=x?-this.ratio:1-this.ratio,this._invEase=x?this._rEase:this._ease}this.ratio=v=this._invRatio+this._invScale*this._invEase((d-this._invTime)*this._invRecip)}else this.ratio=v=this._ease(d/c);if(this._from&&(this.ratio=v=1-v),this._tTime=h,this._time=d,!this._act&&this._ts&&(this._act=1,this._lazy=0),!a&&h&&!s&&!m&&(yn(this,"onStart"),this._tTime!==h))return this;for(f=this._pt;f;)f.r(v,f.d),f=f._next;y&&y.render(i<0?i:y._dur*y._ease(d/this._dur),s,o)||this._startAt&&(this._zTime=i),this._onUpdate&&!s&&(u&&Xu(this,i,s,o),yn(this,"onUpdate")),this._repeat&&_!==m&&this.vars.onRepeat&&!s&&this.parent&&yn(this,"onRepeat"),(h===this._tDur||!h)&&this._tTime===h&&(u&&!this._onUpdate&&Xu(this,i,!0,!0),(i||!c)&&(h===this._tDur&&this._ts>0||!h&&this._ts<0)&&sr(this,1),!s&&!(u&&!a)&&(h||a||p)&&(yn(this,h===l?"onComplete":"onReverseComplete",!0),this._prom&&!(h<l&&this.timeScale()>0)&&this._prom()))}return this},t.targets=function(){return this._targets},t.invalidate=function(i){return(!i||!this.vars.runBackwards)&&(this._startAt=0),this._pt=this._op=this._onUpdate=this._lazy=this.ratio=0,this._ptLookup=[],this.timeline&&this.timeline.invalidate(i),r.prototype.invalidate.call(this,i)},t.resetTo=function(i,s,o,a,l){Uo||vn.wake(),this._ts||this.play();var c=Math.min(this._dur,(this._dp._time-this._start)*this._ts),u;return this._initted||$h(this,c),u=this._ease(c/this._dur),L1(this,i,s,o,a,u,c,l)?this.resetTo(i,s,o,a,1):(Pl(this,0),this.parent||R_(this._dp,this,"_first","_last",this._dp._sort?"_start":0),this.render(0))},t.kill=function(i,s){if(s===void 0&&(s="all"),!i&&(!s||s==="all"))return this._lazy=this._pt=0,this.parent?po(this):this.scrollTrigger&&this.scrollTrigger.kill(!!zt),this;if(this.timeline){var o=this.timeline.totalDuration();return this.timeline.killTweensOf(i,s,Zi&&Zi.vars.overwrite!==!0)._first||po(this),this.parent&&o!==this.timeline.totalDuration()&&Hs(this,this._dur*this.timeline._tDur/o,0,1),this}var a=this._targets,l=i?Nn(i):a,c=this._ptLookup,u=this._pt,h,d,f,_,g,m,p;if((!s||s==="all")&&a1(a,l))return s==="all"&&(this._pt=0),po(this);for(h=this._op=this._op||[],s!=="all"&&(Ut(s)&&(g={},cn(s,function(v){return g[v]=1}),s=g),s=I1(a,s)),p=a.length;p--;)if(~l.indexOf(a[p])){d=c[p],s==="all"?(h[p]=s,_=d,f={}):(f=h[p]=h[p]||{},_=s);for(g in _)m=d&&d[g],m&&((!("kill"in m.d)||m.d.kill(g)===!0)&&Rl(this,m,"_pt"),delete d[g]),f!=="all"&&(f[g]=1)}return this._initted&&!this._pt&&u&&po(this),this},e.to=function(i,s){return new e(i,s,arguments[2])},e.from=function(i,s){return yo(1,arguments)},e.delayedCall=function(i,s,o,a){return new e(s,0,{immediateRender:!1,lazy:!1,overwrite:!1,delay:i,onComplete:s,onReverseComplete:s,onCompleteParams:o,onReverseCompleteParams:o,callbackScope:a})},e.fromTo=function(i,s,o){return yo(2,arguments)},e.set=function(i,s){return s.duration=0,s.repeatDelay||(s.repeat=0),new e(i,s)},e.killTweensOf=function(i,s,o){return xt.killTweensOf(i,s,o)},e})(Fo);En(Rt.prototype,{_targets:[],_lazy:0,_startAt:0,_op:0,_onInit:0});cn("staggerTo,staggerFrom,staggerFromTo",function(r){Rt[r]=function(){var e=new an,t=Yu.call(arguments,0);return t.splice(r==="staggerFromTo"?5:4,0,0),e[r].apply(e,t)}});var Zh=function(e,t,n){return e[t]=n},Z_=function(e,t,n){return e[t](n)},N1=function(e,t,n,i){return e[t](i.fp,n)},U1=function(e,t,n){return e.setAttribute(t,n)},Kh=function(e,t){return Et(e[t])?Z_:kh(e[t])&&e.setAttribute?U1:Zh},K_=function(e,t){return t.set(t.t,t.p,Math.round((t.s+t.c*e)*1e6)/1e6,t)},F1=function(e,t){return t.set(t.t,t.p,!!(t.s+t.c*e),t)},j_=function(e,t){var n=t._pt,i="";if(!e&&t.b)i=t.b;else if(e===1&&t.e)i=t.e;else{for(;n;)i=n.p+(n.m?n.m(n.s+n.c*e):Math.round((n.s+n.c*e)*1e4)/1e4)+i,n=n._next;i+=t.c}t.set(t.t,t.p,i,t)},jh=function(e,t){for(var n=t._pt;n;)n.r(e,n.d),n=n._next},O1=function(e,t,n,i){for(var s=this._pt,o;s;)o=s._next,s.p===i&&s.modifier(e,t,n),s=o},B1=function(e){for(var t=this._pt,n,i;t;)i=t._next,t.p===e&&!t.op||t.op===e?Rl(this,t,"_pt"):t.dep||(n=1),t=i;return!n},k1=function(e,t,n,i){i.mSet(e,t,i.m.call(i.tween,n,i.mt),i)},J_=function(e){for(var t=e._pt,n,i,s,o;t;){for(n=t._next,i=s;i&&i.pr>t.pr;)i=i._next;(t._prev=i?i._prev:o)?t._prev._next=t:s=t,(t._next=i)?i._prev=t:o=t,t=n}e._pt=s},un=(function(){function r(t,n,i,s,o,a,l,c,u){this.t=n,this.s=s,this.c=o,this.p=i,this.r=a||K_,this.d=l||this,this.set=c||Zh,this.pr=u||0,this._next=t,t&&(t._prev=this)}var e=r.prototype;return e.modifier=function(n,i,s){this.mSet=this.mSet||this.set,this.set=k1,this.m=n,this.mt=s,this.tween=i},r})();cn(Wh+"parent,duration,ease,delay,overwrite,runBackwards,startAt,yoyo,immediateRender,repeat,repeatDelay,data,paused,reversed,lazy,callbackScope,stringFilter,id,yoyoEase,stagger,inherit,repeatRefresh,keyframes,autoRevert,scrollTrigger,easeReverse",function(r){return Gh[r]=1});bn.TweenMax=bn.TweenLite=Rt;bn.TimelineLite=bn.TimelineMax=an;xt=new an({sortChildren:!1,defaults:Lo,autoRemoveChildren:!0,id:"root",smoothChildTiming:!0});Mn.stringFilter=G_;var Fr=[],ja={},z1=[],lp=0,H1=0,Ac=function(e){return(ja[e]||z1).map(function(t){return t()})},ju=function(){var e=Date.now(),t=[];e-lp>2&&(Ac("matchMediaInit"),Fr.forEach(function(n){var i=n.queries,s=n.conditions,o,a,l,c;for(a in i)o=Kn.matchMedia(i[a]).matches,o&&(l=1),o!==s[a]&&(s[a]=o,c=1);c&&(n.revert(),l&&t.push(n))}),Ac("matchMediaRevert"),t.forEach(function(n){return n.onMatch(n,function(i){return n.add(null,i)})}),lp=e,Ac("matchMedia"))},Q_=(function(){function r(t,n){this.selector=n&&$u(n),this.data=[],this._r=[],this.isReverted=!1,this.id=H1++,t&&this.add(t)}var e=r.prototype;return e.add=function(n,i,s){Et(n)&&(s=i,i=n,n=Et);var o=this,a=function(){var c=_t,u=o.selector,h;return c&&c!==o&&c.data.push(o),s&&(o.selector=$u(s)),_t=o,h=i.apply(o,arguments),Et(h)&&o._r.push(h),_t=c,o.selector=u,o.isReverted=!1,h};return o.last=a,n===Et?a(o,function(l){return o.add(null,l)}):n?o[n]=a:a},e.ignore=function(n){var i=_t;_t=null,n(this),_t=i},e.getTweens=function(){var n=[];return this.data.forEach(function(i){return i instanceof r?n.push.apply(n,i.getTweens()):i instanceof Rt&&!(i.parent&&i.parent.data==="nested")&&n.push(i)}),n},e.clear=function(){this._r.length=this.data.length=0},e.kill=function(n,i){var s=this;if(n?(function(){for(var a=s.getTweens(),l=s.data.length,c;l--;)c=s.data[l],c.data==="isFlip"&&(c.revert(),c.getChildren(!0,!0,!1).forEach(function(u){return a.splice(a.indexOf(u),1)}));for(a.map(function(u){return{g:u._dur||u._delay||u._sat&&!u._sat.vars.immediateRender?u.globalTime(0):-1/0,t:u}}).sort(function(u,h){return h.g-u.g||-1/0}).forEach(function(u){return u.t.revert(n)}),l=s.data.length;l--;)c=s.data[l],c instanceof an?c.data!=="nested"&&(c.scrollTrigger&&c.scrollTrigger.revert(),c.kill()):!(c instanceof Rt)&&c.revert&&c.revert(n);s._r.forEach(function(u){return u(n,s)}),s.isReverted=!0})():this.data.forEach(function(a){return a.kill&&a.kill()}),this.clear(),i)for(var o=Fr.length;o--;)Fr[o].id===this.id&&Fr.splice(o,1)},e.revert=function(n){this.kill(n||{})},r})(),V1=(function(){function r(t){this.contexts=[],this.scope=t,_t&&_t.data.push(this)}var e=r.prototype;return e.add=function(n,i,s){ri(n)||(n={matches:n});var o=new Q_(0,s||this.scope),a=o.conditions={},l,c,u;_t&&!o.selector&&(o.selector=_t.selector),this.contexts.push(o),i=o.add("onMatch",i),o.queries=n;for(c in n)c==="all"?u=1:(l=Kn.matchMedia(n[c]),l&&(Fr.indexOf(o)<0&&Fr.push(o),(a[c]=l.matches)&&(u=1),l.addListener?l.addListener(ju):l.addEventListener("change",ju)));return u&&i(o,function(h){return o.add(null,h)}),this},e.revert=function(n){this.kill(n||{})},e.kill=function(n){this.contexts.forEach(function(i){return i.kill(n,!0)})},r})(),ml={registerPlugin:function(){for(var e=arguments.length,t=new Array(e),n=0;n<e;n++)t[n]=arguments[n];t.forEach(function(i){return z_(i)})},timeline:function(e){return new an(e)},getTweensOf:function(e,t){return xt.getTweensOf(e,t)},getProperty:function(e,t,n,i){Ut(e)&&(e=Nn(e)[0]);var s=Dr(e||{}).get,o=n?w_:A_;return n==="native"&&(n=""),e&&(t?o((gn[t]&&gn[t].get||s)(e,t,n,i)):function(a,l,c){return o((gn[a]&&gn[a].get||s)(e,a,l,c))})},quickSetter:function(e,t,n){if(e=Nn(e),e.length>1){var i=e.map(function(u){return dn.quickSetter(u,t,n)}),s=i.length;return function(u){for(var h=s;h--;)i[h](u)}}e=e[0]||{};var o=gn[t],a=Dr(e),l=a.harness&&(a.harness.aliases||{})[t]||t,c=o?function(u){var h=new o;gs._pt=0,h.init(e,n?u+n:u,gs,0,[e]),h.render(1,h),gs._pt&&jh(1,gs)}:a.set(e,l);return o?c:function(u){return c(e,l,n?u+n:u,a,1)}},quickTo:function(e,t,n){var i,s=dn.to(e,En((i={},i[t]="+=0.1",i.paused=!0,i.stagger=0,i),n||{})),o=function(l,c,u){return s.resetTo(t,l,c,u)};return o.tween=s,o},isTweening:function(e){return xt.getTweensOf(e,!0).length>0},defaults:function(e){return e&&e.ease&&(e.ease=Ur(e.ease,Lo.ease)),ip(Lo,e||{})},config:function(e){return ip(Mn,e||{})},registerEffect:function(e){var t=e.name,n=e.effect,i=e.plugins,s=e.defaults,o=e.extendTimeline;(i||"").split(",").forEach(function(a){return a&&!gn[a]&&!bn[a]&&Io(t+" effect requires "+a+" plugin.")}),Mc[t]=function(a,l,c){return n(Nn(a),En(l||{},s),c)},o&&(an.prototype[t]=function(a,l,c){return this.add(Mc[t](a,ri(l)?l:(c=l)&&{},this),c)})},registerEase:function(e,t){Ke[e]=Ur(t)},parseEase:function(e,t){return arguments.length?Ur(e,t):Ke},getById:function(e){return xt.getById(e)},exportRoot:function(e,t){e===void 0&&(e={});var n=new an(e),i,s;for(n.smoothChildTiming=ln(e.smoothChildTiming),xt.remove(n),n._dp=0,n._time=n._tTime=xt._time,i=xt._first;i;)s=i._next,(t||!(!i._dur&&i instanceof Rt&&i.vars.onComplete===i._targets[0]))&&ei(n,i,i._start-i._delay),i=s;return ei(xt,n,0),n},context:function(e,t){return e?new Q_(e,t):_t},matchMedia:function(e){return new V1(e)},matchMediaRefresh:function(){return Fr.forEach(function(e){var t=e.conditions,n,i;for(i in t)t[i]&&(t[i]=!1,n=1);n&&e.revert()})||ju()},addEventListener:function(e,t){var n=ja[e]||(ja[e]=[]);~n.indexOf(t)||n.push(t)},removeEventListener:function(e,t){var n=ja[e],i=n&&n.indexOf(t);i>=0&&n.splice(i,1)},utils:{wrap:x1,wrapYoyo:y1,distribute:N_,random:F_,snap:U_,normalize:v1,getUnit:Yt,clamp:p1,splitColor:H_,toArray:Nn,selector:$u,mapRange:B_,pipe:_1,unitize:g1,interpolate:S1,shuffle:D_},install:S_,effects:Mc,ticker:vn,updateRoot:an.updateRoot,plugins:gn,globalTimeline:xt,core:{PropTween:un,globals:M_,Tween:Rt,Timeline:an,Animation:Fo,getCache:Dr,_removeLinkedListItem:Rl,reverting:function(){return zt},context:function(e){return e&&_t&&(_t.data.push(e),e._ctx=_t),_t},suppressOverwrites:function(e){return Bh=e}}};cn("to,from,fromTo,delayedCall,set,killTweensOf",function(r){return ml[r]=Rt[r]});vn.add(an.updateRoot);gs=ml.to({},{duration:0});var G1=function(e,t){for(var n=e._pt;n&&n.p!==t&&n.op!==t&&n.fp!==t;)n=n._next;return n},W1=function(e,t){var n=e._targets,i,s,o;for(i in t)for(s=n.length;s--;)o=e._ptLookup[s][i],o&&(o=o.d)&&(o._pt&&(o=G1(o,i)),o&&o.modifier&&o.modifier(t[i],e,n[s],i))},wc=function(e,t){return{name:e,headless:1,rawVars:1,init:function(i,s,o){o._onInit=function(a){var l,c;if(Ut(s)&&(l={},cn(s,function(u){return l[u]=1}),s=l),t){l={};for(c in s)l[c]=t(s[c]);s=l}W1(a,s)}}}},dn=ml.registerPlugin({name:"attr",init:function(e,t,n,i,s){var o,a,l;this.tween=n;for(o in t)l=e.getAttribute(o)||"",a=this.add(e,"setAttribute",(l||0)+"",t[o],i,s,0,0,o),a.op=o,a.b=l,this._props.push(o)},render:function(e,t){for(var n=t._pt;n;)zt?n.set(n.t,n.p,n.b,n):n.r(e,n.d),n=n._next}},{name:"endArray",headless:1,init:function(e,t){for(var n=t.length;n--;)this.add(e,n,e[n]||0,t[n],0,0,0,0,0,1)}},wc("roundProps",Zu),wc("modifiers"),wc("snap",U_))||ml;Rt.version=an.version=dn.version="3.15.0";y_=1;zh()&&Vs();Ke.Power0;Ke.Power1;Ke.Power2;Ke.Power3;Ke.Power4;Ke.Linear;Ke.Quad;Ke.Cubic;Ke.Quart;Ke.Quint;Ke.Strong;Ke.Elastic;Ke.Back;Ke.SteppedEase;Ke.Bounce;Ke.Sine;Ke.Expo;Ke.Circ;/*!
 * CSSPlugin 3.15.0
 * https://gsap.com
 *
 * Copyright 2008-2026, GreenSock. All rights reserved.
 * Subject to the terms at https://gsap.com/standard-license
 * @author: Jack Doyle, jack@greensock.com
*/var cp,Ki,bs,Jh,Pr,up,Qh,X1=function(){return typeof window<"u"},Li={},Mr=180/Math.PI,Es=Math.PI/180,rs=Math.atan2,hp=1e8,ed=/([A-Z])/g,q1=/(left|right|width|margin|padding|x)/i,Y1=/[\s,\(]\S/,ti={autoAlpha:"opacity,visibility",scale:"scaleX,scaleY",alpha:"opacity"},Ju=function(e,t){return t.set(t.t,t.p,Math.round((t.s+t.c*e)*1e4)/1e4+t.u,t)},$1=function(e,t){return t.set(t.t,t.p,e===1?t.e:Math.round((t.s+t.c*e)*1e4)/1e4+t.u,t)},Z1=function(e,t){return t.set(t.t,t.p,e?Math.round((t.s+t.c*e)*1e4)/1e4+t.u:t.b,t)},K1=function(e,t){return t.set(t.t,t.p,e===1?t.e:e?Math.round((t.s+t.c*e)*1e4)/1e4+t.u:t.b,t)},j1=function(e,t){var n=t.s+t.c*e;t.set(t.t,t.p,~~(n+(n<0?-.5:.5))+t.u,t)},eg=function(e,t){return t.set(t.t,t.p,e?t.e:t.b,t)},tg=function(e,t){return t.set(t.t,t.p,e!==1?t.b:t.e,t)},J1=function(e,t,n){return e.style[t]=n},Q1=function(e,t,n){return e.style.setProperty(t,n)},eA=function(e,t,n){return e._gsap[t]=n},tA=function(e,t,n){return e._gsap.scaleX=e._gsap.scaleY=n},nA=function(e,t,n,i,s){var o=e._gsap;o.scaleX=o.scaleY=n,o.renderTransform(s,o)},iA=function(e,t,n,i,s){var o=e._gsap;o[t]=n,o.renderTransform(s,o)},yt="transform",hn=yt+"Origin",rA=function r(e,t){var n=this,i=this.target,s=i.style,o=i._gsap;if(e in Li&&s){if(this.tfm=this.tfm||{},e!=="transform")e=ti[e]||e,~e.indexOf(",")?e.split(",").forEach(function(a){return n.tfm[a]=yi(i,a)}):this.tfm[e]=o.x?o[e]:yi(i,e),e===hn&&(this.tfm.zOrigin=o.zOrigin);else return ti.transform.split(",").forEach(function(a){return r.call(n,a,t)});if(this.props.indexOf(yt)>=0)return;o.svg&&(this.svgo=i.getAttribute("data-svg-origin"),this.props.push(hn,t,"")),e=yt}(s||t)&&this.props.push(e,t,s[e])},ng=function(e){e.translate&&(e.removeProperty("translate"),e.removeProperty("scale"),e.removeProperty("rotate"))},sA=function(){var e=this.props,t=this.target,n=t.style,i=t._gsap,s,o;for(s=0;s<e.length;s+=3)e[s+1]?e[s+1]===2?t[e[s]](e[s+2]):t[e[s]]=e[s+2]:e[s+2]?n[e[s]]=e[s+2]:n.removeProperty(e[s].substr(0,2)==="--"?e[s]:e[s].replace(ed,"-$1").toLowerCase());if(this.tfm){for(o in this.tfm)i[o]=this.tfm[o];i.svg&&(i.renderTransform(),t.setAttribute("data-svg-origin",this.svgo||"")),s=Qh(),(!s||!s.isStart)&&!n[yt]&&(ng(n),i.zOrigin&&n[hn]&&(n[hn]+=" "+i.zOrigin+"px",i.zOrigin=0,i.renderTransform()),i.uncache=1)}},ig=function(e,t){var n={target:e,props:[],revert:sA,save:rA};return e._gsap||dn.core.getCache(e),t&&e.style&&e.nodeType&&t.split(",").forEach(function(i){return n.save(i)}),n},rg,Qu=function(e,t){var n=Ki.createElementNS?Ki.createElementNS((t||"http://www.w3.org/1999/xhtml").replace(/^https/,"http"),e):Ki.createElement(e);return n&&n.style?n:Ki.createElement(e)},Sn=function r(e,t,n){var i=getComputedStyle(e);return i[t]||i.getPropertyValue(t.replace(ed,"-$1").toLowerCase())||i.getPropertyValue(t)||!n&&r(e,Gs(t)||t,1)||""},dp="O,Moz,ms,Ms,Webkit".split(","),Gs=function(e,t,n){var i=t||Pr,s=i.style,o=5;if(e in s&&!n)return e;for(e=e.charAt(0).toUpperCase()+e.substr(1);o--&&!(dp[o]+e in s););return o<0?null:(o===3?"ms":o>=0?dp[o]:"")+e},eh=function(){X1()&&window.document&&(cp=window,Ki=cp.document,bs=Ki.documentElement,Pr=Qu("div")||{style:{}},Qu("div"),yt=Gs(yt),hn=yt+"Origin",Pr.style.cssText="border-width:0;line-height:0;position:absolute;padding:0",rg=!!Gs("perspective"),Qh=dn.core.reverting,Jh=1)},fp=function(e){var t=e.ownerSVGElement,n=Qu("svg",t&&t.getAttribute("xmlns")||"http://www.w3.org/2000/svg"),i=e.cloneNode(!0),s;i.style.display="block",n.appendChild(i),bs.appendChild(n);try{s=i.getBBox()}catch{}return n.removeChild(i),bs.removeChild(n),s},pp=function(e,t){for(var n=t.length;n--;)if(e.hasAttribute(t[n]))return e.getAttribute(t[n])},sg=function(e){var t,n;try{t=e.getBBox()}catch{t=fp(e),n=1}return t&&(t.width||t.height)||n||(t=fp(e)),t&&!t.width&&!t.x&&!t.y?{x:+pp(e,["x","cx","x1"])||0,y:+pp(e,["y","cy","y1"])||0,width:0,height:0}:t},og=function(e){return!!(e.getCTM&&(!e.parentNode||e.ownerSVGElement)&&sg(e))},or=function(e,t){if(t){var n=e.style,i;t in Li&&t!==hn&&(t=yt),n.removeProperty?(i=t.substr(0,2),(i==="ms"||t.substr(0,6)==="webkit")&&(t="-"+t),n.removeProperty(i==="--"?t:t.replace(ed,"-$1").toLowerCase())):n.removeAttribute(t)}},ji=function(e,t,n,i,s,o){var a=new un(e._pt,t,n,0,1,o?tg:eg);return e._pt=a,a.b=i,a.e=s,e._props.push(n),a},mp={deg:1,rad:1,turn:1},oA={grid:1,flex:1},ar=function r(e,t,n,i){var s=parseFloat(n)||0,o=(n+"").trim().substr((s+"").length)||"px",a=Pr.style,l=q1.test(t),c=e.tagName.toLowerCase()==="svg",u=(c?"client":"offset")+(l?"Width":"Height"),h=100,d=i==="px",f=i==="%",_,g,m,p;if(i===o||!s||mp[i]||mp[o])return s;if(o!=="px"&&!d&&(s=r(e,t,n,"px")),p=e.getCTM&&og(e),(f||o==="%")&&(Li[t]||~t.indexOf("adius")))return _=p?e.getBBox()[l?"width":"height"]:e[u],Tt(f?s/_*h:s/100*_);if(a[l?"width":"height"]=h+(d?o:i),g=i!=="rem"&&~t.indexOf("adius")||i==="em"&&e.appendChild&&!c?e:e.parentNode,p&&(g=(e.ownerSVGElement||{}).parentNode),(!g||g===Ki||!g.appendChild)&&(g=Ki.body),m=g._gsap,m&&f&&m.width&&l&&m.time===vn.time&&!m.uncache)return Tt(s/m.width*h);if(f&&(t==="height"||t==="width")){var v=e.style[t];e.style[t]=h+i,_=e[u],v?e.style[t]=v:or(e,t)}else(f||o==="%")&&!oA[Sn(g,"display")]&&(a.position=Sn(e,"position")),g===e&&(a.position="static"),g.appendChild(Pr),_=Pr[u],g.removeChild(Pr),a.position="absolute";return l&&f&&(m=Dr(g),m.time=vn.time,m.width=g[u]),Tt(d?_*s/h:_&&s?h/_*s:0)},yi=function(e,t,n,i){var s;return Jh||eh(),t in ti&&t!=="transform"&&(t=ti[t],~t.indexOf(",")&&(t=t.split(",")[0])),Li[t]&&t!=="transform"?(s=Bo(e,i),s=t!=="transformOrigin"?s[t]:s.svg?s.origin:gl(Sn(e,hn))+" "+s.zOrigin+"px"):(s=e.style[t],(!s||s==="auto"||i||~(s+"").indexOf("calc("))&&(s=_l[t]&&_l[t](e,t,n)||Sn(e,t)||E_(e,t)||(t==="opacity"?1:0))),n&&!~(s+"").trim().indexOf(" ")?ar(e,t,s,n)+n:s},aA=function(e,t,n,i){if(!n||n==="none"){var s=Gs(t,e,1),o=s&&Sn(e,s,1);o&&o!==n?(t=s,n=o):t==="borderColor"&&(n=Sn(e,"borderTopColor"))}var a=new un(this._pt,e.style,t,0,1,j_),l=0,c=0,u,h,d,f,_,g,m,p,v,y,x,E;if(a.b=n,a.e=i,n+="",i+="",i.substring(0,6)==="var(--"&&(i=Sn(e,i.substring(4,i.indexOf(")")))),i==="auto"&&(g=e.style[t],e.style[t]=i,i=Sn(e,t)||i,g?e.style[t]=g:or(e,t)),u=[n,i],G_(u),n=u[0],i=u[1],d=n.match(_s)||[],E=i.match(_s)||[],E.length){for(;h=_s.exec(i);)m=h[0],v=i.substring(l,h.index),_?_=(_+1)%5:(v.substr(-5)==="rgba("||v.substr(-5)==="hsla(")&&(_=1),m!==(g=d[c++]||"")&&(f=parseFloat(g)||0,x=g.substr((f+"").length),m.charAt(1)==="="&&(m=Ms(f,m)+x),p=parseFloat(m),y=m.substr((p+"").length),l=_s.lastIndex-y.length,y||(y=y||Mn.units[t]||x,l===i.length&&(i+=y,a.e+=y)),x!==y&&(f=ar(e,t,g,y)||0),a._pt={_next:a._pt,p:v||c===1?v:",",s:f,c:p-f,m:_&&_<4||t==="zIndex"?Math.round:0});a.c=l<i.length?i.substring(l,i.length):""}else a.r=t==="display"&&i==="none"?tg:eg;return x_.test(i)&&(a.e=0),this._pt=a,a},_p={top:"0%",bottom:"100%",left:"0%",right:"100%",center:"50%"},lA=function(e){var t=e.split(" "),n=t[0],i=t[1]||"50%";return(n==="top"||n==="bottom"||i==="left"||i==="right")&&(e=n,n=i,i=e),t[0]=_p[n]||n,t[1]=_p[i]||i,t.join(" ")},cA=function(e,t){if(t.tween&&t.tween._time===t.tween._dur){var n=t.t,i=n.style,s=t.u,o=n._gsap,a,l,c;if(s==="all"||s===!0)i.cssText="",l=1;else for(s=s.split(","),c=s.length;--c>-1;)a=s[c],Li[a]&&(l=1,a=a==="transformOrigin"?hn:yt),or(n,a);l&&(or(n,yt),o&&(o.svg&&n.removeAttribute("transform"),i.scale=i.rotate=i.translate="none",Bo(n,1),o.uncache=1,ng(i)))}},_l={clearProps:function(e,t,n,i,s){if(s.data!=="isFromStart"){var o=e._pt=new un(e._pt,t,n,0,0,cA);return o.u=i,o.pr=-10,o.tween=s,e._props.push(n),1}}},Oo=[1,0,0,1,0,0],ag={},lg=function(e){return e==="matrix(1, 0, 0, 1, 0, 0)"||e==="none"||!e},gp=function(e){var t=Sn(e,yt);return lg(t)?Oo:t.substr(7).match(v_).map(Tt)},td=function(e,t){var n=e._gsap||Dr(e),i=e.style,s=gp(e),o,a,l,c;return n.svg&&e.getAttribute("transform")?(l=e.transform.baseVal.consolidate().matrix,s=[l.a,l.b,l.c,l.d,l.e,l.f],s.join(",")==="1,0,0,1,0,0"?Oo:s):(s===Oo&&!e.offsetParent&&e!==bs&&!n.svg&&(l=i.display,i.display="block",o=e.parentNode,(!o||!e.offsetParent&&!e.getBoundingClientRect().width)&&(c=1,a=e.nextElementSibling,bs.appendChild(e)),s=gp(e),l?i.display=l:or(e,"display"),c&&(a?o.insertBefore(e,a):o?o.appendChild(e):bs.removeChild(e))),t&&s.length>6?[s[0],s[1],s[4],s[5],s[12],s[13]]:s)},th=function(e,t,n,i,s,o){var a=e._gsap,l=s||td(e,!0),c=a.xOrigin||0,u=a.yOrigin||0,h=a.xOffset||0,d=a.yOffset||0,f=l[0],_=l[1],g=l[2],m=l[3],p=l[4],v=l[5],y=t.split(" "),x=parseFloat(y[0])||0,E=parseFloat(y[1])||0,b,T,w,M;n?l!==Oo&&(T=f*m-_*g)&&(w=x*(m/T)+E*(-g/T)+(g*v-m*p)/T,M=x*(-_/T)+E*(f/T)-(f*v-_*p)/T,x=w,E=M):(b=sg(e),x=b.x+(~y[0].indexOf("%")?x/100*b.width:x),E=b.y+(~(y[1]||y[0]).indexOf("%")?E/100*b.height:E)),i||i!==!1&&a.smooth?(p=x-c,v=E-u,a.xOffset=h+(p*f+v*g)-p,a.yOffset=d+(p*_+v*m)-v):a.xOffset=a.yOffset=0,a.xOrigin=x,a.yOrigin=E,a.smooth=!!i,a.origin=t,a.originIsAbsolute=!!n,e.style[hn]="0px 0px",o&&(ji(o,a,"xOrigin",c,x),ji(o,a,"yOrigin",u,E),ji(o,a,"xOffset",h,a.xOffset),ji(o,a,"yOffset",d,a.yOffset)),e.setAttribute("data-svg-origin",x+" "+E)},Bo=function(e,t){var n=e._gsap||new X_(e);if("x"in n&&!t&&!n.uncache)return n;var i=e.style,s=n.scaleX<0,o="px",a="deg",l=getComputedStyle(e),c=Sn(e,hn)||"0",u,h,d,f,_,g,m,p,v,y,x,E,b,T,w,M,S,R,D,P,U,k,z,X,W,te,ie,re,ae,q,G,Z;return u=h=d=g=m=p=v=y=x=0,f=_=1,n.svg=!!(e.getCTM&&og(e)),l.translate&&((l.translate!=="none"||l.scale!=="none"||l.rotate!=="none")&&(i[yt]=(l.translate!=="none"?"translate3d("+(l.translate+" 0 0").split(" ").slice(0,3).join(", ")+") ":"")+(l.rotate!=="none"?"rotate("+l.rotate+") ":"")+(l.scale!=="none"?"scale("+l.scale.split(" ").join(",")+") ":"")+(l[yt]!=="none"?l[yt]:"")),i.scale=i.rotate=i.translate="none"),T=td(e,n.svg),n.svg&&(n.uncache?(W=e.getBBox(),c=n.xOrigin-W.x+"px "+(n.yOrigin-W.y)+"px",X=""):X=!t&&e.getAttribute("data-svg-origin"),th(e,X||c,!!X||n.originIsAbsolute,n.smooth!==!1,T)),E=n.xOrigin||0,b=n.yOrigin||0,T!==Oo&&(R=T[0],D=T[1],P=T[2],U=T[3],u=k=T[4],h=z=T[5],T.length===6?(f=Math.sqrt(R*R+D*D),_=Math.sqrt(U*U+P*P),g=R||D?rs(D,R)*Mr:0,v=P||U?rs(P,U)*Mr+g:0,v&&(_*=Math.abs(Math.cos(v*Es))),n.svg&&(u-=E-(E*R+b*P),h-=b-(E*D+b*U))):(Z=T[6],q=T[7],ie=T[8],re=T[9],ae=T[10],G=T[11],u=T[12],h=T[13],d=T[14],w=rs(Z,ae),m=w*Mr,w&&(M=Math.cos(-w),S=Math.sin(-w),X=k*M+ie*S,W=z*M+re*S,te=Z*M+ae*S,ie=k*-S+ie*M,re=z*-S+re*M,ae=Z*-S+ae*M,G=q*-S+G*M,k=X,z=W,Z=te),w=rs(-P,ae),p=w*Mr,w&&(M=Math.cos(-w),S=Math.sin(-w),X=R*M-ie*S,W=D*M-re*S,te=P*M-ae*S,G=U*S+G*M,R=X,D=W,P=te),w=rs(D,R),g=w*Mr,w&&(M=Math.cos(w),S=Math.sin(w),X=R*M+D*S,W=k*M+z*S,D=D*M-R*S,z=z*M-k*S,R=X,k=W),m&&Math.abs(m)+Math.abs(g)>359.9&&(m=g=0,p=180-p),f=Tt(Math.sqrt(R*R+D*D+P*P)),_=Tt(Math.sqrt(z*z+Z*Z)),w=rs(k,z),v=Math.abs(w)>2e-4?w*Mr:0,x=G?1/(G<0?-G:G):0),n.svg&&(X=e.getAttribute("transform"),n.forceCSS=e.setAttribute("transform","")||!lg(Sn(e,yt)),X&&e.setAttribute("transform",X))),Math.abs(v)>90&&Math.abs(v)<270&&(s?(f*=-1,v+=g<=0?180:-180,g+=g<=0?180:-180):(_*=-1,v+=v<=0?180:-180)),t=t||n.uncache,n.x=u-((n.xPercent=u&&(!t&&n.xPercent||(Math.round(e.offsetWidth/2)===Math.round(-u)?-50:0)))?e.offsetWidth*n.xPercent/100:0)+o,n.y=h-((n.yPercent=h&&(!t&&n.yPercent||(Math.round(e.offsetHeight/2)===Math.round(-h)?-50:0)))?e.offsetHeight*n.yPercent/100:0)+o,n.z=d+o,n.scaleX=Tt(f),n.scaleY=Tt(_),n.rotation=Tt(g)+a,n.rotationX=Tt(m)+a,n.rotationY=Tt(p)+a,n.skewX=v+a,n.skewY=y+a,n.transformPerspective=x+o,(n.zOrigin=parseFloat(c.split(" ")[2])||!t&&n.zOrigin||0)&&(i[hn]=gl(c)),n.xOffset=n.yOffset=0,n.force3D=Mn.force3D,n.renderTransform=n.svg?hA:rg?cg:uA,n.uncache=0,n},gl=function(e){return(e=e.split(" "))[0]+" "+e[1]},Rc=function(e,t,n){var i=Yt(t);return Tt(parseFloat(t)+parseFloat(ar(e,"x",n+"px",i)))+i},uA=function(e,t){t.z="0px",t.rotationY=t.rotationX="0deg",t.force3D=0,cg(e,t)},gr="0deg",oo="0px",vr=") ",cg=function(e,t){var n=t||this,i=n.xPercent,s=n.yPercent,o=n.x,a=n.y,l=n.z,c=n.rotation,u=n.rotationY,h=n.rotationX,d=n.skewX,f=n.skewY,_=n.scaleX,g=n.scaleY,m=n.transformPerspective,p=n.force3D,v=n.target,y=n.zOrigin,x="",E=p==="auto"&&e&&e!==1||p===!0;if(y&&(h!==gr||u!==gr)){var b=parseFloat(u)*Es,T=Math.sin(b),w=Math.cos(b),M;b=parseFloat(h)*Es,M=Math.cos(b),o=Rc(v,o,T*M*-y),a=Rc(v,a,-Math.sin(b)*-y),l=Rc(v,l,w*M*-y+y)}m!==oo&&(x+="perspective("+m+vr),(i||s)&&(x+="translate("+i+"%, "+s+"%) "),(E||o!==oo||a!==oo||l!==oo)&&(x+=l!==oo||E?"translate3d("+o+", "+a+", "+l+") ":"translate("+o+", "+a+vr),c!==gr&&(x+="rotate("+c+vr),u!==gr&&(x+="rotateY("+u+vr),h!==gr&&(x+="rotateX("+h+vr),(d!==gr||f!==gr)&&(x+="skew("+d+", "+f+vr),(_!==1||g!==1)&&(x+="scale("+_+", "+g+vr),v.style[yt]=x||"translate(0, 0)"},hA=function(e,t){var n=t||this,i=n.xPercent,s=n.yPercent,o=n.x,a=n.y,l=n.rotation,c=n.skewX,u=n.skewY,h=n.scaleX,d=n.scaleY,f=n.target,_=n.xOrigin,g=n.yOrigin,m=n.xOffset,p=n.yOffset,v=n.forceCSS,y=parseFloat(o),x=parseFloat(a),E,b,T,w,M;l=parseFloat(l),c=parseFloat(c),u=parseFloat(u),u&&(u=parseFloat(u),c+=u,l+=u),l||c?(l*=Es,c*=Es,E=Math.cos(l)*h,b=Math.sin(l)*h,T=Math.sin(l-c)*-d,w=Math.cos(l-c)*d,c&&(u*=Es,M=Math.tan(c-u),M=Math.sqrt(1+M*M),T*=M,w*=M,u&&(M=Math.tan(u),M=Math.sqrt(1+M*M),E*=M,b*=M)),E=Tt(E),b=Tt(b),T=Tt(T),w=Tt(w)):(E=h,w=d,b=T=0),(y&&!~(o+"").indexOf("px")||x&&!~(a+"").indexOf("px"))&&(y=ar(f,"x",o,"px"),x=ar(f,"y",a,"px")),(_||g||m||p)&&(y=Tt(y+_-(_*E+g*T)+m),x=Tt(x+g-(_*b+g*w)+p)),(i||s)&&(M=f.getBBox(),y=Tt(y+i/100*M.width),x=Tt(x+s/100*M.height)),M="matrix("+E+","+b+","+T+","+w+","+y+","+x+")",f.setAttribute("transform",M),v&&(f.style[yt]=M)},dA=function(e,t,n,i,s){var o=360,a=Ut(s),l=parseFloat(s)*(a&&~s.indexOf("rad")?Mr:1),c=l-i,u=i+c+"deg",h,d;return a&&(h=s.split("_")[1],h==="short"&&(c%=o,c!==c%(o/2)&&(c+=c<0?o:-o)),h==="cw"&&c<0?c=(c+o*hp)%o-~~(c/o)*o:h==="ccw"&&c>0&&(c=(c-o*hp)%o-~~(c/o)*o)),e._pt=d=new un(e._pt,t,n,i,c,$1),d.e=u,d.u="deg",e._props.push(n),d},vp=function(e,t){for(var n in t)e[n]=t[n];return e},fA=function(e,t,n){var i=vp({},n._gsap),s="perspective,force3D,transformOrigin,svgOrigin",o=n.style,a,l,c,u,h,d,f,_;i.svg?(c=n.getAttribute("transform"),n.setAttribute("transform",""),o[yt]=t,a=Bo(n,1),or(n,yt),n.setAttribute("transform",c)):(c=getComputedStyle(n)[yt],o[yt]=t,a=Bo(n,1),o[yt]=c);for(l in Li)c=i[l],u=a[l],c!==u&&s.indexOf(l)<0&&(f=Yt(c),_=Yt(u),h=f!==_?ar(n,l,c,_):parseFloat(c),d=parseFloat(u),e._pt=new un(e._pt,a,l,h,d-h,Ju),e._pt.u=_||0,e._props.push(l));vp(a,i)};cn("padding,margin,Width,Radius",function(r,e){var t="Top",n="Right",i="Bottom",s="Left",o=(e<3?[t,n,i,s]:[t+s,t+n,i+n,i+s]).map(function(a){return e<2?r+a:"border"+a+r});_l[e>1?"border"+r:r]=function(a,l,c,u,h){var d,f;if(arguments.length<4)return d=o.map(function(_){return yi(a,_,c)}),f=d.join(" "),f.split(d[0]).length===5?d[0]:f;d=(u+"").split(" "),f={},o.forEach(function(_,g){return f[_]=d[g]=d[g]||d[(g-1)/2|0]}),a.init(l,f,h)}});var ug={name:"css",register:eh,targetTest:function(e){return e.style&&e.nodeType},init:function(e,t,n,i,s){var o=this._props,a=e.style,l=n.vars.startAt,c,u,h,d,f,_,g,m,p,v,y,x,E,b,T,w,M;Jh||eh(),this.styles=this.styles||ig(e),w=this.styles.props,this.tween=n;for(g in t)if(g!=="autoRound"&&(u=t[g],!(gn[g]&&q_(g,t,n,i,e,s)))){if(f=typeof u,_=_l[g],f==="function"&&(u=u.call(n,i,e,s),f=typeof u),f==="string"&&~u.indexOf("random(")&&(u=No(u)),_)_(this,e,g,u,n)&&(T=1);else if(g.substr(0,2)==="--")c=(getComputedStyle(e).getPropertyValue(g)+"").trim(),u+="",ir.lastIndex=0,ir.test(c)||(m=Yt(c),p=Yt(u),p?m!==p&&(c=ar(e,g,c,p)+p):m&&(u+=m)),this.add(a,"setProperty",c,u,i,s,0,0,g),o.push(g),w.push(g,0,a[g]);else if(f!=="undefined"){if(l&&g in l?(c=typeof l[g]=="function"?l[g].call(n,i,e,s):l[g],Ut(c)&&~c.indexOf("random(")&&(c=No(c)),Yt(c+"")||c==="auto"||(c+=Mn.units[g]||Yt(yi(e,g))||""),(c+"").charAt(1)==="="&&(c=yi(e,g))):c=yi(e,g),d=parseFloat(c),v=f==="string"&&u.charAt(1)==="="&&u.substr(0,2),v&&(u=u.substr(2)),h=parseFloat(u),g in ti&&(g==="autoAlpha"&&(d===1&&yi(e,"visibility")==="hidden"&&h&&(d=0),w.push("visibility",0,a.visibility),ji(this,a,"visibility",d?"inherit":"hidden",h?"inherit":"hidden",!h)),g!=="scale"&&g!=="transform"&&(g=ti[g],~g.indexOf(",")&&(g=g.split(",")[0]))),y=g in Li,y){if(this.styles.save(g),M=u,f==="string"&&u.substring(0,6)==="var(--"){if(u=Sn(e,u.substring(4,u.indexOf(")"))),u.substring(0,5)==="calc("){var S=e.style.perspective;e.style.perspective=u,u=Sn(e,"perspective"),S?e.style.perspective=S:or(e,"perspective")}h=parseFloat(u)}if(x||(E=e._gsap,E.renderTransform&&!t.parseTransform||Bo(e,t.parseTransform),b=t.smoothOrigin!==!1&&E.smooth,x=this._pt=new un(this._pt,a,yt,0,1,E.renderTransform,E,0,-1),x.dep=1),g==="scale")this._pt=new un(this._pt,E,"scaleY",E.scaleY,(v?Ms(E.scaleY,v+h):h)-E.scaleY||0,Ju),this._pt.u=0,o.push("scaleY",g),g+="X";else if(g==="transformOrigin"){w.push(hn,0,a[hn]),u=lA(u),E.svg?th(e,u,0,b,0,this):(p=parseFloat(u.split(" ")[2])||0,p!==E.zOrigin&&ji(this,E,"zOrigin",E.zOrigin,p),ji(this,a,g,gl(c),gl(u)));continue}else if(g==="svgOrigin"){th(e,u,1,b,0,this);continue}else if(g in ag){dA(this,E,g,d,v?Ms(d,v+u):u);continue}else if(g==="smoothOrigin"){ji(this,E,"smooth",E.smooth,u);continue}else if(g==="force3D"){E[g]=u;continue}else if(g==="transform"){fA(this,u,e);continue}}else g in a||(g=Gs(g)||g);if(y||(h||h===0)&&(d||d===0)&&!Y1.test(u)&&g in a)m=(c+"").substr((d+"").length),h||(h=0),p=Yt(u)||(g in Mn.units?Mn.units[g]:m),m!==p&&(d=ar(e,g,c,p)),this._pt=new un(this._pt,y?E:a,g,d,(v?Ms(d,v+h):h)-d,!y&&(p==="px"||g==="zIndex")&&t.autoRound!==!1?j1:Ju),this._pt.u=p||0,y&&M!==u?(this._pt.b=c,this._pt.e=M,this._pt.r=K1):m!==p&&p!=="%"&&(this._pt.b=c,this._pt.r=Z1);else if(g in a)aA.call(this,e,g,c,v?v+u:u);else if(g in e)this.add(e,g,c||e[g],v?v+u:u,i,s);else if(g!=="parseTransform"){Vh(g,u);continue}y||(g in a?w.push(g,0,a[g]):typeof e[g]=="function"?w.push(g,2,e[g]()):w.push(g,1,c||e[g])),o.push(g)}}T&&J_(this)},render:function(e,t){if(t.tween._time||!Qh())for(var n=t._pt;n;)n.r(e,n.d),n=n._next;else t.styles.revert()},get:yi,aliases:ti,getSetter:function(e,t,n){var i=ti[t];return i&&i.indexOf(",")<0&&(t=i),t in Li&&t!==hn&&(e._gsap.x||yi(e,"x"))?n&&up===n?t==="scale"?tA:eA:(up=n||{})&&(t==="scale"?nA:iA):e.style&&!kh(e.style[t])?J1:~t.indexOf("-")?Q1:Kh(e,t)},core:{_removeProperty:or,_getMatrix:td}};dn.utils.checkPrefix=Gs;dn.core.getStyleSaver=ig;(function(r,e,t,n){var i=cn(r+","+e+","+t,function(s){Li[s]=1});cn(e,function(s){Mn.units[s]="deg",ag[s]=1}),ti[i[13]]=r+","+e,cn(n,function(s){var o=s.split(":");ti[o[1]]=i[o[0]]})})("x,y,z,scale,scaleX,scaleY,xPercent,yPercent","rotation,rotationX,rotationY,skewX,skewY","transform,transformOrigin,svgOrigin,force3D,smoothOrigin,transformPerspective","0:translateX,1:translateY,2:translateZ,8:rotate,8:rotationZ,8:rotateZ,9:rotateX,10:rotateY");cn("x,y,z,top,right,bottom,left,width,height,fontSize,padding,margin,perspective",function(r){Mn.units[r]="px"});dn.registerPlugin(ug);var Oe=dn.registerPlugin(ug)||dn;Oe.core.Tween;/*!
 * paths 3.15.0
 * https://gsap.com
 *
 * Copyright 2008-2026, GreenSock. All rights reserved.
 * Subject to the terms at https://gsap.com/standard-license
 * @author: Jack Doyle, jack@greensock.com
*/var pA=/[achlmqstvz]|(-?\d*\.?\d*(?:e[\-+]?\d+)?)[0-9]/ig,mA=/[\+\-]?\d*\.?\d+e[\+\-]?\d+/ig,_A=Math.PI/180,wa=Math.sin,Ra=Math.cos,Mo=Math.abs,ao=Math.sqrt,gA=function(e){return typeof e=="number"},xp=1e5,Vi=function(e){return Math.round(e*xp)/xp||0},yp=function(e){return e.closed=Math.abs(e[0]-e[e.length-2])<.001&&Math.abs(e[1]-e[e.length-1])<.001};function vA(r,e,t,n,i,s,o){for(var a=r.length,l,c,u,h,d;--a>-1;)for(l=r[a],c=l.length,u=0;u<c;u+=2)h=l[u],d=l[u+1],l[u]=h*e+d*n+s,l[u+1]=h*t+d*i+o;return r._dirty=1,r}function xA(r,e,t,n,i,s,o,a,l){if(!(r===a&&e===l)){t=Mo(t),n=Mo(n);var c=i%360*_A,u=Ra(c),h=wa(c),d=Math.PI,f=d*2,_=(r-a)/2,g=(e-l)/2,m=u*_+h*g,p=-h*_+u*g,v=m*m,y=p*p,x=v/(t*t)+y/(n*n);x>1&&(t=ao(x)*t,n=ao(x)*n);var E=t*t,b=n*n,T=(E*b-E*y-b*v)/(E*y+b*v);T<0&&(T=0);var w=(s===o?-1:1)*ao(T),M=w*(t*p/n),S=w*-(n*m/t),R=(r+a)/2,D=(e+l)/2,P=R+(u*M-h*S),U=D+(h*M+u*S),k=(m-M)/t,z=(p-S)/n,X=(-m-M)/t,W=(-p-S)/n,te=k*k+z*z,ie=(z<0?-1:1)*Math.acos(k/ao(te)),re=(k*W-z*X<0?-1:1)*Math.acos((k*X+z*W)/ao(te*(X*X+W*W)));isNaN(re)&&(re=d),!o&&re>0?re-=f:o&&re<0&&(re+=f),ie%=f,re%=f;var ae=Math.ceil(Mo(re)/(f/4)),q=[],G=re/ae,Z=4/3*wa(G/2)/(1+Ra(G/2)),le=u*t,K=h*t,ce=h*-n,ge=u*n,be;for(be=0;be<ae;be++)i=ie+be*G,m=Ra(i),p=wa(i),k=Ra(i+=G),z=wa(i),q.push(m-Z*p,p+Z*m,k+Z*z,z-Z*k,k,z);for(be=0;be<q.length;be+=2)m=q[be],p=q[be+1],q[be]=m*le+p*ce+P,q[be+1]=m*K+p*ge+U;return q[be-2]=a,q[be-1]=l,q}}function yA(r){var e=(r+"").replace(mA,function(M){var S=+M;return S<1e-4&&S>-1e-4?0:S}).match(pA)||[],t=[],n=0,i=0,s=2/3,o=e.length,a=0,l="ERROR: malformed path: "+r,c,u,h,d,f,_,g,m,p,v,y,x,E,b,T,w=function(S,R,D,P){v=(D-S)/3,y=(P-R)/3,g.push(S+v,R+y,D-v,P-y,D,P)};if(!r||!isNaN(e[0])||isNaN(e[1]))return console.log(l),t;for(c=0;c<o;c++)if(E=f,isNaN(e[c])?(f=e[c].toUpperCase(),_=f!==e[c]):c--,h=+e[c+1],d=+e[c+2],_&&(h+=n,d+=i),c||(m=h,p=d),f==="M")g&&(g.length<8?t.length-=1:a+=g.length,yp(g)),n=m=h,i=p=d,g=[h,d],t.push(g),c+=2,f="L";else if(f==="C")g||(g=[0,0]),_||(n=i=0),g.push(h,d,n+e[c+3]*1,i+e[c+4]*1,n+=e[c+5]*1,i+=e[c+6]*1),c+=6;else if(f==="S")v=n,y=i,(E==="C"||E==="S")&&(v+=n-g[g.length-4],y+=i-g[g.length-3]),_||(n=i=0),g.push(v,y,h,d,n+=e[c+3]*1,i+=e[c+4]*1),c+=4;else if(f==="Q")v=n+(h-n)*s,y=i+(d-i)*s,_||(n=i=0),n+=e[c+3]*1,i+=e[c+4]*1,g.push(v,y,n+(h-n)*s,i+(d-i)*s,n,i),c+=4;else if(f==="T")v=n-g[g.length-4],y=i-g[g.length-3],g.push(n+v,i+y,h+(n+v*1.5-h)*s,d+(i+y*1.5-d)*s,n=h,i=d),c+=2;else if(f==="H")w(n,i,n=h,i),c+=1;else if(f==="V")w(n,i,n,i=h+(_?i-n:0)),c+=1;else if(f==="L"||f==="Z")f==="Z"&&(h=m,d=p,g.closed=!0),(f==="L"||Mo(n-h)>.5||Mo(i-d)>.5)&&(w(n,i,h,d),f==="L"&&(c+=2)),n=h,i=d;else if(f==="A"){if(b=e[c+4],T=e[c+5],v=e[c+6],y=e[c+7],u=7,b.length>1&&(b.length<3?(y=v,v=T,u--):(y=T,v=b.substr(2),u-=2),T=b.charAt(1),b=b.charAt(0)),x=xA(n,i,+e[c+1],+e[c+2],+e[c+3],+b,+T,(_?n:0)+v*1,(_?i:0)+y*1),c+=u,x)for(u=0;u<x.length;u++)g.push(x[u]);n=g[g.length-2],i=g[g.length-1]}else console.log(l);return c=g.length,c<6?(t.pop(),c=0):yp(g),t.totalPoints=a+c,t}function SA(r){gA(r[0])&&(r=[r]);var e="",t=r.length,n,i,s,o;for(i=0;i<t;i++){for(o=r[i],e+="M"+Vi(o[0])+","+Vi(o[1])+" C",n=o.length,s=2;s<n;s++)e+=Vi(o[s++])+","+Vi(o[s++])+" "+Vi(o[s++])+","+Vi(o[s++])+" "+Vi(o[s++])+","+Vi(o[s])+" ";o.closed&&(e+="z")}return e}/*!
 * CustomEase 3.15.0
 * https://gsap.com
 *
 * @license Copyright 2008-2026, GreenSock. All rights reserved.
 * Subject to the terms at https://gsap.com/standard-license
 * @author: Jack Doyle, jack@greensock.com
*/var on,hg,dg=function(){return on||typeof window<"u"&&(on=window.gsap)&&on.registerPlugin&&on},Sp=function(){on=dg(),on?(on.registerEase("_CE",An.create),hg=1):console.warn("Please gsap.registerPlugin(CustomEase)")},MA=1e20,Ca=function(e){return~~(e*1e3+(e<0?-.5:.5))/1e3},bA=/[-+=.]*\d+[.e\-+]*\d*[e\-+]*\d*/gi,EA=/[cLlsSaAhHvVtTqQ]/g,TA=function(e){var t=e.length,n=MA,i;for(i=1;i<t;i+=6)+e[i]<n&&(n=+e[i]);return n},AA=function(e,t,n){!n&&n!==0&&(n=Math.max(+e[e.length-1],+e[1]));var i=+e[0]*-1,s=-n,o=e.length,a=1/(+e[o-2]+i),l=-t||(Math.abs(+e[o-1]-+e[1])<.01*(+e[o-2]-+e[0])?TA(e)+s:+e[o-1]+s),c;for(l?l=1/l:l=-a,c=0;c<o;c+=2)e[c]=(+e[c]+i)*a,e[c+1]=(+e[c+1]+s)*l},wA=function r(e,t,n,i,s,o,a,l,c,u,h){var d=(e+n)/2,f=(t+i)/2,_=(n+s)/2,g=(i+o)/2,m=(s+a)/2,p=(o+l)/2,v=(d+_)/2,y=(f+g)/2,x=(_+m)/2,E=(g+p)/2,b=(v+x)/2,T=(y+E)/2,w=a-e,M=l-t,S=Math.abs((n-a)*M-(i-l)*w),R=Math.abs((s-a)*M-(o-l)*w),D;return u||(u=[{x:e,y:t},{x:a,y:l}],h=1),u.splice(h||u.length-1,0,{x:b,y:T}),(S+R)*(S+R)>c*(w*w+M*M)&&(D=u.length,r(e,t,d,f,v,y,b,T,c,u,h),r(b,T,x,E,m,p,a,l,c,u,h+1+(u.length-D))),u},An=(function(){function r(t,n,i){hg||Sp(),this.id=t,this.setData(n,i)}var e=r.prototype;return e.setData=function(n,i){i=i||{},n=n||"0,0,1,1";var s=n.match(bA),o=1,a=[],l=[],c=i.precision||1,u=c<=1,h,d,f,_,g,m,p,v,y;if(this.data=n,(EA.test(n)||~n.indexOf("M")&&n.indexOf("C")<0)&&(s=yA(n)[0]),h=s.length,h===4)s.unshift(0,0),s.push(1,1),h=8;else if((h-2)%6)throw"Invalid CustomEase";for((+s[0]!=0||+s[h-2]!=1)&&AA(s,i.height,i.originY),this.segment=s,_=2;_<h;_+=6)d={x:+s[_-2],y:+s[_-1]},f={x:+s[_+4],y:+s[_+5]},a.push(d,f),wA(d.x,d.y,+s[_],+s[_+1],+s[_+2],+s[_+3],f.x,f.y,1/(c*2e5),a,a.length-1);for(h=a.length,_=0;_<h;_++)p=a[_],v=a[_-1]||p,(p.x>v.x||v.y!==p.y&&v.x===p.x||p===v)&&p.x<=1?(v.cx=p.x-v.x,v.cy=p.y-v.y,v.n=p,v.nx=p.x,u&&_>1&&Math.abs(v.cy/v.cx-a[_-2].cy/a[_-2].cx)>2&&(u=0),v.cx<o&&(v.cx?o=v.cx:(v.cx=.001,_===h-1&&(v.x-=.001,o=Math.min(o,.001),u=0)))):(a.splice(_--,1),h--);if(h=1/o+1|0,g=1/h,m=0,p=a[0],u){for(_=0;_<h;_++)y=_*g,p.nx<y&&(p=a[++m]),d=p.y+(y-p.x)/p.cx*p.cy,l[_]={x:y,cx:g,y:d,cy:0,nx:9},_&&(l[_-1].cy=d-l[_-1].y);m=a[a.length-1],l[h-1].cy=m.y-d,l[h-1].cx=m.x-l[l.length-1].x}else{for(_=0;_<h;_++)p.nx<_*g&&(p=a[++m]),l[_]=p;m<a.length-1&&(l[_-1]=a[a.length-2])}return this.ease=function(x){var E=l[x*h|0]||l[h-1];return E.nx<x&&(E=E.n),E.y+(x-E.x)/E.cx*E.cy},this.ease.custom=this,this.id&&on&&on.registerEase(this.id,this.ease),this},e.getSVGData=function(n){return r.getSVGData(this,n)},r.create=function(n,i,s){return new r(n,i,s).ease},r.register=function(n){on=n,Sp()},r.get=function(n){return on.parseEase(n)},r.getSVGData=function(n,i){i=i||{};var s=i.width||100,o=i.height||100,a=i.x||0,l=(i.y||0)+o,c=on.utils.toArray(i.path)[0],u,h,d,f,_,g,m,p,v,y;if(i.invert&&(o=-o,l=0),typeof n=="string"&&(n=on.parseEase(n)),n.custom&&(n=n.custom),n instanceof r)u=SA(vA([n.segment.slice(0)],s,0,0,-o,a,l));else{for(u=[a,l],m=Math.max(5,(i.precision||1)*200),f=1/m,m+=2,p=5/m,v=Ca(a+f*s),y=Ca(l+n(f)*-o),h=(y-l)/(v-a),d=2;d<m;d++)_=Ca(a+d*f*s),g=Ca(l+n(d*f)*-o),(Math.abs((g-y)/(_-v)-h)>p||d===m-1)&&(u.push(v,y),h=(g-y)/(_-v)),v=_,y=g;u="M"+u.join(",")}return c&&c.setAttribute("d",u),u},r})();An.version="3.15.0";An.headless=!0;dg()&&on.registerPlugin(An);Oe.registerPlugin(An);const RA=An.create("stageRoll","0.22,1,0.36,1"),CA=.7,Cc=.035,PA=.18,LA=.04,IA=.005;function fg({root:r,eyebrow:e,lineA:t,lineB:n,lede:i}){let s=null,o=null,a=null,l=null;const c=window.matchMedia("(prefers-reduced-motion: reduce)").matches;let u=null;const h=()=>{o||(s=e?[...e.querySelectorAll(".hero__ch-inner")]:[],o=[...t.querySelectorAll(".hero__ch-inner")],a=[...n.querySelectorAll(".hero__ch-inner")],l=[...i.querySelectorAll(".hero__ch-inner")])},d=()=>{Oe.set([...s,...o,...a,...l],{clearProps:"transform,opacity"}),r.classList.remove("typo-notrans")},f=()=>{u&&(u.kill(),u=null,d())};return{start:()=>{c||(h(),f(),r.classList.add("typo-notrans"),Oe.set([...s,...o,...a,...l],{yPercent:110,opacity:0}),u=Oe.timeline({defaults:{yPercent:0,opacity:1,duration:CA,ease:RA}}),u.to(s,{stagger:Cc},0),u.to(o,{stagger:Cc},0),u.to(a,{stagger:Cc},PA),u.to(l,{stagger:IA},LA),u.call(()=>{u=null,d()}))},stop:f}}Oe.registerPlugin(An);const DA=r=>Math.max(0,Math.min(1,r)),Mp=120,NA=1600,UA=2650,Lr=3e3,Jn=nn,nh=Lr+100,nd=4200,FA=(Jn?nd:nh)+30,OA=.9,BA=Jn?7e3:6e3,pg=.05,mg=.65,_g=.18,Ja=pg,ih=mg+_g,kA=18,bp=.32,Pa=Ja+ih+.1,xr=3.5,zA=.8,bo=5,br=75,HA=360+(360-(br-bo)*3.6),Pc=270-bo*3.6,Lc=An.create("aigapDash","M0,0 C0.42,0 0.58,1 1,1"),Ep=An.create("aigapRoll","M0,0 C0.22,1 0.36,1 1,1"),La=35,Tp=180,Ap=5,VA=40;function GA(){var Ne,Ee,L;const r=document.getElementById("aigap"),e=document.getElementById("aigap-stage"),t=r.querySelector(".aigap__line--a"),n=r.querySelector(".aigap__line--b"),i=r.querySelector(".aigap__lede"),s=document.getElementById("aigap-orbit"),o=document.getElementById("aigap-flow");let a=0;const l=()=>{if(!Jn||!o)return;const A=o.querySelector(".aigap__orbitwrap"),F=Math.max(16,(window.innerHeight-A.offsetHeight)/2);a=Math.max(0,A.offsetTop-F)};window.addEventListener("resize",l);const c=[...s.querySelectorAll(".orbit__item")],u=[...c,...s.querySelectorAll(".oviz--fig")],h=window.matchMedia("(prefers-reduced-motion: reduce)").matches;let d=!1;const f={w:0};let _=null;const g=(A,F)=>{if(_==null||_.kill(),_=null,F||h){f.w=A;return}_=Oe.to(f,{w:A,duration:OA*Math.abs(A-f.w),ease:"power2.inOut",onComplete:()=>{_=null}})},m=r.querySelector(".eyebrow"),p=fg({root:r,eyebrow:m,lineA:t,lineB:n,lede:i}),v=A=>c.forEach((F,j)=>F.classList.toggle("chip-on",j===A)),y=A=>{A.classList.contains("cap-out")&&(A.classList.add("orbit__item--notrans"),A.classList.remove("cap-out"),A.offsetWidth,A.classList.remove("orbit__item--notrans"))},x=A=>c.forEach((F,j)=>{j===A?(y(F),F.classList.add("cap-on")):(F.classList.contains("cap-on")&&F.classList.add("cap-out"),F.classList.remove("cap-on"))}),E=A=>{v(A),x(A),A>=0&&re&&(re.textContent=`${A+1}/${c.length}`)},b=document.getElementById("aigap-trace"),T=document.getElementById("aigap-dot"),w=document.getElementById("aigap-spin"),M=s.querySelector(".oviz__base"),S=document.getElementById("aigap-carpet"),R=[],D="http://www.w3.org/2000/svg";for(let A=-35;A<=265;A+=10)for(let F=-35;F<=425;F+=10){const j=document.createElementNS(D,"circle");j.setAttribute("cx",F),j.setAttribute("cy",A),j.setAttribute("r","0.65"),j.setAttribute("fill","#0c0d06"),j.setAttribute("opacity","0"),S.appendChild(j),R.push(j)}let P=0,U=!1,k=-1/0;const z=xr*1e3;let X=null;const W=()=>{X&&(X.kill(),X=null)},te=A=>{W(),v(-1),x(-1),X=Oe.delayedCall(zA,()=>{v(A),x(A),re&&(re.textContent=`${A+1}/${c.length}`),X=null})},ie=()=>{U||performance.now()-k<z||(P=(P+1)%c.length,te(P))},re=document.getElementById("aigap-nav-count"),ae=A=>{k=performance.now(),P=(P+A+c.length)%c.length,te(P)};(Ne=document.getElementById("aigap-nav-prev"))==null||Ne.addEventListener("click",()=>ae(-1)),(Ee=document.getElementById("aigap-nav-next"))==null||Ee.addEventListener("click",()=>ae(1));const q=Oe.timeline({paused:!0});q.set(R,{opacity:0}),q.set(M,{drawSVG:"0% 100%",opacity:0}),q.set(w,{svgOrigin:"195 125",rotation:Pc}),q.set(b,{drawSVG:"0% 0%"}),q.set(T,{svgOrigin:"195 125",rotation:bo*3.6,opacity:0}),q.to(R,{opacity:.3,duration:_g,ease:"none",stagger:{amount:mg,from:"random"}},pg),q.to(M,{opacity:bp,duration:ih,ease:Ep},Ja),q.call(()=>{U||(v(0),x(0))},[],Ja),q.fromTo(u,{y:kA},{y:0,duration:ih,ease:Ep,immediateRender:!1},Ja),q.set(b,{drawSVG:`0% ${bo}%`},Pa-.01),q.to(T,{opacity:1,duration:.3},Pa);const G=Oe.timeline({repeat:-1});G.to(w,{rotation:Pc+HA,duration:xr*2,ease:"none"},0),G.to(b,{drawSVG:`0% ${br}%`,duration:xr,ease:Lc},0),G.to(T,{rotation:br*3.6,duration:xr,ease:Lc},0),G.to(b,{drawSVG:`${br-bo}% ${br}%`,duration:xr,ease:Lc},xr),G.call(ie,[],xr*2-.001),q.add(G,Pa);let Z=null,le=!1;const K=()=>{Z&&(Z.kill(),Z=null)},ce=()=>{c.forEach(A=>A.classList.add("orbit__item--notrans")),E(-1),c.forEach(A=>A.classList.remove("cap-out")),s.offsetWidth,c.forEach(A=>A.classList.remove("orbit__item--notrans"))},ge=(A=!1)=>{if(l(),U=!1,K(),P=0,ce(),h){E(0),Oe.set(R,{opacity:.3}),Oe.set(u,{y:0}),Oe.set(M,{drawSVG:"0% 100%",opacity:bp}),Oe.set(w,{svgOrigin:"195 125",rotation:Pc}),Oe.set(b,{drawSVG:`0% ${br}%`}),Oe.set(T,{svgOrigin:"195 125",rotation:br*3.6,opacity:1});return}if(q.pause(.001),le=!1,!Jn){if(A){E(0),q.play(Pa);return}Z=Oe.delayedCall(.2,()=>{Z=null,q.play()})}},be=()=>{K(),W(),q.pause(),Oe.set(u,{y:0}),E(-1)};window.__aigap={bands:q,setBand:E},Ye(m,{baseMs:0,stepMs:La,perWord:!1}),Ye(t,{baseMs:0,stepMs:La,perWord:Jn}),Ye(n,{baseMs:Tp,stepMs:La,perWord:!0}),Jn&&Po(n,n.dataset.mobileBreak),Ye(i,{baseMs:VA,stepMs:Ap,perWord:!0});const Je=r.querySelector(".aigap__headline"),Fe=r.querySelector(".aigap__text"),tt=24,B=()=>{const A=[...n.querySelectorAll(".hero__word")].find(j=>j.textContent===n.dataset.mobileBreak),F=A&&A.nextElementSibling;return F&&F.classList.contains("hero__gap")?F:null},$e=A=>{const F=B();return F?(A?Po(n,n.dataset.mobileBreak):(F.textContent=" ",F.style.display="",F.style.height=""),!0):!1},Le=()=>{const A=e.offsetWidth/(e.getBoundingClientRect().width||e.offsetWidth),F=Fe.getBoundingClientRect().left,j=(s.getBoundingClientRect().left-F)*A-tt;let ee=1/0;for(const Q of[t,n]){const ye=document.createRange();ye.selectNodeContents(Q);const ue=ye.getBoundingClientRect();ue.width&&(ee=Math.min(ee,(j-(ue.left-F)*A)/(ue.width*A)))}return ee},xe=()=>{if(Jn||(Je.style.fontSize="",$e(!1),Le()>=1)||$e(!0)&&Le()>=1)return;const A=Le();A<1&&(Je.style.fontSize=`${parseFloat(getComputedStyle(Je).fontSize)*A}px`)};xe(),window.addEventListener("resize",xe),(L=document.fonts)==null||L.ready.then(xe),c.forEach(A=>{const F=A.querySelector(".orbit__label"),j=A.querySelector(".orbit__desc");F&&Ye(F,{baseMs:0,stepMs:La,perWord:!0}),j&&Ye(j,{baseMs:Tp,stepMs:Ap,perWord:!0})});let de="below";return{get handoff(){return f.w},update(A,F=A){const j=F>FA;de==="below"&&A>Lr?(de="in",r.classList.add("aigap--in"),p.start()):de==="in"&&j?(de="above",p.stop(),r.classList.add("aigap--above"),g(1,A>BA)):de==="in"&&A<Lr-Mp?(de="below",p.stop(),r.classList.remove("aigap--in")):de==="above"&&!j?(de="in",r.classList.remove("aigap--above"),g(0,A<Lr-Mp)):de==="below"&&f.w>0&&g(0,!0);const ee=A>=Lr&&f.w<1;if(e.style.visibility=ee?"visible":"hidden",ee!==d&&(d=ee,ee?ge(f.w>0):be()),!ee)return;if(Jn&&o){const ye=DA((A-nh)/(nd-nh));o.style.transform=`translateY(${(-a*ye).toFixed(1)}px)`,!le&&!h&&ye>.25?(le=!0,U=!1,q.play()):le&&ye<.08&&(le=!1,K(),W(),U=!1,P=0,ce(),q.pause(.001))}const Q=f.w;e.style.opacity=String(1-Q),e.style.filter=Q>.01?`blur(${(Q*20).toFixed(1)}px)`:"none",e.style.transform=Q>.01?`scale(${(1+.09*Q).toFixed(4)})`:"none"}}}/*!
 * DrawSVGPlugin 3.15.0
 * https://gsap.com
 *
 * @license Copyright 2008-2026, GreenSock. All rights reserved.
 * Subject to the terms at https://gsap.com/standard-license
 * @author: Jack Doyle, jack@greensock.com
*/var ni,id,vl,gg,vg,wp,rh,xg,yg=function(){return typeof window<"u"},Sg=function(){return ni||yg()&&(ni=window.gsap)&&ni.registerPlugin&&ni},WA=/[-+=\.]*\d+[\.e\-\+]*\d*[e\-\+]*\d*/gi,Ic={rect:["width","height"],circle:["r","r"],ellipse:["rx","ry"],line:["x2","y2"]},Rr=function(e){return Math.round(e*1e4)/1e4},Ti=function(e){return parseFloat(e)||0},Rp=function(e,t){var n=Ti(e);return~e.indexOf("%")?n/100*t:n},Ia=function(e,t){return Ti(e.getAttribute(t))},Qa=Math.sqrt,Cp=function(e,t,n,i,s,o){return Qa(Math.pow((Ti(n)-Ti(e))*s,2)+Math.pow((Ti(i)-Ti(t))*o,2))},Pp=function(e){return console.warn(e)},Mg=function(e){return e.getAttribute("vector-effect")==="non-scaling-stroke"},XA=1,qA=function(e,t,n){var i=e.indexOf(" "),s,o;return i<0?(s=n!==void 0?n+"":e,o=e):(s=e.substr(0,i),o=e.substr(i+1)),s=Rp(s,t),o=Rp(o,t),s>o?[o,s]:[s,o]},el=function(e){if(e=id(e)[0],!e)return 0;var t=e.tagName.toLowerCase(),n=e.style,i=1,s=1,o,a,l,c,u,h,d;Mg(e)&&(s=e.getScreenCTM(),i=Qa(s.a*s.a+s.b*s.b),s=Qa(s.d*s.d+s.c*s.c));try{a=e.getBBox()}catch{Pp("Some browsers won't measure invisible elements (like display:none or masks inside defs).")}var f=a||{x:0,y:0,width:0,height:0},_=f.x,g=f.y,m=f.width,p=f.height;if((!a||!m&&!p)&&Ic[t]&&(m=Ia(e,Ic[t][0]),p=Ia(e,Ic[t][1]),t!=="rect"&&t!=="line"&&(m*=2,p*=2),t==="line"&&(_=Ia(e,"x1"),g=Ia(e,"y1"),m=Math.abs(m-_),p=Math.abs(p-g))),t==="path")c=n.strokeDasharray,n.strokeDasharray="none",o=e.getTotalLength()||0,Rr(i)!==Rr(s)&&!wp&&(wp=1)&&Pp("Warning: <path> length cannot be measured when vector-effect is non-scaling-stroke and the element isn't proportionally scaled."),o*=(i+s)/2,n.strokeDasharray=c;else if(t==="rect")o=m*2*i+p*2*s;else if(t==="line")o=Cp(_,g,_+m,g+p,i,s);else if(t==="polyline"||t==="polygon")for(l=e.getAttribute("points").match(WA)||[],t==="polygon"&&l.push(l[0],l[1]),o=0,u=2;u<l.length;u+=2)o+=Cp(l[u-2],l[u-1],l[u],l[u+1],i,s)||0;else(t==="circle"||t==="ellipse")&&(h=m/2*i,d=p/2*s,o=Math.PI*(3*(h+d)-Qa((3*h+d)*(h+3*d))));return o||0},Lp=function(e,t){if(e=id(e)[0],!e)return[0,0];t||(t=el(e)+1);var n=vl.getComputedStyle(e),i=n.strokeDasharray||"",s=Ti(n.strokeDashoffset),o=i.indexOf(",");return o<0&&(o=i.indexOf(" ")),i=o<0?t:Ti(i.substr(0,o)),i>t&&(i=t),[-s||0,i-s||0]},Ip=function(){yg()&&(vl=window,vg=ni=Sg(),id=ni.utils.toArray,rh=ni.core.getStyleSaver,xg=ni.core.reverting||function(){},gg=((vl.navigator||{}).userAgent||"").indexOf("Edge")!==-1)},bg={version:"3.15.0",name:"drawSVG",register:function(e){ni=e,Ip()},init:function(e,t,n,i,s){if(!e.getBBox)return!1;vg||Ip();var o=el(e),a,l,c;return this.styles=rh&&rh(e,"strokeDashoffset,strokeDasharray,strokeMiterlimit"),this.tween=n,this._style=e.style,this._target=e,t+""=="true"?t="0 100%":t?(t+"").indexOf(" ")===-1&&(t="0 "+t):t="0 0",a=Lp(e,o),l=qA(t,o,a[0]),this._length=Rr(o),this._dash=Rr(a[1]-a[0]),this._offset=Rr(-a[0]),this._dashPT=this.add(this,"_dash",this._dash,Rr(l[1]-l[0]),0,0,0,0,0,1),this._offsetPT=this.add(this,"_offset",this._offset,Rr(-l[0]),0,0,0,0,0,1),gg&&(c=vl.getComputedStyle(e),c.strokeLinecap!==c.strokeLinejoin&&(l=Ti(c.strokeMiterlimit),this.add(e.style,"strokeMiterlimit",l,l+.01))),this._live=Mg(e)||~(t+"").indexOf("live"),this._nowrap=~(t+"").indexOf("nowrap"),this._props.push("drawSVG"),XA},render:function(e,t){if(t.tween._time||!xg()){var n=t._pt,i=t._style,s,o,a,l;if(n){for(t._live&&(s=el(t._target),s!==t._length&&(o=s/t._length,t._length=s,t._offsetPT&&(t._offsetPT.s*=o,t._offsetPT.c*=o),t._dashPT?(t._dashPT.s*=o,t._dashPT.c*=o):t._dash*=o));n;)n.r(e,n.d),n=n._next;a=t._dash||e&&e!==1&&1e-4||0,s=t._length-a+.1,l=t._offset,a&&l&&a+Math.abs(l%t._length)>t._length-.05&&(l+=l<0?.005:-.005)&&(s+=.005),i.strokeDashoffset=a?l:l+.001,i.strokeDasharray=s<.1?"none":a?a+"px,"+(t._nowrap?999999:s)+"px":"0px, 999999px"}}else t.styles.revert()},getLength:el,getPosition:Lp};Sg()&&ni.registerPlugin(bg);Oe.registerPlugin(bg,An);const Eg=.05,Tg=.65,Ag=.18,sh=Eg,wg=Tg+Ag,YA=18,$A=sh+wg+.1,ZA=An.create("howRoll","M0,0 C0.22,1 0.36,1 1,1"),Da={v:[[195,185],[195,25]],h:[[115,105],[275,105]],sq:[[235,65],[235,145],[155,145],[155,65],[235,65]],dia:[[195,45],[255,105],[195,165],[135,105],[195,45]]},Dp=280,KA=.35,jA=.45,JA=.3,Np=1.5,Dc="power2.inOut",QA=2.5,lo=[[195,185],[195,25],[115,105],[275,105],[195,105],[235,65],[235,145],[155,145],[155,65],[195,45],[255,105],[195,165],[135,105]],ew=2,tw=.3,Nc=(r,e)=>Math.hypot(e[0]-r[0],e[1]-r[1]),Up=(r,e,t)=>{const n=t[0]-e[0],i=t[1]-e[1],s=n*(r[1]-e[1])-i*(r[0]-e[0]);if(Math.abs(s)>.5)return-1;const o=((r[0]-e[0])*n+(r[1]-e[1])*i)/(n*n+i*i);return o>=-1e-6&&o<=1+1e-6?Math.max(0,Math.min(1,o)):-1},nw=(r,e)=>{let t=0,n=1;for(let i=0;i<24;i++){const s=(t+n)/2;r(s)<e?t=s:n=s}return(t+n)/2},iw=r=>e=>{const t=1/(1-r);return e<r?t*e*e/(2*r):e>1-r?1-t*(1-e)*(1-e)/(2*r):t*(r/2+(e-r))},rw=.3,Fp=.16,tl=iw(rw);Oe.registerEase("howStep",tl);function sw(){const r=K=>document.getElementById(K),e=r("hv-dot"),t=r("hv-construct"),n={v:r("hv-tr-v"),h:r("hv-tr-h"),sq:r("hv-tr-sq"),dia:r("hv-tr-dia")},i=r("hv-marks"),s=lo.map(([K,ce])=>{const ge=document.createElementNS("http://www.w3.org/2000/svg","circle");return ge.setAttribute("cx",K),ge.setAttribute("cy",ce),ge.setAttribute("r","0"),i.appendChild(ge),ge}),o=1,a=t.querySelectorAll("line, path, rect, polyline"),l=[r("hv-m2"),r("hv-m3"),r("hv-m4")],c=[r("hv-rail-1"),r("hv-rail-2"),r("hv-rail-3"),r("hv-rail-4")],u=[...document.querySelectorAll("#how-steps .how__item")],h=r("how-nav-prev"),d=r("how-nav-next"),f=r("how-nav-count"),_=window.matchMedia("(prefers-reduced-motion: reduce)").matches;let g=0;const m=K=>{K.classList.contains("is-out")&&(K.classList.add("how__item--notrans"),K.classList.remove("is-out"),K.offsetWidth,K.classList.remove("how__item--notrans"))},p=K=>{u.forEach((ce,ge)=>{ge===K?(m(ce),ce.classList.add("is-on")):(ce.classList.contains("is-on")&&ce.classList.add("is-out"),ce.classList.remove("is-on"))}),K>=0&&(g=K,f.textContent=`${K+1}/3`),h.disabled=!1,d.disabled=!1},v=.8;let y=null;const x=()=>{y&&(y.kill(),y=null)},E=K=>{x(),u.forEach(ce=>{ce.classList.contains("is-on")&&ce.classList.add("is-out"),ce.classList.remove("is-on")}),g=K,y=Oe.delayedCall(v,()=>{y=null,p(K)})},b=()=>{x(),u.forEach(K=>K.classList.add("how__item--notrans")),p(-1),u.forEach(K=>K.classList.remove("is-out")),u[0].offsetWidth,u.forEach(K=>K.classList.remove("how__item--notrans"))},T=r("how-carpet"),w=[],M="http://www.w3.org/2000/svg";for(let K=-35;K<=265;K+=10)for(let ce=-35;ce<=425;ce+=10){const ge=document.createElementNS(M,"circle");ge.setAttribute("cx",ce),ge.setAttribute("cy",K),ge.setAttribute("r","0.65"),ge.setAttribute("fill","#0c0d06"),ge.setAttribute("opacity","0"),T.appendChild(ge),w.push(ge)}const S=[...u,...document.querySelectorAll("#how-steps .hviz--fig")],R=Oe.timeline({paused:!0});R.set(w,{opacity:0}),R.to(w,{opacity:.3,duration:Ag,ease:"none",stagger:{amount:Tg,from:"random"}},Eg),R.call(()=>p(0),[],sh),R.fromTo(S,{y:YA},{y:0,duration:wg,ease:ZA,immediateRender:!1},sh);const D=()=>{!R.isActive()&&R.progress()===0||(R.pause(),Oe.set(w,{opacity:.3}),Oe.set(S,{y:0}))},P=Oe.timeline({paused:!0});R.call(()=>P.play(),[],$A);const U=({start:K,layer:ce=null,skipStale:ge=!1})=>{const be=new Set,Je=(B,$e)=>B.slice(1).some((Le,xe)=>Up(lo[$e],B[xe],Le)>=0),Fe=[];let tt=K;return[["v",Da.v],["h",Da.h],["sq",Da.sq],["dia",Da.dia]].forEach(([B,$e])=>{if(ge){if(!lo.some((de,Ne)=>!be.has(Ne)&&Je($e,Ne)))return;lo.forEach((de,Ne)=>{Je($e,Ne)&&be.add(Ne)})}(tt[0]!==$e[0][0]||tt[1]!==$e[0][1])&&Fe.push({a:tt,b:$e[0],line:!1});const Le=$e.slice(1).reduce((de,Ne,Ee)=>de+Nc($e[Ee],Ne),0);let xe=0;for(let de=1;de<$e.length;de++){const Ne=Nc($e[de-1],$e[de]);Fe.push({a:$e[de-1],b:$e[de],line:!0,draw:ce?{el:ce[B],p0:xe/Le*100,p1:(xe+Ne)/Le*100}:null}),xe+=Ne}tt=$e[$e.length-1]}),Fe.push({a:tt,b:[195,105],line:!1}),Fe},k=(K,ce,{marks:ge=!1}={})=>{const be=K.map(xe=>({...xe,len:Nc(xe.a,xe.b)})).filter(xe=>xe.len),Je=be.reduce((xe,de)=>xe+de.len,0),Fe=Je/(Dp*ce),tt=Fp*(be.length-1),B=Math.max(Fe-tt,Fe*.6),$e=new Set;let Le=P.duration();be.forEach((xe,de)=>{const Ne=B*xe.len/Je;if(P.fromTo(e,{x:xe.a[0],y:xe.a[1]},{x:xe.b[0],y:xe.b[1],duration:Ne,ease:tl,immediateRender:!1},Le),xe.draw){const{el:Ee,p0:L,p1:A}=xe.draw;P.fromTo(Ee,{drawSVG:`0% ${L}%`},{drawSVG:`0% ${A}%`,duration:Ne,ease:tl,immediateRender:!1},Le)}ge&&xe.line&&lo.forEach((Ee,L)=>{if($e.has(L))return;const A=Up(Ee,xe.a,xe.b);A<0||($e.add(L),P.fromTo(s[L],{attr:{r:0}},{attr:{r:ew},duration:tw,ease:"back.out(2.5)",immediateRender:!1},Le+Ne*nw(tl,A)))}),Le+=Ne+(de<be.length-1?Fp:0)})};P.addLabel("discover"),P.set([...Object.values(n),...c],{drawSVG:"0% 0%"}),P.set(s,{attr:{r:0},opacity:1}),P.set(a,{attr:{"stroke-width":o}}),P.set(l,{opacity:0}),P.set(t,{svgOrigin:"195 105",scale:1,x:0,y:0}),P.set(e,{x:195,y:213,opacity:0}),P.to(e,{y:185,opacity:1,duration:.5,ease:"power2.out"}),k(U({start:[195,185],skipStale:!0}),KA,{marks:!0}),P.addLabel("build",`+=${Np}`),P.call(()=>E(1),[],"build"),k(U({start:[195,105],layer:n}),jA),P.addLabel("scale",`+=${Np}`),P.call(()=>E(2),[],"scale");const z=.5,X=Oe.parseEase("power3.inOut");P.to(t,{scale:z,x:-50,y:-30,duration:1,ease:"power3.inOut"}),P.fromTo(a,{attr:{"stroke-width":o}},{attr:{"stroke-width":o/z},duration:1,immediateRender:!1,ease:K=>(1/(1-(1-z)*X(K))-1)/(1/z-1)},"<"),P.to(e,{x:145,y:75,duration:1,ease:"power3.inOut"},"<"),P.to(s,{opacity:0,duration:.6,ease:"power1.inOut"},"<"),l.forEach((K,ce)=>{P.fromTo(K,{opacity:0},{opacity:1,duration:.5,ease:"power1.inOut",immediateRender:!1},ce===0?"-=0.15":"-=0.31")}),P.addLabel("flow","+=0.35"),P.call(()=>{},[],"flow");const W=[{to:[245,75],rail:c[0],draw:["25% 25%","25% 75%"]},{to:[245,155],rail:c[3],draw:["25% 25%","25% 75%"]},{to:[145,155],rail:c[1],draw:["75% 75%","25% 75%"]},{to:[145,75],rail:c[2],draw:["75% 75%","25% 75%"]}],te=100/(Dp*JA);W.forEach(K=>{P.to(e,{x:K.to[0],y:K.to[1],duration:te,ease:Dc}),P.fromTo(K.rail,{drawSVG:K.draw[0]},{drawSVG:K.draw[1],duration:te,ease:Dc,immediateRender:!1},"<")}),P.addLabel("end");const ie=Oe.timeline({paused:!0,repeat:-1});[[245,75],[245,155],[145,155],[145,75]].forEach(K=>{ie.to(e,{x:K[0],y:K[1],duration:te,ease:Dc})}),P.call(()=>ie.restart(),[],"end"),P.call(()=>Z(0),[],`end+=${QA}`);const re=["discover","build","scale"],ae=K=>K<2?P.labels[re[K+1]]-.01:P.duration();let q=null;const G=()=>{q&&(q.kill(),q=null)},Z=K=>{G(),ie.pause(),D(),_?p(K):E(K),_?P.pause(ae(K)):(P.pause(P.labels[re[K]]+.001),P.play())};h.addEventListener("click",()=>Z((g+2)%3)),d.addEventListener("click",()=>Z((g+1)%3)),window.__howviz={tl:P,intro:R,goto:Z};const le={enter(K=!1){if(G(),D(),ie.pause(),_){Oe.set(w,{opacity:.3}),Oe.set(S,{y:0}),p(2),P.pause(P.duration());return}if(P.pause(.001),b(),K){R.pause(.001),R.progress(1),p(0),P.play();return}R.pause(.001),q=Oe.delayedCall(.2,()=>{q=null,R.play()})},leave(){G(),x(),D(),ie.pause(),P.pause()}};return window.__howviz.enter=le.enter,window.__howviz.leave=le.leave,le}const Rg=r=>Math.max(0,Math.min(1,r)),ow=(r,e,t)=>{const n=Rg((t-r)/(e-r));return n*n*(3-2*n)},aw=120,rd=8e3,lw=.6,cw=.4,Si=nn,Op=rd+100,Cg=9200,Uc=Si?9400:8250,Fc=Si?10200:9050,Na=35,Bp=180,kp=5,uw=40;function hw(){const r=document.getElementById("how"),e=document.getElementById("how-stage"),t=r.querySelector(".how__line--a"),n=r.querySelector(".how__line--b"),i=r.querySelector(".how__lede"),s=sw(),o=document.getElementById("how-flow");let a=0;const l=()=>{if(!Si||!o)return;const _=o.querySelector(".how__steps"),g=Math.max(16,(window.innerHeight-_.offsetHeight)/2);a=Math.max(0,_.offsetTop-g)};window.addEventListener("resize",l);let c=!1,u=!1;const h=r.querySelector(".eyebrow"),d=fg({root:r,eyebrow:h,lineA:t,lineB:n,lede:i});Ye(h,{baseMs:0,stepMs:Na,perWord:!1}),Ye(t,{baseMs:0,stepMs:Na,perWord:Si}),Ye(n,{baseMs:Bp,stepMs:Na,perWord:Si}),Ye(i,{baseMs:uw,stepMs:kp,perWord:!0}),document.querySelectorAll("#how-steps .how__item").forEach(_=>{const g=_.querySelector(".how__label"),m=_.querySelector(".how__desc");g&&Ye(g,{baseMs:0,stepMs:Na,perWord:!0}),m&&Ye(m,{baseMs:Bp,stepMs:kp,perWord:!0})});let f="below";return{update(_,g){f==="below"&&g>=lw?(f="in",r.classList.add("how--in"),d.start()):f==="in"&&_>Uc?(f="above",d.stop(),r.classList.add("how--above")):f==="in"&&g<cw?(f="below",d.stop(),r.classList.remove("how--in")):f==="above"&&_<Uc-aw&&(f="in",r.classList.remove("how--above"));const m=g>0&&_<Fc;if(e.style.visibility=m?"visible":"hidden",m!==c&&(c=m,m?(l(),Si||s.enter(_>(rd+Fc)/2)):(s.leave(),u=!1)),!m)return;if(Si&&o){const v=Rg((_-Op)/(Cg-Op));o.style.transform=`translateY(${(-a*v).toFixed(1)}px)`,!u&&v>.25?(u=!0,s.enter()):u&&v<.08&&(u=!1,s.leave())}const p=ow(Uc,Fc,_);e.style.opacity=String(1-p),e.style.filter=p>.01?`blur(${(p*20).toFixed(1)}px)`:"none",e.style.transform=p>.01?`scale(${(1+.09*p).toFixed(4)})`:"none"}}}const oh=r=>Math.max(0,Math.min(1,r)),Oc=(r,e,t)=>{const n=oh((t-r)/(e-r));return n*n*(3-2*n)},dw=r=>.5-.5*Math.cos(Math.PI*r),Pg=r=>()=>{r=r+1831565813|0;let e=Math.imul(r^r>>>15,1|r);return e=e+Math.imul(e^e>>>7,61|e)^e,((e^e>>>14)>>>0)/4294967296},Lg=r=>{const e=new Lh(.62,1),t=.7+r()*.8,n=.7+r()*.8,i=.5+r()*.55,s=r()*100,o=e.attributes.position,a=new N;for(let l=0;l<o.count;l++){a.fromBufferAttribute(o,l);const c=Math.sin(a.x*12.9898+a.y*78.233+a.z*37.719+s)*43758.5453,u=1+(c-Math.floor(c)-.5)*.6;o.setXYZ(l,a.x*t*u,a.y*n*u,a.z*i*u)}return e.computeVertexNormals(),e},fw=r=>{const e=r.attributes.position;let t=1/0;for(let n=0;n<64;n++){const i=n/64*Math.PI*2,s=Math.cos(i),o=Math.sin(i);let a=-1/0;for(let l=0;l<e.count;l++)a=Math.max(a,e.getX(l)*s+e.getY(l)*o);t=Math.min(t,a)}return t};function Ig(r,e){const{inPx:t,landStartPx:n,lockPx:i}=e.window,s=new Xn;s.visible=!1,r.add(s);const o=()=>new Ce().setHex(parseInt(e.color.slice(1),16),Ht),a=[];for(let d=0;d<e.cards.length;d++){const f=new Zt({vertexShader:u_,fragmentShader:h_,uniforms:{uColor:{value:o()},uOpacity:{value:0},uFlat:{value:0},uContrast:{value:0}},transparent:!0,depthTest:!1,depthWrite:!1}),_=Lg(Pg(d*1013+77)),g=new Ct(_,f);g.userData.minSupport=fw(_),g.frustumCulled=!1,g.renderOrder=40+d,s.add(g),a.push(g)}const l=new N,c=new N,u=new Yn,h=new Un;return{update(d,{camera:f,centerX:_,centerY:g}){const m=d>t&&d<i;if(s.visible=m,!m)return;const p=f.position.z;for(let v=0;v<a.length;v++){const y=a[v],x=e.cards[v],E=e.landing!=="none"&&v===a.length-1,b=E?Math.max(1,i-x.startPx):x.travelPx,T=oh((d-x.startPx)/b),w=y.material;if((T<=0||T>=1)&&(!E||T<=0)){w.uniforms.uOpacity.value=0;continue}const M=dw(T),S=E?Oc(n,i,d):0,R=1-S;if(y.position.set(_+x.offX,g+x.offY,p-e.depth+(e.depth+e.overshoot)*M),u.set((x.tilt[0]+x.tumble[0]*M)*R,(x.tilt[1]+x.tumble[1]*M)*R,(x.tilt[2]+x.tumble[2]*M)*R),h.setFromEuler(u),y.quaternion.copy(f.quaternion).multiply(h),y.scale.setScalar(x.scale),w.uniforms.uOpacity.value=oh(T/.08)*(1-Oc(.9,1,M)),w.uniforms.uFlat.value=0,E&&S>0){f.getWorldDirection(l),c.copy(f.position).addScaledVector(l,e.coverDist),y.position.lerp(c,S);const D=e.coverDist*Math.tan(f.fov*Math.PI/360),U=Math.hypot(D,D*f.aspect)*e.overscan/y.userData.minSupport,k=x.scale+(U-x.scale)*S;y.scale.set(k,k,x.scale+(U*.02-x.scale)*S),w.uniforms.uOpacity.value=1,w.uniforms.uFlat.value=Oc(.55,1,S)}}}}}function xl(r,e,t=r){const n=r==null?void 0:r.querySelector(".stage-shards");if(!n)return{update(){},setMaxPixelRatio(){}};t!==r&&t.prepend(n);const i=new Th({canvas:n,alpha:!0,antialias:!0,powerPreference:"low-power"});i.setClearColor(0,0);const s=Math.min(window.devicePixelRatio,2);i.setPixelRatio(s);const o=new Ah,a=new Bt(e.fov,1,.1,100),l=()=>new Ce().setHex(parseInt(e.color.slice(1),16),Ht),c=new N,u=e.shards.map((v,y)=>{const x=Lg(Pg(v.seed)),E=new Zt({vertexShader:u_,fragmentShader:h_,uniforms:{uColor:{value:l()},uOpacity:{value:1},uFlat:{value:0},uContrast:{value:e.contrast}},transparent:!0,depthTest:!1,depthWrite:!1}),b=new Ct(x,E);b.frustumCulled=!1,o.add(b);let T=0;const w=x.attributes.position;for(let M=0;M<w.count;M++)T=Math.max(T,c.fromBufferAttribute(w,M).length());return{mesh:b,sh:v,r:T,phase:y*1.7+.4}});let h=0,d=0,f=!1,_=0;const g=v=>Math.max(0,Math.min(1,v)),m=v=>1-Math.pow(1-v,4),p=()=>{const v=t.clientWidth,y=t.clientHeight;v===h&&y===d||(h=v,d=y,i.setSize(h,d,!1),a.aspect=h/Math.max(d,1),a.updateProjectionMatrix())};return{setMaxPixelRatio(v){i.setPixelRatio(Math.min(s,v))},update(v,y){const x=r.style.visibility==="visible";if(x&&!f&&(_=v),f=x,!x||(p(),!h||!d))return;const E=v-_,b=e.enter,T=b.blur*(1-m(g(E/b.duration)));n.style.filter=T>.05?`blur(${T.toFixed(1)}px)`:"none";const w=Math.tan(a.fov*Math.PI/360),M=e.refViewport?window.innerHeight/d:1;for(let S=0;S<u.length;S++){const R=u[S],D=R.sh.keep?1:m(g((E-S*b.stagger)/b.duration));R.mesh.material.uniforms.uOpacity.value=D;const P=R.sh.depth*(1+b.depthMul*(1-D)),U=P*w,k=U*a.aspect,z=e.parallax*(e.refDepth/P),X=Math.sin(v*2*Math.PI/R.sh.bobPeriod+R.phase)*R.sh.bobAmp,W=R.sh.x+y.yaw*z,te=(R.sh.y+X)*M-y.pitch*z;R.mesh.position.set((W-.5)*2*k,(.5-te)*2*U,-P),R.mesh.scale.setScalar(R.sh.size*M*R.sh.depth*w/R.r),R.mesh.rotation.set(R.sh.rot[0]+v*R.sh.tumble[0],R.sh.rot[1]+v*R.sh.tumble[1],R.sh.rot[2]+v*R.sh.tumble[2])}i.render(o,a)}}}const pw=r=>r<.5?2*r*r:1-Math.pow(-2*r+2,2)/2,mw=r=>r<.5?Math.sqrt(r/2):1-Math.sqrt((1-r)/2);function _w(r){const e=[...r.checkpoints].sort((m,p)=>m.px-p.px);let t=0,n=null,i=-1e9;const s=r.freeZones||(r.freeZone?[r.freeZone]:[]),o=m=>s.find(p=>p.enabled()&&m>=p.from-1&&m<=p.to+1)||null;let a=-1e9,l=-1e9,c=!1,u=!0,h=0,d=0;const f=(m,p)=>{if(p>0){for(const v of e)if(v.px>m+1&&!(v.skip&&v.skip()))return v.px}else for(let v=e.length-1;v>=0;v--)if(e[v].px<m-1&&!(e[v].skip&&e[v].skip()))return e[v].px;return null},_=(m,p,v)=>{const y=Math.max(m,p),x=e.find(w=>w.px>=y-1),E=x&&x.speed||r.speed,b=x&&x.speed?1/0:r.maxDur,T=Math.min(b,Math.max(r.minDur,Math.abs(p-m)/E))*1e3;n={from:m,to:p,start:v,dur:T,dir:Math.sign(p-m)},r.onRide&&r.onRide(m,p)},g=m=>{if(!n)return t;const p=Math.min(1,(m-n.start)/n.dur);return n.from+(n.to-n.from)*pw(p)};return{scrub(m,p=performance.now()){n&&n.settle&&(t=g(p),n=null);const v=n?null:o(t);if(!v)return!1;const y=Math.abs(m);d=y>=8&&y>=h?d+1:0;const x=p-a>v.gestureGapMs||y>h*1.3+2||d>=3;if(a=p,h=y,x&&(c=!1),p-i<r.cooldownMs)return!0;const E=t+m*v.gain();return E<v.from||E>v.to?(E<v.from?t<=v.from+1:t>=v.to-1)&&!c?(u=!0,this.trigger(Math.sign(m),p)||!0):(t=Math.min(v.to,Math.max(v.from,E)),c=!0,l=p,u=!1,!0):(t=E,l=p,u=!1,!0)},trigger(m,p=performance.now()){if(n){if(m===n.dir)return!1;const y=g(p),x=f(y,m);return x===null?!1:(_(y,x,p),!0)}if(p-i<r.cooldownMs)return!1;const v=f(t,m);return v===null?!1:(_(t,v,p),!0)},rideTo(m,p=performance.now()){_(g(p),m,p)},etaTo(m,p=performance.now()){if(!n)return null;const v=n.to-n.from;if(Math.abs(v)<1)return null;const y=(m-n.from)/v;if(y>=1)return null;if(y<=0)return 0;const x=mw(y);return Math.max(0,(n.start+n.dur*x-p)/1e3)},set(m){n=null,t=m},update(m=performance.now()){const p=!n&&!u?o(t):null;if(p&&m-l>p.settleMs){u=!0;const v=p.settlePoints(),y=v.length?v.reduce((x,E)=>Math.abs(E-t)<Math.abs(x-t)?E:x):t;if(Math.abs(y-t)>1){const x=Math.max(.35,Math.min(.9,Math.abs(y-t)/r.speed))*1e3;n={from:t,to:y,start:m,dur:x,dir:Math.sign(y-t),settle:!0}}}return n&&(t=g(m),m-n.start>=n.dur&&(t=n.to,n.settle||(i=m),n=null)),t},get riding(){return n!==null},get rideDir(){return n?n.dir:0},get rideTarget(){return n?n.to:t},get checkpoints(){return e}}}function gw(r,e){const n=[...document.getElementById("site-nav").querySelectorAll(".site-nav__item")];n.forEach((s,o)=>{s.addEventListener("click",()=>e(r[o].px))});let i=-1;return{update(s){let o=0;for(let a=0;a<r.length;a++)s>=r[a].px-200&&(o=a);o!==i&&(i=o,n.forEach((a,l)=>a.classList.toggle("is-active",l===o)))}}}Oe.registerPlugin(An);const vw=An.create("navIris","0.65,0,0.35,1");function Ll(r,e){const t={r:165},n=()=>{const i=t.r,s=`radial-gradient(circle at 50% 50%, transparent ${(i-18).toFixed(2)}%, rgba(0,0,0,0.5) ${(i-9).toFixed(2)}%, #000 ${i.toFixed(2)}%)`;r.style.webkitMaskImage=s,r.style.maskImage=s};return i=>{nn||Oe.to(t,{r:i?0:165,duration:e?0:1,ease:vw,overwrite:!0,onUpdate:n})}}const Ts=r=>{r&&(document.activeElement===r&&r.blur(),r.focus({preventScroll:!0,focusVisible:!1}))},xw=(r,e)=>{r.textContent="";for(const t of e){const n=document.createElement("span");n.className="nav-char-wrap",n.setAttribute("aria-hidden","true");const i=document.createElement("span");i.className="nav-char",i.textContent=t===" "?" ":t,n.appendChild(i),r.appendChild(n)}};function yw(r,e,t,{burgerGuard:n}={}){const i=document.getElementById("nav-overlay"),s=document.getElementById("nav-overlay-list"),o=document.getElementById("site-burger"),a=i.querySelector(".nav-overlay__close"),l=document.getElementById("nav-view-menu"),c=document.getElementById("nav-view-faq"),u=i.querySelector("[data-nav-faq]"),h=i.querySelector(".nav-faq__back"),d=[...i.querySelectorAll(".nav-faq__q")],f=[...i.querySelectorAll(".nav-overlay__logo, .nav-overlay__close")],_=[...i.querySelectorAll(".nav-overlay__aside .nav-rise, .nav-overlay__foot .nav-rise")],g=[...c.querySelectorAll(".nav-rise")],m=window.matchMedia("(prefers-reduced-motion: reduce)").matches;let p=!1,v="menu";e.forEach((U,k)=>{const z=document.createElement("li");z.className="nav-overlay__row";const X=document.createElement("button");X.type="button",X.className="nav-overlay__item";const W=document.createElement("span");W.className="nav-overlay__label",W.setAttribute("aria-label",U),xw(W,U);const te=document.createElement("span");te.className="nav-overlay__arrow",te.setAttribute("aria-hidden","true"),te.textContent="↗",W.appendChild(te),X.appendChild(W),X.addEventListener("click",()=>{P(!1),t(r[k].px)}),z.appendChild(X),s.appendChild(z)});const y=()=>l.querySelectorAll(".nav-char"),x=U=>(m&&U.progress(1),U),E=Ll(i,m),b=()=>d.forEach(U=>U.setAttribute("aria-expanded","false")),T=i.querySelector(".nav-overlay__frame"),w=i.querySelector(".nav-overlay__body"),M=U=>{v=U,l.hidden=U!=="menu",c.hidden=U!=="faq",T.scrollTop=0,w.scrollTop=0,U==="faq"?u.setAttribute("aria-current","true"):u.removeAttribute("aria-current")},S=()=>{v!=="faq"&&x(Oe.timeline({defaults:{overwrite:"auto"}}).to(y(),{yPercent:-40,autoAlpha:0,duration:.32,ease:"power2.in",stagger:{each:.006,from:"end"}}).add(()=>{b(),M("faq"),Ts(h)}).fromTo(g,{y:24,autoAlpha:0},{y:0,autoAlpha:1,duration:.7,ease:"power3.out",stagger:.06}))},R=()=>{v!=="menu"&&x(Oe.timeline({defaults:{overwrite:"auto"}}).to(g,{y:-12,autoAlpha:0,duration:.28,ease:"power2.in",stagger:{each:.03,from:"end"}}).add(()=>{M("menu"),Ts(u)}).fromTo(y(),{yPercent:110,autoAlpha:0},{yPercent:0,autoAlpha:1,duration:.8,ease:"power3.out",stagger:{each:.012,from:"start"}}))};u.addEventListener("click",S),h.addEventListener("click",R),d.forEach(U=>U.addEventListener("click",()=>{const k=U.getAttribute("aria-expanded")==="true";b(),U.setAttribute("aria-expanded",String(!k))}));let D=null;function P(U){if(U!==p)if(p=U,i.classList.toggle("is-open",p),i.setAttribute("aria-hidden",String(!p)),i.inert=!p,o.classList.toggle("is-open",p),o.setAttribute("aria-label",Jt(p?"menu.close":"menu.open")),o.setAttribute("aria-expanded",String(p)),document.body.classList.toggle("nav-open",p),clearTimeout(D),E(p),p)M("menu"),b(),Oe.set(g,{clearProps:"all"}),x(Oe.timeline({defaults:{overwrite:"auto"}}).fromTo(f,{y:-8,autoAlpha:0},{y:0,autoAlpha:1,duration:.7,ease:"power3.out",stagger:.06},.3).fromTo(y(),{yPercent:110,autoAlpha:0},{yPercent:0,autoAlpha:1,duration:.9,ease:"power3.out",stagger:{each:.018,from:"start"}},.4).fromTo(_,{y:24,autoAlpha:0},{y:0,autoAlpha:1,duration:.85,ease:"power3.out",stagger:.08},.9));else{const k=v==="faq"?g:[...y()];x(Oe.timeline({defaults:{overwrite:"auto"}}).to([...k,..._,...f],{y:(z,X)=>X.classList.contains("nav-char")?0:-12,yPercent:(z,X)=>X.classList.contains("nav-char")?-40:0,autoAlpha:0,duration:.38,ease:"power2.in",stagger:{each:.006,from:"end"}},0)),D=setTimeout(()=>{p||M("menu")},1e3),Ts(o)}}return i.inert=!0,o.addEventListener("click",()=>{n!=null&&n()||P(!p)}),a.addEventListener("click",()=>P(!1)),window.addEventListener("keydown",U=>{U.key==="Escape"&&P(!1)}),{isOpen:()=>p,close:()=>P(!1)}}const Ua={en:"https://cal.com/vikas-mohan-vhev2c/follow-the-rabbit",de:""},Sw=15e3;function Mw(r){let e;try{e=new URL(r)}catch{return null}if(e.protocol!=="https:")return null;const t=e.hostname.replace(/^www\./,"");if(/^app\.cal\.(com|eu)$/.test(t))return null;const n=e.pathname.replace(/^\/+|\/+$/g,"");if(!n)return null;const i=/^cal\.(com|eu)$/.test(t)?`https://app.${t}`:e.origin;return{href:e.href,calLink:n,origin:i,script:`${i}/embed/embed.js`}}function bw(r){(function(e,t,n){const i=function(o,a){o.q.push(a)},s=e.document;e.Cal=e.Cal||function(){const o=e.Cal,a=arguments;if(o.loaded||(o.ns={},o.q=o.q||[],s.head.appendChild(s.createElement("script")).src=t,o.loaded=!0),a[0]===n){const l=function(){i(l,arguments)},c=a[1];l.q=l.q||[],typeof c=="string"?(o.ns[c]=o.ns[c]||l,i(o.ns[c],a),i(o,["initNamespace",c])):i(o,a);return}i(o,a)}})(window,r,"init")}const Ew={theme:"dark",layout:"month_view",hideEventTypeDetails:!0,showTimezoneWhenEventDetailsHidden:!0,styles:{body:{background:"transparent"}},cssVarsPerTheme:{light:{},dark:{"cal-brand":"#ecff3e","cal-brand-emphasis":"#f3ff8a","cal-brand-text":"#08090d","cal-bg":"#000000","cal-bg-emphasis":"#1c1d22","cal-bg-subtle":"#121318","cal-bg-muted":"#0c0d11","cal-text":"#f3f3ee","cal-text-emphasis":"#f3f3ee","cal-text-subtle":"#a9aaa5","cal-text-muted":"#6f706c","cal-border":"#2a2b30","cal-border-subtle":"#1f2025","cal-border-booker":"transparent"}}};function Tw({el:r,status:e,ns:t,onState:n}){const i=Mw(Ua[Co]||Ua.en);!i&&(Ua[Co]||Ua.en)&&console.warn("[calembed] CAL_EVENT_URL ist kein öffentlicher Cal.com-Event-Link (https://cal.com/<user>/<event>)");let s="idle",o=null;const a=c=>{if(s=c,n==null||n(c),e.textContent="",c==="loading"&&(e.textContent=Jt("book.loading")),c==="failed"){const u=document.createElement("span");if(u.textContent=Jt("book.failed")+" ",e.appendChild(u),i){const h=document.createElement("a");h.className="nav-info__link",h.href=i.href,h.target="_blank",h.rel="noopener",h.textContent=Jt("book.direct"),e.appendChild(h)}}c==="missing"&&(e.textContent=Jt("book.missing"))};return{load:()=>{if(s!=="idle")return;if(!i){a("missing");return}a("loading"),bw(i.script);const c=document.querySelector(`script[src="${i.script}"]`);c==null||c.addEventListener("error",()=>a("failed"));const u=window.Cal;u("init",t,{origin:i.origin});const h=u.ns[t];h("inline",{elementOrSelector:r,calLink:i.calLink,config:{layout:"month_view",theme:"dark",useSlotsViewOnSmallScreen:"true"}}),h("ui",Ew),h("on",{action:"linkReady",callback:()=>{clearTimeout(o),a("ready")}}),h("on",{action:"linkFailed",callback:()=>{clearTimeout(o),a("failed")}}),o=setTimeout(()=>{s==="loading"&&a("failed")},Sw)},event:i,get state(){return s}}}const Aw="ftrDiscovery";function ww({navOverlay:r}){const e=document.getElementById("book-overlay"),t=[...document.querySelectorAll("[data-book-open]")];let n=t[0];const i=document.getElementById("site-burger"),s=e.querySelector(".book-overlay__close"),o=document.getElementById("book-cal"),a=e.querySelector(".book-overlay__status"),l=e.querySelectorAll(".book-guard"),c=[...e.querySelectorAll(".nav-overlay__logo, .book-overlay__close")],u=[...e.querySelectorAll(".book-rise")],h=window.matchMedia("(prefers-reduced-motion: reduce)").matches,d=Ll(e,h),f=E=>(h&&E.progress(1),E),_=Tw({el:o,status:a,ns:Aw,onState:E=>{e.dataset.cal=E}});let g=!1,m=[];const p=()=>{m=[...document.body.children].filter(E=>E!==e&&E!==i&&!E.inert),m.forEach(E=>{E.inert=!0})},v=()=>{m.forEach(E=>{E.inert=!1}),m=[]},y=()=>[...e.querySelectorAll("button, a[href], iframe")].filter(E=>E.offsetParent!==null);l[0].addEventListener("focus",()=>{var b;const E=y();(b=E[E.length-1])==null||b.focus()}),l[1].addEventListener("focus",()=>{var E;(E=y()[0])==null||E.focus()});function x(E,b=!1){if(E!==g)if(g=E,g&&r.isOpen()&&r.close(),e.classList.toggle("is-open",g),e.setAttribute("aria-hidden",String(!g)),e.inert=!g,t.forEach(T=>T.setAttribute("aria-expanded",String(g&&T===n))),i.classList.toggle("is-open",g),i.setAttribute("aria-label",Jt(g?"book.close":"menu.open")),i.setAttribute("aria-expanded",String(g)),document.body.classList.toggle("book-open",g),d(g),g)p(),_.load(),f(Oe.timeline({defaults:{overwrite:"auto"}}).fromTo(c,{y:-8,opacity:0},{y:0,opacity:1,duration:.7,ease:"power3.out",stagger:.06},.3).fromTo(u,{y:24,opacity:0},{y:0,opacity:1,duration:.85,ease:"power3.out",stagger:.08},.4)),e.scrollTop=0,e.querySelector(".nav-overlay__frame").scrollTop=0,s.focus({preventScroll:!0,focusVisible:!b});else{v(),f(Oe.timeline({defaults:{overwrite:"auto"}}).to([...u,...c],{y:-12,opacity:0,duration:.38,ease:"power2.in",stagger:{each:.03,from:"end"}},0));const T=n!=null&&n.closest(".nav-overlay")?t[0]:n;Ts(T)}}return e.inert=!0,t.forEach(E=>E.addEventListener("click",b=>{n=E,x(!0,b.detail>0)})),s.addEventListener("click",()=>x(!1)),window.addEventListener("keydown",E=>{E.key==="Escape"&&g&&x(!1)}),e.addEventListener("pointerover",E=>{if(!g||o.contains(E.target))return;const b=document.activeElement;(b==null?void 0:b.tagName)==="IFRAME"&&o.contains(b)&&s.focus({preventScroll:!0,focusVisible:!1})}),{isOpen:()=>g,close:()=>x(!1),open:(E,b=!1)=>{n=E||t[0],x(!0,b)},burgerGuard:()=>g?(x(!1),!0):!1}}function Rw({navOverlay:r}){const e=document.getElementById("legal-overlay"),t=[...document.querySelectorAll("[data-legal-open]")];let n=t[0];const i=document.getElementById("site-burger"),s=e.querySelector(".nav-overlay__frame"),o=e.querySelector(".legal-overlay__close"),a=e.querySelectorAll(".book-guard"),l=[...e.querySelectorAll(".nav-overlay__logo, .legal-overlay__close")],c=[...e.querySelectorAll("[data-legal-doc]")],u=window.matchMedia("(prefers-reduced-motion: reduce)").matches,h=Ll(e,u),d=b=>(u&&b.progress(1),b);let f=!1,_=[],g=c[0];const m=b=>{c.forEach(T=>{T.hidden=T.dataset.legalDoc!==b}),g=c.find(T=>!T.hidden)||c[0],e.setAttribute("aria-labelledby",`legal-title-${g.dataset.legalDoc}`)},p=()=>[...g.querySelectorAll(".legal-rise")],v=()=>{_=[...document.body.children].filter(b=>b!==e&&b!==i&&!b.inert),_.forEach(b=>{b.inert=!0})},y=()=>{_.forEach(b=>{b.inert=!1}),_=[]},x=()=>[...e.querySelectorAll("button, a[href]")].filter(b=>b.offsetParent!==null);a[0].addEventListener("focus",()=>{var T;const b=x();(T=b[b.length-1])==null||T.focus()}),a[1].addEventListener("focus",()=>{var b;(b=x()[0])==null||b.focus()});function E(b,T=!1){b!==f&&(f=b,f&&r.isOpen()&&r.close(),e.classList.toggle("is-open",f),e.setAttribute("aria-hidden",String(!f)),e.inert=!f,t.forEach(w=>w.setAttribute("aria-expanded",String(f&&w===n))),i.classList.toggle("is-open",f),i.setAttribute("aria-label",Jt(f?"legal.close":"menu.open")),i.setAttribute("aria-expanded",String(f)),document.body.classList.toggle("legal-open",f),h(f),f?(v(),d(Oe.timeline({defaults:{overwrite:"auto"}}).fromTo(l,{y:-8,opacity:0},{y:0,opacity:1,duration:.7,ease:"power3.out",stagger:.06},.3).fromTo(p(),{y:24,opacity:0},{y:0,opacity:1,duration:.85,ease:"power3.out",stagger:.08},.4)),e.scrollTop=0,s.scrollTop=0,o.focus({preventScroll:!0,focusVisible:!T})):(y(),d(Oe.timeline({defaults:{overwrite:"auto"}}).to([...p(),...l],{y:-12,opacity:0,duration:.38,ease:"power2.in",stagger:{each:.03,from:"end"}},0)),Ts(n!=null&&n.closest(".nav-overlay")?i:n)))}return e.inert=!0,t.forEach(b=>b.addEventListener("click",T=>{n=b,m(b.dataset.legalOpen),E(!0,T.detail>0)})),o.addEventListener("click",()=>E(!1)),window.addEventListener("keydown",b=>{b.key==="Escape"&&f&&E(!1)}),{isOpen:()=>f,close:()=>E(!1),burgerGuard:()=>f?(E(!1),!0):!1}}const zp=.22,Cw=2,Pw=.005,Hp=1,Lw='a, button, [role="button"], input, textarea, select, label, .site-burger';function Iw({audio:r,onToggle:e}){const t=document.createElement("div");t.className="sound-cursor",t.setAttribute("aria-hidden","true"),t.innerHTML=`<svg class="sound-cursor__icon" viewBox="0 0 10 10" width="20" height="20" fill="none">
    <polyline points="1.00,5.11 2.14,4.90 3.29,4.74 4.43,4.71 5.57,4.82 6.71,5.02 7.86,5.21 9.00,5.30" stroke="currentColor" stroke-width="1" stroke-linecap="round" stroke-linejoin="round" />
  </svg><span class="sound-cursor__label"></span>`,document.body.appendChild(t);const n=t.querySelector(".sound-cursor__label"),i=t.querySelector("polyline"),s=m=>{let p="";for(let v=0;v<8;v++){const y=1+v*8/7,x=.45+.55*Math.sin(Math.PI*v/7),E=5-Cw*x*Math.sin(m*Pw+v*.95);p+=`${v?" ":""}${y.toFixed(2)},${E.toFixed(2)}`}i.setAttribute("points",p)},o={x:0,y:0},a={x:0,y:0};let l=!1,c=!1,u=!1,h=!1,d=null,f=!1;const _=m=>m instanceof Element&&m.closest(Lw)!==null;window.addEventListener("mousemove",m=>{o.x=m.clientX,o.y=m.clientY,l||(a.x=m.clientX,a.y=m.clientY,l=!0),c=_(m.target)}),window.addEventListener("click",async m=>{f||!u||_(m.target)||(await r.toggle(),e==null||e())});const g=()=>{d!==r.enabled&&(d=r.enabled,t.classList.toggle("is-on",d),n.textContent=Jt(d?"sound.cursor.off":"sound.cursor.on"))};return g(),{update({curtainUp:m,scrollPx:p,rideTarget:v,blocked:y}){const x=p<Hp&&v<Hp;!f&&(r.enabled||!(m||x))&&(f=!0),u=!f&&!y&&(m||x);const E=l&&u&&!c;E!==h&&(h=E,t.classList.toggle("is-visible",E)),!(!l||f)&&(g(),a.x+=(o.x-a.x)*zp,a.y+=(o.y-a.y)*zp,t.style.transform=`translate3d(${a.x.toFixed(1)}px, ${a.y.toFixed(1)}px, 0) translate(-50%, -50%)`,h&&s(performance.now()))}}}const Dw=12;function Nw({logo:r,footer:e,blocks:t}){var s;const n=document.documentElement.style,i=()=>{if(nn){n.removeProperty("--stage-top");return}const o=r.getBoundingClientRect().bottom,a=e.getBoundingClientRect().top,l=Math.max(0,...t.map(u=>u())),c=Math.max(o+Dw,o+(a-o-l)/2);n.setProperty("--stage-top",`${Math.round(c)}px`)};return i(),window.addEventListener("resize",i),(s=document.fonts)==null||s.ready.then(i),{update:i}}const co=[{dpr:1/0,passes:3},{dpr:1/0,passes:2},{dpr:1/0,passes:1}],Uw=3,Fw=2,Ow=30,Bw=3;function kw({baseDpr:r,onChange:e}){const t=new URLSearchParams(window.location.search),n=t.has("q")?Math.max(0,Math.min(co.length-1,parseInt(t.get("q"),10)||0)):null;let i=0,s=null;const o=m=>({dpr:Math.min(r,co[m].dpr),cap:co[m].dpr,passes:co[m].passes}),a=()=>{const m=o(i);s&&m.dpr===s.dpr&&m.passes===s.passes||(s=m,e(m))},l=()=>{const m=o(i);for(let p=i+1;p<co.length;p++){const v=o(p);if(v.dpr!==m.dpr||v.passes!==m.passes){i=p,a();return}}};n!==null&&(i=n),a();let c=-1,u=0,h=0,d=0,f=-1;const _=()=>{c=-1,u=0,f=-1};document.addEventListener("visibilitychange",_);const g=t.has("perf")?zw():null;return{tick(m){if(f>=0&&m-f>1&&_(),f=m,m<Uw||document.hidden)return;if(c<0){c=m,u=0;return}u++;const p=m-c;p<Fw||(d=u/p,c=m,u=0,n===null&&(h=d<Ow?h+1:0,h>=Bw&&(h=0,l())),g&&(g.textContent=`${d.toFixed(0)} fps · Stufe ${i}${n!==null?" (fix)":""} · DPR ${s.dpr} · Passes ${s.passes}`))},get tier(){return i},get fps(){return d}}}function zw(){const r=document.createElement("div");return r.style.cssText="position:fixed;left:8px;bottom:40px;z-index:2147483647;padding:4px 8px;background:rgba(0,0,0,.75);color:#ecff3e;font:12px/1.3 ui-monospace,Menlo,monospace;pointer-events:none",r.textContent="messe …",document.body.appendChild(r),r}let _n=null;function Dg(){var o,a;if(_n)return;(o=document.getElementById("curtain"))==null||o.remove(),_n=document.createElement("div"),_n.className="intro-curtain",_n.setAttribute("role","alert");const r=document.createElement("div");r.className="intro-curtain__content";const e=document.createElement("h2");e.className="intro-curtain__line",e.textContent=Jt("gl.line");const t=document.createElement("p");t.className="intro-curtain__note",t.textContent=Jt("gl.note");const n=document.createElement("button");n.type="button",n.className="intro-curtain__reload",n.textContent=Jt("gl.reload"),n.addEventListener("click",()=>window.location.reload()),r.append(e,t,n);const i=document.createElement("img");i.className="intro-curtain__logo",i.src="/ftr_logo.svg",i.alt="",_n.append(r,i),document.body.appendChild(_n),(((a=document.fonts)==null?void 0:a.ready)??Promise.resolve()).then(()=>_n==null?void 0:_n.classList.add("is-ready"))}function Hw(){_n==null||_n.remove(),_n=null}const Vp=15750,Gp=16500,Er=17400,as=18900,Vw=18150,Fa=19400,Wp=120,Gw=16,Oa=35,Ww=180,Xp=5,Xw=40,qp=200,qw=130,Yw=360,ss=nn,$w=.07,Ng=r=>Math.max(0,Math.min(1,r)),Zw=(r,e,t)=>{const n=Ng((t-r)/(e-r));return n*n*(3-2*n)};function Kw(){const r=document.getElementById("team"),e=document.getElementById("team-stack"),t=r.querySelector(".team__intro"),n=[...r.querySelectorAll(".team__row")],i=n[0],s=r.querySelector(".team__rail"),o=r.querySelector(".team__intro-line--a"),a=r.querySelector(".team__intro-line--b"),l=r.querySelector(".team__intro-lede");Ye(t.querySelector(".eyebrow"),{baseMs:0,stepMs:Oa,perWord:!1}),Ye(o,{baseMs:0,stepMs:Oa,perWord:ss}),Ye(a,{baseMs:Ww,stepMs:Oa,perWord:ss}),Ye(l,{baseMs:Xw,stepMs:Xp,perWord:!0}),n.forEach(b=>{b.querySelectorAll(".team__photo").forEach((T,w)=>{T.style.setProperty("--d",`${w*qp}ms`)}),b.querySelectorAll(".team__info").forEach((T,w)=>{const M=w*qp+qw;T.style.setProperty("--link-base",`${M+Yw}ms`),Ye(T.querySelector(".team__kicker"),{baseMs:M,stepMs:10,perWord:!0}),Ye(T.querySelector(".team__title"),{baseMs:M+90,stepMs:Oa,perWord:!0}),Ye(T.querySelector(".team__desc"),{baseMs:M+180,stepMs:Xp,perWord:!0})})});let c=0,u=0,h=!1,d=0,f=0;const _=()=>{if(d=Math.max(0,i.offsetWidth-window.innerWidth),c=0,n[1]&&c+n[0].offsetTop-n[1].offsetTop,ss){const b=Math.max(Gw,(window.innerHeight-s.offsetHeight)/2),T=Math.max(0,e.offsetTop+s.offsetTop-b),w=Math.max(0,e.offsetTop+e.scrollHeight-window.innerHeight);u=Math.max(T,w)}};_(),window.addEventListener("resize",_),document.fonts&&document.fonts.ready&&document.fonts.ready.then(_),window.ResizeObserver&&new ResizeObserver(_).observe(e);const g=(b,T,w)=>{let M="below";return S=>{M==="below"&&S>T?(M="in",b.classList.add("is-in")):M==="in"&&S>w?(M="above",b.classList.add("is-above")):M==="in"&&S<T-Wp?(M="below",b.classList.remove("is-in")):M==="above"&&S<w-Wp&&(M="in",b.classList.remove("is-above"))}},m=g(t,Vp,Fa),p=g(n[0],Gp,Fa),v=n[1]?g(n[1],ss?Gp:Vw,Fa):()=>{},y=as-Er;return{freeZone:{from:Er,to:as,enabled:()=>!ss,gain:()=>d>0?y/d:1,settlePoints:()=>{const b=[...i.querySelectorAll(".team__member")],T=b.length>1?b[1].offsetLeft-b[0].offsetLeft:0,w=[];if(T>0&&d>0)for(let M=0;M<d*.9;M+=T)w.push(Er+M/d*y);return w.push(as),w},gestureGapMs:180,settleMs:260},update(b){if(m(b),p(b),v(b),ss){const w=b>Vp&&b<Fa;w!==h&&(h=w,s.style.pointerEvents=w?"auto":"");const M=Zw(Er,as,b);e.style.transform=`translate3d(0, ${(-u*M).toFixed(1)}px, 0)`;return}const T=Ng((b-Er)/(as-Er));f+=(-T*d-f)*$w,i.style.transform=`translate3d(${f.toFixed(1)}px, 0, 0)`}}}const jw=(r,e,t)=>{const n=Math.max(0,Math.min(1,(t-r)/(e-r)));return n*n*(3-2*n)},Yp=19700,$p=120,Jw=19900,sd=20300,Ug=21400,Qw=24,Zp=22200,Bc=35,eR=180,tR=5,nR=40,ls=nn;function iR(){var u;const r=document.getElementById("lab"),e=r.querySelector(".lab__flow"),t=r.querySelector(".lab__inner"),n=r.querySelector(".lab__text"),i=r.querySelector(".lab__board");Ye(r.querySelector(".eyebrow"),{baseMs:0,stepMs:Bc,perWord:!1}),Ye(r.querySelector(".lab__line--a"),{baseMs:0,stepMs:Bc,perWord:ls}),r.querySelectorAll(".lab__line--b").forEach((h,d)=>Ye(h,{baseMs:eR*(d+1),stepMs:Bc,perWord:ls})),Ye(r.querySelector(".lab__lede"),{baseMs:nR,stepMs:tR,perWord:!0});let s="below",o=!1,a=!1,l=0;const c=()=>{if(ls){l=Math.max(0,t.offsetTop+t.offsetHeight-window.innerHeight+Qw);return}const h=i.offsetHeight,d=Math.max(h,n.offsetHeight);r.style.setProperty("--lab-inner-top",`${Math.round((window.innerHeight-d)/2)}px`),r.style.setProperty("--lab-text-y",`${Math.round(Math.max(0,(h-n.offsetHeight)/2))}px`)};return c(),window.addEventListener("resize",c),(u=document.fonts)==null||u.ready.then(c),window.ResizeObserver&&ls&&new ResizeObserver(c).observe(t),{passes:()=>l>0,update(h){s==="below"&&h>Yp?(s="in",r.classList.add("lab--in")):s==="in"&&h<Yp-$p&&(s="below",r.classList.remove("lab--in"));const d=h>Jw;if(d!==o&&(o=d,r.classList.toggle("lab--rows-in",d)),!a&&h>Zp?(a=!0,r.classList.add("lab--above")):a&&h<Zp-$p&&(a=!1,r.classList.remove("lab--above")),i.style.pointerEvents=o&&!a?"auto":"",ls){const f=jw(sd,Ug,h);e.style.transform=`translate3d(0, ${(-l*f).toFixed(1)}px, 0)`}}}}const rR=(r,e,t)=>{const n=Math.max(0,Math.min(1,(t-r)/(e-r)));return n*n*(3-2*n)},Kp=22400,jp=120,sR=22600,od=23e3,Fg=24100,oR=24,Jp=24900,kc=35,aR=180,lR=5,cR=40,cs=nn;function uR(){var u;const r=document.getElementById("usecases"),e=r.querySelector(".usecases__flow"),t=r.querySelector(".usecases__inner"),n=r.querySelector(".usecases__text"),i=r.querySelector(".usecases__board");Ye(r.querySelector(".eyebrow"),{baseMs:0,stepMs:kc,perWord:!1}),Ye(r.querySelector(".usecases__line--a"),{baseMs:0,stepMs:kc,perWord:cs}),Ye(r.querySelector(".usecases__line--b"),{baseMs:aR,stepMs:kc,perWord:cs}),Ye(r.querySelector(".usecases__lede"),{baseMs:cR,stepMs:lR,perWord:!0});let s="below",o=!1,a=!1,l=0;const c=()=>{if(cs){l=Math.max(0,t.offsetTop+t.offsetHeight-window.innerHeight+oR);return}const h=Math.max(i.offsetHeight,n.offsetHeight);r.style.setProperty("--uc-inner-top",`${Math.round((window.innerHeight-h)/2)}px`),r.style.setProperty("--uc-text-y",`${Math.round(Math.max(0,(i.offsetHeight-n.offsetHeight)/2))}px`)};return c(),window.addEventListener("resize",c),(u=document.fonts)==null||u.ready.then(c),window.ResizeObserver&&cs&&new ResizeObserver(c).observe(t),{passes:()=>l>0,update(h){s==="below"&&h>Kp?(s="in",r.classList.add("usecases--in")):s==="in"&&h<Kp-jp&&(s="below",r.classList.remove("usecases--in"));const d=h>sR;if(d!==o&&(o=d,r.classList.toggle("usecases--rows-in",d)),!a&&h>Jp?(a=!0,r.classList.add("usecases--above")):a&&h<Jp-jp&&(a=!1,r.classList.remove("usecases--above")),i.style.pointerEvents=o&&!a?"auto":"",cs){const f=rR(od,Fg,h);e.style.transform=`translate3d(0, ${(-l*f).toFixed(1)}px, 0)`}}}}const hR=35,Og="#use-cases/",Bg=(r,e)=>{if(!e.startsWith(r))return null;try{return decodeURIComponent(e.slice(r.length))}catch{return null}},kg=(r=window.location.hash)=>Bg(Og,r),dR=r=>r.replace(/[A-Z]/g,e=>`-${e.toLowerCase()}`);function zg({navOverlay:r,booking:e,rootId:t="sector-overlay",openAttr:n="sectorOpen",hashPrefix:i=Og,bodyClass:s="sector-open",closeKey:o="sector.close"}){var ae;const a=document.getElementById(t),l=q=>i+encodeURIComponent(q),c=[...document.querySelectorAll(`[data-${dR(n)}]`)];let u=c[0];const h=document.getElementById("site-burger"),d=a.querySelector(".nav-overlay__frame"),f=a.querySelector(".sector-overlay__close"),_=a.querySelectorAll(".book-guard"),g=[...a.querySelectorAll(".nav-overlay__logo, .sector-overlay__close")],m=[...a.querySelectorAll("[data-sector]")],p=window.matchMedia("(prefers-reduced-motion: reduce)").matches,v=Ll(a,p),y=q=>(p&&q.progress(1),q);let x=!1,E=[],b=m[0],T=[];m.forEach(q=>{q.querySelectorAll(".sector__title, .sector__cta-title").forEach(G=>Ye(G,{baseMs:0,stepMs:hR,perWord:!0}))});const w=()=>[...b.querySelectorAll(".sector__case, .sector__cta")],M=new IntersectionObserver(q=>q.forEach(G=>{G.isIntersecting&&(G.target.classList.add("is-in"),M.unobserve(G.target))}),{root:d,rootMargin:"0px 0px -12% 0px",threshold:.12}),S=()=>{b.querySelectorAll("img[data-src]").forEach(q=>{q.src=q.dataset.src,q.removeAttribute("data-src")}),b.querySelectorAll("video[data-poster]").forEach(q=>{q.poster=q.dataset.poster,q.removeAttribute("data-poster")})},R=()=>[...b.querySelectorAll("video")],D=p?null:new IntersectionObserver(q=>q.forEach(G=>{const Z=G.target;if(!x){Z.pause();return}G.isIntersecting?(!Z.src&&Z.dataset.src&&(Z.src=Z.dataset.src),Z.play().catch(()=>{})):Z.pause()}),{root:d,threshold:.4}),P=()=>{T.forEach(clearTimeout),T=[],b.classList.remove("is-out"),T.push(setTimeout(()=>b.classList.add("is-in"),250)),w().forEach(q=>M.observe(q)),S(),D&&R().forEach(q=>D.observe(q))},U=()=>{T.forEach(clearTimeout),T=[],w().forEach(q=>M.unobserve(q)),R().forEach(q=>{D==null||D.unobserve(q),q.pause()}),b.classList.remove("is-in"),b.classList.add("is-out"),T.push(setTimeout(()=>{b.classList.remove("is-out"),w().forEach(q=>q.classList.remove("is-in"))},1e3))},k=q=>{const G=m.find(Z=>Z.dataset.sector===q)||m[0];m.forEach(Z=>{Z.hidden=Z!==G}),b=G,a.setAttribute("aria-labelledby",`sector-title-${b.dataset.sector}`)},z=()=>[...b.querySelectorAll(".sector-rise")],X=q=>{const G=window.location.pathname+window.location.search+(q?l(b.dataset.sector):"");window.history.replaceState(null,"",G)},W=()=>{E=[...document.body.children].filter(q=>q!==a&&q!==h&&!q.inert),E.forEach(q=>{q.inert=!0})},te=()=>{E.forEach(q=>{q.inert=!1}),E=[]},ie=()=>[...a.querySelectorAll("button, a[href]")].filter(q=>q.offsetParent!==null);_[0].addEventListener("focus",()=>{var G;const q=ie();(G=q[q.length-1])==null||G.focus()}),_[1].addEventListener("focus",()=>{var q;(q=ie()[0])==null||q.focus()});function re(q,G=!1){q!==x&&(x=q,x&&r.isOpen()&&r.close(),a.classList.toggle("is-open",x),a.setAttribute("aria-hidden",String(!x)),a.inert=!x,c.forEach(Z=>Z.setAttribute("aria-expanded",String(x&&Z===u))),h.classList.toggle("is-open",x),h.setAttribute("aria-label",Jt(x?o:"menu.open")),h.setAttribute("aria-expanded",String(x)),document.body.classList.toggle(s,x),v(x),X(x),x?(W(),y(Oe.timeline({defaults:{overwrite:"auto"}}).fromTo(g,{y:-8,opacity:0},{y:0,opacity:1,duration:.7,ease:"power3.out",stagger:.06},.3).fromTo(z(),{y:24,opacity:0},{y:0,opacity:1,duration:.85,ease:"power3.out",stagger:.08},.4)),a.scrollTop=0,d.scrollTop=0,P(),f.focus({preventScroll:!0,focusVisible:!G})):(te(),U(),y(Oe.timeline({defaults:{overwrite:"auto"}}).to([...z(),...g],{y:-12,opacity:0,duration:.38,ease:"power2.in",stagger:{each:.03,from:"end"}},0)),Ts(u!=null&&u.closest(".nav-overlay")?h:u)))}return a.querySelectorAll("[data-sector-book]").forEach(q=>{q.addEventListener("click",G=>{re(!1),e.open(q,G.detail>0)})}),a.inert=!0,k((ae=m[0])==null?void 0:ae.dataset.sector),c.forEach(q=>q.addEventListener("click",G=>{u=q,k(q.dataset[n]),re(!0,G.detail>0)})),f.addEventListener("click",()=>re(!1)),window.addEventListener("keydown",q=>{q.key==="Escape"&&x&&re(!1)}),{isOpen:()=>x,close:()=>re(!1),current:()=>x?b.dataset.sector:null,slugFromHash:(q=window.location.hash)=>Bg(i,q),hashFor:l,open:(q,G=!0)=>{u=c.find(Z=>Z.dataset[n]===q)||c[0],k(q),re(!0,G)},burgerGuard:()=>x?(re(!1),!0):!1}}const Yo=28600,yl=nn,ad=29700,fR=yl?ad:Yo,pR=27900,Qp=27700,mR=28450,em=.94,_R=20,gR=()=>{var r;return(((r=document.querySelector(".site-footer"))==null?void 0:r.offsetHeight)||52)+_R},tm=27850,vR=120,nm=35,Hg=r=>Math.max(0,Math.min(1,r)),xR=(r,e,t)=>{const n=Hg((t-r)/(e-r));return n*n*(3-2*n)};function yR(){var o;const r=document.getElementById("cta"),e=r.querySelector(".cta__inner");let t=0;const n=()=>{yl&&(t=Math.max(0,e.offsetTop+e.offsetHeight-window.innerHeight+gR()))};n(),window.addEventListener("resize",n),(o=document.fonts)==null||o.ready.then(n),window.ResizeObserver&&new ResizeObserver(n).observe(e),Ye(r.querySelector(".eyebrow"),{baseMs:0,stepMs:nm,perWord:!1}),Ye(r.querySelector(".cta__headline"),{baseMs:0,stepMs:nm,perWord:!0});const i=r.querySelector(".cta__lede");Ye(i,{baseMs:180,stepMs:5,perWord:!0}),Po(i,i.dataset.breakAfter);let s="below";return{update(a){s==="below"&&a>tm?(s="in",r.classList.add("cta--in")):s==="in"&&a<tm-vR&&(s="below",r.classList.remove("cta--in"));const l=Hg((a-Qp)/(mR-Qp)),c=(em+(1-em)*l).toFixed(4),u=yl?-t*xR(Yo,ad,a):0;return e.style.transform=`translate3d(0, ${u.toFixed(1)}px, 0) scale(${c})`,e.style.opacity=String(l),l}}}const SR=(r,e,t)=>{const n=Math.max(0,Math.min(1,(t-r)/(e-r)));return n*n*(3-2*n)},zc=r=>Math.max(0,Math.min(1,r)),Sl=11400,Ml=12700,Hc=25800,MR=26200,bR=25800,im=26050,rm=26450,Vc=12800,sm=120,ER=13e3,Tr=13400,us=15200,Gi=nn,ah=15300,om=16100,am=ah,lm=35,TR=5,AR=40,wR=28,cm=()=>Math.round(Math.min(72,Math.max(40,window.innerHeight*.055)));function RR(){var y;const r=document.getElementById("ways"),e=r.querySelector(".ways__line--a"),t=r.querySelector(".ways__lede"),n=r.querySelector(".ways__strip"),i=[...n.querySelectorAll(".ways__card:not([hidden])")];Ye(r.querySelector(".eyebrow"),{baseMs:0,stepMs:lm,perWord:!1}),Ye(e,{baseMs:0,stepMs:lm,perWord:Gi}),Ye(t,{baseMs:AR,stepMs:TR,perWord:!0}),Gi&&Po(e,e.dataset.mobileBreak);let s="below",o=!1,a=!1,l=0;const c=r.querySelector(".ways__flow"),u=r.querySelector(".ways__text"),h=n.parentElement;let d=0;const f=()=>{if(!Gi){r.style.setProperty("--ways-text-h",`${u.offsetHeight}px`),r.style.setProperty("--ways-gap",`${cm()}px`);return}if(!c)return;const x=u.offsetTop+u.offsetHeight+wR;h.style.top=`${x}px`,d=Math.max(0,x+h.offsetHeight-window.innerHeight)};if(f(),window.addEventListener("resize",f),(y=document.fonts)==null||y.ready.then(f),window.ResizeObserver){const x=new ResizeObserver(f);x.observe(n),x.observe(u)}let _=!1;const g=us-Tr,m=60,p=()=>{const x=Math.max(0,n.scrollWidth-n.parentElement.clientWidth);return!Gi&&x<=m?0:x};return{freeZone:{from:Tr,to:us,enabled:()=>!Gi&&p()>0,gain:()=>{const x=p();return x>0?g/x:1},settlePoints:()=>{const x=p(),E=[];if(x>0&&i.length>1)for(const b of i){const T=b.offsetLeft-i[0].offsetLeft;T<x*.9&&E.push(Tr+T/x*g)}return E.push(us),E},gestureGapMs:180,settleMs:260},groupHeight:()=>u.offsetHeight+cm()+Math.max(0,...i.map(x=>x.offsetHeight)),scrubs:()=>Gi||p()>0,update(x){s==="below"&&x>Vc?(s="in",r.classList.add("ways--in")):s==="in"&&x<Vc-sm&&(s="below",r.classList.remove("ways--in"));const E=x>ER;if(E!==o&&(o=E,r.classList.toggle("ways--cards-in",E)),Gi){const S=zc((x-ah)/(om-ah));r.style.transform=`translateY(${-S*112}vh)`,r.style.visibility=S>=1?"hidden":"visible"}else!a&&x>am?(a=!0,r.classList.add("ways--above")):a&&x<am-sm&&(a=!1,r.classList.remove("ways--above"));if(Gi){const S=x>Vc&&x<om;if(S!==_&&(_=S,n.parentElement.style.pointerEvents=S?"auto":""),c){const R=SR(Tr,us,x);c.style.transform=`translate3d(0, ${(-d*R).toFixed(1)}px, 0)`}return}const b=zc((x-Tr)/(us-Tr)),T=p();if(l+=(-b*T-l)*.07,n.style.transform=`translateX(${l}px)`,T<=0){i.forEach(S=>{S.style.scale=""});return}const w=window.innerWidth,M=Math.max(120,w*.22);i.forEach(S=>{const R=w+S.offsetWidth/2,D=S.offsetLeft+l+S.offsetWidth/2,P=zc((R-D)/(R-M));S.style.scale=String((.7+.3*P).toFixed(3))})}}}const Vg="#projects/",I={bg:"#08090d",blackoutScrim:.2,fieldFog:{layers:4,yMin:.1,yMax:1.1,size:90,color:"#677a05",opacity:.32,scale:.16,drift:[.15,.06],fadeR:34,bobAmp:.12,bobSpeed:.35},noiseScale:.365,displacement:.16,waveFalloff:.07,baseAmplitude:.02,baseSpeed:.35,baseWavelength:8,swellAmp:.07,swellSpeed:.6,corridorWidth:1.8,corridorHeight:.425,corridorSharpness:1.85,fogInner:1.5,fogOuter:6.3,particleColor:"#ecff3e",particleColorFar:"#000000",particleSize:2,particleOpacity:1,particleLift:.045,particleSizeMax:3,particleXZJitter:.1,particleYJitter:0,gradStart:0,gradEnd:60,lightDir:[.4,.8,.6],ambient:.48,diffuse:.44,spec:.34,specPower:11,planeSize:60,planeSegments:340,zRange:60,camStart:new N(0,1.2,5.5),camTarget:new N(0,.1,0),camNear:.1,camFar:80,fovDesktop:52,fovMobile:75,scrollSpeed:.0065,scrollLerp:.08,snap:{speed:1600,minDur:.55,maxDur:3,cooldownMs:350,wheelThreshold:3,touchThreshold:26,sfxArriveAt:.9,sfxZones:[[1500,3e3,3e3],[10800,12100,12700]],sfxSmoothLag:.5},rotKick:[-.005,-.005,.15],zoomKick:30,tunnelStartCamZ:2.9,tunnelEndCamZ:-4.25,tunnelRadius:2.05,tunnelScatter:.31,tunnelSpiralTurns:.75,tunnelSpiralPitch:.735,tunnelRotSpeed:-.21,tunnelWiggle:.02,tunnelPulseSpeed:18,tunnelPulseWidth:4,tunnelPulseBoost:.8,tunnelPulsePeriod:4,tunnelBreathAmp:.35,tunnelBreathSpeed:2.2,introDuration:3.5,wire:{gridU:28,gridV:43,lineWidth:0,lineSoftness:.02,opacity:.45,color:"#ecff3e",twist:-2.5,fogStart:20.5,fogEnd:31.5,fogNearStart:8,fogNearEnd:4.75,rotSpeed:.1,noiseAmp:.06,noiseScale:.45,noiseSpeed:.35,revealEdge:6},wireTri:{mode:!1,radial:22,lengthSeg:120,jitter:.45,jitterR:.05,opacity:.3},nebula:{color:"#677a05",scale:1.1,deform:.055,opacity:.84,speed:-.89,rotSpeed:.57,fogNearStart:4.9,fogNearEnd:.9,fogFarStart:0,fogFarEnd:19,revealEdge:4,revealMax:44,revealMs:1400},outro:{endSoft:3,endApproach:40,fieldTriggerPx:27950,fieldDelay:0,fieldDuration:1.4,fieldSweep:60,fieldHide:.3},stageShards:{color:"#ecff3e",contrast:.5,fov:40,enter:{duration:1.1,stagger:.09,depthMul:1.4,blur:14},parallax:.035,refDepth:8,aigap:[{seed:7*1013+77,x:.04,y:.1,size:.52,depth:3.6,bobAmp:.006,bobPeriod:11,rot:[.5,.3,.2],tumble:[.02,.03,.01]},{seed:8*1013+77,x:.13,y:.88,size:.16,depth:5,bobAmp:.008,bobPeriod:9.2,rot:[.2,1.2,.4],tumble:[-.03,.06,.02]},{seed:1*1013+77,x:.91,y:.22,size:.065,depth:10,bobAmp:.007,bobPeriod:9.5,rot:[.1,.9,.5],tumble:[.03,-.06,.04]},{seed:11*1013+77,x:.96,y:.8,size:.22,depth:4.5,bobAmp:.007,bobPeriod:10.5,rot:[.6,.7,.2],tumble:[.02,.04,.03]}],how:[{seed:7*1013+77,x:.134,y:.968,size:.52,depth:3.6,bobAmp:.006,bobPeriod:11,rot:[2.16,.96,3.12],tumble:[.02,.03,.01]},{seed:13*1013+77,x:.402,y:.182,size:.15,depth:5,bobAmp:.008,bobPeriod:9.8,rot:[.07,1.18,.95],tumble:[.03,.05,-.03]},{seed:15*1013+77,x:.906,y:.165,size:.08,depth:7,bobAmp:.007,bobPeriod:8.6,rot:[1.56,2.37,1.64],tumble:[.04,.06,.02]},{seed:16*1013+77,x:.586,y:.928,size:.21,depth:4.5,bobAmp:.007,bobPeriod:10.2,rot:[1.76,2.12,.17],tumble:[.02,.03,.04]}],aigapMobile:[{seed:7*1013+77,x:.02,y:.13,size:.3,depth:4,bobAmp:.006,bobPeriod:11,rot:[.5,.3,.2],tumble:[.02,.03,.01]},{seed:1*1013+77,x:.9,y:.3,size:.06,depth:9,bobAmp:.007,bobPeriod:9.5,rot:[.1,.9,.5],tumble:[.03,-.06,.04]}],howMobile:[{keep:!0,seed:7*1013+77,x:.02,y:.13,size:.3,depth:4,bobAmp:.006,bobPeriod:11,rot:[.5,.3,.2],tumble:[.02,.03,.01]},{seed:4*1013+77,x:.91,y:.34,size:.06,depth:9,bobAmp:.007,bobPeriod:6.8,rot:[.2,.6,.9],tumble:[.05,.04,-.05]}]},cylLen:80,flowDirLerp:6,parallax:{yaw:.18,pitch:.08,lerp:.05},hover:{radius:.09,scale:1.8,repel:.05,color:"#ffffff",strength:1,stiffness:140,damping:16,speedNorm:450},wireHover:{radius:.6,strength:-.29},rabbit:{enabled:!1,url:"/follow-the-rabbit-studio/review/models/rabbit-animated.glb",color:"#ecff3e",alpha:.85,scale:.55,ahead:7,floorLift:.12,rotY:Math.PI,runBase:.9,runKick:1.6},heroRabbit:{url:"/follow-the-rabbit-studio/review/models/rabbit-animated.glb",color:"#ecff3e",alpha:.85,scale:.405,posX:.51,posY:.25,posZ:1.98,rotY:-.8,appearDelay:.2,fadeInS:.9,runStart:60,runTurnPx:180,runDepth:10,runLinear:.6,runEndY:.95,runSpeedMin:.6,runSpeedMax:1.8,dissolveStart:1e3,dissolveEnd:1400,sfxPeakPx:1200,cloudMaxPoints:2400,cloudSpread:1.7,cloudPointSize:.009,idleTimeScale:1,stepDuration:1,stepDist:.45,stepRunTimeScale:.55,backAlphaGain:1/.85,runDive:9},ctaRabbit:{url:"/follow-the-rabbit-studio/review/models/rabbit-animated.glb",color:"#ecff3e",alpha:.85,scale:.445,posX:-1.78,posY:-.05,rotY:.7,rotX:-.225,rotZ:-.01,backAlphaGain:1/.85,cloudMaxPoints:2400,cloudPointSize:.009,cloudDelayMax:.45,cloudSpread:1.4,meshInStart:.5,idleTimeScale:1,runDuration:2.4,sfxPeakSec:.5,endAhead:3.08,condenseEnd:.35,walkStart:.28,stepDist:.5,walkTimeScaleMin:.6,walkTimeScaleMax:1.1,pullRadius:1.1,pullLift:.12,holeClose:2.5,outDuration:1.1,outSpread:1.7,idleBelow:.12},aigapFlight:{window:{inPx:NA,landStartPx:UA,lockPx:Lr},landing:"cover",cards:[{offX:-1.35,offY:.8,startPx:1600,travelPx:800,tilt:[.5,-.45,.4],tumble:[.55,.85,-.65],scale:.52},{offX:1.2,offY:-.65,startPx:1720,travelPx:720,tilt:[-.4,.55,-.5],tumble:[-.75,.45,.65],scale:.33},{offX:-.8,offY:-.4,startPx:1900,travelPx:780,tilt:[.45,.6,.55],tumble:[.65,-.55,.4],scale:.47},{offX:.45,offY:1,startPx:2060,travelPx:700,tilt:[.6,.35,-.45],tumble:[-.5,.7,.55],scale:.3},{offX:1.35,offY:.5,startPx:2260,travelPx:640,tilt:[-.5,-.4,.6],tumble:[.7,.5,-.6],scale:.58},{offX:-1.15,offY:-1,startPx:2420,travelPx:520,tilt:[.35,.5,-.55],tumble:[-.6,-.45,.5],scale:.4},{offX:-.5,offY:.9,startPx:2480,travelPx:460,tilt:[-.45,.4,.5],tumble:[.55,-.65,-.4],scale:.36},{offX:.05,offY:-1.1,startPx:1680,travelPx:760,tilt:[.55,.4,-.5],tumble:[-.6,.55,.65],scale:.44},{offX:-1.45,offY:.15,startPx:1980,travelPx:700,tilt:[-.5,-.35,.6],tumble:[.65,-.5,.45],scale:.57},{offX:.95,offY:1.05,startPx:2180,travelPx:620,tilt:[.4,.6,.5],tumble:[-.55,.7,-.5],scale:.32},{offX:.5,offY:.1,startPx:2500,travelPx:0,tilt:[.2,-.18,.14],tumble:[0,0,0],scale:.34}],depth:40,overshoot:6,coverDist:1,overscan:1.15,color:"#ecff3e"},waysFlight:{window:{inPx:9400,lockPx:11600},landing:"none",cards:[{offX:-1.3,offY:.75,startPx:9500,travelPx:800,tilt:[.5,-.45,.4],tumble:[.55,.85,-.65],scale:.54},{offX:1.25,offY:-.6,startPx:9700,travelPx:720,tilt:[-.4,.55,-.5],tumble:[-.75,.45,.65],scale:.35},{offX:-.8,offY:-.45,startPx:9950,travelPx:760,tilt:[.45,.6,.55],tumble:[.65,-.55,.4],scale:.5},{offX:.5,offY:.95,startPx:10250,travelPx:700,tilt:[.6,.35,-.45],tumble:[-.5,.7,.55],scale:.31},{offX:1.3,offY:.45,startPx:10550,travelPx:640,tilt:[-.5,-.4,.6],tumble:[.7,.5,-.6],scale:.6},{offX:-1.1,offY:-.95,startPx:10850,travelPx:550,tilt:[.35,.5,-.55],tumble:[-.6,-.45,.5],scale:.42},{offX:.1,offY:1.1,startPx:9600,travelPx:780,tilt:[-.55,.45,.4],tumble:[.6,.5,-.65],scale:.33},{offX:-1.45,offY:.25,startPx:10100,travelPx:720,tilt:[.45,-.6,.5],tumble:[-.5,.65,.55],scale:.58},{offX:.85,offY:-1.05,startPx:10700,travelPx:620,tilt:[.6,.4,-.45],tumble:[.55,-.6,.5],scale:.45}],depth:40,overshoot:6,color:"#ecff3e"}},Gc=r=>{const e=new Ce(r);return new N(e.r,e.g,e.b)},CR=document.getElementById("app");let Tn;try{if(Tn=new Th({antialias:!0}),Tn.getContext().isContextLost())throw new Error("WebGL-Kontext beim Start verloren")}catch(r){throw Dg(),r}Tn.domElement.addEventListener("webglcontextlost",Dg);Tn.domElement.addEventListener("webglcontextrestored",Hw);Tn.setPixelRatio(Math.min(window.devicePixelRatio,nn?3:2));Tn.setSize(window.innerWidth,window.innerHeight);Tn.setClearColor(new Ce(I.bg),1);CR.appendChild(Tn.domElement);const $n=new Ah,ld=()=>nn,cd=()=>ld()?I.fovMobile:I.fovDesktop,st=new Bt(cd(),window.innerWidth/window.innerHeight,I.camNear,I.camFar);st.position.copy(I.camStart);st.lookAt(I.camTarget);const Gg=new Ws(I.planeSize,I.planeSize,I.planeSegments,I.planeSegments);Gg.rotateX(-Math.PI/2);const ud=Gg.getAttribute("position"),Il=new tn;Il.setAttribute("position",ud);const Wg=new Float32Array(ud.count);for(let r=0;r<ud.count;r++)Wg[r]=Math.random();Il.setAttribute("aRandom",new Nt(Wg,1));const Be={uTime:{value:0},uNoiseScale:{value:I.noiseScale},uDisplacement:{value:I.displacement},uFocusX:{value:0},uFocusZ:{value:.4},uWaveFalloff:{value:I.waveFalloff},uBaseAmplitude:{value:I.baseAmplitude},uBaseSpeed:{value:I.baseSpeed},uBaseWavelength:{value:I.baseWavelength},uSwellAmp:{value:I.swellAmp},uSwellSpeed:{value:I.swellSpeed},uCorridorWidth:{value:I.corridorWidth},uCorridorHeight:{value:I.corridorHeight},uCorridorSharpness:{value:I.corridorSharpness},uParticleLift:{value:I.particleLift},uParticleSize:{value:I.particleSize},uParticleSizeMax:{value:I.particleSizeMax},uParticleXZJitter:{value:I.particleXZJitter},uParticleYJitter:{value:I.particleYJitter},uCameraZ:{value:st.position.z},uParticleZRange:{value:I.zRange},uTunnelProgress:{value:0},uTunnelRadius:{value:I.tunnelRadius},uTunnelCenterX:{value:0},uTunnelCenterY:{value:I.camStart.y},uTunnelScatter:{value:I.tunnelScatter},uTunnelSpiralTurns:{value:I.tunnelSpiralTurns},uTunnelSpiralPitch:{value:I.tunnelSpiralPitch},uTunnelRotSpeed:{value:I.tunnelRotSpeed},uTunnelWiggle:{value:I.tunnelWiggle},uTunnelPulseSpeed:{value:I.tunnelPulseSpeed},uTunnelPulseWidth:{value:I.tunnelPulseWidth},uTunnelPulseBoost:{value:I.tunnelPulseBoost},uTunnelPulsePeriod:{value:I.tunnelPulsePeriod},uTunnelBreathAmp:{value:I.tunnelBreathAmp},uTunnelBreathSpeed:{value:I.tunnelBreathSpeed},uIntroLinear:{value:0},uDissolve:{value:0},uEndZ:{value:-1e6},uEndSoft:{value:I.outro.endSoft},uPullCenter:{value:new ke},uPullRadius:{value:1},uPullAmt:{value:0},uFlow:{value:0},uCursorNDC:{value:new ke(0,0)},uHoverNActive:{value:0},uHoverNRadius:{value:I.hover.radius},uHoverNScale:{value:I.hover.scale},uHoverNRepel:{value:I.hover.repel},uParticleHoverColor:{value:Gc(I.hover.color)},uParticleHoverStrength:{value:I.hover.strength},uPassIndex:{value:0},uParticleColor:{value:Gc(I.particleColor)},uParticleColorFar:{value:Gc(I.particleColorFar)},uParticleGradStart:{value:I.gradStart},uParticleGradEnd:{value:I.gradEnd},uParticleOpacity:{value:I.particleOpacity},uFogInner:{value:I.fogInner},uFogOuter:{value:I.fogOuter},uPLightDir:{value:new N(...I.lightDir).normalize()},uPAmbient:{value:I.ambient},uPDiffuse:{value:I.diffuse},uPSpec:{value:I.spec},uPSpecPower:{value:I.specPower}},Wc=r=>{const e={...Be,uPassIndex:{value:r},uParticleOpacity:{value:r===0?I.particleOpacity:0}},t=new Zt({vertexShader:a_,fragmentShader:l_,uniforms:e,transparent:!0,depthWrite:!1,blending:er}),n=new Go(Il,t);return n.frustumCulled=!1,n.visible=r===0,$n.add(n),{pts:n,mat:t}},nl=[Wc(0),Wc(1),Wc(2)];{const r={geo:Il,U:Be,CFG:I,fov:cd(),maxDpr:nn?3:2};Ta({...r,overlay:document.getElementById("nav-overlay")}),Ta({...r,overlay:document.getElementById("book-overlay"),side:"left"}),Ta({...r,overlay:document.getElementById("sector-overlay")}),Ta({...r,overlay:document.getElementById("case-overlay")})}const Xg=new Wo(I.tunnelRadius,I.tunnelRadius,I.cylLen,384,512,!0);Xg.rotateX(Math.PI/2);const Wi={uTunnelProgress:Be.uTunnelProgress,uWireColor:{value:new Ce(I.wire.color)},uGridU:{value:I.wire.gridU},uGridV:{value:I.wire.gridV},uLineWidth:{value:I.wire.lineWidth},uLineSoftness:{value:I.wire.lineSoftness},uWireOpacity:{value:I.wire.opacity},uTwist:{value:I.wire.twist},uFogStart:{value:I.wire.fogStart},uFogEnd:{value:I.wire.fogEnd},uFogNearStart:{value:I.wire.fogNearStart},uFogNearEnd:{value:I.wire.fogNearEnd},uCameraZ:{value:0},uCylLen:{value:I.cylLen},uReveal:{value:0},uRevealEdge:{value:I.wire.revealEdge},uEndZ:Be.uEndZ,uEndSoft:Be.uEndSoft,uFlow:Be.uFlow,uTime:Be.uTime,uRotSpeed:{value:I.wire.rotSpeed},uNoiseAmp:{value:I.wire.noiseAmp},uNoiseScale:{value:I.wire.noiseScale},uNoiseSpeed:{value:I.wire.noiseSpeed},uHoverPos:{value:new N},uHoverActivity:{value:0},uHoverRadius:{value:I.wireHover.radius},uHoverStrength:{value:I.wireHover.strength}},qi=new Ct(Xg,new Zt({uniforms:Wi,vertexShader:c_,fragmentShader:ME,transparent:!0,depthWrite:!1,side:kt}));qi.frustumCulled=!1;qi.visible=!1;$n.add(qi);const lh=new Wo(I.tunnelRadius,I.tunnelRadius,I.cylLen,I.wireTri.radial,I.wireTri.lengthSeg,!0);{const r=lh.attributes.position,e=Math.PI*2/I.wireTri.radial,t=I.cylLen/I.wireTri.lengthSeg,n=(i,s)=>{const o=Math.sin(i*12.9898+s*78.233)*43758.5453;return o-Math.floor(o)};for(let i=0;i<r.count;i++){const s=r.getX(i),o=r.getY(i),a=r.getZ(i),l=Math.atan2(a,s),c=Math.round(l/e),u=Math.round(o/t),h=n(c,u),d=n(u+31.7,c-11.3),f=n(c*3.1,u*7.7),_=l+(h-.5)*e*I.wireTri.jitter,g=o+(d-.5)*t*I.wireTri.jitter,m=Math.hypot(s,a)*(1+(f-.5)*I.wireTri.jitterR);r.setXYZ(i,Math.cos(_)*m,g,Math.sin(_)*m)}lh.rotateX(Math.PI/2)}const qg=new Zt({uniforms:{...Wi,uWireOpacity:{value:I.wireTri.opacity}},vertexShader:c_,fragmentShader:bE,wireframe:!0,transparent:!0,depthWrite:!1,side:kt}),Ir=new Ct(lh,qg);Ir.frustumCulled=!1;Ir.visible=!1;$n.add(Ir);const Yg=new Wo(I.tunnelRadius,I.tunnelRadius,I.cylLen,256,384,!0);Yg.rotateX(Math.PI/2);const hs={uTime:Be.uTime,uTunnelProgress:{value:0},uCylLen:{value:I.cylLen},uColor:{value:new Ce(I.nebula.color)},uScale:{value:I.nebula.scale},uDeform:{value:I.nebula.deform},uOpacity:{value:I.nebula.opacity},uSpeed:{value:I.nebula.speed},uRotSpeed:{value:I.nebula.rotSpeed},uCameraZ:{value:0},uFogNearStart:{value:I.nebula.fogNearStart},uFogNearEnd:{value:I.nebula.fogNearEnd},uFogFarStart:{value:I.nebula.fogFarStart},uFogFarEnd:{value:I.nebula.fogFarEnd},uRevealDist:{value:I.nebula.revealMax},uRevealEdge:{value:I.nebula.revealEdge},uEndZ:Be.uEndZ,uEndSoft:Be.uEndSoft,uFlow:Be.uFlow},As=new Ct(Yg,new Zt({uniforms:hs,vertexShader:EE,fragmentShader:TE,transparent:!0,depthWrite:!1,side:kt}));As.frustumCulled=!1;As.visible=!1;$n.add(As);const $g=new Ws(I.fieldFog.size,I.fieldFog.size);$g.rotateX(-Math.PI/2);const Zg=[];for(let r=0;r<I.fieldFog.layers;r++){const e=I.fieldFog.layers===1?0:r/(I.fieldFog.layers-1),t={uTime:Be.uTime,uColor:{value:new Ce(I.fieldFog.color)},uOpacity:{value:I.fieldFog.opacity*(1-.35*e)},uActive:{value:0},uCamPos:{value:new N},uScale:{value:I.fieldFog.scale*(1-.35*e)},uDrift:{value:new ke(I.fieldFog.drift[0]*(.7+.6*e),I.fieldFog.drift[1]*(.7+.6*e))},uFadeR:{value:I.fieldFog.fadeR},uSeed:{value:r*37.7}},n=new Ct($g,new Zt({uniforms:t,vertexShader:AE,fragmentShader:wE,transparent:!0,depthWrite:!1,side:Hn}));n.frustumCulled=!1,n.visible=!1,$n.add(n),Zg.push({mesh:n,uniforms:t,f:e})}let Ba=-1;const hd={...I.rabbit,tunnelRadius:I.tunnelRadius},PR=hT($n,hd);window.__rabbitCfg=hd;ld()&&(I.heroRabbit.posX=.55,I.heroRabbit.posY=.27,I.heroRabbit.scale=.56,I.heroRabbit.alpha=.42);const LR=fT($n,I.heroRabbit);window.__heroRabbitCfg=I.heroRabbit;nn&&(I.ctaRabbit.posX=-1);const Xc=dT($n,I.ctaRabbit);window.__ctaRabbitCfg=I.ctaRabbit;const IR=Ig($n,I.aigapFlight),DR=Ig($n,I.waysFlight),Xt={x:0,y:0,active:0},sn={yaw:0,pitch:0,targetYaw:0,targetPitch:0};let Kg=!1;if(ld()&&"DeviceOrientationEvent"in window){let e=null;const t=n=>{if(n.beta==null||n.gamma==null)return;e||(e={beta:n.beta,gamma:n.gamma}),Kg=!0,e.beta+=(n.beta-e.beta)*.004,e.gamma+=(n.gamma-e.gamma)*.004;const i=Math.max(-1,Math.min(1,(n.gamma-e.gamma)/22)),s=Math.max(-1,Math.min(1,(n.beta-e.beta)/22));sn.targetYaw=I.parallax.yaw*i,sn.targetPitch=-(I.parallax.pitch*s)};typeof DeviceOrientationEvent.requestPermission=="function"?window.addEventListener("touchend",()=>{DeviceOrientationEvent.requestPermission().then(n=>{n==="granted"&&window.addEventListener("deviceorientation",t)}).catch(()=>{})},{once:!0}):window.addEventListener("deviceorientation",t)}const Ft={speed:0,act:0,prevX:0,prevY:0,prevT:0,hasPrev:!1},gt={x:0,y:0,vx:0,vy:0,init:!1},bt={activity:0,vActivity:0,ndcX:0,ndcY:0,vNdcX:0,vNdcY:0,hit:new N},qc=new SE,NR=new ke;window.addEventListener("pointermove",r=>{const e=r.clientX/window.innerWidth*2-1,t=r.clientY/window.innerHeight*2-1;Xt.x=e,Xt.y=-t,Xt.active=1,Kg||(sn.targetYaw=I.parallax.yaw*e,sn.targetPitch=-(I.parallax.pitch*t));const n=performance.now()/1e3;if(Ft.hasPrev){const i=Math.max(n-Ft.prevT,.004166666666666667),s=Math.hypot(r.clientX-Ft.prevX,r.clientY-Ft.prevY)/i;Ft.speed=.55*Ft.speed+.45*s}Ft.prevX=r.clientX,Ft.prevY=r.clientY,Ft.prevT=n,Ft.hasPrev=!0});window.addEventListener("pointerleave",()=>{Xt.active=0});document.addEventListener("mouseleave",()=>{Xt.active=0});const Dl=document.createElement("div");Dl.id="grid-overlay";const dd=document.createElement("div");dd.className="cols";for(let r=0;r<24;r++)dd.appendChild(document.createElement("div"));Dl.appendChild(dd);document.body.appendChild(Dl);window.addEventListener("keydown",r=>{(r.key==="g"||r.key==="G")&&!r.metaKey&&!r.ctrlKey&&!r.altKey&&Dl.classList.toggle("on"),(r.key==="m"||r.key==="M")&&!r.metaKey&&!r.ctrlKey&&!r.altKey&&(I.wireTri.mode=!I.wireTri.mode)});document.addEventListener("click",r=>{if(r.detail===0)return;const e=r.target.closest("button");e&&e.blur()});const ka=document.getElementById("site-burger");ka.addEventListener("click",()=>{const r=ka.classList.toggle("is-open");ka.setAttribute("aria-expanded",String(r)),ka.setAttribute("aria-label",Jt(r?"menu.close":"menu.open"))});document.getElementById("site-logo").addEventListener("click",()=>{pd(0)});const ch=new URLSearchParams(window.location.search).get("at"),um=CT(ch||kg()||window.location.hash.startsWith(Vg)?{holdMs:350}:void 0),UR=$T(),Ji=TT(),jg=FT(Ji,{progressMax:fR}),Yc=window.matchMedia("(hover: hover) and (pointer: fine)").matches?Iw({audio:Ji,onToggle:()=>jg.syncSound()}):null,hm=GA(),FR=hw();window.__stageShardsCfg=I.stageShards;const Jg=Jn?xl(document.getElementById("aigap-stage"),{...I.stageShards,shards:I.stageShards.aigapMobile,refViewport:!0},document.getElementById("aigap-flow")):xl(document.getElementById("aigap-stage"),{...I.stageShards,shards:I.stageShards.aigap}),dm={...I.stageShards.enter,blur:0},Qg=Si?xl(document.getElementById("how-stage"),{...I.stageShards,enter:dm,shards:I.stageShards.howMobile,refViewport:!0},document.getElementById("how-flow")):xl(document.getElementById("how-stage"),{...I.stageShards,enter:dm,shards:I.stageShards.how}),fm=Tn.getPixelRatio();let e0=nl.length;const t0=kw({baseDpr:fm,onChange({dpr:r,cap:e,passes:t}){Tn.setPixelRatio(r),Be.uParticleSize.value=I.particleSize*(r/fm),Jg.setMaxPixelRatio(e),Qg.setMaxPixelRatio(e),e0=t}}),Nl=RR(),n0=Kw(),i0=iR(),r0=uR(),OR=yR(),s0=document.getElementById("team-stack"),o0=document.querySelector(".cta__inner"),BR=Nw({logo:document.getElementById("site-logo"),footer:document.querySelector(".site-footer"),blocks:[Nl.groupHeight,()=>s0.offsetHeight,()=>o0.offsetHeight]});if(window.ResizeObserver){const r=new ResizeObserver(()=>BR.update());[document.querySelector(".ways__text"),document.querySelector(".ways__strip"),s0,o0].forEach(e=>e&&r.observe(e))}const kR=document.getElementById("blackout"),zR=(r,e,t,n,i,s)=>{qc.setFromCamera(NR.set(r,e),st);const o=qc.ray.origin,a=qc.ray.direction,l=o.x-t,c=o.y-n,u=a.x*a.x+a.y*a.y;if(u<1e-8)return!1;const h=2*(l*a.x+c*a.y),d=l*l+c*c-i*i,f=h*h-4*u*d;if(f<0)return!1;const _=(-h+Math.sqrt(f))/(2*u);return _<=0?!1:(s.copy(a).multiplyScalar(_).add(o),!0)};let $c=0,os=0;const Pe={target:0,smoothed:0,prev:0,avg:0,kick:0},Ul=[{px:0,label:"hero"},{px:Lr+100,label:"aigap-1",speed:700},...Jn?[{px:nd,label:"aigap-2"}]:[],{px:rd+100,label:"how-1",speed:3800},...Si?[{px:Cg,label:"how-2"}]:[],{px:Tr,label:"ways-in",speed:1400},{px:us,label:"ways-out",skip:()=>!Nl.scrubs()},{px:Er,label:"team-1"},{px:as,label:"team-2"},{px:sd,label:"lab-in"},...ls?[{px:Ug,label:"lab-2",skip:()=>!i0.passes()}]:[],{px:od,label:"usecases-in"},...cs?[{px:Fg,label:"usecases-2",skip:()=>!r0.passes()}]:[],{px:Yo,label:"cta"},...yl?[{px:ad,label:"cta-2"}]:[]],HR=(r,e)=>{const t=Math.sign(e-r);if(!t)return;const n=Math.min(r,e),i=Math.max(r,e),s=I.snap.sfxZones.map(([l,,c])=>t>0?c:l).filter(l=>l>n&&l<=i).sort((l,c)=>(l-c)*t),o=s.length?s[0]:r+(e-r)*I.snap.sfxArriveAt,a=wt.etaTo(o);Ji.playPassby(a===null?void 0:a+I.snap.sfxSmoothLag)};let il=!1,rl=!1;const VR=(Sl+Ml)/2,wt=_w({checkpoints:Ul,...I.snap,freeZones:[Nl.freeZone,n0.freeZone],onRide:(r,e)=>{HR(r,e),il=e>r&&r<I.heroRabbit.dissolveStart&&e>=I.heroRabbit.dissolveEnd,rl=e>r&&r<Sl&&e>=Ml}}),ko=r=>{wt.set(r),Pe.target=r,Pe.smoothed=r,Pe.prev=r},pm=document.getElementById("warp");let za=[];const fd=["hero","aigap","how","ways","team","lab","usecases","cta"].map(r=>document.getElementById(r)),GR=1e3;let mm=0;const WR=r=>{r.filter(t=>{var n;return((n=t.effect)==null?void 0:n.getComputedTiming().endTime)!==1/0}).forEach(t=>t.finish())},a0=r=>{let e=0;return md.forEach((t,n)=>{t.px<=r&&(e=n)}),fd[e]},XR=r=>{const e=++mm,t=performance.now()+GR,n=()=>{e!==mm||performance.now()>t||(WR(fd.filter(i=>i!==r).flatMap(i=>i.getAnimations({subtree:!0}))),requestAnimationFrame(n))};requestAnimationFrame(n)},_m=4,qR=new Set(["aigap|how","how|aigap"]),gm=r=>{var e;return((e=r.effect)==null?void 0:e.getComputedTiming().endTime)!==1/0};let uh=!1;const YR=()=>{uh=!1;const r=a0(wt.rideTarget??Pe.target);if(!r.getAnimations({subtree:!0}).some(n=>n.playState==="running"&&gm(n)))return;fd.filter(n=>n!==r&&!qR.has(`${r.id}|${n.id}`)).flatMap(n=>n.getAnimations({subtree:!0})).filter(n=>n.playState==="running"&&n.playbackRate<_m&&gm(n)).forEach(n=>{n.playbackRate=_m})};document.addEventListener("transitionrun",()=>{uh||(uh=!0,requestAnimationFrame(YR))},!0);const pd=r=>{za.forEach(e=>window.clearTimeout(e)),za=[],pm.classList.add("warp--on"),za.push(window.setTimeout(()=>{ko(r),XR(a0(r))},340)),za.push(window.setTimeout(()=>{pm.classList.remove("warp--on")},780))},$R=["hero","aigap-1","how-1","ways-in","team-1","lab-in","usecases-in","cta"],md=$R.map(r=>{const e=Ul.find(t=>t.label===r);if(!e)throw new Error(`[nav] Checkpoint-Label "${r}" existiert nicht`);return e}),ZR=gw(md,pd),KR=[...document.querySelectorAll(".site-nav__item")].map(r=>r.textContent.trim());let Or=null,Eo=null,rr=null,wi=null;const $o=yw(md,KR,pd,{burgerGuard:()=>(Or==null?void 0:Or.burgerGuard())||(Eo==null?void 0:Eo.burgerGuard())||(rr==null?void 0:rr.burgerGuard())||(wi==null?void 0:wi.burgerGuard())||!1});Or=ww({navOverlay:$o});Eo=Rw({navOverlay:$o});rr=zg({navOverlay:$o,booking:Or});wi=zg({navOverlay:$o,booking:Or,rootId:"case-overlay",openAttr:"caseOpen",hashPrefix:Vg,bodyClass:"case-open",closeKey:"case.close"});const Zo=()=>$o.isOpen()||Or.isOpen()||Eo.isOpen()||rr.isOpen()||wi.isOpen();{const r=["nav-open","book-open","legal-open","sector-open","case-open"],e=()=>r.filter(n=>document.body.classList.contains(n)).join(" ");let t=e();new MutationObserver(()=>{const n=e();n!==t&&(t=n,Ji.playDissolve())}).observe(document.body,{attributes:!0,attributeFilter:["class"]})}const jR=()=>{let r=null;for(const e of Ul)e.px<=Pe.target+1&&!(e.skip&&e.skip())&&(r=e);return r};document.querySelectorAll("[data-lang]").forEach(r=>{r.dataset.lang===Co&&r.setAttribute("aria-current","true"),r.addEventListener("click",e=>{if(e.preventDefault(),r.dataset.lang===Co)return;const t=jR(),n=t&&t.px>0?`?at=${encodeURIComponent(t.label)}`:"",i=rr.current()?rr:wi.current()?wi:null,s=i?i.hashFor(i.current()):"";window.location.href=r.getAttribute("href")+n+s})});if(ch){const r=Ul.find(e=>e.label===ch);r&&ko(r.px),window.history.replaceState(null,"",window.location.pathname+window.location.hash)}{const r=kg();r&&(ko(od),rr.open(r));const e=wi.slugFromHash();e&&(ko(sd),wi.open(e))}window.addEventListener("wheel",r=>{if(Zo())return;r.preventDefault();const e=r.deltaMode===1?r.deltaY*16:r.deltaY;wt.scrub(e)||Math.abs(r.deltaY)<I.snap.wheelThreshold||wt.trigger(Math.sign(r.deltaY))},{passive:!1});let Cr=null,ds=0;const vm=10;let l0=0,c0=0,sl=null;window.addEventListener("touchstart",r=>{if(Zo()){Cr=null;return}Cr=r.touches[0].clientY,l0=r.touches[0].clientX,c0=r.touches[0].clientY,sl=null,ds=0});window.addEventListener("touchmove",r=>{if(Cr===null)return;const e=r.touches[0].clientY;if(sl===null){const t=Math.abs(r.touches[0].clientX-l0),n=Math.abs(e-c0);(t>vm||n>vm)&&(sl=t>n?"x":"y")}if(sl!=="x"){if(wt.scrub(Cr-e)){Cr=e,ds=0;return}ds+=Cr-e,Cr=e,Math.abs(ds)>=I.snap.touchThreshold&&(wt.trigger(Math.sign(ds)),ds=0)}},{passive:!0});var ym;(ym=document.getElementById("hero-scrollcta"))==null||ym.addEventListener("click",()=>{Zo()||wt.trigger(1)});var Sm;(Sm=document.querySelector("[data-team-cta]"))==null||Sm.addEventListener("click",r=>{r.preventDefault(),Zo()||wt.rideTo(Yo)});window.__tunnel={setScroll(r){ko(r)},setWireMode(r){I.wireTri.mode=r==="mesh"},snap:wt,quality:t0,get state(){return{scroll:Pe.smoothed,camZ:st.position.z,progress:Be.uTunnelProgress.value,fov:st.fov}}};const JR=new aE;let xm=0,Zc=1;const u0=()=>{const r=JR.getElapsedTime(),e=Math.min(Math.max(r-xm,1e-4),.05);xm=r,t0.tick(r),Be.uTime.value=r;const t=wt.rideDir<0?-1:1;Zc+=(t-Zc)*Math.min(1,e*I.flowDirLerp),Be.uFlow.value+=e*Zc,Be.uIntroLinear.value=Math.min(r/I.introDuration,1),Pe.target=wt.update(),Pe.smoothed+=(Pe.target-Pe.smoothed)*I.scrollLerp;const n=Math.min(Pe.smoothed,Yo),i=-(n*I.scrollSpeed),s=(S,R,D)=>{const P=Math.max(0,Math.min(1,(D-S)/(R-S)));return P*P*(3-2*P)},o=s(Sl,Ml,Pe.smoothed)*(1-s(Hc,MR,Pe.smoothed));OR.update(Pe.smoothed);const a=Pe.smoothed>=I.outro.fieldTriggerPx;a?($c+=e,os=Math.max(os,Math.min(1,Math.max(0,$c-I.outro.fieldDelay)/I.outro.fieldDuration))):($c=0,os=Math.max(0,os-e/I.outro.fieldHide));const l=a?1-Math.pow(1-os,3):os,c=I.camStart.z-pR*I.scrollSpeed,u=1-s(Hc,rm,Pe.smoothed);Be.uEndZ.value=Pe.smoothed>Hc?c-I.outro.endApproach*u-I.outro.fieldSweep*l:-1e6,sn.pitch+=(sn.targetPitch-sn.pitch)*I.parallax.lerp,sn.yaw+=(sn.targetYaw-sn.yaw)*I.parallax.lerp;const h=I.camStart.distanceTo(I.camTarget),d=Math.asin((I.camStart.y-I.camTarget.y)/h)+sn.pitch,f=Math.atan2(I.camStart.x-I.camTarget.x,I.camStart.z-I.camTarget.z)+sn.yaw;st.position.set(I.camTarget.x+Math.sin(f)*Math.cos(d)*h,I.camTarget.y+Math.sin(d)*h,I.camTarget.z+Math.cos(f)*Math.cos(d)*h+i);const _=I.tunnelStartCamZ,g=I.tunnelEndCamZ-_;let m=0;if(Math.abs(g)>1e-4){const S=Math.max(0,Math.min(1,(st.position.z-_)/g));m=S*S*(3-2*S)}m*=1-Math.max(o,l),st.lookAt(I.camTarget.x,I.camTarget.y+(I.camStart.y-I.camTarget.y)*m,I.camTarget.z+i);const p=Math.abs(n-Pe.prev);Pe.prev=n,Pe.avg+=(p-Pe.avg)*.04;const v=Math.max(0,p-Pe.avg),y=1-Math.exp(-.18*v);Pe.kick+=(y-Pe.kick)*(y>Pe.kick?.09:.04),st.rotation.x+=Pe.kick*I.rotKick[0],st.rotation.y+=Pe.kick*I.rotKick[1],st.rotation.z+=Pe.kick*I.rotKick[2];const x=s(bR,im,Pe.smoothed)*(1-s(im,rm,Pe.smoothed));st.fov=Math.max(15,Math.min(cd()+Pe.kick*I.zoomKick+x*55,130)),st.updateProjectionMatrix(),Be.uFocusZ.value=.4+i,Be.uCameraZ.value=st.position.z,Be.uTunnelProgress.value=m,Be.uTunnelCenterX.value=st.position.x,Be.uTunnelCenterY.value=st.position.y;for(let S=1;S<nl.length;S++)nl[S].mat.uniforms.uParticleOpacity.value=I.particleOpacity*m,nl[S].pts.visible=m>.001&&S<e0;Tn.setClearColor(new Ce(I.bg).lerp(new Ce("#000000"),m),1),Be.uDissolve.value=0,Wi.uWireOpacity.value=I.wire.opacity,qg.uniforms.uWireOpacity.value=I.wireTri.opacity,hs.uOpacity.value=I.nebula.opacity;const E=Math.max(0,Math.min(1,(m-.92)/.08)),b=E;if(E>.001){qi.visible=!I.wireTri.mode,Ir.visible=I.wireTri.mode,qi.position.set(Be.uTunnelCenterX.value,Be.uTunnelCenterY.value,st.position.z),Ir.position.copy(qi.position),Wi.uCameraZ.value=st.position.z;const S=Math.max(0,Math.min(1,(m-.75)/.25));Wi.uReveal.value=S*S*(3-2*S)}else qi.visible=!1,Ir.visible=!1;if(b>.001){As.visible=!0,As.position.set(Be.uTunnelCenterX.value,Be.uTunnelCenterY.value,st.position.z),hs.uTunnelProgress.value=m,hs.uCameraZ.value=st.position.z;const S=performance.now();Ba<0&&(Ba=wt.rideDir<0?S-I.nebula.revealMs:S);const R=1-Math.pow(1-Math.min(1,(S-Ba)/I.nebula.revealMs),3);hs.uRevealDist.value=(1-R)*I.nebula.revealMax}else As.visible=!1,Ba=-1,hs.uRevealDist.value=I.nebula.revealMax;for(const S of Zg)o>.001?(S.mesh.visible=!0,S.mesh.position.set(st.position.x,I.fieldFog.yMin+(I.fieldFog.yMax-I.fieldFog.yMin)*S.f+Math.sin(Be.uTime.value*I.fieldFog.bobSpeed+S.f*4.2)*I.fieldFog.bobAmp,st.position.z),S.uniforms.uActive.value=o,S.uniforms.uCamPos.value.copy(st.position)):S.mesh.visible=!1;PR.update(e,{cylActive:hd.enabled?E:0,centerX:Be.uTunnelCenterX.value,centerY:Be.uTunnelCenterY.value,camZ:st.position.z,time:r,kick:Pe.kick});const T=um.introTime();if(UR.update(Pe.smoothed,T),LR.update(e,{introTime:T,scrollPx:Pe.smoothed,onStep:S=>Ji.playFootstep(S)}),jg.update(Pe.smoothed),Yc==null||Yc.update({curtainUp:um.introTime()===0,scrollPx:Pe.smoothed,rideTarget:wt.rideTarget??Pe.target,blocked:Zo()}),ZR.update(Pe.smoothed),il){const S=Pe.smoothed;if(S>=I.heroRabbit.dissolveStart&&S<=I.heroRabbit.dissolveEnd){const R=wt.etaTo(I.heroRabbit.sfxPeakPx);Ji.playDissolve(R===null?void 0:R+I.snap.sfxSmoothLag),il=!1}else!wt.riding&&Math.abs(Pe.target-Pe.smoothed)<60&&(il=!1)}if(rl){const S=Pe.smoothed;if(S>=Sl&&S<=Ml){const R=wt.etaTo(VR);Ji.playDissolve(R===null?void 0:R+I.snap.sfxSmoothLag),rl=!1}else!wt.riding&&Math.abs(Pe.target-Pe.smoothed)<60&&(rl=!1)}IR.update(Pe.smoothed,{camera:st,centerX:Be.uTunnelCenterX.value,centerY:Be.uTunnelCenterY.value}),hm.update(Pe.smoothed,wt.rideTarget),Jg.update(performance.now()/1e3,sn),FR.update(Pe.smoothed,hm.handoff),Qg.update(performance.now()/1e3,sn),DR.update(Pe.smoothed,{camera:st,centerX:Be.uTunnelCenterX.value,centerY:Be.uTunnelCenterY.value}),kR.style.opacity=String(o*I.blackoutScrim),Nl.update(Pe.smoothed),n0.update(Pe.smoothed),i0.update(Pe.smoothed),r0.update(Pe.smoothed),Xc.update(e,{reveal:l,armed:a,camZ:I.camStart.z+i,leaving:(wt.rideTarget??Pe.target)<I.outro.fieldTriggerPx}),Xc.takeFormStart()&&Ji.playDissolve(I.ctaRabbit.sfxPeakSec);{const S=Xc.pull();Be.uPullCenter.value.set(S.x,S.z),Be.uPullRadius.value=I.ctaRabbit.pullRadius,Be.uPullAmt.value=S.amount}Ft.speed*=Math.exp(-4*e);const w=Math.min(1,Ft.speed/I.hover.speedNorm),M=w*w*(3-2*w);if(Ft.act+=(M-Ft.act)*(M>Ft.act?.22:.08),Xt.active<=0)gt.init=!1,gt.vx=0,gt.vy=0;else if(gt.init){const S=(Xt.x-gt.x)*I.hover.stiffness-gt.vx*I.hover.damping,R=(Xt.y-gt.y)*I.hover.stiffness-gt.vy*I.hover.damping;gt.vx+=S*e,gt.vy+=R*e,gt.x+=gt.vx*e,gt.y+=gt.vy*e}else gt.x=Xt.x,gt.y=Xt.y,gt.vx=0,gt.vy=0,gt.init=!0;if(Be.uCursorNDC.value.set(gt.init?gt.x:Xt.x,gt.init?gt.y:Xt.y),Be.uHoverNActive.value=Xt.active*Ft.act,qi.visible||Ir.visible){let S=0;Xt.active>0?(bt.vNdcX+=(Xt.x-bt.ndcX)*.12-.22*bt.vNdcX,bt.vNdcY+=(Xt.y-bt.ndcY)*.12-.22*bt.vNdcY,bt.ndcX+=bt.vNdcX,bt.ndcY+=bt.vNdcY,zR(bt.ndcX,bt.ndcY,Be.uTunnelCenterX.value,Be.uTunnelCenterY.value,I.tunnelRadius,bt.hit)&&(S=Ft.act,Wi.uHoverPos.value.copy(bt.hit))):(bt.vNdcX*=.9,bt.vNdcY*=.9),bt.vActivity+=(S-bt.activity)*.18-.18*bt.vActivity,bt.activity+=bt.vActivity,Wi.uHoverActivity.value=bt.activity}else Wi.uHoverActivity.value=0;Tn.render($n,st),requestAnimationFrame(u0)};u0();window.addEventListener("resize",()=>{st.aspect=window.innerWidth/window.innerHeight,st.updateProjectionMatrix(),Tn.setSize(window.innerWidth,window.innerHeight)});
